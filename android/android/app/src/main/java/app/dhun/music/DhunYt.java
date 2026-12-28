package app.dhun.music;

import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * v2.0.1 — YouTube Music jaisa audio, phone par hi (Metrolist / AsterTune / yt-dlp / ytmusic-free-provider se seekha).
 *
 * 1) InnerTube /player VISIONOS client (yt-dlp ka JS-less default; na cipher, na PO token, poora track). ANDROID_VR
 *    2026-08-17 se ~1 MiB ke baad 403 deta hai aur IOS ko ab PO token chahiye, isliye wo hata diye.
 * 2) googlevideo ab sirf BOUNDED range (rqh=1) aur ~1 MiB tak ke chunk deta hai: hum 1 MiB ke tukdon me laate hain,
 *    403 pe chunk aadha (64 KiB tak), phir naya URL (4 baar tak) aur usi byte se aage — gaana beech me nahi rukta.
 * 3) Pre-roll ad ho to URL ad ke time tak 403 deta hai: utna ruk ke (max 45s) laate hain.
 * 4) Sab fail: NewPipeExtractor (DhunNp).
 * WebView ka <audio> https://dhunyt.local/a?id=VIDEO se sunta hai.
 */
public final class DhunYt {
    public static final String HOST = "dhunyt.local";
    static final int CHUNK = 1024 * 1024, CHUNK_FLOOR = 64 * 1024, MAX_REFRESH = 4;

    static final class Stream {
        String url, ua, mime, client; long len; long exp; long availAt;
    }

    private static final Map<String, Stream> CACHE = new ConcurrentHashMap<>();

    // name, version, client id, user agent, extra json (userAgent context me bhi jata hai)
    private static final String[][] CLIENTS = {
        {"VISIONOS", "1.02", "101",
         "Mozilla/5.0 (Macintosh; Intel Mac OS X 15_7_3) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Safari/605.1.15",
         "{\"deviceMake\":\"Apple\",\"deviceModel\":\"RealityDevice17,1\",\"osName\":\"visionOS\",\"osVersion\":\"26.5.23O471\"}"},
        {"VISIONOS", "0.1", "101",
         "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15",
         "{\"deviceMake\":\"Apple\",\"deviceModel\":\"RealityDevice14,1\",\"osName\":\"visionOS\",\"osVersion\":\"1.3.21O771\"}"},
        // v2.0.2: yt-dlp (2026-12) ka pehla default 'tv_samsung' — PO token nahi maangta, direct URL wale formats hi use hote hain
        {"TVHTML5", "5.20260707", "7",
         "Mozilla/5.0 (SMART-TV; Linux; Tizen 2.4.0) AppleWebKit/538.1 (KHTML, like Gecko) Version/2.4.0 TV Safari/538.1",
         "{\"deviceMake\":\"Samsung\",\"deviceModel\":\"UKS9800\",\"osName\":\"Tizen\",\"osVersion\":\"2.4.0\"}"},
    };

    private DhunYt() {}

    static boolean validId(String id) { return id != null && id.matches("[A-Za-z0-9_-]{11}"); }

    /** googlevideo ko lagna chahiye request usi client se aayi. */
    static void streamHeaders(HttpURLConnection h, String ua) {
        h.setRequestProperty("User-Agent", ua);
        h.setRequestProperty("Accept", "*/*");
        h.setRequestProperty("Accept-Language", "en-US,en;q=0.9");
        h.setRequestProperty("Accept-Encoding", "identity");
        h.setRequestProperty("Referer", "https://www.youtube.com/");
        h.setRequestProperty("Origin", "https://www.youtube.com");
    }

    static boolean streamOk(String url, String ua) {
        HttpURLConnection h = null;
        try {
            h = (HttpURLConnection) new URL(url).openConnection();
            h.setConnectTimeout(6000); h.setReadTimeout(6000);
            streamHeaders(h, ua); h.setRequestProperty("Range", "bytes=0-1");
            int c = h.getResponseCode(); return c == 200 || c == 206;
        } catch (Exception e) { return false; } finally { if (h != null) try { h.disconnect(); } catch (Exception ignored) {} }
    }

    /** Pre-roll ad ka time (sec): yt-dlp ka _get_available_at_timestamp. */
    static int adWaitSeconds(JSONObject j) {
        int wait = 0;
        try {
            JSONArray ap = j.optJSONArray("adPlacements");
            for (int i = 0; ap != null && i < ap.length(); i++) {
                JSONObject r = ap.optJSONObject(i); r = r == null ? null : r.optJSONObject("adPlacementRenderer");
                if (r == null) continue;
                JSONObject cfg = r.optJSONObject("config"); cfg = cfg == null ? null : cfg.optJSONObject("adPlacementConfig");
                if (cfg == null || !"AD_PLACEMENT_KIND_START".equals(cfg.optString("kind"))) continue;
                JSONObject rr = r.optJSONObject("renderer");
                wait += adDur(rr == null ? null : rr.optJSONObject("instreamVideoAdRenderer"));
            }
            JSONArray as = j.optJSONArray("adSlots");
            for (int i = 0; as != null && i < as.length(); i++) {
                JSONObject r = as.optJSONObject(i); r = r == null ? null : r.optJSONObject("adSlotRenderer");
                if (r == null) continue;
                JSONObject md = r.optJSONObject("adSlotMetadata");
                if (md == null || !"SLOT_TRIGGER_EVENT_BEFORE_CONTENT".equals(md.optString("triggerEvent"))) continue;
                java.util.ArrayList<JSONObject> found = new java.util.ArrayList<>();
                walk(r.opt("fulfillmentContent"), "instreamVideoAdRenderer", found, 0);
                for (JSONObject o : found) wait += adDur(o);
            }
        } catch (Exception ignored) {}
        return wait;
    }

    private static void walk(Object o, String key, java.util.List<JSONObject> out, int depth) {
        if (o == null || depth > 14) return;
        if (o instanceof JSONObject) {
            JSONObject jo = (JSONObject) o;
            JSONObject hit = jo.optJSONObject(key); if (hit != null) out.add(hit);
            java.util.Iterator<String> it = jo.keys();
            while (it.hasNext()) { String k = it.next(); if (!key.equals(k)) walk(jo.opt(k), key, out, depth + 1); }
        } else if (o instanceof JSONArray) {
            JSONArray ja = (JSONArray) o;
            for (int i = 0; i < ja.length(); i++) walk(ja.opt(i), key, out, depth + 1);
        }
    }

    private static int adDur(JSONObject r) {
        if (r == null) return 0;
        if (r.has("skipOffsetMilliseconds")) return (int) Math.ceil(r.optDouble("skipOffsetMilliseconds", 0) / 1000.0);
        String pv = r.optString("playerVars", "");
        java.util.regex.Matcher m = java.util.regex.Pattern.compile("(?:^|&)length_seconds=(\\d+)").matcher(pv);
        return m.find() ? Integer.parseInt(m.group(1)) : 0;
    }

    /** Resolve (cached ~4h). Throws with a short reason when nothing gives a direct audio URL. */
    public static Stream resolve(String id, boolean fresh) throws Exception {
        if (!validId(id)) throw new Exception("bad id");
        Stream c = CACHE.get(id);
        if (!fresh && c != null && c.exp > System.currentTimeMillis()) return c;
        String last = "";
        for (String[] k : CLIENTS) {
            HttpURLConnection h = null;
            try {
                JSONObject client = new JSONObject(k[4]);
                client.put("clientName", k[0]).put("clientVersion", k[1]).put("userAgent", k[3]).put("hl", "en").put("gl", "IN");
                JSONObject body = new JSONObject();
                body.put("context", new JSONObject().put("client", client));
                body.put("videoId", id).put("contentCheckOk", true).put("racyCheckOk", true);
                h = (HttpURLConnection) new URL("https://music.youtube.com/youtubei/v1/player?prettyPrint=false").openConnection();
                h.setConnectTimeout(8000); h.setReadTimeout(10000);
                h.setRequestMethod("POST"); h.setDoOutput(true);
                h.setRequestProperty("Content-Type", "application/json");
                h.setRequestProperty("User-Agent", k[3]);
                h.setRequestProperty("X-YouTube-Client-Name", k[2]);
                h.setRequestProperty("X-YouTube-Client-Version", k[1]);
                h.setRequestProperty("X-Goog-Api-Format-Version", "1");
                h.setRequestProperty("X-Origin", "https://music.youtube.com");
                h.setRequestProperty("Referer", "https://music.youtube.com/");
                try (OutputStream os = h.getOutputStream()) { os.write(body.toString().getBytes(StandardCharsets.UTF_8)); }
                int code = h.getResponseCode();
                InputStream is = code < 400 ? h.getInputStream() : h.getErrorStream();
                ByteArrayOutputStream bo = new ByteArrayOutputStream();
                byte[] buf = new byte[16384]; int n;
                while (is != null && (n = is.read(buf)) > 0) bo.write(buf, 0, n);
                JSONObject j = new JSONObject(bo.toString("UTF-8"));
                JSONObject ps = j.optJSONObject("playabilityStatus");
                String st = ps == null ? "" : ps.optString("status");
                if (!"OK".equals(st)) { last = st + " " + (ps == null ? "" : ps.optString("reason")); continue; }
                JSONObject sd = j.optJSONObject("streamingData");
                JSONArray af = sd == null ? null : sd.optJSONArray("adaptiveFormats");
                JSONObject best = null; int bestScore = -1;
                for (int i = 0; af != null && i < af.length(); i++) {
                    JSONObject f = af.getJSONObject(i);
                    String mime = f.optString("mimeType");
                    if (!mime.startsWith("audio/") || !f.has("url")) continue;
                    if (f.optString("xtags").contains("drc") || f.optBoolean("isDrc")) continue; // normal (non-DRC) audio
                    int score = (mime.contains("mp4") ? 1_000_000 : 0) + f.optInt("bitrate", 0) / 10; // m4a pehle, phir bitrate
                    if (score > bestScore) { bestScore = score; best = f; }
                }
                if (best == null) { last = "no direct audio"; continue; }
                int ad = adWaitSeconds(j);
                if (ad > 45) { last = k[0] + " ad " + ad + "s"; continue; }
                Stream s = new Stream();
                s.url = best.getString("url"); s.ua = k[3]; s.client = k[0] + "/" + k[1];
                s.mime = best.optString("mimeType", "audio/mp4").split(";")[0];
                s.len = best.optLong("contentLength", 0);
                s.availAt = System.currentTimeMillis() + ad * 1000L;
                s.exp = System.currentTimeMillis() + 4L * 3600_000L;
                if (ad == 0 && !streamOk(s.url, s.ua)) { last = k[0] + " stream refused"; continue; }
                CACHE.put(id, s);
                return s;
            } catch (Exception e) {
                last = String.valueOf(e.getMessage());
            } finally {
                if (h != null) try { h.disconnect(); } catch (Exception ignored) {}
            }
        }
        try { // aakhri backup: NewPipeExtractor (deciphering ke saath)
            Stream np = DhunNp.resolve(id); CACHE.put(id, np); return np;
        } catch (Throwable e) { last = last + " | " + e.getMessage(); }
        throw new Exception("yt: " + last);
    }

    /** Total size: format ka contentLength, warna bytes=0-1 ke Content-Range se. */
    static long totalLen(Stream s) {
        if (s.len > 0) return s.len;
        HttpURLConnection h = null;
        try {
            h = (HttpURLConnection) new URL(s.url).openConnection();
            h.setConnectTimeout(8000); h.setReadTimeout(8000);
            streamHeaders(h, s.ua); h.setRequestProperty("Range", "bytes=0-1");
            h.getResponseCode();
            String cr = h.getHeaderField("Content-Range");
            if (cr != null && cr.contains("/")) { String t = cr.substring(cr.lastIndexOf('/') + 1).trim(); if (!t.equals("*")) s.len = Long.parseLong(t); }
        } catch (Exception ignored) {} finally { if (h != null) try { h.disconnect(); } catch (Exception ignored) {} }
        return s.len;
    }

    /** 1 MiB bounded-range tukdon me padhta hai; 403 pe chunk aadha, phir naya URL, usi byte se resume. */
    static final class ChunkedIn extends InputStream {
        final String id; Stream s; long pos; final long end; int chunk = CHUNK; int refreshes = 0;
        InputStream cur; HttpURLConnection conn; long curLeft = 0;

        ChunkedIn(String id, Stream s, long start, long end) { this.id = id; this.s = s; this.pos = start; this.end = end; }

        private boolean open() throws IOException {
            closeCur();
            if (pos > end) return false;
            while (true) {
                long wait = s.availAt - System.currentTimeMillis(); // pre-roll ad window
                if (wait > 0) try { Thread.sleep(Math.min(wait, 45000)); } catch (InterruptedException ie) { throw new IOException("interrupted"); }
                long to = Math.min(end, pos + chunk - 1);
                HttpURLConnection h = (HttpURLConnection) new URL(s.url).openConnection();
                h.setConnectTimeout(10000); h.setReadTimeout(20000);
                streamHeaders(h, s.ua); h.setRequestProperty("Range", "bytes=" + pos + "-" + to);
                int code;
                try { code = h.getResponseCode(); } catch (IOException e) { h.disconnect(); code = -1; }
                if (code == 206 || code == 200) {
                    conn = h; cur = h.getInputStream();
                    if (code == 200 && pos > 0) { long skip = pos; while (skip > 0) { long k = cur.skip(skip); if (k <= 0) break; skip -= k; } } // range ignore hua
                    curLeft = to - pos + 1; return true;
                }
                h.disconnect();
                if ((code == 403 || code == 416) && chunk > CHUNK_FLOOR) { chunk = Math.max(CHUNK_FLOOR, chunk / 2); continue; }
                if (refreshes >= MAX_REFRESH) throw new IOException("yt stream " + code);
                refreshes++; chunk = CHUNK;
                try { CACHE.remove(id); s = resolve(id, true); } catch (Exception e) { throw new IOException(e.getMessage()); }
            }
        }

        private void closeCur() {
            try { if (cur != null) cur.close(); } catch (Exception ignored) {}
            try { if (conn != null) conn.disconnect(); } catch (Exception ignored) {}
            cur = null; conn = null; curLeft = 0;
        }

        @Override public int read() throws IOException { byte[] b = new byte[1]; int n = read(b, 0, 1); return n <= 0 ? -1 : (b[0] & 0xff); }

        @Override public int read(byte[] b, int off, int len) throws IOException {
            while (true) {
                if (pos > end) return -1;
                if (cur == null || curLeft <= 0) { if (!open()) return -1; }
                int n;
                try { n = cur.read(b, off, (int) Math.min(len, curLeft)); } catch (IOException e) { n = -1; }
                if (n > 0) { pos += n; curLeft -= n; if (refreshes > 0 && curLeft <= 0) refreshes = 0; return n; }
                closeCur(); // tukda khatam / beech me tuta: agla tukda (ya naya URL) usi byte se
            }
        }

        @Override public void close() { closeCur(); }
    }

    /** WebView interceptor for https://dhunyt.local/a?id=VIDEO (called off the UI thread by WebView). */
    public static WebResourceResponse intercept(WebResourceRequest req) {
        String id = req.getUrl().getQueryParameter("id");
        Map<String, String> rh = req.getRequestHeaders();
        String range = null;
        if (rh != null) for (Map.Entry<String, String> e : rh.entrySet()) if ("range".equalsIgnoreCase(e.getKey())) range = e.getValue();
        try {
            Stream s = resolve(id, false);
            long total = totalLen(s);
            if (total <= 0) { CACHE.remove(id); s = resolve(id, true); total = totalLen(s); }
            if (total <= 0) return err(502, "yt: size unknown");
            long start = 0, end = total - 1; boolean partial = false;
            if (range != null) {
                java.util.regex.Matcher m = java.util.regex.Pattern.compile("bytes=(\\d*)-(\\d*)").matcher(range);
                if (m.find()) {
                    partial = true;
                    if (!m.group(1).isEmpty()) start = Long.parseLong(m.group(1));
                    if (!m.group(2).isEmpty()) end = Math.min(total - 1, Long.parseLong(m.group(2)));
                    if (m.group(1).isEmpty() && !m.group(2).isEmpty()) { start = Math.max(0, total - Long.parseLong(m.group(2))); end = total - 1; }
                }
            }
            if (start >= total) {
                Map<String, String> o = new HashMap<>(); o.put("Content-Range", "bytes */" + total); o.put("Access-Control-Allow-Origin", "*");
                return new WebResourceResponse(s.mime, null, 416, "Range Not Satisfiable", o, new ByteArrayInputStream(new byte[0]));
            }
            Map<String, String> out = new HashMap<>();
            out.put("Access-Control-Allow-Origin", "*");
            out.put("Accept-Ranges", "bytes");
            out.put("Cache-Control", "no-store");
            out.put("Content-Length", String.valueOf(end - start + 1));
            if (partial) out.put("Content-Range", "bytes " + start + "-" + end + "/" + total);
            return new WebResourceResponse(s.mime, null, partial ? 206 : 200, partial ? "Partial Content" : "OK", out, new ChunkedIn(id, s, start, end));
        } catch (Exception e) {
            return err(502, String.valueOf(e.getMessage()));
        }
    }

    private static WebResourceResponse err(int code, String msg) {
        Map<String, String> out = new HashMap<>();
        out.put("Access-Control-Allow-Origin", "*");
        return new WebResourceResponse("text/plain", "utf-8", code, "Bad Gateway", out,
            new ByteArrayInputStream(msg.getBytes(StandardCharsets.UTF_8)));
    }
}
