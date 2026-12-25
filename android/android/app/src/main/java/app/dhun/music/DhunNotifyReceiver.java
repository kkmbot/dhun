package app.dhun.music;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import org.json.JSONObject;

/** v2.0.0: scheduled notification alarm + boot ke baad reschedule. */
public class DhunNotifyReceiver extends BroadcastReceiver {
    @Override public void onReceive(Context c, Intent in) {
        if (in == null) return;
        if (Intent.ACTION_BOOT_COMPLETED.equals(in.getAction())) { DhunNotify.reschedule(c); return; }
        String raw = in.getStringExtra(DhunNotify.EXTRA_ITEM);
        if (raw == null) return;
        final PendingResult pr = goAsync();
        final Context app = c.getApplicationContext();
        new Thread(() -> {
            try { DhunNotify.show(app, new JSONObject(raw)); } catch (Exception ignored) {}
            finally { pr.finish(); }
        }).start();
    }
}
