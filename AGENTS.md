# AGENTS.md — Dhun me changes karne se pehle ye padho (AI agents ke liye contract)

Is repo me **ek hi app** hai jo 3 jagah dikhta hai: website (PWA), Android APK, aur Telegram bot.
Goal: koi bhi AI se change karwao, push ke baad **same app sabko update popup se mile** — uninstall/reinstall kabhi na karna pade. Ye flow ko todne wala change mat karo.

## Golden rules

1. **UI change = do jagah same karo.** Website ka UI `site/` me hai, Android app ka bundled UI `android/web/` me. Dono ke `index.html`, `app.css`, `app.js`, `native.js`, assets mostly identical hote hain — **ek me karo to dusre me bhi karo** (sirf server-side ya sirf APK wala change ho to exception).
2. **Cache-bust site changes.** `site/` me badla cheez ko naye query version ke saath do: `?v=NN` (current highest = 57) `site/index.html` ke links me, aur `site/sw.js` me `const C = "dhun-vNN"` + `SHELL` list. Naya asset ho to SHELL me add karo — warna offline mode me naya UI nahi milega.
3. **Android change = version bump zaroori.** `android/**` me kuch bhi badla to:
   - `android/VERSION` → versionCode (integer, hamesha **+1** — file me jo likha hai usse ek badha do)
   - `android/VERSION_NAME` → versionName (e.g. `2.2.0`)
   - Push to `main` karte hi **GitHub Actions** APK banata hai (`.github/workflows/android.yml`) — signed repo secrets ke keystore se, GitHub **Release** me `Dhun-v<name>.apk` attach hota hai.
4. **APK repo me sirf ek latest.** Release publish hone ke baad (Actions page → release, ~5 min):
   - Release ka APK download karo → `site/files/dhun-app.apk` **replace** karo (purana delete). Site ka `/dhun.apk` isi ko serve karta hai.
   - `site/app-version.json` update karo: `versionCode` = `android/VERSION` wala number (installed se bada hona chahiye, tabhi popup aata hai), `versionName`, `notes` (user-friendly Hinglish), `apkUrl` same rehta hai (`/dhun.apk`), `force` sirf emergency me `true`.
5. **Deploy.** DeployHub (Coolify) panel → project → **dhun** service → **Redeploy** button (repo `main`, port 3000). Live: https://dhun-13e3b1.92.4.67.188.sslip.io/
6. **Update popup ka mechanism mat todo.** App `/app-version.json` network-first fetch karta hai (SW cache bypass), popup pe APK download + install hota hai. Keystore same rakhna zaroori hai (GitHub secrets: `DHUN_KEYSTORE_BASE64`, `DHUN_KEYSTORE_PASSWORD`, `DHUN_KEY_ALIAS`, `DHUN_KEY_PASSWORD`) — naya keystore = sabko reinstall karna padega. Naya keystore use karne ka option soch bhi mat.
7. **Offline first.** APK ka pura UI andar bundled hai; offline downloads `@capacitor/filesystem` se phone me save hote hain. `android/web/native.js` ka `DHUN_API` hi live server hai. Site ke offline assets `sw.js` SHELL me hone chahiye. Popups/update sirf online me hote hain — isliye offline me UI hamesha khulna chahiye.
8. **Secrets repo me kabhi nahi.** `BOT_TOKEN`, `ADMIN_ID`, `LOG_CHANNEL_ID` sab DeployHub service ke env variables me hain. GitHub secrets me keystore hai.

## Telegram bot (`site/_worker.js`)

- Bot user-facing links `SITE` se aate hain — ye deployed origin se auto set hota hai (env `PUBLIC_URL` override kar sakti hai). Hardcoded site URL mat likhna.
- `SUPPORT_TG` (@Memer_guru), updates channel button (@rg_botz), deals channel (env `DEALS_CHANNEL`) — ye user ke apne handles hain, bina kahe mat badalna.
- `OLD_BASE` (dhun.sites.tab.bot) purane server se data-import (/import) ke liye hai — ye jaan-boojh ke purana hai, mat badalna.
- **Logo:** `/start` pe naya chrome logo photo jata hai — asset `site/logo-bot.png` (PNG hi rakhna, sendPhoto URL me safe). Logo badle to file replace + `?v=NN` bump karo.
- **APK admin ko auto-send:** naya `versionCode` wali `app-version.json` pehli baar serve hone par worker `apkSend` se admin (env `ADMIN_ID`) ko test APK bhej deta hai (30 din me 1 baar per version). `/app` admin command se bhi latest APK chat me aata hai.
- **Telegram backup:** connected users ka data (people/users/udata/dls/fol) har 6 ghante (change ho tab, 24h me zaroor) `STORAGE_CHAT_ID` group me gzip JSON (pin nahi). Admin `/backup`, `/restore` (missing rows hi bharta hai; backup file forward karke caption/reply `/restore`). Khali DB pe last backup (kv) se auto-restore try.
- Bot ka profile picture (avatar) Bot API se set nahi hota — admin ko `logo-bot.png` bhejo aur @BotFather → /setuserpic bolo.

## Checklist har release ke liye

- [ ] UI files site/ + android/web/ dono me same?
- [ ] site/ me `?v=NN` + `sw.js` (`C` aur SHELL) bump?
- [ ] android/VERSION +1, VERSION_NAME set?
- [ ] main pe push → Actions green → Release APK?
- [ ] APK → site/files/dhun-app.apk, app-version.json bump?
- [ ] DeployHub Redeploy → live site pe naya version dikh raha?
- [ ] Admin ko Telegram pe APK mil gaya (auto)?
