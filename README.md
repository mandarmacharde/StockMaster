# StockMaster — Warehouse Inventory ERP

**Overview**
- Full-stack ERP for warehouse inventory management built with Node.js + Express + Prisma (PostgreSQL) and React (Vite) + Tailwind.
- Clean Architecture on backend (controllers → services → routes) and modular, reusable components on frontend.
- Implements JWT authentication with OTP, complete inventory flows (Receipts, Deliveries, Transfers, Adjustments), live stock ledger (`StockMove`), activity log, CSV export, and role-based route protection.

**Tech Stack**
- Backend: Node.js, Express (ESM imports), Prisma ORM, PostgreSQL, JWT, Bcrypt, Nodemailer, dotenv
- Frontend: React (Vite), Tailwind CSS, React Router v6, Axios, React Hot Toast

**Backend Setup**
- Environment
  - Copy `backend/.env.example` → `backend/.env` and set:
    - `DATABASE_URL`, `JWT_SECRET`, `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `ORIGIN_URLS`, optional `PORT`
- Install and generate Prisma client
  - `cd backend`
  - `npm install`
  - `npm run prisma:generate`
- Run server
  - `npm start`
  - Base URL: `http://localhost:5000/`

**Frontend Setup**
- Environment
  - Copy `frontend/.env.example` → `frontend/.env`
  - Set `VITE_BACKEND_URL=http://localhost:5000`
- Install and run
  - `cd frontend`
  - `npm install`
  - `npm run dev`
  - App URL: `http://localhost:5173/`

**Key Backend Modules**
- Auth
  - Endpoints: `POST /auth/register`, `/auth/login`, `/auth/send-otp`, `/auth/verify-otp`, `/auth/reset-password`
  - JWT helpers: `backend/src/utils/jwt.js:1`
  - Password helpers: `backend/src/utils/password.js:1`
  - OTP email: `backend/src/utils/sendEmail.js:1`
  - Controllers/Service: `backend/src/modules/auth/auth.controller.js:1`, `backend/src/modules/auth/auth.service.js:13`
- Products
  - CRUD + soft delete, search
  - Routes: `backend/src/modules/products/product.routes.js:4`
  - Service: `backend/src/modules/products/product.service.js:16`
- Warehouses & Locations
  - CRUD
  - Routes: `backend/src/modules/warehouses/warehouse.routes.js:4`, `backend/src/modules/locations/location.routes.js:4`
- Stock
  - Queries by product/location/warehouse; low-stock view
  - Routes: `backend/src/modules/stock/stock.routes.js:4`
- Receipts (Incoming)
  - Endpoints: `POST /receipts/create`, `POST /receipts/validate/:id`, `GET /receipts`, `GET /receipts/:id`
  - Transaction + `StockMove` insert: `backend/src/modules/receipts/receipt.service.js:31`
- Deliveries (Outgoing)
  - Endpoints: `POST /deliveries/create`, `POST /deliveries/validate/:id`, `GET /deliveries`, `GET /deliveries/:id`
  - Transaction + `StockMove` insert: `backend/src/modules/deliveries/delivery.service.js:27`
- Transfers (Internal)
  - Endpoints: `POST /transfers/create`, `POST /transfers/validate/:id`, `GET /transfers`, `GET /transfers/:id`
  - Transaction + `StockMove` insert: `backend/src/modules/transfers/transfer.service.js:27`
- Adjustments (Physical Count)
  - Endpoints: `POST /adjustments/create`, `GET /adjustments`, `GET /adjustments/:id`
  - Transaction + `StockMove` insert: `backend/src/modules/adjustments/adjustment.service.js:6`
- Activity Log
  - `GET /activity` — stock moves timeline
  - Routes: `backend/src/modules/activity/activity.routes.js:5`
- CSV Export
  - `GET /export/products`, `/export/stock`, `/export/ledger`
  - Routes: `backend/src/modules/export/export.routes.js:5`

**StockMove Ledger**
- Inserts for every movement capturing: `productId`, `qty`, `moveType`, `fromLocationId`, `toLocationId`, `referenceType`, `referenceId`, `performedById`, `resultingQty`, `unitCost`, `totalCost`.
- Examples: Receipts `backend/src/modules/receipts/receipt.service.js:51`, Deliveries `backend/src/modules/deliveries/delivery.service.js:48`, Transfers `backend/src/modules/transfers/transfer.service.js:52`, Adjustments `backend/src/modules/adjustments/adjustment.service.js:33`.

**Security**
- Auth middleware verifies JWT and attaches `req.user`: `backend/src/middlewares/auth.js:1`
- Role guards for sensitive operations: `backend/src/middlewares/roles.js:1`
  - Applied on create/validate/delete routes in movement and product modules
- Central error handler: `backend/src/middlewares/errorHandler.js:1`

**Frontend Highlights**
- Protected routing: `frontend/src/router/AppRouter.jsx:28`
- Auth context storing `token` & `user`: `frontend/src/context/AuthContext.jsx:1`
- Axios client with `Authorization` header: `frontend/src/api/apiClient.js:1`
- Pages
  - Auth: login, signup, forgot/verify/reset
  - Dashboard: KPIs, charts, warehouse levels, CSV export
  - Products: list/search, add, edit, stock per product
  - Warehouses & Locations: list/create, view locations
  - Stock: low stock and product stock views
  - Receipts/Deliveries/Transfers: list, create, details, validate
  - Adjustments: list, create
  - Activity: timeline of stock moves

**Development Notes**
- ESM imports throughout (`"type": "module"`).
- Prisma Decimal used for quantities/prices to preserve precision.
- CORS origins controlled via `ORIGIN_URLS` in backend `.env`.

**Run Commands**
- Backend
  - `npm run prisma:generate` — generate Prisma client
  - `npm start` — start Express server
- Frontend
  - `npm run dev` — start Vite dev server

**Environment Management**
- Env files are ignored by Git. Use the provided `.env.example` files to configure deployments.

**License**
- ISC (default). Update as needed.
