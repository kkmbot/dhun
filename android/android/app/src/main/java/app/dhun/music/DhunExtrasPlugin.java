package app.dhun.music;

import android.Manifest;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;
import android.provider.MediaStore;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * v2.0.0 JS ⇄ native extras: Android Auto (carSync/carState/car commands), rich notifications,
 * native crash report. App band ho to command/deep pending me rehta hai aur app khulte hi JS ko milta hai.
 */
@CapacitorPlugin(name = "DhunExtras")
public class DhunExtrasPlugin extends Plugin {
    public static final String K_CMD = "pending_cmd";
    public static final String K_DEEP = "pending_deep";
    public static final String K_CRASH = "crash_report";
    private static DhunExtrasPlugin instance;

    @Override public void load() {
        instance = this;
        DhunNotify.channels(getContext());
        takeIntent(getActivity() != null ? getActivity().getIntent() : null, false);
    }

    @Override protected void handleOnNewIntent(Intent intent) { takeIntent(intent, true); }

    @Override protected void handleOnDestroy() { if (instance == this) instance = null; }

    private void takeIntent(Intent in, boolean running) {
        if (in == null) return;
        try {
            String deep = in.getStringExtra(DhunNotify.EXTRA_DEEP);
            if (deep != null) {
                in.removeExtra(DhunNotify.EXTRA_DEEP);
                JSONObject d = new JSONObject(deep);
                if (running) fire("deep", null, d);
                else DhunNotify.prefs(getContext()).edit().putString(K_DEEP, d.toString()).apply();
            }
            if (MediaStore.INTENT_ACTION_MEDIA_PLAY_FROM_SEARCH.equals(in.getAction())) {
                String q = in.getStringExtra(android.app.SearchManager.QUERY);
                JSONObject cmd = new JSONObject();
                cmd.put("action", "search"); cmd.put("query", q == null ? "" : q);
                if (running) fire("car", cmd, null);
                else DhunNotify.prefs(getContext()).edit().putString(K_CMD, cmd.toString()).apply();
            }
        } catch (Exception ignored) {}
    }

    private void fire(String type, JSONObject cmd, JSONObject deep) {
        try {
            JSObject d = new JSObject();
            d.put("type", type);
            if (cmd != null) {
                d.put("action", cmd.optString("action"));
                if (cmd.has("id")) d.put("id", cmd.optString("id"));
                if (cmd.has("list")) d.put("list", cmd.optString("list"));
                if (cmd.has("query")) d.put("query", cmd.optString("query"));
                if (cmd.has("pos")) d.put("pos", cmd.optLong("pos"));
            }
            if (deep != null) d.put("deep", JSObject.fromJSONObject(deep));
            notifyListeners("extrasEvent", d);
        } catch (Exception ignored) {}
    }

    /** Car service / notification se aaya command: app chal raha ho to seedha JS, warna app kholo + pending. */
    public static void dispatch(Context c, JSONObject cmd) {
        DhunExtrasPlugin p = instance;
        if (p != null && p.isBridgeAlive()) { p.fire("car", cmd, null); return; }
        try {
            DhunNotify.prefs(c).edit().putString(K_CMD, cmd.toString()).apply();
            Intent i = new Intent(c, MainActivity.class);
            i.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);
            c.startActivity(i);
        } catch (Exception ignored) {}
    }

    boolean isBridgeAlive() {
        try {
            Activity a = getActivity();
            return getBridge() != null && getBridge().getWebView() != null && a != null && !a.isDestroyed();
        } catch (Exception e) { return false; }
    }

    @PluginMethod public void notifyPerm(PluginCall call) {
        boolean ask = Boolean.TRUE.equals(call.getBoolean("ask", false));
        boolean granted = Build.VERSION.SDK_INT < 33
            || ContextCompat.checkSelfPermission(getContext(), Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED;
        boolean asked = false;
        if (!granted && ask && Build.VERSION.SDK_INT >= 33 && getActivity() != null) {
            ActivityCompat.requestPermissions(getActivity(), new String[]{Manifest.permission.POST_NOTIFICATIONS}, 4712);
            asked = true;
        }
        JSObject r = new JSObject(); r.put("granted", granted); r.put("asked", asked);
        call.resolve(r);
    }

    @PluginMethod public void notifySchedule(PluginCall call) {
        try {
            JSArray items = call.getArray("items");
            JSObject ch = call.getObject("channels");
            DhunNotify.schedule(getContext(), items == null ? new JSONArray() : new JSONArray(items.toString()),
                ch == null ? null : new JSONObject(ch.toString()));
            call.resolve();
        } catch (Exception e) { call.reject("schedule: " + e.getMessage()); }
    }

    @PluginMethod public void notifyChannels(PluginCall call) {
        try {
            DhunNotify.setChannels(getContext(), new JSONObject(call.getData().toString()));
            call.resolve();
        } catch (Exception e) { call.reject("channels: " + e.getMessage()); }
    }

    @PluginMethod public void notifyShow(PluginCall call) {
        try {
            final JSONObject item = new JSONObject(call.getData().toString());
            final Context c = getContext().getApplicationContext();
            new Thread(() -> DhunNotify.show(c, item)).start();
            call.resolve();
        } catch (Exception e) { call.reject("show: " + e.getMessage()); }
    }

    @PluginMethod public void notifyRelCfg(PluginCall call) { // v2.2.1: background "naye gaane" (WorkManager)
        try { DhunNotifyWorker.configure(getContext(), new JSONObject(call.getData().toString())); call.resolve(); }
        catch (Exception e) { call.reject("rel: " + e.getMessage()); }
    }

    @PluginMethod public void notifyCancel(PluginCall call) {
        DhunNotify.cancelAll(getContext());
        call.resolve();
    }

    @PluginMethod public void carSync(PluginCall call) {
        String json = call.getString("json", "{}");
        DhunNotify.prefs(getContext()).edit().putString(DhunCarService.K_CAR, json).apply();
        call.resolve();
    }

    @PluginMethod public void carState(PluginCall call) {
        DhunCarService.updateState(getContext(), call.getString("json", "{}"));
        call.resolve();
    }

    @PluginMethod public void getPending(PluginCall call) {
        JSObject r = new JSObject();
        try {
            android.content.SharedPreferences p = DhunNotify.prefs(getContext());
            String cmd = p.getString(K_CMD, null), deep = p.getString(K_DEEP, null), crash = p.getString(K_CRASH, null);
            if (cmd != null) r.put("cmd", JSObject.fromJSONObject(new JSONObject(cmd)));
            if (deep != null) r.put("deep", JSObject.fromJSONObject(new JSONObject(deep)));
            if (crash != null) r.put("crash", JSObject.fromJSONObject(new JSONObject(crash)));
            p.edit().remove(K_CMD).remove(K_DEEP).remove(K_CRASH).apply();
        } catch (Exception ignored) {}
        call.resolve(r);
    }
}
