
(() => {
  "use strict";

  // 二重読み込み防止
  if (document.getElementById("site-header")) return;

  const SITE_ROOT = "/";
  const GAMES_SCRIPT = `${SITE_ROOT}games.js`;

  // 共通スタイル
  const style = document.createElement("style");
  style.textContent = `
    :root {
      --site-sidebar-w: 250px;
      --site-header-h: 72px;
    }
    @media (max-width: 760px) {
      :root { --site-header-h: 64px; }
    }
    /* ヘッダー・サイドバーの分だけページ本体をずらす */
    html.site-layout {
      box-sizing: border-box;
      padding-top: var(--site-header-h);
      padding-left: var(--site-sidebar-w);
    }
    html.site-layout body {
      min-height: calc(100vh - var(--site-header-h)) !important;
    }
    .site-header, .site-sidebar, .site-nav-panel, .site-nav-backdrop {
      box-sizing: border-box;
      font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Sans", "Noto Sans JP", sans-serif;
      font-weight: 400;
      line-height: 1.5;
      letter-spacing: normal;
      text-align: left;
      text-shadow: none;
      -webkit-user-select: none;
      user-select: none;
    }
    .site-header *, .site-sidebar *, .site-nav-panel * {
      box-sizing: border-box;
    }
    /* ヘッダー */
    .site-header {
      position: fixed;
      top: 0;
      left: var(--site-sidebar-w);
      right: 0;
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      height: var(--site-header-h);
      margin: 0;
      padding: 0 44px;
      border-bottom: 1px solid rgba(255,255,255,.09);
      background: rgba(16,19,28,.92);
      color: #f3f5fb;
      -webkit-backdrop-filter: blur(18px);
      backdrop-filter: blur(18px);
    }
    .site-header-brand {
      display: none;
      align-items: center;
      gap: 9px;
      color: #f3f5fb;
      font-size: 12px;
      font-weight: 800;
      letter-spacing: .1em;
      text-decoration: none;
    }
    .site-brand-mark {
      display: grid;
      place-items: center;
      flex: 0 0 auto;
      width: 44px;
      height: 44px;
      border-radius: 14px;
      background: linear-gradient(135deg, #7c9cff, #a78bfa);
      color: #10131c;
      font-size: 21px;
      font-weight: 800;
      letter-spacing: 0;
      box-shadow: 0 8px 28px rgba(124,156,255,.22);
    }
    .site-header-brand .site-brand-mark {
      width: 32px;
      height: 32px;
      border-radius: 10px;
      font-size: 16px;
      box-shadow: none;
    }
    .site-header-note {
      color: #9aa4b6;
      font-size: 12px;
      letter-spacing: .04em;
    }
    .site-menu-button {
      display: none;
      flex: 0 0 auto;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 5px;
      width: 42px;
      height: 42px;
      margin: 0;
      padding: 0;
      border: 1px solid rgba(255,255,255,.09);
      border-radius: 12px;
      color: #f3f5fb;
      background: #171c28;
      cursor: pointer;
    }
    .site-menu-button span {
      display: block;
      width: 20px;
      height: 2px;
      border-radius: 2px;
      background: currentColor;
      transition: transform .3s ease, opacity .2s ease;
    }
    .site-menu-button[aria-expanded="true"] span:nth-child(1) {
      transform: translateY(7px) rotate(45deg);
    }
    .site-menu-button[aria-expanded="true"] span:nth-child(2) {
      opacity: 0;
    }
    .site-menu-button[aria-expanded="true"] span:nth-child(3) {
      transform: translateY(-7px) rotate(-45deg);
    }
    /* サイドバー */
    .site-sidebar {
      position: fixed;
      inset: 0 auto 0 0;
      z-index: 1010;
      display: flex;
      flex-direction: column;
      width: var(--site-sidebar-w);
      padding: 30px 18px;
      border-right: 1px solid rgba(255,255,255,.09);
      background: rgba(16,19,28,.92);
      color: #f3f5fb;
      -webkit-backdrop-filter: blur(18px);
      backdrop-filter: blur(18px);
    }
    .site-brand {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 0 8px 36px;
      color: #f3f5fb;
      font-weight: 800;
      letter-spacing: .11em;
      text-decoration: none;
    }
    .site-brand small {
      display: block;
      margin-top: 2px;
      color: #9aa4b6;
      font-size: 10px;
      font-weight: 600;
      letter-spacing: .19em;
    }
    .site-sidebar-bottom {
      margin-top: auto;
      padding: 14px 10px 0;
      border-top: 1px solid rgba(255,255,255,.09);
      color: #778196;
      font-size: 11px;
      line-height: 1.7;
    }
    /* ゲーム一覧(サイドバー・スマホメニュー共通) */
    .site-nav-label {
      padding: 12px 10px 14px;
      color: #778196;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: .16em;
    }
    .site-game-nav {
      display: grid;
      gap: 8px;
      overflow-y: auto;
      padding: 0 2px 12px;
    }
    .site-nav-link {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
      min-height: 48px;
      padding: 10px 12px;
      border: 1px solid transparent;
      border-radius: 12px;
      color: #c1cada;
      font-size: 14px;
      text-decoration: none;
      transition: .16s ease;
    }
    .site-nav-link:hover {
      transform: translateX(2px);
      border-color: rgba(124,156,255,.12);
      background: rgba(124,156,255,.08);
      color: #f3f5fb;
    }
    .site-nav-link.active {
      border-color: rgba(124,156,255,.35);
      background: rgba(124,156,255,.16);
      color: #f3f5fb;
    }
    .site-nav-icon {
      display: grid;
      place-items: center;
      width: 28px;
      height: 28px;
      flex: 0 0 28px;
      overflow: hidden;
      border-radius: 7px;
      background: rgba(255,255,255,.06);
      font-size: 19px;
      line-height: 1;
    }
    .site-nav-icon img {
      display: block;
      width: 100%;
      height: 100%;
      margin: 0;
      padding: 0;
      object-fit: contain;
    }
    .site-nav-title {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .site-menu-button:focus-visible,
    .site-nav-link:focus-visible,
    .site-brand:focus-visible,
    .site-header-brand:focus-visible {
      outline: 2px solid #7c9cff;
      outline-offset: 3px;
    }
    /* スマホ用メニュー */
    .site-nav-backdrop {
      position: fixed;
      inset: var(--site-header-h) 0 0;
      z-index: 1001;
      display: none;
      background: rgba(0,0,0,.35);
    }
    .site-nav-backdrop.open {
      display: block;
    }
    .site-nav-panel {
      position: fixed;
      top: var(--site-header-h);
      right: 12px;
      z-index: 1002;
      display: none;
      width: min(310px, calc(100vw - 24px));
      max-height: calc(100vh - var(--site-header-h) - 20px);
      overflow-y: auto;
      padding: 12px;
      border: 1px solid rgba(255,255,255,.09);
      border-radius: 16px;
      background: rgba(23,28,40,.98);
      color: #f3f5fb;
      box-shadow: 0 18px 55px rgba(0,0,0,.45);
    }
    .site-nav-panel.open {
      display: block;
    }
    .site-nav-panel .site-nav-label {
      padding-top: 5px;
    }
    @media (max-width: 760px) {
      html.site-layout {
        padding-left: 0;
      }
      .site-header {
        left: 0;
        justify-content: space-between;
        padding: 0 18px;
      }
      .site-header-brand {
        display: flex;
      }
      .site-header-note,
      .site-sidebar {
        display: none;
      }
      .site-menu-button {
        display: flex;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .site-menu-button span,
      .site-nav-link {
        transition: none;
      }
    }
  `;
  document.head.append(style);

  // ヘッダー生成
  const header = document.createElement("div");
  header.id = "site-header";
  header.className = "site-header";
  header.setAttribute("role", "banner");
  header.innerHTML = `
    <a class="site-header-brand" href="${SITE_ROOT}index.html"
       aria-label="TEAM_1170 ホーム">
      <span class="site-brand-mark">T</span>
      <span>TEAM_1170</span>
    </a>
    <div class="site-header-note">
      A LITTLE PLACE TO PLAY.
    </div>
    <button class="site-menu-button" type="button"
      aria-label="ゲームメニューを開く"
      aria-expanded="false"
      aria-controls="site-nav-panel">
      <span></span>
      <span></span>
      <span></span>
    </button>
  `;
  // サイドバー生成(PC表示)
  const sidebar = document.createElement("aside");
  sidebar.className = "site-sidebar";
  sidebar.setAttribute("aria-label", "ゲームナビゲーション");
  sidebar.innerHTML = `
    <a class="site-brand" href="${SITE_ROOT}index.html"
       aria-label="TEAM_1170 ホーム">
      <span class="site-brand-mark">T</span>
      <span>TEAM_1170<small>MINI GAME COLLECTION</small></span>
    </a>
    <div class="site-nav-label">GAME LIBRARY</div>
    <nav class="site-game-nav" aria-label="ゲーム一覧"></nav>
    <div class="site-sidebar-bottom">
      A LITTLE PLACE TO PLAY.<br>いつでも、気軽に遊ぼう。
    </div>
  `;
  const backdrop = document.createElement("div");
  backdrop.className = "site-nav-backdrop";
  const panel = document.createElement("nav");
  panel.id = "site-nav-panel";
  panel.className = "site-nav-panel";
  panel.setAttribute("aria-label", "ゲームメニュー");
  panel.innerHTML = `
    <div class="site-nav-label">GAME LIBRARY</div>
    <div class="site-game-nav"></div>
  `;
  // ページに挿入(固定配置なので既存レイアウトの流れに影響しない)
  document.body.append(header, sidebar, backdrop, panel);
  document.documentElement.classList.add("site-layout");
  // 本体の表示領域が変わるため、地図などにリサイズを通知
  window.dispatchEvent(new Event("resize"));
  const menuButton = header.querySelector(".site-menu-button");
  const gameNavs = [
    sidebar.querySelector(".site-game-nav"),
    panel.querySelector(".site-game-nav")
  ];

  // メニューを閉じる
  function closeMenu() {
    panel.classList.remove("open");
    backdrop.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "ゲームメニューを開く");
  }

  // メニューを開閉
  menuButton.addEventListener("click", () => {
    const isOpen = !panel.classList.contains("open");

    panel.classList.toggle("open", isOpen);
    backdrop.classList.toggle("open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "ゲームメニューを閉じる" : "ゲームメニューを開く"
    );
  });

  backdrop.addEventListener("click", closeMenu);

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  panel.addEventListener("click", event => {
    if (event.target.closest("a")) closeMenu();
  });

  // 現在のページかどうか判定
  function normalizePath(path) {
    return path.replace(/index\.html$/, "").replace(/\/+$/, "");
  }
  const currentPath = normalizePath(location.pathname);
  // ゲーム一覧の項目を生成
  function createGameLink(game) {
    const link = document.createElement("a");
    link.className = "site-nav-link";
    const url = new URL(game.href, new URL(SITE_ROOT, location.href));
    link.href = url.href;
    if (normalizePath(url.pathname) === currentPath) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
    const icon = document.createElement("span");
    icon.className = "site-nav-icon";
    if (game.icon) {
      const image = document.createElement("img");
      image.src = new URL(game.icon, new URL(SITE_ROOT, location.href)).href;
      image.alt = "";
      image.loading = "lazy";
      image.onerror = () => {
        icon.replaceChildren("🎮");
      };
      icon.append(image);
    } else {
      icon.textContent = "🎮";
    }
    const title = document.createElement("span");
    title.className = "site-nav-title";
    title.textContent = game.title;
    link.append(icon, title);
    return link;
  }
  // ゲーム一覧をサイドバーとメニューに追加
  function renderGameMenu() {
    if (typeof games === "undefined" || !Array.isArray(games)) return;
    const enabledGames = games.filter(game => game.enabled);
    gameNavs.forEach(nav => {
      nav.replaceChildren(...enabledGames.map(createGameLink));
    });
  }
  // games.jsを読み込む
  function loadGames() {
    if (typeof games !== "undefined") {
      renderGameMenu();
      return;
    }

    const existingScript = document.querySelector(
      'script[data-site-games]'
    );

    if (existingScript) {
      existingScript.addEventListener("load", renderGameMenu, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = GAMES_SCRIPT;
    script.dataset.siteGames = "true";
    script.onload = renderGameMenu;
    document.body.append(script);
  }

  loadGames();

})();
