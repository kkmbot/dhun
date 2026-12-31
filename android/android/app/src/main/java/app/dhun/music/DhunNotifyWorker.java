package app.dhun.music;

import android.content.Context;
import android.content.SharedPreferences;
import androidx.annotation.NonNull;
import androidx.work.Constraints;
import androidx.work.ExistingPeriodicWorkPolicy;
import androidx.work.ExistingWorkPolicy;
import androidx.work.NetworkType;
import androidx.work.OneTimeWorkRequest;
import androidx.work.PeriodicWorkRequest;
import androidx.work.WorkManager;
import androidx.work.Worker;
import androidx.work.WorkerParameters;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.HashSet;
import java.util.Locale;
import java.util.Set;
import java.util.concurrent.TimeUnit;
import org.json.JSONArray;
import org.json.JSONObject;

/** v2.2.1: "Naye gaane" notification app band hone par bhi — har ~4 ghante WorkManager server se followed artists ki
 *  nayi releases dekhta hai (FCM nahi). Din me max 2, raat 10 se subah 8 band. Copy JS app ki bhasha me deta hai. */
public class DhunNotifyWorker extends Worker {
    static final String K_CFG = "rel_cfg", K_SEEN = "rel_seen", K_DAY = "rel_day", K_N = "rel_n";
    static final String WORK = "dhun_rel", WORK_NOW = "dhun_rel_now";

    public DhunNotifyWorker(@NonNull Context c, @NonNull WorkerParameters p) { super(c, p); }

    public static void configure(Context c, JSONObject cfg) {
        DhunNotify.prefs(c).edit().putString(K_CFG, cfg.toString()).apply();
        WorkManager wm = WorkManager.getInstance(c.getApplicationContext());
        if (cfg.optBoolean("off", false)) { wm.cancelUniqueWork(WORK); return; }
        Constraints net = new Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build();
        wm.enqueueUniquePeriodicWork(WORK, ExistingPeriodicWorkPolicy.KEEP,
            new PeriodicWorkRequest.Builder(DhunNotifyWorker.class, 4, TimeUnit.HOURS).setConstraints(net).setInitialDelay(30, TimeUnit.MINUTES).build());
        wm.enqueueUniqueWork(WORK_NOW, ExistingWorkPolicy.REPLACE,
            new OneTimeWorkRequest.Builder(DhunNotifyWorker.class).setConstraints(net).setInitialDelay(20, TimeUnit.SECONDS).build());
    }

    private static String get(String url) throws Exception {
        HttpURLConnection h = (HttpURLConnection) new URL(url).openConnection();
        h.setConnectTimeout(10000); h.setReadTimeout(20000);
        try (InputStream in = h.getInputStream()) {
            ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[8192]; int n;
            while ((n = in.read(b)) > 0) o.write(b, 0, n);
            return o.toString("UTF-8");
        } finally { h.disconnect(); }
    }

    @NonNull @Override public Result doWork() {
        Context c = getApplicationContext();
        try {
            SharedPreferences p = DhunNotify.prefs(c);
            String raw = p.getString(K_CFG, null); if (raw == null) return Result.success();
            JSONObject cfg = new JSONObject(raw);
            if (cfg.optBoolean("off", false)) return Result.success();
            JSONArray ids = cfg.optJSONArray("ids"); String api = cfg.optString("api", "");
            if (ids == null || ids.length() == 0 || !api.startsWith("http")) return Result.success();
            int hour = Calendar.getInstance().get(Calendar.HOUR_OF_DAY);
            if (hour >= 22 || hour < 8) return Result.success();
            String day = new SimpleDateFormat("yyyyMMdd", Locale.US).format(new Date());
            int sent = day.equals(p.getString(K_DAY, "")) ? p.getInt(K_N, 0) : 0;
            if (sent >= 2) return Result.success();
            StringBuilder q = new StringBuilder();
            for (int i = 0; i < ids.length() && i < 60; i++) { if (i > 0) q.append(','); q.append(ids.optString(i)); }
            JSONObject r = new JSONObject(get(api.replaceAll("/$", "") + "/api/follow/new?ids=" + URLEncoder.encode(q.toString(), "UTF-8")));
            JSONArray items = r.optJSONArray("items"); if (items == null) return Result.success();
            Set<String> seen = new HashSet<>(); JSONArray sa = new JSONArray(p.getString(K_SEEN, "[]"));
            for (int i = 0; i < sa.length(); i++) seen.add(sa.optString(i));
            boolean first = sa.length() == 0 && !cfg.optBoolean("seeded", false);
            for (int i = 0; i < items.length(); i++) {
                JSONObject x = items.optJSONObject(i); if (x == null) continue;
                String id = x.optString("id"); if (id.isEmpty() || seen.contains(id)) continue;
                seen.add(id);
                if (first) continue; // pehli baar: purani releases ka dher nahi, sirf aage ki
                if (!x.optBoolean("isNew", false) || sent >= 2) continue; // server: pichhle 14 din me aaya
                String a = x.optString("aname", cfg.optString("yourArtist", "")), t = x.optString("title");
                JSONObject it = new JSONObject();
                it.put("id", 9200 + Math.abs(id.hashCode()) % 500);
                it.put("title", cfg.optString("title", "⭐ {a}").replace("{a}", a));
                it.put("body", cfg.optString("body", "{t}").replace("{t}", t));
                it.put("big", cfg.optString("big", "{t}").replace("{t}", t).replace("{a}", a));
                it.put("image", x.optString("image", ""));
                it.put("action", cfg.optString("action", "▶️"));
                it.put("deep", new JSONObject().put("type", "album").put("id", id));
                it.put("channel", "new");
                if (cfg.has("channels")) it.put("channels", cfg.optJSONObject("channels"));
                DhunNotify.show(c, it);
                sent++;
            }
            JSONArray out = new JSONArray(); int k = 0;
            for (String s : seen) { if (k++ > 300) break; out.put(s); }
            p.edit().putString(K_SEEN, out.toString()).putString(K_DAY, day).putInt(K_N, sent).apply();
            return Result.success();
        } catch (Exception e) { return Result.retry(); }
    }
}
