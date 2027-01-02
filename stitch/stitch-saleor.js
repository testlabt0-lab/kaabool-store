/* =========================================================
   KABOOL STITCH — Saleor 3.23 GraphQL API & JWT Auth Client
   Security-by-default:
   - Tokens stored strictly in sessionStorage (never logged or hardcoded)
   - Fails closed on invalid credentials / auth errors
   - Validates endpoint protocol (http/https only)
   - Never overwrites localStorage Demo Mode data when offline
   ========================================================= */

(function () {
  const KEYS = {
    url: "kaabool_api_url",
    channel: "kaabool_channel",
    token: "kaabool_saleor_token",
    refresh: "kaabool_saleor_refresh",
    user: "kaabool_saleor_user",
  };

  const DEFAULT_URL = "http://localhost:8001/graphql/";
  const DEFAULT_CHANNEL = "default-channel";

  const GQL_TOKEN_CREATE = `
    mutation TokenCreate($email: String!, $password: String!) {
      tokenCreate(email: $email, password: $password) {
        token
        refreshToken
        user { email firstName lastName isStaff }
        errors { field message code }
      }
    }
  `;

  const GQL_TOKEN_REFRESH = `
    mutation TokenRefresh($refreshToken: String!) {
      tokenRefresh(refreshToken: $refreshToken) {
        token
        errors { field message code }
      }
    }
  `;

  const GQL_ME = `{ me { email firstName lastName isStaff } }`;
  const GQL_SHOP = `{ shop { name defaultCurrency } }`;

  const GQL_PRODUCTS = `
    query StitchProducts($channel: String!) {
      products(first: 24, channel: $channel) {
        edges {
          node {
            id
            name
            category { name }
            thumbnail(size: 512) { url }
            pricing { priceRange { start { gross { amount currency } } } }
            variants { id sku quantityAvailable }
          }
        }
      }
    }
  `;

  const GQL_ORDERS = `
    query StitchOrders {
      orders(first: 20) {
        edges {
          node {
            id
            number
            userEmail
            status
            statusDisplay
            created
            total { gross { amount currency } }
            billingAddress { firstName lastName city country { country } phone }
            lines { productName quantity totalPrice { gross { amount } } }
          }
        }
      }
    }
  `;

  const GQL_CUSTOMERS = `
    query StitchCustomers {
      customers(first: 20) {
        edges {
          node {
            id
            email
            firstName
            lastName
            dateJoined
            defaultBillingAddress { city country { country } phone }
            orders { totalCount }
          }
        }
      }
    }
  `;

  let currentMode = "demo"; // "demo" | "live"
  let liveStore = { products: null, orders: null, customers: null, shopName: null };
  let isSyncing = false;

  function isValidEndpoint(url) {
    try {
      const parsed = new URL(url);
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch (_) {
      return false;
    }
  }

  function getUrl() {
    const raw = (localStorage.getItem(KEYS.url) || DEFAULT_URL).trim();
    return isValidEndpoint(raw) ? raw : DEFAULT_URL;
  }

  function getChannel() {
    return (localStorage.getItem(KEYS.channel) || DEFAULT_CHANNEL).trim() || DEFAULT_CHANNEL;
  }

  function getToken() {
    try { return sessionStorage.getItem(KEYS.token) || ""; } catch (_) { return ""; }
  }

  function getRefreshToken() {
    try { return sessionStorage.getItem(KEYS.refresh) || ""; } catch (_) { return ""; }
  }

  function getUser() {
    try {
      const raw = sessionStorage.getItem(KEYS.user);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function setSession(token, refreshToken, user) {
    try {
      if (token) sessionStorage.setItem(KEYS.token, token);
      if (refreshToken) sessionStorage.setItem(KEYS.refresh, refreshToken);
      if (user) sessionStorage.setItem(KEYS.user, JSON.stringify(user));
    } catch (_) {}
  }

  function clearSession() {
    try {
      sessionStorage.removeItem(KEYS.token);
      sessionStorage.removeItem(KEYS.refresh);
      sessionStorage.removeItem(KEYS.user);
    } catch (_) {}
    currentMode = "demo";
    liveStore = { products: null, orders: null, customers: null, shopName: null };
  }

  async function graphql(query, variables = {}, opts = {}) {
    const url = opts.url || getUrl();
    if (!isValidEndpoint(url)) {
      return { ok: false, networkError: true, errors: [{ message: "Invalid endpoint URL (must start with http:// or https://)" }] };
    }
    const headers = { "Content-Type": "application/json" };
    const token = opts.skipAuth ? "" : getToken();
    if (token) headers.Authorization = `Bearer ${token}`;

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), opts.timeoutMs || 4500);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers,
        body: JSON.stringify({ query, variables }),
        signal: ctrl.signal,
      });
      if (!res.ok) return { ok: false, status: res.status, errors: [{ message: `HTTP ${res.status}` }] };
      const json = await res.json();
      if (Array.isArray(json.errors) && json.errors.length > 0) {
        const expired = json.errors.some(e => e?.extensions?.exception?.code === "ExpiredSignatureError" || /expired/i.test(e.message || ""));
        if (expired && !opts._retried && !opts.skipAuth && getRefreshToken()) {
          const refreshed = await refreshAccessToken();
          if (refreshed) return graphql(query, variables, { ...opts, _retried: true });
          clearSession();
          updateChrome();
        }
        return { ok: false, data: json.data, errors: json.errors };
      }
      return { ok: true, data: json.data };
    } catch (err) {
      return { ok: false, networkError: true, errors: [{ message: err?.name === "AbortError" ? "Connection timed out" : "Server unreachable" }] };
    } finally {
      clearTimeout(timer);
    }
  }

  async function refreshAccessToken() {
    const refreshToken = getRefreshToken();
    if (!refreshToken) return false;
    const res = await graphql(GQL_TOKEN_REFRESH, { refreshToken }, { skipAuth: true, timeoutMs: 4000 });
    const nextToken = res?.data?.tokenRefresh?.token;
    const errs = res?.data?.tokenRefresh?.errors || [];
    if (res.ok && nextToken && errs.length === 0) {
      setSession(nextToken, refreshToken, getUser());
      return true;
    }
    return false;
  }

  function mapProductStatus(qty) {
    return typeof qty === "number" ? qty : 0;
  }

  function mapProducts(edges) {
    const fallbacks = [
      "../assets/products/headphones.jpg",
      "../assets/products/laptop.jpg",
      "../assets/products/smartwatch.jpg",
      "../assets/products/earbuds.jpg",
      "../assets/products/charger.jpg",
      "../assets/products/lightbar.jpg",
      "../assets/products/keyboard.jpg",
      "../assets/products/hub.jpg",
    ];
    return edges.map(({ node }, i) => {
      const v0 = node.variants?.[0] || {};
      const stock = mapProductStatus(v0.quantityAvailable);
      return {
        id: 1000 + i,
        saleorId: node.id,
        variantId: v0.id || null,
        sku: v0.sku || `SLR-${i + 1}`,
        name: node.name || "Untitled Product",
        category: node.category?.name || "Electronics",
        price: Number(node.pricing?.priceRange?.start?.gross?.amount ?? 0),
        oldPrice: null,
        rating: 4.8,
        reviews: 0,
        stock,
        active: stock > 0,
        img: node.thumbnail?.url || fallbacks[i % fallbacks.length],
        source: "saleor",
      };
    });
  }

  function mapOrderStatus(raw) {
    const map = {
      FULFILLED: "Delivered",
      PARTIALLY_FULFILLED: "Shipped",
      UNFULFILLED: "Processing",
      UNCONFIRMED: "Pending",
      DRAFT: "Pending",
      CANCELED: "Cancelled",
      RETURNED: "Cancelled",
    };
    return map[raw] || "Processing";
  }

  function mapOrders(edges) {
    return edges.map(({ node }) => {
      const b = node.billingAddress || {};
      const fullName = `${b.firstName || ""} ${b.lastName || ""}`.trim() || (node.userEmail ? node.userEmail.split("@")[0] : "Customer");
      const initials = fullName.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase() || "CU";
      const lines = Array.isArray(node.lines) ? node.lines : [];
      const dateStr = node.created ? new Date(node.created).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }) : "—";
      const st = mapOrderStatus(node.status);
      return {
        id: `#ORD-${node.number || node.id}`,
        saleorId: node.id,
        customer: fullName,
        initials,
        tone: st === "Delivered" ? "primary" : st === "Cancelled" ? "error" : st === "Pending" ? "tertiary" : "secondary",
        email: node.userEmail || "—",
        phone: b.phone || "—",
        city: [b.city, b.country?.country].filter(Boolean).join(", ") || "—",
        itemsText: lines.length ? `${lines.length} item${lines.length > 1 ? "s" : ""} (${lines[0].productName})` : "—",
        payment: "Saleor Checkout",
        total: Number(node.total?.gross?.amount ?? 0),
        status: st,
        date: dateStr,
        items: lines.map(l => ({ name: l.productName, qty: l.quantity, price: Number(l.totalPrice?.gross?.amount ?? 0), icon: "inventory_2" })),
        timeline: [
          ["Order Placed", dateStr, true],
          ["Payment Confirmed", st === "Pending" ? "Pending" : "Confirmed", st !== "Pending" && st !== "Cancelled"],
          ["Packed & Dispatched", st === "Shipped" || st === "Delivered" ? "Dispatched" : "Pending", st === "Shipped" || st === "Delivered"],
          ["Delivered", st === "Delivered" ? dateStr : "Pending", st === "Delivered"],
        ],
        source: "saleor",
      };
    });
  }

  function mapCustomers(edges) {
    return edges.map(({ node }) => {
      const name = `${node.firstName || ""} ${node.lastName || ""}`.trim() || (node.email ? node.email.split("@")[0] : "Customer");
      const initials = name.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase() || "CU";
      const ordCount = Number(node.orders?.totalCount ?? 0);
      const seg = ordCount >= 10 ? "VIP" : ordCount >= 2 ? "Returning" : "New";
      const cls = seg === "VIP" ? "bg-secondary/15 text-secondary" : seg === "Returning" ? "bg-primary/15 text-primary" : "bg-tertiary/15 text-tertiary";
      const b = node.defaultBillingAddress || {};
      return {
        name,
        initials,
        email: node.email || "—",
        phone: b.phone || "—",
        city: [b.city, b.country?.country].filter(Boolean).join(", ") || "—",
        seg,
        cls,
        orders: ordCount,
        spent: 0,
        pts: ordCount * 100,
        last: node.dateJoined ? new Date(node.dateJoined).toLocaleDateString("en-US", { month: "short", day: "2-digit" }) : "—",
        source: "saleor",
      };
    });
  }

  async function testConnection(url, channel) {
    const targetUrl = (url || getUrl()).trim();
    if (!isValidEndpoint(targetUrl)) {
      return { ok: false, message: "Invalid URL — must start with http:// or https://" };
    }
    const res = await graphql(GQL_SHOP, {}, { url: targetUrl, skipAuth: true, timeoutMs: 3500 });
    if (res.ok && res.data?.shop?.name) {
      liveStore.shopName = res.data.shop.name;
      return { ok: true, shopName: res.data.shop.name, message: `Connected: ${res.data.shop.name}` };
    }
    return { ok: false, message: res.errors?.[0]?.message || "Offline — Demo Mode" };
  }

  async function login(email, password, endpoint, channel) {
    const url = (endpoint || getUrl()).trim();
    if (!isValidEndpoint(url)) {
      return { ok: false, message: "Endpoint URL must start with http:// or https://" };
    }
    if (!email || !password) {
      return { ok: false, message: "Email and password are required." };
    }
    localStorage.setItem(KEYS.url, url);
    if (channel) localStorage.setItem(KEYS.channel, channel.trim());

    const res = await graphql(GQL_TOKEN_CREATE, { email, password }, { url, skipAuth: true, timeoutMs: 6500 });
    if (!res.ok) {
      return { ok: false, message: res.errors?.[0]?.message || "Could not reach Saleor server." };
    }
    const payload = res.data?.tokenCreate;
    if (!payload) return { ok: false, message: "Unexpected response from Saleor." };
    if (Array.isArray(payload.errors) && payload.errors.length > 0) {
      return { ok: false, message: payload.errors[0].message || "Invalid email or password." };
    }
    if (!payload.token) return { ok: false, message: "Authentication failed — no token issued." };

    setSession(payload.token, payload.refreshToken, payload.user);
    currentMode = "live";
    await syncAll();
    return { ok: true, user: payload.user };
  }

  function logout() {
    clearSession();
    updateChrome();
    window.dispatchEvent(new CustomEvent("kaabool:auth-changed", { detail: { mode: "demo", user: null } }));
    window.dispatchEvent(new CustomEvent("kaabool:saleor-synced", { detail: { mode: "demo" } }));
    window.showToast?.(isAr() ? "تم تسجيل الخروج — يعمل الآن بالوضع التجريبي" : "Signed out — switched to Demo Mode");
  }

  async function syncAll() {
    if (isSyncing) return { ok: false, busy: true };
    isSyncing = true;
    try {
      const ch = getChannel();
      const jobs = [
        graphql(GQL_SHOP, {}, { skipAuth: true, timeoutMs: 3000 }),
        graphql(GQL_PRODUCTS, { channel: ch }, { timeoutMs: 4000 }),
      ];
      if (getToken()) {
        jobs.push(graphql(GQL_ORDERS, {}, { timeoutMs: 4500 }));
        jobs.push(graphql(GQL_CUSTOMERS, {}, { timeoutMs: 4500 }));
      }
      const results = await Promise.all(jobs);
      const [shopRes, prodRes, ordRes, custRes] = results;

      let connected = false;
      if (shopRes?.ok && shopRes.data?.shop?.name) {
        liveStore.shopName = shopRes.data.shop.name;
        connected = true;
      }
      if (prodRes?.ok && Array.isArray(prodRes.data?.products?.edges) && prodRes.data.products.edges.length > 0) {
        liveStore.products = mapProducts(prodRes.data.products.edges);
        connected = true;
      }
      if (ordRes?.ok && Array.isArray(ordRes.data?.orders?.edges) && ordRes.data.orders.edges.length > 0) {
        liveStore.orders = mapOrders(ordRes.data.orders.edges);
        connected = true;
      }
      if (custRes?.ok && Array.isArray(custRes.data?.customers?.edges) && custRes.data.customers.edges.length > 0) {
        liveStore.customers = mapCustomers(custRes.data.customers.edges);
        connected = true;
      }

      currentMode = connected ? "live" : "demo";
      updateChrome();
      window.dispatchEvent(new CustomEvent("kaabool:saleor-synced", {
        detail: {
          mode: currentMode,
          products: liveStore.products?.length || 0,
          orders: liveStore.orders?.length || 0,
          customers: liveStore.customers?.length || 0,
        }
      }));
      return { ok: connected, mode: currentMode, shopName: liveStore.shopName };
    } finally {
      isSyncing = false;
    }
  }

  function isAr() {
    return (localStorage.getItem("kabool_stitch_lang") || "en") === "ar";
  }

  function updateChrome() {
    const user = getUser();
    const isLive = currentMode === "live";
    const esc = window.KaboolStore?.esc || (s => String(s ?? ""));

    // Header pill
    const pill = document.getElementById("saleor-status-pill");
    if (pill) {
      if (isLive && user) {
        pill.className = "hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/15 border border-primary/40 text-primary text-xs font-semibold hover:bg-primary/20 transition-colors cursor-pointer shrink-0";
        pill.innerHTML = `<span class="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span><span>${isAr() ? "متصل بـ Saleor" : "Saleor Live"}</span>`;
      } else if (isLive) {
        pill.className = "hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/15 border border-primary/35 text-primary text-xs font-semibold hover:bg-primary/20 transition-colors cursor-pointer shrink-0";
        pill.innerHTML = `<span class="w-2 h-2 rounded-full bg-primary-container"></span><span>${isAr() ? "متصل · تسجيل الدخول" : "Live · Sign In"}</span>`;
      } else {
        pill.className = "hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container border border-outline-variant text-on-surface-variant text-xs font-medium hover:border-primary hover:text-primary transition-colors cursor-pointer shrink-0";
        pill.innerHTML = `<span class="w-2 h-2 rounded-full bg-amber-400"></span><span>${isAr() ? "تجريبي · دخول Saleor" : "Demo · Sign In"}</span>`;
      }
    }

    // Sidebar user card (bottom of #sidebar)
    const userCard = document.querySelector("#sidebar .border-t > div:last-child");
    if (userCard) {
      userCard.style.cursor = "pointer";
      userCard.onclick = () => (getToken() ? openAccountModal() : openAuthModal());
      const avatar = userCard.querySelector("div.rounded-full");
      const lines = userCard.querySelectorAll("span.truncate");
      if (user) {
        const displayName = `${user.firstName || ""} ${user.lastName || ""}`.trim() || user.email.split("@")[0];
        if (avatar) avatar.textContent = displayName.charAt(0).toUpperCase();
        if (lines[0]) lines[0].textContent = displayName;
        if (lines[1]) lines[1].textContent = user.isStaff ? "Saleor Staff" : esc(user.email);
      } else {
        if (avatar && !avatar.querySelector("span.material-symbols-outlined")) avatar.textContent = "A";
        if (lines[0]) lines[0].textContent = "Admin";
        if (lines[1]) lines[1].textContent = isAr() ? "مدير عام · تجريبي" : "Super Admin";
      }
    }
  }

  function injectHeaderPill() {
    if (document.getElementById("saleor-status-pill")) return;
    const rightBar = document.querySelector("header > div > div:last-child, header > div:last-child");
    if (!rightBar) return;
    const btn = document.createElement("button");
    btn.id = "saleor-status-pill";
    btn.type = "button";
    btn.onclick = () => (getToken() ? openAccountModal() : openAuthModal());
    rightBar.prepend(btn);
    updateChrome();
  }

  function openAuthModal() {
    const existing = document.getElementById("saleor-auth-modal");
    if (existing) existing.remove();
    const esc = window.KaboolStore?.esc || (s => String(s ?? ""));
    const ar = isAr();

    const modal = document.createElement("div");
    modal.id = "saleor-auth-modal";
    modal.className = "stitch-modal-backdrop";
    modal.innerHTML = `
      <form id="saleor-auth-form" class="w-full max-w-md rounded-2xl bg-surface-container border border-outline-variant p-6 flex flex-col gap-4 shadow-2xl">
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-primary-container/15 border border-primary/35 flex items-center justify-center shrink-0">
              <svg class="stitch-k-mark" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M16 14L28 4H34V82L20 96H16V14Z" fill="var(--logo-primary)"/>
                <path d="M40 46L76 4H96L40 68V46Z" fill="var(--logo-primary)"/>
                <path d="M54 64L68 48L96 96H74L54 64Z" fill="var(--logo-accent)"/>
              </svg>
            </div>
            <div>
              <h3 class="font-headline-sm text-on-surface">${ar ? "تسجيل الدخول إلى Saleor 3.23" : "Sign In to Saleor 3.23"}</h3>
              <p class="text-xs text-on-surface-variant">${ar ? "تُحفظ الجلسة مؤقتًا داخل sessionStorage فقط" : "JWT session stored securely in sessionStorage only"}</p>
            </div>
          </div>
          <button type="button" id="slr-close" class="text-on-surface-variant hover:text-on-surface"><span class="material-symbols-outlined">close</span></button>
        </div>

        <div id="slr-error" class="hidden rounded-xl border border-error/40 bg-error/10 px-3 py-2 text-xs text-error"></div>

        <label class="flex flex-col gap-1 text-xs text-on-surface-variant">${ar ? "رابط GraphQL API" : "GraphQL Endpoint"}
          <input id="slr-url" dir="ltr" required value="${esc(getUrl())}" placeholder="https://api.example.com/graphql/" class="rounded-xl bg-surface-container-low border border-outline-variant px-3 py-2 text-sm text-on-surface"/>
        </label>
        <label class="flex flex-col gap-1 text-xs text-on-surface-variant">${ar ? "القناة (Channel)" : "Channel"}
          <input id="slr-channel" dir="ltr" required value="${esc(getChannel())}" placeholder="default-channel" class="rounded-xl bg-surface-container-low border border-outline-variant px-3 py-2 text-sm text-on-surface"/>
        </label>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label class="flex flex-col gap-1 text-xs text-on-surface-variant">${ar ? "البريد الإلكتروني" : "Staff Email"}
            <input id="slr-email" type="email" dir="ltr" required autocomplete="username" placeholder="admin@example.com" class="rounded-xl bg-surface-container-low border border-outline-variant px-3 py-2 text-sm text-on-surface"/>
          </label>
          <label class="flex flex-col gap-1 text-xs text-on-surface-variant">${ar ? "كلمة المرور" : "Password"}
            <input id="slr-pass" type="password" dir="ltr" required autocomplete="current-password" placeholder="••••••••" class="rounded-xl bg-surface-container-low border border-outline-variant px-3 py-2 text-sm text-on-surface"/>
          </label>
        </div>

        <div class="flex flex-col gap-2 pt-1">
          <button id="slr-submit" type="submit" class="py-2.5 rounded-xl bg-primary-container text-on-primary-fixed font-semibold text-sm emerald-glow hover:bg-primary transition-colors">
            ${ar ? "تسجيل الدخول والمزامنة" : "Sign In & Sync"}
          </button>
          <button type="button" id="slr-demo" class="py-2 rounded-xl bg-surface-container-high border border-outline-variant text-xs font-medium text-on-surface-variant hover:text-on-surface">
            ${ar ? "المتابعة في الوضع التجريبي (Demo Mode)" : "Continue in Demo Mode"}
          </button>
        </div>
      </form>`;

    document.body.appendChild(modal);
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
    document.getElementById("slr-close").onclick = () => modal.remove();
    document.getElementById("slr-demo").onclick = () => modal.remove();

    document.getElementById("saleor-auth-form").onsubmit = async (e) => {
      e.preventDefault();
      const errBox = document.getElementById("slr-error");
      const btn = document.getElementById("slr-submit");
      errBox.classList.add("hidden");
      btn.disabled = true;
      btn.textContent = ar ? "جاري الاتصال..." : "Authenticating...";
      const result = await login(
        document.getElementById("slr-email").value.trim(),
        document.getElementById("slr-pass").value,
        document.getElementById("slr-url").value.trim(),
        document.getElementById("slr-channel").value.trim()
      );
      btn.disabled = false;
      btn.textContent = ar ? "تسجيل الدخول والمزامنة" : "Sign In & Sync";
      if (!result.ok) {
        errBox.textContent = result.message;
        errBox.classList.remove("hidden");
        return;
      }
      modal.remove();
      window.dispatchEvent(new CustomEvent("kaabool:auth-changed", { detail: { mode: "live", user: result.user } }));
      window.showToast?.(ar ? "تم تسجيل الدخول ومزامنة Saleor!" : "Signed in to Saleor & synced!");
    };
  }

  function openAccountModal() {
    const existing = document.getElementById("saleor-acct-modal");
    if (existing) existing.remove();
    const esc = window.KaboolStore?.esc || (s => String(s ?? ""));
    const user = getUser() || { email: "—", isStaff: false };
    const ar = isAr();

    const modal = document.createElement("div");
    modal.id = "saleor-acct-modal";
    modal.className = "stitch-modal-backdrop";
    modal.innerHTML = `
      <div class="w-full max-w-sm rounded-2xl bg-surface-container border border-outline-variant p-6 flex flex-col gap-4 shadow-2xl">
        <div class="flex justify-between items-center">
          <h3 class="font-headline-sm text-on-surface">${ar ? "حساب Saleor المتصل" : "Connected Saleor Account"}</h3>
          <button type="button" id="acct-close" class="text-on-surface-variant hover:text-on-surface"><span class="material-symbols-outlined">close</span></button>
        </div>
        <div class="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/60 text-xs flex flex-col gap-1">
          <strong class="text-sm text-on-surface">${esc(`${user.firstName || ""} ${user.lastName || ""}`.trim() || user.email)}</strong>
          <span class="text-on-surface-variant" dir="ltr">${esc(user.email)}</span>
          <span class="text-primary mt-1">${liveStore.shopName ? esc(liveStore.shopName) : esc(getUrl())}</span>
        </div>
        <div class="grid grid-cols-2 gap-2.5">
          <button id="acct-sync" class="py-2 rounded-xl bg-primary-container text-on-primary-fixed text-xs font-semibold hover:bg-primary">${ar ? "مزامنة الآن" : "Sync Now"}</button>
          <a href="settings.html" class="py-2 rounded-xl bg-surface-container-high border border-outline-variant text-xs font-medium text-center hover:border-primary">${ar ? "الإعدادات" : "Settings"}</a>
        </div>
        <button id="acct-logout" class="py-2 rounded-xl bg-error/15 border border-error/30 text-error text-xs font-semibold hover:bg-error/25">${ar ? "تسجيل الخروج" : "Sign Out"}</button>
      </div>`;
    document.body.appendChild(modal);
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
    document.getElementById("acct-close").onclick = () => modal.remove();
    document.getElementById("acct-sync").onclick = async () => {
      const r = await syncAll();
      window.showToast?.(r.ok ? (ar ? "تمت المزامنة بنجاح" : "Synced with Saleor") : (ar ? "تعذرت المزامنة" : "Sync failed — keeping cached data"));
      modal.remove();
    };
    document.getElementById("acct-logout").onclick = () => {
      modal.remove();
      logout();
    };
  }

  window.SaleorClient = {
    getUrl,
    getChannel,
    isValidEndpoint,
    getToken,
    getUser,
    isAuthenticated: () => Boolean(getToken()),
    isLive: () => currentMode === "live",
    getLiveProducts: () => liveStore.products,
    getLiveOrders: () => liveStore.orders,
    getLiveCustomers: () => liveStore.customers,
    getShopName: () => liveStore.shopName,
    testConnection,
    login,
    logout,
    syncAll,
    openAuthModal,
    openAccountModal,
    updateChrome,
  };

  document.addEventListener("DOMContentLoaded", async () => {
    injectHeaderPill();

    // Respect remote HTTPS hosts: only auto-probe localhost if running locally OR user saved a custom endpoint
    const hasCustomUrl = Boolean(localStorage.getItem(KEYS.url));
    const isRemoteHttps = location.protocol === "https:" && !location.hostname.includes("localhost");

    if (getToken()) {
      const me = await graphql(GQL_ME, {}, { timeoutMs: 3500 });
      if (me.ok && me.data?.me) {
        setSession(getToken(), getRefreshToken(), me.data.me);
        await syncAll();
      } else if (!me.networkError) {
        clearSession();
        updateChrome();
      }
    } else if (!isRemoteHttps || hasCustomUrl) {
      await syncAll();
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.getElementById("saleor-auth-modal")?.remove();
        document.getElementById("saleor-acct-modal")?.remove();
      }
    });
  });

  // Update pill text when language toggles
  const origSetLang = window.setStitchLang;
  if (typeof origSetLang === "function") {
    window.setStitchLang = function (lang) {
      origSetLang(lang);
      updateChrome();
    };
  }
})();
