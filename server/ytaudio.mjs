// v2.2 — Layer 3: YouTube AUDIO-ONLY proxy for the website / iPhone PWA.
// GET|HEAD /api/yt/stream?id=<videoId>  -> audio/mp4 (itag 140 m4a) with full Range support (206, Content-Range,
// Accept-Ranges, HEAD, CORS). iPhone Safari probes "Range: bytes=0-1" first and needs 206 for seek + lock screen.
// Extraction: yt-dlp + bgutil-ytdlp-pot-provider (PO-token sidecar on 127.0.0.1:4416). Both are installed by this
// file at runtime into DATA_DIR/yt-tools (works even if the host ignores the Dockerfile / overrides the start command).
// GET /api/yt/status -> tool + sidecar health (no secrets).
import fs from "node:fs";
import path from "node:path";
import { spawn, execFile } from "node:child_process";

const BG_VER = process.env.BGUTIL_VERSION || "2.0.2";
const BG_PORT = Number(process.env.BGUTIL_PORT || 4416);
const UPD_EVERY = 3 * 86400e3; // yt-dlp ko har 3 din me naya (YouTube jaldi badalta hai)
const CHUNK = 4 * 1024 * 1024; // upstream bounded ranges (googlevideo bina range/badi range pe kabhi-kabhi 403 deta hai)
const MAX_PROCS = 3;
const PROXY = process.env.YT_PROXY_URL || process.env.YT_PROXY || ""; // http(s):// ya socks5:// residential proxy — yt-dlp aur googlevideo bytes dono isi se
const DEADLINE = Number(process.env.YT_TIMEOUT_MS || 10000); // naya gaana itni der me na nikle to turant saaf error (player agle step pe), extraction peeche chalta rehta hai
let upDispatcher = null, upFetchImpl = null;
async function proxyFetch() {
  if (upFetchImpl) return upFetchImpl;
  if (!PROXY) return (upFetchImpl = fetch);
  try { const u = await import("undici"); upDispatcher = /^socks5h?:/i.test(PROXY) ? new u.Socks5ProxyAgent(PROXY) : new u.ProxyAgent(PROXY); upFetchImpl = (url, o) => u.fetch(url, { ...o, dispatcher: upDispatcher }); }
  catch (e) { console.warn("[yt] proxy agent failed:", e.message); upFetchImpl = fetch; }
  return upFetchImpl;
}

let TOOLS = "", YTDLP = "", PLUG = "", BGDIR = "";
const st = { ready: false, step: "init", ytdlp: "", bg: "down", bgPid: 0, lastErr: "", lastOk: 0, resolves: 0, fails: 0 };
const cache = new Map(); // id -> { url, headers, size, mime, exp }
const inflight = new Map();
let procs = 0; const waiters = [];
const slot = () => procs < MAX_PROCS ? (procs++, Promise.resolve()) : new Promise(r => waiters.push(r));
const free = () => { const w = waiters.shift(); if (w) w(); else procs--; };

const log = (...a) => console.log("[yt]", ...a);
const run = (cmd, args, opt = {}) => new Promise((res, rej) => {
  execFile(cmd, args, { maxBuffer: 64 * 1024 * 1024, timeout: opt.timeout || 600000, cwd: opt.cwd, env: { ...process.env, ...(opt.env || {}) } }, (e, so, se) => e ? rej(Object.assign(e, { stderr: String(se || "") })) : res(String(so || "")));
});
async function download(url, file) {
  const r = await fetch(url, { redirect: "follow" });
  if (!r.ok) throw new Error("download " + r.status + " " + url);
  const tmp = file + ".part"; fs.writeFileSync(tmp, Buffer.from(await r.arrayBuffer())); fs.renameSync(tmp, file);
}

async function ensureYtdlp() {
  const name = process.arch === "arm64" ? "yt-dlp_linux_aarch64" : "yt-dlp_linux";
  YTDLP = path.join(TOOLS, "yt-dlp");
  let age = Infinity; try { age = Date.now() - fs.statSync(YTDLP).mtimeMs; } catch {}
  if (age > UPD_EVERY) {
    st.step = "yt-dlp download";
    try { await download(`https://github.com/yt-dlp/yt-dlp/releases/latest/download/${name}`, YTDLP); fs.chmodSync(YTDLP, 0o755); }
    catch (e) { if (!fs.existsSync(YTDLP)) throw e; log("yt-dlp update failed, keeping old:", e.message); }
  }
  st.ytdlp = (await run(YTDLP, ["--version"], { timeout: 30000 })).trim();
}
async function ensurePlugin() {
  PLUG = path.join(TOOLS, "plugins");
  fs.mkdirSync(PLUG, { recursive: true });
  const f = path.join(PLUG, `bgutil-ytdlp-pot-provider-${BG_VER}.zip`);
  if (!fs.existsSync(f)) {
    st.step = "bgutil plugin";
    for (const old of fs.readdirSync(PLUG)) try { fs.unlinkSync(path.join(PLUG, old)); } catch {}
    await download(`https://github.com/Brainicism/bgutil-ytdlp-pot-provider/releases/download/${BG_VER}/bgutil-ytdlp-pot-provider.zip`, f);
  }
}
async function ensureBgServer() {
  BGDIR = path.join(TOOLS, `bgutil-${BG_VER}`, "server");
  if (fs.existsSync(path.join(BGDIR, "build", "main.js"))) return;
  st.step = "bgutil server build";
  const root = path.join(TOOLS, `bgutil-${BG_VER}`);
  fs.rmSync(root, { recursive: true, force: true }); fs.mkdirSync(root, { recursive: true });
  const tgz = path.join(TOOLS, "bgutil.tgz");
  await download(`https://codeload.github.com/Brainicism/bgutil-ytdlp-pot-provider/tar.gz/refs/tags/${BG_VER}`, tgz);
  await run("tar", ["xzf", tgz, "-C", root, "--strip-components=1"]); fs.unlinkSync(tgz);
  const npm = path.join(path.dirname(process.execPath), "npm");
  const npmCmd = fs.existsSync(npm) ? npm : "npm";
  await run(npmCmd, ["ci", "--no-audit", "--no-fund", "--include=dev"], { cwd: BGDIR, timeout: 900000, env: { NODE_ENV: "development" } });
  await run(npmCmd, ["exec", "--", "tsc"], { cwd: BGDIR, timeout: 300000 });
  if (!fs.existsSync(path.join(BGDIR, "build", "main.js"))) throw new Error("bgutil build missing");
}
let bgBackoff = 2000;
function startBg() {
  if (!BGDIR) return;
  const p = spawn(process.execPath, ["build/main.js", "--port", String(BG_PORT)], { cwd: BGDIR, stdio: ["ignore", "pipe", "pipe"] });
  st.bgPid = p.pid; st.bg = "starting";
  const up = d => { const s = String(d); if (/Started POT server/i.test(s)) { st.bg = "up"; bgBackoff = 2000; } };
  p.stdout.on("data", up); p.stderr.on("data", d => { up(d); const s = String(d).trim(); if (s) st.lastErr = "bgutil: " + s.slice(-200); });
  p.on("exit", code => { st.bg = "down (exit " + code + ")"; setTimeout(startBg, bgBackoff); bgBackoff = Math.min(bgBackoff * 2, 300000); });
}
export async function ytSetup(dataDir) {
  try {
    TOOLS = process.env.YT_TOOL_DIR || path.join(dataDir, "yt-tools");
    fs.mkdirSync(TOOLS, { recursive: true });
    if (process.env.YT_COOKIES_B64 && !process.env.YT_COOKIES_FILE) { // DeployHub env: base64 cookies.txt (throwaway Google account) — datacenter IP ka bot-check
      try { const f = path.join(TOOLS, "cookies.txt"); fs.writeFileSync(f, Buffer.from(process.env.YT_COOKIES_B64, "base64")); fs.chmodSync(f, 0o600); process.env.YT_COOKIES_FILE = f; st.cookies = true; } catch (e) { log("cookies:", e.message); }
    }
    await ensureYtdlp(); await ensurePlugin();
    try { await ensureBgServer(); startBg(); } catch (e) { st.lastErr = "bgutil setup: " + (e.stderr || e.message || e).toString().slice(-300); log(st.lastErr); }
    st.ready = true; st.step = "ready";
    log("ready", st.ytdlp, "bgutil", BG_VER);
    setInterval(() => ensureYtdlp().catch(e => log("yt-dlp refresh:", e.message)), 12 * 3600e3).unref();
  } catch (e) { st.step = "failed: " + st.step; st.lastErr = String(e.stderr || e.message || e).slice(-300); log("setup failed:", st.lastErr); setTimeout(() => ytSetup(dataDir), 10 * 60e3).unref(); }
}

// ---- extraction ------------------------------------------------------------------------------
const validId = id => /^[A-Za-z0-9_-]{11}$/.test(id || "");
// Datacenter IP par "Sign in to confirm you're not a bot" aaye to doosre YouTube clients se ek-ek baar (PO token sab me chalta hai)
const ALT_CLIENTS = (process.env.YT_ALT_CLIENTS || "tv_simply;web_safari,mweb").split(";").map(x => x.trim()).filter(Boolean);
let goodClient = ""; // jo client abhi chal raha hai, agli baar pehle wahi
async function extract(id) {
  if (!st.ready) throw new Error("yt tools not ready (" + st.step + ")");
  const order = [goodClient || process.env.YT_PLAYER_CLIENTS || "", ...ALT_CLIENTS].filter((c, i, l) => l.indexOf(c) === i);
  let last;
  for (const pc of order) {
    try { const v = await extractWith(id, pc); goodClient = pc; st.client = pc || "default"; return v; }
    catch (e) { last = e; if (!/not a bot|sign in|LOGIN_REQUIRED|Failed to extract any player|403|unavailable/i.test(String(e.message))) break; }
  }
  throw last;
}
async function extractWith(id, pc) {
  await slot();
  try {
    const args = [
      "-J", "--no-playlist", "--no-warnings", "--no-progress", "--skip-download",
      "-f", process.env.YT_FORMAT || "bestaudio[ext=m4a]/140/bestaudio[protocol^=http][vcodec=none]",
      "--plugin-dirs", PLUG,
      "--js-runtimes", "node:" + process.execPath,
      "--extractor-args", `youtubepot-bgutilhttp:base_url=http://127.0.0.1:${BG_PORT}`,
      "--socket-timeout", "15",
    ];
    if (pc) args.push("--extractor-args", "youtube:player_client=" + pc);
    if (process.env.YT_COOKIES_FILE && fs.existsSync(process.env.YT_COOKIES_FILE)) args.push("--cookies", process.env.YT_COOKIES_FILE);
    if (PROXY) args.push("--proxy", PROXY);
    args.push("https://www.youtube.com/watch?v=" + id);
    let out;
    try { out = await run(YTDLP, args, { timeout: 60000 }); }
    catch (e) { const m = String(e.stderr || e.message || e).split("\n").filter(l => /ERROR/.test(l)).pop() || String(e.message); throw new Error(m.slice(0, 300)); }
    const j = JSON.parse(out);
    const f = (j.requested_formats && j.requested_formats[0]) || j;
    if (!f.url || (f.vcodec && f.vcodec !== "none")) throw new Error("no audio-only format");
    let exp = Date.now() + 5 * 3600e3;
    try { const e = Number(new URL(f.url).searchParams.get("expire")) * 1000; if (e) exp = Math.min(exp, e - 10 * 60e3); } catch {}
    const v = { url: f.url, headers: f.http_headers || j.http_headers || {}, size: Number(f.filesize || 0) || 0, mime: f.ext === "m4a" || /mp4a/.test(f.acodec || "") ? "audio/mp4" : "audio/webm", exp, dur: j.duration || 0 };
    st.resolves++; st.lastOk = Date.now();
    return v;
  } finally { free(); }
}
const neg = new Map(); // id -> { err, until }: abhi-abhi fail hua to 10 min tak turant mana (player agle step pe jaldi jaye)
async function resolve(id, fresh) {
  const c = cache.get(id);
  if (!fresh && c && c.exp > Date.now()) return c;
  const n = neg.get(id); if (n && n.until > Date.now()) throw new Error(n.err);
  if (inflight.has(id)) return inflight.get(id);
  const p = extract(id).then(v => { cache.set(id, v); if (cache.size > 300) cache.delete(cache.keys().next().value); return v; })
    .catch(e => { st.fails++; st.lastErr = String(e.message || e); neg.set(id, { err: st.lastErr, until: Date.now() + 10 * 60e3 }); if (neg.size > 500) neg.delete(neg.keys().next().value); throw e; })
    .finally(() => inflight.delete(id));
  inflight.set(id, p); return p;
}
function upHeaders(v, range) {
  const h = {};
  for (const [k, x] of Object.entries(v.headers || {})) if (!/^(accept-encoding|range|host|content-length)$/i.test(k)) h[k] = x;
  h["accept-encoding"] = "identity"; if (range) h.range = range;
  return h;
}
async function upFetch(v, from, to, signal) { const f = await proxyFetch(); return f(v.url, { headers: upHeaders(v, `bytes=${from}-${to}`), signal, redirect: "follow" }); }
async function totalSize(id, v) {
  if (v.size > 0) return v.size;
  const r = await upFetch(v, 0, 0); const cr = r.headers.get("content-range") || ""; try { r.body && r.body.cancel(); } catch {}
  const m = /\/(\d+)\s*$/.exec(cr); if (m) { v.size = Number(m[1]); return v.size; }
  if (r.status === 403) throw Object.assign(new Error("upstream 403"), { code: 403 });
  throw new Error("size unknown (" + r.status + ")");
}

const CORS = { "access-control-allow-origin": "*", "access-control-allow-methods": "GET, HEAD, OPTIONS", "access-control-allow-headers": "range, content-type", "access-control-expose-headers": "content-length, content-range, accept-ranges, content-type" };
function jsonErr(res, code, msg) { if (res.headersSent) { try { res.destroy(); } catch {} return; } res.writeHead(code, { "content-type": "application/json", "cache-control": "no-store", ...CORS }); res.end(JSON.stringify({ error: msg })); }

// returns true when it handled the request
export async function ytHandle(req, res) {
  const u = new URL(req.url || "/", "http://x");
  if (u.pathname === "/api/yt/status") {
    res.writeHead(200, { "content-type": "application/json", "cache-control": "no-store", ...CORS });
    res.end(JSON.stringify({ ...st, bgutil: BG_VER, cached: cache.size, proxy: !!PROXY, deadlineMs: DEADLINE, lastOk: st.lastOk ? new Date(st.lastOk).toISOString() : "" }));
    return true;
  }
  if (u.pathname !== "/api/yt/stream") return false;
  const m = (req.method || "GET").toUpperCase();
  if (m === "OPTIONS") { res.writeHead(204, { ...CORS, "access-control-max-age": "86400" }); res.end(); return true; }
  if (m !== "GET" && m !== "HEAD") { jsonErr(res, 405, "method"); return true; }
  const id = u.searchParams.get("id") || "";
  if (!validId(id)) { jsonErr(res, 400, "bad id"); return true; }
  const ac = new AbortController(); let closed = false;
  res.on("close", () => { closed = true; ac.abort(); });
  try {
    const quick = p => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(Object.assign(new Error("timeout"), { code: 504 })), DEADLINE))]);
    let v = await quick(resolve(id, false)), total;
    try { total = await totalSize(id, v); } catch (e) { if (e.code !== 403) throw e; v = await resolve(id, true); total = await totalSize(id, v); }
    const rh = String(req.headers.range || "");
    let start = 0, end = total - 1, partial = false;
    const rm = /^bytes=(\d*)-(\d*)$/.exec(rh.trim());
    if (rm) {
      partial = true;
      if (rm[1] === "" && rm[2] !== "") { start = Math.max(0, total - Number(rm[2])); }
      else { start = Number(rm[1] || 0); if (rm[2] !== "") end = Math.min(total - 1, Number(rm[2])); }
      if (start >= total || start > end) { res.writeHead(416, { "content-range": `bytes */${total}`, "cache-control": "no-store", ...CORS }); res.end(); return true; }
    }
    const head = { "content-type": v.mime, "accept-ranges": "bytes", "content-length": String(end - start + 1), "cache-control": "no-store", ...CORS };
    if (partial) head["content-range"] = `bytes ${start}-${end}/${total}`;
    res.writeHead(partial ? 206 : 200, head);
    if (m === "HEAD") { res.end(); return true; }
    let pos = start, refresh = 0;
    while (pos <= end && !closed) {
      const to = Math.min(end, pos + CHUNK - 1);
      let r;
      try { r = await upFetch(v, pos, to, ac.signal); } catch (e) { if (closed) break; r = null; }
      if (!r || (r.status !== 206 && r.status !== 200)) {
        try { r && r.body && r.body.cancel(); } catch {}
        if (closed) break;
        if (refresh >= 2) throw new Error("upstream " + (r ? r.status : "network"));
        refresh++; v = await resolve(id, true); continue; // 403 / expired: fresh URL, same byte
      }
      let skip = r.status === 200 ? pos : 0; // server ignored the range
      const reader = r.body.getReader();
      let got = 0;
      while (!closed) {
        const { done, value } = await reader.read().catch(() => ({ done: true }));
        if (done) break;
        let buf = Buffer.from(value);
        if (skip) { if (buf.length <= skip) { skip -= buf.length; continue; } buf = buf.subarray(skip); skip = 0; }
        const room = to - pos + 1 - got; if (buf.length > room) buf = buf.subarray(0, room);
        got += buf.length;
        if (!res.write(buf)) await new Promise(r2 => { const d = () => { res.off("drain", d); res.off("close", d); r2(); }; res.on("drain", d); res.on("close", d); });
        if (got >= to - pos + 1) { try { await reader.cancel(); } catch {} break; }
      }
      if (got === 0) { if (refresh >= 2) throw new Error("upstream empty"); refresh++; v = await resolve(id, true); continue; }
      pos += got;
    }
    res.end();
  } catch (e) { if (!closed) jsonErr(res, e.code === 504 ? 504 : 502, "yt: " + String(e.message || e).slice(0, 200)); }
  return true;
}
