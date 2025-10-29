# Monk Commerce — Coupons Management API

## Overview
API to manage coupons (cart-wise, product-wise, bxgy) with CRUD, checking applicable coupons, and applying a coupon to a cart.

## Tech Stack
- Node.js + Express
- MongoDB (Mongoose)

## Run locally
1. `npm install`
2. Ensure MongoDB is running
3. Create `.env` with `MONGODB_URI` and `PORT`
4. `npm run dev` (for development)

## Endpoints
- `POST /api/coupons` — create
- `GET /api/coupons` — list
- `GET /api/coupons/:id` — get
- `PUT /api/coupons/:id` — update
- `DELETE /api/coupons/:id` — delete
- `POST /api/applicable-coupons` — get applicable coupons for a cart
- `POST /api/apply-coupon/:id` — apply a specific coupon to cart

## Example Coupon Payloads

### Cart-wise
```json
{
  "code": "CART10",
  "type": "cart-wise",
  "details": {
    "threshold": 100,
    "discount": 10
  },
  "expiration_date": null
}
