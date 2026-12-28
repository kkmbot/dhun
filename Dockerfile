FROM node:22-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production PORT=3000
COPY package.json package-lock.json ./
RUN npm install --omit=dev --no-audit --no-fund || npm install --omit=dev --no-audit --no-fund --omit=optional
# v2.0.2: Cloudflare WARP (userspace wireproxy → SOCKS5) — YouTube bot-check se bachne ke liye. Root/NET_ADMIN nahi chahiye.
ARG WGCF_VER=v2.2.26
ARG WP_VER=v1.0.9
RUN apt-get update && apt-get install -y --no-install-recommends curl ca-certificates && rm -rf /var/lib/apt/lists/* \
 && curl -sL -o /usr/local/bin/wgcf "https://github.com/ViRb3/wgcf/releases/download/${WGCF_VER}/wgcf_2.2.26_linux_amd64" \
 && curl -sL "https://github.com/pufferffish/wireproxy/releases/download/${WP_VER}/wireproxy_linux_amd64.tar.gz" | tar xz -C /usr/local/bin wireproxy \
 && chmod +x /usr/local/bin/wgcf /usr/local/bin/wireproxy
COPY site ./site
COPY server ./server
EXPOSE 3000
CMD ["node", "server/index.mjs"]
