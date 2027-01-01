(() => {
"use strict";
const $ = s => document.querySelector(s);
let audio = $("#audio");
const ICON = {
  gear: '<svg viewBox="0 0 24 24"><path d="M19.4 13a7.5 7.5 0 000-2l2.1-1.6-2-3.5-2.5 1a7.6 7.6 0 00-1.7-1l-.4-2.6h-4l-.4 2.7a7.6 7.6 0 00-1.7 1l-2.5-1-2 3.4L4.6 11a7.5 7.5 0 000 2l-2.1 1.6 2 3.5 2.5-1a7.6 7.6 0 001.7 1l.4 2.6h4l.4-2.7a7.6 7.6 0 001.7-1l2.5 1 2-3.4zM12 15.5a3.5 3.5 0 110-7 3.5 3.5 0 010 7z"/></svg>',
  dl: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 2a8 8 0 110 16 8 8 0 010-16zm-1 3v6.6l-2.3-2.3-1.4 1.4L12 17.4l4.7-4.7-1.4-1.4-2.3 2.3V7z"/></svg>',
  dlDone: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm-1.2 14.2l-4.1-4.1 1.4-1.4 2.7 2.7 5.5-5.5 1.4 1.4z"/></svg>',
  eq: '<svg viewBox="0 0 24 24"><path d="M5 3h2v7h2v2H3v-2h2zm2 11v7H5v-7zm4-11h2v3h2v2H9V6h2zm2 7v11h-2V10zm4-7h2v11h2v2h-6v-2h2zm2 15v3h-2v-3z"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M7 4.5v15a1 1 0 001.5.86l12.5-7.5a1 1 0 000-1.72L8.5 3.64A1 1 0 007 4.5z"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',
  next: '<svg viewBox="0 0 24 24"><path d="M3 6.2v11.6a.8.8 0 001.2.7L12 13.4v4.4a.8.8 0 001.2.7l8.6-5.8a.8.8 0 000-1.4L13.2 5.5a.8.8 0 00-1.2.7v4.4L4.2 5.5A.8.8 0 003 6.2z"/></svg>',
  prev: '<svg viewBox="0 0 24 24"><path d="M21 6.2v11.6a.8.8 0 01-1.2.7L12 13.4v4.4a.8.8 0 01-1.2.7l-8.6-5.8a.8.8 0 010-1.4l8.6-5.8a.8.8 0 011.2.7v4.4l7.8-5.1a.8.8 0 011.2.7z"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4 7 4c2.2 0 3.6 1.3 5 3 1.4-1.7 2.8-3 5-3 4 0 6.1 4.2 4.6 7.7C19.5 16.4 12 21 12 21z"/></svg>',
  heartO: '<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4 7 4c2.2 0 3.6 1.3 5 3 1.4-1.7 2.8-3 5-3 4 0 6.1 4.2 4.6 7.7C19.5 16.4 12 21 12 21zm0-2.4c2.4-1.6 6.3-4.6 7.8-7.7C21 8.3 19.6 6 17 6c-1.6 0-2.7 1.1-4.2 3l-.8 1-.8-1C9.7 7.1 8.6 6 7 6 4.4 6 3 8.3 4.2 10.9c1.5 3.1 5.4 6.1 7.8 7.7z"/></svg>',
  dots: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
  search: '<svg viewBox="0 0 24 24"><path d="M10 3a7 7 0 015.6 11.2l4.6 4.6-1.4 1.4-4.6-4.6A7 7 0 1110 3zm0 2a5 5 0 100 10 5 5 0 000-10z"/></svg>',
  shuffle: '<svg viewBox="0 0 24 24"><path d="M17 3l4 4-4 4V8h-2.6l-7 9H3v-2h3.4l7-9H17V3zm0 10l4 4-4 4v-3h-3.6l-2.2-2.8 1.3-1.6 1.9 2.4H17v-3zM3 6h4.4l2.2 2.8-1.3 1.6L6.4 8H3V6z"/></svg>',
  repeat: '<svg viewBox="0 0 24 24"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/></svg>',
  repeat1: '<svg viewBox="0 0 24 24"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/><path d="M11 9.5h1.6V15H11v-3.8l-1 .4V10.3z"/></svg>',
  queue: '<svg viewBox="0 0 24 24"><path d="M3 5h13v2H3zm0 4h13v2H3zm0 4h8v2H3zm13 0v6l5-3z"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z"/></svg>',
  playNext: '<svg viewBox="0 0 24 24"><path d="M3 5h12v2H3zm0 4h12v2H3zm0 4h7v2H3zm11-1v8l6-4z"/></svg>',
  list: '<svg viewBox="0 0 24 24"><path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h10v2H4z"/></svg>',
  note: '<svg viewBox="0 0 24 24"><path d="M9 3v10.6A4 4 0 107 17V7h8V3H9z"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 110 20 10 10 0 010-20zm0 2a8 8 0 100 16 8 8 0 000-16zm1 3v5l4 2-1 1.7-5-2.7V7z"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M9 3h6l1 2h4v2H4V5h4zm-3 6h12l-1 12H7z"/></svg>',
  chev: '<svg viewBox="0 0 24 24"><path d="M15.4 4.6L8 12l7.4 7.4-1.4 1.4L5.2 12 14 3.2z"/></svg>',
  share: '<svg viewBox="0 0 24 24"><path d="M12 2l5 5-1.4 1.4L13 5.8V15h-2V5.8L8.4 8.4 7 7zM5 11h2v8h10v-8h2v10H5z"/></svg>',
  pl: '<svg viewBox="0 0 24 24"><path d="M3 6h12v2H3zm0 4h12v2H3zm0 4h8v2H3zm14-4h2v4h4v2h-4v4h-2v-4h-4v-2h4z"/></svg>',
};

const SPICON = '<svg class="spI" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#1ed760"/><path d="M17.3 16.6a.75.75 0 01-1 .25c-2.8-1.7-6.3-2.1-10.4-1.2a.75.75 0 11-.33-1.46c4.5-1 8.4-.6 11.5 1.3.35.21.46.67.24 1.1zm1.4-3.2a.94.94 0 01-1.3.31c-3.2-2-8.1-2.5-11.9-1.4a.94.94 0 11-.54-1.8c4.3-1.3 9.7-.7 13.4 1.6.44.27.58.85.31 1.3zm.13-3.3C15 7.8 8.6 7.6 5 8.7a1.13 1.13 0 11-.66-2.16C8.5 5.3 15.6 5.5 20 8.2a1.13 1.13 0 11-1.16 1.94z" fill="#000"/></svg>';
const AMICON = '<svg class="amI" viewBox="0 0 24 24"><defs><linearGradient id="amG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fa5c74"/><stop offset="1" stop-color="#fa233b"/></linearGradient></defs><rect width="24" height="24" rx="6" fill="url(#amG)"/><path d="M16.6 5.2l-6.7 1.4c-.3.07-.5.33-.5.64v7.5a2.3 2.3 0 00-1.2-.2c-1.2.1-2.1.9-2.1 1.9 0 1.1 1.1 1.8 2.3 1.6 1.1-.15 1.9-1 1.9-2V10l5.4-1.15v4.6a2.3 2.3 0 00-1.2-.2c-1.2.1-2.1.9-2.1 1.9 0 1.1 1.1 1.8 2.3 1.6 1.1-.15 1.9-1 1.9-2V5.8c0-.4-.37-.68-.76-.6z" fill="#fff"/></svg>';
const YTICON = '<svg class="ytI" viewBox="0 0 24 24"><rect width="24" height="24" rx="12" fill="#ff0033"/><path d="M9.75 7.9v8.2L16.6 12z" fill="#fff"/></svg>';
// ---------- storage ----------
const store = {
  get(k, d) { try { const v = localStorage.getItem("m_" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("m_" + k, JSON.stringify(v)); } catch (e) {} },
};
let liked = store.get("liked", []);
let playlists = store.get("playlists", []);
let recent = store.get("recent", []);
let searches = store.get("searches", []);
// listening history / For You / Recap / import state (declared early: render functions use them on first paint)
const dayKey = (ts = Date.now()) => { const d = new Date(ts); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
let hist = (() => { const h = store.get("hist", null); return h && Array.isArray(h.songs) && h.days ? h : { songs: [], days: {} }; })();
let histDirty = false, histSyncT = 0, histBusy = false;
let histCurId = null, histCounted = false, histLastT = 0, histSecs = 0;
let fy = store.get("fyCache", null), fyLoading = false;
const svPls = {}; let svBackHome = false;
let recapPeriod = store.get("recapPeriod", "week");
const RECAP = { week: [7, "Week"], month: [30, "Month"], year: [365, "Year"] };
const cap1 = s => s ? s[0].toUpperCase() + s.slice(1) : s;
const IMP_BASE = /(^|\.)tab\.bot$/.test(location.hostname) ? "" : "https://dhun-13e3b1.92.4.67.188.sslip.io"; // the Android app has no own server
const slim = t => { const o = { id: t.id, title: t.title, artist: t.artist, album: t.album || "", dur: t.dur || 0, thumb: t.thumb }; if (t.src) o.src = t.src; if (t.url) o.url = t.url; if (t.sid) o.sid = t.sid; if (t.tg) o.tg = 1; return o; };
const isLiked = id => liked.some(t => t.id === id);
function toggleLike(t) {
  if (isLiked(t.id)) { liked = liked.filter(x => x.id !== t.id); toast("Removed from Liked Songs"); }
  else { liked.unshift(slim(t)); toast("Added to Liked Songs ♥"); }
  store.set("liked", liked); syncLike(); if (curTab === "library") rerender();
}
function addRecent(t) { recent = [slim(t), ...recent.filter(x => x.id !== t.id)].slice(0, 60); store.set("recent", recent); }

// ---------- utils ----------
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = s => { s = Math.max(0, Math.floor(s || 0)); const m = Math.floor(s / 60), h = Math.floor(m / 60); return h ? `${h}:${String(m % 60).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}` : `${m}:${String(s % 60).padStart(2, "0")}`; };
const small = u => u ? u.replace(/=w544-h544/, "=w226-h226") : u;
const ytThumb = id => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
let toastT;
function toast(msg, ms) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), ms || 2200); }
// ---- Deals (her Telegram deals channel) — small, dismissible, never blocking ----
const DEALS_JOIN_DEFAULT = "https://t.me/bestdeal_shoppingonline";
let deals = (() => { const c = store.get("dealsCache", null); return c && Array.isArray(c.items) ? c : { items: [], join: DEALS_JOIN_DEFAULT, at: 0 }; })();
let dealIdx = 0, dealTimer = 0, dealLoading = false;
async function api(path) { const r = await fetch(path); if (!r.ok) throw new Error(r.status); return exFilter(await r.json()); }
function exFilter(d, depth = 0) { // v2.0.0: Settings me Explicit off -> explicit gaane har list se hatao
  try { if (cfg.explicit !== false || !d || depth > 4) return d;
    if (Array.isArray(d)) return d.filter(x => !(x && x.ex === 1)).map(x => x && typeof x === "object" ? exFilter(x, depth + 1) : x);
    if (typeof d === "object") for (const k of ["items", "songs", "results", "shelves", "rows", "tracks"]) if (Array.isArray(d[k])) d[k] = exFilter(d[k], depth + 1);
  } catch (e) {} return d; }
const trackMap = new Map(); // id -> track, for click handlers
function reg(list) { list.forEach(t => trackMap.set(t.id, t)); return list; }

// ---------- rendering helpers ----------
function rowHTML(t, i, ctx) {
  const cur = queue[qi] && queue[qi].id === t.id; const j = dlJobs.get(t.id);
  const mark = isDl(t.id) ? `<i class="dlm">${ICON.dlDone}</i>` : j ? `<i class="dlm busy">…</i>` : "";
  return `<div class="row${cur ? " playing" : ""}${!navigator.onLine ? " dim" : ""}" data-ctx="${ctx}" data-i="${i}" data-id="${esc(t.id)}"><img loading="lazy" src="${esc(artUrls.get(t.id) || small(t.thumb) || ytThumb(t.id))}" onerror="this.onerror=null;this.src='/icon-192.png'"><div class="t"><div class="t1">${esc(t.title)}</div><div class="t2">${mark}${esc([t.artist, t.album && t.album !== t.title ? t.album : ""].filter(Boolean).join(" · "))}${t.dur ? " · " + fmt(t.dur) : ""}</div></div><button class="icon more" data-more="${esc(t.id)}">${ICON.dots}</button></div>`;
}
function tileHTML(t, i, ctx) {
  return `<button class="tile" data-ctx="${ctx}" data-i="${i}" data-id="${esc(t.id)}"><img loading="lazy" src="${esc(small(t.thumb) || ytThumb(t.id))}" onerror="this.onerror=null;this.src='/icon-192.png'"><div class="t1">${esc(t.title)}</div><div class="t2">${esc(t.artist)}</div></button>`;
}
const lists = {}; // ctx -> array of tracks (for play-from-list)
function bindList(ctx, arr) { lists[ctx] = reg(arr); }
function plArtHTML(pl) {
  const imgs = pl.tracks.slice(0, 4).map(t => `<img src="${esc(small(t.thumb) || ytThumb(t.id))}">`);
  if (!imgs.length) return `<div class="plArt one"><div class="ph">${ICON.note}</div></div>`;
  if (imgs.length < 4) return `<div class="plArt one">${imgs[0]}</div>`;
  return `<div class="plArt">${imgs.join("")}</div>`;
}

// ---------- views ----------
const view = $("#view");
let curTab = "home", subView = null, searchState = { q: "", kind: "songs", items: [], loading: false };
const tabs = document.querySelectorAll("#tabs button");
tabs.forEach(b => b.onclick = () => { if (curTab === b.dataset.tab) { subView = null; view.scrollTo({ top: 0, behavior: "smooth" }); } go(b.dataset.tab); });
function go(tab, sub = null) { curTab = tab; subView = sub; tabs.forEach(b => b.classList.toggle("on", b.dataset.tab === tab)); rerender(); view.scrollTop = 0; }
function rerender() { const y = view.scrollTop; ({ home: renderHome, search: renderSearch, library: renderLibrary })[curTab](); view.scrollTop = y; }

let homeData = store.get("homeCache", null);
let homeLoading = false;
function installCard() {
  const standalone = window.navigator.standalone || matchMedia("(display-mode: standalone)").matches;
  if (standalone || store.get("hideInstall", false)) return "";
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
  return `<div class="install"><button data-act="hideInstall">×</button><b>Make it an app:</b> ${ios ? "tap the Share button <b>⎋</b> in Safari, then <b>Add to Home Screen</b>." : "open your browser menu and choose <b>Add to Home Screen</b> / <b>Install app</b>."} It opens full-screen, no ads, keeps playing when you lock your phone.</div>`;
}
function homeQ() {
  if (tgCode && tgMe.linked) return "?c=" + encodeURIComponent(tgCode);
  try { const t = typeof mfyTaste === "function" ? mfyTaste() : null; if (!t) return "";
    const ps = []; if (t.artists.length) ps.push("a=" + encodeURIComponent(t.artists.join("|"))); if (t.langs.length) ps.push("l=" + encodeURIComponent(t.langs.join(",")));
    return ps.length ? "?" + ps.join("&") : ""; } catch (e) { return ""; }
}
function renderHome() {
  let h = `<div class="brandBar"><img src="/logo-h2.webp?v=61" alt="Dhun" width="90" height="36"></div><h1 class="hrow">Listen Now<button class="icon gear" data-act="settings" aria-label="Settings">${ICON.gear}</button></h1>${installCard()}${dealsHomeHTML()}${recapCardHTML()}${mfyHTML()}${fyHomeHTML()}`;
  if (!navigator.onLine) h += `<div class="install offline"><b>You're offline.</b> Dhun needs internet to play. Your downloaded songs are safe in Telegram.</div>`;
  if (recent.length) { bindList("recent", recent.slice(0, 20)); h += `<h2>Recently Played</h2><div class="car">${recent.slice(0, 20).map((t, i) => tileHTML(t, i, "recent")).join("")}</div>`; }
  if (homeData) {
    homeData.shelves.forEach((s, si) => { bindList("shelf" + si, s.items); const more = s.query ? `<a data-q="${esc(s.query)}">See All</a>` : s.open ? `<a data-open="${esc(s.open)}">See All</a>` : ""; h += `<h2>${esc(s.title)} ${more}</h2><div class="car">${s.items.map((t, i) => tileHTML(t, i, "shelf" + si)).join("")}</div>`; });
  } else {
    h += `<h2>Top Picks</h2><div class="car">${Array(5).fill('<div class="tile"><img class="skel"></div>').join("")}</div>`;
  }
  view.innerHTML = h;
  try { if (window.__festChecked && homeData && ((homeData.fest || {}).id || null) !== ((window.__fest || {}).id || null)) { homeData = null; store.set("homeCache", null); } } catch (e) {} // v2.0.0: festival khatam -> purani festival shelves/card hatao
  const hq = homeQ(); // v2.0.0: har user ki apni feed (bhasha + artists), taste badle to feed bhi
  if (!homeLoading && (!homeData || Date.now() - (homeData.at || 0) > 6 * 3600e3 || (tgMe.linked && !homeData.personal) || (hq && (homeData.hq || "") !== hq && Date.now() - (homeData.at || 0) > 30 * 60e3))) {
    homeLoading = true;
    api("/api/home" + hq).then(d => { homeData = { ...d, at: Date.now(), hq }; store.set("homeCache", homeData); if (curTab === "home") renderHome(); }).catch(() => {}).finally(() => homeLoading = false);
  }
}

const CHIPS = [["Bollywood", "#e0245e,#9b1b4a"], ["Arijit Singh", "#6e3bd6,#3a1f7a"], ["Punjabi", "#f0932b,#b35400"], ["Romantic", "#e84393,#8e1a5a"], ["Lofi", "#0984e3,#073a6b"], ["Old is Gold", "#b8860b,#6b4e00"], ["Bhajan", "#e17055,#8a3420"], ["Workout", "#00b894,#00634f"], ["Sad Songs", "#636e72,#2d3436"], ["English Pop", "#fd79a8,#a2325f"]];
let suggT, suggestions = [];
function renderSearch() {
  const s = searchState;
  let body = "";
  if (s.typing && suggestions.length) {
    body = `<div class="sugg">${suggestions.map(x => `<button data-sq="${esc(x)}">${ICON.search}${esc(x)}</button>`).join("")}</div>`;
  } else if (s.q) {
    body = `<div class="seg"><button data-kind="songs" class="${s.kind === "songs" ? "on" : ""}">Songs</button><button data-kind="videos" class="${s.kind === "videos" ? "on" : ""}">YouTube</button></div>`;
    if (s.loading) body += `<div class="spin"></div>`;
    else if (s.error) body += `<div class="empty">Couldn't search right now (${esc(s.error)}).<br>Check your connection and try again.</div>`;
    else if (!s.items.length) body += `<div class="empty">No results for “${esc(s.q)}”.${s.kind === "songs" ? `<br><a data-kind="videos" style="color:var(--accent,#7c4dff)">Search YouTube instead</a>` : ""}</div>`;
    else { bindList("search", s.items); body += s.items.map((t, i) => rowHTML(t, i, "search")).join(""); if (s.kind === "songs") body += `<div class="empty" style="padding:18px 16px 28px">Not the version you wanted? <a data-kind="videos" style="color:var(--accent,#7c4dff)">Search YouTube instead</a></div>`; }
  } else {
    if (searches.length) body += `<h2>Recent Searches <a data-act="clearSearches">Clear</a></h2><div class="sugg">${searches.slice(0, 6).map(x => `<button data-sq="${esc(x)}">${ICON.clock}${esc(x)}</button>`).join("")}</div>`;
    body += `<h2>Browse</h2><div class="chips">${CHIPS.map(([n, g]) => `<button class="chip" data-sq="${esc(n === "Old is Gold" ? "old hindi songs" : n + " songs")}" style="background:linear-gradient(135deg,${g})">${esc(n)}</button>`).join("")}</div>`;
  }
  const had = document.activeElement && document.activeElement.id === "q";
  const caret = had ? document.activeElement.selectionStart : null;
  view.innerHTML = `<div class="searchBar"><div class="searchBox">${ICON.search}<input id="q" type="search" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" placeholder="Songs, artists, lyrics" value="${esc(s.typing ? s.typed : s.q)}"></div></div><div id="sbody">${body}</div>`;
  const q = $("#q");
  if (had) { q.focus(); try { q.setSelectionRange(caret, caret); } catch (e) {} }
  q.oninput = () => {
    s.typing = true; s.typed = q.value; clearTimeout(suggT);
    const v = q.value.trim();
    if (!v) { suggestions = []; s.typing = false; s.q = ""; return renderSearchBody(); }
    suggT = setTimeout(() => api("/api/suggest?q=" + encodeURIComponent(v)).then(d => { if (s.typing && q.value.trim() === v) { suggestions = d.items; renderSearchBody(); } }).catch(() => {}), 180);
  };
  q.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); doSearch(q.value); q.blur(); } };
}
function renderSearchBody() { // re-render without killing focus
  const q = $("#q"); const val = q ? q.value : ""; const focused = document.activeElement === q;
  renderSearch(); const q2 = $("#q"); if (q2) { q2.value = val; if (focused) q2.focus(); }
}
async function doSearch(text, kind) {
  const s = searchState; text = (text || "").trim(); if (!text) return;
  s.q = text; s.typing = false; s.kind = kind || s.kind; s.loading = true; s.error = null; suggestions = [];
  searches = [text, ...searches.filter(x => x.toLowerCase() !== text.toLowerCase())].slice(0, 10); store.set("searches", searches);
  if (curTab !== "search") go("search"); else renderSearch();
  const my = (s.token = Math.random());
  try { const d = await api(`/api/search?kind=${s.kind}&q=${encodeURIComponent(text)}`); if (my !== s.token) return; s.items = d.items || []; }
  catch (e) { if (my !== s.token) return; s.error = e.message; s.items = []; }
  s.loading = false; if (curTab === "search") renderSearch();
}

function renderLibrary() {
  if (subView === "settings") return renderSettings();
  if (subView === "recap") return renderRecap();
  if (subView) return renderPlaylistView(subView);
  const nd = Object.keys(dlIdx).length;
  let h = `<h1 class="hrow">Library<button class="icon gear" data-act="settings" aria-label="Settings">${ICON.gear}</button></h1>${acctHTML(true)}<div class="libLinks">
    <button data-open="liked">${ICON.heart}<span>Liked Songs <small class="sub">${liked.length}</small></span></button>
    <button data-open="downloads" class="tgLink">${TGICON}<span>Telegram Downloads <small class="sub">${tgMe.linked ? `${nd} song${nd === 1 ? "" : "s"}${tgMe.username ? " · @" + esc(tgMe.username) : ""}` : "Not connected"}${dlJobs.size ? ` · ${dlJobs.size} sending` : ""}</small></span></button>
    <button data-open="recent">${ICON.clock}<span>Recently Played</span></button>
    <button data-act="newPlaylist">${ICON.plus}<span>New Playlist…</span></button>
    <button data-act="importPl" class="impRow"><i class="impLogos">${SPICON}${AMICON}${YTICON}</i><span>Import Playlist <small class="sub">Spotify · Apple Music · YouTube</small></span></button>
    <button data-act="recap" class="rcLib"><i class="rcLibI">📊</i><span>Your Recap <small class="sub">Week · Month · Year</small></span></button></div>`;
  if (playlists.length) {
    h += `<h2>Playlists</h2><div class="grid">${playlists.map(pl => `<button class="tile" data-open="${esc(pl.id)}">${plArtHTML(pl)}<div class="t1">${esc(pl.name)}</div><div class="t2">${pl.tracks.length} song${pl.tracks.length === 1 ? "" : "s"}</div></button>`).join("")}</div>`;
  }
  h += dealsJoinHTML() + footHTML();
  view.innerHTML = h;
}
function dlTracks() { return Object.values(dlIdx).sort((a, b) => b.at - a.at).map(x => x.t); }
function getPlaylist(id) { if (String(id).startsWith("sv:")) return svPlGet(String(id).slice(3)); if (id === "downloads") return { id, name: "Telegram Downloads", tracks: dlTracks(), fixed: true, dl: true }; if (id === "liked") return { id, name: "Liked Songs", tracks: liked, fixed: true }; if (id === "recent") return { id, name: "Recently Played", tracks: recent, fixed: true }; return playlists.find(p => p.id === id); }
function renderPlaylistView(id) {
  const pl = getPlaylist(id); if (!pl) { subView = null; return renderLibrary(); }
  bindList("pl:" + id, pl.tracks);
  view.innerHTML = `<button class="back" data-act="back">${ICON.chev}${pl.remote && svBackHome ? "Listen Now" : "Library"}</button>
  <div class="hero">${plArtHTML(pl)}<h3>${esc(pl.name)}</h3><div class="sub">${pl.tracks.length} song${pl.tracks.length === 1 ? "" : "s"}</div></div>
  ${pl.tracks.length ? `<div class="btnRow"><button data-act="plPlay">${ICON.play}Play</button><button data-act="plShuffle">${ICON.shuffle}Shuffle</button></div>` : ""}
  ${pl.dl ? dlInfoHTML() : pl.tracks.length && id !== "recent" ? dlAllHTML(pl.tracks) : ""}
  ${pl.tracks.map((t, i) => rowHTML(t, i, "pl:" + id)).join("") || (pl.dl ? `<div class="empty">${tgMe.linked ? "Nothing here yet. Tap “···” on a song and choose Download to Telegram, or use Download All on Liked Songs or a playlist." : ""}</div>` : `<div class="empty">No songs yet. Tap “···” on any song and choose Add to Playlist.</div>`)}
  ${pl.dl && tgMe.linked ? `<div class="btnRow" style="margin-top:20px"><button data-act="tgOff" style="color:#ff453a">Log out</button></div>` : ""}
  ${pl.remote ? (pl.tracks.length ? `<div class="btnRow" style="margin-top:20px"><button data-act="savePl">${ICON.plus}Add to Library</button></div>` : pl.loading ? `<div class="empty">Loading…</div>` : "") : pl.fixed ? "" : `<div class="btnRow" style="margin-top:20px"><button data-act="renamePl">Rename</button><button data-act="deletePl" style="color:#ff453a">Delete Playlist</button></div>`}`;
}


function dlAllHTML(tracks) {
  const can = tracks.filter(t => !isYT(t)); const done = can.filter(t => isDl(t.id)).length; const busy = can.filter(t => dlJobs.has(t.id)).length;
  if (!can.length) return "";
  const label = done === can.length ? `${ICON.dlDone}All in Telegram` : busy ? `${TGICON}Sending ${done}/${can.length}…` : `${TGICON}Download All to Telegram${done ? ` (${can.length - done} left)` : ""}`;
  return `<div class="btnRow" style="margin-top:0"><button data-act="dlAll" class="${done === can.length ? "done" : ""}">${label}</button></div>`;
}
function dlInfoHTML() {
  if (!tgMe.linked) return `<div class="setNote tgNote" style="margin:0 20px 12px">Downloads go to <b>your own Telegram</b> (chat with @${esc(tgBot)}), not your phone storage.<div class="btnRow" style="padding:12px 0 0;margin:0"><button data-act="tgConnect" class="tgB">${TGICON}Connect Telegram</button></div></div>`;
  const n = Object.keys(dlIdx).length;
  return `<div class="setNote tgNote" style="margin:0 20px 12px">Connected${tgMe.username ? ` as <b>@${esc(tgMe.username)}</b>` : ""} ✅ · ${n} song${n === 1 ? "" : "s"}${dlJobs.size ? ` · ${dlJobs.size} sending` : ""}<br>Songs are saved in your Telegram chat with @${esc(tgBot)}, <b>not on this phone</b>. Tap a song here to play it from Telegram (needs internet).<div class="btnRow" style="padding:12px 0 0;margin:0"><a class="tgB" href="https://t.me/${esc(tgBot)}" target="_blank" rel="noopener">${TGICON}Open in Telegram</a></div></div>`;
}
function segHTML(k, opts) { return `<div class="seg">${opts.map(v => `<button data-act="q" data-k="${k}" data-v="${v}" class="${cfg[k] === v ? "on" : ""}">${QNAME[v]}<small>${v}</small></button>`).join("")}</div>`; }
function footHTML() {
  return `<div class="dhunFoot"><img src="/dhun-mark.webp?v=61" alt="Dhun" width="30" height="30"><div class="f0">Created with</div><div class="f1">Support &amp; Love</div><div class="sig">Mavi💖</div><a class="contactPill" href="https://t.me/Memer_guru" target="_blank" rel="noopener">${TGICON}<span>Contact us</span></a></div>`;
}
function renderSettings() {
  const auto = autoNet(), c = conn(), cell = netKind() === "cell";
  const n = Object.keys(dlIdx).length, bytes = Object.values(dlIdx).reduce((a, x) => a + (x.bytes || 0), 0);
  view.innerHTML = `<button class="back" data-act="back">${ICON.chev}Library</button><h1>Settings</h1>
  <h2>Account</h2>
  ${acctHTML(false)}
  <h2>Streaming quality</h2>
  <div class="setCard">
    <div class="setLbl">On Wi‑Fi</div>${segHTML("qWifi", ["320", "160", "96"])}
    <div class="setLbl">On mobile data</div>${segHTML("qCell", ["320", "160", "96", "48"])}
    <button class="setRow" data-act="saver"><span><b>Data saver mode</b><small>Use the mobile data quality right now</small></span><i class="sw${cfg.saver ? " on" : ""}"></i></button>
    <button class="setRow" data-act="explicitTg"><span><b>Explicit songs</b><small>${cfg.explicit === false ? "Off: gaali / 18+ wale gaane nahi aayenge" : "On: saare gaane aayenge"}</small></span><i class="sw${cfg.explicit === false ? "" : " on"}"></i></button>
    <div class="setNote">${auto ? `Your browser says you're on <b>${c.type === "cellular" ? "mobile data" : "Wi‑Fi"}</b>, so quality switches automatically.` : `iPhone doesn't tell websites if you're on Wi‑Fi or mobile data, so <b>turn on Data saver when you leave Wi‑Fi</b>. Quick switch: tap the quality badge under the progress bar on the Now Playing screen.`}<br>Playing now at: <b>${cell ? "Data saver" : "Wi‑Fi"} · ${curQ()} kbps</b></div>
  </div>
  <h2>Download to Telegram</h2>
  <div class="setCard">${segHTML("qDl", ["320", "160", "96"])}<div class="setNote">About ${cfg.qDl === "320" ? "10" : cfg.qDl === "160" ? "5" : "3"} MB for a 4-minute song, stored in Telegram, not on your phone.</div>
    <button class="setRow" data-act="${tgMe.linked ? "tgOpen" : "tgConnect"}"><span><b>Telegram</b><small>${tgMe.linked ? `Connected${tgMe.username ? " · @" + esc(tgMe.username) : ""} ✅` : "Not connected · tap to connect"}</small></span>${TGICON}</button></div>
  <h2>AutoMix</h2>
  <div class="setCard"><button class="setRow" data-act="automix"><span><b>AutoMix 🎚️</b><small>Gaane ek dusre me mix hote hain, Apple Music jaise. Kitna mix, Dhun har gaane ke hisaab se khud decide karta hai</small></span><i class="sw${cfg.automix !== false ? " on" : ""}"></i></button>${mixVolOK ? "" : `<div class="setNote">iPhone browser me AutoMix nahi chal sakta (Safari volume change nahi karne deta) — gaane normal tarike se badlenge.</div>`}<div class="setNote">Listen Together me AutoMix band rehta hai, taaki sabka gaana ek saath chale.</div></div>
  <h2>Equalizer</h2>
  <div class="setCard">
    <button class="setRow" data-act="eqToggle"><span><b>Equalizer</b><small>${eqOn ? eqPreset : "Off"}</small></span><i class="sw${eqOn ? " on" : ""}"></i></button>
    <div class="setNote warn">⚠️ On iPhone, the equalizer can make music stop when you lock the screen or switch apps. Keep it <b>off</b> for background listening.</div>
    <div class="pchips">${Object.keys(EQP).map(p => `<button class="pchip${eqOn && eqPreset === p ? " on" : ""}" data-act="preset" data-p="${esc(p)}">${esc(p)}</button>`).join("")}${eqPreset === "Custom" ? `<button class="pchip on">Custom</button>` : ""}</div>
    <canvas id="eqCanvas"></canvas>
    <div class="bands${eqOn ? "" : " off"}">${EQF.map((f, i) => `<div class="band"><span>${f >= 1000 ? f / 1000 + "k" : f}</span><input type="range" min="-12" max="12" step="1" value="${eqGains[i]}" data-band="${i}"><b id="bv${i}">${eqGains[i] > 0 ? "+" : ""}${eqGains[i]}</b></div>`).join("")}</div>
    <div class="btnRow" style="padding:6px 0 4px;margin:0"><button data-act="eqReset">Reset to Flat</button></div>
  </div>
  <div class="libLinks" style="margin-top:18px"><button data-open="downloads" class="tgLink">${TGICON}<span>Telegram Downloads <small class="sub">${n} songs</small></span></button><a class="dealRow" href="${esc(deals.join || DEALS_JOIN_DEFAULT)}" target="_blank" rel="noopener"><i class="dealEmoji">🛍️</i><span>Join Deals channel <small class="sub">Daily deals</small></span></a></div>
  ${footHTML()}<div class="verTag">v2.0.0 · web</div>`;
  requestAnimationFrame(drawEq);
}
view.addEventListener("input", e => {
  const r = e.target.closest("[data-band]"); if (!r) return;
  const i = +r.dataset.band; eqGains[i] = +r.value; eqPreset = "Custom";
  const b = $("#bv" + i); if (b) b.textContent = (eqGains[i] > 0 ? "+" : "") + eqGains[i];
  if (!eqOn) { setEq(true); } eqApply(); drawEq();
  document.querySelectorAll(".bands").forEach(x => x.classList.remove("off"));
});
view.addEventListener("change", e => { if (e.target.closest("[data-band]")) { store.set("eqGains", eqGains); store.set("eqPreset", eqPreset); if (curTab === "library" && subView === "settings") { const y = view.scrollTop; rerender(); view.scrollTop = y; } } });

// ---------- delegated clicks ----------
view.addEventListener("click", e => {
  const more = e.target.closest("[data-more]");
  if (more) { e.stopPropagation(); const row = more.closest("[data-ctx]"); return openTrackSheet(trackMap.get(more.dataset.more), row && row.dataset.ctx, row && +row.dataset.i); }
  const sq = e.target.closest("[data-sq]"); if (sq) return doSearch(sq.dataset.sq);
  const kind = e.target.closest("[data-kind]"); if (kind) return doSearch(searchState.q, kind.dataset.kind);
  const qa = e.target.closest("a[data-q]"); if (qa) return doSearch(qa.dataset.q);
  const open = e.target.closest("[data-open]"); if (open) return go("library", open.dataset.open);
  const act = e.target.closest("[data-act]");
  if (act) {
    const a = act.dataset.act;
    if (a === "hideInstall") { store.set("hideInstall", true); return rerender(); }
    if (a === "clearSearches") { searches = []; store.set("searches", searches); return rerender(); }
    if (a === "newPlaylist") return newPlaylist();
    if (a === "back") { subView = null; return rerender(); }
    if (a === "settings") return go("library", "settings");
    if (a === "dlAll") { const p = subView && getPlaylist(subView); if (p) downloadAll(p.tracks); return; }
    if (a === "tgConnect") return tgConnectSheet();
    if (a === "acctConnect") return tgConnectSheet("Sign in to save your likes, playlists & history to your own account, on any phone");
    if (a === "syncNow") { syncPull(true).then(() => toast(syncErr ? "Couldn't sync, check internet" : "Synced ✅")); acctUi(); return; }
    if (a === "tgOpen") { window.open(`https://t.me/${tgBot}`, "_blank"); return; }
    if (a === "tgOff") { if (confirm("Log out of your Dhun account on this phone? Your likes, playlists and Telegram songs stay saved in your account — connect again to get them back.")) tgDisconnect(); return; }
    if (a === "rmDl") return removeDl(act.dataset.id);
    if (a === "eqToggle") { setEq(!eqOn); return rerender(); }
    if (a === "automix") { cfg.automix = cfg.automix === false; saveCfg(); if (cfg.automix === false) mixAbort(); toast(cfg.automix ? "AutoMix on 🎚️" : "AutoMix off"); return rerender(); }
    if (a === "saver") return setSaver(!cfg.saver);
    if (a === "explicitTg") { cfg.explicit = cfg.explicit === false; saveCfg(); homeData = null; store.set("homeCache", null); fy = null; store.set("fyCache", null); toast(cfg.explicit ? "Explicit songs on" : "Explicit songs off 🚫"); return rerender(); }
    if (a === "preset") { if (!eqOn) setEq(true); setPreset(act.dataset.p); return rerender(); }
    if (a === "eqReset") { setPreset("Flat"); return rerender(); }
    if (a === "q") { cfg[act.dataset.k] = act.dataset.v; saveCfg(); applyQualityNow(); return rerender(); }
    const pl = subView && getPlaylist(subView);
    if (a === "plPlay" && pl) return playList(pl.tracks, 0);
    if (a === "plShuffle" && pl) { shuffle = true; syncModes(); return playList(smartOrder(pl.tracks, pl.tracks[0]), 0); }
    if (a === "renamePl" && pl) { const n = prompt("Playlist name", pl.name); if (n && n.trim()) { pl.name = n.trim(); store.set("playlists", playlists); rerender(); } return; }
    if (a === "deletePl" && pl) { if (confirm(`Delete “${pl.name}”?`)) { playlists = playlists.filter(p => p.id !== pl.id); store.set("playlists", playlists); subView = null; rerender(); } return; }
  }
  const item = e.target.closest("[data-ctx]");
  if (item) { const list = lists[item.dataset.ctx]; if (list) { if (item.dataset.ctx === "search" && list[+item.dataset.i]) return playList([list[+item.dataset.i]], 0); playList(list, +item.dataset.i); } } // a song from search plays, then similar songs (autoplay) — not the other search results, which are mostly other copies of the same song
});
function newPlaylist(thenAdd) {
  const n = prompt("New playlist name", "My Playlist"); if (!n || !n.trim()) return null;
  const pl = { id: "p" + Date.now().toString(36), name: n.trim(), tracks: [] };
  if (thenAdd) pl.tracks.push(slim(thenAdd));
  playlists.unshift(pl); store.set("playlists", playlists);
  toast(thenAdd ? `Added to “${pl.name}”` : `Created “${pl.name}”`); if (curTab === "library") rerender(); return pl;
}

// ---------- sheets ----------
const sheet = $("#sheet"), sheetBack = $("#sheetBack");
function closeSheet() { sheet.classList.add("hidden"); sheetBack.classList.add("hidden"); }
sheetBack.onclick = closeSheet;
function showSheet(html, handlers) {
  sheet.innerHTML = html + `<div class="sgroup cancel"><button data-s="cancel">Cancel</button></div>`;
  sheet.classList.remove("hidden"); sheetBack.classList.remove("hidden");
  sheet.onclick = e => { const b = e.target.closest("[data-s]"); if (!b) return; const k = b.dataset.s; if (k === "cancel") return closeSheet(); const keep = handlers[k] && handlers[k](b); if (!keep) closeSheet(); };
}
function openTrackSheet(t, ctx, idx) {
  if (!t) return;
  const inPl = ctx && ctx.startsWith("pl:p") ? getPlaylist(ctx.slice(3)) : null;
  showSheet(`<div class="sgroup"><div class="shead"><img src="${esc(small(t.thumb) || ytThumb(t.id))}"><div><div class="t1">${esc(t.title)}</div><div class="sub">${esc(t.artist)}</div></div></div>
    <button data-s="next">Play Next ${ICON.playNext}</button>
    <button data-s="last">Play Last ${ICON.queue}</button>
    <button data-s="radio">📻 Radio shuru karo ${ICON.note}</button>
    ${isYT(t) && np.classList.contains("open") ? `<button data-s="lyr">🎤 Lyrics ${ICON.note}</button>` : ""}
    ${t.artist && !isYT(t) ? `<button data-s="artist">Artist dekho: ${esc(String(t.artist).split(/,|&| x /).map(x => x.trim()).filter(Boolean).slice(0, 2).join(", "))} ${typeof PERSON_ICON === "string" ? PERSON_ICON : ""}</button>` : ""}
    ${t.src === "saavn" ? `<button data-s="album">Album dekho${t.album ? ": " + esc(t.album) : ""} ${typeof DISC_ICON === "string" ? DISC_ICON : ""}</button>` : ""}
    <button data-s="like">${isLiked(t.id) ? "Unlike" : "Love"} ${isLiked(t.id) ? ICON.heart : ICON.heartO}</button>
    <button data-s="addpl">Add to Playlist… ${ICON.pl}</button>
    ${isYT(t) ? "" : isDl(t.id) ? `<button data-s="undl" class="danger">Remove from Telegram ${ICON.trash}</button>` : dlJobs.has(t.id) ? `<button data-s="noop">Sending to Telegram… ${TGICON}</button>` : `<button data-s="dl">Download to Telegram ${TGICON}</button>`}
    <button data-s="share">Share Song ${ICON.share}</button>
    ${inPl ? `<button data-s="rm" class="danger">Remove from Playlist ${ICON.trash}</button>` : ""}
    ${ctx === "pl:recent" ? `<button data-s="rmr" class="danger">Remove from Recently Played ${ICON.trash}</button>` : ""}</div>`, {
    next: () => { addToQueue(t, true); },
    last: () => { addToQueue(t, false); },
    radio: () => { startRadio(t); },
    lyr: () => { lyrToggle(true); },
    artist: () => { closeNP(); collOpenArtist(t.artist); },
    album: () => { closeNP(); collOpen("als:" + t.id); },
    dl: () => download(t), undl: () => removeDl(t.id), noop: () => {},
    like: () => toggleLike(t),
    addpl: () => { setTimeout(() => openAddToPlaylist(t), 50); },
    share: () => { const url = isYT(t) || isLegacy(t) ? "https://music.youtube.com/watch?v=" + t.id : "https://www.jiosaavn.com/search/song/" + encodeURIComponent(t.title + " " + t.artist); if (navigator.share) navigator.share({ title: t.title, text: `${t.title} — ${t.artist}`, url }).catch(() => {}); else { navigator.clipboard && navigator.clipboard.writeText(url); toast("Link copied"); } },
    rm: () => { inPl.tracks.splice(idx, 1); store.set("playlists", playlists); rerender(); toast("Removed"); },
    rmr: () => { recent.splice(idx, 1); store.set("recent", recent); rerender(); },
  });
}
function openAddToPlaylist(t) {
  showSheet(`<div class="sgroup"><div class="shead"><div class="t1">Add to Playlist</div></div><button data-s="new">New Playlist… ${ICON.plus}</button>${playlists.map(p => `<button data-s="p" data-id="${esc(p.id)}">${esc(p.name)} <span class="sub">${p.tracks.length}</span></button>`).join("")}</div>`, {
    new: () => { newPlaylist(t); },
    p: b => { const pl = playlists.find(p => p.id === b.dataset.id); if (!pl) return; if (pl.tracks.some(x => x.id === t.id)) toast(`Already in “${pl.name}”`); else { pl.tracks.push(slim(t)); store.set("playlists", playlists); toast(`Added to “${pl.name}”`); } if (curTab === "library") rerender(); },
  });
}

// ---------- player ----------
let queue = store.get("queue", []), qi = store.get("qi", 0), shuffle = store.get("shuffle", false), repeat = store.get("repeat", 0); // 0 off,1 all,2 one
let autoplayAdded = new Set();
let mode = "audio"; // or "yt"
let ytPlayer = null, ytReady = false, ytTimer = null;
let loadToken = 0, stallTimer = null, userPaused = false;
// Resolved JioSaavn audio for library entries saved by the old YouTube version (keeps their ids so likes/playlists stay intact)
let resolved = store.get("resolved", {}); // oldId -> { url, sid } | { none: ts }

// ---------- settings: quality ----------
const cfg = Object.assign({ qWifi: "320", qCell: "96", qDl: "320", saver: false, automix: false }, store.get("cfg", {}));
if (!store.get("mixRst226", false)) { cfg.automix = false; store.set("cfg", cfg); store.set("mixRst226", true); } // v2.2.6: AutoMix by default Off (sabke liye ek baar); user khud on kar sakta hai
const saveCfg = () => store.set("cfg", cfg);
const QNAME = { "320": "High", "160": "Normal", "96": "Data saver", "48": "Lowest" };
const conn = () => navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
const autoNet = () => { const c = conn(); return !!(c && c.type && c.type !== "unknown" && c.type !== "other"); };
function netKind() { if (cfg.saver) return "cell"; const c = conn(); if (c && (c.type === "cellular" || c.saveData)) return "cell"; return "wifi"; }
const curQ = () => jamAutoQ() || (netKind() === "cell" ? cfg.qCell : cfg.qWifi);
function withQ(u, q) { if (!u || !/saavncdn\.com/.test(u)) return u; if (q === "320" && /_160\.mp4/.test(u) && !/_320/.test(u)) q = "160"; return u.replace(/_(320|160|96|48|12)\.mp4/, `_${q}.mp4`); }
const kbpsOf = u => { const m = /_(320|160|96|48|12)\.mp4/.exec(u || ""); return m ? m[1] : ""; };

// ---------- downloads = Telegram (song goes to the user's own chat with the Dhun bot; nothing stored on the phone) ----------
try { localStorage.removeItem("m_dl"); if (window.indexedDB) indexedDB.deleteDatabase("dhun"); } catch (e) {} // clear the old on-phone downloads
let tgCode = store.get("tgCode", ""), tgMe = store.get("tgMe", { linked: false }), tgBot = "Musicxrg_bot";
let dlIdx = store.get("tgList", {}); // id -> { t, q, bytes, at }  (mirror of the server's list, for instant display)
const saveDl = () => store.set("tgList", dlIdx);
const dlJobs = new Map(); let dlWait = [], dlActive = 0, dlBatch = null, tgPending = [];
const blobUrls = new Map(), artUrls = new Map();
const isDl = id => !!dlIdx[id];
const mb = b => b >= 1e9 ? (b / 1e9).toFixed(2) + " GB" : (b / 1e6).toFixed(1) + " MB";
const tgUrl = id => `/api/tg/stream?c=${encodeURIComponent(tgCode)}&id=${encodeURIComponent(id)}`;
const TGICON = '<svg viewBox="0 0 24 24"><path d="M21.9 4.3l-3.2 15.1c-.2 1.1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.3-5 9.1-8.2c.4-.4-.1-.6-.6-.2L6.2 13l-4.8-1.5c-1-.3-1.1-1 .2-1.5L20.5 2.8c.9-.3 1.6.2 1.4 1.5z"/></svg>';
async function post(path, body) { const r = await fetch(path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body || {}) }); let j = {}; try { j = await r.json(); } catch (e) {} j.status = r.status; return j; }
function tgItem(x) { return { t: { id: x.id, sid: x.sid, src: "saavn", tg: true, title: x.title, artist: x.artist, album: x.album, dur: x.dur, thumb: x.thumb }, q: x.q, bytes: x.bytes, at: x.at }; }
async function tgRefresh(silent) {
  if (!tgCode) return false;
  try {
    const me = await api("/api/tg/me?c=" + encodeURIComponent(tgCode)); tgBot = me.bot || tgBot;
    if (!me.known) { tgCode = ""; store.set("tgCode", ""); }
    const was = tgMe.linked; tgMe = { linked: me.linked, username: me.username, name: me.name, first: me.first || "", uid: me.uid || "" }; store.set("tgMe", tgMe);
    if (me.linked && !store.get("myNameEdited") && !String(store.get("myName", "") || "").trim()) { const nm = String(me.first || me.name || "").trim().slice(0, 24); if (nm) { store.set("myName", nm); if (curTab === "home") rerender(); } } // Telegram connected user ka naam apne aap
    if (was !== me.linked && homeData && (homeData.personal !== me.linked)) { homeData = null; store.set("homeCache", null); } // home feed switches between generic and personalized
    if (me.linked) { const l = await api("/api/tg/mine?c=" + encodeURIComponent(tgCode)); dlIdx = {}; (l.items || []).forEach(x => dlIdx[x.id] = tgItem(x)); saveDl(); syncPull(); }
    if (!silent || was !== me.linked) dlUi();
    return me.linked;
  } catch (e) { return tgMe.linked; }
}
let tgPoll = 0;
async function tgConnectSheet(why) {
  if (!tgCode) { try { const r = await post("/api/tg/new"); if (!r.code) throw 0; tgCode = r.code; tgBot = r.bot || tgBot; store.set("tgCode", tgCode); syncInit = false; store.set("syncInit", false); } catch (e) { return toast("Couldn't reach the server, try again"); } }
  const link = `https://t.me/${tgBot}?start=${tgCode}`;
  await new Promise(r => setTimeout(r, 60));
  showSheet(`<div class="sgroup tgc"><div class="shead"><div class="tgPair"><img class="dm" src="/dhun-mark.webp?v=61" width="34" height="37" alt="Dhun"><span class="x">⇄</span><div class="tgLogo">${TGICON}</div></div><div><div class="t1">Connect Telegram</div><div class="sub">${esc(why || "Your own account: likes, playlists & history saved on any phone. Downloads go to your Telegram, not phone storage")}</div></div></div>
    <div class="tgSteps">1. Tap <b>Open Telegram</b><br>2. Tap <b>Start</b> in the bot chat<br>3. Come back here — your library syncs and downloads start on their own</div>
    <a class="tgBtn" href="${esc(link)}" target="_blank" rel="noopener">${TGICON}Open Telegram</a>
    <button data-s="check">I've tapped Start ✓</button></div>`, { check: async () => { const ok = await tgRefresh(); if (ok) tgLinked(); else setTimeout(() => tgConnectSheet("Not connected yet — open Telegram and tap Start"), 60); } });
  clearInterval(tgPoll); let n = 0;
  tgPoll = setInterval(async () => { if (++n > 60) return clearInterval(tgPoll); if (document.hidden) return; if (await tgRefresh(true)) { clearInterval(tgPoll); tgLinked(); } }, 3000);
}
function tgLinked() {
  clearInterval(tgPoll); try { closeSheet(); } catch (e) {}
  toast(`Telegram connected ✅${tgMe.username ? " @" + tgMe.username : ""}`); syncPull(true);
  const p = tgPending; tgPending = []; if (p.length === 1) download(p[0]); else if (p.length) downloadAll(p);
  dlUi();
}
document.addEventListener("visibilitychange", () => { if (!document.hidden && tgMe.linked) syncPull(); else if (document.hidden && Object.keys(syncDirty).length) syncPush(); if (!document.hidden && tgCode && (!tgMe.linked || tgPoll)) tgRefresh(true).then(ok => { if (ok && tgPending.length) tgLinked(); }); });
function download(t, quiet) {
  if (!t) return;
  if (isYT(t)) { if (!quiet) toast("This one is from YouTube, it can't be downloaded"); return; }
  if (t.src === "cs") { if (!quiet) toast("Ye gaana Dhun pe hi hai, download nahi hota"); return; }
  if (!tgMe.linked) { if (!tgPending.some(x => x.id === t.id)) tgPending.push(t); if (!quiet) tgConnectSheet(); return; }
  if (isDl(t.id)) { if (!quiet) toast("Already in your Telegram ✓"); return; }
  if (dlJobs.has(t.id)) return;
  if (!navigator.onLine) { if (!quiet) toast("You're offline"); return; }
  dlJobs.set(t.id, { p: 0, t: slim(t) }); dlWait.push(t); pumpDl();
  if (!quiet) toast(`Sending “${t.title}” to Telegram…`);
  dlUi();
}
function downloadAll(list) {
  const todo = list.filter(t => !isYT(t) && !isDl(t.id) && !dlJobs.has(t.id));
  if (!tgMe.linked) { tgPending = todo; return tgConnectSheet(); }
  if (!todo.length) return toast("All already in your Telegram ✓");
  dlBatch = { n: todo.length, ok: 0, fail: 0 };
  todo.forEach(t => download(t, true)); toast(`Sending ${todo.length} song${todo.length > 1 ? "s" : ""} to Telegram…`);
}
function pumpDl() {
  while (dlActive < 2 && dlWait.length) {
    const t = dlWait.shift(); dlActive++;
    doDl(t).then(r => {
      if (dlBatch) { dlBatch.ok++; } else toast(r === "already" ? "Already in your Telegram ✓" : "Telegram pe bhej diya ✅");
    }).catch(e => {
      dlJobs.delete(t.id);
      if (e.message === "not_linked") { tgMe.linked = false; store.set("tgMe", tgMe); tgPending.push(t, ...dlWait.splice(0)); dlJobs.clear(); dlBatch = null; return tgConnectSheet("Telegram se connection toot gaya, dobara connect karo"); }
      if (dlBatch) dlBatch.fail++; else toast(e.message && e.message.length < 90 ? e.message : `Couldn't send “${t.title}”`);
    }).finally(() => {
      dlActive--;
      if (dlBatch && dlBatch.ok + dlBatch.fail >= dlBatch.n) { toast(dlBatch.fail ? `${dlBatch.ok} sent to Telegram ✅ · ${dlBatch.fail} failed` : `${dlBatch.ok} songs Telegram pe bhej diye ✅`); dlBatch = null; }
      dlUi(); pumpDl();
    });
  }
}
async function doDl(t) {
  let sid = t.sid || (t.src === "saavn" ? t.id : resolved[t.id] && resolved[t.id].sid);
  if (!sid) { await resolveTrack(t); sid = resolved[t.id] && resolved[t.id].sid; }
  if (!sid) throw new Error(`“${t.title}” isn't on JioSaavn, can't send it`);
  const r = await post("/api/tg/dl", { c: tgCode, id: t.id, sid, q: cfg.qDl });
  if (r.status === 401) throw new Error("not_linked");
  if (!r.ok) throw new Error(r.error || "Couldn't send it");
  dlIdx[t.id] = tgItem({ ...r.item, thumb: r.item.thumb || t.thumb }); saveDl(); dlJobs.delete(t.id);
  return r.already ? "already" : "sent";
}
async function removeDl(id) {
  const d = dlIdx[id]; delete dlIdx[id]; saveDl(); dlUi();
  try { const r = await post("/api/tg/rm", { c: tgCode, id }); toast(r.tgDeleted ? "Removed (Telegram chat se bhi)" : "Removed from Dhun"); } catch (e) { if (d) { dlIdx[id] = d; saveDl(); dlUi(); } toast("Couldn't remove, check internet"); }
}
async function tgDisconnect() {
  if (tgMe.linked && Object.keys(syncDirty).length) { try { await syncPush(); } catch (e) {} }
  try { await post("/api/tg/unlink", { c: tgCode }); } catch (e) {}
  tgCode = ""; tgMe = { linked: false }; dlIdx = {}; store.set("tgCode", ""); store.set("tgMe", tgMe); saveDl();
  // this phone forgets the account's library; it stays saved in the account and comes back on the next connect
  syncApplying = true; liked = []; playlists = []; recent = []; store.set("liked", liked); store.set("playlists", playlists); store.set("recent", recent); syncApplying = false;
  try { hist = { songs: [], days: {} }; store.set("hist", hist); fy = null; store.set("fyCache", null); } catch (e) {}
  syncInit = false; syncDirty = {}; syncAt = 0; store.set("syncInit", false); store.set("syncDirty", syncDirty); store.set("syncAt", 0);
  dlUi(); syncLike(); toast("Logged out. Your library is safe in your account");
}
// ---------- account sync: likes, playlists, recently played live in the user's server account once Telegram is connected ----------
const SYNC_KEYS = ["liked", "playlists", "recent"];
let syncDirty = store.get("syncDirty", {}), syncInit = store.get("syncInit", false), syncAt = store.get("syncAt", 0), syncRev = store.get("syncRev", -1);
let syncApplying = false, syncT = 0, syncBusy = null, syncPullAt = 0, syncErr = "";
const syncVal = k => k === "liked" ? liked : k === "playlists" ? playlists : recent;
{ const raw = store.set.bind(store); store.set = (k, v) => { raw(k, v); if (SYNC_KEYS.includes(k) && !syncApplying && tgMe.linked && syncInit) { syncDirty[k] = 1; raw("syncDirty", syncDirty); clearTimeout(syncT); syncT = setTimeout(syncPush, 1200); } }; }
const byId = arr => { const seen = new Set(); return (arr || []).filter(t => t && t.id && !seen.has(t.id) && seen.add(t.id)); };
function mergePls(local, remote) {
  const out = (remote || []).map(p => ({ ...p, tracks: [...(p.tracks || [])] }));
  for (const p of local || []) {
    const m = out.find(x => x.id === p.id) || out.find(x => (x.name || "").trim().toLowerCase() === (p.name || "").trim().toLowerCase());
    if (m) m.tracks = byId([...m.tracks, ...(p.tracks || [])]); else out.push({ ...p, tracks: [...(p.tracks || [])] });
  }
  return out;
}
function syncPush() {
  if (syncBusy) return syncBusy.then(() => Object.keys(syncDirty).length ? syncPush() : null);
  const keys = Object.keys(syncDirty); if (!keys.length || !tgMe.linked || !tgCode) return Promise.resolve();
  const body = { op: "put", c: tgCode }; keys.forEach(k => body[k] = syncVal(k));
  syncDirty = {}; store.set("syncDirty", syncDirty);
  syncBusy = post("/api/u/data", body).then(r => {
    if (r.ok) { syncRev = r.rev; syncAt = Date.now(); syncErr = ""; store.set("syncRev", syncRev); store.set("syncAt", syncAt); }
    else { keys.forEach(k => syncDirty[k] = 1); store.set("syncDirty", syncDirty); syncErr = r.status === 401 ? "not_linked" : (r.error || "sync failed"); if (r.status === 401) { tgMe.linked = false; store.set("tgMe", tgMe); } }
  }).catch(() => { keys.forEach(k => syncDirty[k] = 1); store.set("syncDirty", syncDirty); syncErr = "offline"; })
    .finally(() => { syncBusy = null; acctUi(); });
  return syncBusy;
}
async function syncPull(force) {
  if (!tgMe.linked || !tgCode) return;
  if (!force && Date.now() - syncPullAt < 15000) return; syncPullAt = Date.now();
  if (syncInit && Object.keys(syncDirty).length) await syncPush();
  let r; try { r = await post("/api/u/data", { op: "get", c: tgCode }); } catch (e) { syncErr = "offline"; return acctUi(); }
  if (r.status === 401) { tgMe.linked = false; store.set("tgMe", tgMe); syncErr = "not_linked"; return acctUi(); }
  if (!r.ok) return;
  const had = (r.liked || []).length + (r.playlists || []).length + (r.recent || []).length;
  syncApplying = true;
  if (!syncInit) { // first connect on this phone: merge what was saved here into the account
    liked = byId([...liked, ...(r.liked || [])]); playlists = mergePls(playlists, r.playlists); recent = byId([...recent, ...(r.recent || [])]).slice(0, 60);
  } else if (r.rev !== syncRev) { liked = byId(r.liked); playlists = r.playlists || []; recent = byId(r.recent).slice(0, 60); }
  store.set("liked", liked); store.set("playlists", playlists); store.set("recent", recent); syncApplying = false;
  syncRev = r.rev; store.set("syncRev", syncRev);
  if (!syncInit) {
    syncInit = true; store.set("syncInit", true); syncDirty = { liked: 1, playlists: 1, recent: 1 }; store.set("syncDirty", syncDirty); await syncPush();
    if (had) toast("Your library is back ✅ (likes, playlists, history)");
  }
  syncAt = Date.now(); syncErr = ""; store.set("syncAt", syncAt);
  syncLike(); acctUi();
}
function acctUi() { if (curTab === "library" && (!subView || subView === "settings")) { const y = view.scrollTop; rerender(); view.scrollTop = y; } }
const ago = ms => { const s = (Date.now() - ms) / 1000; return s < 60 ? "just now" : s < 3600 ? Math.floor(s / 60) + " min ago" : s < 86400 ? Math.floor(s / 3600) + " h ago" : Math.floor(s / 86400) + " d ago"; };
// a Telegram name with no letters or digits (e.g. ".. ..") reads as nothing; show "Telegram user" instead
const realName = s => { s = String(s || "").trim(); return /[\p{L}\p{N}]/u.test(s) ? s : ""; };
function tgNames(m) { m = m || {}; const first = realName(m.first) || realName(String(m.name || "").split(/\s+/)[0]) || realName(m.name) || "Telegram user"; return { first }; }
function acctHTML(compact) {
  if (!tgMe.linked) return compact
    ? `<div class="acct off"><div class="acctTxt"><b>Sign in with Telegram</b><small>Save your likes & playlists to your own account, get them back on any phone</small></div><button data-act="acctConnect" class="tgB">${TGICON}Connect</button></div>`
    : `<div class="setCard acctCard"><div class="acctHead"><div class="tgPair"><img class="dm" src="/dhun-mark.webp?v=61" width="34" height="37" alt="Dhun"><div class="tgLogo">${TGICON}</div></div><div><b>Not signed in</b><small>Connect Telegram to get your own account: likes, playlists, recently played and downloads are saved to it and come back on any phone.</small></div></div><div class="btnRow" style="padding:12px 0 2px;margin:0"><button data-act="acctConnect" class="tgB">${TGICON}Connect Telegram</button></div><div class="setNote">Until you connect, everything stays only on this phone.</div></div>`;
  const nm = tgNames(tgMe), who = esc(nm.first), handle = tgMe.username ? "@" + esc(tgMe.username) : (tgMe.uid ? "ID " + esc(tgMe.uid) : "");
  const st = syncBusy ? "Syncing…" : Object.keys(syncDirty).length ? (syncErr === "offline" ? "Offline, will sync later" : "Saving…") : syncAt ? `Synced ${ago(syncAt)}` : "Syncing…";
  if (compact) return `<button class="acct on" data-act="settings"><div class="acctTxt"><b>☁️ ${who}${handle ? ` <span class="acctAt">${handle}</span>` : ""}</b><small>${st} · ${liked.length} liked · ${playlists.length} playlist${playlists.length === 1 ? "" : "s"}</small></div></button>`;
  return `<div class="setCard acctCard"><div class="acctHead"><div class="tgPair"><img class="dm" src="/dhun-mark.webp?v=61" width="34" height="37" alt="Dhun"><div class="tgLogo">${TGICON}</div></div><div><b>${who}</b><small>${handle ? handle + " · " : ""}Signed in with Telegram ✅</small></div></div>
    <div class="setNote">☁️ ${st}<br>Your likes (${liked.length}), playlists (${playlists.length}), recently played and Telegram downloads (${Object.keys(dlIdx).length}) are saved to your account. Connect Telegram on any other phone to get them back.</div>
    <div class="btnRow" style="padding:10px 0 2px;margin:0"><button data-act="syncNow">Sync now</button><button data-act="tgOff" style="color:#ff453a">Log out</button></div></div>`;
}
async function loadArtUrls() { tgRefresh(true); }
let dlUiT = 0;
function dlUi(progress) {
  syncDlBtn();
  if (progress) { if (Date.now() - dlUiT < 600) return; dlUiT = Date.now(); }
  if (curTab === "library" || curTab === "search" || progress === undefined) { const y = view.scrollTop; rerender(); view.scrollTop = y; }
}
function syncDlBtn() {
  const b = $("#npDl"); if (!b) return; const t = queue[qi];
  const j = t && dlJobs.get(t.id);
  b.innerHTML = t && isDl(t.id) ? ICON.dlDone : ICON.dl; b.classList.toggle("on", !!(t && isDl(t.id)));
  b.dataset.p = j ? "…" : "";
}

// ---------- equalizer (Web Audio; OFF = plain <audio>, never touches Web Audio) ----------
const EQF = [32, 64, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
const EQP = { "Flat": [0,0,0,0,0,0,0,0,0,0], "Bass Boost": [7,6,5,3,1,0,0,0,0,0], "Vocal": [-2,-2,-1,1,3,4,4,2,0,-1], "Treble": [0,0,0,0,0,1,2,4,6,7], "Bass + Treble": [6,5,3,1,0,0,1,3,5,6], "Pop": [-1,1,3,4,3,0,-1,-1,0,1], "Rock": [5,4,2,0,-1,-1,1,3,4,5], "Party": [6,5,2,0,-1,0,1,3,5,5], "Soft": [-1,0,1,2,2,1,0,-2,-3,-4] };
let eqOn = store.get("eqOn", false), eqPreset = store.get("eqPreset", "Flat"), eqGains = store.get("eqGains", EQP.Flat.slice());
if (!store.get("eqRst57", false)) { eqOn = false; store.set("eqOn", false); store.set("eqRst57", true); } // one-time: Equalizer starts Off (it blocks AutoMix)
let actx = null, eqNodes = [], preGain = null, analyser = null, eqRouted = false;
const eqType = i => i === 0 ? "lowshelf" : i === EQF.length - 1 ? "highshelf" : "peaking";
function eqRoute() {
  if (eqRouted) { if (actx.state !== "running") actx.resume().catch(() => {}); return true; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
  const hadSrc = !!audio.getAttribute("src") && !/^blob:|^\//.test(audio.getAttribute("src")) && audio.crossOrigin !== "anonymous";
  const was = !audio.paused, at = audio.currentTime;
  audio.crossOrigin = "anonymous";
  actx = new AC();
  const src = actx.createMediaElementSource(audio);
  preGain = actx.createGain();
  eqNodes = EQF.map((f, i) => { const b = actx.createBiquadFilter(); b.type = eqType(i); b.frequency.value = f; b.Q.value = 1.1; return b; });
  analyser = actx.createAnalyser(); analyser.fftSize = 2048;
  let n = src; n.connect(preGain); n = preGain; for (const b of eqNodes) { n.connect(b); n = b; } n.connect(analyser); analyser.connect(actx.destination);
  eqRouted = true; eqApply(); actx.resume().catch(() => {});
  if (hadSrc && queue[qi] && mode === "audio") loadCurrent(was, at); // reload with CORS so the EQ can hear it
  return true;
}
function eqApply() {
  if (!eqRouted) return;
  eqNodes.forEach((b, i) => { b.gain.value = eqOn ? (eqGains[i] || 0) : 0; });
  const mx = Math.max(0, ...eqGains); preGain.gain.value = eqOn ? Math.pow(10, -mx * 0.6 / 20) : 1; // headroom so boosts don't clip
}
function eqUnroute() { // fresh plain <audio> element: audio no longer goes through Web Audio at all
  const old = audio, was = !old.paused && mode === "audio", at = old.currentTime;
  const a = document.createElement("audio"); a.setAttribute("playsinline", ""); a.preload = "auto"; a.id = "audio";
  old.onerror = null; old.onplaying = null; try { old.pause(); old.removeAttribute("src"); old.load(); } catch (e) {}
  old.replaceWith(a); audio = a; wireAudio(a);
  try { actx.close(); } catch (e) {} actx = null; eqNodes = []; preGain = null; analyser = null; eqRouted = false;
  if (queue[qi] && mode === "audio") loadCurrent(was, at); else syncPlay();
}
function setEq(on) { eqOn = on; store.set("eqOn", on); if (on) { eqRoute(); eqApply(); } else if (eqRouted) eqUnroute(); }
function setPreset(name) { eqPreset = name; eqGains = EQP[name].slice(); store.set("eqPreset", name); store.set("eqGains", eqGains); eqApply(); }
document.addEventListener("visibilitychange", () => { if (eqRouted && document.visibilityState === "visible" && actx.state !== "running") actx.resume().catch(() => {}); });
function drawEq() {
  const c = $("#eqCanvas"); if (!c) return;
  const W = c.clientWidth || 340, H = 120, dpr = window.devicePixelRatio || 1; c.width = W * dpr; c.height = H * dpr;
  const g = c.getContext("2d"); g.scale(dpr, dpr); g.clearRect(0, 0, W, H);
  g.strokeStyle = "#38383a"; g.lineWidth = 1; for (const db of [-12, -6, 0, 6, 12]) { const y = H / 2 - db / 15 * (H / 2); g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  const N = 160, fr = new Float32Array(N); for (let i = 0; i < N; i++) fr[i] = 20 * Math.pow(1000, i / (N - 1));
  const tot = new Float32Array(N);
  try {
    if (!drawEq.ctx) drawEq.ctx = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 256, 44100);
    EQF.forEach((f, i) => { const b = drawEq.ctx.createBiquadFilter(); b.type = eqType(i); b.frequency.value = f; b.Q.value = 1.1; b.gain.value = eqGains[i]; const m = new Float32Array(N), ph = new Float32Array(N); b.getFrequencyResponse(fr, m, ph); for (let k = 0; k < N; k++) tot[k] += 20 * Math.log10(Math.max(1e-6, m[k])); });
  } catch (e) { return; }
  g.strokeStyle = eqOn ? "#b388ff" : "#8e8e93"; g.lineWidth = 2.5; g.beginPath();
  for (let k = 0; k < N; k++) { const x = k / (N - 1) * W, y = H / 2 - Math.max(-15, Math.min(15, tot[k])) / 15 * (H / 2); k ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.stroke();
}

const saveQ = () => { store.set("queue", queue.slice(0, 300)); store.set("qi", qi); };
const shuffled = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const isYT = t => t.src === "yt";
const isLegacy = t => !t.src && !t.url && /^[\w-]{11}$/.test(t.id);
function urlOf(t) { if (!t) return ""; if (t.url) return t.url; const r = resolved[t.id]; return r && r.url ? r.url : ""; }
const inflight = {};
function resolveTrack(t) { // legacy YouTube entry -> best JioSaavn match
  if (urlOf(t)) return Promise.resolve(urlOf(t));
  if (isYT(t)) return Promise.resolve("");
  const r = resolved[t.id]; if (r && r.none && Date.now() - r.none < 864e5) return Promise.resolve("");
  if (inflight[t.id]) return inflight[t.id];
  const q = `${t.title} ${(t.artist || "").split(/,|&| x /)[0]}`.replace(/\(.*?\)|\[.*?\]|official|video|lyrical|full song|audio/gi, " ").replace(/\s+/g, " ").trim();
  return inflight[t.id] = api("/api/match?q=" + encodeURIComponent(q)).then(d => {
    delete inflight[t.id];
    if (d.track && d.track.url) { resolved[t.id] = { url: d.track.url, sid: d.track.id }; store.set("resolved", resolved); return d.track.url; }
    resolved[t.id] = { none: Date.now() }; store.set("resolved", resolved); return "";
  }).catch(() => { delete inflight[t.id]; return ""; });
}
// Quietly pre-resolve old saved songs so they start instantly (and can auto-advance while the phone is locked)
async function migrateLibrary() {
  const all = [...queue, ...liked, ...recent, ...playlists.flatMap(p => p.tracks || [])].filter(t => isLegacy(t) && !resolved[t.id]);
  const seen = new Set(); const todo = all.filter(t => !seen.has(t.id) && seen.add(t.id));
  for (let i = 0; i < todo.length; i += 4) await Promise.all(todo.slice(i, i + 4).map(resolveTrack));
}
setTimeout(() => migrateLibrary().catch(() => {}), 2500);

// the song in the player right now (same id), not finished: picking it again keeps its place instead of restarting at 0:00
function keepCur(t) { const c = queue[qi]; if (!c || !t || c.id !== t.id) return false; const d = P.dur(); if (mode !== "yt" && audio.src && (audio.ended || (d && audio.currentTime > d - 1.5))) return false; return true; }
function curPos() { const t = queue[qi]; if (!t) return 0; if (mode === "yt" || audio.src) return P.time() || 0; return resumeAt(); }
function keepPlaying() { renderQueue(); highlightRows(); prepNext(); if (!P.playing()) P.play(); else syncPlay(); }
function playList(list, i) {
  const j = Math.max(0, Math.min(i, list.length - 1));
  if (keepCur(list[j])) { const cur = queue[qi]; queue = list.map(slim); qi = j; queue[qi] = cur; autoplayAdded = new Set(); saveQ(); keepPlaying(); maybeAutoplayFill(); return; }
  queue = list.map(slim); qi = j; autoplayAdded = new Set();
  saveQ(); loadCurrent(true);
}
function addToQueue(t, next) {
  if (!queue.length) return playList([t], 0);
  if (next) queue.splice(qi + 1, 0, slim(t)); else queue.push(slim(t));
  saveQ(); renderQueue(); prepNext(); toast(next ? "Playing next" : "Added to queue");
}
const radioURL = t => `/api/radio?src=${t.src === "saavn" ? "saavn" : ""}&v=${encodeURIComponent(t.src === "saavn" ? t.id : (resolved[t.id] && resolved[t.id].sid) || t.id)}&artist=${encodeURIComponent(t.artist || "")}&title=${encodeURIComponent(t.title || "")}`;
async function startRadio(t) {
  toast("📻 Radio shuru ho raha hai…");
  if (keepCur(t)) { queue = [queue[qi]]; qi = 0; autoplayAdded = new Set(); saveQ(); keepPlaying(); } // same song keeps playing from where it is
  else playList([t], 0);
  try { const d = await api(radioURL(t) + "&long=1"); const more = smartPick(freshSongs(d.items, [t, queue[0]]), t, 60); queue = [queue[0], ...more.map(slim)]; qi = 0; saveQ(); renderQueue(); prepNext(); } catch (e) {}
}
// Make sure the NEXT song already has a playable URL, so 'ended' can switch instantly (iOS freezes timers when locked)
function prepNext() { const n = queue[qi + 1]; if (!n) return; if (n.tg && isDl(n.id)) return; if (urlOf(n) || !navigator.onLine) return; if (isYT(n)) { ytMatch(n).then(u => { if (!u && window.DhunYtNative) window.DhunYtNative.resolve(n.id, false).catch(() => {}); }); return; } resolveTrack(n); } // v2.2: agla YouTube gaana bhi pehle se tayyar (lock screen pe turant switch)
function status(msg) { $("#npStatus").textContent = msg || ""; }

function loadCurrent(autoplay, startAt = 0) {
  const t = queue[qi]; if (!t) return;
  mixAbort();
  const my = ++loadToken; userPaused = !autoplay;
  clearTimeout(stallTimer); stopYT(); mode = "audio";
  if (!navigator.onLine) { updateMeta(t); renderQueue(); highlightRows(); try { audio.pause(); } catch (e) {} userPaused = true; syncPlay(); status("You're offline — Dhun needs internet"); return; }
  if (eqOn && !eqRouted) eqRoute();
  updateMeta(t); addRecent(t);
  renderQueue(); highlightRows(); maybeAutoplayFill(); syncDlBtn();
  if (t.tg && isDl(t.id) && tgCode && !/forceyt=1/.test(location.search)) return playUrl(t, tgUrl(t.id), my, autoplay, startAt, 0); // stream from her Telegram
  const url = /forceyt=1/.test(location.search) ? "" : withQ(urlOf(t), curQ());
  if (url) return playUrl(t, url, my, autoplay, startAt, 0); // synchronous: works inside 'ended' while locked
  if (isYT(t) || /forceyt=1/.test(location.search)) return ytFallback(t, my, startAt, autoplay);
  status("Finding song…");
  resolveTrack(t).then(u => { if (my !== loadToken) return; if (u) playUrl(t, withQ(u, curQ()), my, autoplay, startAt, 0); else ytFallback(t, my, startAt, autoplay); });
}
function playUrl(t, url, my, autoplay, startAt, attempt) {
  clearTimeout(stallTimer);
  audio.onerror = () => { if (my === loadToken) onFail(t, url, my, startAt, autoplay, attempt); };
  audio.onplaying = () => { if (my !== loadToken) return; clearTimeout(stallTimer); status(""); prepNext(); syncQ(); };
  audio.src = url; syncQ(url);
  if (startAt) { const s = startAt; audio.addEventListener("loadedmetadata", () => { try { audio.currentTime = s; } catch (e) {} }, { once: true }); }
  if (autoplay) {
    const p = audio.play(); if (p) p.catch(err => { if (err.name === "NotAllowedError") { userPaused = true; syncPlay(); status("Tap play to start"); clearTimeout(stallTimer); } });
    stallTimer = setTimeout(() => { if (my === loadToken && audio.readyState < 3 && !userPaused && !audio.paused) onFail(t, url, my, startAt, autoplay, attempt); }, 15000);
  } else audio.load();
}
async function onFail(t, url, my, startAt, autoplay, attempt) {
  clearTimeout(stallTimer);
  if (/\/api\/tg\/stream/.test(url)) { status("Telegram copy didn't load, playing from JioSaavn…"); const sid = t.sid || t.id; try { const d = await api("/api/song?id=" + encodeURIComponent(sid)); if (my === loadToken && d.track && d.track.url) return playUrl({ ...t, tg: false }, withQ(d.track.url, curQ()), my, autoplay, startAt, 0); } catch (e) {} status("This song couldn't play"); return; }
  if (attempt === 0 && /_(320|96|48)\.mp4/.test(url)) { status("Trying another quality…"); return playUrl(t, url.replace(/_(320|96|48)\.mp4/, "_160.mp4"), my, autoplay, startAt, 1); }
  if (attempt <= 1 && (t.src === "saavn" || (resolved[t.id] && resolved[t.id].sid))) {
    const sid = t.src === "saavn" ? t.id : resolved[t.id].sid;
    try { const d = await api("/api/song?id=" + encodeURIComponent(sid)); if (my !== loadToken) return; if (d.track && d.track.url && d.track.url !== url) { if (t.src === "saavn") t.url = d.track.url; else { resolved[t.id].url = d.track.url; store.set("resolved", resolved); } saveQ(); return playUrl(t, d.track.url, my, autoplay, startAt, 2); } } catch (e) {}
  }
  if (my === loadToken) ytFallback(t, my, startAt, autoplay);
}
// v2.2 — YouTube gaane sirf AUDIO, YouTube Music jaisa (na video, na iframe, na ads), usi ek <audio> pipeline se
// (mini-player, queue, autoplay, lyrics, speed sab same). Layers:
//  1) JioSaavn par wahi gaana (title + artist + duration ±15s, slowed/reverb/remix alag) -> 320kbps
//  2) Android app: phone par hi NewPipeExtractor (YtAudio plugin) -> audio-only stream, 403 pe ek baar fresh
//  3) Server: /api/yt/stream (yt-dlp + PO token, m4a, Range/206) — website + iPhone
//  4) purane Invidious/Piped proxies; kuch na chale to agla gaana
function ytMatch(t) {
  if (!t || !isYT(t)) return Promise.resolve("");
  if (urlOf(t)) return Promise.resolve(urlOf(t));
  const r = resolved[t.id]; if (r && r.none && Date.now() - r.none < 864e5) return Promise.resolve("");
  const k = "ym:" + t.id; if (inflight[k]) return inflight[k];
  return inflight[k] = api(`/api/ytmatch?title=${encodeURIComponent(t.title || "")}&artist=${encodeURIComponent(t.artist || "")}&dur=${encodeURIComponent(t.dur || 0)}`).then(d => {
    delete inflight[k];
    if (d && d.track && d.track.url) { resolved[t.id] = { url: d.track.url, sid: d.track.id }; store.set("resolved", resolved); return d.track.url; }
    resolved[t.id] = { none: Date.now() }; store.set("resolved", resolved); return "";
  }).catch(() => { delete inflight[k]; return ""; });
}
async function ytFallback(t, my, startAt, autoplay) {
  status("Finding the best audio…");
  if (isYT(t) && t._l1 !== my && !/forceyt=1/.test(location.search)) { // Layer 1
    t._l1 = my;
    const u1 = await ytMatch(t); if (my !== loadToken) return;
    if (u1) return playUrl(t, withQ(u1, curQ()), my, autoplay, startAt, 0);
  }
  let ytid = isYT(t) || isLegacy(t) ? t.id : (t.ytid || "");
  if (!ytid) { try { ytid = (await api("/api/yt?q=" + encodeURIComponent(`${t.title} ${t.artist}`))).id; } catch (e) {} if (my !== loadToken) return; if (ytid) t.ytid = ytid; }
  if (!ytid) { skipReport(t, "", "YouTube pe bhi nahi mila"); status("This song can't play right now — skipping"); return setTimeout(() => my === loadToken && next(true), 1500); }
  return playYtAudio(t, ytid, my, startAt, autoplay, window.DhunYtNative ? 0 : 2);
}
// step: 0 phone (cache) · 1 phone fresh (403 ke baad) · 2 server /api/yt/stream · 3 server dobara · 4 Invidious/Piped · 5 JioSaavn version · 6 skip
// v2.2.2: jo gaana chal hi na paaye (skip) uska report admin ko (YouTube link ke saath) — ek gaana ek session me ek baar
const skipReported = new Set();
function skipReport(t, ytid, why) {
  try {
    if (!t || !t.title) return; const k = ytid || t.id || t.title; if (skipReported.has(k) || skipReported.size > 50) return; skipReported.add(k);
    const body = { id: String(t.id || ""), yt: ytid || "", title: String(t.title).slice(0, 150), artist: String(t.artist || "").slice(0, 120), why, pf: window.DHUN_NATIVE ? "android-app" : (/iPhone|iPad/.test(navigator.userAgent) ? "iphone-web" : "web") };
    fetch((window.DHUN_API || "") + "/api/skiplog", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body), keepalive: true }).catch(() => {});
  } catch (e) {}
}
// v2.2.4: YouTube playback diag — har step ka haal /api/ytdiag pe (debug ke liye; sirf song id + error codes)
const ytDiagLog = (o) => { try { const b = Object.assign({ pf: window.DHUN_NATIVE ? "android-app" : (/iPhone|iPad/.test(navigator.userAgent) ? "iphone-web" : "web"), v: 107 }, o); fetch((window.DHUN_API || "") + "/api/ytdiag", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b), keepalive: true }).catch(() => {}); } catch (e) {} };
async function playYtAudio(t, ytid, my, startAt, autoplay, step) {
  if (my !== loadToken) return;
  clearTimeout(stallTimer); mode = "audio";
  let url = "", nErr = "";
  if (step <= 1) { try { url = await window.DhunYtNative.resolve(ytid, step === 1); } catch (e) { url = ""; nErr = String((e && (e.message || e.errorMessage)) || e).slice(0, 300); } if (my !== loadToken) return; if (!url) { ytDiagLog({ yt: ytid, step, ev: "native-fail", err: nErr }); step = 2; } }
  if (/^https?:\/\/dhunyt\.local\//.test(url)) { // phone ka local proxy: Web Audio (EQ/AutoMix) ke through WebView me chup ho jata tha -> seedha plain <audio>
    try { v25NoEqId = t.id; if (eqRouted) v25Swap(); } catch (e) {}
  }
  if (step === 3) { await new Promise(r => setTimeout(r, 3000)); if (my !== loadToken) return; } // server 10s me jawab na de to bhi peeche extract chalta rehta hai — ek baar aur (ab cache se turant)
  if (step === 2 || step === 3) url = (window.DHUN_API || "") + "/api/yt/stream?id=" + encodeURIComponent(ytid) + (step === 3 ? "&r=1" : "");
  if (step === 4) { let srcs = []; try { srcs = (await api("/api/sources?v=" + ytid)).sources || []; } catch (e) {} if (my !== loadToken) return; if (srcs.length) url = eqRouted ? (window.DHUN_API || "") + "/api/p?u=" + encodeURIComponent(srcs[0].url) : srcs[0].url; else return playYtAudio(t, ytid, my, startAt, autoplay, 5); }
  if (step === 5) { // YouTube se bilkul na chale to skip se pehle wahi gaana JioSaavn pe (original/doosra version)
    let m = null; try { m = (await api("/api/ytmatch?loose=1&title=" + encodeURIComponent(t.title || "") + "&artist=" + encodeURIComponent(t.artist || "") + "&dur=" + (t.dur || 0))).track; } catch (e) {}
    if (my !== loadToken) return;
    if (m && m.url) { url = m.url; status("YouTube version abhi nahi chal raha — JioSaavn wala chala raha hoon"); setTimeout(() => my === loadToken && status(""), 4000); }
  }
  if (step >= 6 || !url) { skipReport(t, ytid, "YouTube + JioSaavn dono se nahi chala"); status("This song can't play right now — skipping"); return setTimeout(() => my === loadToken && next(true), 1500); }
  const nextStep = step + 1;
  let failed = false;
  const fail = () => { if (failed || my !== loadToken) return; failed = true; try { ytDiagLog({ yt: ytid, step, ev: "fail", src: String(url).slice(0, 40), code: audio.error && audio.error.code, msg: audio.error && String(audio.error.message || "").slice(0, 120), rs: audio.readyState, ns: audio.networkState }); } catch (e) {} clearTimeout(stallTimer); const at = audio.currentTime > 1 ? audio.currentTime : startAt; playYtAudio(t, ytid, my, at, autoplay || !audio.paused, nextStep); };
  audio.onerror = fail;
  audio.onplaying = () => { if (my !== loadToken) return; clearTimeout(stallTimer); status(""); prepNext(); syncQ();
    const el = audio, t0 = el.currentTime; setTimeout(() => { if (my === loadToken) ytDiagLog({ yt: ytid, step, ev: "playing", src: String(url).slice(0, 40), adv: +(el.currentTime - t0).toFixed(1), vol: el.volume, muted: el.muted, paused: el.paused, eq: !!eqRouted, same: el === audio, rs: el.readyState }); }, 6000); };
  try { if (eqRouted) audio.crossOrigin = "anonymous"; else audio.removeAttribute("crossorigin"); } catch (e) {}
  audio.src = url; syncQ();
  if (startAt) { const s0 = startAt; audio.addEventListener("loadedmetadata", () => { try { audio.currentTime = s0; } catch (e) {} }, { once: true }); }
  if (autoplay) {
    const p = audio.play(); if (p) p.catch(err => { if (err && err.name === "NotAllowedError") { userPaused = true; syncPlay(); status("Tap play to start"); clearTimeout(stallTimer); } });
    stallTimer = setTimeout(() => { if (my === loadToken && audio.readyState < 3 && !userPaused) fail(); }, step === 2 || step === 3 ? 20000 : 15000);
  } else audio.load();
}
// v2.2: YouTube video/iframe player hata diya — purane callers bhi sirf audio pe jate hain
function loadYTApi() { return Promise.resolve(); }
async function playYT(t, my, startAt, autoplay) { return playYtAudio(t, t.id, my, startAt, autoplay, window.DhunYtNative ? 0 : 2); }
function stopYT() { clearInterval(ytTimer); if (ytPlayer && ytReady) { try { ytPlayer.stopVideo(); } catch (e) {} } $("#yt").classList.remove("on"); }

const P = {
  playing() { return mode === "yt" ? (ytPlayer && ytReady && ytPlayer.getPlayerState && ytPlayer.getPlayerState() === 1) : !audio.paused; },
  time() { return mode === "yt" ? (ytPlayer && ytReady && ytPlayer.getCurrentTime ? ytPlayer.getCurrentTime() : 0) : audio.currentTime; },
  dur() { const t = queue[qi]; const d = mode === "yt" ? (ytPlayer && ytReady && ytPlayer.getDuration ? ytPlayer.getDuration() : 0) : audio.duration; return isFinite(d) && d > 0 ? d : (t && t.dur) || 0; },
  play() { userPaused = false; if (eqOn && mode === "audio") eqRoute(); if (mode === "yt") { ytPlayer && ytReady && ytPlayer.playVideo(); return; } if (!audio.src) return loadCurrent(true, resumeAt()); audio.play().catch(() => {}); },
  pause() { userPaused = true; mixAbort(); if (mode === "yt") { ytPlayer && ytReady && ytPlayer.pauseVideo(); return; } audio.pause(); },
  seek(s) { mixAbort(); if (mode === "yt") { ytPlayer && ytReady && ytPlayer.seekTo(s, true); } else { try { audio.currentTime = s; } catch (e) {} } tick(); },
};
const toggle = () => P.playing() ? P.pause() : P.play();
// Same song, another release: JioSaavn lists one song many times ("Kesariya", "Kesariya (From \"Brahmastra\")", a compilation copy, "Zara Sa" ×2…).
// songKey() is the song's name without the brackets / " - New Version" tail, so a copy of the song that just ended is never played next.
function songKey(t) { const s = String((t && t.title) || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/\s*[\(\[][^\)\]]*[\)\]]/g, " ").split(/\s+[-\u2013\u2014|]\s+/)[0].replace(/\s+(eclipsa audio|dolby atmos|spatial audio|8d audio|8d|lo-?fi( flip| mix| version)?|slowed( and| &| \+)?( reverb)?|reverb|sped up|remix(ed)?|unplugged|reprise|acoustic|(female|male|sad|duet|new) version|version|title track)(?=\s|$)/g, " ").replace(/[^\p{L}\p{N}]+/gu, ""); return s || "id:" + String(t && t.id); }
function freshSongs(items, have) { const ids = new Set((have || []).filter(Boolean).map(x => x.id)), keys = new Set((have || []).filter(Boolean).map(songKey)); return (items || []).filter(x => x && x.id && !ids.has(x.id) && !keys.has(songKey(x)) && keys.add(songKey(x))); }
// queue finished with repeat off: keep going with similar songs (Apple Music style autoplay) instead of stopping / replaying
function autoEnd() {
  userPaused = true; syncPlay();
  const t = queue[qi]; if (!t || !navigator.onLine) return;
  api(radioURL(t)).then(d => { if (queue[qi] !== t || P.playing()) return; const add = smartPick(freshSongs(d.items, queue), t, 20).map(slim); if (!add.length) return; queue.push(...add); qi++; saveQ(); loadCurrent(true); }).catch(() => {});
}

// ---------- AutoMix: songs blend into each other (Apple Music style) ----------
// The next song starts on a second <audio> near the end of this one; both volumes move on an equal-power curve.
// Length per transition is decided from the songs themselves: a cheap 48 kbps copy is decoded at 8 kHz to find
// where the outro fades / goes silent and where the next song's sound really starts (clamped 2–10 s, 5 s when unknown).
// Skipped (normal 'ended' switch, never a stop): Listen Together, repeat one, EQ on, YouTube songs, page hidden / locked,
// iPhone browsers (Safari can't change an <audio> volume), and whenever the second song can't start.
const mixVolOK = (() => { try { const x = document.createElement("audio"); x.volume = 0.5; return Math.abs(x.volume - 0.5) < 0.01; } catch (e) { return false; } })();
let mixFade = null, mixPre = null, mixBusy = false; const mixPrepped = new Set();
const mixInfo = new Map();
const mixOn = () => cfg.automix !== false && mixVolOK;
const mixHid = () => document.hidden && (!window.DHUN_NATIVE || cfg.saver); // Data saver: background me normal switch (zyada reliable on mobile data) // v2.0.0: app me screen lock / background me bhi AutoMix (Apple Music jaise); browser tab me pehle jaisa
function mixSrcOf(t) {
  if (!t) return "";
  if (typeof isOff === "function" && isOff(t.id)) return offSrc(t.id);
  if (!navigator.onLine || /forceyt=1/.test(location.search)) return "";
  if (t.tg && isDl(t.id) && tgCode) return tgUrl(t.id);
  const u = urlOf(t); return u && /^https?:/.test(u) ? withQ(u, curQ()) : "";
}
function mixAnaSrc(t) {
  if (typeof isOff === "function" && isOff(t.id)) return offSrc(t.id); // file on the phone: free to read
  if (cfg.saver || !navigator.onLine) return "";
  const u = urlOf(t); return /saavncdn\.com\/.*_(320|160|96|48)\.mp4/.test(u || "") ? u.replace(/_(320|160|96|48)\.mp4/, "_48.mp4") : "";
}
function mixAnalyse(t) {
  if (!t || !mixOn()) return null;
  if (mixInfo.has(t.id)) return mixInfo.get(t.id);
  const box = { v: undefined }; mixInfo.set(t.id, box);
  if (mixInfo.size > 40) mixInfo.delete(mixInfo.keys().next().value);
  const src = mixAnaSrc(t); if (!src) { box.v = null; return box; }
  (async () => {
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!OAC) return null;
    const r = await fetch(src); if (!r.ok) return null; const ab = await r.arrayBuffer();
    const ctx = new OAC(1, 1, 8000);
    const buf = await new Promise((res, rej) => { const p = ctx.decodeAudioData(ab, res, rej); if (p && p.then) p.then(res, rej); });
    const sr = buf.sampleRate, w = Math.max(1, Math.round(sr * 0.1)), chs = [];
    for (let c = 0; c < buf.numberOfChannels; c++) chs.push(buf.getChannelData(c));
    const n = Math.floor(chs[0].length / w); if (n < 150) return null;
    const db = new Float32Array(n);
    for (let i = 0; i < n; i++) { let s = 0; for (const ch of chs) for (let k = i * w, e = k + w; k < e; k++) s += ch[k] * ch[k]; db[i] = 10 * Math.log10(s / (w * chs.length) + 1e-12); }
    const ref = Array.from(db).sort((x, y) => x - y)[Math.floor(n * 0.7)]; // the song's usual loudness
    const sil = Math.max(ref - 30, -65);
    let h = 0; while (h < n && db[h] < sil) h++;
    let e = n - 1; while (e > h && db[e] < sil) e--;
    const avg = i => { let s = 0, c = 0; for (let k = Math.max(0, i - 9); k <= i; k++) { s += db[k]; c++; } return s / c; };
    let o = e; while (o > h && e - o < 150 && avg(o) < ref - 9) o--; // outro = quiet tail before the sound ends
    return { head: Math.min(h * 0.1, 8), end: (e + 1) * 0.1, outro: (e - o) * 0.1, dur: buf.duration };
  })().then(v => { box.v = v || null; }, () => { box.v = null; });
  return box;
}
function mixNextIndex() { // the song 'ended' would play next, or -1
  if (repeat === 2 || !queue.length) return -1;
  const k = songKey(queue[qi]); let j = qi + 1;
  while (j < queue.length && songKey(queue[j]) === k) j++;
  if (j < queue.length) return j;
  if (repeat === 1 && queue.length > 1 && songKey(queue[0]) !== k) return 0;
  return -1;
}
function mixDrop(el) { if (!el) return; try { el.pause(); el.removeAttribute("src"); el.load(); } catch (e) {} try { el.remove(); } catch (e) {} }
function mixAbort() { // a seek / pause / skip mid-blend: the outgoing song stops, the new one goes to full volume
  if (!mixFade) return; clearInterval(mixFade.iv); const o = mixFade.old; mixFade = null; mixDrop(o); try { audio.volume = 1; } catch (e) {}
}
function mixMaybe() {
  if (mixFade || mixBusy || !mixOn() || mode !== "audio" || eqRouted || mixHid() || userPaused || audio.paused || (typeof jamOn === "function" && jamOn())) return;
  const t = queue[qi], d = audio.duration; if (!t || !isFinite(d) || d < 40) return;
  const ti = mixAnalyse(t), info = ti && ti.v;
  const j = mixNextIndex(); if (j < 0) return;
  const n = queue[j], url = mixSrcOf(n); if (!url) { if (!mixPrepped.has(n.id)) { mixPrepped.add(n.id); prepNext(); } return; }
  const end = info ? Math.min(d, info.end) : d;
  const L = info ? Math.min(10, Math.max(2, info.outro + 1)) : 5;
  const rem = end - audio.currentTime;
  if (rem > L + 30 || rem < 1) return;
  const ni = mixAnalyse(n); // start reading the next song's intro now
  if (!mixPre || mixPre.dataset.id !== n.id || mixPre.dataset.url !== url) { mixDrop(mixPre); mixPre = document.createElement("audio"); mixPre.setAttribute("playsinline", ""); mixPre.preload = "auto"; mixPre.dataset.id = n.id; mixPre.dataset.url = url; mixPre.volume = 0; mixPre.src = url; try { mixPre.load(); } catch (e) {} }
  if (rem > L) return;
  mixStart(j, n, url, Math.max(1, Math.min(L, rem)), ni && ni.v ? ni.v.head : 0);
}
function mixStart(j, n, url, L, head) {
  const el = mixPre; mixPre = null; if (!el) return; mixBusy = true; const tok = loadToken;
  el.volume = 0;
  if (head > 0.3) { if (el.readyState >= 1) { try { el.currentTime = head; } catch (e) {} } else el.addEventListener("loadedmetadata", () => { try { if (el.currentTime < head) el.currentTime = head; } catch (e) {} }, { once: true }); }
  let p; try { p = el.play(); } catch (e) { p = Promise.reject(e); }
  Promise.resolve(p).then(() => {
    mixBusy = false;
    if (tok !== loadToken || mixFade || queue[j] !== n || audio.paused || userPaused || mode !== "audio") { mixDrop(el); return; } // something changed meanwhile (skip, pause, song already ended)
    mixCommit(j, n, url, el, L);
  }, () => { mixBusy = false; mixDrop(el); }); // couldn't start: the normal 'ended' switch takes over
}
function mixCommit(j, t, url, el, L) {
  const old = audio;
  qi = j; saveQ();
  const my = ++loadToken; userPaused = false; clearTimeout(stallTimer);
  old.onerror = null; old.onplaying = null; old.id = "audioOut";
  el.id = "audio"; old.after(el); audio = el; wireAudio(el);
  el.onerror = () => { if (my === loadToken) onFail(t, url, my, 0, true, 0); };
  el.onplaying = () => { if (my !== loadToken) return; clearTimeout(stallTimer); status(""); prepNext(); syncQ(); };
  updateMeta(t); addRecent(t); renderQueue(); highlightRows(); maybeAutoplayFill(); syncDlBtn(); syncQ(url); syncPlay(); prepNext();
  const v0 = old.volume, t0 = Date.now(), ms = L * 1000;
  const step = () => {
    const x = Math.min(1, (Date.now() - t0) / ms);
    try { old.volume = v0 * Math.cos(x * Math.PI / 2); el.volume = Math.sin(x * Math.PI / 2); } catch (e) {}
    if (x >= 1 || old.ended) { const f = mixFade; mixFade = null; if (f) clearInterval(f.iv); mixDrop(old); try { el.volume = 1; } catch (e) {} }
  };
  mixFade = { old, el, iv: setInterval(step, 50) }; step();
  mixAnalyse(t);
}
setInterval(() => { if (!mixHid() && !audio.paused) mixMaybe(); }, 500);
function next(auto) {
  if (!queue.length) return;
  if (auto && repeat === 2) { P.seek(0); return P.play(); }
  let j = qi + 1;
  if (auto) { const k = songKey(queue[qi]); while (j < queue.length && songKey(queue[j]) === k) j++; } // skip copies of the song that just ended
  if (j < queue.length) qi = j;
  else if (repeat === 1 || !auto) qi = 0;
  else return autoEnd();
  saveQ(); loadCurrent(true);
}
function prev() { if (P.time() > 3 || qi === 0) { P.seek(0); return; } qi--; saveQ(); loadCurrent(true); }
async function maybeAutoplayFill() {
  // Like Apple Music autoplay: when near the end of the queue, add similar songs.
  const t = queue[qi]; if (!t || queue.length - qi > 2 || repeat === 2 || (repeat === 1 && queue.length > 1) || autoplayAdded.has(t.id)) return;
  autoplayAdded.add(t.id);
  try { const d = await api(radioURL(t)); const add = smartPick(freshSongs(d.items, queue), t, 20).map(slim); if (add.length) { queue.push(...add); saveQ(); renderQueue(); prepNext(); } } catch (e) {}
}

// ---------- UI sync ----------
const np = $("#np");
function updateMeta(t) {
  const art = (!navigator.onLine && artUrls.get(t.id)) || t.thumb || ytThumb(t.id);
  $("#mini").classList.remove("hidden");
  $("#miniArt").src = small(art); $("#miniTitle").textContent = t.title; $("#miniArtist").textContent = t.artist;
  $("#npArt").src = art; $("#npArt").onerror = function () { this.onerror = null; this.src = ytThumb(t.id); };
  $("#npBg").style.backgroundImage = `url("${small(art)}")`;
  $("#npTitle").textContent = t.title; $("#npArtist").textContent = t.artist;
  document.title = `${t.title} · ${t.artist}`;
  syncLike(); status("");
  if ("mediaSession" in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist, album: t.album || "", artwork: /^blob:/.test(art) ? [{ src: art, sizes: "500x500", type: "image/jpeg" }] : /saavncdn/.test(art) ? [["150x150", "150x150"], ["500x500", "512x512"]].map(([k, s]) => ({ src: art.replace("500x500", k), sizes: s, type: "image/jpeg" })) : [96, 256, 512].map(s => ({ src: art.replace(/=w544-h544/, `=w${s}-h${s}`), sizes: `${s}x${s}`, type: "image/jpeg" })) });
  }
  tick();
}
function syncLike() { const t = queue[qi]; const on = t && isLiked(t.id); const b = $("#npLike"); b.innerHTML = on ? ICON.heart : ICON.heartO; b.classList.toggle("on", !!on); }
function syncPlay() {
  const p = P.playing();
  $("#miniPlay").innerHTML = p ? ICON.pause : ICON.play; $("#npPlay").innerHTML = p ? ICON.pause : ICON.play;
  np.classList.toggle("paused", !p);
  if ("mediaSession" in navigator) navigator.mediaSession.playbackState = p ? "playing" : "paused";
  if (window.DHUN_NATIVE && window.DhunNative.bg) { // v2.1: background me audio chalta rahe (foreground service)
    const t = queue && queue[qi];
    window.DhunNative.bg(p, p && t ? t.title : "Dhun", p && t ? t.artist : "");
  }
}
let seeking = false, lastPosSave = 0;
function tick() {
  const cur = P.time(), d = P.dur(); const pct = d ? Math.min(100, cur / d * 100) : 0;
  $("#miniProg div").style.width = pct + "%";
  if (!seeking) { const s = $("#seek"); s.value = d ? Math.round(cur / d * 1000) : 0; s.style.setProperty("--p", pct + "%"); $("#tCur").textContent = fmt(cur); $("#tDur").textContent = "-" + fmt(Math.max(0, d - cur)); }
  if ("mediaSession" in navigator && navigator.mediaSession.setPositionState && typeof d === "number" && isFinite(d) && d > 0 && typeof cur === "number" && isFinite(cur) && cur >= 0 && cur <= d) { try { navigator.mediaSession.setPositionState({ duration: d, position: cur, playbackRate: (audio && audio.playbackRate > 0 && isFinite(audio.playbackRate)) ? audio.playbackRate : 1 }); } catch (e) {} } // v2.2: NaN/Infinity ya position>duration pe iOS lock-screen controls hata deta hai
  if (Date.now() - lastPosSave > 3000) { lastPosSave = Date.now(); savePos(); } // resume point (saved only once a song is really loaded)
}
function highlightRows() { const id = queue[qi] && queue[qi].id; document.querySelectorAll("#view .row").forEach(r => r.classList.toggle("playing", r.dataset.id === id)); }
function renderQueue() {
  const up = queue.slice(qi + 1, qi + 61); reg(up);
  $("#queueList").innerHTML = up.map((t, i) => rowHTML(t, qi + 1 + i, "queue")).join("") || `<div class="empty" style="padding:16px">Nothing up next — similar songs get added automatically.</div>`;
  $("#autoplayNote").textContent = repeat ? "" : "Autoplay on";
  lists.queue = queue;
}
$("#queueList").addEventListener("click", e => {
  const more = e.target.closest("[data-more]"); if (more) { e.stopPropagation(); const row = more.closest("[data-i]"); const i = +row.dataset.i; const t = queue[i];
    return showSheet(`<div class="sgroup"><div class="shead"><div class="t1">${esc(t.title)}</div></div><button data-s="top">Move to Top ${ICON.playNext}</button><button data-s="like">${isLiked(t.id) ? "Unlike" : "Love"} ${ICON.heartO}</button><button data-s="addpl">Add to Playlist… ${ICON.pl}</button><button data-s="rm" class="danger">Remove from Queue ${ICON.trash}</button></div>`, {
      top: () => { queue.splice(i, 1); queue.splice(qi + 1, 0, t); saveQ(); renderQueue(); }, like: () => toggleLike(t), addpl: () => setTimeout(() => openAddToPlaylist(t), 50), rm: () => { queue.splice(i, 1); saveQ(); renderQueue(); } }); }
  const row = e.target.closest("[data-i]"); if (row) { const ni = +row.dataset.i; if (keepCur(queue[ni])) { qi = ni; saveQ(); return keepPlaying(); } qi = ni; saveQ(); loadCurrent(true); }
});
function syncModes() {
  $("#npShuffle").classList.toggle("on", shuffle); $("#npRepeat").classList.toggle("on", repeat > 0);
  $("#npRepeat").innerHTML = repeat === 2 ? ICON.repeat1 : ICON.repeat; store.set("shuffle", shuffle); store.set("repeat", repeat);
}

// controls
$("#npPrev").innerHTML = ICON.prev; $("#npNext").innerHTML = ICON.next; $("#miniNext").innerHTML = ICON.next; $("#npMore").innerHTML = ICON.dots;
$("#npShuffle").innerHTML = ICON.shuffle; $("#npQueueBtn").innerHTML = ICON.queue; $("#npRepeat").innerHTML = ICON.repeat;
$("#miniPlay").onclick = e => { e.stopPropagation(); toggle(); };
$("#miniNext").onclick = e => { e.stopPropagation(); next(false); };
$("#mini").onclick = () => openNP();
$("#npPlay").onclick = toggle; $("#npNext").onclick = () => next(false); $("#npPrev").onclick = prev;
$("#npClose").onclick = closeNP;
$("#npLike").onclick = () => queue[qi] && toggleLike(queue[qi]);
$("#npMore").onclick = () => queue[qi] && openTrackSheet(queue[qi], "np", qi);
$("#npQueueBtn").onclick = () => { const open = $("#queuePanel").classList.toggle("hidden") === false; $("#npQueueBtn").classList.toggle("on", open); np.classList.toggle("qopen", open); renderQueue(); };
$("#npShuffle").onclick = () => { shuffle = !shuffle; if (shuffle && queue.length > qi + 1) { const rest = smartOrder(queue.slice(qi + 1), queue[qi]); queue = queue.slice(0, qi + 1).concat(rest); saveQ(); renderQueue(); } syncModes(); toast(shuffle ? "Shuffle on" : "Shuffle off"); };
$("#npRepeat").onclick = () => { repeat = (repeat + 1) % 3; syncModes(); renderQueue(); toast(["Repeat off", "Repeat all", "Repeat one"][repeat]); };
const seek = $("#seek");
seek.oninput = () => { seeking = true; const d = P.dur(); const s = seek.value / 1000 * d; seek.style.setProperty("--p", seek.value / 10 + "%"); $("#tCur").textContent = fmt(s); $("#tDur").textContent = "-" + fmt(d - s); };
seek.onchange = () => { const d = P.dur(); P.seek(seek.value / 1000 * d); seeking = false; };
function openNP() { np.classList.add("open"); np.setAttribute("aria-hidden", "false"); renderQueue(); }
function closeNP() { np.classList.remove("open"); np.setAttribute("aria-hidden", "true"); }
// swipe down to close
let sy = null;
np.addEventListener("touchstart", e => { if (e.target.closest("#seek,#queuePanel,#yt")) return; sy = e.touches[0].clientY; }, { passive: true });
np.addEventListener("touchmove", e => { if (sy == null) return; const dy = e.touches[0].clientY - sy; if (dy > 0) { np.style.transition = "none"; np.style.transform = `translateY(${dy}px)`; } }, { passive: true });
np.addEventListener("touchend", e => { if (sy == null) return; const dy = e.changedTouches[0].clientY - sy; sy = null; np.style.transition = ""; np.style.transform = ""; if (dy > 120) closeNP(); });

function wireAudio(a) {
  a.addEventListener("play", syncPlay); a.addEventListener("pause", syncPlay); a.addEventListener("playing", syncPlay);
  a.addEventListener("timeupdate", tick); a.addEventListener("durationchange", tick);
  a.addEventListener("waiting", () => { if (mode === "audio" && a === audio) status("Loading…"); });
  a.addEventListener("canplay", () => { if ($("#npStatus").textContent === "Loading…") status(""); });
  a.addEventListener("ended", () => { if (a === audio) next(true); });
  a.addEventListener("pause", () => { if (a === audio && typeof savePos === "function") savePos(); }); a.addEventListener("seeked", () => { if (a === audio && typeof savePos === "function") savePos(); });
}
wireAudio(audio);
// quality badge on Now Playing = the quick Wi-Fi / Data saver switch
function syncQ(u) {
  const b = $("#npQ"); if (!b) return; u = u || audio.getAttribute("src") || "";
  if (/\/api\/tg\/stream/.test(u)) { const d = queue[qi] && dlIdx[queue[qi].id]; b.textContent = "Telegram" + (d && d.q ? " · " + d.q + " kbps" : ""); b.className = "qpill dl"; return; }
  if (mode === "yt" || (u && !/saavncdn|^blob:/.test(u))) { b.textContent = "YouTube"; b.className = "qpill"; return; }
  if (/^blob:/.test(u)) { const d = queue[qi] && dlIdx[queue[qi].id]; b.textContent = "Downloaded" + (d && d.q ? " · " + d.q + " kbps" : ""); b.className = "qpill dl"; return; }
  const k = kbpsOf(u) || curQ(); const cell = netKind() === "cell";
  b.textContent = (cell ? "Data saver" : "Wi‑Fi") + " · " + k + " kbps"; b.className = "qpill" + (cell ? " saver" : "");
}
function applyQualityNow() {
  const t = queue[qi]; syncQ();
  if (t && mode === "audio" && !isDl(t.id) && urlOf(t) && audio.getAttribute("src") && kbpsOf(audio.getAttribute("src")) !== kbpsOf(withQ(urlOf(t), curQ()))) { const was = !audio.paused, at = audio.currentTime; loadCurrent(was, at); }
}
function setSaver(on) { cfg.saver = on; saveCfg(); applyQualityNow(); toast(on ? `Data saver on · ${cfg.qCell} kbps` : `Wi‑Fi quality · ${cfg.qWifi} kbps`); if (curTab === "library" && subView === "settings") rerender(); }
$("#npQ").onclick = () => setSaver(!cfg.saver);
$("#npDl").onclick = () => { const t = queue[qi]; if (!t) return; if (isDl(t.id)) showSheet(`<div class="sgroup"><div class="shead"><div class="t1">${esc(t.title)}</div><div class="sub">In your Telegram ✓</div></div><a class="tgBtn" href="https://t.me/${esc(tgBot)}" target="_blank" rel="noopener">${TGICON}Open in Telegram</a><button data-s="rm" class="danger">Remove from Telegram ${ICON.trash}</button></div>`, { rm: () => removeDl(t.id) }); else download(t); };
$("#npDl").innerHTML = ICON.dl;
const _c = conn(); if (_c && _c.addEventListener) _c.addEventListener("change", () => syncQ());
window.addEventListener("online", () => { rerender(); syncQ(); });
window.addEventListener("offline", () => { rerender(); syncQ(); });
loadArtUrls();

if ("mediaSession" in navigator) {
  const ms = navigator.mediaSession;
  const h = (a, f) => { try { ms.setActionHandler(a, f); } catch (e) {} };
  h("play", () => P.play()); h("pause", () => P.pause());
  h("previoustrack", prev); h("nexttrack", () => next(false));
  h("seekto", d => P.seek(d.seekTime));
  h("seekbackward", null); h("seekforward", null); // keep next/prev buttons on the lock screen
}

// restore last session (paused) so the mini player is there on reopen
if (queue[qi]) { updateMeta(queue[qi]); syncPlay(); renderQueue(); }
syncModes();
// v88: PC keyboard shortcuts — Space/K play-pause, ←/→ 5 sec aage-peeche (Shift = 15 sec), typing ke time kuch nahi hota
//   N = agla gaana, P = pichla, M = mute, L = like, F = player kholo/band, / = search, Esc = player band
window.addEventListener("keydown", e => {
  const el = e.target, tg = (el && el.tagName) || "";
  if (tg === "INPUT" || tg === "TEXTAREA" || tg === "SELECT" || (el && el.isContentEditable)) { if (e.key === "Escape" && el.blur) el.blur(); return; }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key, t = queue[qi];
  const tap = el && (tg === "BUTTON" || tg === "A") && (k === " " || k === "Enter"); if (tap) return; // focused button pe Space/Enter = uska apna click
  const skip = d => { const dur = P.dur(), now = P.time() || 0; P.seek(Math.max(0, Math.min(dur ? dur - 1 : now + d, now + d))); };
  let done = true;
  if (e.code === "Space" || k === "k" || k === "K") { if (t) toggle(); }
  else if (k === "ArrowRight") { if (t) skip(e.shiftKey ? 15 : 5); }
  else if (k === "ArrowLeft") { if (t) skip(e.shiftKey ? -15 : -5); }
  else if (k === "n" || k === "N") { if (t) next(false); }
  else if (k === "p" || k === "P") { if (t) prev(); }
  else if (k === "m" || k === "M") { audio.muted = !audio.muted; try { if (ytPlayer && ytReady) audio.muted ? ytPlayer.mute() : ytPlayer.unMute(); } catch (x) {} toast(audio.muted ? "🔇 Mute" : "🔊 Unmute"); }
  else if (k === "l" || k === "L") { if (t) toggleLike(t); }
  else if (k === "f" || k === "F") { if (np.classList.contains("open")) closeNP(); else if (t) openNP(); }
  else if (k === "Escape") { if (np.classList.contains("open")) closeNP(); else done = false; }
  else if (k === "/") { if (curTab !== "search") go("search"); setTimeout(() => { const q = $("#q"); if (q) q.focus(); }, 60); }
  else done = false;
  if (done) e.preventDefault();
});
(function(){const s=document.getElementById("splash");if(!s)return;setTimeout(function(){s.classList.add("done");setTimeout(function(){s.remove()},500)},1800);})(); // v58: uploaded splash design — 1.8s auto-hide + .45s fade (pehle 3.4s tha)
// v2.1.1: SW removed — service worker hi sab device-side failures ka root tha (poison cache + wedge); site ab plain network-first hai
// iOS: hide bottom bars while the keyboard is open (visualViewport)
if (window.visualViewport) { const setKB = () => document.body.classList.toggle("kbOpen", visualViewport.height < innerHeight - 120); visualViewport.addEventListener("resize", setKB); setKB(); }
window.__m = { P, queue: () => queue, get audio() { return audio; }, doSearch, playList, lists, get mode() { return mode; }, cfg, setSaver, setEq, setPreset, download, dl: () => dlIdx, dlJobs, removeDl,
  eq() { const o = { on: eqOn, routed: eqRouted, ctx: actx && actx.state, gains: eqNodes.map(n => +n.gain.value.toFixed(2)), types: eqNodes.map(n => n.type), pre: preGain && +preGain.gain.value.toFixed(3) }; if (analyser) { const d = new Float32Array(analyser.fftSize); analyser.getFloatTimeDomainData(d); let sq = 0; for (const x of d) sq += x * x; o.rms = +Math.sqrt(sq / d.length).toFixed(4); } return o; } };
rerender(); syncPlay();
// ---- Deals UI ----
try { localStorage.removeItem("m_dealsHideUntil"); } catch (e) {}
function dealHref(d) { const u = String((d && d.url) || ""); return /^https:\/\//.test(u) ? u : (deals.join || DEALS_JOIN_DEFAULT); }
function dealImg(d, cls) { return d && d.img && /^https:\/\//.test(d.img) ? `<img class="${cls}" src="${esc(d.img)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.replaceWith(Object.assign(document.createElement('i'),{className:'${cls} ph',textContent:'🛍️'}))">` : `<i class="${cls} ph">🛍️</i>`; }
function dealCur() { const it = deals.items || []; return it.length ? it[dealIdx % it.length] : null; }
function dealsHomeHTML() {
  if (!(deals.items || []).length) return "";
  const d = dealCur();
  return `<div id="dealCard" class="dealCard"><a class="dcLink" href="${esc(dealHref(d))}" target="_blank" rel="noopener">${dealImg(d, "dcImg")}<span class="dcBody"><b>🔥 Deals</b><span class="dcT">${esc(d.text)}</span></span></a></div>`;
}
function dealsJoinHTML() {
  const join = deals.join || DEALS_JOIN_DEFAULT, d = dealCur();
  return `<div class="dealsJoin"><div class="djHead"><i class="djIcon">🛍️</i><span><b>Deals channel</b><small>Best shopping deals, daily · on Telegram</small></span></div>${d ? `<div class="djList djOne"><a id="djOne" href="${esc(dealHref(d))}" target="_blank" rel="noopener">${dealImg(d, "djImg")}<span class="djT">${esc(d.text)}</span></a></div>` : ""}<a class="djBtn" href="${esc(join)}" target="_blank" rel="noopener">${TGICON}<span>Join Deals channel 🛍️</span></a></div>`;
}
function dealsTick() {
  const el = document.getElementById("dealTick"); if (!el) return;
  const d = dealCur(), show = !!d;
  el.classList.toggle("hidden", !show); document.body.classList.toggle("hasTick", show);
  if (!show) return;
  const a = el.querySelector("a"); a.href = dealHref(d); el.querySelector(".dtT").textContent = d.text;
}
function dealsRotate() {
  const one = document.getElementById("djOne");
  if (document.hidden || (deals.items || []).length < 2) return;
  dealIdx = (dealIdx + 1) % deals.items.length;
  const d = dealCur(), card = document.getElementById("dealCard"), tick = document.getElementById("dealTick");
  [card, tick, one].forEach(x => x && x.classList.add("fade"));
  setTimeout(() => {
    if (card && card.isConnected) { const l = card.querySelector(".dcLink"); l.href = dealHref(d); const old = l.querySelector(".dcImg"); if (old) old.outerHTML = dealImg(d, "dcImg"); card.querySelector(".dcT").textContent = d.text; card.classList.remove("fade"); }
    if (one && one.isConnected) { one.href = dealHref(d); const oi = one.querySelector(".djImg"); if (oi) oi.outerHTML = dealImg(d, "djImg"); one.querySelector(".djT").textContent = d.text; one.classList.remove("fade"); }
    dealsTick(); if (tick) tick.classList.remove("fade");
  }, 220);
}
function dealsLoad() {
  if (dealLoading || Date.now() - (deals.at || 0) < 20 * 60e3) return;
  dealLoading = true;
  api("/api/deals").then(j => {
    if (!j || !Array.isArray(j.items)) return;
    const had = (deals.items || []).length;
    deals = { items: j.items.filter(d => d && d.text).slice(0, 10), join: /^https:\/\/t\.me\/\w+$/.test(j.join || "") ? j.join : DEALS_JOIN_DEFAULT, at: Date.now() };
    store.set("dealsCache", deals);
    if (dealIdx >= deals.items.length) dealIdx = 0;
    dealsTick();
    if (!had && deals.items.length && ((curTab === "library" && !subView) || (curTab === "home" && performance.now() < 3000 && !document.getElementById("dealCard") && view.scrollTop < 40))) rerender(); // first-ever load only; later visits render from cache with no jump
  }).catch(() => {}).finally(() => dealLoading = false);
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) dealsLoad(); });
dealsTick(); dealsLoad();
dealTimer = setInterval(dealsRotate, 6000);
setInterval(dealsLoad, 5 * 60e3);
// ---- Import playlist from Spotify / Apple Music (public link -> match on JioSaavn -> new Dhun playlist) ----
let impJob = null; // { phase: "load"|"match"|"done"|"error", name, cover, source, total, done, found, missing:[], plId, msg }
function impSheetHTML() {
  const j = impJob;
  let body;
  if (!j || j.phase === "error") {
    body = `<div class="impPaste"><input id="impUrl" type="url" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="https://open.spotify.com/playlist/…" value="${esc((j && j.url) || "")}">
      <div class="impBtns">${navigator.clipboard && navigator.clipboard.readText ? `<button data-s="impPaste" class="impSec">Paste</button>` : ""}<button data-s="impGo" class="impPri">Import</button></div>
      ${j && j.msg ? `<div class="impErr">${esc(j.msg)}</div>` : ""}
      <div class="impHint">Spotify / Apple Music / YouTube me playlist kholo → Share → <b>Copy link</b> → yahan paste karo. Playlist public honi chahiye.</div></div>`;
  } else {
    const pct = j.total ? Math.round((j.done / j.total) * 100) : 0;
    const head = `<div class="impPl">${j.cover ? `<img src="${esc(j.cover)}" alt="" referrerpolicy="no-referrer">` : `<div class="impPh">${j.source === "apple" ? AMICON : j.source === "youtube" ? YTICON : SPICON}</div>`}<div><b>${esc(j.name || "Playlist")}</b><small>${j.source === "apple" ? "Apple Music" : j.source === "spotify" ? "Spotify" : j.source === "youtube" ? "YouTube" : ""}${j.total ? ` · ${j.total} songs` : ""}</small></div></div>`;
    if (j.phase === "load") body = `<div class="impRun"><div class="impBig">Playlist khol rahe hain…</div><div class="impBar"><i class="indet"></i></div></div>`;
    else if (j.phase === "match") body = `${head}<div class="impRun"><div class="impBig" id="impBig">${j.found}/${j.total} mile</div><div class="impBar"><i id="impFill" style="width:${pct}%"></i></div><div class="impSub" id="impSub">JioSaavn pe dhoondh rahe hain · ${j.done}/${j.total} check hue</div><div class="impSub">Sheet band kar do to bhi chalta rahega</div></div>`;
    else body = `${head}<div class="impRun"><div class="impBig">✅ ${j.found}/${j.total} mile</div><div class="impSub">“${esc(j.name)}” playlist ban gayi${j.capped ? ` (pehle ${j.total} gaane)` : ""}</div>
      <div class="impBtns"><button data-s="impOpen" class="impPri">Open Playlist</button><button data-s="impAgain" class="impSec">Aur import karo</button></div>
      ${j.missing.length ? `<details class="impMiss"><summary>Not found (${j.missing.length})</summary><ol>${j.missing.map(t => `<li>${esc(t.title)}<small>${esc(t.artists)}</small></li>`).join("")}</ol></details>` : ""}</div>`;
  }
  return `<div class="sgroup impSheet" id="impBox"><div class="shead impHead"><div class="impLogos">${SPICON}${AMICON}${YTICON}</div><div><div class="t1">Import Playlist</div><div class="sub">Spotify, Apple Music ya YouTube se</div></div></div>${body}</div>`;
}
function impShow() {
  showSheet(impSheetHTML(), {
    impGo: () => { const v = ($("#impUrl") || {}).value || ""; impStart(v); return true; },
    impPaste: () => { navigator.clipboard.readText().then(t => { const i = $("#impUrl"); if (i && t) { i.value = t.trim(); impStart(i.value); } }).catch(() => { toast("Paste nahi hua, link khud paste karo"); const i = $("#impUrl"); if (i) i.focus(); }); return true; },
    impOpen: () => { const id = impJob && impJob.plId; impJob = null; if (id) go("library", id); },
    impAgain: () => { impJob = null; impShow(); return true; },
  });
  const i = $("#impUrl"); if (i) { i.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); impStart(i.value); } }); }
}
function impRefresh() { // update the sheet only if it is open and showing import
  const box = document.getElementById("impBox"); if (!box || sheet.classList.contains("hidden")) return;
  if (impJob && impJob.phase === "match" && document.getElementById("impBig")) {
    const j = impJob; $("#impBig").textContent = `${j.found}/${j.total} mile`; $("#impFill").style.width = Math.round((j.done / j.total) * 100) + "%"; $("#impSub").textContent = `JioSaavn pe dhoondh rahe hain · ${j.done}/${j.total} check hue`; return;
  }
  impShow();
}
async function impPost(path, body) {
  const r = await fetch(IMP_BASE + path, { method: "POST", headers: { "content-type": "text/plain;charset=UTF-8" }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error("HTTP " + r.status); return exFilter(await r.json());
}
async function impStart(raw) {
  raw = String(raw || "").trim();
  if (impJob && (impJob.phase === "load" || impJob.phase === "match")) return;
  if (!raw) { toast("Pehle playlist ka link paste karo"); return; }
  if (!/spotify|apple\.com|spoti\.fi|youtube\.com|youtu\.be|music\.youtube/i.test(raw)) { impJob = { phase: "error", url: raw, msg: "Ye Spotify / Apple Music / YouTube link nahi lag raha. Playlist → Share → Copy link karke paste karo." }; return impRefresh(); }
  impJob = { phase: "load", url: raw, done: 0, found: 0, missing: [] }; impRefresh();
  let pl;
  try { pl = await impPost("/api/import", { url: raw }); } catch (e) { impJob = { phase: "error", url: raw, msg: navigator.onLine === false ? "Internet nahi hai, check karke dobara try karo." : "Abhi playlist load nahi ho payi, thodi der me try karo." }; return impRefresh(); }
  if (!pl || !pl.ok) { impJob = { phase: "error", url: raw, msg: (pl && pl.msg) || "Playlist nahi khuli. Playlist public karo (share link)." }; return impRefresh(); }
  const tracks = pl.tracks || [];
  const job = impJob = { phase: "match", url: raw, name: pl.name, cover: pl.cover, source: pl.source, total: tracks.length, capped: !!pl.capped, done: 0, found: 0, missing: [], res: new Array(tracks.length).fill(null) };
  impRefresh();
  const B = 6; const batches = []; for (let i = 0; i < tracks.length; i += B) batches.push(i);
  let next = 0;
  const worker = async () => {
    while (next < batches.length) {
      const s = batches[next++]; const part = tracks.slice(s, s + B);
      let res = null;
      for (let a = 0; a < 2 && !res; a++) { try { res = (await impPost("/api/import/match", { tracks: part })).results; } catch (e) { await new Promise(r => setTimeout(r, 800)); } }
      part.forEach((t, k) => { const m = res && res[k]; job.res[s + k] = m || null; job.done++; if (m) job.found++; });
      if (impJob === job) impRefresh();
    }
  };
  await Promise.all([worker(), worker(), worker()]);
  if (impJob !== job) return;
  const seen = new Set(); const out = [];
  job.res.forEach((m, k) => { if (!m) { job.missing.push(tracks[k]); return; } const sk = songKey(m); if (seen.has(m.id) || seen.has(sk)) { job.dup = (job.dup || 0) + 1; return; } seen.add(m.id); seen.add(sk); out.push(slim({ ...m, src: "saavn" })); }); // v32: skip duplicates (same song, any release)
  if (!out.length) { impJob = { phase: "error", url: raw, msg: "Is playlist ka koi gaana JioSaavn pe nahi mila 😕" }; return impRefresh(); }
  let name = String(pl.name || "Imported").trim().slice(0, 80) || "Imported", n = 2;
  const taken = x => playlists.some(p => (p.name || "").trim().toLowerCase() === x.toLowerCase());
  while (taken(name)) name = `${String(pl.name || "Imported").trim().slice(0, 74)} (${n++})`;
  const np = { id: "p" + Date.now().toString(36), name, tracks: out, from: pl.source };
  playlists.unshift(np); store.set("playlists", playlists);
  job.phase = "done"; job.name = name; job.plId = np.id;
  if (curTab === "library" && !subView) rerender();
  if (document.getElementById("impBox") && !sheet.classList.contains("hidden")) impShow(); else toast(`✅ “${name}” ready · ${job.found}/${job.total} gaane`);
  if (job.dup) setTimeout(() => toast(tr(`${job.dup} duplicate gaane skip kiye`), 2600), 2400); // v32
}
document.addEventListener("click", e => { const b = e.target.closest("[data-act=importPl]"); if (b) { e.preventDefault(); e.stopPropagation(); if (impJob && (impJob.phase === "done" || impJob.phase === "error")) impJob = null; impShow(); } }, true);
// ---- Listening history (per user), For You, Your Recap ----
function histMergeL(a, b) {
  const by = new Map();
  for (const src of [a, b]) for (const s of ((src && src.songs) || [])) {
    if (!s || !s.id) continue; const o = by.get(s.id);
    if (!o) by.set(s.id, { ...s }); else { o.n = Math.max(o.n || 0, s.n || 0); o.first = Math.min(o.first || s.first || 0, s.first || o.first || 0); if ((s.last || 0) > (o.last || 0)) { o.last = s.last; for (const k of ["title", "artist", "album", "lang", "thumb"]) if (s[k]) o[k] = s[k]; } }
  }
  const days = {};
  for (const src of [a, b]) for (const [k, v] of Object.entries((src && src.days) || {})) {
    if (!v) continue; const o = days[k] || (days[k] = { t: 0, p: 0, s: {} });
    o.t = Math.max(o.t, +v.t || 0); o.p = Math.max(o.p, +v.p || 0); for (const [id, n] of Object.entries(v.s || {})) o.s[id] = Math.max(o.s[id] || 0, +n || 0);
  }
  return histTrim({ songs: [...by.values()], days });
}
function histTrim(h) {
  h.songs.sort((x, y) => (y.last || 0) - (x.last || 0)); if (h.songs.length > 1000) h.songs.length = 1000;
  const ks = Object.keys(h.days).sort(); for (const k of ks.slice(0, Math.max(0, ks.length - 380))) delete h.days[k];
  return h;
}
function histSave() { store.set("hist", hist); }
function histToday() { const k = dayKey(); return hist.days[k] || (hist.days[k] = { t: 0, p: 0, s: {} }); }
function histPlay(t) { // a play counts once the song has played 30 s
  if (!t || !t.id) return; const now = Date.now();
  let s = hist.songs.find(x => x.id === t.id);
  if (!s) { s = { id: t.id, title: t.title || "", artist: t.artist || "", album: t.album || "", lang: t.lang || "", thumb: t.thumb || "", n: 0, first: now, last: now }; hist.songs.unshift(s); }
  s.n = (s.n || 0) + 1; s.last = now; if (t.lang) s.lang = t.lang; if (t.thumb) s.thumb = t.thumb;
  const d = histToday(); d.p++; d.s[t.id] = (d.s[t.id] || 0) + 1;
  histTrim(hist); histSave(); histMark();
}
function histMark() { histDirty = true; clearTimeout(histSyncT); histSyncT = setTimeout(histSync, 45000); }
async function histSync() {
  if (!tgMe.linked || !tgCode || histBusy) return; histBusy = true;
  try {
    const sent = histDirty; histDirty = false;
    const r = await post("/api/u/hist", sent ? { op: "put", c: tgCode, h: hist } : { op: "get", c: tgCode });
    if (r && r.ok && r.h) { hist = histMergeL(r.h, hist); histSave(); }
    else if (sent) histDirty = true;
  } catch (e) { histDirty = true; } finally { histBusy = false; }
}
setInterval(() => {
  const t = queue[qi], a = audio; if (!t || !a) return;
  const ct = a.currentTime || 0;
  if (histCurId !== t.id || (ct + 3 < histLastT && ct < 5)) { histCurId = t.id; histCounted = false; }
  histLastT = ct;
  if (a.paused || a.ended) return;
  histSecs += 2; if (histSecs >= 10) { histToday().t += histSecs; histSecs = 0; histSave(); histDirty = true; }
  if (!histCounted && ct >= 30) { histCounted = true; histPlay(t); }
}, 2000);
document.addEventListener("visibilitychange", () => { if (document.hidden && histDirty) histSync(); });
setTimeout(histSync, 4000);

// For You
function fyProfile() {
  const now = Date.now(); const sc = s => (s.n || 0) * (1 + Math.max(0, 1 - (now - (s.last || 0)) / (30 * 864e5)));
  const top = hist.songs.filter(s => (s.n || 0) > 0).sort((a, b) => sc(b) - sc(a));
  const art = {}, lg = {};
  for (const s of hist.songs) { for (const a of String(s.artist || "").split(",").map(x => x.trim()).filter(Boolean).slice(0, 4)) art[a] = (art[a] || 0) + sc(s); if (s.lang) lg[s.lang] = (lg[s.lang] || 0) + (s.n || 0); }
  return { seeds: top.slice(0, 5).map(s => s.id), artists: Object.entries(art).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]), langs: Object.entries(lg).sort((a, b) => b[1] - a[1]).slice(0, 2).map(x => x[0]), exclude: hist.songs.filter(s => (s.n || 0) >= 3).map(s => s.id).slice(0, 300), day: dayKey() };
}
function fyLoad(force) {
  const prof = fyProfile(); const sig = JSON.stringify([prof.seeds, prof.artists, prof.langs]);
  const fresh = fy && fy.day === prof.day && (fy.sig === sig || Date.now() - (fy.at || 0) < 30 * 60e3);
  if ((!force && fresh) || fyLoading) return;
  fyLoading = true;
  impPost("/api/foryou", prof).then(r => {
    if (!r || !Array.isArray(r.songs) || (!r.songs.length && fy)) return;
    fy = { mode: r.mode, songs: r.songs.slice(0, 20), playlists: (r.playlists || []).slice(0, 10), sig, day: prof.day, at: Date.now() };
    store.set("fyCache", fy);
    if (curTab === "home") { if (force || view.scrollTop < 60 || !document.getElementById("fyRow")) rerender(); }
  }).catch(() => {}).finally(() => { fyLoading = false; });
}
function fyHomeHTML() {
  let h = "";
  if (!fy || !(fy.songs || []).length) { setTimeout(() => fyLoad(), 0); return h + `<h2>For You</h2><div class="car">${Array(4).fill('<div class="tile"><img class="skel"></div>').join("")}</div>`; }
  setTimeout(() => fyLoad(), 0);
  bindList("foryou", fy.songs);
  h += `<h2 id="fyRow">${fy.mode === "personal" ? "For You" : "Top Picks For You"} <a data-act="fyRefresh">Refresh</a></h2><div class="car">${fy.songs.map((t, i) => tileHTML(t, i, "foryou")).join("")}</div>`;
  if ((fy.playlists || []).length) h += `<h2>Playlists for You</h2><div class="car">${fy.playlists.map(p => `<button class="tile" data-svpl="${esc(p.id)}"><img loading="lazy" src="${esc(p.image || "/icon-192.png")}" onerror="this.onerror=null;this.src='/icon-192.png'" alt=""><div class="t1">${esc(p.title)}</div><div class="t2">${p.count ? p.count + " songs" : "Playlist"}</div></button>`).join("")}</div>`;
  return h;
}
// JioSaavn playlists opened from "Playlists for You"
function svPlGet(pid) {
  const c = svPls[pid]; if (c && c.tracks) return c;
  if (!c) { svPls[pid] = { id: "sv:" + pid, name: "Loading…", tracks: [], fixed: true, remote: true, loading: true };
    fetch(IMP_BASE + "/api/svpl?id=" + encodeURIComponent(pid)).then(r => r.json()).then(d => { svPls[pid] = { id: "sv:" + pid, name: d.title || "Playlist", tracks: (d.items || []), fixed: true, remote: true }; if (subView === "sv:" + pid) rerender(); })
      .catch(() => { svPls[pid] = { id: "sv:" + pid, name: "Couldn't load playlist", tracks: [], fixed: true, remote: true }; if (subView === "sv:" + pid) rerender(); }); }
  return svPls[pid];
}
// Recap (Week / Month / Year)
function recapCalc(period) {
  const days = RECAP[period][0]; const since = Date.now() - days * 864e5; const sinceKey = dayKey(since + 864e5);
  let secs = 0, plays = 0; const cnt = {}, perDay = {};
  for (const [k, v] of Object.entries(hist.days)) { if (k < sinceKey) continue; secs += v.t || 0; plays += v.p || 0; perDay[k] = v.t || 0; for (const [id, n] of Object.entries(v.s || {})) cnt[id] = (cnt[id] || 0) + n; }
  const meta = new Map(hist.songs.map(s => [s.id, s]));
  const topSongs = Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([id, n]) => ({ ...(meta.get(id) || { id, title: "Song", artist: "" }), plays: n }));
  const ac = {}, lc = {};
  for (const [id, n] of Object.entries(cnt)) { const s = meta.get(id); if (!s) continue; for (const a of String(s.artist || "").split(",").map(x => x.trim()).filter(Boolean).slice(0, 3)) ac[a] = (ac[a] || 0) + n; if (s.lang) lc[s.lang] = (lc[s.lang] || 0) + n; }
  const topArtists = Object.entries(ac).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name, n]) => ({ name, plays: n }));
  const lang = Object.entries(lc).sort((a, b) => b[1] - a[1])[0];
  const best = Object.entries(perDay).sort((a, b) => b[1] - a[1])[0];
  const discoveries = hist.songs.filter(s => (s.first || 0) >= since).length;
  return { period, days, minutes: Math.round(secs / 60), plays, songs: Object.keys(cnt).length, topSongs, topArtists, lang: lang ? lang[0] : "", bestDay: best && best[1] > 0 ? best[0] : "", bestMin: best ? Math.round(best[1] / 60) : 0, discoveries };
}
function bestDayLabel(k) { if (!k) return "—"; const [y, m, d] = k.split("-").map(Number); const dt = new Date(y, m - 1, d); return dt.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short" }); }
function recapCardHTML() {
  const r = recapCalc("week");
  return `<button class="recapCard" data-act="recap"><span class="rcL"><b>Your Week in Dhun 🎧</b><small>${r.plays ? `${r.minutes} min · ${r.plays} plays · top: ${esc((r.topSongs[0] || {}).title || "")}` : "Gaane suno, aapka weekly recap yahan banega"}</small></span><span class="rcGo">${ICON.chev}</span></button>`;
}
function renderRecap() {
  const r = recapCalc(recapPeriod); const lbl = RECAP[recapPeriod][1];
  let h = `<button class="back" data-act="back">${ICON.chev}${svBackHome ? "Listen Now" : "Library"}</button><h1>Your Recap</h1>
  <div class="rcTabs">${Object.keys(RECAP).map(k => `<button data-act="recapP" data-p="${k}" class="${k === recapPeriod ? "on" : ""}">${RECAP[k][1]}</button>`).join("")}</div>`;
  if (!r.plays) {
    h += `<div class="rcBox rcEmpty"><div class="rcEm">🎧</div><b>Abhi recap khaali hai</b><p>Is ${lbl.toLowerCase()} koi gaana 30 sec se zyada nahi suna. Gaane suno, aapka “Your ${lbl} in Dhun” yahan apne aap banega.</p></div>`;
    view.innerHTML = h; return;
  }
  h += `<div class="rcBox rcHero"><small>Your ${lbl} in Dhun</small><div class="rcMin">${r.minutes.toLocaleString("en-IN")}</div><div class="rcMinL">minutes listened</div>
    <div class="rcStats"><div><b>${r.plays}</b><small>plays</small></div><div><b>${r.songs}</b><small>songs</small></div><div><b>${r.discoveries}</b><small>new discoveries</small></div></div></div>
  <div class="rcBox"><h3>Top Songs</h3>${r.topSongs.map((s, i) => `<div class="rcRow" data-rcplay="${i}"><span class="rcN">${i + 1}</span><img src="${esc(small(s.thumb) || "/icon-192.png")}" onerror="this.onerror=null;this.src='/icon-192.png'" alt=""><span class="rcT"><b>${esc(s.title)}</b><small>${esc(s.artist)}</small></span><span class="rcC">${s.plays}×</span></div>`).join("")}</div>
  <div class="rcBox"><h3>Top Artists</h3>${r.topArtists.map((a, i) => `<div class="rcRow"><span class="rcN">${i + 1}</span><span class="rcT"><b>${esc(a.name)}</b></span><span class="rcC">${a.plays} plays</span></div>`).join("")}</div>
  <div class="rcGrid"><div class="rcBox"><small>Top language</small><b>${esc(cap1(r.lang) || "—")}</b></div><div class="rcBox"><small>Most-played day</small><b>${esc(bestDayLabel(r.bestDay))}</b>${r.bestMin ? `<small>${r.bestMin} min</small>` : ""}</div></div>
  <div class="btnRow" style="margin-top:16px"><button data-act="recapShare">${ICON.share}Share my Recap</button></div>`;
  view.innerHTML = h;
  bindList("recapTop", r.topSongs.map(s => ({ ...s, src: s.src || "saavn" })));
}
async function recapShare() { // v2.0: glass card — same style as song share cards
  const r = recapCalc(recapPeriod), lbl = RECAP[recapPeriod][1];
  try { await document.fonts.load('700 40px "Inter"'); } catch (e) {}
  const W = 1080, H = 1350, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
  const top = r.topSongs[0] || null;
  let art = null, mark = null, col = [58, 26, 62];
  try { const a = await sc2Assets(top || {}); art = a.art; mark = a.mark; if (art) col = sc2Deep(sc2Color(art, [58, 26, 62]), 110); } catch (e) {}
  if (!mark) { try { mark = await scLoadImg("/dhun-mark.webp?v=61"); } catch (e) {} }
  x.fillStyle = sc2Rgb(sc2Deep(col, 40)); x.fillRect(0, 0, W, H);
  if (art) { try { x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high"; x.drawImage(sc2Blur(art, W, H, 0.7), -60, -60, W + 120, H + 120); } catch (e) {} }
  let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "rgba(8,5,12,.28)"); g.addColorStop(0.5, "rgba(8,5,12,.42)"); g.addColorStop(1, "rgba(8,5,12,.72)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const cx = 90, cw = W - 180, pad = 44, A = cw - pad * 2, rows = Math.min(r.topSongs.length, 3), hasArt = r.topArtists.length > 0;
  const ch = pad + 78 + 168 + 84 + (rows ? 64 + rows * 108 + 8 : 0) + (hasArt ? 202 : 0) + 26 + 34 + 56 + pad - 6;
  const cy = Math.max(60, Math.round((H - ch) / 2) - 10);
  x.save(); x.shadowColor = "rgba(0,0,0,.45)"; x.shadowBlur = 80; x.shadowOffsetY = 30; scRound(x, cx, cy, cw, ch, 56); x.fillStyle = "rgba(30,20,36,.42)"; x.fill(); x.restore();
  x.save(); scRound(x, cx, cy, cw, ch, 56); x.clip(); x.fillStyle = "rgba(255,255,255,.12)"; x.fillRect(cx, cy, cw, ch);
  g = x.createLinearGradient(0, cy, 0, cy + 160); g.addColorStop(0, "rgba(255,255,255,.2)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(cx, cy, cw, 160); x.restore();
  x.strokeStyle = "rgba(255,255,255,.3)"; x.lineWidth = 2.5; scRound(x, cx + 1, cy + 1, cw - 2, ch - 2, 55); x.stroke();
  const ax = cx + pad; let y = cy + pad;
  x.textAlign = "left"; x.fillStyle = "rgba(255,255,255,.75)"; x.font = sc2Font(700, 36); x.fillText(("Your " + lbl + " in Dhun").toUpperCase(), ax, y + 30); y += 78;
  const mins = r.minutes.toLocaleString("en-IN");
  x.fillStyle = "#fff"; x.font = sc2Font(700, 128); x.fillText(mins, ax, y + 112);
  x.font = sc2Font(400, 40); x.fillStyle = "rgba(255,255,255,.85)"; x.fillText("minutes", ax + x.measureText(mins).width + 22, y + 112); y += 168;
  x.font = sc2Font(700, 40); x.fillStyle = "rgba(255,255,255,.9)"; x.fillText(`${r.plays} plays · ${r.songs} songs · ${r.discoveries} new`, ax, y + 24); y += 84;
  if (rows) {
    x.fillStyle = "#fff"; x.font = sc2Font(700, 44); x.fillText("Top Songs", ax, y + 24); y += 64;
    for (let i = 0; i < rows; i++) {
      const s = r.topSongs[i];
      let im = null; try { im = await scLoadImg(small(s.thumb) || "/icon-192.png"); } catch (e) {}
      x.save(); x.shadowColor = "rgba(0,0,0,.4)"; x.shadowBlur = 24; x.shadowOffsetY = 8; scRound(x, ax, y + 8, 92, 92, 20); x.fillStyle = "rgba(255,255,255,.15)"; x.fill(); x.restore();
      if (im) { x.save(); scRound(x, ax, y + 8, 92, 92, 20); x.clip(); sc2Cover(x, im, ax, y + 8, 92, 92); x.restore(); }
      x.fillStyle = "rgba(255,255,255,.5)"; x.font = sc2Font(700, 38); x.fillText(String(i + 1), ax + 106, y + 60);
      x.fillStyle = "#fff"; x.font = sc2Font(700, 40); x.fillText((sc2Fit(x, s.title || "Song", 540, 1, [40, 36, 32], 700).lines[0] || ""), ax + 150, y + 46);
      x.fillStyle = "rgba(255,255,255,.66)"; x.font = sc2Font(400, 32); x.fillText((sc2Fit(x, s.artist || "", 540, 1, [32, 28], 400).lines[0] || ""), ax + 150, y + 88);
      x.fillStyle = "#ff6b80"; x.font = sc2Font(700, 36); x.textAlign = "right"; x.fillText((s.plays || 0) + "×", ax + A, y + 60); x.textAlign = "left";
      y += 108;
    }
    y += 8;
  }
  if (hasArt) {
    x.fillStyle = "rgba(255,255,255,.18)"; x.fillRect(ax, y + 14, A, 2); y += 44;
    x.fillStyle = "#fff"; x.font = sc2Font(700, 40); x.fillText("Top Artists", ax, y + 24); y += 62;
    x.fillStyle = "rgba(255,255,255,.85)"; x.font = sc2Font(400, 36); x.fillText((sc2Fit(x, r.topArtists.slice(0, 3).map(a => a.name).join(" · "), A, 1, [36, 32, 28], 400).lines[0] || ""), ax, y + 62); y += 96;
  }
  y += 26; x.fillStyle = "rgba(255,255,255,.18)"; x.fillRect(ax, y, A, 2);
  y += 34; const bh = 56; sc2Brand(x, mark, ax, y, bh, "left");
  x.textAlign = "right"; x.textBaseline = "middle"; x.font = sc2Font(700, 32); x.fillStyle = "#ff6b80"; x.fillText(SC2URL, ax + A, y + bh * 0.56); x.textBaseline = "alphabetic";
  const blob = await new Promise(res => c.toBlob(res, "image/png"));
  const file = new File([blob], `dhun-recap-${recapPeriod}.png`, { type: "image/png" });
  try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: `My ${lbl} in Dhun` }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = file.name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); toast("Recap image saved 📸");
}
document.addEventListener("click", e => {
  const sp = e.target.closest("[data-svpl]"); if (sp) { e.preventDefault(); e.stopPropagation(); svBackHome = curTab === "home"; go("library", "sv:" + sp.dataset.svpl); return; }
  const rp = e.target.closest("[data-rcplay]"); if (rp) { e.preventDefault(); e.stopPropagation(); const l = lists.recapTop; if (l) playList(l, +rp.dataset.rcplay); return; }
  const b = e.target.closest("[data-act]"); if (!b) return; const a = b.dataset.act;
  if (a === "fyRefresh") { e.preventDefault(); e.stopPropagation(); toast("For You refresh ho raha hai…"); fyLoad(true); return; }
  if (a === "recap") { e.preventDefault(); e.stopPropagation(); svBackHome = curTab === "home"; go("library", "recap"); return; }
  if (a === "recapP") { e.preventDefault(); e.stopPropagation(); recapPeriod = b.dataset.p; store.set("recapPeriod", recapPeriod); rerender(); return; }
  if (a === "recapShare") { e.preventDefault(); e.stopPropagation(); recapShare(); return; }
  if (a === "savePl") { e.preventDefault(); e.stopPropagation(); const pl = subView && getPlaylist(subView); if (!pl || !pl.tracks.length) return; const np = { id: "p" + Date.now().toString(36), name: pl.name, tracks: pl.tracks.map(slim) }; playlists.unshift(np); store.set("playlists", playlists); toast(`“${pl.name}” Library me add ho gayi ✅`); return; }
  if (a === "back" && (svBackHome && (String(subView || "").startsWith("sv:") || subView === "recap"))) { e.preventDefault(); e.stopPropagation(); svBackHome = false; go("home"); return; }
}, true);


// ---------- Resume where you left off (app closed / swiped away / reloaded) ----------
// The resume point is {id, pos} of the song in the player; it is never written before a song is actually loaded,
// so a fresh start can no longer overwrite it with 0:00.
function savePos() {
  try {
    const t = queue[qi]; if (!t) return;
    if (mode !== "yt" && (!audio.src || audio.readyState < 1)) return;
    const cur = P.time(); if (!isFinite(cur)) return;
    store.set("pos", cur); store.set("posInfo", { id: t.id, pos: Math.round(cur * 10) / 10, at: Date.now() });
  } catch (e) {}
}
function resumeAt() {
  const t = queue[qi]; if (!t) return 0;
  const pi = store.get("posInfo", null);
  if (pi && pi.id === t.id) return Math.max(0, Number(pi.pos) || 0);
  return pi ? 0 : Math.max(0, Number(store.get("pos", 0)) || 0); // older builds kept only "pos"
}
function showResumePoint() { // restored song: show where it will continue from
  const t = queue[qi]; if (!t || audio.src) return;
  const p = resumeAt(), d = Number(t.dur) || 0; if (!p) return;
  const pct = d ? Math.min(100, p / d * 100) : 0;
  $("#miniProg div").style.width = pct + "%";
  const s = $("#seek"); s.value = d ? Math.round(p / d * 1000) : 0; s.style.setProperty("--p", pct + "%");
  $("#tCur").textContent = fmt(p); if (d) $("#tDur").textContent = "-" + fmt(Math.max(0, d - p));
}
showResumePoint();
document.addEventListener("visibilitychange", () => { if (document.hidden) savePos(); });
window.addEventListener("pagehide", savePos); window.addEventListener("beforeunload", savePos);
document.addEventListener("pause", savePos); // Android: app sent to background
// ---------- Listen Together (Jam): shared room on the server; every device streams the song itself and follows the room's clock ----------
const JAM_BASE = IMP_BASE, JAM_SITE = "https://dhun-13e3b1.92.4.67.188.sslip.io/";
const JAM_ICON = '<svg viewBox="0 0 24 24"><path d="M12 3a8 8 0 00-8 8v5.5A2.5 2.5 0 006.5 19H8v-7H6v-1a6 6 0 0112 0v1h-2v7h1.5a2.5 2.5 0 002.5-2.5V11a8 8 0 00-8-8z"/><circle cx="12" cy="21" r="1.2"/><circle cx="8.2" cy="21" r="1.2"/><circle cx="15.8" cy="21" r="1.2"/></svg>';
let jam = null; // {code, rev, st, mem, lastOk}
let jamMid = store.get("jamMid", ""); if (!/^[\w-]{6,40}$/.test(jamMid)) { jamMid = "m" + Math.random().toString(36).slice(2, 12) + Date.now().toString(36).slice(-4); store.set("jamMid", jamMid); }
let jamApplying = false, jamPollT = 0, jamHbAt = 0, jamOffs = [], jamOff = 0, jamSeekAt = 0, jamLoadAt = 0, jamBusy = false, jamFill = null, jamFillFor = "", jamPend = 0, jamFail = 0, jamPeek = null;
const jamOn = () => !!(jam && jam.code);
const jamNow = () => Date.now() + jamOff;
const jamName = () => String(store.get("jamName", "") || tgMe.first || (tgMe.name || "").split(" ")[0] || "").slice(0, 24);
const jamExp = st => !st || !st.song ? 0 : Math.max(0, st.playing ? st.pos + (jamNow() - st.at) / 1000 : st.pos);
const jamLink = c => JAM_SITE + "?jam=" + c;
const jamColor = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return `hsl(${h},62%,46%)`; };
const jamAv = (m, big) => `<i class="jamAv${big ? " big" : ""}" style="background:${jamColor(m.m)}">${esc((m.n || "?").trim().charAt(0).toUpperCase() || "?")}</i>`;
function jamSample(t0, t1, now) { if (!now) return; const rtt = t1 - t0; jamOffs.push({ rtt, off: now - (t0 + t1) / 2 }); if (jamOffs.length > 16) jamOffs.shift(); const best = jamOffs.slice().sort((a, b) => a.rtt - b.rtt)[0]; jamOff = best.off; }
async function jamReq(path, body) {
  const t0 = Date.now();
  const r = await fetch(JAM_BASE + path, body ? { method: "POST", headers: { "content-type": "text/plain;charset=UTF-8" }, body: JSON.stringify(body), cache: "no-store" } : { cache: "no-store" });
  const t1 = Date.now(); if (!r.ok && r.status !== 409) throw new Error("HTTP " + r.status);
  const j = await r.json(); jamSample(t0, t1, j.now); return j;
}
async function jamClock() { for (let k = 0; k < 4; k++) { try { await jamReq("/api/jam/t?_=" + Math.random()); } catch (e) {} } }
const jamSlim = t => { const o = slim(t); delete o.tg; if (!o.url) { const u = urlOf(t); if (/^https:/.test(u)) o.url = u; } return o; };
function jamUnlock() { // inside the tap: lets later play() calls start audio (iOS / Chrome autoplay rules)
  try { if (audio.paused && mode !== "yt") { const p = audio.play(); if (p) p.catch(() => {}); audio.pause(); } } catch (e) {} // a paused song stays paused, at its place
}
// ----- applying the room's state to this device -----
function jamApply(st, fromServer) {
  if (!st) return;
  const prevSt = jam.st; jam.st = st;
  const want = st.song, cur = queue[qi];
  if (!want) { renderJamUI(); return; }
  jamApplying = true;
  try {
    if (!cur || cur.id !== want.id) {
      queue = [want].concat(st.queue || []).map(slim); qi = 0; autoplayAdded = new Set(); saveQ();
      jamLoadAt = Date.now(); jamSeekAt = Date.now(); if (audio.playbackRate !== 1) audio.playbackRate = 1;
      loadCurrent(!!st.playing, jamExp(st));
      if (!st.playing) { userPaused = true; syncPlay(); }
      jamPrefetchFill();
    } else {
      const ids = (st.queue || []).map(x => x.id).join(","), mine = queue.slice(qi + 1).map(x => x.id).join(",");
      if (qi !== 0 || ids !== mine) { queue = [cur].concat((st.queue || []).map(slim)); qi = 0; saveQ(); renderQueue(); prepNext(); jamPrefetchFill(); }
      jamCheck(true);
    }
  } finally { jamApplying = false; }
  renderJamUI();
}
function jamCheck(force) { // keep this device on the room's clock: play/pause + drift correction
  if (!jamOn() || !jam.st || !jam.st.song) return;
  const st = jam.st, cur = queue[qi]; if (!cur || cur.id !== st.song.id) return;
  const exp = jamExp(st), now = Date.now();
  jamApplying = true;
  try {
    if (!st.playing) {
      if (P.playing()) rawPause();
      if (audio.playbackRate !== 1) audio.playbackRate = 1;
      if (Math.abs(P.time() - exp) > 1 && now - jamSeekAt > 1500 && (mode === "yt" || audio.readyState >= 1)) { jamSeekAt = now; rawSeek(exp); }
      return;
    }
    const d = P.dur(); if (d && exp > d + 1) return; // song over on the room's clock; whoever hits 'ended' first moves the room on
    if (!P.playing()) { if (!userPaused || force) { if (mode !== "yt" && !audio.src) loadCurrent(true, exp); else rawPlay(); } return; }
    if (mode === "yt") { const dd = P.time() - exp; if (Math.abs(dd) > 1.5 && now - jamSeekAt > 4000) { jamSeekAt = now; rawSeek(exp); } return; }
    if (audio.readyState < 3 || now - jamLoadAt < 1200) return; // still buffering
    const drift = audio.currentTime - exp;
    if (Math.abs(drift) > 1.5) { if (now - jamSeekAt > 3500) { jamSeekAt = now; audio.playbackRate = 1; rawSeek(exp + 0.1); } return; }
    // small drift: nudge the speed a little until it is back in step (pitch is preserved)
    const r = Math.abs(drift) < 0.12 ? 1 : (drift > 0 ? 0.95 : 1.05);
    if (Math.abs(drift) < 0.35 && audio.playbackRate === 1) return;
    if (audio.playbackRate !== r) audio.playbackRate = r;
  } finally { jamApplying = false; }
}
setInterval(() => { if (jamOn()) jamCheck(false); }, 700);
// ----- talking to the room -----
async function jamAct(a, optimistic) {
  if (!jamOn()) return;
  if (optimistic) { try { optimistic(); } catch (e) {} }
  jamPend++;
  try {
    const j = await jamReq("/api/jam/act", { c: jam.code, m: jamMid, n: jamName(), a });
    if (j.gone) return jamGone(j.ended);
    if (j.ok && j.st && j.rev >= (jam.rev || 0)) { jam.rev = j.rev; if (j.mem) jamMembers(j.mem); jamApply(j.st, true); }
  } catch (e) { toast("Listen Together: connection slow, retry ho raha hai…"); }
  finally { jamPend--; }
}
function jamPredict(mut) { // apply a change on this phone right away; the server's answer confirms it
  const st = JSON.parse(JSON.stringify(jam.st || {})); if (st.song) st.pos = jamExp(st); st.at = jamNow(); // carry the room's clock forward first, so queue/shuffle/etc. never pull the song back
  mut(st); st.at = jamNow(); jamApply(st, false);
}
async function jamPoll() {
  clearTimeout(jamPollT); if (!jamOn()) return;
  const code = jam.code;
  if (!jamBusy && !jamPend) {
    jamBusy = true;
    try {
      const hb = Date.now() - jamHbAt > 8000; if (hb) jamHbAt = Date.now();
      const j = await jamReq(`/api/jam/get?c=${code}&m=${jamMid}&r=${jam.rev || 0}&k=${jamChatK}${hb ? "&hb=1&n=" + encodeURIComponent(jamName()) : ""}&_=${Date.now() % 1e6}`);
      if (!jamOn() || jam.code !== code) return;
      jamFail = 0;
      if (j.gone) return jamGone(j.ended);
      if (j.chat) jamChatIn(j.chat, false);
      if (j.mem) jamMembers(j.mem);
      if (!j.same && j.st && j.rev > (jam.rev || 0) && !jamPend) { const ev = j.st.ev, by = j.st.by; jam.rev = j.rev; jamToast(ev, by); jamApply(j.st, true); }
    } catch (e) { jamFail++; if (jamFail === 4) toast("Listen Together: internet slow hai…"); }
    finally { jamBusy = false; }
  }
  jamPollT = setTimeout(jamPoll, document.hidden ? 3000 : 1400);
}
function jamToast(ev, by) {
  if (!ev || !by || by.m === jamMid) return; const n = by.n || "Koi";
  const T = { song: `${n} ne gaana badla: ${ev.title || ""}`, next: `${n} ne next gaana lagaya`, prev: `${n} ne pichhla gaana lagaya`, pause: `${n} ne pause kiya ⏸`, play: `${n} ne play kiya ▶️`,
    seek: `${n} ne gaana ${ev.to > ev.from ? "aage" : "peeche"} kiya`, add: `${n} ne queue me add kiya: ${ev.title || ""}`, rm: `${n} ne queue se hataya: ${ev.title || ""}`, top: `${n} ne ${ev.title || "gaana"} next kiya`, shuffle: `${n} ne queue shuffle ki`, station: `${n} ne station shuru kiya: ${ev.title || ""}` }[ev.t];
  if (T) toast(T);
}
function jamMembers(mem) {
  const old = jam.mem || [], had = new Set(old.map(m => m.m)), has = new Set(mem.map(m => m.m));
  if (jam.memInit) {
    mem.forEach(m => { if (!had.has(m.m) && m.m !== jamMid) toast(`${m.n} join hue 🎧`); });
    old.forEach(m => { if (!has.has(m.m) && m.m !== jamMid) toast(`${m.n} chale gaye`); });
  }
  jam.memInit = true; const changed = old.map(m => m.m + m.n).join() !== mem.map(m => m.m + m.n).join(); jam.mem = mem; if (changed) renderJamUI();
}
function jamGone(ended) { // the room is over: this phone goes back to solo, the song keeps playing from where it is
  const by = ended && ended.n && ended.m !== jamMid ? ended.n : "";
  jamStop(); if (!sheet.classList.contains("hidden") && document.getElementById("jamBox")) closeSheet();
  toast(by ? `${by} ne Listen Together band kiya` : "Listen Together session khatam ho gaya");
}
function jamStop() { clearTimeout(jamPollT); jam = null; store.set("jam", null); if (audio.playbackRate !== 1) audio.playbackRate = 1; jamChatReset(); renderJamUI(); if (curTab === "library" || curTab === "home") rerender(); }
async function jamEnd() { // Stop for everyone
  if (!jamOn()) return; const code = jam.code;
  jamStop(); toast("Listen Together band kar diya (sabke liye) — gaana aapke phone pe chalta rahega");
  for (let k = 0; k < 3; k++) { try { const j = await jamReq("/api/jam/end", { c: code, m: jamMid, n: jamName() }); if (j.ok || j.gone) return; } catch (e) {} await new Promise(r => setTimeout(r, 800)); }
}
function jamEndConfirm() {
  if (!jamOn()) return;
  showSheet(`<div class="sgroup jamSheet"><div class="jamHead"><i class="jamIco">${JAM_ICON}</i><div><b>Listen Together band karein?</b><div class="sub">Session sabke liye khatam ho jayega (${(jam.mem || []).length} log). Gaana sabke phone pe chalta rahega.</div></div></div>
    <button data-s="jamEndGo" class="danger">Haan, sabke liye band karo</button><button data-s="jamLeave">Sirf main nikalun (Leave)</button></div>`, { jamEndGo: () => { jamEnd(); }, jamLeave: () => { jamLeave(false); } });
}
async function jamStart() {
  const nm = jamName(); if (!nm) return toast("Pehle apna naam likho");
  const cur = queue[qi];
  const st = cur ? { song: jamSlim(cur), playing: P.playing(), pos: curPos(), queue: queue.slice(qi + 1, qi + 51).map(jamSlim) } : {}; // the song keeps its place
  jamClock();
  try {
    const j = await jamReq("/api/jam/new", { m: jamMid, n: nm, st });
    if (!j.ok) throw new Error(j.msg || "fail");
    jam = { code: j.code, rev: j.rev, st: j.st, mem: j.mem, memInit: true }; store.set("jam", { code: j.code }); jamChatReset(); if (j.chat) jamChatIn(j.chat, true);
    jamApply(j.st, true); jamHbAt = Date.now(); jamPoll(); jamPrefetchFill();
    jamSheet(); if (curTab === "library" || curTab === "home") rerender();
    toast("Listen Together shuru 🎧 code: " + j.code);
  } catch (e) { toast("Session start nahi hua, internet check karo"); }
}
async function jamJoin(code, quiet) {
  code = String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (code.length !== 6) { if (!quiet) jamErr("6 letter ka code daalo"); return; }
  const nm = jamName(); if (!nm && !quiet) { jamErr("Pehle apna naam likho"); return; }
  if (jamOn() && jam.code !== code) await jamLeave(true);
  jamOffs = []; await jamClock();
  try {
    const j = await jamReq("/api/jam/join", { c: code, m: jamMid, n: nm || "Dost" });
    if (!j.ok) { if (quiet) { store.set("jam", null); if (j.ended && j.ended.n) toast(`${j.ended.n} ne Listen Together band kiya`); return; } return jamErr(j.msg || "Join nahi hua"); }
    jam = { code, rev: j.rev, st: null, mem: j.mem, memInit: true }; store.set("jam", { code }); jamChatReset(); if (j.chat) jamChatIn(j.chat, true);
    jamApply(j.st, true); jamHbAt = Date.now(); jamPoll();
    if (!quiet) { closeSheet(); openNP(); const host = (j.st.by && j.st.by.n) || ""; toast(j.st.song ? `Listen Together me aa gaye 🎧 ${j.mem.length} log sun rahe hain` : `Join ho gaye 🎧 ${host ? host + " " : ""}gaana lagayenge to yahan bajega`); }
    if (curTab === "library" || curTab === "home") rerender();
  } catch (e) { if (!quiet) jamErr("Internet slow hai, dobara try karo"); }
}
async function jamLeave(silent) {
  if (!jamOn()) return; const code = jam.code;
  jamStop();
  try { await jamReq("/api/jam/leave", { c: code, m: jamMid }); } catch (e) {}
  if (!silent) toast("Listen Together se nikal gaye — gaana aapke phone pe chalta rahega");
}
function jamErr(msg) { const e = document.getElementById("jamErr"); if (e) { e.textContent = msg; e.hidden = false; } else toast(msg); }
// when the room's queue is empty, have the next song ready so 'ended' can switch instantly even with the screen locked
async function jamPrefetchFill() {
  const st = jam && jam.st; if (!st || !st.song || (st.queue || []).length || jamFillFor === st.song.id) return;
  const sid = st.song.id; jamFillFor = sid; jamFill = null;
  try { const d = await api(radioURL(st.song)); if (jamFillFor === sid) jamFill = freshSongs(d.items, [st.song]).slice(0, 15).map(jamSlim); } catch (e) { jamFillFor = ""; }
}
// ----- the player's controls, routed through the room while a session is on -----
const rawPlay = P.play, rawPause = P.pause, rawSeek = P.seek;
P.play = function () {
  if (!jamOn() || jamApplying) return rawPlay();
  const st = jam.st;
  if (!st || !st.song) return rawPlay();
  if (st.playing) { userPaused = false; rawPlay(); jamSeekAt = 0; setTimeout(() => jamCheck(true), 300); return; } // already playing in the room: just catch up
  const pos = P.time() || st.pos || 0; rawPlay();
  jamAct({ t: "play", pos }, () => { st.playing = true; st.pos = pos; st.at = jamNow(); });
};
P.pause = function () {
  if (!jamOn() || jamApplying) return rawPause();
  const st = jam.st, pos = P.time(); rawPause();
  if (!st || !st.song) return;
  jamAct({ t: "pause", pos }, () => { st.playing = false; st.pos = pos; st.at = jamNow(); });
};
P.seek = function (s) {
  if (!jamOn() || jamApplying) return rawSeek(s);
  const st = jam.st; rawSeek(s); jamSeekAt = Date.now();
  if (!st || !st.song) return;
  jamAct({ t: "seek", pos: s }, () => { st.pos = s; st.at = jamNow(); });
};
const rawNext = next, rawPrev = prev, rawPlayList = playList, rawAddToQueue = addToQueue, rawStartRadio = startRadio, rawFill = maybeAutoplayFill;
next = function (auto) {
  if (!jamOn()) return rawNext(auto);
  const st = jam.st; if (!st || !st.song) return;
  const k = songKey(st.song); let q0 = st.queue || [];
  if (auto) { let i = 0; while (i < q0.length && songKey(q0[i]) === k) i++; q0 = q0.slice(i); } // never "next" into a copy of the song that just ended
  const fill = q0.length ? null : (jamFillFor === st.song.id ? (jamFill || []) : []).filter(x => songKey(x) !== k);
  const nx = q0[0] || (fill && fill[0]);
  if (!nx && auto) { // room queue empty and no similar songs ready yet: fetch them now, then move the room on
    userPaused = true; syncPlay(); const sid = st.song.id;
    api(radioURL(st.song)).then(d => { if (!jamOn() || !jam.st || !jam.st.song || jam.st.song.id !== sid) return; jamFillFor = sid; jamFill = freshSongs(d.items, [st.song]).slice(0, 15).map(jamSlim); if (jamFill.length) next(true); else jamAct({ t: "ended", id: sid }); }).catch(() => jamAct({ t: "ended", id: sid }));
    return;
  }
  if (!nx) { toast("Queue khali hai — koi gaana chalao"); jamAct({ t: "next" }); return; }
  const a = auto ? { t: "ended", id: st.song.id } : { t: "next" }; if (fill) a.fill = fill;
  jamPredict(s => { if (s.song) s.hist = (s.hist || []).concat([s.song]).slice(-30); const q = q0.length ? q0.map(x => JSON.parse(JSON.stringify(x))) : (fill || []); s.song = q[0]; s.queue = q.slice(1); s.pos = 0; s.playing = true; s.by = { m: jamMid, n: jamName() }; });
  jamAct(a);
};
prev = function () {
  if (!jamOn()) return rawPrev();
  const st = jam.st; if (!st || !st.song) return;
  if (P.time() > 3 || !(st.hist || []).length) return P.seek(0);
  jamPredict(s => { const h = s.hist || []; const p = h.pop(); s.hist = h; s.queue = [s.song].concat(s.queue || []); s.song = p; s.pos = 0; s.playing = true; });
  jamAct({ t: "prev" });
};
playList = function (list, i) {
  if (!jamOn()) return rawPlayList(list, i);
  i = Math.max(0, Math.min(i, list.length - 1)); const t = list[i]; if (!t) return;
  const track = jamSlim(t), rest = list.slice(i + 1, i + 51).map(jamSlim);
  if (jam.st && jam.st.song && jam.st.song.id === track.id && keepCur(track)) { // same song: everyone keeps their place
    jamPredict(s => { const q = rest.filter(x => x.id !== track.id); if (!(s.queue || []).length) s.queue = q; s.pos = jamExp(s); s.playing = true; });
    return jamAct({ t: "song", track, list: rest });
  }
  jamPredict(s => { s.queue = (s.queue || []).filter(x => x.id !== track.id); if (!s.queue.length) s.queue = rest.filter(x => x.id !== track.id); if (s.song) s.hist = (s.hist || []).concat([s.song]).slice(-30); s.song = track; s.pos = 0; s.playing = true; });
  jamAct({ t: "song", track, list: rest });
};
addToQueue = function (t, nx) {
  if (!jamOn()) return rawAddToQueue(t, nx);
  const track = jamSlim(t);
  if (!jam.st || !jam.st.song) return playList([t], 0);
  jamPredict(s => { s.queue = s.queue || []; if (nx) s.queue.unshift(track); else s.queue.push(track); });
  toast(nx ? "Sabke liye next me laga diya 🎧" : "Sabki queue me add ho gaya 🎧");
  jamAct({ t: "add", track, next: !!nx });
};
startRadio = function (t) {
  if (!jamOn()) return rawStartRadio(t);
  toast("📻 Radio shuru ho raha hai…");
  const track = jamSlim(t), same = !!(jam.st && jam.st.song && jam.st.song.id === track.id && keepCur(track));
  api(radioURL(t) + "&long=1").then(d => {
    const more = freshSongs(d.items, [t]).slice(0, 50).map(jamSlim);
    if (!jamOn()) return rawStartRadio(t);
    jamPredict(s => { if (same) { s.pos = jamExp(s); s.playing = true; } else { if (s.song) s.hist = (s.hist || []).concat([s.song]).slice(-30); s.song = track; s.pos = 0; s.playing = true; } s.queue = more; });
    jamAct({ t: "song", track, list: more, rq: 1 });
  }).catch(() => { if (!same) playList([t], 0); else toast("Station nahi mila, internet check karo"); });
};
maybeAutoplayFill = function () { if (jamOn()) return; return rawFill(); };
// queue panel: rows act on the room's queue
$("#queueList").addEventListener("click", e => {
  if (!jamOn() || !jam.st) return;
  const row = e.target.closest("[data-i]"); if (!row) return;
  e.stopPropagation(); e.preventDefault();
  const i = +row.dataset.i - qi - 1, t = (jam.st.queue || [])[i]; if (!t) return;
  if (e.target.closest("[data-more]")) {
    return showSheet(`<div class="sgroup"><div class="shead"><div class="t1">${esc(t.title)}</div></div><button data-s="play">Abhi chalao ${ICON.play || ""}</button><button data-s="top">Next me lagao ${ICON.playNext}</button><button data-s="rm" class="danger">Queue se hatao ${ICON.trash}</button></div>`, {
      play: () => { jamPredict(s => { s.queue.splice(i, 1); if (s.song) s.hist = (s.hist || []).concat([s.song]); s.song = t; s.pos = 0; s.playing = true; }); jamAct({ t: "qplay", i, id: t.id }); },
      top: () => { jamPredict(s => { s.queue.splice(i, 1); s.queue.unshift(t); }); jamAct({ t: "top", i, id: t.id }); },
      rm: () => { jamPredict(s => { s.queue.splice(i, 1); }); jamAct({ t: "rm", i, id: t.id }); } });
  }
  jamPredict(s => { s.queue.splice(i, 1); if (s.song) s.hist = (s.hist || []).concat([s.song]); s.song = t; s.pos = 0; s.playing = true; });
  jamAct({ t: "qplay", i, id: t.id });
}, true);
$("#npShuffle").addEventListener("click", e => { if (!jamOn()) return; e.stopImmediatePropagation(); jamPredict(s => { const q = s.queue || []; for (let k = q.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [q[k], q[j]] = [q[j], q[k]]; } }); jamAct({ t: "shuffle" }); toast("Sabki queue shuffle ho gayi"); }, true);
if ("mediaSession" in navigator) { try { navigator.mediaSession.setActionHandler("previoustrack", () => prev()); navigator.mediaSession.setActionHandler("nexttrack", () => next(false)); } catch (e) {} }
document.addEventListener("visibilitychange", () => { if (!document.hidden && jamOn()) { jamOffs = jamOffs.slice(-4); jamPoll(); setTimeout(() => jamCheck(true), 400); } });
window.addEventListener("online", () => { if (jamOn()) jamPoll(); });
// ----- UI -----
const npJamBtn = document.createElement("button"); npJamBtn.id = "npJam"; npJamBtn.className = "icon small"; npJamBtn.setAttribute("aria-label", "Listen Together"); npJamBtn.innerHTML = JAM_ICON + '<b class="jamBadge"></b>';
$(".npBottom").insertBefore(npJamBtn, $("#npRepeat")); npJamBtn.onclick = () => jamSheet();
const npJamBar = document.createElement("button"); npJamBar.id = "npJamBar"; npJamBar.className = "hidden"; $("#npStatus").insertAdjacentElement("afterend", npJamBar); npJamBar.onclick = e => { if (e.target.closest(".jamBarChat")) return jamChatOpen(); jamSheet(); };
function jamAvs(max) { const mem = (jam && jam.mem) || []; return mem.slice(0, max).map(m => jamAv(m)).join("") + (mem.length > max ? `<i class="jamAv more">+${mem.length - max}</i>` : ""); }
function renderJamUI() {
  const on = jamOn(), n = on ? (jam.mem || []).length : 0;
  npJamBtn.classList.toggle("on", on); npJamBtn.querySelector(".jamBadge").textContent = on && n ? n : ""; npJamBtn.classList.toggle("unread", on && jamUnread > 0);
  npJamBar.classList.toggle("hidden", !on);
  if (on) npJamBar.innerHTML = `<span class="jamAvs">${jamAvs(5)}</span><span class="jamBarT">Listen Together · ${n} ${n === 1 ? "person" : "log"}</span><span class="jamCodeS">${esc(jam.code)}</span><span class="jamBarChat" role="button" aria-label="Chat">💬<b class="jamUnread">${jamUnread || ""}</b></span>`;
  $("#mini").classList.toggle("jamming", on);
  const sh = document.getElementById("jamBox"); if (sh && !sheet.classList.contains("hidden") && sh.dataset.on === String(on)) { const ml = document.getElementById("jamMem"); if (ml && on) ml.innerHTML = jamMemHTML(); }
}
function jamMemHTML() { return (jam.mem || []).map(m => `<div class="jamMemRow">${jamAv(m, true)}<span>${esc(m.n)}${m.m === jamMid ? ' <small>(aap)</small>' : ""}</span>${jam.st && jam.st.by && jam.st.by.m === m.m && jam.st.ev && jam.st.ev.t !== "start" ? '<small class="jamLast">abhi chalaya</small>' : ""}</div>`).join(""); }
function jamShareText(c) { return `Mere saath Dhun pe ek saath gaane suno 🎧\nLink kholo: ${jamLink(c)}\nYa code daalo: ${c}`; }
function jamSheet(joinCode) {
  if (jamOn() && (!joinCode || joinCode === jam.code)) {
    const c = jam.code, txt = encodeURIComponent(jamShareText(c));
    showSheet(`<div class="sgroup jamSheet" id="jamBox" data-on="true"><div class="jamHead"><i class="jamIco">${JAM_ICON}</i><div><b>Listen Together <span class="jamLive">LIVE</span></b><div class="sub">Sab koi gaana badal, pause, aage-peeche kar sakta hai</div></div></div>
      <div class="jamCodeBox"><small>Session code</small><div class="jamCodeBig">${esc(c)}</div><small>Dost ko ye code ya link bhejo</small></div>
      <div class="jamShare"><a class="jamWa" href="https://wa.me/?text=${txt}" target="_blank" rel="noopener">WhatsApp</a><a class="jamTg" href="https://t.me/share/url?url=${encodeURIComponent(jamLink(c))}&text=${encodeURIComponent("Mere saath Dhun pe ek saath gaane suno 🎧 Code: " + c)}" target="_blank" rel="noopener">Telegram</a><button data-s="jamCopy">${navigator.share ? "Share…" : "Copy link"}</button></div>
      <button class="jamChatBtn" data-s="jamChat">💬 Chat<b class="jamUnread">${jamUnread || ""}</b></button>
      ${jamAutoHTML()}<div class="jamMemH">Sun rahe hain</div><div id="jamMem">${jamMemHTML()}</div></div>
      <div class="sgroup"><button data-s="jamEnd" class="danger">Stop Listen Together (sabke liye)</button><button data-s="jamLeave">Leave (sirf main)</button></div>`, {
      jamChat: () => { closeSheet(); jamChatOpen(); return true; },
      jamEnd: () => { jamEndConfirm(); return true; },
      jamCopy: () => { const l = jamLink(c); if (navigator.share) { navigator.share({ title: "Dhun · Listen Together", text: jamShareText(c).split("\n")[0] + " Code: " + c, url: l }).catch(() => {}); return true; } (navigator.clipboard ? navigator.clipboard.writeText(l) : Promise.reject()).then(() => toast("Link copy ho gaya ✅")).catch(() => toast(l)); return true; },
      jamLeave: () => { jamLeave(false); },
      jamAuto: () => { qlToggle(); return true; },
    });
    return;
  }
  const nm = jamName(), code = joinCode || "";
  const peek = joinCode && jamPeek && jamPeek.code === joinCode ? jamPeek : null;
  const inv = joinCode ? `<div class="jamInv">${peek && peek.mem && peek.mem.length ? `<span class="jamAvs">${peek.mem.slice(0, 5).map(m => jamAv(m)).join("")}</span> <b>${esc(peek.mem[0].n)}</b>${peek.mem.length > 1 ? ` + ${peek.mem.length - 1}` : ""} aapko bula rahe hain` : "Aapko Listen Together me bulaya gaya hai"}${peek && peek.st && peek.st.song ? `<div class="jamNow">${peek.st.song.thumb ? `<img src="${esc(peek.st.song.thumb)}" alt="">` : ""}<span><b>${esc(peek.st.song.title)}</b><small>${esc(peek.st.song.artist)}</small></span></div>` : ""}</div>` : "";
  showSheet(`<div class="sgroup jamSheet" id="jamBox" data-on="false"><div class="jamHead"><i class="jamIco">${JAM_ICON}</i><div><b>Listen Together</b><div class="sub">Dosto ke saath ek hi gaana, ek hi time pe — kahin bhi ho, koi bhi phone ho. Sab gaana badal / pause kar sakte hain.</div></div></div>
    <div class="jamBody">${inv}<label for="jamNameIn">Aapka naam</label><input id="jamNameIn" maxlength="24" placeholder="Naam likho" value="${esc(nm)}" autocomplete="off">
    ${joinCode ? `<button class="jamPri" data-s="jamJoinGo">Join karo 🎧</button>` : `<button class="jamPri" data-s="jamStartGo">Start Listen Together</button><div class="jamOr"><span>ya code se join karo</span></div><div class="jamJoinRow"><input id="jamCodeIn" maxlength="6" placeholder="CODE" value="${esc(code)}" autocapitalize="characters" autocomplete="off" spellcheck="false"><button class="jamSec" data-s="jamJoinGo">Join</button></div>`}
    ${jamAutoHTML()}<div class="impErr" id="jamErr" hidden></div></div></div>`, {
    jamStartGo: () => { if (!jamSaveName()) return true; jamUnlock(); jamStart(); return true; },
    jamAuto: () => { qlToggle(); return true; },
    jamJoinGo: () => { if (!jamSaveName()) return true; const c = joinCode || (($("#jamCodeIn") || {}).value || ""); jamUnlock(); jamJoin(c); return true; },
  });
}
function jamSaveName() { const i = $("#jamNameIn"); const v = String(i ? i.value : "").replace(/[<>]/g, "").trim().slice(0, 24); if (!v) { jamErr("Pehle apna naam likho"); if (i) i.focus(); return false; } store.set("jamName", v); return true; }
document.addEventListener("click", e => { const b = e.target.closest("[data-act=jam]"); if (b) { e.preventDefault(); e.stopPropagation(); jamSheet(); } }, true);
function jamRowHTML() { const on = jamOn(); return `<button data-act="jam" class="jamRow${on ? " on" : ""}"><i class="jamRowI">${JAM_ICON}</i><span>Listen Together <small class="sub">${on ? `Live · ${esc(jam.code)} · ${(jam.mem || []).length} log` : "Dosto ke saath ek saath suno"}</small></span>${on ? `<span class="jamAvs">${jamAvs(3)}</span>` : ""}</button>`; }
const rawRenderLibrary = renderLibrary;
renderLibrary = function () { rawRenderLibrary(); if (subView) return; const ll = view.querySelector(".libLinks"); if (ll) { const imp = ll.querySelector("[data-act=importPl]"); const tmp = document.createElement("div"); tmp.innerHTML = jamRowHTML(); const el = tmp.firstElementChild; if (imp) ll.insertBefore(el, imp); else ll.appendChild(el); } };
const rawRenderHome = renderHome;
renderHome = function () { rawRenderHome(); if (!jamOn()) return; const tmp = document.createElement("div"); tmp.innerHTML = `<button data-act="jam" class="jamHome"><span class="jamAvs">${jamAvs(4)}</span><span><b>Listen Together live 🎧</b><small>${(jam.mem || []).length} log · code ${esc(jam.code)}</small></span></button>`; const h1 = view.querySelector("h1"); if (h1) h1.insertAdjacentElement("afterend", tmp.firstElementChild); };
// ----- chat inside a Listen Together session (rides the room's polling; last 100 messages per room) -----
let jamChatK = 0, jamMsgs = [], jamUnread = 0, jamChatIsOpen = false, jamPendMsgs = [];
const JAM_CHAT_MAX = 300;
const jamHM = t => { const d = new Date(t || Date.now()); return d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }); };
function jamChatReset() { jamChatK = 0; jamMsgs = []; jamUnread = 0; jamPendMsgs = []; jamChatClose(); }
function jamChatIn(list, initial) {
  let fresh = [];
  for (const m of list || []) { if (!m || !(m.i > jamChatK)) continue; jamChatK = m.i; jamMsgs.push(m); fresh.push(m); jamPendMsgs = jamPendMsgs.filter(p => !(m.m === jamMid && p.x === m.x)); }
  if (!fresh.length) return;
  if (jamMsgs.length > 100) jamMsgs = jamMsgs.slice(-100);
  const others = fresh.filter(m => m.m !== jamMid);
  if (!initial && others.length) {
    if (!jamChatIsOpen) { jamUnread += others.length; const m = others[others.length - 1]; toast(`💬 ${m.n}: ${m.x}`); }
  }
  jamChatRender(); renderJamUI(); jamUnreadUI();
}
function jamUnreadUI() { document.querySelectorAll(".jamUnread").forEach(b => { b.textContent = jamUnread ? (jamUnread > 99 ? "99+" : jamUnread) : ""; }); }
const jamChatEl = document.createElement("div"); jamChatEl.id = "jamChatWrap"; jamChatEl.className = "hidden";
jamChatEl.innerHTML = `<div id="jamChatBack"></div><section id="jamChat" role="dialog" aria-label="Listen Together chat">
  <header class="jamChatHead"><i class="jamIco">💬</i><div class="jcT"><b>Chat</b><small id="jamChatSub"></small></div><button id="jamChatX" class="icon" aria-label="Close chat">✕</button></header>
  <div id="jamChatList" aria-live="polite"></div>
  <div class="jamChatQuick">${["🔥", "❤️", "😂", "👏", "🎶", "😍"].map(e => `<button type="button" data-q="${e}">${e}</button>`).join("")}</div>
  <form id="jamChatForm" autocomplete="off"><input id="jamChatIn" maxlength="${JAM_CHAT_MAX}" placeholder="Message likho…" enterkeyhint="send" autocomplete="off"><button type="submit" id="jamChatSend" aria-label="Send">➤</button></form>
</section>`;
document.body.appendChild(jamChatEl);
function jamChatOpen() {
  if (!jamOn()) return;
  jamChatIsOpen = true; jamUnread = 0; jamUnreadUI(); renderJamUI();
  jamChatEl.classList.remove("hidden"); jamChatRender(true);
}
function jamChatClose() { jamChatIsOpen = false; jamChatEl.classList.add("hidden"); const i = document.getElementById("jamChatIn"); if (i) i.blur(); }
function jamChatRender(scroll) {
  const list = document.getElementById("jamChatList"); if (!list) return;
  const sub = document.getElementById("jamChatSub"); if (sub && jam) sub.textContent = `Listen Together · ${jam.code} · ${(jam.mem || []).length} log`;
  if (!jamChatIsOpen) return;
  const atEnd = scroll || list.scrollHeight - list.scrollTop - list.clientHeight < 60;
  const all = jamMsgs.concat(jamPendMsgs.map(p => ({ m: jamMid, n: jamName(), x: p.x, t: p.t, pend: 1 })));
  let prev = "";
  list.innerHTML = all.length ? all.map(m => { const me = m.m === jamMid, show = !me && prev !== m.m; prev = m.m;
    return `<div class="jcMsg${me ? " me" : ""}${m.pend ? " pend" : ""}">${me ? "" : show ? jamAv({ m: m.m, n: m.n }) : '<i class="jamAv sp"></i>'}<div class="jcB">${show ? `<small class="jcN" style="color:${jamColor(m.m)}">${esc(m.n)}</small>` : ""}<span class="jcX">${esc(m.x)}</span><small class="jcTm">${m.pend ? "…" : jamHM(m.t)}</small></div></div>`; }).join("")
    : `<div class="jcEmpty">Abhi koi message nahi. Kuch likho — sab ko dikhega 👋</div>`;
  if (atEnd) list.scrollTop = list.scrollHeight;
}
async function jamChatSend(text) {
  const x = String(text || "").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").trim().slice(0, JAM_CHAT_MAX);
  if (!x || !jamOn()) return;
  const p = { x, t: Date.now() }; jamPendMsgs.push(p); jamChatRender(true);
  const code = jam.code;
  for (let k = 0; k < 2; k++) {
    try {
      const j = await jamReq("/api/jam/chat", { c: code, m: jamMid, n: jamName(), x, k: jamChatK });
      if (!jamOn() || jam.code !== code) return;
      if (j.gone) return jamGone(j.ended);
      if (j.ok) { jamPendMsgs = jamPendMsgs.filter(q => q !== p); if (j.chat) jamChatIn(j.chat, false); jamChatRender(true); return; }
      if (j.msg) { toast(j.msg); break; }
    } catch (e) {}
  }
  jamPendMsgs = jamPendMsgs.filter(q => q !== p); jamChatRender(); toast("Message nahi gaya, dobara bhejo");
  const i = document.getElementById("jamChatIn"); if (i && !i.value) i.value = x;
}
document.getElementById("jamChatX").onclick = jamChatClose;
document.getElementById("jamChatBack").onclick = jamChatClose;
document.getElementById("jamChatForm").addEventListener("submit", e => { e.preventDefault(); const i = document.getElementById("jamChatIn"); const v = i.value; i.value = ""; jamChatSend(v); i.focus(); });
jamChatEl.querySelector(".jamChatQuick").addEventListener("click", e => { const b = e.target.closest("[data-q]"); if (b) jamChatSend(b.dataset.q); });
document.addEventListener("click", e => { if (e.target.closest("[data-act=jamChat]")) { e.preventDefault(); e.stopPropagation(); jamChatOpen(); } }, true);
// join from a link (?jam=CODE), or rejoin the session this phone was in
(async () => {
  let c = ""; try { c = (new URLSearchParams(location.search).get("jam") || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); } catch (e) {}
  if (c) { try { history.replaceState(null, "", location.pathname); } catch (e) {} }
  const saved = store.get("jam", null);
  if (c && c.length === 6) {
    if (saved && saved.code === c) return jamJoin(c, true);
    try { const j = await jamReq(`/api/jam/get?c=${c}`); if (j.gone) { toast("Ye Listen Together session khatam ho gaya"); return; } jamPeek = { code: c, mem: j.mem, st: j.st }; } catch (e) {}
    jamSheet(c); return;
  }
  if (saved && saved.code) jamJoin(saved.code, true);
})();
window.__mix = { info: id => { const b = mixInfo.get(id); return b ? b.v : undefined; }, get on() { return mixOn(); } };
window.__jam = { get jam() { return jam; }, get off() { return jamOff; }, exp: () => jam && jamExp(jam.st), check: jamCheck, get chat() { return jamMsgs; }, get unread() { return jamUnread; } };
// ================= v21: Artist / Album / Charts / Mood pages ("Sab chalao"), Song radio, Sleep timer, Lyrics =================
// ---------- collection pages: one view for an artist, an album, a chart or a mood mix: big "Sab chalao" (play all) + Shuffle ----------
const colls = {}; // key -> {id,name,image,items,...} | {loading} | {error}
const artistIds = {}; // artist name -> id (from the player's artist link)
const arSearch = {}; // search text -> {items: artists, albums}
const PERSON_ICON = '<svg viewBox="0 0 24 24"><path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm0 2c-4.4 0-8 2.2-8 5v2h16v-2c0-2.8-3.6-5-8-5z"/></svg>';
const DISC_ICON = '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 13.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7zm0-5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/></svg>';
const CHART_TILES = [["hindi", "Hindi", "#e0245e,#6b0f2f"], ["punjabi", "Punjabi", "#f0932b,#7a3b00"], ["english", "English", "#0984e3,#062f57"], ["bhojpuri", "Bhojpuri", "#00b894,#004d3d"], ["haryanvi", "Haryanvi", "#a55eea,#43206b"], ["trending", "Trending Today", "#fd9644,#8a2d00"]];
const MOOD_TILES = [["romantic", "Romantic", "💕", "#e84393,#6d1440"], ["sad", "Sad", "💔", "#636e72,#1e2427"], ["party", "Party", "🎉", "#fdcb6e,#b35400"], ["gym", "Gym", "💪", "#d63031,#4d0b0b"], ["bhakti", "Bhakti", "🙏", "#e17055,#7a2a12"], ["lofi", "Lofi", "🌙", "#6c5ce7,#221a5c"]];
function collURL(key) {
  const i = key.indexOf(":"), k = key.slice(0, i), v = encodeURIComponent(key.slice(i + 1));
  return { ar: "/api/artist?id=", arn: "/api/artist?name=", al: "/api/album?id=", als: "/api/album?song=", chart: "/api/chart?l=", mood: "/api/mood?m=" }[k] + v;
}
function collLoad(key) {
  const c = colls[key]; if (c && (c.items || c.loading)) return c;
  colls[key] = { loading: true };
  api(collURL(key)).then(d => { colls[key] = d && d.items && d.items.length ? d : { error: 1 }; if (d && d.id && key.startsWith("arn:")) artistIds[key.slice(4)] = d.id; })
    .catch(() => { colls[key] = { error: 1 }; })
    .then(() => { if (subView === "c:" + key) rerender(); });
  return colls[key];
}
function collOpen(key) {
  if (key.startsWith("arn:")) { const id = artistIds[key.slice(4)]; if (id) { colls["ar:" + id] = colls["ar:" + id] || colls[key]; key = "ar:" + id; } }
  collLoad(key); go(curTab === "home" ? "home" : "search", "c:" + key);
}
const artistNames = name => [...new Set(String(name || "").split(/,|&| x | feat\.? | ft\.? /i).map(x => x.trim()).filter(Boolean))].slice(0, 6);
function collOpenArtist(name) { // one artist -> their page; a song with several -> pick one
  const l = artistNames(name); if (!l.length) return;
  if (l.length === 1) return collOpen("arn:" + l[0]);
  setTimeout(() => showSheet(`<div class="sgroup"><div class="shead"><div><div class="t1">Kis artist ka page kholna hai?</div></div></div>${l.map((n, i) => `<button data-s="a" data-i="${i}">${esc(n)} ${PERSON_ICON}</button>`).join("")}</div>`, { a: b => { collOpen("arn:" + l[+b.dataset.i]); } }), 60);
}
function collTitle(key, c) {
  const k = key.slice(0, key.indexOf(":")), v = key.slice(key.indexOf(":") + 1);
  if (k === "mood") { const m = MOOD_TILES.find(x => x[0] === v); return m ? `${m[2]} ${m[1]} Mix` : "Mix"; }
  if (k === "chart") { const ch = CHART_TILES.find(x => x[0] === v); return ch ? (v === "trending" ? "🔥 Trending Today" : `🔥 ${ch[1]} Top 50`) : (c && c.name) || "Top Charts"; }
  return (c && c.name) || (k === "arn" ? v : "");
}
const fmtK = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, "") + "M" : n >= 1e3 ? Math.round(n / 1e3) + "K" : String(n);
function renderColl(key) {
  const k = key.slice(0, key.indexOf(":")), c = colls[key] || collLoad(key);
  const round = k === "ar" || k === "arn";
  const back = `<button class="back" data-act="back">${ICON.chev}${curTab === "home" ? "Listen Now" : searchState.q ? "Search" : "Back"}</button>`;
  const title = collTitle(key, c);
  let art;
  if (k === "mood" || k === "chart") { const t = k === "mood" ? MOOD_TILES.find(x => x[0] === key.slice(5)) : CHART_TILES.find(x => x[0] === key.slice(6)); art = c && c.image && k === "chart" ? `<span class="cPic big"><img src="${esc(c.image)}" onerror="this.remove()"></span>` : `<span class="cPic big grad" style="background:linear-gradient(135deg,${t ? t[t.length - 1] : "#444,#111"})"><b>${t && k === "mood" ? t[2] : "🔥"}</b></span>`; }
  else art = `<span class="${round ? "arPic" : "cPic"} big">${c && c.image ? `<img src="${esc(c.image)}" onerror="this.remove()">` : ""}${round ? PERSON_ICON : DISC_ICON}</span>`;
  if (!c || c.loading) { view.innerHTML = `${back}<div class="arHero">${art}<h1>${esc(title)}</h1></div><div class="spin"></div>`; return; }
  if (c.error || !c.items) { view.innerHTML = `${back}<div class="arHero">${art}<h1>${esc(title)}</h1></div><div class="empty">Gaane abhi nahi mil paaye 😕<br>Internet check karke dobara try karo.</div><div class="btnRow"><button data-act="collRetry">Dobara try karo</button></div>`; return; }
  bindList("c:" + key, c.items);
  const n = c.items.length;
  const sub = k === "al" || k === "als" ? [c.artist, c.year, `${n} gaane`].filter(Boolean).join(" · ") : `${n} gaane${round && c.followers ? ` · ${fmtK(c.followers)} followers` : ""}`;
  view.innerHTML = `${back}<div class="arHero">${art}<h1>${esc(title)}</h1><div class="sub">${esc(sub)}</div></div>
  <div class="btnRow arBtns"><button data-act="collPlay" class="arAll">${ICON.play}Sab chalao</button><button data-act="collShuffle">${ICON.shuffle}Shuffle</button></div>
  <div class="arList">${c.items.map((t, i) => rowHTML(t, i, "c:" + key)).join("")}</div>`;
}
function collPlayAll(c, mix, title) {
  if (!c || !c.items || !c.items.length) return;
  shuffle = !!mix; syncModes();
  const list = mix ? smartOrder(c.items, c.items[0]) : c.items.slice();
  if (jamOn()) { // Listen Together: everyone's queue becomes this list (the room keeps the next 100)
    const track = jamSlim(list[0]), more = list.slice(1, 101).map(jamSlim);
    jamPredict(s => { if (!s.song || s.song.id !== track.id) { if (s.song) s.hist = (s.hist || []).concat([s.song]).slice(-30); s.pos = 0; } s.song = track; s.playing = true; s.queue = more; });
    jamAct({ t: "song", track, list: more, rq: 1 });
  } else playList(list, 0);
  toast(`${mix ? "🔀" : "▶️"} ${title ? title + ": " : ""}${list.length} gaane ${mix ? "shuffle me" : "chal rahe hain"}`);
}
function searchExtraHTML(x) {
  let h = "";
  if (x.items && x.items.length) h += `<h2 class="arH">Artists</h2><div class="car arCar">${x.items.map(a => `<button class="arTile" data-coll="ar:${esc(a.id)}"><span class="arPic">${a.image ? `<img loading="lazy" src="${esc(a.image)}" onerror="this.remove()">` : ""}${PERSON_ICON}</span><span class="t1">${esc(a.name)}</span></button>`).join("")}</div>`;
  if (x.albums && x.albums.length) h += `<h2 class="arH">Albums</h2><div class="car arCar">${x.albums.map(a => `<button class="tile alTile" data-coll="al:${esc(a.id)}"><img loading="lazy" src="${esc(a.image)}" onerror="this.onerror=null;this.src='/icon-192.png'"><div class="t1">${esc(a.name)}</div><div class="t2">${esc([a.year, a.sub].filter(Boolean).join(" · "))}</div></button>`).join("")}</div>`;
  if (h) h += `<h2 class="arH">Songs</h2>`;
  return h;
}
function homeExtraHTML() {
  return `<h2>🔥 Top Charts</h2><div class="car">${CHART_TILES.map(([l, n, g]) => `<button class="tile cTile" data-coll="chart:${l}"><span class="cArt" style="background:linear-gradient(135deg,${g})"><b>${esc(n)}</b><small>${l === "trending" ? "Aaj ke hits" : "Top 50"}</small></span><div class="t1">${esc(l === "trending" ? n : n + " Top 50")}</div></button>`).join("")}</div>
  <h2>😊 Mood Mixes</h2><div class="car">${MOOD_TILES.map(([m, n, e, g]) => `<button class="tile cTile" data-coll="mood:${m}"><span class="cArt" style="background:linear-gradient(135deg,${g})"><i>${e}</i><b>${esc(n)}</b></span><div class="t1">${esc(n)} Mix</div></button>`).join("")}</div>`;
}
const rawRenderHomeV21 = renderHome;
renderHome = function () {
  if (subView && String(subView).startsWith("c:")) { const y = view.scrollTop; renderColl(subView.slice(2)); view.scrollTop = y; return; }
  rawRenderHomeV21();
  if (view.querySelector(".cTile")) return;
  const tmp = document.createElement("div"); tmp.innerHTML = homeExtraHTML();
  const shelf = [...view.querySelectorAll("h2")].find(h => h.querySelector("a[data-q]"));
  if (shelf) shelf.before(...tmp.childNodes); else view.append(...tmp.childNodes);
};
const rawRenderSearchV21 = renderSearch;
renderSearch = function () {
  if (subView && String(subView).startsWith("c:")) { const y = view.scrollTop; renderColl(subView.slice(2)); view.scrollTop = y; return; }
  rawRenderSearchV21();
  const s = searchState, x = arSearch[s.q];
  if (s.q && !s.typing && s.kind === "songs" && !s.loading && !s.error && x && ((x.items || []).length || (x.albums || []).length)) {
    const sb = $("#sbody"), seg = sb && sb.querySelector(".seg"); if (!seg) return;
    const tmp = document.createElement("div"); tmp.innerHTML = searchExtraHTML(x);
    seg.after(...tmp.childNodes);
  }
};
const rawDoSearchV21 = doSearch;
doSearch = function (text, kind) {
  const q = (text || "").trim();
  if (q && (kind || searchState.kind) !== "videos" && !arSearch[q]) {
    api("/api/artists?q=" + encodeURIComponent(q)).then(d => { arSearch[q] = { items: (d && d.items) || [], albums: (d && d.albums) || [] }; if (curTab === "search" && !subView && searchState.q === q && !searchState.loading) renderSearchBody(); }).catch(() => {});
  }
  return rawDoSearchV21(text, kind);
};
view.addEventListener("click", e => {
  const t = e.target.closest("[data-coll]"); if (t) { e.preventDefault(); e.stopPropagation(); return collOpen(t.dataset.coll); }
  const b = e.target.closest("[data-act]"); if (!b) return; const act = b.dataset.act;
  if (act !== "collPlay" && act !== "collShuffle" && act !== "collRetry") return;
  e.preventDefault(); e.stopPropagation();
  const key = subView && String(subView).startsWith("c:") ? subView.slice(2) : ""; if (!key) return;
  if (act === "collRetry") { delete colls[key]; collLoad(key); return rerender(); }
  collPlayAll(colls[key], act === "collShuffle", collTitle(key, colls[key]));
}, true);
{ // player: tap the artist name -> their page
  const el = $("#npArtist");
  if (el) { el.classList.add("arLink"); el.setAttribute("role", "link"); el.addEventListener("click", e => { e.stopPropagation(); const t = queue[qi]; if (!t || !t.artist) return; closeNP(); collOpenArtist(t.artist); }); }
}

// ---------- 😴 Sleep timer: 15/30/45/60 min or "gaana khatam hone pe"; fades out, then pauses. Timestamps, so a locked phone catches up on the next tick ----------
let sleep = null; // {at, min} | {end: songId}
let sleepFade = 0; const SLEEP_FADE = 8000;
const sleepLeft = () => !sleep ? 0 : sleep.at ? Math.max(0, sleep.at - Date.now()) : Math.max(0, ((P.dur() || 0) - (P.time() || 0)) * 1000);
const fmtLeft = ms => { const s = Math.ceil(ms / 1000), m = Math.floor(s / 60); return m >= 60 ? `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}` : `${m}:${String(s % 60).padStart(2, "0")}`; };
function sleepLabel() { if (!sleep) return "Off"; return sleep.end ? "Gaana khatam hone pe" : `${fmtLeft(sleepLeft())} baaki`; }
function sleepSet(v) {
  sleepFade = 0; try { audio.volume = 1; } catch (e) {}
  if (v === "end") { const t = queue[qi]; if (!t) { toast("Pehle koi gaana chalao"); return; } sleep = { end: t.id }; toast("😴 Ye gaana khatam hote hi music band"); }
  else { sleep = { at: Date.now() + v * 60e3, min: v }; toast(`😴 Sleep timer: ${v} min`); }
  sleepUI();
}
function sleepCancel(quiet) { const had = !!sleep; sleep = null; if (sleepFade) { sleepFade = 0; try { audio.volume = 1; } catch (e) {} } sleepUI(); if (had && !quiet) toast("Sleep timer band"); }
function sleepStop() { // time's up
  sleep = null; sleepFade = 0;
  if (jamOn()) { jamLeave(true); toast("😴 Sleep timer: Listen Together se nikal ke music band kiya"); } else toast("😴 Sleep timer: music band. Good night!");
  P.pause(); setTimeout(() => { try { audio.volume = 1; } catch (e) {} }, 300);
  sleepUI();
}
function sleepTick() {
  if (!sleep) return;
  if (sleep.at) {
    const now = Date.now();
    if (!P.playing() && now >= sleep.at) { sleepCancel(true); return; } // already paused when the time came
    if (now >= sleep.at - SLEEP_FADE && P.playing()) {
      if (mode !== "audio" || !mixVolOK) { if (now >= sleep.at) sleepStop(); }
      else { if (!sleepFade) { sleepFade = now; mixAbort(); } const k = Math.min(1, (now - sleepFade) / SLEEP_FADE); try { audio.volume = Math.max(0, 1 - k); } catch (e) {} if (k >= 1 || now >= sleep.at + 1000) sleepStop(); }
    }
  }
  sleepUIText();
}
function sleepUIText() {
  const b = $("#npSleep"); if (b) { const sp = b.querySelector("small"); const txt = !sleep ? "" : sleep.end ? "♪" : String(Math.ceil(sleepLeft() / 60e3)); if (sp && sp.textContent !== txt) sp.textContent = txt; }
  document.querySelectorAll("[data-sleepleft]").forEach(el => { const t = sleepLabel(); if (el.textContent !== t) el.textContent = t; });
}
function sleepUI() { const b = $("#npSleep"); if (b) b.classList.toggle("on", !!sleep); sleepUIText(); }
function sleepSheet() {
  showSheet(`<div class="sgroup"><div class="shead"><div><div class="t1">😴 Sleep timer</div><div class="sub" data-sleepleft>${esc(sleepLabel())}</div></div></div>
    ${[15, 30, 45, 60].map(m => `<button data-s="m" data-m="${m}">${m} minute${sleep && sleep.min === m ? " ✓" : ""}</button>`).join("")}
    <button data-s="end">Gaana khatam hone pe${sleep && sleep.end ? " ✓" : ""}</button>
    ${sleep ? `<button data-s="off" class="danger">Timer band karo</button>` : ""}</div>`, {
    m: b => sleepSet(+b.dataset.m), end: () => sleepSet("end"), off: () => sleepCancel(),
  });
}
const rawMixNextIndexV21 = mixNextIndex;
mixNextIndex = function () { if (sleep && (sleep.end || (sleep.at && sleep.at - Date.now() < 45e3))) return -1; return rawMixNextIndexV21(); }; // no AutoMix into a song that the timer would stop
const rawNextV21 = next;
next = function (auto) {
  if (auto && sleep && sleep.end) { sleep = null; sleepUI(); if (jamOn()) jamLeave(true); P.pause(); toast("😴 Gaana khatam — music band. Good night!"); return; }
  return rawNextV21(auto);
};
// ---------- 🎤 Lyrics: synced (karaoke highlight + auto-scroll) from lrclib, else plain text ----------
const lyrCache = new Map(); // track id -> {synced:[{t,x}], plain, none} | {loading}
let lyrOpenNow = false, lyrFor = "", lyrCur = -1, lyrUserScroll = 0;
const MIC_ICON = '<svg viewBox="0 0 24 24"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11z"/></svg>';
const MOON_ICON = '<svg viewBox="0 0 24 24"><path d="M12.3 2a9.5 9.5 0 1 0 9.7 11.6A7.5 7.5 0 0 1 12.3 2z"/></svg>';
function parseLRC(s) {
  const out = [];
  for (const line of String(s || "").split(/\r?\n/)) { const tags = [...line.matchAll(/\[(\d{1,3}):(\d{1,2}(?:[.:]\d{1,3})?)\]/g)]; if (!tags.length) continue; const x = line.replace(/\[[^\]]*\]/g, "").trim(); for (const m of tags) out.push({ t: +m[1] * 60 + parseFloat(m[2].replace(":", ".")), x }); }
  return out.sort((a, b) => a.t - b.t);
}
function lyrLoad(t) {
  if (!t) return;
  lyrFor = t.id; lyrCur = -1;
  const c = lyrCache.get(t.id); if (c && !c.err) { lyrRender(); return; }
  lyrCache.set(t.id, { loading: 1 }); lyrRender();
  const q = `/api/lyrics?id=${encodeURIComponent(t.src === "saavn" ? t.id : "")}&title=${encodeURIComponent(t.title || "")}&artist=${encodeURIComponent(t.artist || "")}&dur=${Math.round(t.dur || P.dur() || 0)}`;
  api(q).then(d => { const syn = parseLRC(d && d.synced); lyrCache.set(t.id, syn.length > 2 ? { synced: syn, plain: d.plain || "" } : d && d.plain ? { plain: String(d.plain) } : { none: 1, err: d && d.error ? 1 : 0 }); })
    .catch(() => lyrCache.set(t.id, { none: 1, err: 1 }))
    .then(() => { if (lyrFor === t.id) lyrRender(); });
}
function lyrRender() {
  const p = $("#lyrPanel"); if (!p) return;
  const t = queue[qi], c = lyrCache.get(lyrFor) || {};
  const head = "";
  if (!t) { p.innerHTML = `<div class="lyrNone">Pehle koi gaana chalao</div>`; return; }
  if (c.loading) p.innerHTML = head + `<div class="lyrNone lyrLoad"><div class="spin"></div>Lyrics la raha hoon…</div>`;
  else if (c.synced) p.innerHTML = head + `<div class="lyrBody synced">${c.synced.map((l, i) => `<p data-li="${i}"${l.x ? "" : ' class="gap"'}>${l.x ? esc(l.x) : "♪"}</p>`).join("")}</div>`;
  else if (c.plain) { const L = String(c.plain).split(/\r?\n/), TR = ltrLines();
    p.innerHTML = head + `<div class="lyrBody plain">${L.map((ln, i) => `<span class="lyl">${esc(ln)}</span>${TR && TR.length === L.length && TR[i] ? `<small class="ltr">${esc(TR[i])}</small>` : ""}`).join("")}</div>`; }
  else p.innerHTML = head + `<div class="lyrNone">Lyrics nahi mile 😕${c.err ? `<br><button class="lyrRetry" data-lyr="retry">Dobara try karo</button>` : ""}</div>`;
  lyrCur = -1; lyrTick(true);
}
function lyrTick(force) {
  if (!lyrOpenNow) return;
  const c = lyrCache.get(lyrFor); if (!c || !c.synced) return;
  const tm = (P.time() || 0) + 0.25; let i = -1;
  for (let j = 0; j < c.synced.length; j++) { if (c.synced[j].t <= tm) i = j; else break; }
  if (i === lyrCur && !force) return;
  const p = $("#lyrPanel"); if (!p) return;
  const old = p.querySelector("p.cur"); if (old) old.classList.remove("cur");
  lyrCur = i; const el = i >= 0 ? p.querySelector(`p[data-li="${i}"]`) : null;
  if (el) { el.classList.add("cur"); if (Date.now() - lyrUserScroll > 3500) p.scrollTo({ top: Math.max(0, el.offsetTop - p.clientHeight / 2 + el.clientHeight / 2), behavior: force ? "auto" : "smooth" }); }
}
function lyrToggle(open) {
  lyrOpenNow = open === undefined ? !lyrOpenNow : !!open;
  const p = $("#lyrPanel"), b = $("#npLyr"); if (!p) return;
  if (b) b.classList.toggle("on", lyrOpenNow); np.classList.toggle("lopen", lyrOpenNow);
  const aw = $("#npArtWrap"); if (aw) aw.setAttribute("aria-label", lyrOpenNow ? "Photo dikhao" : "Lyrics dikhao");
  if (lyrOpenNow) { store.set("lyrHint", 1); lyrThumb();
    if (!$("#queuePanel").classList.contains("hidden")) { $("#queuePanel").classList.add("hidden"); $("#npQueueBtn").classList.remove("on"); np.classList.remove("qopen"); }
    const t = queue[qi]; if (t) lyrLoad(t); else p.innerHTML = `<div class="lyrNone">Pehle koi gaana chalao</div>`;
  }
}
{ // now-playing: 😴 Sleep button; 🎤 Lyrics open by tapping the artwork (v22, Apple Music style) — the lyrics take the artwork's place
  const nb = document.querySelector("#np .npBottom"), qp = $("#queuePanel"), aw = $("#npArtWrap"), meta = document.querySelector("#np .npMeta");
  if (nb && qp && aw && !$("#lyrPanel")) {
    const sb = document.createElement("button"); sb.id = "npSleep"; sb.className = "icon small"; sb.setAttribute("aria-label", "Sleep timer"); sb.innerHTML = MOON_ICON + "<small></small>";
    const qb = $("#npQueueBtn"); nb.appendChild(sb);
    sb.onclick = () => sleepSheet();
    const lp = document.createElement("div"); lp.id = "lyrPanel"; aw.appendChild(lp);
    if (meta && !$("#npThumb")) { const th = document.createElement("img"); th.id = "npThumb"; th.alt = ""; th.setAttribute("aria-label", "Photo dikhao"); th.onclick = e => { e.stopPropagation(); lyrToggle(false); }; meta.insertBefore(th, meta.firstChild); }
    aw.setAttribute("role", "button"); aw.tabIndex = 0; aw.setAttribute("aria-label", "Lyrics dikhao");
    ["touchstart", "touchmove", "touchend"].forEach(ev => lp.addEventListener(ev, e => { e.stopPropagation(); if (ev !== "touchend") lyrUserScroll = Date.now(); }, { passive: true }));
    lp.addEventListener("wheel", () => { lyrUserScroll = Date.now(); }, { passive: true });
    lp.addEventListener("scroll", () => { if (lyrTap) lyrTap.m = 99; }, { passive: true });
    // a tap (not a swipe / drag / scroll) on the artwork toggles lyrics; on the lyrics a line seeks, anything else goes back to the photo
    let lyrTap = null;
    const tapStart = (x, y) => { lyrTap = { x, y, t: Date.now(), m: 0 }; };
    const tapMove = (x, y) => { if (lyrTap) lyrTap.m = Math.max(lyrTap.m, Math.abs(x - lyrTap.x) + Math.abs(y - lyrTap.y)); };
    aw.addEventListener("pointerdown", e => tapStart(e.clientX, e.clientY), true);
    aw.addEventListener("pointermove", e => tapMove(e.clientX, e.clientY), true);
    aw.addEventListener("touchstart", e => { const p = e.touches[0]; if (p && !lyrTap) tapStart(p.clientX, p.clientY); }, { capture: true, passive: true });
    aw.addEventListener("touchmove", e => { const p = e.touches[0]; if (p) tapMove(p.clientX, p.clientY); }, { capture: true, passive: true });
    aw.addEventListener("click", e => {
      const s = lyrTap; lyrTap = null;
      if (s && (s.m > 12 || Date.now() - s.t > 800)) return; // that was a swipe / long press, not a tap
      if (e.target.closest("#yt")) return;
      if (!lyrOpenNow) { if (queue[qi]) lyrToggle(true); return; }
      const r = e.target.closest("[data-lyr=retry]"); if (r) { const t = queue[qi]; if (t) { lyrCache.delete(t.id); lyrLoad(t); } return; }
      const l = e.target.closest("p[data-li]"); const c = lyrCache.get(lyrFor);
      if (l && c && c.synced) { const x = c.synced[+l.dataset.li]; if (x) { lyrUserScroll = 0; P.seek(x.t); } return; }
      lyrToggle(false);
    });
    aw.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target === aw) { e.preventDefault(); if (lyrOpenNow || queue[qi]) lyrToggle(); } });
    if (qb) { const oq = qb.onclick; qb.onclick = function (e) { if (lyrOpenNow) lyrToggle(false); return oq && oq.call(this, e); }; }
    // one-time hint the first time the player opens with a song
    new MutationObserver(() => { if (np.classList.contains("open") && queue[qi] && !store.get("lyrHint", 0)) { store.set("lyrHint", 1); setTimeout(() => toast("🎤 Lyrics ke liye photo pe tap karo", 3800), 500); } }).observe(np, { attributes: true, attributeFilter: ["class"] });
    new MutationObserver(lyrThumb).observe($("#npArt"), { attributes: true, attributeFilter: ["src"] });
  }
}
function lyrThumb() { const th = $("#npThumb"), a = $("#npArt"); if (th && a && a.getAttribute("src") && th.getAttribute("src") !== a.getAttribute("src")) th.src = a.getAttribute("src"); }
const rawUpdateMetaV21 = updateMeta;
updateMeta = function (t) { rawUpdateMetaV21(t); if (lyrOpenNow && t && t.id !== lyrFor) lyrLoad(t); };
// one clock for the timer + lyrics: every 'timeupdate' of whichever <audio> is playing (AutoMix swaps them), and once a second
const v21Wired = new WeakSet();
function v21Tick() { if (!v21Wired.has(audio)) { v21Wired.add(audio); audio.addEventListener("timeupdate", v21Tick); } sleepTick(); lyrTick(); }
setInterval(v21Tick, 1000); v21Tick();
document.addEventListener("visibilitychange", v21Tick);
// Settings: Sleep timer row
const rawRenderLibraryV21 = renderLibrary;
renderLibrary = function () {
  rawRenderLibraryV21();
  if (subView !== "settings" || view.querySelector("[data-act=sleepSet]")) return;
  const card = [...view.querySelectorAll(".setCard")].find(c => c.querySelector("[data-act=automix]"));
  const tmp = document.createElement("div"); tmp.innerHTML = `<div class="setCard"><button class="setRow" data-act="sleepSet"><span><b>😴 Sleep timer</b><small data-sleepleft>${esc(sleepLabel())}</small></span><i class="chevR">${ICON.chev}</i></button></div>`;
  const hd = card && card.previousElementSibling && /^H[1-3]$/.test(card.previousElementSibling.tagName) ? card.previousElementSibling : card;
  if (hd) hd.before(tmp.firstChild); else view.append(tmp.firstChild);
};
view.addEventListener("click", e => { const b = e.target.closest("[data-act=sleepSet]"); if (b) { e.preventDefault(); e.stopPropagation(); sleepSheet(); } }, true);
window.__v21 = { colls, arSearch, collOpen, get sleep() { return sleep; }, sleepSet, sleepCancel, get lyr() { return { open: lyrOpenNow, id: lyrFor, cur: lyrCur, data: lyrCache.get(lyrFor) }; }, lyrToggle };
// ================= v22: time-based greeting on Listen Now (Telegram first name when signed in) =================
const GREET_SUB = {
  morning: ["Aaj kya sunoge? 🎧", "Chai ke saath kuch mast sa? ☕", "Din ki shuruaat ek acche gaane se 🎶", "Fresh mood, fresh music ✨"],
  afternoon: ["Aaj kya sunoge? 🎧", "Chalo kuch mast bajate hain 🎶", "Thoda break, thoda music 🎵", "Aaj ka vibe kya hai? 💫"],
  evening: ["Chalo kuch mast bajate hain 🎶", "Shaam ho gayi, music on karo 🌇", "Aaj kya sunoge? 🎧", "Thoda music, thoda sukoon 🎵"],
  night: ["Sone se pehle kuch soft sa? 🌙", "Raat, headphones aur aapke gaane 🎧", "Thoda music, thoda sukoon 🎵", "Aaj kya sunoge? 🎧"],
};
let greetSeq = (store.get("greetSeq", 0) + 1) % 1000; store.set("greetSeq", greetSeq);
function festMeta() { try { if (window.__festChecked) return window.__fest && window.__fest.title ? window.__fest : null; const f = (typeof homeData !== "undefined" && homeData && homeData.fest) || null; if (f && f.title) return f; const w = window.__fest; return w && w.title ? w : null; } catch (e) { return null; } }
function greetData() {
  const F = festMeta(); // v51: festival chalu to yahi existing card wish dikhata hai (naya card nahi)
  if (F && F.title) return { k: "fest", title: F.title, sub: F.sub, fb: F.b || "" };
  const h = new Date().getHours();
  const k = h >= 5 && h < 12 ? "morning" : h >= 12 && h < 17 ? "afternoon" : h >= 17 && h < 21 ? "evening" : "night";
  const title = { morning: "Good Morning ☀️", afternoon: "Good Afternoon 🌤️", evening: "Good Evening 🌆", night: "Good Night 🌙" }[k];
  let name = "";
  try { if (tgMe && tgMe.linked) name = realName(tgMe.first) || realName(String(tgMe.name || "").split(/\s+/)[0]); } catch (e) {}
  name = name.split(/\s+/)[0].slice(0, 18);
  const subs = GREET_SUB[k];
  return { k, title: name ? title.replace(/ (\S+)$/, `, ${name} $1`) : title, sub: subs[greetSeq % subs.length] };
}
function greetHTML() { const g = greetData(); const F = festMeta(); const gar = ""; /* v2.1.2: garland sirf #djStrip (fsStripSync) banata hai — yahan bhi banta tha to home pe 2 line dikhti thi */ return `${gar}<div class="greet ${g.k}" data-greet${g.fb ? ` style="--fB:${esc(g.fb)}"` : ""}><b>${esc(g.title)}</b><small>${esc(g.sub)}</small></div>`; }
function greetPaint() { const el = view.querySelector("[data-greet]"); if (!el) return; const g = greetData(); el.className = "greet " + g.k; el.querySelector("b").textContent = g.title; el.querySelector("small").textContent = g.sub; }
const rawRenderHomeV22 = renderHome;
renderHome = function () {
  const r = rawRenderHomeV22.apply(this, arguments);
  if (curTab === "home" && !view.querySelector("[data-greet]")) { const hd = view.querySelector("h1.hrow"); if (hd) hd.insertAdjacentHTML("afterend", greetHTML()); }
  return r;
};
new MutationObserver(() => { if (curTab === "home" && !view.querySelector("[data-greet]")) { const hd = view.querySelector(":scope > h1.hrow"); if (hd) hd.insertAdjacentHTML("afterend", greetHTML()); } }).observe(view, { childList: true });
function greetEnsure() { if (curTab === "home" && !view.querySelector("[data-greet]")) { const hd = view.querySelector(":scope > h1.hrow"); if (hd) hd.insertAdjacentHTML("afterend", greetHTML()); } }
greetEnsure();
let greetHiddenAt = 0;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { greetHiddenAt = Date.now(); return; }
  if (greetHiddenAt && Date.now() - greetHiddenAt > 60000) { greetSeq = (greetSeq + 1) % 1000; store.set("greetSeq", greetSeq); }
  greetPaint();
});
setInterval(() => { if (!document.hidden) { const el = view.querySelector("[data-greet]"); if (el && !el.classList.contains(greetData().k)) greetPaint(); } }, 60000);
window.__v22 = { greetData, get lyrOpen() { return lyrOpenNow; }, lyrToggle };

// ================= v23: language · Apple-style lyrics · AutoMix 2 · song info · follow · share card · queue edit · speed · voice search · widget =================
const V23_API = typeof API_BASE === "string" ? API_BASE : "";
const V23_NATIVE = typeof NATIVE !== "undefined" && !!NATIVE;
const capP = n => { try { const C = window.Capacitor; return C && C.Plugins && C.isNativePlatform && C.isNativePlatform() ? C.Plugins[n] || null : null; } catch (e) { return null; } };
const reduceMotion = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };

// ---------- 1) App language: Hinglish (default) / हिन्दी / English ----------
// One string table, applied to every UI text node / placeholder / aria-label as the app renders (so every screen, sheet and toast follows).
// Song titles, artist names, lyrics, chat and other content are never touched.
const LANGS = [["en", "English"], ["hinglish", "Hinglish"], ["hi", "हिन्दी"]];
let appLang = store.get("lang", "en"); if (!LANGS.some(l => l[0] === appLang)) appLang = "en"; // English is the default for anyone who never picked
const I18N = new Map();
const I18N_TABLE = `Listen Now|अभी सुनें|Listen Now
Search|खोजें|Search
Library|लाइब्रेरी|Library
Settings|सेटिंग्स|Settings
Account|अकाउंट|Account
Back|वापस|Back
Cancel|रद्द करें|Cancel
Close|बंद करें|Close
Clear|साफ़ करें|Clear
Next|अगला|Next
Previous|पिछला|Previous
Play|चलाएँ|Play
Play/Pause|चलाएँ/रोकें|Play/Pause
Like|पसंद|Like
Love|पसंद करें|Love
Unlike|पसंद हटाएँ|Unlike
More|और|More
Repeat|रिपीट|Repeat
Shuffle|शफ़ल|Shuffle
Shuffle on|शफ़ल चालू|Shuffle on
Shuffle off|शफ़ल बंद|Shuffle off
Download|डाउनलोड|Download
Songs|गाने|Songs
Albums|एल्बम|Albums
Artists|कलाकार|Artists
Playlists|प्लेलिस्ट|Playlists
Browse|ब्राउज़ करें|Browse
See All|सब देखें|See All
Top Picks|टॉप पसंद|Top Picks
Top Picks For You|आपके लिए टॉप पसंद|Top Picks For You
For You|आपके लिए|For You
Playlists for You|आपके लिए प्लेलिस्ट|Playlists for You
Recently Played|हाल ही में सुने|Recently Played
Recent Searches|हाल की खोजें|Recent Searches
Liked Songs|पसंदीदा गाने|Liked Songs
Telegram Downloads|टेलीग्राम डाउनलोड|Telegram Downloads
New Playlist…|नई प्लेलिस्ट…|New Playlist…
Import Playlist|प्लेलिस्ट इम्पोर्ट करें|Import Playlist
Your Recap|आपका रीकैप|Your Recap
Week · Month · Year|हफ़्ता · महीना · साल|Week · Month · Year
Songs, artists, lyrics|गाने, कलाकार, बोल|Songs, artists, lyrics
Search YouTube instead|YouTube पर खोजें|Search YouTube instead
Not the version you wanted?|यह वर्ज़न नहीं चाहिए?|Not the version you wanted?
Playing Next|आगे बजेगा|Playing Next
Up Next|आगे|Up Next
Autoplay on|ऑटोप्ले चालू|Autoplay on
Nothing up next — similar songs get added automatically.|आगे कुछ नहीं — मिलते-जुलते गाने अपने आप जुड़ेंगे।|Nothing up next — similar songs get added automatically.
Play Next|अगला चलाएँ|Play Next
Play Last|आख़िर में चलाएँ|Play Last
Add to Playlist…|प्लेलिस्ट में जोड़ें…|Add to Playlist…
Add to Playlist|प्लेलिस्ट में जोड़ें|Add to Playlist
Share Song|गाना शेयर करें|Share Song
Download to Telegram|टेलीग्राम पर डाउनलोड करें|Download to Telegram
Remove from Telegram|टेलीग्राम से हटाएँ|Remove from Telegram
Remove from Playlist|प्लेलिस्ट से हटाएँ|Remove from Playlist
Remove from Recently Played|हाल ही में सुने से हटाएँ|Remove from Recently Played
Remove from Queue|क्यू से हटाएँ|Remove from Queue
Move to Top|सबसे ऊपर करें|Move to Top
Sending to Telegram…|टेलीग्राम पर भेज रहे हैं…|Sending to Telegram…
Download to phone|फ़ोन में डाउनलोड करें|Download to phone
Download to phone (offline)|फ़ोन में डाउनलोड (ऑफ़लाइन)|Download to phone (offline)
Remove from phone|फ़ोन से हटाएँ|Remove from phone
Download All to phone|सब फ़ोन में डाउनलोड करें|Download All to phone
Download All to Telegram|सब टेलीग्राम पर डाउनलोड करें|Download All to Telegram
Downloaded|डाउनलोड किए गए|Downloaded
Downloaded songs|डाउनलोड किए गाने|Downloaded songs
Downloading…|डाउनलोड हो रहा है…|Downloading…
Downloading to phone…|फ़ोन में डाउनलोड हो रहा है…|Downloading to phone…
Delete Playlist|प्लेलिस्ट हटाएँ|Delete Playlist
Rename|नाम बदलें|Rename
Open Playlist|प्लेलिस्ट खोलें|Open Playlist
Add to Library|लाइब्रेरी में जोड़ें|Add to Library
Added to queue|क्यू में जोड़ा|Added to queue
Playing next|अगला बजेगा|Playing next
Removed|हटा दिया|Removed
Link copied|लिंक कॉपी हुआ|Link copied
Added to Liked Songs ♥|पसंदीदा गानों में जोड़ा ♥|Added to Liked Songs ♥
Removed from Liked Songs|पसंदीदा गानों से हटाया|Removed from Liked Songs
Loading…|लोड हो रहा है…|Loading…
Finding song…|गाना ढूँढ रहे हैं…|Finding song…
Tap play to start|शुरू करने के लिए प्ले दबाएँ|Tap play to start
Trying another quality…|दूसरी क्वालिटी आज़मा रहे हैं…|Trying another quality…
This song couldn't play|यह गाना नहीं चल सका|This song couldn't play
This song can't play right now — skipping|यह गाना अभी नहीं चल रहा — अगला चला रहे हैं|This song can't play right now — skipping
Not on the main source — trying YouTube…|मुख्य स्रोत पर नहीं — YouTube आज़मा रहे हैं…|Not on the main source — trying YouTube…
Playing via YouTube player — keep the app open for this one|YouTube प्लेयर से चल रहा है — इसके लिए ऐप खुला रखें|Playing via YouTube player — keep the app open for this one
You're offline|आप ऑफ़लाइन हैं|You're offline
You're offline.|आप ऑफ़लाइन हैं।|You're offline.
You're offline — Dhun needs internet|आप ऑफ़लाइन हैं — Dhun को इंटरनेट चाहिए|You're offline — Dhun needs internet
Dhun needs internet to play. Your downloaded songs are safe in Telegram.|Dhun चलाने के लिए इंटरनेट चाहिए। आपके डाउनलोड किए गाने टेलीग्राम में सुरक्षित हैं।|Dhun needs internet to play. Your downloaded songs are safe in Telegram.
Your downloaded songs still play.|आपके डाउनलोड किए गाने फिर भी चलेंगे।|Your downloaded songs still play.
Open Downloaded ›|डाउनलोड किए खोलें ›|Open Downloaded ›
Check your connection and try again.|कनेक्शन देखकर फिर कोशिश करें।|Check your connection and try again.
Streaming quality|स्ट्रीमिंग क्वालिटी|Streaming quality
On Wi‑Fi|वाई-फ़ाई पर|On Wi‑Fi
On mobile data|मोबाइल डेटा पर|On mobile data
Data saver mode|डेटा सेवर मोड|Data saver mode
Data saver|डेटा सेवर|Data saver
Use the mobile data quality right now|अभी मोबाइल डेटा वाली क्वालिटी इस्तेमाल करें|Use the mobile data quality right now
Playing now at:|अभी चल रहा है:|Playing now at:
Download quality|डाउनलोड क्वालिटी|Download quality
Equalizer|इक्वलाइज़र|Equalizer
Reset to Flat|फ़्लैट पर रीसेट करें|Reset to Flat
Custom|कस्टम|Custom
Off|बंद|Off
AutoMix off|ऑटोमिक्स बंद|AutoMix off
AutoMix on 🎚️|ऑटोमिक्स चालू 🎚️|AutoMix on 🎚️
AutoMix 🎚️|ऑटोमिक्स 🎚️|AutoMix 🎚️
Gaane ek dusre me mix hote hain, Apple Music jaise. Kitna mix, Dhun har gaane ke hisaab se khud decide karta hai|गाने एक-दूसरे में मिक्स होते हैं, Apple Music जैसे। कितना मिक्स, Dhun हर गाने के हिसाब से ख़ुद तय करता है|Songs blend into each other, like Apple Music. Dhun decides how much to mix for every song
iPhone browser me AutoMix nahi chal sakta (Safari volume change nahi karne deta) — gaane normal tarike se badlenge.|iPhone ब्राउज़र में ऑटोमिक्स नहीं चल सकता (Safari वॉल्यूम बदलने नहीं देता) — गाने सामान्य तरीक़े से बदलेंगे।|AutoMix can't run in the iPhone browser (Safari doesn't allow volume changes) — songs will change normally.
Listen Together me AutoMix band rehta hai, taaki sabka gaana ek saath chale.|लिसन टुगेदर में ऑटोमिक्स बंद रहता है, ताकि सबका गाना एक साथ चले।|AutoMix stays off in Listen Together, so everyone's song stays in sync.
Connect Telegram|टेलीग्राम जोड़ें|Connect Telegram
Sign in with Telegram|टेलीग्राम से साइन इन करें|Sign in with Telegram
Signed in with Telegram ✅|टेलीग्राम से साइन इन ✅|Signed in with Telegram ✅
Not signed in|साइन इन नहीं|Not signed in
Log out|लॉग आउट|Log out
Sync now|अभी सिंक करें|Sync now
Synced ✅|सिंक हो गया ✅|Synced ✅
Couldn't sync, check internet|सिंक नहीं हुआ, इंटरनेट देखें|Couldn't sync, check internet
Connected|जुड़ा हुआ|Connected
Save your likes & playlists to your own account, get them back on any phone|अपनी पसंद और प्लेलिस्ट अपने अकाउंट में सेव करें, किसी भी फ़ोन पर वापस पाएँ|Save your likes & playlists to your own account, get them back on any phone
Until you connect, everything stays only on this phone.|जोड़ने तक सब कुछ सिर्फ़ इसी फ़ोन पर रहेगा।|Until you connect, everything stays only on this phone.
Open Telegram|टेलीग्राम खोलें|Open Telegram
Open in Telegram|टेलीग्राम में खोलें|Open in Telegram
Created with|बनाया गया|Created with
Support &amp; Love|सपोर्ट और प्यार|Support & Love
Support & Love|सपोर्ट और प्यार|Support & Love
Contact us|संपर्क करें|Contact us
Deals channel|डील्स चैनल|Deals channel
Join Deals channel|डील्स चैनल जॉइन करें|Join Deals channel
Join Deals channel 🛍️|डील्स चैनल जॉइन करें 🛍️|Join Deals channel 🛍️
Daily deals|रोज़ की डील्स|Daily deals
Best shopping deals, daily · on Telegram|सबसे अच्छी शॉपिंग डील्स, रोज़ · टेलीग्राम पर|Best shopping deals, daily · on Telegram
Install app|ऐप इंस्टॉल करें|Install app
Add to Home Screen|होम स्क्रीन पर जोड़ें|Add to Home Screen
Make it an app:|इसे ऐप बनाएँ:|Make it an app:
Listen Together|साथ में सुनें|Listen Together
Start Listen Together|साथ में सुनना शुरू करें|Start Listen Together
Listen Together chat|साथ में सुनें — चैट|Listen Together chat
Listen Together live 🎧|साथ में सुनें लाइव 🎧|Listen Together live 🎧
Stop Listen Together (sabke liye)|साथ में सुनना बंद करें (सबके लिए)|Stop Listen Together (for everyone)
Leave (sirf main)|छोड़ें (सिर्फ़ मैं)|Leave (just me)
Sirf main nikalun (Leave)|सिर्फ़ मैं निकलूँ|Just me (Leave)
Haan, sabke liye band karo|हाँ, सबके लिए बंद करें|Yes, stop for everyone
Listen Together band karein?|साथ में सुनना बंद करें?|Stop Listen Together?
Join karo 🎧|जॉइन करें 🎧|Join 🎧
Join|जॉइन|Join
Start|शुरू|Start
Send|भेजें|Send
Chat|चैट|Chat
💬 Chat|💬 चैट|💬 Chat
Close chat|चैट बंद करें|Close chat
Copy link|लिंक कॉपी करें|Copy link
Session code|सेशन कोड|Session code
Aapka naam|आपका नाम|Your name
Naam likho|नाम लिखें|Type your name
Pehle apna naam likho|पहले अपना नाम लिखें|Type your name first
Message likho…|मैसेज लिखें…|Type a message…
Message nahi gaya, dobara bhejo|मैसेज नहीं गया, फिर भेजें|Message not sent, send again
Abhi koi message nahi. Kuch likho — sab ko dikhega 👋|अभी कोई मैसेज नहीं। कुछ लिखें — सबको दिखेगा 👋|No messages yet. Write something — everyone will see it 👋
Dost ko ye code ya link bhejo|दोस्त को यह कोड या लिंक भेजें|Send this code or link to a friend
ya code se join karo|या कोड से जॉइन करें|or join with a code
Sun rahe hain|सुन रहे हैं|Listening
Sab koi gaana badal, pause, aage-peeche kar sakta hai|कोई भी गाना बदल, रोक, आगे-पीछे कर सकता है|Anyone can change, pause or skip the song
Dosto ke saath ek hi gaana, ek hi time pe — kahin bhi ho, koi bhi phone ho. Sab gaana badal / pause kar sakte hain.|दोस्तों के साथ एक ही गाना, एक ही समय पर — कहीं भी हों, कोई भी फ़ोन हो। सब गाना बदल / रोक सकते हैं।|The same song at the same moment with friends — anywhere, any phone. Everyone can change / pause it.
Sheet band kar do to bhi chalta rahega|शीट बंद करने पर भी चलता रहेगा|Keeps going even if you close this sheet
Ye Listen Together session khatam ho gaya|यह साथ में सुनने का सेशन ख़त्म हो गया|This Listen Together session has ended
Session start nahi hua, internet check karo|सेशन शुरू नहीं हुआ, इंटरनेट देखें|Couldn't start the session, check your internet
Listen Together: internet slow hai…|साथ में सुनें: इंटरनेट धीमा है…|Listen Together: internet is slow…
Listen Together: connection slow, retry ho raha hai…|साथ में सुनें: कनेक्शन धीमा, फिर कोशिश हो रही है…|Listen Together: connection slow, retrying…
Listen Together se nikal gaye — gaana aapke phone pe chalta rahega|साथ में सुनने से निकल गए — गाना आपके फ़ोन पर चलता रहेगा|You left Listen Together — the song keeps playing on your phone
Listen Together band kar diya (sabke liye) — gaana aapke phone pe chalta rahega|साथ में सुनना बंद (सबके लिए) — गाना आपके फ़ोन पर चलता रहेगा|Listen Together stopped (for everyone) — the song keeps playing on your phone
Sabki queue shuffle ho gayi|सबकी क्यू शफ़ल हो गई|Everyone's queue was shuffled
Sabki queue me add ho gaya 🎧|सबकी क्यू में जुड़ गया 🎧|Added to everyone's queue 🎧
Sabke liye next me laga diya 🎧|सबके लिए अगला लगा दिया 🎧|Playing next for everyone 🎧
Queue khali hai — koi gaana chalao|क्यू ख़ाली है — कोई गाना चलाएँ|Queue is empty — play a song
Station nahi mila, internet check karo|स्टेशन नहीं मिला, इंटरनेट देखें|Couldn't find a station, check your internet
📻 Radio shuru karo|📻 रेडियो शुरू करें|📻 Start radio
📻 Radio shuru ho raha hai…|📻 रेडियो शुरू हो रहा है…|📻 Starting radio…
Album dekho|एल्बम देखें|View album
Artist dekho:|कलाकार देखें:|View artist:
Kis artist ka page kholna hai?|किस कलाकार का पेज खोलना है?|Which artist's page?
Sab chalao|सब चलाएँ|Play all
Gaane abhi nahi mil paaye 😕|गाने अभी नहीं मिल पाए 😕|Couldn't load songs right now 😕
Internet check karke dobara try karo.|इंटरनेट देखकर फिर कोशिश करें।|Check your internet and try again.
Internet nahi hai, check karke dobara try karo.|इंटरनेट नहीं है, देखकर फिर कोशिश करें।|No internet, check and try again.
Dobara try karo|फिर कोशिश करें|Try again
Try again|फिर कोशिश करें|Try again
🔥 Top Charts|🔥 टॉप चार्ट्स|🔥 Top Charts
😊 Mood Mixes|😊 मूड मिक्स|😊 Mood Mixes
Top 50|टॉप 50|Top 50
Aaj ke hits|आज के हिट्स|Today's hits
😴 Sleep timer|😴 स्लीप टाइमर|😴 Sleep timer
Sleep timer|स्लीप टाइमर|Sleep timer
Sleep timer band|स्लीप टाइमर बंद|Sleep timer off
Timer band karo|टाइमर बंद करें|Turn off timer
Gaana khatam hone pe|गाना ख़त्म होने पर|End of song
😴 Ye gaana khatam hote hi music band|😴 यह गाना ख़त्म होते ही संगीत बंद|😴 Music stops when this song ends
😴 Sleep timer: music band. Good night!|😴 स्लीप टाइमर: संगीत बंद। शुभ रात्रि!|😴 Sleep timer: music stopped. Good night!
😴 Gaana khatam — music band. Good night!|😴 गाना ख़त्म — संगीत बंद। शुभ रात्रि!|😴 Song over — music stopped. Good night!
😴 Sleep timer: Listen Together se nikal ke music band kiya|😴 स्लीप टाइमर: साथ में सुनने से निकलकर संगीत बंद किया|😴 Sleep timer: left Listen Together and stopped the music
🎤 Lyrics ke liye photo pe tap karo|🎤 बोल देखने के लिए फ़ोटो पर टैप करें|🎤 Tap the photo for lyrics
🎤 Lyrics|🎤 बोल|🎤 Lyrics
Lyrics la raha hoon…|बोल ला रहे हैं…|Loading lyrics…
Lyrics nahi mile 😕|बोल नहीं मिले 😕|No lyrics found 😕
Pehle koi gaana chalao|पहले कोई गाना चलाएँ|Play a song first
Lyrics dikhao|बोल दिखाएँ|Show lyrics
Photo dikhao|फ़ोटो दिखाएँ|Show photo
Abhi recap khaali hai|अभी रीकैप ख़ाली है|Your recap is empty for now
Most-played day|सबसे ज़्यादा सुना गया दिन|Most-played day
Top Songs|टॉप गाने|Top Songs
Top Artists|टॉप कलाकार|Top Artists
Top language|टॉप भाषा|Top language
minutes listened|मिनट सुने|minutes listened
new discoveries|नई खोजें|new discoveries
Share my Recap|मेरा रीकैप शेयर करें|Share my Recap
Recap image saved 📸|रीकैप फ़ोटो सेव हुई 📸|Recap image saved 📸
Your Week in Dhun 🎧|Dhun में आपका हफ़्ता 🎧|Your Week in Dhun 🎧
Import|इम्पोर्ट|Import
Paste|पेस्ट|Paste
Aur import karo|और इम्पोर्ट करें|Import more
Spotify ya Apple Music se|Spotify, Apple Music या YouTube से|From Spotify, Apple Music or YouTube
Pehle playlist ka link paste karo|पहले प्लेलिस्ट का लिंक पेस्ट करें|Paste the playlist link first
Paste nahi hua, link khud paste karo|पेस्ट नहीं हुआ, लिंक ख़ुद पेस्ट करें|Couldn't paste, paste the link yourself
Playlist khol rahe hain…|प्लेलिस्ट खोल रहे हैं…|Opening playlist…
Abhi playlist load nahi ho payi, thodi der me try karo.|अभी प्लेलिस्ट लोड नहीं हो पाई, थोड़ी देर में कोशिश करें।|Couldn't load the playlist, try again in a bit.
For You refresh ho raha hai…|आपके लिए रिफ़्रेश हो रहा है…|Refreshing For You…
Refresh|रिफ़्रेश|Refresh
Abhi chalao|अभी चलाएँ|Play now
Next me lagao|अगला लगाएँ|Play next
Queue se hatao|क्यू से हटाएँ|Remove from queue
Mix|मिक्स|Mix
Check for updates|अपडेट देखें|Check for updates
Checking for updates…|अपडेट देख रहे हैं…|Checking for updates…
Already up to date ✅|पहले से अपडेटेड ✅|Already up to date ✅
Naya update available 🎉|नया अपडेट उपलब्ध 🎉|New update available 🎉
Update now|अभी अपडेट करें|Update now
Update|अपडेट|Update
Baad me|बाद में|Later
Couldn't check for updates, try later|अपडेट नहीं देख पाए, बाद में कोशिश करें|Couldn't check for updates, try later
About|जानकारी|About
Settings kholo|सेटिंग्स खोलें|Open Settings
Delete all phone downloads|फ़ोन के सारे डाउनलोड हटाएँ|Delete all phone downloads
All phone downloads deleted|फ़ोन के सारे डाउनलोड हटा दिए|All phone downloads deleted
Removed from phone|फ़ोन से हटाया|Removed from phone
Already on your phone ✓|पहले से फ़ोन में है ✓|Already on your phone ✓
All already on your phone ✓|सब पहले से फ़ोन में हैं ✓|All already on your phone ✓
Already in your Telegram ✓|पहले से टेलीग्राम में है ✓|Already in your Telegram ✓
All already in your Telegram ✓|सब पहले से टेलीग्राम में हैं ✓|All already in your Telegram ✓
In your Telegram ✓|टेलीग्राम में है ✓|In your Telegram ✓
Telegram pe bhej diya ✅|टेलीग्राम पर भेज दिया ✅|Sent to Telegram ✅
Couldn't reach the server, try again|सर्वर से संपर्क नहीं हुआ, फिर कोशिश करें|Couldn't reach the server, try again
Couldn't remove, check internet|हटा नहीं पाए, इंटरनेट देखें|Couldn't remove, check internet
Logged out. Your library is safe in your account|लॉग आउट हो गए। आपकी लाइब्रेरी अकाउंट में सुरक्षित है|Logged out. Your library is safe in your account
Your library is back ✅ (likes, playlists, history)|आपकी लाइब्रेरी वापस आ गई ✅ (पसंद, प्लेलिस्ट, इतिहास)|Your library is back ✅ (likes, playlists, history)
Offline, will sync later|ऑफ़लाइन, बाद में सिंक होगा|Offline, will sync later
Saving…|सेव हो रहा है…|Saving…
Share…|शेयर…|Share…
This one is from YouTube, it can't be downloaded|यह YouTube से है, डाउनलोड नहीं हो सकता|This one is from YouTube, it can't be downloaded
Telegram copy didn't load, playing from JioSaavn…|टेलीग्राम कॉपी लोड नहीं हुई, JioSaavn से चला रहे हैं…|Telegram copy didn't load, playing from JioSaavn…
No songs yet. Tap “···” on any song and choose Add to Playlist.|अभी कोई गाना नहीं। किसी भी गाने पर “···” दबाएँ और प्लेलिस्ट में जोड़ें चुनें।|No songs yet. Tap “···” on any song and choose Add to Playlist.
abhi chalaya|अभी चलाया|just played
shuffle me|शफ़ल में|on shuffle
chal rahe hain|चल रहे हैं|playing
Good Morning ☀️|सुप्रभात ☀️|Good Morning ☀️
Good Afternoon 🌤️|नमस्ते 🌤️|Good Afternoon 🌤️
Good Evening 🌆|शुभ संध्या 🌆|Good Evening 🌆
Good Night 🌙|शुभ रात्रि 🌙|Good Night 🌙
Aaj kya sunoge? 🎧|आज क्या सुनेंगे? 🎧|What will you listen to today? 🎧
Chai ke saath kuch mast sa? ☕|चाय के साथ कुछ बढ़िया सा? ☕|Something nice with your chai? ☕
Din ki shuruaat ek acche gaane se 🎶|दिन की शुरुआत एक अच्छे गाने से 🎶|Start the day with a great song 🎶
Fresh mood, fresh music ✨|ताज़ा मूड, ताज़ा संगीत ✨|Fresh mood, fresh music ✨
Chalo kuch mast bajate hain 🎶|चलो कुछ बढ़िया बजाते हैं 🎶|Let's play something great 🎶
Thoda break, thoda music 🎵|थोड़ा ब्रेक, थोड़ा संगीत 🎵|A little break, a little music 🎵
Aaj ka vibe kya hai? 💫|आज का मूड क्या है? 💫|What's today's vibe? 💫
Shaam ho gayi, music on karo 🌇|शाम हो गई, संगीत चालू करें 🌇|It's evening, turn the music on 🌇
Thoda music, thoda sukoon 🎵|थोड़ा संगीत, थोड़ा सुकून 🎵|A little music, a little peace 🎵
Sone se pehle kuch soft sa? 🌙|सोने से पहले कुछ धीमा सा? 🌙|Something soft before sleep? 🌙
Raat, headphones aur aapke gaane 🎧|रात, हेडफ़ोन और आपके गाने 🎧|Night, headphones and your songs 🎧
🌐 Language|🌐 भाषा|🌐 Language
App ki bhasha|ऐप की भाषा|App language
Bhasha badal di ✅|भाषा बदल दी ✅|Language changed ✅
ℹ️ Song info|ℹ️ गाने की जानकारी|ℹ️ Song info
Song info|गाने की जानकारी|Song info
Singer|गायक|Singer
Singers|गायक|Singers
Music|संगीत|Music
Lyricist|गीतकार|Lyricist
Lyrics by|गीतकार|Lyrics by
Starring|कलाकार|Starring
Album|एल्बम|Album
Label|लेबल|Label
Release|रिलीज़|Release
Language|भाषा|Language
Duration|अवधि|Duration
Plays|प्ले|Plays
Info la raha hoon…|जानकारी ला रहे हैं…|Loading info…
Info nahi mili 😕|जानकारी नहीं मिली 😕|Couldn't get the info 😕
⭐ Follow|⭐ फ़ॉलो करें|⭐ Follow
✓ Following|✓ फ़ॉलो कर रहे हैं|✓ Following
⭐ Following|⭐ फ़ॉलो किए कलाकार|⭐ Following
Following|फ़ॉलो किए कलाकार|Following
⭐ Naye gaane — aapke artists|⭐ नए गाने — आपके कलाकार|⭐ New from artists you follow
Abhi kisi artist ko follow nahi kiya. Artist page pe ⭐ Follow dabao — unka naya gaana aate hi bataenge.|अभी किसी कलाकार को फ़ॉलो नहीं किया। कलाकार पेज पर ⭐ फ़ॉलो दबाएँ — उनका नया गाना आते ही बताएँगे।|You don't follow any artists yet. Tap ⭐ Follow on an artist page — we'll tell you when they release something new.
Naya gaana aate hi Telegram bot pe message aayega 🔔|नया गाना आते ही टेलीग्राम बॉट पर मैसेज आएगा 🔔|You'll get a Telegram bot message when they release a new song 🔔
Telegram se sign in karo to naye gaane ka message bot pe bhi aayega|टेलीग्राम से साइन इन करें तो नए गाने का मैसेज बॉट पर भी आएगा|Sign in with Telegram to also get new-song messages from the bot
Unfollow|अनफ़ॉलो|Unfollow
📸 Share card|📸 शेयर कार्ड|📸 Share card
Share card|शेयर कार्ड|Share card
Card bana raha hoon…|कार्ड बना रहे हैं…|Making the card…
Share karo|शेयर करें|Share
Save karo|सेव करें|Save
Card save ho gaya 📸|कार्ड सेव हो गया 📸|Card saved 📸
Lyric line ke saath|बोल की लाइन के साथ|With lyric line
Line hatao|लाइन हटाएँ|Remove line
Card nahi ban paya 😕|कार्ड नहीं बन पाया 😕|Couldn't make the card 😕
⏩ Speed|⏩ स्पीड|⏩ Speed
Playback speed|प्लेबैक स्पीड|Playback speed
Awaaz ki pitch same rahegi|आवाज़ की पिच वही रहेगी|The voice pitch stays the same
Listen Together me speed 1× rehti hai|साथ में सुनने में स्पीड 1× रहती है|Speed stays 1× in Listen Together
🔊 Bass Boost|🔊 बेस बूस्ट|🔊 Bass Boost
Bass Boost on 🔊|बेस बूस्ट चालू 🔊|Bass Boost on 🔊
Bass Boost off|बेस बूस्ट बंद|Bass Boost off
Bass Boost on — AutoMix tab tak band rahega (EQ ke saath mix nahi hota)|बेस बूस्ट चालू — तब तक ऑटोमिक्स बंद रहेगा (EQ के साथ मिक्स नहीं होता)|Bass Boost on — AutoMix pauses while it's on (no mixing with EQ)
Clear queue|क्यू साफ़ करें|Clear queue
Queue saaf ✅|क्यू साफ़ ✅|Queue cleared ✅
Hata diya|हटा दिया|Removed
Wapas lao|वापस लाएँ|Undo
Bolo… gaane ka naam|बोलिए… गाने का नाम|Speak… the song name
Sun raha hoon…|सुन रहे हैं…|Listening…
Awaaz samajh nahi aayi, dobara bolo|आवाज़ समझ नहीं आई, फिर बोलें|Didn't catch that, try again
Voice search|आवाज़ से खोजें|Voice search
Pehchan raha hoon…|पहचान रहे हैं…|Identifying…
Remove|हटाएँ|Remove
Clear all|सब साफ़ करें|Clear all
Naya gaana|नया गाना|New song
Telegram se sign in karo|टेलीग्राम से साइन इन करें|Sign in with Telegram
open your browser menu and choose|अपने ब्राउज़र का मेन्यू खोलें और चुनें|open your browser menu and choose
. It opens full-screen, no ads, keeps playing when you lock your phone.|। यह फ़ुल-स्क्रीन खुलता है, कोई विज्ञापन नहीं, फ़ोन लॉक होने पर भी चलता है।|. It opens full-screen, no ads, keeps playing when you lock your phone.
Gaane suno, aapka weekly recap yahan banega|गाने सुनें, आपका साप्ताहिक रीकैप यहाँ बनेगा|Listen to songs, your weekly recap will appear here
Trending Now|अभी ट्रेंडिंग|Trending Now
Trending Bollywood|ट्रेंडिंग बॉलीवुड|Trending Bollywood
Romantic Hindi|रोमांटिक हिंदी|Romantic Hindi
Punjabi Hits|पंजाबी हिट्स|Punjabi Hits
Lofi & Chill|लो-फ़ाई और चिल|Lofi & Chill
90s Bollywood|90 के दशक का बॉलीवुड|90s Bollywood
Devotional|भक्ति|Devotional
Global Hits|ग्लोबल हिट्स|Global Hits
Connect|जोड़ें|Connect
Not connected|जुड़ा नहीं|Not connected
Not connected · tap to connect|जुड़ा नहीं · जोड़ने के लिए टैप करें|Not connected · tap to connect
Dosto ke saath ek saath suno|दोस्तों के साथ एक साथ सुनें|Listen together with friends
High|हाई|High
Normal|नॉर्मल|Normal
Lowest|सबसे कम|Lowest
Connect Telegram to get your own account: likes, playlists, recently played and downloads are saved to it and come back on any phone.|अपना अकाउंट पाने के लिए टेलीग्राम जोड़ें: पसंद, प्लेलिस्ट, हाल ही में सुने और डाउनलोड उसमें सेव होंगे और किसी भी फ़ोन पर वापस मिलेंगे।|Connect Telegram to get your own account: likes, playlists, recently played and downloads are saved to it and come back on any phone.
iPhone doesn't tell websites if you're on Wi‑Fi or mobile data, so|iPhone वेबसाइटों को नहीं बताता कि आप वाई-फ़ाई पर हैं या मोबाइल डेटा पर, इसलिए|iPhone doesn't tell websites if you're on Wi‑Fi or mobile data, so
turn on Data saver when you leave Wi‑Fi|वाई-फ़ाई से बाहर जाते ही डेटा सेवर चालू करें|turn on Data saver when you leave Wi‑Fi
. Quick switch: tap the quality badge under the progress bar on the Now Playing screen.|। जल्दी बदलने के लिए: अभी चल रहा स्क्रीन पर प्रोग्रेस बार के नीचे क्वालिटी बैज दबाएँ।|. Quick switch: tap the quality badge under the progress bar on the Now Playing screen.
AutoMix|ऑटोमिक्स|AutoMix
⚠️ On iPhone, the equalizer can make music stop when you lock the screen or switch apps. Keep it|⚠️ iPhone पर, स्क्रीन लॉक करने या ऐप बदलने पर इक्वलाइज़र से संगीत रुक सकता है। बैकग्राउंड में सुनने के लिए इसे|⚠️ On iPhone, the equalizer can make music stop when you lock the screen or switch apps. Keep it
off|बंद रखें|off
for background listening.|।|for background listening.
Flat|फ़्लैट|Flat
Vocal|वोकल|Vocal
Party|पार्टी|Party
Soft|सॉफ़्ट|Soft
Wi‑Fi|वाई-फ़ाई|Wi‑Fi
mobile data|मोबाइल डेटा|mobile data
Your browser says you're on|आपका ब्राउज़र बताता है कि आप|Your browser says you're on
, so quality switches automatically.|पर हैं, इसलिए क्वालिटी अपने आप बदलती है।|, so quality switches automatically.
Install Dhun on your iPhone|Dhun को अपने iPhone पर इंस्टॉल करें|Install Dhun on your iPhone
Install Dhun|Dhun इंस्टॉल करें|Install Dhun
Podcasts|पॉडकास्ट|Podcasts
🎙️ Podcasts|🎙️ पॉडकास्ट|🎙️ Podcasts
Kahaniyan, comedy, gyaan — sab free|कहानियाँ, कॉमेडी, ज्ञान — सब मुफ़्त|Stories, comedy, knowledge — all free
Kahaniyan, comedy, gyaan|कहानियाँ, कॉमेडी, ज्ञान|Stories, comedy, knowledge
Podcast dhoondo…|पॉडकास्ट खोजें…|Search podcasts…
Continue listening|सुनना जारी रखें|Continue listening
Aapke podcasts|आपके पॉडकास्ट|Your podcasts
Categories|श्रेणियाँ|Categories
Kuch nahi mila 😕|कुछ नहीं मिला 😕|Nothing found 😕
Load nahi hua — internet check karo|लोड नहीं हुआ — इंटरनेट देखें|Couldn't load — check your internet
La raha hoon…|ला रहे हैं…|Loading…
＋ Follow|＋ फ़ॉलो करें|＋ Follow
Follow kar liya 🎙️|फ़ॉलो कर लिया 🎙️|Following 🎙️
Unfollow kar diya|अनफ़ॉलो कर दिया|Unfollowed
Latest episode|नया एपिसोड|Latest episode
Resume|जारी रखें|Resume
Episodes|एपिसोड|Episodes
Aur episodes|और एपिसोड|More episodes
✓ Played|✓ सुन लिया|✓ Played
aur padho|और पढ़ें|read more
kam dikhao|कम दिखाएँ|show less
Is episode ke notes nahi hain|इस एपिसोड के नोट्स नहीं हैं|This episode has no notes
🎙️ Episode notes|🎙️ एपिसोड नोट्स|🎙️ Episode notes
Listen Together me podcast nahi chalta — pehle session band karo|साथ में सुनने में पॉडकास्ट नहीं चलता — पहले सेशन बंद करें|Podcasts don't play in Listen Together — stop the session first
Episode nahi chal paya 😕 thodi der baad try karo|एपिसोड नहीं चल पाया 😕 थोड़ी देर बाद कोशिश करें|Episode couldn't play 😕 try again in a bit
🎙️ Show kholo|🎙️ शो खोलें|🎙️ Open show
✓ Played mark karo|✓ सुना हुआ मार्क करें|✓ Mark as played
↺ Unplayed mark karo|↺ बिना सुना मार्क करें|↺ Mark as unplayed
Podcast episodes Liked Songs me nahi jaate|पॉडकास्ट एपिसोड पसंदीदा गानों में नहीं जाते|Podcast episodes don't go into Liked Songs
Podcast episodes Telegram pe download nahi hote|पॉडकास्ट एपिसोड टेलीग्राम पर डाउनलोड नहीं होते|Podcast episodes can't be downloaded to Telegram
Episode khatam ✓|एपिसोड ख़त्म ✓|Episode finished ✓
Iske baad koi episode nahi — queue khatam pe ruk jayega|इसके बाद कोई एपिसोड नहीं — क्यू ख़त्म होने पर रुक जाएगा|No episode after this — playback stops at the end
Aaj|आज|Today
Kal|कल|Yesterday
tap the Share button|Safari में शेयर बटन|tap the Share button
in Safari, then|दबाएँ, फिर|in Safari, then`;

I18N_TABLE.split("\n").forEach(l => { const a = l.split("|"); if (a.length === 3) I18N.set(a[0].trim(), [a[1].trim(), a[2].trim() || a[0].trim()]); });
const GREET_HI = { Morning: "सुप्रभात", Afternoon: "नमस्ते", Evening: "शुभ संध्या", Night: "शुभ रात्रि" };
const I18N_RX = [ // [pattern, hindi, english]  (strings with numbers / names inside)
  [/^Good (Morning|Afternoon|Evening|Night), (.+) (\S+)$/u, (m, a, n, e) => `${GREET_HI[a]}, ${n} ${e}`, null],
  [/^(\d+) gaane$/, "$1 गाने", "$1 songs"],
  [/^(\d+) episodes?$/, "$1 एपिसोड", null],
  [/^(\d+) din pehle$/, "$1 दिन पहले", "$1 days ago"],
  [/^“(.+)” ke results$/u, "“$1” के नतीजे", "Results for “$1”"],
  [/^(\d+) follow kiye$/, "$1 फ़ॉलो किए", "$1 followed"],
  [/^(.+) baaki$/u, "$1 बाक़ी", "$1 left"],
  [/^(Wi‑Fi|Data saver) · (\d+) kbps$/u, (m, a, k) => `${a === "Wi‑Fi" ? "वाई-फ़ाई" : "डेटा सेवर"} · ${k} kbps`, null],
  [/^About (\d+) MB for a 4-minute song, stored in Telegram, not on your phone\.$/, "4 मिनट के गाने के लिए लगभग $1 MB, टेलीग्राम में सेव, आपके फ़ोन में नहीं।", null],
  [/^(\d+) songs?$/, "$1 गाने", null],
  [/^(\d+) song(s?) · (.+)$/, "$1 गाने · $3", null],
  [/^(.+) followers$/, "$1 फ़ॉलोअर्स", null],
  [/^(\d+) gaane · (.+)$/, "$1 गाने · $2", "$1 songs · $2"],
  [/^(.+) · (\d+) gaane$/, "$1 · $2 गाने", "$1 · $2 songs"],
  [/^Artist dekho: (.+)$/u, "कलाकार देखें: $1", "View artist: $1"],
  [/^Album dekho: (.+)$/u, "एल्बम देखें: $1", "View album: $1"],
  [/^⏩ Speed: (.+)$/u, "⏩ स्पीड: $1", null],
  [/^🔊 Bass Boost: On$/u, "🔊 बेस बूस्ट: चालू", null],
  [/^🔊 Bass Boost: Off$/u, "🔊 बेस बूस्ट: बंद", null],
  [/^😴 Sleep timer: (\d+) min$/u, "😴 स्लीप टाइमर: $1 मिनट", null],
  [/^(\d+) min baaki$/, "$1 मिनट बाक़ी", "$1 min left"],
  [/^Speed (.+)× ⏩$/u, "स्पीड $1× ⏩", null],
  [/^⭐ (.+) ko follow kiya$/u, "⭐ $1 को फ़ॉलो किया", "⭐ Following $1"],
  [/^(.+) ko unfollow kiya$/u, "$1 को अनफ़ॉलो किया", "Unfollowed $1"],
  [/^(\d+) artists?$/, "$1 कलाकार", null],
  [/^(\d+) gaane hataye$/, "$1 गाने हटाए", "$1 songs removed"],
  [/^“(.+)” queue se hataya$/u, "“$1” क्यू से हटाया", "Removed “$1” from the queue"],
];
function tr(s) {
  if (appLang === "hinglish" || !s) return s;
  const k = s.trim(); if (!k || k.length > 300) return s;
  let out = null; const e = I18N.get(k);
  if (e) out = appLang === "hi" ? e[0] : e[1];
  else for (const r of I18N_RX) { if (r[0].test(k)) { const rep = appLang === "hi" ? r[1] : r[2]; if (rep != null) out = k.replace(r[0], rep); break; } }
  if (out == null || out === k) return s;
  const lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0];
  return lead + out + tail;
}
const trOrig = new WeakMap(), trMine = new WeakMap(), trAttrO = new WeakMap();
const TR_SKIP = "#npTitle,#npArtist,#miniTitle,#miniArtist,.lyrBody,#lyrPanel p,.row .t,.tile .t1,.tile .t2,.shead .t1,.shead .sub,.arHero h1,.dtT,.dealsHome,.djOne,.jamChat .jcList,.jcMsg,script,style,textarea,input,.siVal,.qT,.scPrev,[data-notr]";
function trText(n) {
  const p = n.parentElement; if (!p || p.closest(TR_SKIP)) return;
  let o = trOrig.get(n);
  if (o === undefined || n.data !== trMine.get(n)) { o = n.data; trOrig.set(n, o); }
  const v = tr(o);
  trMine.set(n, v);
  if (v !== n.data) n.data = v;
}
function trAttrs(el) {
  for (const a of ["placeholder", "aria-label", "title"]) {
    if (!el.hasAttribute || !el.hasAttribute(a)) continue;
    let m = trAttrO.get(el); if (!m) { m = {}; trAttrO.set(el, m); }
    const cur = el.getAttribute(a);
    if (m[a] === undefined || cur !== m[a + "$"]) m[a] = cur;
    const v = tr(m[a]); m[a + "$"] = v; if (v !== cur) el.setAttribute(a, v);
  }
}
function trTree(root) {
  if (!root) return;
  if (root.nodeType === 3) return trText(root);
  if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
  if (root.nodeType === 1) { if (root.closest(TR_SKIP) && !root.matches("input,textarea")) return; trAttrs(root); }
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let n; while ((n = w.nextNode())) { if (n.nodeType === 3) trText(n); else trAttrs(n); }
}
let trBusy = false, trEver = appLang !== "hinglish";
const trObs = new MutationObserver(muts => {
  if (trBusy || !trEver) return; trBusy = true;
  try { for (const m of muts) { if (m.type === "characterData") trText(m.target); else if (m.type === "attributes") trAttrs(m.target); else m.addedNodes.forEach(trTree); } } finally { trBusy = false; }
});
trObs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "aria-label", "title"] });
function setLang(l) {
  if (!LANGS.some(x => x[0] === l)) return;
  appLang = l; store.set("lang", l); trEver = true;
  document.documentElement.lang = l === "hi" ? "hi" : "en";
  trBusy = true; try { trTree(document.body); } finally { trBusy = false; }
  try { rerender(); } catch (e) {}
  try { renderQueue(); } catch (e) {}
  try { if (window.__dhunNotifLang) window.__dhunNotifLang(); } catch (e) {} // scheduled notifications nayi bhasha me dobara plan
}
if (appLang !== "hinglish") { document.documentElement.lang = appLang === "hi" ? "hi" : "en"; trBusy = true; try { trTree(document.body); } finally { trBusy = false; } }
const T = s => tr(s); // for strings built in code (alerts, share text)

// ---------- 2) Lyrics, Apple Music style ----------
// Big bold lines; the sung line is bright, slightly larger and fills left→right over its duration (word timing when the LRC has
// <mm:ss.xx> word tags, else spread across the line); other lines dim + softly blurred; spring scroll keeps the line in the upper third;
// instrumental gaps show • • • that fill up until the next line. Only transform / opacity / a CSS variable change per frame.
function lyrBuild(syn) { // -> display items
  const items = [], est = l => Math.max(0.9, Math.min(7, 0.75 + l.x.length * 0.075));
  if (syn.length && syn[0].t > 4) items.push({ dots: 1, t: 0.4, end: syn[0].t, li: 0 });
  syn.forEach((l, i) => {
    const nx = syn[i + 1], nt = nx ? nx.t : l.t + 8;
    if (!l.x || /^[♪♫\s.…-]*$/.test(l.x)) { if (nt - l.t > 2.5) items.push({ dots: 1, t: l.t, end: nt, li: i + 1 < syn.length ? i + 1 : i }); return; }
    const words = l.w && l.w.length ? l.w : null;
    let d = words ? Math.max(0.5, (l.wEnd || words[words.length - 1].t + 0.6) - l.t) : Math.min(nt - l.t, est(l));
    d = Math.max(0.4, Math.min(d, nt - l.t));
    items.push({ x: l.x, t: l.t, end: l.t + d, li: i, w: words });
    if (nx && nt - (l.t + d) > 6) items.push({ dots: 1, t: l.t + d + 0.6, end: nt, li: i + 1 });
  });
  return items;
}
const parseLRCRaw = parseLRC;
parseLRC = function (s) { // keeps v21 output, adds word timings from enhanced LRC (<mm:ss.xx>word)
  const out = [];
  for (const line of String(s || "").split(/\r?\n/)) {
    const tags = [...line.matchAll(/\[(\d{1,3}):(\d{1,2}(?:[.:]\d{1,3})?)\]/g)]; if (!tags.length) continue;
    const body = line.replace(/\[[^\]]*\]/g, "");
    const wt = [...body.matchAll(/<(\d{1,3}):(\d{1,2}(?:[.:]\d{1,3})?)>([^<]*)/g)];
    let x = body.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim(), w = null, wEnd = 0;
    if (wt.length > 1) { w = []; let c = 0; for (const m of wt) { const tt = +m[1] * 60 + parseFloat(m[2].replace(":", ".")), txt = m[3]; if (txt.trim()) { w.push({ t: tt, c, n: txt.trim().length }); } else wEnd = tt; c += txt.replace(/\s+/g, " ").length; } x = wt.map(m => m[3]).join("").replace(/\s+/g, " ").trim(); }
    for (const m of tags) out.push({ t: +m[1] * 60 + parseFloat(m[2].replace(":", ".")), x, w, wEnd });
  }
  return out.sort((a, b) => a.t - b.t);
};
const lyr2 = { items: null, id: null, cur: -2, raf: 0, y: 0, v: 0, target: null, lastT: 0, curEl: null };
const lyrRenderV22 = lyrRender;
lyrRender = function () {
  const p = $("#lyrPanel"); if (!p) return;
  const c = lyrCache.get(lyrFor) || {};
  lyr2.items = null; lyr2.cur = -2; lyr2.curEl = null;
  if (!queue[qi] || c.loading || !c.synced) { lyrRenderV22(); p.classList.toggle("lyrPlainMode", !!c.plain && !c.synced); ltrKick(); return; }
  p.classList.remove("lyrPlainMode");
  const items = lyrBuild(c.synced); lyr2.items = items; lyr2.id = lyrFor;
  p.innerHTML = `<div class="lyrBody synced am"><div class="lyrPad"></div>${items.map((it, k) => it.dots
    ? `<p class="ldots fut" data-li="${it.li}" data-k="${k}" style="--i:${Math.min(k, 14)}"><i></i><i></i><i></i></p>`
    : `<p class="lline fut" data-li="${it.li}" data-k="${k}" style="--i:${Math.min(k, 14)}"><span>${esc(it.x)}</span>${ltrLine(it.li)}</p>`).join("")}<div class="lyrPad end"></div></div>`;
  lyr2.y = p.scrollTop; lyr2.v = 0; lyr2.target = null;
  lyrKick(true); ltrKick();
};
lyrTick = function (force) { lyrKick(force); };
function lyrActive(tm) { const it = lyr2.items; let k = -1; for (let j = 0; j < it.length; j++) { if (it[j].t <= tm) k = j; else break; } return k; }
function lyrKick(force) {
  if (!lyrOpenNow || !lyr2.items) return;
  if (force) lyr2.cur = -2;
  if (!lyr2.raf) { lyr2.lastT = performance.now(); lyr2.raf = requestAnimationFrame(lyrFrame); }
}
function lyrFrame(now) {
  lyr2.raf = 0;
  const p = $("#lyrPanel");
  if (!p || !lyrOpenNow || !lyr2.items || lyr2.id !== lyrFor || !np.classList.contains("open") || document.hidden) return;
  const dt = Math.min(0.05, (now - lyr2.lastT) / 1000); lyr2.lastT = now;
  const rm = reduceMotion();
  const tm = (P.time() || 0) + 0.15, k = lyrActive(tm), it = lyr2.items;
  if (k !== lyr2.cur) {
    const els = p.querySelectorAll(".lyrBody > p");
    lyr2.cur = k; lyr2.curEl = k >= 0 ? els[k] : null;
    for (let j = 0; j < els.length; j++) { const d = j - k, e = els[j]; e.className = (it[j].dots ? "ldots " : "lline ") + (d === 0 ? "cur" : d < 0 ? "past" : "fut") + (Math.abs(d) === 1 ? " d1" : Math.abs(d) === 2 ? " d2" : Math.abs(d) >= 3 ? " d3" : ""); if (d !== 0) e.style.removeProperty("--p"); }
    if (lyr2.curEl) lyr2.target = Math.max(0, lyr2.curEl.offsetTop - p.clientHeight * 0.3);
    else lyr2.target = 0;
    if (rm && Date.now() - lyrUserScroll > 3500) { p.scrollTop = lyr2.target; lyr2.y = lyr2.target; }
  }
  // fill progress of the active line / dots
  if (k >= 0 && lyr2.curEl) {
    const a = it[k]; let pr;
    if (a.w) { const tot = Math.max(1, a.x.length); let c = 0; for (let j = 0; j < a.w.length; j++) { const w = a.w[j], nx = a.w[j + 1], we = nx ? nx.t : a.end; if (tm >= w.t) c = w.c + w.n * Math.min(1, (tm - w.t) / Math.max(0.15, we - w.t)); } pr = c / tot; }
    else pr = (tm - a.t) / Math.max(0.3, a.end - a.t);
    pr = Math.max(0, Math.min(1, pr));
    lyr2.curEl.style.setProperty("--p", pr.toFixed(3));
    if (a.dots) lyr2.curEl.classList.toggle("bye", a.end - tm < 0.7);
  }
  // spring scroll (critically damped) unless the user is scrolling by hand
  if (!rm && lyr2.target != null && Date.now() - lyrUserScroll > 3500) {
    if (Math.abs(p.scrollTop - lyr2.y) > 2) { lyr2.y = p.scrollTop; lyr2.v = 0; } // something else moved it
    const w = 9, x = lyr2.y - lyr2.target; const acc = -w * w * x - 2 * w * lyr2.v; lyr2.v += acc * dt; lyr2.y += lyr2.v * dt;
    if (Math.abs(lyr2.y - lyr2.target) < 0.5 && Math.abs(lyr2.v) < 5) { lyr2.y = lyr2.target; lyr2.v = 0; }
    p.scrollTop = lyr2.y;
  } else lyr2.y = p.scrollTop;
  lyr2.raf = requestAnimationFrame(lyrFrame);
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) lyrKick(true); });
new MutationObserver(() => { if (np.classList.contains("open")) lyrKick(true); }).observe(np, { attributes: true, attributeFilter: ["class"] });
// long-press a lyric line -> share card with that line
(() => {
  const aw = $("#npArtWrap"); if (!aw) return; let lp = null;
  const clear = () => { if (lp) { clearTimeout(lp.t); lp = null; } };
  aw.addEventListener("touchstart", e => { const l = e.target.closest && e.target.closest("#lyrPanel p.lline"); if (!l) return; const p = e.touches[0]; clear(); lp = { x: p.clientX, y: p.clientY, t: setTimeout(() => { lp = null; const sp = l.querySelector("span"); const txt = (sp || l).textContent.trim(); if (txt && queue[qi]) { lyrLongPressed = Date.now(); shareCard(queue[qi], txt); } }, 550) }; }, { passive: true, capture: true });
  aw.addEventListener("touchmove", e => { if (!lp) return; const p = e.touches[0]; if (Math.abs(p.clientX - lp.x) + Math.abs(p.clientY - lp.y) > 10) clear(); }, { passive: true, capture: true });
  aw.addEventListener("touchend", clear, { passive: true, capture: true });
  aw.addEventListener("contextmenu", e => { const l = e.target.closest && e.target.closest("#lyrPanel p.lline"); if (l) e.preventDefault(); });
  aw.addEventListener("click", e => { if (Date.now() - lyrLongPressed < 900) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
})();
var lyrLongPressed = 0;

// ---------- 2b) Lyrics translate: dusri bhasha ke bol apni bhasha me (worker /api/translate — keyless Google proxy). np bar icon: tap = on/off, long-press = language sheet ----------
const TR_ICON = '<svg viewBox="0 0 24 24"><path d="M12.87 15.07l-2.54-2.51.03-.03A17.52 17.52 0 0 0 14.07 6H17V4h-7V2H8v2H1v2h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.35 3.12 5.02l-4.11 4.12L4 18.35 7.75 14.6l2.34 2.33 2.78-7.86zM12.5 9.5L8 21.5h2l1.12-3h4.76L17 21.5h2L14.5 9.5h-2z"/></svg>';
const TR_LANGS = [["hi","हिंदी"],["en","English"],["ur","اردو"],["ta","தமிழ்"],["te","తెలుగు"],["kn","ಕನ್ನಡ"],["ml","മലയാളം"],["bn","বাংলা"],["mr","मराठी"],["gu","ગુજરાતી"],["pa","ਪੰਜਾਬੀ"],["or","ଓଡ଼ିଆ"],["as","অসমীয়া"]];
let ltrOn = false, ltrLang = "hi", ltrBusy = false, ltrFor = "", ltrSheetAt = 0;
const ltrMem = new Map(); // "songKey|lang" -> lines[] ("" = no translation for that line)
try { ltrOn = !!store.get("ltrOn", 0); const sv = store.get("ltrLang", "hi"); if (TR_LANGS.some(L => L[0] === sv)) ltrLang = sv; } catch (e) {}
function ltrSongKey(t) { return t ? (t.id || (t.title + "|" + (t.artist || ""))) : ""; }
function ltrSource(t) { const c = lyrCache.get(t.id) || {}; if (c.synced) return c.synced.map(l => String(l.x || "").trim()); if (c.plain) return String(c.plain).split(/\r?\n/).map(s => s.trim()); return null; }
function ltrLines() { if (!ltrOn) return null; const t = queue[qi]; return t ? (ltrMem.get(ltrSongKey(t) + "|" + ltrLang) || null) : null; }
function ltrLine(li) { const T = ltrLines(); return T && T[li] ? `<small class="ltr">${esc(T[li])}</small>` : ""; }
function ltrSave(key, lines) { ltrMem.set(key, lines); try { store.set("ltr:" + key, { at: Date.now(), lines });
  const ks = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.indexOf("m_ltr:") === 0) ks.push(k); }
  if (ks.length > 40) { ks.sort((a, b) => { try { return ((store.get(b.slice(2), {}) || {}).at || 0) - ((store.get(a.slice(2), {}) || {}).at || 0); } catch (e) { return 0; } }); for (const k of ks.slice(40)) localStorage.removeItem(k); } } catch (e) {} }
async function ltrTranslate(src, tl) {
  const out = new Array(src.length).fill("");
  const idx = []; for (let i = 0; i < src.length; i++) if (src[i] && !/^[♪♫\s.…·-]*$/.test(src[i])) idx.push(i);
  const groups = []; let cur = [], len = 0; // chunk lines so every request URL stays small
  for (const i of idx) { const L = encodeURIComponent(src[i]).length + 1; if (cur.length && len + L > 1300) { groups.push(cur); cur = []; len = 0; } cur.push(i); len += L; }
  if (cur.length) groups.push(cur);
  const one = txt => api("/api/translate?q=" + encodeURIComponent(txt) + "&tl=" + encodeURIComponent(tl)).catch(() => null);
  await Promise.all(groups.map(async g => {
    let d = await one(g.map(i => src[i]).join("\n"));
    let tr = d && d.text ? String(d.text).split(/\r?\n/).map(s => s.trim()) : null;
    if (!tr || tr.length !== g.length) { const per = await Promise.all(g.map(i => one(src[i]))); tr = per.map(x => (x && x.text ? String(x.text).trim() : "")); }
    for (let j = 0; j < g.length; j++) if (tr[j]) out[g[j]] = tr[j];
  }));
  return out;
}
function ltrKick() { // ensure a translation exists for the current song; re-renders the lyrics when it arrives
  const t = queue[qi]; if (!t || !lyrOpenNow || !ltrOn) return;
  const src = ltrSource(t); if (!src || !src.some(x => x)) return;
  const key = ltrSongKey(t) + "|" + ltrLang;
  if (ltrMem.has(key) || ltrFor === key) return;
  let saved = null; try { saved = store.get("ltr:" + key, null); } catch (e) {}
  if (saved && Array.isArray(saved.lines)) { ltrMem.set(key, saved.lines); lyrRender(); return; }
  ltrFor = key; ltrBusy = true; ltrChipSync();
  ltrTranslate(src, ltrLang).then(lines => { if (queue[qi] === t) { ltrSave(key, lines); if (lyrFor === t.id && lyrOpenNow) lyrRender(); } })
    .catch(() => {}).then(() => { ltrBusy = false; if (ltrFor === key) ltrFor = ""; ltrChipSync(); });
}
function ltrChipSync() { const b = $("#npLtr"); if (!b) return; b.classList.toggle("on", ltrOn); b.classList.toggle("busy", !!ltrBusy); const L = TR_LANGS.find(x => x[0] === ltrLang); b.querySelector("i").textContent = ltrOn && L ? L[1] : ""; }
function ltrSheet() {
  ltrSheetAt = Date.now();
  const old = $("#ltrSheet"); if (old) { old.remove(); const s2 = $("#ltrShim"); if (s2) s2.remove(); return; }
  const sh = document.createElement("div"); sh.id = "ltrShim";
  const el = document.createElement("div"); el.id = "ltrSheet"; el.setAttribute("data-notr", "");
  el.innerHTML = `<div class="ltrHead">Lyrics kis language me dikhau?</div><div class="ltrGrid">${TR_LANGS.map(L => `<button type="button" data-ltl="${L[0]}"${L[0] === ltrLang ? ' class="on"' : ""}>${esc(L[1])}</button>`).join("")}</div><button type="button" class="ltrOff" data-ltl="off">Anuvad band karo</button>`;
  sh.addEventListener("click", () => { el.remove(); sh.remove(); });
  el.addEventListener("click", e => { const t = e.target.closest("[data-ltl]"); if (!t) return; e.stopPropagation(); const v = t.dataset.ltl;
    if (v === "off") { ltrOn = false; try { store.set("ltrOn", 0); } catch (err) {} }
    else { ltrOn = true; if (v !== ltrLang) ltrLang = v; try { store.set("ltrOn", 1); store.set("ltrLang", v); } catch (err) {} }
    ltrChipSync(); el.remove(); sh.remove(); lyrRender();
  });
  document.body.appendChild(sh); document.body.appendChild(el);
}
{ const nb = document.querySelector("#np .npBottom"); // icon only visible while lyrics are open (#np.lopen)
  if (nb && !$("#npLtr")) {
    const b = document.createElement("button"); b.id = "npLtr"; b.className = "icon small"; b.setAttribute("aria-label", "Lyrics translate"); b.innerHTML = TR_ICON + "<i></i>";
    const sb = $("#npSleep"); if (sb) nb.insertBefore(b, sb); else nb.appendChild(b);
    b.addEventListener("click", e => { e.stopPropagation(); if (Date.now() - ltrSheetAt < 900) return; ltrOn = !ltrOn; try { store.set("ltrOn", ltrOn ? 1 : 0); } catch (err) {} ltrChipSync(); lyrRender(); });
    let lt = null;
    b.addEventListener("touchstart", e => { e.stopPropagation(); lt = setTimeout(() => { lt = null; ltrSheet(); }, 550); }, { passive: true });
    b.addEventListener("touchend", () => clearTimeout(lt), { passive: true });
    b.addEventListener("touchmove", () => clearTimeout(lt), { passive: true });
    b.addEventListener("contextmenu", e => { e.preventDefault(); ltrSheet(); });
  }
  ltrChipSync();
}

// ---------- 3) AutoMix 2: DJ-style transitions ----------
// Per song (from the cheap 48 kbps copy, decoded at 8 kHz): where the sound really starts / ends, how long the fade-out tail is,
// and the beat grid (tempo by autocorrelation of an onset envelope + beat phase). The blend then starts ON a beat, the next song
// starts on its first beat (leading silence skipped), volumes cross on an equal-power curve and the outgoing song's bass is swept
// out with a high-pass filter (bass swap) when the browser lets us route it (CORS-clean JioSaavn audio, Web Audio running).
// No tempo change (time-stretching both songs is not safe enough on phones). Same exclusions as before.
mixAnalyse = function (t) {
  if (!t || !mixOn()) return null;
  if (mixInfo.has(t.id)) return mixInfo.get(t.id);
  const box = { v: undefined }; mixInfo.set(t.id, box);
  if (mixInfo.size > 40) mixInfo.delete(mixInfo.keys().next().value);
  const src = mixAnaSrc(t); if (!src) { box.v = null; return box; }
  (async () => {
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!OAC) return null;
    const r = await fetch(src); if (!r.ok) return null; const ab = await r.arrayBuffer();
    const ctx = new OAC(1, 1, 8000);
    const buf = await new Promise((res, rej) => { const p = ctx.decodeAudioData(ab, res, rej); if (p && p.then) p.then(res, rej); });
    return mixAnaBuf(buf);
  })().then(v => { box.v = v || null; }, () => { box.v = null; });
  return box;
};
function mixAnaBuf(buf) {
  const sr = buf.sampleRate, L0 = buf.length, nc = buf.numberOfChannels;
  const x = new Float32Array(L0); for (let c = 0; c < nc; c++) { const ch = buf.getChannelData(c); for (let i = 0; i < L0; i++) x[i] += ch[i] / nc; }
  // loudness every 50 ms
  const w = Math.max(1, Math.round(sr * 0.05)), n = Math.floor(L0 / w); if (n < 300) return null;
  const db = new Float32Array(n);
  for (let i = 0; i < n; i++) { let s = 0; for (let k = i * w, e = k + w; k < e; k++) s += x[k] * x[k]; db[i] = 10 * Math.log10(s / w + 1e-12); }
  const ref = Array.from(db).sort((a, b) => a - b)[Math.floor(n * 0.7)], sil = Math.max(ref - 30, -65);
  let h = 0; while (h < n && db[h] < sil) h++;
  let e = n - 1; while (e > h && db[e] < sil) e--;
  const avg = i => { let s = 0, c = 0; for (let k = Math.max(0, i - 19); k <= i; k++) { s += db[k]; c++; } return s / c; };
  let o = e; while (o > h && e - o < 300 && avg(o) < ref - 8) o--;
  // onset envelope (16 ms hop, first difference = transient emphasis)
  const hop = 128, m = Math.floor(L0 / hop), env = new Float32Array(m), fl = new Float32Array(m);
  for (let k = 1; k < m; k++) { let s = 0; for (let i = k * hop, z = i + hop; i < z; i++) { const d = x[i] - x[i - 1]; s += d * d; } env[k] = Math.log(1e-9 + s); }
  for (let k = 2; k < m; k++) { const d = env[k] - env[k - 1]; fl[k] = d > 0 ? d : 0; }
  const fps = sr / hop, a0 = Math.floor(m * 0.12), a1 = Math.floor(m * 0.88);
  let bpm = 0, per = 0, phase = 0, conf = 0;
  if (a1 - a0 > fps * 30) {
    const lo = Math.floor(fps * 60 / 180), hi = Math.ceil(fps * 60 / 70), ac = new Float32Array(hi + 2);
    let mean = 0; for (let k = a0; k < a1; k++) mean += fl[k]; mean /= (a1 - a0);
    for (let lag = lo; lag <= hi + 1; lag++) { let s = 0; for (let k = a0; k < a1 - lag; k++) s += (fl[k] - mean) * (fl[k + lag] - mean); ac[lag] = s / (a1 - a0 - lag); }
    let best = -1, bl = 0; for (let lag = lo; lag <= hi; lag++) { const b = 60 * fps / lag, wgt = Math.exp(-0.5 * Math.pow(Math.log2(b / 118) / 0.9, 2)); const v = ac[lag] * wgt; if (v > best) { best = v; bl = lag; } }
    let sum = 0, cnt = 0; for (let lag = lo; lag <= hi; lag++) { sum += Math.max(0, ac[lag]); cnt++; }
    conf = sum > 0 ? Math.max(0, ac[bl]) / (sum / cnt) : 0;
    const y0 = ac[bl - 1] || 0, y1 = ac[bl], y2 = ac[bl + 1] || 0, den = y0 - 2 * y1 + y2; const off = den ? Math.max(-0.5, Math.min(0.5, 0.5 * (y0 - y2) / den)) : 0;
    per = bl + off; bpm = 60 * fps / per;
    let bp = 0, bs = -1; const steps = Math.max(8, Math.round(per));
    for (let s = 0; s < steps; s++) { const ph = s * per / steps; let v = 0; for (let k = a0 + ph; k < a1; k += per) v += fl[Math.round(k)]; if (v > bs) { bs = v; bp = ph; } }
    phase = (bp % per) / fps; per = per / fps;
    if (conf < 1.6) { bpm = 0; per = 0; }
  }
  // first clear onset after the leading silence (where the next song should come in)
  let first = h * 0.05;
  if (per) { const k0 = Math.floor(h * 0.05 * fps), k1 = Math.min(m, k0 + Math.floor(fps * 3)); let mx = 0; for (let k = k0; k < k1; k++) mx = Math.max(mx, fl[k]); for (let k = k0; k < k1; k++) if (fl[k] > mx * 0.5) { first = k / fps; break; } }
  return { head: Math.min(h * 0.05, 8), first: Math.min(first, 9), end: (e + 1) * 0.05, outro: (e - o) * 0.05, dur: buf.duration, bpm: Math.round(bpm * 10) / 10, per, phase, conf: Math.round(conf * 100) / 100 };
}
function mixPlan(info, d) { // when to start blending and for how long
  const end = info ? Math.min(d, info.end) : d;
  let L;
  if (info && info.outro >= 5) L = Math.max(4, Math.min(12, info.outro * 0.8 + 1)); // song fades out by itself: blend over the fade
  else if (info && info.per) { L = info.per * 16; while (L > 10) L /= 2; if (L < 4) L *= 2; } // hard ending: 4 bars (or 2/8)
  else L = info ? Math.min(10, Math.max(3, info.outro + 2)) : 5;
  let at = end - L;
  if (info && info.per) { const b = Math.round((at - info.phase) / info.per); const snapped = info.phase + b * info.per; if (Math.abs(snapped - at) < info.per) at = snapped; L = end - at; }
  return { at: Math.max(0, at), L: Math.max(2, Math.min(13, L)), end };
}
let mixSched = null;
const mixAbortV22 = mixAbort;
mixAbort = function () { if (mixSched) { clearTimeout(mixSched.t); mixSched = null; } return mixAbortV22.apply(this, arguments); };
mixMaybe = function () {
  if (mixFade || mixBusy || mixSched || !mixOn() || mode !== "audio" || eqRouted || mixHid() || userPaused || audio.paused || (typeof jamOn === "function" && jamOn())) return;
  const t = queue[qi], d = audio.duration; if (!t || !isFinite(d) || d < 40) return;
  const ti = mixAnalyse(t), info = ti && ti.v;
  const j = mixNextIndex(); if (j < 0) return;
  const n = queue[j], url = mixSrcOf(n); if (!url) { if (!mixPrepped.has(n.id)) { mixPrepped.add(n.id); prepNext(); } return; }
  const plan = mixPlan(info, d), rate = audio.playbackRate || 1;
  const left = (plan.at - audio.currentTime) / rate;
  if (plan.end - audio.currentTime > plan.L + 40 || plan.end - audio.currentTime < 1) return;
  const ni = mixAnalyse(n);
  if (!mixPre || mixPre.dataset.id !== n.id || mixPre.dataset.url !== url) {
    mixDrop(mixPre); mixPre = document.createElement("audio"); mixPre.setAttribute("playsinline", ""); mixPre.preload = "auto"; mixPre.dataset.id = n.id; mixPre.dataset.url = url; mixPre.volume = 0;
    if (/^https:\/\/[^/]*saavncdn\.com\//.test(url)) mixPre.crossOrigin = "anonymous"; // so its own ending can be bass-swapped later
    mixPre.src = url; try { mixPre.load(); } catch (e) {}
  }
  if (left > 1.3) return;
  const tok = loadToken, go = () => {
    mixSched = null;
    if (tok !== loadToken || mixFade || mixBusy || audio.paused || userPaused || mixHid() || queue[j] !== n) return;
    const nv = ni && ni.v, head = nv ? (nv.per ? Math.max(0, nv.first - 0.03) : nv.head) : 0;
    const L = Math.max(1, Math.min(plan.L, (plan.end - audio.currentTime)));
    mixStart(j, n, url, L, head);
  };
  if (left <= 0.03) go(); else mixSched = { t: setTimeout(go, left * 1000) };
};
// bass swap on the outgoing song
let mixCtxA = null;
function mixCtx() {
  if (mixCtxA) return mixCtxA;
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
  try { mixCtxA = new AC({ latencyHint: "playback" }); } catch (e) { try { mixCtxA = new AC(); } catch (e2) { return null; } }
  return mixCtxA;
}
document.addEventListener("pointerdown", () => { if (!mixOn() || eqOn) return; const c = mixCtx(); if (c && c.state !== "running") c.resume().catch(() => {}); }, true);
function mixFx(old, L) {
  try {
    if (!old || old.crossOrigin !== "anonymous" || !/saavncdn\.com/.test(old.currentSrc || old.src || "")) return false;
    const c = mixCtx(); if (!c || c.state !== "running") return false;
    const s = c.createMediaElementSource(old), hp = c.createBiquadFilter(), g = c.createGain();
    hp.type = "highpass"; hp.Q.value = 0.71; s.connect(hp); hp.connect(g); g.connect(c.destination);
    const t0 = c.currentTime;
    hp.frequency.setValueAtTime(25, t0); hp.frequency.setValueAtTime(25, t0 + L * 0.3);
    hp.frequency.exponentialRampToValueAtTime(320, t0 + L * 0.55); hp.frequency.exponentialRampToValueAtTime(1200, t0 + L);
    old._fx = { s, hp, g }; return true;
  } catch (e) { return false; }
}
const mixDropV22 = mixDrop;
mixDrop = function (el) { if (el && el._fx) { try { el._fx.g.disconnect(); el._fx.hp.disconnect(); el._fx.s.disconnect(); } catch (e) {} el._fx = null; } return mixDropV22(el); };
const mixCommitV22 = mixCommit;
mixCommit = function (j, t, url, el, L) {
  const old = audio;
  mixCommitV22.apply(this, arguments);
  window.__mix2 = { at: Date.now(), L, fx: mixFx(old, L), bpm: (mixInfo.get(t.id) || {}).v ? mixInfo.get(t.id).v.bpm : 0 };
};
// main <audio>: load JioSaavn files CORS-clean while AutoMix can run (so their ending can be bass-swapped); never for other sources
const loadCurrentV22 = loadCurrent;
loadCurrent = function () { try { if (!eqRouted) audio.removeAttribute("crossorigin"); } catch (e) {} return loadCurrentV22.apply(this, arguments); };
const playUrlV22 = playUrl;
playUrl = function (t, url, my, autoplay, startAt, attempt) {
  try { if (!eqRouted) { if (mixOn() && !attempt && /^https:\/\/[^/]*saavncdn\.com\//.test(url || "")) audio.crossOrigin = "anonymous"; else audio.removeAttribute("crossorigin"); } } catch (e) {}
  return playUrlV22.apply(this, arguments);
};

// ---------- 4) Song info (JioSaavn details: singers, music, lyricist, album, label, year, language, plays) ----------
const siCache = new Map();
function fmtPlays(n) { n = +n || 0; if (!n) return ""; if (n >= 1e7) return (n / 1e7).toFixed(n >= 1e8 ? 0 : 1).replace(/\.0$/, "") + " Cr"; if (n >= 1e5) return (n / 1e5).toFixed(1).replace(/\.0$/, "") + " L"; if (n >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, "") + "K"; return String(n); }
const LANG_NAME = { hindi: ["Hindi", "हिन्दी"], punjabi: ["Punjabi", "पंजाबी"], english: ["English", "अंग्रेज़ी"], bhojpuri: ["Bhojpuri", "भोजपुरी"], haryanvi: ["Haryanvi", "हरियाणवी"], tamil: ["Tamil", "तमिल"], telugu: ["Telugu", "तेलुगु"], marathi: ["Marathi", "मराठी"], gujarati: ["Gujarati", "गुजराती"], bengali: ["Bengali", "बंगाली"], kannada: ["Kannada", "कन्नड़"], malayalam: ["Malayalam", "मलयालम"], rajasthani: ["Rajasthani", "राजस्थानी"], urdu: ["Urdu", "उर्दू"] };
function songInfo(t) {
  if (!t) return;
  const sid = t.src === "saavn" ? t.id : (typeof resolved !== "undefined" && resolved[t.id] && resolved[t.id].sid) || t.sid || "";
  const head = `<div class="shead"><img src="${esc(small(t.thumb) || ytThumb(t.id))}"><div><div class="t1">${esc(t.title)}</div><div class="sub">${esc(t.artist || "")}</div></div></div>`;
  const paint = d => {
    const ppl = (l, role) => l && l.length ? `<div class="siRow"><span class="siK">${esc(tr(role))}</span><span class="siVal">${l.map(a => a.id ? `<a data-s="ar" data-id="${esc(a.id)}" data-n="${esc(a.name)}">${esc(a.name)}</a>` : esc(a.name)).join(", ")}</span></div>` : "";
    const row = (k, v, act) => v ? `<div class="siRow"><span class="siK">${esc(tr(k))}</span><span class="siVal">${act ? `<a data-s="${act}">${esc(v)}</a>` : esc(v)}</span></div>` : "";
    const ln = d.language ? (LANG_NAME[String(d.language).toLowerCase()] || [d.language, d.language])[appLang === "hi" ? 1 : 0] : "";
    let rel = d.release_date || d.year || "";
    if (/^\d{4}-\d{2}-\d{2}$/.test(rel)) { try { rel = new Date(rel + "T00:00:00").toLocaleDateString(appLang === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric" }); } catch (e) {} }
    return `<div class="sgroup siBox">${head}${d.loading ? `<div class="siNote"><div class="spin"></div>${esc(tr("Info la raha hoon…"))}</div>` : d.error ? `<div class="siNote">${esc(tr("Info nahi mili 😕"))}</div>` :
      ppl(d.singers, "Singers") + ppl(d.music, "Music") + ppl(d.lyricists, "Lyricist") + ppl(d.starring, "Starring") +
      row("Album", d.album, d.albumId ? "al" : "") + row("Release", String(rel || "")) + row("Label", d.label) + row("Language", ln) +
      row("Duration", d.duration ? fmt(+d.duration) : "") + row("Plays", fmtPlays(d.play_count))}</div>`;
  };
  const handlers = { ar: b => { closeNP(); collOpen("ar:" + b.dataset.id); }, al: () => { const d = siCache.get(sid) || {}; if (d.albumId) { closeNP(); collOpen("al:" + d.albumId); } } };
  if (!sid) { // YouTube / unknown source: what we know locally
    showSheet(`<div class="sgroup siBox">${head}<div class="siRow"><span class="siK">${esc(tr("Album"))}</span><span class="siVal">${esc(t.album || "—")}</span></div>${t.dur ? `<div class="siRow"><span class="siK">${esc(tr("Duration"))}</span><span class="siVal">${fmt(t.dur)}</span></div>` : ""}<div class="siRow"><span class="siK">Source</span><span class="siVal">${isYT(t) ? "YouTube" : "—"}</span></div></div>`, {});
    return;
  }
  const c = siCache.get(sid);
  showSheet(paint(c || { loading: 1 }), handlers);
  if (c && !c.error) return;
  api("/api/songinfo?id=" + encodeURIComponent(sid)).then(d => { siCache.set(sid, d && !d.error ? d : { error: 1 }); }).catch(() => siCache.set(sid, { error: 1 }))
    .then(() => { if (!sheet.classList.contains("hidden") && sheet.querySelector(".siBox")) { sheet.innerHTML = paint(siCache.get(sid)) + `<div class="sgroup cancel"><button data-s="cancel">Cancel</button></div>`; } });
}

// ---------- 5) Follow artists ⭐ + "New from artists you follow" + Telegram bot alert (server) ----------
let follows = store.get("follows", []); // [{id,name,image,at}]
const isFollow = id => follows.some(a => a.id === String(id));
function followSync() {
  if (!tgCode || !tgMe.linked) return;
  post("/api/u/follow", { c: tgCode, op: "put", list: follows.map(a => ({ id: a.id, name: a.name, pin: a.pin ? 1 : 0 })) }).catch(() => {});
}
function followPull() {
  if (!tgCode || !tgMe.linked) return;
  post("/api/u/follow", { c: tgCode, op: "get" }).then(d => {
    if (!d || !Array.isArray(d.list)) return;
    let ch = false; for (const a of d.list) { if (!a || !a.id) continue; const ex = follows.find(x => x.id === String(a.id)); if (!ex) { follows.push({ id: String(a.id), name: a.name || "", image: "", at: Date.now(), pin: a.pin ? 1 : 0 }); ch = true; } else if (a.pin && !ex.pin) { ex.pin = 1; ch = true; } }
    if (ch) follows.sort((x, y) => (y.pin || 0) - (x.pin || 0));
    if (ch) { store.set("follows", follows); if (curTab === "library" && subView === "following") rerender(); }
    if (follows.length && (!d.list.length || ch)) followSync();
  }).catch(() => {});
}
function followToggle(a) {
  if (!a || !a.id) return;
  const id = String(a.id);
  if (isFollow(id)) { follows = follows.filter(x => x.id !== id); toast(tr(`${a.name} ko unfollow kiya`)); }
  else { follows.unshift({ id, name: a.name || "", image: a.image || "", at: Date.now() }); toast(tr(`⭐ ${a.name} ko follow kiya`)); if (!tgMe.linked && !store.get("folHint", 0)) { store.set("folHint", 1); setTimeout(() => toast(tr("Telegram se sign in karo to naye gaane ka message bot pe bhi aayega"), 4200), 2400); } }
  store.set("follows", follows); followSync(); relLast = 0; store.set("relCache", null);
  try { notifRelCfg(); } catch (e) {}
}
function followBtnHTML(c, key) {
  const k = key.slice(0, key.indexOf(":")); if (k !== "ar" && k !== "arn") return "";
  const id = String((c && c.id) || (k === "ar" ? key.slice(3) : "")); if (!id) return "";
  return `<button data-act="follow" data-id="${esc(id)}" class="folBtn${isFollow(id) ? " on" : ""}">${isFollow(id) ? "✓ Following" : "⭐ Follow"}</button>` + (isFollow(id) ? `<button data-act="pin" data-id="${esc(id)}" class="folBtn pinBtn${isPinned(id) ? " on" : ""}">${PIN_ICON}${isPinned(id) ? "Pinned" : "Pin"}</button>` : "");
}
const renderCollV22 = renderColl;
renderColl = function (key) {
  const r = renderCollV22.apply(this, arguments);
  const c = colls[key]; const row = view.querySelector(".arBtns");
  if (row && c && !c.loading && !c.error && !row.querySelector("[data-act=follow]")) { const h = followBtnHTML(c, key); if (h) row.insertAdjacentHTML("beforeend", h); }
  return r;
};
view.addEventListener("click", e => {
  const b = e.target.closest("[data-act=follow]");
  if (b) { e.preventDefault(); e.stopPropagation(); const key = String(subView || "").slice(2), c = colls[key] || {}; followToggle({ id: b.dataset.id, name: c.name || collTitle(key, c), image: c.image || "" }); const on = isFollow(b.dataset.id); b.classList.toggle("on", on); b.textContent = tr(on ? "✓ Following" : "⭐ Follow"); return; }
  const u = e.target.closest("[data-act=unfollow]");
  if (u) { e.preventDefault(); e.stopPropagation(); const a = follows.find(x => x.id === u.dataset.id); if (a) followToggle(a); rerender(); return; }
  const fa = e.target.closest("[data-fol]");
  if (fa) { e.preventDefault(); e.stopPropagation(); collOpen("ar:" + fa.dataset.fol); return; }
  const rl = e.target.closest("[data-rel]");
  if (rl) { e.preventDefault(); e.stopPropagation(); collOpen("al:" + rl.dataset.rel); return; }
}, true);
function renderFollowing() {
  view.innerHTML = `<button class="back" data-act="back">${ICON.chev}Library</button><h1>⭐ Following</h1>
    ${follows.length ? `<div class="setNote folNote">${tgMe.linked ? "Naya gaana aate hi Telegram bot pe message aayega 🔔" : "Telegram se sign in karo to naye gaane ka message bot pe bhi aayega"}</div><div class="folList">${follows.slice().sort((x, y) => (y.pin || 0) - (x.pin || 0)).map(a => `<div class="folRow${a.pin ? " pinned" : ""}" data-fol="${esc(a.id)}"><span class="arPic">${a.image ? `<img src="${esc(a.image)}" onerror="this.remove()">` : ""}${typeof PERSON_ICON === "string" ? PERSON_ICON : ""}</span><b>${a.pin ? "📌 " : ""}${esc(a.name)}</b><button class="folPin${a.pin ? " on" : ""}" data-act="pin" data-id="${esc(a.id)}" aria-label="Pin">${PIN_ICON}</button><button class="folX" data-act="unfollow" data-id="${esc(a.id)}">Unfollow</button></div>`).join("")}</div>`
      : `<div class="empty">Abhi kisi artist ko follow nahi kiya. Artist page pe ⭐ Follow dabao — unka naya gaana aate hi bataenge.</div>`}`;
  relHomeRow(view, true); relLoad();
}
const renderLibraryV22 = renderLibrary;
renderLibrary = function () {
  if (subView === "following") return renderFollowing();
  const r = renderLibraryV22.apply(this, arguments);
  if (!subView && !view.querySelector("[data-open=following]")) {
    const links = view.querySelector(".libLinks"); const rec = links && links.querySelector("[data-open=recent]");
    const h = `<button data-open="following" class="folLib"><i class="folI">⭐</i><span>Following <small class="sub">${follows.length ? tr(`${follows.length} artist${follows.length === 1 ? "" : "s"}`) : "Artists"}</small></span></button>`;
    if (rec) rec.insertAdjacentHTML("afterend", h); else if (links) links.insertAdjacentHTML("beforeend", h);
  }
  return r;
};
// new releases of followed artists (server keeps per-artist state + sends the bot alerts; this call also triggers that check)
let relData = store.get("relCache", null), relLast = relData ? relData.at || 0 : 0, relBusy = false;
function relLoad(force) {
  if (!follows.length || relBusy || !navigator.onLine) return;
  if (!force && Date.now() - relLast < 30 * 60e3) return;
  relBusy = true; relLast = Date.now();
  post("/api/follow/new", { ids: follows.slice(0, 60).map(a => a.id) }).then(d => {
    if (d && Array.isArray(d.items)) { relData = { at: Date.now(), items: d.items.slice(0, 20) }; store.set("relCache", relData); if (curTab === "home" && !subView) relHomeRow(view); if (curTab === "library" && subView === "following") relHomeRow(view, true); }
    if (d && Array.isArray(d.artists)) { let ch = false; for (const a of d.artists) { const f = follows.find(x => x.id === String(a.id)); if (f && a.image && f.image !== a.image) { f.image = a.image; ch = true; } } if (ch) store.set("follows", follows); }
  }).catch(() => {}).finally(() => { relBusy = false; });
}
function relHomeRow(root, inFollowing) {
  if (!root) return; const old = root.querySelector(".relRow"); if (old) { old.previousElementSibling && old.previousElementSibling.classList.contains("relH") && old.previousElementSibling.remove(); old.remove(); }
  const items = relData && relData.items ? relData.items.filter(x => follows.some(a => a.id === String(x.aid))) : [];
  if (!follows.length || !items.length) return;
  const h = `<h2 class="relH">⭐ Naye gaane — aapke artists</h2><div class="car relRow">${items.slice(0, 15).map(x => `<button class="tile" data-rel="${esc(x.id)}"><img loading="lazy" src="${esc(x.image || "/icon-192.png")}" onerror="this.onerror=null;this.src='/icon-192.png'">${x.isNew ? `<i class="relNew">${esc(tr("Naya gaana"))}</i>` : ""}<div class="t1">${esc(x.title)}</div><div class="t2">${esc(x.aname || x.artist || "")}${x.year ? " · " + esc(x.year) : ""}</div></button>`).join("")}</div>`;
  const tmp = document.createElement("div"); tmp.innerHTML = h;
  if (inFollowing) { root.append(...tmp.childNodes); return; }
  const anchor = root.querySelector("[data-greet]") || root.querySelector("h1.hrow");
  const after = root.querySelector(".fyHome, .fy, h2"); // place after the greeting, before the first shelf
  if (after && after.parentNode === root) root.insertBefore(tmp.firstChild, after), root.insertBefore(tmp.firstChild, after);
  else if (anchor) anchor.after(...tmp.childNodes);
}
const renderHomeV22b = renderHome;
renderHome = function () { const r = renderHomeV22b.apply(this, arguments); try { relHomeRow(view); relLoad(); } catch (e) {} return r; };
setTimeout(() => { followPull(); relLoad(); }, 4000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) relLoad(); });

// deep links from the bot / share card: ?song=<JioSaavn id> plays it, ?al=<album id> opens the album
(() => {
  let sp; try { sp = new URLSearchParams(location.search); } catch (e) { return; }
  const sid = (sp.get("song") || "").replace(/[^\w-]/g, "").slice(0, 40), al = (sp.get("al") || "").replace(/\D/g, "").slice(0, 15);
  if (!sid && !al) return;
  try { history.replaceState(null, "", location.pathname); } catch (e) {}
  if (al) setTimeout(() => collOpen("al:" + al), 300);
  if (sid) api("/api/song?id=" + encodeURIComponent(sid)).then(d => { if (d && d.track) { playList([d.track], 0); setTimeout(openNP, 400); } }).catch(() => {});
})();

// ---------- 6) Share card 📸 (1080×1920 story image) ----------
function scLoadImg(src) { return new Promise(res => { if (!src) return res(null); const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => res(im); im.onerror = () => res(null); im.src = src; }); }
function scWrap(ctx, text, maxW, maxLines) {
  const words = String(text || "").split(/\s+/).filter(Boolean), lines = []; let cur = "";
  for (const w of words) { const t = cur ? cur + " " + w : w; if (ctx.measureText(t).width <= maxW || !cur) cur = t; else { lines.push(cur); cur = w; } }
  if (cur) lines.push(cur);
  if (lines.length > maxLines) { const l = lines.slice(0, maxLines); let s = l[maxLines - 1]; while (s.length > 1 && ctx.measureText(s + "…").width > maxW) s = s.slice(0, -1); l[maxLines - 1] = s + "…"; return l; }
  return lines.map(s => { let x = s; if (ctx.measureText(x).width <= maxW) return x; while (x.length > 1 && ctx.measureText(x + "…").width > maxW) x = x.slice(0, -1); return x + "…"; });
}
function scRound(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
// (v28: shareCardDraw lives in the "v28: Share Card variant A" block at the end)
async function shareCard(t, line) {
  if (!t) return;
  toast(tr("Card bana raha hoon…"));
  let cv; try { cv = await shareCardDraw(t, line); } catch (e) { toast(tr("Card nahi ban paya 😕")); return; }
  const url = cv.toDataURL("image/png");
  const link = t.src === "saavn" ? `https://dhun-13e3b1.92.4.67.188.sslip.io/?song=${encodeURIComponent(t.id)}` : "https://dhun-13e3b1.92.4.67.188.sslip.io/";
  showSheet(`<div class="sgroup scBox"><img class="scPrev" src="${url}" alt=""><div class="scBtns"><button data-s="share" class="scGo">${esc(tr("Share karo"))} ${ICON.share}</button><button data-s="save">${esc(tr("Save karo"))} ${ICON.dl || ""}</button></div>${line ? `<button data-s="noline">${esc(tr("Line hatao"))}</button>` : ""}</div>`, {
    share: () => { scShare(cv, t, link); },
    save: () => { scSave(cv, t); },
    noline: () => { setTimeout(() => shareCard(t, ""), 60); },
  });
  window.__v23sc = { w: cv.width, h: cv.height, line: line || "", link };
}
function scName(t) { return "dhun-" + String(t.title || "song").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) + ".png"; }
function scShare(cv, t, link) {
  if (V23_NATIVE && window.DhunNative && window.DhunNative.shareImage) { window.DhunNative.shareImage(cv, `${t.title} — ${t.artist} 🎶\n${link}`).catch(() => toast(tr("Card nahi ban paya 😕"))); return; }
  cv.toBlob(b => {
    if (!b) return toast(tr("Card nahi ban paya 😕"));
    const f = new File([b], scName(t), { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f], title: t.title, text: `${t.title} — ${t.artist} 🎶 ${link}` }).catch(() => {});
    else scSave(cv, t);
  }, "image/png");
}
function scSave(cv, t) {
  if (V23_NATIVE && window.DhunNative && window.DhunNative.shareImage) { window.DhunNative.shareImage(cv, "").catch(() => {}); return; } // Android: the share sheet has "Save to gallery / Files"
  cv.toBlob(b => { if (!b) return; const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = scName(t); document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); toast(tr("Card save ho gaya 📸")); }, "image/png");
}

// ---------- 7) Playback speed ⏩ + Bass Boost 🔊 ----------
let pbRate = +store.get("rate", 1) || 1;
const RATES = [0.75, 0.9, 1, 1.1, 1.25, 1.5];
const rateLabel = r => (Math.round(r * 100) / 100).toString().replace(/^0\./, ".") + "×";
function rateWant() { if (typeof jamOn === "function" && jamOn()) return null; if (window.__pod && queue[qi] && queue[qi].src === "pod") return null; return pbRate; }
function rateApply() {
  const r = rateWant(); if (r == null) return;
  for (const el of [audio, mixPre]) { if (!el) continue; try { el.preservesPitch = true; el.mozPreservesPitch = true; el.webkitPreservesPitch = true; if (Math.abs(el.playbackRate - r) > 0.001) el.playbackRate = r; el.defaultPlaybackRate = r; } catch (e) {} }
}
const rateWired = new WeakSet();
setInterval(() => { if (!rateWired.has(audio)) { rateWired.add(audio); ["loadedmetadata", "playing", "ratechange"].forEach(ev => audio.addEventListener(ev, () => setTimeout(rateApply, 0))); } rateApply(); }, 1000);
function setRate(r) { pbRate = r; store.set("rate", r); rateApply(); toast(tr(`Speed ${rateLabel(r)} ⏩`)); }
function speedSheet() {
  const jam = typeof jamOn === "function" && jamOn();
  showSheet(`<div class="sgroup"><div class="shead"><div><div class="t1">⏩ ${esc(tr("Playback speed"))}</div><div class="sub">${esc(tr(jam ? "Listen Together me speed 1× rehti hai" : "Awaaz ki pitch same rahegi"))}</div></div></div><div class="pchips rateChips">${RATES.map(r => `<button class="pchip${Math.abs(r - pbRate) < 0.001 ? " on" : ""}" data-s="r" data-r="${r}">${rateLabel(r)}</button>`).join("")}</div></div>`, { r: b => { setRate(+b.dataset.r); } });
}
function bassOn() { return eqOn && eqPreset === "Bass Boost"; }
function bassToggle() {
  if (bassOn()) { setEq(false); toast(tr("Bass Boost off")); }
  else { setPreset("Bass Boost"); setEq(true); toast(tr(cfg.automix !== false && mixVolOK ? "Bass Boost on — AutoMix tab tak band rahega (EQ ke saath mix nahi hota)" : "Bass Boost on 🔊"), 3600); }
  if (curTab === "library" && subView === "settings") rerender();
}

// ---------- song menu additions (ℹ️ info, 📸 share card, ⏩ speed, 🔊 bass) ----------
const openTrackSheetV22 = openTrackSheet;
openTrackSheet = function (t, ctx, idx) {
  const r = openTrackSheetV22.apply(this, arguments);
  if (!t) return r;
  const grp = sheet.querySelector(".sgroup"); if (!grp) return r;
  const isNp = ctx === "np" && queue[qi] && queue[qi].id === t.id, pod = t.src === "pod";
  const add = (key, html, fn, before) => { const tmp = document.createElement("div"); tmp.innerHTML = html; const b = tmp.firstChild; const ref = before && grp.querySelector(before); if (ref) grp.insertBefore(b, ref); else grp.appendChild(b); extra[key] = fn; };
  const extra = {};
  if (!pod) add("info", `<button data-s="v23info">ℹ️ Song info ${ICON.note}</button>`, () => songInfo(t), "[data-s=like]");
  add("card", `<button data-s="v23card">📸 Share card ${ICON.share}</button>`, () => { const lt = isNp && lyrOpenNow && lyr2.items && lyr2.cur >= 0 && lyr2.items[lyr2.cur] && lyr2.items[lyr2.cur].x || ""; setTimeout(() => shareCard(t, lt), 60); }, "[data-s=share]");
  if (isNp && !pod) {
    add("speed", `<button data-s="v23speed">${esc(tr("⏩ Speed: " + rateLabel(pbRate)))} <i class="sbI">⏩</i></button>`, () => setTimeout(speedSheet, 60));
    add("bass", `<button data-s="v23bass">${esc(tr("🔊 Bass Boost: " + (bassOn() ? "On" : "Off")))} <i class="sbI">🔊</i></button>`, () => bassToggle());
  }
  const oc = sheet.onclick;
  sheet.onclick = e => {
    const b = e.target.closest("[data-s]"); const k = b && b.dataset.s;
    const map = { v23info: "info", v23card: "card", v23speed: "speed", v23bass: "bass" };
    if (k && map[k] && extra[map[k]]) { closeSheet(); extra[map[k]](); return; }
    return oc && oc(e);
  };
  return r;
};

// ---------- 8) Queue edit 📋: drag to reorder, swipe left to remove, Clear queue ----------
const renderQueueV22 = renderQueue;
renderQueue = function () {
  const r = renderQueueV22.apply(this, arguments);
  const list = $("#queueList"), head = document.querySelector("#queuePanel .qHead"); if (!list) return r;
  const jam = typeof jamOn === "function" && jamOn();
  list.classList.toggle("qEdit", !jam);
  if (!jam) list.querySelectorAll(".row[data-ctx=queue]").forEach(row => { if (!row.querySelector(".qh")) row.insertAdjacentHTML("beforeend", `<i class="qh" aria-label="Drag"><svg viewBox="0 0 24 24"><path d="M4 7h16v2H4zm0 4h16v2H4zm0 4h16v2H4z"/></svg></i>`); });
  if (head && !head.querySelector(".qClear")) head.insertAdjacentHTML("beforeend", `<button class="qClear" data-qclear>${esc(tr("Clear queue"))}</button>`);
  const qc = head && head.querySelector(".qClear"); if (qc) qc.style.display = !jam && queue.length - qi > 1 ? "" : "none";
  return r;
};
(() => {
  const list = $("#queueList"), panel = $("#queuePanel"); if (!list || !panel) return;
  panel.addEventListener("click", e => { if (e.target.closest("[data-qclear]")) { e.stopPropagation(); if (typeof jamOn === "function" && jamOn()) return; const n = queue.length - qi - 1; if (n <= 0) return; queue = queue.slice(0, qi + 1); autoplayAdded.delete && queue[qi] && autoplayAdded.add(queue[qi].id); saveQ(); renderQueue(); toast(tr("Queue saaf ✅")); } });
  let g = null, sup = 0;
  const rowsOf = () => [...list.querySelectorAll(".row[data-ctx=queue]")];
  list.addEventListener("click", e => { if (Date.now() - sup < 400) { e.stopPropagation(); e.preventDefault(); } }, true);
  list.addEventListener("touchstart", e => {
    if (typeof jamOn === "function" && jamOn()) return;
    const row = e.target.closest(".row[data-ctx=queue]"); if (!row || e.touches.length > 1) return;
    const p = e.touches[0], handle = e.target.closest(".qh");
    g = { row, handle: !!handle, x: p.clientX, y: p.clientY, dx: 0, dy: 0, mode: handle ? "drag" : null, rows: rowsOf(), h: row.offsetHeight, from: rowsOf().indexOf(row), to: -1 };
    if (handle) { row.classList.add("qLift"); g.to = g.from; }
  }, { passive: true });
  list.addEventListener("touchmove", e => {
    if (!g) return; const p = e.touches[0]; g.dx = p.clientX - g.x; g.dy = p.clientY - g.y;
    if (!g.mode) { if (Math.abs(g.dx) > 14 && Math.abs(g.dx) > Math.abs(g.dy) * 1.4) g.mode = "swipe"; else if (Math.abs(g.dy) > 10) { g = null; return; } }
    if (g.mode === "drag") {
      e.preventDefault();
      g.row.style.transform = `translateY(${g.dy}px) scale(1.02)`;
      const to = Math.max(0, Math.min(g.rows.length - 1, g.from + Math.round(g.dy / g.h))); g.to = to;
      g.rows.forEach((r, i) => { if (r === g.row) return; let s = 0; if (g.from < to && i > g.from && i <= to) s = -g.h; if (g.from > to && i < g.from && i >= to) s = g.h; r.style.transform = s ? `translateY(${s}px)` : ""; });
    } else if (g.mode === "swipe") {
      e.preventDefault();
      const dx = Math.min(0, g.dx); g.row.style.transform = `translateX(${dx}px)`; g.row.style.opacity = String(Math.max(0.25, 1 + dx / 320)); g.row.classList.toggle("qDel", dx < -90);
    }
  }, { passive: false });
  const end = () => {
    if (!g) return; const s = g; g = null;
    s.rows.forEach(r => { r.style.transform = ""; r.style.opacity = ""; }); s.row.classList.remove("qLift", "qDel");
    if (s.mode === "drag") {
      sup = Date.now();
      if (s.to >= 0 && s.to !== s.from) { const a = qi + 1 + s.from, b = qi + 1 + s.to; const [m] = queue.splice(a, 1); queue.splice(b, 0, m); saveQ(); renderQueue(); prepNext(); }
    } else if (s.mode === "swipe") {
      sup = Date.now();
      if (s.dx < -90) { const i = qi + 1 + s.from, t = queue[i]; if (t) { queue.splice(i, 1); saveQ(); renderQueue(); prepNext(); toast(tr(`“${t.title}” queue se hataya`)); } }
    }
  };
  list.addEventListener("touchend", end, { passive: true }); list.addEventListener("touchcancel", end, { passive: true });
})();

// Next on the last song (repeat off): continue with similar songs (autoplay) instead of jumping back to the first song
const nextV22 = next;
next = function (auto) {
  const t = queue[qi];
  if (!auto && repeat === 0 && t && qi === queue.length - 1 && navigator.onLine && t.src !== "pod" && !(typeof jamOn === "function" && jamOn())) {
    status("Loading…");
    api(radioURL(t)).then(d => { if (queue[qi] !== t) return; const add = freshSongs(d.items, queue).slice(0, 20).map(slim); if (!add.length) return nextV22(auto); queue.push(...add); qi++; saveQ(); loadCurrent(true); }).catch(() => { if (queue[qi] === t) nextV22(auto); });
    return;
  }
  return nextV22.apply(this, arguments);
};

// ---------- 9) Search: recent searches (remove one / clear all) + voice search 🎙️ ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const voiceNative = () => (V23_NATIVE && window.DhunNative && window.DhunNative.voice) || null;
let voiceNatOK = false; if (voiceNative()) voiceNative().available().then(ok => { voiceNatOK = !!ok; if (ok && curTab === "search") renderSearchBody(); }).catch(() => {});
const voiceOK = () => V23_NATIVE ? voiceNatOK : !!SR;
const renderSearchV22 = renderSearch;
renderSearch = function () {
  const r = renderSearchV22.apply(this, arguments);
  const box = view.querySelector(".searchBox");
  if (box && voiceOK() && !box.querySelector(".micBtn")) box.insertAdjacentHTML("beforeend", `<button class="icon micBtn" data-act="voice" aria-label="Voice search"><svg viewBox="0 0 24 24"><path d="M12 14a3 3 0 003-3V5a3 3 0 10-6 0v6a3 3 0 003 3zm5-3a5 5 0 01-10 0H5a7 7 0 006 6.92V21h2v-3.08A7 7 0 0019 11h-2z"/></svg></button>`);
  const s = searchState, sb = $("#sbody");
  if (sb && !s.q && !(s.typing && suggestions.length)) {
    const h2 = [...sb.querySelectorAll("h2")].find(h => h.querySelector("[data-act=clearSearches]"));
    if (h2 && h2.nextElementSibling && h2.nextElementSibling.classList.contains("sugg")) {
      h2.nextElementSibling.outerHTML = `<div class="sugg recentS">${searches.slice(0, 8).map((x, i) => `<div class="rsRow"><button data-sq="${esc(x)}">${ICON.clock}${esc(x)}</button><button class="rsX" data-act="rmSearch" data-i="${i}" aria-label="Remove">✕</button></div>`).join("")}</div>`;
      const c = h2.querySelector("[data-act=clearSearches]"); if (c) c.textContent = tr("Clear all");
    }
  }
  return r;
};
view.addEventListener("click", e => {
  const a = e.target.closest("[data-act]"); if (!a) return; const k = a.dataset.act;
  if (k === "rmSearch") { e.preventDefault(); e.stopPropagation(); searches.splice(+a.dataset.i, 1); store.set("searches", searches); renderSearchBody(); return; }
  if (k === "voice") { e.preventDefault(); e.stopPropagation(); voiceSearch(); return; }
}, true);
let voiceRec = null;
function voiceUI(txt, sub) {
  let o = $("#v23voice");
  if (txt == null) { if (o) o.remove(); return; }
  if (!o) { o = document.createElement("div"); o.id = "v23voice"; o.innerHTML = `<div class="vvBox"><div class="vvPulse"><i></i><svg viewBox="0 0 24 24"><path d="M12 14a3 3 0 003-3V5a3 3 0 10-6 0v6a3 3 0 003 3zm5-3a5 5 0 01-10 0H5a7 7 0 006 6.92V21h2v-3.08A7 7 0 0019 11h-2z"/></svg></div><b></b><small></small><button class="vvX">${esc(tr("Cancel"))}</button></div>`; document.body.appendChild(o); o.querySelector(".vvX").onclick = () => { try { voiceRec && voiceRec.abort(); } catch (e) {} try { pehStop && pehStop(true); } catch (e) {} voiceUI(null); }; }
  o.querySelector("b").textContent = tr(txt); o.querySelector("small").textContent = sub ? tr(sub) : "";
}
async function voiceSearch() {
  const lang = appLang === "hi" ? "hi-IN" : "en-IN";
  const nat = voiceNative();
  if (nat) { try { const tx = await nat.listen(lang, tr("Bolo… gaane ka naam")); if (tx) doSearch(tx); } catch (e) { const m = String((e && (e.code || e.message)) || e); if (!/cancel/i.test(m)) toast(tr(/unavailable/i.test(m) ? "Ye feature abhi band hai" : "Awaaz samajh nahi aayi, dobara bolo")); } return; }
  if (!SR) return;
  try { voiceRec && voiceRec.abort(); } catch (e) {}
  const rec = new SR(); voiceRec = rec; rec.lang = lang; rec.interimResults = true; rec.maxAlternatives = 1; rec.continuous = false;
  let final = "", heard = "";
  voiceUI("Bolo… gaane ka naam", "Sun raha hoon…");
  rec.onresult = ev => { let s = ""; for (let i = 0; i < ev.results.length; i++) { s += ev.results[i][0].transcript; if (ev.results[i].isFinal) final = s; } heard = s; const o = $("#v23voice small"); if (o) o.textContent = s; };
  rec.onerror = ev => { voiceUI(null); toast(tr(ev && /not-allowed|service-not-allowed/.test(ev.error) ? "Mic ki permission chahiye" : "Awaaz samajh nahi aayi, dobara bolo")); };
  rec.onend = () => { voiceUI(null); const q = (final || heard).trim(); if (q) doSearch(q); voiceRec = null; };
  try { rec.start(); } catch (e) { voiceUI(null); }
}
// ---------- 10) Android home-screen widget: wired in native.js through the lock-screen (media session) shim ----------

// ---------- 11) Settings: language row; AutoMix note; Android app banner on the website ----------
const renderLibraryV23a = renderLibrary;
renderLibrary = function () {
  const r = renderLibraryV23a.apply(this, arguments);
  if (subView !== "settings" || view.querySelector(".langCard")) return r;
  const first = view.querySelector("h2");
  const h = `<h2>🌐 Language</h2><div class="setCard langCard"><div class="setLbl">App ki bhasha</div><div class="seg langSeg" data-notr>${LANGS.map(([k, n]) => `<button data-act="lang" data-l="${k}" class="${appLang === k ? "on" : ""}">${esc(n)}</button>`).join("")}</div></div>`;
  if (first) first.insertAdjacentHTML("beforebegin", h); else view.insertAdjacentHTML("beforeend", h);
  const am = view.querySelector("[data-act=automix]");
  if (am && mixVolOK && !view.querySelector(".mixNote2")) am.insertAdjacentHTML("afterend", `<div class="setNote mixNote2">${appLang === "hi" ? "नया: दोनों गानों की स्पीड (BPM) मिलाई जाती है, मिक्स बीट और फ़्रेज़ पर शुरू होता है, ख़ामोशी छोड़ी जाती है, आवाज़ बराबर रहती है और जाते गाने का बेस धीरे-धीरे हटता है (DJ जैसा)। EQ / बेस बूस्ट चालू हो तो ऑटोमिक्स बंद रहता है।" : appLang === "en" ? "New: both songs' tempo (BPM) is matched, blends start on the beat and phrase, silences are skipped, volume stays even and the outgoing song's bass sweeps out (DJ-style). AutoMix pauses while EQ / Bass Boost is on." : "Naya: dono gaano ki speed (BPM) match, beat aur phrase pe mix, khamoshi skip, awaaz barabar, aur jaate gaane ka bass dheere-dheere hat-ta hai (DJ jaisa). EQ / Bass Boost on ho to AutoMix band rehta hai."}</div>`);
  return r;
};
view.addEventListener("click", e => { const b = e.target.closest("[data-act=lang]"); if (!b) return; e.preventDefault(); e.stopPropagation(); setLang(b.dataset.l); toast(tr("Bhasha badal di ✅")); }, true);
(() => { // website on an Android phone browser (not the app): suggest the app
  if (V23_NATIVE) return;
  const ua = navigator.userAgent || ""; if (!/Android/i.test(ua) || /; wv\)|DhunApp/i.test(ua)) return;
  if (Date.now() < +store.get("appBanUntil", 0)) return;
  setTimeout(() => {
    api("/api/app-version").then(v => {
      const mb = v && (v.size || v.bytes) ? (Math.round((v.size || v.bytes) / 1048576 * 10) / 10) + " MB" : "";
      const el = document.createElement("div"); el.id = "appBan";
      el.innerHTML = `<img src="/icon-192.png" alt=""><div><b>${esc(appLang === "hi" ? "Dhun ऐप डाउनलोड करें" : appLang === "en" ? "Get the Dhun app" : "Dhun app download karo")}</b><small>${esc(appLang === "hi" ? "बेहतर आवाज़, ऑफ़लाइन गाने, होम-स्क्रीन विजेट" : appLang === "en" ? "Better sound, offline songs, home-screen widget" : "Better sound, offline gaane, home-screen widget")}${mb ? " · " + mb : ""}</small></div><a href="/dhun.apk" class="abGo" download>${esc(appLang === "hi" ? "डाउनलोड" : "Download")}</a><button class="abX" aria-label="Close">✕</button>`;
      document.body.appendChild(el); requestAnimationFrame(() => el.classList.add("show"));
      const bye = () => { store.set("appBanUntil", Date.now() + 864e5); el.classList.remove("show"); setTimeout(() => el.remove(), 400); }; // 1 din cooldown: Android browser me APK prompt roz dikhe
      el.querySelector(".abX").onclick = bye; el.querySelector(".abGo").addEventListener("click", () => setTimeout(bye, 300));
      setTimeout(() => { if (el.isConnected) { el.classList.remove("show"); setTimeout(() => el.remove(), 400); } }, 20000); // shows again next visit unless dismissed
    }).catch(() => {});
  }, 3500);
})();
window.__v23 = { tr, setLang, get lang() { return appLang; }, lyr: lyr2, lyrBuild, mixAnaBuf, mixPlan, songInfo, shareCard, shareCardDraw, followToggle, get follows() { return follows; }, relLoad, get rel() { return relData; }, setRate, get rate() { return pbRate; }, bassToggle, bassOn, voiceOK };

// ---------- 12) Liquid Glass chrome: tab bar shrinks while scrolling down, large titles collapse into a glass nav bar; weak-phone mode ----------
(() => {
  try { if ((navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4)) document.documentElement.classList.add("lite"); } catch (e) {}
  const nav = document.createElement("div"); nav.id = "v23nav"; nav.setAttribute("aria-hidden", "true"); document.getElementById("app").appendChild(nav);
  let lastY = 0, raf = 0;
  const upd = () => {
    raf = 0; const y = view.scrollTop, dy = y - lastY; lastY = y;
    if (y < 40 || dy < -6) document.body.classList.remove("tabsMini"); else if (dy > 6 && y > 120) document.body.classList.add("tabsMini");
    const h1 = view.querySelector("h1"); const show = !!h1 && h1.getBoundingClientRect().bottom < (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--st")) || 0) + 30;
    if (show) { const t = (h1.childNodes[0] && h1.childNodes[0].nodeType === 3 ? h1.childNodes[0].textContent : h1.textContent).trim(); if (nav.textContent !== t) nav.textContent = t; }
    nav.classList.toggle("show", show);
  };
  view.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
  new MutationObserver(() => { lastY = view.scrollTop; document.body.classList.remove("tabsMini"); if (!raf) raf = requestAnimationFrame(upd); }).observe(view, { childList: true });
})();

// ================= v23: Podcasts 🎙️ =================
// ---------- 🎙️ Podcasts (Apple Podcasts directory; episodes play through the same player) ----------
// Episode track: {id:"pod:<hash>", src:"pod", title, artist:<show>, album:<show>, thumb, url:<enclosure>, dur}
// Stored: m_podSubs [{id,title,author,image}], m_podPos {id:{pos,dur,at,done,t,s,n,d}}, m_podRate, m_podHomeCache
const POD_S = { // all podcast UI words in one place (for the language switch)
  title: "Podcasts", sub: "Kahaniyan, comedy, gyaan — sab free", lib: "Podcasts", libSub: n => n ? `${n} follow kiye` : "Kahaniyan, comedy, gyaan",
  search: "Podcast dhoondo…", cont: "Continue listening", yours: "Aapke podcasts", cats: "Categories", results: q => `“${q}” ke results`,
  none: "Kuch nahi mila 😕", err: "Load nahi hua — internet check karo", retry: "Dobara try karo", loading: "La raha hoon…",
  follow: "＋ Follow", following: "✓ Following", followed: "Follow kar liya 🎙️", unfollowed: "Unfollow kar diya",
  latest: "Latest episode", resume: "Resume", eps: n => `${n} episode${n === 1 ? "" : "s"}`, episodes: "Episodes", more: "Aur episodes",
  played: "✓ Played", left: m => `${m} baaki`, back: "Podcasts", backLib: "Library", backSearch: "Search",
  showMore: "aur padho", showLess: "kam dikhao", noNotes: "Is episode ke notes nahi hain", notesHead: "🎙️ Episode notes",
  jam: "Listen Together me podcast nahi chalta — pehle session band karo", fail: "Episode nahi chal paya 😕 thodi der baad try karo",
  speed: r => `Speed ${r}×`, openShow: "🎙️ Show kholo", markPlayed: "✓ Played mark karo", markUnplayed: "↺ Unplayed mark karo",
  noLike: "Podcast episodes Liked Songs me nahi jaate", noDl: "Podcast episodes Telegram pe download nahi hote", queueEnd: "Episode khatam ✓",
  upNext: "Iske baad koi episode nahi — queue khatam pe ruk jayega", today: "Aaj", yday: "Kal", daysAgo: n => `${n} din pehle`,
};
const POD_ICON = '<svg viewBox="0 0 24 24"><path d="M12 2a3.5 3.5 0 013.5 3.5v6a3.5 3.5 0 01-7 0v-6A3.5 3.5 0 0112 2zm6.5 9.5h2a8.5 8.5 0 01-7.5 8.44V22h-2v-2.06A8.5 8.5 0 013.5 11.5h2a6.5 6.5 0 0013 0z"/></svg>';
const POD_B15 = '<svg viewBox="0 0 24 24"><path d="M12 4.5V1.5L7.5 5.5l4.5 4V6.5a6.5 6.5 0 11-6.5 6.5h-2a8.5 8.5 0 108.5-8.5z"/><text x="12.2" y="16.6" font-size="6.6" font-weight="700" text-anchor="middle" font-family="-apple-system,Roboto,sans-serif">15</text></svg>';
const POD_F30 = '<svg viewBox="0 0 24 24"><path d="M12 4.5V1.5l4.5 4-4.5 4V6.5a6.5 6.5 0 106.5 6.5h2A8.5 8.5 0 1112 4.5z"/><text x="11.8" y="16.6" font-size="6.6" font-weight="700" text-anchor="middle" font-family="-apple-system,Roboto,sans-serif">30</text></svg>';
const POD_RATES = [1, 1.25, 1.5, 1.75, 2, 0.75];
const isPod = t => !!(t && (t.src === "pod" || /^pod:/.test(String(t.id || ""))));
let podSubs = store.get("podSubs", []), podPos = store.get("podPos", {}), podRate = +store.get("podRate", 1) || 1;
if (!POD_RATES.includes(podRate)) podRate = 1;
let podHome = store.get("podHomeCache", null), podHomeBusy = false, podHomeErr = false;
const podShows = new Map(); // show id -> {data} | {loading} | {err}
const podSt = { q: "", items: null, busy: false, err: false, gkey: "", gtitle: "", show: 50, descOpen: false };
const podProxy = u => (typeof API_BASE === "string" ? API_BASE : "") + "/api/pod/a?u=" + encodeURIComponent(u);
const podSrc = u => !u ? "" : (eqRouted || (/^http:/i.test(u) && location.protocol !== "http:")) ? podProxy(u) : u;
const podSavePos = () => { const ks = Object.keys(podPos); if (ks.length > 400) ks.sort((a, b) => (podPos[a].at || 0) - (podPos[b].at || 0)).slice(0, ks.length - 400).forEach(k => delete podPos[k]); store.set("podPos", podPos); };
const podMin = s => { s = Math.max(0, Math.round(s || 0)); if (s < 60) return s ? `${s} sec` : ""; const m = Math.round(s / 60), h = Math.floor(m / 60); return h ? `${h} hr${m % 60 ? " " + (m % 60) + " min" : ""}` : `${m} min`; };
const podDate = ms => { if (!ms) return ""; const d = new Date(ms), now = new Date(), day = 864e5; const a = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime(), b = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); const n = Math.round((a - b) / day); if (n === 0) return POD_S.today; if (n === 1) return POD_S.yday; if (n > 1 && n < 7) return POD_S.daysAgo(n); return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: d.getFullYear() === now.getFullYear() ? undefined : "numeric" }); };
const podArtS = (u, s = 300) => String(u || "").replace(/\/600x600bb\.jpg$/, `/${s}x${s}bb.jpg`);
const podSubbed = id => podSubs.some(x => x.id === String(id));
function podTrack(show, e) { return { id: "pod:" + e.k, src: "pod", title: e.title || "Episode", artist: show.title || "Podcast", album: show.title || "", dur: e.dur || 0, thumb: e.image || show.image || "", url: e.url }; }
function podRemember(show, e, t) { const o = podPos[t.id] || (podPos[t.id] = { pos: 0 }); o.t = slim(t); o.s = String(show.id || ""); o.n = e.desc || ""; o.d = e.date || 0; o.dur = o.dur || e.dur || 0; if (!o.at) o.at = Date.now(); }
function podResume(id) { const o = podPos[id]; if (!o || o.done) return 0; const d = o.dur || 0; return o.pos > 5 && (!d || o.pos < d - 8) ? Math.max(0, o.pos - 2) : 0; }
function podProgress(id, dur) { const o = podPos[id]; if (!o) return null; const d = o.dur || dur || 0; return { pos: o.pos || 0, dur: d, done: !!o.done, pct: d ? Math.min(100, (o.pos || 0) / d * 100) : 0 }; }
function podRecord(force) { // remember where the episode is (every few seconds while it plays, on pause/seek)
  const t = queue[qi]; if (!isPod(t) || mode !== "audio" || !audio.src || audio.readyState < 1) return;
  const cur = audio.currentTime || 0, d = isFinite(audio.duration) && audio.duration > 0 ? audio.duration : (t.dur || 0);
  const o = podPos[t.id] || (podPos[t.id] = { t: slim(t) });
  if (cur < 1 && (o.pos || 0) > 5 && !force) return; // freshly loaded, not yet at its resume point
  o.pos = Math.round(cur); if (d) o.dur = Math.round(d); o.at = Date.now(); if (!o.t) o.t = slim(t);
  if (d && cur / d > 0.95) o.done = 1; else if (o.done && cur > 5 && d && cur < d * 0.9) o.done = 0;
  podSavePos();
}
function podMarkDone(id, on) { const o = podPos[id] || (podPos[id] = { pos: 0 }); if (on === false) { o.done = 0; o.pos = 0; } else { o.done = 1; if (o.dur) o.pos = o.dur; } o.at = Date.now(); podSavePos(); }
function podContinue() { return Object.entries(podPos).filter(([id, o]) => o && o.t && !o.done && (o.pos || 0) >= 10).sort((a, b) => (b[1].at || 0) - (a[1].at || 0)).slice(0, 12).map(([id, o]) => ({ id, ...o })); }

// ----- data -----
function podLoadHome(force) {
  if (podHomeBusy || (!force && podHome && Date.now() - (podHome.at || 0) < 6 * 3600e3)) return;
  podHomeBusy = true; podHomeErr = false;
  api("/api/pod/top").then(d => { if (d && d.rows && d.rows.length) { podHome = { rows: d.rows, genres: d.genres || [], at: Date.now() }; store.set("podHomeCache", podHome); } else podHomeErr = !podHome; })
    .catch(() => { podHomeErr = !podHome; }).finally(() => { podHomeBusy = false; podRefresh("pods"); });
}
function podLoadShow(id, force) {
  const c = podShows.get(id); if (c && (c.loading || (c.data && !force))) return;
  podShows.set(id, { loading: 1, data: c && c.data });
  api("/api/pod/show?id=" + encodeURIComponent(id)).then(d => { if (!d || d.error || !d.episodes) throw new Error(d && d.error || "x"); podShows.set(id, { data: d }); const s = podSubs.find(x => x.id === id); if (s && d.image) { s.image = d.image; s.title = d.title || s.title; store.set("podSubs", podSubs); } })
    .catch(() => podShows.set(id, { err: 1, data: c && c.data })).finally(() => podRefresh("pod:" + id));
}
function podSearchRun(q) {
  q = String(q || "").trim(); podSt.q = q; podSt.gkey = ""; podSt.items = null; podSt.err = false; podSt.show = 50;
  if (!q) return podRefresh("pods");
  podSt.busy = true; podRefresh("pods"); const my = (podSt.tok = Math.random());
  api("/api/pod/search?q=" + encodeURIComponent(q)).then(d => { if (my === podSt.tok) podSt.items = d.items || []; }).catch(() => { if (my === podSt.tok) podSt.err = true; })
    .finally(() => { if (my === podSt.tok) { podSt.busy = false; podRefresh("pods"); } });
}
function podGenre(key, title) {
  podSt.q = ""; podSt.gkey = key; podSt.gtitle = title || key; podSt.items = null; podSt.err = false; podSt.busy = true; podRefresh("pods"); view.scrollTop = 0;
  const my = (podSt.tok = Math.random());
  api("/api/pod/top?genre=" + encodeURIComponent(key)).then(d => { if (my === podSt.tok) podSt.items = d.items || []; }).catch(() => { if (my === podSt.tok) podSt.err = true; })
    .finally(() => { if (my === podSt.tok) { podSt.busy = false; podRefresh("pods"); } });
}
function podRefresh(which) { if (!podIsView()) return; if (which && which !== subView && !(which === "pods" && subView === "pods")) return; podRender(); }
const podIsView = () => (curTab === "library" || curTab === "search") && typeof subView === "string" && (subView === "pods" || subView.startsWith("pod:"));

// ----- views -----
function podTileHTML(s, big) { return `<button class="podTile${big ? " big" : ""}" data-pod="show" data-id="${esc(s.id)}"><img loading="lazy" src="${esc(podArtS(s.image))}" onerror="this.onerror=null;this.src='/icon-192.png'" alt=""><div class="t1">${esc(s.title)}</div><div class="t2">${esc(s.author || s.genre || "")}</div></button>`; }
function podContHTML() {
  const c = podContinue(); if (!c.length) return "";
  return `<h2>${esc(POD_S.cont)}</h2><div class="podCar">${c.map(o => { const d = o.dur || o.t.dur || 0, pct = d ? Math.min(100, o.pos / d * 100) : 0, cur = queue[qi] && queue[qi].id === o.id;
    return `<div class="podCont${cur ? " cur" : ""}" data-pod="cplay" data-id="${esc(o.id)}"><button class="podX" data-pod="cdel" data-id="${esc(o.id)}" aria-label="Hatao">✕</button><img loading="lazy" src="${esc(podArtS(o.t.thumb, 200))}" onerror="this.onerror=null;this.src='/icon-192.png'" alt=""><div class="podContTx"><div class="t2">${esc(o.t.artist)}</div><div class="t1">${esc(o.t.title)}</div><div class="podBarRow"><i class="podBar"><b style="width:${pct.toFixed(1)}%"></b></i><span>${esc(d ? POD_S.left(podMin(d - o.pos)) : podMin(o.pos))}</span></div></div></div>`; }).join("")}</div>`;
}
function podHomeHTML(backLabel) {
  let h = `<button class="back" data-pod="back">${ICON.chev}${esc(backLabel)}</button><h1 class="podH1">${POD_ICON}${esc(POD_S.title)}</h1>
  <div class="podSearch">${ICON.search}<input id="podQ" type="search" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" placeholder="${esc(POD_S.search)}" value="${esc(podSt.q)}">${podSt.q || podSt.gkey ? `<button class="podClr" data-pod="clear" aria-label="Clear">✕</button>` : ""}</div>`;
  if (podSt.q || podSt.gkey) {
    h += `<h2>${esc(podSt.q ? POD_S.results(podSt.q) : podSt.gtitle)}</h2>`;
    if (podSt.busy) h += `<div class="spin"></div>`;
    else if (podSt.err) h += `<div class="empty">${esc(POD_S.err)}<br><button class="podPill" data-pod="${podSt.q ? "research" : "regenre"}">${esc(POD_S.retry)}</button></div>`;
    else if (!podSt.items || !podSt.items.length) h += `<div class="empty">${esc(POD_S.none)}</div>`;
    else h += `<div class="podGrid">${podSt.items.map(s => podTileHTML(s)).join("")}</div>`;
    return h;
  }
  h += podContHTML();
  if (podSubs.length) h += `<h2>${esc(POD_S.yours)}</h2><div class="podCar">${podSubs.map(s => podTileHTML(s, true)).join("")}</div>`;
  if (podHome && podHome.rows) {
    podHome.rows.forEach(r => { h += `<h2>${esc(r.title)}${r.key && r.key !== "top" ? ` <a data-pod="genre" data-k="${esc(r.key)}" data-t="${esc(r.title)}">See All</a>` : ""}</h2><div class="podCar">${r.items.slice(0, 20).map(s => podTileHTML(s)).join("")}</div>`; });
    if (podHome.genres && podHome.genres.length) h += `<h2>${esc(POD_S.cats)}</h2><div class="podChips">${podHome.genres.map(g => `<button class="podChip" data-pod="genre" data-k="${esc(g.key)}" data-t="${esc(g.title)}">${esc(g.title)}</button>`).join("")}</div>`;
  } else if (podHomeErr) h += `<div class="empty">${esc(POD_S.err)}<br><button class="podPill" data-pod="rehome">${esc(POD_S.retry)}</button></div>`;
  else h += `<h2>&nbsp;</h2><div class="podCar">${Array(4).fill('<div class="podTile"><div class="podSkel"></div></div>').join("")}</div>`;
  return h;
}
function podEpHTML(show, e) {
  const id = "pod:" + e.k, pr = podProgress(id, e.dur), cur = queue[qi] && queue[qi].id === id, playing = cur && P.playing();
  const d = (pr && pr.dur) || e.dur || 0;
  const lab = pr && pr.done ? POD_S.played : pr && pr.pos >= 10 && d ? POD_S.left(podMin(d - pr.pos)) : podMin(d);
  return `<div class="podEp${cur ? " cur" : ""}${pr && pr.done ? " done" : ""}" data-pod="ep" data-k="${esc(e.k)}"><div class="podEpDate">${esc(podDate(e.date))}</div><div class="podEpT">${esc(e.title)}</div>${e.desc ? `<div class="podEpD">${esc(e.desc)}</div>` : ""}
    <div class="podEpRow"><span class="podEpPlay">${playing ? ICON.pause : ICON.play}</span>${pr && !pr.done && pr.pos >= 10 ? `<i class="podBar"><b style="width:${pr.pct.toFixed(1)}%"></b></i>` : ""}<span class="podEpLab">${esc(lab || "")}</span></div></div>`;
}
function podShowHTML(id) {
  const c = podShows.get(id) || {}, s = c.data, sub = podSubbed(id);
  let h = `<button class="back" data-pod="back">${ICON.chev}${esc(POD_S.back)}</button>`;
  if (!s) return h + (c.err ? `<div class="empty">${esc(POD_S.err)}<br><button class="podPill" data-pod="reshow">${esc(POD_S.retry)}</button></div>` : `<div class="spin"></div>`);
  const inProg = s.episodes.find(e => { const p = podPos["pod:" + e.k]; return p && !p.done && p.pos >= 10; });
  h += `<div class="podHero"><img src="${esc(s.image)}" onerror="this.onerror=null;this.src='/icon-192.png'" alt=""><div class="podHeroTx"><h3>${esc(s.title)}</h3><div class="podAuthor">${esc(s.author)}</div><div class="sub">${esc([s.genre, POD_S.eps(s.episodes.length)].filter(Boolean).join(" · "))}</div></div></div>
  <div class="podBtns">${s.episodes.length ? `<button class="podPlayBtn" data-pod="playtop">${ICON.play}${esc(inProg ? POD_S.resume : POD_S.latest)}</button>` : ""}<button class="podSub${sub ? " on" : ""}" data-pod="sub">${esc(sub ? POD_S.following : POD_S.follow)}</button></div>`;
  if (s.description) h += `<div class="podDesc${podSt.descOpen ? " open" : ""}" data-pod="desc">${esc(s.description).replace(/\n/g, "<br>")}<span class="podMore">${esc(podSt.descOpen ? POD_S.showLess : POD_S.showMore)}</span></div>`;
  h += `<h2>${esc(POD_S.episodes)}</h2><div class="podEps">${s.episodes.slice(0, podSt.show).map(e => podEpHTML(s, e)).join("")}</div>`;
  if (s.episodes.length > podSt.show) h += `<div style="text-align:center;padding:10px 0 20px"><button class="podPill" data-pod="moreeps">${esc(POD_S.more)} (${s.episodes.length - podSt.show})</button></div>`;
  return h;
}
function podRender() {
  if (!podIsView()) return;
  const y = view.scrollTop, focused = document.activeElement && document.activeElement.id === "podQ";
  const caret = focused ? document.activeElement.selectionStart : null;
  const backLabel = curTab === "search" ? POD_S.backSearch : POD_S.backLib;
  if (subView === "pods") { view.innerHTML = `<div class="podView">${podHomeHTML(backLabel)}</div>`; podLoadHome(); }
  else { const id = subView.slice(4); view.innerHTML = `<div class="podView">${podShowHTML(id)}</div>`; podLoadShow(id); }
  view.scrollTop = y;
  const q = $("#podQ"); if (q) {
    if (focused) { q.focus(); try { q.setSelectionRange(caret, caret); } catch (e) {} }
    q.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); clearTimeout(podSt.qt); podSearchRun(q.value); q.blur(); } };
    q.oninput = () => { clearTimeout(podSt.qt); const v = q.value; podSt.qt = setTimeout(() => { if (v.trim().length >= 2 || !v.trim()) podSearchRun(v); }, 600); };
  }
}
function podOpenShow(id) { id = String(id); podSt.show = 50; podSt.descOpen = false; go(curTab === "search" ? "search" : "library", "pod:" + id); }
function podOpenHome() { go(curTab === "search" ? "search" : "library", "pods"); }

// ----- playback -----
function podPlayEp(show, k) {
  if (typeof jamOn === "function" && jamOn()) return toast(POD_S.jam);
  const eps = show.episodes || [], i = eps.findIndex(e => e.k === k); if (i < 0) return;
  const id = "pod:" + k, cur = queue[qi];
  if (cur && cur.id === id && mode === "audio" && audio.getAttribute("src")) { if (P.playing()) P.pause(); else P.play(); return setTimeout(() => podRefresh(subView), 60); }
  // after this one: the newer episodes in order (serials), else the older unplayed ones (episodic)
  let rest = eps.slice(Math.max(0, i - 20), i).reverse(); if (!rest.length) rest = eps.slice(i + 1).filter(e => { const p = podPos["pod:" + e.k]; return !(p && p.done); }).slice(0, 20);
  const list = [eps[i], ...rest].map(e => { const t = podTrack(show, e); podRemember(show, e, t); return t; });
  podSavePos();
  queue = list.map(slim); qi = 0; autoplayAdded = new Set(); saveQ();
  loadCurrent(true, podResume(id));
  setTimeout(() => podRefresh(subView), 80);
}
function podPlayStored(id) { // continue-listening card
  if (typeof jamOn === "function" && jamOn()) return toast(POD_S.jam);
  const o = podPos[id]; if (!o || !o.t) return;
  const cur = queue[qi]; if (cur && cur.id === id && audio.getAttribute("src")) { if (!P.playing()) P.play(); return; }
  queue = [slim(o.t)]; qi = 0; autoplayAdded = new Set(); saveQ(); loadCurrent(true, podResume(id));
  setTimeout(() => podRefresh(subView), 80);
}
function podSkip(sec) { const d = P.dur(), t = P.time() || 0; P.seek(Math.max(0, Math.min(d ? d - 1 : t + sec, t + sec))); podRecord(true); }
function podSetRate(r) { podRate = r; store.set("podRate", r); podApplyRate(); podUi(true); toast(POD_S.speed(r)); }
function podApplyRate() {
  const a = audio; if (!a) return; const pod = isPod(queue[qi]);
  const want = pod ? podRate : (window.__pod && typeof window.__pod.songRate === "function" ? (+window.__pod.songRate() || 1) : 1);
  if (!pod && !podUi.wasPod) return; // songs: leave the rate to the song speed setting
  try { if (a.playbackRate !== want) a.playbackRate = want; if (a.defaultPlaybackRate !== want) a.defaultPlaybackRate = want; a.preservesPitch = true; a.webkitPreservesPitch = true; a.mozPreservesPitch = true; } catch (e) {}
}
function podUi(force) { // now-playing / mini player controls for podcasts vs songs
  const pod = isPod(queue[qi]);
  if (pod !== podUi.on || force) {
    const was = podUi.on; podUi.on = pod; document.body.classList.toggle("podOn", pod);
    if (!pod && was) { podUi.wasPod = true; podApplyRate(); podUi.wasPod = false; } else if (pod) podApplyRate();
    if ("mediaSession" in navigator) { const ms = navigator.mediaSession, h = (a, f) => { try { ms.setActionHandler(a, f); } catch (e) {} };
      if (pod) { h("seekbackward", () => { if (isPod(queue[qi])) podSkip(-15); }); h("seekforward", () => { if (isPod(queue[qi])) podSkip(30); }); } else if (was) { h("seekbackward", null); h("seekforward", null); } }
  }
  const rb = $("#podRate"); if (rb) { const txt = (podRate % 1 ? String(podRate) : podRate + "") + "×"; if (rb.textContent !== txt) rb.textContent = txt; rb.classList.toggle("on", podRate !== 1); }
  if (pod) { const b = $("#npQ"); if (b && b.textContent !== "🎙️ Podcast") { b.textContent = "🎙️ Podcast"; b.className = "qpill podQ"; } }
}
podUi.on = false; podUi.wasPod = false;
(function podControls() { // extra buttons; shown only while a podcast plays (CSS: body.podOn)
  const pp = $("#npPrev"), pn = $("#npNext"), mn = $("#miniNext"), bot = document.querySelector(".npBottom");
  const mk = (id, cls, html, label, fn) => { const b = document.createElement("button"); b.id = id; b.className = cls; b.innerHTML = html; b.setAttribute("aria-label", label); b.onclick = e => { e.stopPropagation(); fn(); }; return b; };
  if (pp) pp.after(mk("podB15", "icon big podCtl", POD_B15, "15 sec peeche", () => podSkip(-15)));
  if (pn) pn.before(mk("podF30", "icon big podCtl", POD_F30, "30 sec aage", () => podSkip(30)));
  if (mn) mn.after(mk("podMiniF", "icon podCtl", POD_F30, "30 sec aage", () => podSkip(30)));
  if (bot) bot.prepend(mk("podRate", "icon small podCtl podRateBtn", "1×", "Speed", () => podSetRate(POD_RATES[(POD_RATES.indexOf(podRate) + 1) % POD_RATES.length])));
  const ar = $("#npArtist"); if (ar) ar.addEventListener("click", e => { const t = queue[qi]; if (!isPod(t)) return; const o = podPos[t.id]; if (o && o.s) { e.stopPropagation(); closeNP(); podOpenShow(o.s); } });
})();
setInterval(() => { podUi(); if (isPod(queue[qi])) { podApplyRate(); if (!audio.paused) { podRecord(); if (podIsView() && subView.startsWith("pod:") && Date.now() - (podSt.rt || 0) > 15000) { podSt.rt = Date.now(); podRender(); } } } }, 1000);
["pause", "seeked", "ended"].forEach(ev => document.addEventListener(ev, e => { if (e.target === audio && isPod(queue[qi])) { podRecord(true); if (ev !== "seeked" && podIsView()) setTimeout(podRender, 50); } }, true));
document.addEventListener("loadedmetadata", e => { if (e.target === audio && isPod(queue[qi])) podApplyRate(); }, true);
document.addEventListener("play", e => { if (e.target === audio && isPod(queue[qi])) { podApplyRate(); if (podIsView()) setTimeout(podRender, 50); } }, true);

// ----- integration with the player (wrapping; no existing lines edited) -----
const rawUrlOfPod = urlOf; urlOf = function (t) { if (isPod(t)) return podSrc(t.url); return rawUrlOfPod.apply(this, arguments); };
const rawSongKeyPod = songKey; songKey = function (t) { if (isPod(t)) return "pod:" + t.id; return rawSongKeyPod.apply(this, arguments); }; // every episode is its own "song"
const rawLoadCurrentPod = loadCurrent; loadCurrent = function (autoplay, startAt) { const t = queue[qi]; if (isPod(t) && !startAt) startAt = podResume(t.id); const r = rawLoadCurrentPod.call(this, autoplay, startAt); podUi(); podApplyRate(); return r; };
const rawOnFailPod = onFail; onFail = function (t, url, my, startAt, autoplay, attempt) {
  if (!isPod(t)) return rawOnFailPod.apply(this, arguments);
  clearTimeout(stallTimer); if (my !== loadToken) return;
  if (!/\/api\/pod\/a\?/.test(url || "") && t.url) { status(POD_S.loading); return playUrl(t, podProxy(t.url), my, autoplay, startAt, 1); } // try the pass-through once
  userPaused = true; syncPlay(); status(POD_S.fail);
};
const rawYtFallbackPod = ytFallback; ytFallback = function (t) { if (isPod(t)) { userPaused = true; syncPlay(); status(POD_S.fail); return; } return rawYtFallbackPod.apply(this, arguments); };
const rawAutoEndPod = autoEnd; autoEnd = function () { if (isPod(queue[qi])) { userPaused = true; syncPlay(); return; } return rawAutoEndPod.apply(this, arguments); }; // no "similar songs" after an episode
const rawFillPod = maybeAutoplayFill; maybeAutoplayFill = function () { if (isPod(queue[qi])) return; return rawFillPod.apply(this, arguments); };
const rawNextPod = next; next = function (auto) { const t = queue[qi]; if (auto && isPod(t)) podMarkDone(t.id); return rawNextPod.apply(this, arguments); };
const rawMixNextPod = mixNextIndex; mixNextIndex = function () { if (isPod(queue[qi])) return -1; const j = rawMixNextPod.apply(this, arguments); return j >= 0 && isPod(queue[j]) ? -1 : j; }; // AutoMix never blends podcasts
const rawMixMaybePod = mixMaybe; mixMaybe = function () { if (isPod(queue[qi])) return; return rawMixMaybePod.apply(this, arguments); };
const rawAddRecentPod = addRecent; addRecent = function (t) { if (isPod(t)) return; return rawAddRecentPod.apply(this, arguments); };
const rawHistPlayPod = histPlay; histPlay = function (t) { if (isPod(t)) return; return rawHistPlayPod.apply(this, arguments); }; // podcasts are not song plays / Recap
const rawHistTodayPod = histToday; histToday = function () { if (isPod(queue[qi])) return { t: 0, p: 0, s: {} }; return rawHistTodayPod.apply(this, arguments); }; // listening minutes count songs only
const rawStartRadioPod = startRadio; startRadio = function (t) { if (isPod(t)) return; return rawStartRadioPod.apply(this, arguments); };
const rawToggleLikePod = toggleLike; toggleLike = function (t) { if (isPod(t)) return toast(POD_S.noLike); return rawToggleLikePod.apply(this, arguments); };
const rawDownloadPod = download; download = function (t) { if (isPod(t)) return toast(POD_S.noDl); return rawDownloadPod.apply(this, arguments); };
const rawDownloadAllPod = downloadAll; downloadAll = function (list) { return rawDownloadAllPod.call(this, (list || []).filter(t => !isPod(t))); };
if (typeof offDownload === "function") { const rawOffDl = offDownload; offDownload = function (t) { if (isPod(t)) return toast(POD_S.noDl); return rawOffDl.apply(this, arguments); }; } // Android phone downloads
if (typeof openAddToPlaylist === "function") { const rawAddPl = openAddToPlaylist; openAddToPlaylist = function (t) { if (isPod(t)) return; return rawAddPl.apply(this, arguments); }; }
const rawSyncQPod = syncQ; syncQ = function () { if (isPod(queue[qi])) return podUi(true); return rawSyncQPod.apply(this, arguments); };
const rawRenderQueuePod = renderQueue; renderQueue = function () { rawRenderQueuePod.apply(this, arguments); if (!isPod(queue[qi])) return; const n = $("#autoplayNote"); if (n) n.textContent = ""; const ql = $("#queueList"); if (ql && !queue[qi + 1]) ql.innerHTML = `<div class="empty" style="padding:16px">${esc(POD_S.upNext)}</div>`; };
const rawOpenTrackSheetPod = openTrackSheet; openTrackSheet = function (t) {
  if (!isPod(t)) return rawOpenTrackSheetPod.apply(this, arguments);
  const o = podPos[t.id] || {};
  showSheet(`<div class="sgroup"><div class="shead"><img src="${esc(podArtS(t.thumb, 200))}"><div><div class="t1">${esc(t.title)}</div><div class="sub">${esc(t.artist)}</div></div></div>
    ${o.s ? `<button data-s="show">${esc(POD_S.openShow)}</button>` : ""}<button data-s="done">${esc(o.done ? POD_S.markUnplayed : POD_S.markPlayed)}</button>
    <button data-s="rate">${esc(POD_S.speed(podRate))}</button></div>`, {
    show: () => { closeNP(); podOpenShow(o.s); }, done: () => { podMarkDone(t.id, !o.done); if (podIsView()) podRender(); },
    rate: () => { podSetRate(POD_RATES[(POD_RATES.indexOf(podRate) + 1) % POD_RATES.length]); return true; },
  });
};
if (typeof lyrLoad === "function" && typeof lyrCache !== "undefined") { // tap on the artwork: episode notes instead of lyrics
  const rawLyrLoadPod = lyrLoad; lyrLoad = function (t) {
    if (!isPod(t)) return rawLyrLoadPod.apply(this, arguments);
    const o = podPos[t.id] || {}; lyrCache.set(t.id, { plain: POD_S.notesHead + "\n\n" + (o.n || POD_S.noNotes) }); return rawLyrLoadPod.apply(this, arguments);
  };
}
const podRoute = () => { if (!podIsView()) return false; podRender(); return true; };
const rawRenderLibraryPod = renderLibrary; renderLibrary = function () {
  if (podRoute()) return;
  rawRenderLibraryPod.apply(this, arguments);
  if (subView) return; const ll = view.querySelector(".libLinks"); if (!ll || ll.querySelector(".podLib")) return;
  const tmp = document.createElement("div"); tmp.innerHTML = `<button data-pod="home" class="podLib"><i class="podLibI">🎙️</i><span>${esc(POD_S.lib)} <small class="sub">${esc(POD_S.libSub(podSubs.length))}</small></span></button>`;
  const after = ll.querySelector("[data-open=recent]"); if (after) after.after(tmp.firstChild); else ll.appendChild(tmp.firstChild);
};
const rawRenderSearchPod = renderSearch; renderSearch = function () {
  if (podRoute()) return;
  rawRenderSearchPod.apply(this, arguments);
  const s = searchState; if (subView || s.q || s.typing) return; const sb = $("#sbody"); if (!sb || sb.querySelector(".podEntry")) return;
  const card = `<button class="podEntry" data-pod="home"><i class="podEntryI">${POD_ICON}</i><span><b>🎙️ ${esc(POD_S.title)}</b><small>${esc(POD_S.sub)}</small></span><i class="podEntryC">›</i></button>`;
  const h2 = [...sb.querySelectorAll("h2")].find(x => /Browse/i.test(x.textContent)) || sb.querySelector(".chips");
  if (h2) h2.insertAdjacentHTML("beforebegin", card); else sb.insertAdjacentHTML("afterbegin", card);
};
view.addEventListener("click", e => {
  const b = e.target.closest("[data-pod]"); if (!b || !view.contains(b)) return;
  e.stopPropagation(); e.preventDefault();
  const a = b.dataset.pod, sid = typeof subView === "string" && subView.startsWith("pod:") ? subView.slice(4) : "";
  const show = sid && podShows.get(sid) && podShows.get(sid).data;
  if (a === "home") { podSt.q = ""; podSt.gkey = ""; return podOpenHome(); }
  if (a === "back") { if (sid) { subView = "pods"; rerender(); } else if (podSt.q || podSt.gkey) { podSt.q = ""; podSt.gkey = ""; podSt.items = null; podRender(); } else { subView = null; rerender(); } return; }
  if (a === "clear") { podSt.q = ""; podSt.gkey = ""; podSt.items = null; return podRender(); }
  if (a === "show") return podOpenShow(b.dataset.id);
  if (a === "genre") return podGenre(b.dataset.k, b.dataset.t);
  if (a === "research") return podSearchRun(podSt.q);
  if (a === "regenre") return podGenre(podSt.gkey, podSt.gtitle);
  if (a === "rehome") { podLoadHome(true); return podRender(); }
  if (a === "reshow" && sid) { podLoadShow(sid, true); return podRender(); }
  if (a === "cdel") { const o = podPos[b.dataset.id]; if (o) { o.pos = 0; podSavePos(); } return podRender(); }
  if (a === "cplay") return podPlayStored(b.dataset.id);
  if (a === "desc") { podSt.descOpen = !podSt.descOpen; return podRender(); }
  if (a === "moreeps") { podSt.show += 100; return podRender(); }
  if (a === "sub" && show) {
    if (podSubbed(sid)) { podSubs = podSubs.filter(x => x.id !== sid); toast(POD_S.unfollowed); }
    else { podSubs.unshift({ id: sid, title: show.title, author: show.author, image: show.image }); toast(POD_S.followed); }
    store.set("podSubs", podSubs); return podRender();
  }
  if (a === "playtop" && show) { const e0 = show.episodes.find(e => { const p = podPos["pod:" + e.k]; return p && !p.done && p.pos >= 10; }) || show.episodes[0]; return e0 && podPlayEp(show, e0.k); }
  if (a === "ep" && show) return podPlayEp(show, b.dataset.k);
}, true);
// Android back button: call window.__pod.back() first (returns true when it handled the tap)
window.__pod = {
  get rate() { return podRate; }, set rate(r) { if (POD_RATES.includes(+r)) podSetRate(+r); }, rates: POD_RATES, songRate: null,
  isPod, subs: () => podSubs, pos: () => podPos, shows: podShows, open: podOpenHome, openShow: podOpenShow, search: podSearchRun, skip: podSkip,
  playEp: (showId, k) => { const c = podShows.get(String(showId)); if (c && c.data) podPlayEp(c.data, k); }, playStored: podPlayStored, record: podRecord,
  back() { if (!podIsView()) return false; if (subView.startsWith("pod:")) subView = "pods"; else if (podSt.q || podSt.gkey) { podSt.q = ""; podSt.gkey = ""; podSt.items = null; } else subView = null; rerender(); return true; },
};
if (queue[qi]) podUi(true);

try { if (window.__pod) window.__pod.songRate = () => pbRate; } catch (e) {}


// ===================== v25 (Dhun 1.0.3): Apple-style song menu (fits + scrolls), Bass Boost never blocks playback, "Powered by Guru" header, podcasts on Home, search history on tap =====================
const v25L = (en, hg, hi) => appLang === "hi" ? hi : appLang === "hinglish" ? hg : en;
const v25IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const v25Api = typeof API_BASE === "string" ? API_BASE : "";
const V25I = {
  aa: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 14.5a4.5 4.5 0 110-9 4.5 4.5 0 010 9zm0-5.6a1.1 1.1 0 100 2.2 1.1 1.1 0 000-2.2z"/></svg>',
  person: '<svg viewBox="0 0 24 24"><path d="M12 12a4.5 4.5 0 100-9 4.5 4.5 0 000 9zm0 2c-3.3 0-9 1.7-9 5v2h18v-2c0-3.3-5.7-5-9-5z"/></svg>',
  radio: '<svg viewBox="0 0 24 24"><path d="M3.24 6.15A2 2 0 002 8v12a2 2 0 002 2h16a2 2 0 002-2V8a2 2 0 00-2-2H8.3l8.26-3.34L15.88 1 3.24 6.15zM7 20a3 3 0 110-6 3 3 0 010 6zm13-8h-2v-2h-2v2H4V8h16v4z"/></svg>',
  info: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>',
  lyr: '<svg viewBox="0 0 24 24"><path d="M20 2H4a2 2 0 00-2 2v18l4-4h14a2 2 0 002-2V4a2 2 0 00-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z"/></svg>',
  card: '<svg viewBox="0 0 24 24"><path d="M21 19V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2zM8.5 13.5l2.5 3 3.5-4.5 4.5 6H5l3.5-4.5z"/></svg>',
  speed: '<svg viewBox="0 0 24 24"><path d="M20.38 8.57l-1.23 1.85a8 8 0 01-.22 7.58H5.07A8 8 0 0115.58 6.85l1.85-1.23A10 10 0 003.35 19a2 2 0 001.72 1h13.85a2 2 0 001.74-1 10 10 0 00-.27-10.44zm-9.79 6.84a2 2 0 002.83 0l5.66-8.49-8.49 5.66a2 2 0 000 2.83z"/></svg>',
  bass: '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><path d="M17 1H7a2 2 0 00-2 2v18a2 2 0 002 2h10a2 2 0 002-2V3a2 2 0 00-2-2zm0 18H7V5h10v14zm-5-2l4-4h-3V8h-2v5H8z"/></svg>',
};

// ---------- 1) Every sheet fits on screen and scrolls (her iPhone: the long song menu ran under the status bar and couldn't scroll) ----------
const showSheetV24 = showSheet;
showSheet = function () { sheet.classList.remove("v25s"); const r = showSheetV24.apply(this, arguments); sheet.scrollTop = 0; return r; };
const closeSheetV24 = closeSheet;
closeSheet = function () { sheet.classList.remove("v25s"); return closeSheetV24.apply(this, arguments); };

// ---------- 2) Song menu, Apple Music style ----------
// Built from the buttons the existing menu chain made (so every handler — Telegram, phone downloads, playlists, info, card — keeps working),
// re-laid out: header, 4 quick actions, grouped rows with icons on the left, playback controls inline, Cancel pinned at the bottom.
const openTrackSheetV24 = openTrackSheet;
openTrackSheet = function (t, ctx, idx) {
  const r = openTrackSheetV24.apply(this, arguments);
  try { if (t && !(typeof isPod === "function" && isPod(t))) v25Menu(t, ctx); } catch (e) { console.warn("v25 menu", e); }
  return r;
};
function v25Menu(t, ctx) {
  if (sheet.classList.contains("hidden")) return;
  const grp = sheet.querySelector(".sgroup"); if (!grp || grp.classList.contains("cancel")) return;
  const btns = [...grp.querySelectorAll(":scope > button[data-s]")];
  const used = new Set(), take = k => { const b = btns.find(x => x.dataset.s === k && !used.has(x)); if (b) used.add(b); return b; };
  const img = grp.querySelector(".shead img"), art = img ? img.getAttribute("src") : "";
  const liked = isLiked(t.id), jam = typeof jamOn === "function" && jamOn();
  const qa = (k, ico, label, on) => `<button class="v25q${on ? " on" : ""}" data-s="${k}" data-notr><i>${ico}</i><span>${esc(label)}</span></button>`;
  const row = (k, ico, label, o = {}) => `<button class="v25r${o.cls ? " " + o.cls : ""}" data-s="${k}" data-notr><i class="v25i">${ico}</i><span class="v25l">${esc(label)}</span>${o.chev ? '<b class="v25c">›</b>' : ""}</button>`;
  let qh = "";
  if (take("next")) qh += qa("next", ICON.playNext, v25L("Play Next", "Next chalao", "अगला चलाएँ"));
  if (take("last")) qh += qa("last", ICON.queue, v25L("Play Last", "Last me", "आख़िर में"));
  if (take("like")) qh += qa("like", liked ? ICON.heart : ICON.heartO, liked ? v25L("Loved", "Liked", "पसंद है") : v25L("Love", "Love", "पसंद"), liked);
  if (take("share")) qh += qa("share", ICON.share, v25L("Share", "Share", "शेयर"));
  const sub = [t.artist, t.album && t.album !== t.title ? t.album : ""].filter(Boolean).join(" · ");
  const groups = [];
  const ar = take("artist"), al = take("album");
  if (ar || al) groups.push(row("v25aa", ar && al ? V25I.aa : ar ? V25I.person : V25I.aa, ar && al ? v25L("Artist & Album", "Artist & Album", "कलाकार और एल्बम") : ar ? v25L("Go to Artist", "Artist dekho", "कलाकार देखें") : v25L("Go to Album", "Album dekho", "एल्बम देखें"), { chev: 1 }));
  let g = "";
  if (take("radio")) g += row("radio", V25I.radio, v25L("Start Radio", "Radio shuru karo", "रेडियो शुरू करें"));
  if (take("v23info")) g += row("v23info", V25I.info, v25L("Song Info", "Song info", "गाने की जानकारी"), { chev: 1 });
  if (take("lyr")) g += row("lyr", V25I.lyr, v25L("Lyrics", "Lyrics", "बोल"));
  if (g) groups.push(g);
  g = "";
  if (take("addpl")) g += row("addpl", ICON.pl, v25L("Add to Playlist", "Playlist me daalo", "प्लेलिस्ट में जोड़ें"), { chev: 1 });
  const tail = [], danger = [];
  const KNOWN = { dl: [TGICON, () => v25L("Download to Telegram", "Telegram pe download", "टेलीग्राम पर डाउनलोड")], undl: [TGICON, () => v25L("Remove from Telegram", "Telegram se hatao", "टेलीग्राम से हटाएँ"), "danger"],
    off: [V25I.phone, () => v25L("Download to Phone", "Phone me download", "फ़ोन में डाउनलोड")], unoff: [V25I.phone, () => v25L("Remove from Phone", "Phone se hatao", "फ़ोन से हटाएँ"), "danger"],
    v23card: [V25I.card, () => v25L("Share Card", "Share card", "शेयर कार्ड")], rm: [ICON.trash, () => v25L("Remove from Playlist", "Playlist se hatao", "प्लेलिस्ट से हटाएँ"), "danger", 1],
    rmr: [ICON.trash, () => v25L("Remove from History", "History se hatao", "इतिहास से हटाएँ"), "danger", 1] };
  let speedB = null;
  for (const b of btns) {
    if (used.has(b)) continue; used.add(b); const k = b.dataset.s;
    if (k === "v23speed") { speedB = b; continue; }
    if (k === "v23bass") continue; // v28: Bass Boost lives in Equalizer only
    const kn = KNOWN[k];
    if (kn) { (kn[3] ? danger : tail).push(row(k, kn[0], kn[1](), { cls: kn[2] || "" })); continue; }
    b.classList.add("v25r", "v25carry"); tail.push(b); // anything else (e.g. "Sending to Telegram… / Downloading 45%") moves over as-is, live labels intact
  }
  let pb = "";
  if (speedB) {
    const opts = [0.75, 1, 1.25, 1.5]; if (!opts.some(r => Math.abs(r - pbRate) < 0.001)) { opts.push(pbRate); opts.sort((a, b) => a - b); }
    if (speedB) pb += `<div class="v25pr${jam ? " off" : ""}"><i class="v25i">${V25I.speed}</i><span class="v25l" data-notr>${esc(v25L("Speed", "Speed", "स्पीड"))}</span><div class="v25seg">${opts.map(r => `<button data-s="v25rate" data-r="${r}" class="${!jam && Math.abs(r - pbRate) < 0.001 || jam && r === 1 ? "on" : ""}" data-notr>${rateLabel(r)}</button>`).join("")}</div></div>`;
  }
  const cancel = sheet.querySelector(".sgroup.cancel");
  const wrap = document.createElement("div"); wrap.className = "v25m";
  wrap.innerHTML = `<div class="sgroup v25top"><div class="v25hd"><img src="${esc(art || "/icon-192.png")}" alt="" onerror="this.onerror=null;this.src='/icon-192.png'"><div class="v25ht"><div class="t1">${esc(t.title)}</div><div class="sub">${esc(sub)}</div></div></div>${qh ? `<div class="v25qa">${qh}</div>` : ""}</div>`
    + groups.map(x => `<div class="sgroup v25g">${x}</div>`).join("")
    + (g || tail.length ? `<div class="sgroup v25g v25tail">${g}</div>` : "")
    + (pb ? `<div class="sgroup v25g v25pbg">${pb}</div>` : "")
    + (danger.length ? `<div class="sgroup v25g">${danger.join("")}</div>` : "");
  const tg = wrap.querySelector(".v25tail");
  if (tg) for (const x of tail) { if (typeof x === "string") tg.insertAdjacentHTML("beforeend", x); else tg.appendChild(x); }
  sheet.innerHTML = ""; sheet.appendChild(wrap); if (cancel) sheet.appendChild(cancel);
  sheet.classList.add("v25s"); wrap.scrollTop = 0;
  const oc = sheet.onclick;
  sheet.onclick = e => {
    const b = e.target.closest("[data-s]"); const k = b && b.dataset.s;
    if (k === "v25aa") { closeSheet(); setTimeout(() => v25ArtistAlbum(t, !!ar, !!al), 40); return; }
    if (k === "v25rate") { if (jam) return toast(tr("Listen Together me speed 1× rehti hai")); setRate(+b.dataset.r); sheet.querySelectorAll("[data-s=v25rate]").forEach(x => x.classList.toggle("on", x === b)); return; }
    return oc && oc(e);
  };
}
// "View album and view artist ek karo": one row; with both, a small chooser (album first, then each artist)
function v25ArtistAlbum(t, hasAr, hasAl) {
  const names = hasAr ? artistNames(t.artist) : [];
  const goAl = () => { closeNP(); collOpen("als:" + t.id); }, goAr = n => { closeNP(); collOpen("arn:" + n); };
  if (hasAl && !names.length) return goAl();
  if (!hasAl && names.length === 1) return goAr(names[0]);
  showSheet(`<div class="sgroup v25g v25ch"><div class="shead"><div><div class="t1">${esc(t.title)}</div><div class="sub">${esc(v25L("Go to", "Kahan jaana hai?", "कहाँ जाएँ?"))}</div></div></div>
    ${hasAl ? `<button class="v25r" data-s="al" data-notr><i class="v25i">${V25I.aa}</i><span class="v25l">${esc(v25L("Album", "Album", "एल्बम"))}${t.album ? `<small>${esc(t.album)}</small>` : ""}</span><b class="v25c">›</b></button>` : ""}
    ${names.map((n, i) => `<button class="v25r" data-s="a" data-i="${i}" data-notr><i class="v25i">${V25I.person}</i><span class="v25l">${esc(v25L("Artist", "Artist", "कलाकार"))}<small>${esc(n)}</small></span><b class="v25c">›</b></button>`).join("")}</div>`, { al: goAl, a: b => goAr(names[+b.dataset.i]) });
}

// ---------- 3) Bass Boost / EQ never blocks a song ----------
// Web Audio only hears a source that is CORS-clean (same origin, our /api proxy, aac.saavncdn.com). Anything else is proxied or played plain.
// On iPhone an AudioContext made without a tap stays suspended = silence, so: one context reused across songs, created/resumed only on a tap,
// and a watchdog: if the routed song is silent (suspended context or CORS-zeroed output) for 5 s, it switches to the plain player at the same spot.
const v25Src = new WeakMap(); let v25NoEqId = "", v25InLoad = 0, v25Sil = 0, v25LastT = -1, v25NoteId = "";
const v25CorsOK = u => { u = String(u || ""); if (!u || /^(blob:|data:)/.test(u)) return true; if (u[0] === "/" && u[1] !== "/") return true; try { const x = new URL(u, location.href); return x.origin === location.origin || (x.protocol === "https:" && /(^|\.)aac\.saavncdn\.com$/.test(x.hostname)) || (!!v25Api && u.indexOf(v25Api + "/api/") === 0); } catch (e) { return false; } };
const v25Proxyable = u => { try { return /(^|\.)(saavncdn\.com|googlevideo\.com)$/.test(new URL(u).hostname); } catch (e) { return false; } };
function v25Note(why) {
  const t = queue[qi], id = t ? t.id : ""; if (v25NoteId === id) return; v25NoteId = id;
  toast(v25L("Bass Boost isn't available for this song — playing normally 🎵", "Bass Boost is gaane pe available nahi — normal chal raha hai 🎵", "इस गाने पर बेस बूस्ट उपलब्ध नहीं — सामान्य चल रहा है 🎵"), 3400);
  window.__v25.lastBypass = { why, id, at: Date.now() };
}
eqRoute = function () {
  const t = queue[qi];
  if (t && t.id !== v25NoEqId && v25NoEqId && !eqRouted) v25NoEqId = "";
  if (t && t.id === v25NoEqId) return false; // this song plays without Web Audio
  if (eqRouted && v25Src.has(audio)) { if (actx && actx.state !== "running") actx.resume().catch(() => {}); return true; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
  const gesture = !navigator.userActivation || navigator.userActivation.isActive;
  if (actx && actx.state === "closed") actx = null;
  if (!actx) {
    if (v25IOS && !gesture) return false; // made without a tap it would stay silent on iPhone: play plain until the next tap
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
    try { actx = new AC(); } catch (e) { actx = null; return false; }
    preGain = actx.createGain();
    eqNodes = EQF.map((f, i) => { const b = actx.createBiquadFilter(); b.type = eqType(i); b.frequency.value = f; b.Q.value = 1.1; return b; });
    analyser = actx.createAnalyser(); analyser.fftSize = 2048;
    let n = preGain; for (const b of eqNodes) { n.connect(b); n = b; } n.connect(analyser); analyser.connect(actx.destination);
  }
  if (actx.state !== "running") { actx.resume().catch(() => {}); if (v25IOS && !gesture) return false; }
  const cur = audio.getAttribute("src") || "";
  const hadSrc = !!cur && !/^blob:|^\//.test(cur) && audio.crossOrigin !== "anonymous";
  const was = !audio.paused, at = audio.currentTime;
  try { audio.crossOrigin = "anonymous"; const s = actx.createMediaElementSource(audio); s.connect(preGain); v25Src.set(audio, s); } catch (e) { console.warn("eq route", e); return false; }
  eqRouted = true; v25Sil = 0; eqApply();
  if (hadSrc && !v25InLoad && queue[qi] && mode === "audio") loadCurrent(was, at); // reload CORS-clean so the EQ can hear it
  return true;
};
function v25Swap() { // fresh plain <audio> (the routed one can't be un-routed); the AudioContext is kept for the next song
  const old = audio;
  const a = document.createElement("audio"); a.setAttribute("playsinline", ""); a.preload = "auto"; a.id = "audio";
  old.onerror = null; old.onplaying = null; try { old.pause(); old.removeAttribute("src"); old.load(); } catch (e) {}
  try { const s = v25Src.get(old); if (s) s.disconnect(); } catch (e) {}
  if (old.parentNode) old.replaceWith(a); else document.body.appendChild(a);
  audio = a; wireAudio(a); eqRouted = false; v25Sil = 0; v25LastT = -1;
  const t = queue[qi]; v25NoEqId = t ? t.id : "";
}
function v25Bypass(why) {
  if (!eqRouted) return;
  const was = !audio.paused && mode === "audio" && !userPaused, at = audio.currentTime;
  v25Swap();
  if (queue[qi] && mode === "audio") loadCurrent(was, at); else syncPlay();
  v25Note(why);
}
const loadCurrentV24 = loadCurrent;
loadCurrent = function () {
  const t = queue[qi]; if (t && v25NoEqId && t.id !== v25NoEqId) v25NoEqId = "";
  v25InLoad++; try { return loadCurrentV24.apply(this, arguments); } finally { v25InLoad--; }
};
const playUrlV24 = playUrl;
playUrl = function (t, url, my, autoplay, startAt, attempt) {
  try {
    if (eqRouted && url && !v25CorsOK(url)) {
      if (v25Proxyable(url)) url = v25Api + "/api/p?u=" + encodeURIComponent(url); // CORS pass-through: Bass Boost keeps working
      else { v25Swap(); v25Note("src"); } // unknown host: play it plain
    }
  } catch (e) {}
  return playUrlV24.call(this, t, url, my, autoplay, startAt, attempt);
};
if (typeof playYT === "function") { const playYTV24 = playYT; playYT = function () { if (eqOn) v25Note("yt"); return playYTV24.apply(this, arguments); }; }
["touchend", "click", "keydown"].forEach(ev => document.addEventListener(ev, () => { if (eqOn && actx && actx.state !== "running" && actx.state !== "closed") actx.resume().catch(() => {}); }, true));
const v25Buf = new Uint8Array(1024);
setInterval(() => {
  if (!eqRouted || mode !== "audio" || !audio || audio.paused || !analyser || !actx) { v25Sil = 0; v25LastT = -1; return; }
  const ct = audio.currentTime, adv = v25LastT >= 0 && ct > v25LastT + 0.2; v25LastT = ct;
  let bad = false;
  if (actx.state !== "running") { actx.resume().catch(() => {}); bad = audio.readyState >= 2 || adv; }
  else if (adv && ct > 1.5) { try { analyser.getByteTimeDomainData(v25Buf); bad = v25Buf.every(v => v === 128); } catch (e) {} }
  v25Sil = bad ? v25Sil + 1 : 0;
  if (v25Sil >= 5) v25Bypass(actx.state !== "running" ? "ctx" : "silent");
}, 1000);

// ---------- 4) Home header: "Powered by Guru" + gear inside the logo row ----------
function v25Home() {
  if (curTab !== "home" || subView) return;
  let bb = view.querySelector(":scope > .brandBar"); const h1 = view.querySelector(":scope > h1.hrow");
  if (!bb && h1) { h1.insertAdjacentHTML("beforebegin", `<div class="brandBar"><img src="/logo-h2.webp?v=61" alt="Dhun" width="90" height="36"></div>`); bb = view.querySelector(":scope > .brandBar"); } // the app had no logo row
  if (bb && h1 && !h1.classList.contains("v25pbh")) {
    const gear = h1.querySelector(".gear");
    bb.classList.add("v25bb"); if (gear && !bb.querySelector(".gear")) bb.appendChild(gear);
    h1.classList.add("v25pbh"); h1.setAttribute("data-notr", ""); h1.setAttribute("aria-label", "Powered by Guru");
    h1.innerHTML = `<span class="v25by">Powered by</span> <span class="v25guru">Guru</span>`;
  }
  v25PodHome();
}
// ---------- 5) Home: Continue listening (podcasts) + Recommended Podcasts 🎙️ ----------
function v25PodRec() {
  const rows = (podHome && podHome.rows) || []; const seen = new Set(), out = [];
  const pri = rows.filter(r => /hindi|india|q:/i.test((r.key || "") + " " + (r.title || ""))); const use = pri.length ? pri : rows;
  for (let i = 0; i < 20 && out.length < 14; i++) for (const r of use) { const s = r.items && r.items[i]; if (s && s.id && !seen.has(String(s.id))) { seen.add(String(s.id)); out.push(s); } }
  return out;
}
function v25PodHome() {
  if (curTab !== "home" || subView || typeof podHome === "undefined") return;
  if (!podHome && typeof podLoadHome === "function") podLoadHome();
  const rec = v25PodRec(); let cont = "";
  try { cont = podContHTML(); } catch (e) {}
  let h = "";
  if (cont) h += cont.replace(/<button class="podX"[^>]*>✕<\/button>/g, "").replace(/<h2>([^<]*)<\/h2>/, (m, x) => `<h2>🎙️ ${x}</h2>`);
  if (rec.length) h += `<h2>${esc(v25L("Recommended Podcasts 🎙️", "Recommended Podcasts 🎙️", "सुझाए गए पॉडकास्ट 🎙️"))} <a data-pod="home" data-notr>${esc(v25L("See All", "Sab dekho", "सभी देखें"))}</a></h2><div class="podCar">${rec.map(s => podTileHTML(s)).join("")}</div>`;
  let box = view.querySelector(":scope > .v25pod");
  if (!h) { if (box) box.remove(); return; }
  if (box && box.dataset.h === String(h.length) + (queue[qi] ? queue[qi].id : "")) return;
  if (!box) {
    box = document.createElement("div"); box.className = "v25pod";
    const shelves = [...view.querySelectorAll(":scope > h2")].filter(x => x.querySelector("a[data-q]"));
    const ref = shelves[1] || shelves[0] || null; // after the first music shelf, so music stays first
    if (ref) view.insertBefore(box, ref); else view.appendChild(box);
  }
  box.dataset.h = String(h.length) + (queue[qi] ? queue[qi].id : ""); box.innerHTML = h;
}
const renderHomeV24 = renderHome;
renderHome = function () { const r = renderHomeV24.apply(this, arguments); try { v25Home(); } catch (e) { console.warn("v25 home", e); } return r; };
if (typeof podRefresh === "function") { const podRefreshV24 = podRefresh; podRefresh = function () { const r = podRefreshV24.apply(this, arguments); try { if (curTab === "home" && !subView) v25PodHome(); } catch (e) {} return r; }; }
new MutationObserver(() => { if (curTab === "home" && !subView) { const h1 = view.querySelector(":scope > h1.hrow"); if (h1 && !h1.classList.contains("v25pbh")) v25Home(); } }).observe(view, { childList: true });
try { v25Home(); } catch (e) {}

// ---------- 6) Search: tap the search bar → recent searches drop down (even while results are showing) ----------
function v25HistShow() {
  const q = $("#q"), bar = view.querySelector(".searchBar"); if (!q || !bar || !searches.length) return v25HistHide();
  const s = searchState; if (!s.q && !(s.typing && q.value.trim())) return v25HistHide(); // empty page already lists them
  if (q.value.trim() && q.value.trim() !== s.q) return v25HistHide(); // typing: suggestions take over
  let box = bar.querySelector(".v25hist");
  const h = `<div class="v25hh"><b>${esc(tr("Recent Searches"))}</b><a data-v25h="clear">${esc(tr("Clear all"))}</a></div>${searches.slice(0, 8).map((x, i) => `<div class="v25hr"><button data-v25h="go" data-i="${i}">${ICON.clock}<span>${esc(x)}</span></button><button class="v25hx" data-v25h="rm" data-i="${i}" aria-label="Remove">✕</button></div>`).join("")}`;
  if (!box) { box = document.createElement("div"); box.className = "v25hist"; bar.appendChild(box); }
  box.innerHTML = h;
}
function v25HistHide() { const b = view.querySelector(".v25hist"); if (b) b.remove(); }
view.addEventListener("focusin", e => { if (e.target && e.target.id === "q") v25HistShow(); });
view.addEventListener("input", e => { if (e.target && e.target.id === "q") { if (!e.target.value.trim() || e.target.value.trim() === searchState.q) v25HistShow(); else v25HistHide(); } });
view.addEventListener("focusout", e => { if (e.target && e.target.id === "q") setTimeout(() => { if (document.activeElement && document.activeElement.id === "q") return; v25HistHide(); }, 350); });
view.addEventListener("pointerdown", e => { if (e.target.closest(".v25hist")) e.preventDefault(); }, true); // keep the keyboard/focus while tapping a row
view.addEventListener("click", e => {
  const b = e.target.closest("[data-v25h]"); if (!b) return; e.preventDefault(); e.stopPropagation();
  const k = b.dataset.v25h, i = +b.dataset.i;
  if (k === "go") { const x = searches[i]; v25HistHide(); const q = $("#q"); if (q) q.blur(); if (x) doSearch(x); return; }
  if (k === "rm") { searches.splice(i, 1); store.set("searches", searches); return searches.length ? v25HistShow() : v25HistHide(); }
  if (k === "clear") { searches = []; store.set("searches", searches); v25HistHide(); if (!searchState.q) renderSearchBody(); }
}, true);

window.__v25 = { _ctx: () => actx, _play: url => playUrl(queue[qi], url, loadToken, true, 0, 0), menu: v25Menu, corsOK: v25CorsOK, bypass: v25Bypass, home: v25Home, podRec: v25PodRec, hist: v25HistShow, st: () => ({ eqOn, eqRouted, ctx: actx && actx.state, noEq: v25NoEqId, sil: v25Sil, src: audio && audio.getAttribute("src"), co: audio && audio.crossOrigin }) };

// ---------- v26: header variant D (approved by owner) — no title line; tiny "DHUN · BY GURU" caption inside the greeting card ----------
function hdrD(view) {
  if (curTab !== "home" || subView) return;
  const h1 = view.querySelector(":scope > h1.hrow.v25pbh");
  if (h1) { if (h1.textContent !== "Dhun") h1.textContent = "Dhun"; if (h1.getAttribute("aria-label") !== "Dhun") h1.setAttribute("aria-label", "Dhun"); } // 0-height anchor so the compact top bar reads "Dhun" when scrolled
  const g = view.querySelector("[data-greet]"); if (!g || g.querySelector(".hdrCap")) return;
  g.insertAdjacentHTML("afterbegin", '<span class="hdrCap" data-notr>Dhun · by <em>Guru</em></span>');
}
// greetPaint() only rewrites <b> and <small>, so the caption survives repaints.
const renderHomeHdrD = renderHome;
renderHome = function () { const r = renderHomeHdrD.apply(this, arguments); try { hdrD(view); } catch (e) {} return r; };
new MutationObserver(() => { if (curTab === "home" && !subView) try { hdrD(view); } catch (e) {} }).observe(view, { childList: true });
try { hdrD(view); } catch (e) {}
// v26: repaint the greeting once Telegram answers, so the real first name shows without waiting for the next Home render
if (typeof tgRefresh === "function") { const tgRefreshV26 = tgRefresh; tgRefresh = async function () { const r = await tgRefreshV26.apply(this, arguments); try { greetPaint(); } catch (e) {} return r; }; }
window.__v26 = { hdr: () => hdrD(view) };

// ===== v27: Browse tiles variant A (approved) =====
// ---- Browse tiles: shared helpers (artwork per category, cached 3 days; no network if cached) ----
const TL_EMO = { "Bollywood": "🎬", "Arijit Singh": "🎤", "Punjabi": "🥁", "Romantic": "💖", "Lofi": "🎧", "Old is Gold": "📻", "Bhajan": "🪔", "Workout": "💪", "Sad Songs": "💔", "English Pop": "🎵", "Party": "🪩", "Trending Now": "🔥" };
const TL_EXTRA = { "Party": "#ff4d8d,#7b1fa2", "Trending Now": "#7c4dff,#2a1a5e" };
const tlQ = n => n === "Old is Gold" ? "old hindi songs" : n === "Trending Now" ? "trending hindi songs" : n + " songs";
const tlG = n => { const c = CHIPS.find(x => x[0] === n); return ((c && c[1]) || TL_EXTRA[n] || "#7c4dff,#2a1a5e").split(","); };
let tlArt = store.get("tlArt", {}); let tlBusy = false;
const tlSz = (u, s) => String(u || "").replace(/\d{2,3}x\d{2,3}(?=\.\w+$)/, s + "x" + s);
let TL_NEED = 1; // thumbs each tile shows; later tiles avoid artwork an earlier tile already shows
function tlImgs(n) { const a = tlArt[n]; return a && a.t || []; }
function tlPicks() { const used = new Set(), out = {}; for (const n of CHIPS.map(x => x[0]).concat(Object.keys(TL_EXTRA))) { const t = tlImgs(n), f = t.filter(u => !used.has(u)); out[n] = f.concat(t.filter(u => used.has(u))); f.slice(0, TL_NEED).forEach(u => used.add(u)); } return out; }
async function tlLoad(names) {
  if (tlBusy) return; tlBusy = true;
  try {
    const now = Date.now(), need = names.filter(n => !tlArt[n] || now - tlArt[n].at > 3 * 864e5);
    for (let i = 0; i < need.length; i += 3) {
      await Promise.all(need.slice(i, i + 3).map(async n => {
        try { const d = await api(`/api/search?kind=songs&q=${encodeURIComponent(tlQ(n))}`); const t = []; for (const s of d.items || []) { if (s.thumb && !t.includes(s.thumb)) t.push(s.thumb); if (t.length >= 6) break; } if (t.length) tlArt[n] = { t, at: now }; } catch (e) {}
      }));
      store.set("tlArt", tlArt); tlPaint();
    }
  } finally { tlBusy = false; }
}
function tlPaint() { // fills <img data-tli="name" data-k="0" data-s="150"> without re-rendering
  const P = tlPicks(); view.querySelectorAll("img[data-tli]").forEach(im => { const u = (P[im.dataset.tli] || [])[+im.dataset.k || 0]; if (u && !im.getAttribute("src")) { im.onload = () => im.classList.add("on"); im.src = tlSz(u, im.dataset.s || 150); } });
}
const tlImg = (n, k, s, cls) => `<img data-tli="${esc(n)}" data-k="${k}" data-s="${s}" class="${cls || ""}" alt="" loading="lazy" decoding="async">`;
function tlHook(render) { // re-skins the Browse block each time the Search home renders
  const prev = renderSearch;
  renderSearch = function () { const r = prev.apply(this, arguments); try { const s = searchState; if (!subView && !s.q && !s.typing) { const sb = $("#sbody"), c = sb && sb.querySelector(".chips"); if (c && !c.dataset.tl) { render(sb, c); c.dataset.tl = "1"; if (c.querySelector("img[data-tli]")) { tlPaint(); tlLoad(CHIPS.map(x => x[0]).concat(Object.keys(TL_EXTRA))); } } } } catch (e) { console.warn("tiles", e); } return r; };
}

// Variant A — Apple Music Browse cards: 2-col 16:10 rounded rects, rich gradient, bold label top-left, tilted artwork peeking bottom-right
tlHook((sb, c) => {
  c.className = "chips tlA";
  c.innerHTML = CHIPS.map(([n]) => { const [a, b] = tlG(n); return `<button class="tlCard" data-sq="${esc(tlQ(n))}" style="--a:${a};--b:${b}"><span class="tlL">${esc(n)}</span>${tlImg(n, 0, 150, "tlArt")}</button>`; }).join("");
});

// ===== v28: Top Charts / Mood Mixes cards variant A (approved) =====
// Integration: paste before the final `})();` in app.js (site + android/web), after the v27 tiles block; needs CHART_TILES, MOOD_TILES, collURL, colls, collTitle, collPlayAll, homeExtraHTML, renderHome, store, api, esc, view, ICON, toast.
// ---- Home card rows (Top Charts / Mood Mixes): shared helpers ----
// Artwork per row tile = real song covers from that chart/mix (cached 1 day; data also warms colls[] so opening is instant).
let crdArt = store.get("crdArt", {}); let crdBusy = false;
const crdKeys = () => CHART_TILES.map(x => "chart:" + x[0]).concat(MOOD_TILES.map(x => "mood:" + x[0]));
const crdSz = (u, s) => String(u || "").replace(/\d{2,3}x\d{2,3}(?=\.\w+$)/, s + "x" + s);
function crdPicks() { // 4 covers per tile, avoiding covers an earlier tile already leads with
  const used = new Set(), out = {};
  for (const k of crdKeys()) { const t = (crdArt[k] && crdArt[k].t) || [], f = t.filter(u => !used.has(u)); out[k] = f.concat(t.filter(u => used.has(u))); f.slice(0, 4).forEach(u => used.add(u)); }
  return out;
}
async function crdLoad() {
  if (crdBusy) return; crdBusy = true;
  try {
    const now = Date.now(), need = crdKeys().filter(k => !crdArt[k] || now - crdArt[k].at > 864e5);
    for (let i = 0; i < need.length; i += 4) {
      await Promise.all(need.slice(i, i + 4).map(async k => {
        try {
          const d = await api(collURL(k)); const t = [];
          for (const s of (d && d.items) || []) { if (s.thumb && !t.includes(s.thumb)) t.push(s.thumb); if (t.length >= 8) break; }
          if (t.length) crdArt[k] = { t, n: d.items.length, at: now };
          if (d && d.items && d.items.length && !(colls[k] && colls[k].items)) colls[k] = d;
        } catch (e) {}
      }));
      store.set("crdArt", crdArt); crdPaint();
    }
  } finally { crdBusy = false; }
}
function crdPaint() { // fills <img data-crd="chart:hindi" data-k="0" data-s="150"> + [data-crdn] counts, no re-render
  const P = crdPicks();
  view.querySelectorAll("img[data-crd]").forEach(im => { const u = (P[im.dataset.crd] || [])[+im.dataset.k || 0]; if (u && !im.getAttribute("src")) { im.onload = () => im.classList.add("on"); im.src = crdSz(u, im.dataset.s || 150); } });
  view.querySelectorAll("[data-crdn]").forEach(el => { const a = crdArt[el.dataset.crdn]; if (a && a.n) el.textContent = a.n + " songs"; });
}
const crdImg = (k, i, s, cls) => `<img data-crd="${esc(k)}" data-k="${i}" data-s="${s}" class="${cls || ""}" alt="" loading="lazy" decoding="async">`;
// rows: [key, label, kind ("chart"|"mood"), gradient "a,b", emoji]
const crdRows = () => ({
  charts: CHART_TILES.map(([l, n, g]) => ["chart:" + l, n, "chart", g, "🔥"]),
  moods: MOOD_TILES.map(([m, n, e, g]) => ["mood:" + m, n, "mood", g, e])
});
function crdHook(tile, cls) { // replaces the two Home rows; headings unchanged (translated as before)
  homeExtraHTML = function () {
    const R = crdRows();
    return `<h2>🔥 Top Charts</h2><div class="car crd ${cls}">${R.charts.map(tile).join("")}</div>
  <h2>😊 Mood Mixes</h2><div class="car crd ${cls}">${R.moods.map(tile).join("")}</div>`;
  };
  const prevHome = renderHome;
  renderHome = function () { const r = prevHome.apply(this, arguments); try { if (view.querySelector(".crd img[data-crd], .crd [data-crdn]")) { crdPaint(); crdLoad(); } } catch (e) { console.warn("cards", e); } return r; };
}

// Variant A — Apple Music playlist cards: real song cover + colour gradient overlay, big label inside the art, one grey caption below
crdHook(([k, n, kind, g]) => { const [a, b] = g.split(",");
  const top = kind === "chart" ? (k === "chart:trending" ? "TODAY" : "TOP 50") : "MIX";
  const big = k === "chart:trending" ? "Trending" : n;
  const cap = kind === "chart" ? (k === "chart:trending" ? "Aaj ke hits" : "Updated weekly") : "Dhun Mix";
  return `<button class="tile cTile crdA" data-coll="${esc(k)}" style="--a:${a};--b:${b}"><span class="crdArt">${crdImg(k, 0, 500, "crdCov")}<span class="crdOv"></span><span class="crdTop">${top}</span><b class="crdBig">${esc(big)}</b></span><div class="crdCap" data-notr>${cap}</div></button>`;
}, "crdRowA");

// ===== v28: Share Card variant A (approved, no credit line) =====
// ===== Dhun Share card variant A — Apple-Music style (glass card with big artwork on a blurred-artwork background; 1080×1920 PNG).
// HOW TO APPLY: paste this whole block into site/app.js (and dhun-android/app/web/app.js) just BEFORE the final `})();`.
// It re-declares `function shareCardDraw(t, line)` (a later function declaration in the same IIFE wins, so shareCard(),
// the lyric long-press and window.__v23.shareCardDraw all use it). Uses existing helpers scLoadImg/scWrap/scRound/ytThumb/V23_NATIVE.
// Artwork loads exactly like before (JioSaavn CDN with crossOrigin=anonymous, which sends CORS headers) so the canvas stays untainted.
// No CSS needed. Bump the SW cache version when publishing.

// ---- shared helpers (sc2*) ----
const SC2F = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", "Noto Sans Devanagari", "Kohinoor Devanagari", system-ui, sans-serif';
const sc2Font = (w, px, it) => `${it ? "italic " : ""}${w} ${px}px ${SC2F}`;
async function sc2Assets(t) {
  const big = String(t.thumb || "").replace(/(150x150|50x50)/, "500x500") || ytThumb(t.id);
  try { await Promise.all([document.fonts.load('700 64px "Inter"'), document.fonts.load('400 40px "Inter"'), document.fonts.load('700 40px "Inter"', "सय")]); } catch (e) {}
  const [art, mark] = await Promise.all([scLoadImg(big), scLoadImg(V23_NATIVE ? "/dhun-mark.png?v=61" : "/dhun-mark.webp?v=61")]);
  return { art, mark };
}
// soft blur without ctx.filter (iOS Safari has none): shrink in steps, then scale up smoothly
function sc2Blur(src, w, h, crop) {
  const c = document.createElement("canvas"); c.width = 12; c.height = Math.max(8, Math.round(12 * h / w)); const x = c.getContext("2d");
  x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high";
  const sw = src.width, sh = src.height, k = crop || 1, cw = sw * k, ch = Math.min(sh, cw * h / w); x.drawImage(src, (sw - cw) / 2, (sh - ch) / 2, cw, ch, 0, 0, c.width, c.height);
  const m = document.createElement("canvas"); m.width = 48; m.height = Math.round(48 * c.height / c.width); const mx = m.getContext("2d"); mx.imageSmoothingEnabled = true; mx.imageSmoothingQuality = "high"; mx.drawImage(c, 0, 0, m.width, m.height);
  return m;
}
// dominant (saturation-weighted average) colour of the artwork; [r,g,b]; never throws
function sc2Color(art, fb) {
  fb = fb || [124, 77, 255]; if (!art) return fb;
  try {
    const c = document.createElement("canvas"); c.width = c.height = 24; const x = c.getContext("2d"); x.drawImage(art, 0, 0, 24, 24);
    const d = x.getImageData(0, 0, 24, 24).data; let r = 0, g = 0, b = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) { const R = d[i], G = d[i + 1], B = d[i + 2], mx = Math.max(R, G, B), mn = Math.min(R, G, B), s = mx ? (mx - mn) / mx : 0, wgt = 0.05 + s * s * (mx > 40 && mx < 245 ? 1 : 0.2); r += R * wgt; g += G * wgt; b += B * wgt; n += wgt; }
    return n ? [r / n, g / n, b / n].map(Math.round) : fb;
  } catch (e) { return fb; }
}
// scale a colour so white text on it stays readable
function sc2Deep(c, L) { const l = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2], k = l > L ? L / l : 1; return c.map(v => Math.round(v * k)); }
const sc2Rgb = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a == null ? 1 : a})`;
// fit text: biggest size (from sizes) that fits in maxLines without "…"; else smallest size ellipsized
function sc2Fit(ctx, text, maxW, maxLines, sizes, w, it) {
  const at = px => { ctx.font = sc2Font(w, px, it); const lines = scWrap(ctx, text, maxW, maxLines); return { px, lines, ok: !lines.some(l => /…$/.test(l)), last: ctx.measureText(lines[lines.length - 1] || "").width }; };
  for (let i = 0; i < sizes.length; i++) {
    const r = at(sizes[i]); if (!r.ok && i < sizes.length - 1) continue;
    if (r.ok && r.lines.length > 1 && r.last < maxW * 0.28) { // avoid a lonely last word: take a smaller size that saves a line
      for (let j = i + 1; j < sizes.length; j++) { const s = at(sizes[j]); if (s.ok && s.lines.length < r.lines.length) { ctx.font = sc2Font(w, s.px, it); return s; } }
    }
    ctx.font = sc2Font(w, r.px, it); return r;
  }
}
function sc2Cover(ctx, img, x, y, w, h) { const s = Math.max(w / img.width, h / img.height), sw = w / s, sh = h / s; ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, w, h); }
function sc2Art(ctx, art, x, y, w, h, r) { ctx.save(); scRound(ctx, x, y, w, h, r); ctx.clip(); if (art) sc2Cover(ctx, art, x, y, w, h); else { const g = ctx.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, "#7c4dff"); g.addColorStop(1, "#5b2a86"); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.font = sc2Font(700, Math.round(w * 0.3)); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("♪", x + w / 2, y + h / 2); ctx.textBaseline = "alphabetic"; } ctx.restore(); }
// brand lockup: mark + "Dhun" (left edge x or centred at cx when align="center"), returns width
function sc2Brand(ctx, mark, x, y, h, align, col) {
  ctx.font = sc2Font(700, Math.round(h * 0.62)); const tw = ctx.measureText("Dhun").width, mw = mark ? mark.width * h / mark.height : 0, gap = mark ? h * 0.18 : 0, W = mw + gap + tw;
  const x0 = align === "center" ? x - W / 2 : align === "right" ? x - W : x;
  if (mark) ctx.drawImage(mark, x0, y, mw, h);
  ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = col || "#fff"; ctx.fillText("Dhun", x0 + mw + gap, y + h * 0.56); ctx.textBaseline = "alphabetic";
  return W;
}
const SC2URL = "dhun-13e3b1.92.4.67.188.sslip.io";

async function shareCardDraw(t, line) {
  const W = 1080, H = 1920, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const ctx = cv.getContext("2d");
  const { art, mark } = await sc2Assets(t), col = sc2Deep(sc2Color(art, [60, 30, 70]), 110);
  ctx.fillStyle = sc2Rgb(sc2Deep(col, 40)); ctx.fillRect(0, 0, W, H);
  if (art) { ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high"; ctx.drawImage(sc2Blur(art, W, H, 0.7), -60, -60, W + 120, H + 120); }
  let g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "rgba(8,5,12,.28)"); g.addColorStop(0.5, "rgba(8,5,12,.40)"); g.addColorStop(1, "rgba(8,5,12,.70)"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // measure the card
  const cx = 90, cw = W - 180, pad = 44, A = cw - pad * 2, tw = A;
  const T = sc2Fit(ctx, t.title || "", tw, 2, [74, 64, 54], 700), tlh = Math.round(T.px * 1.2);
  ctx.font = sc2Font(400, 40); const AR = scWrap(ctx, t.artist || "", tw, 1);
  const Lq = line ? sc2Fit(ctx, "“" + line + "”", tw, 3, [46, 40, 36], 700, 1) : null, llh = Lq ? Math.round(Lq.px * 1.3) : 0;
  const ch = pad + A + 46 + T.lines.length * tlh + 52 + (Lq ? 26 + Lq.lines.length * llh : 0) + 44 + 2 + 34 + 56 + pad - 6;
  const cy = Math.max(70, Math.round((H - ch) / 2) - 20);
  // glass card
  ctx.save(); ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 80; ctx.shadowOffsetY = 30; scRound(ctx, cx, cy, cw, ch, 56); ctx.fillStyle = "rgba(30,20,36,.35)"; ctx.fill(); ctx.restore();
  ctx.save(); scRound(ctx, cx, cy, cw, ch, 56); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,.12)"; ctx.fillRect(cx, cy, cw, ch);
  g = ctx.createLinearGradient(0, cy, 0, cy + 160); g.addColorStop(0, "rgba(255,255,255,.20)"); g.addColorStop(1, "rgba(255,255,255,0)"); ctx.fillStyle = g; ctx.fillRect(cx, cy, cw, 160); ctx.restore();
  ctx.strokeStyle = "rgba(255,255,255,.30)"; ctx.lineWidth = 2.5; scRound(ctx, cx + 1, cy + 1, cw - 2, ch - 2, 55); ctx.stroke();
  // artwork
  const ax = cx + pad, ay = cy + pad;
  ctx.save(); ctx.shadowColor = "rgba(0,0,0,.4)"; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14; scRound(ctx, ax, ay, A, A, 30); ctx.fillStyle = "#222"; ctx.fill(); ctx.restore();
  sc2Art(ctx, art, ax, ay, A, A, 30);
  // text
  let y = ay + A + 46 + Math.round(T.px * 0.9); ctx.textAlign = "left"; ctx.fillStyle = "#fff"; ctx.font = sc2Font(700, T.px);
  for (const l of T.lines) { ctx.fillText(l, ax, y); y += tlh; }
  y += 52 - tlh + 40; ctx.font = sc2Font(400, 40); ctx.fillStyle = "rgba(255,255,255,.72)"; for (const l of AR) ctx.fillText(l, ax, y);
  if (Lq) { y += 26 + llh; ctx.font = sc2Font(700, Lq.px, 1); ctx.fillStyle = "#fff"; for (const l of Lq.lines) { ctx.fillText(l, ax, y); y += llh; } y -= llh; }
  y += 44; ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.fillRect(ax, y, A, 2);
  // footer row inside the card: logo left, link right
  y += 34; const bh = 56; sc2Brand(ctx, mark, ax, y, bh, "left");
  ctx.textAlign = "right"; ctx.textBaseline = "middle"; ctx.font = sc2Font(700, 32); ctx.fillStyle = "#ff6b80"; ctx.fillText(SC2URL, ax + A, y + bh * 0.56); ctx.textBaseline = "alphabetic";
  return cv;
}


// ===== v28: Song menu variant D — iOS Liquid Glass (approved) =====
/* Dhun song ⋯ menu — variant D: iOS 26 Liquid Glass context menu (floating big-art header + heart, 4 glass pills, one glass list with right-side line icons)
   HOW TO APPLY (site + dhun-android/app/web, keep in sync):
     1) paste this whole file into app.js just BEFORE the final `})();` (it must sit after the v25 "Song menu, Apple Music style" block — appending at the end does that)
     2) append variant-D.css to the END of app.css
     3) bump ?v= in index.html and the SW cache name
   Do NOT combine with menu variant A/B/C (dhun-menu/variant-*.js) — use exactly one menu variant.
   Bass Boost is not in the menu (v28 v25Menu already skips it; this also strips a stray row defensively). Speed stays. Every row keeps its
   original data-s key, so the existing handlers (Telegram, phone download, playlists, lyrics, info, card, artist/album, speed) all still run. */

// ---------- song menu variant D ----------
const mvOpenTS = openTrackSheet;
openTrackSheet = function (t) {
  const r = mvOpenTS.apply(this, arguments);
  try { mvPost(t); } catch (e) { console.warn("menu D", e); }
  return r;
};
const mvShowS = showSheet; showSheet = function () { mvClear(); return mvShowS.apply(this, arguments); };
const mvCloseS = closeSheet; closeSheet = function () { mvClear(); return mvCloseS.apply(this, arguments); };
function mvClear() { sheetBack.classList.remove("mvBk"); sheet.classList.remove("mvD"); sheet.style.removeProperty("--mvT"); sheet.querySelectorAll(".mvBg,.mvGrab").forEach(x => x.remove()); }
function mvPost(t) {
  if (!t || sheet.classList.contains("hidden") || !sheet.classList.contains("v25s")) return;
  const sw = sheet.querySelector("[data-s=v25bass],[data-s=v23bass]"), row = sw && (sw.closest(".v25pr") || sw);
  if (row) { const g = row.parentElement; row.remove(); if (g && !g.querySelector(".v25pr,button")) g.remove(); }
  sheet.classList.add("mvD"); sheetBack.classList.add("mvBk");
  mvIcons(); mvBuild(t);
}
// SF-style line icons (stroke = currentColor) for every known row key; unknown/live rows keep their own icon.
const MVS = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const MVI = {
  next: MVS('<path d="M4 6h10M4 11h10M4 16h6"/><path d="M16 13.5v6l4.5-3z" fill="currentColor"/>'),
  last: MVS('<path d="M4 6h16M4 11h16M4 16h9"/><path d="M17 15v5M14.5 17.5h5"/>'),
  like: MVS('<path d="M12 20s-7.5-4.6-7.5-10.1A4.3 4.3 0 0112 7.3a4.3 4.3 0 017.5 2.6C19.5 15.4 12 20 12 20z"/>'),
  liked: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 20s-7.5-4.6-7.5-10.1A4.3 4.3 0 0112 7.3a4.3 4.3 0 017.5 2.6C19.5 15.4 12 20 12 20z"/></svg>',
  share: MVS('<path d="M12 3.5v11M8 7.2l4-3.7 4 3.7"/><path d="M8.5 10.5H7a2 2 0 00-2 2V18a2 2 0 002 2h10a2 2 0 002-2v-5.5a2 2 0 00-2-2h-1.5"/>'),
  addpl: MVS('<path d="M4 6h11M4 11h11M4 16h7"/><path d="M18 13v7M14.5 16.5h7"/>'),
  dl: MVS('<path d="M21 4L3 11.2l6.3 2.2L18 7l-6.7 7.6V20l3.4-3.9 3.5 2.6z"/>'),
  undl: MVS('<path d="M21 4L3 11.2l6.3 2.2L18 7l-6.7 7.6V20l3.4-3.9 3.5 2.6z"/>'),
  off: MVS('<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5"/><path d="M5 19h14"/>'),
  unoff: MVS('<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/>'),
  v23card: MVS('<rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="M8 15l2.6-3 2 2.2L14.5 12 17 15M8 18h8"/><circle cx="9.5" cy="8" r="1.3"/>'),
  rm: MVS('<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/>'),
  rmr: MVS('<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/>'),
  radio: MVS('<circle cx="12" cy="12" r="1.8"/><path d="M8.5 15.5a5 5 0 010-7M15.5 8.5a5 5 0 010 7M5.6 18.4a9 9 0 010-12.8M18.4 5.6a9 9 0 010 12.8"/>'),
  v23info: MVS('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.6v.1"/>'),
  lyr: MVS('<path d="M5 5.5h14a1.5 1.5 0 011.5 1.5v8a1.5 1.5 0 01-1.5 1.5h-7L7.5 20v-3.5H5A1.5 1.5 0 013.5 15V7A1.5 1.5 0 015 5.5z"/><path d="M8 9.5h8M8 12.5h5"/>'),
  v25aa: MVS('<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20a7 7 0 0114 0"/>'),
  speed: MVS('<path d="M4.5 16a8 8 0 1115 0"/><path d="M12 16l3.5-5"/><circle cx="12" cy="16" r="1.2" fill="currentColor"/>')
};
function mvIcons() {
  sheet.querySelectorAll(".v25r[data-s] .v25i").forEach(i => { const k = i.parentElement.dataset.s; if (MVI[k]) i.innerHTML = MVI[k]; });
  sheet.querySelectorAll(".v25pr .v25i").forEach(i => { i.innerHTML = MVI.speed; });
  sheet.querySelectorAll(".v25q[data-s] > i").forEach(i => { const b = i.parentElement, k = b.dataset.s; const ic = k === "like" && b.classList.contains("on") ? MVI.liked : MVI[k]; if (ic) i.innerHTML = ic; });
}
// short label of a row (the v25 text, translated already)
const mvLab = b => { const l = b && b.querySelector(".v25l"); return l ? l.textContent.trim() : ""; };

// D: iOS 26 "Liquid Glass" context menu — floating header (big art + heart), 4 glass pill actions, ONE glass list (label left, line icon right).
function mvBuild(t) {
  const w = sheet.querySelector(".v25m"); if (!w) return;
  const top = w.querySelector(".v25top"), hd = top && top.querySelector(".v25hd"), qa = top && top.querySelector(".v25qa");
  const like = qa && qa.querySelector("[data-s=like]");
  if (hd && like) { const s = like.querySelector("span"); like.setAttribute("aria-label", s ? s.textContent : "Love"); if (s) s.remove(); like.classList.add("mvHeart"); hd.appendChild(like); }
  const pr = w.querySelector(".v25r[data-s=addpl]");
  if (qa && pr) {
    const g = pr.parentElement; pr.remove(); if (g && !g.children.length) g.remove();
    const b = document.createElement("button"); b.className = "v25q"; b.dataset.s = "addpl"; b.setAttribute("data-notr", "");
    b.innerHTML = `<i>${MVI.addpl}</i><span>${esc(v25L("Playlist", "Playlist", "प्लेलिस्ट"))}</span>`;
    const sh = qa.querySelector("[data-s=share]"); sh ? qa.insertBefore(b, sh) : qa.appendChild(b);
  }
  const gs = [...w.querySelectorAll(":scope > .sgroup.v25g")].filter(g => g.children.length || (g.remove(), 0));
  if (gs.length) {
    const L = gs[0]; L.classList.add("mvList");
    gs.slice(1).forEach(g => { const s = document.createElement("div"); s.className = "mvSep"; L.appendChild(s); while (g.firstChild) L.appendChild(g.firstChild); g.remove(); });
  }
}

// ================= v29: AutoMix 3 — tempo match · phrase mix points · loudness match (Apple Music style) =================
// Same code path as AutoMix 2 (mixAnalyse → mixPlan → mixMaybe → mixStart → mixCommit), wrapped, nothing parallel.
// Per song, from the same cheap 48 kbps copy decoded at 8 kHz (direct CDN fetch, else the /api/p pass-through), cached per song id
// in localStorage (m_mixA3): tempo refined over the whole song (comb search ±1.5% around the autocorrelation peak), a local beat
// grid at the start (bH = first beat) and near the end (bE), and the gated loudness of the song body (dB).
// Transition: starts on a phrase boundary (16, else 8 beats counted from the first beat) near where the outro starts; both songs
// meet at the middle tempo (half/double time handled; skipped when they are more than 6% apart) via playbackRate with
// preservesPitch; the incoming song is phase-locked to the outgoing beat during the overlap; the louder side is turned down to the
// quieter one (≤ 6 dB); afterwards the new song glides back to its own tempo (≤ 0.4%/s) and full volume.
// HTMLAudio playbackRate/volume only: no new Web Audio routing, so background / lock-screen playback is untouched.
// No analysis (CORS / data saver / non-JioSaavn file) → AutoMix 2 exactly as before.
const MX3_KEY = "mixA3", MX3_MAX = 400, MX3_GAP = 0.06;
const mx3Api = typeof API_BASE === "string" ? API_BASE : "";
let mx3Cache = store.get(MX3_KEY, {}); if (!mx3Cache || typeof mx3Cache !== "object" || Array.isArray(mx3Cache)) mx3Cache = {};
const MX3_FIELDS = ["head", "first", "end", "outro", "dur", "bpm", "per", "phase", "conf", "loud", "bE", "bH", "pulse", "src"];
function mx3Save(id, v) {
  try {
    const k = {}; for (const f of MX3_FIELDS) if (v[f] !== undefined) k[f] = typeof v[f] === "number" ? Math.round(v[f] * 1e4) / 1e4 : v[f];
    k.v3 = 1; k.ts = Date.now(); mx3Cache[id] = k;
    const ks = Object.keys(mx3Cache);
    if (ks.length > MX3_MAX) { ks.sort((a, b) => (mx3Cache[a].ts || 0) - (mx3Cache[b].ts || 0)); for (const x of ks.slice(0, ks.length - MX3_MAX)) delete mx3Cache[x]; }
    store.set(MX3_KEY, mx3Cache);
  } catch (e) {}
}
function mx3Extra(buf, v) { // adds loud, refined bpm/per, bH (first beat), bE (a beat near the end), pulse (beat clarity)
  if (!v) return v;
  const sr = buf.sampleRate, L0 = buf.length, nc = buf.numberOfChannels;
  const x = new Float32Array(L0); for (let c = 0; c < nc; c++) { const ch = buf.getChannelData(c); for (let i = 0; i < L0; i++) x[i] += ch[i] / nc; }
  // gated loudness: 400 ms blocks, absolute gate −60 dB, relative gate −10 dB (like LUFS, without K-weighting)
  const bw = Math.max(1, Math.round(sr * 0.4)), pw = [];
  for (let i = 0; i + bw <= L0; i += bw) { let s = 0; for (let k = i, e = i + bw; k < e; k++) s += x[k] * x[k]; pw.push(s / bw); }
  const g1 = pw.filter(p => p > 1e-6); if (g1.length) { const m1 = g1.reduce((a, b) => a + b, 0) / g1.length, g2 = g1.filter(p => p > m1 * 0.1); const m2 = (g2.length ? g2 : g1).reduce((a, b) => a + b, 0) / (g2.length || g1.length); v.loud = Math.round(10 * Math.log10(m2 + 1e-12) * 10) / 10; }
  if (!v.per) return v;
  const hop = 128, m = Math.floor(L0 / hop), env = new Float32Array(m), fl = new Float32Array(m + 2);
  for (let k = 1; k < m; k++) { let s = 0; for (let i = k * hop, z = i + hop; i < z; i++) { const d = x[i] - x[i - 1]; s += d * d; } env[k] = Math.log(1e-9 + s); }
  for (let k = 2; k < m; k++) { const d = env[k] - env[k - 1]; fl[k] = d > 0 ? d : 0; }
  const fps = sr / hop;
  const comb = (p, a, b) => { let best = -1, bp = 0, tot = 0; const steps = 32; for (let s = 0; s < steps; s++) { const ph = s * p / steps; let sc = 0, n = 0; for (let k = a + ph; k < b - 1; k += p) { const i = k | 0, f = k - i; sc += fl[i] * (1 - f) + fl[i + 1] * f; n++; } sc /= n || 1; tot += sc; if (sc > best) { best = sc; bp = ph; } } return { best, ph: bp, mean: tot / steps }; };
  const h0 = Math.max(1, Math.floor(v.head * fps)), e0 = Math.min(m - 2, Math.floor(v.end * fps));
  const a = Math.max(h0, Math.floor(m * 0.05)), b = Math.min(e0, Math.floor(m * 0.95)); if (b - a < fps * 30) return v;
  const p0 = v.per * fps; let bp = p0, bs = -1, bmean = 1;
  for (let i = -60; i <= 60; i++) { const p = p0 * (1 + i * 0.00025), r = comb(p, a, b); if (r.best > bs) { bs = r.best; bp = p; bmean = r.mean; } }
  v.pulse = Math.round(bs / (bmean || 1) * 100) / 100;
  v.per = bp / fps; v.bpm = Math.round(60 / v.per * 100) / 100;
  const hw = comb(bp, h0, Math.min(e0, h0 + Math.floor(fps * 30))), g0 = (h0 + hw.ph) / fps;
  let bH = g0 + Math.round(((v.first || v.head) - g0) / v.per) * v.per; if (bH < v.head - 0.05) bH += v.per;
  const ea = Math.max(h0, e0 - Math.floor(fps * 45)), ew = comb(bp, ea, Math.max(ea + 2, e0 - Math.floor(fps * 1)));
  v.bH = Math.max(0, bH); v.bE = (ea + ew.ph) / fps; v.first = Math.min(v.bH, 9); v.phase = v.bE % v.per;
  return v;
}
mixAnalyse = function (t) {
  if (!t || !mixOn()) return null;
  if (mixInfo.has(t.id)) return mixInfo.get(t.id);
  const trim = () => { if (mixInfo.size > 40) mixInfo.delete(mixInfo.keys().next().value); };
  const c = mx3Cache[t.id];
  if (c && c.v3) { const box = { v: Object.assign({ cached: 1 }, c) }; mixInfo.set(t.id, box); trim(); return box; }
  const box = { v: undefined }; mixInfo.set(t.id, box); trim();
  const src = mixAnaSrc(t); if (!src) { box.v = null; return box; }
  (async () => {
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!OAC) return null;
    let ab = null, how = /^https?:/.test(src) ? "cdn" : "file";
    try { const r = await fetch(src); if (r.ok) ab = await r.arrayBuffer(); } catch (e) {}
    if (!ab && /^https:\/\/[^/]*saavncdn\.com\//.test(src)) { try { const r = await fetch(mx3Api + "/api/p?u=" + encodeURIComponent(src)); if (r.ok) { ab = await r.arrayBuffer(); how = "proxy"; } } catch (e) {} } // CDN without CORS: same-origin pass-through
    if (!ab) return null;
    const ctx = new OAC(1, 1, 8000);
    const buf = await new Promise((res, rej) => { const p = ctx.decodeAudioData(ab, res, rej); if (p && p.then) p.then(res, rej); });
    const v = mixAnaBuf(buf); if (!v) return null;
    try { mx3Extra(buf, v); } catch (e) {}
    v.src = how; return v;
  })().then(v => { box.v = v || null; if (v) mx3Save(t.id, v); }, () => { box.v = null; });
  return box;
};
const mixPlanV28 = mixPlan;
mixPlan = function (info, d) { // phrase-aligned start near where the outro begins
  if (!info || !info.per || info.bE == null || info.bH == null || !(info.pulse >= 1.1)) { const p = mixPlanV28(info, d); p.why = "v2"; return p; }
  const end = Math.min(d, info.end), per = info.per;
  let want;
  if (info.outro >= 4) want = Math.max(5, Math.min(12, info.outro * 0.8 + 1)); // blend over the song's own fade
  else { want = per * 16; while (want > 11) want /= 2; while (want < 5) want *= 2; } // hard ending: about 4 bars
  const desired = end - want, lo = end - 14, hi = end - 4;
  let at = -1, phrase = 0, cost = 1e9; // a 16-beat phrase if one is near, else 8 beats, else a bar (4), else the nearest beat
  const m0 = Math.ceil((lo - info.bE) / per), m1 = Math.floor((hi - info.bE) / per);
  for (let k = m0; k <= m1; k++) {
    const tb = info.bE + k * per, n = Math.round((tb - info.bH) / per), P = n % 16 === 0 ? 16 : n % 8 === 0 ? 8 : n % 4 === 0 ? 4 : 1;
    const c = Math.abs(tb - desired) + (P === 16 ? 0 : P === 8 ? 0.8 : P === 4 ? 2 : 4);
    if (c < cost) { cost = c; at = tb; phrase = P; }
  }
  if (at < 0) { at = info.bE + Math.round((desired - info.bE) / per) * per; phrase = 1; }
  at = Math.max(0, Math.min(at, end - 2));
  return { at, L: Math.max(2, Math.min(14, end - at)), end, phrase, why: phrase >= 8 ? "phrase" + phrase : phrase === 4 ? "bar" : "beat" };
};
function mx3Tempo(a, b) { // outgoing a, incoming b → rates that make both meet at the middle tempo
  if (!a || !b || !a.bpm || !b.bpm || !a.per || !b.per || a.bH == null || b.bH == null) return { skip: "no tempo" };
  if (!(a.pulse >= 1.6 && b.pulse >= 1.6)) return { skip: "weak beat (pulse " + a.pulse + " / " + b.pulse + ")" }; // old / live-played songs drift: no tempo change
  let best = null; for (const mul of [0.5, 1, 2]) { const r = a.bpm / (b.bpm * mul); if (!best || Math.abs(Math.log(r)) < Math.abs(Math.log(best.r))) best = { r, mul }; }
  const gap = Math.abs(best.r - 1);
  if (gap > MX3_GAP) return { skip: "tempo gap " + (gap * 100).toFixed(1) + "%", gap, mul: best.mul };
  if (gap < 0.002) return { ro: 1, ri: 1, gap, mul: best.mul, T: a.bpm };
  const T = Math.sqrt(a.bpm * b.bpm * best.mul);
  return { ro: T / a.bpm, ri: T / (b.bpm * best.mul), gap, mul: best.mul, T: Math.round(T * 100) / 100 };
}
function mx3Gains(a, b) { // + db = incoming louder; the louder side is turned down, never up (HTMLAudio volume ≤ 1)
  if (!a || !b || !(a.loud > -70) || !(b.loud > -70)) return { o: 1, i: 1, db: 0 };
  const db = Math.max(-6, Math.min(6, b.loud - a.loud));
  if (Math.abs(db) < 1) return { o: 1, i: 1, db: Math.round(db * 10) / 10 };
  return db > 0 ? { o: 1, i: Math.pow(10, -db / 20), db: Math.round(db * 10) / 10 } : { o: Math.pow(10, db / 20), i: 1, db: Math.round(db * 10) / 10 };
}
// rate / volume glides (100 ms ticks, timestamp-driven so throttled timers still land on the target)
const mx3Ramps = new Set(); let mx3Iv = 0, mx3 = null;
function mx3Base() { const r = typeof rateWant === "function" ? rateWant() : 1; return r == null ? 1 : r; }
function mx3SetTm(el, tm, exact) { if (!el) return; el._tm = tm; try { el.preservesPitch = true; el.mozPreservesPitch = true; el.webkitPreservesPitch = true; const r = mx3Base() * tm; if (Math.abs(el.playbackRate - r) > (exact ? 0 : 0.0004)) el.playbackRate = r; } catch (e) {} }
function mx3Tick() {
  const now = performance.now();
  for (const r of [...mx3Ramps]) { const x = Math.min(1, (now - r.t0) / r.ms), e = x * x * (3 - 2 * x), v = r.from + (r.to - r.from) * e; if (r.kind === "tm") mx3SetTm(r.el, v, x >= 1); else { try { r.el.volume = Math.max(0, Math.min(1, v)); } catch (er) {} } if (x >= 1) mx3Ramps.delete(r); }
  if (mx3Ramps.size && !mx3Iv) mx3Iv = setInterval(mx3Tick, 100); else if (!mx3Ramps.size && mx3Iv) { clearInterval(mx3Iv); mx3Iv = 0; }
}
function mx3Ramp(el, kind, to, ms) {
  for (const r of [...mx3Ramps]) if (r.el === el && r.kind === kind) mx3Ramps.delete(r);
  mx3Ramps.add({ el, kind, from: kind === "tm" ? (el._tm || 1) : el.volume, to, t0: performance.now(), ms: Math.max(1, ms) }); mx3Tick();
}
function mx3Clear(el) { // stop every glide on el and put it back to its own tempo and full volume
  for (const r of [...mx3Ramps]) if (r.el === el) mx3Ramps.delete(r); mx3Tick();
  if (el && el._tm && el._tm !== 1) mx3SetTm(el, 1, true);
}
const rateApplyV28 = rateApply;
rateApply = function () { // speed setting × AutoMix tempo factor (el._tm)
  const r = rateWant(); if (r == null) return rateApplyV28.apply(this, arguments);
  for (const el of [audio, mixPre]) { if (!el) continue; try { el.preservesPitch = true; el.mozPreservesPitch = true; el.webkitPreservesPitch = true; const w = r * (el._tm || 1); if (Math.abs(el.playbackRate - w) > 0.001) el.playbackRate = w; el.defaultPlaybackRate = r; } catch (e) {} }
};
function mx3Pre() { // pick the plan for the coming blend; glide the outgoing song toward the middle tempo before it starts
  if (mixFade || mixBusy || !mixOn() || mode !== "audio" || eqRouted || mixHid() || userPaused || audio.paused || (typeof jamOn === "function" && jamOn())) return;
  const t = queue[qi], d = audio.duration; if (!t || !isFinite(d) || d < 40 || (typeof isPod === "function" && isPod(t))) return;
  const j = mixNextIndex(); if (j < 0) return;
  const n = queue[j]; if (!mixInfo.has(n.id) && d - audio.currentTime < 100) mixAnalyse(n); // read the next song early (≈1.5 MB at 48 kbps), so its tempo is known in time
  const ab = mixInfo.get(t.id), a = ab && ab.v; if (!a) { if (!ab) mixAnalyse(t); return; }
  const nb = mixInfo.get(n.id), b = nb && nb.v;
  const plan = mixPlan(a, d), key = t.id + ">" + n.id + "@" + plan.at.toFixed(2);
  if (!mx3 || mx3.key !== key) { if (mx3 && mx3.pre && typeof mx3.pre === "object" && !mx3.blend && !mixFade) mx3Clear(audio); mx3 = { key, out: t.id, inn: n.id, outTitle: t.title, inTitle: n.title, bpmOut: a.bpm || 0, bpmIn: b ? b.bpm || 0 : 0, plan, tempo: null, gains: null, src: [a.src || (a.cached ? "cache" : ""), b ? b.src || (b.cached ? "cache" : "") : ""] }; window.__mix3 = mx3; }
  if (b && !mx3.tempo) { mx3.tempo = mx3Tempo(a, b); mx3.gains = mx3Gains(a, b); mx3.bpmIn = b.bpm || 0; mx3.headIn = b.bH; mx3.loud = [a.loud, b.loud]; }
  const tp = mx3.tempo; if (!tp || !tp.ro || mx3.pre) return;
  const toAt = plan.at - audio.currentTime; if (toAt > 9 || toAt < 0) return;
  if (Math.abs(tp.ro - 1) < 0.0005) { mx3.pre = "none"; return; }
  const ms = Math.min(5000, (toAt - 1.6) / (audio.playbackRate || 1) * 1000);
  if (ms < 800) { tp.ri = tp.ri / tp.ro; tp.ro = 1; mx3.pre = "late (incoming takes the whole change)"; return; } // too close: leave the outgoing song alone
  mx3.pre = { ms: Math.round(ms), to: tp.ro }; mx3Ramp(audio, "tm", tp.ro, ms);
}
const mixMaybeV28 = mixMaybe;
mixMaybe = function () { try { mx3Pre(); } catch (e) {} return mixMaybeV28.apply(this, arguments); };
const mixStartV28 = mixStart;
mixStart = function (j, n, url, L, head) {
  try {
    const st = mx3 && mx3.inn === n.id ? mx3 : null;
    if (st && mixPre) { if (st.tempo && st.tempo.ri) mx3SetTm(mixPre, st.tempo.ri); st.head = head; if (head > 0.02 && head <= 0.3 && mixPre.readyState >= 1) { try { mixPre.currentTime = head; } catch (e) {} } }
  } catch (e) {}
  return mixStartV28.apply(this, arguments);
};
const mixCommitV28 = mixCommit;
mixCommit = function (j, t, url, el, L) {
  const old = audio, st = mx3 && mx3.inn === t.id && queue[qi] && mx3.out === queue[qi].id ? mx3 : null;
  const Lw = L / (old.playbackRate || 1); // L is in the outgoing song's seconds; the fade runs on the clock
  mixCommitV28.call(this, j, t, url, el, Lw);
  if (!st || !mixFade || mixFade.el !== el || mixFade.old !== old) return;
  const fade = mixFade; clearInterval(fade.iv);
  const g = st.gains || { o: 1, i: 1, db: 0 }, tp = st.tempo && st.tempo.ri ? st.tempo : null;
  const ia = mixInfo.get(st.out), ib = mixInfo.get(st.inn), a = ia && ia.v, b = ib && ib.v;
  const lock = tp && a && b && a.per && b.per && b.bH != null ? { uo: a.per * Math.max(1, tp.mul), ui: b.per * Math.max(1, 1 / tp.mul), refO: st.plan.at, refI: b.bH } : null;
  const v0 = old.volume, t0 = performance.now(), ms = Lw * 1000, tmI = el._tm || 1;
  (window.__mix3log = window.__mix3log || []).push(st); if (window.__mix3log.length > 10) window.__mix3log.shift();
  st.blend = { L: Math.round(Lw * 100) / 100, at: Date.now(), startOut: Math.round(old.currentTime * 100) / 100, gOut: Math.round(g.o * 1000) / 1000, gIn: Math.round(g.i * 1000) / 1000, rateOut: old.playbackRate, rateIn: tmI * mx3Base(), lock: !!lock, errMs: [] };
  const step = () => {
    const x = Math.min(1, (performance.now() - t0) / ms), go = 1 + (g.o - 1) * Math.min(1, x / 0.35);
    try { old.volume = Math.max(0, Math.min(1, v0 * go * Math.cos(x * Math.PI / 2))); el.volume = Math.max(0, Math.min(1, g.i * Math.sin(x * Math.PI / 2))); } catch (e) {}
    if (lock && !lock.seeking && x > 0.02 && x < 0.85 && !old.paused && !el.paused && el.readyState >= 3) { // keep the beats on top of each other
      let dd = (el.currentTime - lock.refI) / lock.ui - (old.currentTime - lock.refO) / lock.uo; dd -= Math.round(dd); // in beats, + = incoming ahead
      if (st.blend.errMs.length < 400) st.blend.errMs.push(Math.round(dd * lock.ui * 1000));
      const hs = lock.h || (lock.h = []); hs.push(dd); if (hs.length > 8) hs.shift(); lock.k = lock.k || 0; const da = hs.reduce((p, q) => p + q, 0) / hs.length;
      if ((lock.snaps || 0) < 2 && x < 0.2 && Math.abs(dd) * lock.ui > 0.035) { // the new song starts a little late (play() latency): while it is still almost silent, jump it onto the beat
        lock.snaps = (lock.snaps || 0) + 1; (st.blend.snapMs = st.blend.snapMs || []).push(Math.round(dd * lock.ui * 1000)); lock.seeking = true; lock.h = [];
        const done = () => { lock.seeking = false; }; el.addEventListener("seeked", done, { once: true }); setTimeout(done, 700);
        try { el.currentTime = Math.max(0, el.currentTime - dd * lock.ui + (lock.lead || 0.055) * (el.playbackRate || 1)); } catch (e) { done(); } // + the time a seek itself takes
      } else if (++lock.k % 10 === 0) { // every 0.5 s at most (each playbackRate change costs the time-stretcher a little): close the gap over ~2 s
        const e = da * lock.ui, corr = Math.abs(e) < 0.012 ? 0 : Math.round(Math.max(-0.03, Math.min(0.03, -e / 2)) / 0.005) * 0.005;
        if (corr !== lock.corr) { lock.corr = corr; lock.changes = (lock.changes || 0) + 1; mx3SetTm(el, tmI * (1 + corr)); }
      }
    } else if (lock && x >= 0.85 && el._tm !== tmI) { mx3SetTm(el, tmI); st.blend.rateChanges = lock.changes || 0; }
    if (x >= 1 || old.ended) {
      if (mixFade === fade) { mixFade = null; clearInterval(fade.iv); }
      mixDrop(old);
      const dur = Math.max(4000, Math.abs(1 - tmI) / 0.004 * 1000);
      if (Math.abs((el._tm || 1) - 1) > 0.0004) mx3Ramp(el, "tm", 1, dur); else mx3SetTm(el, 1, true);
      if (g.i < 0.999) mx3Ramp(el, "vol", 1, 10000); else { try { el.volume = 1; } catch (e) {} }
      st.settle = { tempoMs: Math.round(dur), volMs: g.i < 0.999 ? 10000 : 0, done: Date.now() };
    }
  };
  fade.iv = setInterval(step, 50); step();
};
const mixAbortV28 = mixAbort;
mixAbort = function () {
  const busy = !!mixFade, r = mixAbortV28.apply(this, arguments);
  try { const had = mx3Ramps.size || (audio._tm && audio._tm !== 1); mx3Ramps.clear(); mx3Tick(); if (had) { audio._tm = 1; rateApply(); if (!busy) { try { audio.volume = 1; } catch (e) {} } } if (mx3) { mx3.aborted = Date.now(); mx3 = null; } } catch (e) {}
  return r;
};
window.__mix3fn = { analyse: t => { const x = mixAnalyse(t); return x ? x.v : null; }, tempo: mx3Tempo, gains: mx3Gains, plan: (i, d) => mixPlan(i, d), cache: () => mx3Cache, ramps: () => [...mx3Ramps].map(r => ({ kind: r.kind, to: r.to, ms: r.ms, main: r.el === audio })), get state() { return mx3; } };

// ===== v2.0.0: background watchdog (app) — gaana badalne ke baad agar naya gaana background me start na ho (slow / mobile data), khud dobara chalao =====
let bgSwitchAt = 0, bgStuck = 0;
const nextBgW = next; next = function () { bgSwitchAt = Date.now(); bgStuck = 0; return nextBgW.apply(this, arguments); };
const mixCommitBgW = mixCommit; mixCommit = function () { bgSwitchAt = Date.now(); bgStuck = 0; return mixCommitBgW.apply(this, arguments); };
setInterval(() => {
  try {
    if (!window.DHUN_NATIVE || !document.hidden || userPaused || mode !== "audio" || !queue[qi] || Date.now() - bgSwitchAt > 45000) { bgStuck = 0; return; }
    const a = audio; if (!a || a.ended) return;
    if (!a.paused && a.readyState >= 3) { bgStuck = 0; return; }
    bgStuck++;
    if (bgStuck === 2 && a.paused) a.play().catch(() => {});
    if (bgStuck === 6 || bgStuck === 14) loadCurrent(true, a.currentTime || 0); // 12 s / 28 s tak atka: dobara load
  } catch (e) {}
}, 2000);
// ===== v2.0.0: Apple Music jaisa bass-swap — naya gaana pehle bina bass ke (filtered) aata hai, beech me bass dono songs ke beech swap hota hai =====
function mxRoute(el) {
  try {
    if (!el) return null; if (el._fx) return el._fx;
    if (el.crossOrigin !== "anonymous" || !/saavncdn\.com/.test(el.currentSrc || el.src || "")) return null;
    const c = mixCtx(); if (!c || c.state !== "running") return null;
    const s = c.createMediaElementSource(el), hp = c.createBiquadFilter(), g = c.createGain();
    hp.type = "highpass"; hp.Q.value = 0.71; hp.frequency.value = 10; s.connect(hp); hp.connect(g); g.connect(c.destination);
    el._fx = { s, hp, g }; return el._fx;
  } catch (e) { return null; }
}
mixFx = function (old, L) { // outgoing: bass nikalta hai blend ke beech, end tak halka "thin" hota jata hai
  const fx = mxRoute(old); if (!fx) return false;
  try {
    const c = mixCtx(), t0 = c.currentTime, f = fx.hp.frequency;
    f.cancelScheduledValues(t0); f.setValueAtTime(Math.max(10, f.value || 10), t0); f.setValueAtTime(Math.max(10, f.value || 10), t0 + L * 0.38);
    f.exponentialRampToValueAtTime(260, t0 + L * 0.55); f.exponentialRampToValueAtTime(650, t0 + L);
    return true;
  } catch (e) { return false; }
};
const mixCommitAmx = mixCommit;
mixCommit = function (j, t, url, el, L) {
  const r = mixCommitAmx.apply(this, arguments);
  try {
    if (mixFade && mixFade.el === el) { // incoming: shuru me sirf highs/vocals, bass beech me aata hai (outgoing ka bass jaate hi)
      const fx = mxRoute(el);
      if (fx) {
        const c = mixCtx(), t0 = c.currentTime, f = fx.hp.frequency, Lw = L / ((mixFade.old && mixFade.old.playbackRate) || 1);
        f.cancelScheduledValues(t0); f.setValueAtTime(320, t0); f.setValueAtTime(320, t0 + Lw * 0.42);
        f.exponentialRampToValueAtTime(60, t0 + Lw * 0.58); f.exponentialRampToValueAtTime(10, t0 + Lw * 0.75);
        (window.__mix2 || {}).fxIn = true;
      }
    }
  } catch (e) {}
  return r;
};

/* ===== v30: New-user onboarding (variant A, Apple Music bubbles) — core ===== */

// ===== v30 (sample): First-run music-taste onboarding — CORE (shared by variant A and B) =====
// Paste this block, then ONE variant block (variant-A.js or variant-B.js), before the final `})();` of app.js.
// localStorage keys (via store, so stored as m_<key>):
//   m_onbDone  true once the person finished or skipped onboarding (first-run flag)
//   m_onbPick  {langs:["hindi","punjabi"], artists:[{id,name,image}], at:<ms>}   (the picks)
//   m_onbArtC  {name:{id,name,image}} artist lookup cache for chart-derived artists (7 days)
//   m_onbHome  {sig, day, rows:[...]} the picks-based Home rows (refreshed daily / when picks change)
const ONB_LANGS = [
  ["hindi", "Hindi", "हिन्दी", "#ff4d6d,#8a1030"], ["english", "English", "English", "#4d8dff,#16357a"], ["punjabi", "Punjabi", "ਪੰਜਾਬੀ", "#ffb03a,#9a4a00"],
  ["tamil", "Tamil", "தமிழ்", "#ff6b3d,#7a1f00"], ["telugu", "Telugu", "తెలుగు", "#c86bff,#4b1a7a"], ["bhojpuri", "Bhojpuri", "भोजपुरी", "#2fd39a,#00593f"],
  ["marathi", "Marathi", "मराठी", "#ff8a3d,#8a2f00"], ["bengali", "Bengali", "বাংলা", "#ff5fa2,#7a0f45"], ["gujarati", "Gujarati", "ગુજરાતી", "#f5d04a,#806000"],
  ["kannada", "Kannada", "ಕನ್ನಡ", "#ff4b4b,#6e0d0d"], ["malayalam", "Malayalam", "മലയാളം", "#3fd0d0,#0d5a5a"], ["haryanvi", "Haryanvi", "हरियाणवी", "#9d7bff,#33208a"],
  ["rajasthani", "Rajasthani", "राजस्थानी", "#ff7f50,#8a3010"], ["odia", "Odia", "ଓଡ଼ିଆ", "#5fd35f,#155a15"]
];
const ONB_SEED = {"hindi":[["459320","Arijit Singh","artists/Arijit_Singh_004_20241118063717_150x150.jpg"],["455130","Shreya Ghoshal","artists/Shreya_Ghoshal_007_20241101074144_150x150.jpg"],["455124","Mohit Chauhan","artists/Mohit_Chauhan_150x150.jpg"],["881158","Jubin Nautiyal","artists/Jubin_Nautiyal_003_20231130204020_150x150.jpg"],["464932","Neha Kakkar","artists/Neha_Kakkar_007_20241212115832_150x150.jpg"],["455125","Sonu Nigam","artists/Sonu_Nigam_003_20260813182013_150x150.jpg"],["455109","Lata Mangeshkar","artists/Lata_Mangeshkar_004_20230623105323_150x150.jpg"],["455144","Kishore Kumar","artists/Kishore_Kumar_150x150.jpg"],["456323","Pritam","artists/Pritam_Chakraborty-20170711073326_150x150.jpg"],["456269","A.R. Rahman","artists/AR_Rahman_002_20210120084455_150x150.jpg"],["702452","Vishal Mishra","artists/Vishal_Mishra_005_20251120085316_150x150.jpg"],["3623110","Sachet Tandon","artists/Sachet_Tandon_20191129105330_150x150.jpg"],["888127","Darshan Raval","artists/Darshan_Raval_006_20250807060352_150x150.jpg"],["455782","KK","artists/KK_150x150.jpg"],["456863","Badshah","artists/Badshah_006_20241118064015_150x150.jpg"],["455275","Shankar Mahadevan","artists/Shankar_Mahadevan_150x150.jpg"],["455129","Sunidhi Chauhan","artists/Sunidhi_Chauhan_005_20250515061617_150x150.jpg"],["505312","Mohammed Rafi","artists/Mohammed_Rafi_150x150.jpg"]],"english":[["565990","Taylor Swift","artists/Taylor_Swift_003_20200226074119_150x150.jpg"],["578407","Ed Sheeran","artists/Ed_Sheeran_002_20250625073038_150x150.jpg"],["615155","The Weeknd","artists/The_Weeknd_002_20241003071400_150x150.jpg"],["568565","Justin Bieber","artists/Justin_Bieber_005_20201127112218_150x150.jpg"],["1274170","Dua Lipa","artists/Dua_Lipa_004_20231120090922_150x150.jpg"],["1918741","Billie Eilish","artists/Billie_Eilish_20190211151539_150x150.jpg"],["575153","Coldplay","artists/Coldplay_002_20241003070447_150x150.jpg"],["566404","Bruno Mars","artists/Bruno_Mars_003_20260324060413_150x150.jpg"],["589552","Ariana Grande","artists/Ariana_Grande_007_20260616180049_150x150.jpg"],["599452","Imagine Dragons","artists/Imagine_Dragons_150x150.jpg"],["603814","Sabrina Carpenter","artists/Sabrina_Carpenter_001_20250313025519_150x150.jpg"],["755042","Charlie Puth","artists/Charlie_Puth_004_20221012071125_150x150.jpg"]],"punjabi":[["468245","Diljit Dosanjh","artists/Diljit_Dosanjh_005_20231025073054_150x150.jpg"],["697691","Karan Aujla","artists/Karan_Aujla_005_20260925061936_150x150.jpg"],["3319750","Sidhu Moose Wala","artists/Sidhu_Moose_Wala_004_20250617183705_150x150.jpg"],["681966","AP Dhillon","artists/AP_Dhillon_004_20251023102150_150x150.jpg"],["14087974","Shubh","artists/Shubh_000_20220921112507_150x150.jpg"],["712878","Guru Randhawa","artists/Guru_Randhawa_005_20261026140443_150x150.jpg"],["788130","B Praak","artists/B_Praak_001_20191118112005_150x150.jpg"],["679243","Ammy Virk","artists/Ammy_Virk_005_20241101070506_150x150.jpg"],["2861360","Jassie Gill","artists/Jassie_Gill_007_20240124121355_150x150.jpg"],["672167","Harrdy Sandhu","artists/Hardy_Sandhu_001_20190913112018_150x150.jpg"],["673166","Satinder Sartaaj","artists/Satinder_Sartaaj_150x150.jpg"],["455653","Gurdas Maan","artists/Gurdas_Maan_005_20250114134730_150x150.jpg"]],"tamil":[["455663","Anirudh Ravichander","artists/Anirudh_Ravichander_003_20260121134149_150x150.jpg"],["456269","A.R. Rahman","artists/AR_Rahman_002_20210120084455_150x150.jpg"],["689580","Sid Sriram","artists/Sid_Sriram_005_20240425180600_150x150.jpg"],["456091","Yuvan Shankar Raja","artists/Yuvan_Shankar_Raja_002_20180802174245_150x150.jpg"],["455243","Harris Jayaraj","artists/Harris_Jayaraj_002_20230718071330_150x150.jpg"],["455454","G.V. Prakash Kumar","artists/G_V__Prakash_Kumar_003_20251113063655_150x150.jpg"],["455662","Dhanush","artists/Dhanush_150x150.jpg"],["455130","Shreya Ghoshal","artists/Shreya_Ghoshal_007_20241101074144_150x150.jpg"],["457536","Ilaiyaraaja","artists/Ilaiyaraaja_001_20251020081419_150x150.jpg"],["457494","D. Imman","artists/D_Imman_003_20180821182708_150x150.jpg"],["557323","Santhosh Narayanan","artists/Santhosh_Narayanan_002_20250527101718_150x150.jpg"],["773021","Hiphop Tamizha","artists/Hiphop_Tamizha_002_20230315131424_150x150.jpg"]],"telugu":[["455170","Devi Sri Prasad","artists/Devi_Sri_Prasad_008_20250619062824_150x150.jpg"],["544471","Thaman S","artists/Thaman_S__007_20231106094011_150x150.jpg"],["689580","Sid Sriram","artists/Sid_Sriram_005_20240425180600_150x150.jpg"],["2173013","Anurag Kulkarni","artists/Anurag_Kulkarni_004_20251029091123_150x150.jpg"],["813721","M. M. Keeravani","artists/M__M__Keeravani_002_20240129101710_150x150.jpg"],["544381","Mangli","artists/Mangli_Satyavathi_001_20240701121028_150x150.jpg"],["464656","Armaan Malik","artists/Armaan_Malik_006_20260813132832_150x150.jpg"],["1941508","Kaala Bhairava","artists/Kaala_Bhairava_20181003123414_150x150.jpg"],["455233","Mickey J Meyer","artists/Mickey_J_Meyer_150x150.jpg"],["673803","Sunitha Upadrasta","artists/Sunitha_Upadrashta_003_20240424064243_150x150.jpg"],["468135","Rahul Sipligunj","artists/Rahul_Sipligunj_150x150.jpg"],["1984879","Chinmayi Sripada","artists/Chinmayi_Sripada_002_20241206081603_150x150.jpg"]],"bhojpuri":[["456857","Pawan Singh","artists/Pawan_Singh_003_20241119074737_150x150.jpg"],["473591","Khesari Lal Yadav","artists/Khesari_Lal_Yadav_004_20241119074533_150x150.jpg"],["497873","Arvind Akela Kallu","artists/Arvind_Akela_004_20241230072800_150x150.jpg"],["2409737","Shilpi Raj","artists/Shilpi_Raj_003_20250310065400_150x150.jpg"],["759033","Ritesh Pandey","artists/Ritesh_Pandey_003_20230922124324_150x150.jpg"],["456985","Dinesh Lal Yadav","artists/Dinesh_Lal_Yadav_150x150.jpg"],["1197832","Neelkamal Singh","artists/Neelkamal_Singh_002_20251006060110_150x150.jpg"],["463903","Priyanka Singh","artists/Priyanka_Singh_004_20241119104131_150x150.jpg"],["532650","Ankush Raja","artists/Ankush_Raja_003_20250825092440_150x150.jpg"],["461569","Sharda Sinha","artists/Sharda_Sinha_20190327091253_150x150.jpg"],["464474","Manoj Tiwari","artists/Manoj_Tiwari_150x150.jpg"],["4504948","Antra Singh Priyanka","artists/Antra_Singh_Priyanka_004_20250227064120_150x150.jpg"]],"marathi":[["459381","Ajay-Atul","artists/Ajay_Atul_003_20230228105414_150x150.jpg"],["455853","Avadhoot Gupte","artists/Avadhoot_Gupte_003_20250227062254_150x150.jpg"],["1926984","Adarsh Shinde","artists/Adarsh_Shinde_004_20240205115913_150x150.jpg"],["455275","Shankar Mahadevan","artists/Shankar_Mahadevan_150x150.jpg"],["455109","Lata Mangeshkar","artists/Lata_Mangeshkar_004_20230623105323_150x150.jpg"],["455166","Asha Bhosle","artists/Asha_Bhosle_002_20200212082318_150x150.jpg"],["455747","Vaishali Samant","artists/Vaishali_Samant_004_20230406103655_150x150.jpg"],["455863","Swapnil Bandodkar","artists/Swapnil_Bandodkar_150x150.jpg"],["671200","Rohit Raut","artists/Rohit_Shyam_Raut_003_20251111120019_150x150.jpg"],["455748","Anand Shinde","artists/Anand_Shinde_150x150.jpg"],["455939","Bela Shende","artists/Bela_Shende_003_20240129070549_150x150.jpg"],["7008269","Kartiki Kalyanji Gaikwad","artists/Kartiki_Kalyanji_Gaikwad_000_20250114062112_150x150.jpg"]],"bengali":[["459320","Arijit Singh","artists/Arijit_Singh_004_20241118063717_150x150.jpg"],["485944","Anupam Roy","artists/Anupam_Roy_007_20250623084828_150x150.jpg"],["455130","Shreya Ghoshal","artists/Shreya_Ghoshal_007_20241101074144_150x150.jpg"],["455144","Kishore Kumar","artists/Kishore_Kumar_150x150.jpg"],["461398","Hemanta Kumar Mukhopadhyay","artists/Hemanta_Kumar_Mukhopadhyay_000_20200302140745_150x150.jpg"],["491994","Nachiketa","artists/Nachiketa_001_20210107112106_150x150.jpg"],["745699","Anirban Bhattacharya","artists/Anirban_Bhattacharya_002_20200517092625_150x150.jpg"],["503355","Rupankar Bagchi","artists/Rupankar_Bagchi_006_20241007054754_150x150.jpg"],["743118","Lagnajita Chakraborty","artists/Lagnajita_Chakraborty_003_20251029092948_150x150.jpg"],["641165","Iman Chakraborty","artists/Iman_Chakraborty_003_20250910142550_150x150.jpg"],["455135","Shaan","artists/Shaan_006_20261012091314_150x150.jpg"],["464912","Jeet Gannguli","artists/Jeet_Gannguli_003_20241209065157_150x150.jpg"]],"gujarati":[["847931","Kinjal Dave","artists/Kinjal_Dave_003_20241217095517_150x150.jpg"],["2967909","Geeta Rabari","artists/Geeta_Rabari_20191129080213_150x150.jpg"],["504549","Kirtidan Gadhvi","artists/Kirtidan_Gadhvi_005_20250320061127_150x150.jpg"],["5934787","Jignesh  Kaviraj","768/Judai-Tari-Ne-Mari-Gujarati-2018-20190122115210-150x150.jpg"],["502671","Aishwarya Majmudar","artists/Aishwarya_Majmudar_004_20260811094127_150x150.jpg"],["461968","Sachin-Jigar","artists/Sachin_Jigar_003_20251222093820_150x150.jpg"],["2235624","Osman Mir","artists/Osman_Mir_006_20211221070018_150x150.jpg"],["472266","Parthiv Gohil","artists/Parthiv_Gohil_003_20240725070359_150x150.jpg"],["496020","Rakesh Barot","artists/Rakesh_Barot_004_20250728064703_150x150.jpg"],["726807","Gaman Santhal","artists/Gaman_Santhal_002_20251117091310_150x150.jpg"],["2214608","Alpa Patel","artists/Alpa_Patel_002_20240521101938_150x150.jpg"],["1144187","Kajal Maheriya","artists/Kajal_Maheriya_20190709113326_150x150.jpg"]],"kannada":[["459588","Vijay Prakash","artists/Vijay_Prakash_007_20250225123208_150x150.jpg"],["455125","Sonu Nigam","artists/Sonu_Nigam_003_20260813182013_150x150.jpg"],["463801","Arjun Janya","artists/Arjun_Janya_004_20230327131756_150x150.jpg"],["464656","Armaan Malik","artists/Armaan_Malik_006_20260813132832_150x150.jpg"],["455130","Shreya Ghoshal","artists/Shreya_Ghoshal_007_20241101074144_150x150.jpg"],["473664","Rajesh Krishnan","artists/Rajesh_Krishnan_003_20250217132949_150x150.jpg"],["3560654","Sanjith Hegde","artists/Sanjith_Hegde_002_20230413072406_150x150.jpg"],["480239","Raghu Dixit","artists/Raghu_Dixit_150x150.jpg"],["465814","V. Harikrishna","artists/V_Harikrishna_150x150.jpg"],["743888","Chandan Shetty","artists/Chandan_Shetty_150x150.jpg"],["586996","Puneeth Rajkumar","artists/Puneeth_Rajkumar_004_20250825093702_150x150.jpg"],["487228","Anuradha Bhat","artists/Anuradha_Bhat_002_20190726074334_150x150.jpg"]],"malayalam":[["483224","K. S. Chithra","artists/K_S_Chithra_002_20190906071921_150x150.jpg"],["458475","K.J. Yesudas","artists/KJ_Yesudas_150x150.jpg"],["546310","Vineeth Sreenivasan","artists/Vineeth_Sreenivasan_003_20240508103358_150x150.jpg"],["758679","Sushin Shyam","artists/Sushin_Shyam_002_20250707125538_150x150.jpg"],["483697","Vidhu Prathap","artists/Vidhu_Prathap_150x150.jpg"],["455130","Shreya Ghoshal","artists/Shreya_Ghoshal_007_20241101074144_150x150.jpg"],["491878","M.G. Sreekumar","artists/M_G_Sreekumar_150x150.jpg"],["455179","Haricharan","artists/Haricharan_150x150.jpg"],["665344","Sithara Krishnakumar","artists/Sithara_Krishnakumar_003_20240429052356_150x150.jpg"],["663191","Gopi Sunder","artists/Gopi_Sundar_001_20190827112215_150x150.jpg"],["1720724","Hesham Abdul Wahab","artists/Hesham_Abdul_Wahab_001_20220919094035_150x150.jpg"],["8284382","Dabzee","artists/Dabzee_000_20230516072112_150x150.jpg"]],"haryanvi":[["497099","Masoom Sharma","artists/Masoom_Sharma_003_20250619064935_150x150.jpg"],["496976","Raju Punjabi","artists/Raju_Punjabi_001_20191130065747_150x150.jpg"],["5007756","Sapna Choudhary","artists/Sapna_Choudhary_000_20220916102820_150x150.jpg"],["4816353","Renuka Panwar","artists/Renuka_Panwar_004_20240715112921_150x150.jpg"],["6035935","Diler Kharkiya","artists/Diler_Kharkiya_002_20200716105505_150x150.jpg"],["4474268","Amanraj Gill","artists/Amanraj_Gill_20191130140635_150x150.jpg"],["6025448","Khasa Aala Chahar","artists/Khasa_Aala_Chahar_001_20230313111956_150x150.jpg"],["5362895","Gulzaar Chhaniwala","artists/Gulzaar_Chhaniwala_003_20200822041826_150x150.jpg"],["6870116","Pranjal Dahiya","artists/Pranjal_Dahiya_001_20250617180520_150x150.jpg"],["1984055","Ajay Hooda","artists/Ajay_Hooda_20191130140344_150x150.jpg"],["499441","Surender Romio","artists/Surender_Romio_002_20230323063812_150x150.jpg"],["5676853","Sumit Goswami","artists/Sumit_Goswami_20191130131014_150x150.jpg"]],"rajasthani":[["488256","Swaroop Khan","artists/Swaroop_Khan_150x150.jpg"],["472968","Mame Khan","artists/Mame_Khan_20191129073056_150x150.jpg"],["593932","Rapperiya Baalam","artists/Rapperiya_Baalam_001_20191203114712_150x150.jpg"],["701384","Geeta Goswami","artists/Geeta_Goswami_20191130132353_150x150.jpg"],["479436","Seema Mishra","artists/Seema_Mishra_150x150.jpg"],["847925","Kapil Jangir","artists/Kapil_Jangir_002_20261006085124_150x150.jpg"],["485382","Prakash Mali","artists/Prakash_Mali_20191130085439_150x150.jpg"],["711562","Rani Rangili","artists/Rani_Rangili_20191129073418_150x150.jpg"],["455142","Kumar Sanu","artists/Kumar_Sanu_150x150.jpg"],["670088","Sarita Kharwal","artists/Sarita_Kharwal_150x150.jpg"],["470645","Moinuddin Manchala","artists/Moinuddin_Manchala_150x150.jpg"],["456497","Ila Arun","artists/Ila_Arun_20200205103703_150x150.jpg"]],"odia":[["711881","Humane Sagar","artists/Humane_Sagar_002_20240521123429_150x150.jpg"],["485339","Ira Mohanty","artists/Ira_Mohanty_002_20240626112719_150x150.jpg"],["3706914","Babushan Mohanty","artists/Babushan_Mohanty_000_20240626112309_150x150.jpg"],["5863742","Diptirekha Padhi","artists/Diptirekha_Padhi_002_20240521110611_150x150.jpg"],["5836016","Mantu Chhuria","artists/Mantu_Chhuria_001_20240626113037_150x150.jpg"],["1746344","Satyajeet Pradhan","artists/Satyajeet_Pradhan_20191127110230_150x150.jpg"],["3919092","Sricharan Mohanty","artists/Sricharan_Mohanty_000_20260706184023_150x150.jpg"],["492887","Akshaya Mohanty","artists/Akshaya_Mohanty_150x150.jpg"],["538939","Abhijit Majumdar","artists/Abhijit_Majumdar_001_20220216115625_150x150.jpg"],["673080","Sohini Mishra","artists/Sohini_Mishra_20191127110430_150x150.jpg"],["3666633","Aseema Panda","artists/Aseema_Panda_004_20250619094741_150x150.jpg"],["495390","Tapu Mishra","artists/Tapu_Mishra_20191127110649_150x150.jpg"]]};
const ONB_CHART = { hindi: 1, punjabi: 1, english: 1, bhojpuri: 1, haryanvi: 1 };
const onbImg = (u, big) => { u = String(u || ""); if (!u) return "/icon-192.png"; if (!/^https?:/.test(u)) u = "https://c.saavncdn.com/" + u; return big ? u.replace("150x150", "500x500") : u; };
const onbAnd = a => a.length > 1 ? a.slice(0, -1).join(", ") + " & " + a[a.length - 1] : (a[0] || "");
const onbLangName = k => (ONB_LANGS.find(l => l[0] === k) || [k, k])[1];
let onbPick = store.get("onbPick", null);
if (!onbPick || !Array.isArray(onbPick.langs) || !Array.isArray(onbPick.artists)) onbPick = null;
const onb = { el: null, step: 1, from: "first", langs: new Set(), artists: new Map(), pool: [], q: "", res: null, qT: 0, extra: {} };
function onbIsNew() { return !store.get("onbDone", false) && !onbPick && !(hist.songs || []).length && !(recent || []).length; }
function onbBasePool(langs) {
  const lists = langs.map(l => (ONB_SEED[l] || []).map(([id, name, image]) => ({ id, name, image, lang: l })));
  const out = [], seen = new Set();
  for (let i = 0; i < 20; i++) for (const L of lists) { const a = L[i]; if (a && !seen.has(a.id)) { seen.add(a.id); out.push(a); } }
  return out;
}
function onbPoolFor() {
  const langs = [...onb.langs]; if (!langs.length) langs.push("hindi", "english", "punjabi");
  const base = onbBasePool(langs); const seen = new Set(base.map(a => a.id));
  // live: artists who are in the current Top 50 of each chosen language (real JioSaavn chart), merged in after the first row
  const ex = []; for (const l of langs) for (const a of (onb.extra[l] || [])) if (!seen.has(a.id)) { seen.add(a.id); ex.push(a); }
  // keep artists the person already picked (from search or earlier) visible at the front
  const picked = [...onb.artists.values()].filter(a => !base.some(b => b.id === a.id) && !ex.some(b => b.id === a.id));
  return [...picked, ...base.slice(0, 6), ...ex.slice(0, 8), ...base.slice(6)];
}
function onbChartExtras() {
  const artC = store.get("onbArtC", {}); const fresh = artC.__at && Date.now() - artC.__at < 7 * 864e5; const C = fresh ? artC : { __at: Date.now() };
  [...onb.langs].filter(l => ONB_CHART[l] && !onb.extra[l]).forEach(l => {
    onb.extra[l] = [];
    api("/api/chart?l=" + l).then(async d => {
      const cnt = {}; for (const t of (d.items || []).slice(0, 50)) { const a = String(t.artist || "").split(",")[0].trim(); if (a) cnt[a] = (cnt[a] || 0) + 1; }
      const known = new Set(onbBasePool([l]).map(a => a.name.toLowerCase()));
      const names = Object.entries(cnt).sort((a, b) => b[1] - a[1]).map(x => x[0]).filter(n => !known.has(n.toLowerCase())).slice(0, 8);
      const got = await Promise.all(names.map(n => C[n] !== undefined ? Promise.resolve(C[n]) : api("/api/artists?q=" + encodeURIComponent(n)).then(r => { const a = (r.items || [])[0]; const v = a && a.name.toLowerCase().replace(/\W/g, "") === n.toLowerCase().replace(/\W/g, "") && a.image ? { id: a.id, name: a.name, image: a.image } : null; C[n] = v; return v; }).catch(() => null)));
      store.set("onbArtC", C);
      onb.extra[l] = got.filter(Boolean).map(a => ({ ...a, lang: l, hot: 1 }));
      if (onb.el && onb.step === 2 && !onb.q) onbGridPaint();
    }).catch(() => {});
  });
}
function onbOpen(from) {
  if (onb.el) return;
  onb.from = from || "first"; onb.step = 1; onb.q = ""; onb.res = null;
  onb.langs = new Set(onbPick ? onbPick.langs : []); onb.artists = new Map((onbPick ? onbPick.artists : []).map(a => [a.id, a]));
  if (!onb.langs.size && appLang === "hi") onb.langs.add("hindi");
  const el = document.createElement("div"); el.id = "onb"; el.className = "onb " + ONB_VARIANT; el.setAttribute("data-notr", ""); el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true");
  document.body.appendChild(el); onb.el = el;
  el.addEventListener("click", onbClick); el.addEventListener("input", e => { if (e.target.id === "onbQ") onbSearch(e.target.value); });
  onbPaint(); requestAnimationFrame(() => el.classList.add("in"));
}
function onbClose() { const el = onb.el; if (!el) return; onb.el = null; el.classList.remove("in"); el.classList.add("out"); setTimeout(() => el.remove(), 260); }
function onbPaint() { onb.el.innerHTML = onbShellHTML(onb.step); onb.el.dataset.step = onb.step; if (onb.step === 2) { onbChartExtras(); onbGridPaint(); } onbSync(); const sc = onb.el.querySelector(".onbScroll"); if (sc) sc.scrollTop = 0; }
function onbGridPaint() {
  const g = onb.el && onb.el.querySelector("#onbGrid"); if (!g) return;
  const list = onb.q ? (onb.res || []) : onbPoolFor();
  g.innerHTML = onb.q && onb.res === null ? `<div class="onbMsg">Searching…</div>` : list.length ? list.map((a, i) => onbArtistHTML(a, onb.artists.has(a.id), i)).join("") : `<div class="onbMsg">${onb.q ? "Koi artist nahi mila. Spelling check karo." : ""}</div>`;
}
function onbSearch(v) {
  onb.q = v.trim(); clearTimeout(onb.qT); if (onb.el) onb.el.classList.toggle("hasQ", !!onb.q);
  if (!onb.q) { onb.res = null; onbGridPaint(); return; }
  onb.res = null; onbGridPaint(); const q = onb.q;
  onb.qT = setTimeout(() => api("/api/artists?q=" + encodeURIComponent(q)).then(d => { if (onb.q !== q) return; onb.res = (d.items || []).filter(a => a.image).slice(0, 18).map(a => ({ id: a.id, name: a.name, image: a.image })); onbGridPaint(); }).catch(() => { if (onb.q === q) { onb.res = []; onbGridPaint(); } }), 320);
}
function onbClick(e) {
  const L = e.target.closest("[data-onl]"), A = e.target.closest("[data-ona]"), X = e.target.closest("[data-onx]");
  if (L) { const k = L.dataset.onl; onb.langs.has(k) ? onb.langs.delete(k) : onb.langs.add(k); L.classList.toggle("on", onb.langs.has(k)); L.setAttribute("aria-pressed", onb.langs.has(k)); onbSync(); return; }
  if (A) { const id = A.dataset.ona; if (onb.artists.has(id)) onb.artists.delete(id); else { const list = onb.q ? (onb.res || []) : onbPoolFor(); const a = list.find(x => x.id === id); if (a) onb.artists.set(id, { id: a.id, name: a.name, image: a.image }); } A.classList.toggle("on", onb.artists.has(id)); A.setAttribute("aria-pressed", onb.artists.has(id)); onbSync(); return; }
  if (!X) return; const x = X.dataset.onx;
  if (x === "next") { if (!onb.langs.size) return; onb.step = 2; onbPaint(); }
  else if (x === "back") { onb.step = 1; onb.q = ""; onbPaint(); }
  else if (x === "close") { if (onb.from === "first") store.set("onbDone", true); onbClose(); }
  else if (x === "skip") onbFinish(true);
  else if (x === "done") onbFinish(false);
  else if (x === "clearq") { onb.q = ""; onb.res = null; const i = onb.el.querySelector("#onbQ"); if (i) i.value = ""; onbGridPaint(); }
}
function onbFinish(skipped) {
  const langs = [...onb.langs]; const artists = skipped && onb.from === "first" && !onb.artists.size ? [] : [...onb.artists.values()].slice(0, 30);
  onbPick = langs.length || artists.length ? { langs, artists, at: Date.now() } : null;
  store.set("onbPick", onbPick); store.set("onbDone", true); store.set("onbHome", null); onbRows = null;
  fy = null; store.set("fyCache", null);
  onbClose();
  if (curTab !== "home" || subView) go("home"); else rerender();
  setTimeout(() => { try { fyLoad(true); } catch (e) {} }, 50);
}
// ---- Home built from the picks ----
let onbRows = (() => { const c = store.get("onbHome", null); return c && Array.isArray(c.rows) ? c : null; })(), onbRowsLoading = false;
const onbSig = () => onbPick ? JSON.stringify([onbPick.langs, onbPick.artists.map(a => a.id), dayKey()]) : "";
function onbRowsLoad() {
  if (!onbPick || onbRowsLoading) return; onbRowsLoading = true; const sig = onbSig(), p = onbPick;
  const day = dayKey(); const rot = (arr, s) => { const n = arr.length; if (!n) return arr; const k = [...(day + s)].reduce((a, c) => a + c.charCodeAt(0), 0) % n; return arr.slice(k).concat(arr.slice(0, k)); };
  const langs = p.langs.slice(0, 3), arts = p.artists.slice(0, 3);
  const jobs = [
    ...arts.map(a => api("/api/artist?id=" + encodeURIComponent(a.id)).then(d => ({ kind: "because", a, items: rot((d.items || []).slice(0, 30), a.id).slice(0, 14) }))),
    ...langs.map(l => (ONB_CHART[l] ? api("/api/chart?l=" + l) : api("/api/search?q=" + encodeURIComponent(onbLangName(l) + " hits"))).then(d => ({ kind: "top", l, items: (d.items || []).slice(0, 15) }))),
    ...langs.map(l => api("/api/search?q=" + encodeURIComponent("latest " + onbLangName(l) + " songs")).then(d => ({ kind: "new", l, items: (d.items || []).slice(0, 12) })))
  ];
  Promise.allSettled(jobs).then(rs => {
    const ok = rs.filter(r => r.status === "fulfilled" && r.value.items.length).map(r => r.value);
    const because = ok.filter(r => r.kind === "because"), top = ok.filter(r => r.kind === "top"), nw = ok.filter(r => r.kind === "new");
    const rows = [];
    const seenNew = new Set(), mix = [];
    for (let i = 0; i < 12; i++) for (const r of nw) { const t = r.items[i]; if (t && !seenNew.has(t.id)) { seenNew.add(t.id); mix.push(t); } }
    // order: Because #1, Top picks lang #1, New releases, Because #2, Top picks lang #2, Because #3, Top picks lang #3
    for (let i = 0; i < 3; i++) {
      if (because[i]) rows.push({ kind: "because", title: "Because you like " + because[i].a.name, artist: because[i].a, more: "ar:" + because[i].a.id, items: because[i].items });
      if (top[i]) rows.push({ kind: "top", title: "Top picks in " + onbLangName(top[i].l), l: top[i].l, more: ONB_CHART[top[i].l] ? "chart:" + top[i].l : "", q: onbLangName(top[i].l) + " hits", items: top[i].items });
      if (i === 0 && mix.length) rows.push({ kind: "new", title: "New in " + onbAnd(langs.map(onbLangName)), q: "latest " + onbLangName(langs[0]) + " songs", items: mix.slice(0, 15) });
    }
    if (rows.length) { onbRows = { sig, day, rows }; store.set("onbHome", onbRows); if (curTab === "home" && !subView) rerender(); }
  }).finally(() => { onbRowsLoading = false; });
}
function onbHomeHTML() {
  if (!onbPick) return "";
  const p = onbPick; let h = "";
  if (p.artists.length) h += `<h2 class="onbH">Your artists <a data-act="onbOpen">Edit</a></h2><div class="car onbArts" data-notr>${p.artists.slice(0, 20).map(a => `<button class="onbArt" data-coll="ar:${esc(a.id)}"><img loading="lazy" src="${esc(onbImg(a.image, true))}" alt="" onerror="this.onerror=null;this.src='/icon-192.png'"><span>${esc(a.name)}</span></button>`).join("")}</div>`;
  const fresh = onbRows && onbRows.sig === onbSig();
  if (!fresh) setTimeout(onbRowsLoad, 0);
  if (!onbRows) return h + `<h2>${p.artists[0] ? "Because you like " + esc(p.artists[0].name) : "Top picks in " + esc(onbLangName(p.langs[0] || "hindi"))}</h2><div class="car">${Array(4).fill('<div class="tile"><img class="skel"></div>').join("")}</div>`;
  onbRows.rows.forEach((r, ri) => {
    const ctx = "onb" + ri; bindList(ctx, r.items);
    const more = r.more ? `<a data-coll="${esc(r.more)}">See All</a>` : r.q ? `<a data-q="${esc(r.q)}">See All</a>` : "";
    const head = r.kind === "because" ? `<span class="onbBy"><img src="${esc(onbImg(r.artist.image))}" alt="" onerror="this.remove()"><span><small>Because you like</small>${esc(r.artist.name)}</span></span>` : r.kind === "new" ? `<span class="onbBy onbTag"><i>NEW</i><span><small>Fresh releases</small>${esc(r.title.replace(/^New in /, ""))}</span></span>` : `<span class="onbBy onbTag"><i>TOP</i><span><small>Top picks in</small>${esc(onbLangName(r.l))}</span></span>`;
    h += `<h2 class="onbRowH" data-notr>${head}${more}</h2><div class="car">${r.items.map((t, i) => tileHTML(t, i, ctx)).join("")}</div>`;
  });
  return h;
}
// For You: picked artists + languages feed /api/foryou until the listening history takes over
const onbRawFyProfile = fyProfile;
fyProfile = function () {
  const pr = onbRawFyProfile(); if (!onbPick) return pr;
  const pa = onbPick.artists.map(a => a.name);
  pr.artists = [...new Set(pr.seeds.length >= 3 ? [...pr.artists, ...pa] : [...pa, ...pr.artists])].slice(0, 3);
  pr.langs = [...new Set([...pr.langs, ...onbPick.langs])].slice(0, 2);
  return pr;
};
const onbRawRenderHome = renderHome;
renderHome = function () {
  onbRawRenderHome();
  if (subView || !onbPick || view.querySelector(".onbRowH, .onbArts")) return;
  const fyH = view.querySelector("#fyRow");
  if (fyH && fy && fy.mode !== "personal") fyH.firstChild.textContent = "Made For You ";
  const tmp = document.createElement("div"); tmp.innerHTML = onbHomeHTML();
  const fyCar = fyH && fyH.nextElementSibling;
  const anchor = fyCar && fyCar.classList.contains("car") ? fyCar : null;
  if (anchor) { // Your artists goes above For You; picks rows right after it
    const arts = [...tmp.children].filter(n => n.classList.contains("onbArts") || (n.classList.contains("onbH")));
    arts.forEach(n => fyH.before(n)); anchor.after(...tmp.childNodes);
  } else { const firstH2 = view.querySelector("h2"); if (firstH2) firstH2.before(...tmp.childNodes); else view.append(...tmp.childNodes); }
};
// Settings: "Change music taste"
const onbRawRenderSettings = renderSettings;
renderSettings = function () {
  onbRawRenderSettings();
  if (view.querySelector("[data-act=onbOpen]")) return;
  const p = onbPick; const sub = p ? [p.langs.map(onbLangName).join(", "), p.artists.length ? p.artists.length + " artists" : ""].filter(Boolean).join(" · ") : "Languages aur favourite artists chuno";
  const tmp = document.createElement("div");
  tmp.innerHTML = `<h2>Music taste</h2><div class="setCard"><button class="setRow" data-act="onbOpen"><span><b>Change music taste 🎧</b><small data-notr>${esc(sub)}</small></span><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style="opacity:.5"><path d="M9 6l6 6-6 6-1.4-1.4L12.2 12 7.6 7.4z"/></svg></button></div>`;
  const ac = [...view.querySelectorAll("h2")].find(h => /AutoMix/.test(h.textContent)) || view.querySelectorAll("h2")[1];
  if (ac) ac.before(...tmp.childNodes); else view.append(...tmp.childNodes);
};
document.addEventListener("click", e => { const b = e.target.closest("[data-act=onbOpen]"); if (b) { e.preventDefault(); e.stopPropagation(); onbOpen("settings"); } }, true);
window.__onb = { open: onbOpen, pick: () => onbPick, rows: () => onbRows, reset: () => { store.set("onbDone", false); store.set("onbPick", null); store.set("onbHome", null); onbPick = null; onbRows = null; } };
setTimeout(() => { if (onbIsNew()) onbOpen("first"); }, 350);
/* ===== v30: onboarding variant A ===== */
// HOW TO APPLY: paste onb-core.js, then this file, before the final `})();` of app.js (after all other blocks). See README.md.

// ===== v30 (sample): onboarding VARIANT A — Apple Music style (bubbles) =====
const ONB_VARIANT = "onbA";
const ONB_CHK = ''; // the check mark is drawn in CSS (em::before)
function onbShellHTML(step) {
  const dots = `<div class="onbDots"><i class="${step === 1 ? "on" : "done"}"></i><i class="${step === 2 ? "on" : ""}"></i></div>`;
  const top = `<div class="onbTop">${step === 2 ? `<button class="onbIcon" data-onx="back" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15.4 7.4L14 6l-6 6 6 6 1.4-1.4L10.8 12z" fill="currentColor"/></svg></button>` : `<span class="onbIcon"></span>`}${dots}${onb.from === "settings" ? `<button class="onbIcon" data-onx="close" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M18.3 7.1L16.9 5.7 12 10.6 7.1 5.7 5.7 7.1l4.9 4.9-4.9 4.9 1.4 1.4 4.9-4.9 4.9 4.9 1.4-1.4-4.9-4.9z" fill="currentColor"/></svg></button>` : `<span class="onbIcon"></span>`}</div>`;
  if (step === 1) return `<div class="onbGlow"></div>${top}<div class="onbScroll"><div class="onbHead"><img class="onbMark" src="/dhun-mark.webp" alt="" width="44" height="44"><h1>Kaunsi bhasha ke gaane pasand hain?</h1><p>Tap the languages you love. Jitni chaho utni.</p></div>
    <div class="onbBubs">${ONB_LANGS.map(([k, n, nat, g], i) => `<button class="onbLb z${i % 4}${onb.langs.has(k) ? " on" : ""}" data-onl="${k}" aria-pressed="${onb.langs.has(k)}" style="--g:${g};--d:${(i % 5) * -0.7}s"><span class="bub"><b>${esc(n)}</b>${nat !== n ? `<small>${esc(nat)}</small>` : ""}<em>${ONB_CHK}</em></span></button>`).join("")}</div></div>
    <div class="onbBar"><button class="onbGhost" data-onx="close">${onb.from === "settings" ? "Cancel" : "Skip"}</button><button class="onbPill" data-onx="next"><span data-onc></span>Next</button></div>`;
  return `<div class="onbGlow g2"></div>${top}<div class="onbScroll"><div class="onbHead"><h1>Apne favourite artists chuno</h1><p data-onlangs>${esc([...onb.langs].map(onbLangName).join(" · "))}</p></div>
    <label class="onbSearch"><svg viewBox="0 0 24 24"><path d="M15.5 14h-.8l-.3-.3A6.5 6.5 0 109.5 16a6.5 6.5 0 004.2-1.6l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0a4.5 4.5 0 110-9 4.5 4.5 0 010 9z" fill="currentColor"/></svg><input id="onbQ" type="search" autocapitalize="none" placeholder="Search artists" autocomplete="off" enterkeyhint="search" value="${esc(onb.q)}"><button data-onx="clearq" aria-label="Clear">✕</button></label>
    <div class="onbArtB" id="onbGrid"></div></div>
    <div class="onbBar"><button class="onbGhost" data-onx="skip">Skip</button><button class="onbPill" data-onx="done"><span data-onc></span>Done</button></div>`;
}
function onbArtistHTML(a, on, i) {
  return `<button class="onbAb z${i % 6}${on ? " on" : ""}" data-ona="${esc(a.id)}" aria-pressed="${on}" style="--d:${(i % 7) * -0.6}s"><span class="bub"><img loading="lazy" decoding="async" src="${esc(onbImg(a.image, true))}" alt="" onerror="this.onerror=null;this.src='/icon-192.png'"><em>${ONB_CHK}</em></span><b>${esc(a.name)}</b></button>`;
}
function onbSync() {
  const el = onb.el; if (!el) return;
  const n = onb.step === 1 ? onb.langs.size : onb.artists.size;
  const c = el.querySelector("[data-onc]"); if (c) c.textContent = n ? n + " · " : "";
  const nx = el.querySelector("[data-onx=next]"); if (nx) nx.disabled = !onb.langs.size;
  const sk = el.querySelector("[data-onx=skip]"); if (sk) sk.style.visibility = onb.artists.size ? "hidden" : "";
  el.classList.toggle("hasQ", !!onb.q);
}
/* ===== end v30 onboarding ===== */

/* ===== v31: Recent searches only when the search box is tapped (Apple Music / Spotify style) ===== */
// Normal Search page: no recent list. Focus the box → recents view right under it (× per row, Clear all) covering
// Podcasts/Browse, plus an iOS-style "Cancel". Typing → suggestions as before. Blur with empty box / Cancel → normal page.
let rsMode = false, rsHold = 0, rsSubmit = false;
const rsClock = `<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16zm.5-13H11v6l5.2 3.2.8-1.3-4.5-2.7V7z"/></svg>`;
v25HistShow = function () { v25HistHide(); }; // the v25 drop-down is replaced by this view
function rsApply() {
  const q = $("#q"), bar = view.querySelector(".searchBar");
  if (!q || !bar || curTab !== "search") { rsMode = false; view.classList.remove("rsOn", "rsWait"); return; }
  const sb = $("#sbody");
  if (sb) { // the old always-on "Recent Searches" block never shows on the page itself
    const h2 = [...sb.querySelectorAll("h2")].find(h => h.querySelector("[data-act=clearSearches]"));
    if (h2) { const n = h2.nextElementSibling; if (n && n.classList.contains("sugg")) n.remove(); h2.remove(); }
  }
  let cx = bar.querySelector(".rsCancel"), pv = view.querySelector("#rsv");
  if (!rsMode) { if (cx) cx.remove(); if (pv) pv.remove(); view.classList.remove("rsOn", "rsWait"); return; }
  if (!cx) { bar.insertAdjacentHTML("beforeend", `<button class="rsCancel" data-rsv="cancel">${esc(tr("Cancel"))}</button>`); }
  const s = searchState, val = q.value.trim();
  const foc = document.activeElement === q || Date.now() < rsHold;
  const show = foc && searches.length > 0 && (!val || (val === s.q && !s.typing));
  if (show) {
    const h = `<div class="rsvH"><b>${esc(tr("Recent Searches"))}</b><button data-rsv="clear">${esc(tr("Clear all"))}</button></div>` +
      searches.slice(0, 10).map((x, i) => `<div class="rsvRow"><button class="rsvGo" data-rsv="go" data-i="${i}">${rsClock}<span>${esc(x)}</span></button><button class="rsvX" data-rsv="rm" data-i="${i}" aria-label="Remove">✕</button></div>`).join("");
    if (!pv) { pv = document.createElement("div"); pv.id = "rsv"; bar.insertAdjacentElement("afterend", pv); }
    pv.innerHTML = h;
    view.classList.add("rsOn"); view.classList.remove("rsWait");
  } else {
    if (pv) pv.remove(); view.classList.remove("rsOn");
    view.classList.toggle("rsWait", !!val && val !== s.q && !(s.typing && suggestions.length)); // typing, suggestions not back yet
  }
}
function rsExit(clear) {
  rsMode = false; const q = $("#q");
  if (clear) { const s = searchState; clearTimeout(suggT); suggestions = []; s.typing = false; s.typed = ""; s.q = ""; s.loading = false; s.token = Math.random(); if (q) q.blur(); renderSearch(); }
  else { if (q) q.blur(); rsApply(); }
}
const rsPrevRender = renderSearch;
renderSearch = function () { const r = rsPrevRender.apply(this, arguments); try { rsApply(); } catch (e) { console.warn("rs", e); } return r; };
view.addEventListener("focusin", e => { if (e.target && e.target.id === "q" && !rsSubmit) { rsMode = true; rsApply(); } });
view.addEventListener("keydown", e => { if (e.key === "Enter" && e.target && e.target.id === "q") { rsSubmit = true; rsMode = false; setTimeout(() => { rsSubmit = false; rsMode = false; const q = $("#q"); if (q && document.activeElement === q) q.blur(); rsApply(); }, 0); } }, true); // search submitted: keyboard down, results stay
view.addEventListener("input", e => { if (e.target && e.target.id === "q") rsApply(); });
view.addEventListener("focusout", e => {
  if (!e.target || e.target.id !== "q") return;
  setTimeout(() => {
    const q = $("#q"); if (!rsMode || !q || document.activeElement === q || Date.now() < rsHold) return;
    const val = q.value.trim();
    if (!val || val === searchState.q) { rsMode = false; rsApply(); } // typed text stays with its suggestions + Cancel
  }, 300);
});
view.addEventListener("pointerdown", e => { if (e.target.closest("#rsv")) { rsHold = Date.now() + 700; if (e.target.closest("button")) e.preventDefault(); } }, true); // keep focus/keyboard while tapping a row
view.addEventListener("touchstart", e => { if (e.target.closest && e.target.closest("#rsv")) rsHold = Date.now() + 700; }, { capture: true, passive: true });
view.addEventListener("click", e => {
  const b = e.target.closest("[data-rsv]"); if (!b) return; e.preventDefault(); e.stopPropagation();
  const k = b.dataset.rsv, i = +b.dataset.i;
  if (k === "cancel") return rsExit(true);
  if (k === "go") { const x = searches[i]; rsMode = false; const q = $("#q"); if (q) { q.value = x || ""; q.blur(); } if (x) doSearch(x); else rsApply(); return; }
  if (k === "rm") { searches.splice(i, 1); store.set("searches", searches); const q = $("#q"); if (q && document.activeElement !== q) try { q.focus({ preventScroll: true }); } catch (e2) {} return rsApply(); }
  if (k === "clear") { searches = []; store.set("searches", searches); const q = $("#q"); if (q && document.activeElement !== q) try { q.focus({ preventScroll: true }); } catch (e2) {} return rsApply(); }
}, true);
new MutationObserver(() => { if (!$("#q") && (rsMode || view.classList.contains("rsOn") || view.classList.contains("rsWait"))) { rsMode = false; view.classList.remove("rsOn", "rsWait"); } }).observe(view, { childList: true });
if (window.__pod) { const rsPodBack = window.__pod.back; window.__pod.back = function () { if (rsMode && $("#q")) { rsExit(true); return true; } return rsPodBack.apply(this, arguments); }; } // Android back: leave the recents view first
window.__rs = { get on() { return rsMode; }, apply: rsApply, exit: rsExit };
try { if (curTab === "search") rsApply(); } catch (e) {}
/* ===== end v31 recent searches ===== */

/* ===== v32: taste sync · duplicate warning · typo search · New from your artists · queue swipe · decade charts · Trending in India · lyric line on the Android widget ===== */
const V32N = typeof NATIVE !== "undefined" && !!NATIVE;
I18N_TABLE_V32: {
  const add = (hg, hi, en) => I18N.set(hg, [hi, en]);
  add("Ye gaana pehle se playlist me hai", "यह गाना पहले से प्लेलिस्ट में है", "This song is already in this playlist");
  add("Phir bhi add karo", "फिर भी जोड़ें", "Add Anyway");
  add("Showing results for", "इसके नतीजे दिखा रहे हैं:", "Showing results for");
  add("Aapke artists ke naye gaane", "आपके artists के नए गाने", "New from your artists");
  add("Trending in India", "भारत में ट्रेंडिंग", "Trending in India");
  add("Decades", "दशकों के हिट्स", "Decades");
  add("Hata diya", "हटा दिया", "Removed");
  add("Hatao", "हटाएँ", "Remove");
  add("Undo", "वापस लाएँ", "Undo");
  add("Abhi chal raha gaana nahi hata sakte", "अभी चल रहा गाना नहीं हटा सकते", "Can't remove the song that's playing");
  add("Aapka music taste wapas aa gaya ✅", "आपकी music पसंद वापस आ गई ✅", "Your music taste is back ✅");
  I18N_RX.push([/^(\d+) duplicate gaane skip kiye$/, "$1 डुप्लिकेट गाने छोड़े", "Skipped $1 duplicate songs"]);
}

// ---------- 1) Taste sync: onboarding picks + language follow the signed-in account (newest wins) ----------
// Choices (onbPick, onbDone, lang) move "tasteAt"; caches (onbArtC, onbHome) ride along so Home looks the same at once.
const TASTE_K = { onbPick: 1, onbDone: 1, lang: 1 }, TASTE_C = { onbArtC: 1, onbHome: 1 };
let tasteAt = store.get("tasteAt", 0), tasteDirty = store.get("tasteDirty", false), tasteApplying = false, tasteT = 0, tasteLast = 0, tasteBusy = null;
const tasteRaw = store.set;
store.set = function (k, v) {
  tasteRaw.call(store, k, v);
  if (tasteApplying || !(TASTE_K[k] || TASTE_C[k])) return;
  if (TASTE_K[k]) { tasteAt = Date.now(); tasteRaw.call(store, "tasteAt", tasteAt); }
  tasteDirty = true; tasteRaw.call(store, "tasteDirty", true);
  clearTimeout(tasteT); tasteT = setTimeout(() => tastePush(), 1500);
};
const tasteLangSet = () => { try { return localStorage.getItem("m_lang") != null; } catch (e) { return false; } };
const tasteLocalAt = () => Math.max(tasteAt || 0, (onbPick && onbPick.at) || 0, store.get("onbDone", false) ? 1 : 0);
function tasteLocal() {
  const artC = store.get("onbArtC", {}), home = store.get("onbHome", null);
  return { v: 1, at: tasteLocalAt(), pick: onbPick || null, done: !!store.get("onbDone", false), lang: tasteLangSet() ? appLang : null,
    artC: artC && artC.__at ? artC : null, home: home && Array.isArray(home.rows) ? { sig: home.sig, day: home.day, rows: home.rows.map(r => ({ ...r, items: (r.items || []).slice(0, 15).map(slim) })) } : null };
}
function tasteApply(t, why) {
  if (!t) return;
  const hadPick = !!onbPick, pickSig = JSON.stringify(onbPick && [onbPick.langs, onbPick.artists.map(a => a.id)]);
  tasteApplying = true;
  try {
    const p = t.pick && Array.isArray(t.pick.langs) && Array.isArray(t.pick.artists) ? t.pick : null;
    onbPick = p; store.set("onbPick", p);
    if (t.done || p) store.set("onbDone", true);
    if (t.artC) store.set("onbArtC", t.artC);
    onbRows = t.home && Array.isArray(t.home.rows) ? t.home : null; store.set("onbHome", onbRows);
    if (t.lang && t.lang !== appLang && LANGS.some(l => l[0] === t.lang)) setLang(t.lang);
    tasteAt = +t.at || Date.now(); tasteRaw.call(store, "tasteAt", tasteAt); tasteDirty = false; tasteRaw.call(store, "tasteDirty", false);
  } finally { tasteApplying = false; }
  if (onb.el && (t.done || t.pick)) onbClose();
  if (JSON.stringify(onbPick && [onbPick.langs, onbPick.artists.map(a => a.id)]) !== pickSig) { fy = null; store.set("fyCache", null); setTimeout(() => { try { fyLoad(true); } catch (e) {} }, 50); }
  if (curTab === "home" && !subView) rerender(); else if (curTab === "library" && subView === "settings") rerender();
  if (why === "restore" && onbPick && !hadPick) toast(tr("Aapka music taste wapas aa gaya ✅"));
}
async function tastePush() {
  if (!tgMe.linked || !tgCode || !tasteDirty) return;
  const loc = tasteLocal(); if (!loc.at && !loc.done) return;
  try {
    tasteDirty = false; tasteRaw.call(store, "tasteDirty", false);
    const r = await post("/api/u/taste", { op: "put", c: tgCode, t: loc });
    if (r.status === 401) return;
    if (!r.ok) { tasteDirty = true; tasteRaw.call(store, "tasteDirty", true); return; }
    if (r.t && (+r.t.at || 0) > tasteLocalAt()) tasteApply(r.t, "newer");
  } catch (e) { tasteDirty = true; tasteRaw.call(store, "tasteDirty", true); }
}
function tasteSync(force) {
  if (!tgMe.linked || !tgCode) return Promise.resolve();
  if (tasteBusy) return tasteBusy;
  if (!force && Date.now() - tasteLast < 20000) return Promise.resolve(); tasteLast = Date.now();
  tasteBusy = (async () => {
    let r; try { r = await post("/api/u/taste", { op: "get", c: tgCode }); } catch (e) { return; }
    if (!r || !r.ok) return;
    const rem = r.t, la = tasteLocalAt(), ra = rem ? +rem.at || 0 : 0, first = !store.get("tasteSynced", false);
    if (rem && (ra > la || (first && !onbPick && rem.pick))) {
      if (first && rem.lang == null && tasteLangSet()) rem.lang = appLang;
      tasteApply(rem, "restore");
      if (first && tasteLangSet() && rem.lang !== appLang) { tasteDirty = true; }
    } else if (!rem || la > ra || tasteDirty) { tasteDirty = true; await tastePush(); }
    tasteRaw.call(store, "tasteSynced", true);
  })().finally(() => { tasteBusy = null; });
  return tasteBusy;
}
{ const raw = syncPull; syncPull = function () { const p = raw.apply(this, arguments); Promise.resolve(p).then(() => tasteSync()).catch(() => {}); return p; }; }
{ const raw = tgDisconnect; tgDisconnect = function () { tasteRaw.call(store, "tasteSynced", false); tasteRaw.call(store, "tasteDirty", false); tasteDirty = false; return raw.apply(this, arguments); }; }
setTimeout(() => { if (tgMe.linked) tasteSync(true); }, 2500);

// ---------- 14) Duplicate warning when adding to a playlist (same id, or the same song under another release) ----------
const v32Dup = (pl, t) => { const k = songKey(t); return (pl.tracks || []).some(x => x.id === t.id || songKey(x) === k); };
function v32Alert(title, sub, okText, cancelText) {
  return new Promise(res => {
    const el = document.createElement("div"); el.className = "v32al"; el.setAttribute("role", "alertdialog");
    el.innerHTML = `<div class="v32alBox"><div class="v32alT">${esc(title)}</div>${sub ? `<div class="v32alS" data-notr>${esc(sub)}</div>` : ""}<div class="v32alB"><button data-al="0">${esc(cancelText)}</button><button data-al="1" class="ok">${esc(okText)}</button></div></div>`;
    const done = v => { el.classList.remove("in"); setTimeout(() => el.remove(), 180); res(v); };
    el.addEventListener("click", e => { const b = e.target.closest("[data-al]"); if (b) return done(b.dataset.al === "1"); if (e.target === el) done(false); });
    document.body.appendChild(el); requestAnimationFrame(() => el.classList.add("in"));
  });
}
function v32AddTo(pl, t) { pl.tracks.push(slim(t)); store.set("playlists", playlists); toast(`Added to “${pl.name}”`); if (curTab === "library") rerender(); }
openAddToPlaylist = function (t) {
  if (!t || (typeof isPod === "function" && isPod(t))) return;
  showSheet(`<div class="sgroup"><div class="shead"><div class="t1">Add to Playlist</div></div><button data-s="new">New Playlist… ${ICON.plus}</button>${playlists.map(p => `<button data-s="p" data-id="${esc(p.id)}">${esc(p.name)} <span class="sub">${p.tracks.length}</span></button>`).join("")}</div>`, {
    new: () => { newPlaylist(t); },
    p: b => {
      const pl = playlists.find(p => p.id === b.dataset.id); if (!pl) return;
      if (v32Dup(pl, t)) { setTimeout(() => v32Alert(tr("Ye gaana pehle se playlist me hai"), `“${pl.name}” · ${t.title}`, tr("Phir bhi add karo"), tr("Cancel")).then(y => { if (y) v32AddTo(pl, t); }), 80); return; }
      v32AddTo(pl, t);
    },
  });
};
window.__v32dup = { check: v32Dup, alert: v32Alert };

// ---------- 18) Typo-tolerant search: the server sends {fix} when the results spell the query differently ----------
const v32Fix = {};
{ const raw = api; api = function (path) { const p = raw.apply(this, arguments); if (typeof path === "string" && path.indexOf("/api/search?") === 0) Promise.resolve(p).then(d => { try { const q = new URLSearchParams(path.split("?")[1]).get("q"); v32Fix[q] = (d && d.fix) || ""; } catch (e) {} }).catch(() => {}); return p; }; }
{ const raw = renderSearch; renderSearch = function () {
  const r = raw.apply(this, arguments);
  try {
    const s = searchState, f = s.q && !s.loading && !s.typing && s.kind !== "videos" && (s.items || []).length ? v32Fix[s.q] : "";
    const sb = $("#sbody"), old = sb && sb.querySelector(".v32fix"); if (old) old.remove();
    if (f && sb) { const seg = sb.querySelector(".seg"); const h = `<div class="v32fix"><span>Showing results for</span> <b data-notr>${esc(f)}</b></div>`; if (seg) seg.insertAdjacentHTML("afterend", h); else sb.insertAdjacentHTML("afterbegin", h); }
  } catch (e) {}
  return r;
}; }

// ---------- Home rows shared ----------
const v32Home = () => curTab === "home" && !subView;
const v32Rm = sel => view.querySelectorAll(sel).forEach(n => n.remove());

// ---------- 19) "New from your artists": followed + onboarding + most-liked artists, releases from the last 30 days ----------
let nwData = store.get("nwCache", null), nwBusy = false, nwNames = false;
let artIdC = store.get("artIdC", {});
function nwLikedNames() {
  const cnt = {}; for (const t of liked.slice(0, 200)) { const a = String(t.artist || "").split(/,|&/)[0].trim(); if (a) cnt[a] = (cnt[a] || 0) + 1; }
  return Object.entries(cnt).sort((a, b) => b[1] - a[1]).map(x => x[0]).slice(0, 6);
}
function nwIds() {
  const ids = [];
  const push = id => { id = String(id || ""); if (/^\d{1,12}$/.test(id) && !ids.includes(id)) ids.push(id); };
  (typeof follows !== "undefined" ? follows : []).forEach(a => push(a.id));
  ((onbPick && onbPick.artists) || []).forEach(a => push(a.id));
  nwLikedNames().forEach(n => push(artIdC[n]));
  return ids.slice(0, 12);
}
async function nwResolve() { // liked artists' names -> JioSaavn artist ids (cached; at most 3 lookups per load)
  const todo = nwLikedNames().filter(n => artIdC[n] === undefined).slice(0, 3); if (!todo.length) return false;
  const norm = s => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  await Promise.all(todo.map(n => api("/api/artists?q=" + encodeURIComponent(n)).then(d => { const a = ((d && d.items) || [])[0]; artIdC[n] = a && norm(a.name) === norm(n) ? String(a.id) : 0; }).catch(() => {})));
  store.set("artIdC", artIdC); return true;
}
function nwLoad(force) {
  if (nwBusy || !navigator.onLine) return;
  const ids = nwIds(), sig = ids.join(",");
  if (!ids.length) { if (nwData && nwData.items && nwData.items.length) { nwData = null; store.set("nwCache", null); nwPaint(); } if (!nwNames) { nwNames = true; nwResolve().then(ch => { if (ch && nwIds().length) nwLoad(true); }); } return; }
  if (!force && nwData && nwData.sig === sig && Date.now() - nwData.at < 3 * 3600e3) return;
  nwBusy = true;
  post("/api/artnew", { ids }).then(d => {
    if (d && Array.isArray(d.items)) { nwData = { sig, at: Date.now(), items: d.items.slice(0, 20) }; store.set("nwCache", nwData); if (v32Home()) nwPaint(); }
  }).catch(() => {}).finally(() => {
    nwBusy = false;
    if (!nwNames) { nwNames = true; nwResolve().then(ch => { if (ch && nwIds().join(",") !== sig) nwLoad(true); }); }
  });
}
function nwAgo(rd) {
  const d = Math.max(0, Math.round((new Date(dayKey()) - new Date(String(rd).slice(0, 10))) / 864e5));
  return d === 0 ? v25L("Today", "Aaj", "आज") : d === 1 ? v25L("Yesterday", "Kal", "कल") : v25L(d + " days ago", d + " din pehle", d + " दिन पहले");
}
function nwPaint() {
  if (!v32Home()) return; v32Rm(".nwH, .nwRow");
  const items = (nwData && nwData.items) || []; if (!items.length) return;
  bindList("nwRel", items.map(x => x.t));
  const h = `<h2 class="nwH">Aapke artists ke naye gaane</h2><div class="car nwRow">${items.map((x, i) => `<button class="tile" data-ctx="nwRel" data-i="${i}" data-id="${esc(x.t.id)}"><span class="nwArt"><img loading="lazy" src="${esc(x.image || x.t.thumb || "/icon-192.png")}" onerror="this.onerror=null;this.src='/icon-192.png'"><i class="nwNew">NEW</i></span><div class="t1">${esc(x.title)}</div><div class="t2">${esc(x.aname || x.t.artist || "")} · ${esc(nwAgo(x.rd))}</div></button>`).join("")}</div>`;
  const tmp = document.createElement("div"); tmp.innerHTML = h;
  const after = view.querySelector(".fyHome, .fy, h2");
  if (after && after.parentNode === view) { view.insertBefore(tmp.firstChild, after); view.insertBefore(tmp.firstChild, after); }
  else { const a = view.querySelector("[data-greet]") || view.querySelector("h1.hrow"); if (a) a.after(...tmp.childNodes); else view.append(...tmp.childNodes); }
}
{ const raw = relHomeRow; relHomeRow = function (root, inFollowing) { if (!inFollowing) return; return raw.apply(this, arguments); }; } // the Home copy is now "New from your artists"

// ---------- 38) Trending in India: live top 10 (JioSaavn "Trending Today"), numbered, refreshed hourly ----------
let tiData = store.get("trendIn", null), tiBusy = false;
function tiLoad() {
  if (tiBusy || !navigator.onLine || (tiData && Date.now() - tiData.at < 3600e3 && tiData.items.length)) return;
  tiBusy = true;
  api("/api/chart?l=trending&h=" + Math.floor(Date.now() / 3600e3)).then(d => {
    const items = ((d && d.items) || []).slice(0, 10); if (!items.length) return;
    tiData = { at: Date.now(), items }; store.set("trendIn", tiData);
    if (d && d.items && !(colls["chart:trending"] && colls["chart:trending"].items)) colls["chart:trending"] = d;
    if (v32Home()) tiPaint();
  }).catch(() => {}).finally(() => { tiBusy = false; });
}
function tiPaint() {
  if (!v32Home()) return; v32Rm(".tiH, .tiRow");
  const items = (tiData && tiData.items) || []; if (!items.length) return;
  bindList("trendIn", items);
  const h = `<h2 class="tiH">Trending in India <a data-coll="chart:trending">See All</a></h2><div class="car tiRow">${items.map((t, i) => `<button class="tile tiT" data-ctx="trendIn" data-i="${i}" data-id="${esc(t.id)}"><span class="tiArt"><img loading="lazy" src="${esc(small(t.thumb) || ytThumb(t.id))}" onerror="this.onerror=null;this.src='/icon-192.png'"></span><b class="tiN">${i + 1}</b><div class="tiTx"><div class="t1">${esc(t.title)}</div><div class="t2">${esc(t.artist)}</div></div></button>`).join("")}</div>`;
  const tmp = document.createElement("div"); tmp.innerHTML = h;
  const crd = view.querySelector(".crd:not(.decRow)"), ch = crd && crd.previousElementSibling;
  if (ch && ch.tagName === "H2") ch.before(...tmp.childNodes);
  else { const rp = [...view.querySelectorAll("h2")].find(x => x.nextElementSibling && x.nextElementSibling.classList.contains("car") && !x.matches(".nwH,.onbH,.onbRowH,#fyRow,.relH")); if (rp) rp.before(...tmp.childNodes); else view.append(...tmp.childNodes); }
}

// ---------- 37) Decade charts: 80s / 90s / 2000s / 2010s Hindi hits (JioSaavn editorial playlists), same cards as Top Charts ----------
const DEC_TILES = [["80s", "80s Hits", "#c79a2b,#4d3500"], ["90s", "90s Hits", "#e84393,#5a0f35"], ["2000s", "2000s Hits", "#6c5ce7,#221a5c"], ["2010s", "2010s Hits", "#00b894,#004d3d"]];
{ const raw = collTitle; collTitle = function (key) { const dt = DEC_TILES.find(x => "chart:" + x[0] === key); return dt ? "🕰️ " + dt[1] : raw.apply(this, arguments); }; }
let decBusy = false;
function decHTML() {
  return `<h2 class="decH">🕰️ Decades</h2><div class="car crd crdRowA decRow">${DEC_TILES.map(([k, n, g]) => { const [a, b] = g.split(","), key = "chart:" + k; return `<button class="tile cTile crdA" data-coll="${key}" style="--a:${a};--b:${b}"><span class="crdArt"><img data-dec="${key}" class="crdCov" alt="" loading="lazy" decoding="async"><span class="crdOv"></span><span class="crdTop">${k.toUpperCase()}</span><b class="crdBig">${esc(n)}</b></span><div class="crdCap" data-notr>${esc(k)} Bollywood</div></button>`; }).join("")}</div>`;
}
function decPaint(root) {
  (root || view).querySelectorAll("img[data-dec]").forEach(im => { const a = crdArt[im.dataset.dec]; const u = a && a.t && a.t[0]; if (u && !im.getAttribute("src")) { im.onload = () => im.classList.add("on"); im.src = crdSz(u, 500); } });
}
async function decLoad() {
  if (decBusy) return; decBusy = true;
  try {
    const now = Date.now(), need = DEC_TILES.map(x => "chart:" + x[0]).filter(k => !crdArt[k] || now - crdArt[k].at > 864e5);
    await Promise.all(need.map(async k => { try { const d = await api(collURL(k)); const t = []; for (const s of (d && d.items) || []) { if (s.thumb && !t.includes(s.thumb)) t.push(s.thumb); if (t.length >= 4) break; } if (t.length) crdArt[k] = { t, n: d.items.length, at: now }; if (d && d.items && d.items.length && !(colls[k] && colls[k].items)) colls[k] = d; } catch (e) {} }));
    if (need.length) store.set("crdArt", crdArt);
    decPaint();
  } finally { decBusy = false; }
}
function decHome() {
  if (!v32Home() || view.querySelector(".decRow")) return;
  const crd = view.querySelector(".crd"); if (!crd) return;
  const tmp = document.createElement("div"); tmp.innerHTML = decHTML(); crd.after(...tmp.childNodes); decPaint(); decLoad();
}
{ const raw = renderSearch; renderSearch = function () {
  const r = raw.apply(this, arguments);
  try { const sb = $("#sbody"), ch = sb && sb.querySelector(".chips"); if (ch && !sb.querySelector(".decRow") && !searchState.q) { const tmp = document.createElement("div"); tmp.innerHTML = decHTML(); ch.after(...tmp.childNodes); decPaint(sb); decLoad(); } } catch (e) {}
  return r;
}; }

{ const raw = renderHome; renderHome = function () {
  const r = raw.apply(this, arguments);
  try { if (v32Home()) { decHome(); tiPaint(); nwPaint(); tiLoad(); nwLoad(); } } catch (e) { console.warn("v32 home", e); }
  return r;
}; }
document.addEventListener("visibilitychange", () => { if (!document.hidden) { tiLoad(); nwLoad(); } });

// ---------- 23) Queue: swipe left → red "Remove" (iOS style), full swipe removes, Undo toast ----------
(() => {
  const list = $("#queueList"), panel = $("#queuePanel"); if (!list || !panel) return;
  const W = 92; let s = null, open = null, supT = 0, undo = null, undoT = 0;
  const jam = () => typeof jamOn === "function" && jamOn();
  const btnOf = row => { let b = row.querySelector(":scope > .v32rm"); if (!b) { row.insertAdjacentHTML("beforeend", `<button class="v32rm" data-v32rm aria-label="Remove"><span>Hatao</span></button>`); b = row.querySelector(":scope > .v32rm"); } return b; };
  const setX = (row, x, anim) => { row.style.transition = anim ? "transform .25s cubic-bezier(.2,.8,.2,1)" : "none"; row.style.transform = x ? `translateX(${x}px)` : ""; const b = row.querySelector(":scope > .v32rm"); if (b) { b.style.transition = anim ? "width .25s cubic-bezier(.2,.8,.2,1)" : "none"; b.style.width = Math.max(W, -x) + "px"; } };
  const close = row => { if (!row) return; setX(row, 0, true); row.classList.remove("v32open"); if (open === row) open = null; };
  function showUndo(t, off) {
    let el = document.getElementById("v32undo");
    if (!el) { el = document.createElement("div"); el.id = "v32undo"; el.className = "v32undo"; document.body.appendChild(el); el.addEventListener("click", e => { if (!e.target.closest("button") || !undo) return; const u = undo; undo = null; el.classList.remove("show"); const at = Math.max(qi + 1, Math.min(queue.length, qi + u.off)); queue.splice(at, 0, u.t); saveQ(); renderQueue(); try { prepNext(); } catch (e2) {} }); }
    undo = { t, off }; el.innerHTML = `<span data-notr>${esc(tr(`“${t.title}” queue se hataya`))}</span><button>${esc(tr("Undo"))}</button>`;
    el.classList.add("show"); clearTimeout(undoT); undoT = setTimeout(() => { el.classList.remove("show"); undo = null; }, 4500);
  }
  function removeRow(row, anim) {
    const i = +row.dataset.i; if (!(i >= 0)) return;
    if (i === qi) { close(row); toast(tr("Abhi chal raha gaana nahi hata sakte")); return; }
    const t = queue[i]; if (!t) return;
    const go = () => { open = null; queue.splice(i, 1); saveQ(); renderQueue(); try { prepNext(); } catch (e) {} showUndo(t, i - qi); };
    if (anim) { row.style.transition = "transform .22s ease-in, opacity .22s"; row.style.transform = "translateX(-110%)"; row.style.opacity = "0"; setTimeout(go, 200); } else go();
  }
  panel.addEventListener("touchstart", e => {
    if (jam() || e.touches.length > 1) { s = null; return; }
    const row = e.target.closest("#queueList .row[data-ctx=queue]");
    if (open && (!row || row !== open) && !e.target.closest(".v32rm")) close(open);
    if (!row || e.target.closest(".qh") || e.target.closest(".v32rm")) { s = null; return; }
    const p = e.touches[0]; s = { row, x: p.clientX, y: p.clientY, base: row === open ? -W : 0, mode: null, cur: row === open ? -W : 0 };
  }, { capture: true, passive: true });
  panel.addEventListener("touchmove", e => {
    if (!s) return; const p = e.touches[0], dx = p.clientX - s.x, dy = p.clientY - s.y;
    if (!s.mode) { if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.2) { s.mode = "sw"; btnOf(s.row); s.row.classList.add("v32sw"); } else if (Math.abs(dy) > 8) { s = null; return; } else return; }
    e.preventDefault(); e.stopPropagation();
    let x = s.base + dx; if (x > 0) x = x / 4; s.cur = x; setX(s.row, x, false);
    s.row.classList.toggle("v32full", -x > s.row.offsetWidth * 0.55);
  }, { capture: true, passive: false });
  const end = e => {
    if (!s) return; const st = s; s = null; if (st.mode !== "sw") return;
    e.stopPropagation(); supT = Date.now(); st.row.classList.remove("v32full");
    if (-st.cur > st.row.offsetWidth * 0.55) removeRow(st.row, true);
    else if (-st.cur > W * 0.45) { setX(st.row, -W, true); st.row.classList.add("v32open"); open = st.row; }
    else close(st.row);
  };
  panel.addEventListener("touchend", end, { capture: true, passive: true }); panel.addEventListener("touchcancel", end, { capture: true, passive: true });
  panel.addEventListener("click", e => {
    const rb = e.target.closest(".v32rm"); if (rb) { e.stopPropagation(); e.preventDefault(); const row = rb.closest(".row"); if (row) removeRow(row, true); return; }
    if (Date.now() - supT < 450) { e.stopPropagation(); e.preventDefault(); return; }
    if (open && e.target.closest("#queueList")) { e.stopPropagation(); e.preventDefault(); close(open); }
  }, true);
  window.__v32q = { remove: i => { const row = list.querySelector(`.row[data-i="${i}"]`); if (row) removeRow(row, false); }, undoState: () => undo };
})();

// ---------- 10) Android: the sung lyric line on the home-screen widget + media notification (falls back to the artist) ----------
if (V32N) {
  let lwFor = "", lwIdx = -2, lwFetch = "";
  const lwSend = x => { try { if (window.DhunNative && window.DhunNative.lyric) window.DhunNative.lyric(x || ""); } catch (e) {} };
  const lwData = t => {
    const c = lyrCache.get(t.id); if (c && !c.loading) return c;
    if (lwFetch === t.id || c) return null; lwFetch = t.id;
    const q = `/api/lyrics?id=${encodeURIComponent(t.src === "saavn" ? t.id : "")}&title=${encodeURIComponent(t.title || "")}&artist=${encodeURIComponent(t.artist || "")}&dur=${Math.round(t.dur || P.dur() || 0)}`;
    api(q).then(d => { if (lyrCache.get(t.id)) return; const syn = parseLRC(d && d.synced); lyrCache.set(t.id, syn.length > 2 ? { synced: syn, plain: d.plain || "" } : d && d.plain ? { plain: String(d.plain) } : { none: 1, err: d && d.error ? 1 : 0 }); }).catch(() => {});
    return null;
  };
  const lwTick = () => {
    const t = queue[qi]; if (!t) return;
    if (t.id !== lwFor) { lwFor = t.id; lwIdx = -2; lwSend(""); }
    if (!P.playing()) return;
    const c = lwData(t); if (!c || !c.synced) return;
    const now = P.time() + 0.2; let i = -1; for (let k = 0; k < c.synced.length; k++) { if (c.synced[k].t <= now) i = k; else break; }
    if (i === lwIdx) return; lwIdx = i;
    lwSend(i >= 0 ? c.synced[i].x : "");
  };
  document.addEventListener("timeupdate", lwTick, true); setInterval(lwTick, 1000);
  window.__v32lw = { tick: lwTick, state: () => ({ lwFor, lwIdx }) };
}
window.__v32 = { taste: { local: tasteLocal, sync: tasteSync, push: tastePush, apply: tasteApply, at: tasteLocalAt }, fix: v32Fix, nw: () => nwData, nwLoad, ti: () => tiData, tiLoad, dec: DEC_TILES };
window.__v32t = { collOpen: k => collOpen(k), openNP: () => openNP(), closeNP: () => closeNP(), addPl: t => openAddToPlaylist(t), q: () => queue, qi: () => qi, pls: () => playlists, newPl: (id, name) => { playlists.unshift({ id, name, tracks: [] }); store.set("playlists", playlists); }, slim: t => slim(t), setLang: l => setLang(l), go: (t, s) => go(t, s) };
/* ===== end v32 ===== */
/* ===== v1.0.8 #4 Lyrics share: selection W (in place, live preview + Share/Save) + card Q (polaroid on cover-colour gradient) — from work/dhun-lyr ===== */

// ===== Lyrics share — CORE v2: IN-PLACE selection on the lyrics view (no separate picker screen) =====
// Her feedback (2026-11-03): "Bich wala kisi ka accha ni lag raha" -> the separate line-picker screen is gone. Long-press a lyric line
// (or tap the small "Share lyrics" pill) and the SAME lyrics view enters select mode: tapped lines get selected right there, a small
// floating Share control appears at the bottom of the lyrics. The look of the lyrics view does not change.
// HOW TO APPLY: paste this block, then ONE variant-P/Q/R.js block, into app.js just BEFORE the final `})();` (after every other block:
// uses scLoadImg/scWrap/scRound/scSave/scName, the sc2* helpers of the v28 Share Card A block, lyrCache/lyrFor/lyrOpenNow/lyrRender,
// lyrUserScroll, lyrLongPressed, shareCard, showSheet, toast, tr, v25L, esc, ICON, P, queue/qi, np). CSS: lyr-core2.css then variant-X.css.
// The variant defines lyrCardDraw(t, lines) -> 1080×1920 canvas and sets window.LS_IN = "P" | "Q" | "R" (and LS_MINI for a live thumbnail).
const LS_MAX = 4;
let lsIn = null;            // select mode: { t, sel:Set(position among #lyrPanel p.lline), ui, plain }
let lsTouchEl = null;       // the lyric line under the last touch (so a long-press selects exactly that line, even in a repeated chorus)
function lsLines(t) {
  const c = (t && lyrCache.get(t.id)) || {};
  if (c.synced) return c.synced.map(l => String(l.x || "").trim()).filter(Boolean);
  if (c.plain) return String(c.plain).split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  return [];
}
function lsCanShare() { const t = queue[qi]; return !!(t && lyrOpenNow && lyrFor === t.id && lsLines(t).length); }
function lsEls() { return [...document.querySelectorAll("#lyrPanel p.lline")]; }
function lsAw() { return $("#npArtWrap"); }
function lsPillSync() {
  const aw = lsAw(); if (!aw) return;
  let b = $("#lsPill");
  if (!b) { b = document.createElement("button"); b.id = "lsPill"; b.type = "button"; b.setAttribute("data-notr", ""); aw.appendChild(b);
    b.addEventListener("click", e => { e.stopPropagation(); e.preventDefault(); const t = queue[qi]; if (t) lsEnter(t, null); }, true);
    ["pointerdown", "touchstart"].forEach(ev => b.addEventListener(ev, e => e.stopPropagation(), { passive: true })); }
  b.innerHTML = `${ICON.share}<span>${esc(v25L("Share lyrics", "Lyrics share", "बोल शेयर करो"))}</span>`;
  b.classList.toggle("on", lsCanShare() && !lsIn);
  // leave select mode when the song changes, the lyrics close or the player closes
  if (lsIn && (queue[qi] !== lsIn.t || !lyrOpenNow || !np.classList.contains("open") || !lsIn.plain && !lsEls().length)) lsExit(true);
}
// plain (unsynced) lyrics are one text block: in select mode they are shown as one <p class="lline"> per line, same font and size
function lsPlainToLines() {
  const p = $("#lyrPanel"), b = p && p.querySelector(".lyrBody.plain"); if (!b) return false;
  const L = lsLines(queue[qi]); if (!L.length) return false;
  b.innerHTML = L.map(x => `<p class="lline lsPl"><span>${esc(x)}</span></p>`).join("") + `<div style="height:45%"></div>`; return true;
}
function lsEnter(t, el) {
  if (!t || !lyrOpenNow || !lsLines(t).length) { toast(v25L("No lyrics to share", "Share karne ko lyrics nahi", "शेयर करने को बोल नहीं")); return; }
  if (lsIn) lsExit(true);
  const plain = !lsEls().length && lsPlainToLines();
  const els = lsEls(); if (!els.length) return;
  let i = el ? els.indexOf(el) : -1;
  if (i < 0) i = els.findIndex(e => e.classList.contains("cur"));
  if (i < 0) { const pr = $("#lyrPanel").getBoundingClientRect(); i = Math.max(0, els.findIndex(e => e.getBoundingClientRect().top > pr.top + pr.height * 0.2)); }
  lyrUserScroll = Date.now() + 864e5; // freeze the karaoke auto-scroll while selecting
  const aw = lsAw(), ui = document.createElement("div"); ui.id = "lsUi"; ui.setAttribute("data-notr", "");
  ui.innerHTML = `<div class="lsiTop"><button type="button" class="lsiX" data-lsi="x">${esc(v25L("Cancel", "Cancel", "रद्द"))}</button><div class="lsiCnt"></div></div>
    <div class="lsiBar"><div class="lsiMini"><canvas width="90" height="160"></canvas></div><div class="lsiTxt"><b></b><small>${esc(v25L("Card preview", "Card preview", "कार्ड"))}</small></div>
    <button type="button" class="lsiNo" data-lsi="x">${esc(v25L("Cancel", "Cancel", "रद्द"))}</button><button type="button" class="lsiGo" data-lsi="go">${ICON.share}<span></span></button></div>`;
  ["pointerdown", "touchstart", "touchmove", "touchend"].forEach(ev => ui.addEventListener(ev, e => e.stopPropagation(), { passive: true }));
  aw.appendChild(ui);
  lsIn = { t, sel: new Set([i]), ui, plain };
  np.classList.add("lsIn", "lsIn" + (window.LS_IN || "P"));
  if (navigator.vibrate) try { navigator.vibrate(10); } catch (e) {}
  lsInPaint(); lsPillSync();
  requestAnimationFrame(() => ui.classList.add("show"));
  try { history.pushState({ lsIn: 1 }, ""); lsIn.hist = 1; } catch (e) {}
}
function lsExit(silent) {
  const S = lsIn; if (!S) return; lsIn = null;
  np.classList.remove(...[...np.classList].filter(c => /^lsIn/.test(c))); // lsIn + any style class (P..W)
  document.querySelectorAll("#lyrPanel p[data-lsel]").forEach(p => { p.removeAttribute("data-lsel"); p.removeAttribute("data-lse"); });
  S.ui.classList.remove("show"); setTimeout(() => S.ui.remove(), 220);
  if (S.plain) lyrRender();
  lyrUserScroll = Date.now() - 2500; // karaoke scroll comes back about a second later
  if (S.hist && !silent) { try { if (history.state && history.state.lsIn) history.back(); } catch (e) {} }
  lsPillSync();
}
window.addEventListener("popstate", () => { if (lsIn) { lsIn.hist = 0; lsExit(); } });
function lsInTap(i) {
  const S = lsIn; if (!S || i < 0) return; const sel = [...S.sel].sort((a, b) => a - b), lo = sel[0], hi = sel[sel.length - 1];
  if (S.sel.has(i)) { if (sel.length === 1) return; if (i === lo || i === hi) S.sel.delete(i); else S.sel = new Set([i]); }
  else if (i === lo - 1 || i === hi + 1) { if (sel.length >= LS_MAX) { toast(v25L("Max 4 lines", "Max 4 lines 🙂", "अधिकतम 4 लाइन")); return; } S.sel.add(i); }
  else S.sel = new Set([i]);
  lsInPaint();
}
function lsInLines() { const S = lsIn, els = lsEls(); return [...S.sel].sort((a, b) => a - b).map(i => els[i] && els[i].textContent.trim()).filter(Boolean); }
let lsMiniT = 0, lsMiniN = 0;
function lsInPaint() {
  const S = lsIn; if (!S) return; const n = S.sel.size;
  // attributes, not classes: the karaoke loop rewrites each line's className on every line change
  lsEls().forEach((p, i) => { const on = S.sel.has(i);
    if (on) { p.setAttribute("data-lsel", ""); p.setAttribute("data-lse", (!S.sel.has(i - 1) ? "t" : "") + (!S.sel.has(i + 1) ? "b" : "")); }
    else { p.removeAttribute("data-lsel"); p.removeAttribute("data-lse"); } });
  S.ui.querySelector(".lsiCnt").textContent = `${n}/${LS_MAX} ${v25L(n === 1 ? "line" : "lines", n === 1 ? "line" : "lines", "लाइन")}`;
  S.ui.querySelector(".lsiTxt b").textContent = `${n} ${v25L(n === 1 ? "line" : "lines", n === 1 ? "line" : "lines", "लाइन")}`;
  S.ui.querySelector(".lsiGo span").textContent = `${v25L("Share", "Share", "शेयर")} · ${n}`;
  if (window.LS_MINI) { // live thumbnail of the card (redrawn 250 ms after the selection settles)
    clearTimeout(lsMiniT); const k = ++lsMiniN, m = S.ui.querySelector(".lsiMini"); m.classList.remove("ok");
    lsMiniT = setTimeout(async () => { if (lsIn !== S) return; let cv; try { cv = await lyrCardDraw(S.t, lsInLines()); } catch (e) { return; }
      if (k !== lsMiniN || lsIn !== S) return; const c = m.querySelector("canvas"), x = c.getContext("2d"); x.imageSmoothingQuality = "high"; x.clearRect(0, 0, c.width, c.height); x.drawImage(cv, 0, 0, c.width, c.height); m.classList.add("ok"); }, 250);
  }
}
async function lsInGo() {
  const S = lsIn; if (!S) return; const t = S.t, idx = [...S.sel].sort((a, b) => a - b), lines = lsInLines();
  const go = S.ui.querySelector(".lsiGo"); go.classList.add("busy");
  let cv; try { cv = await lyrCardDraw(t, lines); } catch (e) { go.classList.remove("busy"); toast(tr("Card nahi ban paya 😕")); return; }
  go.classList.remove("busy");
  lsExit();
  const url = cv.toDataURL("image/png");
  const link = t.src === "saavn" ? `https://dhun-13e3b1.92.4.67.188.sslip.io/?song=${encodeURIComponent(t.id)}` : "https://dhun-13e3b1.92.4.67.188.sslip.io/";
  showSheet(`<div class="sgroup scBox lsBox"><img class="scPrev" src="${url}" alt=""><div class="scBtns"><button data-s="share" class="scGo">${esc(tr("Share karo"))} ${ICON.share}</button><button data-s="save">${esc(tr("Save karo"))} ${ICON.dl || ""}</button></div><button data-s="relines" data-notr>${esc(v25L("Change lines", "Lines badlo", "लाइन बदलो"))}</button></div>`, {
    share: () => { lsShare(cv, t, link, lines); },
    save: () => { lsSave(cv, t); },
    relines: () => { setTimeout(() => { if (queue[qi] !== t || !lyrOpenNow) return; lsEnter(t, lsEls()[idx[0]]); if (lsIn) { lsIn.sel = new Set(idx.filter(i => i < lsEls().length)); lsInPaint(); } }, 60); },
  });
  window.__lsCard = { w: cv.width, h: cv.height, lines, link };
}
// "Save" straight from select mode (style W's bottom sheet): same card as Share, saved to the phone, select mode closes
async function lsInSave() {
  const S = lsIn; if (!S) return; const b = S.ui.querySelector('[data-lsi="save"]'); if (b) b.classList.add("busy");
  let cv; try { cv = await lyrCardDraw(S.t, lsInLines()); } catch (e) { if (b) b.classList.remove("busy"); toast(tr("Card nahi ban paya 😕")); return; }
  if (b) b.classList.remove("busy"); const t = S.t; lsExit(); lsSave(cv, t); window.__lsCard = { w: cv.width, h: cv.height, saved: 1 };
}
function lsShare(cv, t, link, lines) {
  const txt = `“${lines.join(" / ")}”\n${t.title} — ${t.artist} 🎶 ${link}`;
  if (V23_NATIVE && window.DhunNative && window.DhunNative.shareImage) { window.DhunNative.shareImage(cv, txt).catch(() => toast(tr("Card nahi ban paya 😕"))); return; }
  lsBlob(cv, (b, name) => {
    if (!b) return toast(tr("Card nahi ban paya 😕"));
    const f = new File([b], name, { type: b.type });
    if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f], title: t.title, text: txt }).catch(() => {});
    else lsSaveBlob(b, name);
  }, t);
}
// PNG card; when the PNG would be heavier than ~2.4 MB (blurred photo backgrounds), the same pixels go out as JPEG 0.93
function lsBlob(cv, cb, t) {
  const base = scName(t).replace(/^dhun-/, "dhun-lyrics-").replace(/\.png$/, "");
  cv.toBlob(b => { if (b && b.size > 2.4e6) cv.toBlob(j => cb(j || b, base + (j ? ".jpg" : ".png")), "image/jpeg", 0.93); else cb(b, base + ".png"); }, "image/png");
}
function lsSaveBlob(b, name) { const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); toast(tr("Card save ho gaya 📸")); }
function lsSave(cv, t) { if (V23_NATIVE && window.DhunNative && window.DhunNative.shareImage) return scSave(cv, t); lsBlob(cv, (b, name) => b && lsSaveBlob(b, name), t); }
// long-press on a lyric line used to make a one-line card straight away; now it enters select mode with that line selected
const lsShareCardOld = shareCard;
shareCard = function (t, line) {
  if (line && lyrOpenNow && Date.now() - lyrLongPressed < 80 && t && lsLines(t).length) {
    const els = lsEls(), want = String(line).trim();
    let el = lsTouchEl && els.includes(lsTouchEl) && lsTouchEl.textContent.trim() === want ? lsTouchEl : els.find(e => e.textContent.trim() === want);
    if (lsIn) { lsInTap(els.indexOf(el)); return; }
    lsEnter(t, el || null); return;
  }
  return lsShareCardOld.apply(this, arguments);
};
{ const aw = lsAw();
  if (aw) {
    aw.addEventListener("touchstart", e => { lsTouchEl = e.target.closest && e.target.closest("#lyrPanel p.lline"); }, { passive: true, capture: true });
    // in select mode a tap on a line selects it (no seek), a tap anywhere else on the lyrics does nothing (no flip back to the photo)
    aw.addEventListener("click", e => {
      if (!lsIn) return; e.stopImmediatePropagation(); e.preventDefault();
      const b = e.target.closest && e.target.closest("[data-lsi]"); if (b) { if (b.dataset.lsi === "go") lsInGo(); else if (b.dataset.lsi === "save") lsInSave(); else lsExit(); return; }
      const l = e.target.closest && e.target.closest("#lyrPanel p.lline"); if (l) lsInTap(lsEls().indexOf(l));
    }, true);
    aw.addEventListener("contextmenu", e => { if (lsIn) e.preventDefault(); });
  }
  const lp = $("#lyrPanel"); if (lp) { new MutationObserver(lsPillSync).observe(lp, { childList: true });
    // the lyrics view resets its auto-scroll clock on every touch; keep it frozen while selecting
    ["touchstart", "touchmove", "touchend", "wheel", "scroll"].forEach(ev => lp.addEventListener(ev, () => { if (lsIn) lyrUserScroll = Date.now() + 864e5; }, { passive: true })); }
  new MutationObserver(lsPillSync).observe(np, { attributes: true, attributeFilter: ["class"] }); lsPillSync();
}
window.__ls = { enter: (el) => lsEnter(queue[qi], el || null), tap: lsInTap, go: lsInGo, exit: lsExit, lines: lsLines, sel: lsInLines, get st() { return lsIn; }, draw: (t, l) => lyrCardDraw(t, l) };
/* ===== end lyrics share core v2 ===== */


// ===== Lyrics share card — VARIANT Q: Cover colours: vibrant gradient from the cover's two dominant colours (like Spotify), white lyrics, white underline =====
// Paste AFTER lyr-core2.js (in-place selection on the lyrics view). Defines lyrCardDraw(t, lines) -> 1080×1920 canvas.
// Card = C3 polaroid (tilted, 2 tape strips, title + artist on the white strip, red ♪), app font only (SC2F), no "Mavi", small Dhun mark.
window.LS_IN = "P"; window.LS_MINI = false;
// ---- lyric-card helpers (lc*) — same in every variant file; paste only ONE variant ----
function lcWrapAll(ctx, text, maxW) { // word wrap with no ellipsis; ok=false when one word alone is wider than maxW
  const words = String(text || "").split(/\s+/).filter(Boolean), rows = []; let cur = "", ok = true;
  for (const w of words) { const s = cur ? cur + " " + w : w; if (ctx.measureText(s).width <= maxW || !cur) { cur = s; if (ctx.measureText(cur).width > maxW) ok = false; } else { rows.push(cur); cur = w; if (ctx.measureText(w).width > maxW) ok = false; } }
  if (cur) rows.push(cur); return { rows, ok };
}
// biggest size where every lyric line fits (wrapped) inside maxW × maxH; returns {px, lh, paras:[[rows]], h}
function lcBal(ctx, text, maxW) { // same row count, but even rows (no lonely last word)
  const r = lcWrapAll(ctx, text, maxW); if (r.rows.length < 2 || !r.ok) return r;
  let lo = maxW * 0.5, hi = maxW, best = r;
  for (let k = 0; k < 9; k++) { const m = (lo + hi) / 2, s = lcWrapAll(ctx, text, m); if (s.ok && s.rows.length === r.rows.length) { best = s; hi = m; } else lo = m; }
  return best;
}
function lcFit(ctx, lines, maxW, maxH, sizes, fontAt, lhK, gapK) {
  let best = null;
  for (const px of sizes) {
    ctx.font = fontAt(px); const lh = Math.round(px * lhK), gap = Math.round(px * (gapK || 0)); let ok = true, n = 0; const paras = [];
    for (const l of lines) { const r = lcBal(ctx, l, maxW); if (!r.ok) ok = false; paras.push(r.rows); n += r.rows.length; }
    const h = n * lh + (lines.length - 1) * gap; best = { px, lh, gap, paras, h };
    if (ok && h <= maxH) return best;
  }
  ctx.font = fontAt(best.px); return best;
}
async function lcFonts(lines, fams) { const sample = (lines.join(" ") + " Aa").slice(0, 200); try { await Promise.all(fams.map(f => document.fonts.load(f, sample))); } catch (e) {} }


// ---- H/I/J shared pieces: app font only (SC2F = DhunComic/Comic Neue stack + system Devanagari), no handwriting font ----
const LCF = px => `700 ${px}px ${SC2F}`;
// soft paper mottling that compresses well (low-frequency, no per-pixel grain)
function lcMottle(w, h, seed, a) { const n = 24, c = document.createElement("canvas"); c.width = n; c.height = Math.round(n * h / w); const x = c.getContext("2d"), d = x.createImageData(c.width, c.height); let s = seed || 7; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < d.data.length; i += 4) { const v = rnd() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = rnd() * a; } x.putImageData(d, 0, 0);
  let cur = c; for (const k of [3, 3, 3]) { const u = document.createElement("canvas"); u.width = cur.width * k; u.height = cur.height * k; const ux = u.getContext("2d"); ux.imageSmoothingEnabled = true; ux.imageSmoothingQuality = "high"; ux.drawImage(cur, 0, 0, u.width, u.height); cur = u; } return cur; } // stepped upscale = soft clouds, no blocks
function lcTape(ctx, x, y, w, h, r, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.shadowColor = "rgba(0,0,0,.18)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; ctx.fillStyle = col || "rgba(236,226,200,.78)"; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.shadowColor = "transparent"; ctx.fillStyle = "rgba(255,255,255,.22)"; ctx.fillRect(-w / 2, -h / 2, w, 5); ctx.restore(); }
// polaroid frame drawn at (0,0) in the current transform: white frame, photo, title + artist on the strip, red ♪
function lcPolaroid(ctx, art, t, fw, pp, strip, opt) {
  opt = opt || {}; const photo = fw - pp * 2, fh = pp + photo + strip;
  ctx.save(); ctx.shadowColor = opt.shadow || "rgba(0,0,0,.55)"; ctx.shadowBlur = 60; ctx.shadowOffsetY = 26; ctx.fillStyle = "#f6f2ea"; ctx.fillRect(0, 0, fw, fh); ctx.restore();
  let g = ctx.createLinearGradient(0, 0, fw, fh); g.addColorStop(0, "rgba(255,255,255,.5)"); g.addColorStop(1, "rgba(170,150,120,.14)"); ctx.fillStyle = g; ctx.fillRect(0, 0, fw, fh);
  sc2Art(ctx, art, pp, pp, photo, photo, 3);
  ctx.strokeStyle = "rgba(0,0,0,.08)"; ctx.lineWidth = 2; ctx.strokeRect(pp, pp, photo, photo);
  ctx.textAlign = "center"; const tw = fw - 150;
  const T = sc2Fit(ctx, t.title || "", tw, 1, [56, 52, 48, 44, 40, 36], 700); ctx.fillStyle = "#24201c"; ctx.fillText(T.lines[0] || "", fw / 2, pp + photo + strip * 0.46);
  ctx.font = sc2Font(400, 34); ctx.fillStyle = "rgba(36,32,28,.62)"; ctx.fillText(scWrap(ctx, t.artist || "", tw, 1)[0] || "", fw / 2, pp + photo + strip * 0.46 + 52);
  ctx.save(); ctx.font = `700 56px ${SC2F}`; ctx.fillStyle = "#ff80ab"; ctx.translate(fw - 52, fh - 34); ctx.rotate(0.18); ctx.fillText("♪", 0, 0); ctx.restore();
  return fh;
}
// lyric rows centred at cx starting at y0 (top); returns {y: baseline-of-next, lastW, lastY}
function lcRows(ctx, L, cx, y0, col, shadow) {
  ctx.save(); ctx.font = LCF(L.px); ctx.textAlign = "center"; ctx.fillStyle = col; if (shadow) { ctx.shadowColor = shadow; ctx.shadowBlur = 14; ctx.shadowOffsetY = 3; }
  let y = y0 + L.px * 0.9, lastW = 0, lastY = y;
  L.paras.forEach(rows => { rows.forEach(r => { ctx.fillText(r, cx, y); lastW = ctx.measureText(r).width; lastY = y; y += L.lh; }); y += L.gap; });
  ctx.restore(); return { lastW, lastY };
}
function lcUnderline(ctx, cx, y, w, lw, col) { ctx.save(); ctx.strokeStyle = col || "#b388ff"; ctx.lineWidth = lw || 7; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(cx - w / 2, y); ctx.quadraticCurveTo(cx, y + 9, cx + w / 2, y - 2); ctx.stroke(); ctx.restore(); }


// ---- P/Q/R/S shared pieces: app font only, no handwriting font ----

// ---- P/Q/R/S shared: one layout (C3 polaroid), four colour treatments ----
function lcMix(a, b, k) { return a.map((x, i) => Math.round(x + (b[i] - x) * k)); }
function lcHsl(c) { const r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0;
  if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; } return [h, s, l]; }
// two dominant colours of the cover (vibrant first), like Spotify's backgrounds; fallback = the app's cover colour
function lcPalette(art, fb) {
  const base = sc2Color(art, fb || [90, 40, 90]); if (!art) return [base, sc2Deep(base, 60)];
  let d; try { const c = document.createElement("canvas"); c.width = c.height = 32; const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(art, 0, 0, 32, 32); d = x.getImageData(0, 0, 32, 32).data; } catch (e) { return [base, sc2Deep(base, 60)]; }
  const bins = new Map();
  for (let i = 0; i < d.length; i += 4) { const c = [d[i], d[i + 1], d[i + 2]], [h, s, l] = lcHsl(c); if (l < 0.08 || l > 0.94) continue;
    const k = (s < 0.18 ? "g" : Math.round(h / 24) % 15) + ":" + Math.min(3, Math.floor(l * 4)); let b = bins.get(k); if (!b) bins.set(k, b = { n: 0, r: 0, g: 0, b: 0, s: 0, h, grey: s < 0.18 });
    b.n++; b.r += c[0]; b.g += c[1]; b.b += c[2]; b.s += s; }
  const L = [...bins.values()].map(b => ({ c: [b.r / b.n, b.g / b.n, b.b / b.n].map(Math.round), n: b.n, s: b.s / b.n, h: b.h, grey: b.grey, score: b.n * (0.35 + b.s / b.n) * (b.grey ? 0.45 : 1) })).sort((a, b) => b.score - a.score);
  if (!L.length) return [base, sc2Deep(base, 60)];
  const a = L[0], hd = (x, y) => { const z = Math.abs(x - y) % 360; return Math.min(z, 360 - z); };
  const b = L.find(o => o !== a && (o.grey !== a.grey || hd(o.h, a.h) > 35) && o.n > 10) || L[1] || a;
  return [a.c, b === a ? sc2Deep(a.c, 70) : b.c];
}
function lcFromHsl(h, s, l) { const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); return [f(0), f(8), f(4)].map(v => Math.round(v * 255)); }
async function lcStart(t, lines) {
  const W = 1080, H = 1920, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const ctx = cv.getContext("2d");
  await lcFonts([...lines, t.title || ""], ['700 80px "Inter"', '400 40px "Inter"']);
  const { art, mark } = await sc2Assets(t); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
  return { W, H, cv, ctx, art, mark };
}

async function lyrCardDraw(t, lines) {
  const { W, H, cv, ctx, art, mark } = await lcStart(t, lines);
  const [a0, b0] = lcPalette(art, [90, 40, 120]);
  const hs = (c, l) => { const [h, s] = lcHsl(c); return lcFromHsl(h, Math.min(0.85, Math.max(0.42, s * 1.2)), l); }; // vivid even for greyish covers
  const a = hs(a0, 0.40), b = hs(b0, 0.24), mid = lcMix(a, b, 0.5);
  let g = ctx.createLinearGradient(0, 0, W * 0.35, H); g.addColorStop(0, sc2Rgb(a)); g.addColorStop(0.55, sc2Rgb(mid)); g.addColorStop(1, sc2Rgb(sc2Deep(b, 45))); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // soft light glows in the cover colours, then a gentle dark fade at the bottom so the white lyrics always read
  g = ctx.createRadialGradient(W * 0.15, H * 0.12, 40, W * 0.15, H * 0.12, W * 0.95); g.addColorStop(0, sc2Rgb(lcMix(a, [255, 255, 255], 0.28), 0.55)); g.addColorStop(1, sc2Rgb(a, 0)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  g = ctx.createRadialGradient(W * 0.95, H * 0.7, 40, W * 0.95, H * 0.7, W * 0.9); g.addColorStop(0, sc2Rgb(hs(b0, 0.45), 0.45)); g.addColorStop(1, sc2Rgb(b, 0)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  g = ctx.createLinearGradient(0, H * 0.45, 0, H); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.32)"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = 0.12; ctx.drawImage(lcMottle(W, H, 5, 60), 0, 0, W, H); ctx.globalAlpha = 1;
  lcCard(ctx, W, H, art, mark, t, lines, { txt: "#ffffff", txtShadow: "rgba(0,0,0,.28)", ul: "rgba(255,255,255,.92)", brand: "#ffffff", polShadow: "rgba(0,0,0,.45)" });
  return cv;
}
/* ===== end lyrics card variant Q ===== */

// ===== Lyrics select STYLE W — live card preview: picked lines white bold; glass sheet at the bottom with a live thumbnail of card Q + Share / Save =====
// Paste AFTER lyr-core2.js and variant-Q.js (card Q), before the final `})();`. Only changes how select mode LOOKS;
// selection rules, Share sheet, Android back, history etc. stay in lyr-core2.js. Paste only ONE lyr-sel-X.js.
window.LS_IN = "W"; window.LS_MINI = true; // core redraws the thumbnail 250 ms after the selection settles
const LSW_SAVE = '<svg viewBox="0 0 24 24"><path d="M11 3h2v9.2l3.3-3.3 1.4 1.4-5.7 5.7-5.7-5.7 1.4-1.4 3.3 3.3zM5 18h14v2H5z"/></svg>';
function lsSelBuild(S) {
  S.ui.innerHTML = `<div class="lsiTop"><button type="button" class="lsiX" data-lsi="x">${esc(v25L("Cancel", "Cancel", "रद्द"))}</button><div class="lsiCnt"></div></div>
    <div class="lsiBar"><div class="lsiMini"><canvas width="216" height="384"></canvas></div>
    <div class="lsiSide"><div class="lsiTxt"><b></b><small></small><i></i></div>
    <div class="lsiBtns"><button type="button" class="lsiGo" data-lsi="go">${ICON.share}<span></span></button><button type="button" class="lsiSave" data-lsi="save">${LSW_SAVE}<span>${esc(v25L("Save", "Save", "सेव"))}</span></button></div></div></div>`;
}
function lsSelPaint(S, n) {
  S.ui.querySelector(".lsiGo span").textContent = v25L("Share", "Share", "शेयर");
  S.ui.querySelector(".lsiTxt b").textContent = v25L("Story card", "Story card", "स्टोरी कार्ड");
  S.ui.querySelector(".lsiTxt small").textContent = S.t.title || "";
  S.ui.querySelector(".lsiTxt i").textContent = `${n} ${v25L(n === 1 ? "line" : "lines", n === 1 ? "line" : "lines", "लाइन")} · 1080×1920`;
}
function lsSelAfter(S) { lsSelCenter(S); }

// the lyrics view grows in this style (player controls step aside) → bring the picked line back to ~1/3 from the top
function lsSelCenter(S) { requestAnimationFrame(() => requestAnimationFrame(() => { if (lsIn !== S) return; const lp = $("#lyrPanel"), p = lsEls()[Math.min(...S.sel)]; if (!lp || !p) return; lp.scrollTo({ top: Math.max(0, p.offsetTop - lp.clientHeight * 0.34), behavior: "smooth" }); })); }

(function () { // wrap the core: build this style's controls after lsEnter, repaint them after every lsInPaint
  const enter0 = lsEnter, paint0 = lsInPaint;
  lsEnter = function (t, el) { enter0(t, el); const S = lsIn; if (!S || S.ui.dataset.sty) return; S.ui.dataset.sty = window.LS_IN; lsSelBuild(S); lsInPaint(); lsSelAfter(S); };
  lsInPaint = function () { paint0(); const S = lsIn; if (S && S.ui.dataset.sty) lsSelPaint(S, S.sel.size); };
})();
/* ===== end lyrics select style W ===== */

/* ===== end v1.0.8 lyrics share ===== */

/* ===== v1.0.8 fix: Podcasts fallback — when the site's /api/pod/* calls fail (Apple refuses the server), fetch Apple straight from the phone (CORS *) ===== */
const PODX_G = { comedy: 1303, society: 1324, education: 1304, spiritual: 1314, crime: 1488, kids: 1305, health: 1512, business: 1321, arts: 1301, sports: 1545, news: 1489, history: 1487 };
const PODX_GT = { comedy: "😂 Comedy", society: "🧑‍🤝‍🧑 Society & Culture", education: "📚 Education", spiritual: "🙏 Dharm & Spirituality", crime: "🕵️ True Crime", kids: "🧸 Kids & Family", health: "💪 Health", business: "💼 Business", arts: "🎭 Arts", sports: "🏏 Sports", news: "📰 News", history: "🏛️ History" };
const PODX_ROWS = [["top", "🇮🇳 Top India"], ["q:hindi podcast", "🎙️ Hindi Podcasts"], ["q:hindi kahaniyan", "📖 Hindi Kahaniyan"], ["q:bollywood podcast", "🎬 Bollywood"], ["g:comedy"], ["g:spiritual"], ["q:hindi motivation", "🔥 Motivation"], ["g:crime"]];
const podxArt = (u, s = 600) => String(u || "").replace(/\/\d+x\d+(bb)?\.(jpg|jpeg|png|webp)$/i, `/${s}x${s}bb.jpg`);
const podxOf = r => ({ id: String(r.collectionId || r.id || ""), title: r.collectionName || r.name || "", author: r.artistName || "", image: podxArt(r.artworkUrl600 || r.artworkUrl100 || ""), feed: r.feedUrl || "", genre: r.primaryGenreName || "" });
let podxC = store.get("podxC", {}); const podxFeed = store.get("podxFeed", {}); // memo (6 h) + show id -> feed url
function podxRemember(items) { let n = 0; (items || []).forEach(x => { if (x && x.id && x.feed && podxFeed[x.id] !== x.feed) { podxFeed[x.id] = x.feed; n++; } });
  if (n) { const ks = Object.keys(podxFeed); if (ks.length > 600) ks.slice(0, ks.length - 600).forEach(k => delete podxFeed[k]); store.set("podxFeed", podxFeed); } }
async function podxJson(u, ms = 9000) { const c = new AbortController(), tm = setTimeout(() => c.abort(), ms);
  try { const r = await fetch(u, { signal: c.signal, credentials: "omit" }); if (!r.ok) throw new Error("apple " + r.status); return await r.json(); } finally { clearTimeout(tm); } }
async function podxMemo(k, fn) { const m = podxC[k]; if (m && Date.now() - m.at < 6 * 3600e3) return m.v;
  const v = await fn(); if (v && (v.length || v.rows)) { podxC[k] = { at: Date.now(), v }; const ks = Object.keys(podxC); if (ks.length > 40) ks.sort((a, b) => podxC[a].at - podxC[b].at).slice(0, ks.length - 40).forEach(x => delete podxC[x]); try { store.set("podxC", podxC); } catch (e) {} }
  return v; }
const podxSearch = (q, limit = 30) => podxMemo("s:" + limit + ":" + q.toLowerCase(), async () => { const d = await podxJson(`https://itunes.apple.com/search?media=podcast&entity=podcast&country=IN&limit=${limit}&term=${encodeURIComponent(q)}`); return (d.results || []).filter(x => x.collectionId && x.feedUrl).map(podxOf); });
const podxChart = g => podxMemo("c:" + (g || "top"), async () => { const d = await podxJson(`https://itunes.apple.com/in/rss/toppodcasts/limit=50${g && PODX_G[g] ? "/genre=" + PODX_G[g] : ""}/json`); const es = (d.feed && d.feed.entry) || [];
  return (Array.isArray(es) ? es : [es]).map(e => ({ id: String(e.id && e.id.attributes && e.id.attributes["im:id"] || ""), title: (e["im:name"] || {}).label || "", author: (e["im:artist"] || {}).label || "", image: podxArt(((e["im:image"] || []).slice(-1)[0] || {}).label || ""), feed: "", genre: (e.category && e.category.attributes && e.category.attributes.label) || "" })).filter(x => x.id); });
const podxTop = key => String(key || "").startsWith("q:") ? podxSearch(key.slice(2), 30) : podxChart(key);
const podxHome = () => podxMemo("home", async () => { const rows = await Promise.all(PODX_ROWS.map(async ([k, title]) => { try { const g = k.startsWith("g:") ? k.slice(2) : k === "top" ? "" : null;
    const items = g !== null ? await podxChart(g) : await podxSearch(k.slice(2), 25); return { key: g ? g : k, title: title || PODX_GT[g] || k, items: items.slice(0, 25) }; } catch (e) { return null; } }));
  const out = rows.filter(r => r && r.items.length); return out.length ? { rows: out, genres: Object.keys(PODX_G).map(k => ({ key: k, title: PODX_GT[k] })) } : null; });
// server first, Apple from the phone when the server answers an error / nothing
async function podxList(path, fb) { let d = null; try { d = await api(path); } catch (e) { d = null; }
  if (d && !d.error && d.items && d.items.length) { podxRemember(d.items); return d.items; }
  const v = await fb(); podxRemember(v); return v; }
podSearchRun = function (q) {
  q = String(q || "").trim(); podSt.q = q; podSt.gkey = ""; podSt.items = null; podSt.err = false; podSt.show = 50;
  if (!q) return podRefresh("pods");
  podSt.busy = true; podRefresh("pods"); const my = (podSt.tok = Math.random());
  podxList("/api/pod/search?q=" + encodeURIComponent(q), () => podxSearch(q)).then(v => { if (my === podSt.tok) podSt.items = v || []; }).catch(() => { if (my === podSt.tok) podSt.err = true; })
    .finally(() => { if (my === podSt.tok) { podSt.busy = false; podRefresh("pods"); } });
};
podGenre = function (key, title) {
  podSt.q = ""; podSt.gkey = key; podSt.gtitle = title || key; podSt.items = null; podSt.err = false; podSt.busy = true; podRefresh("pods"); view.scrollTop = 0;
  const my = (podSt.tok = Math.random());
  podxList("/api/pod/top?genre=" + encodeURIComponent(key), () => podxTop(key)).then(v => { if (my === podSt.tok) podSt.items = v || []; }).catch(() => { if (my === podSt.tok) podSt.err = true; })
    .finally(() => { if (my === podSt.tok) { podSt.busy = false; podRefresh("pods"); } });
};
podLoadHome = function (force) {
  if (podHomeBusy || (!force && podHome && Date.now() - (podHome.at || 0) < 6 * 3600e3)) return;
  podHomeBusy = true; podHomeErr = false;
  const keep = d => { podHome = { rows: d.rows, genres: d.genres || [], at: Date.now() }; store.set("podHomeCache", podHome); d.rows.forEach(r => podxRemember(r.items)); };
  api("/api/pod/top").then(d => { if (d && !d.error && d.rows && d.rows.length) keep(d); else throw new Error("x"); })
    .catch(() => podxHome().then(d => { if (d) keep(d); else podHomeErr = !podHome; }).catch(() => { podHomeErr = !podHome; }))
    .finally(() => { podHomeBusy = false; podRefresh("pods"); });
};
podLoadShow = function (id, force) {
  const c = podShows.get(id); if (c && (c.loading || (c.data && !force))) return;
  podShows.set(id, { loading: 1, data: c && c.data });
  const sub = podSubs.find(x => x.id === id), ok = d => !!(d && !d.error && d.episodes);
  const get = feed => api("/api/pod/show?id=" + encodeURIComponent(id) + (feed ? "&feed=" + encodeURIComponent(feed) : "")).catch(() => null);
  (async () => {
    let feed = podxFeed[id] || (sub && sub.feed) || ""; let d = await get(feed);
    if (!ok(d) && /^\d{3,15}$/.test(id)) { // ask Apple for the feed from the phone, then let the server read the feed itself
      try { const L = await podxJson(`https://itunes.apple.com/lookup?id=${id}&entity=podcast&country=IN`); const x = (L.results || []).find(z => z.collectionId && z.feedUrl);
        if (x) { podxRemember([podxOf(x)]); if (x.feedUrl !== feed) { feed = x.feedUrl; d = await get(feed); } if (ok(d)) { const m = podxOf(x); d = { ...d, title: d.title || m.title, author: d.author || m.author, image: d.image || m.image, genre: d.genre || m.genre }; } } } catch (e) {}
    }
    if (!ok(d)) throw new Error(d && d.error || "x");
    podShows.set(id, { data: d }); if (sub && d.image) { sub.image = d.image; sub.title = d.title || sub.title; store.set("podSubs", podSubs); }
  })().catch(() => podShows.set(id, { err: 1, data: c && c.data })).finally(() => podRefresh("pod:" + id));
};
window.__podx = { search: podxSearch, chart: podxChart, home: podxHome, feeds: () => podxFeed };
try { if (window.__pod) window.__pod.search = podSearchRun; } catch (e) {}
/* ===== end v1.0.8 podcasts fallback ===== */

/* ===== v1.0.9: anonymous usage heartbeat (install id + listening seconds; no personal data, no song names) ===== */
const pgDid = (() => { let d = store.get("did", ""); if (!/^[a-z0-9]{12,32}$/.test(d || "")) { try { const b = new Uint8Array(12); crypto.getRandomValues(b); d = Array.from(b, x => (x % 36).toString(36)).join(""); } catch (e) { d = (Date.now().toString(36) + Math.random().toString(36).slice(2) + "000000000000").slice(0, 16); } store.set("did", d); } return d; })();
const pgPf = (() => { const ua = navigator.userAgent || ""; if (window.DHUN_NATIVE) return "android-app"; if (/iPhone|iPod/.test(ua)) return "web-iphone"; if (/iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return "web-ipad"; if (/Android/.test(ua)) return "web-android"; return "web-desktop"; })();
const PG_V = "1.0.9", PG_EVERY = 300e3;
let pgPend = Math.max(0, Math.min(86400, +store.get("lsPend", 0) || 0)), pgLast = Date.now() - PG_EVERY + 4000, pgBusy = false, pgTick = Date.now(), pgEl = null, pgCT = -1, pgSent = 0;
function pgPlaying() { const a = audio; return !!(a && !a.paused && !a.ended && a.readyState >= 3); }
function pgCount() {
  const now = Date.now(), dt = (now - pgTick) / 1000; pgTick = now;
  const a = audio, on = pgPlaying(), ct = a ? a.currentTime : -1;
  if (on && dt > 0) { let inc = Math.min(dt, 70); if (a === pgEl && dt < 3 && Math.abs(ct - pgCT) < 0.15) inc = 0; pgPend = Math.min(86400, pgPend + inc); }
  pgEl = a; pgCT = ct;
}
function pgSend(why) {
  pgCount();
  if (pgBusy || !navigator.onLine || Date.now() - pgLast < 6000) { store.set("lsPend", Math.round(pgPend * 10) / 10); return Promise.resolve(false); }
  const ls = Math.floor(pgPend); pgPend -= ls; store.set("lsPend", Math.round(pgPend * 10) / 10);
  const linked = !!(tgMe && tgMe.linked && tgCode);
  const body = { did: pgDid, pf: pgPf, v: PG_V, ls, tg: linked ? 1 : 0, ...(linked ? { c: tgCode } : {}) };
  pgBusy = true; pgLast = Date.now();
  return fetch("/api/ping", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body), keepalive: true })
    .then(r => r.json()).then(j => { if (!j || !j.ok) throw 0; pgSent++; return true; })
    .catch(() => { pgPend = Math.min(86400, pgPend + ls); store.set("lsPend", Math.round(pgPend * 10) / 10); return false; })
    .finally(() => { pgBusy = false; });
}
let pgSave = 0;
setInterval(() => { pgCount(); if (++pgSave % 10 === 0) store.set("lsPend", Math.round(pgPend * 10) / 10); if (!document.hidden && Date.now() - pgLast >= PG_EVERY) pgSend("timer"); }, 1000);
document.addEventListener("visibilitychange", () => { if (document.hidden) { if (Date.now() - pgLast > 30e3 || pgPend >= 1) pgSend("hidden"); } else if (Date.now() - pgLast >= PG_EVERY) pgSend("visible"); });
window.addEventListener("pagehide", () => { if (pgPend >= 1) pgSend("pagehide"); });
window.__ping = { did: pgDid, pf: pgPf, v: PG_V, send: pgSend, state: () => ({ pend: pgPend, last: pgLast, sent: pgSent, playing: pgPlaying() }) };
/* ===== end v1.0.9 usage heartbeat ===== */

/* ===== v1.0.9: big screens — layout A (Apple Music style: sidebar ≥900px, bottom player bar, two-pane Now Playing) ===== */
(function () { try {
  const V = "A", W = matchMedia("(min-width:820px)"), D = matchMedia("(min-width:99999px)");
  const $i = id => document.getElementById(id), np = $i("np"), mini = $i("mini"), tabs = $i("tabs"), wrap = $i("npArtWrap");
  if (!np || !mini || !tabs || !wrap) return;
  document.documentElement.classList.add("big" + V);
  const mk = h => { const d = document.createElement("div"); d.innerHTML = h; return d.firstElementChild; };
  const stop = el => ["click", "pointerdown", "pointerup", "touchstart", "touchend", "mousedown"].forEach(ev => el.addEventListener(ev, e => e.stopPropagation()));
  if (true) {
    tabs.prepend(mk('<img class="bgLogo" src="/logo-h2.webp?v=61" alt="Dhun">'));
    const set = mk('<button type="button" class="bgSet"><svg viewBox="0 0 24 24"><path d="M19.4 13a7.5 7.5 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.6 7.6 0 0 0-1.7-1L15 3.3h-4l-.4 2.6a7.6 7.6 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.5 7.5 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.6 7.6 0 0 0 1.7 1l.4 2.6h4l.4-2.6a7.6 7.6 0 0 0 1.7-1l2.5 1 2-3.5zM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"/></svg><span>Settings</span></button>');
    set.addEventListener("click", e => { e.stopPropagation(); let g = document.querySelector('#view [data-act="settings"]'); if (g) return g.click(); const h = tabs.querySelector('button[data-tab="library"]'); h && h.click(); setTimeout(() => { g = document.querySelector('#view [data-act="settings"]'); g && g.click(); }, 60); });
    tabs.appendChild(set);
  }
  if (true) {
    const prev = mk('<button type="button" class="icon bgPrev" aria-label="Previous"><svg viewBox="0 0 24 24"><path d="M6 5h2.2v14H6zM9.6 12 19 5v14z"/></svg></button>');
    prev.addEventListener("click", e => { e.stopPropagation(); const b = $i("npPrev"); b && b.click(); }); stop(prev);
    mini.insertBefore(prev, $i("miniPlay"));
    const tm = mk('<span class="bgTime"></span>'); mini.insertBefore(tm, $i("podMiniF") || null);
    // Volume slider = a user MASTER volume that multiplies every volume the app sets (AutoMix crossfade gains, sleep-timer fade):
    // the app keeps reading/writing its own "logical" volume, the element plays logical × master, so the two never fight.
    // Only on the >=900px layout where the slider is visible; iPhone/iPad Safari ignore volume -> no slider there.
    const iOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    if (!iOS && typeof WeakRef === "function") {
      const VW = matchMedia("(min-width:900px)"), P = HTMLMediaElement.prototype, dv = Object.getOwnPropertyDescriptor(P, "volume");
      if (dv && dv.get && dv.set) {
        let saved = Math.max(0, Math.min(1, +(localStorage.getItem("m_bgVol") || 1))); if (!(saved >= 0)) saved = 1;
        let m = 1; const els = new Set();
        const track = el => { if (el.__lv == null) { try { el.__lv = m > 0 ? Math.min(1, dv.get.call(el) / m) : 1; } catch (e) { el.__lv = 1; } } if (els.size > 40) for (const r of els) if (!r.deref()) els.delete(r); if (!el.__bgR) { el.__bgR = new WeakRef(el); els.add(el.__bgR); } };
        const apply = el => { try { dv.set.call(el, Math.max(0, Math.min(1, (el.__lv == null ? 1 : el.__lv) * m))); } catch (e) {} };
        Object.defineProperty(P, "volume", { configurable: true, enumerable: dv.enumerable,
          get() { const raw = dv.get.call(this); if (m === 1 || this.__lv == null) return this.__lv != null && Math.abs(raw - this.__lv) < 0.002 ? this.__lv : raw; return Math.abs(raw - this.__lv * m) < 0.002 ? this.__lv : (m > 0 ? Math.min(1, raw / m) : this.__lv); },
          set(v) { v = Math.max(0, Math.min(1, +v || 0)); this.__lv = v; track(this); dv.set.call(this, Math.max(0, Math.min(1, v * m))); } });
        const play0 = P.play; P.play = function () { track(this); if (m !== 1) apply(this); return play0.apply(this, arguments); };
        const setM = () => { const nm = VW.matches ? saved : 1; if (nm === m) return; document.querySelectorAll("audio,video").forEach(track); m = nm; for (const r of els) { const el = r.deref(); if (el) apply(el); else els.delete(r); } document.querySelectorAll("audio,video").forEach(el => { track(el); apply(el); }); };
        const vol = mk('<label class="bgVol" aria-label="Volume"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zm11.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM13 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg><input type="range" min="0" max="100"></label>');
        stop(vol); mini.appendChild(vol);
        const vi = vol.querySelector("input"); vi.value = Math.round(saved * 100); vi.style.setProperty("--v", vi.value + "%");
        vi.addEventListener("input", () => { saved = vi.value / 100; try { localStorage.setItem("m_bgVol", String(saved)); } catch (e) {} vi.style.setProperty("--v", vi.value + "%"); setM(); });
        (VW.addEventListener ? VW.addEventListener("change", setM) : VW.addListener(setM)); setM();
        window.__bgVol = { get master() { return m; }, get saved() { return saved; }, raw: el => dv.get.call(el), set: v => { vi.value = Math.round(v * 100); vi.dispatchEvent(new Event("input")); } };
      }
    }
    setInterval(() => { if (!W.matches || mini.classList.contains("hidden") || document.hidden) return; const c = $i("tCur"), d = $i("tDur"); if (c && d) tm.textContent = c.textContent + "  ·  " + d.textContent; }, 700);
  }
  // Now Playing on a big screen opens with lyrics beside the cover (tap the cover = hide them, remembered for this session)
  let off = false, busy = 0;
  wrap.addEventListener("click", e => { if (!e.isTrusted || !W.matches) return; const was = np.classList.contains("lopen"); setTimeout(() => { const now = np.classList.contains("lopen"); if (was !== now) off = !now; }, 60); }, true);
  const wantLyr = () => W.matches && !off && !np.classList.contains("lopen") && !np.classList.contains("lsIn") && (np.classList.contains("open") || np.classList.contains("bgDock"));
  const autoLyr = () => { if (!wantLyr() || busy) return; busy = setTimeout(() => { busy = 0; if (wantLyr()) wrap.click(); }, 380); };
  const dock = () => { const on = false && D.matches && !mini.classList.contains("hidden"); np.classList.toggle("bgDock", on); document.body.classList.toggle("bgDocked", on); if (on) { np.setAttribute("aria-hidden", "false"); if (!np.classList.contains("open")) { np.classList.add("open"); np.__bgOpen = 1; } } else if (np.__bgOpen) { np.__bgOpen = 0; np.classList.remove("open"); } };
  new MutationObserver(() => { dock(); autoLyr(); }).observe(np, { attributes: true, attributeFilter: ["class"] });
  new MutationObserver(() => { dock(); autoLyr(); }).observe(mini, { attributes: true, attributeFilter: ["class"] });
  const mq = () => { dock(); autoLyr(); }; (W.addEventListener ? W.addEventListener("change", mq) : W.addListener(mq)); (D.addEventListener ? D.addEventListener("change", mq) : D.addListener(mq));
  dock();
  window.__big = { V, dock, autoLyr, get off() { return off; } };
} catch (e) {} })();
/* ===== end v1.0.9 big screens A ===== */
/* ===== v1.0.10: Listen Together — Auto quality: the room plays one quality that works for its weakest member ===== */
const QL_LADDER = ["48", "96", "160", "320"], QL_MARGIN = 1.5;
const QL = { on: store.get("jamAuto", true) !== false, cap: "", est: 0, estAt: 0, stalls: [], capAt: 0, samp: null, loadAt: 0, played: false, room: "", roomAt: 0, upWant: "", upSince: 0, caps: {}, lastPub: 0 };
const qlStep = (q, d) => QL_LADDER[Math.min(QL_LADDER.length - 1, Math.max(0, QL_LADDER.indexOf(String(q)) + d))];
function qlInitCap() { const c = conn(), dl = c && c.downlink; if (!dl) return "96"; for (let i = QL_LADDER.length - 1; i > 0; i--) if (+QL_LADDER[i] * QL_MARGIN <= dl * 600) return QL_LADDER[i]; return "48"; }
function jamAutoQ() { try { return jamOn() && QL.on && QL.room ? QL.room : ""; } catch (e) { return ""; } }
const qlBuf = () => { const r = audio.buffered, t = audio.currentTime; for (let i = 0; i < r.length; i++) if (t >= r.start(i) - 0.2 && t <= r.end(i) + 0.2) return r.end(i); return t; };
// media events do not bubble: capture on document sees the current #audio element whichever one the app swapped in
document.addEventListener("loadstart", e => { if (e.target === audio) { QL.loadAt = Date.now(); QL.played = false; } }, true); // a new file: its start-up wait is not a stall
document.addEventListener("seeking", e => { if (e.target === audio) QL.loadAt = Date.now(); }, true);
document.addEventListener("playing", e => { if (e.target === audio) QL.played = true; }, true);
document.addEventListener("waiting", e => { if (e.target === audio && QL.played && audio.readyState > 0 && audio.currentTime > 0.5 && jamOn() && QL.on && !audio.paused && Date.now() - QL.loadAt > 1500) QL.stalls.push(Date.now()); }, true); // mid-song underrun only (a source swap also fires waiting at 0:00 with no data)
function qlSample(now) { // throughput = audio seconds the browser adds to its buffer per second (× this file's bitrate), only while it is still filling
  const src = audio.currentSrc || "", kb = +kbpsOf(src);
  if (!/saavncdn\.com/.test(src)) { QL.samp = null; return; }
  if (QL.samp && QL.samp.src !== src) QL.samp = null;
  const b = qlBuf();
  if (QL.samp && !audio.paused && audio.networkState === 2 && kb && now - QL.loadAt > 1500) {
    const dt = (now - QL.samp.t) / 1000, db = b - QL.samp.b;
    if (dt >= 0.8 && db >= 0) { const k = Math.min(20, db / dt) * kb; QL.est = QL.est ? QL.est * 0.6 + k * 0.4 : k; QL.estAt = now; }
  }
  QL.samp = { src, t: now, b };
}
function qlDecide(now) { // this phone's own ceiling: down fast after a stall, up after ~25 s of clear headroom
  const top = QL.stalls.length ? QL.stalls[QL.stalls.length - 1] : 0;
  QL.stalls = QL.stalls.filter(t => now - t < 90e3);
  const fresh = QL.est && now - QL.estAt < 60e3 ? QL.est : 0, cap = +QL.cap, up = qlStep(QL.cap, 1), ahead = qlBuf() - audio.currentTime;
  let next = QL.cap;
  if (top && now - top < 3e3 && now - QL.capAt >= 5e3) next = qlStep(QL.cap, -1);                                   // stall: step down now
  else if (fresh && now - QL.capAt >= 15e3 && fresh < QL_MARGIN * cap * 0.8) next = qlStep(QL.cap, -1);             // measured: cannot keep this up
  else if (now - QL.capAt >= 25e3 && up !== QL.cap && !QL.stalls.some(t => now - t < 25e3) && (fresh ? fresh >= QL_MARGIN * +up : ahead >= 15)) next = up; // steady headroom
  if (next !== QL.cap) { QL.cap = next; QL.capAt = now; QL.stalls = []; qlPublish(); }
}
function qlApplyRoom(now) { // the room plays the weakest fresh member's ceiling (own included)
  let want = QL.cap;
  for (const m of (jam.mem || [])) { const c = QL.caps[m.m]; if (c && now - c.rx < 30e3 && +c.q < +want) want = c.q; }
  if (!QL.room) { QL.room = want; QL.roomAt = now; QL.loadAt = now; applyQualityNow(); return; }
  if (want === QL.room) { QL.upWant = ""; return; }
  if (+want < +QL.room) { QL.room = want; QL.roomAt = now; QL.upWant = ""; QL.loadAt = now; applyQualityNow(); return; } // a member got weaker: everyone steps down now, same spot in the song
  if (QL.upWant !== want) { QL.upWant = want; QL.upSince = now; return; }
  if (now - QL.upSince >= 20e3 && now - QL.roomAt >= 20e3) { QL.room = want; QL.roomAt = now; QL.upWant = ""; QL.loadAt = now; applyQualityNow(); } // stronger and held: step up, same spot
}
async function qlPublish() { // every member reports its own ceiling; the answer lists everyone's (fresh ones)
  QL.lastPub = Date.now(); if (!jamOn() || !QL.on || !QL.cap) return; const code = jam.code;
  try { const j = await jamReq("/api/jam/q", { c: code, m: jamMid, n: jamName(), q: +QL.cap }); if (j && j.caps && jamOn() && jam.code === code) { const rx = Date.now(); QL.caps = {}; for (const k of Object.keys(j.caps)) QL.caps[k] = { q: String(j.caps[k]), rx }; } } catch (e) {}
}
function qlTick() {
  if (!jamOn()) { if (QL.room || QL.cap || QL.stalls.length) qlReset(); return; }
  if (!QL.on) { if (QL.room) { QL.room = ""; applyQualityNow(); } return; }
  const now = Date.now();
  if (!QL.cap) { QL.cap = qlInitCap(); QL.capAt = now; qlPublish(); }
  qlSample(now); qlDecide(now); qlApplyRoom(now);
  if (now - QL.lastPub > 8e3) qlPublish();
  if (now % 2000 < 1000) qlRowRefresh();
}
function qlReset() { QL.cap = ""; QL.room = ""; QL.caps = {}; QL.stalls = []; QL.samp = null; QL.upWant = ""; QL.est = 0; }
setInterval(qlTick, 1000);
const jamStopBeforeQL = jamStop;
jamStop = function () { const had = !!QL.room; jamStopBeforeQL(); qlReset(); if (had) applyQualityNow(); }; // session over: this phone's own quality setting again, same spot
const qlRowInner = () => `<span><b>Auto quality</b><small>${!QL.on ? "Off · apni quality setting chalegi" : jamOn() && QL.room ? "Auto · " + QL.room + " kbps — sabke liye ek hi" : "Auto · room ke liye check ho raha hai"}</small></span><i class="sw${QL.on ? " on" : ""}"></i>`;
function qlRowRefresh() { document.querySelectorAll("[data-s=jamAuto]").forEach(b => { b.innerHTML = qlRowInner(); }); }
function jamAutoHTML() { return `<button class="setRow jamAutoRow" data-s="jamAuto">${qlRowInner()}</button>`; }
function qlToggle() { QL.on = !QL.on; store.set("jamAuto", QL.on); qlReset(); applyQualityNow(); qlRowRefresh(); }
window.__ql = { get QL() { return QL; }, tick: qlTick, ladder: QL_LADDER, room: () => jamAutoQ() };
/* ===== end v1.0.10 Auto quality ===== */
/* ===== v46 (Dhun 2.0): greeting me naam/Guest + Settings "Aapka naam" & "Check for Update" ===== */
const DHUN_VER = { code: 75, name: "2.0.0" }; // app me native installed version isko override karta hai (stale hone pe bhi popup galat nahi aayega)
const dhunMyName = () => String(store.get("myName", "") || "").trim().slice(0, 24);
(() => { // greeting: custom naam (Settings) > Telegram first name > Guest
  const rawGreet = greetData;
  greetData = function () {
    const g = rawGreet();
    if (g.k === "fest") return g;
    let name = dhunMyName();
    if (!name) { try { if (tgMe && tgMe.linked) name = realName(tgMe.first) || realName(String(tgMe.name || "").split(/\s+/)[0]); } catch (e) {} }
    const who = String(name).split(/\s+/)[0].slice(0, 18) || "Guest";
    const base = g.title.replace(/, [^,]+? (\S+)$/, " $1"); // v2.0.0: base greetData Telegram naam pehle hi jod deta tha -> "Good Night, Ravi, Ravi"
    return Object.assign({}, g, { title: base.replace(/ (\S+)$/, `, ${who} $1`) });
  };
})();
(() => { // Settings inject: naam card + Check for Update card + real version tag
  const rawSet = renderSettings;
  renderSettings = function () {
    rawSet();
    const vt = view.querySelector(".libLinks"); if (!vt) return; // v2.1: Name + App update ab Support se pehle
    const T = appLang === "en"
      ? { nm: "Your name", ph: "Type your name…", nt: "Shown in the Good Morning / Evening greeting. Leave it empty to see \u201cGuest\u201d.", sv: "Name saved \u2705", cu: "Check for Update", now: "Current" }
      : { nm: "Aapka naam", ph: "Apna naam likho…", nt: "Ye naam Good Morning / Evening greeting me dikhega. Khali chhoda to \u201cGuest\u201d dikhega.", sv: "Naam set ho gaya \u2705", cu: "Check for Update", now: "Abhi chal raha" };
    const chev = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style="opacity:.5"><path d="M12 4a8 8 0 017.1 4.3l-1.2-1.2a1 1 0 10-1.4 1.4l3 3a1 1 0 001.4 0l3-3a1 1 0 10-1.4-1.4l-1.1 1.1A10 10 0 0012 2a1 1 0 100 2zm0 16a8 8 0 01-7.1-4.3l1.2 1.2a1 1 0 101.4-1.4l-3-3a1 1 0 00-1.4 0l-3 3a1 1 0 101.4 1.4l1.1-1.1A10 10 0 0012 22a1 1 0 100-2z"/></svg>';
    vt.insertAdjacentHTML("beforebegin", '<h2 data-notr>' + T.nm + '</h2><div class="setCard"><div class="nameRow"><input id="myNameIn" type="text" maxlength="24" placeholder="' + T.ph + '" value="' + esc(dhunMyName()) + '" autocomplete="name" enterkeyhint="done"></div><div class="setNote" data-notr>' + T.nt + '</div></div><h2 data-notr>App update</h2><div class="setCard"><button class="setRow" data-act="checkUpd"><span><b data-notr>' + T.cu + '</b><small data-notr>' + T.now + ': Dhun v' + DHUN_VER.name + ' \u00b7 ' + (window.DHUN_NATIVE ? "app" : "web") + '</small></span>' + chev + '</button></div>');
    if (!window.DHUN_NATIVE) { const uc = view.querySelector('[data-act="checkUpd"]'); if (uc) { const card = uc.closest("div.setCard"); const h2 = card && card.previousElementSibling; if (h2 && h2.tagName === "H2") h2.remove(); if (card) card.remove(); } } // v2.1: website pe Check for Update nahi
{ const tag = view.querySelector(".verTag"); if (tag) tag.textContent = "v" + DHUN_VER.name + " \u00b7 " + (window.DHUN_NATIVE ? "app" : "web"); }
    const inp = view.querySelector("#myNameIn");
    if (inp) inp.addEventListener("change", () => { store.set("myNameEdited", true); store.set("myName", inp.value.trim().slice(0, 24)); toast(T.sv); rerender(); });
  };
})();
async function nativeCode() { // installed versionCode (native truth — stale JS cache ko ignore karta hai)
  try { const nv = await window.DhunNative.update.version(); return (nv && nv.versionCode) || 0; } catch (e) { return 0; }
}
async function checkUpdatesUI(small) {
  try {
    const v = await api("/api/app-version");
    if (small) small.textContent = "Abhi: Dhun v" + DHUN_VER.name;
    if (!v || !v.versionCode) return toast("Update check nahi hua — thodi der baad try karo");
    const cur = Math.max(DHUN_VER.code, await nativeCode()); // update ke baad popup na aaye: native installed version bhi dekho
    if (v.versionCode <= cur) { store.set("updSeen", v.versionCode); return toast("Aap latest version pe ho ✅"); }
    showUpdOv(v);
  } catch (e) { if (small) small.textContent = "Abhi: Dhun v" + DHUN_VER.name; toast("Update check nahi hua — thodi der baad try karo"); }
}
function showUpdOv(v) {
  const mb = (v.size || v.bytes) ? " · " + (Math.round((v.size || v.bytes) / 1048576 * 10) / 10) + " MB" : "";
  const ov = document.createElement("div"); ov.id = "updOv";
  ov.innerHTML = '<div class="updCard"><img src="/icon-192.png?v=62" alt=""><b>Dhun ' + esc(String(v.versionName || v.versionCode)) + ' ready hai 🎉</b><small data-notr>' + esc(String(v.notes || "").slice(0, 200)) + mb + '</small><div class="updBar"><i></i></div><button class="updGo" data-notr>Update karo</button><button class="updLater" data-notr>Baad me</button></div>';
  document.body.appendChild(ov); requestAnimationFrame(() => ov.classList.add("show"));
  const bye = () => { ov.classList.remove("show"); setTimeout(() => ov.remove(), 350); };
  ov.querySelector(".updLater").onclick = bye;
  ov.querySelector(".updGo").onclick = () => updGo(v, ov, bye);
}
async function updGo(v, ov, bye) { // app: APK app ke andar hi download (% ke saath) -> system installer; web: seedha link
  const btn = ov.querySelector(".updGo"), fill = ov.querySelector(".updBar i"), sm = ov.querySelector(".updCard small");
  const url = (window.DHUN_API || location.origin) + "/dhun.apk";
  const U = window.DhunNative && window.DhunNative.update;
  if (!window.DHUN_NATIVE || !U) { window.open(url, "_blank"); bye(); return; }
  // v2.0.1: pehle "Install unknown apps" permission — app khud maangta hai, allow karke wapas aate hi update khud chalta hai
  const ok = await U.canInstall().then(r => !!(r && r.allowed)).catch(() => true);
  if (!ok) {
    if (sm) sm.textContent = "Update install karne ke liye Dhun ko \"Install unknown apps\" permission chahiye. Allow karke wapas aao, update khud shuru ho jayega.";
    btn.textContent = "Permission do";
    btn.onclick = () => {
      const back = async () => { if (document.visibilityState !== "visible") return; document.removeEventListener("visibilitychange", back);
        const ok2 = await U.canInstall().then(r => !!(r && r.allowed)).catch(() => false);
        btn.onclick = () => updGo(v, ov, bye);
        if (ok2) updGo(v, ov, bye); else { btn.textContent = "Permission do"; toast("Permission abhi bhi off hai — Dhun ke liye Allow karo"); btn.onclick = () => updGo(v, ov, bye); } };
      document.addEventListener("visibilitychange", back);
      U.openSettings().catch(() => {});
    };
    return;
  }
  btn.onclick = () => updGo(v, ov, bye);
  btn.disabled = true; btn.textContent = "Download ho raha hai… 0%";
  try {
    const path = await U.download(url, pct => { btn.textContent = "Download ho raha hai… " + pct + "%"; if (fill) fill.style.width = pct + "%"; });
    btn.textContent = "Install ho raha hai…"; store.set("updSeen", v.versionCode);
    await U.install(path);
    btn.disabled = false; btn.textContent = "Update karo"; bye(); toast("Install karne ke liye allow karo ✅");
  } catch (err) {
    btn.disabled = false; btn.textContent = "Update karo";
    const code = String((err && (err.code || err.message)) || "") + " " + String((err && err.message) || "");
    if (/NOT_ALLOWED/.test(code)) { toast("Pehle Install unknown apps allow karo, phir Update karo"); U.openSettings().catch(() => {}); }
    else if (/NOT_NEWER/.test(code)) { store.set("updSeen", v.versionCode); bye(); toast("Ye version pehle se installed hai ✅"); }
    else if (/download|timeout|Unable to resolve|BAD_URL/i.test(code) && !/BAD_FILE|BAD_SIGNATURE|install/i.test(code)) toast("Download nahi hua — internet check karke dobara try karo");
    else { toast("App ke andar install nahi hua (" + code.trim().slice(0, 60) + ") — browser se install khul raha hai"); setTimeout(() => window.open(url, "_blank"), 1200); }
  }
}
if (window.DHUN_NATIVE) { // v2.0.1: pehli baar app khulte hi notification permission maango (Android 13+) — playback/notification ke liye
  setTimeout(async () => { try { if (store.get("notifAsked")) return; const ex = window.DhunNative && window.DhunNative.extras; if (!ex) return;
    const r = await ex.notifyPerm(false).catch(() => null); if (!r || r.granted) { store.set("notifAsked", 1); return; }
    store.set("notifAsked", 1); await ex.notifyPerm(true).catch(() => {}); } catch (e) {} }, 3500);
}
if (window.DHUN_NATIVE) { // app khulte hi din me 1 baar auto-check (naya version ho to popup, "Baad me" wala version fir nahi dikhata)
  setTimeout(async () => {
    try { if (Date.now() - (store.get("updAutoAt") || 0) < 86400e3) return; store.set("updAutoAt", Date.now());
      const v = await api("/api/app-version"); if (!v || !v.versionCode) return;
      if (v.versionCode > Math.max(DHUN_VER.code, await nativeCode()) && store.get("updSeen") !== v.versionCode) showUpdOv(v);
    } catch (e) {}
  }, 9000);
}

// ===== v2.1: "Songs for <naam>" — taste-based personal mix tile (home top, iPhone pe bhi) =====
function fyName() { try { return (store.get("myName") || "").trim().slice(0, 20) || "Guest"; } catch (e) { return "Guest"; } }
async function fyBuild(force) { // taste: recently played + liked + downloads ke artists -> unke gaane ka mix
  const cached = store.get("fyMix");
  if (!force && cached && cached.at && Date.now() - cached.at < 3600e3 && (cached.songs || []).length >= 10 && cached.name === fyName()) return cached;
  const freq = new Map();
  const bump = t => { if (!t || !t.artist) return; const a = String(t.artist).split(/,\s*/)[0].trim(); if (a && a.length < 48) freq.set(a, (freq.get(a) || 0) + 1); };
  (recent || []).forEach(t => bump(t));
  (liked || []).forEach(t => bump(t));
  Object.values(dlIdx || {}).forEach(t => bump(t));
  const arts = [...freq.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4).map(x => x[0]);
  const pool = [];
  for (const a of (arts.length ? arts : ["Arijit Singh", "Shreya Ghoshal", "Pritam"])) {
    try { const r = await api("/api/search?q=" + encodeURIComponent(a)); pool.push(...((r && (r.results || r.songs || r.items)) || []).slice(0, 8)); } catch (e) {}
  }
  const seen = new Set(), songs = [];
  for (const t of pool) { if (!t || !t.id) continue; const k = (typeof songKey === "function" ? songKey(t) : t.id); if (seen.has(k) || seen.has(t.id)) continue; seen.add(k); seen.add(t.id); songs.push(t); }
  if (!songs.length) return cached || null;
  const mix = { at: Date.now(), name: fyName(), songs: songs.slice(0, 40) };
  store.set("fyMix", mix);
  return mix;
}
// ===== v2.1.2: "Made for You" — Apple Music jaise mix tiles (Favourites / New Music / Chill / Get Up!) =====
function mfyList() { return [
  { k: "fav", t: "Favourites", g: "linear-gradient(150deg,#ff5f6d 0%,#c2185b 45%,#4a148c 100%)", sub: "Aapke pasandida artists" },
  { k: "new", t: "New Music", g: "linear-gradient(150deg,#00c6ff 0%,#3a47d5 55%,#1a0b4b 100%)", sub: "Aapki bhasha ke naye gaane" },
  { k: "chill", t: "Chill", g: "linear-gradient(150deg,#43e97b 0%,#0f9b8e 50%,#0b3d4a 100%)", sub: "Aapke taste ka lofi" },
  { k: "getup", t: "Get Up!", g: "linear-gradient(150deg,#ffd200 0%,#f7971e 45%,#d4145a 100%)", sub: "Aapke taste ki party" },
]; }
function mfyHTML() {
  const nm = fyName(); const who = nm === "Guest" ? "You" : nm;
  return `<h2 class="mfyH">Made for ${esc(who)}</h2><div class="car mfyCar">${mfyList().map(m => `<button class="tile mfy" data-mfy="${m.k}" aria-label="${esc(m.t)} Mix"><div class="mfyArt" style="background:${m.g}"><span class="mfyT">${esc(m.t)}<br>Mix</span><i class="mfyPlay"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></i></div><div class="t1">${esc(m.t)} Mix</div><div class="t2">${esc(m.sub)}</div></button>`).join("")}</div>`;
}
function mfyTaste() { // user ke top artists + bhasha: sunne ki history, phir onboarding picks
  try { const p = fyProfile(); const arts = [...(p.artists || [])], langs = [...(p.langs || [])];
    if (onbPick) { (onbPick.artists || []).forEach(a => { if (a && a.name && !arts.includes(a.name)) arts.push(a.name); }); (onbPick.langs || []).forEach(l => { if (!langs.includes(l)) langs.push(l); }); }
    const r = { artists: arts.slice(0, 3), langs: langs.slice(0, 2) }; return r.artists.length || r.langs.length ? r : null;
  } catch (e) { return null; } }
async function mfyBuild(k) {
  if (k === "fav") return fyBuild(false);
  const ck = "mfy_" + k, c = store.get(ck);

  const url = k === "new" ? "/api/chart?l=trending" : k === "chill" ? "/api/mood?m=lofi" : "/api/mood?m=party";
  // v2.0.0: Chill / Get Up! har user ke taste (unke artists + bhasha) se — baaki mood gaane peeche
  const tp = mfyTaste(), sig = tp ? JSON.stringify(tp) : "";
  if (c && c.at && c.sig === sig && Date.now() - c.at < 3 * 3600e3 && (c.songs || []).length >= 10) return c;
  const qs = !tp ? [] : k === "new" ? [...tp.langs.map(l => "latest " + onbLangName(l) + " songs"), ...tp.artists.slice(0, 2).map(a => a + " new song")] : k === "chill"
    ? [...tp.artists.slice(0, 2).map(a => a + " lofi"), ...tp.artists.slice(0, 2).map(a => a + " unplugged"), ...tp.langs.map(l => onbLangName(l) + " lofi songs")]
    : [...tp.artists.slice(0, 2).map(a => a + " party songs"), ...tp.langs.map(l => onbLangName(l) + " party songs"), ...tp.langs.map(l => onbLangName(l) + " dance hits")];
  const lists = await Promise.all([api(url).then(d => (d && d.items) || []).catch(() => []), ...qs.map(q => api("/api/search?q=" + encodeURIComponent(q)).then(r => ((r && (r.results || r.songs || r.items)) || []).slice(0, 10)).catch(() => []))]);
  const mine = lists.slice(1), base = lists[0], seen = new Set(), songs = [];
  const add = t => { if (!t || !t.id) return; const kk = typeof songKey === "function" ? songKey(t) : t.id; if (seen.has(kk) || seen.has(t.id)) return; seen.add(kk); seen.add(t.id); songs.push(t); };
  for (let i = 0; i < 10; i++) for (const L of mine) add(L[i]);
  base.forEach(add);
  if (!songs.length) return c || null;
  const mix = { at: Date.now(), sig, songs: songs.slice(0, 40) }; store.set(ck, mix); return mix;
}
let mfyBusy = false;
document.addEventListener("click", async e => {
  const b = e.target.closest("[data-mfy]"); if (!b) return;
  e.preventDefault(); e.stopPropagation();
  if (mfyBusy) return; mfyBusy = true;
  const L = mfyList(); const m = L.find(x => x.k === b.dataset.mfy) || L[0];
  b.classList.add("busy");
  try { const mix = await mfyBuild(m.k); if (!mix || !(mix.songs || []).length) { toast("Abhi mix nahi ban paya — thodi der me try karo"); return; }
    playList(shuffled(mix.songs), 0); toast("🎵 " + m.t + " Mix — " + mix.songs.length + " gaane");
  } catch (err) { toast("Mix nahi ban paya — internet check karo"); }
  finally { mfyBusy = false; b.classList.remove("busy"); }
}, true);
let fyBusy = false; // v2.1.2: declare nahi tha -> "Songs for" tile tap pe crash
document.addEventListener("click", async e => { // For You tile -> mix banao (ya cached) -> shuffle chalao
  const b = e.target.closest("[data-act=fyPlay]"); if (!b) return;
  e.preventDefault(); e.stopPropagation();
  if (fyBusy) return; fyBusy = true;
  toast("Aapke taste ka mix bana raha hoon…");
  try { const mix = await fyBuild(false); if (!mix || !mix.songs.length) { toast("Abhi mix nahi ban paya — thodi der me try karo"); return; }
    playList(shuffled(mix.songs), 0);
    toast("🎵 Songs for " + mix.name + " — " + mix.songs.length + " gaane, shuffle pe");
  } catch (err) { toast("Mix nahi ban paya — internet check karo"); }
  finally { fyBusy = false; }
}, true);

// ===== v2.1: system BACK button ka app-side hissa (native.js se call hota hai) =====
window.__dhunBack = function () {
  try {
    const ae = document.activeElement;
    if (ae && (ae.tagName === "INPUT" || ae.tagName === "TEXTAREA")) { ae.blur(); return true; }
    if (sheet && !sheet.classList.contains("hidden")) { closeSheet(); return true; }
    if (window.__v22 && window.__v22.lyrOpen) { window.__v22.lyrToggle(); return true; }
    if (typeof subView !== "undefined" && subView) { const bk = view.querySelector('[data-act="back"]'); if (bk) { bk.click(); return true; } }
    if (typeof curTab !== "undefined" && curTab && curTab !== "home") { const tb = document.querySelector('[data-tab="home"]'); if (tb) { tb.click(); return true; } }
  } catch (e) {}
  return false; // false = kuch khula nahi -> native app minimize
};

// ===== v2.1: YouTube gaane background me — app minimize hote hi usi gaane ki JioSaavn copy pe seamless switch =====
document.addEventListener("visibilitychange", () => {
  try {
    if (document.hidden === false || typeof mode === "undefined" || mode !== "yt" || !P.playing()) return;
    const t = queue && queue[qi]; if (!t || t.src === "saavn") return;
    const sid = t.sid || t.id; if (!sid) return;
    const pos = P.time() || 0;
    api("/api/song?id=" + encodeURIComponent(sid)).then(d => {
      if (!document.hidden || mode !== "yt" || !(d && d.track && d.track.url)) return;
      // v2.1.1: sirf pakka match switch karo — JioSaavn pe wo gaana hi ho tab (warna YT wala background me pause hi sahi)
      const norm = x => String(x || "").toLowerCase().replace(/\s*[\(\[].*?[\)\]]/g, " ").replace(/\b(feat\.?|ft\.?)\b.*$/i, " ").replace(/[^\p{L}\p{N} ]/gu, " ").replace(/\s+/g, " ").trim();
      const tt = norm(t.title), ta = norm(String(t.artist || "").split(/,\s*/)[0]);
      const nt = norm(d.track.title), na = norm(String(d.track.artist || "").split(/,\s*/)[0]);
      const tOk = nt && tt && (nt === tt || nt.includes(tt) || tt.includes(nt));
      const aOk = !ta || !na || na === ta || na.includes(ta) || ta.includes(na);
      if (!tOk || !aOk) return;
      const my = ++loadToken;
      playUrl({ ...t, tg: false }, withQ(d.track.url, curQ()), my, true, pos, 0);
      status("Background me gaana chalu raha (JioSaavn copy) 🎧");
    }).catch(() => {});
  } catch (e) {}
});

// v2.1.1: native installed version = sach — DHUN_VER stale ho to bhi popup/install kabhi galat version pe nahi chalenge
if (window.DHUN_NATIVE && window.DhunNative && window.DhunNative.update) {
  (async () => { try { const nv = await window.DhunNative.update.version(); if (nv && nv.versionCode && nv.versionCode > DHUN_VER.code) { DHUN_VER.code = nv.versionCode; DHUN_VER.name = nv.versionName || DHUN_VER.name; const sm = document.querySelector('[data-act=checkUpd] small'); if (sm) sm.textContent = "Abhi: Dhun v" + DHUN_VER.name; } } catch (e) {} })();
}
document.addEventListener("click", e => { // Check for Update -> /api/app-version -> app: in-app download+install | web: direct link
  const b = e.target.closest("[data-act=checkUpd]"); if (!b) return;
  e.preventDefault(); e.stopPropagation();
  const small = b.querySelector("small"); if (small) small.textContent = "Checking…";
  checkUpdatesUI(small);
}, true);
try { if (typeof curTab !== "undefined" && curTab === "home" && !festMeta() && document.querySelector("[data-greet]")) greetPaint(); } catch (e) {} // init pehle paint kar chuka ho to bhi naam turant dikhe

// ===== v2.0.0: Smart Shuffle (Spotify jaisa) — Shuffle button: Off → Shuffle → ✨ Smart Shuffle → Off. Smart me har 3 gaano ke baad ek milta-julta naya gaana =====
let smartShuf = !!store.get("smartShuf", false), smartBusy = false;
function smartSync() { const b = $("#npShuffle"); if (b) { b.classList.toggle("smart", smartShuf && shuffle); b.setAttribute("aria-label", smartShuf && shuffle ? "Smart Shuffle" : "Shuffle"); } }
async function smartFill() {
  if (smartBusy || !smartShuf || !shuffle) return; smartBusy = true;
  try {
    const have = new Set(queue.map(t => songKey(t))), ids = new Set(queue.map(t => t && t.id));
    const seeds = [queue[qi], ...queue.slice(qi + 1).filter(t => t && !t.smart)].filter(t => t && t.id && (!t.src || t.src === "saavn")).slice(0, 3);
    const lists = await Promise.all(seeds.map(t => api("/api/radio?src=saavn&long=1&v=" + encodeURIComponent(t.sid || t.id) + "&artist=" + encodeURIComponent(String(t.artist || "").split(",")[0]) + "&title=" + encodeURIComponent(t.title || "")).then(d => (d && d.items) || []).catch(() => [])));
    const pool = []; for (let i = 0; i < 30; i++) for (const L of lists) { const t = L[i]; if (t && t.id && !ids.has(t.id) && !have.has(songKey(t))) { ids.add(t.id); have.add(songKey(t)); pool.push(t); } }
    const recs = smartPick(pool, queue[qi], 12).map(t => ({ ...t, smart: true })); // v2.0.0: relevance score se chune hue, bekar gaane filter
    if (!recs.length || !smartShuf || !shuffle) return;
    const head = queue.slice(0, qi + 1), rest = queue.slice(qi + 1).filter(t => !t.smart), out = [];
    let r = 0; rest.forEach((t, k) => { out.push(t); if ((k + 1) % 3 === 0 && r < recs.length) out.push(recs[r++]); });
    while (r < recs.length && out.length < 3) out.push(recs[r++]); // chhoti queue me bhi kuch naye
    if (!rest.length) recs.slice(r, r + 6).forEach(t => out.push(t));
    queue = head.concat(out); saveQ(); try { renderQueue(); } catch (e) {}
  } finally { smartBusy = false; }
}
function smartClear() { const head = queue.slice(0, qi + 1), rest = queue.slice(qi + 1).filter(t => !t.smart); queue = head.concat(rest); saveQ(); try { renderQueue(); } catch (e) {} }
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest("#npShuffle"); if (!b) return;
  try { if (typeof jamOn === "function" && jamOn()) return; } catch (x) {}
  if (!shuffle) { smartShuf = false; store.set("smartShuf", false); setTimeout(smartSync, 0); return; } // Off → Shuffle: purana handler
  e.stopImmediatePropagation(); e.preventDefault();
  if (!smartShuf) { smartShuf = true; store.set("smartShuf", true); smartSync(); toast("✨ Smart Shuffle — beech me aapke taste ke naye gaane"); smartFill(); }
  else { smartShuf = false; store.set("smartShuf", false); shuffle = false; smartClear(); syncModes(); smartSync(); toast("Shuffle off"); }
}, true);
{ const rawPLx = playList; playList = function (list, i) { // v2.0.0: Explicit off -> explicit gaane queue me bhi nahi
  try { if (cfg.explicit === false && Array.isArray(list) && list.some(t => t && t.ex === 1)) { const cur = list[i || 0]; const f = list.filter(t => !(t && t.ex === 1)); if (!f.length) { toast("Ye sab explicit gaane hain — Settings me Explicit on karo"); return; } i = cur && cur.ex !== 1 ? f.indexOf(cur) : 0; list = f; } } catch (e) {}
  return rawPLx.call(this, list, i); }; }
{ const rawPL = playList; playList = function () { const r = rawPL.apply(this, arguments); if (smartShuf && shuffle) setTimeout(smartFill, 400); return r; }; }
setTimeout(smartSync, 500);
setInterval(() => { try { if (smartShuf && shuffle && !smartBusy && queue.length && !queue.slice(qi + 1).some(t => t && t.smart)) smartFill(); } catch (e) {} }, 20000); // queue khatam hone lage to aur naye
try { Object.defineProperty(window, "__dhunMixing", { get: () => !!(mixFade || mixBusy) }); window.__dhunSyncQ = () => { try { syncQ(); } catch (e) {} }; window.__dhunHome = () => { try { if (curTab === "home" && !subView) renderHome(); } catch (e) {} }; } catch (e) {} // v2.0.0: neeche wale (bahar ke) animation blocks ke liye bridge

// ================= v2.0.0: Android Auto · crash report · playlist/bol search · pin artist · karaoke · notifications · smart shuffle fix =================
// ---------- Smart Shuffle fix: "bekar gaane" band — relevance score (artist/language/mood/liked/history),
// recently-played aur baar-baar skip hue gaane peeche, ek hi artist ki bheed nahi, thodi variety phir bhi. ----------
// SMART-BEGIN (pure scoring — test harness isi block ko uthata hai)
const SMART_MOODS = { romantic: /romantic|love|ishq|pyaar|pyar|mohabbat|dil se|tum hi|sanam|jaan/i, sad: /sad|dard|bewafa|judai|tanhai|rona|aansu|heartbreak|alone/i, party: /party|dance|dj |club|nach|bhangra|garba|dandiya/i, bhakti: /bhajan|bhakti|aarti|mantra|shiv|krishna|ram |hanuman|devotional|qawwali|sufi/i, lofi: /lo-?fi|chill|slowed|reverb|acoustic|unplugged/i, workout: /workout|gym|motivation|power|beast|run/i, old: /old|classic|retro|90s|80s|70s|golden|evergreen/i };
const smartArtists = t => String((t && t.artist) || "").split(/,|&| x | feat\.? | ft\.? /i).map(x => x.trim().toLowerCase()).filter(Boolean);
const smartMood = t => { const s = ((t && t.title) || "") + " " + ((t && t.album) || ""); for (const k in SMART_MOODS) if (SMART_MOODS[k].test(s)) return k; return ""; };
function smartScore(t, ctx, idx) {
  if (!t || !t.id) return -999;
  let s = 0;
  const arts = smartArtists(t);
  if (ctx.seedArts && arts.some(a => ctx.seedArts.includes(a))) s += 34; // seed artist ke gaane
  if (ctx.followedArts && arts.some(a => ctx.followedArts.includes(a))) s += 22;
  if (ctx.likedIds && ctx.likedIds.has(t.id)) s += 26;
  const h = ctx.histMap && ctx.histMap.get(t.id);
  if (h) s += Math.min(20, (h.n || 0) * 4); // jo khud baar-baar sunta hai
  if (ctx.seedLang && t.lang && t.lang === ctx.seedLang) s += 16;
  else if (ctx.topLangs && t.lang && ctx.topLangs.includes(t.lang)) s += 8;
  else if (ctx.seedLang && t.lang && t.lang !== ctx.seedLang) s -= 14; // alag bhasha ka random gaana = bekar
  const m = smartMood(t);
  if (ctx.seedMood && m === ctx.seedMood) s += 14;
  else if (ctx.seedMood && m && m !== ctx.seedMood) s -= 8;
  if (ctx.seedAlbum && t.album && t.album === ctx.seedAlbum) s += 10;
  if (/lo-?fi|slowed|reverb|sped up|8d|instrumental|karaoke/i.test(t.title || "") && !(ctx.seed && /lo-?fi|slowed|reverb|sped up|8d/i.test(ctx.seed.title || ""))) s -= 16; // copy-version junk
  if (ctx.recentRank && ctx.recentRank.has(t.id)) s -= Math.max(6, 30 - ctx.recentRank.get(t.id) * 2); // abhi suna hai, phir nahi
  const sk = ctx.skipMap && ctx.skipMap[t.id];
  if (sk) s -= Math.min(45, sk * 18); // baar-baar skip = pasand nahi
  if (typeof idx === "number") s += Math.max(0, 10 - idx * 0.35); // catalog order ~ popularity
  return s;
}
function smartOrderPure(list, ctx, rnd) {
  const R = rnd || Math.random;
  const pool = (list || []).map((t, i) => ({ t, i, s: smartScore(t, ctx, i) + R() * 26 })); // jitter = variety, score = relevance
  pool.sort((a, b) => b.s - a.s);
  const out = [];
  while (pool.length) { // greedy: sabse relevant jo pichhle artist se alag ho (ek hi artist ki bheed nahi)
    const last = out.length ? smartArtists(out[out.length - 1].t)[0] : null;
    let k = pool.findIndex(x => !last || smartArtists(x.t)[0] !== last);
    if (k < 0) k = 0;
    out.push(pool.splice(k, 1)[0]);
  }
  return out.map(x => x.t);
}
function smartPickPure(recs, ctx, n) { // radio/smart-fill ke naye gaane: sirf relevant, junk filter
  const seen = new Set(), perArt = {}, out = [];
  const scored = (recs || []).map((t, i) => ({ t, i, s: smartScore(t, ctx, i) })).sort((a, b) => b.s - a.s);
  for (const x of scored) {
    if (out.length >= (n || 12)) break;
    if (x.s < 2 && out.length >= 4) continue; // relevance nahi to mat ghusao
    const a = smartArtists(x.t)[0] || "?";
    if ((perArt[a] || 0) >= 2) continue;
    if (seen.has(x.t.id)) continue;
    seen.add(x.t.id); perArt[a] = (perArt[a] || 0) + 1; out.push(x.t);
  }
  return out;
}
// SMART-END
function smartCtx(seed) {
  const histMap = new Map((hist.songs || []).map(s => [s.id, s]));
  const lg = {}; for (const s of hist.songs || []) if (s.lang) lg[s.lang] = (lg[s.lang] || 0) + (s.n || 0);
  return {
    seed: seed || null,
    seedArts: seed ? smartArtists(seed) : [],
    seedLang: (seed && seed.lang) || "",
    seedMood: seed ? smartMood(seed) : "",
    seedAlbum: (seed && seed.album) || "",
    followedArts: (typeof follows !== "undefined" ? follows : []).map(a => String(a.name || "").toLowerCase()),
    likedIds: new Set(liked.map(t => t.id)),
    histMap,
    topLangs: Object.entries(lg).sort((a, b) => b[1] - a[1]).slice(0, 2).map(x => x[0]),
    recentRank: new Map(recent.slice(0, 15).map((t, i) => [t.id, i])),
    skipMap: store.get("skips", {}),
  };
}
function smartOrder(list, seed) { try { return smartOrderPure(list, smartCtx(seed || queue[qi])); } catch (e) { return shuffled(list); } }
function smartPick(recs, seed, n) { try { return smartPickPure(recs, smartCtx(seed || queue[qi]), n); } catch (e) { return (recs || []).slice(0, n || 12); } }
{ // skip seekho: 20s se pehle next dabाया = gaana pasand nahi aaya
  const rawNextSmart = next;
  next = function (auto) {
    try {
      const t = queue[qi];
      if (!auto && t && P.playing() && P.time() > 1 && P.time() < 20 && !(typeof jamOn === "function" && jamOn())) {
        const sk = store.get("skips", {}); sk[t.id] = Math.min(9, (sk[t.id] || 0) + 1);
        const ks = Object.keys(sk); if (ks.length > 400) ks.slice(0, ks.length - 400).forEach(k => delete sk[k]);
        store.set("skips", sk);
      }
    } catch (e) {}
    return rawNextSmart(auto);
  };
}
window.__dhunSmart = { score: (t, seed, i) => smartScore(t, smartCtx(seed), i), order: smartOrder, pick: smartPick };

// ---------- Crash report: error -> /api/crash -> bot admin (dedupe + cap, offline queue, loop nahi) ----------
const crashSent = new Set(); let crashCount = 0;
function crashSend(item) {
  try {
    if (!item || !item.msg || crashCount >= 3) return;
    const key = String(item.msg).slice(0, 120);
    if (crashSent.has(key)) return; crashSent.add(key); crashCount++;
    const body = {
      msg: String(item.msg).slice(0, 300), stack: String(item.stack || "").slice(0, 1400),
      ver: (typeof DHUN_VER !== "undefined" ? DHUN_VER.name : "2.0.0"), code: (typeof DHUN_VER !== "undefined" ? DHUN_VER.code : 0),
      pf: window.DHUN_NATIVE ? "android-app" : "web " + String(navigator.userAgent || "").slice(0, 60),
      screen: curTab + (subView ? "/" + String(subView).slice(0, 40) : ""),
    };
    const send = () => fetch("/api/crash", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body), keepalive: true })
      .then(r => { if (!r.ok) throw 0; }).catch(() => { const q = store.get("crashQ", []); if ((item.tries || 0) < 1 && q.length < 5) { q.push({ ...item, tries: (item.tries || 0) + 1 }); store.set("crashQ", q); } });
    if (navigator.onLine === false) { const q = store.get("crashQ", []); if (q.length < 5) { q.push(item); store.set("crashQ", q); } return; }
    send();
  } catch (e) {}
}
window.addEventListener("error", e => { try { if (e && e.message && !/crash/i.test(e.message)) crashSend({ msg: e.message, stack: (e.error && e.error.stack) || (e.filename + ":" + e.lineno) }); } catch (x) {} });
window.addEventListener("unhandledrejection", e => { try { const r = e && e.reason; crashSend({ msg: "Unhandled: " + String((r && r.message) || r || "").slice(0, 200), stack: (r && r.stack) || "" }); } catch (x) {} });
setTimeout(() => { try { const q = store.get("crashQ", []); if (q.length && navigator.onLine !== false) { store.set("crashQ", []); q.slice(0, 3).forEach(crashSend); } } catch (e) {} }, 6000);

// ---------- Search: playlists (apni + catalog) aur bol (lyrics) se gaana ----------
let srchExtra = { q: "", pls: [], lyr: [] };
{ const rawDoSearchX = doSearch;
  doSearch = function (text, kind) {
    const q = (text || "").trim();
    const r = rawDoSearchX(text, kind);
    if (q && (kind || searchState.kind) !== "videos") {
      if (srchExtra.q !== q) srchExtra = { q, pls: [], lyr: [] };
      api("/api/playlists?q=" + encodeURIComponent(q)).then(d => { if (srchExtra.q === q) { srchExtra.pls = (d && d.items) || []; if (curTab === "search" && !subView && searchState.q === q) renderSearchBody(); } }).catch(() => {});
      if (q.split(/\s+/).length >= 3) api("/api/lyrsearch?q=" + encodeURIComponent(q)).then(d => { if (srchExtra.q === q) { srchExtra.lyr = (d && d.items) || []; if (curTab === "search" && !subView && searchState.q === q) renderSearchBody(); } }).catch(() => {});
    }
    return r;
  };
}
// v88: user ko gaane ka naam yaad nahi, bol likhe -> wahi gaana normal Songs result me sabse upar aa jaye (koi alag "Bol se mila gaana" section nahi).
// Naam/artist wali search (jaise "Yo Yo Honey Singh") pe kuch merge nahi hota, normal results jaise the waise.
const srchFold = x => String(x || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/\(.*?\)|\[.*?\]/g, " ").replace(/[^a-z0-9\u0900-\u097f]+/g, " ").trim();
function srchLyrMerge() {
  const s = searchState;
  if (!s.q || s.typing || s.loading || s.error || s.kind !== "songs") return;
  if (srchExtra.q !== s.q || !srchExtra.lyr.length || s._lyrFor === s.items) return;
  const fq = srchFold(s.q), items = s.items || [];
  const nameHit = items.slice(0, 6).some(t => { const ft = srchFold(t.title), fa = srchFold(t.artist); return (ft && (ft.includes(fq) || (ft.length > 3 && fq.includes(ft) && ft.split(" ").length >= fq.split(" ").length - 1))) || (fa && fa.includes(fq)); });
  if (nameHit) { s._lyrFor = items; return; }
  const key = t => srchFold(t.title) + "|" + srchFold(String(t.artist || "").split(/,|&/)[0]);
  const hits = srchExtra.lyr.filter(t => !t.lyr || t.lyr.exact || (t.lyr.score || 0) >= 70).map(t => { const x = { ...t }; delete x.lyr; return x; });
  const seen = new Set(hits.map(t => t.id)), seenK = new Set(hits.map(key));
  const merged = hits.concat(items.filter(t => !seen.has(t.id) && !seenK.has(key(t))));
  s.items = merged; s._lyrFor = merged;
}
function srchExtraHTML(q) {
  let h = "";
  const ql = q.toLowerCase();
  const own = playlists.filter(p => p.name.toLowerCase().includes(ql) || (p.tracks || []).some(t => (t.title || "").toLowerCase().includes(ql))).slice(0, 6);
  const cat = srchExtra.q === q ? srchExtra.pls : [];
  if (own.length || cat.length) {
    h += `<h2 class="arH">Playlists</h2><div class="car arCar">`
      + own.map(p => `<button class="tile alTile" data-open="${esc(p.id)}">${plArtHTML(p)}<div class="t1">${esc(p.name)}</div><div class="t2">Meri playlist · ${p.tracks.length} gaane</div></button>`).join("")
      + cat.map(p => `<button class="tile alTile" data-svpl="${esc(p.id)}"><img loading="lazy" src="${esc(p.image || "/icon-192.png")}" onerror="this.onerror=null;this.src='/icon-192.png'" alt=""><div class="t1">${esc(p.title)}</div><div class="t2">${p.count ? p.count + " gaane" : "Playlist"}</div></button>`).join("")
      + `</div>`;
  }
  // v88: bol (lyrics) se mile gaane ab alag section me nahi — seedha Songs list me upar merge hote hain (srchLyrMerge)
  return h;
}
{ const rawRenderSearchX = renderSearch;
  renderSearch = function () {
    try { srchLyrMerge(); } catch (e) {}
    const r = rawRenderSearchX.apply(this, arguments);
    try {
      const s = searchState;
      if (curTab === "search" && !subView && s.q && !s.typing && s.kind === "songs") {
        const sb = $("#sbody"), seg = sb && sb.querySelector(".seg");
        if (seg && !sb.querySelector(".srchX")) {
          const html = srchExtraHTML(s.q);
          if (html) { const tmp = document.createElement("div"); tmp.className = "srchX"; tmp.innerHTML = html; seg.after(tmp); }
        }
      }
    } catch (e) {}
    return r;
  };
}

// ---------- Follow artist pin 📌: pinned hamesha upar (Following + Home), sync bhi hota hai ----------
const PIN_ICON = '<svg viewBox="0 0 24 24"><path d="M14 3l7 7-3 1-4 4v5l-2 2-2-6-6-2 2-2h5l4-4 1-3z" transform="rotate(8 12 12)"/></svg>';
const isPinned = id => follows.some(a => a.id === String(id) && a.pin);
function pinToggle(id) {
  const a = follows.find(x => x.id === String(id)); if (!a) return;
  a.pin = a.pin ? 0 : 1;
  follows.sort((x, y) => (y.pin || 0) - (x.pin || 0));
  store.set("follows", follows); followSync();
  toast(a.pin ? `📌 ${a.name} pin ho gaya — hamesha upar rahega` : `${a.name} unpin ho gaya`);
  carSyncSoon();
}
view.addEventListener("click", e => {
  const b = e.target.closest("[data-act=pin]");
  if (b) { e.preventDefault(); e.stopPropagation(); pinToggle(b.dataset.id); if (curTab === "library" && subView === "following") rerender(); else { b.classList.toggle("on", isPinned(b.dataset.id)); b.innerHTML = PIN_ICON + (isPinned(b.dataset.id) ? "Pinned" : "Pin"); } }
}, true);
{ const rawRenderHomePin = renderHome;
  renderHome = function () {
    const r = rawRenderHomePin.apply(this, arguments);
    try {
      if (curTab === "home" && !subView && !view.querySelector(".pinRow")) {
        const pinned = follows.filter(a => a.pin);
        if (pinned.length) {
          const h = `<h2 class="pinH">📌 Pinned Artists</h2><div class="car arCar pinRow">${pinned.map(a => `<button class="arTile" data-coll="ar:${esc(a.id)}"><span class="arPic">${a.image ? `<img loading="lazy" src="${esc(a.image)}" onerror="this.remove()">` : ""}${PERSON_ICON}</span><span class="t1">${esc(a.name)}</span></button>`).join("")}</div>`;
          const anchor = view.querySelector("[data-greet]") || view.querySelector("h1.hrow");
          if (anchor) anchor.insertAdjacentHTML("afterend", h);
        }
      }
    } catch (e) {}
    return r;
  };
}

// ---------- Karaoke 🎤: bade synced bol, current line highlight + progress, tap = seek, awaaz kam (vocal cut) ----------
let karaokeOn = false, karaokeFor = "", karaokeCur = -1, karaokeVocal = false, karaokeNodes = null, karaokeScrollAt = 0;
function karaokeEl() {
  let el = $("#karaoke");
  if (!el) {
    el = document.createElement("section"); el.id = "karaoke"; el.className = "hidden"; el.setAttribute("aria-hidden", "true");
    el.innerHTML = `<div class="krBg"></div><div class="krHead"><img class="krArt" alt=""><div class="krMeta"><b class="krTitle"></b><small class="krArtist"></small></div><button class="krX" aria-label="Karaoke band karo">✕</button></div>
      <div class="krBody"></div>
      <div class="krCtrls"><button class="krBtn" data-kr="prev" aria-label="Previous">${ICON.prev}</button><button class="krBtn krPlay" data-kr="play" aria-label="Play/Pause"></button><button class="krBtn" data-kr="next" aria-label="Next">${ICON.next}</button>
      <button class="krVocal" data-kr="vocal">🎙️ Awaaz kam</button></div>
      <div class="krNote"></div>`;
    document.body.appendChild(el);
    el.querySelector(".krX").onclick = () => karaokeToggle(false);
    el.addEventListener("click", e => {
      const b = e.target.closest("[data-kr]");
      if (b) { const k = b.dataset.kr; if (k === "prev") prev(); else if (k === "next") next(false); else if (k === "play") toggle(); else if (k === "vocal") karaokeVocalToggle(); karaokeTick(true); return; }
      const l = e.target.closest("[data-kli]");
      if (l) { const c = lyrCache.get(karaokeFor); const x = c && c.synced && c.synced[+l.dataset.kli]; if (x) { karaokeScrollAt = 0; P.seek(x.t); if (!P.playing()) P.play(); } }
    });
    el.querySelector(".krBody").addEventListener("touchmove", () => { karaokeScrollAt = Date.now(); }, { passive: true });
    el.querySelector(".krBody").addEventListener("wheel", () => { karaokeScrollAt = Date.now(); }, { passive: true });
  }
  return el;
}
function karaokeRender() {
  const el = karaokeEl(), t = queue[qi], body = el.querySelector(".krBody"), note = el.querySelector(".krNote");
  if (!t) { body.innerHTML = `<div class="krNone">Pehle koi gaana chalao 🎧</div>`; note.textContent = ""; return; }
  el.querySelector(".krTitle").textContent = t.title; el.querySelector(".krArtist").textContent = t.artist;
  const art = t.thumb || ytThumb(t.id); el.querySelector(".krArt").src = small(art);
  el.querySelector(".krBg").style.backgroundImage = `url("${small(art)}")`;
  const c = lyrCache.get(t.id) || {};
  if (c.loading || lyrFor !== t.id && !c.synced && !c.plain && !c.none) { body.innerHTML = `<div class="krNone"><div class="spin"></div>Bol la raha hoon…</div>`; note.textContent = ""; }
  else if (c.synced) { body.innerHTML = c.synced.map((l, i) => `<p data-kli="${i}"${l.x ? "" : ' class="gap"'}><span>${l.x ? esc(l.x) : "♪ ♪ ♪"}</span></p>`).join(""); note.textContent = "Line pe tap karo — gaana wahin se chalega"; }
  else if (c.plain) { body.innerHTML = String(c.plain).split(/\r?\n/).map(ln => `<p class="plain"><span>${esc(ln) || "♪"}</span></p>`).join(""); note.textContent = "Is gaane ke synced bol nahi mile — plain bol dikha rahe hain"; }
  else { body.innerHTML = `<div class="krNone">Is gaane ke bol nahi mile 😕<br><small>Dusra gaana try karo, karaoke wahin chalega</small></div>`; note.textContent = ""; }
  karaokeCur = -1; karaokeTick(true);
}
function karaokeTick(force) {
  if (!karaokeOn) return;
  const el = karaokeEl(), t = queue[qi];
  const pb = el.querySelector(".krPlay"); if (pb) pb.innerHTML = P.playing() ? ICON.pause : ICON.play;
  if (t && t.id !== karaokeFor) { karaokeFor = t.id; lyrLoad(t); karaokeRender(); return; }
  const c = lyrCache.get(karaokeFor); if (!c || !c.synced) { if (force && c && !c.loading && !el.querySelector(".krBody p")) karaokeRender(); return; }
  if (!el.querySelector(".krBody p[data-kli]")) { karaokeRender(); return; }
  const tm = (P.time() || 0) + 0.2; let i = -1;
  for (let j = 0; j < c.synced.length; j++) { if (c.synced[j].t <= tm) i = j; else break; }
  const body = el.querySelector(".krBody");
  if (i !== karaokeCur || force) {
    const old = body.querySelector("p.cur"); if (old) { old.classList.remove("cur"); old.style.removeProperty("--kp"); }
    karaokeCur = i;
    const cur = i >= 0 ? body.querySelector(`p[data-kli="${i}"]`) : null;
    if (cur) { cur.classList.add("cur"); if (Date.now() - karaokeScrollAt > 3000) body.scrollTo({ top: Math.max(0, cur.offsetTop - body.clientHeight / 2 + cur.clientHeight / 2), behavior: force ? "auto" : "smooth" }); }
  }
  const cur = body.querySelector("p.cur");
  if (cur && i >= 0) { const st = c.synced[i].t, en = (c.synced[i + 1] && c.synced[i + 1].t) || st + 5; cur.style.setProperty("--kp", Math.max(0, Math.min(1, (tm - st) / Math.max(0.5, en - st))) * 100 + "%"); }
}
function karaokeToggle(open) {
  karaokeOn = open === undefined ? !karaokeOn : !!open;
  const el = karaokeEl();
  el.classList.toggle("hidden", !karaokeOn); el.setAttribute("aria-hidden", String(!karaokeOn));
  document.body.classList.toggle("karaokeOn", karaokeOn);
  if (karaokeOn) { const t = queue[qi]; karaokeFor = t ? t.id : ""; if (t) lyrLoad(t); karaokeRender(); try { if (el.requestFullscreen && window.DHUN_NATIVE) el.requestFullscreen().catch(() => {}); } catch (e) {} }
  else { if (karaokeVocal) karaokeVocalToggle(true); try { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); } catch (e) {} }
}
function karaokeVocalToggle(forceOff) {
  const btn = karaokeEl().querySelector(".krVocal");
  const want = forceOff ? false : !karaokeVocal;
  if (want && mode === "yt") { toast("YouTube gaane pe awaaz kam nahi ho sakti"); return; }
  try {
    if (want) {
      if (!eqRoute() || !actx || !analyser) { toast("Is gaane pe awaaz kam nahi ho payi"); return; }
      // center-channel cut: L-R (beech wali awaaz kam, music side se bachta hai)
      const sp = actx.createChannelSplitter(2), mg = actx.createChannelMerger(2);
      const gL = actx.createGain(), gR = actx.createGain(), inv = actx.createGain(); inv.gain.value = -1;
      const wet = actx.createGain(); wet.gain.value = 0.9;
      sp.connect(gL, 0); sp.connect(gR, 1); gR.connect(inv); gL.connect(mg, 0, 0); inv.connect(mg, 0, 0); gL.connect(mg, 0, 1); inv.connect(mg, 0, 1);
      mg.connect(wet); wet.connect(actx.destination);
      analyser.disconnect(); analyser.connect(sp);
      karaokeNodes = { sp, mg, wet };
      karaokeVocal = true; toast("🎙️ Awaaz kam ho gayi — ab aap gao! (puri band nahi hoti)");
    } else {
      if (karaokeNodes && analyser && actx) { try { analyser.disconnect(); } catch (e) {} try { analyser.connect(actx.destination); } catch (e) {} try { karaokeNodes.wet.disconnect(); } catch (e) {} }
      karaokeNodes = null; karaokeVocal = false;
      if (!forceOff) toast("Awaaz wapas normal");
    }
  } catch (e) { karaokeVocal = false; karaokeNodes = null; try { if (analyser && actx) analyser.connect(actx.destination); } catch (x) {} toast("Awaaz kam nahi ho payi"); }
  if (btn) btn.classList.toggle("on", karaokeVocal);
}
setInterval(() => { if (karaokeOn) karaokeTick(); if (karaokeVocal && !eqRouted) { karaokeVocal = false; karaokeNodes = null; const b = document.querySelector(".krVocal"); if (b) b.classList.remove("on"); } }, 250);
{ // player me karaoke button (npBottom) + track sheet se bhi
  const nb = document.querySelector("#np .npBottom");
  if (nb && !$("#npKaraoke")) {
    const b = document.createElement("button"); b.id = "npKaraoke"; b.className = "icon small"; b.setAttribute("aria-label", "Karaoke"); b.innerHTML = MIC_ICON;
    nb.appendChild(b); b.onclick = () => { if (queue[qi]) karaokeToggle(true); else toast("Pehle koi gaana chalao"); };
  }
}
window.__dhunKaraoke = { open: () => karaokeToggle(true), close: () => karaokeToggle(false), get on() { return karaokeOn; } };

// ---------- Notifications (Swiggy/Zomato style): rich copy app ki bhasha me, cap + quiet hours, deep-link ----------
// Copy payload ban-te waqt hi appLang me hoti hai (native/web ko ready text jata hai) — bhasha badle to
// setLang -> window.__dhunNotifLang pending alarms ko unhi IDs par nayi bhasha me dobara schedule karta hai.
const extras = () => (window.DhunNative && window.DhunNative.extras) || null;
const NOTIF_COPY = { // v2.2.4: Swiggy/Zomato jaisi chatpati copy — rotate hoti hai, roz alag
  hinglish: [
    a => [`📞 ${a} ka missed call aaya hai`, `Utha lo, warna ye gaana kisi aur ke kaano me chala jayega 😏`, "🎧 Call utha lo"],
    a => [`👂 Kaan bhooke hain kya?`, `${a} ka garma-garam mix ready hai. Delivery time 0 min, delivery fee ₹0 🛵`, "▶️ Order karo"],
    a => [`💔 Dil ka data pack khatam?`, `${a} ke gaanon se recharge karo. Unlimited, bina ads, bina FUP 😌`, "⚡ Recharge karo"],
    a => [`🌶️ Aaj ka special: ${a} tadka`, `Chef ki recommendation. Thoda bass, upar se extra feel, garnish me goosebumps 🎶`, "🍽️ Taste karo"],
    a => [`🔌 Mood off hai? Hum on kar dete hain`, `${a} + aapke favourites = instant khushi. Side effect: bina baat gungunana 🎤`, "▶️ Mood on karo"],
    a => [`📰 Breaking: aapke kaan bore ho rahe hain`, `Sootron ke mutabik ${a} ka sirf ek gaana sab theek kar sakta hai 🤫`, "▶️ Sach me?"],
    a => [`☕ Chai + ${a} = perfect combo`, `Chai aap banao, playlist hum laga dete hain. Biscuit optional 🍪`, "▶️ Combo lagao"],
    a => [`🤐 Itni khamoshi achhi nahi`, `${a} pooch rahe hain "bhool gaye kya?" Ek gaana toh banta hai 🥺`, "▶️ Bas ek gaana"],
    a => [`🥶 Aapka mix thanda ho raha hai`, `${a} ke saath garam karke rakha tha. Jaldi aao, warna hum khud sun lenge 😤`, "🔥 Garam suno"],
    a => [`🕺 Weekend nahi hai? Toh kya hua`, `${a} ki beat pe thoda sa naach lo. Kisi ko nahi batayenge, promise 🤞`, "▶️ Naacho"],
  ],
  hi: [
    a => [`📞 ${a} की मिस्ड कॉल आई है`, `उठा लो, वरना ये गाना किसी और के कानों में चला जाएगा 😏`, "🎧 कॉल उठाओ"],
    a => [`👂 कान भूखे हैं क्या?`, `${a} का गरमा-गरम मिक्स तैयार है। डिलीवरी टाइम 0 मिनट, फ़ीस ₹0 🛵`, "▶️ ऑर्डर करो"],
    a => [`💔 दिल का डेटा पैक ख़त्म?`, `${a} के गानों से रिचार्ज करो। अनलिमिटेड, बिना ऐड 😌`, "⚡ रिचार्ज करो"],
    a => [`🌶️ आज का स्पेशल: ${a} तड़का`, `शेफ़ की सिफ़ारिश। थोड़ा बेस, ऊपर से एक्स्ट्रा फ़ील 🎶`, "🍽️ चखो"],
    a => [`🔌 मूड ऑफ़ है? हम ऑन कर देते हैं`, `${a} + आपके पसंदीदा = तुरंत ख़ुशी। साइड इफ़ेक्ट: बिना बात गुनगुनाना 🎤`, "▶️ मूड ऑन"],
    a => [`📰 ब्रेकिंग: आपके कान बोर हो रहे हैं`, `सूत्रों के मुताबिक़ ${a} का एक गाना सब ठीक कर सकता है 🤫`, "▶️ सच में?"],
    a => [`☕ चाय + ${a} = परफ़ेक्ट कॉम्बो`, `चाय आप बनाओ, प्लेलिस्ट हम लगा देते हैं। बिस्कुट ऑप्शनल 🍪`, "▶️ कॉम्बो लगाओ"],
    a => [`🤐 इतनी ख़ामोशी अच्छी नहीं`, `${a} पूछ रहे हैं "भूल गए क्या?" एक गाना तो बनता है 🥺`, "▶️ बस एक गाना"],
    a => [`🥶 आपका मिक्स ठंडा हो रहा है`, `${a} के साथ गरम करके रखा था। जल्दी आओ 😤`, "🔥 गरम सुनो"],
    a => [`🕺 वीकेंड नहीं है? तो क्या हुआ`, `${a} की बीट पर थोड़ा नाच लो, किसी को नहीं बताएँगे 🤞`, "▶️ नाचो"],
  ],
  en: [
    a => [`📞 Missed call from ${a}`, `Pick up, or this song goes to someone else's ears 😏`, "🎧 Pick up"],
    a => [`👂 Are your ears hungry?`, `A piping-hot ${a} mix is ready. Delivery in 0 min, delivery fee ₹0 🛵`, "▶️ Order now"],
    a => [`💔 Heart's data pack over?`, `Recharge with ${a}. Unlimited, no ads, no fair-usage limit 😌`, "⚡ Recharge"],
    a => [`🌶️ Today's special: ${a} tadka`, `Chef's pick. A little bass, extra feels, garnished with goosebumps 🎶`, "🍽️ Taste it"],
    a => [`🔌 Mood off? We'll switch it on`, `${a} + your favourites = instant happy. Side effect: random humming 🎤`, "▶️ Mood on"],
    a => [`📰 Breaking: your ears are bored`, `Sources say one ${a} song can fix everything 🤫`, "▶️ Really?"],
    a => [`☕ Chai + ${a} = perfect combo`, `You make the chai, we'll queue the playlist. Biscuits optional 🍪`, "▶️ Get the combo"],
    a => [`🤐 Too quiet in here`, `${a} is asking "forgot me?" One song, at least 🥺`, "▶️ Just one song"],
    a => [`🥶 Your mix is getting cold`, `We kept it warm with ${a}. Come quick, or we'll listen ourselves 😤`, "🔥 Play it hot"],
    a => [`🕺 Not the weekend? So what`, `Dance a little to ${a}. We won't tell anyone, promise 🤞`, "▶️ Dance"],
  ],
};
const NOTIF_STR = {
  hinglish: {
    contTitle: t => `💔 Adhoora gaana, adhoori kahani: “${t}”`, contBody: a => `${a} wahin ruke hain jahan aapne chhoda tha. Kahani poori karein? 🎧`, contAction: "▶️ Poora suno",
    yourArtist: "Aapke artist", newTitle: a => `🚨 ${a} ne naya gaana gira diya!`, newBody: t => `“${t}” abhi-abhi aaya hai. Dosto se pehle sunke bhaav khao 😎`,
    newBig: (t, a) => `🎵 “${t}”\n👤 ${a}\n\nGaram-garam release, abhi serve hua hai. Thanda hone se pehle suno 🔥`, newAction: "🔥 Sabse pehle suno",
    head: "Notifications 🔔", row: "Dhun notifications",
    onSmall: "On: naye gaane + daily mix ki khabar (din me 1-2 hi, raat ko band)", offSmall: "Off: koi notification nahi aayega",
    note: "Follow kiye artist ka naya gaana aate hi khabar milegi. Spam nahi — raat 10 se subah 8 tak chup.",
    permOff: "Notification permission band hai — phone settings se on karo", onToast: "🔔 Notifications on!",
    onWeb: "🔔 Notifications on! (tab khula rahe to khabar milegi)", browserBlocked: "Browser ne notification roka hai",
    browserNo: "Is browser me notifications nahi chalte", offToast: "Notifications band",
    chNew: "Naye gaane ⭐", chNewDesc: "Follow kiye artist ka naya gaana aate hi khabar",
    chMix: "Daily mix 🎧", chMixDesc: "Roz ka mix aur continue listening ki yaad",
  },
  hi: {
    contTitle: t => `💔 अधूरा गाना, अधूरी कहानी: “${t}”`, contBody: a => `${a} वहीं रुके हैं जहाँ आपने छोड़ा था। कहानी पूरी करें? 🎧`, contAction: "▶️ फिर सुनें",
    yourArtist: "आपके कलाकार", newTitle: a => `🚨 ${a} ने नया गाना गिरा दिया!`, newBody: t => `“${t}” अभी-अभी आया है। दोस्तों से पहले सुनो 😎`,
    newBig: (t, a) => `🎵 “${t}”\n👤 ${a}\n\nटैप करें और धुन पर तुरंत सुनें 🎧`, newAction: "▶️ अभी सुनें",
    head: "सूचनाएँ 🔔", row: "धुन सूचनाएँ",
    onSmall: "चालू: नए गाने + रोज़ के मिक्स की ख़बर (दिन में 1–2 ही, रात को बंद)", offSmall: "बंद: कोई सूचना नहीं आएगी",
    note: "फ़ॉलो किए कलाकार का नया गाना आते ही ख़बर मिलेगी। स्पैम नहीं — रात 10 से सुबह 8 तक चुप।",
    permOff: "सूचना की अनुमति बंद है — फ़ोन सेटिंग्स से चालू करें", onToast: "🔔 सूचनाएँ चालू!",
    onWeb: "🔔 सूचनाएँ चालू! (टैब खुला रहे तो ख़बर मिलेगी)", browserBlocked: "ब्राउज़र ने सूचना रोक दी है",
    browserNo: "इस ब्राउज़र में सूचनाएँ नहीं चलतीं", offToast: "सूचनाएँ बंद",
    chNew: "नए गाने ⭐", chNewDesc: "फ़ॉलो किए कलाकार का नया गाना आते ही ख़बर",
    chMix: "रोज़ का मिक्स 🎧", chMixDesc: "रोज़ का मिक्स और अधूरा गाना जारी रखने की याद",
  },
  en: {
    contTitle: t => `💔 Unfinished song, unfinished story: “${t}”`, contBody: a => `${a} is waiting right where you left off. Finish the story? 🎧`, contAction: "▶️ Resume",
    yourArtist: "your artist", newTitle: a => `🚨 ${a} just dropped a new song!`, newBody: t => `“${t}” is fresh out. Hear it before your friends do 😎`,
    newBig: (t, a) => `🎵 “${t}”\n👤 ${a}\n\nTap to listen instantly on Dhun 🎧`, newAction: "▶️ Listen now",
    head: "Notifications 🔔", row: "Dhun notifications",
    onSmall: "On: new songs + daily mix updates (just 1–2 a day, quiet at night)", offSmall: "Off: you won't get any notifications",
    note: "Get notified the moment an artist you follow drops a new song. No spam — quiet from 10 PM to 8 AM.",
    permOff: "Notification permission is off — turn it on in phone settings", onToast: "🔔 Notifications on!",
    onWeb: "🔔 Notifications on! (you'll get updates while the tab stays open)", browserBlocked: "The browser blocked notifications",
    browserNo: "Notifications don't work in this browser", offToast: "Notifications off",
    chNew: "New songs ⭐", chNewDesc: "A heads-up the moment an artist you follow drops a new song",
    chMix: "Daily mix 🎧", chMixDesc: "Your daily mix and continue-listening reminders",
  },
};
const notifStr = () => NOTIF_STR[appLang] || NOTIF_STR.en;
const notifChannelsPayload = () => { const L = notifStr(); return { newName: L.chNew, newDesc: L.chNewDesc, mixName: L.chMix, mixDesc: L.chMixDesc }; };
function notifChannels() { const ex = extras(); if (ex && ex.notifyChannels) ex.notifyChannels(notifChannelsPayload()).catch(() => {}); }
function notifArtist() {
  const pinned = follows.filter(a => a.pin); if (pinned.length) return pinned[0].name;
  if (follows.length) return follows[0].name;
  const t = liked[0] || recent[0]; return t ? String(t.artist || "Dhun").split(",")[0] : "Dhun";
}
function notifNextAt(hour, addDays) { const d = new Date(); d.setDate(d.getDate() + (addDays || 0)); d.setHours(hour, 5, 0, 0); if (d.getTime() <= Date.now() + 10 * 60e3) d.setDate(d.getDate() + 1); return d.getTime(); }
function notifPlan() {
  const ex = extras(); if (!ex || cfg.notify === false) return;
  const L = notifStr(), copy = NOTIF_COPY[appLang] || NOTIF_COPY.en;
  const day = Math.floor(Date.now() / 86400e3);
  const mk = (id, at, i) => { const c = copy[(day + i) % copy.length](notifArtist()); const cont = recent[0]; const deep = i === 0 && cont ? { type: "song", id: cont.id } : { type: "mix" }; const title = i === 0 && cont ? L.contTitle(cont.title) : c[0]; const body = i === 0 && cont ? L.contBody(cont.artist) : c[1]; const action = i === 0 && cont ? L.contAction : c[2]; return { id, at, title, body, big: body + "\n\nDhun — Feel Every Beat 🎵", image: (cont && cont.thumb) || "", action, deep, channel: "mix" }; };
  // v2.2.1: pehle sirf 2 alarm the (app na khole to notification band) — ab 7 din tak roz shaam + kal subah
  const items = [mk(9101, notifNextAt(19, 0), 0), mk(9102, notifNextAt(9, 1), 1)];
  for (let k = 1; k <= 6; k++) items.push(mk(9102 + k, notifNextAt(19, k), k + 1));
  ex.notifySchedule({ items, channels: notifChannelsPayload() }).catch(() => {});
  notifRelCfg();
}
function notifRelCfg() { // v2.2.1 Android: followed artists ka naya gaana — app band ho tab bhi (native WorkManager har ~4 ghante)
  const ex = extras(); if (!ex || !ex.notifyRelCfg) return;
  try {
    const L = notifStr();
    ex.notifyRelCfg({ off: cfg.notify === false || !follows.length, api: window.DHUN_API || location.origin, ids: follows.slice().sort((x, y) => (y.pin || 0) - (x.pin || 0)).slice(0, 60).map(a => String(a.id)),
      title: L.newTitle("{a}"), body: L.newBody("{t}"), big: L.newBig("{t}", "{a}"), action: L.newAction, yourArtist: L.yourArtist, channels: notifChannelsPayload() }).catch(() => {});
  } catch (e) {}
}
function notifNewRelease() { // followed/pinned artist ka naya gaana -> rich notification (din me max 2, raat 10–subah 8 band)
  try {
    if (cfg.notify === false) return;
    const ex = extras();
    if (ex && ex.notifyRelCfg) return; // Android: native worker dikhata hai (app band ho tab bhi), double na ho
    const webOK = !ex && "Notification" in window && Notification.permission === "granted";
    if (!ex && !webOK) return;
    const h = new Date().getHours(); if (h >= 22 || h < 8) return;
    const L = notifStr();
    const items = (relData && relData.items) || [];
    const seen = new Set(store.get("notifRelSeen", []));
    const today = dayKey(); const sent = store.get("notifRelDay", {});
    const fresh = items.filter(x => x.isNew && !seen.has(x.id)).sort((a, b) => (isPinned(b.aid) - isPinned(a.aid)));
    for (const x of fresh.slice(0, Math.max(0, 2 - (sent[today] || 0)))) {
      const artist = x.aname || x.artist || L.yourArtist;
      const payload = { id: 9200 + (parseInt(String(x.id).slice(-4), 10) || 0) % 500, title: L.newTitle(artist), body: L.newBody(x.title), big: L.newBig(x.title, x.aname || x.artist || ""), image: x.image || "", action: L.newAction, deep: { type: "album", id: x.id }, channel: "new", channels: notifChannelsPayload() };
      if (ex) ex.notifyShow(payload).catch(() => {});
      else { const n = new Notification(payload.title, { body: payload.body, icon: "/icon-192.png", image: payload.image || undefined, tag: "dhun-rel-" + x.id }); n.onclick = () => { try { window.focus(); } catch (e) {} deepOpen(payload.deep); n.close(); }; }
      seen.add(x.id); sent[today] = (sent[today] || 0) + 1;
    }
    fresh.forEach(x => seen.add(x.id));
    store.set("notifRelSeen", [...seen].slice(-200)); store.set("notifRelDay", sent);
  } catch (e) {}
}
setInterval(notifNewRelease, 10 * 60e3); setTimeout(notifNewRelease, 20000);
window.__dhunNotifLang = () => { try { notifChannels(); } catch (e) {} try { notifPlan(); } catch (e) {} };
window.__dhunNotif = { copy: NOTIF_COPY, str: NOTIF_STR };
function deepOpen(deep) {
  try {
    if (!deep || !deep.type) return;
    if (deep.type === "song" && deep.id) { const t = trackMap.get(deep.id) || recent.find(x => x.id === deep.id) || liked.find(x => x.id === deep.id); if (t) { playList([t], 0); setTimeout(openNP, 350); } else api("/api/song?id=" + encodeURIComponent(deep.id)).then(d => { if (d && d.track) { playList([d.track], 0); setTimeout(openNP, 350); } }).catch(() => {}); }
    else if (deep.type === "album" && deep.id) collOpen("al:" + deep.id);
    else if (deep.type === "artist" && deep.id) collOpen("ar:" + deep.id);
    else if (deep.type === "mix") { const pool = [...liked, ...recent].filter((t, i, a) => a.findIndex(x => x.id === t.id) === i); if (pool.length) { shuffle = true; syncModes(); playList(smartOrder(pool, pool[0]), 0); setTimeout(openNP, 350); } else go("home"); }
    else go("home");
  } catch (e) {}
}
{ const rawRenderLibraryX = renderLibrary;
  renderLibrary = function () {
    const r = rawRenderLibraryX.apply(this, arguments);
    try {
      if (subView === "settings" && !view.querySelector("[data-act=notifyTg]")) {
        const on = cfg.notify !== false, L = notifStr();
        const tmp = document.createElement("div");
        tmp.innerHTML = `<h2>${L.head}</h2><div class="setCard"><button class="setRow" data-act="notifyTg"><span><b>${L.row}</b><small>${on ? L.onSmall : L.offSmall}</small></span><i class="sw${on ? " on" : ""}"></i></button><div class="setNote">${L.note}</div></div>`;
        const foot = view.querySelector(".dhunFoot") || view.querySelector(".verTag");
        if (foot) foot.before(...tmp.childNodes); else view.append(...tmp.childNodes);
      }
    } catch (e) {}
    return r;
  };
}
view.addEventListener("click", async e => {
  const b = e.target.closest("[data-act=notifyTg]"); if (!b) return;
  e.preventDefault(); e.stopPropagation();
  const on = cfg.notify === false, L = notifStr();
  cfg.notify = on; saveCfg();
  if (on) {
    const ex = extras();
    if (ex) { const r = await ex.notifyPerm(true).catch(() => null); if (r && r.granted === false && !r.asked) toast(L.permOff); else toast(L.onToast); notifChannels(); notifPlan(); }
    else if ("Notification" in window) { const p = await Notification.requestPermission().catch(() => "denied"); toast(p === "granted" ? L.onWeb : L.browserBlocked); }
    else toast(L.browserNo);
  } else { const ex = extras(); if (ex) { ex.notifyCancel().catch(() => {}); notifRelCfg(); } toast(L.offToast); }
  rerender();
}, true);

// ---------- Android Auto 🚗: browse lists + playback state native ko, car ke command yahan ----------
let carSyncT = 0, carLastHash = "";
function carPayload() {
  const slimL = (l, n) => (l || []).slice(0, n).map(t => ({ id: t.id, title: t.title, artist: t.artist, album: t.album || "", dur: t.dur || 0, thumb: t.thumb || "", src: t.src || "" }));
  return {
    recent: slimL(recent, 30), liked: slimL(liked, 50),
    follows: follows.slice().sort((a, b) => (b.pin || 0) - (a.pin || 0)).map(a => ({ id: a.id, name: a.name, image: a.image || "", pin: a.pin ? 1 : 0 })),
    playlists: playlists.slice(0, 20).map(p => ({ id: p.id, name: p.name, tracks: slimL(p.tracks, 60) })),
    queue: slimL(queue, 100), qi,
  };
}
function carSync() {
  const ex = extras(); if (!ex) return;
  try { const j = JSON.stringify(carPayload()); if (j === carLastHash) return; carLastHash = j; ex.carSync({ json: j }).catch(() => {}); } catch (e) {}
}
function carSyncSoon() { clearTimeout(carSyncT); carSyncT = setTimeout(carSync, 800); }
function carState() {
  const ex = extras(); if (!ex) return;
  const t = queue[qi];
  ex.carState({ json: JSON.stringify({ title: t ? t.title : "Dhun", artist: t ? t.artist : "", album: t ? t.album || "" : "", art: t ? t.thumb || "" : "", playing: !!P.playing(), pos: Math.floor(P.time() || 0), dur: Math.floor(P.dur() || (t && t.dur) || 0), id: t ? t.id : "" }) }).catch(() => {});
}
function carCommand(c) {
  try {
    if (!c || !c.action) return;
    if (c.action === "play") { if (queue[qi]) P.play(); else if (recent[0]) playList(recent.slice(), 0); }
    else if (c.action === "pause") P.pause();
    else if (c.action === "next") next(false);
    else if (c.action === "prev") prev();
    else if (c.action === "seek") P.seek(Math.max(0, +c.pos || 0));
    else if (c.action === "playId") {
      const listsAll = { recent, liked, queue };
      let list = listsAll[c.list] || null;
      if (!list && String(c.list || "").startsWith("pl:")) { const p = playlists.find(x => x.id === String(c.list).slice(3)); list = p ? p.tracks : null; }
      const i = list ? list.findIndex(t => t.id === c.id) : -1;
      if (list && i >= 0) playList(list.slice(), i);
      else if (c.id) api("/api/song?id=" + encodeURIComponent(c.id)).then(d => { if (d && d.track) playList([d.track], 0); }).catch(() => {});
    }
    else if (c.action === "artist" && c.id) { api("/api/artist?id=" + encodeURIComponent(c.id)).then(d => { if (d && d.items && d.items.length) playList(d.items, 0); }).catch(() => {}); }
    else if (c.action === "search") {
      const q = String(c.query || "").trim();
      if (!q) { if (queue[qi]) P.play(); else if (recent[0]) playList(recent.slice(), 0); }
      else api("/api/search?q=" + encodeURIComponent(q)).then(d => { const it = (d && d.items) || []; if (it.length) playList(it, 0); }).catch(() => {});
    }
    setTimeout(carState, 400);
  } catch (e) {}
}
{ const ex = extras();
  if (ex) {
    ex.onEvent(ev => { try { if (!ev) return; if (ev.type === "car") carCommand(ev); else if (ev.type === "deep") deepOpen(ev.deep); } catch (e) {} });
    ex.getPending().then(r => {
      if (!r) return;
      if (r.crash) crashSend({ msg: "Native crash: " + String(r.crash.msg || "").slice(0, 200), stack: String(r.crash.stack || "") });
      if (r.cmd) setTimeout(() => carCommand(r.cmd), 900);
      if (r.deep) setTimeout(() => deepOpen(r.deep), 900);
    }).catch(() => {});
    setTimeout(() => { carSync(); carState(); notifPlan(); }, 2500);
    setInterval(() => { carSync(); if (P.playing()) carState(); }, 5000);
    document.addEventListener("visibilitychange", () => { if (document.hidden) { carSync(); carState(); } });
  }
}
{ const rawUpdateMetaX = updateMeta;
  updateMeta = function (t) { const r = rawUpdateMetaX.apply(this, arguments); carSyncSoon(); setTimeout(carState, 300); if (karaokeOn && t) karaokeTick(true); return r; };
  const rawSyncPlayX = syncPlay;
  syncPlay = function () { const r = rawSyncPlayX.apply(this, arguments); setTimeout(carState, 200); if (karaokeOn) karaokeTick(true); return r; };
}
window.__dhunX = { karaokeToggle, pinToggle, notifPlan, carSync, deepOpen, crashSend };
// v2.2.3 micro-interactions: like "pop" (tab bounce + press scale CSS me). v2.2.4: music orb hata diya (Ravi).
try { const lk = $("#npLike"); if (lk) lk.addEventListener("click", () => { lk.classList.remove("pop"); void lk.offsetWidth; lk.classList.add("pop"); }); } catch (e) {}
})();

// ===== v51b: festival auto-theme — accent + existing greet-card wish + garland + snowfall (server /api/theme chalata hai) =====
(() => {
  const root = document.documentElement;
  let cur = null;
  // v2.1: festival emoji garland — AB YAHIN (shared app.js) banta hai: website aur app dono me exactly 1 line
  window.__dhunStripJS = true;
  let stripEl = null;
  function fsStripSync(f) {
    const v = document.getElementById("view");
    const olds = document.querySelectorAll("#djStrip");
    for (let i = 1; i < olds.length; i++) olds[i].remove();
    stripEl = olds[0] || null;
    if (!f) { if (stripEl) stripEl.remove(); return; }
    const hd = v && v.querySelector(":scope > h1.hrow");
    if (!hd) { if (stripEl) stripEl.remove(); return; }
    if (!stripEl) { stripEl = document.createElement("div"); stripEl.id = "djStrip"; stripEl.setAttribute("aria-hidden", "true"); }
    const fk = f.id || "x";
    if (stripEl.getAttribute("data-f") !== fk) {
      const ems = (f.ems && f.ems.length ? f.ems : [f.emoji || "\u2728"]).slice(0, 9);
      let h = '<div class="djGar"><svg class="djStr" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><path d="M0,4 Q50,28 100,4" fill="none"/></svg>';
      const n = ems.length;
      for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; const y = 4 + 24 * 2 * t * (1 - t); h += '<span style="left:' + (t * 100).toFixed(1) + '%;top:' + (y + 1).toFixed(1) + 'px;animation-delay:' + (i % 3 * 0.6).toFixed(1) + 's,0s">' + ems[i] + '</span>'; }
      h += '</div>';
      stripEl.innerHTML = h;
      stripEl.setAttribute("data-f", fk);
    }
    if (hd.nextElementSibling !== stripEl) hd.after(stripEl); // sirf tab move karo jab galat jagah ho — warna MutationObserver infinite loop (page hang)
  }
  try { new MutationObserver(() => { try { fsStripSync(window.__fest); } catch (e) {} }).observe(document.getElementById("view") || document.body, { childList: true }); } catch (e) {}
  function apply(f) {
    const id = f && f.id || null;
    if (cur === id) return; // koi badlav nahi
    cur = id;
    window.__fest = f || null;
    if (f) { root.style.setProperty("--acc", f.a || "#f43f5e"); root.classList.add("fest"); const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", f.bg || "#000000"); }
    else { root.style.removeProperty("--acc"); root.classList.remove("fest"); const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", "#000000"); }
    festSnow(!!(f && f.fx === "snow"));
    try { fsStripSync(f); } catch (e) {}
    try { document.dispatchEvent(new CustomEvent("festchange")); } catch (e) {}
  }
  async function check() { try { const r = await fetch("/api/theme", { cache: "no-store" }); const j = await r.json(); window.__festChecked = true; window.__fest = (j && j.fest) || null; festStale(j && j.fest); apply(j && j.fest); } catch (e) {} }
  function festStale(f) {} // v2.0.0: ye kaam ab main code (renderHome) karta hai — festchange pe __dhunHome se home dobara banta hai
  check();
  setInterval(check, 30 * 60 * 1000); // har 30 min — festival shuru/hone par khud lagta/hat jata hai
  document.addEventListener("visibilitychange", () => { if (!document.hidden) check(); });
  document.addEventListener("festchange", () => { try { if (window.__dhunHome) window.__dhunHome(); } catch (e) {} }); // card + garland turant update
  // ---- snowfall (Christmas) — pure app ke upar, touch nahi rokta ----
  let snowOn = false, snowRAF = 0, snowCv = null, snowCtx = null, flakes = [];
  function festSnow(on) {
    if (on === snowOn) return;
    snowOn = on;
    if (!on) { cancelAnimationFrame(snowRAF); if (snowCv) { snowCv.remove(); snowCv = null; snowCtx = null; } return; }
    snowCv = document.createElement("canvas"); snowCv.id = "snowCv"; snowCv.setAttribute("aria-hidden", "true"); document.body.appendChild(snowCv);
    snowCtx = snowCv.getContext("2d");
    const fit = () => { if (!snowCv || !snowCtx) return; const d = Math.min(window.devicePixelRatio || 1, 2); snowCv.width = innerWidth * d; snowCv.height = innerHeight * d; snowCtx.setTransform(d, 0, 0, d, 0, 0); };
    fit(); addEventListener("resize", fit);
    flakes = Array.from({ length: 64 }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: 1.2 + Math.random() * 2.6, s: 0.55 + Math.random() * 1.5, d: Math.random() * Math.PI * 2, w: 0.3 + Math.random() * 0.9 }));
    const tick = () => {
      if (!snowOn || !snowCtx) return;
      snowCtx.clearRect(0, 0, innerWidth, innerHeight);
      snowCtx.fillStyle = "rgba(255,255,255,.85)";
      for (const f of flakes) {
        f.y += f.s; f.d += 0.008; f.x += Math.sin(f.d) * f.w;
        if (f.y > innerHeight + 10) { f.y = -10; f.x = Math.random() * innerWidth; }
        if (f.x > innerWidth + 10) f.x = -10; else if (f.x < -10) f.x = innerWidth + 10;
        snowCtx.beginPath(); snowCtx.arc(f.x, f.y, f.r, 0, 6.3); snowCtx.fill();
      }
      snowRAF = requestAnimationFrame(tick);
    };
    tick();
  }

// ===== AutoMix transition animation (Apple Music style) — har song change par (AutoMix blend ho,
// gaana khud khatam ho, ya next/prev dabao) progress bar ke neeche quality pill ki jagah shimmering
// "Mixing", purani artwork/background nayi me morph, title/artist smooth switch. Now Playing band ho
// to mini player par bhi "Mixing" pill + artwork morph dikhta hai — har screen par. =====
(function () {
  try {
    let on = false, inited = false, until = 0, lastArt = "", lastMini = "", lastBg = "", miniPill = null;
    const $id = id => document.getElementById(id);
    const letters = () => "Mixing".split("").map((c, i) => `<span style="--i:${i}">${c}</span>`).join("");
    function setMixing() { const b = $id("npQ"); if (b && !b.classList.contains("amxMixing")) { b.innerHTML = letters(); b.classList.add("amxMixing"); } }
    function clearMixing() { const b = $id("npQ"); if (b && b.classList.contains("amxMixing")) { b.classList.remove("amxMixing"); if (window.__dhunSyncQ) window.__dhunSyncQ(); } }
    function overlayArt(img, src, radius) { // purani artwork upar rakh ke fade-out — neeche nayi dikhti hai
      if (!img || !src) return;
      const r = img.getBoundingClientRect();
      if (r.width < 8 || r.bottom < 0 || r.top > innerHeight) return;
      const o = document.createElement("img");
      o.src = src; o.alt = ""; o.className = "amxOldArt"; o.setAttribute("aria-hidden", "true");
      o.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:${radius}px`;
      document.body.appendChild(o);
      requestAnimationFrame(() => o.classList.add("go"));
      setTimeout(() => o.remove(), 1900);
    }
    function showMiniPill() { // Now Playing band ho to mini player ke upar "Mixing" pill
      const mini = $id("mini"), np = $id("np");
      if (!mini || mini.classList.contains("hidden") || (np && np.classList.contains("open"))) return;
      if (!miniPill || !miniPill.isConnected) {
        miniPill = document.createElement("div");
        miniPill.className = "amxMiniPill"; miniPill.setAttribute("aria-hidden", "true");
        miniPill.innerHTML = letters(); document.body.appendChild(miniPill);
      }
      const r = mini.getBoundingClientRect();
      miniPill.style.left = Math.max(10, r.right - 92) + "px";
      miniPill.style.top = Math.max(8, r.top - 34) + "px";
      requestAnimationFrame(() => miniPill && miniPill.classList.add("go"));
    }
    function start() {
      document.body.classList.add("amxOn"); setMixing(); showMiniPill();
      const np = $id("np"), art = $id("npArt");
      if (np && np.classList.contains("open")) {
        if (lastBg) { const bg = document.createElement("div"); bg.className = "amxBgOld"; bg.style.backgroundImage = lastBg; np.insertBefore(bg, np.firstChild); requestAnimationFrame(() => bg.classList.add("go")); setTimeout(() => bg.remove(), 2100); }
        overlayArt(art, lastArt, 22);
        if (art) { art.classList.remove("amxIn"); void art.offsetWidth; art.classList.add("amxIn"); }
        const meta = document.querySelector("#np .npMeta");
        if (meta) { meta.classList.remove("amxMetaIn"); void meta.offsetWidth; meta.classList.add("amxMetaIn"); }
      } else overlayArt($id("miniArt"), lastMini, 10);
    }
    function end() {
      document.body.classList.remove("amxOn"); clearMixing();
      if (miniPill) { miniPill.classList.remove("go"); const p = miniPill; setTimeout(() => p.remove(), 400); miniPill = null; }
    }
    setInterval(() => {
      const a = $id("npArt"), m = $id("miniArt"), bg = $id("npBg");
      const curArt = a && a.getAttribute("src"), curMini = m && m.getAttribute("src");
      const curBg = bg && bg.style.backgroundImage;
      if (!inited) { inited = true; lastArt = curArt || ""; lastMini = curMini || ""; lastBg = curBg || ""; return; }
      const mixing = !!window.__dhunMixing; // v2.0.0: ye block main scope ke bahar hai, isliye bridge se (pehle hamesha false tha -> Mixing sirf 2.8s dikhta tha)
      const changed = !!(curArt && lastArt && curArt !== lastArt);
      if ((changed || mixing) && !on) { on = true; until = Date.now() + 2800; start(); }
      else if (changed && on) { until = Date.now() + 2800; start(); } // beech me ek aur change
      if (on) {
        setMixing(); // beech me syncQ() pill overwrite kar de to "Mixing" wapas
        if (!mixing && Date.now() > until) { on = false; end(); }
      }
      if (curArt) lastArt = curArt;
      if (curMini) lastMini = curMini;
      if (curBg) lastBg = curBg;
    }, 120);
  } catch (e) {}
})();
})();

// ===== v2.0.0: naye animations — tap glow (button/tile pe) + scroll reveal (sections). Purane animations alag hain, unhe nahi chhoota =====
(function () {
  try {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let fx = null;
    document.addEventListener("pointerdown", e => {
      const t = e.target && e.target.closest ? e.target.closest("button,.tile,.row,a,.setRow") : null; if (!t) return;
      if (!fx || !fx.isConnected) { fx = document.createElement("div"); fx.id = "dhunTapFx"; document.body.appendChild(fx); }
      const i = document.createElement("i"); i.style.left = e.clientX + "px"; i.style.top = e.clientY + "px"; fx.appendChild(i);
      setTimeout(() => i.remove(), 600);
    }, { passive: true, capture: true });
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("dhunRv"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -6% 0px" });
    const SEL = "#view > h2, #view > .car, #view > .recapCard, #view > .mfyCar";
    const scan = () => { const vh = innerHeight; document.querySelectorAll(SEL).forEach(el => { if (el.dataset.rv) return; el.dataset.rv = 1; if (el.getBoundingClientRect().top > vh * 0.9) io.observe(el); }); };
    const v = document.getElementById("view");
    if (v) new MutationObserver(() => requestAnimationFrame(scan)).observe(v, { childList: true });
    scan();
  } catch (e) {}
})();


// ===== v2.0.0: 31 Dec raat 12 baje (IST) — 10 se countdown, phir rockets + fireworks + "Happy New Year" wish (naya animation; purane chhede nahi) =====
(function () {
  const IST = 19800e3;
  const tgt = () => { const t = new Date(Date.now() + IST); const Y = t.getUTCMonth() === 11 ? t.getUTCFullYear() + 1 : t.getUTCFullYear(); return { Y, at: Date.UTC(Y, 0, 1) - IST }; };
  const test = /nytest=1/.test(location.search);
  let ov = null, cv = null, cx = null, raf = 0, rockets = [], parts = [], endAt = 0, cdEl = null, lastLaunch = 0;
  function css() {
    if (document.getElementById("nyCss")) return;
    const s = document.createElement("style"); s.id = "nyCss";
    s.textContent = `#nyOv{position:fixed;inset:0;z-index:99999;background:radial-gradient(ellipse at 50% 120%,rgba(88,28,135,.55),rgba(2,6,23,.92) 60%);display:flex;align-items:center;justify-content:center;flex-direction:column;opacity:0;transition:opacity .6s;-webkit-tap-highlight-color:transparent}
#nyOv.on{opacity:1}#nyOv canvas{position:absolute;inset:0;width:100%;height:100%}
#nyOv .nyW{position:relative;text-align:center;color:#fff;padding:0 24px;pointer-events:none}
#nyOv .nyY{font:800 clamp(64px,22vw,150px)/1 system-ui,-apple-system,sans-serif;background:linear-gradient(90deg,#22d3ee,#a855f7,#f43f5e,#facc15,#22d3ee);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:nyGrad 3s linear infinite,nyPop .9s cubic-bezier(.2,1.6,.4,1) both;filter:drop-shadow(0 0 24px rgba(168,85,247,.6))}
#nyOv .nyT{font:800 clamp(28px,8vw,52px)/1.15 system-ui,-apple-system,sans-serif;margin-top:10px;text-shadow:0 0 18px rgba(34,211,238,.8);animation:nyPop .9s .25s cubic-bezier(.2,1.6,.4,1) both}
#nyOv .nyS{font:500 17px/1.4 system-ui,-apple-system,sans-serif;opacity:.85;margin-top:12px;animation:nyUp .8s .6s both}
#nyOv .nyX{position:absolute;bottom:calc(28px + env(safe-area-inset-bottom));left:0;right:0;text-align:center;color:rgba(255,255,255,.55);font:500 13px system-ui,sans-serif;animation:nyUp .8s 2s both}
#nyOv .nyCd{font:900 clamp(120px,45vw,260px)/1 system-ui,-apple-system,sans-serif;color:#fff;text-shadow:0 0 40px rgba(34,211,238,.9),0 0 80px rgba(168,85,247,.7)}
#nyOv .nyCd.b{animation:nyBeat 1s ease-out both}
@keyframes nyGrad{to{background-position:300% 0}}@keyframes nyPop{from{transform:scale(.3);opacity:0}to{transform:none;opacity:1}}
@keyframes nyUp{from{transform:translateY(18px);opacity:0}to{transform:none;opacity:1}}@keyframes nyBeat{0%{transform:scale(1.6);opacity:0}25%{opacity:1}100%{transform:scale(.85);opacity:.15}}`;
    document.head.appendChild(s);
  }
  function open() {
    if (ov) return; css();
    ov = document.createElement("div"); ov.id = "nyOv"; ov.innerHTML = `<canvas></canvas><div class="nyW"></div>`;
    document.body.appendChild(ov); requestAnimationFrame(() => ov && ov.classList.add("on"));
    cv = ov.querySelector("canvas"); cx = cv.getContext("2d"); size(); window.addEventListener("resize", size);
    ov.addEventListener("click", () => { if (!cdEl) close(); });
  }
  function size() { if (!cv) return; const d = Math.min(2, window.devicePixelRatio || 1); cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); }
  function close() { if (!ov) return; const o = ov; ov = null; cancelAnimationFrame(raf); raf = 0; rockets = []; parts = []; cdEl = null; window.removeEventListener("resize", size); o.classList.remove("on"); setTimeout(() => o.remove(), 650); }
  function countdown(n) {
    open(); const w = ov.querySelector(".nyW");
    if (!cdEl) { w.innerHTML = `<div class="nyCd"></div>`; cdEl = w.firstChild; }
    if (cdEl.textContent !== String(n)) { cdEl.textContent = n; cdEl.classList.remove("b"); void cdEl.offsetWidth; cdEl.classList.add("b"); try { navigator.vibrate && navigator.vibrate(30); } catch (e) {} }
  }
  function celebrate(Y) {
    open(); cdEl = null;
    ov.querySelector(".nyW").innerHTML = `<div class="nyY">${Y}</div><div class="nyT">Happy New Year 🎆</div><div class="nyS">Naya saal, nayi dhun — party time! 🥳</div>`;
    if (!ov.querySelector(".nyX")) { const x = document.createElement("div"); x.className = "nyX"; x.textContent = "Tap karke band karo"; ov.appendChild(x); }
    try { navigator.vibrate && navigator.vibrate([60, 40, 60, 40, 120]); } catch (e) {}
    endAt = Date.now() + 30000; for (let i = 0; i < 5; i++) setTimeout(launch, i * 180);
    if (!raf) raf = requestAnimationFrame(frame);
  }
  const COLS = ["#22d3ee", "#a855f7", "#f43f5e", "#facc15", "#34d399", "#fb923c", "#ffffff", "#60a5fa"];
  function launch() {
    const W = innerWidth, H = innerHeight;
    rockets.push({ x: W * (0.12 + Math.random() * 0.76), y: H + 10, vx: (Math.random() - 0.5) * 1.6, vy: -(H / 62) * (0.85 + Math.random() * 0.3), ty: H * (0.12 + Math.random() * 0.33), c: COLS[(Math.random() * COLS.length) | 0], tr: [] });
  }
  function boom(r) {
    const n = 70 + ((Math.random() * 40) | 0), c2 = COLS[(Math.random() * COLS.length) | 0], ring = Math.random() < 0.35;
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, sp = ring ? 4.2 : 1 + Math.random() * 4.5; parts.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, l: 1, d: 0.009 + Math.random() * 0.012, c: Math.random() < 0.5 ? r.c : c2 }); }
  }
  function frame(t) {
    raf = 0; if (!ov || !cx) return;
    const W = innerWidth, H = innerHeight;
    cx.globalCompositeOperation = "destination-out"; cx.fillStyle = "rgba(0,0,0,.22)"; cx.fillRect(0, 0, W, H); cx.globalCompositeOperation = "lighter";
    if (Date.now() < endAt && Date.now() - lastLaunch > 420 + Math.random() * 500) { lastLaunch = Date.now(); launch(); if (Math.random() < 0.35) launch(); }
    for (let i = rockets.length - 1; i >= 0; i--) { const r = rockets[i]; r.tr.push([r.x, r.y]); if (r.tr.length > 10) r.tr.shift(); r.x += r.vx; r.y += r.vy; r.vy += 0.12;
      cx.strokeStyle = r.c; cx.lineWidth = 2.2; cx.beginPath(); r.tr.forEach((p, k) => k ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1])); cx.lineTo(r.x, r.y); cx.stroke();
      cx.fillStyle = "#fff"; cx.beginPath(); cx.arc(r.x, r.y, 2.4, 0, 7); cx.fill();
      if (r.y <= r.ty || r.vy >= -0.5) { boom(r); rockets.splice(i, 1); } }
    for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.x += p.vx; p.y += p.vy; p.vx *= 0.975; p.vy = p.vy * 0.975 + 0.06; p.l -= p.d;
      if (p.l <= 0) { parts.splice(i, 1); continue; } cx.globalAlpha = Math.max(0, p.l); cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, 2.1, 0, 7); cx.fill(); }
    cx.globalAlpha = 1;
    if (Date.now() > endAt && !rockets.length && !parts.length) { setTimeout(close, 400); return; }
    raf = requestAnimationFrame(frame);
  }
  if (test) { setTimeout(() => { let n = 5; const s = setInterval(() => { if (n > 0) countdown(n--); else { clearInterval(s); celebrate(tgt().Y); } }, 1000); }, 1500); return; }
  setInterval(() => {
    try {
      if (document.hidden) return;
      const { Y, at } = tgt(), d = at - Date.now(), k = "nyShown" + Y;
      if (d > 0 && d <= 10500) { countdown(Math.max(1, Math.ceil(d / 1000))); return; }
      if (d <= 0 && d > -3600e3 && !localStorage.getItem("m_" + k)) { try { localStorage.setItem("m_" + k, "true"); } catch (e) {} celebrate(Y); return; } // (main IIFE ke bahar hai, isliye store nahi) // 12:00 se 1 baje tak pehli baar app khole to bhi
      if (d > 0 && cdEl) close();
    } catch (e) {}
  }, 500);
})();
