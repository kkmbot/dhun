package app.dhun.music;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.schabi.newpipe.extractor.MediaFormat;
import org.schabi.newpipe.extractor.NewPipe;
import org.schabi.newpipe.extractor.ServiceList;
import org.schabi.newpipe.extractor.downloader.Downloader;
import org.schabi.newpipe.extractor.downloader.Request;
import org.schabi.newpipe.extractor.downloader.Response;
import org.schabi.newpipe.extractor.stream.AudioStream;
import org.schabi.newpipe.extractor.stream.DeliveryMethod;
import org.schabi.newpipe.extractor.stream.StreamInfo;

/**
 * v2.0.1: aakhri backup — NewPipeExtractor (NewPipe app wala). Ye YouTube ki signature/n-param deciphering khud karta hai,
 * to jab tokenless clients (VISIONOS/ANDROID_VR/IOS) fail hon tab bhi audio URL mil jata hai. Sirf audio stream lete hain.
 */
final class DhunNp {
    static final String FF_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:128.0) Gecko/20100101 Firefox/128.0";
    private static volatile boolean inited = false;

    private DhunNp() {}

    static final class Dl extends Downloader {
        @Override
        public Response execute(Request req) throws java.io.IOException {
            HttpURLConnection h = (HttpURLConnection) new URL(req.url()).openConnection();
            h.setConnectTimeout(10000); h.setReadTimeout(15000);
            h.setRequestMethod(req.httpMethod());
            h.setRequestProperty("User-Agent", FF_UA);
            Map<String, List<String>> hd = req.headers();
            if (hd != null) for (Map.Entry<String, List<String>> e : hd.entrySet()) {
                if (e.getKey() == null || e.getValue() == null) continue;
                StringBuilder v = new StringBuilder();
                for (String x : e.getValue()) { if (v.length() > 0) v.append(", "); v.append(x); }
                h.setRequestProperty(e.getKey(), v.toString());
            }
            byte[] body = req.dataToSend();
            if (body != null) { h.setDoOutput(true); try (OutputStream os = h.getOutputStream()) { os.write(body); } }
            int code = h.getResponseCode();
            InputStream is = code < 400 ? h.getInputStream() : h.getErrorStream();
            String text = null;
            if (is != null && !"HEAD".equalsIgnoreCase(req.httpMethod())) {
                ByteArrayOutputStream bo = new ByteArrayOutputStream(); byte[] buf = new byte[16384]; int n;
                while ((n = is.read(buf)) > 0) bo.write(buf, 0, n);
                text = bo.toString("UTF-8");
            }
            Map<String, List<String>> rh = new HashMap<>();
            for (Map.Entry<String, List<String>> e : h.getHeaderFields().entrySet()) if (e.getKey() != null) rh.put(e.getKey(), e.getValue());
            String latest = h.getURL().toString();
            h.disconnect();
            return new Response(code, h.getResponseMessage(), rh, text, latest);
        }
    }

    /** UA jo googlevideo ko us client jaisa lage jisne URL banaya (URL ke c= param se). */
    static String[] uasFor(String url) {
        String c = "";
        try { c = String.valueOf(android.net.Uri.parse(url).getQueryParameter("c")); } catch (Exception ignored) {}
        if (c.startsWith("ANDROID_VR")) return new String[]{"com.google.android.apps.youtube.vr.oculus/1.65.10 (Linux; U; Android 12L; eureka-user Build/SQ3A.220605.009.A1) gzip", FF_UA};
        if (c.startsWith("ANDROID")) return new String[]{"com.google.android.youtube/21.03.38 (Linux; U; Android 11) gzip", FF_UA};
        if (c.startsWith("IOS")) return new String[]{"com.google.ios.youtube/21.03.1 (iPhone16,2; U; CPU iOS 18_2 like Mac OS X;)", FF_UA};
        return new String[]{FF_UA, "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15"};
    }

    static DhunYt.Stream resolve(String id) throws Exception {
        if (!inited) { synchronized (DhunNp.class) { if (!inited) { NewPipe.init(new Dl()); inited = true; } } }
        StreamInfo info = StreamInfo.getInfo(ServiceList.YouTube, "https://www.youtube.com/watch?v=" + id);
        AudioStream best = null; int bestScore = -1;
        for (AudioStream a : info.getAudioStreams()) {
            if (a == null || !a.isUrl() || a.getDeliveryMethod() != DeliveryMethod.PROGRESSIVE_HTTP) continue;
            int score = (a.getFormat() == MediaFormat.M4A ? 1_000_000 : 0) + Math.max(0, a.getAverageBitrate());
            if (score > bestScore) { bestScore = score; best = a; }
        }
        if (best == null) throw new Exception("newpipe: no audio");
        String url = best.getContent();
        for (String ua : uasFor(url)) {
            if (DhunYt.streamOk(url, ua)) {
                DhunYt.Stream s = new DhunYt.Stream();
                s.url = url; s.ua = ua; s.client = "NEWPIPE";
                s.mime = best.getFormat() == MediaFormat.M4A ? "audio/mp4" : (best.getFormat() == MediaFormat.WEBMA_OPUS || best.getFormat() == MediaFormat.WEBMA ? "audio/webm" : "audio/mp4");
                s.len = 0; s.exp = System.currentTimeMillis() + 4L * 3600_000L;
                return s;
            }
        }
        throw new Exception("newpipe: stream refused");
    }
}
