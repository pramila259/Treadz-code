const gradientPresets = {
  midnight: "linear-gradient(135deg, #162a42, #ff7a00)",
  graphite: "linear-gradient(135deg, #101820, #475f74)",
  sand: "linear-gradient(135deg, #a16c3b, #ead0a9)",
  cloud: "linear-gradient(135deg, #7d8fa1, #d4dde5)",
  cobalt: "linear-gradient(135deg, #132f4a, #4f7fa8)",
  ember: "linear-gradient(135deg, #8a4f2a, #d18b44)"
};

const orderStatuses = [
  "Order Confirmed",
  "Processing",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered"
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const state = {
  products: [],
  orders: [],
  summary: null,
  settings: null,
  activeView: "overview",
  selectedOrderId: null
};

let previewUrls = [];

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function localeForCurrency(currency) {
  return currency === "INR" ? "en-IN" : "en-US";
}

function money(value) {
  const currency = String(state.settings?.currency_code || "INR").toUpperCase();
  return new Intl.NumberFormat(localeForCurrency(currency), {
    style: "currency",
    currency,
    maximumFractionDigits: 0
  }).format(Number(value || 0));
}

function shortDate(value) {
  if (!value) return "Just now";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Just now";
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(date);
}

function shortDateTime(value) {
  if (!value) return "Just now";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Just now";
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);
}

function parseArray(value) {
  try {
    const parsed = JSON.parse(value || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function field(form, name) {
  return form?.elements?.namedItem(name);
}

function normalizeProduct(product) {
  const images = Array.isArray(product.images) && product.images.length
    ? product.images.filter(Boolean)
    : [product.image].filter(Boolean);

  return {
    ...product,
    images,
    image: product.image || images[0] || "",
    price: Number(product.price || 0),
    compare_at_price: product.compare_at_price == null ? null : Number(product.compare_at_price),
    stock: Number(product.stock || 0),
    featured: Boolean(product.featured),
    channels: Array.isArray(product.channels) ? product.channels : []
  };
}

function normalizeOrder(order) {
  return {
    ...order,
    items: Array.isArray(order.items) ? order.items : [],
    subtotal: Number(order.subtotal || 0),
    shipping: Number(order.shipping || 0),
    discount: Number(order.discount || 0),
    total: Number(order.total || 0)
  };
}

function toneStatus(node, message, tone = "neutral") {
  if (!node) return;
  node.textContent = message;
  node.dataset.tone = tone;
}

async function api(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: "Request failed." }));
    throw new Error(error.error || "Request failed.");
  }
  return response.status === 204 ? null : response.json();
}

function revokePreviewUrls() {
  previewUrls.forEach((url) => URL.revokeObjectURL(url));
  previewUrls = [];
}

function gradientKey(gradient) {
  const match = Object.entries(gradientPresets).find(([, value]) => value === gradient);
  return match ? match[0] : "midnight";
}

function setActiveView(nextView) {
  state.activeView = nextView;

  $$(".admin-nav-link").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.adminTarget === nextView);
  });

  $$(".admin-view").forEach((section) => {
    section.classList.toggle("is-active", section.dataset.adminView === nextView);
  });

  history.replaceState(null, "", `#${nextView}`);
}

function initAdminNav() {
  $$(".admin-nav-link").forEach((button) => {
    button.addEventListener("click", () => {
      setActiveView(button.dataset.adminTarget || "overview");
    });
  });

  const initialView = location.hash.replace("#", "");
  if ($(`.admin-view[data-admin-view="${initialView}"]`)) {
    setActiveView(initialView);
  }
}

function uniqueCustomers() {
  const customers = new Map();

  state.orders.forEach((order) => {
    const key = String(order.email || "").trim().toLowerCase() || order.id;
    const current = customers.get(key) || {
      customer_name: order.customer_name,
      email: order.email,
      phone: order.phone,
      orders: 0,
      spend: 0,
      last_order_at: order.created_at,
      last_status: order.status,
      last_order_id: order.id,
      cities: new Set(),
      items: 0
    };

    current.customer_name = current.customer_name || order.customer_name;
    current.phone = current.phone || order.phone;
    current.orders += 1;
    current.spend += Number(order.total || 0);
    current.items += order.items.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
    current.last_status = order.status;
    current.last_order_id = order.id;
    current.last_order_at = new Date(order.created_at) > new Date(current.last_order_at) ? order.created_at : current.last_order_at;
    if (order.city) current.cities.add(order.city);
    customers.set(key, current);
  });

  return Array.from(customers.values())
    .map((entry) => ({
      ...entry,
      cities: Array.from(entry.cities)
    }))
    .sort((left, right) => right.spend - left.spend);
}

function topProducts(limit = 5) {
  const products = new Map();

  state.orders.forEach((order) => {
    order.items.forEach((item) => {
      const key = String(item.id || item.name || `${order.id}-${products.size}`);
      const current = products.get(key) || {
        name: item.name || "Unnamed product",
        quantity: 0,
        revenue: 0
      };

      const quantity = Number(item.quantity || 0);
      current.quantity += quantity;
      current.revenue += Number(item.price || 0) * quantity;
      products.set(key, current);
    });
  });

  return Array.from(products.values())
    .sort((left, right) => right.revenue - left.revenue)
    .slice(0, limit);
}

function orderStatusBreakdown() {
  const counts = new Map(orderStatuses.map((status) => [status, 0]));
  state.orders.forEach((order) => {
    counts.set(order.status, (counts.get(order.status) || 0) + 1);
  });

  return Array.from(counts.entries())
    .map(([status, count]) => ({ status, count }))
    .filter((entry) => entry.count > 0);
}

function lowStockProducts(limit = 6) {
  return state.products
    .filter((product) => product.stock <= 10)
    .sort((left, right) => left.stock - right.stock)
    .slice(0, limit);
}

function storeInsights() {
  const revenue = Number(state.summary?.revenue || 0);
  const orderCount = Number(state.summary?.order_count || state.orders.length || 0);
  const featuredCount = state.products.filter((product) => product.featured).length;
  const liveStockUnits = state.products.reduce((sum, product) => sum + Number(product.stock || 0), 0);
  const averageOrderValue = orderCount ? revenue / orderCount : 0;
  const topCustomer = uniqueCustomers()[0];

  return [
    {
      label: "Average order value",
      value: money(averageOrderValue),
      note: "Customer checkout average"
    },
    {
      label: "Featured products",
      value: `${featuredCount}`,
      note: "Highlighted on the storefront"
    },
    {
      label: "Live stock units",
      value: `${liveStockUnits}`,
      note: "Total sellable inventory"
    },
    {
      label: "Top customer",
      value: topCustomer ? topCustomer.customer_name || topCustomer.email : "No customers yet",
      note: topCustomer ? `${topCustomer.orders} orders | ${money(topCustomer.spend)}` : "Start taking orders to populate this view"
    }
  ];
}

function updateOverviewMetrics() {
  const summary = state.summary || {};
  $("#metric-products").textContent = String(summary.product_count ?? state.products.length);
  $("#metric-orders").textContent = String(summary.order_count ?? state.orders.length);
  $("#metric-customers").textContent = String(summary.customer_count ?? uniqueCustomers().length);
  $("#metric-revenue").textContent = money(summary.revenue ?? 0);
  $("#metric-open-orders").textContent = String(summary.open_orders ?? 0);
  $("#metric-low-stock").textContent = String(summary.low_stock_count ?? lowStockProducts().length);
}

function renderOverview() {
  updateOverviewMetrics();

  const recentOrders = $("#overview-recent-orders");
  recentOrders.innerHTML = state.orders.slice(0, 5).map((order) => `
    <article class="admin-list-item">
      <div>
        <strong>${escapeHtml(order.id)}</strong>
        <p>${escapeHtml(order.customer_name)} | ${escapeHtml(order.email)}</p>
      </div>
      <div class="admin-list-aside">
        <span class="admin-pill">${escapeHtml(order.status)}</span>
        <strong>${money(order.total)}</strong>
        <small>${escapeHtml(shortDateTime(order.created_at))}</small>
      </div>
    </article>
  `).join("") || `<p class="admin-empty">No orders have been placed yet.</p>`;

  const lowStock = $("#overview-low-stock");
  lowStock.innerHTML = lowStockProducts().map((product) => `
    <article class="admin-list-item">
      <div>
        <strong>${escapeHtml(product.name)}</strong>
        <p>${escapeHtml(product.line)} | ${escapeHtml(product.colors)}</p>
      </div>
      <div class="admin-list-aside">
        <span class="admin-pill admin-pill-warn">${product.stock} left</span>
      </div>
    </article>
  `).join("") || `<p class="admin-empty">Inventory looks healthy. No low-stock products right now.</p>`;
}

function renderProducts() {
  const search = String($("#product-search")?.value || "").trim().toLowerCase();
  const list = $("#admin-products-list");
  const products = state.products.filter((product) => {
    if (!search) return true;
    return [
      product.name,
      product.line,
      product.colors,
      product.sizes,
      product.badge
    ].join(" ").toLowerCase().includes(search);
  });

  $("#admin-products-summary").textContent = `${products.length} product${products.length === 1 ? "" : "s"} in catalog`;

  list.innerHTML = products.map((product) => `
    <tr>
      <td>
        <div class="admin-product-row">
          <div class="admin-product-row-media" style="--admin-gradient:${escapeHtml(product.gradient)}">
            ${product.image ? `<img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}">` : `<span>No image</span>`}
          </div>
          <div>
            <strong>${escapeHtml(product.name)}</strong>
            <p>${escapeHtml(product.description.slice(0, 72))}${product.description.length > 72 ? "..." : ""}</p>
          </div>
        </div>
      </td>
      <td>${escapeHtml(product.line)}</td>
      <td>
        <strong>${money(product.price)}</strong>
        ${product.compare_at_price ? `<div class="admin-muted-strike">${money(product.compare_at_price)}</div>` : ""}
      </td>
      <td>${product.stock}</td>
      <td>
        <div class="admin-card-tags">
          ${product.featured ? `<span>Featured</span>` : `<span>Active</span>`}
          ${product.badge ? `<span>${escapeHtml(product.badge)}</span>` : ""}
        </div>
      </td>
      <td>
        <div class="admin-table-actions">
          <button class="button button-primary" type="button" data-action="edit-product" data-product-id="${escapeHtml(product.id)}">Edit</button>
          <button class="button button-secondary" type="button" data-action="delete-product" data-product-id="${escapeHtml(product.id)}">Delete</button>
        </div>
      </td>
    </tr>
  `).join("") || `<tr><td colspan="6"><p class="admin-empty">No products match the current search.</p></td></tr>`;
}

function renderOrders() {
  const filter = $("#order-status-filter")?.value || "all";
  const query = String($("#order-search")?.value || "").trim().toLowerCase();
  const list = $("#admin-orders-list");
  const detail = $("#admin-order-detail");

  const filteredOrders = state.orders.filter((order) => {
    const matchesStatus = filter === "all" || order.status === filter;
    if (!matchesStatus) return false;
    if (!query) return true;
    return [
      order.id,
      order.customer_name,
      order.email,
      order.phone,
      order.city,
      order.state,
      order.status
    ].join(" ").toLowerCase().includes(query);
  });

  if (!filteredOrders.some((order) => order.id === state.selectedOrderId)) {
    state.selectedOrderId = filteredOrders[0]?.id || null;
  }

  const selectedOrder = filteredOrders.find((order) => order.id === state.selectedOrderId) || null;

  list.innerHTML = filteredOrders.map((order) => {
    const itemCount = order.items.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
    return `
      <button class="admin-order-row ${order.id === state.selectedOrderId ? "is-active" : ""}" type="button" data-order-id="${escapeHtml(order.id)}">
        <div class="admin-order-row-top">
          <strong>${escapeHtml(order.id)}</strong>
          <span class="admin-pill">${escapeHtml(order.status)}</span>
        </div>
        <div class="admin-order-row-meta">
          <span>${escapeHtml(order.customer_name)}</span>
          <span>${escapeHtml(shortDate(order.created_at))}</span>
        </div>
        <div class="admin-order-row-meta">
          <span>${itemCount} item(s)</span>
          <strong>${money(order.total)}</strong>
        </div>
      </button>
    `;
  }).join("") || `<p class="admin-empty">No orders match the current filters.</p>`;

  detail.innerHTML = selectedOrder ? `
    <article class="admin-order-detail-card">
      <div class="admin-order-head">
        <div>
          <div class="admin-card-topline">
            <span class="admin-pill">${escapeHtml(selectedOrder.status)}</span>
            <span class="admin-order-date">${escapeHtml(shortDateTime(selectedOrder.created_at))}</span>
          </div>
          <h3>${escapeHtml(selectedOrder.id)}</h3>
          <p>${escapeHtml(selectedOrder.customer_name)} | ${escapeHtml(selectedOrder.email)} | ${escapeHtml(selectedOrder.phone)}</p>
        </div>
        <div class="admin-order-total">
          <strong>${money(selectedOrder.total)}</strong>
          <span>${selectedOrder.items.reduce((sum, item) => sum + Number(item.quantity || 0), 0)} item(s)</span>
        </div>
      </div>
      <div class="admin-order-layout">
        <div class="admin-order-block">
          <h4>Items</h4>
          <div class="admin-order-items">
            ${selectedOrder.items.map((item) => `
              <div class="admin-order-item">
                <span>${escapeHtml(item.name)}</span>
                <span>${Number(item.quantity || 0)} x ${money(item.price)}</span>
              </div>
            `).join("")}
          </div>
        </div>
        <div class="admin-order-block">
          <h4>Delivery</h4>
          <p>${escapeHtml(selectedOrder.address_line1)}</p>
          ${selectedOrder.address_line2 ? `<p>${escapeHtml(selectedOrder.address_line2)}</p>` : ""}
          <p>${escapeHtml(`${selectedOrder.city}, ${selectedOrder.state} ${selectedOrder.postal_code}`)}</p>
          <p>${escapeHtml(selectedOrder.country)}</p>
        </div>
      </div>
      <div class="admin-order-layout">
        <div class="admin-order-block">
          <h4>Payment</h4>
          <p><strong>Method:</strong> ${escapeHtml(selectedOrder.payment_method || "Razorpay")}</p>
          <p><strong>Coupon:</strong> ${escapeHtml(selectedOrder.coupon_code || "None")}</p>
          <p><strong>Subtotal:</strong> ${money(selectedOrder.subtotal)}</p>
          <p><strong>Discount:</strong> ${money(selectedOrder.discount)}</p>
          <p><strong>Shipping:</strong> ${money(selectedOrder.shipping)}</p>
        </div>
        <div class="admin-order-block">
          <h4>Shipment</h4>
          <p><strong>Carrier:</strong> ${escapeHtml(selectedOrder.carrier || "Not added yet")}</p>
          <p><strong>Tracking:</strong> ${escapeHtml(selectedOrder.tracking_number || "Pending")}</p>
          <p><strong>Tracking URL:</strong> ${selectedOrder.tracking_url ? `<a href="${escapeHtml(selectedOrder.tracking_url)}" target="_blank" rel="noreferrer">Open tracking</a>` : "Pending"}</p>
        </div>
        <div class="admin-order-block">
          <h4>Internal Note</h4>
          <p>${escapeHtml(selectedOrder.admin_note || "No internal note added yet.")}</p>
        </div>
      </div>
      <form class="admin-tracking-form" data-order-id="${escapeHtml(selectedOrder.id)}">
        <label>
          Status
          <select name="status">
            ${orderStatuses.map((status) => `<option value="${escapeHtml(status)}" ${status === selectedOrder.status ? "selected" : ""}>${escapeHtml(status)}</option>`).join("")}
          </select>
        </label>
        <label>
          Carrier
          <input type="text" name="carrier" value="${escapeHtml(selectedOrder.carrier || "")}" placeholder="Delhivery / Blue Dart">
        </label>
        <label>
          Tracking Number
          <input type="text" name="tracking_number" value="${escapeHtml(selectedOrder.tracking_number || "")}" placeholder="Shipment reference">
        </label>
        <label class="admin-form-wide">
          Tracking URL
          <input type="url" name="tracking_url" value="${escapeHtml(selectedOrder.tracking_url || "")}" placeholder="https://">
        </label>
        <label class="admin-form-wide">
          Admin Note
          <input type="text" name="admin_note" value="${escapeHtml(selectedOrder.admin_note || "")}" placeholder="Internal order note">
        </label>
        <div class="admin-form-wide admin-card-actions">
          <button class="button button-primary" type="submit">Save Fulfillment</button>
        </div>
      </form>
    </article>
  ` : `<p class="admin-empty">Select an order to manage shipment and customer details.</p>`;

  toneStatus($("#admin-orders-status"), `${filteredOrders.length} order(s) in view.`, "neutral");
}

function renderCustomers() {
  const search = String($("#customer-search")?.value || "").trim().toLowerCase();
  const list = $("#admin-customers-list");
  const customers = uniqueCustomers().filter((customer) => {
    if (!search) return true;
    return [
      customer.customer_name,
      customer.email,
      customer.phone,
      customer.cities.join(" ")
    ].join(" ").toLowerCase().includes(search);
  });

  list.innerHTML = customers.map((customer) => `
    <article class="admin-customer-card">
      <div class="admin-card-topline">
        <span class="admin-pill">Customer</span>
        <span class="admin-order-date">Last order ${escapeHtml(shortDate(customer.last_order_at))}</span>
      </div>
      <h3>${escapeHtml(customer.customer_name || customer.email)}</h3>
      <p>${escapeHtml(customer.email)} | ${escapeHtml(customer.phone || "No phone saved")}</p>
      <div class="admin-customer-stats">
        <div>
          <span>Orders</span>
          <strong>${customer.orders}</strong>
        </div>
        <div>
          <span>Spend</span>
          <strong>${money(customer.spend)}</strong>
        </div>
        <div>
          <span>Items</span>
          <strong>${customer.items}</strong>
        </div>
      </div>
      <div class="admin-card-tags">
        ${customer.cities.slice(0, 3).map((city) => `<span>${escapeHtml(city)}</span>`).join("")}
        <span>${escapeHtml(customer.last_status)}</span>
      </div>
      <p class="admin-subtle">Latest order: ${escapeHtml(customer.last_order_id)}</p>
    </article>
  `).join("") || `<p class="admin-empty">No customers match the current search.</p>`;
}

function renderAnalytics() {
  const topProductsList = $("#analytics-top-products");
  topProductsList.innerHTML = topProducts().map((product) => `
    <article class="admin-list-item">
      <div>
        <strong>${escapeHtml(product.name)}</strong>
        <p>${product.quantity} units sold</p>
      </div>
      <div class="admin-list-aside">
        <strong>${money(product.revenue)}</strong>
      </div>
    </article>
  `).join("") || `<p class="admin-empty">Top products will appear after orders are placed.</p>`;

  const statusList = $("#analytics-status-breakdown");
  statusList.innerHTML = orderStatusBreakdown().map((entry) => `
    <article class="admin-list-item">
      <div>
        <strong>${escapeHtml(entry.status)}</strong>
        <p>Orders in this state</p>
      </div>
      <div class="admin-list-aside">
        <span class="admin-pill">${entry.count}</span>
      </div>
    </article>
  `).join("") || `<p class="admin-empty">No fulfillment data available yet.</p>`;

  const insights = $("#analytics-insights");
  insights.innerHTML = storeInsights().map((entry) => `
    <article class="admin-list-item">
      <div>
        <strong>${escapeHtml(entry.label)}</strong>
        <p>${escapeHtml(entry.note)}</p>
      </div>
      <div class="admin-list-aside">
        <strong>${escapeHtml(entry.value)}</strong>
      </div>
    </article>
  `).join("");
}

function fillSettingsForm() {
  const form = $("#admin-settings-form");
  if (!form || !state.settings) return;

  field(form, "store_name").value = state.settings.store_name || "TREADZ";
  field(form, "support_email").value = state.settings.support_email || "";
  field(form, "support_phone").value = state.settings.support_phone || "";
  field(form, "currency_code").value = state.settings.currency_code || "INR";
  field(form, "announcement_bar").value = state.settings.announcement_bar || "";
  field(form, "shipping_message").value = state.settings.shipping_message || "";
  field(form, "returns_message").value = state.settings.returns_message || "";

  const title = state.settings.store_name || "TREADZ";
  $("#admin-store-title").textContent = `${title} Commerce OS`;
  $("#admin-store-subtitle").textContent = state.settings.announcement_bar || "Manage the brand storefront, product catalog, customer orders, and post-purchase operations.";
  document.title = `${title} Seller Central | Commerce Admin`;
}

function previewGallery(images) {
  const gallery = $("#admin-product-gallery");
  if (!gallery) return;

  gallery.innerHTML = images.length
    ? images.map((src) => `<img src="${escapeHtml(src)}" alt="Product gallery preview">`).join("")
    : `<p class="admin-empty">Upload multiple product images to build the listing gallery.</p>`;
}

function addTokenValue(input, value) {
  if (!(input instanceof HTMLInputElement)) return;
  const existing = input.value
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);

  if (!existing.some((entry) => entry.toLowerCase() === value.toLowerCase())) {
    existing.push(value);
  }

  input.value = existing.join(", ");
  input.dispatchEvent(new Event("input", { bubbles: true }));
}

function syncThemeButtons(theme) {
  $$(".admin-theme-swatch").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.theme === theme);
  });
}

function currentGallerySources(form) {
  if (previewUrls.length) {
    return previewUrls;
  }

  return parseArray(field(form, "existingImages").value);
}

function updateProductPreview() {
  const form = $("#admin-product-form");
  if (!form) return;

  const theme = field(form, "theme").value || "midnight";
  const gallery = currentGallerySources(form);
  const image = $("#admin-preview-image");
  const placeholder = $("#admin-preview-placeholder");
  const media = $("#admin-preview-media");
  const name = String(field(form, "name").value || "").trim();
  const line = String(field(form, "line").value || "").trim();
  const description = String(field(form, "description").value || "").trim();
  const badge = String(field(form, "badge").value || "").trim();
  const priceValue = field(form, "price").value;
  const compareValue = field(form, "compare_at_price").value;
  const stockValue = field(form, "stock").value;

  $("#admin-preview-card").style.setProperty("--admin-gradient", gradientPresets[theme] || gradientPresets.midnight);
  $("#admin-preview-name").textContent = name || "Product Name";
  $("#admin-preview-line").textContent = line || "Product Line";
  $("#admin-preview-description").textContent = description || "Description preview will appear here as you type.";
  $("#admin-preview-price").textContent = money(Number(priceValue || 0));
  $("#admin-preview-compare").textContent = compareValue ? money(Number(compareValue)) : "";
  $("#admin-preview-stock").textContent = `${Number(stockValue || 0)} in stock`;

  const badgeNode = $("#admin-preview-badge");
  badgeNode.textContent = badge || "Badge";
  badgeNode.hidden = !badge;

  if (gallery.length) {
    image.src = gallery[0];
    image.hidden = false;
    placeholder.hidden = true;
    media.classList.add("has-image");
  } else {
    image.removeAttribute("src");
    image.hidden = true;
    placeholder.hidden = false;
    media.classList.remove("has-image");
  }

  const descriptionCount = $("#admin-description-count");
  if (descriptionCount) {
    descriptionCount.textContent = String(description.length);
  }

  syncThemeButtons(theme);
}

function resetProductForm() {
  const form = $("#admin-product-form");
  if (!form) return;

  revokePreviewUrls();
  form.reset();
  field(form, "id").value = "";
  field(form, "existingImages").value = "[]";
  field(form, "theme").value = "midnight";
  field(form, "featured").checked = false;
  $$('[name="channels"]', form).forEach((input) => {
    input.checked = input.value === "Brand Site";
  });
  previewGallery([]);
  updateProductPreview();
  syncThemeButtons("midnight");
  toneStatus($("#admin-product-status"), "Ready to create a live product.", "neutral");
}

function populateProductForm(productId) {
  const form = $("#admin-product-form");
  const product = state.products.find((entry) => entry.id === productId);
  if (!form || !product) return;

  revokePreviewUrls();
  field(form, "id").value = product.id;
  field(form, "name").value = product.name;
  field(form, "line").value = product.line;
  field(form, "description").value = product.description;
  field(form, "colors").value = product.colors;
  field(form, "sizes").value = product.sizes;
  field(form, "price").value = product.price;
  field(form, "compare_at_price").value = product.compare_at_price ?? "";
  field(form, "stock").value = product.stock;
  field(form, "badge").value = product.badge || "";
  field(form, "theme").value = gradientKey(product.gradient);
  field(form, "featured").checked = Boolean(product.featured);
  field(form, "existingImages").value = JSON.stringify(product.images || []);
  $$('[name="channels"]', form).forEach((input) => {
    input.checked = (product.channels || []).includes(input.value);
  });
  if (!$$('[name="channels"]:checked', form).length) {
    const brandSite = $('[name="channels"][value="Brand Site"]', form);
    if (brandSite) brandSite.checked = true;
  }
  field(form, "imageFiles").value = "";
  previewGallery(product.images || []);
  updateProductPreview();
  toneStatus($("#admin-product-status"), `Editing ${product.name}. Save to update it everywhere.`, "success");
  setActiveView("products");
  form.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function refreshAdminData() {
  const [products, orders, summary, settings] = await Promise.all([
    api("/api/products"),
    api("/api/admin/orders"),
    api("/api/dashboard/summary"),
    api("/api/admin/settings")
  ]);

  state.products = products.map(normalizeProduct);
  state.orders = orders.map(normalizeOrder);
  state.summary = summary;
  state.settings = settings;
  if (!state.selectedOrderId || !state.orders.some((order) => order.id === state.selectedOrderId)) {
    state.selectedOrderId = state.orders[0]?.id || null;
  }

  renderOverview();
  renderProducts();
  renderOrders();
  renderCustomers();
  renderAnalytics();
  fillSettingsForm();
}

function bindProductTools() {
  const form = $("#admin-product-form");
  const fileInput = $('[name="imageFiles"]', form);
  const search = $("#product-search");
  const resetButton = $("#admin-product-reset");

  fileInput?.addEventListener("change", () => {
    revokePreviewUrls();
    const files = Array.from(fileInput.files || []);
    previewUrls = files.map((file) => URL.createObjectURL(file));
    previewGallery(previewUrls.length ? previewUrls : parseArray(field(form, "existingImages").value));
    updateProductPreview();
  });

  search?.addEventListener("input", renderProducts);
  resetButton?.addEventListener("click", resetProductForm);
  form?.addEventListener("input", updateProductPreview);

  $("#admin-theme-grid")?.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const button = target.closest(".admin-theme-swatch");
    if (!(button instanceof HTMLButtonElement)) return;
    field(form, "theme").value = button.dataset.theme || "midnight";
    updateProductPreview();
  });

  $$(".admin-chip-row").forEach((row) => {
    row.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement) || !target.classList.contains("admin-chip-button")) return;
      const targetName = row.dataset.chipTarget;
      const value = target.dataset.addValue;
      if (!targetName || !value) return;
      addTokenValue(field(form, targetName), value);
    });
  });

  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    formData.set("gradient", gradientPresets[formData.get("theme")] || gradientPresets.midnight);

    const productId = String(formData.get("id") || "").trim();
    const url = productId ? `/api/products/${encodeURIComponent(productId)}` : "/api/products";
    const method = productId ? "PUT" : "POST";

    try {
      await api(url, { method, body: formData });
      await refreshAdminData();
      resetProductForm();
      toneStatus($("#admin-product-status"), productId ? "Product updated successfully." : "Product created successfully.", "success");
    } catch (error) {
      toneStatus($("#admin-product-status"), error.message || "Unable to save product.", "error");
    }
  });

  $("#admin-products-list")?.addEventListener("click", async (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const actionNode = target.closest("[data-action][data-product-id]");
    if (!(actionNode instanceof HTMLElement)) return;
    const action = actionNode.dataset.action;
    const productId = actionNode.dataset.productId;
    if (!action || !productId) return;

    if (action === "edit-product") {
      populateProductForm(productId);
      return;
    }

    if (action === "delete-product") {
      const product = state.products.find((entry) => entry.id === productId);
      const shouldDelete = window.confirm(`Delete ${product?.name || "this product"} from the catalog?`);
      if (!shouldDelete) return;

      try {
        await api(`/api/products/${encodeURIComponent(productId)}`, { method: "DELETE" });
        await refreshAdminData();
        toneStatus($("#admin-product-status"), `${product?.name || "Product"} deleted.`, "success");
      } catch (error) {
        toneStatus($("#admin-product-status"), error.message || "Unable to delete product.", "error");
      }
    }
  });

  updateProductPreview();
}

function bindOrderTools() {
  $("#order-status-filter")?.addEventListener("change", renderOrders);
  $("#order-search")?.addEventListener("input", renderOrders);

  $("#admin-orders-list")?.addEventListener("submit", async (event) => {
    event.preventDefault();
  });

  $("#admin-orders-list")?.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const button = target.closest(".admin-order-row");
    if (!(button instanceof HTMLButtonElement)) return;
    state.selectedOrderId = button.dataset.orderId || null;
    renderOrders();
  });

  $("#admin-order-detail")?.addEventListener("submit", async (event) => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement) || !form.classList.contains("admin-tracking-form")) return;
    event.preventDefault();

    try {
      await api(`/api/orders/${encodeURIComponent(form.dataset.orderId)}/tracking`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries()))
      });
      await refreshAdminData();
      setActiveView("orders");
      toneStatus($("#admin-orders-status"), `Fulfillment updated for ${form.dataset.orderId}.`, "success");
    } catch (error) {
      toneStatus($("#admin-orders-status"), error.message || "Unable to update fulfillment.", "error");
    }
  });
}

function bindCustomerTools() {
  $("#customer-search")?.addEventListener("input", renderCustomers);
}

function bindSettingsTools() {
  const form = $("#admin-settings-form");
  form?.addEventListener("submit", async (event) => {
    event.preventDefault();

    try {
      const payload = Object.fromEntries(new FormData(form).entries());
      state.settings = await api("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      fillSettingsForm();
      renderOverview();
      renderAnalytics();
      toneStatus($("#admin-settings-status"), "Store settings updated successfully.", "success");
    } catch (error) {
      toneStatus($("#admin-settings-status"), error.message || "Unable to save settings.", "error");
    }
  });
}

async function initAdmin() {
  if (document.body?.dataset.page !== "seller-central") return;

  initAdminNav();
  bindProductTools();
  bindOrderTools();
  bindCustomerTools();
  bindSettingsTools();
  resetProductForm();
  toneStatus($("#admin-settings-status"), "Store settings ready to update.", "neutral");
  toneStatus($("#admin-orders-status"), "Tracking and fulfillment updates will appear here.", "neutral");

  try {
    await refreshAdminData();
  } catch (error) {
    toneStatus($("#admin-product-status"), error.message || "Unable to load admin data.", "error");
    toneStatus($("#admin-settings-status"), error.message || "Unable to load admin data.", "error");
    toneStatus($("#admin-orders-status"), error.message || "Unable to load admin data.", "error");
    $("#overview-recent-orders").innerHTML = `<p class="admin-empty">Admin data could not be loaded. Check the server connection and reload.</p>`;
    $("#overview-low-stock").innerHTML = `<p class="admin-empty">Inventory data is unavailable right now.</p>`;
  }
}

initAdmin();
