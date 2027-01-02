/* =========================================================
   KABOOL STITCH ADMIN SUITE — Shared Navigation, Theme,
   Ctrl+K Command Palette, Notifications, i18n & Persistence
   ========================================================= */

(function () {
  const PAGE_ROUTES = [
    { key: "dashboard", label: "Dashboard", labelAr: "لوحة التحكم", href: "dashboard.html", icon: "dashboard" },
    { key: "orders", label: "Orders", labelAr: "الطلبات", href: "orders.html", icon: "shopping_bag", badge: "24" },
    { key: "products", label: "Products", labelAr: "المنتجات", href: "products.html", icon: "inventory_2" },
    { key: "customers", label: "Customers", labelAr: "العملاء", href: "customers.html", icon: "group" },
    { key: "suppliers", label: "Suppliers", labelAr: "الموردون", href: "suppliers.html", icon: "local_shipping" },
    { key: "inventory", label: "Inventory", labelAr: "المخزون", href: "inventory.html", icon: "warehouse" },
    { key: "marketing", label: "Marketing", labelAr: "التسويق", href: "marketing.html", icon: "campaign" },
    { key: "reports", label: "Reports", labelAr: "التقارير", href: "reports.html", icon: "bar_chart" },
    { key: "settings", label: "Settings", labelAr: "الإعدادات", href: "settings.html", icon: "settings" },
    { key: "integrations", label: "Integrations", labelAr: "التكاملات", href: "integrations.html", icon: "extension" },
    { key: "help", label: "Help & Support", labelAr: "الدعم والمساعدة", href: "settings.html#support", icon: "help_outline" },
    { key: "storefront", label: "View Storefront", labelAr: "عرض المتجر العام", href: "../index.html", icon: "storefront" },
  ];

  // Shared seed data (persisted in localStorage)
  const DEFAULT_ORDERS = [
    {
      id: "#ORD-10472", customer: "Ahmed Al-Mansoori", initials: "AA", tone: "primary",
      email: "ahmed.m@example.com", phone: "+966 50 123 4567", city: "Riyadh, Saudi Arabia",
      itemsText: "2 items (Headphones, USB-C Hub)", payment: "Apple Pay", total: 249.99,
      status: "Delivered", date: "Jun 30, 2025",
      items: [
        { name: "Kabool Studio Wireless Headphones", qty: 1, price: 199.99, icon: "headphones" },
        { name: "USB-C 7-in-1 Smart Hub", qty: 1, price: 50.00, icon: "usb" }
      ],
      timeline: [
        ["Order Placed", "Jun 28, 10:05 AM", true],
        ["Payment Confirmed", "Jun 28, 10:06 AM", true],
        ["Packed & Dispatched", "Jun 29, 09:30 AM", true],
        ["Delivered", "Jun 30, 2025 • 2:14 PM", true]
      ]
    },
    {
      id: "#ORD-10471", customer: "Sara Mohammed", initials: "SM", tone: "secondary",
      email: "sara.m@example.com", phone: "+966 55 882 1104", city: "Jeddah, Saudi Arabia",
      itemsText: "1 item (Smartwatch Pro)", payment: "Credit Card", total: 129.50,
      status: "Processing", date: "Jun 30, 2025",
      items: [{ name: "NovaPods Gen 3 Wireless Earbuds", qty: 1, price: 129.50, icon: "earbuds" }],
      timeline: [
        ["Order Placed", "Jun 30, 08:12 AM", true],
        ["Payment Confirmed", "Jun 30, 08:14 AM", true],
        ["Packed & Dispatched", "In progress", false],
        ["Delivered", "Pending", false]
      ]
    },
    {
      id: "#ORD-10470", customer: "Mohamed Ali", initials: "MA", tone: "primary-fixed",
      email: "m.ali@example.com", phone: "+966 54 209 3310", city: "Dammam, Saudi Arabia",
      itemsText: "3 items (Watch, Charger, Light Bar)", payment: "Tabby / Split", total: 349.00,
      status: "Shipped", date: "Jun 29, 2025",
      items: [
        { name: "PulseFit Smart Watch Ultra", qty: 1, price: 249.00, icon: "watch" },
        { name: "GaN 140W Fast Wall Charger", qty: 1, price: 59.99, icon: "bolt" },
        { name: "Smart LED Ambient Light Bar", qty: 1, price: 40.01, icon: "light_mode" }
      ],
      timeline: [
        ["Order Placed", "Jun 28, 04:20 PM", true],
        ["Payment Confirmed", "Jun 28, 04:21 PM", true],
        ["Packed & Dispatched", "Jun 29, 11:05 AM", true],
        ["Delivered", "Estimated Jul 01", false]
      ]
    },
    {
      id: "#ORD-10469", customer: "Fatima Hassan", initials: "FH", tone: "primary",
      email: "fatima.h@example.com", phone: "+966 56 441 7721", city: "Riyadh, Saudi Arabia",
      itemsText: "1 item (Studio Headphones)", payment: "Credit Card", total: 199.99,
      status: "Delivered", date: "Jun 29, 2025",
      items: [{ name: "Kabool Studio Pro ANC Headphones", qty: 1, price: 199.99, icon: "headphones" }],
      timeline: [
        ["Order Placed", "Jun 27, 09:00 AM", true],
        ["Payment Confirmed", "Jun 27, 09:02 AM", true],
        ["Packed & Dispatched", "Jun 28, 01:15 PM", true],
        ["Delivered", "Jun 29, 03:40 PM", true]
      ]
    },
    {
      id: "#ORD-10468", customer: "Yousef Ahmed", initials: "YA", tone: "tertiary",
      email: "yousef.a@example.com", phone: "+966 59 712 4090", city: "Makkah, Saudi Arabia",
      itemsText: "2 items (Fast Charger, Cable)", payment: "Cash on Delivery", total: 89.75,
      status: "Pending", date: "Jun 28, 2025",
      items: [
        { name: "GaN 140W Fast Wall Charger", qty: 1, price: 59.99, icon: "bolt" },
        { name: "Pro Braided USB-C Cable", qty: 1, price: 29.76, icon: "cable" }
      ],
      timeline: [
        ["Order Placed", "Jun 28, 06:45 PM", true],
        ["Payment Confirmed", "Awaiting COD", false],
        ["Packed & Dispatched", "Pending", false],
        ["Delivered", "Pending", false]
      ]
    },
    {
      id: "#ORD-10467", customer: "Khalid Al-Otaibi", initials: "KA", tone: "error",
      email: "khalid.o@example.com", phone: "+971 50 998 1122", city: "Dubai, UAE",
      itemsText: "1 item (Mechanical Keyboard)", payment: "Apple Pay", total: 159.00,
      status: "Cancelled", date: "Jun 28, 2025",
      items: [{ name: "Mechanical RGB Keyboard Pro", qty: 1, price: 159.00, icon: "keyboard" }],
      timeline: [
        ["Order Placed", "Jun 28, 12:10 PM", true],
        ["Payment Confirmed", "Refunded", false],
        ["Packed & Dispatched", "Cancelled", false],
        ["Delivered", "—", false]
      ]
    },
    {
      id: "#ORD-10466", customer: "Noura Al-Harbi", initials: "NA", tone: "primary-fixed",
      email: "noura.h@example.com", phone: "+966 53 310 9982", city: "Madinah, Saudi Arabia",
      itemsText: "2 items (LED Smart Strip, Plug)", payment: "Mada / Debit", total: 74.50,
      status: "Shipped", date: "Jun 27, 2025",
      items: [
        { name: "Smart LED Ambient Light Bar", qty: 1, price: 45.00, icon: "light_mode" },
        { name: "Smart Wi-Fi Wall Plug", qty: 1, price: 29.50, icon: "power" }
      ],
      timeline: [
        ["Order Placed", "Jun 26, 02:30 PM", true],
        ["Payment Confirmed", "Jun 26, 02:32 PM", true],
        ["Packed & Dispatched", "Jun 27, 10:00 AM", true],
        ["Delivered", "In transit", false]
      ]
    }
  ];

  const DEFAULT_PRODUCTS = [
    { id: 1, sku: "KB-AUD-101", name: "Kabool Studio Pro ANC Headphones", category: "Audio", price: 199.99, oldPrice: 249.00, rating: 4.9, reviews: 184, stock: 48, active: true, img: "../assets/products/headphones.jpg" },
    { id: 2, sku: "KB-LAP-204", name: "UltraBook X15 Creator Laptop", category: "Laptops", price: 1299.00, oldPrice: null, rating: 4.8, reviews: 92, stock: 19, active: true, img: "../assets/products/laptop.jpg" },
    { id: 3, sku: "KB-WTC-088", name: "PulseFit Smart Watch Ultra", category: "Smartwatches", price: 249.00, oldPrice: null, rating: 4.7, reviews: 215, stock: 6, active: true, img: "../assets/products/smartwatch.jpg" },
    { id: 4, sku: "KB-AUD-312", name: "NovaPods Gen 3 Wireless Earbuds", category: "Audio", price: 129.50, oldPrice: null, rating: 4.9, reviews: 340, stock: 112, active: true, img: "../assets/products/earbuds.jpg" },
    { id: 5, sku: "KB-PWR-045", name: "GaN 140W Fast Wall Charger", category: "Power & Cables", price: 59.99, oldPrice: null, rating: 4.8, reviews: 167, stock: 4, active: true, img: "../assets/products/charger.jpg" },
    { id: 6, sku: "KB-SMH-119", name: "Smart LED Ambient Light Bar", category: "Smart Home", price: 45.00, oldPrice: null, rating: 4.6, reviews: 76, stock: 84, active: true, img: "../assets/products/lightbar.jpg" },
    { id: 7, sku: "KB-ACC-502", name: "Mechanical RGB Keyboard Pro", category: "Accessories", price: 159.00, oldPrice: null, rating: 4.9, reviews: 141, stock: 0, active: false, img: "../assets/products/keyboard.jpg" },
    { id: 8, sku: "KB-ACC-210", name: "USB-C 7-in-1 Aluminum Hub", category: "Accessories", price: 50.00, oldPrice: null, rating: 4.7, reviews: 203, stock: 63, active: true, img: "../assets/products/hub.jpg" },
  ];

  // Public Store Helper
  window.KaboolStore = {
    getOrders() {
      try {
        const saved = JSON.parse(localStorage.getItem("kabool_stitch_orders"));
        return Array.isArray(saved) && saved.length ? saved : DEFAULT_ORDERS;
      } catch (_) {
        return DEFAULT_ORDERS;
      }
    },
    saveOrders(list) {
      localStorage.setItem("kabool_stitch_orders", JSON.stringify(list));
    },
    getProducts() {
      try {
        const saved = JSON.parse(localStorage.getItem("kabool_stitch_products"));
        return Array.isArray(saved) && saved.length ? saved : DEFAULT_PRODUCTS;
      } catch (_) {
        return DEFAULT_PRODUCTS;
      }
    },
    saveProducts(list) {
      localStorage.setItem("kabool_stitch_products", JSON.stringify(list));
    },
    formatPrice(n) {
      return "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    },
    exportCSV(filename, rows) {
      const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      a.click();
      URL.revokeObjectURL(a.href);
      window.showToast(`Exported ${filename}`);
    }
  };

  // Global Toast
  window.showToast = function (msg) {
    let el = document.getElementById("stitch-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "stitch-toast";
      el.className = "stitch-toast";
      document.body.appendChild(el);
    }
    el.innerHTML = `<span class="material-symbols-outlined text-[18px]" style="color:#10b981;">check_circle</span><span>${msg}</span>`;
    el.classList.add("show");
    clearTimeout(window.__stToast);
    window.__stToast = setTimeout(() => el.classList.remove("show"), 2600);
  };

  // Global Theme Toggle
  function applyTheme(mode) {
    const html = document.documentElement;
    if (mode === "light") html.classList.remove("dark");
    else html.classList.add("dark");
    localStorage.setItem("kabool_stitch_theme", mode);

    document.querySelectorAll('[aria-label="Dark Mode"], [aria-label="Dark mode"]').forEach(btn => {
      if (mode === "dark") {
        btn.classList.add("bg-primary-container", "text-on-primary-fixed");
        btn.classList.remove("text-on-surface-variant");
      } else {
        btn.classList.remove("bg-primary-container", "text-on-primary-fixed");
        btn.classList.add("text-on-surface-variant");
      }
    });
    document.querySelectorAll('[aria-label="Light Mode"], [aria-label="Light mode"]').forEach(btn => {
      if (mode === "light") {
        btn.classList.add("bg-primary-container", "text-on-primary-fixed");
        btn.classList.remove("text-on-surface-variant");
      } else {
        btn.classList.remove("bg-primary-container", "text-on-primary-fixed");
        btn.classList.add("text-on-surface-variant");
      }
    });
  }
  window.setStitchTheme = applyTheme;

  // Global Sidebar Toggle (works across ALL pages on mobile)
  window.toggleSidebar = function () {
    const sb = document.getElementById("sidebar");
    let bd = document.getElementById("sidebar-backdrop");
    if (!bd) {
      bd = document.createElement("div");
      bd.id = "sidebar-backdrop";
      bd.className = "fixed inset-0 z-30 bg-black/60 backdrop-blur-sm hidden lg:hidden";
      bd.onclick = window.toggleSidebar;
      document.body.appendChild(bd);
    }
    if (!sb) return;
    if (sb.classList.contains("hidden")) {
      sb.classList.remove("hidden");
      sb.classList.add("flex");
      bd.classList.remove("hidden");
    } else if (sb.classList.contains("-translate-x-full")) {
      sb.classList.remove("-translate-x-full");
      bd.classList.remove("hidden");
    } else if (window.innerWidth < 1024) {
      sb.classList.add("-translate-x-full");
      bd.classList.add("hidden");
    }
  };

  // Global Fullscreen Toggle
  window.toggleFullscreen = function () {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  };

  // Helper: extract visible label span inside a sidebar link (excluding Material Symbols & badges)
  function getSidebarLabelSpan(a) {
    const spans = Array.from(a.querySelectorAll("span"));
    return spans.find(s =>
      !s.classList.contains("material-symbols-outlined") &&
      !s.classList.contains("tabular-nums") &&
      s.textContent.trim().length > 0 &&
      !/^\d+$/.test(s.textContent.trim())
    ) || null;
  }

  // Common UI string map for Arabic RTL mode (exact original preserved in dataset.origText)
  const AR_PHRASES = {
    "Welcome Back,": "مرحبًا بعودتك،",
    "Admin!": "أيها المدير!",
    "Here's what's happening with your store today.": "إليك ما يحدث في متجرك اليوم.",
    "Smart Store .. Smarter Choice": "متجر ذكي .. اختيار أذكى",
    "Electronics & Electrical Store": "متجر الإلكترونيات والكهربائيات",
    "Total Sales": "إجمالي المبيعات",
    "Total Orders": "إجمالي الطلبات",
    "Total Customers": "إجمالي العملاء",
    "Total Products": "إجمالي المنتجات",
    "Sales Overview": "نظرة عامة على المبيعات",
    "Recent Orders": "أحدث الطلبات",
    "Quick Actions": "إجراءات سريعة",
    "View All": "عرض الكل",
    "This Period": "هذه الفترة",
    "Last Period": "الفترة السابقة",
    "vs last period": "مقارنة بالفترة السابقة",
    "Last 30 Days": "آخر 30 يومًا",
    "Add Product": "إضافة منتج",
    "Add Customer": "إضافة عميل",
    "Create Coupon": "إنشاء كوبون",
    "View Reports": "عرض التقارير",
    "Upgrade Your Store": "طوّر متجرك",
    "Unlock more features with KABOOL Pro": "افتح المزيد من الميزات مع كعبول برو",
    "Upgrade Now →": "ترقية الآن ←",
    "Customer": "العميل",
    "Amount": "المبلغ",
    "Status": "الحالة",
    "Delivered": "تم التوصيل",
    "Processing": "قيد المعالجة",
    "Shipped": "تم الشحن",
    "Pending": "قيد الانتظار",
    "Cancelled": "ملغي",
    "Products & Inventory": "المنتجات والمخزون",
    "Orders Management": "إدارة الطلبات",
    "Customers": "العملاء",
    "Suppliers": "الموردون",
    "Inventory Control": "مراقبة المخزون",
    "Marketing & Campaigns": "التسويق والحملات",
    "Reports & Analytics": "التقارير والتحليلات",
    "Store Settings": "إعدادات المتجر",
    "Integrations": "التكاملات",
    "Super Admin": "مدير عام",
    "Export CSV": "تصدير CSV",
    "Import CSV": "تصدير CSV",
    "Create Order": "إنشاء طلب",
    "All Categories": "جميع الفئات",
    "All Stock": "كل المخزون",
    "Best Selling": "الأكثر مبيعًا",
    "In Stock": "متوفر",
    "Low Stock Alerts": "تنبيهات نقص المخزون",
    "Out of Stock": "نفد من المخزون",
  };

  function translateTextNodes(lang) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (p.closest("script, style, #sidebar, .material-symbols-outlined")) return NodeFilter.FILTER_REJECT;
        const txt = node.nodeValue.trim();
        if (!txt) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      const parent = node.parentElement;
      if (parent && parent.childNodes.length === 1) {
        if (!parent.dataset.origText) parent.dataset.origText = node.nodeValue.trim();
        const orig = parent.dataset.origText;
        if (lang === "ar" && AR_PHRASES[orig]) node.nodeValue = node.nodeValue.replace(node.nodeValue.trim(), AR_PHRASES[orig]);
        else if (lang === "en" && AR_PHRASES[orig]) node.nodeValue = node.nodeValue.replace(node.nodeValue.trim(), orig);
      } else {
        const raw = node.nodeValue.trim();
        if (lang === "ar" && AR_PHRASES[raw]) {
          node.nodeValue = node.nodeValue.replace(raw, AR_PHRASES[raw]);
        } else if (lang === "en") {
          const entry = Object.entries(AR_PHRASES).find(([, ar]) => ar === raw);
          if (entry) node.nodeValue = node.nodeValue.replace(raw, entry[0]);
        }
      }
    });
    // Search placeholder
    document.querySelectorAll("header input[type='text']").forEach(inp => {
      if (!inp.dataset.origPh) inp.dataset.origPh = inp.placeholder;
      inp.placeholder = lang === "ar" ? "ابحث عن أي شيء..." : inp.dataset.origPh;
    });
  }

  // Language & Direction (EN LTR <-> AR RTL)
  function applyLang(lang) {
    const html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    localStorage.setItem("kabool_stitch_lang", lang);

    // Update sidebar labels smoothly (includes nav, Help & Support, View Storefront)
    document.querySelectorAll("#sidebar a").forEach(a => {
      const span = getSidebarLabelSpan(a);
      if (!span) return;
      const route = PAGE_ROUTES.find(r => r.label === a.dataset.origLabel);
      if (route) span.textContent = lang === "ar" ? route.labelAr : route.label;
    });

    // Update brand subtitle
    document.querySelectorAll("#sidebar .font-label-sm").forEach(el => {
      if (el.textContent.trim() === "Electronics & Electrical Store" || el.textContent.trim() === "متجر الإلكترونيات والكهربائيات") {
        el.textContent = lang === "ar" ? "متجر الإلكترونيات والكهربائيات" : "Electronics & Electrical Store";
      }
    });

    // Update language button text
    document.querySelectorAll("header button").forEach(btn => {
      if (btn.textContent.includes("English") || btn.textContent.includes("العربية")) {
        const label = btn.querySelector("span.hidden.sm\\:inline");
        if (label) label.textContent = lang === "ar" ? "العربية" : "English";
      }
    });

    translateTextNodes(lang);
  }
  window.setStitchLang = applyLang;

  // Wire Sidebar Links automatically by clean label span (never tripped up by Material icon ligature text)
  function wireNavigation() {
    const currentFile = location.pathname.split("/").pop() || "dashboard.html";
    document.querySelectorAll("#sidebar a").forEach(a => {
      const labelSpan = getSidebarLabelSpan(a);
      const rawText = labelSpan ? labelSpan.textContent.trim() : a.textContent.replace(/\d+/g, "").trim();
      const match = PAGE_ROUTES.find(r =>
        rawText === r.label ||
        rawText === r.labelAr ||
        a.getAttribute("href") === r.href
      );
      if (match) {
        a.dataset.origLabel = match.label;
        a.setAttribute("href", match.href);
        const isActive = currentFile === match.href;
        if (isActive && !a.className.includes("from-primary-container")) {
          a.className = "flex items-center justify-between px-3 py-2.5 rounded-xl bg-gradient-to-r from-primary-container to-inverse-primary text-on-primary-fixed font-label-lg text-label-lg emerald-glow transition-colors duration-200";
        }
      }
    });

    // Make Brand Logo clickable -> dashboard.html
    const brand = document.querySelector("#sidebar > div > div > div:first-child");
    if (brand && brand.tagName !== "A") {
      brand.style.cursor = "pointer";
      brand.onclick = () => { location.href = "dashboard.html"; };
    }

    // Add "View Storefront" link right above Help & Support if not already present
    const footerBox = document.querySelector("#sidebar .border-t");
    if (footerBox && !document.getElementById("storefront-nav-link")) {
      const link = document.createElement("a");
      link.id = "storefront-nav-link";
      link.href = "../index.html";
      link.dataset.origLabel = "View Storefront";
      link.className = "flex items-center gap-3 px-3 py-2 rounded-xl text-primary font-label-lg text-label-lg hover:bg-primary/10 transition-colors duration-200";
      link.innerHTML = `<span class="material-symbols-outlined text-[20px]">storefront</span><span>View Storefront</span>`;
      footerBox.prepend(link);
    }

    // Update Orders badge count dynamically from stored orders
    const ordersCount = window.KaboolStore.getOrders().length;
    document.querySelectorAll('#sidebar a[href="orders.html"] .tabular-nums').forEach(b => {
      if (ordersCount > 7) b.textContent = String(17 + ordersCount);
    });
  }

  // Wire Top Header Controls (Theme, Fullscreen, Notifications, Language, Search Ctrl+K)
  function wireHeaderControls() {
    document.querySelectorAll('[aria-label="Dark Mode"], [aria-label="Dark mode"]').forEach(btn => {
      btn.addEventListener("click", () => { applyTheme("dark"); window.showToast("Dark mode enabled"); });
    });
    document.querySelectorAll('[aria-label="Light Mode"], [aria-label="Light mode"]').forEach(btn => {
      btn.addEventListener("click", () => { applyTheme("light"); window.showToast("Light mode enabled"); });
    });
    document.querySelectorAll('[aria-label="Fullscreen"]').forEach(btn => {
      btn.onclick = window.toggleFullscreen;
    });
    const mobBtn = document.querySelector('#mobile-menu-btn, header button[aria-label*="Menu"]');
    if (mobBtn) mobBtn.onclick = window.toggleSidebar;

    // Notifications popover
    document.querySelectorAll("header button").forEach(btn => {
      if (btn.textContent.includes("notifications")) {
        btn.onclick = (e) => {
          e.stopPropagation();
          toggleNotifications(btn);
        };
      } else if (btn.textContent.includes("fullscreen")) {
        btn.onclick = window.toggleFullscreen;
      } else if (btn.textContent.includes("English") || btn.textContent.includes("العربية")) {
        btn.onclick = () => {
          const next = (localStorage.getItem("kabool_stitch_lang") || "en") === "en" ? "ar" : "en";
          applyLang(next);
          window.showToast(next === "ar" ? "تم التبديل إلى العربية (RTL)" : "Switched to English (LTR)");
        };
      }
    });

    // Global Search input -> Ctrl+K palette
    const searchInput = document.querySelector("header input[type='text']");
    if (searchInput) {
      searchInput.addEventListener("focus", () => openCommandPalette(searchInput.value));
      searchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") openCommandPalette(searchInput.value);
      });
    }

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openCommandPalette("");
      }
      if (e.key === "Escape") {
        closeCommandPalette();
        const pop = document.getElementById("stitch-notif-pop");
        if (pop) pop.remove();
      }
    });
  }

  function toggleNotifications(anchor) {
    const existing = document.getElementById("stitch-notif-pop");
    if (existing) { existing.remove(); return; }
    const pop = document.createElement("div");
    pop.id = "stitch-notif-pop";
    pop.className = "fixed top-16 right-6 z-50 w-80 rounded-2xl bg-surface-container border border-outline-variant shadow-2xl p-4 flex flex-col gap-3";
    pop.innerHTML = `
      <div class="flex items-center justify-between border-b border-outline-variant pb-2">
        <span class="font-title-md text-title-md text-on-surface">Notifications</span>
        <button id="mark-all-read" class="text-primary text-xs font-semibold hover:underline">Mark all read</button>
      </div>
      <a href="orders.html" class="p-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container-high transition-colors">
        <div class="text-xs font-semibold text-on-surface">New order #ORD-10472</div>
        <div class="text-xs text-on-surface-variant mt-0.5">Ahmed Al-Mansoori • $249.99</div>
      </a>
      <a href="inventory.html" class="p-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container-high transition-colors">
        <div class="text-xs font-semibold text-secondary">Low Stock Alert</div>
        <div class="text-xs text-on-surface-variant mt-0.5">GaN 140W Charger (4 units left)</div>
      </a>
      <a href="products.html" class="p-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container-high transition-colors">
        <div class="text-xs font-semibold text-error">Out of Stock</div>
        <div class="text-xs text-on-surface-variant mt-0.5">Mechanical RGB Keyboard Pro</div>
      </a>`;
    document.body.appendChild(pop);
    document.getElementById("mark-all-read").onclick = () => {
      document.querySelectorAll("header button .bg-error").forEach(b => b.style.display = "none");
      pop.remove();
      window.showToast("All notifications marked as read");
    };
    setTimeout(() => document.addEventListener("click", function closePop(e) {
      if (!pop.contains(e.target) && !anchor.contains(e.target)) {
        pop.remove();
        document.removeEventListener("click", closePop);
      }
    }), 10);
  }

  // Command Palette (Ctrl + K)
  function ensureCommandPalette() {
    if (document.getElementById("stitch-cmd-modal")) return;
    const wrap = document.createElement("div");
    wrap.id = "stitch-cmd-modal";
    wrap.className = "stitch-modal-backdrop hidden";
    wrap.innerHTML = `
      <div class="w-full max-w-lg rounded-2xl bg-surface-container border border-outline-variant shadow-2xl overflow-hidden">
        <div class="flex items-center gap-3 px-4 py-3 border-b border-outline-variant">
          <span class="material-symbols-outlined text-primary">search</span>
          <input id="stitch-cmd-input" class="flex-1 bg-transparent border-none outline-none text-on-surface placeholder-outline text-sm" placeholder="Jump to page, order, product, or action..." />
          <kbd class="px-2 py-0.5 rounded bg-surface-container-high border border-outline-variant text-xs text-on-surface-variant">ESC</kbd>
        </div>
        <div id="stitch-cmd-results" class="max-h-80 overflow-y-auto p-2 flex flex-col gap-1"></div>
      </div>`;
    wrap.addEventListener("click", (e) => { if (e.target === wrap) closeCommandPalette(); });
    document.body.appendChild(wrap);
    document.getElementById("stitch-cmd-input").addEventListener("input", (e) => renderCmdResults(e.target.value));
  }

  function renderCmdResults(q) {
    const query = (q || "").trim().toLowerCase();
    const res = document.getElementById("stitch-cmd-results");
    if (!res) return;
    const items = [
      ...PAGE_ROUTES.map(r => ({ title: r.label, sub: r.labelAr, icon: r.icon, action: () => location.href = r.href })),
      { title: "Toggle Dark / Light Mode", sub: "Switch appearance instantly", icon: "contrast", action: () => { applyTheme(document.documentElement.classList.contains("dark") ? "light" : "dark"); closeCommandPalette(); } },
      ...window.KaboolStore.getOrders().map(o => ({ title: `Order ${o.id}`, sub: `${o.customer} • ${window.KaboolStore.formatPrice(o.total)}`, icon: "receipt_long", action: () => location.href = `orders.html?id=${encodeURIComponent(o.id)}` })),
      ...window.KaboolStore.getProducts().map(p => ({ title: p.name, sub: `${p.sku} • ${window.KaboolStore.formatPrice(p.price)}`, icon: "inventory_2", action: () => location.href = `products.html?q=${encodeURIComponent(p.sku)}` })),
    ].filter(it => !query || it.title.toLowerCase().includes(query) || it.sub.toLowerCase().includes(query)).slice(0, 12);

    res.innerHTML = items.map((it, idx) => `
      <button type="button" data-cmd-idx="${idx}" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-surface-container-high text-left transition-colors">
        <span class="material-symbols-outlined text-[19px] text-primary">${it.icon}</span>
        <div class="min-w-0 flex-1">
          <div class="text-sm font-medium text-on-surface truncate">${it.title}</div>
          <div class="text-xs text-on-surface-variant truncate">${it.sub}</div>
        </div>
      </button>`).join("") || `<div class="p-4 text-center text-sm text-on-surface-variant">No matches found</div>`;

    res.querySelectorAll("[data-cmd-idx]").forEach(btn => {
      btn.onclick = () => items[Number(btn.dataset.cmdIdx)].action();
    });
  }

  function openCommandPalette(initial) {
    ensureCommandPalette();
    const modal = document.getElementById("stitch-cmd-modal");
    const input = document.getElementById("stitch-cmd-input");
    modal.classList.remove("hidden");
    input.value = initial || "";
    renderCmdResults(input.value);
    setTimeout(() => input.focus(), 20);
  }
  function closeCommandPalette() {
    const modal = document.getElementById("stitch-cmd-modal");
    if (modal) modal.classList.add("hidden");
  }
  window.openCommandPalette = openCommandPalette;

  // Boot on DOMContentLoaded
  document.addEventListener("DOMContentLoaded", () => {
    wireNavigation();
    wireHeaderControls();
    applyTheme(localStorage.getItem("kabool_stitch_theme") || "dark");
    const savedLang = localStorage.getItem("kabool_stitch_lang");
    if (savedLang === "ar") applyLang("ar");
  });
})();
