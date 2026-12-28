#!/bin/sh
# v2.0.2 — Dhun server start. Pehle (chahe to) Cloudflare WARP tunnel (userspace wireproxy → SOCKS5), phir Node.
# YouTube datacenter IP par bot-check deta hai; WARP se egress badalta hai. Kuch bhi fail ho → server pehle jaisa direct chalta hai.
# Band karna ho to env YT_WARP=0.
set -u
DATA="${DATA_DIR:-/app/data}"
WARP_DIR="$DATA/warp"
SOCKS="127.0.0.1:25344"
WGCF="${WGCF_BIN:-/usr/local/bin/wgcf}"
WP="${WP_BIN:-/usr/local/bin/wireproxy}"

if [ "${YT_WARP:-1}" != "0" ] && [ -x "$WGCF" ] && [ -x "$WP" ]; then
  mkdir -p "$WARP_DIR"
  if [ ! -s "$WARP_DIR/wgcf-profile.conf" ]; then
    # Cloudflare datacenter IP se register par kabhi 429 deta hai — 3 baar try (beech me 10s)
    n=0; reg=""
    while [ $n -lt 3 ]; do
      echo "[warp] naya WARP account register kar rahe hain (try $((n+1))/3)…"
      reg=$(cd "$WARP_DIR" && "$WGCF" register --accept-tos 2>&1) && reg=$(cd "$WARP_DIR" && "$WGCF" generate 2>&1) && break
      n=$((n+1)); sleep 10
    done
    [ -s "$WARP_DIR/wgcf-profile.conf" ] || { export YT_WARP_ERR="register-failed: $(echo "$reg" | tail -1 | cut -c1-120)"; echo "[warp] register nahi hua ($YT_WARP_ERR) — direct chalenge"; }
  fi
  if [ -s "$WARP_DIR/wgcf-profile.conf" ]; then
    printf 'WGConfig = %s/wgcf-profile.conf\n\n[Socks5]\nBindAddress = %s\n' "$WARP_DIR" "$SOCKS" > "$WARP_DIR/wireproxy.conf"
    "$WP" -c "$WARP_DIR/wireproxy.conf" >/dev/null 2>&1 &
    # tunnel ready hone ka sabse bharosemand test: YouTube /player se HTTP 200 (handshake 15s tak wait)
    i=0
    while [ $i -lt 8 ]; do
      if node -e '
        const net=require("net"),h="music.youtube.com",s=net.connect({host:process.argv[1],port:+process.argv[2]});
        const t=setTimeout(()=>{s.destroy();process.exit(1)},4000);let st=0;
        s.on("connect",()=>s.write(Buffer.from([5,1,0]))).on("error",()=>process.exit(1)).on("data",b=>{
          if(st===0){if(b[1]!==0){process.exit(1)}st=1;const d=Buffer.from(h);const q=Buffer.alloc(7+d.length);q.set([5,1,0,3,d.length],0);d.copy(q,5);q.writeUInt16BE(443,5+d.length);s.write(q)}
          else if(st===1&&b.length>=4){clearTimeout(t);process.exit(b[1]===0?0:1)}});' "$SOCKS" 2>/dev/null; then
        if curl -s -m 12 --socks5-hostname "$SOCKS" -o /dev/null -w "%{http_code}" -X POST "https://music.youtube.com/youtubei/v1/player?prettyPrint=false" \
             -H "content-type: application/json" -H "user-agent: Mozilla/5.0" -d '{"context":{"client":{"clientName":"WEB"}},"videoId":"dQw4w9WgXcQ"}' 2>/dev/null | grep -q "^200$"; then
          export YT_SOCKS="$SOCKS"; echo "[warp] tunnel ready — YouTube requests WARP se jayenge ($SOCKS)"; break
        fi
      fi
      i=$((i+1)); sleep 2
    done
    if [ -n "${YT_SOCKS:-}" ]; then export YT_WARP_ERR=""; else
      export YT_WARP_ERR="tunnel-failed: WARP WireGuard handshake nahi hua (server par UDP 2408 ya 500/4500 band ho sakta hai)"
      echo "[warp] tunnel ready nahi hua — direct chalenge ($YT_WARP_ERR)"; pkill -f wireproxy 2>/dev/null || true; fi
  fi
else
  export YT_WARP_ERR="off: YT_WARP=0 ya wgcf/wireproxy binary nahi"
  echo "[warp] off (YT_WARP=0 ya binary nahi) — direct"
fi

exec node server/index.mjs
