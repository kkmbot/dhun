// Dhun on a plain Node HTTP server: runs site/_worker.js (written for Cloudflare
// Workers) by shimming env.DB (D1 -> local SQLite) and env.ASSETS (static files).
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { fileURLToPath } from "node:url";
import { webcrypto } from "node:crypto";
import { openD1 } from "./d1.mjs";
import worker from "../site/_worker.js";

// --- tiny Workers shims (worker code is fully self-contained) -----------------
if (!globalThis.crypto) globalThis.crypto = webcrypto;

class MemCache { // caches.default stand-in; every worker call site is try/catch-guarded
  constructor() { this.m = new Map(); }
  key(r) { return typeof r === "string" ? r : (r && r.url) || ""; }
  async match(k) { const v = this.m.get(this.key(k)); return v ? v.clone() : undefined; }
  async put(k, v) { try { this.m.set(this.key(k), v.clone ? v.clone() : v); if (this.m.size > 400) this.m.delete(this.m.keys().next().value); } catch {} }
  async delete(k) { return this.m.delete(this.key(k)); }
}
if (!globalThis.caches) globalThis.caches = {};
if (!globalThis.caches.default) globalThis.caches.default = new MemCache();

// --- static assets (ASSETS binding) -------------------------------------------
const SITE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "site");
const MIME = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".webmanifest": "application/manifest+json", ".xml": "application/xml",
  ".png": "image/png", ".webp": "image/webp", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml",
  ".ico": "image/x-icon", ".woff2": "font/woff2", ".woff": "font/woff", ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8", ".apk": "application/vnd.android.package-archive", ".sql": "text/plain; charset=utf-8",
};
function serveAssets(reqOrUrl) {
  try {
    const u = typeof reqOrUrl === "string" ? new URL(reqOrUrl) : new URL(reqOrUrl.url);
    let p = decodeURIComponent(u.pathname);
    if (p.endsWith("/")) p += "index.html";
    const file = path.normalize(path.join(SITE_DIR, p));
    if (file !== SITE_DIR && !file.startsWith(SITE_DIR + path.sep)) return new Response("not found", { status: 404 });
    const buf = fs.readFileSync(file);
    const ext = path.extname(file).toLowerCase();
    return new Response(buf, {
      status: 200,
      headers: {
        "content-type": MIME[ext] || "application/octet-stream",
        "cache-control": ext === ".html" ? "no-cache" : "public, max-age=3600",
        "access-control-allow-origin": "*",
      },
    });
  } catch {
    return new Response("not found", { status: 404 });
  }
}
const ASSETS = { fetch: req => Promise.resolve(serveAssets(req)) };

// --- database + env + ctx ------------------------------------------------------
const DATA_DIR = process.env.DB_PATH ? path.dirname(process.env.DB_PATH)
  : (process.env.DATA_DIR || (fs.existsSync("/app/data") ? "/app/data" : path.join(process.cwd(), "data")));
const DB_FILE = process.env.DB_PATH || path.join(DATA_DIR, "dhun.db");
const { db, driver } = await openD1(DB_FILE);

const env = { ...process.env, DB: db, ASSETS };
const ctx = {
  waitUntil(p) { try { Promise.resolve(p).catch(() => {}); } catch {} },
  passThroughOnException() {},
};

// --- HTTP <-> fetch adapter -----------------------------------------------------
const PORT = Number(process.env.PORT) || 3000;
const server = http.createServer(async (req, res) => {
  let request;
  try {
    const host = req.headers.host || `localhost:${PORT}`;
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) {
      if (Array.isArray(v)) v.forEach(x => headers.append(k, x));
      else if (v != null) headers.set(k, v);
    }
    const method = (req.method || "GET").toUpperCase();
    const init = { method, headers };
    if (method !== "GET" && method !== "HEAD") { init.body = Readable.toWeb(req); init.duplex = "half"; }
    request = new Request(`http://${host}${req.url || "/"}`, init);
  } catch (e) {
    res.writeHead(400, { "content-type": "application/json" }).end('{"error":"bad request"}');
    return;
  }
  try {
    const out = await worker.fetch(request, env, ctx);
    if (!out || typeof out.status !== "number") throw new Error("handler returned no Response");
    const h = {};
    const skip = new Set(["set-cookie", "content-length", "transfer-encoding", "connection", "keep-alive"]);
    for (const [k, v] of out.headers.entries()) if (!skip.has(k.toLowerCase())) h[k] = v;
    const cookies = typeof out.headers.getSetCookie === "function" ? out.headers.getSetCookie() : [];
    if (cookies.length) res.setHeader("set-cookie", cookies);
    res.writeHead(out.status, h);
    if (out.body && req.method !== "HEAD") {
      const stream = Readable.fromWeb(out.body);
      stream.on("error", () => { try { res.destroy(); } catch {} });
      stream.pipe(res);
    } else res.end();
  } catch (e) {
    if (!res.headersSent) res.writeHead(500, { "content-type": "application/json", "access-control-allow-origin": "*" });
    try { res.end(JSON.stringify({ error: String((e && e.message) || e) })); } catch {}
  }
});
server.requestTimeout = 120000;
server.headersTimeout = 30000;
server.listen(PORT, () => console.log(`[dhun] listening on :${PORT} | driver=${driver} | db=${DB_FILE} | site=${SITE_DIR}`));

const bye = () => { try { server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 3000).unref(); } catch { process.exit(0); } };
process.on("SIGTERM", bye);
process.on("SIGINT", bye);
