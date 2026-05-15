# Nexus — Digital Coupon Marketplace

Backend system for selling digital coupons through direct customer purchases and a reseller REST API.

## Tech Stack

- **Runtime**: Node.js 20 + Express
- **Database**: MongoDB 7 (Mongoose ODM)
- **Containerization**: Docker + Docker Compose

## Project Structure

```
src/
├── config/         # DB connection
├── controllers/    # Request handlers (admin, reseller, customer)
├── middleware/     # Auth (Bearer token), error handler
├── models/         # Mongoose models — Product (base) + Coupon (discriminator)
├── repositories/   # DB queries abstracted from business logic
├── routes/         # Express routers
├── services/       # Business logic, pricing rules, atomic purchase
├── utils/          # Custom error classes
└── validators/     # express-validator rules

public/             # Minimal frontend (customer + admin HTML pages)
```

## Quick Start (Docker)

### 1. Clone & configure

```bash
git clone <repo-url>
cd nexus-assignment
cp .env.example .env
```

Edit `.env` and set your tokens:

```
RESELLER_API_TOKEN=your-reseller-token
ADMIN_API_TOKEN=your-admin-token
```

### 2. Run

```bash
docker compose up --build
```

App starts at **http://localhost:3000**

---

## Frontend

| URL | Purpose |
|-----|---------|
| `http://localhost:3000` | Customer storefront — browse & buy coupons |
| `http://localhost:3000/admin` | Admin panel — create/view/delete coupons |

Enter your **admin token** in the Admin Panel to authenticate.

---

## API Reference

### Authentication

All reseller endpoints require:
```
Authorization: Bearer <RESELLER_API_TOKEN>
```
All admin endpoints require:
```
Authorization: Bearer <ADMIN_API_TOKEN>
```

---

### Reseller API

#### `GET /api/v1/products`
Returns all available (unsold) products. Strips cost price and margin.

```json
[
  {
    "id": "uuid",
    "name": "Amazon $100 Coupon",
    "description": "Gift card",
    "image_url": "https://...",
    "price": 100.00
  }
]
```

#### `GET /api/v1/products/:productId`
Returns single product by ID (same shape as list).

#### `POST /api/v1/products/:productId/purchase`
Purchase a coupon. `reseller_price` must be ≥ `minimum_sell_price`.

**Request:**
```json
{ "reseller_price": 120.00 }
```

**Success (200):**
```json
{
  "product_id": "uuid",
  "final_price": 120.00,
  "value_type": "STRING",
  "value": "ABCD-1234"
}
```

---

### Admin API

#### `GET /api/v1/admin/products`
All products (including sold), full data.

#### `GET /api/v1/admin/products/:id`
Single product, full data.

#### `POST /api/v1/admin/products`
Create a new coupon. `minimum_sell_price` is calculated server-side.

```json
{
  "name": "Amazon $100 Coupon",
  "description": "Gift card",
  "image_url": "https://...",
  "cost_price": 80,
  "margin_percentage": 25,
  "value_type": "STRING",
  "value": "ABCD-1234"
}
```

#### `PUT /api/v1/admin/products/:id`
Update any product fields. `minimum_sell_price` recalculated if `cost_price` or `margin_percentage` changes.

#### `DELETE /api/v1/admin/products/:id`
Delete product. Returns `204 No Content`.

---

### Customer API (no auth — used by frontend)

#### `GET /api/v1/customer/products`
Available products (same sanitized shape as reseller list).

#### `POST /api/v1/customer/products/:productId/purchase`
Purchase at `minimum_sell_price`. No body required.

---

### Error Format

All errors follow:
```json
{
  "error_code": "ERROR_NAME",
  "message": "Human readable message"
}
```

| Code | HTTP | Meaning |
|------|------|---------|
| `PRODUCT_NOT_FOUND` | 404 | Product ID doesn't exist |
| `PRODUCT_ALREADY_SOLD` | 409 | Concurrent purchase beat you to it |
| `RESELLER_PRICE_TOO_LOW` | 400 | `reseller_price < minimum_sell_price` |
| `UNAUTHORIZED` | 401 | Missing or invalid Bearer token |
| `VALIDATION_ERROR` | 400 | Invalid request body |

---

## Pricing Rules

```
minimum_sell_price = cost_price × (1 + margin_percentage / 100)

Example: cost_price=80, margin_percentage=25 → minimum_sell_price=100
```

- `cost_price` and `margin_percentage` are **never accepted from external clients** (resellers/customers)
- `minimum_sell_price` is calculated server-side on create and recalculated on update

## Atomicity

Purchases use `findOneAndUpdate` with `{ _id, is_sold: false }` filter — a single atomic MongoDB operation. Concurrent purchases on the same product return `PRODUCT_ALREADY_SOLD (409)`.

## Local Development (without Docker)

```bash
npm install
# Start MongoDB locally, then:
cp .env.example .env
# Edit .env: set MONGODB_URI=mongodb://localhost:27017/coupon_marketplace
npm run dev
```
