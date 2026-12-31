package app.dhun.music

import android.net.Uri
import okhttp3.OkHttpClient
import okhttp3.RequestBody.Companion.toRequestBody
import org.schabi.newpipe.extractor.MediaFormat
import org.schabi.newpipe.extractor.NewPipe
import org.schabi.newpipe.extractor.ServiceList
import org.schabi.newpipe.extractor.downloader.Downloader
import org.schabi.newpipe.extractor.downloader.Request
import org.schabi.newpipe.extractor.downloader.Response
import org.schabi.newpipe.extractor.localization.ContentCountry
import org.schabi.newpipe.extractor.localization.Localization
import org.schabi.newpipe.extractor.stream.DeliveryMethod
import org.schabi.newpipe.extractor.stream.StreamInfo
import java.util.concurrent.ConcurrentHashMap
import java.util.concurrent.TimeUnit

/**
 * v2.2 Layer 2 — YouTube audio-only, phone par hi (user ka apna IP, server IP kabhi block nahi hota).
 * NewPipeExtractor + OkHttp downloader. Sirf audio stream (m4a / opus), sabse zyada bitrate, video kabhi nahi.
 * URL cache me tab tak jab tak uska `expire` param kehta hai (1 min pehle tak); 403 pe caller fresh=true se dobara.
 */
object YtAudioCore {
    const val UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:128.0) Gecko/20100101 Firefox/128.0"

    class Stream(val id: String, val url: String, val mime: String, val bitrate: Int, val expiresAt: Long) {
        @Volatile var length: Long = 0
    }

    val http: OkHttpClient = OkHttpClient.Builder()
        .connectTimeout(10, TimeUnit.SECONDS)
        .readTimeout(20, TimeUnit.SECONDS)
        .followRedirects(true)
        .retryOnConnectionFailure(true)
        .build()

    private val cache = ConcurrentHashMap<String, Stream>()
    private val locks = ConcurrentHashMap<String, Any>()
    @Volatile private var inited = false

    private class OkDownloader(private val c: OkHttpClient) : Downloader() {
        override fun execute(request: Request): Response {
            val b = okhttp3.Request.Builder().url(request.url()).header("User-Agent", UA)
            request.headers()?.forEach { (k, vs) ->
                if (k != null && vs != null) { b.removeHeader(k); vs.forEach { v -> b.addHeader(k, v) } }
            }
            val data = request.dataToSend()
            val method = request.httpMethod()
            val body = if (data != null) data.toRequestBody(null) else if (method == "POST" || method == "PUT") ByteArray(0).toRequestBody(null) else null
            b.method(method, body)
            c.newCall(b.build()).execute().use { r ->
                val text = if (method.equals("HEAD", true)) null else r.body?.string()
                return Response(r.code, r.message, r.headers.toMultimap(), text, r.request.url.toString())
            }
        }
    }

    private fun init() {
        if (inited) return
        synchronized(this) {
            if (!inited) { NewPipe.init(OkDownloader(http), Localization("en", "IN"), ContentCountry("IN")); inited = true }
        }
    }

    fun valid(id: String?) = id != null && Regex("[A-Za-z0-9_-]{11}").matches(id)

    fun cached(id: String): Stream? = cache[id]?.takeIf { it.expiresAt > System.currentTimeMillis() }

    fun drop(id: String) { cache.remove(id) }

    /** Blocking — background thread se hi bulao. */
    fun resolve(id: String, fresh: Boolean): Stream {
        require(valid(id)) { "bad id" }
        if (!fresh) cached(id)?.let { return it }
        val lock = locks.getOrPut(id) { Any() }
        synchronized(lock) {
            if (!fresh) cached(id)?.let { return it }
            init()
            val info = StreamInfo.getInfo(ServiceList.YouTube, "https://www.youtube.com/watch?v=$id")
            val best = info.getAudioStreams()
                .filter { it != null && it.isUrl() && it.getDeliveryMethod() == DeliveryMethod.PROGRESSIVE_HTTP }
                .filter { val f = it.getFormat(); f == MediaFormat.M4A || f == MediaFormat.WEBMA_OPUS || f == MediaFormat.WEBMA }
                .maxWithOrNull(compareBy({ maxOf(it.getAverageBitrate(), it.getBitrate()) }, { if (it.getFormat() == MediaFormat.M4A) 1 else 0 }))
                ?: throw Exception("no audio-only stream")
            val url = best.getContent()
            val exp = try { (Uri.parse(url).getQueryParameter("expire")?.toLong() ?: 0L) * 1000L } catch (e: Exception) { 0L }
            val until = if (exp > 0) exp - 60_000L else System.currentTimeMillis() + 3 * 3600_000L
            val mime = if (best.getFormat() == MediaFormat.M4A) "audio/mp4" else "audio/webm"
            val s = Stream(id, url, mime, maxOf(best.getAverageBitrate(), best.getBitrate()), until)
            cache[id] = s
            if (cache.size > 200) cache.keys.firstOrNull()?.let { cache.remove(it) }
            return s
        }
    }

}
