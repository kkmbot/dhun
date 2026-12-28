package app.dhun.music;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        // v2.0.0: native crash agli baar app khulne par bot admin ko report hota hai (JS /api/crash se)
        final Thread.UncaughtExceptionHandler prev = Thread.getDefaultUncaughtExceptionHandler();
        Thread.setDefaultUncaughtExceptionHandler((t, e) -> {
            try {
                StringBuilder sb = new StringBuilder();
                sb.append(e);
                for (StackTraceElement el : e.getStackTrace()) { sb.append("\n at ").append(el); if (sb.length() > 1200) break; }
                org.json.JSONObject o = new org.json.JSONObject();
                o.put("msg", String.valueOf(e).substring(0, Math.min(200, String.valueOf(e).length())));
                o.put("stack", sb.toString());
                getSharedPreferences(DhunNotify.PREFS, MODE_PRIVATE).edit()
                    .putString(DhunExtrasPlugin.K_CRASH, o.toString()).commit();
            } catch (Throwable ignored) {}
            if (prev != null) prev.uncaughtException(t, e);
        });
        registerPlugin(DhunUpdaterPlugin.class);
        registerPlugin(DhunBgPlugin.class);
        registerPlugin(DhunWidgetPlugin.class);
        registerPlugin(DhunSpeechPlugin.class);
        registerPlugin(DhunSharePlugin.class);
        registerPlugin(DhunExtrasPlugin.class);
        registerPlugin(DhunYtPlugin.class);
        super.onCreate(savedInstanceState);
        // v2.0.1: https://dhunyt.local/... = phone par YouTube direct audio (DhunYt), baaki sab Capacitor jaisa
        try {
            final com.getcapacitor.Bridge br = getBridge();
            br.setWebViewClient(new com.getcapacitor.BridgeWebViewClient(br) {
                @Override
                public android.webkit.WebResourceResponse shouldInterceptRequest(android.webkit.WebView view, android.webkit.WebResourceRequest request) {
                    if (request != null && request.getUrl() != null && DhunYt.HOST.equals(request.getUrl().getHost())) return DhunYt.intercept(request);
                    return super.shouldInterceptRequest(view, request);
                }
            });
        } catch (Throwable ignored) {}
    }
}
