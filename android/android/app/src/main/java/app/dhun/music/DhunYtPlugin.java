package app.dhun.music;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** resolve({id}) → {ok, client, mime} — phone par YouTube direct audio milta hai ya nahi (DhunYt). */
@CapacitorPlugin(name = "DhunYt")
public class DhunYtPlugin extends Plugin {
    @PluginMethod
    public void resolve(PluginCall call) {
        final String id = call.getString("id", "");
        new Thread(() -> {
            JSObject o = new JSObject();
            try {
                DhunYt.Stream s = DhunYt.resolve(id, call.getBoolean("fresh", false));
                o.put("ok", true); o.put("client", s.client); o.put("mime", s.mime); o.put("len", s.len);
            } catch (Exception e) {
                o.put("ok", false); o.put("error", String.valueOf(e.getMessage()));
            }
            call.resolve(o);
        }, "dhun-yt").start();
    }
}
