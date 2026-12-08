// Activhome Browser Control Card - release v0.1.2 : CORRECTIF INSTALLATION: hacs.json sans BOM (caractère invisible en tête de fichier) ; HACS refusait la mise à jour (« missing the hacs.json file »). Code de la carte inchangé.
 /**
 * Activhome Browser Control Card (FR) — V20260120-02
 * --------------------------------------------------
 * Objectif: fiabilité + UI utilisateur (pas de jargon) + éditeur HA natif (ha-form)
 *
 * Nom du custom element (NE PLUS JAMAIS CHANGER) :
 *  - type Lovelace:  type: custom:activhome-browser-control-card
 *  - custom element: activhome-browser-control-card
 *  - fichier:        activhome-browser-control-card.js
 *
 * Ressource recommandée:
 * /local/activhome-browser-control-card/activhome-browser-control-card.js?v=20260120-02
 */

(() => {
  const CARD_TYPE = "activhome-browser-control-card";
  const EDITOR_TYPE = "activhome-browser-control-card-editor";
  const CARD_NAME = "Contrôle navigateur (Activhome)";

  // Log de chargement pour éviter les doutes de cache
  console.info(`[Activhome] Browser Control Card chargée: V20260120-02`);

  // Garde-fou: si déjà chargé (cache / double ressource), on ne casse rien
  if (customElements.get(CARD_TYPE)) {
    console.warn(`[Activhome] ${CARD_TYPE} déjà défini — fichier chargé en double ?`);
    return;
  }

  /* ---------------- Presets (identiques à tes autres cartes) ---------------- */
  function stylePresetCss(styleName) {
    const s = (styleName || "transparent").toLowerCase();
    switch (s) {
      case "activhome":
        return `
          ha-card {
            background-color: rgba(0,0,0,0.40);
            border: 1px solid rgba(255,255,255,0.15);
            border-radius: 16px;
            box-shadow: none;
          }`;
      case "glass":
        return `
          ha-card{
            background: rgba(255,255,255,0.10);
            border-radius: 16px;
            box-shadow: none;
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
          }`;
      case "dark_glass":
        return `
          ha-card{
            border-radius: 16px;
            background: rgba(15, 15, 15, 0.55);
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            border: 1px solid rgba(255, 255, 255, 0.12);
          }`;
      case "minimal_matte":
        return `
          ha-card{
            border-radius: 0px;
            background: rgba(15, 15, 15, 0.55);
            background: color-mix(in srgb, var(--ah-accent-color, rgb(15,15,15)) 55%, transparent);
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.45);
            padding: 2px 4px !important;
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            border: none;
          }`;
      case "solid":
        return `
          ha-card{
            background: var(--card-background-color, rgba(0,0,0,0.2));
            border-radius: 16px;
            box-shadow: none;
          }`;
      case "neon_pulse":
        return `
          ha-card {
            border-radius: 16px;
            background: rgba(10, 10, 10, 0.45);
            border: 1px solid rgba(255, 0, 180, 0.4);
            box-shadow:
              0 0 12px rgba(255, 0, 180, 0.5),
              0 0 24px rgba(255, 0, 180, 0.3),
              0 8px 20px rgba(0, 0, 0, 0.4);
            animation: ah_neon_pulse 12s linear infinite;
            transition: box-shadow 0.4s ease, border-color 0.4s ease, background 0.4s ease;
            will-change: box-shadow, border-color;
          }
          @keyframes ah_neon_pulse {
            0% { border-color: rgba(255, 0, 180, 0.5); box-shadow: 0 0 12px rgba(255, 0, 180, 0.6), 0 0 24px rgba(255, 0, 180, 0.35), 0 8px 20px rgba(0, 0, 0, 0.4); }
            25% { border-color: rgba(0, 180, 255, 0.5); box-shadow: 0 0 12px rgba(0, 180, 255, 0.6), 0 0 24px rgba(0, 180, 255, 0.35), 0 8px 20px rgba(0, 0, 0, 0.4); }
            50% { border-color: rgba(0, 255, 120, 0.5); box-shadow: 0 0 12px rgba(0, 255, 120, 0.6), 0 0 24px rgba(0, 255, 120, 0.35), 0 8px 20px rgba(0, 0, 0, 0.4); }
            75% { border-color: rgba(255, 140, 0, 0.5); box-shadow: 0 0 12px rgba(255, 140, 0, 0.6), 0 0 24px rgba(255, 140, 0, 0.35), 0 8px 20px rgba(0, 0, 0, 0.4); }
            100% { border-color: rgba(255, 0, 180, 0.5); box-shadow: 0 0 12px rgba(255, 0, 180, 0.6), 0 0 24px rgba(255, 0, 180, 0.35), 0 8px 20px rgba(0, 0, 0, 0.4); }
          }`;
      case "neon_glow":
        return `
          ha-card{
            --ah-accent: var(--ah-accent-color, var(--primary-color, #00ffff));
            border-radius: 16px;
            background: rgba(10, 10, 10, 0.45);
            border: 1px solid color-mix(in oklab, var(--ah-accent) 55%, transparent);
            box-shadow: 0 0 10px color-mix(in oklab, var(--ah-accent) 55%, transparent), 0 0 20px color-mix(in oklab, var(--ah-accent) 35%, transparent), 0 8px 20px rgba(0, 0, 0, 0.4);
            transition: box-shadow 0.3s ease;
          }
          ha-card:hover{
            box-shadow: 0 0 14px color-mix(in oklab, var(--ah-accent) 70%, transparent), 0 0 26px color-mix(in oklab, var(--ah-accent) 45%, transparent), 0 10px 24px rgba(0, 0, 0, 0.45);
          }`;
      case "primary_breathe":
        return `
          ha-card{
            --ah-accent: var(--ah-accent-color, var(--primary-color));
            border-radius: 16px;
            background: linear-gradient(120deg, color-mix(in oklab, var(--ah-accent) 20%, rgba(12,12,12,0.55)), rgba(12,12,12,0.55));
            border: 1px solid color-mix(in oklab, var(--ah-accent) 60%, transparent);
            box-shadow: 0 0 10px color-mix(in oklab, var(--ah-accent) 40%, transparent), 0 8px 20px rgba(0, 0, 0, 0.40);
            transition: box-shadow 0.25s ease, border-color 0.25s ease, background 0.25s ease;
            animation: ah_breathe 5.5s ease-in-out infinite;
            will-change: transform, box-shadow;
            transform: translateZ(0);
          }
          @keyframes ah_breathe {
            0% { transform: translateZ(0) scale(1.00); }
            50% { transform: translateZ(0) scale(1.01); }
            100% { transform: translateZ(0) scale(1.00); }
          }`;
      case "primary_tint":
        return `
          ha-card{
            --ah-accent: var(--ah-accent-color, var(--primary-color));
            border-radius: 16px;
            background: linear-gradient(120deg, color-mix(in oklab, var(--ah-accent) 18%, rgba(12,12,12,0.55)), rgba(12,12,12,0.55));
            border: 1px solid color-mix(in oklab, var(--ah-accent) 65%, transparent);
            box-shadow: 0 0 12px color-mix(in oklab, var(--ah-accent) 45%, transparent), 0 8px 20px rgba(0, 0, 0, 0.40);
            transition: box-shadow 0.25s ease, border-color 0.25s ease, background 0.25s ease;
          }
          ha-card:hover{
            box-shadow: 0 0 16px color-mix(in oklab, var(--ah-accent) 60%, transparent), 0 10px 24px rgba(0, 0, 0, 0.42);
            border-color: color-mix(in oklab, var(--ah-accent) 80%, transparent);
          }`;
      case "transparent":
      default:
        return `
          ha-card{
            background: rgba(0,0,0,0);
            border: none;
            box-shadow: none;
          }`;
    }
  }

  /* ---------------- Détection fonctionnalités ---------------- */
  let cssZoomSupported = true;
  try {
    cssZoomSupported = !!(window.CSS && CSS.supports && CSS.supports("zoom", "1"));
  } catch (e) {
    cssZoomSupported = true;
  }

  // iOS / iPadOS (y compris iPadOS qui se déclare parfois comme Mac)
  function isIOSLike() {
    try {
      const ua = navigator.userAgent || "";
      const platform = navigator.platform || "";
      const maxTouch = navigator.maxTouchPoints || 0;
      return /iPad|iPhone|iPod/i.test(ua) || (platform === "MacIntel" && maxTouch > 1);
    } catch (e) {
      return false;
    }
  }

  // Sur iPad/iPhone, les gestes système (centre de contrôle / notifications) peuvent capturer
  // le tout premier bord de l'écran. On décale la zone d'appui long pour rester fiable.
  const AH_IOS_LIKE = isIOSLike();
  const AH_TOP_EDGE_GUARD = AH_IOS_LIKE ? 28 : 0;     // px
  const AH_BOTTOM_EDGE_GUARD = AH_IOS_LIKE ? 20 : 0;  // px

  /* ---------------- Helpers DOM HA (navbar/sidebar) ---------------- */
  function getHaRoots() {
    const ha = document.querySelector("body > home-assistant");
    const ha_main = ha?.shadowRoot?.querySelector("home-assistant-main");
    const ha_panel_lovelace = ha_main?.shadowRoot?.querySelector("ha-panel-lovelace");
    return { ha, ha_main, ha_panel_lovelace };
  }

  function tryGetHuiRoot(ha_panel_lovelace) {
    try {
      const huiRoot = ha_panel_lovelace?.shadowRoot?.querySelector("hui-root");
      return huiRoot?.shadowRoot || null;
    } catch (e) {
      return null;
    }
  }

  function hideNavbar(shouldHide) {
    try {
      const { ha_panel_lovelace } = getHaRoots();
      if (!ha_panel_lovelace) return;

      const huiRoot = tryGetHuiRoot(ha_panel_lovelace);
      if (!huiRoot) return;

      const view = huiRoot.querySelector("#view");
      let appToolbar = huiRoot.querySelector("app-toolbar");
      if (!appToolbar) appToolbar = huiRoot.querySelector("div.toolbar");
      if (!appToolbar || !view) return;

      if (shouldHide) {
        appToolbar.style.setProperty("display", "none", "important");
        view.style.minHeight = "100vh";
        view.style.marginTop = "0";
        view.style.paddingTop = "0";
      } else {
        appToolbar.style.removeProperty("display");
        view.style.removeProperty("min-height");
        view.style.removeProperty("margin-top");
        view.style.removeProperty("padding-top");
      }
      window.dispatchEvent(new Event("resize"));
    } catch (e) {}
  }

  function hideSidebar(shouldHide) {
    try {
      const { ha_panel_lovelace } = getHaRoots();
      const ha_menu_button = ha_panel_lovelace?.shadowRoot
        ?.querySelector("hui-root")
        ?.shadowRoot?.querySelector("ha-menu-button");

      if (ha_menu_button) {
        if (shouldHide) ha_menu_button.style.setProperty("display", "none", "important");
        else ha_menu_button.style.removeProperty("display");
      }
    } catch (e) {}

    try {
      const { ha_main } = getHaRoots();
      const sidebar = ha_main?.shadowRoot
        ?.querySelector("ha-drawer")
        ?.shadowRoot?.querySelector("aside");

      if (!sidebar || !ha_main) return;

      if (shouldHide) {
        sidebar.style.maxWidth = "0px";
        ha_main.style.setProperty("--mdc-drawer-width", "env(safe-area-inset-left)");
      } else {
        sidebar.style.maxWidth = "";
        ha_main.style.removeProperty("--mdc-drawer-width");
      }
      window.dispatchEvent(new Event("resize"));
    } catch (e) {}
  }

  // Fallback CSS global
  const GLOBAL_STYLE_ID = "ah-bcc-global-style";
  function ensureGlobalStyle() {
    if (document.getElementById(GLOBAL_STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = GLOBAL_STYLE_ID;
    style.textContent = `
      html.ah-bcc-hide-navbar home-assistant app-header,
      html.ah-bcc-hide-navbar home-assistant app-toolbar,
      html.ah-bcc-hide-navbar home-assistant ha-panel-lovelace app-header,
      html.ah-bcc-hide-navbar home-assistant ha-panel-lovelace app-toolbar,
      html.ah-bcc-hide-navbar home-assistant ha-panel-lovelace div.toolbar {
        display:none !important;
      }

      html.ah-bcc-hide-sidebar home-assistant ha-drawer,
      html.ah-bcc-hide-sidebar home-assistant ha-drawer aside,
      html.ah-bcc-hide-sidebar home-assistant ha-sidebar {
        display:none !important;
      }

      html.ah-bcc-hide-sidebar home-assistant ha-app-layout{
        --mdc-drawer-width: 0px !important;
        --app-drawer-width: 0px !important;
      }
    `;
    document.head.appendChild(style);
  }
  function setGlobalHideNavbar(on) {
    ensureGlobalStyle();
    document.documentElement.classList.toggle("ah-bcc-hide-navbar", !!on);
  }
  function setGlobalHideSidebar(on) {
    ensureGlobalStyle();
    document.documentElement.classList.toggle("ah-bcc-hide-sidebar", !!on);
  }


  /* ---------------- Réapplication robuste (SPA + iOS + distant) ---------------- */

  const AH_BCC_CONVERGE = (window.__ah_bcc_converge = window.__ah_bcc_converge || {
    running: false,
    timer: null,
    stableHits: 0,
    lastTargetN: null,
    lastTargetS: null,
  });

  function _getToolbarEl() {
    try {
      const { ha_panel_lovelace } = getHaRoots();
      if (!ha_panel_lovelace) return null;
      const huiRoot = tryGetHuiRoot(ha_panel_lovelace);
      if (!huiRoot) return null;
      let appToolbar = huiRoot.querySelector('app-toolbar');
      if (!appToolbar) appToolbar = huiRoot.querySelector('div.toolbar');
      return appToolbar || null;
    } catch (e) {
      return null;
    }
  }

  function _getSidebarEls() {
    try {
      const { ha_panel_lovelace, ha_main } = getHaRoots();
      const menuBtn = ha_panel_lovelace?.shadowRoot
        ?.querySelector('hui-root')
        ?.shadowRoot?.querySelector('ha-menu-button') || null;

      const aside = ha_main?.shadowRoot
        ?.querySelector('ha-drawer')
        ?.shadowRoot?.querySelector('aside') || null;

      return { menuBtn, aside };
    } catch (e) {
      return { menuBtn: null, aside: null };
    }
  }

  function _isHiddenByStyle(el) {
    if (!el) return null;
    try {
      const cs = getComputedStyle(el);
      return cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0';
    } catch (e) {
      return null;
    }
  }

  function _domMatchesTarget({ navbarHidden, sidebarHidden }) {
    // On considère "match" uniquement si les éléments existent et que leur état visuel correspond.
    let navOk = true;
    let sideOk = true;

    const tb = _getToolbarEl();
    if (tb) {
      const hidden = _isHiddenByStyle(tb);
      navOk = (hidden === null) ? false : (navbarHidden ? hidden : !hidden);
    } else {
      // Toolbar pas encore montée -> pas match
      navOk = false;
    }

    const { menuBtn, aside } = _getSidebarEls();
    // menu button
    if (menuBtn) {
      const hidden = _isHiddenByStyle(menuBtn);
      sideOk = (hidden === null) ? false : (sidebarHidden ? hidden : !hidden);
    } else {
      sideOk = false;
    }

    // aside du drawer : si présent, il doit aussi correspondre
    if (aside) {
      const hidden = _isHiddenByStyle(aside);
      const ok = (hidden === null) ? false : (sidebarHidden ? hidden : !hidden);
      sideOk = sideOk && ok;
    }

    return navOk && sideOk;
  }

  function reapplyKioskNow() {
    // CSS global (le plus fiable)
    setGlobalHideNavbar(AH_BCC_GLOBAL.navbar_hidden);
    setGlobalHideSidebar(AH_BCC_GLOBAL.sidebar_hidden);

    // Best-effort DOM
    hideNavbar(AH_BCC_GLOBAL.navbar_hidden);
    hideSidebar(AH_BCC_GLOBAL.sidebar_hidden);
  }

  function stopConvergeLoop() {
    AH_BCC_CONVERGE.running = false;
    AH_BCC_CONVERGE.stableHits = 0;
    if (AH_BCC_CONVERGE.timer) {
      clearTimeout(AH_BCC_CONVERGE.timer);
      AH_BCC_CONVERGE.timer = null;
    }
  }

  function convergeKioskToTarget({ navbarHidden, sidebarHidden, maxMs = 4500, intervalMs = 120, stableNeeded = 2 } = {}) {
    const targetN = !!navbarHidden;
    const targetS = !!sidebarHidden;

    AH_BCC_CONVERGE.lastTargetN = targetN;
    AH_BCC_CONVERGE.lastTargetS = targetS;

    const startedAt = Date.now();

    const tick = () => {
      if (!AH_BCC_CONVERGE.running) return;

      // Applique à chaque tick (HA peut recréer des nodes)
      reapplyKioskNow();

      const match = _domMatchesTarget({ navbarHidden: targetN, sidebarHidden: targetS });
      if (match) AH_BCC_CONVERGE.stableHits += 1;
      else AH_BCC_CONVERGE.stableHits = 0;

      // Stabilisé (2 ticks consécutifs par défaut) => stop
      if (AH_BCC_CONVERGE.stableHits >= stableNeeded) {
        stopConvergeLoop();
        return;
      }

      // Timeout => stop (on évite toute boucle infinie)
      if ((Date.now() - startedAt) >= maxMs) {
        stopConvergeLoop();
        return;
      }

      AH_BCC_CONVERGE.timer = setTimeout(tick, intervalMs);
    };

    // Redémarrage propre (pas de boucle concurrente)
    stopConvergeLoop();
    AH_BCC_CONVERGE.running = true;
    AH_BCC_CONVERGE.timer = setTimeout(tick, 0);
  }

  function requestConverge() {
    // Converge uniquement si on a un objectif (kiosk partiel ou total)
    convergeKioskToTarget({
      navbarHidden: AH_BCC_GLOBAL.navbar_hidden,
      sidebarHidden: AH_BCC_GLOBAL.sidebar_hidden,
    });
  }

  const AH_BCC_OBSERVER = (window.__ah_bcc_observer = window.__ah_bcc_observer || {
    installed: false,
    mo: null,
    observed: new Set(),
  });

  function _observeNode(node) {
    try {
      if (!node || AH_BCC_OBSERVER.observed.has(node)) return;
      AH_BCC_OBSERVER.mo.observe(node, { childList: true, subtree: true });
      AH_BCC_OBSERVER.observed.add(node);
    } catch (e) {}
  }

  function _attachObserversToHaRoots() {
    try {
      const { ha, ha_main, ha_panel_lovelace } = getHaRoots();
      _observeNode(document.body);
      if (ha) _observeNode(ha);
      if (ha?.shadowRoot) _observeNode(ha.shadowRoot);
      if (ha_main) _observeNode(ha_main);
      if (ha_main?.shadowRoot) _observeNode(ha_main.shadowRoot);
      if (ha_panel_lovelace) _observeNode(ha_panel_lovelace);
      if (ha_panel_lovelace?.shadowRoot) _observeNode(ha_panel_lovelace.shadowRoot);

      const huiRoot = tryGetHuiRoot(ha_panel_lovelace);
      if (huiRoot) _observeNode(huiRoot);
    } catch (e) {}
  }

  function updateKioskObserver() {
    const shouldRun = !!(AH_BCC_GLOBAL.navbar_hidden || AH_BCC_GLOBAL.sidebar_hidden);

    if (!shouldRun) {
      // Kiosk off : on coupe l'observer pour éviter toute charge inutile.
      if (AH_BCC_OBSERVER.mo) {
        try { AH_BCC_OBSERVER.mo.disconnect(); } catch (e) {}
      }
      AH_BCC_OBSERVER.installed = false;
      AH_BCC_OBSERVER.mo = null;
      AH_BCC_OBSERVER.observed = new Set();
      stopConvergeLoop();
      return;
    }

    if (AH_BCC_OBSERVER.installed) {
      _attachObserversToHaRoots();
      return;
    }

    try {
      AH_BCC_OBSERVER.mo = new MutationObserver(() => {
        // Si HA reconstruit toolbar/sidebar, on relance une convergence courte
        if (AH_BCC_GLOBAL.navbar_hidden || AH_BCC_GLOBAL.sidebar_hidden) {
          // On observe aussi les nouveaux shadowRoots si besoin
          _attachObserversToHaRoots();
          requestConverge();
        }
      });
      AH_BCC_OBSERVER.installed = true;
      _attachObserversToHaRoots();
    } catch (e) {
      // Si MutationObserver indispo, on reste avec la convergence sur navigation
      AH_BCC_OBSERVER.installed = false;
      AH_BCC_OBSERVER.mo = null;
    }
  }



  // Détecte les changements de navigation SPA (Home Assistant)
  (function hookLocationChange() {
    if (window.__ah_bcc_location_hooked) return;
    window.__ah_bcc_location_hooked = true;
    const _pushState = history.pushState;
    const _replaceState = history.replaceState;
    const fire = () => window.dispatchEvent(new Event("locationchange"));
    history.pushState = function () { _pushState.apply(this, arguments); fire(); };
    history.replaceState = function () { _replaceState.apply(this, arguments); fire(); };
    window.addEventListener("popstate", fire);
    window.addEventListener("hashchange", fire);
  })();

  // Restore kiosk state (persisted) and re-apply on navigation
    // État global (permet de désactiver le Kiosk même si la carte n'est pas affichée)
  const AH_BCC_GLOBAL = (window.__ah_bcc_global = window.__ah_bcc_global || {
    navbar_hidden: false,
    sidebar_hidden: false,
    unlocked_until: 0,   // timestamp ms
    pin: "",             // dernier PIN connu (si défini dans une carte)
  });

  // Persistance locale (par appareil/navigateur)
  const AH_BCC_STORAGE_KEY = "ah_bcc_kiosk_state_v1";

  function loadPersistedKiosk() {
    try {
      const raw = localStorage.getItem(AH_BCC_STORAGE_KEY);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      if (!obj || typeof obj !== "object") return null;
      return { navbar_hidden: !!obj.navbar_hidden, sidebar_hidden: !!obj.sidebar_hidden };
    } catch (e) {
      return null;
    }
  }

  function savePersistedKiosk(navbar_hidden, sidebar_hidden) {
    try {
      localStorage.setItem(
        AH_BCC_STORAGE_KEY,
        JSON.stringify({ navbar_hidden: !!navbar_hidden, sidebar_hidden: !!sidebar_hidden, ts: Date.now() })
      );
    } catch (e) {}
  }


(function restoreKioskFromStorage() {
  ensureGlobalStyle();

  const st = loadPersistedKiosk();
  if (st) {
    AH_BCC_GLOBAL.navbar_hidden = !!st.navbar_hidden;
    AH_BCC_GLOBAL.sidebar_hidden = !!st.sidebar_hidden;

    // Active/désactive l'observer selon l'état
    updateKioskObserver();

    // Convergence immédiate (utile au démarrage, surtout iOS/distant)
    requestConverge();
  } else {
    updateKioskObserver();
  }

  window.addEventListener('locationchange', () => {
    // Après navigation SPA : si kiosk actif, on converge (DOM reconstruit)
    updateKioskObserver();
    if (AH_BCC_GLOBAL.navbar_hidden || AH_BCC_GLOBAL.sidebar_hidden) {
      requestConverge();
    }
  });
})();





  function isUnlockedNow() {
    return Date.now() < (AH_BCC_GLOBAL.unlocked_until || 0);
  }

  function rememberPin(pin) {
    if (typeof pin === "string") AH_BCC_GLOBAL.pin = pin;
  }

  function grantTemporaryUnlock(minutes) {
    const m = Number(minutes);
    if (!Number.isFinite(m) || m <= 0) return;
    AH_BCC_GLOBAL.unlocked_until = Date.now() + m * 60 * 1000;
  }

  function applyKioskState(navbarHidden, sidebarHidden) {
    const n = !!navbarHidden;
    const s = !!sidebarHidden;

    AH_BCC_GLOBAL.navbar_hidden = n;
    AH_BCC_GLOBAL.sidebar_hidden = s;

    // CSS global: survive navigation between dashboards/views
    setGlobalHideNavbar(n);
    setGlobalHideSidebar(s);

    // Persist across app restart
    savePersistedKiosk(n, s);

    // Best-effort DOM tweaks (depends on HA version/panel)
    hideNavbar(n);
    hideSidebar(s);

    // Observer uniquement quand kiosk actif
    updateKioskObserver();

    // Convergence (iOS/distant): s'assure que le DOM finit dans le bon état
    if (n || s) {
      requestConverge();
    } else {
      // Si on sort du kiosk, on remet aussi au propre
      stopConvergeLoop();
    }
  }

  async function askPinIfNeeded(pin, actionLabel) {
    if (!pin) return true;
    if (isUnlockedNow()) return true;

    const entered = window.prompt(
      `Code requis (${actionLabel})\n\nSaisis le code PIN :`
    );
    if (entered == null) return false;

    if (String(entered).trim() === String(pin).trim()) return true;

    window.alert("Code incorrect.");
    return false;
  }

  // Gestionnaire global du geste de secours (reste actif même si la carte n'est pas affichée)
  const AH_BCC_EMERGENCY = (window.__ah_bcc_emergency = window.__ah_bcc_emergency || {
    installed: false,
    opts: { enabled: true, corner: "haut_droit", holdMs: 2000, zone: 90 },
    pin: "",
    _timer: null,
    handlers: null,
  });

  function installGlobalEmergencyGesture({ enabled, corner, holdMs, zone, pin }) {
    if (typeof pin === "string" && pin) AH_BCC_EMERGENCY.pin = pin;
    AH_BCC_EMERGENCY.opts = {
      enabled: enabled !== false,
      corner: String(corner || "haut_droit"),
      holdMs: Number(holdMs || 2000),
      zone: Number(zone || 90),
    };

    if (AH_BCC_EMERGENCY.installed) return;

    const inCorner = (x, y) => {
      const w = window.innerWidth || 0;
      const h = window.innerHeight || 0;
      if (!w || !h) return false;
      const z = AH_BCC_EMERGENCY.opts.zone;
      const c = AH_BCC_EMERGENCY.opts.corner;

      // Décale la zone hors du bord extrême iOS (gestes système)
      const topMin = AH_TOP_EDGE_GUARD;
      const topMax = z + AH_TOP_EDGE_GUARD;
      const botMax = h - AH_BOTTOM_EDGE_GUARD;
      const botMin = h - (z + AH_BOTTOM_EDGE_GUARD);

      if (c === "haut_gauche") return x <= z && y >= topMin && y <= topMax;
      if (c === "haut_droit") return x >= (w - z) && y >= topMin && y <= topMax;
      if (c === "bas_gauche") return x <= z && y >= botMin && y <= botMax;
      if (c === "bas_droit") return x >= (w - z) && y >= botMin && y <= botMax;
      return x >= (w - z) && y >= topMin && y <= topMax;
    };

    const onDown = (ev) => {
      try {
        if (!AH_BCC_EMERGENCY.opts.enabled) return;

        const t = ev?.touches?.[0] || ev?.changedTouches?.[0];
        const x = (t?.clientX ?? ev?.clientX ?? 0);
        const y = (t?.clientY ?? ev?.clientY ?? 0);
        if (!inCorner(x, y)) return;
        if (AH_BCC_EMERGENCY._timer) return;

        AH_BCC_EMERGENCY._timer = window.setTimeout(async () => {
          AH_BCC_EMERGENCY._timer = null;

          const kioskOn =
            (AH_BCC_GLOBAL.navbar_hidden && AH_BCC_GLOBAL.sidebar_hidden) ||
            document.documentElement.classList.contains("ah-bcc-hide-navbar") ||
            document.documentElement.classList.contains("ah-bcc-hide-sidebar");
          if (!kioskOn) return;

          const pin = AH_BCC_EMERGENCY.pin || "";
          const ok = await askPinIfNeeded(pin, "Désactiver le mode Kiosk (secours)");
          if (!ok) return;

          if (pin) grantTemporaryUnlock(5);
          applyKioskState(false, false);
        }, AH_BCC_EMERGENCY.opts.holdMs);
      } catch (e) {}
    };

    const onUp = () => {
      if (AH_BCC_EMERGENCY._timer) {
        clearTimeout(AH_BCC_EMERGENCY._timer);
        AH_BCC_EMERGENCY._timer = null;
      }
    };

    AH_BCC_EMERGENCY.handlers = { onDown, onUp };

    // Capture=true : plus résilient si des handlers internes HA stopPropagation()
    const optsDown = { passive: true, capture: true };
    const optsUp = { passive: true, capture: true };

    document.addEventListener("pointerdown", onDown, optsDown);
    document.addEventListener("pointerup", onUp, optsUp);
    document.addEventListener("pointercancel", onUp, optsUp);
    document.addEventListener("touchstart", onDown, optsDown);
    document.addEventListener("touchend", onUp, optsUp);
    document.addEventListener("touchcancel", onUp, optsUp);

    // Fallback: certains WebView iOS sont capricieux sur document vs window
    window.addEventListener("pointerdown", onDown, optsDown);
    window.addEventListener("pointerup", onUp, optsUp);
    window.addEventListener("pointercancel", onUp, optsUp);
    window.addEventListener("touchstart", onDown, optsDown);
    window.addEventListener("touchend", onUp, optsUp);
    window.addEventListener("touchcancel", onUp, optsUp);

    AH_BCC_EMERGENCY.installed = true;
  }

  // Geste global Retour (appui long dans un coin -> history.back)
  const AH_BCC_BACK = (window.__ah_bcc_back = window.__ah_bcc_back || {
    installed: false,
    opts: { enabled: true, corner: "haut_gauche", holdMs: 2000, zone: 90 },
    _timer: null,
    handlers: null,
  });

  function installGlobalBackGesture({ enabled, corner, holdMs, zone }) {
    AH_BCC_BACK.opts = {
      enabled: enabled !== false,
      corner: String(corner || "haut_gauche"),
      holdMs: Number(holdMs || 2000),
      zone: Number(zone || 90),
    };

    if (AH_BCC_BACK.installed) return;

    const inCorner = (x, y) => {
      const w = window.innerWidth || 0;
      const h = window.innerHeight || 0;
      if (!w || !h) return false;
      const z = AH_BCC_BACK.opts.zone;
      const c = AH_BCC_BACK.opts.corner;
      // Décale la zone hors du bord extrême iOS (gestes système)
      const topMin = AH_TOP_EDGE_GUARD;
      const topMax = z + AH_TOP_EDGE_GUARD;
      const botMax = h - AH_BOTTOM_EDGE_GUARD;
      const botMin = h - (z + AH_BOTTOM_EDGE_GUARD);

      if (c === "haut_gauche") return x <= z && y >= topMin && y <= topMax;
      if (c === "haut_droit") return x >= (w - z) && y >= topMin && y <= topMax;
      if (c === "bas_gauche") return x <= z && y >= botMin && y <= botMax;
      if (c === "bas_droit") return x >= (w - z) && y >= botMin && y <= botMax;
      return x <= z && y >= topMin && y <= topMax;
    };

    const onDown = (ev) => {
      try {
        if (!AH_BCC_BACK.opts.enabled) return;

        const t = ev?.touches?.[0] || ev?.changedTouches?.[0];
        const x = (t?.clientX ?? ev?.clientX ?? 0);
        const y = (t?.clientY ?? ev?.clientY ?? 0);
        if (!inCorner(x, y)) return;
        if (AH_BCC_BACK._timer) return;

        AH_BCC_BACK._timer = window.setTimeout(() => {
          AH_BCC_BACK._timer = null;
          // Retour contextuel
          history.back();
        }, AH_BCC_BACK.opts.holdMs);
      } catch (e) {}
    };

    const onUp = () => {
      if (AH_BCC_BACK._timer) {
        clearTimeout(AH_BCC_BACK._timer);
        AH_BCC_BACK._timer = null;
      }
    };

    AH_BCC_BACK.handlers = { onDown, onUp };

    // Capture=true : plus résilient si des handlers internes HA stopPropagation()
    const optsDown = { passive: true, capture: true };
    const optsUp = { passive: true, capture: true };

    document.addEventListener("pointerdown", onDown, optsDown);
    document.addEventListener("pointerup", onUp, optsUp);
    document.addEventListener("pointercancel", onUp, optsUp);
    document.addEventListener("touchstart", onDown, optsDown);
    document.addEventListener("touchend", onUp, optsUp);
    document.addEventListener("touchcancel", onUp, optsUp);

    // Fallback: certains WebView iOS sont capricieux sur document vs window
    window.addEventListener("pointerdown", onDown, optsDown);
    window.addEventListener("pointerup", onUp, optsUp);
    window.addEventListener("pointercancel", onUp, optsUp);
    window.addEventListener("touchstart", onDown, optsDown);
    window.addEventListener("touchend", onUp, optsUp);
    window.addEventListener("touchcancel", onUp, optsUp);

    AH_BCC_BACK.installed = true;
  }



  /* ---------------- UI styles ---------------- */
  function buttonCss() {
    return `
      /* Layout: centre le contenu même si la carte est plus haute (grille dashboard, etc.) */
      ha-card{
        height: 100%;
        box-sizing: border-box;
      }

      .bcc-wrap{
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .bcc-grid{
        width: 100%;
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        align-items: center;
        justify-content: center;
        align-content: center;
      }

      .bcc-btn{
        border: 1px solid rgba(255,255,255,0.16);
        border-radius: 12px;
        background: rgba(0,0,0,0.35);
        color: var(--primary-text-color, #fff);
        padding: 10px 10px;
        min-width: var(--bcc-min, 52px);
        min-height: var(--bcc-min, 52px);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        box-shadow: none;
        transition: transform 0.08s ease, filter 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
      }
      .bcc-btn:active{ transform: scale(0.98); }
      .bcc-btn ha-icon{ --mdc-icon-size: var(--bcc-icon, 28px); }

      .bcc-btn.is-on{
        border-color: color-mix(in srgb, var(--ah-accent-color, var(--primary-color, #ff9800)) 55%, transparent);
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--ah-accent-color, var(--primary-color, #ff9800)) 55%, transparent) inset;
        filter: brightness(1.06);
      }

      .bcc-help{
        margin-top: 10px;
        padding: 8px 10px;
        border-radius: 12px;
        background: rgba(0,0,0,0.18);
        border: 1px solid rgba(255,255,255,0.10);
        font-size: 12px;
        line-height: 1.3;
        opacity: 0.92;
      }
    `;
  }

  /* ---------------- Carte ---------------- */
  class ActivhomeBrowserControlCard extends HTMLElement {
    set hass(hass) { this._hass = hass; }

    setConfig(config) {
      this.config = {
        style_preset: "activhome",
        no_padding: false,
        small_buttons: false,
        show_help: true,

        kiosk_protection: true,
        kiosk_pin: "",
        kiosk_unlock_minutes: 5,
        kiosk_emergency_exit: true,
        kiosk_emergency_corner: "haut_droit",
        kiosk_emergency_hold_ms: 2000,

        hide_back: false,
        back_gesture_enabled: true,
        back_gesture_corner: "haut_gauche",
        back_gesture_hold_ms: 2000,

        hide_fullscreen: false,
        hide_zoom: false,
        hide_refresh: false,

        hide_kiosk: false,
        hide_navbar: false,
        hide_sidebar: false,

        ...config,
      };

      this._state = {
        zoom_level: 1.0,
        navbar_hidden: false,
        sidebar_hidden: false,
      };

      this._render();
    }

    connectedCallback() {
      // Synchronise la carte avec l'état global (utile si Kiosk activé ailleurs)
      this._state.navbar_hidden = !!AH_BCC_GLOBAL.navbar_hidden;
      this._state.sidebar_hidden = !!AH_BCC_GLOBAL.sidebar_hidden;

      if (this.config.kiosk_protection && this.config.kiosk_pin) {
        rememberPin(this.config.kiosk_pin);
      }

      this._installEmergencyGesture();
      this._syncUI();
    }

    disconnectedCallback() {
      this._uninstallEmergencyGesture();
    }

    getCardSize() { return 2; }

    static getStubConfig() {
      return {
        style_preset: "activhome",
        no_padding: false,
        small_buttons: false,
        show_help: true,

        kiosk_protection: true,
        kiosk_pin: "",
        kiosk_unlock_minutes: 5,
        kiosk_emergency_exit: true,
        kiosk_emergency_corner: "haut_droit",
        kiosk_emergency_hold_ms: 2000,

        hide_back: false,
        back_gesture_enabled: true,
        back_gesture_corner: "haut_gauche",
        back_gesture_hold_ms: 2000,

        hide_fullscreen: false,
        hide_zoom: false,
        hide_refresh: false,

        hide_kiosk: false,
        hide_navbar: false,
        hide_sidebar: false,
      };
    }

    static getConfigElement() {
      return document.createElement(EDITOR_TYPE);
    }

    _btn({ icon, title }) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "bcc-btn";
      b.title = title;
      b.setAttribute("aria-label", title);
      b.innerHTML = `<ha-icon icon="${icon}"></ha-icon>`;
      return b;
    }

    _setBtnOn(btn, on) { btn.classList.toggle("is-on", !!on); }
    _isKioskOn() { return this._state.navbar_hidden && this._state.sidebar_hidden; }

    _applyButtonSizing(card) {
      const small = !!this.config.small_buttons;
      card.style.setProperty("--bcc-min", `${small ? 42 : 52}px`);
      card.style.setProperty("--bcc-icon", `${small ? 22 : 28}px`);
    }

    _installEmergencyGesture() {
      if (!this.config.kiosk_emergency_exit) return;

      const protectedOn = !!this.config.kiosk_protection;
      const pin = (protectedOn && this.config.kiosk_pin) ? String(this.config.kiosk_pin) : "";
      if (pin) rememberPin(pin);

      installGlobalEmergencyGesture({
        enabled: !!this.config.kiosk_emergency_exit,
        corner: this.config.kiosk_emergency_corner || "haut_droit",
        holdMs: this.config.kiosk_emergency_hold_ms || 2000,
        zone: 90,
        pin,
      });

      // Geste global Retour (appui long dans un coin -> Retour)
      installGlobalBackGesture({
        enabled: this.config.back_gesture_enabled !== false,
        corner: this.config.back_gesture_corner || "haut_gauche",
        holdMs: this.config.back_gesture_hold_ms || 2000,
        zone: 90,
      });
    }
    _uninstallEmergencyGesture() {
      // Geste global: volontairement non désinstallé (doit survivre à la navigation)
    }

    _syncUI() {
      if (!this._els) return;

      // Si l'état a été modifié ailleurs (autre carte / geste de secours), on se recale
      this._state.navbar_hidden = !!AH_BCC_GLOBAL.navbar_hidden;
      this._state.sidebar_hidden = !!AH_BCC_GLOBAL.sidebar_hidden;
      const full = !!document.fullscreenElement;
      if (this._els.fullBtn) {
        this._setBtnOn(this._els.fullBtn, full);
        this._els.fullBtn.querySelector("ha-icon")?.setAttribute("icon", full ? "mdi:fullscreen-exit" : "mdi:fullscreen");
        this._els.fullBtn.title = full ? "Quitter le plein écran" : "Passer en plein écran";
      }

      if (this._els.navbarBtn) {
        this._setBtnOn(this._els.navbarBtn, this._state.navbar_hidden);
        this._els.navbarBtn.querySelector("ha-icon")?.setAttribute("icon", this._state.navbar_hidden ? "mdi:table-row" : "mdi:table-row-remove");
        this._els.navbarBtn.title = this._state.navbar_hidden ? "Afficher la barre du haut" : "Masquer la barre du haut";
      }

      if (this._els.sidebarBtn) {
        this._setBtnOn(this._els.sidebarBtn, this._state.sidebar_hidden);
        this._els.sidebarBtn.querySelector("ha-icon")?.setAttribute("icon", this._state.sidebar_hidden ? "mdi:menu" : "mdi:playlist-remove");
        this._els.sidebarBtn.title = this._state.sidebar_hidden ? "Afficher le menu" : "Masquer le menu";
      }

      if (this._els.kioskBtn) {
        const kiosk = this._isKioskOn();
        this._setBtnOn(this._els.kioskBtn, kiosk);
        this._els.kioskBtn.querySelector("ha-icon")?.setAttribute("icon", kiosk ? "mdi:monitor-lock" : "mdi:monitor");
        this._els.kioskBtn.title = kiosk ? "Désactiver le mode Kiosk" : "Activer le mode Kiosk";
      }
    }

    _render() {
      this._els = {};

      const card = document.createElement("ha-card");
      card.style.padding = this.config.no_padding ? "0.3rem" : "0.9rem";
      this._applyButtonSizing(card);

      const style = document.createElement("style");
      style.textContent = `${stylePresetCss(this.config.style_preset)}\n${buttonCss()}`;
      card.appendChild(style);

      const wrap = document.createElement("div");
      wrap.className = "bcc-wrap";

      const grid = document.createElement("div");
      grid.className = "bcc-grid";

      // Bouton Retour (visible)
      if (!this.config.hide_back) {
        const b = this._btn({ icon: "mdi:arrow-left", title: "Retour" });
        b.addEventListener("click", () => {
          try { history.back(); } catch (e) {}
        });
        this._els.backBtn = b;
        grid.appendChild(b);
      }

      if (!this.config.hide_fullscreen) {
        const b = this._btn({ icon: "mdi:fullscreen", title: "Passer en plein écran" });
        b.addEventListener("click", async () => {
          try {
            if (document.fullscreenElement) await document.exitFullscreen();
            else await document.documentElement.requestFullscreen();
          } catch (e) {}
          this._syncUI();
        });
        this._els.fullBtn = b;
        grid.appendChild(b);
      }

      if (!this.config.hide_zoom && cssZoomSupported) {
        const zin = this._btn({ icon: "mdi:magnify-plus", title: "Agrandir" });
        zin.addEventListener("click", () => {
          this._state.zoom_level = Math.round((this._state.zoom_level + 0.1) * 10) / 10;
          document.body.style.zoom = String(this._state.zoom_level);
        });

        const zout = this._btn({ icon: "mdi:magnify-minus", title: "Réduire" });
        zout.addEventListener("click", () => {
          this._state.zoom_level = Math.round((this._state.zoom_level - 0.1) * 10) / 10;
          if (this._state.zoom_level < 0.1) this._state.zoom_level = 0.1;
          document.body.style.zoom = String(this._state.zoom_level);
        });

        grid.appendChild(zin);
        grid.appendChild(zout);
      }

      if (!this.config.hide_refresh) {
        const b = this._btn({ icon: "mdi:refresh", title: "Rafraîchir" });
        b.addEventListener("click", () => document.location.reload());
        grid.appendChild(b);
      }

      if (!this.config.hide_kiosk) {
        const b = this._btn({ icon: "mdi:monitor", title: "Activer le mode Kiosk" });
        b.addEventListener("click", async () => {
          const target = !this._isKioskOn();

          const protectedOn = !!this.config.kiosk_protection;
          const pin = protectedOn ? (this.config.kiosk_pin || "") : "";
          if (protectedOn && pin) rememberPin(pin);

          const ok = await askPinIfNeeded(pin, target ? "Activer le mode Kiosk" : "Désactiver le mode Kiosk");
          if (!ok) return;

          if (protectedOn && pin) grantTemporaryUnlock(this.config.kiosk_unlock_minutes || 5);

          this._state.navbar_hidden = target;
          this._state.sidebar_hidden = target;

          applyKioskState(target, target);

          this._syncUI();
        });
        this._els.kioskBtn = b;
        grid.appendChild(b);
      }

      if (!this.config.hide_navbar) {
        const b = this._btn({ icon: "mdi:table-row-remove", title: "Masquer la barre du haut" });
        b.addEventListener("click", () => {
          this._state.navbar_hidden = !this._state.navbar_hidden;
          applyKioskState(this._state.navbar_hidden, this._state.sidebar_hidden);
          this._syncUI();
        });
        this._els.navbarBtn = b;
        grid.appendChild(b);
      }

      if (!this.config.hide_sidebar) {
        const b = this._btn({ icon: "mdi:playlist-remove", title: "Masquer le menu" });
        b.addEventListener("click", () => {
          this._state.sidebar_hidden = !this._state.sidebar_hidden;
          applyKioskState(this._state.navbar_hidden, this._state.sidebar_hidden);
          this._syncUI();
        });
        this._els.sidebarBtn = b;
        grid.appendChild(b);
      }

      wrap.appendChild(grid);
      card.appendChild(wrap);

      if (this.config.show_help) {
        const help = document.createElement("div");
        help.className = "bcc-help";
        help.innerHTML = `
          <b>Mode Kiosk</b> : masque la barre du haut + le menu.<br>
          <b>Protection</b> : si un code est défini, il est demandé pour activer / désactiver le Kiosk.<br>
          <b>Secours</b> : appui long dans un coin pour désactiver le Kiosk (avec code si activé).
        `;
        card.appendChild(help);
      }

      while (this.firstChild) this.removeChild(this.firstChild);
      this.appendChild(card);

      this._installEmergencyGesture();
      this._syncUI();
    }
  }

  customElements.define(CARD_TYPE, ActivhomeBrowserControlCard);

  /* ---------------- Éditeur HA natif : ha-form ---------------- */
  const LitElement =
    window.LitElement || Object.getPrototypeOf(customElements.get("home-assistant-main"));
  const html = LitElement.prototype.html;
  const css = LitElement.prototype.css;

  class ActivhomeBrowserControlCardEditor extends LitElement {
    static get properties() {
      return { hass: {}, _config: {} };
    }

    setConfig(config) {
      // On conserve TOUJOURS le type de carte. Sans ça, HA affiche "Erreur de configuration".
      const type = config?.type || "custom:activhome-browser-control-card";
      this._config = { ...config, type };

      // Valeurs par défaut (éditeur uniquement)
      if (this._config.style_preset == null) this._config.style_preset = "activhome";
      if (this._config.show_help == null) this._config.show_help = true;
      if (this._config.kiosk_protection == null) this._config.kiosk_protection = true;
      if (this._config.kiosk_pin == null) this._config.kiosk_pin = "";
      if (this._config.kiosk_unlock_minutes == null) this._config.kiosk_unlock_minutes = 5;
      if (this._config.kiosk_emergency_exit == null) this._config.kiosk_emergency_exit = true;
      if (this._config.kiosk_emergency_corner == null) this._config.kiosk_emergency_corner = "haut_droit";
      if (this._config.kiosk_emergency_hold_ms == null) this._config.kiosk_emergency_hold_ms = 2000;

      if (this._config.hide_back == null) this._config.hide_back = false;
      if (this._config.back_gesture_enabled == null) this._config.back_gesture_enabled = true;
      if (this._config.back_gesture_corner == null) this._config.back_gesture_corner = "haut_gauche";
      if (this._config.back_gesture_hold_ms == null) this._config.back_gesture_hold_ms = 2000;
    }

    _emitConfigChanged() {
      this.dispatchEvent(
        new CustomEvent("config-changed", {
          detail: { config: this._config },
          bubbles: true,
          composed: true,
        })
      );
    }

    _valueChanged(ev) {
      const value = ev?.detail?.value;
      if (!value) return;

      // ha-form renvoie UNIQUEMENT les champs du formulaire.
      // On fusionne avec la config existante pour ne pas perdre `type` (sinon: "Erreur de configuration").
      const type = this._config?.type || "custom:activhome-browser-control-card";
      this._config = { ...this._config, ...value, type };

      this._emitConfigChanged();
    }

    render() {
      if (!this.hass || !this._config) return html``;

      const cfg = {
        style_preset: this._config.style_preset ?? "activhome",
        no_padding: !!this._config.no_padding,
        small_buttons: !!this._config.small_buttons,
        show_help: this._config.show_help !== false,

        kiosk_protection: this._config.kiosk_protection !== false,
        kiosk_pin: String(this._config.kiosk_pin ?? ""),
        kiosk_unlock_minutes: Number(this._config.kiosk_unlock_minutes ?? 5),
        kiosk_emergency_exit: this._config.kiosk_emergency_exit !== false,
        kiosk_emergency_corner: String(this._config.kiosk_emergency_corner ?? "haut_droit"),
        kiosk_emergency_hold_ms: Number(this._config.kiosk_emergency_hold_ms ?? 2000),

        hide_back: !!this._config.hide_back,
        back_gesture_enabled: this._config.back_gesture_enabled !== false,
        back_gesture_corner: String(this._config.back_gesture_corner ?? "haut_gauche"),
        back_gesture_hold_ms: Number(this._config.back_gesture_hold_ms ?? 2000),

        hide_fullscreen: !!this._config.hide_fullscreen,
        hide_zoom: !!this._config.hide_zoom,
        hide_refresh: !!this._config.hide_refresh,

        hide_kiosk: !!this._config.hide_kiosk,
        hide_navbar: !!this._config.hide_navbar,
        hide_sidebar: !!this._config.hide_sidebar,
      };

      const schema = [
        {
          name: "style_preset",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                "activhome","glass","dark_glass","minimal_matte","solid",
                "neon_pulse","neon_glow","primary_breathe","primary_tint","transparent"
              ],
            },
          },
        },
        { name: "no_padding", selector: { boolean: {} } },
        { name: "small_buttons", selector: { boolean: {} } },
        { name: "show_help", selector: { boolean: {} } },

        { name: "hide_back", selector: { boolean: {} } },
        { name: "back_gesture_enabled", selector: { boolean: {} } },
        { name: "back_gesture_corner", selector: { select: { mode: "dropdown", options: ["haut_gauche","haut_droit","bas_gauche","bas_droit"] } } },
        { name: "back_gesture_hold_ms", selector: { number: { min: 400, max: 6000, mode: "box", step: 100 } } },



        { name: "kiosk_protection", selector: { boolean: {} } },
        { name: "kiosk_pin", selector: { text: {} } },
        { name: "kiosk_unlock_minutes", selector: { number: { min: 0, max: 60, mode: "box", step: 1 } } },
        { name: "kiosk_emergency_exit", selector: { boolean: {} } },
        { name: "kiosk_emergency_corner", selector: { select: { mode: "dropdown", options: ["haut_droit","haut_gauche","bas_droit","bas_gauche"] } } },
        { name: "kiosk_emergency_hold_ms", selector: { number: { min: 400, max: 6000, mode: "box", step: 100 } } },

        { name: "hide_fullscreen", selector: { boolean: {} } },
        { name: "hide_zoom", selector: { boolean: {} } },
        { name: "hide_refresh", selector: { boolean: {} } },

        { name: "hide_kiosk", selector: { boolean: {} } },
        { name: "hide_navbar", selector: { boolean: {} } },
        { name: "hide_sidebar", selector: { boolean: {} } },
      ];

      const computeLabel = (s) => {
        switch (s.name) {
          case "style_preset": return "Style";
          case "no_padding": return "Padding réduit";
          case "small_buttons": return "Petits boutons";
          case "show_help": return "Afficher l'aide";

          case "kiosk_protection": return "Protéger le bouton Kiosk (code)";
          case "kiosk_pin": return "Code PIN (ex : 1234)";
          case "kiosk_unlock_minutes": return "Déverrouillé pendant (minutes)";
          case "kiosk_emergency_exit": return "Activer le geste de secours";
          case "kiosk_emergency_corner": return "Coin du geste de secours";
          case "kiosk_emergency_hold_ms": return "Durée appui long (ms)";

          case "hide_back": return "Masquer : Retour";
          case "back_gesture_enabled": return "Geste global : Retour";
          case "back_gesture_corner": return "Coin du geste Retour";
          case "back_gesture_hold_ms": return "Durée appui long Retour (ms)";

          case "hide_fullscreen": return "Masquer : Plein écran";
          case "hide_zoom": return "Masquer : Zoom";
          case "hide_refresh": return "Masquer : Rafraîchir";

          case "hide_kiosk": return "Masquer : Mode Kiosk";
          case "hide_navbar": return "Masquer : Barre du haut";
          case "hide_sidebar": return "Masquer : Menu";
          default: return s.name;
        }
      };

      return html`
        <div class="wrap">
          <ha-form
            .hass=${this.hass}
            .data=${cfg}
            .schema=${schema}
            .computeLabel=${computeLabel}
            @value-changed=${this._valueChanged}
          ></ha-form>
        </div>
      `;
    }

    static get styles() {
      return css`
        .wrap { padding: 8px 0; }
      `;
    }
  }

  customElements.define(EDITOR_TYPE, ActivhomeBrowserControlCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: CARD_TYPE,
    name: CARD_NAME,
    preview: true,
    description: "Contrôle navigateur : plein écran, zoom, rafraîchir, kiosk (barre du haut + menu).",
  });
})();