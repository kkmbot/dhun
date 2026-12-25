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

    public static void start(Context c, String title, String artist) {
        Intent i = new Intent(c, DhunMediaService.class);
        i.putExtra("title", title == null ? "Dhun" : title);
        i.putExtra("artist", artist == null ? "" : artist);
        if (Build.VERSION.SDK_INT >= 26) c.startForegroundService(i); else c.startService(i);
    }

    public static void stop(Context c) { c.stopService(new Intent(c, DhunMediaService.class)); }

    @Override public IBinder onBind(Intent i) { return null; }

    @Override public int onStartCommand(Intent in, int flags, int id) {
        if (in != null && AC_STOP.equals(in.getAction())) { stopForeground(true); stopSelf(); return START_NOT_STICKY; }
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
        startForeground(NID, n);
        return START_STICKY;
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
