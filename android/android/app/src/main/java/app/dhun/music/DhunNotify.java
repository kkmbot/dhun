package app.dhun.music;

import android.app.AlarmManager;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.os.Build;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import org.json.JSONArray;
import org.json.JSONObject;

/** v2.0.0: Swiggy/Zomato-style rich notifications — big text/picture, action button, deep-link. No FCM: local alarms. */
public class DhunNotify {
    public static final String CH_NEW = "dhun_new";
    public static final String CH_MIX = "dhun_mix";
    public static final String PREFS = "dhun_extras";
    public static final String K_ITEMS = "notif_items";
    public static final String EXTRA_DEEP = "dhun_deep";
    public static final String EXTRA_ITEM = "dhun_item";

    public static SharedPreferences prefs(Context c) { return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE); }

    /** Channel naam/description JS app ki bhasha me bhejta hai; prefs me save rehte hain taaki boot/receiver
     *  par bhi wahi bhasha mile. Same channel ID par dobara create = naam update (user ki settings safe). */
    public static void setChannels(Context c, JSONObject ch) {
        if (ch == null) return;
        SharedPreferences.Editor e = prefs(c).edit();
        if (!ch.optString("newName").isEmpty()) e.putString("ch_new_name", ch.optString("newName"));
        if (!ch.optString("newDesc").isEmpty()) e.putString("ch_new_desc", ch.optString("newDesc"));
        if (!ch.optString("mixName").isEmpty()) e.putString("ch_mix_name", ch.optString("mixName"));
        if (!ch.optString("mixDesc").isEmpty()) e.putString("ch_mix_desc", ch.optString("mixDesc"));
        e.apply();
        channels(c);
    }

    public static void channels(Context c) {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationManager m = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (m == null) return;
        SharedPreferences p = prefs(c);
        NotificationChannel n = new NotificationChannel(CH_NEW, p.getString("ch_new_name", "Naye gaane ⭐"), NotificationManager.IMPORTANCE_HIGH);
        n.setDescription(p.getString("ch_new_desc", "Follow kiye artist ka naya gaana aate hi khabar"));
        m.createNotificationChannel(n);
        NotificationChannel x = new NotificationChannel(CH_MIX, p.getString("ch_mix_name", "Daily mix 🎧"), NotificationManager.IMPORTANCE_DEFAULT);
        x.setDescription(p.getString("ch_mix_desc", "Roz ka mix aur continue listening ki yaad"));
        m.createNotificationChannel(x);
    }

    private static PendingIntent openIntent(Context c, JSONObject item, int req) {
        Intent i = new Intent(c, MainActivity.class);
        i.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        JSONObject deep = item.optJSONObject("deep");
        i.putExtra(EXTRA_DEEP, deep == null ? "{\"type\":\"home\"}" : deep.toString());
        int f = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0);
        return PendingIntent.getActivity(c, req, i, f);
    }

    private static Bitmap fetchImage(String url) {
        if (url == null || !url.startsWith("https://")) return null;
        try {
            HttpURLConnection h = (HttpURLConnection) new URL(url).openConnection();
            h.setConnectTimeout(5000); h.setReadTimeout(6000); h.setInstanceFollowRedirects(true);
            try (InputStream in = h.getInputStream()) { return BitmapFactory.decodeStream(in); }
            finally { h.disconnect(); }
        } catch (Exception e) { return null; }
    }

    /** Blocking (image download) — call from a background thread. */
    public static void show(Context c, JSONObject item) {
        try {
            setChannels(c, item.optJSONObject("channels"));
            channels(c);
            int id = item.optInt("id", 9100);
            String title = item.optString("title", "Dhun 🎧");
            String body = item.optString("body", "");
            String big = item.optString("big", body);
            String ch = "new".equals(item.optString("channel")) ? CH_NEW : CH_MIX;
            Bitmap img = fetchImage(item.optString("image", ""));
            NotificationCompat.Builder b = new NotificationCompat.Builder(c, ch)
                .setSmallIcon(R.mipmap.ic_launcher)
                .setContentTitle(title)
                .setContentText(body)
                .setStyle(new NotificationCompat.BigTextStyle().bigText(big).setBigContentTitle(title))
                .setContentIntent(openIntent(c, item, id))
                .setAutoCancel(true)
                .setCategory(NotificationCompat.CATEGORY_RECOMMENDATION)
                .setPriority("new".equals(item.optString("channel")) ? NotificationCompat.PRIORITY_HIGH : NotificationCompat.PRIORITY_DEFAULT);
            if (img != null) {
                b.setLargeIcon(img);
                b.setStyle(new NotificationCompat.BigPictureStyle().bigPicture(img).bigLargeIcon((Bitmap) null).setBigContentTitle(title).setSummaryText(body));
            }
            String action = item.optString("action", "");
            if (!action.isEmpty()) b.addAction(android.R.drawable.ic_media_play, action, openIntent(c, item, id + 50000));
            NotificationManagerCompat.from(c).notify(id, b.build());
        } catch (SecurityException ignored) { // POST_NOTIFICATIONS not granted
        } catch (Exception ignored) {}
    }

    public static void schedule(Context c, JSONArray items, JSONObject ch) {
        try {
            setChannels(c, ch);
            channels(c);
            prefs(c).edit().putString(K_ITEMS, items.toString()).apply();
            AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
            if (am == null) return;
            long now = System.currentTimeMillis();
            for (int i = 0; i < items.length(); i++) {
                JSONObject it = items.optJSONObject(i); if (it == null) continue;
                long at = it.optLong("at", 0);
                if (at <= now) continue;
                Intent in = new Intent(c, DhunNotifyReceiver.class);
                in.putExtra(EXTRA_ITEM, it.toString());
                int f = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0);
                PendingIntent pi = PendingIntent.getBroadcast(c, it.optInt("id", 9100 + i), in, f);
                // Inexact window (no exact-alarm permission needed): 20 min ke andar kabhi bhi
                am.setWindow(AlarmManager.RTC_WAKEUP, at, 20 * 60 * 1000L, pi);
            }
        } catch (Exception ignored) {}
    }

    public static void cancelAll(Context c) {
        try {
            AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
            String raw = prefs(c).getString(K_ITEMS, "[]");
            JSONArray items = new JSONArray(raw == null ? "[]" : raw);
            for (int i = 0; i < items.length(); i++) {
                JSONObject it = items.optJSONObject(i); if (it == null) continue;
                Intent in = new Intent(c, DhunNotifyReceiver.class);
                int f = PendingIntent.FLAG_NO_CREATE | (Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0);
                PendingIntent pi = PendingIntent.getBroadcast(c, it.optInt("id", 9100 + i), in, f);
                if (pi != null && am != null) { am.cancel(pi); pi.cancel(); }
            }
            prefs(c).edit().remove(K_ITEMS).apply();
        } catch (Exception ignored) {}
    }

    public static void reschedule(Context c) { // boot ke baad
        try {
            String raw = prefs(c).getString(K_ITEMS, null);
            if (raw != null) schedule(c, new JSONArray(raw), null);
        } catch (Exception ignored) {}
    }
}
