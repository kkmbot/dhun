// v2.0.2 — YouTube ke requests (InnerTube /player + googlevideo chunks) WARP SOCKS5 proxy se.
//
// Kyun: YouTube datacenter IP par "Sign in to confirm you're not a bot" (LOGIN_REQUIRED) deta hai — client koi bhi ho.
// Invidious community ka maan-upay: egress ko Cloudflare WARP se badal do (server/start.sh wireproxy ko 127.0.0.1:25344
// par SOCKS5 deta hai). Yahan Node ka built-in fetch SOCKS nahi jaanta, isliye chhota SOCKS5 client + https.request.
//
// Fail-safe: proxy set nahi (YT_SOCKS khali), ya lagatar fail ho → sab kuch pehle jaisa direct fetch se. Koi dep nahi.
import net from "node:net";
import tls from "node:tls";
import https from "node:https";
import { Readable } from "node:stream";

const addr = () => process.env.YT_SOCKS || ""; // yt-warp.mjs runtime par set karta hai (start ke baad bhi)
let bad = 0, badUntil = 0;

function socksConnect(host, port, timeout) {
  return new Promise((res, rej) => {
    const [h, p] = addr().split(":");
    const s = net.connect({ host: h, port: Number(p) || 1080 });
    const t = setTimeout(() => { s.destroy(); rej(new Error("socks timeout")); }, timeout);
    let step = 0;
    const fail = e => { clearTimeout(t); s.destroy(); rej(e); };
    s.once("error", fail); s.once("close", () => { clearTimeout(t); if (step < 3) rej(new Error("socks closed")); });
    s.once("connect", () => s.write(Buffer.from([5, 1, 0])));
    s.on("data", function onData(buf) {
      if (step === 0) {
        if (buf[0] !== 5 || buf[1] !== 0) return fail(new Error("socks greeting"));
        step = 1; s.removeListener("data", onData); s.on("data", onData);
        const d = Buffer.from(host, "utf8");
        const q = Buffer.alloc(7 + d.length);
        q.set([5, 1, 0, 3, d.length], 0); d.copy(q, 5); q.writeUInt16BE(port, 5 + d.length);
        s.write(q);
      } else if (step === 1) {
        if (buf.length < 4) return;
        if (buf[1] !== 0) return fail(new Error("socks reply " + buf[1]));
        const kind = buf[3]; const need = kind === 1 ? 8 : kind === 4 ? 20 : 5 + buf[4] + 2;
        if (buf.length < need) return;
        step = 3; s.removeListener("data", onData); s.removeListener("error", fail); s.removeListener("close", fail);
        clearTimeout(t); res(s);
      }
    });
  });
}

function viaSocks(url, opt = {}) {
  return new Promise(async (res, rej) => {
    let raw;
    try { raw = await socksConnect(url.hostname, Number(url.port) || 443, 9000); } catch (e) { return rej(e); }
    const body = opt.body;
    const headers = { host: url.hostname, ...opt.headers }; // custom socket par Node Host khud nahi lagata (warna 404)
    if (body != null && headers["content-length"] == null) headers["content-length"] = Buffer.byteLength(body);
    const sock = tls.connect({ socket: raw, servername: url.hostname });
    sock.once("error", e => { raw.destroy(); rej(e); });
    const req = https.request({ method: opt.method || "GET", path: url.pathname + url.search, headers, createConnection: () => sock, signal: opt.signal }, r => {
      const h = new Headers(); for (const [k, v] of Object.entries(r.headers)) { if (v != null) h.set(k, Array.isArray(v) ? v.join(", ") : String(v)); }
      res(new Response(Readable.toWeb(r), { status: r.statusCode, headers: h }));
    });
    req.once("error", rej);
    if (body != null) req.write(body);
    req.end();
  });
}

/** fetch-compatible, sirf YouTube hosts ke liye. */
export async function yfetch(url, opt = {}) {
  const u = new URL(url);
  if (!addr() || !/(^|\.)(youtube\.com|youtubei\.com|googlevideo\.com|ytimg\.com)$/.test(u.hostname)) return fetch(url, opt);
  if (bad >= 3 && Date.now() < badUntil) return fetch(url, opt);
  try { const r = await viaSocks(u, opt); bad = 0; return r; } catch (e) { if (++bad >= 3) { badUntil = Date.now() + 10 * 60_000; console.warn("[yt-socks] proxy lagatar fail — 10 min direct", e.message); } throw e; }
}

export const setYTsocks = a => { if (a) { process.env.YT_SOCKS = a; console.log("[yt-socks] YouTube requests via SOCKS5 " + a); } };
