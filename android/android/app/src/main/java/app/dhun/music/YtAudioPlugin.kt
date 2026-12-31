package app.dhun.music

import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import java.util.concurrent.Executors

/**
 * v2.2 Layer 2 — JS: Capacitor.Plugins.YtAudio.resolve({ id, fresh }) -> { url, mime, bitrate, expiresAt }.
 * `url` = https://dhunyt.local/a?id=… (phone par hi chunked audio, YtAudioProxy). fresh=true = 403/expiry ke baad naya URL.
 */
@CapacitorPlugin(name = "YtAudio")
class YtAudioPlugin : Plugin() {
    private val pool = Executors.newFixedThreadPool(3)
    private var nonce = 0

    @PluginMethod
    fun resolve(call: PluginCall) {
        val id = call.getString("id") ?: ""
        val fresh = call.getBoolean("fresh", false) ?: false
        if (!YtAudioCore.valid(id)) { call.reject("bad id"); return }
        pool.execute {
            try {
                val s = YtAudioCore.resolve(id, fresh)
                val o = JSObject()
                val n = synchronized(this) { ++nonce }
                o.put("url", "https://${YtAudioProxy.HOST}/a?id=$id&n=$n")
                o.put("mime", s.mime)
                o.put("bitrate", s.bitrate)
                o.put("expiresAt", s.expiresAt)
                call.resolve(o)
            } catch (e: Throwable) {
                call.reject("yt: " + (e.message ?: e.javaClass.simpleName))
            }
        }
    }

    @PluginMethod
    fun drop(call: PluginCall) { YtAudioCore.drop(call.getString("id") ?: ""); call.resolve() }
}
