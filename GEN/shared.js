const GEN_DB_KEY = "gen_master_v3";

const INITIAL_DB = {
  users: [
    {
      username: "genai",
      password: "gen123",
      email: "kurucu@genplatform.local",
      role: "KURUCU",
      tags: ["Kurucu", "GEN", "Yetkili"],
      plan: "150tl",
      kycVerified: true,
      twoFactor: true,
      ownedGameIds: []
    }
  ],
  tags: [
    { name: "Kurucu", color: "#d91e2a" },
    { name: "GEN", color: "#141519" },
    { name: "Yetkili", color: "#991b1b" },
    { name: "VIP", color: "#b45309" }
  ],
  activeUsername: "genai",
  games: [],
  orders: [],
  communityPosts: []
};

function loadDB() {
  try {
    const raw = localStorage.getItem(GEN_DB_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return {
        users: Array.isArray(p.users) && p.users.length ? p.users : [...INITIAL_DB.users],
        tags: Array.isArray(p.tags) && p.tags.length ? p.tags : [...INITIAL_DB.tags],
        activeUsername: p.activeUsername ?? "genai",
        games: Array.isArray(p.games) ? p.games : [],
        orders: Array.isArray(p.orders) ? p.orders : [],
        communityPosts: Array.isArray(p.communityPosts) ? p.communityPosts : []
      };
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(INITIAL_DB));
}

let db = loadDB();

function saveDB() {
  localStorage.setItem(GEN_DB_KEY, JSON.stringify(db));
}

function currentUser() {
  if (!db.activeUsername) return null;
  return db.users.find((u) => u.username === db.activeUsername) || null;
}

function canManageTags(user) {
  if (!user) return false;
  return user.username === "genai" || user.role === "KURUCU" || user.role === "ADMIN";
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
  clearTimeout(window.__genTimer);
  window.__genTimer = setTimeout(() => el.classList.remove("show"), 2800);
}

function esc(v) {
  return String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function mountShell(activePage) {
  const u = currentUser();
  const primaryTag = (u?.tags && u.tags[0]) || (u ? "Uye" : "Misafir");
  const planText = u?.plan === "150tl" ? "150 TL Sinirsiz" : u?.plan === "25tl" ? "25 TL - 10 Oyun" : "Paket Yok";

  const html = `
    <header class="topbar">
      <div class="topbar-inner">
        <a class="logo" href="store.html">
          <span class="logo-badge">GEN</span>
          <span>STORE</span>
        </a>
        <nav class="nav">
          <a href="store.html" class="${activePage === "store" ? "active" : ""}">MAGAZA</a>
          <a href="community.html" class="${activePage === "community" ? "active" : ""}">TOPLULUK</a>
          <a href="about.html" class="${activePage === "about" ? "active" : ""}">HAKKINDA</a>
          <a href="support.html" class="${activePage === "support" ? "active" : ""}">DESTEK</a>
          <a href="checkout.html" class="${activePage === "checkout" ? "active" : ""}">ODEME</a>
          <a href="admin.html" class="${activePage === "admin" ? "active" : ""}">ADMIN</a>
        </nav>
        <div class="session-box">
          ${
            u
              ? `<button type="button" class="pill-dark" id="menuToggleBtn">
                   <strong>${esc(u.username)}</strong> • <span style="color:#fca5a5;">${esc(primaryTag)}</span> ▾
                 </button>
                 <span class="pill-red">${esc(planText)}</span>
                 <div class="account-dropdown" id="accountMenu">
                   <a href="account.html">Profilimi Goruntule</a>
                   <a href="account.html">Hesap Detaylari: ${esc(u.username)}</a>
                   <a href="verify.html">Kimlik Dogrulama</a>
                   <a href="checkout.html">Cuzdanim ve Paketler</a>
                   <a href="admin.html">Admin ve Tag Ayarlari</a>
                   <a href="login.html">Hesap Degistir...</a>
                   <button type="button" id="signOutBtn">Hesaptan Cik...</button>
                 </div>`
              : `<a class="btn btn-ghost" href="login.html">Giris Yap</a>
                 <a class="btn btn-red" href="register.html">Hesap Olustur</a>`
          }
        </div>
      </div>
    </header>
  `;
  document.body.insertAdjacentHTML("afterbegin", html);

  const toggle = document.getElementById("menuToggleBtn");
  const menu = document.getElementById("accountMenu");
  if (toggle && menu) {
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      menu.classList.toggle("open");
    });
    document.addEventListener("click", () => menu.classList.remove("open"));
  }

  const outBtn = document.getElementById("signOutBtn");
  if (outBtn) {
    outBtn.addEventListener("click", () => {
      db.activeUsername = null;
      saveDB();
      toast("Hesaptan cikildi.");
      setTimeout(() => { window.location.href = "login.html"; }, 350);
    });
  }
}

function validCardNumber(raw) {
  const d = String(raw || "").replace(/\D/g, "");
  if (d.length < 13 || d.length > 19) return false;
  let sum = 0, alt = false;
  for (let i = d.length - 1; i >= 0; i--) {
    let n = Number(d[i]);
    if (alt) { n *= 2; if (n > 9) n -= 9; }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
}