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
import { ytSetup, ytHandle } from "./ytaudio.mjs"; // v2.2: YouTube audio-only proxy (Layer 3)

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
    const pinned = ext !== ".html" && ext !== ".json" && ext !== ".apk" && /[?&]v=/.test(u.search); // ?v=NN wale assets kabhi nahi badalte -> 1 saal cache (repeat visit fast)
    return new Response(buf, {
      status: 200,
      headers: {
        "content-type": MIME[ext] || "application/octet-stream",
        "content-length": String(buf.length),
        "cache-control": ext === ".html" ? "no-cache" : pinned ? "public, max-age=31536000, immutable" : "public, max-age=3600",
        "access-control-allow-origin": "*",
        ...(ext === ".apk" ? { "content-encoding": "identity", "cache-control": "no-cache, no-transform" } : {}),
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

// --- MongoDB (v2.0): user-data mirror — deployment badalne par bhi sab data wapas (mirror-on-write + restore-on-boot) ---
let MONGO = null;
if (process.env.MONGODB_URI) {
  try {
    const { MongoClient } = await import("mongodb");
    const mc = new MongoClient(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
    await mc.connect();
    const mo = mc.db("dhun");
    const C = { people: mo.collection("people"), users: mo.collection("users"), udata: mo.collection("udata"), dls: mo.collection("dls"), devices: mo.collection("devices"), files: mo.collection("files") };
    const jt = async (fn, tag) => { try { return await fn(); } catch (e) { console.warn("[mongo]", tag, e.message); return null; } };
    MONGO = {
      getU: chat_id => jt(() => C.udata.findOne({ chat_id }), "getU"),
      putU: (chat_id, liked, playlists, recent, rev, at) => jt(() => C.udata.updateOne({ chat_id }, { $set: { chat_id, liked, playlists, recent, rev, at } }, { upsert: true }), "putU"),
      addDl: row => jt(() => C.dls.updateOne({ chat_id: row.chat_id, id: row.id }, { $set: row }, { upsert: true }), "addDl"),
      upsertPerson: p => jt(() => C.people.updateOne({ chat_id: p.chat_id }, { $set: p }, { upsert: true }), "upsertPerson"),
      upsertUser: u => jt(() => C.users.updateOne({ code: u.code }, { $set: u }, { upsert: true }), "upsertUser"),
      upsertDevice: dv => jt(() => C.devices.updateOne({ did: dv.did }, { $set: dv }, { upsert: true }), "upsertDevice"),
      counts: () => jt(async () => ({ people: await C.people.countDocuments(), users: await C.users.countDocuments(), udata: await C.udata.countDocuments(), dls: await C.dls.countDocuments(), devices: await C.devices.countDocuments(), files: await C.files.countDocuments() }), "counts"),
      backfill: async d => {
        const out = {};
        const one = async (t, col, key) => { const rs = ((await d.prepare(`SELECT * FROM ${t}`).all()).results) || []; for (const r of rs) await col.updateOne({ [key]: r[key] }, { $set: r }, { upsert: true }); return rs.length; };
        out.people = await one("people", C.people, "chat_id");
        out.users = await one("users", C.users, "code");
        out.devices = await one("devices", C.devices, "did");
        const two = async (t, col, keys) => { const rs = ((await d.prepare(`SELECT * FROM ${t}`).all()).results) || []; for (const r of rs) await col.updateOne(Object.fromEntries(keys.map(k => [k, r[k]])), { $set: r }, { upsert: true }); return rs.length; };
        out.udata = await two("udata", C.udata, ["chat_id"]);
        out.dls = await two("dls", C.dls, ["chat_id", "id"]);
        out.files = await two("files", C.files, ["sid", "q"]);
        return out;
      },
      restore: async d => {
        const out = {};
        const us = (await jt(() => C.udata.find({}).toArray(), "r-udata")) || [];
        for (const r of us) { const ex = await d.prepare("SELECT rev FROM udata WHERE chat_id = ?").bind(r.chat_id).first(); if (!ex || (r.rev || 0) >= (ex.rev || 0)) await d.prepare("INSERT INTO udata (chat_id, liked, playlists, recent, rev, at) VALUES (?,?,?,?,?,?) ON CONFLICT(chat_id) DO UPDATE SET liked = excluded.liked, playlists = excluded.playlists, recent = excluded.recent, rev = excluded.rev, at = excluded.at").bind(r.chat_id, r.liked || "[]", r.playlists || "[]", r.recent || "[]", r.rev || 0, r.at || Date.now()).run(); }
        out.udata = us.length;
        const ps = (await jt(() => C.people.find({}).toArray(), "r-people")) || [];
        for (const r of ps) await d.prepare("INSERT INTO people (chat_id, username, name, first_at, last_seen, blocked, connected) VALUES (?,?,?,?,?,?,?) ON CONFLICT(chat_id) DO UPDATE SET username = excluded.username, name = excluded.name, first_at = COALESCE(people.first_at, excluded.first_at), last_seen = MAX(COALESCE(people.last_seen, 0), COALESCE(excluded.last_seen, 0)), blocked = MAX(people.blocked, excluded.blocked), connected = MAX(people.connected, excluded.connected)").bind(r.chat_id, r.username || "", r.name || "", r.first_at || Date.now(), r.last_seen || 0, r.blocked ? 1 : 0, r.connected ? 1 : 0).run().catch(() => {});
        out.people = ps.length;
        const usr = (await jt(() => C.users.find({}).toArray(), "r-users")) || [];
        for (const r of usr) await d.prepare("INSERT INTO users (code, chat_id, username, name, created, linked) VALUES (?,?,?,?,?,?) ON CONFLICT(code) DO UPDATE SET chat_id = COALESCE(excluded.chat_id, users.chat_id), username = excluded.username, name = excluded.name, created = COALESCE(users.created, excluded.created), linked = MAX(COALESCE(users.linked, 0), COALESCE(excluded.linked, 0))").bind(r.code, r.chat_id || 0, r.username || "", r.name || "", r.created || 0, r.linked || 0).run().catch(() => {});
        out.users = usr.length;
        const ds = (await jt(() => C.dls.find({}).toArray(), "r-dls")) || [];
        for (const r of ds) await d.prepare("INSERT OR IGNORE INTO dls (chat_id, id, sid, q, file_id, dm_mid, title, artist, album, dur, thumb, bytes, at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)").bind(r.chat_id, r.id, r.sid || r.id, r.q || "320", r.file_id || "", r.dm_mid || 0, r.title || "", r.artist || "", r.album || "", r.dur || 0, r.thumb || "", r.bytes || 0, r.at || Date.now()).run().catch(() => {});
        out.dls = ds.length;
        const dvs = (await jt(() => C.devices.find({}).toArray(), "r-dev")) || [];
        for (const r of dvs) await d.prepare("INSERT OR IGNORE INTO devices (did, first_at, last_at, pf, v, listen, chat_id, lday, ltoday, pings) VALUES (?,?,?,?,?,?,?,?,?,?)").bind(r.did, r.first_at || Date.now(), r.last_at || 0, r.pf || "", r.v || "", r.listen || 0, r.chat_id || 0, r.lday || 0, r.ltoday || 0, r.pings || 0).run().catch(() => {});
        out.devices = dvs.length;
        const fs = (await jt(() => C.files.find({}).toArray(), "r-files")) || [];
        for (const r of fs) await d.prepare("INSERT OR IGNORE INTO files (sid, q, file_id, mid, title, artist, album, dur, thumb, bytes, at) VALUES (?,?,?,?,?,?,?,?,?,?,?)").bind(r.sid, r.q, r.file_id || "", r.mid || 0, r.title || "", r.artist || "", r.album || "", r.dur || 0, r.thumb || "", r.bytes || 0, r.at || Date.now()).run().catch(() => {});
        out.files = fs.length;
        return out;
      },
    };
    console.log("[mongo] connected: dhun");
  } catch (e) { console.warn("[mongo] off:", e.message); MONGO = null; }
}
const env = { ...process.env, DB: db, ASSETS, MONGO };
if (MONGO) { // fresh/empty DB par Mongo se sab wapas (future deployments ke liye)
  try {
    const n0 = ((await db.prepare("SELECT (SELECT COUNT(*) FROM people) + (SELECT COUNT(*) FROM users) AS n").first()) || {}).n || 0;
    if (!n0) { const rr = await MONGO.restore(db); console.log("[mongo] fresh-boot restore:", JSON.stringify(rr)); }
  } catch (e) { console.warn("[mongo] boot restore skipped:", e.message); }
}
const ctx = {
  waitUntil(p) { try { Promise.resolve(p).catch(() => {}); } catch {} },
  passThroughOnException() {},
};

// --- HTTP <-> fetch adapter -----------------------------------------------------
const PORT = Number(process.env.PORT) || 3000;
const server = http.createServer(async (req, res) => {
  try { if ((req.url || "").startsWith("/api/yt/") && await ytHandle(req, res)) return; } catch (e) { if (!res.headersSent) res.writeHead(502, { "content-type": "application/json", "access-control-allow-origin": "*" }); try { res.end(JSON.stringify({ error: "yt: " + String((e && e.message) || e) })); } catch {} return; }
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
    const cl = out.headers.get("content-length"); // v79: APK jaise downloads ko size chahiye (app updater ka % isi se chalta hai)
    if (cl && /^\d+$/.test(cl) && /^(identity)?$/i.test(out.headers.get("content-encoding") || "")) h["content-length"] = cl;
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
if (process.env.YT_AUDIO !== "0") setTimeout(() => ytSetup(DATA_DIR).catch(() => {}), 3000); // background: tools install, server pehle se chal raha hota hai
// v2.2.2: periodic jobs (Cloudflare cron jaisa): admin ke add kiye gaane JioSaavn pe aa gaye? -> admin ko Telegram
const cron = () => { try { Promise.resolve(worker.scheduled && worker.scheduled({ cron: "6h" }, env, ctx)).then(r => r && console.log("[cron] cs check", JSON.stringify(r))).catch(e => console.warn("[cron]", e.message)); } catch (e) {} };
setTimeout(cron, 3 * 60e3).unref(); setInterval(cron, 6 * 3600e3).unref();
server.listen(PORT, () => console.log(`[dhun] listening on :${PORT} | driver=${driver} | db=${DB_FILE} | site=${SITE_DIR}`));

const bye = () => { try { server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 3000).unref(); } catch { process.exit(0); } };
process.on("SIGTERM", bye);
process.on("SIGINT", bye);
