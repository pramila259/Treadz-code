# TREADZ Project Graph

Generated from the current workspace.

## Runtime Architecture

```mermaid
flowchart TD
  Browser["Customer / Seller Browser"] --> StaticPages["Static HTML Pages"]
  StaticPages --> CSS["styles.css"]
  StaticPages --> AppJS["app.js\nBuyer, account, cart, checkout, lightweight admin hooks"]
  StaticPages --> AdminJS["admin.js\nSeller Central"]

  AppJS --> API["Express API\nserver.js"]
  AdminJS --> API

  API --> Uploads["uploads/\nProduct media"]
  API --> Assets["assets/\nBrand and catalog visuals"]
  API --> PG["Postgres / Neon\nproduct_listings, orders, customers, sessions, settings"]
  API --> Fallback["In-memory fallback store\nDemo mode when DB is unavailable"]
  API --> Razorpay["Razorpay order endpoint\n/api/payments/razorpay-order"]
  API --> OAuth["OAuth providers\nGoogle, GitHub, Facebook when configured"]
```

## Buyer Flow

```mermaid
flowchart LR
  Home["index.html"] --> Collection["collection.html / catalogue.html"]
  Collection --> Product["product.html"]
  Product --> Cart["Cart drawer in app.js"]
  Cart --> Checkout["checkout.html"]
  Checkout --> Payment["/api/payments/razorpay-order"]
  Checkout --> CreateOrder["POST /api/orders"]
  CreateOrder --> Inventory["Server-side price + stock validation"]
  Inventory --> OrdersDB["orders + product_listings stock"]
  OrdersDB --> Track["my-orders.html / account.html"]
  Track --> MyOrders["GET /api/orders/me or /api/orders"]
```

## Seller / Admin Flow

```mermaid
flowchart LR
  Seller["seller-central.html"] --> AdminJS["admin.js"]
  AdminJS --> Products["Product listing management"]
  Products --> CreateProduct["POST /api/products"]
  Products --> UpdateProduct["PUT /api/products/:id"]
  Products --> DeleteProduct["DELETE /api/products/:id"]
  CreateProduct --> ProductDB["product_listings"]
  UpdateProduct --> ProductDB
  DeleteProduct --> ProductDB

  AdminJS --> Orders["Order management"]
  Orders --> AdminOrders["GET /api/admin/orders"]
  Orders --> Tracking["PUT /api/orders/:id/tracking"]
  Tracking --> OrdersDB["orders"]

  AdminJS --> Dashboard["Analytics dashboard"]
  Dashboard --> Summary["GET /api/dashboard/summary"]
  Dashboard --> Settings["GET/PUT /api/admin/settings"]
```

## Backend Route Inventory

| Area | Method | Route | Purpose |
| --- | --- | --- | --- |
| Products | `GET` | `/api/products` | List all managed product listings |
| Products | `GET` | `/api/products/:id` | Load one product listing |
| Products | `POST` | `/api/products` | Create product with uploaded media |
| Products | `PUT` | `/api/products/:id` | Update product and media |
| Products | `DELETE` | `/api/products/:id` | Delete product listing |
| Auth | `POST` | `/api/auth/signup` | Register customer |
| Auth | `POST` | `/api/auth/login` | Login customer |
| Auth | `GET` | `/api/auth/providers` | List configured OAuth providers |
| Auth | `GET` | `/api/auth/session` | Resolve current customer session |
| Auth | `POST` | `/api/auth/logout` | End current session |
| OAuth | `GET` | `/auth/:provider/start` | Start provider login |
| OAuth | `GET` | `/auth/:provider/callback` | Complete provider login |
| Orders | `POST` | `/api/orders` | Create order, price items server-side, reduce stock |
| Orders | `GET` | `/api/orders/me` | Buyer-side order history |
| Orders | `GET` | `/api/orders` | Order lookup by email/phone |
| Orders | `GET` | `/api/admin/orders` | Admin order list |
| Orders | `PUT` | `/api/orders/:id/tracking` | Update tracking/status |
| Payments | `POST` | `/api/payments/razorpay-order` | Create Razorpay order payload |
| Admin | `GET` | `/api/dashboard/summary` | Sales, orders, inventory summary |
| Admin | `GET` | `/api/admin/settings` | Store settings |
| Admin | `PUT` | `/api/admin/settings` | Update store settings |

## Data Model

```mermaid
erDiagram
  product_listings {
    text id PK
    text name
    text line
    text description
    text colors
    text sizes
    text image
    jsonb images
    numeric price
    numeric compare_at_price
    integer stock
    text badge
    boolean featured
    jsonb channels
    timestamptz created_at
    timestamptz updated_at
  }

  orders {
    text id PK
    text customer_id
    text customer_name
    text email
    text phone
    jsonb items
    numeric subtotal
    numeric shipping
    numeric discount
    numeric total
    text payment_method
    text coupon_code
    text status
    text tracking_number
    text tracking_url
    text carrier
    timestamptz created_at
    timestamptz updated_at
  }

  customers {
    text id PK
    text full_name
    text email
    text phone
    text password_hash
    text auth_mode
    timestamptz created_at
    timestamptz updated_at
  }

  auth_sessions {
    text token PK
    text customer_id FK
    timestamptz created_at
    timestamptz expires_at
  }

  admin_settings {
    integer id PK
    text store_name
    text support_email
    text support_phone
    text announcement_bar
    text shipping_message
    text returns_message
    text currency_code
    timestamptz updated_at
  }

  customers ||--o{ auth_sessions : owns
  customers ||--o{ orders : places
```

## Production Readiness Hotspots

- Admin routes currently appear to be public API routes; add real admin authentication and authorization before launch.
- `.env` is ignored by git, which is good. Keep production secrets in the deployment provider, not in source files.
- Uploaded product files are stored in `uploads/`; production deployments on serverless platforms need persistent object storage such as S3, Cloudinary, or Supabase Storage.
- Razorpay order creation exists, but production checkout should verify payment signatures before marking an order paid.
- The fallback in-memory store is useful for demos, but production should fail loudly if the database is unavailable.
- Add automated smoke tests for product create/list, checkout, stock reduction, buyer order history, and admin tracking updates.
