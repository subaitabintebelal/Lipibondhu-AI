/*
 * Lipibondhu AI (লিপিবন্ধু এআই) — Interactive Static Prototype Script
 * Plain vanilla JS · Zero external requests · Zero audio/speech APIs
 * Session storage holds ONLY { role, displayName } under one key when signed in.
 */

(function () {
  "use strict";

  var DATA = window.LIPIBONDHU_DATA;
  if (!DATA) return;

  var SESSION_KEY = "lipibondhu_demo_session";

  var VALID_ROUTES = [
    "home",
    "auth",
    "workspace",
    "library",
    "how-it-works",
    "pricing",
    "impact",
    "institutions",
    "about",
    "contact"
  ];

  var ROUTE_FILES = {
    home: "index.html",
    auth: "auth.html",
    workspace: "workspace.html",
    library: "library.html",
    "how-it-works": "how-it-works.html",
    pricing: "pricing.html",
    impact: "impact.html",
    institutions: "institutions.html",
    about: "about.html",
    contact: "contact.html"
  };

  function loadSession() {
    try {
      var raw = window.sessionStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (
        parsed &&
        (parsed.role === "institution" || parsed.role === "student") &&
        typeof parsed.displayName === "string" &&
        parsed.displayName.trim()
      ) {
        return {
          role: parsed.role,
          displayName: parsed.displayName.trim()
        };
      }
    } catch (e) {}
    return null;
  }

  function saveSession(role, displayName) {
    var cleanSession = {
      role: role === "student" ? "student" : "institution",
      displayName: String(displayName || "").trim()
    };
    state.session = cleanSession;
    try {
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(cleanSession));
    } catch (e) {}
  }

  function clearSession() {
    state.session = null;
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch (e) {}
  }

  /* ------------------------------------------------------------------
   * Shared Application State
   * ------------------------------------------------------------------ */
  var state = {
    lang: "en",
    textSize: "md",
    highContrast: false,
    route: resolveInitialRoute(),
    mobileNavOpen: false,
    mobileSettingsOpen: false,
    introPlayed: false,
    session: loadSession(),

    auth: {
      mode: "login",
      role: "institution",
      name: "",
      org: "",
      email: "",
      password: "",
      confirmPassword: "",
      showPass: false,
      showConfirmPass: false,
      errors: {},
      redirectNotice: false
    },

    workspace: {
      step: "upload",
      fileLoaded: false,
      fileName: null,
      processingIndex: 0,
      processingTimer: null,
      reviewText: DATA.shared.sampleBanglaParagraph,
      reviewMobileTab: "scan",
      flaggedDone: { fw1: false, fw2: false, fw3: false },
      wordValues: {
        fw1: DATA.shared.flaggedWords[0].ocrGuess,
        fw2: DATA.shared.flaggedWords[1].ocrGuess,
        fw3: DATA.shared.flaggedWords[2].ocrGuess
      },
      editingWordId: null,
      activeBrailleWordId: null,
      brailleViewMode: "dots",
      audioChecked: false,
      published: false,
      publishedInCurrentCycle: false
    },

    library: {
      activeDocId: null
    },

    impact: {
      pagesConverted: DATA.shared.impactBaseline.pagesConverted
    },

    audio: {
      playing: false,
      currentSec: 0,
      speed: 1,
      intervalId: null
    },

    srPreview: {
      playing: false,
      activeIndex: -1,
      timerId: null
    },

    voice: {
      open: false,
      transcriptLines: [],
      demoRunning: false,
      demoTimers: [],
      lastTrigger: null
    },

    pilotForm: {
      name: "",
      org: "",
      email: "",
      message: "",
      errors: {},
      submitted: false
    },

    contactForm: {
      name: "",
      email: "",
      roleType: "institution",
      message: "",
      errors: {},
      submitted: false
    },

    toastTimer: null,
    lensState: {
      x: null,
      y: null,
      rafId: null
    }
  };

  function resolveInitialRoute() {
    var hash = (window.location.hash || "").replace(/^#\/?/, "").split("?")[0];
    if (VALID_ROUTES.indexOf(hash) !== -1) {
      return hash;
    }
    var bodyRoute = document.body ? document.body.getAttribute("data-initial-route") : "";
    if (VALID_ROUTES.indexOf(bodyRoute) !== -1) {
      return bodyRoute;
    }
    return "home";
  }

  function t() {
    return DATA[state.lang];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function isDesktopViewport() {
    return !(
      (window.matchMedia && window.matchMedia("(max-width: 900px)").matches) ||
      (window.matchMedia && window.matchMedia("(pointer: coarse)").matches)
    );
  }

  function isNarrowScreen() {
    return !!(window.matchMedia && window.matchMedia("(max-width: 900px)").matches);
  }

  function formatTemplate(str, vars) {
    var out = str;
    Object.keys(vars).forEach(function (k) {
      out = out.replace("{" + k + "}", String(vars[k]));
    });
    return out;
  }

  function formatTime(sec) {
    var s = Math.max(0, Math.floor(sec));
    var mins = Math.floor(s / 60);
    var rem = s % 60;
    return mins + ":" + (rem < 10 ? "0" + rem : rem);
  }

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(val || "").trim());
  }

  function isStudentSignedIn() {
    return !!(state.session && state.session.role === "student");
  }

  function isInstitutionSignedIn() {
    return !!(state.session && state.session.role === "institution");
  }

  function announce(msg) {
    var live = document.getElementById("live-status");
    if (!live || !msg) return;
    live.textContent = "";
    window.setTimeout(function () {
      live.textContent = msg;
    }, 30);
  }

  function showToast(msg) {
    var region = document.getElementById("toast-region");
    if (!region) return;
    region.innerHTML = '<div class="toast-pill" role="status">' + escapeHtml(msg) + "</div>";
    announce(msg);
    if (state.toastTimer) {
      window.clearTimeout(state.toastTimer);
    }
    state.toastTimer = window.setTimeout(function () {
      var r = document.getElementById("toast-region");
      if (r) r.innerHTML = "";
    }, 3200);
  }

  /* ------------------------------------------------------------------
   * Timers Cleanup
   * ------------------------------------------------------------------ */
  function stopAudioPlayer() {
    state.audio.playing = false;
    if (state.audio.intervalId) {
      window.clearInterval(state.audio.intervalId);
      state.audio.intervalId = null;
    }
  }

  function stopSrPreview() {
    state.srPreview.playing = false;
    state.srPreview.activeIndex = -1;
    if (state.srPreview.timerId) {
      window.clearTimeout(state.srPreview.timerId);
      state.srPreview.timerId = null;
    }
  }

  function stopProcessingTimers() {
    if (state.workspace.processingTimer) {
      window.clearTimeout(state.workspace.processingTimer);
      state.workspace.processingTimer = null;
    }
  }

  function clearVoiceDemoTimers() {
    state.voice.demoTimers.forEach(function (id) {
      window.clearTimeout(id);
    });
    state.voice.demoTimers = [];
    state.voice.demoRunning = false;
  }

  /* ------------------------------------------------------------------
   * Navigation & Access Guard
   * ------------------------------------------------------------------ */
  function enforceWorkspaceGuard(targetRoute) {
    if (targetRoute !== "workspace") return targetRoute;
    if (!state.session) {
      state.auth.role = "institution";
      state.auth.mode = "login";
      state.auth.redirectNotice = true;
      state.auth.errors = {};
      return "auth";
    }
    return "workspace";
  }

  function navigateTo(route, options) {
    if (VALID_ROUTES.indexOf(route) === -1) route = "home";
    var opts = options || {};
    var resolvedRoute = enforceWorkspaceGuard(route);

    if (state.route !== resolvedRoute) {
      stopAudioPlayer();
      stopSrPreview();
      if (state.route === "workspace" && state.workspace.step === "processing") {
        stopProcessingTimers();
      }
    }
    state.route = resolvedRoute;
    state.mobileNavOpen = false;
    state.mobileSettingsOpen = false;
    if (resolvedRoute !== "library") {
      state.library.activeDocId = null;
    }
    if (resolvedRoute !== "auth" && route !== "workspace") {
      state.auth.redirectNotice = false;
    }
    if (window.location.hash !== "#" + resolvedRoute) {
      try {
        window.history.replaceState(null, "", "#" + resolvedRoute);
      } catch (e) {
        window.location.hash = "#" + resolvedRoute;
      }
    }
    renderApp();
    if (!opts.skipFocus) {
      focusMainHeading();
      window.scrollTo(0, 0);
    }
    if (!opts.silentAnnounce) {
      announce(getRouteTitle(resolvedRoute));
    }
  }

  function handleRoleEntry(role) {
    if (isStudentSignedIn()) {
      navigateTo("library");
      return;
    }
    if (isInstitutionSignedIn()) {
      navigateTo(role === "student" ? "library" : "workspace");
      return;
    }
    state.auth.role = role === "student" ? "student" : "institution";
    state.auth.mode = "login";
    state.auth.redirectNotice = false;
    state.auth.errors = {};
    navigateTo("auth");
  }

  function getRouteTitle(route) {
    var titles = t().pageTitles;
    if (route === "how-it-works") return titles.howItWorks;
    return titles[route] || titles.home;
  }

  function focusMainHeading() {
    window.requestAnimationFrame(function () {
      var h1 = document.querySelector("main h1");
      if (h1) {
        h1.setAttribute("tabindex", "-1");
        h1.focus({ preventScroll: false });
      }
    });
  }

  /* ------------------------------------------------------------------
   * Shared SVG Graphics (Zero remote assets)
   * ------------------------------------------------------------------ */
  function renderBrailleCellLogo() {
    return (
      '<span class="brand-cell" aria-hidden="true">' +
      '<span class="dot indigo"></span><span class="dot amber"></span>' +
      '<span class="dot indigo"></span><span class="dot"></span>' +
      '<span class="dot"></span><span class="dot amber"></span>' +
      "</span>"
    );
  }

  function renderMicIcon(size) {
    var s = size || 16;
    return (
      '<svg width="' +
      s +
      '" height="' +
      s +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="9" y="2" width="6" height="12" rx="3"></rect>' +
      '<path d="M5 10v2a7 7 0 0 0 14 0v-2"></path>' +
      '<line x1="12" y1="19" x2="12" y2="22"></line>' +
      '<line x1="8" y1="22" x2="16" y2="22"></line>' +
      "</svg>"
    );
  }

  function renderBrailleDotsIllustration(variant) {
    var dots = [];
    var rows = 6;
    var cols = 10;
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var cx = 24 + c * 26;
        var cy = 22 + r * 24;
        var isAccent = (r + c + variant) % 5 === 0;
        var isActive = (r * 3 + c + variant) % 3 !== 0;
        var fill = isActive ? (isAccent ? "#F59E0B" : "#312E81") : "#D6D3CD";
        var radius = isActive ? 7 : 4;
        dots.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + radius + '" fill="' + fill + '" />');
      }
    }
    return (
      '<svg width="280" height="164" viewBox="0 0 280 164" aria-hidden="true">' +
      '<rect x="2" y="2" width="276" height="160" rx="14" fill="none" stroke="#D6D3CD" stroke-width="2" />' +
      dots.join("") +
      "</svg>"
    );
  }

  function renderAccessibleSampleFigureSvg(altText) {
    return (
      '<svg width="210" height="140" viewBox="0 0 210 140" role="img" aria-label="' +
      escapeHtml(altText) +
      '">' +
      '<rect x="4" y="4" width="202" height="132" rx="12" fill="#EEF2FF" stroke="#312E81" stroke-width="2" />' +
      '<rect x="18" y="34" width="50" height="72" rx="6" fill="#FFFFFF" stroke="#312E81" stroke-width="2" />' +
      '<line x1="26" y1="50" x2="60" y2="50" stroke="#312E81" stroke-width="3" />' +
      '<line x1="26" y1="64" x2="54" y2="64" stroke="#78716C" stroke-width="3" />' +
      '<line x1="26" y1="78" x2="58" y2="78" stroke="#78716C" stroke-width="3" />' +
      '<path d="M74 70 L114 36 M74 70 L114 104" stroke="#312E81" stroke-width="2.5" fill="none" />' +
      '<rect x="118" y="18" width="76" height="40" rx="8" fill="#FFFFFF" stroke="#312E81" stroke-width="2" />' +
      '<circle cx="134" cy="32" r="4" fill="#312E81" /><circle cx="146" cy="32" r="4" fill="#F59E0B" />' +
      '<circle cx="134" cy="44" r="4" fill="#312E81" /><circle cx="146" cy="44" r="4" fill="#312E81" />' +
      '<text x="158" y="42" font-size="11" font-weight="700" fill="#1C1917">.brf</text>' +
      '<rect x="118" y="82" width="76" height="40" rx="8" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2" />' +
      '<path d="M132 102 Q140 90 148 102 T164 102" stroke="#1C1917" stroke-width="2.5" fill="none" />' +
      '<line x1="172" y1="96" x2="184" y2="96" stroke="#1C1917" stroke-width="2.5" />' +
      '<line x1="172" y1="108" x2="184" y2="108" stroke="#1C1917" stroke-width="2.5" />' +
      "</svg>"
    );
  }

  /* ------------------------------------------------------------------
   * Header, Banner, Footer, Voice Modal
   * ------------------------------------------------------------------ */
  function renderHeader() {
    var dict = t();
    var hideWorkspace = isStudentSignedIn();

    var navItems = [
      { id: "how-it-works", label: dict.nav.howItWorks },
      { id: "pricing", label: dict.nav.pricing },
      { id: "impact", label: dict.nav.impact },
      { id: "institutions", label: dict.nav.institutions },
      { id: "about", label: dict.nav.about },
      { id: "contact", label: dict.nav.contact }
    ];

    var navHtml = navItems
      .map(function (item) {
        var current = state.route === item.id ? ' aria-current="page"' : "";
        return (
          '<a class="nav-link" href="' +
          ROUTE_FILES[item.id] +
          '" data-route="' +
          item.id +
          '"' +
          current +
          ">" +
          escapeHtml(item.label) +
          "</a>"
        );
      })
      .join("");

    var sessionBadgeHtml = state.session
      ? '<div class="session-bar">' +
        '<span class="tag tag-indigo">' +
        escapeHtml(
          formatTemplate(dict.controls.signedInTemplate, {
            name: state.session.displayName,
            role:
              state.session.role === "institution"
                ? dict.controls.roleInstitution
                : dict.controls.roleStudent
          })
        ) +
        "</span>" +
        '<button type="button" class="btn btn-secondary btn-sm" data-action="logout">' +
        escapeHtml(dict.controls.logoutBtn) +
        "</button>" +
        "</div>"
      : '<a class="btn btn-secondary btn-sm" href="auth.html" data-route="auth"' +
        (state.route === "auth" ? ' aria-current="page"' : "") +
        ">" +
        escapeHtml(dict.nav.auth) +
        "</a>";

    var workspaceCtaHtml = hideWorkspace
      ? ""
      : '<button type="button" class="btn btn-primary btn-sm" data-action="try-prototype">' +
        escapeHtml(dict.nav.tryPrototype) +
        "</button>";

    var hideSettingsPanel = isNarrowScreen() && !state.mobileSettingsOpen;

    return (
      '<a class="skip-link" href="#main-content">' +
      escapeHtml(dict.skipLink) +
      "</a>" +
      '<div class="prototype-banner" role="region" aria-label="Prototype notice">' +
      '<div class="container prototype-banner-inner">' +
      '<span class="banner-dot-mark" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span></span>' +
      "<span>" +
      escapeHtml(dict.banner) +
      "</span>" +
      "</div>" +
      "</div>" +
      '<header class="site-header">' +
      '<div class="header-utility-bar">' +
      '<div class="container utility-inner">' +
      '<button type="button" id="settings-toggle-btn" class="btn btn-secondary btn-sm settings-toggle-btn" data-action="toggle-mobile-settings" aria-expanded="' +
      state.mobileSettingsOpen +
      '" aria-controls="settings-panel">' +
      escapeHtml(dict.controls.settingsBtn) +
      "</button>" +
      '<div class="utility-group">' +
      sessionBadgeHtml +
      "</div>" +
      '<div id="settings-panel" class="settings-disclosure-panel"' +
      (hideSettingsPanel ? " hidden" : "") +
      ">" +
      '<div class="utility-group">' +
      '<div class="pill-toggle-group" role="group" aria-label="' +
      escapeHtml(dict.controls.textSizeGroup) +
      '">' +
      '<button type="button" data-action="text-size" data-size="sm" aria-pressed="' +
      (state.textSize === "sm") +
      '" aria-label="' +
      escapeHtml(dict.controls.textSmallAria) +
      '">' +
      escapeHtml(dict.controls.textSmall) +
      "</button>" +
      '<button type="button" data-action="text-size" data-size="md" aria-pressed="' +
      (state.textSize === "md") +
      '" aria-label="' +
      escapeHtml(dict.controls.textMediumAria) +
      '">' +
      escapeHtml(dict.controls.textMedium) +
      "</button>" +
      '<button type="button" data-action="text-size" data-size="lg" aria-pressed="' +
      (state.textSize === "lg") +
      '" aria-label="' +
      escapeHtml(dict.controls.textLargeAria) +
      '">' +
      escapeHtml(dict.controls.textLarge) +
      "</button>" +
      "</div>" +
      '<button type="button" class="btn btn-secondary btn-sm" data-action="toggle-contrast" aria-pressed="' +
      state.highContrast +
      '" aria-label="' +
      escapeHtml(dict.controls.highContrastAria) +
      '">' +
      escapeHtml(dict.controls.highContrast) +
      "</button>" +
      '<button type="button" class="btn btn-secondary btn-sm" data-action="toggle-lang" aria-pressed="' +
      (state.lang === "bn") +
      '" aria-label="' +
      escapeHtml(dict.langToggleAria) +
      '">' +
      escapeHtml(dict.langToggleLabel) +
      "</button>" +
      "</div>" +
      '<div class="utility-group voice-header-wrap">' +
      '<button type="button" id="voice-trigger-btn" class="voice-trigger-btn" data-action="open-voice" aria-haspopup="dialog" aria-expanded="' +
      state.voice.open +
      '">' +
      renderMicIcon(16) +
      "<span>" +
      escapeHtml(dict.controls.voiceButton) +
      "</span>" +
      '<span class="voice-badge-tag">' +
      escapeHtml(dict.controls.voiceBadge) +
      "</span>" +
      "</button>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="header-main">' +
      '<div class="container header-main-inner">' +
      '<a class="brand-link" href="index.html" data-route="home">' +
      renderBrailleCellLogo() +
      '<span class="brand-text-wrap">' +
      '<span class="brand-title">' +
      escapeHtml(dict.brandName) +
      "</span>" +
      '<span class="brand-sub">' +
      escapeHtml(dict.brandSub) +
      "</span>" +
      "</span>" +
      "</a>" +
      '<button type="button" class="nav-toggle-btn" data-action="toggle-mobile-nav" aria-expanded="' +
      state.mobileNavOpen +
      '" aria-controls="primary-nav">' +
      escapeHtml(state.mobileNavOpen ? dict.menuCloseLabel : dict.menuOpenLabel) +
      "</button>" +
      '<nav id="primary-nav" class="primary-nav' +
      (state.mobileNavOpen ? " is-open" : "") +
      '" aria-label="Main navigation">' +
      navHtml +
      '<a class="nav-link" href="library.html" data-route="library"' +
      (state.route === "library" ? ' aria-current="page"' : "") +
      ">" +
      escapeHtml(dict.nav.library) +
      "</a>" +
      workspaceCtaHtml +
      "</nav>" +
      "</div>" +
      "</div>" +
      "</header>" +
      '<button type="button" class="voice-fab-mobile" data-action="open-voice" aria-haspopup="dialog" aria-expanded="' +
      state.voice.open +
      '" aria-label="' +
      escapeHtml(dict.controls.voiceButton) +
      '">' +
      renderMicIcon(24) +
      "</button>"
    );
  }

  function renderFooter() {
    var dict = t();
    var hideWorkspace = isStudentSignedIn();
    return (
      '<footer class="site-footer">' +
      '<div class="container footer-grid">' +
      "<div>" +
      '<div class="flex-row">' +
      renderBrailleCellLogo() +
      "<strong>" +
      escapeHtml(dict.brandName) +
      " (" +
      escapeHtml(dict.brandSub) +
      ")</strong>" +
      "</div>" +
      "<p>" +
      escapeHtml(dict.footer.tagline) +
      "</p>" +
      "<p><small>" +
      escapeHtml(dict.footer.prototypeNote) +
      "</small></p>" +
      "</div>" +
      "<div>" +
      '<div class="flex-row">' +
      (hideWorkspace
        ? ""
        : '<a class="nav-link" href="workspace.html" data-route="workspace">' +
          escapeHtml(dict.nav.workspace) +
          "</a>") +
      '<a class="nav-link" href="library.html" data-route="library">' +
      escapeHtml(dict.nav.library) +
      "</a>" +
      '<a class="nav-link" href="pricing.html" data-route="pricing">' +
      escapeHtml(dict.nav.pricing) +
      "</a>" +
      '<a class="nav-link" href="how-it-works.html" data-route="how-it-works">' +
      escapeHtml(dict.nav.howItWorks) +
      "</a>" +
      '<a class="nav-link" href="impact.html" data-route="impact">' +
      escapeHtml(dict.nav.impact) +
      "</a>" +
      '<a class="nav-link" href="about.html" data-route="about">' +
      escapeHtml(dict.nav.about) +
      "</a>" +
      '<a class="nav-link" href="contact.html" data-route="contact">' +
      escapeHtml(dict.nav.contact) +
      "</a>" +
      "</div>" +
      "<p><small>" +
      escapeHtml(dict.footer.copyright) +
      "</small></p>" +
      "</div>" +
      "</div>" +
      "</footer>"
    );
  }

  /* ------------------------------------------------------------------
   * Reusable Team Block & Reusable Components
   * ------------------------------------------------------------------ */
  function renderTeamBlock() {
    var ab = t().about;
    return (
      '<div class="panel-box" style="background:var(--surface-alt);margin-top:28px;">' +
      '<h2 style="margin-top:0;">' +
      escapeHtml(ab.teamTitle) +
      ": " +
      escapeHtml(ab.teamName) +
      "</h2>" +
      '<div class="flex-row" style="margin-bottom:10px;">' +
      '<span class="tag tag-indigo">' +
      escapeHtml(ab.teamInstitution) +
      "</span>" +
      '<span class="tag tag-amber">' +
      escapeHtml(ab.teamTrack) +
      "</span>" +
      "</div>" +
      "<p style=\"margin:0;\"><strong>" +
      escapeHtml(ab.teamMembersLabel) +
      ":</strong> " +
      escapeHtml(ab.teamMembers.join(" · ")) +
      "</p>" +
      "</div>"
    );
  }

  function renderSimulatedAudioPlayer(contextId) {
    var dict = t();
    var ap = dict.audioPlayer;
    var duration = DATA.shared.audioDurationSec;
    var current = Math.min(duration, state.audio.currentSec);
    var ratio = duration > 0 ? current / duration : 0;
    var activeSection = getActiveAudioSection(current);

    var bars = DATA.shared.audioWaveform
      .map(function (heightPct, idx) {
        var barRatio = (idx + 1) / DATA.shared.audioWaveform.length;
        var cls = "waveform-bar";
        if (barRatio <= ratio) cls += " is-played";
        if (Math.abs(barRatio - ratio) < 0.05 && state.audio.playing) cls += " is-current";
        return '<span class="' + cls + '" style="height:' + heightPct + '%"></span>';
      })
      .join("");

    var speeds = [0.75, 1, 1.25, 1.5]
      .map(function (sp) {
        return (
          '<button type="button" class="btn btn-secondary btn-sm" data-action="audio-speed" data-speed="' +
          sp +
          '" aria-pressed="' +
          (state.audio.speed === sp) +
          '">' +
          sp +
          "x</button>"
        );
      })
      .join("");

    var sectionLabel = state.lang === "bn" ? activeSection.labelBn : activeSection.labelEn;

    return (
      '<div class="sim-audio-player" data-player-id="' +
      escapeHtml(contextId) +
      '">' +
      '<div class="flex-row" style="justify-content:space-between;">' +
      '<span class="tag tag-amber">' +
      escapeHtml(ap.label) +
      "</span>" +
      "<small>" +
      escapeHtml(ap.noAudioNote) +
      "</small>" +
      "</div>" +
      '<div class="waveform-bars" aria-hidden="true">' +
      bars +
      "</div>" +
      '<div style="margin-bottom:12px;">' +
      '<label class="sr-only" for="audio-scrubber-' +
      escapeHtml(contextId) +
      '">' +
      escapeHtml(ap.label) +
      "</label>" +
      '<input id="audio-scrubber-' +
      escapeHtml(contextId) +
      '" type="range" min="0" max="' +
      duration +
      '" value="' +
      Math.floor(current) +
      '" data-action="audio-scrub" style="width:100%;min-height:44px;accent-color:var(--primary);" />' +
      '<div class="flex-row" style="justify-content:space-between;margin-top:4px;">' +
      "<strong>" +
      formatTime(current) +
      " / " +
      formatTime(duration) +
      "</strong>" +
      "<span>" +
      escapeHtml(ap.sectionLabel) +
      " <strong>" +
      escapeHtml(sectionLabel) +
      "</strong></span>" +
      "</div>" +
      "</div>" +
      '<div class="flex-row" style="justify-content:space-between;">' +
      '<div class="flex-row">' +
      '<button type="button" class="btn btn-secondary btn-sm" data-action="audio-prev">' +
      escapeHtml(ap.prevSection) +
      "</button>" +
      '<button type="button" class="btn btn-primary" data-action="audio-toggle" aria-pressed="' +
      state.audio.playing +
      '">' +
      escapeHtml(state.audio.playing ? ap.pause : ap.play) +
      "</button>" +
      '<button type="button" class="btn btn-secondary btn-sm" data-action="audio-next">' +
      escapeHtml(ap.nextSection) +
      "</button>" +
      "</div>" +
      '<div class="flex-row" role="group" aria-label="' +
      escapeHtml(ap.speedLabel) +
      '">' +
      "<span><small><strong>" +
      escapeHtml(ap.speedLabel) +
      ":</strong></small></span>" +
      speeds +
      "</div>" +
      "</div>" +
      "</div>"
    );
  }

  function getActiveAudioSection(sec) {
    var sections = DATA.shared.audioSections;
    var active = sections[0];
    for (var i = 0; i < sections.length; i++) {
      if (sec >= sections[i].timeSec) {
        active = sections[i];
      }
    }
    return active;
  }

  function renderAccessibleTextModule(headings, blocks, showDownloadBtn) {
    var dict = t();
    var ax = dict.accessibleText;
    var prefixes = ax.prefixes;

    var outlineHtml =
      '<ul class="outline-tree">' +
      headings
        .map(function (h) {
          return (
            '<li class="outline-level-' +
            h.level +
            '">' +
            '<span class="tag tag-indigo">' +
            escapeHtml(h.level === 1 ? dict.workspace.review.heading1Badge : dict.workspace.review.heading2Badge) +
            "</span> " +
            '<strong class="bangla-text">' +
            escapeHtml(h.text) +
            "</strong></li>"
          );
        })
        .join("") +
      "</ul>";

    var typeNames = {
      h1: dict.workspace.review.heading1Badge,
      h2: dict.workspace.review.heading2Badge,
      p: state.lang === "bn" ? "অনুচ্ছেদ" : "Paragraph",
      img: state.lang === "bn" ? "ছবি" : "Image"
    };

    var readingOrderHtml =
      '<ol class="reading-order-list">' +
      blocks
        .map(function (b) {
          return (
            '<li><span class="tag">' +
            escapeHtml(typeNames[b.type] || b.type) +
            '</span> <span class="bangla-text">' +
            escapeHtml(b.text) +
            "</span></li>"
          );
        })
        .join("") +
      "</ol>";

    var srLinesHtml =
      '<ol class="sr-preview-list">' +
      blocks
        .map(function (b, idx) {
          var prefix = prefixes[b.type] || "";
          var isActive = state.srPreview.activeIndex === idx;
          return (
            '<li class="sr-preview-item' +
            (isActive ? " is-active" : "") +
            '">' +
            "<strong>" +
            escapeHtml(prefix) +
            '</strong> <span class="bangla-text">' +
            escapeHtml(b.text) +
            "</span></li>"
          );
        })
        .join("") +
      "</ol>";

    return (
      '<div class="accessible-text-module">' +
      "<h4>" +
      escapeHtml(ax.outlineTitle) +
      "</h4>" +
      outlineHtml +
      "<h4>" +
      escapeHtml(ax.readingOrderTitle) +
      "</h4>" +
      readingOrderHtml +
      "<h4>" +
      escapeHtml(ax.imageSectionTitle) +
      "</h4>" +
      '<div class="figure-alt-split">' +
      renderAccessibleSampleFigureSvg(ax.imageAltText) +
      "<div>" +
      "<p><strong>" +
      escapeHtml(prefixes.img) +
      "</strong> " +
      escapeHtml(ax.imageAltText) +
      "</p>" +
      "<p><small>" +
      escapeHtml(ax.imageSvgCaption) +
      "</small></p>" +
      "</div>" +
      "</div>" +
      '<div style="margin-top:20px;">' +
      '<div class="flex-row" style="justify-content:space-between;">' +
      '<h4 style="margin:0;">' +
      escapeHtml(ax.previewTitle) +
      "</h4>" +
      '<button type="button" class="btn btn-secondary btn-sm" data-action="toggle-sr-preview">' +
      escapeHtml(state.srPreview.playing ? ax.stopPreviewBtn : ax.playPreviewBtn) +
      "</button>" +
      "</div>" +
      "<p><small>" +
      escapeHtml(ax.previewHint) +
      "</small></p>" +
      srLinesHtml +
      "</div>" +
      (showDownloadBtn
        ? '<button type="button" class="btn btn-secondary" data-action="download-accessible">' +
          escapeHtml(dict.workspace.convert.accessibleCard.downloadBtn) +
          "</button>"
        : "") +
      "</div>"
    );
  }

  /* ------------------------------------------------------------------
   * Landing Page
   * ------------------------------------------------------------------ */
  function renderHomePage() {
    var dict = t();
    var h = dict.hero;
    var prob = dict.problem;
    var outs = dict.outputsSection;
    var sdg = dict.sdgSection;

    var problemStatementsHtml = prob.statements
      .map(function (st) {
        return (
          '<li class="problem-statement-item">' +
          '<p class="problem-statement-text">' +
          escapeHtml(st.text) +
          "</p>" +
          '<p class="problem-statement-source">' +
          escapeHtml(st.source) +
          "</p>" +
          "</li>"
        );
      })
      .join("");

    var outputsHtml = outs.items
      .map(function (item, index) {
        var reversed = index % 2 === 1 ? " is-reversed" : "";
        return (
          '<article class="alternating-row' +
          reversed +
          '">' +
          '<div class="alt-copy">' +
          '<span class="tag ' +
          (index === 0 ? "tag-indigo" : "tag-amber") +
          '">' +
          escapeHtml(item.badge) +
          "</span>" +
          '<h3 class="alt-title">' +
          escapeHtml(item.title) +
          "</h3>" +
          "<p>" +
          escapeHtml(item.helps) +
          "</p>" +
          "<p><small>" +
          escapeHtml(item.note) +
          "</small></p>" +
          "</div>" +
          '<div class="alt-visual">' +
          renderBrailleDotsIllustration(index + 1) +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="hero-section" aria-labelledby="hero-headline">' +
      '<div class="hero-pastel-bg" aria-hidden="true">' +
      '<div class="pastel-square pastel-square-1"></div>' +
      '<div class="pastel-square pastel-square-2"></div>' +
      "</div>" +
      '<div class="container hero-inner">' +
      '<p class="hero-eyebrow">' +
      escapeHtml(h.eyebrow) +
      "</p>" +
      '<div class="hero-lens-stage" id="hero-lens-stage">' +
      '<div class="hero-title-wrap" id="hero-title-wrap">' +
      '<h1 class="hero-bangla-title">' +
      escapeHtml(DATA.shared.brandMark) +
      "</h1>" +
      '<div class="hero-braille-layer" id="hero-braille-layer" aria-hidden="true">' +
      escapeHtml(DATA.shared.brailleTitle) +
      "</div>" +
      "</div>" +
      '<span class="sr-only">' +
      escapeHtml(h.brailleTitleSr) +
      "</span>" +
      '<div class="braille-lens" id="braille-lens" tabindex="0" role="img" aria-label="' +
      escapeHtml(h.lensAria) +
      '"></div>' +
      "</div>" +
      '<div class="hero-lens-hints">' +
      "<span>" +
      escapeHtml(h.hintEn) +
      "</span>" +
      '<span class="bangla-text">' +
      escapeHtml(h.hintBn) +
      "</span>" +
      "</div>" +
      '<h2 id="hero-headline" class="hero-headline">' +
      escapeHtml(h.headline) +
      "</h2>" +
      '<p class="hero-platform-intro">' +
      escapeHtml(h.platformIntro) +
      "</p>" +
      '<p class="hero-supporting">' +
      escapeHtml(h.supporting) +
      "</p>" +
      '<div class="role-entry-grid">' +
      '<button type="button" class="role-entry-btn role-institution" data-action="role-entry" data-role="institution">' +
      '<span class="role-entry-title">' +
      escapeHtml(h.roleInstitutionTitle) +
      "</span>" +
      '<span class="role-entry-desc">' +
      escapeHtml(h.roleInstitutionDesc) +
      "</span>" +
      '<span class="role-entry-outputs">' +
      escapeHtml(h.roleInstitutionOutputs) +
      "</span>" +
      "</button>" +
      '<button type="button" class="role-entry-btn role-student" data-action="role-entry" data-role="student">' +
      '<span class="role-entry-title">' +
      escapeHtml(h.roleStudentTitle) +
      "</span>" +
      '<span class="role-entry-desc">' +
      escapeHtml(h.roleStudentDesc) +
      "</span>" +
      '<span class="role-entry-outputs">' +
      escapeHtml(h.roleStudentOutputs) +
      "</span>" +
      "</button>" +
      "</div>" +
      '<button type="button" class="hero-secondary-link" data-route-btn="how-it-works">' +
      escapeHtml(h.secondaryLink) +
      "</button>" +
      "</div>" +
      "</section>" +
      '<section class="editorial-section editorial-section-alt reveal-section">' +
      '<div class="container">' +
      '<p class="section-eyebrow">' +
      escapeHtml(outs.eyebrow) +
      "</p>" +
      '<h2 class="section-heading-lg">' +
      escapeHtml(outs.heading) +
      "</h2>" +
      '<div class="alternating-list">' +
      outputsHtml +
      "</div>" +
      "</div>" +
      "</section>" +
      '<section class="editorial-section reveal-section">' +
      '<div class="container">' +
      '<h2 class="section-heading-lg">' +
      escapeHtml(prob.heading) +
      "</h2>" +
      '<ul class="problem-statements">' +
      problemStatementsHtml +
      "</ul>" +
      '<p class="problem-closing-sentence">' +
      escapeHtml(prob.closingSentence) +
      "</p>" +
      "</div>" +
      "</section>" +
      '<section class="editorial-section editorial-section-alt reveal-section">' +
      '<div class="container">' +
      '<div class="braille-divider" aria-hidden="true">' +
      '<div class="braille-divider-dots"><span></span><span></span><span></span><span></span><span></span><span></span></div>' +
      "</div>" +
      '<span class="tag tag-amber">' +
      escapeHtml(sdg.badge) +
      "</span>" +
      '<h2 class="section-heading-lg" style="margin-top:14px;">' +
      escapeHtml(sdg.heading) +
      "</h2>" +
      '<p style="max-width:68ch;font-size:1.1rem;">' +
      escapeHtml(sdg.body) +
      "</p>" +
      '<div style="margin-top:24px;">' +
      '<button type="button" class="btn btn-primary" data-route-btn="contact">' +
      escapeHtml(sdg.ctaContact) +
      "</button>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  /* ------------------------------------------------------------------
   * Simulated Auth Page (Log in / Sign up)
   * ------------------------------------------------------------------ */
  function renderAuthPage() {
    var au = t().auth;
    var a = state.auth;
    var isSignup = a.mode === "signup";
    var isInstitution = a.role === "institution";

    var errKeys = Object.keys(a.errors || {});
    var errorSummaryHtml = "";
    if (errKeys.length > 0) {
      errorSummaryHtml =
        '<div id="auth-error-summary" class="error-summary" role="alert" aria-live="polite" tabindex="-1">' +
        "<h3>" +
        escapeHtml(au.errorSummaryHeading) +
        "</h3>" +
        "<ul>" +
        errKeys
          .map(function (k) {
            return "<li>" + escapeHtml(a.errors[k]) + "</li>";
          })
          .join("") +
        "</ul>" +
        "</div>";
    }

    return (
      '<section class="editorial-section">' +
      '<div class="container">' +
      '<div class="panel-box" style="max-width:640px;margin-inline:auto;">' +
      "<h1>" +
      escapeHtml(au.title) +
      "</h1>" +
      '<p style="color:var(--text-muted);">' +
      escapeHtml(au.subtitle) +
      "</p>" +
      (a.redirectNotice
        ? '<div class="panel-box" style="background:var(--accent-soft);border-color:var(--accent);margin-bottom:16px;" role="status">' +
          escapeHtml(au.redirectNotice) +
          "</div>"
        : "") +
      '<p class="root-cause-callout" style="margin-bottom:20px;">' +
      escapeHtml(au.safetyNote) +
      "</p>" +
      '<div class="auth-tabs" role="tablist" aria-label="Authentication mode">' +
      '<button type="button" role="tab" class="btn ' +
      (!isSignup ? "btn-primary" : "btn-secondary") +
      '" aria-selected="' +
      (!isSignup) +
      '" data-action="auth-tab" data-mode="login">' +
      escapeHtml(au.tabs.login) +
      "</button>" +
      '<button type="button" role="tab" class="btn ' +
      (isSignup ? "btn-primary" : "btn-secondary") +
      '" aria-selected="' +
      isSignup +
      '" data-action="auth-tab" data-mode="signup">' +
      escapeHtml(au.tabs.signup) +
      "</button>" +
      "</div>" +
      '<div class="flex-row" style="margin-bottom:18px;">' +
      '<button type="button" class="btn btn-secondary btn-sm" data-action="fill-demo-auth" data-demo-role="institution">' +
      escapeHtml(au.demoBtnInstitution) +
      "</button>" +
      '<button type="button" class="btn btn-secondary btn-sm" data-action="fill-demo-auth" data-demo-role="student">' +
      escapeHtml(au.demoBtnStudent) +
      "</button>" +
      "</div>" +
      errorSummaryHtml +
      '<form id="auth-form" novalidate>' +
      '<fieldset class="role-fieldset">' +
      "<legend>" +
      escapeHtml(au.roleLegend) +
      "</legend>" +
      '<label class="role-radio-label">' +
      '<input type="radio" name="authRole" value="institution"' +
      (isInstitution ? " checked" : "") +
      ' data-action="auth-role" />' +
      "<span>" +
      escapeHtml(au.roles.institution) +
      "</span>" +
      "</label>" +
      '<label class="role-radio-label">' +
      '<input type="radio" name="authRole" value="student"' +
      (!isInstitution ? " checked" : "") +
      ' data-action="auth-role" />' +
      "<span>" +
      escapeHtml(au.roles.student) +
      "</span>" +
      "</label>" +
      "</fieldset>" +
      (isSignup
        ? renderAuthField("auth-name", "name", au.fields.name, "text", "name", a.name, a.errors.name)
        : "") +
      (isSignup && isInstitution
        ? renderAuthField("auth-org", "org", au.fields.org, "text", "organization", a.org, a.errors.org)
        : "") +
      renderAuthField("auth-email", "email", au.fields.email, "email", "email", a.email, a.errors.email) +
      renderPasswordField(
        "auth-password",
        "password",
        au.fields.password,
        isSignup ? "new-password" : "current-password",
        a.password,
        a.showPass,
        "toggle-pass",
        a.errors.password
      ) +
      (isSignup
        ? renderPasswordField(
            "auth-confirmPassword",
            "confirmPassword",
            au.fields.confirmPassword,
            "new-password",
            a.confirmPassword,
            a.showConfirmPass,
            "toggle-confirm-pass",
            a.errors.confirmPassword
          )
        : "") +
      '<button type="submit" class="btn btn-primary" style="margin-top:8px;">' +
      escapeHtml(isSignup ? au.submitSignup : au.submitLogin) +
      "</button>" +
      "</form>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderAuthField(id, name, label, type, autoComplete, value, error) {
    return (
      '<div class="form-field">' +
      '<label for="' +
      id +
      '">' +
      escapeHtml(label) +
      "</label>" +
      '<input id="' +
      id +
      '" name="' +
      name +
      '" type="' +
      type +
      '" autocomplete="' +
      autoComplete +
      '" value="' +
      escapeHtml(value) +
      '"' +
      (error ? ' aria-invalid="true" aria-describedby="err-' + id + '"' : "") +
      " />" +
      (error ? '<div id="err-' + id + '" class="field-error">' + escapeHtml(error) + "</div>" : "") +
      "</div>"
    );
  }

  function renderPasswordField(id, name, label, autoComplete, value, shown, toggleAction, error) {
    var au = t().auth;
    return (
      '<div class="form-field">' +
      '<label for="' +
      id +
      '">' +
      escapeHtml(label) +
      "</label>" +
      '<div class="password-row">' +
      '<input id="' +
      id +
      '" name="' +
      name +
      '" type="' +
      (shown ? "text" : "password") +
      '" autocomplete="' +
      autoComplete +
      '" value="' +
      escapeHtml(value) +
      '"' +
      (error ? ' aria-invalid="true" aria-describedby="err-' + id + '"' : "") +
      " />" +
      '<button type="button" class="btn btn-secondary btn-sm" data-action="' +
      toggleAction +
      '" aria-pressed="' +
      shown +
      '">' +
      escapeHtml(shown ? au.hidePassword : au.showPassword) +
      "</button>" +
      "</div>" +
      (error ? '<div id="err-' + id + '" class="field-error">' + escapeHtml(error) + "</div>" : "") +
      "</div>"
    );
  }

  function initAuthForm() {
    var form = document.getElementById("auth-form");
    if (!form) return;

    form.addEventListener("input", function (e) {
      var n = e.target.name;
      if (n && n in state.auth) {
        state.auth[n] = e.target.value;
      }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var au = t().auth;
      var a = state.auth;
      var errs = {};

      if (a.mode === "signup") {
        if (!a.name.trim()) errs.name = au.errors.nameRequired;
        if (a.role === "institution" && !a.org.trim()) errs.org = au.errors.orgRequired;
      }
      if (!isValidEmail(a.email)) {
        errs.email = au.errors.emailInvalid;
      }
      if (!a.password || a.password.length < 8) {
        errs.password = au.errors.passwordLength;
      }
      if (a.mode === "signup" && a.confirmPassword !== a.password) {
        errs.confirmPassword = au.errors.passwordMismatch;
      }

      a.errors = errs;
      var errKeys = Object.keys(errs);
      if (errKeys.length > 0) {
        renderAppPreserveScroll();
        var firstField = document.getElementById("auth-" + errKeys[0]);
        if (firstField) firstField.focus();
        return;
      }

      var displayName =
        a.mode === "signup" && a.name.trim()
          ? a.name.trim()
          : a.role === "institution"
          ? DATA.shared.demoAccounts.institution.name
          : DATA.shared.demoAccounts.student.name;

      saveSession(a.role, displayName);

      // Immediately clear email and password from in-memory form state
      a.name = "";
      a.org = "";
      a.email = "";
      a.password = "";
      a.confirmPassword = "";
      a.showPass = false;
      a.showConfirmPass = false;
      a.errors = {};
      a.redirectNotice = false;

      showToast(t().toasts.signedIn);
      navigateTo(state.session.role === "institution" ? "workspace" : "library");
    });
  }

  /* ------------------------------------------------------------------
   * Institution Workspace (Single Numbered Stepper + Access Guard)
   * ------------------------------------------------------------------ */
  function getReviewedCount() {
    var fd = state.workspace.flaggedDone;
    return (fd.fw1 ? 1 : 0) + (fd.fw2 ? 1 : 0) + (fd.fw3 ? 1 : 0);
  }

  function renderWorkspaceBlocked() {
    var g = t().workspace.guard;
    return (
      '<section class="editorial-section">' +
      '<div class="container">' +
      '<div class="panel-box" role="alert" style="max-width:680px;margin-inline:auto;border-left:6px solid var(--danger);">' +
      '<h1 style="margin-top:0;">' +
      escapeHtml(g.blockedTitle) +
      "</h1>" +
      "<p>" +
      escapeHtml(g.blockedDesc) +
      "</p>" +
      '<div class="flex-row" style="margin-top:20px;">' +
      '<button type="button" class="btn btn-primary" data-route-btn="library">' +
      escapeHtml(g.goLibraryBtn) +
      "</button>" +
      '<button type="button" class="btn btn-secondary" data-action="switch-to-institution">' +
      escapeHtml(g.switchInstBtn) +
      "</button>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderWorkspaceHeader() {
    var dict = t();
    var ws = dict.workspace;
    var step = state.workspace.step;

    var canReview = state.workspace.fileLoaded;
    var allWordsReviewed = getReviewedCount() === 3;
    var canConvert = canReview && allWordsReviewed;

    var stepperSteps = [
      { id: "upload", num: 1, label: ws.stepsNav.upload, enabled: true, done: state.workspace.fileLoaded && step !== "upload" },
      { id: "processing", num: 2, label: ws.stepsNav.processing, enabled: state.workspace.fileLoaded, done: ["review", "convert", "publish"].indexOf(step) !== -1 },
      { id: "review", num: 3, label: ws.stepsNav.review, enabled: canReview, done: allWordsReviewed && ["convert", "publish"].indexOf(step) !== -1 },
      { id: "convert", num: 4, label: ws.stepsNav.convert, enabled: canConvert, done: step === "publish" },
      { id: "publish", num: 5, label: ws.stepsNav.publish, enabled: canConvert, done: state.workspace.published }
    ];

    var currentObj = stepperSteps[0];
    var currentIdx = 0;
    stepperSteps.forEach(function (st, idx) {
      if (st.id === step) {
        currentObj = st;
        currentIdx = idx;
      }
    });

    var prevStep = currentIdx > 0 ? stepperSteps[currentIdx - 1] : null;
    var nextStep = currentIdx < stepperSteps.length - 1 ? stepperSteps[currentIdx + 1] : null;

    var stepperHtml = stepperSteps
      .map(function (st) {
        var cls = "stepper-tab" + (st.done && step !== st.id ? " is-done" : "");
        return (
          '<button type="button" class="' +
          cls +
          '" data-action="ws-step" data-step="' +
          st.id +
          '"' +
          (step === st.id ? ' aria-current="step"' : "") +
          (!st.enabled ? " disabled" : "") +
          ">" +
          escapeHtml(st.label) +
          "</button>"
        );
      })
      .join("");

    var compactLabel = formatTemplate(ws.compactStepTemplate, {
      num: currentObj.num,
      label: currentObj.label.replace(/^[0-9০-৯]+\.\s*/, "")
    });

    var fileBadge = state.workspace.fileLoaded
      ? '<span class="tag tag-success">' +
        escapeHtml(ws.loadedFileBadge + " " + state.workspace.fileName) +
        "</span>"
      : '<span class="tag">' + escapeHtml(ws.noFileBadge) + "</span>";

    return (
      '<div class="workspace-sticky-header">' +
      '<div class="container">' +
      '<div class="flex-row" style="justify-content:space-between;margin-bottom:10px;">' +
      "<div>" +
      '<h1 style="margin:0;font-size:1.6rem;">' +
      escapeHtml(ws.title) +
      "</h1>" +
      "<p style=\"margin:2px 0 0;color:var(--text-muted);font-size:0.94rem;\">" +
      escapeHtml(ws.subtitle) +
      "</p>" +
      "</div>" +
      fileBadge +
      "</div>" +
      '<nav aria-label="' +
      escapeHtml(ws.stepperAria) +
      '">' +
      '<div class="stepper-tabs">' +
      stepperHtml +
      "</div>" +
      '<div class="stepper-compact-mobile">' +
      "<strong>" +
      escapeHtml(compactLabel) +
      "</strong>" +
      '<div class="flex-row">' +
      '<button type="button" class="btn btn-secondary btn-sm" data-action="ws-step" data-step="' +
      (prevStep ? prevStep.id : "upload") +
      '"' +
      (!prevStep || !prevStep.enabled ? " disabled" : "") +
      ">" +
      escapeHtml(ws.prevStepBtn) +
      "</button>" +
      '<button type="button" class="btn btn-primary btn-sm" data-action="ws-step" data-step="' +
      (nextStep ? nextStep.id : "publish") +
      '"' +
      (!nextStep || !nextStep.enabled ? " disabled" : "") +
      ">" +
      escapeHtml(ws.nextStepBtn) +
      "</button>" +
      "</div>" +
      "</div>" +
      "</nav>" +
      "</div>" +
      "</div>"
    );
  }

  function renderWorkspaceUpload() {
    var up = t().workspace.upload;
    var chips = up.outputChips
      .map(function (c, i) {
        return '<span class="tag ' + (i === 0 ? "tag-indigo" : "tag-amber") + '">' + escapeHtml(c) + "</span>";
      })
      .join("");

    return (
      '<div class="panel-box">' +
      "<h2>" +
      escapeHtml(up.heading) +
      "</h2>" +
      '<div id="upload-dropzone" class="upload-dropzone" tabindex="0" role="region" aria-label="' +
      escapeHtml(up.dropTitle) +
      '">' +
      "<p style=\"font-size:1.15rem;font-weight:700;margin-top:0;\">" +
      escapeHtml(up.dropTitle) +
      "</p>" +
      "<p>" +
      escapeHtml(up.dropDesc) +
      "</p>" +
      '<div class="flex-row" style="justify-content:center;">' +
      '<button type="button" class="btn btn-primary" data-action="load-sample">' +
      escapeHtml(up.loadSampleBtn) +
      "</button>" +
      "</div>" +
      (state.workspace.fileLoaded
        ? '<div class="file-chip">' +
          "<span>" +
          escapeHtml(up.sampleChipText) +
          "</span>" +
          '<button type="button" class="btn btn-secondary btn-sm" data-action="clear-sample">' +
          escapeHtml(up.removeSampleBtn) +
          "</button>" +
          "</div>"
        : "") +
      "</div>" +
      '<div style="margin-top:24px;">' +
      "<p><strong>" +
      escapeHtml(up.outputsHeading) +
      "</strong></p>" +
      '<div class="flex-row">' +
      chips +
      "</div>" +
      "<p style=\"margin-top:12px;color:var(--text-muted);\">" +
      escapeHtml(up.helperNote) +
      "</p>" +
      "</div>" +
      '<div style="margin-top:24px;padding-top:20px;border-top:1px solid var(--border);" class="flex-row">' +
      '<button type="button" class="btn btn-accent" data-action="start-convert"' +
      (!state.workspace.fileLoaded ? " disabled" : "") +
      ">" +
      escapeHtml(up.convertBtn) +
      "</button>" +
      (!state.workspace.fileLoaded ? "<span><small>" + escapeHtml(up.convertDisabledHint) + "</small></span>" : "") +
      "</div>" +
      "</div>"
    );
  }

  function renderWorkspaceProcessing() {
    var pr = t().workspace.processing;
    var activeIdx = state.workspace.processingIndex;
    var pct = Math.min(100, Math.round(((activeIdx + 1) / pr.stages.length) * 100));

    var stagesHtml = pr.stages
      .map(function (st, idx) {
        var cls = "processing-stage-item";
        if (idx < activeIdx) cls += " is-done";
        else if (idx === activeIdx) cls += " is-active";
        return (
          '<li class="' +
          cls +
          '">' +
          "<div><strong>" +
          escapeHtml(st.title) +
          "</strong><br><small>" +
          escapeHtml(st.desc) +
          "</small></div>" +
          '<span class="tag">' +
          escapeHtml(idx < activeIdx ? "100%" : idx === activeIdx ? "..." : "0%") +
          "</span>" +
          "</li>"
        );
      })
      .join("");

    return (
      '<div class="panel-box">' +
      '<div class="flex-row" style="justify-content:space-between;">' +
      "<div>" +
      "<h2 style=\"margin-top:0;\">" +
      escapeHtml(pr.heading) +
      "</h2>" +
      "<p>" +
      escapeHtml(pr.sub) +
      "</p>" +
      "</div>" +
      '<div class="braille-loader" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span></div>' +
      "</div>" +
      '<div class="progress-track" role="progressbar" aria-label="' +
      escapeHtml(pr.progressLabel) +
      '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' +
      pct +
      '">' +
      '<div class="progress-fill" style="width:' +
      pct +
      '%;"></div>' +
      "</div>" +
      '<ul class="processing-stage-list">' +
      stagesHtml +
      "</ul>" +
      "</div>"
    );
  }

  function renderWorkspaceReview() {
    var rv = t().workspace.review;
    var ws = state.workspace;
    var done = getReviewedCount();
    var allDone = done === 3;
    var scanActive = ws.reviewMobileTab !== "text";

    var legendHtml = rv.legendItems
      .map(function (item) {
        return '<span class="tag">' + escapeHtml(item.label) + "</span>";
      })
      .join("");

    var flaggedHtml = DATA.shared.flaggedWords
      .map(function (fw) {
        var isDone = !!ws.flaggedDone[fw.id];
        var isEditing = ws.editingWordId === fw.id;
        var currentVal = ws.wordValues[fw.id];

        return (
          '<div class="flagged-word-card' +
          (isDone ? " is-reviewed" : "") +
          '" data-braille-word="' +
          fw.id +
          '">' +
          '<div class="flex-row" style="justify-content:space-between;">' +
          '<strong class="bangla-text" style="font-size:1.15rem;">' +
          escapeHtml(currentVal) +
          "</strong>" +
          (isDone
            ? '<span class="tag tag-success">' + escapeHtml(rv.reviewedBadge) + "</span>"
            : '<span class="tag tag-amber">' +
              escapeHtml(fw.mode === "fix" ? rv.suggestedFixLabel + " " + fw.suggestedFix : rv.confirmOnlyLabel) +
              "</span>") +
          "</div>" +
          '<p style="margin:6px 0;"><small>' +
          escapeHtml(rv.ocrGuessLabel) +
          ' <span class="bangla-text">' +
          escapeHtml(fw.ocrGuess) +
          "</span></small></p>" +
          (isEditing
            ? '<div class="flex-row" style="margin-top:8px;">' +
              '<label class="sr-only" for="edit-word-' +
              fw.id +
              '">' +
              escapeHtml(fw.target) +
              "</label>" +
              '<input id="edit-word-' +
              fw.id +
              '" type="text" class="bangla-text" value="' +
              escapeHtml(currentVal) +
              '" style="padding:8px;min-height:44px;border:2px solid var(--primary);border-radius:8px;flex:1;" />' +
              '<button type="button" class="btn btn-primary btn-sm" data-action="save-word" data-word-id="' +
              fw.id +
              '">' +
              escapeHtml(rv.saveEditBtn) +
              "</button>" +
              '<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-word">' +
              escapeHtml(rv.cancelEditBtn) +
              "</button>" +
              "</div>"
            : '<div class="flex-row" style="margin-top:8px;">' +
              '<button type="button" class="btn btn-primary btn-sm" data-action="accept-word" data-word-id="' +
              fw.id +
              '" data-braille-word="' +
              fw.id +
              '">' +
              escapeHtml(fw.mode === "fix" ? rv.acceptBtn : rv.confirmBtn) +
              "</button>" +
              '<button type="button" class="btn btn-secondary btn-sm" data-action="edit-word" data-word-id="' +
              fw.id +
              '" data-braille-word="' +
              fw.id +
              '">' +
              escapeHtml(rv.editBtn) +
              "</button>" +
              "</div>") +
          "</div>"
        );
      })
      .join("");

    var activeWordObj = null;
    if (ws.activeBrailleWordId) {
      DATA.shared.flaggedWords.forEach(function (w) {
        if (w.id === ws.activeBrailleWordId) activeWordObj = w;
      });
    }

    var brailleStripBody = activeWordObj
      ? '<p style="margin:0;"><strong>' +
        escapeHtml(ws.wordValues[activeWordObj.id]) +
        "</strong></p>" +
        '<div class="braille-cells-display" aria-label="' +
        escapeHtml(activeWordObj.brailleCells) +
        '">' +
        escapeHtml(activeWordObj.brailleBreakdown.join(" ")) +
        "</div>"
      : "<p style=\"margin:0;color:var(--text-muted);\">" + escapeHtml(rv.brailleStripDefault) + "</p>";

    return (
      '<div class="panel-box">' +
      '<div class="flex-row" style="justify-content:space-between;">' +
      "<div>" +
      "<h2 style=\"margin-top:0;\">" +
      escapeHtml(rv.heading) +
      "</h2>" +
      "<p>" +
      escapeHtml(rv.sub) +
      "</p>" +
      "</div>" +
      '<span class="tag ' +
      (allDone ? "tag-success" : "tag-amber") +
      '">' +
      escapeHtml(formatTemplate(rv.progressTemplate, { done: done, total: 3 })) +
      "</span>" +
      "</div>" +
      '<div class="flex-row" style="margin-bottom:18px;" aria-label="' +
      escapeHtml(rv.legendTitle) +
      '">' +
      "<strong>" +
      escapeHtml(rv.legendTitle) +
      ":</strong> " +
      legendHtml +
      "</div>" +
      '<div class="review-mobile-tabs" role="tablist" aria-label="Review view">' +
      '<button type="button" role="tab" class="btn ' +
      (scanActive ? "btn-primary" : "btn-secondary") +
      '" aria-selected="' +
      scanActive +
      '" data-action="review-tab" data-tab="scan">' +
      escapeHtml(rv.tabScan) +
      "</button>" +
      '<button type="button" role="tab" class="btn ' +
      (!scanActive ? "btn-primary" : "btn-secondary") +
      '" aria-selected="' +
      (!scanActive) +
      '" data-action="review-tab" data-tab="text">' +
      escapeHtml(rv.tabText) +
      "</button>" +
      "</div>" +
      '<div class="review-split">' +
      '<div class="review-pane' +
      (scanActive ? "" : " is-hidden-mobile") +
      '">' +
      "<h3>" +
      escapeHtml(rv.scannedPaneTitle) +
      "</h3>" +
      '<div class="scanned-paper">' +
      "<p><small>" +
      escapeHtml(rv.scannedPageMeta) +
      " · " +
      escapeHtml(ws.fileName || DATA.shared.sampleFileName) +
      "</small></p>" +
      '<p><span class="scan-highlight is-heading">' +
      escapeHtml(DATA.shared.sampleHeadings[0].text) +
      "</span></p>" +
      "<p>" +
      'ব্রেইল পদ্ধতি <span class="scan-highlight' +
      (ws.flaggedDone.fw1 ? " is-reviewed" : "") +
      '">' +
      escapeHtml(ws.wordValues.fw1) +
      '</span> শিক্ষার্থীদের পড়াশোনার একটি <span class="scan-highlight' +
      (ws.flaggedDone.fw2 ? " is-reviewed" : "") +
      '">' +
      escapeHtml(ws.wordValues.fw2) +
      "</span> মাধ্যম।" +
      "</p>" +
      '<p><span class="scan-highlight is-heading">' +
      escapeHtml(DATA.shared.sampleHeadings[1].text) +
      "</span></p>" +
      "<p>" +
      'কিন্তু বাংলা ভাষায় ব্রেইল বই তৈরি করা সময়সাপেক্ষ এবং ব্যয়বহুল। সহজ <span class="scan-highlight' +
      (ws.flaggedDone.fw3 ? " is-reviewed" : "") +
      '">' +
      escapeHtml(ws.wordValues.fw3) +
      "</span> এই কাজকে দ্রুত ও সবার জন্য সহজলভ্য করতে পারে।" +
      "</p>" +
      "</div>" +
      '<div style="margin-top:16px;">' +
      "<h4>" +
      escapeHtml(rv.detectedHeadingsTitle) +
      "</h4>" +
      '<div class="flex-row">' +
      '<span class="tag tag-indigo">' +
      escapeHtml(rv.heading1Badge) +
      ': <span class="bangla-text">' +
      escapeHtml(DATA.shared.sampleHeadings[0].text) +
      "</span></span>" +
      '<span class="tag tag-indigo">' +
      escapeHtml(rv.heading2Badge) +
      ': <span class="bangla-text">' +
      escapeHtml(DATA.shared.sampleHeadings[1].text) +
      "</span></span>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="review-pane' +
      (!scanActive ? "" : " is-hidden-mobile") +
      '">' +
      "<h3>" +
      escapeHtml(rv.editorPaneTitle) +
      "</h3>" +
      '<label for="bangla-review-editor">' +
      escapeHtml(rv.editorLabel) +
      "</label>" +
      '<textarea id="bangla-review-editor" class="bangla-editor" data-action="edit-review-text">' +
      escapeHtml(ws.reviewText) +
      "</textarea>" +
      '<h3 style="margin-top:20px;">' +
      escapeHtml(rv.flaggedTitle) +
      "</h3>" +
      flaggedHtml +
      '<div class="braille-cell-strip">' +
      '<div class="flex-row" style="justify-content:space-between;">' +
      "<strong>" +
      escapeHtml(rv.brailleStripTitle) +
      "</strong>" +
      '<span class="tag tag-amber">' +
      escapeHtml(rv.illustrativeTag) +
      "</span>" +
      "</div>" +
      brailleStripBody +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="flex-row" style="justify-content:space-between;margin-top:24px;padding-top:20px;border-top:1px solid var(--border);">' +
      '<button type="button" class="btn btn-secondary" data-action="ws-step" data-step="upload">' +
      escapeHtml(rv.backToUploadBtn) +
      "</button>" +
      '<div class="flex-row">' +
      (!allDone ? "<span><small>" + escapeHtml(rv.looksGoodHint) + "</small></span>" : "") +
      '<button type="button" class="btn btn-accent" data-action="ws-step" data-step="convert"' +
      (!allDone ? " disabled" : "") +
      ">" +
      escapeHtml(rv.looksGoodBtn) +
      "</button>" +
      "</div>" +
      "</div>" +
      "</div>"
    );
  }

  function renderWorkspaceConvert() {
    var cv = t().workspace.convert;
    var bc = cv.brailleCard;
    var ac = cv.audioCard;
    var xc = cv.accessibleCard;
    var done = getReviewedCount();
    var isDots = state.workspace.brailleViewMode === "dots";
    var lines = isDots
      ? DATA.shared.illustrativeBrailleOutput.dots
      : DATA.shared.illustrativeBrailleOutput.plainMapping;

    var docBlocks = [
      { type: "h1", text: DATA.shared.sampleHeadings[0].text },
      { type: "p", text: DATA.shared.sampleParagraphParts.part1 },
      { type: "h2", text: DATA.shared.sampleHeadings[1].text },
      { type: "p", text: DATA.shared.sampleParagraphParts.part2 },
      { type: "img", text: t().accessibleText.imageAltText }
    ];

    return (
      '<div class="results-stack">' +
      '<div class="panel-box">' +
      '<div class="flex-row" style="justify-content:space-between;">' +
      "<h2 style=\"margin:0;\">" +
      escapeHtml(cv.heading) +
      "</h2>" +
      '<span class="tag tag-success">' +
      escapeHtml(formatTemplate(cv.reviewSummaryTemplate, { done: done, total: 3 })) +
      "</span>" +
      "</div>" +
      "</div>" +
      '<section class="panel-box" aria-labelledby="res-braille-h">' +
      '<div class="flex-row" style="justify-content:space-between;margin-bottom:12px;">' +
      '<div class="flex-row">' +
      '<h3 id="res-braille-h" style="margin:0;">' +
      escapeHtml(bc.title) +
      "</h3>" +
      '<span class="tag tag-indigo">' +
      escapeHtml(bc.audienceTag) +
      "</span>" +
      '<span class="tag">' +
      escapeHtml(bc.fileBadge) +
      "</span>" +
      '<span class="tag tag-amber">' +
      escapeHtml(bc.tag) +
      "</span>" +
      "</div>" +
      '<div class="flex-row">' +
      '<div class="braille-loader" aria-hidden="true" style="padding:8px;gap:5px;"><span></span><span></span><span></span><span></span><span></span><span></span></div>' +
      '<div class="pill-toggle-group" role="group" aria-label="Braille preview mode">' +
      '<button type="button" data-action="braille-mode" data-mode="dots" aria-pressed="' +
      isDots +
      '">' +
      escapeHtml(bc.toggleDots) +
      "</button>" +
      '<button type="button" data-action="braille-mode" data-mode="text" aria-pressed="' +
      (!isDots) +
      '">' +
      escapeHtml(bc.toggleText) +
      "</button>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="braille-preview-box' +
      (isDots ? "" : " is-plain") +
      '">' +
      lines
        .map(function (line) {
          return "<div>" + escapeHtml(line) + "</div>";
        })
        .join("") +
      "</div>" +
      '<div style="margin-top:16px;">' +
      '<button type="button" class="btn btn-primary" data-action="download-braille">' +
      escapeHtml(bc.downloadBtn) +
      "</button>" +
      "</div>" +
      "</section>" +
      '<section class="panel-box" aria-labelledby="res-audio-h">' +
      '<div class="flex-row" style="justify-content:space-between;margin-bottom:12px;">' +
      '<div class="flex-row">' +
      '<h3 id="res-audio-h" style="margin:0;">' +
      escapeHtml(ac.title) +
      "</h3>" +
      '<span class="tag tag-amber">' +
      escapeHtml(ac.audienceTag) +
      "</span>" +
      "</div>" +
      "<strong>" +
      escapeHtml(ac.prompt) +
      "</strong>" +
      "</div>" +
      renderSimulatedAudioPlayer("workspace-results") +
      '<div style="margin-top:16px;">' +
      '<button type="button" class="btn btn-secondary" data-action="download-audio">' +
      escapeHtml(ac.downloadBtn) +
      "</button>" +
      "</div>" +
      "</section>" +
      '<section class="panel-box" aria-labelledby="res-ax-h">' +
      '<div class="flex-row" style="margin-bottom:12px;">' +
      '<h3 id="res-ax-h" style="margin:0;">' +
      escapeHtml(xc.title) +
      "</h3>" +
      '<span class="tag tag-amber">' +
      escapeHtml(xc.audienceTag) +
      "</span>" +
      "</div>" +
      renderAccessibleTextModule(DATA.shared.sampleHeadings, docBlocks, true) +
      "</section>" +
      '<div class="flex-row" style="justify-content:space-between;">' +
      '<button type="button" class="btn btn-secondary" data-action="ws-step" data-step="review">' +
      escapeHtml(cv.backToReviewBtn) +
      "</button>" +
      '<button type="button" class="btn btn-accent" data-action="ws-step" data-step="publish">' +
      escapeHtml(cv.proceedPublishBtn) +
      "</button>" +
      "</div>" +
      "</div>"
    );
  }

  function renderWorkspacePublish() {
    var pb = t().workspace.publish;
    var ws = state.workspace;

    return (
      '<div class="panel-box">' +
      "<h2 style=\"margin-top:0;\">" +
      escapeHtml(pb.heading) +
      "</h2>" +
      "<p>" +
      escapeHtml(pb.sub) +
      "</p>" +
      '<div class="panel-box" style="background:var(--surface-alt);margin:20px 0;">' +
      "<h3 style=\"margin-top:0;\">" +
      escapeHtml(pb.gateTitle) +
      "</h3>" +
      "<p>" +
      escapeHtml(pb.gateDesc) +
      "</p>" +
      '<button type="button" class="btn ' +
      (ws.audioChecked ? "btn-success" : "btn-secondary") +
      '" data-action="toggle-audio-checked" aria-pressed="' +
      ws.audioChecked +
      '">' +
      escapeHtml(ws.audioChecked ? pb.markedCheckedLabel : pb.markCheckedBtn) +
      "</button>" +
      "</div>" +
      (!ws.published
        ? '<div class="flex-row">' +
          '<button type="button" class="btn btn-primary" data-action="publish-doc"' +
          (!ws.audioChecked ? " disabled" : "") +
          ">" +
          escapeHtml(pb.publishBtn) +
          "</button>" +
          (!ws.audioChecked ? "<span><small>" + escapeHtml(pb.publishDisabledHint) + "</small></span>" : "") +
          "</div>"
        : '<div class="panel-box" style="border-color:var(--success);background:var(--success-soft);">' +
          "<h3 style=\"margin-top:0;\">" +
          escapeHtml(pb.successTitle) +
          "</h3>" +
          "<p>" +
          escapeHtml(pb.successDesc) +
          "</p>" +
          '<div class="flex-row">' +
          '<button type="button" class="btn btn-primary" data-route-btn="library">' +
          escapeHtml(pb.viewLibraryBtn) +
          "</button>" +
          '<button type="button" class="btn btn-secondary" data-route-btn="impact">' +
          escapeHtml(pb.viewImpactBtn) +
          "</button>" +
          '<button type="button" class="btn btn-accent" data-action="reset-workspace">' +
          escapeHtml(pb.convertAnotherBtn) +
          "</button>" +
          "</div>" +
          "</div>") +
      "</div>"
    );
  }

  function renderWorkspacePage() {
    if (!state.session) {
      state.auth.role = "institution";
      state.auth.redirectNotice = true;
      return renderAuthPage();
    }
    if (isStudentSignedIn()) {
      return renderWorkspaceBlocked();
    }

    var body = "";
    var step = state.workspace.step;
    if (step === "upload") body = renderWorkspaceUpload();
    else if (step === "processing") body = renderWorkspaceProcessing();
    else if (step === "review") body = renderWorkspaceReview();
    else if (step === "convert") body = renderWorkspaceConvert();
    else body = renderWorkspacePublish();

    return renderWorkspaceHeader() + '<div class="container workspace-body">' + body + "</div>";
  }

  /* ------------------------------------------------------------------
   * Student Library (NO Braille links or outputs anywhere!)
   * ------------------------------------------------------------------ */
  function getLibraryDocuments() {
    var lib = t().library;
    var docs = lib.documents.slice();
    if (state.workspace.published) {
      var tmpl = lib.publishedDocTemplate;
      docs.unshift({
        id: tmpl.id,
        isPublished: true,
        isFictionalSample: false,
        title: tmpl.title,
        titleAlt: tmpl.titleAlt,
        sourceTag: tmpl.sourceTag,
        pages: tmpl.pages,
        duration: tmpl.duration,
        summary: tmpl.summary,
        headings: DATA.shared.sampleHeadings,
        blocks: [
          { type: "h1", text: DATA.shared.sampleHeadings[0].text },
          { type: "p", text: DATA.shared.sampleParagraphParts.part1 },
          { type: "h2", text: DATA.shared.sampleHeadings[1].text },
          { type: "p", text: DATA.shared.sampleParagraphParts.part2 },
          { type: "img", text: t().accessibleText.imageAltText }
        ]
      });
    }
    return docs;
  }

  function renderLibraryPage() {
    var lib = t().library;
    var docs = getLibraryDocuments();
    var previewTag = isInstitutionSignedIn()
      ? '<span class="tag tag-indigo">' + escapeHtml(lib.studentPreviewBadge) + "</span>"
      : "";

    if (state.library.activeDocId) {
      var activeDoc = docs[0];
      docs.forEach(function (d) {
        if (d.id === state.library.activeDocId) activeDoc = d;
      });

      return (
        '<section class="editorial-section">' +
        '<div class="container">' +
        '<button type="button" class="btn btn-secondary btn-sm" data-action="lib-back" style="margin-bottom:16px;">' +
        escapeHtml(lib.backToListBtn) +
        "</button>" +
        '<div class="flex-row" style="margin-bottom:8px;">' +
        '<span class="tag tag-amber">' +
        escapeHtml(lib.freeBadge) +
        "</span>" +
        previewTag +
        (activeDoc.isFictionalSample ? '<span class="tag">' + escapeHtml(lib.fictionalBadge) + "</span>" : "") +
        "</div>" +
        '<h1 style="margin:8px 0;">' +
        escapeHtml(activeDoc.title) +
        "</h1>" +
        "<p style=\"color:var(--text-muted);margin-top:0;\">" +
        escapeHtml(activeDoc.titleAlt) +
        "</p>" +
        '<div class="results-stack" style="margin-top:24px;">' +
        '<section class="panel-box" aria-labelledby="lib-audio-h">' +
        '<h2 id="lib-audio-h" style="margin-top:0;">' +
        escapeHtml(lib.formatAudio) +
        "</h2>" +
        renderSimulatedAudioPlayer("library-doc") +
        "</section>" +
        '<section class="panel-box" aria-labelledby="lib-ax-h">' +
        '<h2 id="lib-ax-h" style="margin-top:0;">' +
        escapeHtml(lib.formatText) +
        "</h2>" +
        renderAccessibleTextModule(activeDoc.headings, activeDoc.blocks, false) +
        "</section>" +
        "</div>" +
        "</div>" +
        "</section>"
      );
    }

    var listHtml = docs
      .map(function (doc) {
        return (
          '<article class="panel-box" style="margin-bottom:16px;">' +
          '<div class="flex-row" style="justify-content:space-between;align-items:flex-start;">' +
          '<div style="flex:1;min-width:220px;">' +
          '<div class="flex-row" style="margin-bottom:8px;">' +
          (doc.isPublished ? '<span class="tag tag-success">' + escapeHtml(lib.publishedBadge) + "</span>" : "") +
          (doc.isFictionalSample
            ? '<span class="tag">' + escapeHtml(lib.fictionalBadge) + "</span>"
            : '<span class="tag tag-indigo">' + escapeHtml(doc.sourceTag) + "</span>") +
          "</div>" +
          '<h2 style="margin:4px 0;font-size:1.35rem;">' +
          escapeHtml(doc.title) +
          "</h2>" +
          "<p style=\"margin:0 0 8px;color:var(--text-muted);\">" +
          escapeHtml(doc.titleAlt) +
          "</p>" +
          "<p style=\"margin:0 0 12px;\">" +
          escapeHtml(doc.summary) +
          "</p>" +
          '<div class="flex-row">' +
          "<span><strong>" +
          escapeHtml(lib.outputsLabel) +
          "</strong></span>" +
          '<span class="tag tag-amber">' +
          escapeHtml(lib.formatAudio) +
          " (" +
          escapeHtml(doc.duration) +
          ")</span>" +
          '<span class="tag tag-amber">' +
          escapeHtml(lib.formatText) +
          "</span>" +
          "</div>" +
          "</div>" +
          '<button type="button" class="btn btn-primary" data-action="open-doc" data-doc-id="' +
          escapeHtml(doc.id) +
          '">' +
          escapeHtml(lib.openDocBtn) +
          "</button>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="editorial-section">' +
      '<div class="container">' +
      '<div class="flex-row">' +
      '<span class="tag tag-amber">' +
      escapeHtml(lib.freeBadge) +
      "</span>" +
      previewTag +
      "</div>" +
      '<h1 style="margin:12px 0 8px;">' +
      escapeHtml(lib.title) +
      "</h1>" +
      '<p style="max-width:68ch;color:var(--text-muted);margin-bottom:28px;">' +
      escapeHtml(lib.subtitle) +
      "</p>" +
      listHtml +
      "</div>" +
      "</section>"
    );
  }

  /* ------------------------------------------------------------------
   * Pricing, How It Works, Impact, Institutions, About, Contact
   * ------------------------------------------------------------------ */
  function renderPricingPage() {
    var pr = t().pricing;
    var cards = pr.tiers
      .map(function (tier, idx) {
        var btnHtml =
          tier.actionType === "library"
            ? '<button type="button" class="btn btn-accent" data-route-btn="library">' +
              escapeHtml(tier.cta) +
              "</button>"
            : '<button type="button" class="btn btn-primary" data-action="demo-toast">' +
              escapeHtml(tier.cta) +
              "</button>";

        return (
          '<article class="panel-box">' +
          '<div class="flex-row" style="justify-content:space-between;">' +
          '<span class="tag ' +
          (idx === 3 ? "tag-success" : "tag-indigo") +
          '">' +
          escapeHtml(tier.status) +
          "</span>" +
          '<span class="tag tag-amber">' +
          escapeHtml(pr.assumptionTag) +
          "</span>" +
          "</div>" +
          '<h2 style="margin:12px 0 8px;">' +
          escapeHtml(tier.audience) +
          "</h2>" +
          "<p>" +
          escapeHtml(tier.desc) +
          "</p>" +
          "<ul>" +
          tier.includes
            .map(function (line) {
              return "<li>" + escapeHtml(line) + "</li>";
            })
            .join("") +
          "</ul>" +
          btnHtml +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="editorial-section">' +
      '<div class="container">' +
      '<span class="tag tag-amber" style="margin-bottom:10px;">' +
      escapeHtml(pr.assumptionTag) +
      "</span>" +
      "<h1>" +
      escapeHtml(pr.title) +
      "</h1>" +
      '<p style="max-width:68ch;color:var(--text-muted);">' +
      escapeHtml(pr.subtitle) +
      "</p>" +
      '<div class="grid-2" style="margin:28px 0;">' +
      cards +
      "</div>" +
      '<div class="panel-box" style="margin-top:24px;background:var(--surface-alt);">' +
      '<div class="flex-row" style="justify-content:space-between;margin-bottom:10px;">' +
      '<span class="tag tag-amber">' +
      escapeHtml(pr.assumptionTag) +
      "</span>" +
      "</div>" +
      "<p><strong>" +
      escapeHtml(pr.assumptionLine) +
      "</strong></p>" +
      "<p>" +
      escapeHtml(pr.pathToScale) +
      "</p>" +
      "<p style=\"margin-bottom:0;\"><small>" +
      escapeHtml(pr.sourcesLine) +
      "</small></p>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderHowItWorksPage() {
    var hw = t().howItWorks;
    var stages = hw.stages;

    var pipelineHtml = stages
      .map(function (st, idx) {
        var nodeHtml =
          '<li class="pipeline-stage-box">' +
          '<span class="planned-stage-badge">' +
          escapeHtml(hw.plannedBadge) +
          "</span>" +
          '<div class="pipeline-stage-label">' +
          escapeHtml(st.label) +
          "</div>" +
          '<p class="pipeline-stage-desc">' +
          escapeHtml(st.desc) +
          "</p>" +
          "</li>";

        var connectorHtml =
          idx < stages.length - 1
            ? '<li class="pipeline-connector" aria-hidden="true">' +
              '<svg width="24" height="16" viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
              '<line x1="2" y1="8" x2="20" y2="8"></line>' +
              '<polyline points="14 2 20 8 14 14"></polyline>' +
              "</svg>" +
              "</li>"
            : "";

        return nodeHtml + connectorHtml;
      })
      .join("");

    var gapRowsHtml = hw.gapRows
      .map(function (row) {
        return (
          "<tr>" +
          '<td data-label="' +
          escapeHtml(hw.gapColWho) +
          '"><strong>' +
          escapeHtml(row.who) +
          "</strong></td>" +
          '<td data-label="' +
          escapeHtml(hw.gapColWhat) +
          '">' +
          escapeHtml(row.what) +
          "</td>" +
          '<td data-label="' +
          escapeHtml(hw.gapColGap) +
          '">' +
          escapeHtml(row.gap) +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    return (
      '<section class="editorial-section">' +
      '<div class="container">' +
      "<h1>" +
      escapeHtml(hw.title) +
      "</h1>" +
      '<p style="max-width:68ch;color:var(--text-muted);">' +
      escapeHtml(hw.subtitle) +
      "</p>" +
      '<div class="pipeline-diagram-wrap">' +
      '<ol class="pipeline-diagram" aria-label="' +
      escapeHtml(hw.title) +
      '">' +
      pipelineHtml +
      "</ol>" +
      "</div>" +
      '<div class="panel-box" style="margin-top:28px;border-left:6px solid var(--accent);">' +
      '<h2 style="margin-top:0;">' +
      escapeHtml(hw.limitsTitle) +
      "</h2>" +
      "<ul>" +
      hw.limits
        .map(function (lim) {
          return "<li>" + escapeHtml(lim) + "</li>";
        })
        .join("") +
      "</ul>" +
      "</div>" +
      '<h2 style="margin-top:40px;">' +
      escapeHtml(hw.gapTitle) +
      "</h2>" +
      '<div class="data-table-wrap">' +
      '<table class="data-table">' +
      "<thead><tr><th>" +
      escapeHtml(hw.gapColWho) +
      "</th><th>" +
      escapeHtml(hw.gapColWhat) +
      "</th><th>" +
      escapeHtml(hw.gapColGap) +
      "</th></tr></thead>" +
      "<tbody>" +
      gapRowsHtml +
      "</tbody>" +
      "</table>" +
      "</div>" +
      '<p class="root-cause-callout">' +
      escapeHtml(hw.gapSummary) +
      "</p>" +
      "</div>" +
      "</section>"
    );
  }

  function renderImpactPage() {
    var im = t().impact;
    var base = DATA.shared.impactBaseline;

    var rowsHtml = im.goalRows
      .map(function (r) {
        return (
          "<tr>" +
          '<td data-label="' +
          escapeHtml(im.tableColIndicator) +
          '"><strong>' +
          escapeHtml(r.indicator) +
          "</strong></td>" +
          '<td data-label="' +
          escapeHtml(im.tableColToday) +
          '">' +
          escapeHtml(r.today) +
          "</td>" +
          '<td data-label="' +
          escapeHtml(im.tableColGoal) +
          '"><strong>' +
          escapeHtml(r.goal) +
          "</strong></td>" +
          "</tr>"
        );
      })
      .join("");

    var pagesGoalH = 120;
    var instGoalH = 120;

    return (
      '<section class="editorial-section">' +
      '<div class="container">' +
      "<h1>" +
      escapeHtml(im.title) +
      "</h1>" +
      '<p style="max-width:68ch;font-weight:700;color:var(--primary);">' +
      escapeHtml(im.subtitle) +
      "</p>" +
      '<div class="panel-box" style="margin:24px 0;max-width:440px;">' +
      '<span class="tag tag-amber">' +
      escapeHtml(im.demoTag) +
      "</span>" +
      '<div class="stat-big" style="margin:12px 0 6px;">' +
      state.impact.pagesConverted.toLocaleString() +
      "</div>" +
      '<p style="margin:0 0 6px;"><strong>' +
      escapeHtml(im.liveCounterLabel) +
      "</strong></p>" +
      "<p style=\"margin:0;\"><small>" +
      escapeHtml(im.liveCounterNote) +
      "</small></p>" +
      "</div>" +
      '<div class="data-table-wrap">' +
      '<table class="data-table">' +
      "<thead><tr><th>" +
      escapeHtml(im.tableColIndicator) +
      "</th><th>" +
      escapeHtml(im.tableColToday) +
      "</th><th>" +
      escapeHtml(im.tableColGoal) +
      "</th></tr></thead>" +
      "<tbody>" +
      rowsHtml +
      "</tbody>" +
      "</table>" +
      "</div>" +
      '<div class="panel-box" style="margin:28px 0;overflow-x:auto;">' +
      '<div class="flex-row" style="justify-content:space-between;margin-bottom:12px;">' +
      '<h2 style="margin:0;">' +
      escapeHtml(im.chartTitle) +
      "</h2>" +
      '<span class="tag tag-amber">' +
      escapeHtml(im.pilotGoalTag) +
      "</span>" +
      "</div>" +
      '<svg width="520" height="210" viewBox="0 0 520 210" role="img" aria-label="' +
      escapeHtml(im.chartTitle) +
      '">' +
      '<line x1="36" y1="164" x2="490" y2="164" stroke="#78716C" stroke-width="2" />' +
      '<rect x="64" y="158" width="54" height="6" rx="2" fill="#78716C" />' +
      '<text x="91" y="148" text-anchor="middle" font-size="13" font-weight="700" fill="#1C1917">' +
      base.todayPages +
      "</text>" +
      '<rect x="132" y="' +
      (164 - pagesGoalH) +
      '" width="54" height="' +
      pagesGoalH +
      '" rx="6" fill="#312E81" />' +
      '<text x="159" y="' +
      (154 - pagesGoalH) +
      '" text-anchor="middle" font-size="13" font-weight="700" fill="#312E81">' +
      base.pilotGoalPages +
      "</text>" +
      '<text x="125" y="188" text-anchor="middle" font-size="12" font-weight="700" fill="#1C1917">' +
      escapeHtml(im.chartPagesLabel) +
      "</text>" +
      '<rect x="294" y="158" width="54" height="6" rx="2" fill="#78716C" />' +
      '<text x="321" y="148" text-anchor="middle" font-size="13" font-weight="700" fill="#1C1917">' +
      base.todayInstitutions +
      "</text>" +
      '<rect x="362" y="' +
      (164 - instGoalH) +
      '" width="54" height="' +
      instGoalH +
      '" rx="6" fill="#F59E0B" />' +
      '<text x="389" y="' +
      (154 - instGoalH) +
      '" text-anchor="middle" font-size="13" font-weight="700" fill="#1C1917">' +
      base.pilotGoalInstitutions +
      "</text>" +
      '<text x="355" y="188" text-anchor="middle" font-size="12" font-weight="700" fill="#1C1917">' +
      escapeHtml(im.chartInstLabel) +
      "</text>" +
      "</svg>" +
      '<div class="flex-row" style="margin-top:8px;">' +
      '<span class="tag">' +
      escapeHtml(im.chartTodayLegend) +
      "</span>" +
      '<span class="tag tag-indigo">' +
      escapeHtml(im.chartGoalLegend) +
      "</span>" +
      "</div>" +
      "</div>" +
      '<div class="panel-box" style="background:var(--surface-alt);">' +
      '<span class="tag tag-amber">' +
      escapeHtml(im.sdgBadge) +
      "</span>" +
      '<p style="margin:10px 0 0;font-weight:700;font-size:1.1rem;">' +
      escapeHtml(im.sdgLine) +
      "</p>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderInstitutionsPage() {
    var inst = t().institutions;
    var pf = state.pilotForm;

    var segHtml = inst.segments
      .map(function (s, idx) {
        return (
          '<article class="panel-box">' +
          '<span class="tag ' +
          (idx === 0 ? "tag-indigo" : "tag-amber") +
          '">' +
          escapeHtml(s.stage) +
          "</span>" +
          '<h3 style="margin-top:10px;">' +
          escapeHtml(s.name) +
          "</h3>" +
          "<p style=\"margin:0;color:var(--text-muted);\">" +
          escapeHtml(s.desc) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="editorial-section">' +
      '<div class="container">' +
      "<h1>" +
      escapeHtml(inst.title) +
      "</h1>" +
      '<p style="max-width:68ch;color:var(--text-muted);">' +
      escapeHtml(inst.subtitle) +
      "</p>" +
      '<h2 style="margin-top:28px;">' +
      escapeHtml(inst.segmentsTitle) +
      "</h2>" +
      '<div class="grid-3" style="margin-bottom:36px;">' +
      segHtml +
      "</div>" +
      '<div class="panel-box" style="max-width:680px;">' +
      '<h2 style="margin-top:0;">' +
      escapeHtml(inst.formTitle) +
      "</h2>" +
      '<p style="color:var(--text-muted);">' +
      escapeHtml(inst.formSubtitle) +
      "</p>" +
      (pf.submitted
        ? '<div class="panel-box" style="background:var(--success-soft);border-color:var(--success);margin-bottom:16px;" role="status">' +
          escapeHtml(inst.submittedNotice) +
          "</div>"
        : "") +
      '<form id="pilot-form" novalidate>' +
      renderFormField("pilot-name", "name", inst.fields.name, "text", pf.name, pf.errors.name) +
      renderFormField("pilot-org", "org", inst.fields.org, "text", pf.org, pf.errors.org) +
      renderFormField("pilot-email", "email", inst.fields.email, "email", pf.email, pf.errors.email) +
      '<div class="form-field">' +
      '<label for="pilot-message">' +
      escapeHtml(inst.fields.message) +
      "</label>" +
      '<textarea id="pilot-message" name="message" rows="4"' +
      (pf.errors.message ? ' aria-invalid="true" aria-describedby="err-pilot-message"' : "") +
      ">" +
      escapeHtml(pf.message) +
      "</textarea>" +
      (pf.errors.message
        ? '<div id="err-pilot-message" class="field-error">' + escapeHtml(pf.errors.message) + "</div>"
        : "") +
      "</div>" +
      '<button type="submit" class="btn btn-primary">' +
      escapeHtml(inst.submitBtn) +
      "</button>" +
      "</form>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderFormField(id, name, label, type, value, error) {
    return (
      '<div class="form-field">' +
      '<label for="' +
      id +
      '">' +
      escapeHtml(label) +
      "</label>" +
      '<input id="' +
      id +
      '" name="' +
      name +
      '" type="' +
      type +
      '" value="' +
      escapeHtml(value) +
      '"' +
      (error ? ' aria-invalid="true" aria-describedby="err-' + id + '"' : "") +
      " />" +
      (error ? '<div id="err-' + id + '" class="field-error">' + escapeHtml(error) + "</div>" : "") +
      "</div>"
    );
  }

  function renderAboutPage() {
    var ab = t().about;
    var roadmapHtml = ab.roadmap
      .map(function (rm) {
        return (
          '<article class="panel-box">' +
          '<h3 style="margin-top:0;color:var(--primary);">' +
          escapeHtml(rm.phase) +
          "</h3>" +
          '<p style="margin:0;">' +
          escapeHtml(rm.desc) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="editorial-section">' +
      '<div class="container">' +
      "<h1>" +
      escapeHtml(ab.title) +
      "</h1>" +
      '<p style="max-width:68ch;color:var(--text-muted);">' +
      escapeHtml(ab.subtitle) +
      "</p>" +
      '<div class="grid-2" style="margin:28px 0;">' +
      '<div class="panel-box">' +
      '<h2 style="margin-top:0;">' +
      escapeHtml(ab.problemTitle) +
      "</h2>" +
      "<p>" +
      escapeHtml(ab.problemBody) +
      "</p>" +
      "</div>" +
      '<div class="panel-box">' +
      '<h2 style="margin-top:0;">' +
      escapeHtml(ab.sdgTitle) +
      "</h2>" +
      "<p>" +
      escapeHtml(ab.sdgBody) +
      "</p>" +
      "</div>" +
      "</div>" +
      "<h2>" +
      escapeHtml(ab.roadmapTitle) +
      "</h2>" +
      '<div class="grid-3">' +
      roadmapHtml +
      "</div>" +
      renderTeamBlock() +
      "</div>" +
      "</section>"
    );
  }

  function renderContactPage() {
    var ct = t().contact;
    var cf = state.contactForm;
    var errKeys = Object.keys(cf.errors || {});
    var errorSummaryHtml =
      errKeys.length > 0
        ? '<div class="error-summary" role="alert" aria-live="polite">' +
          "<h3>" +
          escapeHtml(ct.errorSummaryHeading) +
          "</h3>" +
          "<ul>" +
          errKeys
            .map(function (k) {
              return "<li>" + escapeHtml(cf.errors[k]) + "</li>";
            })
            .join("") +
          "</ul>" +
          "</div>"
        : "";

    var emailVal = (DATA.shared.contactEmail || "").trim();
    var directEmailHtml = emailVal
      ? '<p style="margin-top:16px;"><strong>' +
        escapeHtml(ct.directEmailLabel) +
        '</strong> <a href="mailto:' +
        escapeHtml(emailVal) +
        '">' +
        escapeHtml(emailVal) +
        "</a></p>"
      : "";

    var optionsHtml = ct.roleOptions
      .map(function (opt) {
        return (
          '<option value="' +
          escapeHtml(opt.value) +
          '"' +
          (cf.roleType === opt.value ? " selected" : "") +
          ">" +
          escapeHtml(opt.label) +
          "</option>"
        );
      })
      .join("");

    return (
      '<section class="editorial-section">' +
      '<div class="container">' +
      "<h1>" +
      escapeHtml(ct.title) +
      "</h1>" +
      '<p style="max-width:68ch;color:var(--text-muted);">' +
      escapeHtml(ct.subtitle) +
      "</p>" +
      '<div class="panel-box" style="max-width:680px;margin-top:24px;">' +
      '<h2 style="margin-top:0;">' +
      escapeHtml(ct.formTitle) +
      "</h2>" +
      '<p style="color:var(--text-muted);">' +
      escapeHtml(ct.formNote) +
      "</p>" +
      (cf.submitted
        ? '<div class="panel-box" style="background:var(--success-soft);border-color:var(--success);margin-bottom:16px;" role="status">' +
          escapeHtml(ct.submittedNotice) +
          "</div>"
        : "") +
      errorSummaryHtml +
      '<form id="contact-form" novalidate>' +
      renderFormField("contact-name", "name", ct.fields.name, "text", cf.name, cf.errors.name) +
      renderFormField("contact-email", "email", ct.fields.email, "email", cf.email, cf.errors.email) +
      '<div class="form-field">' +
      '<label for="contact-roleType">' +
      escapeHtml(ct.fields.roleType) +
      "</label>" +
      '<select id="contact-roleType" name="roleType">' +
      optionsHtml +
      "</select>" +
      "</div>" +
      '<div class="form-field">' +
      '<label for="contact-message">' +
      escapeHtml(ct.fields.message) +
      "</label>" +
      '<textarea id="contact-message" name="message" rows="4"' +
      (cf.errors.message ? ' aria-invalid="true" aria-describedby="err-contact-message"' : "") +
      ">" +
      escapeHtml(cf.message) +
      "</textarea>" +
      (cf.errors.message
        ? '<div id="err-contact-message" class="field-error">' + escapeHtml(cf.errors.message) + "</div>"
        : "") +
      "</div>" +
      '<button type="submit" class="btn btn-primary">' +
      escapeHtml(ct.submitBtn) +
      "</button>" +
      "</form>" +
      directEmailHtml +
      "</div>" +
      renderTeamBlock() +
      "</div>" +
      "</section>"
    );
  }

  /* ------------------------------------------------------------------
   * Simulated Voice Control Dialog
   * ------------------------------------------------------------------ */
  function renderVoiceModal() {
    var vc = t().voice;
    var cmdButtons = vc.commands
      .map(function (c) {
        return (
          '<button type="button" class="btn btn-secondary btn-sm" data-action="voice-cmd" data-cmd="' +
          c.id +
          '">' +
          escapeHtml(c.label) +
          "</button>"
        );
      })
      .join("");

    var transcriptHtml =
      state.voice.transcriptLines.length > 0
        ? state.voice.transcriptLines
            .map(function (line) {
              return "<div>" + escapeHtml(line) + "</div>";
            })
            .join("")
        : "<div>" + escapeHtml(vc.transcriptIdle) + "</div>";

    return (
      '<div id="voice-modal-backdrop" class="modal-backdrop"' +
      (state.voice.open ? "" : " hidden") +
      ">" +
      '<div class="voice-modal" role="dialog" aria-modal="true" aria-labelledby="voice-modal-title">' +
      '<div class="flex-row" style="justify-content:space-between;">' +
      '<h2 id="voice-modal-title" style="margin:0;">' +
      escapeHtml(vc.title) +
      "</h2>" +
      '<button type="button" class="btn btn-secondary btn-sm" data-action="close-voice">' +
      escapeHtml(vc.closeBtn) +
      "</button>" +
      "</div>" +
      '<p class="tag tag-amber" style="margin-top:12px;">' +
      escapeHtml(vc.note) +
      "</p>" +
      '<div class="flex-row" style="margin-top:12px;">' +
      '<button type="button" class="btn btn-primary" data-action="voice-watch-demo"' +
      (state.voice.demoRunning ? " disabled" : "") +
      ">" +
      escapeHtml(vc.watchDemoBtn) +
      "</button>" +
      "</div>" +
      '<div class="voice-transcript-box" aria-label="' +
      escapeHtml(vc.transcriptLabel) +
      '">' +
      '<div id="voice-transcript-live" aria-live="polite">' +
      transcriptHtml +
      "</div>" +
      "</div>" +
      "<h3>" +
      escapeHtml(vc.commandsHeading) +
      "</h3>" +
      '<div class="voice-commands-grid">' +
      cmdButtons +
      "</div>" +
      "</div>" +
      "</div>"
    );
  }

  /* ------------------------------------------------------------------
   * Full App Render & DOM Synchronization
   * ------------------------------------------------------------------ */
  function renderApp() {
    var root = document.getElementById("app");
    if (!root) return;

    document.documentElement.lang = state.lang;
    document.documentElement.setAttribute("data-text-size", state.textSize);
    document.documentElement.classList.toggle("high-contrast", !!state.highContrast);
    document.documentElement.setAttribute("data-contrast", state.highContrast ? "high" : "normal");
    document.title = getRouteTitle(state.route);

    var mainHtml = "";
    if (state.route === "home") mainHtml = renderHomePage();
    else if (state.route === "auth") mainHtml = renderAuthPage();
    else if (state.route === "workspace") mainHtml = renderWorkspacePage();
    else if (state.route === "library") mainHtml = renderLibraryPage();
    else if (state.route === "pricing") mainHtml = renderPricingPage();
    else if (state.route === "how-it-works") mainHtml = renderHowItWorksPage();
    else if (state.route === "impact") mainHtml = renderImpactPage();
    else if (state.route === "institutions") mainHtml = renderInstitutionsPage();
    else if (state.route === "contact") mainHtml = renderContactPage();
    else mainHtml = renderAboutPage();

    root.innerHTML =
      renderHeader() +
      '<main id="main-content" tabindex="-1">' +
      mainHtml +
      "</main>" +
      renderFooter() +
      renderVoiceModal();

    if (state.route === "home") {
      initHeroBrailleLens();
      initScrollReveals();
    }
    if (document.getElementById("auth-form")) {
      initAuthForm();
    }
    if (state.route === "workspace" && isInstitutionSignedIn() && state.workspace.step === "upload") {
      initUploadDropzone();
    }
    if (state.route === "institutions") {
      initPilotForm();
    }
    if (state.route === "contact") {
      initContactForm();
    }
    if (state.mobileSettingsOpen && isNarrowScreen() && !state.voice.open && e.key === "Escape") {
      e.preventDefault();
      closeSettingsPanel(true);
      return;
    }

    if (state.voice.open) {
      focusVoiceDialog();
    }
  }

  /* ------------------------------------------------------------------
   * Hero Braille Lens Controller (Pointer Events + Keyboard + Bounds)
   * ------------------------------------------------------------------ */
  function initHeroBrailleLens() {
    var stage = document.getElementById("hero-lens-stage");
    var titleWrap = document.getElementById("hero-title-wrap");
    var brailleLayer = document.getElementById("hero-braille-layer");
    var lens = document.getElementById("braille-lens");
    if (!stage || !titleWrap || !brailleLayer || !lens) return;

    function getMetrics() {
      var sr = stage.getBoundingClientRect();
      var tr = titleWrap.getBoundingClientRect();
      var lw = lens.offsetWidth || 168;
      var halfDiag = Math.round((lw * Math.SQRT2) / 2);
      return { sr: sr, tr: tr, lw: lw, halfDiag: halfDiag };
    }

    function applyLensPosition(stageX, stageY) {
      var m = getMetrics();
      if (m.sr.width === 0 || m.sr.height === 0) return;

      var pad = Math.min(m.halfDiag, Math.floor(m.sr.width / 2) - 4);
      var clampedX = Math.max(pad, Math.min(m.sr.width - pad, stageX));
      var clampedY = Math.max(pad, Math.min(m.sr.height - pad, stageY));

      state.lensState.x = clampedX;
      state.lensState.y = clampedY;

      lens.style.left = clampedX + "px";
      lens.style.top = clampedY + "px";

      var localX = m.sr.left + clampedX - m.tr.left;
      var localY = m.sr.top + clampedY - m.tr.top;
      var clipR = Math.max(20, m.halfDiag - 6);

      brailleLayer.style.setProperty("--x", localX + "px");
      brailleLayer.style.setProperty("--y", localY + "px");
      brailleLayer.style.setProperty("--r", clipR + "px");
    }

    window.requestAnimationFrame(function () {
      var m = getMetrics();
      var targetX = m.sr.width / 2;
      var targetY = m.tr.top - m.sr.top + m.tr.height / 2;

      if (state.lensState.x !== null && state.lensState.y !== null) {
        applyLensPosition(state.lensState.x, state.lensState.y);
        return;
      }

      var startY = Math.min(m.sr.height - m.halfDiag, m.tr.bottom - m.sr.top + 36);
      applyLensPosition(targetX, startY);

      if (!state.introPlayed && !prefersReducedMotion()) {
        state.introPlayed = true;
        var startTime = null;
        var duration = 850;
        var fromY = startY;
        var toY = targetY;

        function tick(ts) {
          if (!startTime) startTime = ts;
          var p = Math.min(1, (ts - startTime) / duration);
          var eased = 1 - Math.pow(1 - p, 3);
          applyLensPosition(targetX, fromY + (toY - fromY) * eased);
          if (p < 1) {
            state.lensState.rafId = window.requestAnimationFrame(tick);
          }
        }
        state.lensState.rafId = window.requestAnimationFrame(tick);
      } else {
        state.introPlayed = true;
        applyLensPosition(targetX, targetY);
      }
    });

    var dragging = false;
    var dragOffsetX = 0;
    var dragOffsetY = 0;

    lens.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      if (state.lensState.rafId) {
        window.cancelAnimationFrame(state.lensState.rafId);
        state.lensState.rafId = null;
      }
      dragging = true;
      lens.setPointerCapture(e.pointerId);
      var m = getMetrics();
      var pointerStageX = e.clientX - m.sr.left;
      var pointerStageY = e.clientY - m.sr.top;
      dragOffsetX = pointerStageX - (state.lensState.x || m.sr.width / 2);
      dragOffsetY = pointerStageY - (state.lensState.y || m.sr.height / 2);
    });

    lens.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var sr = stage.getBoundingClientRect();
      applyLensPosition(e.clientX - sr.left - dragOffsetX, e.clientY - sr.top - dragOffsetY);
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      try {
        lens.releasePointerCapture(e.pointerId);
      } catch (err) {}
    }

    lens.addEventListener("pointerup", endDrag);
    lens.addEventListener("pointercancel", endDrag);

    lens.addEventListener("keydown", function (e) {
      var step = e.shiftKey ? 72 : 24;
      var dx = 0;
      var dy = 0;
      if (e.key === "ArrowLeft") dx = -step;
      else if (e.key === "ArrowRight") dx = step;
      else if (e.key === "ArrowUp") dy = -step;
      else if (e.key === "ArrowDown") dy = step;
      else return;

      e.preventDefault();
      if (state.lensState.rafId) {
        window.cancelAnimationFrame(state.lensState.rafId);
        state.lensState.rafId = null;
      }
      var curX = state.lensState.x !== null ? state.lensState.x : stage.clientWidth / 2;
      var curY = state.lensState.y !== null ? state.lensState.y : stage.clientHeight / 2;
      applyLensPosition(curX + dx, curY + dy);
    });
  }

  function initScrollReveals() {
    var items = document.querySelectorAll(".reveal-section");
    if (!items.length) return;
    if (prefersReducedMotion() || typeof window.IntersectionObserver === "undefined") {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }
    var obs = new window.IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    items.forEach(function (el) {
      obs.observe(el);
    });
  }

  /* ------------------------------------------------------------------
   * Workspace Drag & Drop + Processing Simulation
   * ------------------------------------------------------------------ */
  function initUploadDropzone() {
    var dz = document.getElementById("upload-dropzone");
    if (!dz) return;
    dz.addEventListener("dragover", function (e) {
      e.preventDefault();
      dz.classList.add("is-dragover");
    });
    dz.addEventListener("dragleave", function () {
      dz.classList.remove("is-dragover");
    });
    dz.addEventListener("drop", function (e) {
      e.preventDefault();
      dz.classList.remove("is-dragover");
      loadSampleFile();
    });
    dz.addEventListener("keydown", function (e) {
      if (e.target === dz && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        loadSampleFile();
      }
    });
  }

  function loadSampleFile() {
    state.workspace.fileLoaded = true;
    state.workspace.fileName = DATA.shared.sampleFileName;
    renderApp();
    announce(t().workspace.upload.sampleChipText);
  }

  function startProcessingSimulation() {
    if (!state.workspace.fileLoaded) return;
    stopProcessingTimers();
    state.workspace.step = "processing";
    state.workspace.processingIndex = 0;
    renderApp();
    focusMainHeading();
    announce(t().workspace.processing.stages[0].title);

    var stepMs = prefersReducedMotion() ? 450 : 1000;

    state.workspace.processingTimer = window.setTimeout(function () {
      state.workspace.processingIndex = 1;
      renderApp();
      announce(t().workspace.processing.stages[1].title);

      state.workspace.processingTimer = window.setTimeout(function () {
        state.workspace.processingIndex = 2;
        renderApp();
        announce(t().workspace.processing.stages[2].title);

        state.workspace.processingTimer = window.setTimeout(function () {
          state.workspace.step = "review";
          renderApp();
          focusMainHeading();
          announce(t().workspace.review.heading);
        }, stepMs);
      }, stepMs);
    }, stepMs);
  }

  /* ------------------------------------------------------------------
   * Simulated Audio Player Actions
   * ------------------------------------------------------------------ */
  function toggleAudioPlay() {
    if (state.audio.playing) {
      stopAudioPlayer();
      renderAudioPlayerInPlace();
      return;
    }
    if (state.audio.currentSec >= DATA.shared.audioDurationSec) {
      state.audio.currentSec = 0;
    }
    state.audio.playing = true;
    state.audio.intervalId = window.setInterval(function () {
      state.audio.currentSec += 0.5 * state.audio.speed;
      if (state.audio.currentSec >= DATA.shared.audioDurationSec) {
        state.audio.currentSec = DATA.shared.audioDurationSec;
        stopAudioPlayer();
      }
      renderAudioPlayerInPlace();
    }, 500);
    renderAudioPlayerInPlace();
  }

  function renderAudioPlayerInPlace() {
    var existing = document.querySelector(".sim-audio-player");
    if (!existing || !existing.parentNode) return;
    var ctxId = existing.getAttribute("data-player-id") || "shared";
    var wrapper = document.createElement("div");
    wrapper.innerHTML = renderSimulatedAudioPlayer(ctxId);
    existing.parentNode.replaceChild(wrapper.firstChild, existing);
  }

  function jumpAudioSection(dir) {
    var sections = DATA.shared.audioSections;
    var cur = state.audio.currentSec;
    var idx = 0;
    for (var i = 0; i < sections.length; i++) {
      if (cur >= sections[i].timeSec) idx = i;
    }
    var targetIdx = Math.max(0, Math.min(sections.length - 1, idx + dir));
    state.audio.currentSec = sections[targetIdx].timeSec;
    renderAudioPlayerInPlace();
  }

  function setAudioSpeed(speed) {
    state.audio.speed = speed;
    renderAudioPlayerInPlace();
  }

  /* ------------------------------------------------------------------
   * Screen Reader Preview (Simulated, NO aria-live auto-announcement)
   * ------------------------------------------------------------------ */
  function toggleSrPreview() {
    if (state.srPreview.playing) {
      stopSrPreview();
      renderAppPreserveScroll();
      return;
    }
    var items = document.querySelectorAll(".sr-preview-item");
    var total = items.length;
    if (!total) return;

    state.srPreview.playing = true;
    state.srPreview.activeIndex = 0;
    renderAppPreserveScroll();

    if (prefersReducedMotion()) {
      return;
    }

    function advance() {
      state.srPreview.timerId = window.setTimeout(function () {
        if (!state.srPreview.playing) return;
        if (state.srPreview.activeIndex + 1 < total) {
          state.srPreview.activeIndex += 1;
          renderAppPreserveScroll();
          advance();
        } else {
          stopSrPreview();
          renderAppPreserveScroll();
        }
      }, 1200);
    }
    advance();
  }

  function renderAppPreserveScroll() {
    var y = window.scrollY;
    renderApp();
    window.scrollTo(0, y);
  }

  /* ------------------------------------------------------------------
   * Pilot & Contact Form Validation
   * ------------------------------------------------------------------ */
  function initPilotForm() {
    var form = document.getElementById("pilot-form");
    if (!form) return;

    form.addEventListener("input", function (e) {
      var name = e.target.name;
      if (name && name in state.pilotForm) {
        state.pilotForm[name] = e.target.value;
      }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var errs = {};
      var msgs = t().institutions.errors;
      var pf = state.pilotForm;
      if (!pf.name.trim()) errs.name = msgs.nameRequired;
      if (!pf.org.trim()) errs.org = msgs.orgRequired;
      if (!isValidEmail(pf.email)) errs.email = msgs.emailRequired;
      if (!pf.message.trim()) errs.message = msgs.messageRequired;

      pf.errors = errs;
      if (Object.keys(errs).length > 0) {
        pf.submitted = false;
        renderAppPreserveScroll();
        var firstErrField = Object.keys(errs)[0];
        var el = document.getElementById("pilot-" + firstErrField);
        if (el) el.focus();
        return;
      }

      pf.submitted = true;
      pf.name = "";
      pf.org = "";
      pf.email = "";
      pf.message = "";
      renderAppPreserveScroll();
      showToast(t().toasts.pilotSubmitted);
    });
  }

  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("input", function (e) {
      var name = e.target.name;
      if (name && name in state.contactForm) {
        state.contactForm[name] = e.target.value;
      }
    });

    form.addEventListener("change", function (e) {
      if (e.target && e.target.name === "roleType") {
        state.contactForm.roleType = e.target.value;
      }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var errs = {};
      var msgs = t().contact.errors;
      var cf = state.contactForm;
      if (!cf.name.trim()) errs.name = msgs.nameRequired;
      if (!isValidEmail(cf.email)) errs.email = msgs.emailInvalid;
      if (!cf.message.trim()) errs.message = msgs.messageRequired;

      cf.errors = errs;
      if (Object.keys(errs).length > 0) {
        cf.submitted = false;
        renderAppPreserveScroll();
        var firstErrField = Object.keys(errs)[0];
        var el = document.getElementById("contact-" + firstErrField);
        if (el) el.focus();
        return;
      }

      cf.submitted = true;
      cf.name = "";
      cf.email = "";
      cf.message = "";
      renderAppPreserveScroll();
      showToast(t().toasts.contactNotSent);
    });
  }

  /* ------------------------------------------------------------------
   * Voice Control Modal & Simulated Commands
   * ------------------------------------------------------------------ */
  function openVoiceModal(triggerEl) {
    state.voice.lastTrigger = triggerEl || document.getElementById("voice-trigger-btn");
    state.voice.open = true;
    renderAppPreserveScroll();
  }

  function closeVoiceModal() {
    clearVoiceDemoTimers();
    state.voice.open = false;
    renderAppPreserveScroll();
    window.requestAnimationFrame(function () {
      if (state.voice.lastTrigger && typeof state.voice.lastTrigger.focus === "function") {
        var btn = document.getElementById("voice-trigger-btn") || state.voice.lastTrigger;
        btn.focus();
      }
    });
  }

  function focusVoiceDialog() {
    window.requestAnimationFrame(function () {
      var closeBtn = document.querySelector('#voice-modal-backdrop [data-action="close-voice"]');
      if (closeBtn) closeBtn.focus();
    });
  }

  function runVoiceWatchDemo() {
    clearVoiceDemoTimers();
    var steps = t().voice.demoSteps;
    state.voice.demoRunning = true;
    state.voice.transcriptLines = [steps[0]];
    updateVoiceTranscriptDom();

    var delay = prefersReducedMotion() ? 250 : 900;

    var t1 = window.setTimeout(function () {
      state.voice.transcriptLines.push(steps[1]);
      updateVoiceTranscriptDom();

      var t2 = window.setTimeout(function () {
        state.voice.transcriptLines.push(steps[2]);
        updateVoiceTranscriptDom();

        var t3 = window.setTimeout(function () {
          state.voice.demoRunning = false;
          state.voice.open = false;
          navigateTo("library");
        }, delay);
        state.voice.demoTimers.push(t3);
      }, delay);
      state.voice.demoTimers.push(t2);
    }, delay);
    state.voice.demoTimers.push(t1);
  }

  function updateVoiceTranscriptDom() {
    var box = document.getElementById("voice-transcript-live");
    if (!box) return;
    box.innerHTML = state.voice.transcriptLines
      .map(function (l) {
        return "<div>" + escapeHtml(l) + "</div>";
      })
      .join("");
  }

  function executeVoiceCommand(cmdId) {
    var vc = t().voice;
    if (cmdId === "go-library") {
      state.voice.open = false;
      navigateTo("library");
    } else if (cmdId === "open-doc-1" || cmdId === "open-doc-2" || cmdId === "open-doc-3") {
      var docMap = { "open-doc-1": "doc-1", "open-doc-2": "doc-2", "open-doc-3": "doc-3" };
      state.voice.open = false;
      state.route = "library";
      state.library.activeDocId = docMap[cmdId];
      renderApp();
      focusMainHeading();
    } else if (cmdId === "play") {
      if (!state.audio.playing) toggleAudioPlay();
      showToast(t().toasts.simulated);
    } else if (cmdId === "pause") {
      if (state.audio.playing) toggleAudioPlay();
      showToast(t().toasts.simulated);
    } else if (cmdId === "faster") {
      setAudioSpeed(Math.min(1.5, state.audio.speed + 0.25));
      showToast(t().toasts.simulated);
    } else if (cmdId === "slower") {
      setAudioSpeed(Math.max(0.75, state.audio.speed - 0.25));
      showToast(t().toasts.simulated);
    } else if (cmdId === "next-sec") {
      jumpAudioSection(1);
      showToast(t().toasts.simulated);
    } else if (cmdId === "prev-sec") {
      jumpAudioSection(-1);
      showToast(t().toasts.simulated);
    } else if (cmdId === "go-home") {
      state.voice.open = false;
      navigateTo("home");
    } else if (cmdId === "switch-bn") {
      state.lang = "bn";
      renderAppPreserveScroll();
      showToast(t().toasts.languageSwitched);
    } else if (cmdId === "switch-en") {
      state.lang = "en";
      renderAppPreserveScroll();
      showToast(t().toasts.languageSwitched);
    } else if (cmdId === "read-page") {
      var h1 = document.querySelector("main h1");
      var summary = h1 ? h1.textContent : getRouteTitle(state.route);
      state.voice.transcriptLines = [vc.readPagePrefix, summary];
      updateVoiceTranscriptDom();
    } else if (cmdId === "help") {
      state.voice.transcriptLines = [vc.helpText];
      updateVoiceTranscriptDom();
    }
  }

  /* ------------------------------------------------------------------
   * Global Event Delegation
   * ------------------------------------------------------------------ */
  function syncSettingsPanelDom() {
    var btn = document.getElementById("settings-toggle-btn");
    var panel = document.getElementById("settings-panel");
    if (btn) {
      btn.setAttribute("aria-expanded", String(state.mobileSettingsOpen));
    }
    if (panel) {
      if (isNarrowScreen() && !state.mobileSettingsOpen) {
        panel.setAttribute("hidden", "");
      } else {
        panel.removeAttribute("hidden");
      }
    }
  }

  function closeSettingsPanel(restoreFocus) {
    if (!state.mobileSettingsOpen) return;
    state.mobileSettingsOpen = false;
    syncSettingsPanelDom();
    if (restoreFocus) {
      var btn = document.getElementById("settings-toggle-btn");
      if (btn) btn.focus();
    }
  }

  function restoreFocusSelector(selector) {
    window.requestAnimationFrame(function () {
      var target = document.querySelector(selector);
      if (target && typeof target.focus === "function") {
        target.focus();
      }
    });
  }

  document.addEventListener("click", function (e) {
    if (state.mobileSettingsOpen && isNarrowScreen()) {
      var inPanel = e.target.closest && e.target.closest("#settings-panel");
      var inToggle = e.target.closest && e.target.closest("#settings-toggle-btn");
      if (!inPanel && !inToggle) {
        closeSettingsPanel(false);
      }
    }

    var routeLink = e.target.closest("[data-route]");
    if (routeLink) {
      e.preventDefault();
      navigateTo(routeLink.getAttribute("data-route"));
      return;
    }

    var routeBtn = e.target.closest("[data-route-btn]");
    if (routeBtn) {
      navigateTo(routeBtn.getAttribute("data-route-btn"));
      return;
    }

    var actionEl = e.target.closest("[data-action]");
    if (actionEl) {
      var act = actionEl.getAttribute("data-action");
      handleAction(act, actionEl, e);
      return;
    }

    var modalBackdrop = document.getElementById("voice-modal-backdrop");
    if (state.voice.open && modalBackdrop && e.target === modalBackdrop) {
      closeVoiceModal();
    }
  });

  function handleAction(act, el) {
    var dict = t();
    if (act === "toggle-lang") {
      state.lang = state.lang === "en" ? "bn" : "en";
      renderAppPreserveScroll();
      restoreFocusSelector('[data-action="toggle-lang"]');
      showToast(t().toasts.languageSwitched);
    } else if (act === "toggle-contrast") {
      state.highContrast = !state.highContrast;
      renderAppPreserveScroll();
      restoreFocusSelector('[data-action="toggle-contrast"]');
      showToast(state.highContrast ? dict.toasts.contrastOn : dict.toasts.contrastOff);
    } else if (act === "text-size") {
      var nextSize = el.getAttribute("data-size") || "md";
      state.textSize = nextSize;
      renderAppPreserveScroll();
      restoreFocusSelector('[data-action="text-size"][data-size="' + nextSize + '"]');
      showToast(dict.toasts.textSizeChanged);
    } else if (act === "toggle-mobile-nav") {
      state.mobileNavOpen = !state.mobileNavOpen;
      renderAppPreserveScroll();
      restoreFocusSelector('[data-action="toggle-mobile-nav"]');
    } else if (act === "toggle-mobile-settings") {
      state.mobileSettingsOpen = !state.mobileSettingsOpen;
      syncSettingsPanelDom();
    } else if (act === "try-prototype") {
      handleRoleEntry("institution");
    } else if (act === "role-entry") {
      handleRoleEntry(el.getAttribute("data-role"));
    } else if (act === "logout") {
      clearSession();
      showToast(dict.toasts.signedOut);
      if (state.route === "workspace") {
        navigateTo("home");
      } else {
        renderAppPreserveScroll();
      }
    } else if (act === "switch-to-institution") {
      clearSession();
      state.auth.role = "institution";
      state.auth.mode = "login";
      state.auth.redirectNotice = false;
      state.auth.errors = {};
      navigateTo("auth");
    } else if (act === "auth-tab") {
      state.auth.mode = el.getAttribute("data-mode") || "login";
      state.auth.errors = {};
      renderAppPreserveScroll();
    } else if (act === "auth-role") {
      state.auth.role = el.value === "student" ? "student" : "institution";
      state.auth.errors = {};
      renderAppPreserveScroll();
    } else if (act === "toggle-pass") {
      state.auth.showPass = !state.auth.showPass;
      renderAppPreserveScroll();
    } else if (act === "toggle-confirm-pass") {
      state.auth.showConfirmPass = !state.auth.showConfirmPass;
      renderAppPreserveScroll();
    } else if (act === "fill-demo-auth") {
      var demoRole = el.getAttribute("data-demo-role") === "student" ? "student" : "institution";
      var demo = DATA.shared.demoAccounts[demoRole];
      state.auth.role = demoRole;
      state.auth.name = demo.name;
      state.auth.org = demo.org;
      state.auth.email = demo.email;
      state.auth.password = demo.pass;
      state.auth.confirmPassword = demo.pass;
      state.auth.errors = {};
      renderAppPreserveScroll();
    } else if (act === "demo-toast") {
      showToast(dict.toasts.simulated);
    } else if (act === "open-voice") {
      openVoiceModal(el);
    } else if (act === "close-voice") {
      closeVoiceModal();
    } else if (act === "voice-watch-demo") {
      runVoiceWatchDemo();
    } else if (act === "voice-cmd") {
      executeVoiceCommand(el.getAttribute("data-cmd"));
    } else if (act === "load-sample") {
      loadSampleFile();
    } else if (act === "clear-sample") {
      state.workspace.fileLoaded = false;
      state.workspace.fileName = null;
      renderAppPreserveScroll();
    } else if (act === "start-convert") {
      startProcessingSimulation();
    } else if (act === "ws-step") {
      var targetStep = el.getAttribute("data-step");
      if (targetStep === "processing") {
        startProcessingSimulation();
      } else {
        stopAudioPlayer();
        stopSrPreview();
        state.workspace.step = targetStep;
        renderApp();
        focusMainHeading();
      }
    } else if (act === "review-tab") {
      state.workspace.reviewMobileTab = el.getAttribute("data-tab") === "text" ? "text" : "scan";
      renderAppPreserveScroll();
    } else if (act === "accept-word") {
      var wId = el.getAttribute("data-word-id");
      var fw = DATA.shared.flaggedWords.filter(function (w) {
        return w.id === wId;
      })[0];
      if (fw) {
        var resolved = fw.suggestedFix || fw.ocrGuess;
        state.workspace.wordValues[wId] = resolved;
        state.workspace.flaggedDone[wId] = true;
        state.workspace.editingWordId = null;
        state.workspace.activeBrailleWordId = wId;
        state.workspace.reviewText = state.workspace.reviewText.replace(fw.ocrGuess, resolved);
        renderAppPreserveScroll();
        showToast(
          dict.toasts.wordAccepted +
            " — " +
            formatTemplate(dict.workspace.review.progressTemplate, { done: getReviewedCount(), total: 3 })
        );
      }
    } else if (act === "edit-word") {
      state.workspace.editingWordId = el.getAttribute("data-word-id");
      state.workspace.activeBrailleWordId = state.workspace.editingWordId;
      renderAppPreserveScroll();
      var inp = document.getElementById("edit-word-" + state.workspace.editingWordId);
      if (inp) inp.focus();
    } else if (act === "save-word") {
      var saveId = el.getAttribute("data-word-id");
      var inpEl = document.getElementById("edit-word-" + saveId);
      if (inpEl && inpEl.value.trim()) {
        state.workspace.wordValues[saveId] = inpEl.value.trim();
        state.workspace.flaggedDone[saveId] = true;
        state.workspace.editingWordId = null;
        renderAppPreserveScroll();
        showToast(
          dict.toasts.wordEdited +
            " — " +
            formatTemplate(dict.workspace.review.progressTemplate, { done: getReviewedCount(), total: 3 })
        );
      }
    } else if (act === "cancel-word") {
      state.workspace.editingWordId = null;
      renderAppPreserveScroll();
    } else if (act === "braille-mode") {
      state.workspace.brailleViewMode = el.getAttribute("data-mode") || "dots";
      renderAppPreserveScroll();
    } else if (act === "download-braille" || act === "download-audio" || act === "download-accessible") {
      showToast(dict.toasts.downloadSimulated);
    } else if (act === "audio-toggle") {
      toggleAudioPlay();
    } else if (act === "audio-prev") {
      jumpAudioSection(-1);
    } else if (act === "audio-next") {
      jumpAudioSection(1);
    } else if (act === "audio-speed") {
      setAudioSpeed(parseFloat(el.getAttribute("data-speed") || "1"));
    } else if (act === "toggle-sr-preview") {
      toggleSrPreview();
    } else if (act === "toggle-audio-checked") {
      state.workspace.audioChecked = !state.workspace.audioChecked;
      renderAppPreserveScroll();
      showToast(state.workspace.audioChecked ? dict.toasts.audioCheckedOn : dict.toasts.audioCheckedOff);
    } else if (act === "publish-doc") {
      if (!state.workspace.audioChecked) return;
      state.workspace.published = true;
      if (!state.workspace.publishedInCurrentCycle) {
        state.workspace.publishedInCurrentCycle = true;
        state.impact.pagesConverted += DATA.shared.samplePageCount;
      }
      renderAppPreserveScroll();
      showToast(dict.toasts.published);
    } else if (act === "reset-workspace") {
      stopAudioPlayer();
      stopSrPreview();
      state.workspace.step = "upload";
      state.workspace.fileLoaded = false;
      state.workspace.fileName = null;
      state.workspace.flaggedDone = { fw1: false, fw2: false, fw3: false };
      state.workspace.wordValues = {
        fw1: DATA.shared.flaggedWords[0].ocrGuess,
        fw2: DATA.shared.flaggedWords[1].ocrGuess,
        fw3: DATA.shared.flaggedWords[2].ocrGuess
      };
      state.workspace.editingWordId = null;
      state.workspace.activeBrailleWordId = null;
      state.workspace.audioChecked = false;
      state.workspace.publishedInCurrentCycle = false;
      state.workspace.published = false;
      renderApp();
      focusMainHeading();
    } else if (act === "open-doc") {
      stopAudioPlayer();
      stopSrPreview();
      state.audio.currentSec = 0;
      state.library.activeDocId = el.getAttribute("data-doc-id");
      renderApp();
      focusMainHeading();
      window.scrollTo(0, 0);
    } else if (act === "lib-back") {
      stopAudioPlayer();
      stopSrPreview();
      state.audio.currentSec = 0;
      state.library.activeDocId = null;
      renderApp();
      focusMainHeading();
      window.scrollTo(0, 0);
    }
  }

  /* Scrubber input + Editable Bangla text sync */
  document.addEventListener("input", function (e) {
    if (e.target && e.target.getAttribute("data-action") === "audio-scrub") {
      state.audio.currentSec = parseFloat(e.target.value || "0");
      renderAudioPlayerInPlace();
    } else if (e.target && e.target.getAttribute("data-action") === "edit-review-text") {
      state.workspace.reviewText = e.target.value;
    }
  });

  /* Braille cell strip updates on hover, tap/click, or focus inside Review */
  function handleBrailleInspect(e) {
    if (state.route !== "workspace" || state.workspace.step !== "review") return;
    var card = e.target.closest("[data-braille-word]");
    if (!card) return;
    var wId = card.getAttribute("data-braille-word");
    if (state.workspace.activeBrailleWordId !== wId) {
      state.workspace.activeBrailleWordId = wId;
      var strip = document.querySelector(".braille-cell-strip");
      if (strip) {
        var fw = DATA.shared.flaggedWords.filter(function (w) {
          return w.id === wId;
        })[0];
        if (fw) {
          var rv = t().workspace.review;
          strip.innerHTML =
            '<div class="flex-row" style="justify-content:space-between;">' +
            "<strong>" +
            escapeHtml(rv.brailleStripTitle) +
            "</strong>" +
            '<span class="tag tag-amber">' +
            escapeHtml(rv.illustrativeTag) +
            "</span>" +
            "</div>" +
            '<p style="margin:0;"><strong>' +
            escapeHtml(state.workspace.wordValues[fw.id]) +
            "</strong></p>" +
            '<div class="braille-cells-display" aria-label="' +
            escapeHtml(fw.brailleCells) +
            '">' +
            escapeHtml(fw.brailleBreakdown.join(" ")) +
            "</div>";
        }
      }
    }
  }

  document.addEventListener("mouseover", handleBrailleInspect);
  document.addEventListener("focusin", handleBrailleInspect);
  document.addEventListener("click", handleBrailleInspect);

  /* Keyboard shortcuts: Alt+Shift+V (desktop only) for Voice Panel, Escape & Focus Trap */
  document.addEventListener("keydown", function (e) {
    var active = document.activeElement;
    var isTyping =
      active &&
      (active.tagName === "INPUT" ||
        active.tagName === "TEXTAREA" ||
        active.tagName === "SELECT" ||
        active.isContentEditable);

    if (e.altKey && e.shiftKey && (e.key === "V" || e.key === "v")) {
      if (!isTyping && isDesktopViewport()) {
        e.preventDefault();
        if (state.voice.open) closeVoiceModal();
        else openVoiceModal(active);
      }
      return;
    }

    if (state.mobileSettingsOpen && isNarrowScreen() && !state.voice.open && e.key === "Escape") {
      e.preventDefault();
      closeSettingsPanel(true);
      return;
    }

    if (state.voice.open) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeVoiceModal();
        return;
      }
      if (e.key === "Tab") {
        var modal = document.querySelector(".voice-modal");
        if (!modal) return;
        var focusables = modal.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  });

  window.addEventListener("hashchange", function () {
    var nextRoute = resolveInitialRoute();
    if (nextRoute !== state.route) {
      navigateTo(nextRoute, { silentAnnounce: true });
    }
  });

  window.addEventListener("resize", function () {
    syncSettingsPanelDom();
  });

  window.addEventListener("DOMContentLoaded", function () {
    state.route = enforceWorkspaceGuard(state.route);
    renderApp();
    if (state.route === "workspace" && isStudentSignedIn()) {
      focusMainHeading();
    }
  });
})();
