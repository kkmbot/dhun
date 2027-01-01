#!/bin/sh
# three.js 0.188 tree-shaken + minified -> site/vendor/dhun-fx.js (global window.DhunFX); copy to android/web/vendor too.
set -e
cd "$(dirname "$0")"
[ -d node_modules/three ] || npm i --no-save --no-audit --no-fund three@0.188.0 esbuild@0.25.10 >/dev/null
npx esbuild hero.mjs --bundle --minify --format=iife --global-name=DhunFX --target=es2019 --legal-comments=none --outfile=../../site/vendor/dhun-fx.js
mkdir -p ../../android/web/vendor && cp ../../site/vendor/dhun-fx.js ../../android/web/vendor/dhun-fx.js
