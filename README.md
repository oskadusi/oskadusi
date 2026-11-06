# OSKADUSI

Official website for **OSIS SMKN 2 Kota Bekasi (OSKADUSI)** — showcasing student council profiles, organization structures, featured school programs, event announcements, blogs/news, and an administrative portal for content publishing.

---

## 🚀 Features

- **Modern & Responsive UI**: Fast and sleek dark theme built with React 19 and Tailwind CSS.
- **Dynamic Content & Sections**:
  - **Hero & Identity**: Responsive brand showcases and quick action links.
  - **About Us**: Vision, missions, and leadership spotlight.
  - **Programs**: Key initiatives (Leadership Academy, Mentorship, Community Outreach).
  - **Organization Structure**: Division breakdown and leadership boards.
  - **Upcoming Events & Registration**: Event tiers and pricing details.
  - **Student Voices (Testimonials)**: Testimonials from active student leaders.
  - **FAQ**: Common questions about recruitment, proposals, and student resources.
  - **Blog & News**: Public news updates with category filters, pagination, and markdown post viewing.
  - **Contact**: Inquiries and proposal submissions.
- **Admin Management Portal (`/admin`)**:
  - Secure JWT-authenticated dashboard.
  - Full CRUD for news/articles with markdown formatting.
  - Draft vs. published status controls.
- **Lightweight & High Performance**:
  - Optimized images (WebP format with responsive scaling).
  - Zero heavy 3D/canvas bottlenecks or unneeded client loops.
  - Code-split routes via `React.lazy` and manual Vite chunking.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite 7](https://vite.dev/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Routing**: [React Router DOM v7](https://reactrouter.com/)
- **Package Manager**: [pnpm](https://pnpm.io/)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express](https://expressjs.com/)
- **Database**: [SQLite](https://www.sqlite.org/) via `better-sqlite3` (WAL mode enabled)
- **Auth**: `jsonwebtoken` (JWT) + `bcryptjs` password hashing

---

## 📁 Project Structure

```text
oskadusi/
├── backend/                   # Express + SQLite REST API
│   ├── src/
│   │   ├── db/                # Schema migrations, SQLite connection, seeds
│   │   ├── middleware/        # JWT auth, CORS, error handlers
│   │   ├── routes/            # Posts and auth endpoints
│   │   └── index.ts           # Server entry point
│   ├── package.json
│   └── tsconfig.json
├── public/                    # Optimized static assets & logos
├── src/                       # React frontend source
│   ├── components/            # Reusable components (e.g., Navigation)
│   ├── hooks/                 # Custom React hooks (useInView)
│   ├── lib/                   # API client and utility helpers
│   ├── pages/                 # BlogPage, BlogPostPage, AdminPage
│   ├── sections/              # Landing page sections (Hero, About, Programs, etc.)
│   ├── config.ts              # Centralized site configurations & texts
│   ├── App.tsx                # App root & routing
│   └── main.tsx               # Entry point
├── deploy/                    # Deployment scripts & Nginx reverse proxy configs
├── pnpm-workspace.yaml        # pnpm monorepo workspace configuration
├── package.json
└── vite.config.ts
```

---

## ⚙️ Getting Started

### Prerequisites
- **Node.js**: `v20+` or `v22+`
- **pnpm**: `v10+` or `v12+` (Install via `npm install -g pnpm` or `corepack enable`)

### 1. Clone Repository
```bash
git clone https://github.com/whyfren/oskadusi.git
cd oskadusi
```

### 2. Install Dependencies
```bash
pnpm install
```

### 3. Environment Configuration

#### Frontend (`.env` in root, optional for development):
```env
VITE_API_URL=/api
```

#### Backend (`backend/.env`):
Create `backend/.env` (refer to `backend/.env.example`):
```env
PORT=3001
NODE_ENV=development
JWT_SECRET=your-secure-jwt-secret-here
ADMIN_USERNAME=admin
ADMIN_PASSWORD=oskadusi2026
FRONTEND_URL=http://localhost:5173
```

### 4. Run Development Server

Run both frontend and backend concurrently with one command:
```bash
pnpm run dev:all
```

Or run them individually in separate terminal sessions:
```bash
# Frontend (Vite) on http://localhost:5173
pnpm run dev

# Backend (Express API) on http://localhost:3001
pnpm run backend:dev
```

---

## 📦 Production Build & Testing

```bash
# Run linting
pnpm run lint

# Build frontend and backend
pnpm run build:all

# Preview production client build
pnpm run preview
```

---

## 🚢 Deployment

The repository includes production configuration ready for deployment with **PM2** and **Nginx**:
- `ecosystem.config.cjs`: PM2 process manager configuration.
- `deploy/nginx.conf`: Nginx reverse proxy configuration.
- `deploy/deploy.sh`: Automated deployment script.

```bash
# Start production process with PM2
pm2 start ecosystem.config.cjs
```

---

## 🤝 Contribution & License

Maintained by **OSKADUSI** (OSIS SMKN 2 Kota Bekasi).  
*Leading with purpose, serving with passion.*
