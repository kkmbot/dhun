# Dhun 🎶

Free, ad-free music player (JioSaavn + YouTube Music) — PWA website + Android app + Telegram bot backend.

- 🌐 **Live site:** https://dhun-13e3b1.92.4.67.188.sslip.io/
- 📱 **Android app (latest APK):** https://dhun-13e3b1.92.4.67.188.sslip.io/dhun.apk
- 🤖 **Telegram bot:** @Musicxrg_bot · Support: @Memer_guru · Deals: @bestdeal_shoppingonline

## App update kaise hota hai (popup se, bina uninstall)

1. App chalu rehta hai, background me `/app-version.json` check karta hai.
2. `versionCode` installed se bada mila to **popup** aata hai → wahi se APK download + install.
3. Uninstall/reinstall **kabhi nahi** karna — same signing keystore (GitHub secrets) rehta hai to purani app ke upar update ho jata hai aur downloaded songs safe rehte hain.

## Release flow (kisi bhi AI / developer ke liye — detail AGENTS.md me)

1. Code change karo (UI ho to **site/ + android/web/ dono** me, files sync rakho).
2. Agar `android/**` badla → `android/VERSION` (versionCode, +1) aur `android/VERSION_NAME` bump karo.
3. Push to `main` → **GitHub Actions** (`.github/workflows/android.yml`) APK build karke Release me daal deta hai (signed, repo secrets ke keystore se).
4. Release se APK download karke `site/files/dhun-app.apk` replace karo (repo me sirf **ek** latest APK rahe) aur `site/app-version.json` me versionCode/versionName/notes update karo.
5. DeployHub (Coolify) panel → dhun service → **Redeploy**.
6. Naya versionCode wali `app-version.json` pehli baar fetch hone par bot **admin ko test APK khud bhej deta hai** (Telegram pe).

## Repo map

| Path | Kya hai |
|---|---|
| `site/` | Website + Cloudflare Worker (`_worker.js` = API + Telegram bot) |
| `server/` + `Dockerfile` | Same worker ka Node/Docker wrapper (DeployHub pe yahi chalta hai) |
| `android/` | Capacitor Android app (`web/` = APK ka UI, `android/` = native gradle project) |
| `site/app-version.json` | In-app updater ka version file |
| `site/files/dhun-app.apk` | Latest APK (site ka `/dhun.apk` isi ko serve karta hai) |
| `site/logo-bot.png` | Telegram bot ka logo (start message photo) |

Offline: app ka pura UI APK ke andar bundled hai — bina internet bhi khulta hai, downloaded songs airplane mode me bhi chalte hain.
