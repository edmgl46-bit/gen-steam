const GEN_KEY = "gen_steam_v13";
const MILESTONE_TAGS = ["Patron", "Oyun Ustasi", "Uretici"];

const NITRO_150_FEATURES = Array.from({ length: 150 }, (_, i) => {
  const n = i + 1;
  const groups = [
    { cat: "Profil & Isim Stili", action: "Hareketli isim rengi, ozel afis ve profil animasyonu acar." },
    { cat: "Magaza & Yukleme", action: "Ucretsiz oyun yukleme ve hizli indirme avantajlari saglar." },
    { cat: "Topluluk & Sohbet", action: "Sesli sohbet odalarinda yuksek kalite ve ozel oda yetkisi verir." },
    { cat: "Sistem & Sablonlar", action: "Animasyonlu NİTRO sablonlari ve erken ozellik testi acar." }
  ];
  const g = groups[i % groups.length];
  return {
    id: n,
    title: `Nitro Ozellik #${n}`,
    category: g.cat,
    description: `${g.action} (NİTRO Avantaj #${n})`
  };
});

const SITE_LANGUAGES = [
  { code: "tr", label: "Turkce (TR)" },
  { code: "en", label: "English (EN)" },
  { code: "de", label: "Deutsch (DE)" },
  { code: "fr", label: "Francais (FR)" },
  { code: "es", label: "Espanol (ES)" },
  { code: "it", label: "Italiano (IT)" },
  { code: "ru", label: "Russkiy (RU)" },
  { code: "ar", label: "Al-Arabiyya (AR)" },
  { code: "ja", label: "Nihongo (JA)" },
  { code: "ko", label: "Hangugeo (KO)" },
  { code: "zh", label: "Zhongwen (ZH)" },
  { code: "pt", label: "Portugues (PT)" },
  { code: "nl", label: "Nederlands (NL)" },
  { code: "pl", label: "Polski (PL)" },
  { code: "sv", label: "Svenska (SV)" },
  { code: "uk", label: "Ukrainska (UK)" },
  { code: "hi", label: "Hindi (HI)" },
  { code: "fa", label: "Farsi (FA)" },
  { code: "az", label: "Azerbaycanca (AZ)" },
  { code: "ku", label: "Kurdi (KU)" }
];

const UI_I18N = {
  tr: {
    store: "MAGAZA", allgame: "ALLGAME", apps: "UYGULAMALAR", allsohbet: "ALLSOHBET",
    community: "TOPLULUK", about: "HAKKINDA", support: "DESTEK", nitro: "NİTRO",
    social: "ARKADAS & SOHBET", profiles: "PROFIL", allprofil: "ALLPROFIL",
    cart: "SEPET", checkout: "ODEME", announcements: "DUYURU", admin: "ADMIN",
    login: "Giris Yap", register: "Kayit Ol", logout: "Cikis",
    light: "Gunduz Modu", dark: "Gece Modu",
    closedPage: "Bu sayfa su an kapali.",
    loginRequired: "Bu sayfaya girmek icin once giris yapmalisin."
  },
  en: {
    store: "STORE", allgame: "ALLGAME", apps: "APPS", allsohbet: "ALLSOHBET",
    community: "COMMUNITY", about: "ABOUT", support: "SUPPORT", nitro: "NITRO",
    social: "FRIENDS & CHAT", profiles: "PROFILE", allprofil: "ALLPROFIL",
    cart: "CART", checkout: "CHECKOUT", announcements: "NEWS", admin: "ADMIN",
    login: "Log In", register: "Sign Up", logout: "Log Out",
    light: "Light Mode", dark: "Dark Mode",
    closedPage: "This page is currently closed.",
    loginRequired: "You must log in to access this page."
  },
  de: {
    store: "SHOP", allgame: "ALLGAME", apps: "APPS", allsohbet: "ALLSOHBET",
    community: "COMMUNITY", about: "UEBER", support: "SUPPORT", nitro: "NITRO",
    social: "FREUNDE & CHAT", profiles: "PROFIL", allprofil: "ALLPROFIL",
    cart: "WARENKORB", checkout: "KASSE", announcements: "NEWS", admin: "ADMIN",
    login: "Anmelden", register: "Registrieren", logout: "Abmelden",
    light: "Hellmodus", dark: "Dunkelmodus",
    closedPage: "Diese Seite ist derzeit geschlossen.",
    loginRequired: "Du musst dich anmelden, um diese Seite zu oeffnen."
  },
  fr: {
    store: "BOUTIQUE", allgame: "ALLGAME", apps: "APPLICATIONS", allsohbet: "ALLSOHBET",
    community: "COMMUNAUTE", about: "A PROPOS", support: "SUPPORT", nitro: "NITRO",
    social: "AMIS & CHAT", profiles: "PROFIL", allprofil: "ALLPROFIL",
    cart: "PANIER", checkout: "PAIEMENT", announcements: "ANNONCES", admin: "ADMIN",
    login: "Connexion", register: "Inscription", logout: "Deconnexion",
    light: "Mode Clair", dark: "Mode Sombre",
    closedPage: "Cette page est actuellement fermee.",
    loginRequired: "Connecte-toi pour acceder a cette page."
  },
  es: {
    store: "TIENDA", allgame: "ALLGAME", apps: "APLICACIONES", allsohbet: "ALLSOHBET",
    community: "COMUNIDAD", about: "ACERCA DE", support: "SOPORTE", nitro: "NITRO",
    social: "AMIGOS Y CHAT", profiles: "PERFIL", allprofil: "ALLPROFIL",
    cart: "CARRITO", checkout: "PAGO", announcements: "ANUNCIOS", admin: "ADMIN",
    login: "Iniciar Sesion", register: "Registrarse", logout: "Salir",
    light: "Modo Claro", dark: "Modo Oscuro",
    closedPage: "Esta pagina esta cerrada actualmente.",
    loginRequired: "Debes iniciar sesion para entrar a esta pagina."
  }
};

const DEFAULT_GENAI_USER = {
  username: "genai",
  password: "9403234Ss.",
  email: "genai@genstore.local",
  role: "KURUCU",
  tags: ["Kurucu", "GEN", "NİTRO"],
  statusText: "Çevrim Dışı",
  bio: "",
  note: "",
  favGame: "",
  likedGames: "",
  plateText: "",
  joinedAt: "29 Kas 2026",
  avatarData: "",
  bannerData: "",
  hasNitro: true,
  animatedTemplate: true,
  frameStyle: "none",
  nameStyle: "name-fx-crimson",
  nitroStyle: "linear-gradient(120deg, #e11d2e, #3b82f6, #8b5cf6)",
  nitroTemplate: "Kurucu Alev Akisi",
  freeUploadsLeft: 3,
  uploadedCount: 0,
  balance: 9999,
  friends: [],
  ownedGames: []
};

const INITIAL_STATE = {
  theme: "dark",
  language: "tr",
  activeUser: null,
  guestUploads: 0,
  users: [DEFAULT_GENAI_USER],
  nitroTemplates: [],
  friendRequests: [],
  allgame: [],
  games: [],
  cart: [],
  messages: [],
  tickets: [],
  announcements: [],
  customTags: ["Kurucu", "GEN", "NİTRO", "VIP", "Mod", "Patron", "Oyun Ustasi", "Uretici"],
  closedPages: {},
  mutedUsers: [],
  apps: [],
  publicChat: [],
  resetRequests: []
};

window.__GEN_FILE_STORE = window.__GEN_FILE_STORE || new Map();

function openGenFileDb() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) return reject(new Error("NO_IDB"));
    const req = indexedDB.open("gen_steam_files_db", 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains("files")) {
        db.createObjectStore("files", { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function registerUploadedFile(gameId, file) {
  if (!gameId || !file) return;
  window.__GEN_FILE_STORE.set(gameId, file);
  try {
    const db = await openGenFileDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction("files", "readwrite");
      tx.objectStore("files").put({
        id: gameId,
        name: file.name,
        type: file.type || "application/octet-stream",
        blob: file
      });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch (e) {}
}

async function getStoredFile(gameId) {
  if (!gameId) return null;
  if (window.__GEN_FILE_STORE && window.__GEN_FILE_STORE.has(gameId)) {
    return window.__GEN_FILE_STORE.get(gameId);
  }
  try {
    const db = await openGenFileDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction("files", "readonly");
      const req = tx.objectStore("files").get(gameId);
      req.onsuccess = () => resolve(req.result ? req.result.blob : null);
      req.onerror = () => reject(req.error);
    });
  } catch (e) {
    return null;
  }
}

function isPaidItem(item) {
  return Number(item && item.price ? item.price : 0) > 0;
}

function canDownloadItem(item) {
  if (!isPaidItem(item)) return true;
  const u = getUser();
  if (!u) {
    toast("Parali icerigi indirmek icin once giris yap veya kaydol.");
    window.location.href = "login.html";
    return false;
  }
  return true;
}

async function safeDownloadItem(item) {
  if (!canDownloadItem(item)) return;
  await downloadGameFile(item);
}

async function downloadGameFile(game) {
  if (!game) return;
  const outName = game.fileName || ((game.title || "oyun") + ".exe");
  const storedBlob = await getStoredFile(game.id);

  if (storedBlob) {
    const blobUrl = URL.createObjectURL(storedBlob);
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = outName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
    toast(`${outName} indiriliyor...`);
    return;
  }

  if (game.fileDataUrl) {
    const a = document.createElement("a");
    a.href = game.fileDataUrl;
    a.download = outName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast(`${outName} indiriliyor...`);
    return;
  }

  toast("Dosya tarayici veritabaninda bulunamadi. Lutfen dosyayi tekrar yukle.");
}

function loadState() {
  try {
    const raw = localStorage.getItem(GEN_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      const users = Array.isArray(p.users) && p.users.length ? p.users : [DEFAULT_GENAI_USER];
      let hasGenai = false;
      users.forEach((u) => {
        if (String(u.username || "").toLowerCase() === "genai") {
          hasGenai = true;
          u.password = "9403234Ss.";
          u.role = "KURUCU";
        }
      });
      if (!hasGenai) {
        users.unshift(Object.assign({}, DEFAULT_GENAI_USER));
      }
      const allgame = Array.isArray(p.allgame) ? p.allgame : (Array.isArray(p.games) ? p.games : []);
      return Object.assign({}, INITIAL_STATE, p, {
        language: typeof p.language === "string" ? p.language : "tr",
        users: users,
        allgame: allgame,
        games: allgame,
        nitroTemplates: Array.isArray(p.nitroTemplates) ? p.nitroTemplates : [],
        friendRequests: Array.isArray(p.friendRequests) ? p.friendRequests : [],
        cart: Array.isArray(p.cart) ? p.cart : [],
        messages: Array.isArray(p.messages) ? p.messages : [],
        tickets: Array.isArray(p.tickets) ? p.tickets : [],
        announcements: Array.isArray(p.announcements) ? p.announcements : [],
        customTags: Array.isArray(p.customTags) && p.customTags.length ? p.customTags : INITIAL_STATE.customTags,
        closedPages: p.closedPages && typeof p.closedPages === "object" ? p.closedPages : {},
        mutedUsers: Array.isArray(p.mutedUsers) ? p.mutedUsers : [],
        apps: Array.isArray(p.apps) ? p.apps : [],
        publicChat: Array.isArray(p.publicChat) ? p.publicChat : [],
        resetRequests: Array.isArray(p.resetRequests) ? p.resetRequests : []
      });
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(INITIAL_STATE));
}

let state = loadState();

function saveState() {
  try {
    state.games = Array.isArray(state.allgame) ? state.allgame : [];
    localStorage.setItem(GEN_KEY, JSON.stringify(state));
  } catch (err) {
    try {
      const slimAllGame = (Array.isArray(state.allgame) ? state.allgame : []).map((g) => {
        const copy = Object.assign({}, g || {});
        delete copy.fileDataUrl;
        return copy;
      });
      state.allgame = slimAllGame;
      state.games = slimAllGame;
      localStorage.setItem(GEN_KEY, JSON.stringify(state));
    } catch (err2) {}
  }
}

function getDict() {
  const lang = state.language || "tr";
  return UI_I18N[lang] || UI_I18N.en;
}

function ensureMilestoneTags(user) {
  if (!user) return;
  const count = Number(user.uploadedCount || 0);
  state.customTags = Array.from(new Set([].concat(state.customTags || [], MILESTONE_TAGS)));
  if (count >= 10) {
    user.tags = Array.from(new Set([].concat(user.tags || [], MILESTONE_TAGS)));
  }
}

function formatUploadProgress(user) {
  const count = Number(user && user.uploadedCount ? user.uploadedCount : 0);
  if (isAdminUser(user)) return `${count}/3`;
  return `${Math.min(count, 3)}/3`;
}

function getUser() {
  if (!state.activeUser) return null;
  return state.users.find((u) => String(u.username || "").toLowerCase() === String(state.activeUser || "").toLowerCase()) || null;
}

function isAdminUser(u) {
  if (!u) return false;
  return String(u.username || "").toLowerCase() === "genai" || u.role === "KURUCU" || u.role === "ADMIN";
}

function isUserMuted(username) {
  if (!username) return false;
  const mutedList = Array.isArray(state.mutedUsers) ? state.mutedUsers : [];
  return mutedList.some((m) => String(m.username || "").toLowerCase() === String(username || "").toLowerCase());
}

function isPageEnabled(pageKey) {
  const closedMap = state.closedPages && typeof state.closedPages === "object" ? state.closedPages : {};
  return !Boolean(closedMap[pageKey]);
}

function requireAuth(msg = "Bu islemi yapmak") {
  const u = getUser();
  if (!u) {
    toast(`${msg} icin once giris yap veya kaydol.`);
    window.location.href = "login.html";
    return null;
  }
  return u;
}

function enforcePageAccess(pageKey, options = {}) {
  const u = getUser();
  const d = getDict();

  if (pageKey === "checkout" || (!isAdminUser(u) && !isPageEnabled(pageKey))) {
    const main = document.querySelector("main.wrap") || document.body;
    main.innerHTML = `<div class="wrap"><div class="empty">${esc(d.closedPage)}</div></div>`;
    return false;
  }

  if (options.requiresAuth && !u) {
    const main = document.querySelector("main.wrap") || document.body;
    main.innerHTML = `<div class="wrap"><div class="empty">${esc(d.loginRequired)} <a href="login.html" style="color:var(--accent);font-weight:700;">${esc(d.login)}</a> / <a href="register.html" style="color:var(--accent);font-weight:700;">${esc(d.register)}</a></div></div>`;
    return false;
  }

  return true;
}

function esc(v) {
  return String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function toast(msg) {
  let el = document.getElementById("genToast");
  if (!el) {
    el = document.createElement("div");
    el.id = "genToast";
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__genToastT);
  window.__genToastT = setTimeout(() => el.classList.remove("show"), 2700);
}

function applyTheme() {
  document.body.classList.toggle("light-mode", state.theme === "light");
}

function animatedGo(url) {
  window.location.href = url;
}

function showCriticalAnnouncementIfAny() {
  const crit = (state.announcements || []).find((a) => a.critical);
  if (!crit) return;
  const wrap = document.createElement("div");
  wrap.className = "crit-overlay open";
  wrap.innerHTML = `
    <div class="crit-box">
      <span class="chip-red">KRITIK DUYURU</span>
      <h2 style="margin:10px 0 6px;font-family:'Chakra Petch',sans-serif;">${esc(crit.title)}</h2>
      <p style="margin:0 0 10px;color:var(--muted);font-size:0.8rem;">Kurucu: ${esc(crit.author)}</p>
      <p style="margin:0 0 18px;">${esc(crit.body)}</p>
      <button type="button" class="btn btn-red btn-full" id="closeCritModalBtn">Tamam</button>
    </div>
  `;
  document.body.appendChild(wrap);
  document.getElementById("closeCritModalBtn").addEventListener("click", () => wrap.remove());
}

function mountHeader(active) {
  applyTheme();
  document.querySelectorAll("header.topbar").forEach((h) => h.remove());
  const u = getUser();
  const isLoggedIn = Boolean(u);
  const showAdmin = isAdminUser(u);
  const d = getDict();
  const curLang = state.language || "tr";

  const header = document.createElement("header");
  header.className = "topbar";
  header.innerHTML = `
    <div class="topbar-inner">
      <a class="brand" href="store.html">
        <span class="brand-box">GEN</span>
        <span>STEAM</span>
      </a>
      <nav class="nav">
        <a href="store.html" class="${active === "store" ? "active" : ""}">${esc(d.store)}</a>
        <a href="allgame.html" class="${active === "allgame" ? "active" : ""}">${esc(d.allgame)}</a>
        <a href="apps.html" class="${active === "apps" ? "active" : ""}">${esc(d.apps)}</a>
        <a href="allsohbet.html" class="${active === "allsohbet" ? "active" : ""}">${esc(d.allsohbet)}</a>
        <a href="community.html" class="${active === "community" ? "active" : ""}">${esc(d.community)}</a>
        <a href="about.html" class="${active === "about" ? "active" : ""}">${esc(d.about)}</a>
        <a href="support.html" class="${active === "support" ? "active" : ""}">${esc(d.support)}</a>
        <a href="nitro.html" class="${active === "nitro" ? "active" : ""}">${esc(d.nitro)}</a>
        <a href="social.html" class="${active === "social" ? "active" : ""}">${esc(d.social)}</a>
        <a href="profiles.html" class="${active === "profiles" ? "active" : ""}">${esc(d.profiles)}</a>
        <a href="allprofil.html" class="${active === "allprofil" ? "active" : ""}">${esc(d.allprofil)}</a>
        <a href="cart.html" class="${active === "cart" ? "active" : ""}">${esc(d.cart)} (${isLoggedIn ? state.cart.length : 0})</a>
        <a href="checkout.html" aria-disabled="true" tabindex="-1" style="pointer-events:none;opacity:0.45;cursor:not-allowed;">${esc(d.checkout)}</a>
        <a href="announcements.html" class="${active === "announcements" ? "active" : ""}">${esc(d.announcements)}</a>
        ${showAdmin ? `<a href="admin.html" class="${active === "admin" ? "active" : ""}">${esc(d.admin)}</a>` : ""}
      </nav>
      <div class="right-tools">
        <select id="langSelect" aria-label="Dil" style="padding:6px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface-2);color:var(--text);font-size:0.78rem;font-weight:700;">
          ${SITE_LANGUAGES.map((l) => `<option value="${esc(l.code)}" ${curLang === l.code ? "selected" : ""}>${esc(l.label)}</option>`).join("")}
        </select>
        <button type="button" class="btn btn-sec" id="modeBtn">${state.theme === "light" ? esc(d.dark) : esc(d.light)}</button>
        ${
          isLoggedIn
            ? `<button type="button" class="btn btn-sec" id="exitBtn">${esc(d.logout)}</button>`
            : `<a class="btn btn-blue" id="loginNavBtn" href="login.html">${esc(d.login)}</a>
               <a class="btn btn-sec" id="registerNavBtn" href="register.html">${esc(d.register)}</a>`
        }
      </div>
    </div>
  `;
  document.body.prepend(header);

  document.getElementById("langSelect")?.addEventListener("change", (e) => {
    state.language = e.target.value;
    saveState();
    window.location.reload();
  });

  document.getElementById("modeBtn")?.addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    saveState();
    applyTheme();
    document.getElementById("modeBtn").textContent = state.theme === "light" ? esc(d.dark) : esc(d.light);
  });

  document.getElementById("exitBtn")?.addEventListener("click", () => {
    const cur = getUser();
    if (cur) cur.statusText = "Çevrim Dışı";
    state.activeUser = null;
    saveState();
    toast("Cikis yapildi.");
    window.location.href = "login.html";
  });

  showCriticalAnnouncementIfAny();
}