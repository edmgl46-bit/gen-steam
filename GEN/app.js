const STORAGE_KEY = "gen_store_state_v1";

const PLAN_CONFIG = {
  free: { label: "Ucretsiz Uye", limit: 0, badge: "UCRETSIZ" },
  "25tl": { label: "25 TL - 10 Oyun Paketi", limit: 10, badge: "25 TL • 10 OYUN" },
  "150tl": { label: "150 TL - Sinirsiz Paket", limit: Infinity, badge: "150 TL • SINIRSIZ" }
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        games: Array.isArray(parsed.games) && parsed.games.length ? parsed.games : DEFAULT_GAMES,
        user: parsed.user || null,
        library: Array.isArray(parsed.library) ? parsed.library : [],
        wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
        reviews: parsed.reviews && typeof parsed.reviews === "object" ? parsed.reviews : {}
      };
    }
  } catch (err) {
    console.warn("State okunamadi:", err);
  }
  return {
    games: [...DEFAULT_GAMES],
    user: null,
    library: [],
    wishlist: [],
    reviews: {}
  };
}

let state = loadState();
let activeCategory = "all";
let searchQuery = "";
let activeFeaturedIndex = 0;
let activeShotIndex = 0;
let authMode = "login";

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(message) {
  const box = document.getElementById("toastBox");
  box.textContent = message;
  box.classList.add("show");
  clearTimeout(window.__genToastTimer);
  window.__genToastTimer = setTimeout(() => box.classList.remove("show"), 2800);
}

function getPlanInfo() {
  const planKey = state.user?.plan || "free";
  return { key: planKey, ...(PLAN_CONFIG[planKey] || PLAN_CONFIG.free) };
}

function renderAuthAndQuota() {
  const authUtility = document.getElementById("authUtility");
  const plan = getPlanInfo();

  if (state.user) {
    authUtility.innerHTML = `
      <div class="user-chip">
        <span><strong>${escapeHtml(state.user.username)}</strong></span>
        <span class="plan-pill">${plan.badge}</span>
      </div>
      <button type="button" class="btn-outline-light" id="logoutBtn">Cikis</button>
    `;
    document.getElementById("logoutBtn").addEventListener("click", () => {
      state.user = null;
      saveState();
      renderAll();
      showToast("Cikis yapildi.");
    });
  } else {
    authUtility.innerHTML = `
      <span class="client-tag">GEN Istemci v1.0</span>
      <button type="button" class="btn-outline-light" id="openLoginBtn">Giris Yap</button>
      <button type="button" class="btn-crimson-sm" id="openRegisterBtn">Kayit Ol</button>
    `;
    document.getElementById("openLoginBtn").addEventListener("click", () => openAuthModal("login"));
    document.getElementById("openRegisterBtn").addEventListener("click", () => openAuthModal("register"));
  }

  document.getElementById("libraryCount").textContent = state.library.length;
  document.getElementById("wishlistCount").textContent = state.wishlist.length;

  const usedCount = state.library.length;
  const planLabelEl = document.getElementById("quotaPlanLabel");
  const barEl = document.getElementById("quotaProgressBar");
  const metaEl = document.getElementById("quotaMetaText");

  planLabelEl.textContent = plan.label;

  if (!state.user) {
    barEl.style.width = "0%";
    metaEl.textContent = "Oyun yukleme/indirme icin giris yap veya 25 TL / 150 TL paket sec.";
  } else if (plan.key === "free") {
    barEl.style.width = "10%";
    metaEl.textContent = "Ucretsiz hesap aktif. Paket secerek oyun yukleme ve indirme haklarini acabilirsin.";
  } else if (!Number.isFinite(plan.limit)) {
    barEl.style.width = "100%";
    metaEl.textContent = `Sinirsiz paket aktif • Kutuphane/Yukleme: ${usedCount} oyun`;
  } else {
    const pct = Math.min(100, Math.round((usedCount / plan.limit) * 100));
    barEl.style.width = `${pct}%`;
    metaEl.textContent = `Kullanilan Hak: ${usedCount} / ${plan.limit} Oyun`;
  }
}

function renderFeatured() {
  const featuredList = state.games.filter((g) => g.featured);
  const pool = featuredList.length ? featuredList : state.games.slice(0, 3);
  if (activeFeaturedIndex >= pool.length) activeFeaturedIndex = 0;

  const current = pool[activeFeaturedIndex];
  const shots = current.screenshots && current.screenshots.length ? current.screenshots : [current.cover];
  if (activeShotIndex >= shots.length) activeShotIndex = 0;

  const tabsEl = document.getElementById("featuredTabs");
  tabsEl.innerHTML = pool
    .map(
      (game, idx) => `
      <button type="button" class="featured-tab-btn ${idx === activeFeaturedIndex ? "active" : ""}" data-feat-idx="${idx}">
        ${escapeHtml(game.title)}
      </button>
    `
    )
    .join("");

  tabsEl.querySelectorAll("[data-feat-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFeaturedIndex = Number(btn.dataset.featIdx);
      activeShotIndex = 0;
      renderFeatured();
    });
  });

  const showcaseEl = document.getElementById("featuredShowcase");
  showcaseEl.innerHTML = `
    <div class="featured-main-media" data-open-game="${current.id}">
      <img src="${shots[activeShotIndex]}" alt="${escapeHtml(current.title)}" />
    </div>
    <div class="featured-info-panel">
      <div>
        <span class="genre-tag">${escapeHtml(current.category)}</span>
        <h3 class="featured-game-title">${escapeHtml(current.title)}</h3>
        <p class="featured-game-desc">${escapeHtml(current.shortDesc)}</p>
        <div class="thumbs-4x4">
          ${shots
            .slice(0, 4)
            .map(
              (src, i) => `
              <button type="button" class="thumb-shot ${i === activeShotIndex ? "active" : ""}" data-shot-idx="${i}">
                <img src="${src}" alt="${escapeHtml(current.title)} ekran goruntusu ${i + 1}" />
              </button>
            `
            )
            .join("")}
        </div>
      </div>
      <div class="featured-footer-bar">
        <span class="game-meta-line">${escapeHtml(current.meta)}</span>
        <button type="button" class="btn-crimson-sm" data-open-game="${current.id}">Detay ve Indir</button>
      </div>
    </div>
  `;

  showcaseEl.querySelectorAll("[data-shot-idx]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      activeShotIndex = Number(btn.dataset.shotIdx);
      renderFeatured();
    });
  });

  showcaseEl.querySelectorAll("[data-open-game]").forEach((el) => {
    el.addEventListener("click", () => openGameModal(el.dataset.openGame));
  });
}

function getFilteredGames() {
  return state.games.filter((g) => {
    const matchesCat = activeCategory === "all" || g.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      g.title.toLowerCase().includes(q) ||
      g.category.toLowerCase().includes(q) ||
      g.shortDesc.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });
}

function renderGameCard(game) {
  const inWish = state.wishlist.includes(game.id);
  const inLib = state.library.includes(game.id);

  return `
    <article class="game-card">
      <div class="game-cover-wrap" data-open-game="${game.id}">
        <img src="${game.cover}" alt="${escapeHtml(game.title)}" loading="lazy" />
      </div>
      <div class="game-card-body">
        <div class="game-card-top">
          <h3 class="game-card-title" data-open-game="${game.id}">${escapeHtml(game.title)}</h3>
          <span class="genre-tag">${escapeHtml(game.category)}</span>
        </div>
        <div class="game-meta-line">${escapeHtml(game.meta)}</div>
        <p class="game-card-desc">${escapeHtml(game.shortDesc)}</p>
        <div class="game-card-actions">
          <button type="button" class="btn-crimson-sm" style="flex:1" data-open-game="${game.id}">
            ${inLib ? "Kutuphanede • Incele" : "Incele / Indir"}
          </button>
          <button type="button" class="btn-soft ${inWish ? "active" : ""}" data-wish-id="${game.id}" title="Istek Listesi">
            ${inWish ? "♥" : "+"}
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderCatalog() {
  const list = getFilteredGames();
  const grid = document.getElementById("gamesGrid");

  if (!list.length) {
    grid.innerHTML = `<p class="section-desc">Bu filtre veya arama kriterine uygun oyun bulunamadi.</p>`;
    return;
  }

  grid.innerHTML = list.map(renderGameCard).join("");
  bindCardEvents(grid);
}

function renderSubLists() {
  const libGrid = document.getElementById("libraryGrid");
  const wishGrid = document.getElementById("wishlistGrid");

  const libGames = state.games.filter((g) => state.library.includes(g.id));
  const wishGames = state.games.filter((g) => state.wishlist.includes(g.id));

  libGrid.innerHTML = libGames.length
    ? libGames.map(renderGameCard).join("")
    : `<p class="section-desc">Kutuphanende henuz oyun yok. Magazadan bir oyunu kutuphanene ekleyebilirsin.</p>`;

  wishGrid.innerHTML = wishGames.length
    ? wishGames.map(renderGameCard).join("")
    : `<p class="section-desc">Istek listen su an bos.</p>`;

  bindCardEvents(libGrid);
  bindCardEvents(wishGrid);
}

function bindCardEvents(container) {
  container.querySelectorAll("[data-open-game]").forEach((el) => {
    el.addEventListener("click", () => openGameModal(el.dataset.openGame));
  });
  container.querySelectorAll("[data-wish-id]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleWishlist(btn.dataset.wishId);
    });
  });
}

function toggleWishlist(gameId) {
  const idx = state.wishlist.indexOf(gameId);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast("Istek listesinden cikarildi.");
  } else {
    state.wishlist.push(gameId);
    showToast("Istek listesine eklendi.");
  }
  saveState();
  renderAuthAndQuota();
  renderCatalog();
  renderSubLists();
}

function canAcquireOrUploadMore() {
  if (!state.user) {
    showToast("Once giris yapmali veya paket secmelisin.");
    openAuthModal("login");
    return false;
  }
  const plan = getPlanInfo();
  if (plan.key === "free") {
    showToast("25 TL (10 Oyun) veya 150 TL (Sinirsiz) paket secmelisin.");
    switchView("packages");
    return false;
  }
  if (Number.isFinite(plan.limit) && state.library.length >= plan.limit) {
    showToast(`25 TL paket limitine (${plan.limit} oyun) ulastin. Sinirsiz pakete gecebilirsin.`);
    switchView("packages");
    return false;
  }
  return true;
}

function openGameModal(gameId) {
  const game = state.games.find((g) => g.id === gameId);
  if (!game) return;

  const inLib = state.library.includes(game.id);
  const gameReviews = state.reviews[game.id] || [];
  const modal = document.getElementById("gameModal");
  const content = document.getElementById("gameModalContent");

  content.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
      <span class="genre-tag">${escapeHtml(game.category)}</span>
      <span class="game-meta-line">${escapeHtml(game.meta)}</span>
    </div>
    <h2 style="margin:0 0 10px;font-family:'Chakra Petch',sans-serif;">${escapeHtml(game.title)}</h2>
    <img src="${game.cover}" alt="${escapeHtml(game.title)}" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:6px;margin-bottom:12px;" />
    <p style="margin:0 0 12px;color:var(--ink-secondary);">${escapeHtml(game.description)}</p>
    <div class="patch-box">
      <strong>Yama / Surum Notu:</strong> ${escapeHtml(game.patchNotes || "Standart surum.")}
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px;">
      <button type="button" class="btn-crimson" id="modalAddOrDownloadBtn">
        ${inLib ? "Kutuphanede • Indirme Baglantisini Ac" : "Kutuphaneye Ekle ve Indir"}
      </button>
      <a class="btn-soft" href="${escapeHtml(game.downloadUrl)}" target="_blank" rel="noopener noreferrer">
        Dogrudan Indir
      </a>
    </div>

    <hr style="border:none;border-top:1px solid var(--border-light);margin:16px 0;" />
    <h3 style="margin:0 0 10px;font-size:1rem;">Oyuncu Yorumlari (${gameReviews.length})</h3>
    <form id="reviewForm" class="stack-form" style="margin-bottom:12px;">
      <div class="two-col-form">
        <input type="text" id="revAuthor" placeholder="Takma adin" required />
        <select id="revScore">
          <option value="5/5">5/5 - Harika</option>
          <option value="4/5">4/5 - Iyi</option>
          <option value="3/5">3/5 - Orta</option>
        </select>
      </div>
      <input type="text" id="revText" placeholder="Oyun hakkindaki yorumunu yaz..." required />
      <button type="submit" class="btn-soft" style="align-self:flex-start;">Yorum Gonder</button>
    </form>
    <div class="reviews-list">
      ${
        gameReviews.length
          ? gameReviews
              .map(
                (r) => `
              <div class="review-item">
                <strong>${escapeHtml(r.author)}</strong> • <span style="color:var(--crimson);font-weight:700;">${escapeHtml(r.score)}</span>
                <p style="margin:4px 0 0;color:var(--ink-secondary);">${escapeHtml(r.text)}</p>
              </div>
            `
              )
              .join("")
          : `<p class="section-desc">Henuz yorum yapilmamis. Ilk yorumu sen birak!</p>`
      }
    </div>
  `;

  document.getElementById("modalAddOrDownloadBtn").addEventListener("click", () => {
    if (!inLib && !canAcquireOrUploadMore()) return;
    if (!inLib) {
      state.library.push(game.id);
      saveState();
      renderAuthAndQuota();
      renderCatalog();
      renderSubLists();
      showToast(`${game.title} kutuphanene eklendi!`);
    }
    window.open(game.downloadUrl, "_blank", "noopener,noreferrer");
  });

  document.getElementById("reviewForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const author = document.getElementById("revAuthor").value.trim();
    const score = document.getElementById("revScore").value;
    const text = document.getElementById("revText").value.trim();
    if (!author || !text) return;

    if (!state.reviews[game.id]) state.reviews[game.id] = [];
    state.reviews[game.id].unshift({ author, score, text });
    saveState();
    openGameModal(game.id);
    showToast("Yorumun eklendi.");
  });

  modal.classList.add("open");
}

function openAuthModal(mode = "login") {
  authMode = mode;
  const modal = document.getElementById("authModal");
  const emailGroup = document.getElementById("emailFieldGroup");
  const submitBtn = document.getElementById("authSubmitBtn");

  modal.querySelectorAll(".auth-tab").forEach((t) => {
    t.classList.toggle("active", t.dataset.authMode === mode);
  });

  if (mode === "register") {
    emailGroup.classList.remove("hidden");
    submitBtn.textContent = "Kayit Ol";
  } else {
    emailGroup.classList.add("hidden");
    submitBtn.textContent = "Giris Yap";
  }

  modal.classList.add("open");
}

function openUploadModal() {
  if (!canAcquireOrUploadMore()) return;
  const plan = getPlanInfo();
  const notice = document.getElementById("uploadQuotaNotice");
  notice.textContent = Number.isFinite(plan.limit)
    ? `Aktif paket: ${plan.label} (${state.library.length}/${plan.limit} hak kullanildi)`
    : `Aktif paket: ${plan.label} (Sinirsiz oyun yukleme aktif)`;
  document.getElementById("uploadModal").classList.add("open");
}

function switchView(viewName) {
  document.querySelectorAll(".view-section").forEach((sec) => {
    sec.classList.toggle("active", sec.id === `view-${viewName}`);
  });
  document.querySelectorAll(".nav-link").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });
  renderSubLists();
}

function setCategoryFilter(cat) {
  activeCategory = cat;
  document.querySelectorAll("#categoryPills .pill").forEach((p) => {
    p.classList.toggle("active", p.dataset.category === cat);
  });
  document.getElementById("catalogTitle").textContent =
    cat === "all" ? "Magaza Katalogu" : `Kategori: ${cat}`;
  switchView("store");
  renderCatalog();
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderAll() {
  renderAuthAndQuota();
  renderFeatured();
  renderCatalog();
  renderSubLists();
}

document.addEventListener("DOMContentLoaded", () => {
  renderAll();

  document.querySelectorAll(".nav-link").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.querySelectorAll(".sub-btn").forEach((btn) => {
    btn.addEventListener("click", () => setCategoryFilter(btn.dataset.filter));
  });

  document.querySelectorAll("#categoryPills .pill").forEach((pill) => {
    pill.addEventListener("click", () => setCategoryFilter(pill.dataset.category));
  });

  document.getElementById("searchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    searchQuery = document.getElementById("searchInput").value;
    switchView("store");
    renderCatalog();
  });

  document.getElementById("searchInput").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderCatalog();
  });

  document.getElementById("heroGoPackagesBtn").addEventListener("click", () => switchView("packages"));
  document.getElementById("heroFeaturedBtn").addEventListener("click", () => {
    const first = state.games[0];
    if (first) openGameModal(first.id);
  });

  document.querySelectorAll("[data-select-plan]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!state.user) {
        showToast("Paket secmek icin once giris yap veya kayit ol.");
        openAuthModal("register");
        return;
      }
      const planKey = btn.dataset.selectPlan;
      state.user.plan = planKey;
      saveState();
      renderAuthAndQuota();
      showToast(`${PLAN_CONFIG[planKey].label} hesabina tanimlandi!`);
      switchView("store");
    });
  });

  document.getElementById("openLoginBtn")?.addEventListener("click", () => openAuthModal("login"));
  document.getElementById("openRegisterBtn")?.addEventListener("click", () => openAuthModal("register"));
  document.getElementById("closeAuthModal").addEventListener("click", () => {
    document.getElementById("authModal").classList.remove("open");
  });

  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => openAuthModal(tab.dataset.authMode));
  });

  document.getElementById("authForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("authUsername").value.trim();
    if (!username) return;
    state.user = {
      username,
      plan: state.user?.plan || "free"
    };
    saveState();
    document.getElementById("authModal").classList.remove("open");
    renderAuthAndQuota();
    showToast(`Hos geldin, ${username}!`);
  });

  document.getElementById("openUploadModalBtn").addEventListener("click", openUploadModal);
  document.getElementById("closeUploadModal").addEventListener("click", () => {
    document.getElementById("uploadModal").classList.remove("open");
  });

  document.getElementById("uploadGameForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!canAcquireOrUploadMore()) return;

    const title = document.getElementById("upTitle").value.trim();
    const category = document.getElementById("upCategory").value;
    const meta = document.getElementById("upMeta").value.trim() || "v1.0 • 500 MB";
    const coverInput = document.getElementById("upCover").value.trim();
    const downloadUrl = document.getElementById("upDownload").value.trim();
    const description = document.getElementById("upDesc").value.trim();

    const cover = coverInput || makeArtDataUri(title, `${category} • ${meta}`, "#d91e2a");
    const id = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString().slice(-4)}`;

    const newGame = {
      id,
      title,
      category,
      meta,
      featured: false,
      shortDesc: description.slice(0, 120),
      description,
      patchNotes: "v1.0: GEN kataloguna eklendi.",
      downloadUrl,
      cover,
      screenshots: [cover, makeArtDataUri(title, "Oyun Ici Gorunum 2", "#b7141f")]
    };

    state.games.unshift(newGame);
    state.library.push(id);
    saveState();
    e.target.reset();
    document.getElementById("uploadModal").classList.remove("open");
    renderAll();
    showToast(`"${title}" yayinlandi ve kutuphanene eklendi!`);
  });

  document.getElementById("closeGameModal").addEventListener("click", () => {
    document.getElementById("gameModal").classList.remove("open");
  });

  ["gameModal", "authModal", "uploadModal"].forEach((id) => {
    const backdrop = document.getElementById(id);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.classList.remove("open");
    });
  });
});