// v2.0.3 — optional: YouTube login cookies (Netscape cookies.txt) se InnerTube /player datacenter IP par bhi chalta hai.
// yt-dlp / Invidious ka maan-upay: "Sign in to confirm you're not a bot" cookies ke saath nahi aata.
// Setup: browser me YouTube login (chhota/alu ka account) → "Get cookies.txt LOCALLY" extension se export →
//   server ke data folder me `youtube-cookies.txt` (ya Coolify env YT_COOKIES me poora paste, ya YT_COOKIES_FILE=path).
// Kuch set nahi → ye module kuch nahi karta.
import fs from "node:fs";
import crypto from "node:crypto";
import path from "node:path";

const DATA = process.env.DB_PATH ? path.dirname(process.env.DB_PATH) : (process.env.DATA_DIR || (fs.existsSync("/app/data") ? "/app/data" : path.join(process.cwd(), "data")));
const file = process.env.YT_COOKIES_FILE || (DATA ? DATA + "/youtube-cookies.txt" : "");
let raw = process.env.YT_COOKIES || "";
try { if (!raw && file && fs.existsSync(file)) raw = fs.readFileSync(file, "utf8"); } catch {}

export function parseCookies(txt) {
  const out = {}; const now = Date.now() / 1000;
  for (let line of String(txt || "").split(/\r?\n/)) {
    if (line.startsWith("#HttpOnly_")) line = line.slice(10);
    if (!line || line.startsWith("#")) continue;
    const f = line.split("\t");
    if (f.length < 7) continue;
    const [domain, , path, secure, expiry, name, value] = f;
    if (!/youtube\.com$/.test(domain.trim()) || !name) continue;
    const exp = Number(expiry); if (exp > 0 && exp < now) continue;
    out[name] = value;
  }
  return out;
}

const jar = parseCookies(raw);
const sid = jar["__Secure-3PAPISID"] || jar["SAPISID"] || jar["__Secure-1PAPISID"] || "";
const scheme = jar["__Secure-3PAPISID"] ? "SAPISID3PHASH" : jar["SAPISID"] ? "SAPISIDHASH" : "SAPISID1PHASH";
const cookie = Object.entries(jar).filter(([k]) => k !== "LOGIN_INFO").map(([k, v]) => k + "=" + v).join("; ");

if (sid && cookie) {
  globalThis.__dhunYtAuth = origin => {
    const ts = String(Math.round(Date.now() / 1000));
    const hash = crypto.createHash("sha1").update(`${ts} ${sid} ${origin}`).digest("hex");
    return { cookie, authorization: `${scheme} ${ts}_${hash}` };
  };
  console.log(`[yt-cookies] login cookies load hue (${Object.keys(jar).length} cookies) — YouTube player requests authenticated jayenge`);
}
