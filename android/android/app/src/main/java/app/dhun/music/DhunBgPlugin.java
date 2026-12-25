package app.dhun.music;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** v2.1: JS <-> background-audio service bridge (DhunBg.set({on, title, artist})). */
@CapacitorPlugin(name = "DhunBg")
public class DhunBgPlugin extends Plugin {
    @PluginMethod
    public void set(PluginCall call) {
        boolean on = call.getBoolean("on", false);
        try {
            if (on) DhunMediaService.start(getContext(), call.getString("title", "Dhun"), call.getString("artist", ""));
            else DhunMediaService.stop(getContext());
            call.resolve();
        } catch (Exception e) {
            call.reject("bg: " + e.getMessage());
        }
    }
}
