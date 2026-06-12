# Nova Sweets & More 

A full-stack web application for a dessert café. The app showcases the menu, handles featured products on the homepage, and includes a password-protected admin dashboard for managing menu items.

![nova mockup image](https://github.com/enkelar/Nova-Sweets/blob/6a17b40b340315481105079b6dabcb59f0053dd0/nova-mockup.png)

---

## Tech Stack

### Frontend
- **React 19** with Vite 8
- **React Router v7** for client-side routing
- **Lucide React** for icons
- **CSS**

### Backend
- **Node.js** with **Express 5**
- **MongoDB** via **Mongoose**
- **JWT** authentication
- **bcrypt** for password hashing
- **Joi** for request validation
- **express-rate-limit** for API protection

---

## Project Structure

```
├── frontend/          # React + Vite client
│   └── src/
│       ├── assets/
│       ├── auth/          # useAuth hook, RequireAuth guard
│       ├── components/
│       │   ├── layout/    # Header, Footer, Layout
│       │   ├── sections/  # Hero, Featured, Menu, Contact, etc.
│       │   └── GooeyMenu/ # Animated nav dropdown
│       └── pages/
│           ├── Home.jsx
│           ├── Menu.jsx
│           ├── Login.jsx
│           └── admin/     # AdminLayout, Dashboard, Products
│
└── backend/           # Express API server
    ├── models/        # Mongoose schemas (User, Product, Category)
    ├── routes/        # Auth, Products, Categories, Admin
    ├── middleware/    # JWT auth middleware
    ├── src/
    │   ├── middleware/
    │   └── seed/      # Admin + category seeder
    ├── db.js
    └── server.js
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- MongoDB (local or Atlas)

### 1. Clone the repository

```bash
git clone <repo-url>
cd nova-sweets
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file based on `.env.example`:

```env
PORT=8080
DB_URL=mongodb://localhost:27017/nova-sweets
JWTPRIVATEKEY=your_secret_key_here

admin_email=admin@example.com
admin_password=YourStrongPassword!
```

Seed the database with an admin user and default categories:

```bash
npm run seed-admin
```

Start the backend server:

```bash
npm run dev      # development (nodemon)
npm start        # production
```

The API will be available at `http://localhost:8080`.

### 3. Set up the frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend dev server runs at `http://localhost:5173` and proxies `/api` and `/auth` requests to the backend.

---

## Features

### Public Pages
- **Home** — Hero section, featured products, brand story, contact & map
- **Menu** — Full product listing with category filters and search

### Admin Panel (`/admin`)
- Protected by JWT — only users with `role: admin` can access
- **Dashboard** — Quick overview
- **Products** — Create, edit, and delete menu items with category assignment

### API Endpoints

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| POST | `/auth/login` | Admin login | — |
| GET | `/api/products` | List products (with filters) | — |
| GET | `/api/products/featured` | Featured products (max 3) | — |
| GET | `/api/categories` | List categories | — |
| GET | `/api/admin/products` | All products (admin) | Admin |
| POST | `/api/admin/products` | Create product | Admin |
| PUT | `/api/admin/products/:id` | Update product | Admin |
| DELETE | `/api/admin/products/:id` | Delete product | Admin |

---

## Default Categories

Seeded automatically by `npm run seed-admin`:

- Cake
- Coffee
- Pastry
- Tart

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `PORT` | Port the backend listens on (default: `5000`) |
| `DB_URL` | MongoDB connection string |
| `JWTPRIVATEKEY` | Secret key for signing JWTs |
| `admin_email` | Email for the seeded admin account |
| `admin_password` | Password for the seeded admin account |

---

## Rate Limiting

| Route | Window | Max Requests |
|-------|--------|-------------|
| `/auth/*` | 1 min | 5 |
| `/api/products`, `/api/categories` | 1 min | 100 |
| `/api/admin/*` | 1 min | 5 |

---

## Scripts

### Backend
```bash
npm run dev          # Start with nodemon (hot reload)
npm start            # Start production server
npm run seed-admin   # Seed admin user and default categories
```

### Frontend
```bash
npm run dev          # Start Vite dev server
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # ESLint
```

---
