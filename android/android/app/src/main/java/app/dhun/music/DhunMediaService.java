package app.dhun.music;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.os.IBinder;
import androidx.core.app.NotificationCompat;

/** v2.1: background playback — app background me bhi audio chalta rahe (foreground service + ongoing notification). */
public class DhunMediaService extends Service {
    public static final String CH = "dhun_playback";
    public static final String AC_STOP = "app.dhun.music.STOP_BG";
    private static final int NID = 4711;

    // v77 crash fix: startForegroundService() ke turant baad stopService() (play->pause jaldi) se
    // "did not then call Service.startForeground()" crash aata tha. Ab: pending start ho to stop ko
    // onStartCommand tak rok ke rakhte hain — wahan pehle startForeground(), fir turant band.
    private static volatile boolean pending = false, running = false, stopAsked = false;

    public static synchronized void start(Context c, String title, String artist) {
        Intent i = new Intent(c, DhunMediaService.class);
        i.putExtra("title", title == null ? "Dhun" : title);
        i.putExtra("artist", artist == null ? "" : artist);
        stopAsked = false;
        try {
            if (Build.VERSION.SDK_INT >= 26) c.startForegroundService(i); else c.startService(i);
            if (!running) pending = true;
        } catch (Exception e) { /* Android 12+: background se FGS start allowed nahi — crash na ho */ }
    }

    public static synchronized void stop(Context c) {
        if (pending && !running) { stopAsked = true; return; } // onStartCommand khud band karega
        stopAsked = false;
        try { c.stopService(new Intent(c, DhunMediaService.class)); } catch (Exception e) {}
    }

    @Override public IBinder onBind(Intent i) { return null; }

    @Override public void onDestroy() { synchronized (DhunMediaService.class) { running = false; pending = false; } super.onDestroy(); }

    @Override public int onStartCommand(Intent in, int flags, int id) {
        createCh(this);
        String title = in == null ? "Dhun" : (in.getStringExtra("title") == null ? "Dhun" : in.getStringExtra("title"));
        String artist = in == null ? "" : (in.getStringExtra("artist") == null ? "" : in.getStringExtra("artist"));
        Intent open = getPackageManager().getLaunchIntentForPackage(getPackageName());
        PendingIntent pi = open == null ? null : PendingIntent.getActivity(this, 1, open, Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT : PendingIntent.FLAG_UPDATE_CURRENT);
        Notification n = new NotificationCompat.Builder(this, CH)
            .setSmallIcon(R.mipmap.ic_launcher)
            .setContentTitle(title).setContentText(artist)
            .setOngoing(true).setContentIntent(pi)
            .setCategory(NotificationCompat.CATEGORY_TRANSPORT)
            .setPriority(NotificationCompat.PRIORITY_LOW)
            .build();
        // startForeground() hamesha pehle — chahe stop hi kyun na karna ho (warna system crash karta hai)
        try {
            if (Build.VERSION.SDK_INT >= 29) startForeground(NID, n, android.content.pm.ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
            else startForeground(NID, n);
        } catch (Exception e) { stopSelf(); return START_NOT_STICKY; }
        boolean stopNow;
        synchronized (DhunMediaService.class) { pending = false; running = true; stopNow = stopAsked; stopAsked = false; }
        if (stopNow || in == null || AC_STOP.equals(in.getAction())) { stopForeground(true); stopSelf(); return START_NOT_STICKY; }
        return START_NOT_STICKY;
    }

    static void createCh(Context c) {
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationManager m = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
            NotificationChannel ch = new NotificationChannel(CH, "Playback", NotificationManager.IMPORTANCE_LOW);
            ch.setShowBadge(false);
            m.createNotificationChannel(ch);
        }
    }
}
