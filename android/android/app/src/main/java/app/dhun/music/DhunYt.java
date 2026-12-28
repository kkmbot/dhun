package app.dhun.music;

import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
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
 * v2.0.1 — Metrolist jaisa YouTube audio, phone par hi.
 * InnerTube /player ko tokenless clients (ANDROID_VR, phir IOS) ke saath phone ke apne IP se bulata hai, seedha googlevideo
 * audio URL leta hai, aur WebView ke <audio> ko https://dhunyt.local/a?id=VIDEO se stream karta hai (Range + sahi User-Agent
 * ke saath). Isse iframe player ki zaroorat nahi: play/pause/seek/background/notification sab normal audio jaisa.
 */
public final class DhunYt {
    public static final String HOST = "dhunyt.local";

    static final class Stream {
        String url, ua, mime, client; long len; long exp;
    }

    private static final Map<String, Stream> CACHE = new ConcurrentHashMap<>();

    // AsterTune/Metrolist ka order: VISIONOS (poora track, na cipher na PO token), phir naye/purane ANDROID_VR, phir IOS.
    // name, version, client id, user agent, extra json, userAgent context me bhi daalna? ("1")
    private static final String[][] CLIENTS = {
        {"VISIONOS", "0.1", "101",
         "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15",
         "{\"deviceMake\":\"Apple\",\"deviceModel\":\"RealityDevice14,1\",\"osName\":\"visionOS\",\"osVersion\":\"1.3.21O771\"}", "0"},
        {"ANDROID_VR", "1.65.10", "28",
         "com.google.android.apps.youtube.vr.oculus/1.65.10 (Linux; U; Android 12L; eureka-user Build/SQ3A.220605.009.A1) gzip",
         "{\"deviceMake\":\"Oculus\",\"deviceModel\":\"Quest 3\",\"osName\":\"Android\",\"osVersion\":\"12L\",\"androidSdkVersion\":32}", "1"},
        {"ANDROID_VR", "1.43.32", "28",
         "com.google.android.apps.youtube.vr.oculus/1.43.32 (Linux; U; Android 12; en_US; Quest 3; Build/SQ3A.220605.009.A1; Cronet/107.0.5284.2)",
         "{\"deviceMake\":\"Oculus\",\"deviceModel\":\"Quest 3\",\"osName\":\"Android\",\"osVersion\":\"12\",\"androidSdkVersion\":32}", "1"},
        {"IOS", "21.03.1", "5",
         "com.google.ios.youtube/21.03.1 (iPhone16,2; U; CPU iOS 18_2 like Mac OS X;)",
         "{\"deviceMake\":\"Apple\",\"deviceModel\":\"iPhone16,2\",\"osName\":\"iPhone\",\"osVersion\":\"18.2.22C152\"}", "0"},
    };

    /** googlevideo ko lagna chahiye request usi client se aayi (warna thodi der baad refuse). */
    static void streamHeaders(HttpURLConnection h, String ua) {
        h.setRequestProperty("User-Agent", ua);
        h.setRequestProperty("Accept", "*/*");
        h.setRequestProperty("Accept-Language", "en-US,en;q=0.9");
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

    private DhunYt() {}

    static boolean validId(String id) { return id != null && id.matches("[A-Za-z0-9_-]{11}"); }

    /** Resolve (cached ~4h). Throws with a short reason when no client gives a direct audio URL. */
    public static Stream resolve(String id, boolean fresh) throws Exception {
        if (!validId(id)) throw new Exception("bad id");
        Stream c = CACHE.get(id);
        if (!fresh && c != null && c.exp > System.currentTimeMillis()) return c;
        String last = "";
        for (String[] k : CLIENTS) {
            HttpURLConnection h = null;
            try {
                JSONObject client = new JSONObject(k[4]);
                client.put("clientName", k[0]).put("clientVersion", k[1]).put("hl", "en").put("gl", "IN");
                if ("1".equals(k[5])) client.put("userAgent", k[3]);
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
                    // m4a (AAC) pehle — har WebView chalata hai; phir bitrate
                    int score = (mime.contains("mp4") ? 1_000_000 : 0) + f.optInt("bitrate", 0) / 10;
                    if (score > bestScore) { bestScore = score; best = f; }
                }
                if (best == null) { last = "no direct audio"; continue; }
                boolean lastClient = k == CLIENTS[CLIENTS.length - 1];
                if (!lastClient && !streamOk(best.getString("url"), k[3])) { last = k[0] + " stream refused"; continue; }
                Stream s = new Stream();
                s.url = best.getString("url"); s.ua = k[3]; s.client = k[0];
                s.mime = best.optString("mimeType", "audio/mp4").split(";")[0];
                s.len = best.optLong("contentLength", 0);
                s.exp = System.currentTimeMillis() + 4L * 3600_000L;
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

    /** WebView interceptor for https://dhunyt.local/a?id=VIDEO (called off the UI thread by WebView). */
    public static WebResourceResponse intercept(WebResourceRequest req) {
        String id = req.getUrl().getQueryParameter("id");
        Map<String, String> rh = req.getRequestHeaders();
        String range = null;
        if (rh != null) for (Map.Entry<String, String> e : rh.entrySet()) if ("range".equalsIgnoreCase(e.getKey())) range = e.getValue();
        for (int attempt = 0; attempt < 2; attempt++) {
            try {
                Stream s = resolve(id, attempt > 0);
                HttpURLConnection h = (HttpURLConnection) new URL(s.url).openConnection();
                h.setConnectTimeout(10000); h.setReadTimeout(20000);
                streamHeaders(h, s.ua);
                h.setRequestProperty("Accept-Encoding", "identity");
                h.setRequestProperty("Range", range != null ? range : "bytes=0-");
                int code = h.getResponseCode();
                if ((code == 403 || code == 410 || code == 404) && attempt == 0) { h.disconnect(); CACHE.remove(id); continue; }
                if (code >= 400) { h.disconnect(); return err(502, "yt " + code); }
                Map<String, String> out = new HashMap<>();
                out.put("Access-Control-Allow-Origin", "*");
                out.put("Accept-Ranges", "bytes");
                out.put("Cache-Control", "no-store");
                String cl = h.getHeaderField("Content-Length"); if (cl != null) out.put("Content-Length", cl);
                String cr = h.getHeaderField("Content-Range"); if (cr != null) out.put("Content-Range", cr);
                String reason = code == 206 ? "Partial Content" : "OK";
                return new WebResourceResponse(s.mime, null, code, reason, out, h.getInputStream());
            } catch (Exception e) {
                if (attempt == 1) return err(502, String.valueOf(e.getMessage()));
                CACHE.remove(id);
            }
        }
        return err(502, "yt failed");
    }

    private static WebResourceResponse err(int code, String msg) {
        Map<String, String> out = new HashMap<>();
        out.put("Access-Control-Allow-Origin", "*");
        return new WebResourceResponse("text/plain", "utf-8", code, "Bad Gateway", out,
            new ByteArrayInputStream(msg.getBytes(StandardCharsets.UTF_8)));
    }
}
