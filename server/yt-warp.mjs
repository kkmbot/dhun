// v2.0.6 — Cloudflare WARP tunnel (userspace wireproxy → SOCKS5) ko Node se hi start karta hai.
// Pehle ye shell start.sh karta tha, par Coolify ka Start Command override ho sakta hai (tunnel chalu hi nahi hota tha) —
// ab Node khud launch karta hai, to start command jo bhi ho, chalega.
// Fail-safe: binary nahi / register fail / handshake fail → reason set, aur sab direct fetch jaisa hi chalta rehta hai.
// Band karna ho to env YT_WARP=0.
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import net from "node:net";
import tls from "node:tls";

const WGCF = process.env.WGCF_BIN || "/usr/local/bin/wgcf";
const WP = process.env.WP_BIN || "/usr/local/bin/wireproxy";
const SOCKS = process.env.YT_WARP_ADDR || "127.0.0.1:25344";
const DATA = process.env.DB_PATH ? path.dirname(process.env.DB_PATH) : (process.env.DATA_DIR || (fs.existsSync("/app/data") ? "/app/data" : path.join(process.cwd(), "data")));
const DIR = path.join(DATA, "warp");
const fail = m => { process.env.YT_WARP_ERR = m; console.warn("[warp] " + m); };
const ok = () => { delete process.env.YT_WARP_ERR; };

const run = (bin, args, cwd, ms = 60000) => new Promise(res => {
  let p; try { p = spawn(bin, args, { cwd, stdio: ["ignore", "pipe", "pipe"] }); } catch (e) { return res(e.message); }
  const t = setTimeout(() => { try { p.kill("SIGKILL"); } catch {} res("timeout"); }, ms);
  let out = ""; p.stdout.on("data", d => out += d); p.stderr.on("data", d => out += d);
  p.on("error", e => { clearTimeout(t); res(e.message); });
  p.on("exit", c => { clearTimeout(t); res(c === 0 ? "" : (out.split("\n").filter(Boolean).slice(-1)[0] || "exit " + c).slice(0, 140)); });
});

/** SOCKS5 CONNECT + TLS + real POST /player → HTTP 200 chahiye (tunnel sach me YouTube tak pahunchta hai) */
function tunnelWorks(ms = 9000) {
  return new Promise(res => {
    const [h, p] = SOCKS.split(":");
    const s = net.connect({ host: h, port: Number(p) || 1080 });
    let buf = Buffer.alloc(0), st = 0, host = "music.youtube.com";
    const end = r => { s.destroy(); res(r); };
    const t = setTimeout(() => end(false), ms);
    s.on("error", () => { clearTimeout(t); end(false); });
    s.on("data", d => {
      if (st === 0) { if (d[1] !== 0) return end(false); st = 1; const q = Buffer.alloc(7 + host.length); q.set([5, 1, 0, 3, host.length], 0); Buffer.from(host).copy(q, 5); q.writeUInt16BE(443, 5 + host.length); s.write(q); }
      else if (st === 1) { if (d.length < 4 || d[1] !== 0) return end(false); st = 2;
        const ts = tls.connect({ socket: s, servername: host });
        ts.on("error", () => { clearTimeout(t); end(false); });
        ts.on("secureConnect", () => {
          const body = JSON.stringify({ context: { client: { clientName: "WEB", clientVersion: "2.20260708.00.00", hl: "en", gl: "IN" } }, videoId: "dQw4w9WgXcQ" });
          ts.write(`POST /youtubei/v1/player?prettyPrint=false HTTP/1.1\r\nhost: ${host}\r\ncontent-type: application/json\r\ncontent-length: ${Buffer.byteLength(body)}\r\nconnection: close\r\n\r\n${body}`);
        });
        ts.on("data", b => { clearTimeout(t); const r = /^HTTP\/1\.[01] 200/.test(String(b)); ts.destroy(); end(r); });
      }
    });
    s.on("connect", () => s.write(Buffer.from([5, 1, 0])));
  });
}

async function main() {
  if (process.env.YT_WARP === "0") return fail("off: YT_WARP=0");
  if (!fs.existsSync(WGCF) || !fs.existsSync(WP)) return fail("off: wgcf/wireproxy binary nahi (Dockerfile build me nahi bana)");
  fs.mkdirSync(DIR, { recursive: true });
  process.env.YT_WARP_ERR = "starting: tunnel khulne ka intezaar…";

  if (!fs.existsSync(path.join(DIR, "wgcf-profile.conf"))) {
    // Cloudflare datacenter IP se register par kabhi 429 — 3 baar try
    let reg = "";
    for (let i = 0; i < 3; i++) {
      reg = await run(WGCF, ["register", "--accept-tos"], DIR, 45000); if (reg) { console.warn("[warp] register try " + (i + 1) + " fail: " + reg); await new Promise(r => setTimeout(r, 10000)); continue; }
      reg = await run(WGCF, ["generate"], DIR, 20000); if (!reg) break;
    }
    if (!fs.existsSync(path.join(DIR, "wgcf-profile.conf"))) return fail("register-failed: " + (reg || "profile nahi bana"));
  }
  fs.writeFileSync(path.join(DIR, "wireproxy.conf"), `WGConfig = ${path.join(DIR, "wgcf-profile.conf")}\n\n[Socks5]\nBindAddress = ${SOCKS}\n`);

  let wp; try { wp = spawn(WP, ["-c", path.join(DIR, "wireproxy.conf")], { stdio: "ignore", detached: false }); wp.on("error", e => fail("wireproxy start: " + e.message)); wp.unref(); } catch (e) { return fail("wireproxy start: " + e.message); }

  // 15s tak ready hone ka wait (WireGuard handshake 2-5s me hota hai)
  for (let i = 0; i < 5; i++) {
    await new Promise(r => setTimeout(r, 3000));
    console.log("[warp] tunnel try " + (i + 1) + "/5 (" + SOCKS + ")…");
    if (await tunnelWorks()) {
      process.env.YT_SOCKS = SOCKS; ok();
      console.log("[warp] tunnel ready — YouTube requests WARP se jayenge (" + SOCKS + ", pid " + wp.pid + ")");
      // hafte me ek baar health-check: tunnel mar gaya to direct par wapas, wapas aaya to dobara on
      const mon = setInterval(async () => { if (wp.exitCode !== null) { clearInterval(mon); process.env.YT_WARP_ERR = "wireproxy band ho gaya"; return; } process.env.YT_SOCKS = (await tunnelWorks(6000)) ? SOCKS : ""; if (!process.env.YT_SOCKS) console.warn("[warp] tunnel down — abhi direct"); }, 15 * 60_000);
      mon.unref?.();
      return;
    }
  }
  try { wp.kill("SIGKILL"); } catch {}
  fail("tunnel-failed: WARP WireGuard handshake nahi hua (server par UDP 2408 ya 500/4500 band ho sakta hai)");
}
main();
