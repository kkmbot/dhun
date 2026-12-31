package app.dhun.music

import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import java.io.ByteArrayInputStream
import java.io.IOException
import java.io.InputStream

/**
 * v2.2: WebView ka <audio> `https://dhunyt.local/a?id=VIDEO` se sunta hai; yahan phone par hi YouTube ka audio-only
 * stream bounded Range tukdon me aata hai (googlevideo badi/khuli range pe beech me 403 deta hai). Range/206 poora
 * support (seek + lock screen), 403 pe pehle chhota tukda, phir ek naya URL (fresh extract) aur usi byte se aage.
 * Isse Dhun ka ek hi player pipeline (queue, autoplay, lyrics, speed, MediaSession / foreground service) chalta rehta hai.
 */
object YtAudioProxy {
    const val HOST = "dhunyt.local"
    private const val CHUNK = 1024 * 1024
    private const val FLOOR = 128 * 1024
    private const val MAX_REFRESH = 2

    private fun fetch(s: YtAudioCore.Stream, from: Long, to: Long): okhttp3.Response =
        YtAudioCore.http.newCall(
            okhttp3.Request.Builder().url(s.url)
                .header("User-Agent", YtAudioCore.UA)
                .header("Accept", "*/*")
                .header("Accept-Encoding", "identity")
                .header("Range", "bytes=$from-$to")
                .build()
        ).execute()

    private fun total(s: YtAudioCore.Stream): Long {
        if (s.length > 0) return s.length
        fetch(s, 0, 0).use { r ->
            if (r.code == 403) throw IOException("403")
            val cr = r.header("Content-Range") ?: ""
            val t = cr.substringAfterLast('/', "").trim().toLongOrNull() ?: 0L
            if (t > 0) s.length = t
        }
        return s.length
    }

    private class Chunked(val id: String, var s: YtAudioCore.Stream, var pos: Long, val end: Long) : InputStream() {
        var chunk = CHUNK; var refreshes = 0
        var cur: InputStream? = null; var resp: okhttp3.Response? = null; var left = 0L

        private fun closeCur() { try { cur?.close() } catch (_: Exception) {}; try { resp?.close() } catch (_: Exception) {}; cur = null; resp = null; left = 0 }

        private fun open(): Boolean {
            closeCur()
            if (pos > end) return false
            while (true) {
                val to = minOf(end, pos + chunk - 1)
                val r = try { fetch(s, pos, to) } catch (e: IOException) { null }
                val code = r?.code ?: -1
                if (r != null && (code == 206 || code == 200)) {
                    resp = r; cur = r.body?.byteStream()
                    if (code == 200 && pos > 0) { var k = pos; while (k > 0) { val n = cur!!.skip(k); if (n <= 0) break; k -= n } }
                    left = to - pos + 1; return true
                }
                r?.close()
                if (code == 403 && chunk > FLOOR) { chunk = maxOf(FLOOR, chunk / 2); continue }
                if (refreshes >= MAX_REFRESH) throw IOException("yt stream $code")
                refreshes++; chunk = CHUNK
                s = try { YtAudioCore.resolve(id, true) } catch (e: Exception) { throw IOException(e.message) }
            }
        }

        override fun read(): Int { val b = ByteArray(1); val n = read(b, 0, 1); return if (n <= 0) -1 else (b[0].toInt() and 0xff) }

        override fun read(b: ByteArray, off: Int, len: Int): Int {
            while (true) {
                if (pos > end) return -1
                if (cur == null || left <= 0) { if (!open()) return -1 }
                val n = try { cur!!.read(b, off, minOf(len.toLong(), left).toInt()) } catch (e: IOException) { -1 }
                if (n > 0) { pos += n; left -= n; return n }
                closeCur()
            }
        }

        override fun close() = closeCur()
    }

    fun intercept(req: WebResourceRequest): WebResourceResponse {
        val id = req.url.getQueryParameter("id") ?: ""
        var range: String? = null
        req.requestHeaders?.forEach { (k, v) -> if (k.equals("range", true)) range = v }
        return try {
            var s = YtAudioCore.resolve(id, false)
            var t = try { total(s) } catch (e: IOException) { 0L }
            if (t <= 0) { s = YtAudioCore.resolve(id, true); t = total(s) }
            if (t <= 0) return err(502, "size unknown")
            var start = 0L; var end = t - 1; var partial = false
            range?.let { rg ->
                Regex("bytes=(\\d*)-(\\d*)").find(rg)?.let { m ->
                    partial = true
                    val a = m.groupValues[1]; val b = m.groupValues[2]
                    if (a.isEmpty() && b.isNotEmpty()) start = maxOf(0L, t - b.toLong())
                    else { start = a.toLongOrNull() ?: 0L; if (b.isNotEmpty()) end = minOf(t - 1, b.toLong()) }
                }
            }
            if (start >= t || start > end) {
                return WebResourceResponse(s.mime, null, 416, "Range Not Satisfiable", mapOf("Content-Range" to "bytes */$t", "Access-Control-Allow-Origin" to "*"), ByteArrayInputStream(ByteArray(0)))
            }
            val h = mutableMapOf(
                "Access-Control-Allow-Origin" to "*",
                "Accept-Ranges" to "bytes",
                "Cache-Control" to "no-store",
                "Content-Length" to (end - start + 1).toString()
            )
            if (partial) h["Content-Range"] = "bytes $start-$end/$t"
            WebResourceResponse(s.mime, null, if (partial) 206 else 200, if (partial) "Partial Content" else "OK", h, Chunked(id, s, start, end))
        } catch (e: Exception) {
            err(502, e.message ?: "yt error")
        }
    }

    private fun err(code: Int, msg: String) = WebResourceResponse("text/plain", "utf-8", code, "Bad Gateway",
        mapOf("Access-Control-Allow-Origin" to "*"), ByteArrayInputStream(msg.toByteArray()))
}
