# NOMAD E-commerce

Full-stack Mongolian-themed e-commerce web app with React frontend and Express/MongoDB backend.

## Features

- Browse products with category filters
- Product detail pages
- Shopping cart (persists in browser, syncs when logged in)
- User registration and login
- Checkout and order history

## Run locally

### Backend

```bash
cd back-end
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm install
npm run server
```

Backend runs on `http://localhost:5000` and auto-saves 12 products to your MongoDB Atlas database on first start (using `MONGODB_URI` from `.env`).

To manually seed products:

```bash
cd back-end
npm run seed
```

### Frontend

```bash
cd front-end
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and proxies `/api` to the backend.

## API overview

| Endpoint | Description |
|----------|-------------|
| `POST /api/user/register` | Create account |
| `POST /api/user/login` | Login |
| `GET /api/product/list` | List products |
| `GET /api/product/single/:id` | Product detail |
| `GET /api/cart` | Get user cart (auth) |
| `POST /api/cart/update` | Update user cart (auth) |
| `POST /api/order/place` | Place order (auth) |
| `GET /api/order/list` | Order history (auth) |
