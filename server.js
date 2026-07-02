require("dotenv").config();

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const express = require("express");
const multer = require("multer");
const { Pool } = require("pg");

const app = express();
const port = Number(process.env.PORT || 3000);
const uploadsDirectory = path.join(__dirname, "uploads");
const authTokenStorageKey = "treadz-auth-token";
const oauthStates = new Map();
let databaseAvailable = true;

const fallbackStore = {
  products: [],
  orders: [],
  customers: [],
  sessions: [],
  settings: {
    store_name: "TREADZ",
    support_email: "sales@treadz.in",
    support_phone: "+91 00000 00000",
    announcement_bar: "New season live now.",
    shipping_message: "Free shipping across India on flagship drops.",
    returns_message: "Easy exchanges within 7 days.",
    currency_code: "INR",
    updated_at: new Date().toISOString()
  }
};

fs.mkdirSync(uploadsDirectory, { recursive: true });

const pool = new Pool({
  host: process.env.PGHOST,
  database: process.env.PGDATABASE,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  ssl: process.env.PGSSLMODE === "require" ? { rejectUnauthorized: false } : false,
  enableChannelBinding: process.env.PGCHANNELBINDING === "require"
});

const schemaSql = `
  CREATE TABLE IF NOT EXISTS product_listings (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    line TEXT NOT NULL,
    description TEXT NOT NULL,
    colors TEXT NOT NULL,
    sizes TEXT NOT NULL,
    image TEXT NOT NULL DEFAULT '',
    images JSONB NOT NULL DEFAULT '[]'::jsonb,
    gradient TEXT NOT NULL,
    price NUMERIC(10,2) NOT NULL DEFAULT 0,
    compare_at_price NUMERIC(10,2),
    stock INTEGER NOT NULL DEFAULT 0,
    badge TEXT NOT NULL DEFAULT '',
    featured BOOLEAN NOT NULL DEFAULT FALSE,
    channels JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );

  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    customer_id TEXT,
    customer_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    address_line1 TEXT NOT NULL,
    address_line2 TEXT NOT NULL DEFAULT '',
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    postal_code TEXT NOT NULL,
    country TEXT NOT NULL DEFAULT 'India',
    status TEXT NOT NULL DEFAULT 'Order Confirmed',
    tracking_number TEXT NOT NULL DEFAULT '',
    tracking_url TEXT NOT NULL DEFAULT '',
    carrier TEXT NOT NULL DEFAULT '',
    admin_note TEXT NOT NULL DEFAULT '',
    payment_method TEXT NOT NULL DEFAULT 'Razorpay',
    coupon_code TEXT NOT NULL DEFAULT '',
    items JSONB NOT NULL,
    subtotal NUMERIC(10,2) NOT NULL,
    shipping NUMERIC(10,2) NOT NULL DEFAULT 0,
    discount NUMERIC(10,2) NOT NULL DEFAULT 0,
    total NUMERIC(10,2) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );

  ALTER TABLE product_listings ADD COLUMN IF NOT EXISTS images JSONB NOT NULL DEFAULT '[]'::jsonb;
  ALTER TABLE product_listings ADD COLUMN IF NOT EXISTS price NUMERIC(10,2) NOT NULL DEFAULT 0;
  ALTER TABLE product_listings ADD COLUMN IF NOT EXISTS compare_at_price NUMERIC(10,2);
  ALTER TABLE product_listings ADD COLUMN IF NOT EXISTS stock INTEGER NOT NULL DEFAULT 0;
  ALTER TABLE product_listings ADD COLUMN IF NOT EXISTS badge TEXT NOT NULL DEFAULT '';
  ALTER TABLE product_listings ADD COLUMN IF NOT EXISTS featured BOOLEAN NOT NULL DEFAULT FALSE;
  ALTER TABLE orders ADD COLUMN IF NOT EXISTS customer_id TEXT;
  ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_method TEXT NOT NULL DEFAULT 'Razorpay';
  ALTER TABLE orders ADD COLUMN IF NOT EXISTS coupon_code TEXT NOT NULL DEFAULT '';
  ALTER TABLE orders ADD COLUMN IF NOT EXISTS discount NUMERIC(10,2) NOT NULL DEFAULT 0;

  CREATE TABLE IF NOT EXISTS customers (
    id TEXT PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE,
    phone TEXT UNIQUE,
    password_hash TEXT NOT NULL,
    auth_mode TEXT NOT NULL DEFAULT 'email',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );

  CREATE TABLE IF NOT EXISTS auth_sessions (
    token TEXT PRIMARY KEY,
    customer_id TEXT NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expires_at TIMESTAMPTZ NOT NULL
  );

  CREATE TABLE IF NOT EXISTS admin_settings (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    store_name TEXT NOT NULL DEFAULT 'TREADZ',
    support_email TEXT NOT NULL DEFAULT 'sales@treadz.in',
    support_phone TEXT NOT NULL DEFAULT '+91 00000 00000',
    announcement_bar TEXT NOT NULL DEFAULT 'New season live now.',
    shipping_message TEXT NOT NULL DEFAULT 'Free shipping across India on flagship drops.',
    returns_message TEXT NOT NULL DEFAULT 'Easy exchanges within 7 days.',
    currency_code TEXT NOT NULL DEFAULT 'INR',
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );

  INSERT INTO admin_settings (id)
  VALUES (1)
  ON CONFLICT (id) DO NOTHING;
`;

function parseJsonArray(value, fallback = []) {
  if (Array.isArray(value)) {
    return value;
  }

  if (typeof value !== "string" || !value.trim()) {
    return fallback;
  }

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function parseChannels(value) {
  if (Array.isArray(value)) {
    return value.map((entry) => String(entry).trim()).filter(Boolean);
  }

  if (typeof value === "string" && value.trim()) {
    return [value.trim()];
  }

  return [];
}

function parseNumber(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function parseInteger(value, fallback = 0) {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function parseBoolean(value) {
  return value === true || value === "true" || value === "on" || value === "1";
}

function normalizeEmail(value) {
  const email = String(value || "").trim().toLowerCase();
  return email || null;
}

function normalizePhone(value) {
  const phone = String(value || "").trim().replace(/\s+/g, "");
  return phone || null;
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  const [salt, original] = String(storedHash || "").split(":");
  if (!salt || !original) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const originalBuffer = Buffer.from(original, "hex");
  return originalBuffer.length === derived.length && crypto.timingSafeEqual(originalBuffer, derived);
}

function sessionToken() {
  return crypto.randomBytes(32).toString("hex");
}

function sessionExpiry(days = 30) {
  return new Date(Date.now() + days * 24 * 60 * 60 * 1000);
}

function appBaseUrl() {
  return String(process.env.APP_BASE_URL || `http://localhost:${port}`).replace(/\/$/, "");
}

function providerConfiguration(provider) {
  const upper = provider.toUpperCase();
  return {
    clientId: process.env[`${upper}_CLIENT_ID`] || "",
    clientSecret: process.env[`${upper}_CLIENT_SECRET`] || "",
    redirectUri: process.env[`${upper}_REDIRECT_URI`] || `${appBaseUrl()}/auth/${provider}/callback`
  };
}

function isProviderConfigured(provider) {
  const config = providerConfiguration(provider);
  return Boolean(config.clientId && config.clientSecret && config.redirectUri);
}

function createOauthState(provider) {
  const token = crypto.randomBytes(18).toString("hex");
  oauthStates.set(token, {
    provider,
    expiresAt: Date.now() + 10 * 60 * 1000
  });
  return token;
}

function consumeOauthState(state, provider) {
  const entry = oauthStates.get(state);
  oauthStates.delete(state);
  return Boolean(entry && entry.provider === provider && entry.expiresAt > Date.now());
}

function authTokenFromRequest(request) {
  const header = String(request.headers["x-session-token"] || request.headers.authorization || "").trim();
  if (!header) return "";
  return header.startsWith("Bearer ") ? header.slice(7).trim() : header;
}

function orderId() {
  return `TRD-${Date.now()}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
}

function normalizeProduct(input, uploadedFiles = []) {
  const existingImages = parseJsonArray(input.existingImages).filter(Boolean);
  const uploadedImages = uploadedFiles.map((file) => `/uploads/${file.filename}`);
  const images = [...existingImages, ...uploadedImages];
  const image = images[0] || String(input.image || "").trim();

  return {
    id: String(input.id || crypto.randomUUID()),
    name: String(input.name || "").trim(),
    line: String(input.line || "").trim(),
    description: String(input.description || "").trim(),
    colors: String(input.colors || "").trim(),
    sizes: String(input.sizes || "").trim(),
    image,
    images,
    gradient: String(input.gradient || "").trim(),
    price: parseNumber(input.price),
    compare_at_price: input.compare_at_price === "" ? null : parseNumber(input.compare_at_price, null),
    stock: parseInteger(input.stock),
    badge: String(input.badge || "").trim(),
    featured: parseBoolean(input.featured),
    channels: parseChannels(input.channels)
  };
}

function validateProduct(product) {
  if (!product.name || !product.line || !product.description || !product.colors || !product.sizes || !product.gradient) {
    return "Missing required product fields.";
  }

  if (product.price < 0 || product.stock < 0) {
    return "Price and stock must be valid positive values.";
  }

  return null;
}

function mapProduct(row) {
  return {
    id: row.id,
    name: row.name,
    line: row.line,
    description: row.description,
    colors: row.colors,
    sizes: row.sizes,
    image: row.image,
    images: Array.isArray(row.images) ? row.images : [],
    gradient: row.gradient,
    price: Number(row.price),
    compare_at_price: row.compare_at_price === null ? null : Number(row.compare_at_price),
    stock: Number(row.stock),
    badge: row.badge,
    featured: Boolean(row.featured),
    channels: Array.isArray(row.channels) ? row.channels : []
  };
}

function mapOrder(row) {
  return {
    id: row.id,
    customer_name: row.customer_name,
    email: row.email,
    phone: row.phone,
    address_line1: row.address_line1,
    address_line2: row.address_line2,
    city: row.city,
    state: row.state,
    postal_code: row.postal_code,
    country: row.country,
    status: row.status,
    tracking_number: row.tracking_number,
    tracking_url: row.tracking_url,
    carrier: row.carrier,
    admin_note: row.admin_note,
    payment_method: row.payment_method || "Razorpay",
    coupon_code: row.coupon_code || "",
    items: Array.isArray(row.items) ? row.items : [],
    subtotal: Number(row.subtotal),
    shipping: Number(row.shipping),
    discount: Number(row.discount || 0),
    total: Number(row.total),
    created_at: row.created_at,
    updated_at: row.updated_at
  };
}

function productIdFromCartItem(item) {
  return String(item.product_id || item.id || "").split(":")[0];
}

async function priceOrderItems(items) {
  const normalizedItems = items.map((item) => ({
    ...item,
    id: String(item.id || item.product_id || crypto.randomUUID()),
    product_id: productIdFromCartItem(item),
    quantity: Math.max(1, parseInteger(item.quantity, 1)),
    price: parseNumber(item.price),
    name: String(item.name || "TREADZ Product").trim(),
    image: String(item.image || "").trim(),
    line: String(item.line || "").trim()
  }));

  if (!databaseAvailable) {
    return {
      items: normalizedItems,
      subtotal: normalizedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
    };
  }

  const productIds = [...new Set(normalizedItems.map((item) => item.product_id).filter(Boolean))];
  if (!productIds.length) {
    return {
      items: normalizedItems,
      subtotal: normalizedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
    };
  }

  const result = await pool.query(`
    SELECT id, name, line, image, price, stock
    FROM product_listings
    WHERE id = ANY($1::text[])
  `, [productIds]);
  const products = new Map(result.rows.map((row) => [row.id, row]));

  const pricedItems = normalizedItems.map((item) => {
    const product = products.get(item.product_id);
    if (!product) return item;

    if (Number(product.stock) < item.quantity) {
      const error = new Error(`${product.name} has only ${product.stock} unit(s) in stock.`);
      error.statusCode = 409;
      throw error;
    }

    return {
      ...item,
      product_id: product.id,
      name: item.name && item.name !== "TREADZ Product" ? item.name : product.name,
      line: item.line || product.line,
      image: item.image || product.image,
      price: Number(product.price)
    };
  });

  return {
    items: pricedItems,
    subtotal: pricedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  };
}

async function reserveInventory(items) {
  if (!databaseAvailable) return;

  const quantities = new Map();
  items.forEach((item) => {
    const productId = productIdFromCartItem(item);
    if (!productId) return;
    quantities.set(productId, (quantities.get(productId) || 0) + Math.max(1, parseInteger(item.quantity, 1)));
  });

  for (const [productId, quantity] of quantities.entries()) {
    await pool.query(`
      UPDATE product_listings
      SET stock = GREATEST(stock - $2, 0), updated_at = NOW()
      WHERE id = $1
    `, [productId, quantity]);
  }
}

function mapSettings(row) {
  return {
    store_name: row.store_name,
    support_email: row.support_email,
    support_phone: row.support_phone,
    announcement_bar: row.announcement_bar,
    shipping_message: row.shipping_message,
    returns_message: row.returns_message,
    currency_code: row.currency_code,
    updated_at: row.updated_at
  };
}

function mapCustomer(row) {
  return {
    id: row.id,
    full_name: row.full_name,
    email: row.email,
    phone: row.phone,
    auth_mode: row.auth_mode,
    created_at: row.created_at
  };
}

async function initializeDatabase() {
  try {
    await pool.query(schemaSql);
    databaseAvailable = true;
  } catch (error) {
    databaseAvailable = false;
    console.warn("Database unavailable; starting TREADZ in local demo mode.", error.code || error.message);
  }
}

async function loadSessionCustomer(request) {
  const token = authTokenFromRequest(request);
  if (!token) return null;

  if (!databaseAvailable) {
    const session = fallbackStore.sessions.find((entry) => entry.token === token && entry.expires_at > Date.now());
    if (!session) return null;
    const customer = fallbackStore.customers.find((entry) => entry.id === session.customer_id);
    return customer ? { ...customer, token } : null;
  }

  const result = await pool.query(`
    SELECT c.id, c.full_name, c.email, c.phone, c.auth_mode, c.created_at, s.token
    FROM auth_sessions s
    JOIN customers c ON c.id = s.customer_id
    WHERE s.token = $1
      AND s.expires_at > NOW()
  `, [token]);

  return result.rowCount ? { ...mapCustomer(result.rows[0]), token: result.rows[0].token } : null;
}

async function createSession(customerId) {
  const token = sessionToken();
  const expiresAt = sessionExpiry();

  if (!databaseAvailable) {
    fallbackStore.sessions.push({
      token,
      customer_id: customerId,
      created_at: Date.now(),
      expires_at: expiresAt.getTime()
    });
    return { token, expires_at: expiresAt };
  }

  await pool.query(`
    INSERT INTO auth_sessions (token, customer_id, expires_at)
    VALUES ($1, $2, $3)
  `, [token, customerId, expiresAt]);

  return { token, expires_at: expiresAt };
}

async function fetchJson(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || "OAuth request failed.");
  }
  return response.json();
}

function redirectScript(response, location) {
  response.type("html").send(`<!DOCTYPE html><html><body><script>location.replace(${JSON.stringify(location)});</script></body></html>`);
}

function finishSocialAuth(response, token) {
  response.type("html").send(`<!DOCTYPE html><html><body><script>localStorage.setItem(${JSON.stringify(authTokenStorageKey)}, ${JSON.stringify(token)});location.replace("/account.html?auth=success");</script></body></html>`);
}

async function loadGoogleProfile(code) {
  const config = providerConfiguration("google");
  const tokenPayload = await fetchJson("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: config.clientId,
      client_secret: config.clientSecret,
      code,
      grant_type: "authorization_code",
      redirect_uri: config.redirectUri
    })
  });

  const profile = await fetchJson("https://openidconnect.googleapis.com/v1/userinfo", {
    headers: { Authorization: `Bearer ${tokenPayload.access_token}` }
  });

  return {
    email: profile.email,
    full_name: profile.name || profile.given_name || "Google Customer"
  };
}

async function loadGitHubProfile(code) {
  const config = providerConfiguration("github");
  const tokenPayload = await fetchJson("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json"
    },
    body: new URLSearchParams({
      client_id: config.clientId,
      client_secret: config.clientSecret,
      code,
      redirect_uri: config.redirectUri
    })
  });

  const profile = await fetchJson("https://api.github.com/user", {
    headers: {
      Authorization: `Bearer ${tokenPayload.access_token}`,
      Accept: "application/vnd.github+json",
      "User-Agent": "TREADZ"
    }
  });

  let email = profile.email;
  if (!email) {
    const emails = await fetchJson("https://api.github.com/user/emails", {
      headers: {
        Authorization: `Bearer ${tokenPayload.access_token}`,
        Accept: "application/vnd.github+json",
        "User-Agent": "TREADZ"
      }
    });
    email = Array.isArray(emails) ? (emails.find((entry) => entry.primary)?.email || emails[0]?.email) : null;
  }

  return {
    email,
    full_name: profile.name || profile.login || "GitHub Customer"
  };
}

async function loadFacebookProfile(code) {
  const config = providerConfiguration("facebook");
  const tokenPayload = await fetchJson(`https://graph.facebook.com/v19.0/oauth/access_token?client_id=${encodeURIComponent(config.clientId)}&client_secret=${encodeURIComponent(config.clientSecret)}&redirect_uri=${encodeURIComponent(config.redirectUri)}&code=${encodeURIComponent(code)}`);
  const profile = await fetchJson(`https://graph.facebook.com/me?fields=id,name,email&access_token=${encodeURIComponent(tokenPayload.access_token)}`);

  return {
    email: profile.email,
    full_name: profile.name || "Facebook Customer"
  };
}

async function socialProfile(provider, code) {
  if (provider === "google") return loadGoogleProfile(code);
  if (provider === "github") return loadGitHubProfile(code);
  if (provider === "facebook") return loadFacebookProfile(code);
  throw new Error("Unsupported auth provider.");
}

async function createOrLoadSocialCustomer(provider, profile) {
  const email = normalizeEmail(profile.email);
  if (!email) {
    throw new Error("This social account did not provide an email address. Please use email or phone sign in instead.");
  }

  const existing = await pool.query(`
    SELECT id, full_name, email, phone, auth_mode, created_at
    FROM customers
    WHERE email = $1
    LIMIT 1
  `, [email]);

  if (existing.rowCount) {
    await pool.query(`
      UPDATE customers
      SET full_name = $2, auth_mode = $3, updated_at = NOW()
      WHERE id = $1
    `, [existing.rows[0].id, String(profile.full_name || existing.rows[0].full_name).trim(), provider]);
    return existing.rows[0].id;
  }

  const customerId = crypto.randomUUID();
  await pool.query(`
    INSERT INTO customers (id, full_name, email, phone, password_hash, auth_mode)
    VALUES ($1, $2, $3, $4, $5, $6)
  `, [
    customerId,
    String(profile.full_name || "TREADZ Customer").trim(),
    email,
    null,
    hashPassword(crypto.randomUUID()),
    provider
  ]);

  return customerId;
}

function removeUploadedFiles(files) {
  files.forEach((file) => {
    fs.unlink(path.join(uploadsDirectory, file.filename), () => {});
  });
}

const storage = multer.diskStorage({
  destination: (_request, _file, callback) => {
    callback(null, uploadsDirectory);
  },
  filename: (_request, file, callback) => {
    const extension = path.extname(file.originalname || "").toLowerCase();
    callback(null, `${Date.now()}-${crypto.randomUUID()}${extension}`);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 8
  },
  fileFilter: (_request, file, callback) => {
    if (file.mimetype.startsWith("image/")) {
      callback(null, true);
      return;
    }

    callback(new Error("Only image uploads are allowed."));
  }
});

app.use(express.json({ limit: "2mb" }));
app.use("/uploads", express.static(uploadsDirectory));

app.get("/api/products", async (_request, response) => {
  if (!databaseAvailable) {
    response.json(fallbackStore.products.map(mapProduct));
    return;
  }

  try {
    const result = await pool.query(`
      SELECT id, name, line, description, colors, sizes, image, images, gradient, price, compare_at_price, stock, badge, featured, channels
      FROM product_listings
      ORDER BY featured DESC, created_at DESC
    `);

    response.json(result.rows.map(mapProduct));
  } catch (error) {
    console.error("Unable to fetch product listings", error);
    response.status(500).json({ error: "Unable to fetch product listings." });
  }
});

app.get("/api/products/:id", async (request, response) => {
  if (!databaseAvailable) {
    const product = fallbackStore.products.find((entry) => entry.id === request.params.id);
    if (!product) {
      response.status(404).json({ error: "Product listing not found." });
      return;
    }
    response.json(mapProduct(product));
    return;
  }

  try {
    const result = await pool.query(`
      SELECT id, name, line, description, colors, sizes, image, images, gradient, price, compare_at_price, stock, badge, featured, channels
      FROM product_listings
      WHERE id = $1
    `, [request.params.id]);

    if (!result.rowCount) {
      response.status(404).json({ error: "Product listing not found." });
      return;
    }

    response.json(mapProduct(result.rows[0]));
  } catch (error) {
    console.error("Unable to fetch product listing", error);
    response.status(500).json({ error: "Unable to fetch product listing." });
  }
});

app.post("/api/products", upload.array("imageFiles", 8), async (request, response) => {
  const product = normalizeProduct(request.body, request.files || []);
  const validationError = validateProduct(product);

  if (validationError) {
    removeUploadedFiles(request.files || []);
    response.status(400).json({ error: validationError });
    return;
  }

  if (!databaseAvailable) {
    fallbackStore.products.unshift(product);
    response.status(201).json(mapProduct(product));
    return;
  }

  try {
    const result = await pool.query(`
      INSERT INTO product_listings (
        id, name, line, description, colors, sizes, image, images, gradient, price, compare_at_price, stock, badge, featured, channels
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9, $10, $11, $12, $13, $14, $15::jsonb)
      RETURNING id, name, line, description, colors, sizes, image, images, gradient, price, compare_at_price, stock, badge, featured, channels
    `, [
      product.id,
      product.name,
      product.line,
      product.description,
      product.colors,
      product.sizes,
      product.image,
      JSON.stringify(product.images),
      product.gradient,
      product.price,
      product.compare_at_price,
      product.stock,
      product.badge,
      product.featured,
      JSON.stringify(product.channels)
    ]);

    response.status(201).json(mapProduct(result.rows[0]));
  } catch (error) {
    console.error("Unable to create product listing", error);
    response.status(500).json({ error: "Unable to create product listing." });
  }
});

app.put("/api/products/:id", upload.array("imageFiles", 8), async (request, response) => {
  const product = normalizeProduct({ ...request.body, id: request.params.id }, request.files || []);
  const validationError = validateProduct(product);

  if (validationError) {
    removeUploadedFiles(request.files || []);
    response.status(400).json({ error: validationError });
    return;
  }

  if (!databaseAvailable) {
    const index = fallbackStore.products.findIndex((entry) => entry.id === request.params.id);
    if (index === -1) {
      removeUploadedFiles(request.files || []);
      response.status(404).json({ error: "Product listing not found." });
      return;
    }
    fallbackStore.products[index] = product;
    response.json(mapProduct(product));
    return;
  }

  try {
    const result = await pool.query(`
      UPDATE product_listings
      SET
        name = $2,
        line = $3,
        description = $4,
        colors = $5,
        sizes = $6,
        image = $7,
        images = $8::jsonb,
        gradient = $9,
        price = $10,
        compare_at_price = $11,
        stock = $12,
        badge = $13,
        featured = $14,
        channels = $15::jsonb,
        updated_at = NOW()
      WHERE id = $1
      RETURNING id, name, line, description, colors, sizes, image, images, gradient, price, compare_at_price, stock, badge, featured, channels
    `, [
      product.id,
      product.name,
      product.line,
      product.description,
      product.colors,
      product.sizes,
      product.image,
      JSON.stringify(product.images),
      product.gradient,
      product.price,
      product.compare_at_price,
      product.stock,
      product.badge,
      product.featured,
      JSON.stringify(product.channels)
    ]);

    if (!result.rowCount) {
      removeUploadedFiles(request.files || []);
      response.status(404).json({ error: "Product listing not found." });
      return;
    }

    response.json(mapProduct(result.rows[0]));
  } catch (error) {
    console.error("Unable to update product listing", error);
    response.status(500).json({ error: "Unable to update product listing." });
  }
});

app.delete("/api/products/:id", async (request, response) => {
  if (!databaseAvailable) {
    const index = fallbackStore.products.findIndex((entry) => entry.id === request.params.id);
    if (index === -1) {
      response.status(404).json({ error: "Product listing not found." });
      return;
    }
    fallbackStore.products.splice(index, 1);
    response.status(204).send();
    return;
  }

  try {
    const result = await pool.query(`
      DELETE FROM product_listings
      WHERE id = $1
      RETURNING image, images
    `, [request.params.id]);

    if (!result.rowCount) {
      response.status(404).json({ error: "Product listing not found." });
      return;
    }

    const deletedImages = Array.isArray(result.rows[0].images) ? result.rows[0].images : [];
    deletedImages.forEach((imagePath) => {
      if (typeof imagePath === "string" && imagePath.startsWith("/uploads/")) {
        const relativePath = imagePath.replace(/^\/+/, "").replaceAll("/", path.sep);
        fs.unlink(path.join(__dirname, relativePath), () => {});
      }
    });

    response.status(204).send();
  } catch (error) {
    console.error("Unable to delete product listing", error);
    response.status(500).json({ error: "Unable to delete product listing." });
  }
});

app.post("/api/auth/signup", async (request, response) => {
  try {
    const authMode = String(request.body.auth_mode || "email").trim().toLowerCase();
    const fullName = String(request.body.full_name || "").trim();
    const email = normalizeEmail(request.body.email);
    const phone = normalizePhone(request.body.phone);
    const password = String(request.body.password || "");

    if (!fullName || password.length < 6) {
      response.status(400).json({ error: "Enter your full name and a password with at least 6 characters." });
      return;
    }

    if (authMode === "phone" && !phone) {
      response.status(400).json({ error: "Enter a phone number to create a phone account." });
      return;
    }

    if (authMode !== "phone" && !email) {
      response.status(400).json({ error: "Enter an email address to create an account." });
      return;
    }

    if (!databaseAvailable) {
      const duplicate = fallbackStore.customers.find((entry) => (email && entry.email === email) || (phone && entry.phone === phone));
      if (duplicate) {
        response.status(409).json({ error: "An account with this email or phone number already exists." });
        return;
      }

      const customer = {
        id: crypto.randomUUID(),
        full_name: fullName,
        email,
        phone,
        password_hash: hashPassword(password),
        auth_mode: authMode,
        created_at: new Date().toISOString()
      };
      fallbackStore.customers.push(customer);
      const session = await createSession(customer.id);
      response.status(201).json({ customer: mapCustomer(customer), session });
      return;
    }

    const customerId = crypto.randomUUID();
    const passwordHash = hashPassword(password);

    const result = await pool.query(`
      INSERT INTO customers (id, full_name, email, phone, password_hash, auth_mode)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id, full_name, email, phone, auth_mode, created_at
    `, [
      customerId,
      fullName,
      email,
      phone,
      passwordHash,
      authMode
    ]);

    const session = await createSession(customerId);
    response.status(201).json({
      customer: mapCustomer(result.rows[0]),
      session
    });
  } catch (error) {
    if (error?.code === "23505") {
      response.status(409).json({ error: "An account with this email or phone number already exists." });
      return;
    }

    console.error("Unable to create customer account", error);
    response.status(500).json({ error: "Unable to create customer account." });
  }
});

app.post("/api/auth/login", async (request, response) => {
  try {
    const authMode = String(request.body.auth_mode || "").trim().toLowerCase();
    const identifier = String(request.body.identifier || "").trim();
    const password = String(request.body.password || "");

    if (!identifier || !password) {
      response.status(400).json({ error: "Enter your email or phone number and password." });
      return;
    }

    const isPhoneMode = authMode === "phone" || (!identifier.includes("@") && /^[+\d]/.test(identifier));

    if (!databaseAvailable) {
      const normalized = isPhoneMode ? normalizePhone(identifier) : normalizeEmail(identifier);
      const customer = fallbackStore.customers.find((entry) => isPhoneMode ? entry.phone === normalized : entry.email === normalized);
      if (!customer || !verifyPassword(password, customer.password_hash)) {
        response.status(401).json({ error: "Invalid login details." });
        return;
      }
      const session = await createSession(customer.id);
      response.json({ customer: mapCustomer(customer), session });
      return;
    }

    const result = await pool.query(`
      SELECT id, full_name, email, phone, password_hash, auth_mode, created_at
      FROM customers
      WHERE ${isPhoneMode ? "phone = $1" : "email = $1"}
      LIMIT 1
    `, [isPhoneMode ? normalizePhone(identifier) : normalizeEmail(identifier)]);

    if (!result.rowCount || !verifyPassword(password, result.rows[0].password_hash)) {
      response.status(401).json({ error: "Invalid login details." });
      return;
    }

    const session = await createSession(result.rows[0].id);
    response.json({
      customer: mapCustomer(result.rows[0]),
      session
    });
  } catch (error) {
    console.error("Unable to log in customer", error);
    response.status(500).json({ error: "Unable to log in customer." });
  }
});

app.get("/api/auth/providers", (_request, response) => {
  response.json({
    google: isProviderConfigured("google"),
    github: isProviderConfigured("github"),
    facebook: isProviderConfigured("facebook")
  });
});

app.get("/api/auth/session", async (request, response) => {
  try {
    const customer = await loadSessionCustomer(request);
    if (!customer) {
      response.status(401).json({ error: "Session not found." });
      return;
    }

    response.json({ customer: mapCustomer(customer) });
  } catch (error) {
    console.error("Unable to fetch auth session", error);
    response.status(500).json({ error: "Unable to fetch auth session." });
  }
});

app.get("/auth/:provider/start", async (request, response) => {
  try {
    const provider = String(request.params.provider || "").trim().toLowerCase();
    if (!["google", "github", "facebook"].includes(provider)) {
      redirectScript(response, "/account.html?auth_error=unsupported_provider");
      return;
    }

    if (!isProviderConfigured(provider)) {
      redirectScript(response, `/account.html?auth_error=${encodeURIComponent(provider)}_not_configured`);
      return;
    }

    const config = providerConfiguration(provider);
    const state = createOauthState(provider);

    let location = "/account.html?auth_error=unsupported_provider";
    if (provider === "google") {
      const params = new URLSearchParams({
        client_id: config.clientId,
        redirect_uri: config.redirectUri,
        response_type: "code",
        scope: "openid email profile",
        state,
        access_type: "online",
        prompt: "select_account"
      });
      location = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
    }

    if (provider === "github") {
      const params = new URLSearchParams({
        client_id: config.clientId,
        redirect_uri: config.redirectUri,
        scope: "read:user user:email",
        state
      });
      location = `https://github.com/login/oauth/authorize?${params.toString()}`;
    }

    if (provider === "facebook") {
      const params = new URLSearchParams({
        client_id: config.clientId,
        redirect_uri: config.redirectUri,
        state,
        scope: "email,public_profile",
        response_type: "code"
      });
      location = `https://www.facebook.com/v19.0/dialog/oauth?${params.toString()}`;
    }

    response.redirect(location);
  } catch (error) {
    console.error("Unable to start social auth", error);
    redirectScript(response, "/account.html?auth_error=start_failed");
  }
});

app.get("/auth/:provider/callback", async (request, response) => {
  try {
    const provider = String(request.params.provider || "").trim().toLowerCase();
    const code = String(request.query.code || "").trim();
    const state = String(request.query.state || "").trim();
    const oauthError = String(request.query.error || "").trim();

    if (oauthError) {
      redirectScript(response, `/account.html?auth_error=${encodeURIComponent(oauthError)}`);
      return;
    }

    if (!code || !consumeOauthState(state, provider)) {
      redirectScript(response, "/account.html?auth_error=invalid_oauth_state");
      return;
    }

    const profile = await socialProfile(provider, code);
    const customerId = await createOrLoadSocialCustomer(provider, profile);
    const session = await createSession(customerId);
    finishSocialAuth(response, session.token);
  } catch (error) {
    console.error("Unable to complete social auth", error);
    redirectScript(response, `/account.html?auth_error=${encodeURIComponent(error.message || "oauth_failed")}`);
  }
});

app.post("/api/auth/logout", async (request, response) => {
  try {
    const token = authTokenFromRequest(request);
    if (!databaseAvailable) {
      fallbackStore.sessions = fallbackStore.sessions.filter((entry) => entry.token !== token);
      response.status(204).send();
      return;
    }
    if (token) {
      await pool.query("DELETE FROM auth_sessions WHERE token = $1", [token]);
    }
    response.status(204).send();
  } catch (error) {
    console.error("Unable to log out customer", error);
    response.status(500).json({ error: "Unable to log out customer." });
  }
});

app.post("/api/orders", async (request, response) => {
  try {
    const customer = await loadSessionCustomer(request);
    const items = Array.isArray(request.body.items) ? request.body.items : [];
    if (!items.length) {
      response.status(400).json({ error: "Your cart is empty." });
      return;
    }

    let pricedOrder;
    try {
      pricedOrder = await priceOrderItems(items);
    } catch (error) {
      response.status(error.statusCode || 400).json({ error: error.message || "Unable to price order items." });
      return;
    }

    const subtotal = pricedOrder.subtotal;
    const requestedShipping = parseNumber(request.body.shipping, subtotal > 0 && subtotal < 2499 ? 99 : 0);
    const requestedDiscount = parseNumber(request.body.discount, 0);
    const shipping = Math.max(0, requestedShipping);
    const discount = Math.min(Math.max(0, requestedDiscount), subtotal);
    const total = Math.max(0, subtotal + shipping - discount);
    const order = {
      id: orderId(),
      customer_id: customer?.id || null,
      customer_name: String(request.body.customer_name || customer?.full_name || "").trim(),
      email: String(request.body.email || customer?.email || "").trim().toLowerCase(),
      phone: String(request.body.phone || customer?.phone || "").trim(),
      address_line1: String(request.body.address_line1 || "").trim(),
      address_line2: String(request.body.address_line2 || "").trim(),
      city: String(request.body.city || "").trim(),
      state: String(request.body.state || "").trim(),
      postal_code: String(request.body.postal_code || "").trim(),
      country: String(request.body.country || "India").trim(),
      status: "Order Confirmed",
      tracking_number: "",
      tracking_url: "",
      carrier: "",
      admin_note: "",
      payment_method: String(request.body.payment_method || "Razorpay").trim(),
      coupon_code: String(request.body.coupon_code || "").trim().toUpperCase(),
      items: pricedOrder.items
    };

    if (!order.customer_name || !order.email || !order.phone || !order.address_line1 || !order.city || !order.state || !order.postal_code) {
      response.status(400).json({ error: "Please complete the checkout form." });
      return;
    }

    if (!databaseAvailable) {
      const savedOrder = {
        ...order,
        subtotal,
        shipping,
        discount,
        total,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      savedOrder.items.forEach((item) => {
        const productId = productIdFromCartItem(item);
        const product = fallbackStore.products.find((entry) => entry.id === productId);
        if (product) {
          product.stock = Math.max(0, Number(product.stock || 0) - Math.max(1, parseInteger(item.quantity, 1)));
        }
      });
      fallbackStore.orders.unshift(savedOrder);
      response.status(201).json(mapOrder(savedOrder));
      return;
    }

    const result = await pool.query(`
      INSERT INTO orders (
        id, customer_id, customer_name, email, phone, address_line1, address_line2, city, state, postal_code, country,
        status, tracking_number, tracking_url, carrier, admin_note, payment_method, coupon_code, items, subtotal, shipping, discount, total
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19::jsonb,$20,$21,$22,$23)
      RETURNING *
    `, [
      order.id,
      order.customer_id,
      order.customer_name,
      order.email,
      order.phone,
      order.address_line1,
      order.address_line2,
      order.city,
      order.state,
      order.postal_code,
      order.country,
      order.status,
      order.tracking_number,
      order.tracking_url,
      order.carrier,
      order.admin_note,
      order.payment_method,
      order.coupon_code,
      JSON.stringify(order.items),
      subtotal,
      shipping,
      discount,
      total
    ]);

    await reserveInventory(order.items);
    response.status(201).json(mapOrder(result.rows[0]));
  } catch (error) {
    console.error("Unable to create order", error);
    response.status(500).json({ error: "Unable to create order." });
  }
});

app.post("/api/payments/razorpay-order", async (request, response) => {
  const amount = parseNumber(request.body.amount, 0);
  if (amount <= 0) {
    response.status(400).json({ error: "Provide a valid amount." });
    return;
  }

  response.json({
    provider: "razorpay",
    mode: process.env.RAZORPAY_KEY_ID ? "configured" : "demo",
    key_id: process.env.RAZORPAY_KEY_ID || "rzp_test_demo",
    currency: "INR",
    amount,
    amount_paise: Math.round(amount * 100),
    receipt: `treadz_${Date.now()}`,
    notes: {
      brand: "TREADZ",
      checkout: "premium-demo"
    }
  });
});

app.get("/api/orders/me", async (request, response) => {
  try {
    const customer = await loadSessionCustomer(request);
    if (!customer) {
      response.status(401).json({ error: "Please log in to view your orders." });
      return;
    }

    if (!databaseAvailable) {
      const orders = fallbackStore.orders.filter((order) =>
        order.customer_id === customer.id ||
        (customer.email && order.email === customer.email) ||
        (customer.phone && order.phone === customer.phone)
      );
      response.json(orders.map(mapOrder));
      return;
    }

    const result = await pool.query(`
      SELECT *
      FROM orders
      WHERE customer_id = $1
         OR (email = $2 AND $2 <> '')
         OR (phone = $3 AND $3 <> '')
      ORDER BY created_at DESC
    `, [customer.id, customer.email || "", customer.phone || ""]);

    response.json(result.rows.map(mapOrder));
  } catch (error) {
    console.error("Unable to fetch customer orders", error);
    response.status(500).json({ error: "Unable to fetch customer orders." });
  }
});

app.get("/api/orders", async (request, response) => {
  try {
    const email = String(request.query.email || "").trim().toLowerCase();
    const orderIdQuery = String(request.query.orderId || "").trim();

    if (!email && !orderIdQuery) {
      response.status(400).json({ error: "Provide an email or order ID." });
      return;
    }

    if (!databaseAvailable) {
      const orders = fallbackStore.orders.filter((order) =>
        (!email || order.email === email) &&
        (!orderIdQuery || order.id === orderIdQuery)
      );
      response.json(orders.map(mapOrder));
      return;
    }

    const conditions = [];
    const params = [];

    if (email) {
      params.push(email);
      conditions.push(`email = $${params.length}`);
    }

    if (orderIdQuery) {
      params.push(orderIdQuery);
      conditions.push(`id = $${params.length}`);
    }

    const result = await pool.query(`
      SELECT *
      FROM orders
      WHERE ${conditions.join(" AND ")}
      ORDER BY created_at DESC
    `, params);

    response.json(result.rows.map(mapOrder));
  } catch (error) {
    console.error("Unable to fetch orders", error);
    response.status(500).json({ error: "Unable to fetch orders." });
  }
});

app.get("/api/admin/orders", async (_request, response) => {
  if (!databaseAvailable) {
    response.json(fallbackStore.orders.map(mapOrder));
    return;
  }

  try {
    const result = await pool.query(`
      SELECT *
      FROM orders
      ORDER BY created_at DESC
    `);

    response.json(result.rows.map(mapOrder));
  } catch (error) {
    console.error("Unable to fetch admin orders", error);
    response.status(500).json({ error: "Unable to fetch admin orders." });
  }
});

app.put("/api/orders/:id/tracking", async (request, response) => {
  if (!databaseAvailable) {
    const order = fallbackStore.orders.find((entry) => entry.id === request.params.id);
    if (!order) {
      response.status(404).json({ error: "Order not found." });
      return;
    }
    order.status = String(request.body.status || "Order Confirmed").trim();
    order.tracking_number = String(request.body.tracking_number || "").trim();
    order.tracking_url = String(request.body.tracking_url || "").trim();
    order.carrier = String(request.body.carrier || "").trim();
    order.admin_note = String(request.body.admin_note || "").trim();
    order.updated_at = new Date().toISOString();
    response.json(mapOrder(order));
    return;
  }

  try {
    const result = await pool.query(`
      UPDATE orders
      SET
        status = $2,
        tracking_number = $3,
        tracking_url = $4,
        carrier = $5,
        admin_note = $6,
        updated_at = NOW()
      WHERE id = $1
      RETURNING *
    `, [
      request.params.id,
      String(request.body.status || "Order Confirmed").trim(),
      String(request.body.tracking_number || "").trim(),
      String(request.body.tracking_url || "").trim(),
      String(request.body.carrier || "").trim(),
      String(request.body.admin_note || "").trim()
    ]);

    if (!result.rowCount) {
      response.status(404).json({ error: "Order not found." });
      return;
    }

    response.json(mapOrder(result.rows[0]));
  } catch (error) {
    console.error("Unable to update tracking", error);
    response.status(500).json({ error: "Unable to update tracking." });
  }
});

app.get("/api/dashboard/summary", async (_request, response) => {
  if (!databaseAvailable) {
    const revenue = fallbackStore.orders.reduce((sum, order) => sum + Number(order.total || 0), 0);
    response.json({
      product_count: fallbackStore.products.length,
      order_count: fallbackStore.orders.length,
      customer_count: fallbackStore.customers.length,
      open_orders: fallbackStore.orders.filter((order) => ["Order Confirmed", "Processing", "Packed"].includes(order.status)).length,
      low_stock_count: fallbackStore.products.filter((product) => Number(product.stock || 0) <= 10).length,
      revenue
    });
    return;
  }

  try {
    const [products, orders] = await Promise.all([
      pool.query("SELECT COUNT(*)::int AS count, COUNT(*) FILTER (WHERE stock <= 10)::int AS low_stock_count FROM product_listings"),
      pool.query(`
        SELECT
          COUNT(*)::int AS count,
          COUNT(DISTINCT email)::int AS customer_count,
          COUNT(*) FILTER (WHERE status IN ('Order Confirmed', 'Processing', 'Packed'))::int AS open_orders,
          COALESCE(SUM(total), 0)::numeric AS revenue
        FROM orders
      `)
    ]);

    response.json({
      product_count: products.rows[0].count,
      order_count: orders.rows[0].count,
      customer_count: orders.rows[0].customer_count,
      open_orders: orders.rows[0].open_orders,
      low_stock_count: products.rows[0].low_stock_count,
      revenue: Number(orders.rows[0].revenue)
    });
  } catch (error) {
    console.error("Unable to fetch dashboard summary", error);
    response.status(500).json({ error: "Unable to fetch dashboard summary." });
  }
});

app.get("/api/admin/settings", async (_request, response) => {
  if (!databaseAvailable) {
    response.json(fallbackStore.settings);
    return;
  }

  try {
    const result = await pool.query("SELECT * FROM admin_settings WHERE id = 1");
    response.json(mapSettings(result.rows[0]));
  } catch (error) {
    console.error("Unable to fetch admin settings", error);
    response.status(500).json({ error: "Unable to fetch admin settings." });
  }
});

app.put("/api/admin/settings", async (request, response) => {
  if (!databaseAvailable) {
    fallbackStore.settings = {
      store_name: String(request.body.store_name || "TREADZ").trim(),
      support_email: String(request.body.support_email || "sales@treadz.in").trim(),
      support_phone: String(request.body.support_phone || "+91 00000 00000").trim(),
      announcement_bar: String(request.body.announcement_bar || "").trim(),
      shipping_message: String(request.body.shipping_message || "").trim(),
      returns_message: String(request.body.returns_message || "").trim(),
      currency_code: String(request.body.currency_code || "INR").trim().toUpperCase(),
      updated_at: new Date().toISOString()
    };
    response.json(fallbackStore.settings);
    return;
  }

  try {
    const result = await pool.query(`
      UPDATE admin_settings
      SET
        store_name = $2,
        support_email = $3,
        support_phone = $4,
        announcement_bar = $5,
        shipping_message = $6,
        returns_message = $7,
        currency_code = $8,
        updated_at = NOW()
      WHERE id = 1
      RETURNING *
    `, [
      1,
      String(request.body.store_name || "TREADZ").trim(),
      String(request.body.support_email || "sales@treadz.in").trim(),
      String(request.body.support_phone || "+91 00000 00000").trim(),
      String(request.body.announcement_bar || "").trim(),
      String(request.body.shipping_message || "").trim(),
      String(request.body.returns_message || "").trim(),
      String(request.body.currency_code || "INR").trim().toUpperCase()
    ]);

    response.json(mapSettings(result.rows[0]));
  } catch (error) {
    console.error("Unable to update admin settings", error);
    response.status(500).json({ error: "Unable to update admin settings." });
  }
});

app.use((error, _request, response, next) => {
  if (error instanceof multer.MulterError) {
    response.status(400).json({ error: error.message });
    return;
  }

  if (error) {
    response.status(400).json({ error: error.message || "Unable to process upload." });
    return;
  }

  next();
});

app.use(express.static(path.join(__dirname)));

initializeDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`TREADZ server running on http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error("Unable to initialize the database", error);
    process.exit(1);
  });
