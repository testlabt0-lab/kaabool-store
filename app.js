/* =========================================================
   KABOOL STORE — Shared Data, Theme, Cart & UI Core
   ========================================================= */

const KABOOL_PRODUCTS = [
  {
    id: 1,
    sku: "KB-AUD-101",
    image: "assets/products/headphones.jpg",
    title: "سماعات كعبول ستوديو برو ANC اللاسلكية",
    brand: "KABOOL AUDIO",
    category: "audio",
    categoryLabel: "الصوتيات",
    price: 199.99,
    oldPrice: 249.0,
    discount: 20,
    rating: 4.9,
    reviews: 184,
    sold: 312,
    stock: 48,
    badge: "الأكثر مبيعاً",
    badgeType: "emerald",
    colors: ["#111827", "#0f766e", "#cbd5e1"],
    specs: [
      ["حجم المشغّل", "40مم نيوديميوم"],
      ["الاستجابة الترددية", "20Hz – 40kHz"],
      ["الاتصال", "Bluetooth 5.4 / USB-C / 3.5mm"],
      ["عمر البطارية", "حتى 60 ساعة مع ANC"],
      ["الوزن", "252 جم"],
      ["مقاومة الماء", "IPX4"]
    ]
  },
  {
    id: 2,
    sku: "KB-LAP-204",
    image: "assets/products/laptop.jpg",
    title: "لابتوب UltraBook X15 للمبدعين",
    brand: "KABOOL PRO",
    category: "laptops",
    categoryLabel: "اللابتوبات",
    price: 1299.0,
    oldPrice: 1499.0,
    discount: 13,
    rating: 4.8,
    reviews: 92,
    sold: 64,
    stock: 19,
    badge: "جديد 2025",
    badgeType: "blue",
    colors: ["#1e293b", "#94a3b8"],
    specs: [
      ["المعالج", "Core Ultra 7 • 16-Core"],
      ["الذاكرة", "32GB LPDDR5X"],
      ["التخزين", "1TB NVMe PCIe 4.0"],
      ["الشاشة", "15.6\" OLED 2.8K • 120Hz"],
      ["البطارية", "حتى 18 ساعة"],
      ["الضمان", "سنتان رسمي"]
    ]
  },
  {
    id: 3,
    sku: "KB-WTC-088",
    image: "assets/products/smartwatch.jpg",
    title: "ساعة PulseFit الذكية ألترا",
    brand: "PULSEFIT",
    category: "wearables",
    categoryLabel: "الساعات الذكية",
    price: 249.0,
    oldPrice: 319.0,
    discount: 22,
    rating: 4.7,
    reviews: 215,
    sold: 148,
    stock: 6,
    badge: "مخزون منخفض",
    badgeType: "amber",
    colors: ["#0f172a", "#059669", "#f97316"],
    specs: [
      ["الشاشة", "1.96\" LTPO AMOLED"],
      ["مقاومة الماء", "10ATM / سباحة وغوص"],
      ["المستشعرات", "نبض، أكسجين، ECG، GPS"],
      ["عمر البطارية", "حتى 14 يوماً"],
      ["الإطار", "تيتانيوم من الدرجة 5"],
      ["الشحن", "شحن لاسلكي سريع"]
    ]
  },
  {
    id: 4,
    sku: "KB-AUD-312",
    image: "assets/products/earbuds.jpg",
    title: "سماعات NovaPods الجيل الثالث",
    brand: "NOVAPODS",
    category: "audio",
    categoryLabel: "الصوتيات",
    price: 129.5,
    oldPrice: 169.0,
    discount: 23,
    rating: 4.9,
    reviews: 340,
    sold: 412,
    stock: 112,
    badge: "عرض فلاش",
    badgeType: "emerald",
    colors: ["#f8fafc", "#0f172a"],
    specs: [
      ["عزل الضوضاء", "ANC هجين -40dB"],
      ["عمر البطارية", "36 ساعة مع العلبة"],
      ["الاتصال", "Bluetooth 5.4"],
      ["الشحن", "USB-C + MagSafe"],
      ["مقاومة الماء", "IPX5"],
      ["الضمان", "سنتان رسمي"]
    ]
  },
  {
    id: 5,
    sku: "KB-PWR-045",
    image: "assets/products/charger.jpg",
    title: "شاحن GaN سريع 140 واط ثلاثي المنافذ",
    brand: "VOLTCORE",
    category: "power",
    categoryLabel: "الشواحن والطاقة",
    price: 59.99,
    oldPrice: 79.0,
    discount: 24,
    rating: 4.8,
    reviews: 167,
    sold: 289,
    stock: 4,
    badge: "مخزون منخفض",
    badgeType: "amber",
    colors: ["#334155", "#f8fafc"],
    specs: [
      ["القدرة القصوى", "140W PD 3.1"],
      ["المنافذ", "2× USB-C + 1× USB-A"],
      ["التقنية", "GaN III عالية الكفاءة"],
      ["الحماية", "حرارة، جهد، تيار زائد"],
      ["الوزن", "195 جم"],
      ["القابس", "بريطاني/سعودي معتمد"]
    ]
  },
  {
    id: 6,
    sku: "KB-SMH-119",
    image: "assets/products/lightbar.jpg",
    title: "شريط إضاءة LED ذكي للمكتب والشاشات",
    brand: "NOVASMART",
    category: "smarthome",
    categoryLabel: "المنزل الذكي",
    price: 45.0,
    oldPrice: 59.0,
    discount: 24,
    rating: 4.6,
    reviews: 76,
    sold: 118,
    stock: 84,
    badge: "ذكي",
    badgeType: "purple",
    colors: ["#0f172a"],
    specs: [
      ["درجة اللون", "2700K – 6500K + RGB"],
      ["التحكم", "تطبيق ذكي + ريموت لاسلكي"],
      ["التوافق", "Alexa / Google / HomeKit"],
      ["التغذية", "USB-C"],
      ["العمر الافتراضي", "50,000 ساعة"],
      ["الطول", "51 سم"]
    ]
  },
  {
    id: 7,
    sku: "KB-ACC-502",
    image: "assets/products/keyboard.jpg",
    title: "كيبورد ميكانيكي RGB برو اللاسلكي",
    brand: "KABOOL GEAR",
    category: "accessories",
    categoryLabel: "الإكسسوارات",
    price: 159.0,
    oldPrice: 189.0,
    discount: 16,
    rating: 4.9,
    reviews: 141,
    sold: 95,
    stock: 0,
    badge: "نفذت الكمية",
    badgeType: "danger",
    colors: ["#0f172a", "#065f46"],
    specs: [
      ["المفاتيح", "Hot-Swap Tactile Brown"],
      ["الاتصال", "2.4GHz / Bluetooth / USB-C"],
      ["الإضاءة", "RGB لكل مفتاح"],
      ["البطارية", "4000mAh"],
      ["الهيكل", "ألمنيوم CNC"],
      ["الضمان", "سنتان رسمي"]
    ]
  },
  {
    id: 8,
    sku: "KB-ACC-210",
    image: "assets/products/hub.jpg",
    title: "موزع USB-C ألمنيوم 7 في 1 احترافي",
    brand: "KABOOL GEAR",
    category: "accessories",
    categoryLabel: "الإكسسوارات",
    price: 50.0,
    oldPrice: 65.0,
    discount: 23,
    rating: 4.7,
    reviews: 203,
    sold: 234,
    stock: 63,
    badge: "متوفر",
    badgeType: "emerald",
    colors: ["#334155", "#cbd5e1"],
    specs: [
      ["HDMI", "4K @ 60Hz"],
      ["نقل البيانات", "USB 3.2 Gen2 (10Gbps)"],
      ["الشحن الممرّر", "100W Power Delivery"],
      ["قارئ البطاقات", "SD & microSD UHS-II"],
      ["الهيكل", "ألمنيوم مؤكسد"],
      ["الكابل", "مضفر 20 سم"]
    ]
  }
];

const KABOOL_ICONS = {
  audio: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`,
  laptops: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/></svg>`,
  wearables: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9 6V3h6v3M9 18v3h6v-3"/></svg>`,
  power: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
  smarthome: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/></svg>`,
  accessories: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/></svg>`,
  cart: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`,
  sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`,
  moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`
};

// State (persisted safely in localStorage)
let activeCategory = "all";
let searchQuery = "";
let cart = [];
let wishlist = [];

try {
  cart = JSON.parse(localStorage.getItem("kabool_cart") || "[]");
  wishlist = JSON.parse(localStorage.getItem("kabool_wishlist") || "[]");
} catch (_) {
  cart = [];
  wishlist = [];
}

function formatPrice(num) {
  return "$" + Number(num).toFixed(2);
}

// Exact official geometric K monogram SVG (adaptive for Light & Dark modes)
const KAABOOL_K_MARK = `<svg class="k-mark" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M16 14L28 4H34V82L20 96H16V14Z" fill="var(--logo-primary)"/>
  <path d="M40 46L76 4H96L40 68V46Z" fill="var(--logo-primary)"/>
  <path d="M54 64L68 48L96 96H74L54 64Z" fill="var(--logo-accent)"/>
</svg>`;

// Theme Manager (default to crisp gallery Light Mode matching the official white logo)
function getSavedTheme() {
  return localStorage.getItem("kaabool_theme") || "light";
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("kaabool_theme", theme);
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.innerHTML = theme === "dark" ? KABOOL_ICONS.sun : KABOOL_ICONS.moon;
    btn.setAttribute("title", theme === "dark" ? "الوضع الفاتح" : "الوضع الداكن");
  });
}

window.toggleTheme = function () {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(current === "dark" ? "light" : "dark");
};

// Toast notification
function showToast(msg) {
  let toast = document.getElementById("kaboolToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "kaboolToast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// Cart actions
function saveCart() {
  localStorage.setItem("kabool_cart", JSON.stringify(cart));
  updateCartUI();
}

window.addToCart = function (id, qty = 1) {
  const prod = KABOOL_PRODUCTS.find((p) => p.id === id);
  if (!prod) return;
  if (prod.stock === 0) {
    showToast("عذراً، هذا المنتج غير متوفر حالياً");
    return;
  }
  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty = (existing.qty || 1) + qty;
  } else {
    cart.push({ id: prod.id, title: prod.title, sku: prod.sku, price: prod.price, image: prod.image, category: prod.category, qty });
  }
  saveCart();
  showToast(`تمت إضافة "${prod.title}" إلى السلة`);
};

window.updateCartQty = function (id, delta) {
  const idx = cart.findIndex((c) => c.id === id);
  if (idx === -1) return;
  cart[idx].qty = (cart[idx].qty || 1) + delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCart();
};

window.removeFromCart = function (id) {
  cart = cart.filter((c) => c.id !== id);
  saveCart();
};

window.toggleWishlist = function (id) {
  const idx = wishlist.indexOf(id);
  if (idx === -1) {
    wishlist.push(id);
    showToast("تمت الإضافة إلى المفضلة");
  } else {
    wishlist.splice(idx, 1);
    showToast("تمت الإزالة من المفضلة");
  }
  localStorage.setItem("kabool_wishlist", JSON.stringify(wishlist));
  document.querySelectorAll(`[data-wish="${id}"]`).forEach((el) => {
    el.classList.toggle("active", wishlist.includes(id));
  });
};

function getCartCount() {
  return cart.reduce((s, i) => s + (i.qty || 1), 0);
}

function getCartSubtotal() {
  return cart.reduce((s, i) => s + i.price * (i.qty || 1), 0);
}

function updateCartUI() {
  document.querySelectorAll("#cartCount, [data-cart-count]").forEach((el) => {
    el.textContent = getCartCount();
  });

  const cartItemsEl = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");
  if (cartTotalEl) cartTotalEl.textContent = formatPrice(getCartSubtotal());
  if (!cartItemsEl) return;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty-cart">سلة التسوق فارغة حالياً.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item) => {
        const prod = KABOOL_PRODUCTS.find((p) => p.id === item.id);
        const img = item.image || (prod && prod.image) || "assets/products/headphones.jpg";
        return `
      <div class="cart-item">
        <img src="${img}" alt="${item.title}" class="cart-thumb" />
        <div style="flex:1; min-width:0;">
          <div class="cart-item-title">${item.title}</div>
          <div class="cart-item-price tabular">${formatPrice(item.price * (item.qty || 1))}</div>
        </div>
        <div style="display:flex; align-items:center; gap:6px;">
          <div class="qty-control">
            <button class="qty-btn" onclick="updateCartQty(${item.id}, 1)">+</button>
            <span class="tabular" style="font-size:0.82rem; font-weight:700;">${item.qty || 1}</span>
            <button class="qty-btn" onclick="updateCartQty(${item.id}, -1)">-</button>
          </div>
          <button class="icon-btn" style="width:30px;height:30px;border-radius:8px;color:var(--danger);" onclick="removeFromCart(${item.id})" title="حذف">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
      </div>`;
      }
    )
    .join("");
}

function renderProductCardHTML(p) {
  const isWish = wishlist.includes(p.id);
  const badgeTone = p.stock === 0 ? "danger" : p.stock <= 10 ? "amber" : "";
  return `
    <article class="product-card">
      <div class="product-thumb">
        ${p.badge ? `<span class="product-badge-top ${badgeTone}">${p.badge}</span>` : ""}
        <button class="product-wish-btn ${isWish ? "active" : ""}" data-wish="${p.id}" onclick="toggleWishlist(${p.id})" aria-label="المفضلة">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="${isWish ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
        <a href="product.html?id=${p.id}" style="display:block;width:100%;height:100%;">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
        </a>
      </div>
      <div class="product-body">
        <div class="product-meta">
          <span>${p.categoryLabel}</span>
          <span class="tabular" dir="ltr">${p.sku}</span>
        </div>
        <a href="product.html?id=${p.id}" class="product-title">${p.title}</a>
        <div class="product-foot">
          <div class="tabular">
            <span class="price-now">${formatPrice(p.price)}</span>
            ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ""}
          </div>
          <button class="btn ${p.stock === 0 ? "btn-outline" : "btn-primary"} btn-sm" onclick="addToCart(${p.id})" ${p.stock === 0 ? "disabled" : ""}>
            ${p.stock === 0 ? "نفذت" : "أضف"}
          </button>
        </div>
      </div>
    </article>`;
}

// Cart drawer wiring
function initShell() {
  // Inject official geometric K monogram into every [data-k-mark] slot
  document.querySelectorAll("[data-k-mark]").forEach((el) => {
    el.outerHTML = KAABOOL_K_MARK;
  });

  applyTheme(getSavedTheme());
  updateCartUI();

  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", window.toggleTheme);
  });

  const cartToggle = document.getElementById("cartToggle");
  const closeCart = document.getElementById("closeCart");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartOverlay = document.getElementById("cartOverlay");
  const checkoutBtn = document.getElementById("checkoutBtn");

  if (cartToggle && cartDrawer && cartOverlay) {
    cartToggle.addEventListener("click", () => {
      cartDrawer.classList.add("open");
      cartOverlay.classList.add("open");
    });
    const close = () => {
      cartDrawer.classList.remove("open");
      cartOverlay.classList.remove("open");
    };
    if (closeCart) closeCart.addEventListener("click", close);
    cartOverlay.addEventListener("click", close);
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      window.location.href = "checkout.html";
    });
  }

  // Flash countdown timer
  const cd = document.getElementById("flashCountdown");
  if (cd) {
    let totalSec = 4 * 3600 + 28 * 60 + 19;
    const tick = () => {
      const h = String(Math.floor(totalSec / 3600)).padStart(2, "0");
      const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
      const s = String(totalSec % 60).padStart(2, "0");
      cd.textContent = `${h}س : ${m}د : ${s}ث`;
      if (totalSec > 0) totalSec--;
    };
    tick();
    setInterval(tick, 1000);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initShell();
  syncProductsFromSaleor();
});

// =========================================================
// SALEOR GRAPHQL API CLIENT (with automatic demo fallback)
// =========================================================
window.KAABOOL_API_CONFIG = {
  get url() {
    return localStorage.getItem("kaabool_api_url") || "http://localhost:8001/graphql/";
  },
  set url(val) {
    localStorage.setItem("kaabool_api_url", val.trim());
  },
  get channel() {
    return localStorage.getItem("kaabool_channel") || "default-channel";
  },
  set channel(val) {
    localStorage.setItem("kaabool_channel", val.trim());
  }
};
window.KAABOOL_DATA_SOURCE = "demo";

const SALEOR_PRODUCTS_QUERY = `
  query KaaboolProducts($channel: String!) {
    products(first: 12, channel: $channel) {
      edges {
        node {
          id
          name
          slug
          category { name slug }
          thumbnail(size: 512) { url }
          pricing {
            priceRange {
              start { gross { amount currency } }
            }
          }
          variants {
            sku
            quantityAvailable
          }
        }
      }
    }
  }
`;

async function syncProductsFromSaleor() {
  // Skip localhost auto-probe on public HTTPS hosts unless user explicitly configured a remote API URL
  const configured = localStorage.getItem("kaabool_api_url");
  const isRemoteHost = location.protocol === "https:" && !location.hostname.includes("localhost");
  if (isRemoteHost && !configured) return;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2500);
  try {
    const res = await fetch(window.KAABOOL_API_CONFIG.url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: SALEOR_PRODUCTS_QUERY,
        variables: { channel: window.KAABOOL_API_CONFIG.channel }
      }),
      signal: controller.signal
    });
    if (!res.ok) return;
    const json = await res.json();
    const edges = json?.data?.products?.edges;
    if (!Array.isArray(edges) || edges.length === 0) return;

    const mapped = edges.map(({ node }, i) => {
      const v0 = node.variants?.[0] || {};
      const amount = node.pricing?.priceRange?.start?.gross?.amount ?? 0;
      const qty = typeof v0.quantityAvailable === "number" ? v0.quantityAvailable : 20;
      const catSlug = (node.category?.slug || "accessories").toLowerCase();
      return {
        id: i + 100,
        saleorId: node.id,
        sku: v0.sku || `KB-${i + 1}`,
        title: node.name,
        brand: "KAABOOL",
        category: ["audio", "laptops", "wearables", "power", "smarthome"].includes(catSlug) ? catSlug : "accessories",
        categoryLabel: node.category?.name || "إلكترونيات",
        image: node.thumbnail?.url || KABOOL_PRODUCTS[i % KABOOL_PRODUCTS.length].image,
        price: Number(amount),
        oldPrice: null,
        discount: 0,
        rating: 4.8,
        reviews: 0,
        sold: 0,
        stock: qty,
        badge: qty === 0 ? "نفذت الكمية" : qty <= 5 ? "مخزون منخفض" : "متوفر",
        badgeType: qty === 0 ? "danger" : qty <= 5 ? "amber" : "emerald",
        colors: ["#091822", "#007f56"],
        specs: [["رمز المنتج", v0.sku || "-"], ["المصدر", "Saleor GraphQL API"]]
      };
    });

    KABOOL_PRODUCTS.length = 0;
    KABOOL_PRODUCTS.push(...mapped);
    window.KAABOOL_DATA_SOURCE = "saleor";
    window.dispatchEvent(new CustomEvent("kaabool:products-updated", { detail: { count: mapped.length, source: "saleor" } }));
  } catch (_) {
    // Silent fallback to built-in demo catalog when Saleor is offline
    window.KAABOOL_DATA_SOURCE = "demo";
  } finally {
    clearTimeout(timer);
  }
}

window.testSaleorConnection = async function (url, channel) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: `{ shop { name } }` }),
      signal: controller.signal
    });
    if (!res.ok) return { ok: false, message: `HTTP ${res.status}` };
    const json = await res.json();
    if (json?.data?.shop?.name) {
      return { ok: true, message: `متصل بنجاح: ${json.data.shop.name}` };
    }
    return { ok: false, message: "استجابة غير متوقعة من الخادم" };
  } catch (err) {
    return { ok: false, message: "تعذّر الاتصال — يعمل الآن بالبيانات التجريبية (Demo)" };
  } finally {
    clearTimeout(timer);
  }
};
