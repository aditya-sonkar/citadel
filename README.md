# Citadel

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5%2F6-3178c6?style=flat-square&logo=typescript)
![Node Express](https://img.shields.io/badge/Node.js-Express_5-green?style=flat-square&logo=node.js)
![PostgreSQL Prisma](https://img.shields.io/badge/PostgreSQL-Prisma_7-blue?style=flat-square&logo=prisma)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS_v4-38bdf8?style=flat-square&logo=tailwind-css)
![Docker](https://img.shields.io/badge/Docker-Container-2496ed?style=flat-square&logo=docker)
![Vercel](https://img.shields.io/badge/Vercel-Frontend-black?style=flat-square&logo=vercel)
![Render](https://img.shields.io/badge/Render-Backend-46a2f1?style=flat-square&logo=render)
![License MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)

Citadel is a self-administered Identity and Access Management (IAM) system. It features a robust policy evaluation engine that handles identity policies, group policies, explicit denies, implicit denies, and permission boundaries. Management routes are protected by the same policy middleware, preventing privilege escalation through delegation bypass control.

## Key Features

- **Fine-Grained JSON Policy Engine:** Native, declarative JSON policy matching supporting `Effect`, `Action`, and `Resource` (including wildcard `*` matching).
- **Self-Administered Middleware:** Management routes are guarded by the engine itself—admin actions are validated using active policies.
- **Permission Boundaries:** Restrict the maximum permissions a user can possess, overriding any attached identity or group policies.
- **Delegation & Privilege Escalation Guard:** Built-in delegation checks prevent users from granting permissions beyond their own boundaries.
- **Interactive Policy Simulator:** Test specific user requests (`Action`, `Resource`) in real time to visualize the authorization path, matching statements, and decisions.
- **Audit Logs & Observability:** Real-time logging of user activity, system actions, targeted resources, and policy evaluation decisions.
- **User, Group & Session Management:** Full CRUD operations for organizational members, group memberships, inline/managed policies, and active sessions.

---

## Screenshots

| Public Landing Page | Admin Dashboard Home |
| :---: | :---: |
| ![Landing Page](./frontend/public/screenshots/landing.png?v=2) | ![Admin Dashboard](./frontend/public/screenshots/admin-dashboard.png) |
| *Public landing page and overview* | *Manage users, groups, policies, and platform metrics* |

| Policy Simulator | User Details & Policies |
| :---: | :---: |
| ![Policy Simulator](./frontend/public/screenshots/simulator.png) | ![User Details](./frontend/public/screenshots/user-details.png) |
| *Evaluate policies dynamically and trace execution flow* | *Edit inline policies, attach managed policies, and set boundaries* |

---

## Tech Stack

**Frontend (`frontend/`):**
- **Language:** TypeScript
- **Framework:** Next.js 16 + React 19 (Turbopack)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`)
- **Animations & Smooth Scrolling:** Framer Motion, GSAP (`@gsap/react`), Lenis
- **Icons:** Lucide React
- **State & Networking:** TanStack React Query, Axios
- **Linting:** ESLint 9 (`eslint-config-next`)

**Backend (`backend/`):**
- **Language:** TypeScript (Node.js)
- **Framework:** Express 5
- **Database & ORM:** PostgreSQL + Prisma 7 (`@prisma/adapter-pg`, `pg`)
- **Authentication & Security:** JWT (`jsonwebtoken`), `bcryptjs`, `helmet`, `cors`, `cookie-parser`, `express-rate-limit`
- **Validation & Logging:** Zod, Winston, Morgan
- **IAM Engine:** Custom AWS-style IAM policy evaluator (`backend/src/iam/`)

**Deployment & DevOps:**
- **Containerization:** Docker (multi-stage backend `Dockerfile`) & Docker Compose (`docker-compose.yml`)
- **Hosting:** Vercel (Frontend) & Render (Backend via `render.yaml`)

---

## API Route Groups

- `GET /health` — Service health check
- `/api/auth` — Authentication, token refresh, and logout
- `/api/users` & `/api/iam/users` — User management and IAM attachments
- `/api/iam/groups` — Group management and memberships
- `/api/iam/policies` — Managed and inline JSON policies
- `/api/iam/evaluate` — Real-time policy evaluation simulator
- `/api/iam/audit-logs` — Authorization and activity audit logs
- `/api` — Protected resource endpoints

---

## Getting Started

### Prerequisites
- Node.js (v20+)
- PostgreSQL instance running locally or hosted (e.g., Neon, Supabase, Render)

### 1. Clone & Install
Install dependencies for both the backend and frontend:

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Environment Variables
Create a `.env` file in the `backend` folder (see `backend/.env.example`):

```env
# PostgreSQL connection string
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/citadel_iam?schema=public"

# Server configuration
PORT=5000
NODE_ENV=development

# JWT Secrets (minimum 8 characters)
JWT_ACCESS_SECRET="super_secret_access_token_key"
JWT_REFRESH_SECRET="super_secret_refresh_token_key"
JWT_ACCESS_EXPIRY="15m"
JWT_REFRESH_EXPIRY="7d"

# Bcrypt & Logging
BCRYPT_SALT_ROUNDS=10
LOG_LEVEL="info"

# Allowed frontend origin for CORS
CORS_ORIGIN="http://localhost:3000"
```

*(Optional for local dev)* Create a `.env.local` file in the `frontend` folder if you want to override the API base URL:

```env
NEXT_PUBLIC_API_URL="http://localhost:5000/api"
```

> In local development (`NODE_ENV=development`), `frontend/next.config.ts` automatically proxies `/api/:path*` requests to `http://localhost:5000/api/:path*`. For production deployments (e.g., Vercel), set `NEXT_PUBLIC_API_URL` to your deployed backend `/api` URL.

### 3. Database Migration & Seeding
Prepare your PostgreSQL database using Prisma:

```bash
cd backend
# Generate Prisma client & run migrations
npx prisma migrate dev

# Seed initial users, policies, and groups
npx ts-node prisma/seed.ts
```

### 4. Run the Development Servers
Open two terminals:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

Visit `http://localhost:3000` to view the Citadel console.

---

## Seed Credentials

Running `npx ts-node prisma/seed.ts` provisions the following initial users for testing the IAM engine:

| User | Email | Password | Role / Details |
|------|-------|----------|----------------|
| **Root** | `root@org.local` | `root1234` | The absolute admin. Bypasses all IAM checks. |
| **Alice** | `alice@org.local` | `alice1234` | Member of `Viewers` group (`ReadOnlyAccess`). |
| **Bob** | `bob@org.local` | `bob1234` | Standard user with no initial permissions. |
| **Charlie** | `charlie@org.local` | `charlie1234` | Standard user with no initial permissions. |

## License
This project is licensed under the MIT License.
