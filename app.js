const PROJECTS = [
  {
    name: "modbox",
    title: "Modbox",
    category: "Gaming",
    lang: "C++17 / Qt 6",
    featured: true,
    desc: "Native mod manager for Linux (also Windows & macOS): one-click BepInEx, Lovely and UE4SS setup, built-in Thunderstore and Nexus Mods browser, Proton wiring, LOOT load order, save backups and pack sharing.",
    repo: "https://github.com/Auxxed/modbox",
    demo: "https://github.com/Auxxed/modbox/releases/latest",
    demoLabel: "Download",
    tags: ["cpp", "qt6", "modding", "proton", "steam"],
  },
  {
    name: "buildlog",
    title: "Build Log",
    category: "Desktop & CLI",
    lang: "C++17 / Qt 6",
    featured: false,
    desc: "Native Qt 6 desktop app and CLI tracking weekly git commits, lines shipped, and uncommitted or unpushed loose ends across every repo on a Linux machine.",
    repo: "https://github.com/Auxxed/buildlog",
    demo: "",
    tags: ["cpp", "qt6", "qml", "git", "cli"],
  },
  {
    name: "omarchy-steelseries-oled",
    title: "SteelSeries OLED Driver",
    category: "Hardware & Drivers",
    lang: "Python / hidraw",
    featured: true,
    desc: "Open-source Linux driver & Omarchy panel for SteelSeries Apex Pro/7/5 128×40 OLED displays — GIFs, 37 effects, clock, CPU/RAM, Now Playing, zero SteelSeries GG.",
    repo: "https://github.com/Auxxed/omarchy-steelseries-oled",
    demo: "https://auxxed.github.io/omarchy-steelseries-oled/",
    demoLabel: "Docs",
    tags: ["hidraw", "oled", "steelseries", "linux", "wayland"],
  },
  {
    name: "quickpuff",
    title: "QuickPuff",
    category: "Hardware & Drivers",
    lang: "Python / BLE",
    featured: true,
    desc: "Open-source Linux Bluetooth LE control for Puffco Peak Pro & Proxy: CLI, Waybar module, Omarchy panel, heat curves, LED cycles, and local session analytics.",
    repo: "https://github.com/Auxxed/quickpuff",
    demo: "https://auxxed.github.io/quickpuff/",
    demoLabel: "Docs",
    tags: ["bluez", "ble", "cli", "waybar", "omarchy"],
  },
  {
    name: "couch-command",
    title: "Couch Command",
    category: "Desktop & CLI",
    lang: "Python / uinput",
    featured: true,
    desc: "Zero-dependency local phone remote & wireless touchpad/keyboard for any Linux PC, HTPC, Steam/Lutris library, and living-room TV.",
    repo: "https://github.com/Auxxed/couch-command",
    demo: "https://auxxed.github.io/couch-command/",
    demoLabel: "Docs",
    tags: ["htpc", "uinput", "pwa", "sunshine", "self-hosted"],
  },
  {
    name: "Allergy-Friendly-Recipe-Box",
    title: "Allergy-Friendly Recipe Box",
    category: "Local-First Apps",
    lang: "JavaScript / PWA",
    featured: true,
    desc: "350+ home-cooked recipes free of eggs, nuts, sesame, coconut, peas, fish, shellfish, and berries — with a week planner, pantry matcher, cook mode, and automated allergen CI checks.",
    repo: "https://github.com/Auxxed/Allergy-Friendly-Recipe-Box",
    demo: "https://allergy-friendly-recipe-box.vercel.app",
    demoLabel: "Live App",
    tags: ["offline-first", "pwa", "recipes", "meal-planner"],
  },
  {
    name: "ledger-app",
    title: "Ledger",
    category: "Local-First Apps",
    lang: "JavaScript / PWA",
    featured: true,
    desc: "Local-first, offline-ready mobile & desktop sales book, multi-balance tracker, penny-exact cent splits, and CSV bookkeeping with automated money-math property tests.",
    repo: "https://github.com/Auxxed/ledger-app",
    demo: "https://auxxed.github.io/ledger-app/",
    demoLabel: "Live App",
    tags: ["bookkeeping", "local-first", "pwa", "csv"],
  },
  {
    name: "omarchy-mouse-battery",
    title: "Mouse & Headset Battery + DPI",
    category: "Hardware & Drivers",
    lang: "Python / HID++",
    desc: "Native Linux wireless mouse, Corsair HS80, HeadsetControl & Steam Controller battery monitor plus Logitech Lightspeed HID++ DPI control.",
    repo: "https://github.com/Auxxed/omarchy-mouse-battery",
    demo: "https://auxxed.github.io/omarchy-mouse-battery/",
    demoLabel: "Docs",
    tags: ["hidpp", "logitech", "corsair", "waybar"],
  },
  {
    name: "omarchy-lights",
    title: "OpenRGB Lights Controller",
    category: "Hardware & Drivers",
    lang: "Python / OpenRGB",
    desc: "Unified localhost OpenRGB lighting controller for Linux with software Direct-mode effects, scenes, CLI, Waybar module, and Omarchy panel.",
    repo: "https://github.com/Auxxed/omarchy-lights",
    demo: "https://auxxed.github.io/omarchy-lights/",
    demoLabel: "Docs",
    tags: ["openrgb", "rgb", "cli", "waybar"],
  },
  {
    name: "omarchy-kbd-backlight",
    title: "Keyboard Backlight",
    category: "Hardware & Drivers",
    lang: "Python / QML",
    desc: "Laptop keyboard backlight and RGB control for the Omarchy bar with theme-accent sync, plus a wake fix for ASUS TUF keyboards that stay dark.",
    repo: "https://github.com/Auxxed/omarchy-kbd-backlight",
    demo: "",
    tags: ["keyboard", "rgb", "asus-tuf", "quickshell"],
  },
  {
    name: "omarchy-sysload",
    title: "System Load Monitor",
    category: "Hardware & Drivers",
    lang: "Python / PSI",
    desc: "Gaming-aware Linux system strain monitor covering CPU, GPU, VRAM, RAM, Disk, and kernel PSI — standalone CLI, Waybar module, and Omarchy bar dial.",
    repo: "https://github.com/Auxxed/omarchy-sysload",
    demo: "",
    tags: ["nvidia", "gpu-monitor", "psi", "waybar"],
  },
  {
    name: "omarchy-downloads",
    title: "Downloads Safety Inspector",
    category: "Desktop & CLI",
    lang: "Python / aria2",
    desc: "Static byte-level safety inspector for Linux downloads + aria2 Turbo manager — standalone CLI, Waybar module, and Omarchy bar panel.",
    repo: "https://github.com/Auxxed/omarchy-downloads",
    demo: "https://auxxed.github.io/omarchy-downloads/",
    demoLabel: "Docs",
    tags: ["static-analysis", "security", "aria2", "cli"],
  },
  {
    name: "omarchy-agents",
    title: "AI Agent Quota Monitor",
    category: "Desktop & CLI",
    lang: "Python / CLI",
    desc: "AI coding agent quota & burn-rate pace monitor for Claude, Codex, Grok, Hermes, and Fireworks — standalone Linux CLI, Waybar module, and Omarchy bar panel.",
    repo: "https://github.com/Auxxed/omarchy-agents",
    demo: "https://auxxed.github.io/omarchy-agents/",
    demoLabel: "Docs",
    tags: ["ai-agents", "claude-code", "codex", "waybar"],
  },
  {
    name: "omarchy-screentime",
    title: "Hyprland Screen Time",
    category: "Desktop & CLI",
    lang: "Python / SQLite",
    desc: "Zero-polling, privacy-first Hyprland screen time tracker with SQLite history, idle rollback, CLI/systemd/Waybar support, and Omarchy panel.",
    repo: "https://github.com/Auxxed/omarchy-screentime",
    demo: "https://auxxed.github.io/omarchy-screentime/",
    demoLabel: "Docs",
    tags: ["hyprland", "sqlite", "privacy", "screentime"],
  },
  {
    name: "omarchy-previously",
    title: "Previously On…",
    category: "Gaming",
    lang: "Python / QML",
    desc: "TV-style narrated recaps of your Linux gaming sessions — Hyprland/Omarchy bar journal, cold-open overlay on return, and local Piper TTS narration.",
    repo: "https://github.com/Auxxed/omarchy-previously",
    demo: "",
    tags: ["gaming", "hyprland", "qml", "piper-tts"],
  },
  {
    name: "hearth",
    title: "Hearth Finance Planner",
    category: "Local-First Apps",
    lang: "JavaScript / PWA",
    desc: "Local-first, zero-account household finance planner: shared expense splits, debt avalanche vs. snowball simulator, cashflow forecasts & offline PWA.",
    repo: "https://github.com/Auxxed/hearth",
    demo: "https://auxxed.github.io/hearth/",
    demoLabel: "Live App",
    tags: ["personal-finance", "budgeting", "local-first", "pwa"],
  },
  {
    name: "makeable",
    title: "Makeable",
    category: "Local-First Apps",
    lang: "JavaScript / PWA",
    desc: "Pick the tools you own and see every project you can build today — and which single tool unlocks the most new builds (65 tools, 155 projects, offline PWA).",
    repo: "https://github.com/Auxxed/makeable",
    demo: "https://auxxed.github.io/makeable/",
    demoLabel: "Live App",
    tags: ["diy", "maker", "offline-first", "pwa"],
  },
  {
    name: "omarchy-printer",
    title: "CUPS Printer & Scanner",
    category: "Desktop & CLI",
    lang: "Python / CUPS",
    desc: "CUPS printer ink monitor, one-click scanner, photocopier, and print queue — standalone Linux CLI, Waybar helper, and Omarchy bar widget.",
    repo: "https://github.com/Auxxed/omarchy-printer",
    demo: "",
    tags: ["cups", "printer", "scanner", "waybar"],
  },
  {
    name: "omarchy-qbittorrent",
    title: "qBittorrent + VPN Port Sync",
    category: "Desktop & CLI",
    lang: "Python / CLI",
    desc: "qBittorrent transfer monitor, torrent toggle, and VPN port-forward sync over localhost — standalone Linux CLI, Waybar helper, and Omarchy bar widget.",
    repo: "https://github.com/Auxxed/omarchy-qbittorrent",
    demo: "",
    tags: ["qbittorrent", "port-forwarding", "cli", "waybar"],
  },
  {
    name: "omarchy-inbox",
    title: "Omarchy Notification Inbox",
    category: "Desktop & CLI",
    lang: "QML / JS",
    desc: "Keyboard-driven notification history & Do Not Disturb bell for the Omarchy bar so missed desktop alerts never vanish.",
    repo: "https://github.com/Auxxed/omarchy-inbox",
    demo: "",
    tags: ["quickshell", "notifications", "hyprland"],
  },
  {
    name: "omarchy-folder",
    title: "Omarchy Bar Folder",
    category: "Desktop & CLI",
    lang: "QML / JS",
    desc: "Expandable bar folder for Omarchy that tucks away secondary widgets without stopping their alerts, hotkeys, or background services.",
    repo: "https://github.com/Auxxed/omarchy-folder",
    demo: "",
    tags: ["quickshell", "status-bar", "hyprland"],
  },
];

const CATEGORIES = ["All", "Hardware & Drivers", "Desktop & CLI", "Local-First Apps", "Gaming"];

let activeCategory = "All";
let query = "";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderCard(p, isFeatured = false) {
  const tags = p.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");
  const demoBtn = p.demo
    ? `<a class="btn btn-primary" href="${escapeHtml(p.demo)}" target="_blank" rel="noopener">${escapeHtml(p.demoLabel || "Live")} ↗</a>`
    : "";
  return `
    <article class="card${isFeatured ? " featured" : ""}">
      <div>
        <div class="card-top">
          <h3 class="card-title">${escapeHtml(p.title)}</h3>
          <span class="lang">${escapeHtml(p.lang)}</span>
        </div>
        <p class="card-desc">${escapeHtml(p.desc)}</p>
        <div class="tags">${tags}</div>
      </div>
      <div class="card-links">
        ${demoBtn}
        <a class="btn" href="${escapeHtml(p.repo)}" target="_blank" rel="noopener">Source</a>
      </div>
    </article>
  `;
}

function renderStats() {
  const liveCount = PROJECTS.filter((p) => p.demo).length;
  const hwCount = PROJECTS.filter((p) => p.category === "Hardware & Drivers").length;
  const appCount = PROJECTS.filter((p) => p.category === "Local-First Apps").length;
  const items = [
    [PROJECTS.length, "Open-source projects"],
    [hwCount, "Hardware & system drivers"],
    [liveCount, "Live demos & docs sites"],
    [appCount, "Offline-first PWAs"],
  ];
  document.getElementById("stats").innerHTML = items
    .map(
      ([val, label]) =>
        `<div class="stat"><span class="stat-val">${val}</span><span class="stat-label">${label}</span></div>`
    )
    .join("");
}

function renderFilters() {
  const el = document.getElementById("filters");
  el.innerHTML = CATEGORIES.map((cat) => {
    const count = cat === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;
    const cls = cat === activeCategory ? "filter-btn active" : "filter-btn";
    return `<button class="${cls}" role="tab" aria-selected="${cat === activeCategory}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)} (${count})</button>`;
  }).join("");
}

function renderCatalog() {
  const q = query.trim().toLowerCase();
  const filtered = PROJECTS.filter((p) => {
    if (activeCategory !== "All" && p.category !== activeCategory) return false;
    if (!q) return true;
    const hay = `${p.title} ${p.name} ${p.desc} ${p.lang} ${p.category} ${p.tags.join(" ")}`.toLowerCase();
    return hay.includes(q);
  });

  const countEl = document.getElementById("result-count");
  countEl.textContent = `${filtered.length} of ${PROJECTS.length} shown`;

  const grid = document.getElementById("project-grid");
  if (!filtered.length) {
    grid.innerHTML = `<div class="empty">No matching projects. Try clearing the search or switching categories.</div>`;
    return;
  }
  grid.innerHTML = filtered.map((p) => renderCard(p, false)).join("");
}

function init() {
  renderStats();
  document.getElementById("featured-grid").innerHTML = PROJECTS.filter((p) => p.featured)
    .map((p) => renderCard(p, true))
    .join("");
  renderFilters();
  renderCatalog();

  document.getElementById("filters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    renderFilters();
    renderCatalog();
  });

  const search = document.getElementById("search");
  search.addEventListener("input", () => {
    query = search.value;
    renderCatalog();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== search) {
      e.preventDefault();
      search.focus();
    } else if (e.key === "Escape" && document.activeElement === search) {
      search.value = "";
      query = "";
      search.blur();
      renderCatalog();
    }
  });
}

init();
