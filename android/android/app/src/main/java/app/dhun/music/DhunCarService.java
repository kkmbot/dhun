package app.dhun.music;

import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.os.SystemClock;
import android.support.v4.media.MediaBrowserCompat;
import android.support.v4.media.MediaDescriptionCompat;
import android.support.v4.media.MediaMetadataCompat;
import android.support.v4.media.session.MediaSessionCompat;
import android.support.v4.media.session.PlaybackStateCompat;
import androidx.media.MediaBrowserServiceCompat;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * v2.0.0: Android Auto 🚗 — browse tree (Recent / Liked / Pinned+Followed artists / Playlists / Queue)
 * + media session (play/pause/next/prev/seek + voice search). Asli playback WebView player karta hai;
 * car ke command DhunExtrasPlugin.dispatch se JS tak jaate hain, state JS se yahan aata hai.
 */
public class DhunCarService extends MediaBrowserServiceCompat {
    public static final String K_CAR = "car_json";
    public static final String K_STATE = "car_state";
    private static MediaSessionCompat session;
    private static Context appCtx;

    @Override public void onCreate() {
        super.onCreate();
        appCtx = getApplicationContext();
        session = new MediaSessionCompat(this, "DhunCar");
        session.setFlags(MediaSessionCompat.FLAG_HANDLES_MEDIA_BUTTONS | MediaSessionCompat.FLAG_HANDLES_TRANSPORT_CONTROLS);
        session.setCallback(new MediaSessionCompat.Callback() {
            @Override public void onPlay() { cmd("play", null, null, null, 0); }
            @Override public void onPause() { cmd("pause", null, null, null, 0); }
            @Override public void onSkipToNext() { cmd("next", null, null, null, 0); }
            @Override public void onSkipToPrevious() { cmd("prev", null, null, null, 0); }
            @Override public void onSeekTo(long pos) { cmd("seek", null, null, null, pos / 1000); }
            @Override public void onStop() { cmd("pause", null, null, null, 0); }
            @Override public void onPlayFromMediaId(String mediaId, Bundle extras) { playMediaId(mediaId); }
            @Override public void onPlayFromSearch(String query, Bundle extras) { cmd("search", null, null, query == null ? "" : query, 0); }
        });
        setSessionToken(session.getSessionToken());
        session.setActive(true);
        applyState(readJson(K_STATE));
    }

    @Override public void onDestroy() {
        if (session != null) { session.setActive(false); session.release(); session = null; }
        super.onDestroy();
    }

    private void cmd(String action, String id, String list, String query, long pos) {
        try {
            JSONObject o = new JSONObject();
            o.put("action", action);
            if (id != null) o.put("id", id);
            if (list != null) o.put("list", list);
            if (query != null) o.put("query", query);
            if (pos > 0) o.put("pos", pos);
            DhunExtrasPlugin.dispatch(this, o);
        } catch (Exception ignored) {}
    }

    private void playMediaId(String mediaId) {
        if (mediaId == null) return;
        int bar = mediaId.indexOf('|');
        if (bar < 0) { cmd("play", null, null, null, 0); return; }
        String list = mediaId.substring(0, bar), id = mediaId.substring(bar + 1);
        if ("artist".equals(list)) cmd("artist", id, null, null, 0);
        else cmd("playId", id, list, null, 0);
    }

    private JSONObject readJson(String k) {
        try {
            String raw = DhunNotify.prefs(this).getString(k, null);
            return raw == null ? new JSONObject() : new JSONObject(raw);
        } catch (Exception e) { return new JSONObject(); }
    }

    /** JS se aaya playback state car screen par. Service band ho to prefs me rehta hai, onCreate pe lag jata hai. */
    public static void updateState(Context c, String json) {
        try { DhunNotify.prefs(c).edit().putString(K_STATE, json).apply(); } catch (Exception ignored) {}
        if (session == null) return;
        try { applyState(new JSONObject(json)); } catch (Exception ignored) {}
    }

    private static void applyState(JSONObject st) {
        if (session == null || st == null) return;
        try {
            String title = st.optString("title", "Dhun");
            MediaMetadataCompat.Builder mb = new MediaMetadataCompat.Builder()
                .putString(MediaMetadataCompat.METADATA_KEY_TITLE, title)
                .putString(MediaMetadataCompat.METADATA_KEY_DISPLAY_TITLE, title)
                .putString(MediaMetadataCompat.METADATA_KEY_ARTIST, st.optString("artist", ""))
                .putString(MediaMetadataCompat.METADATA_KEY_DISPLAY_SUBTITLE, st.optString("artist", ""))
                .putString(MediaMetadataCompat.METADATA_KEY_ALBUM, st.optString("album", ""))
                .putLong(MediaMetadataCompat.METADATA_KEY_DURATION, Math.max(0, st.optLong("dur", 0)) * 1000);
            String art = st.optString("art", "");
            if (art.startsWith("https://")) {
                mb.putString(MediaMetadataCompat.METADATA_KEY_ALBUM_ART_URI, art);
                mb.putString(MediaMetadataCompat.METADATA_KEY_DISPLAY_ICON_URI, art);
            }
            session.setMetadata(mb.build());
            boolean playing = st.optBoolean("playing", false);
            long actions = PlaybackStateCompat.ACTION_PLAY | PlaybackStateCompat.ACTION_PAUSE
                | PlaybackStateCompat.ACTION_PLAY_PAUSE | PlaybackStateCompat.ACTION_SKIP_TO_NEXT
                | PlaybackStateCompat.ACTION_SKIP_TO_PREVIOUS | PlaybackStateCompat.ACTION_SEEK_TO
                | PlaybackStateCompat.ACTION_PLAY_FROM_MEDIA_ID | PlaybackStateCompat.ACTION_PLAY_FROM_SEARCH;
            session.setPlaybackState(new PlaybackStateCompat.Builder()
                .setActions(actions)
                .setState(playing ? PlaybackStateCompat.STATE_PLAYING : PlaybackStateCompat.STATE_PAUSED,
                    Math.max(0, st.optLong("pos", 0)) * 1000, playing ? 1f : 0f, SystemClock.elapsedRealtime())
                .build());
        } catch (Exception ignored) {}
    }

    @Override public BrowserRoot onGetRoot(String pkg, int uid, Bundle rootHints) {
        // Sirf Android Auto host / apna app — browse data user ki apni lists hain
        if (pkg != null && (pkg.equals(getPackageName())
            || pkg.startsWith("com.google.android.projection.gearhead")
            || pkg.equals("com.google.android.gms.car")
            || pkg.equals("com.google.android.apps.automotive.templates.host"))) {
            return new BrowserRoot("root", null);
        }
        return null;
    }

    private MediaBrowserCompat.MediaItem browsable(String id, String title, String sub) {
        MediaDescriptionCompat d = new MediaDescriptionCompat.Builder()
            .setMediaId(id).setTitle(title).setSubtitle(sub).build();
        return new MediaBrowserCompat.MediaItem(d, MediaBrowserCompat.MediaItem.FLAG_BROWSABLE);
    }

    private MediaBrowserCompat.MediaItem playable(String list, JSONObject t) {
        MediaDescriptionCompat.Builder b = new MediaDescriptionCompat.Builder()
            .setMediaId(list + "|" + t.optString("id"))
            .setTitle(t.optString("title", "Gaana"))
            .setSubtitle(t.optString("artist", ""))
            .setDescription(t.optString("album", ""));
        String thumb = t.optString("thumb", "");
        if (thumb.startsWith("https://")) b.setIconUri(Uri.parse(thumb));
        return new MediaBrowserCompat.MediaItem(b.build(), MediaBrowserCompat.MediaItem.FLAG_PLAYABLE);
    }

    private void addTracks(List<MediaBrowserCompat.MediaItem> out, String list, JSONArray arr) {
        if (arr == null) return;
        for (int i = 0; i < arr.length(); i++) {
            JSONObject t = arr.optJSONObject(i);
            if (t != null && !t.optString("id").isEmpty()) out.add(playable(list, t));
        }
    }

    @Override public void onLoadChildren(String parentId, Result<List<MediaBrowserCompat.MediaItem>> result) {
        List<MediaBrowserCompat.MediaItem> out = new ArrayList<>();
        JSONObject car = readJson(K_CAR);
        try {
            if ("root".equals(parentId)) {
                if (car.optJSONArray("queue") != null && car.optJSONArray("queue").length() > 0)
                    out.add(browsable("queue", "▶️ Abhi chal raha hai", "Queue"));
                out.add(browsable("recent", "🕐 Recently Played", "Haal me sune gaane"));
                out.add(browsable("liked", "♥ Liked Songs", "Pasandida gaane"));
                out.add(browsable("follows", "⭐ Mere Artists", "Pinned pehle"));
                out.add(browsable("playlists", "🎵 Playlists", "Meri playlists"));
            } else if ("recent".equals(parentId) || "liked".equals(parentId) || "queue".equals(parentId)) {
                addTracks(out, parentId, car.optJSONArray(parentId));
            } else if ("follows".equals(parentId)) {
                JSONArray f = car.optJSONArray("follows");
                if (f != null) for (int i = 0; i < f.length(); i++) {
                    JSONObject a = f.optJSONObject(i); if (a == null) continue;
                    MediaDescriptionCompat.Builder b = new MediaDescriptionCompat.Builder()
                        .setMediaId("artist|" + a.optString("id"))
                        .setTitle((a.optInt("pin") == 1 ? "📌 " : "") + a.optString("name", "Artist"))
                        .setSubtitle("Sab chalao");
                    String img = a.optString("image", "");
                    if (img.startsWith("https://")) b.setIconUri(Uri.parse(img));
                    out.add(new MediaBrowserCompat.MediaItem(b.build(), MediaBrowserCompat.MediaItem.FLAG_PLAYABLE));
                }
            } else if ("playlists".equals(parentId)) {
                JSONArray ps = car.optJSONArray("playlists");
                if (ps != null) for (int i = 0; i < ps.length(); i++) {
                    JSONObject p = ps.optJSONObject(i); if (p == null) continue;
                    JSONArray tr = p.optJSONArray("tracks");
                    out.add(browsable("pl:" + p.optString("id"), p.optString("name", "Playlist"),
                        (tr == null ? 0 : tr.length()) + " gaane"));
                }
            } else if (parentId.startsWith("pl:")) {
                String pid = parentId.substring(3);
                JSONArray ps = car.optJSONArray("playlists");
                if (ps != null) for (int i = 0; i < ps.length(); i++) {
                    JSONObject p = ps.optJSONObject(i);
                    if (p != null && pid.equals(p.optString("id"))) { addTracks(out, parentId, p.optJSONArray("tracks")); break; }
                }
            }
        } catch (Exception ignored) {}
        result.sendResult(out);
    }

    @Override public void onSearch(String query, Bundle extras, Result<List<MediaBrowserCompat.MediaItem>> result) {
        List<MediaBrowserCompat.MediaItem> out = new ArrayList<>();
        String q = query == null ? "" : query.toLowerCase().trim();
        JSONObject car = readJson(K_CAR);
        try {
            for (String list : new String[]{"recent", "liked", "queue"}) {
                JSONArray arr = car.optJSONArray(list); if (arr == null) continue;
                for (int i = 0; i < arr.length() && out.size() < 20; i++) {
                    JSONObject t = arr.optJSONObject(i); if (t == null) continue;
                    String hay = (t.optString("title") + " " + t.optString("artist")).toLowerCase();
                    if (q.isEmpty() || hay.contains(q)) out.add(playable(list, t));
                }
            }
        } catch (Exception ignored) {}
        result.sendResult(out);
    }
}
