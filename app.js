const defaultProducts = [
  {
    id: "default-aero-slide",
    name: "Aero Slide",
    line: "Slides",
    category: "Slides",
    popularity: 98,
    description: "A premium matte slide with a sculpted foam bed, neon grip detail, and a clean futuristic strap.",
    colors: "Matte Black / Neon Green / White",
    sizes: "UK 6 - 11",
    gradient: "linear-gradient(135deg, #050505, #39ff14)",
    image: "assets/images/hero-floating-product.jpg",
    images: ["assets/images/hero-floating-product.jpg", "assets/images/hero-launch-slide.jpg", "assets/images/top-view-slide.jpg"],
    price: 2499,
    compare_at_price: 3299,
    stock: 32,
    badge: "Limited Edition",
    featured: true
  },
  {
    id: "default-orbit-flip",
    name: "Orbit Flip",
    line: "Flip Flops",
    category: "Flip Flops",
    popularity: 94,
    description: "A lightweight flip flop with a soft toe post, waterproof finish, and everyday anti-slip tread.",
    colors: "White / Electric Orange / Black",
    sizes: "UK 5 - 11",
    gradient: "linear-gradient(135deg, #111111, #ff5a1f)",
    image: "assets/images/top-view-slide.jpg",
    images: ["assets/images/top-view-slide.jpg", "assets/images/hero-floating-product.jpg", "assets/images/lifestyle-living-room.jpg"],
    price: 1799,
    compare_at_price: 2199,
    stock: 44,
    badge: "Bestseller",
    featured: true
  },
  {
    id: "default-vanta-comfort",
    name: "Vanta Comfort",
    line: "Casual Slippers",
    category: "Casual Slippers",
    popularity: 88,
    description: "A plush everyday slipper with a wider footbed, soft rebound cushioning, and subtle tonal branding.",
    colors: "Black / Graphite / Olive",
    sizes: "UK 6 - 12",
    gradient: "linear-gradient(135deg, #111111, #4b5563)",
    image: "assets/images/lifestyle-living-room.jpg",
    images: ["assets/images/lifestyle-living-room.jpg", "assets/images/hero-floating-product.jpg", "assets/images/retail-display-shelf.jpg"],
    price: 2199,
    compare_at_price: 2699,
    stock: 28,
    badge: "New Arrival",
    featured: true
  },
  {
    id: "default-luxe-sandal",
    name: "Luxe Sandal",
    line: "Premium Sandals",
    category: "Premium Sandals",
    popularity: 90,
    description: "A premium sandal with a secure strap system, lifted sole, and refined streetwear-ready profile.",
    colors: "Black / Sand / White",
    sizes: "UK 5 - 10",
    gradient: "linear-gradient(135deg, #0f0f0f, #ffffff)",
    image: "assets/images/collection-poster.jpg",
    images: ["assets/images/collection-poster.jpg", "assets/images/showroom-reception.jpg", "assets/images/design-team-studio.jpg"],
    price: 2999,
    compare_at_price: 3799,
    stock: 19,
    badge: "Premium",
    featured: false
  },
  {
    id: "default-neon-drift",
    name: "Neon Drift",
    line: "Slides",
    category: "Slides",
    popularity: 92,
    description: "A bolder slide with electric color blocking, quick-dry upper, and grippy pool-to-street traction.",
    colors: "Neon Green / Black / Grey",
    sizes: "UK 6 - 11",
    gradient: "linear-gradient(135deg, #39ff14, #111111)",
    image: "assets/images/hero-launch-slide.jpg",
    images: ["assets/images/hero-launch-slide.jpg", "assets/images/top-view-slide.jpg", "assets/images/hero-floating-product.jpg"],
    price: 2399,
    compare_at_price: 2999,
    stock: 25,
    badge: "New Drop",
    featured: true
  },
  {
    id: "default-carbon-grip",
    name: "Carbon Grip",
    line: "Casual Slippers",
    category: "Casual Slippers",
    popularity: 84,
    description: "A low-profile slipper with carbon-inspired texture, anti-slip outsole, and daily commute comfort.",
    colors: "Carbon / Black / Electric Orange",
    sizes: "UK 7 - 12",
    gradient: "linear-gradient(135deg, #181818, #ff6a00)",
    image: "assets/images/retail-display-shelf.jpg",
    images: ["assets/images/retail-display-shelf.jpg", "assets/images/warehouse-dispatch-floor.jpg", "assets/images/top-view-slide.jpg"],
    price: 1999,
    compare_at_price: 2499,
    stock: 36,
    badge: "Anti-Slip",
    featured: false
  },
  {
    id: "default-cloud-step",
    name: "Cloud Step",
    line: "Flip Flops",
    category: "Flip Flops",
    popularity: 82,
    description: "A soft, minimal flip flop tuned for lightweight packing, clean styling, and long-day comfort.",
    colors: "White / Grey / Neon Green",
    sizes: "UK 5 - 10",
    gradient: "linear-gradient(135deg, #f8fafc, #39ff14)",
    image: "assets/images/showroom-reception.jpg",
    images: ["assets/images/showroom-reception.jpg", "assets/images/lifestyle-living-room.jpg", "assets/images/top-view-slide.jpg"],
    price: 1599,
    compare_at_price: 1999,
    stock: 52,
    badge: "Lightweight",
    featured: false
  },
  {
    id: "default-ember-strap",
    name: "Ember Strap",
    line: "Premium Sandals",
    category: "Premium Sandals",
    popularity: 86,
    description: "A secure premium sandal with electric orange detail, cushioned heel support, and a confident tread stance.",
    colors: "Electric Orange / Black / Stone",
    sizes: "UK 6 - 11",
    gradient: "linear-gradient(135deg, #ff5a1f, #111111)",
    image: "assets/images/design-team-studio.jpg",
    images: ["assets/images/design-team-studio.jpg", "assets/images/collection-poster.jpg", "assets/images/hero-launch-slide.jpg"],
    price: 3199,
    compare_at_price: 3999,
    stock: 16,
    badge: "Limited",
    featured: false
  }
];

const gradientPresets = {
  midnight: "linear-gradient(135deg, #162a42, #ff7a00)",
  graphite: "linear-gradient(135deg, #101820, #475f74)",
  sand: "linear-gradient(135deg, #a16c3b, #ead0a9)",
  cloud: "linear-gradient(135deg, #7d8fa1, #d4dde5)",
  cobalt: "linear-gradient(135deg, #132f4a, #4f7fa8)",
  ember: "linear-gradient(135deg, #8a4f2a, #d18b44)"
};

const CART_KEY = "treadz-cart";
const AUTH_TOKEN_KEY = "treadz-auth-token";
const WISHLIST_KEY = "treadz-wishlist";
const RECENTLY_VIEWED_KEY = "treadz-recently-viewed";
const REVIEW_KEY = "treadz-product-reviews";
const CHECKOUT_KEY = "treadz-checkout-adjustments";
let currentCustomer = null;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function sessionToken() {
  return localStorage.getItem(AUTH_TOKEN_KEY) || "";
}

function saveSessionToken(token) {
  if (token) {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
  } else {
    localStorage.removeItem(AUTH_TOKEN_KEY);
  }
}

function price(value) {
  return `Rs. ${Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

function uniqueList(values) {
  return [...new Set(values.filter(Boolean))];
}

function parseColorOptions(value) {
  return uniqueList(String(value || "")
    .split(/[,/|]+/)
    .map((entry) => entry.trim())
    .filter(Boolean));
}

function parseSizeOptions(value) {
  const text = String(value || "").trim();
  if (!text) return [];

  if (/[,/|]/.test(text)) {
    return uniqueList(text.split(/[,/|]+/).map((entry) => entry.trim()).filter(Boolean));
  }

  const range = text.match(/^(.*?)(\d+)\s*-\s*(\d+)$/);
  if (range) {
    const prefix = range[1].trim();
    const start = Number(range[2]);
    const end = Number(range[3]);
    if (Number.isFinite(start) && Number.isFinite(end) && end >= start && end - start <= 15) {
      return Array.from({ length: end - start + 1 }, (_, index) => `${prefix} ${start + index}`.trim());
    }
  }

  return [text];
}

function productColorSummary(product) {
  if (product.color_options.length > 1) {
    return `${product.color_options.length} colours`;
  }
  return product.color_options[0] || "Multiple colours";
}

function productSizeSummary(product) {
  if (product.size_options.length > 1) {
    return `${product.size_options.length} size options`;
  }
  return product.size_options[0] || product.sizes || "Standard sizes";
}

function parseArray(value) {
  try {
    const parsed = JSON.parse(value || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  window.dispatchEvent(new CustomEvent("cart:updated"));
}

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function readWishlist() {
  return readJson(WISHLIST_KEY, []);
}

function isWishlisted(productId) {
  return readWishlist().includes(productId);
}

function toggleWishlist(productId) {
  const list = readWishlist();
  const next = list.includes(productId) ? list.filter((id) => id !== productId) : [productId, ...list];
  writeJson(WISHLIST_KEY, next);
  window.dispatchEvent(new CustomEvent("wishlist:updated"));
  return next.includes(productId);
}

function rememberProduct(productId) {
  if (!productId) return;
  const next = [productId, ...readJson(RECENTLY_VIEWED_KEY, []).filter((id) => id !== productId)].slice(0, 8);
  writeJson(RECENTLY_VIEWED_KEY, next);
}

function readReviews(productId) {
  const all = readJson(REVIEW_KEY, {});
  return all[productId] || [
    { name: "Aanya", rating: 5, review: "Super clean finish and the footbed feels soft without looking bulky." },
    { name: "Kabir", rating: 5, review: "The grip feels serious. Wore it all day and it still looked sharp." }
  ];
}

function addReview(productId, review) {
  const all = readJson(REVIEW_KEY, {});
  all[productId] = [review, ...readReviews(productId)].slice(0, 12);
  writeJson(REVIEW_KEY, all);
  return all[productId];
}

function checkoutAdjustments() {
  return readJson(CHECKOUT_KEY, { coupon: "", discount: 0, shipping: 0 });
}

function saveCheckoutAdjustments(value) {
  writeJson(CHECKOUT_KEY, value);
}

function cartCount() {
  return readCart().reduce((sum, item) => sum + item.quantity, 0);
}

function cartTotal() {
  return readCart().reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function addToCart(product) {
  const cart = readCart();
  const item = cart.find((entry) => entry.id === product.id);
  if (item) item.quantity += 1;
  else {
    cart.push({
      id: product.id,
      name: product.name,
      line: product.line,
      image: product.image || "",
      price: Number(product.price || 0),
      quantity: 1
    });
  }
  saveCart(cart);
}

function setQty(productId, qty) {
  const cart = readCart();
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;
  item.quantity = Math.max(1, qty);
  saveCart(cart);
}

function removeCartItem(productId) {
  saveCart(readCart().filter((item) => item.id !== productId));
}

async function api(url, options) {
  const headers = new Headers(options?.headers || {});
  const token = sessionToken();
  if (token) {
    headers.set("x-session-token", token);
  }

  const response = await fetch(url, { ...options, headers });
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: "Request failed." }));
    throw new Error(error.error || "Request failed.");
  }
  return response.status === 204 ? null : response.json();
}

function normalizeProduct(product) {
  const images = Array.isArray(product.images) && product.images.length ? product.images : [product.image].filter(Boolean);
  const color_options = parseColorOptions(product.colors);
  const size_options = parseSizeOptions(product.sizes);
  return {
    ...product,
    images,
    image: product.image || images[0] || "",
    line: product.line || "TREADZ Collection",
    description: product.description || "Modern TREADZ footwear designed for comfort and daily movement.",
    category: product.category || product.line || "Slides",
    colors: product.colors || "Multiple colorways",
    sizes: product.sizes || "Standard sizes",
    price: Number(product.price || 0),
    compare_at_price: product.compare_at_price == null ? null : Number(product.compare_at_price),
    stock: Number(product.stock || 0),
    badge: product.badge || "",
    featured: Boolean(product.featured),
    popularity: Number(product.popularity || (product.featured ? 90 : 72)),
    gradient: product.gradient || gradientPresets.midnight,
    color_options,
    size_options
  };
}

function isPublicReadyProduct(product) {
  return Boolean(
    product.name &&
    product.description &&
    product.price >= 499 &&
    product.name.length <= 60 &&
    product.description.length >= 18
  );
}

async function storeProducts() {
  try {
    const managed = await api("/api/products");
    const managedProducts = managed.map(normalizeProduct).filter(isPublicReadyProduct);
    return [...defaultProducts.map(normalizeProduct), ...managedProducts]
      .sort((a, b) => Number(b.featured) - Number(a.featured) || b.popularity - a.popularity);
  } catch {
    return defaultProducts.map(normalizeProduct);
  }
}

function ensureAccountLink() {
  $$(".site-nav").forEach((nav) => {
    if ($("[data-account-link]", nav) || $('a[href="account.html"]', nav)) return;
    const link = document.createElement("a");
    link.href = "account.html";
    link.dataset.accountLink = "true";
    link.className = "account-link";
    link.textContent = "Account";
    const cta = $(".nav-cta", nav);
    if (cta) nav.insertBefore(link, cta);
    else nav.append(link);
  });
}

function updateAccountLinks() {
  $$(".account-link").forEach((link) => {
    link.textContent = currentCustomer ? (currentCustomer.full_name?.split(" ")[0] || "Account") : "Account";
    link.href = "account.html";
  });
}

async function loadCustomerSession() {
  const token = sessionToken();
  if (!token) {
    currentCustomer = null;
    updateAccountLinks();
    return null;
  }

  try {
    const payload = await api("/api/auth/session");
    currentCustomer = payload.customer;
    updateAccountLinks();
    return currentCustomer;
  } catch {
    saveSessionToken("");
    currentCustomer = null;
    updateAccountLinks();
    return null;
  }
}

function productLink(product) {
  return `product.html?id=${encodeURIComponent(product.id)}`;
}

function cardMarkup(product, mode = "shop") {
  const colorSummary = productColorSummary(product);
  const sizeSummary = productSizeSummary(product);
  const hoverImage = product.images?.[1] || product.image || "";
  const wishlistActive = isWishlisted(product.id);
  return `
    <article
      class="catalogue-product-card premium-card ${mode === "shop" ? "catalogue-product-card-shop" : "catalogue-product-card-print"}"
      data-category="${escapeHtml(product.category || product.line)}"
      data-colors="${escapeHtml(product.color_options.join("|"))}"
      data-sizes="${escapeHtml(product.size_options.join("|"))}"
      data-price="${escapeHtml(product.price)}"
    >
      <a class="catalogue-product-link" href="${productLink(product)}">
        <div class="catalogue-product-image-shell has-image" style="--card-gradient:${escapeHtml(product.gradient)}">
          ${product.image ? `<img class="product-img-primary" src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}">` : ""}
          ${hoverImage ? `<img class="product-img-hover" src="${escapeHtml(hoverImage)}" alt="${escapeHtml(product.name)} alternate view">` : ""}
          ${!product.image ? `<div class="product-image-placeholder"><strong>${escapeHtml(product.name)}</strong><span>${escapeHtml(product.line)}</span></div>` : ""}
          <div class="product-card-badges">
            ${product.badge ? `<span class="catalogue-product-badge">${escapeHtml(product.badge)}</span>` : ""}
            ${product.featured ? `<span class="catalogue-product-badge accent-badge">Hot</span>` : ""}
          </div>
        </div>
        <div class="catalogue-product-copy">
          <span class="catalogue-product-type">${escapeHtml(product.line)}</span>
          <h3>${escapeHtml(product.name)}</h3>
          <p class="catalogue-product-description">${escapeHtml(product.description)}</p>
          <div class="catalogue-product-meta">
            <span>${escapeHtml(colorSummary)}</span>
            <span>${escapeHtml(sizeSummary)}</span>
          </div>
          <div class="catalogue-product-price-row">
            <strong>${price(product.price)}</strong>
            ${product.compare_at_price ? `<span class="price-compare">${price(product.compare_at_price)}</span>` : ""}
          </div>
        </div>
      </a>
      ${mode === "shop" ? `
        <div class="catalogue-product-actions">
          <button
            class="button button-secondary wishlist-card ${wishlistActive ? "is-active" : ""}"
            type="button"
            data-wishlist-id="${escapeHtml(product.id)}"
            aria-pressed="${wishlistActive ? "true" : "false"}"
          >Wishlist</button>
          <button class="button button-primary add-cart" type="button" data-product-id="${escapeHtml(product.id)}" ${product.stock <= 0 ? "disabled" : ""}>Add To Bag</button>
        </div>
      ` : ""}
    </article>
  `;
}

function applyStorefrontFilters(products, state) {
  return products.filter((product) => {
    const query = String(state.search || "").trim().toLowerCase();
    if (query) {
      const searchable = [product.name, product.line, product.category, product.description, product.colors, product.badge].join(" ").toLowerCase();
      if (!searchable.includes(query)) return false;
    }
    if (state.line !== "all" && product.line !== state.line) return false;
    if (state.category && state.category !== "all" && (product.category || product.line) !== state.category) return false;
    if (state.color && state.color !== "all" && !product.color_options.includes(state.color)) return false;
    if (state.size && state.size !== "all" && !product.size_options.includes(state.size)) return false;
    if (state.maxPrice && product.price > Number(state.maxPrice)) return false;
    if (state.featured === "featured" && !product.featured) return false;
    if (state.featured === "standard" && product.featured) return false;
    if (state.availability === "in-stock" && product.stock <= 0) return false;
    if (state.availability === "sold-out" && product.stock > 0) return false;
    return true;
  });
}

function sortStorefrontProducts(products, sortValue) {
  const sorted = [...products];
  switch (sortValue) {
    case "price-low":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "name":
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "newest":
      sorted.sort((a, b) => b._index - a._index);
      break;
    case "popular":
    case "featured":
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || b.popularity - a.popularity || a._index - b._index);
      break;
    default:
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || a._index - b._index);
      break;
  }
  return sorted;
}

function listingHeading(state) {
  if (state.search) return `Search: ${state.search}`;
  if (state.category && state.category !== "all") return state.category;
  if (state.line !== "all") return state.line;
  if (state.featured === "featured") return "Featured Products";
  if (state.featured === "standard") return "Core Collection";
  if (state.availability === "in-stock") return "In Stock";
  if (state.availability === "sold-out") return "Sold Out";
  return "All Products";
}

function mountListingExperience({
  products,
  mode,
  grid,
  filterRoot,
  sortSelect,
  resultCountNode,
  totalCountNode,
  activeHeadingNode,
  clearButton
}) {
  if (!grid) return;

  const searchInput = mode === "shop" ? $("#shop-search") : null;
  const suggestions = mode === "shop" ? $("#shop-suggestions") : null;
  const categorySelect = mode === "shop" ? $("#shop-category-filter") : null;
  const colorSelect = mode === "shop" ? $("#shop-color-filter") : null;
  const sizeSelect = mode === "shop" ? $("#shop-size-filter") : null;
  const priceRange = mode === "shop" ? $("#shop-price-range") : null;
  const priceValue = mode === "shop" ? $("#shop-price-value") : null;
  const gridToggle = mode === "shop" ? $("#shop-view-grid") : null;
  const listToggle = mode === "shop" ? $("#shop-view-list") : null;
  const loadMore = mode === "shop" ? $("#shop-load-more") : null;
  const params = new URLSearchParams(location.search);

  const state = {
    line: "all",
    category: params.get("category") || "all",
    color: "all",
    size: "all",
    search: "",
    maxPrice: priceRange?.value || "",
    featured: "all",
    availability: "all",
    sort: sortSelect?.value || "featured",
    visible: mode === "shop" ? 6 : 999
  };

  const groups = [
    {
      key: "line",
      label: "Shop By Type",
      options: [
        { value: "all", label: "All Footwear" },
        ...uniqueList(products.map((product) => product.line)).map((line) => ({ value: line, label: line }))
      ]
    },
    {
      key: "featured",
      label: "Merchandising",
      options: [
        { value: "all", label: "All" },
        { value: "featured", label: "Featured" },
        { value: "standard", label: "Core Range" }
      ]
    },
    {
      key: "availability",
      label: "Availability",
      options: [
        { value: "all", label: "All" },
        { value: "in-stock", label: "In Stock" },
        { value: "sold-out", label: "Sold Out" }
      ]
    }
  ];

  function fillSelect(select, values, allLabel) {
    if (!select) return;
    const current = select.value || "all";
    select.innerHTML = [
      `<option value="all">${escapeHtml(allLabel)}</option>`,
      ...values.map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`)
    ].join("");
    select.value = values.includes(current) ? current : (state[select.dataset.stateKey] || "all");
  }

  function renderAdvancedControls() {
    fillSelect(categorySelect, uniqueList(products.map((product) => product.category || product.line)), "All categories");
    fillSelect(colorSelect, uniqueList(products.flatMap((product) => product.color_options)), "All colors");
    fillSelect(sizeSelect, uniqueList(products.flatMap((product) => product.size_options)), "All sizes");
    if (categorySelect) categorySelect.value = state.category;
    if (colorSelect) colorSelect.value = state.color;
    if (sizeSelect) sizeSelect.value = state.size;
    if (priceRange && products.length) {
      const max = Math.max(...products.map((product) => product.price), Number(priceRange.max || 0));
      priceRange.max = String(Math.ceil(max / 100) * 100);
      if (!state.maxPrice) state.maxPrice = priceRange.max;
      priceRange.value = state.maxPrice;
      if (priceValue) priceValue.textContent = price(Number(priceRange.value));
    }
  }

  function renderFilterUi() {
    if (!filterRoot) return;
    filterRoot.innerHTML = groups.map((group) => `
      <section class="catalogue-filter-group">
        <h2>${escapeHtml(group.label)}</h2>
        <div class="catalogue-filter-options">
          ${group.options.map((option) => `
            <button
              class="catalogue-filter-button ${state[group.key] === option.value ? "is-active" : ""}"
              type="button"
              data-filter-group="${escapeHtml(group.key)}"
              data-filter-value="${escapeHtml(option.value)}"
            >
              ${escapeHtml(option.label)}
            </button>
          `).join("")}
        </div>
      </section>
    `).join("");
  }

  function renderListing() {
    const filtered = sortStorefrontProducts(applyStorefrontFilters(products, state), state.sort);
    const visible = filtered.slice(0, state.visible);
    if (totalCountNode) totalCountNode.textContent = String(products.length).padStart(2, "0");
    if (resultCountNode) resultCountNode.textContent = String(filtered.length);
    if (activeHeadingNode) activeHeadingNode.textContent = listingHeading(state);
    grid.innerHTML = filtered.length
      ? visible.map((product) => cardMarkup(product, mode)).join("")
      : `<article class="catalogue-empty-state"><strong>No products match the current filters.</strong><p>Try clearing a filter or switching the sort order.</p></article>`;
    if (loadMore) {
      loadMore.hidden = visible.length >= filtered.length;
    }
  }

  function resetVisible() {
    state.visible = mode === "shop" ? 6 : 999;
  }

  function updateSuggestions() {
    if (!suggestions || !searchInput) return;
    const query = searchInput.value.trim().toLowerCase();
    if (!query) {
      suggestions.innerHTML = "";
      suggestions.classList.remove("is-open");
      return;
    }
    const matches = products
      .filter((product) => product.name.toLowerCase().includes(query) || product.line.toLowerCase().includes(query))
      .slice(0, 4);
    suggestions.innerHTML = matches.map((product) => `
      <button type="button" data-suggestion="${escapeHtml(product.name)}">
        <span>${escapeHtml(product.name)}</span>
        <small>${escapeHtml(product.line)} / ${price(product.price)}</small>
      </button>
    `).join("");
    suggestions.classList.toggle("is-open", matches.length > 0);
  }

  filterRoot?.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const button = target.closest("[data-filter-group][data-filter-value]");
    if (!(button instanceof HTMLButtonElement)) return;
    state[button.dataset.filterGroup] = button.dataset.filterValue || "all";
    resetVisible();
    renderFilterUi();
    renderListing();
  });

  sortSelect?.addEventListener("change", () => {
    state.sort = sortSelect.value;
    resetVisible();
    renderListing();
  });

  searchInput?.addEventListener("input", () => {
    state.search = searchInput.value;
    resetVisible();
    updateSuggestions();
    renderListing();
  });

  suggestions?.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const button = target.closest("[data-suggestion]");
    if (!(button instanceof HTMLButtonElement) || !searchInput) return;
    searchInput.value = button.dataset.suggestion || "";
    state.search = searchInput.value;
    suggestions.classList.remove("is-open");
    resetVisible();
    renderListing();
  });

  categorySelect?.addEventListener("change", () => {
    state.category = categorySelect.value;
    resetVisible();
    renderListing();
  });

  colorSelect?.addEventListener("change", () => {
    state.color = colorSelect.value;
    resetVisible();
    renderListing();
  });

  sizeSelect?.addEventListener("change", () => {
    state.size = sizeSelect.value;
    resetVisible();
    renderListing();
  });

  priceRange?.addEventListener("input", () => {
    state.maxPrice = priceRange.value;
    if (priceValue) priceValue.textContent = price(Number(priceRange.value));
    resetVisible();
    renderListing();
  });

  loadMore?.addEventListener("click", () => {
    state.visible += 6;
    renderListing();
  });

  gridToggle?.addEventListener("click", () => {
    grid.classList.remove("is-list-view");
    gridToggle.classList.add("is-active");
    listToggle?.classList.remove("is-active");
  });

  listToggle?.addEventListener("click", () => {
    grid.classList.add("is-list-view");
    listToggle.classList.add("is-active");
    gridToggle?.classList.remove("is-active");
  });

  clearButton?.addEventListener("click", () => {
    state.line = "all";
    state.category = "all";
    state.color = "all";
    state.size = "all";
    state.search = "";
    state.featured = "all";
    state.availability = "all";
    state.sort = "featured";
    state.maxPrice = priceRange?.max || state.maxPrice;
    if (sortSelect) sortSelect.value = state.sort;
    if (searchInput) searchInput.value = "";
    if (categorySelect) categorySelect.value = "all";
    if (colorSelect) colorSelect.value = "all";
    if (sizeSelect) sizeSelect.value = "all";
    if (priceRange) {
      priceRange.value = state.maxPrice;
      if (priceValue) priceValue.textContent = price(Number(priceRange.value));
    }
    resetVisible();
    renderFilterUi();
    renderListing();
  });

  grid.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const actionNode = target.closest("[data-product-id]");
    if (!(actionNode instanceof HTMLElement)) return;
    const productId = actionNode.dataset.productId;
    if (!productId) return;
    const product = products.find((entry) => entry.id === productId);
    if (!product) return;
    if (actionNode.classList.contains("add-cart")) {
      addToCart(product);
      openCart();
    }
  });

  grid.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const wishlistButton = target.closest("[data-wishlist-id]");
    if (!(wishlistButton instanceof HTMLButtonElement)) return;
    const active = toggleWishlist(wishlistButton.dataset.wishlistId || "");
    wishlistButton.classList.toggle("is-active", active);
    wishlistButton.setAttribute("aria-pressed", String(active));
  });

  renderAdvancedControls();
  renderFilterUi();
  renderListing();
}

async function renderStorefront() {
  const products = (await storeProducts()).map((product, index) => ({ ...product, _index: index }));
  renderHomeCommerce(products);
  mountListingExperience({
    products,
    mode: "shop",
    grid: $("#featured-products"),
    filterRoot: $("#shop-filters"),
    sortSelect: $("#shop-sort"),
    resultCountNode: $("#shop-result-count"),
    totalCountNode: $("#shop-product-count"),
    activeHeadingNode: $("#shop-active-heading"),
    clearButton: $("#shop-clear-filters")
  });
  mountListingExperience({
    products,
    mode: "catalogue",
    grid: $("#catalogue-grid"),
    filterRoot: $("#catalogue-filters"),
    sortSelect: $("#catalogue-sort"),
    resultCountNode: $("#catalogue-result-count"),
    totalCountNode: $("#catalogue-product-count"),
    activeHeadingNode: $("#catalogue-active-heading"),
    clearButton: $("#catalogue-clear-filters")
  });
}

function renderHomeCommerce(products) {
  const trending = $("#home-trending-products");
  if (!trending) return;
  const sorted = sortStorefrontProducts(products, "featured").slice(0, 6);
  trending.innerHTML = sorted.map((product) => cardMarkup(product, "shop")).join("");
  trending.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const wishlistButton = target.closest("[data-wishlist-id]");
    if (wishlistButton instanceof HTMLButtonElement) {
      const active = toggleWishlist(wishlistButton.dataset.wishlistId || "");
      wishlistButton.classList.toggle("is-active", active);
      wishlistButton.setAttribute("aria-pressed", String(active));
      return;
    }
    const actionNode = target.closest("[data-product-id]");
    if (!(actionNode instanceof HTMLElement)) return;
    const product = products.find((entry) => entry.id === actionNode.dataset.productId);
    if (!product) return;
    if (actionNode.classList.contains("add-cart")) {
      addToCart(product);
      openCart();
    }
  });
}

function ensureCart() {
  if (!["home", "collection", "catalogue", "checkout", "my-orders", "product"].includes(document.body.dataset.page || "")) return;
  if ($(".cart-fab")) return;

  const fab = document.createElement("button");
  fab.type = "button";
  fab.className = "cart-fab";
  fab.innerHTML = `Cart <span class="cart-fab-count">0</span>`;

  const drawer = document.createElement("aside");
  drawer.className = "cart-drawer";
  drawer.innerHTML = `
    <div class="cart-drawer-head">
      <div><p class="eyebrow">Cart</p><h2>Your selected items</h2></div>
      <button class="button button-secondary cart-close" type="button">Close</button>
    </div>
    <div id="cart-items" class="cart-items"></div>
    <div class="cart-footer">
      <div class="checkout-total"><span>Total</span><strong id="cart-total">Rs. 0</strong></div>
      <div class="seller-form-actions">
        <a class="button button-primary" href="checkout.html">Checkout</a>
        <button class="button button-secondary" type="button" id="cart-clear">Clear</button>
      </div>
    </div>
  `;
  document.body.append(fab, drawer);

  fab.addEventListener("click", openCart);
  $(".cart-close", drawer)?.addEventListener("click", closeCart);
  $("#cart-clear", drawer)?.addEventListener("click", () => saveCart([]));
  drawer.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const productId = target.dataset.productId;
    if (!productId) return;
    if (target.classList.contains("cart-remove")) removeCartItem(productId);
    if (target.classList.contains("cart-minus")) {
      const item = readCart().find((entry) => entry.id === productId);
      if (item) setQty(productId, item.quantity - 1);
    }
    if (target.classList.contains("cart-plus")) {
      const item = readCart().find((entry) => entry.id === productId);
      if (item) setQty(productId, item.quantity + 1);
    }
  });
}

async function renderProductPage() {
  if (document.body.dataset.page !== "product") return;

  const params = new URLSearchParams(location.search);
  const productId = params.get("id");
  const status = $("#product-page-status");
  if (!productId) {
    if (status) status.textContent = "Product not found.";
    return;
  }

  const products = await storeProducts();
  const product = products.find((entry) => entry.id === productId);

  if (!product) {
    if (status) status.textContent = "Product not found.";
    return;
  }

  rememberProduct(product.id);

  const gallery = product.images?.length ? product.images : [product.image].filter(Boolean);
  const mainImage = $("#product-main-image");
  const thumbs = $("#product-thumb-grid");
  const title = $("#product-detail-name");
  const line = $("#product-detail-line");
  const subtitle = $("#product-detail-subtitle");
  const breadcrumbLine = $("#product-breadcrumb-line");
  const description = $("#product-detail-description");
  const story = $("#product-detail-story");
  const priceNode = $("#product-detail-price");
  const compareNode = $("#product-detail-compare");
  const stockNode = $("#product-detail-stock");
  const colorNode = $("#product-detail-colors");
  const deliveryNode = $("#product-delivery-copy");
  const specList = $("#product-spec-list");
  const featureGrid = $("#product-feature-grid");
  const relatedGrid = $("#product-related-grid");
  const badgeRow = $("#product-badge-row");
  const colorGrid = $("#product-color-grid");
  const selectedColorNode = $("#product-selected-color");
  const wishlistButton = $("#product-wishlist");
  const reviewList = $("#product-review-list");
  const reviewForm = $("#product-review-form");
  const completeLookGrid = $("#complete-look-grid");

  document.title = `${product.name} | TREADZ`;
  title.textContent = product.name;
  line.textContent = product.line;
  if (breadcrumbLine) breadcrumbLine.textContent = product.line;
  if (subtitle) subtitle.textContent = product.badge ? `${product.badge} / ${product.line}` : `${product.line} / TREADZ Footwear`;
  description.textContent = product.description;
  if (story) {
    story.textContent = `${product.name} is shaped for everyday movement with ${productColorSummary(product).toLowerCase()} and a comfort-led build made for repeat wear.`;
  }
  priceNode.textContent = price(product.price);
  compareNode.textContent = product.compare_at_price ? price(product.compare_at_price) : "";
  compareNode.hidden = !product.compare_at_price;
  stockNode.textContent = product.stock > 0 ? `${product.stock} units ready to ship` : "Currently sold out";
  colorNode.textContent = product.colors || "Multiple colors";
  if (deliveryNode) {
    deliveryNode.textContent = product.stock > 0
      ? "Dispatch starts after order confirmation, with live tracking updates visible on My Orders."
      : "This item is temporarily unavailable. Keep checking back for the next restock.";
  }

  if (badgeRow) {
    badgeRow.innerHTML = [
      product.badge || "New Arrival",
      product.featured ? "Bestseller" : "Limited Edition"
    ].map((badge) => `<span>${escapeHtml(badge)}</span>`).join("");
  }

  if (wishlistButton) {
    const active = isWishlisted(product.id);
    wishlistButton.classList.toggle("is-active", active);
    wishlistButton.setAttribute("aria-pressed", String(active));
    wishlistButton.addEventListener("click", () => {
      const next = toggleWishlist(product.id);
      wishlistButton.classList.toggle("is-active", next);
      wishlistButton.setAttribute("aria-pressed", String(next));
      if (status) status.textContent = next ? "Added to wishlist." : "Removed from wishlist.";
    });
  }

  const setMainImage = (src) => {
    mainImage.src = src || product.image || "assets/images/hero-floating-product.jpg";
    mainImage.alt = product.name;
    $$("[data-product-image]", thumbs).forEach((button) => {
      button.classList.toggle("is-active", button.dataset.imageSrc === src);
    });
  };

  thumbs.innerHTML = gallery.map((src, index) => `
    <button class="product-thumb-rail-item ${index === 0 ? "is-active" : ""}" type="button" data-product-image data-image-src="${escapeHtml(src)}">
      <img src="${escapeHtml(src)}" alt="${escapeHtml(product.name)} view ${index + 1}">
    </button>
  `).join("");
  setMainImage(gallery[0] || product.image || "");

  thumbs.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const button = target.closest("[data-product-image]");
    if (!(button instanceof HTMLButtonElement)) return;
    setMainImage(button.dataset.imageSrc || "");
  });

  const detailForm = $("#product-purchase-form");
  const sizeField = $('[name="size"]', detailForm);
  const colorField = $('[name="color"]', detailForm);
  const quantityInput = $('[name="quantity"]', detailForm);
  const buyNow = $("#product-buy-now");
  const addCart = $("#product-add-cart");
  const sizeGrid = $("#product-size-grid");
  const selectedSizeNode = $("#product-selected-size");
  const sizeValues = product.size_options.length ? product.size_options : ["Standard"];
  const colorValues = product.color_options.length ? product.color_options : ["Matte Black"];

  const variantPrice = () => {
    const colorBoost = /neon|electric|orange/i.test(colorField?.value || "") ? 100 : 0;
    const sizeBoost = /12|11/.test(sizeField?.value || "") ? 50 : 0;
    return product.price + colorBoost + sizeBoost;
  };

  const updateVariantPrice = () => {
    priceNode.textContent = price(variantPrice());
    if (compareNode && product.compare_at_price) {
      compareNode.textContent = price(product.compare_at_price + Math.max(variantPrice() - product.price, 0));
    }
  };

  const selectSize = (value) => {
    sizeField.value = value;
    if (selectedSizeNode) selectedSizeNode.textContent = value;
    $$("[data-size-option]", sizeGrid).forEach((button) => {
      button.classList.toggle("is-active", button.dataset.sizeOption === value);
    });
    updateVariantPrice();
  };

  const colorSwatch = (value) => {
    const normalized = value.toLowerCase();
    if (normalized.includes("orange")) return "#ff5a1f";
    if (normalized.includes("green") || normalized.includes("neon")) return "#39ff14";
    if (normalized.includes("white")) return "#ffffff";
    if (normalized.includes("sand") || normalized.includes("stone")) return "#d9c7a3";
    if (normalized.includes("grey") || normalized.includes("graphite") || normalized.includes("carbon")) return "#555b63";
    if (normalized.includes("olive")) return "#6f7a4a";
    return "#111111";
  };

  const selectColor = (value) => {
    if (colorField) colorField.value = value;
    if (selectedColorNode) selectedColorNode.textContent = value;
    $$("[data-color-option]", colorGrid).forEach((button) => {
      button.classList.toggle("is-active", button.dataset.colorOption === value);
    });
    updateVariantPrice();
  };

  if (colorGrid) {
    colorGrid.innerHTML = colorValues.map((entry, index) => `
      <button
        class="product-color-chip ${index === 0 ? "is-active" : ""}"
        type="button"
        data-color-option="${escapeHtml(entry)}"
        style="--swatch:${escapeHtml(colorSwatch(entry))}"
      >
        <span></span>${escapeHtml(entry)}
      </button>
    `).join("");
    selectColor(colorValues[0]);
    colorGrid.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      const button = target.closest("[data-color-option]");
      if (!(button instanceof HTMLButtonElement)) return;
      selectColor(button.dataset.colorOption || colorValues[0]);
    });
  }

  sizeGrid.innerHTML = sizeValues.map((entry, index) => `
    <button
      class="product-size-chip ${index === 0 ? "is-active" : ""}"
      type="button"
      data-size-option="${escapeHtml(entry)}"
    >
      ${escapeHtml(entry)}
    </button>
  `).join("");
  selectSize(sizeValues[0]);

  sizeGrid.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const button = target.closest("[data-size-option]");
    if (!(button instanceof HTMLButtonElement)) return;
    selectSize(button.dataset.sizeOption || sizeValues[0]);
  });

  if (product.stock <= 0) {
    addCart.disabled = true;
    buyNow.disabled = true;
  }

  const purchaseItem = () => ({
    ...product,
    selectedSize: sizeField.value || sizeValues[0],
    selectedColor: colorField?.value || colorValues[0],
    price: variantPrice(),
    quantity: Math.max(1, Number(quantityInput.value || 1))
  });

  const mergeIntoCart = (selectedProduct) => {
    const cart = readCart();
    const lineId = `${selectedProduct.id}:${selectedProduct.selectedSize}:${selectedProduct.selectedColor}`;
    const item = cart.find((entry) => entry.id === lineId);
    if (item) {
      item.quantity += selectedProduct.quantity;
    } else {
      cart.push({
        id: lineId,
        product_id: selectedProduct.id,
        name: `${selectedProduct.name} (${selectedProduct.selectedSize}, ${selectedProduct.selectedColor})`,
        line: selectedProduct.line,
        image: selectedProduct.image || "",
        price: Number(selectedProduct.price || 0),
        quantity: selectedProduct.quantity
      });
    }
    saveCart(cart);
  };

  detailForm.addEventListener("submit", (event) => {
    event.preventDefault();
    mergeIntoCart(purchaseItem());
    if (status) status.textContent = "Added to bag.";
    addCart.classList.add("is-added");
    setTimeout(() => addCart.classList.remove("is-added"), 700);
    openCart();
  });

  buyNow.addEventListener("click", () => {
    mergeIntoCart(purchaseItem());
    location.href = "checkout.html";
  });

  if (specList) {
    specList.innerHTML = [
      `${productColorSummary(product)} across the current assortment.`,
      `${productSizeSummary(product)} for direct-to-customer ordering.`,
      "Comfort-led footbed and a modern silhouette for everyday wear.",
      "Tracking updates appear on My Orders after dispatch."
    ].map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  }

  featureGrid.innerHTML = [
    { label: "Collection", value: product.line },
    { label: "Colorway", value: product.colors || "Multiple colors" },
    { label: "Size Range", value: product.sizes || "Standard sizes" },
    { label: "Availability", value: product.stock > 0 ? "Ready to ship" : "Currently unavailable" }
  ].map((item) => `
    <article class="product-feature-card">
      <span>${escapeHtml(item.label)}</span>
      <strong>${escapeHtml(item.value)}</strong>
    </article>
  `).join("");

  relatedGrid.innerHTML = products
    .filter((entry) => entry.id !== product.id)
    .slice(0, 4)
    .map((entry) => cardMarkup(entry, "shop"))
    .join("");

  relatedGrid.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const actionNode = target.closest("[data-product-id]");
    if (!(actionNode instanceof HTMLElement)) return;
    const relatedId = actionNode.dataset.productId;
    if (!relatedId) return;
    const relatedProduct = products.find((entry) => entry.id === relatedId);
    if (!relatedProduct) return;
    if (actionNode.classList.contains("add-cart")) {
      addToCart(relatedProduct);
      openCart();
    }
  });

  if (completeLookGrid) {
    const recommended = products
      .filter((entry) => entry.id !== product.id)
      .sort((a, b) => {
        const sameCategory = Number((b.category || b.line) === (product.category || product.line)) - Number((a.category || a.line) === (product.category || product.line));
        return sameCategory || b.popularity - a.popularity;
      })
      .slice(0, 4);
    completeLookGrid.innerHTML = recommended.map((entry) => cardMarkup(entry, "shop")).join("");
    completeLookGrid.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      const actionNode = target.closest("[data-product-id]");
      if (!(actionNode instanceof HTMLElement)) return;
      const relatedProduct = products.find((entry) => entry.id === actionNode.dataset.productId);
      if (relatedProduct && actionNode.classList.contains("add-cart")) {
        addToCart(relatedProduct);
        openCart();
      }
    });
  }

  const renderReviews = () => {
    if (!reviewList) return;
    const reviews = readReviews(product.id);
    reviewList.innerHTML = reviews.map((review) => `
      <article class="review-card">
        <div><strong>${escapeHtml(review.name)}</strong><span>${Number(review.rating || 5)} / 5</span></div>
        <p>${escapeHtml(review.review)}</p>
      </article>
    `).join("");
  };

  reviewForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(reviewForm).entries());
    addReview(product.id, {
      name: payload.name || "TREADZ Customer",
      rating: Number(payload.rating || 5),
      review: payload.review || ""
    });
    reviewForm.reset();
    renderReviews();
  });

  renderReviews();

  $$(".product-detail-panel [data-accordion]").forEach((button) => {
    button.addEventListener("click", () => {
      const panel = button.closest(".product-detail-panel");
      panel?.classList.toggle("is-open");
    });
  });
}

async function renderAccountPage() {
  if (document.body.dataset.page !== "account") return;

  const accountState = $("#account-state");
  const authForms = $("#account-auth-forms");
  const signupForm = $("#account-signup-form");
  const loginForm = $("#account-login-form");
  const logoutButton = $("#account-logout");
  const choiceButtons = $$("[data-auth-choice]");
  const signupTabs = $$("[data-auth-mode]");
  const loginTabs = $$("[data-login-mode]");
  const socialStatus = $("#account-social-status");

  const renderAccountMetrics = () => {
    const wishlistCount = readWishlist().length;
    const cartItems = cartCount();
    const viewedCount = readJson(RECENTLY_VIEWED_KEY, []).length;
    const rewardPoints = 250 + (cartItems * 25) + (wishlistCount * 10);
    $("#account-wishlist-count") && ($("#account-wishlist-count").textContent = String(wishlistCount).padStart(2, "0"));
    $("#account-cart-count") && ($("#account-cart-count").textContent = String(cartItems).padStart(2, "0"));
    $("#account-viewed-count") && ($("#account-viewed-count").textContent = String(viewedCount).padStart(2, "0"));
    $("#account-reward-points") && ($("#account-reward-points").textContent = String(rewardPoints));
    $("#account-state-wishlist") && ($("#account-state-wishlist").textContent = String(wishlistCount).padStart(2, "0"));
    $("#account-state-cart") && ($("#account-state-cart").textContent = String(cartItems).padStart(2, "0"));
    $("#account-state-rewards") && ($("#account-state-rewards").textContent = String(rewardPoints));
  };

  const setChoice = (choice) => {
    choiceButtons.forEach((button) => button.classList.toggle("is-active", button.dataset.authChoice === choice));
    authForms.dataset.choice = choice;
  };

  const setMode = (group, mode) => {
    const selector = group === "signup" ? signupTabs : loginTabs;
    selector.forEach((button) => button.classList.toggle("is-active", button.dataset[group === "signup" ? "authMode" : "loginMode"] === mode));
    const fieldName = group === "signup" ? "auth_mode" : "auth_mode";
    const form = group === "signup" ? signupForm : loginForm;
    if (form) {
      $('[name="auth_mode"]', form).value = mode;
      const emailField = $(".account-mode-email", form);
      const phoneField = $(".account-mode-phone", form);
      if (emailField) emailField.hidden = mode === "phone";
      if (phoneField) phoneField.hidden = mode !== "phone";
    }
  };

  choiceButtons.forEach((button) => {
    button.addEventListener("click", () => setChoice(button.dataset.authChoice || "signup"));
  });

  signupTabs.forEach((button) => button.addEventListener("click", () => setMode("signup", button.dataset.authMode || "email")));
  loginTabs.forEach((button) => button.addEventListener("click", () => setMode("login", button.dataset.loginMode || "email")));

  const renderState = async () => {
    await loadCustomerSession();
    renderAccountMetrics();
    if (currentCustomer) {
      accountState.hidden = false;
      authForms.hidden = true;
      $("#account-customer-name").textContent = currentCustomer.full_name || "Customer";
      $("#account-customer-meta").textContent = currentCustomer.email || currentCustomer.phone || "";
    } else {
      accountState.hidden = true;
      authForms.hidden = false;
    }
  };

  try {
    const providers = await api("/api/auth/providers");
    $$(".account-social-button").forEach((button) => {
      const provider = button.dataset.provider;
      const active = Boolean(providers?.[provider]);
      button.classList.toggle("is-disabled", !active);
      if (!active) {
        button.setAttribute("aria-disabled", "true");
      } else {
        button.removeAttribute("aria-disabled");
      }
    });
    if (socialStatus) {
      const enabled = Object.entries(providers).filter(([, active]) => active).map(([name]) => name);
      socialStatus.textContent = enabled.length
        ? `Available now: ${enabled.join(", ")}`
        : "Social sign-in becomes active once the provider credentials are configured.";
    }
  } catch {
    if (socialStatus) {
      socialStatus.textContent = "Unable to verify social sign-in providers right now.";
    }
  }

  signupForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = $("#account-signup-status");
    try {
      const payload = Object.fromEntries(new FormData(signupForm).entries());
      const result = await api("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      saveSessionToken(result.session.token);
      status.textContent = "Account created successfully.";
      await renderState();
    } catch (error) {
      status.textContent = error.message || "Unable to create account.";
    }
  });

  loginForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = $("#account-login-status");
    const payload = Object.fromEntries(new FormData(loginForm).entries());
    payload.identifier = payload.auth_mode === "phone" ? payload.phone : payload.email;
    try {
      const result = await api("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      saveSessionToken(result.session.token);
      status.textContent = "Signed in successfully.";
      await renderState();
    } catch (error) {
      status.textContent = error.message || "Unable to sign in.";
    }
  });

  logoutButton?.addEventListener("click", async () => {
    try {
      await api("/api/auth/logout", { method: "POST" });
    } catch {}
    saveSessionToken("");
    currentCustomer = null;
    await renderState();
  });

  $("#account-guest-checkout")?.addEventListener("click", () => {
    location.href = "checkout.html";
  });

  const params = new URLSearchParams(location.search);
  const authMessage = params.get("auth");
  const authError = params.get("auth_error");
  if (authMessage === "success" && socialStatus) {
    socialStatus.textContent = "Social login completed successfully.";
  }
  if (authError && socialStatus) {
    socialStatus.textContent = authError.replaceAll("_", " ");
  }

  setChoice("signup");
  setMode("signup", "email");
  setMode("login", "email");
  window.addEventListener("cart:updated", renderAccountMetrics);
  window.addEventListener("wishlist:updated", renderAccountMetrics);
  await renderState();
}

function initRevealEffects() {
  const revealItems = $$(".reveal");
  if (!revealItems.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  }, { threshold: 0.18 });

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index % 4, 3) * 80}ms`;
    observer.observe(item);
  });
}

function initTiltCards() {
  const cards = $$("[data-tilt]");
  if (!cards.length) return;

  cards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 12;
      const rotateX = (0.5 - y) * 10;
      const depth = Number(card.dataset.depth || 10);
      card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      card.style.boxShadow = `0 ${18 + depth}px ${36 + depth * 2}px rgba(8, 26, 46, 0.18)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
      card.style.boxShadow = "";
    });
  });
}

function initCursorOrb() {
  const orb = $(".cursor-orb");
  if (!orb) return;

  window.addEventListener("pointermove", (event) => {
    orb.style.left = `${event.clientX}px`;
    orb.style.top = `${event.clientY}px`;
  });

  const themedSections = $$(".section-theme");
  themedSections.forEach((section) => {
    section.addEventListener("pointerenter", () => {
      orb.dataset.theme = section.dataset.cursorTheme || "default";
    });
  });
}

function initMagneticButtons() {
  $$(".magnetic").forEach((button) => {
    button.addEventListener("mousemove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - (rect.left + rect.width / 2);
      const y = event.clientY - (rect.top + rect.height / 2);
      button.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
    });

    button.addEventListener("mouseleave", () => {
      button.style.transform = "";
    });
  });
}

function initHeroParallax() {
  const frame = $("[data-parallax]");
  if (!frame) return;

  frame.addEventListener("mousemove", (event) => {
    const rect = frame.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    frame.style.transform = `translate3d(${(x - 0.5) * 12}px, ${(y - 0.5) * 12}px, 0)`;
  });

  frame.addEventListener("mouseleave", () => {
    frame.style.transform = "";
  });
}

function initStoryMode() {
  const steps = $$(".story-step");
  const assets = $$("[data-story-image]");
  const label = $("[data-story-label]");
  if (!steps.length || !assets.length || !label) return;

  const activateStep = (index) => {
    steps.forEach((step) => step.classList.toggle("is-active", Number(step.dataset.storyStep) === index));
    assets.forEach((asset) => asset.classList.toggle("is-active", Number(asset.dataset.storyImage) === index));
    const active = steps.find((step) => Number(step.dataset.storyStep) === index);
    if (active?.dataset.storyText) {
      label.textContent = active.dataset.storyText;
    }
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        activateStep(Number(entry.target.dataset.storyStep || 0));
      }
    });
  }, {
    threshold: 0.55,
    rootMargin: "-10% 0px -10% 0px"
  });

  steps.forEach((step) => {
    observer.observe(step);
    step.addEventListener("mouseenter", () => activateStep(Number(step.dataset.storyStep || 0)));
  });
}

function initHomeEffects() {
  initRevealEffects();
  initTiltCards();
  initCursorOrb();
  initMagneticButtons();
  initHeroParallax();
  initStoryMode();
}

function initPremiumInteractions() {
  const header = $("[data-header]");
  const updateHeader = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const loader = $(".splash-loader");
  if (loader) {
    window.setTimeout(() => loader.classList.add("is-hidden"), 650);
  }

  const newsletter = $("#newsletter-form");
  newsletter?.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = $("#newsletter-status");
    const email = String(new FormData(newsletter).get("email") || "").trim();
    if (status) status.textContent = email ? "You are on the early-access list." : "Enter a valid email.";
    newsletter.reset();
  });

  const countdown = $("#drop-countdown");
  if (countdown) {
    const deadline = Date.now() + 24 * 60 * 60 * 1000;
    const tick = () => {
      const remaining = Math.max(0, deadline - Date.now());
      const hours = Math.floor(remaining / 3600000);
      const minutes = Math.floor((remaining % 3600000) / 60000);
      const seconds = Math.floor((remaining % 60000) / 1000);
      countdown.textContent = [hours, minutes, seconds].map((value) => String(value).padStart(2, "0")).join(":");
    };
    tick();
    window.setInterval(tick, 1000);
  }

  window.addEventListener("wishlist:updated", () => {
    $$("[data-wishlist-id]").forEach((button) => {
      const active = isWishlisted(button.dataset.wishlistId || "");
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  });
}

function openCart() {
  $(".cart-drawer")?.classList.add("is-open");
}

function closeCart() {
  $(".cart-drawer")?.classList.remove("is-open");
}

function renderCart() {
  const count = cartCount();
  const total = cartTotal();
  const items = readCart();
  const countNodes = [$(".cart-fab-count"), $("#cart-count-display")].filter(Boolean);
  countNodes.forEach((node) => node.textContent = String(count).padStart(node.id ? 2 : 1, "0"));
  if ($("#cart-total")) $("#cart-total").textContent = price(total);
  if ($("#cart-items")) {
    $("#cart-items").innerHTML = items.length ? items.map((item) => `
      <article class="cart-item">
        <img src="${escapeHtml(item.image || "assets/images/hero-floating-product.jpg")}" alt="${escapeHtml(item.name)}">
        <div>
          <h3>${escapeHtml(item.name)}</h3>
          <p>${escapeHtml(item.line || "")}</p>
          <strong>${price(item.price)}</strong>
          <div class="cart-item-actions">
            <button type="button" class="cart-minus" data-product-id="${escapeHtml(item.id)}">-</button>
            <span>${item.quantity}</span>
            <button type="button" class="cart-plus" data-product-id="${escapeHtml(item.id)}">+</button>
            <button type="button" class="cart-remove" data-product-id="${escapeHtml(item.id)}">Remove</button>
          </div>
        </div>
      </article>`).join("") : `<p class="seller-empty">Your cart is empty.</p>`;
  }
}

async function renderCheckout() {
  const form = $("#checkout-form");
  if (!form) return;

  await loadCustomerSession();
  if (currentCustomer) {
    $('[name="customer_name"]', form) && ($('[name="customer_name"]', form).value ||= currentCustomer.full_name || "");
    $('[name="email"]', form) && ($('[name="email"]', form).value ||= currentCustomer.email || "");
    $('[name="phone"]', form) && ($('[name="phone"]', form).value ||= currentCustomer.phone || "");
  }

  const couponForm = $("#coupon-form");
  const shippingForm = $("#shipping-form");
  const couponStatus = $("#coupon-status");
  const shippingStatus = $("#shipping-status");
  const addressAutofill = $("#address-autofill");

  const totals = () => {
    const subtotal = cartTotal();
    const adjustments = checkoutAdjustments();
    const shipping = adjustments.shipping || (subtotal > 0 && subtotal < 2499 ? 99 : 0);
    const discount = Math.min(adjustments.discount || 0, subtotal);
    return { subtotal, shipping, discount, total: Math.max(0, subtotal + shipping - discount) };
  };

  const renderCheckoutSummary = () => {
    const items = readCart();
    $("#checkout-items").innerHTML = items.length ? items.map((item) => `
      <article class="cart-item">
        <img src="${escapeHtml(item.image || "assets/images/hero-floating-product.jpg")}" alt="${escapeHtml(item.name)}">
        <div><h3>${escapeHtml(item.name)}</h3><p>${item.quantity} x ${price(item.price)}</p></div>
        <strong>${price(item.quantity * item.price)}</strong>
      </article>`).join("") : `<p class="seller-empty">Your cart is empty. Add products from the collection page.</p>`;
    const amount = totals();
    $("#checkout-subtotal") && ($("#checkout-subtotal").textContent = price(amount.subtotal));
    $("#checkout-shipping") && ($("#checkout-shipping").textContent = price(amount.shipping));
    $("#checkout-discount") && ($("#checkout-discount").textContent = `- ${price(amount.discount)}`);
    $("#checkout-total").textContent = price(amount.total);
  };

  couponForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const code = String(new FormData(couponForm).get("coupon") || "").trim().toUpperCase();
    const subtotal = cartTotal();
    const adjustments = checkoutAdjustments();
    if (code === "TREADZ10") {
      adjustments.coupon = code;
      adjustments.discount = Math.round(subtotal * 0.1);
      if (couponStatus) couponStatus.textContent = "TREADZ10 applied. You saved 10%.";
    } else if (code === "FREESHIP") {
      adjustments.coupon = code;
      adjustments.shipping = 0;
      adjustments.discount = 0;
      if (couponStatus) couponStatus.textContent = "Free shipping unlocked.";
    } else {
      adjustments.coupon = "";
      adjustments.discount = 0;
      if (couponStatus) couponStatus.textContent = "Coupon not found. Try TREADZ10 or FREESHIP.";
    }
    saveCheckoutAdjustments(adjustments);
    renderCheckoutSummary();
  });

  shippingForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const pin = String(new FormData(shippingForm).get("postal_code") || "").trim();
    const subtotal = cartTotal();
    const adjustments = checkoutAdjustments();
    adjustments.shipping = subtotal >= 2499 || pin.startsWith("11") || pin.startsWith("40") ? 0 : 99;
    if (shippingStatus) {
      shippingStatus.textContent = adjustments.shipping === 0
        ? "Fast shipping available. Estimated delivery: 2-4 days."
        : "Standard shipping added. Estimated delivery: 4-6 days.";
    }
    saveCheckoutAdjustments(adjustments);
    renderCheckoutSummary();
  });

  addressAutofill?.addEventListener("click", () => {
    $('[name="customer_name"]', form).value ||= currentCustomer?.full_name || "TREADZ Customer";
    $('[name="email"]', form).value ||= currentCustomer?.email || "customer@example.com";
    $('[name="phone"]', form).value ||= currentCustomer?.phone || "9876543210";
    $('[name="address_line1"]', form).value = "42 Minimal Street";
    $('[name="address_line2"]', form).value = "Near Design District";
    $('[name="city"]', form).value = "Mumbai";
    $('[name="state"]', form).value = "Maharashtra";
    $('[name="postal_code"]', form).value = "400001";
  });

  renderCheckoutSummary();

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = $("#checkout-status");
    if (!readCart().length) {
      status.textContent = "Your cart is empty.";
      return;
    }

    const payload = Object.fromEntries(new FormData(form).entries());
    payload.items = readCart();
    payload.coupon_code = checkoutAdjustments().coupon || "";
    payload.shipping = totals().shipping;
    payload.discount = totals().discount;
    payload.total = totals().total;
    try {
      if (payload.payment_method === "Razorpay") {
        await api("/api/payments/razorpay-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ amount: totals().total })
        });
      }
      const order = await api("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      saveCart([]);
      status.textContent = `Order ${order.id} placed successfully.`;
      location.href = `my-orders.html?email=${encodeURIComponent(order.email)}&orderId=${encodeURIComponent(order.id)}`;
    } catch (error) {
      status.textContent = error.message || "Unable to place order.";
    }
  });
}

function orderMarkup(order) {
  return `
    <article class="order-card">
      <div class="order-card-head">
        <div><span class="tag">${escapeHtml(order.status)}</span><h3>${escapeHtml(order.id)}</h3></div>
        <strong>${price(order.total)}</strong>
      </div>
      <p>${escapeHtml(order.customer_name)} | ${escapeHtml(order.email)} | ${escapeHtml(order.phone)}</p>
      <div class="order-payment-panel">
        <span><strong>Payment:</strong> ${escapeHtml(order.payment_method || "Razorpay")}</span>
        <span><strong>Coupon:</strong> ${escapeHtml(order.coupon_code || "None")}</span>
        <span><strong>Discount:</strong> ${price(order.discount || 0)}</span>
      </div>
      <div class="order-items">
        ${order.items.map((item) => `<div class="order-item-row"><span>${escapeHtml(item.name)}</span><span>${item.quantity} x ${price(item.price)}</span></div>`).join("")}
      </div>
      <div class="tracking-panel">
        <span><strong>Carrier:</strong> ${escapeHtml(order.carrier || "Pending")}</span>
        <span><strong>Tracking:</strong> ${escapeHtml(order.tracking_number || "Pending")}</span>
        ${order.tracking_url ? `<a class="button button-secondary" href="${escapeHtml(order.tracking_url)}" target="_blank" rel="noreferrer">Track Shipment</a>` : ""}
      </div>
    </article>`;
}

async function renderMyOrders() {
  const form = $("#orders-search-form");
  if (!form) return;
  const results = $("#orders-results");
  const status = $("#orders-search-status");

  async function run() {
    const payload = new FormData(form);
    const params = new URLSearchParams();
    if (payload.get("email")) params.set("email", payload.get("email"));
    if (payload.get("orderId")) params.set("orderId", payload.get("orderId"));
    try {
      const orders = params.toString()
        ? await api(`/api/orders?${params.toString()}`)
        : currentCustomer
          ? await api("/api/orders/me")
          : [];
      if (!params.toString() && !currentCustomer) {
        status.textContent = "Enter an email or order ID.";
        results.innerHTML = "";
        return;
      }
      status.textContent = orders.length ? `${orders.length} order(s) found.` : "No matching orders found.";
      results.innerHTML = orders.map(orderMarkup).join("");
    } catch (error) {
      status.textContent = error.message || "Unable to fetch orders.";
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    run();
  });
  $("#orders-search-reset")?.addEventListener("click", () => {
    form.reset();
    results.innerHTML = "";
    status.textContent = "Search by email, order ID, or both.";
  });

  const params = new URLSearchParams(location.search);
  if (params.get("email")) $('[name="email"]', form).value = params.get("email");
  if (params.get("orderId")) $('[name="orderId"]', form).value = params.get("orderId");
  if (params.get("email") || params.get("orderId")) {
    run();
    return;
  }

  await loadCustomerSession();
  if (currentCustomer?.email) {
    $('[name="email"]', form).value = currentCustomer.email;
    run();
  }
}

function previewGallery(images) {
  const preview = $("#listing-image-preview");
  if (!preview) return;
  preview.innerHTML = images.length ? images.map((src) => `<img src="${escapeHtml(src)}" alt="Gallery preview">`).join("") : `<p class="seller-empty">Upload one or more product images.</p>`;
}

async function renderSellerCentral() {
  const form = $("#listing-form");
  if (!form) return;

  const listingsGrid = $("#listing-admin-grid");
  const ordersGrid = $("#admin-orders-grid");
  const status = $("#listing-status");
  const existingImages = $('[name="existingImages"]', form);
  const imageInput = $('[name="imageFiles"]', form);

  const setStatus = (message) => { if (status) status.textContent = message; };
  const resetForm = () => {
    form.reset();
    $('[name="id"]', form).value = "";
    existingImages.value = "[]";
    $('[name="theme"]', form).value = "midnight";
    $('[name="featured"]', form).checked = false;
    const brand = $('[name="channels"][value="Brand Site"]', form);
    if (brand) brand.checked = true;
    previewGallery([]);
    setStatus("Ready to create a live product.");
  };

  async function refreshSummary() {
    try {
      const data = await api("/api/dashboard/summary");
      $("#listing-count").textContent = String(data.product_count).padStart(2, "0");
      $("#order-count").textContent = String(data.order_count).padStart(2, "0");
      $("#revenue-count").textContent = price(data.revenue);
    } catch {}
  }

  async function loadProducts() {
    const products = await api("/api/products");
    $("#listing-empty").hidden = products.length > 0;
    listingsGrid.innerHTML = products.map((product) => `
      <article class="listing-admin-card">
        <div class="listing-admin-visual has-image" style="--card-gradient:${escapeHtml(product.gradient)}">
          ${product.image ? `<img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}">` : ""}
        </div>
        <div class="listing-admin-copy">
          <div class="listing-admin-topline">
            <span class="tag">${escapeHtml(product.line)}</span>
            <span class="listing-admin-id">${escapeHtml(product.id)}</span>
          </div>
          <h3>${escapeHtml(product.name)}</h3>
          <p>${escapeHtml(product.description)}</p>
          <div class="product-price-row">
            <strong>${price(product.price)}</strong>
            ${product.compare_at_price ? `<span class="price-compare">${price(product.compare_at_price)}</span>` : ""}
          </div>
          <div class="listing-admin-meta">
            <span>${product.stock} in stock</span>
            ${product.badge ? `<span>${escapeHtml(product.badge)}</span>` : ""}
            ${product.featured ? `<span>Featured</span>` : ""}
          </div>
          <div class="gallery-mini-strip">
            ${(product.images || []).map((image) => `<img src="${escapeHtml(image)}" alt="${escapeHtml(product.name)}">`).join("")}
          </div>
        </div>
        <div class="listing-admin-actions">
          <button type="button" class="button button-secondary edit-product" data-product-id="${escapeHtml(product.id)}">Edit</button>
          <button type="button" class="button button-secondary delete-product" data-product-id="${escapeHtml(product.id)}">Delete</button>
        </div>
      </article>`).join("");
  }

  async function loadOrders() {
    const orders = await api("/api/admin/orders");
    ordersGrid.innerHTML = orders.length ? orders.map((order) => `
      <article class="admin-order-card">
        <div class="order-card-head">
          <div><span class="tag">${escapeHtml(order.status)}</span><h3>${escapeHtml(order.id)}</h3></div>
          <strong>${price(order.total)}</strong>
        </div>
        <p>${escapeHtml(order.customer_name)} | ${escapeHtml(order.email)}</p>
        <div class="order-items">
          ${order.items.map((item) => `<div class="order-item-row"><span>${escapeHtml(item.name)}</span><span>${item.quantity} x ${price(item.price)}</span></div>`).join("")}
        </div>
        <form class="admin-tracking-form" data-order-id="${escapeHtml(order.id)}">
          <label>Status<select name="status">${["Order Confirmed","Processing","Packed","Shipped","Out for Delivery","Delivered"].map((value) => `<option value="${escapeHtml(value)}" ${order.status === value ? "selected" : ""}>${escapeHtml(value)}</option>`).join("")}</select></label>
          <label>Carrier<input type="text" name="carrier" value="${escapeHtml(order.carrier || "")}"></label>
          <label>Tracking Number<input type="text" name="tracking_number" value="${escapeHtml(order.tracking_number || "")}"></label>
          <label class="seller-form-full">Tracking URL<input type="text" name="tracking_url" value="${escapeHtml(order.tracking_url || "")}"></label>
          <label class="seller-form-full">Admin Note<input type="text" name="admin_note" value="${escapeHtml(order.admin_note || "")}"></label>
          <div class="seller-form-actions seller-form-full"><button class="button button-primary" type="submit">Save Tracking</button></div>
        </form>
      </article>`).join("") : `<p class="seller-empty">No orders yet.</p>`;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const productId = $('[name="id"]', form).value;
    const method = productId ? "PUT" : "POST";
    const url = productId ? `/api/products/${encodeURIComponent(productId)}` : "/api/products";
    try {
      await api(url, { method, body: formData });
      await loadProducts();
      await refreshSummary();
      setStatus(productId ? "Product updated successfully." : "Product created successfully.");
      resetForm();
    } catch (error) {
      setStatus(error.message || "Unable to save product.");
    }
  });

  imageInput?.addEventListener("change", () => {
    const selected = Array.from(imageInput.files || []).map((file) => URL.createObjectURL(file));
    previewGallery(selected.length ? selected : parseArray(existingImages.value));
  });

  $("#listing-reset")?.addEventListener("click", resetForm);

  listingsGrid.addEventListener("click", async (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const productId = target.dataset.productId;
    if (!productId) return;
    if (target.classList.contains("delete-product")) {
      try {
        await api(`/api/products/${encodeURIComponent(productId)}`, { method: "DELETE" });
        await loadProducts();
        await refreshSummary();
        setStatus(`Product ${productId} removed.`);
      } catch (error) {
        setStatus(error.message || "Unable to delete product.");
      }
    }
    if (target.classList.contains("edit-product")) {
      try {
        const product = await api(`/api/products/${encodeURIComponent(productId)}`);
        $('[name="id"]', form).value = product.id;
        $('[name="name"]', form).value = product.name;
        $('[name="line"]', form).value = product.line;
        $('[name="description"]', form).value = product.description;
        $('[name="colors"]', form).value = product.colors;
        $('[name="sizes"]', form).value = product.sizes;
        $('[name="price"]', form).value = product.price;
        $('[name="compare_at_price"]', form).value = product.compare_at_price ?? "";
        $('[name="stock"]', form).value = product.stock;
        $('[name="badge"]', form).value = product.badge || "";
        $('[name="featured"]', form).checked = Boolean(product.featured);
        existingImages.value = JSON.stringify(product.images || []);
        const theme = Object.entries(gradientPresets).find(([, value]) => value === product.gradient);
        $('[name="theme"]', form).value = theme ? theme[0] : "midnight";
        $$('[name="channels"]', form).forEach((input) => {
          input.checked = (product.channels || []).includes(input.value);
        });
        imageInput.value = "";
        previewGallery(product.images || []);
        setStatus(`Editing ${product.name}. Save to update the storefront.`);
        form.scrollIntoView({ behavior: "smooth", block: "start" });
      } catch (error) {
        setStatus(error.message || "Unable to load product.");
      }
    }
  });

  ordersGrid.addEventListener("submit", async (event) => {
    const formNode = event.target;
    if (!(formNode instanceof HTMLFormElement) || !formNode.classList.contains("admin-tracking-form")) return;
    event.preventDefault();
    try {
      await api(`/api/orders/${encodeURIComponent(formNode.dataset.orderId)}/tracking`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(formNode).entries()))
      });
      await loadOrders();
      await refreshSummary();
      setStatus(`Tracking updated for ${formNode.dataset.orderId}.`);
    } catch (error) {
      setStatus(error.message || "Unable to update tracking.");
    }
  });

  resetForm();
  await loadProducts();
  await loadOrders();
  await refreshSummary();
}

$$("#current-year").forEach((node) => node.textContent = new Date().getFullYear());

const menuToggle = $(".menu-toggle");
const siteHeader = $(".site-header");
if (menuToggle && siteHeader) {
  menuToggle.addEventListener("click", () => {
    const open = siteHeader.classList.toggle("nav-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
}

ensureCart();
ensureAccountLink();
loadCustomerSession();
renderCart();
window.addEventListener("cart:updated", renderCart);
renderStorefront();
renderProductPage();
renderCheckout();
renderMyOrders();
renderAccountPage();
renderSellerCentral();
initHomeEffects();
initPremiumInteractions();
