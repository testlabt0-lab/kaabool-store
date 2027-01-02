/* =========================================================
   KABOOL STITCH SHARED SHELL — Exact Replica of dashboard.html
   Renders identical sidebar, topbar, tailwind config & content
   ========================================================= */

window.renderStitchShell = function (activeKey, pageTitle, renderBody) {
  const nav = [
    ["dashboard", "dashboard", "Dashboard", "dashboard.html"],
    ["orders", "shopping_bag", "Orders", "orders.html", "24"],
    ["products", "inventory_2", "Products", "products.html"],
    ["customers", "group", "Customers", "customers.html"],
    ["suppliers", "local_shipping", "Suppliers", "suppliers.html"],
    ["inventory", "warehouse", "Inventory", "inventory.html"],
    ["marketing", "campaign", "Marketing", "marketing.html"],
    ["reports", "bar_chart", "Reports", "reports.html"],
    ["settings", "settings", "Settings", "settings.html"],
    ["integrations", "extension", "Integrations", "integrations.html"],
  ];

  const navHTML = nav.map(([k, ic, lbl, href, badge]) => {
    const active = k === activeKey;
    return active
      ? `<a href="${href}" class="flex items-center justify-between px-3 py-2.5 rounded-xl bg-gradient-to-r from-primary-container to-inverse-primary text-on-primary-fixed font-label-lg text-label-lg emerald-glow transition-colors duration-200"><div class="flex items-center gap-3"><span class="material-symbols-outlined text-[20px]" style="font-variation-settings:'FILL' 1;">${ic}</span><span>${lbl}</span></div>${badge ? `<span class="px-2 py-0.5 rounded-full bg-on-primary-fixed/20 text-on-primary-fixed font-label-sm tabular-nums">${badge}</span>` : ""}</a>`
      : `<a href="${href}" class="flex items-center justify-between px-3 py-2.5 rounded-xl text-on-surface-variant font-label-lg text-label-lg hover:bg-surface-container-high hover:text-on-surface transition-colors duration-200"><div class="flex items-center gap-3"><span class="material-symbols-outlined text-[20px]">${ic}</span><span>${lbl}</span></div>${badge ? `<span class="px-2 py-0.5 rounded-full bg-primary-container/20 text-primary font-label-sm tabular-nums">${badge}</span>` : ""}</a>`;
  }).join("");

  document.body.innerHTML = `
    <div class="fixed inset-0 z-40 bg-surface-container-lowest/80 backdrop-blur-sm hidden lg:hidden" id="sidebar-backdrop" onclick="toggleSidebar()"></div>
    <aside id="sidebar" class="fixed left-0 top-0 h-screen w-62 z-50 border-r border-outline-variant bg-surface-container-low transform -translate-x-full lg:translate-x-0 transition-transform duration-200">
      <div class="flex flex-col justify-between h-full px-space-md py-space-lg">
        <div class="flex flex-col gap-space-lg overflow-y-auto pr-1">
          <div class="flex items-center gap-3 px-2 cursor-pointer" onclick="location.href='dashboard.html'">
            <div class="w-10 h-10 rounded-xl bg-primary-container/15 border border-primary/35 flex items-center justify-center emerald-glow shrink-0">
              <svg class="stitch-k-mark" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M16 14L28 4H34V82L20 96H16V14Z" fill="var(--logo-primary)"/>
                <path d="M40 46L76 4H96L40 68V46Z" fill="var(--logo-primary)"/>
                <path d="M54 64L68 48L96 96H74L54 64Z" fill="var(--logo-accent)"/>
              </svg>
            </div>
            <div class="flex flex-col">
              <span class="font-headline-md text-headline-md text-on-surface tracking-tight leading-none" data-brand-word>KAABOOL</span>
              <span class="font-label-sm text-label-sm text-on-surface-variant mt-1">Electronics &amp; Electrical Store</span>
            </div>
          </div>
          <nav class="flex flex-col gap-1" aria-label="Sidebar Navigation">${navHTML}</nav>
        </div>
        <div class="flex flex-col gap-2 pt-3 border-t border-outline-variant">
          <a href="../index.html" id="storefront-nav-link" class="flex items-center gap-3 px-3 py-2 rounded-xl text-primary font-label-lg hover:bg-primary/10 transition-colors">
            <span class="material-symbols-outlined text-[20px]">storefront</span><span>View Storefront</span>
          </a>
          <a href="settings.html#support" class="flex items-center gap-3 px-3 py-2 rounded-xl text-on-surface-variant font-label-lg hover:bg-surface-container-high hover:text-on-surface transition-colors">
            <span class="material-symbols-outlined text-[20px]">help_outline</span><span>Help &amp; Support</span>
          </a>
          <div class="flex items-center gap-2.5 p-2.5 rounded-xl bg-surface-container border border-outline-variant">
            <div class="w-9 h-9 rounded-full bg-primary-container/20 border border-primary/40 text-primary font-bold flex items-center justify-center shrink-0">A</div>
            <div class="flex flex-col min-w-0">
              <span class="font-label-lg text-on-surface truncate">Admin</span>
              <span class="font-label-sm text-on-surface-variant truncate">Super Admin</span>
            </div>
          </div>
        </div>
      </div>
    </aside>

    <div class="lg-ml-62 min-h-screen flex flex-col">
      <header class="sticky top-0 w-full h-17 z-30 border-b border-outline-variant bg-surface-container-low/90 backdrop-blur-md">
        <div class="flex items-center justify-between w-full h-full px-space-lg">
          <div class="flex items-center gap-3 flex-1 max-w-md">
            <button id="mobile-menu-btn" aria-label="Toggle Menu" class="lg:hidden p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"><span class="material-symbols-outlined">menu</span></button>
            <div class="relative flex items-center w-full">
              <span class="material-symbols-outlined absolute left-3.5 text-[18px] text-outline">search</span>
              <input class="w-full pl-10 pr-20 py-2 rounded-xl bg-surface-container border border-outline-variant text-on-surface placeholder-outline text-sm focus:outline-none focus:border-primary" placeholder="Search anything..." type="text"/>
              <span class="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md bg-surface-container-high border border-outline-variant text-on-surface-variant text-[11px] font-semibold absolute right-2.5">Ctrl + K</span>
            </div>
          </div>
          <div class="flex items-center gap-2.5 ml-4">
            <div class="hidden sm:flex items-center p-1 rounded-full bg-surface-container border border-outline-variant">
              <button aria-label="Dark Mode" class="w-7 h-7 rounded-full bg-primary-container text-on-primary-fixed flex items-center justify-center"><span class="material-symbols-outlined text-[16px]" style="font-variation-settings:'FILL' 1;">dark_mode</span></button>
              <button aria-label="Light Mode" class="w-7 h-7 rounded-full text-on-surface-variant hover:text-on-surface flex items-center justify-center"><span class="material-symbols-outlined text-[16px]">light_mode</span></button>
            </div>
            <button aria-label="Notifications" class="relative p-2 rounded-xl bg-surface-container border border-outline-variant text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface">
              <span class="material-symbols-outlined text-[20px]">notifications</span>
              <span class="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-error text-on-error text-[10px] font-bold flex items-center justify-center">3</span>
            </button>
            <button aria-label="Fullscreen" class="hidden md:flex p-2 rounded-xl bg-surface-container border border-outline-variant text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"><span class="material-symbols-outlined text-[20px]">fullscreen</span></button>
            <button class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface-container border border-outline-variant text-on-surface-variant hover:bg-surface-container-high text-xs font-medium">
              <span class="material-symbols-outlined text-[18px] text-primary">language</span>
              <span class="hidden sm:inline">English</span>
              <span class="material-symbols-outlined text-[16px]">expand_more</span>
            </button>
          </div>
        </div>
      </header>
      <main id="page-root" class="flex-1 p-space-lg flex flex-col gap-gutter max-w-[1600px] w-full mx-auto"></main>
    </div>`;

  document.title = `KABOOL — ${pageTitle}`;
  renderBody(document.getElementById("page-root"));
};

window.STITCH_TAILWIND_CONFIG = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "on-primary": "#003824", "on-primary-container": "#00422b", "secondary-fixed-dim": "#adc6ff",
        "on-error-container": "#ffdad6", "surface-bright": "#313b3f", "primary-fixed": "#6ffbbe",
        "tertiary-container": "#b090ff", "on-surface": "#dae4ea", "on-primary-fixed": "#002113",
        "surface": "#0b1519", "surface-container-lowest": "#070f13", "surface-container-high": "#222b30",
        "surface-container-highest": "#2d363b", "surface-container-low": "#141d21", "outline": "#86948a",
        "primary-fixed-dim": "#4edea3", "on-surface-variant": "#bbcabf", "tertiary": "#d0bcff",
        "on-background": "#dae4ea", "secondary-container": "#0566d9", "inverse-primary": "#006c49",
        "primary": "#4edea3", "secondary": "#adc6ff", "outline-variant": "#3c4a42",
        "surface-container": "#182125", "background": "#0b1519", "primary-container": "#10b981",
        "error": "#ffb4ab", "error-container": "#93000a", "on-error": "#690005"
      },
      borderRadius: { DEFAULT: "0.25rem", lg: "0.5rem", xl: "0.75rem", full: "9999px" },
      spacing: { "space-lg": "1.5rem", margin: "1.5rem", "space-sm": "0.5rem", gutter: "1.25rem", "space-xl": "2rem", "space-xs": "0.25rem", "space-md": "1rem" },
      fontFamily: { "headline-lg": ["Plus Jakarta Sans"], "headline-md": ["Plus Jakarta Sans"], "headline-sm": ["Plus Jakarta Sans"], "title-md": ["Plus Jakarta Sans"], "body-md": ["Inter"], "body-sm": ["Inter"], "label-lg": ["Inter"], "label-md": ["Inter"], "label-sm": ["Inter"] },
      fontSize: {
        "headline-lg": ["32px", { lineHeight: "40px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-md": ["24px", { lineHeight: "32px", letterSpacing: "-0.02em", fontWeight: "600" }],
        "headline-sm": ["18px", { lineHeight: "26px", letterSpacing: "-0.01em", fontWeight: "600" }],
        "title-md": ["16px", { lineHeight: "24px", fontWeight: "600" }],
        "body-md": ["14px", { lineHeight: "20px", fontWeight: "400" }],
        "body-sm": ["12px", { lineHeight: "18px", fontWeight: "400" }],
        "label-lg": ["14px", { lineHeight: "20px", fontWeight: "500" }],
        "label-md": ["12px", { lineHeight: "16px", fontWeight: "500" }],
        "label-sm": ["11px", { lineHeight: "14px", fontWeight: "600" }]
      }
    }
  }
};
