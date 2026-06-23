# AL-YOUSEF Electronics E-Commerce — Project Documentation

This document describes the system architecture, directory layout, development milestones, and interface contracts for the AL-YOUSEF Electronics e-commerce platform.

---

## 1. System Architecture

The AL-YOUSEF Electronics application is a modern, high-performance, single-repository e-commerce web application. It features a full-stack architecture built with a React frontend and a Node.js Hono backend, connected via a type-safe tRPC interface.

```
┌─────────────────────────────────────────────────────────┐
│                     Client (React)                      │
│   (Vite + Tailwind CSS + Framer Motion + tRPC Client)   │
└────────────────────────────┬────────────────────────────┘
                             │
                             │ tRPC Queries / Mutations
                             ▼
┌─────────────────────────────────────────────────────────┐
│                     Server (Hono)                       │
│       (Hono HTTP / Router + tRPC Fetch Adapter)         │
└────────────────────────────┬────────────────────────────┘
                             │
                             │ Drizzle ORM (SQL Queries)
                             ▼
┌─────────────────────────────────────────────────────────┐
│                  Database (PostgreSQL)                  │
│                     (Neon Hosted)                       │
└─────────────────────────────────────────────────────────┘
```

### Key Architectural Layers:
- **Frontend / Client Layer**: Built with **React 19** and compiled using **Vite 7**. The styling utilizes a premium **Dark Glassmorphism** theme configured with **Tailwind CSS**. State management and API caching are handled by **TanStack Query** integrated with **tRPC Client**.
- **Backend / API Server Layer**: Powered by **Hono** running on Node.js. Hono acts as both the API router and the production static file server. The core API endpoints are exposed via **tRPC Router**, which provides full end-to-end type safety between backend models and frontend client code.
- **Database / Data Access Layer**: Relies on **Drizzle ORM** with a **PostgreSQL** dialect, connecting to a Neon hosted instance. Schema definition, relations, migrations, and seed scripts are managed using Drizzle.

---

## 2. Directory Layout & Codebase Structure

The codebase is organized in a unified folder structure under the `/app` root directory:

```
/app
├── .agents/               # Multi-agent coordination system metadata (plans, progress, handoffs)
├── api/                   # Hono & tRPC Backend Server code
│   ├── google/            # Google OAuth helper integrations
│   ├── kimi/              # Kimi platform integrations (OAuth & APIs)
│   ├── lib/               # Server utility modules (cookies, email, env, http, vite)
│   ├── queries/           # Database query functions (e.g., users)
│   ├── boot.ts            # Main application bootloader & server configuration
│   ├── context.ts         # tRPC context generation middleware
│   ├── middleware.ts      # tRPC procedural middleware definitions
│   └── router.ts          # Main tRPC API Router definition
├── contracts/             # Shared contracts between Frontend and Backend
│   ├── constants.ts       # Shared constants (session configurations, error messages, path routing)
│   ├── errors.ts          # Standard application error definitions (badRequest, unauthorized, etc.)
│   └── types.ts           # Re-exported DB schemas and shared type declarations
├── db/                    # Drizzle ORM database setup
│   ├── migrations/        # SQL migration files managed by drizzle-kit
│   ├── relations.ts       # Relational configurations for Drizzle models
│   ├── schema.ts          # Database schema definitions (users, orders, products, etc.)
│   └── seed.ts            # Test data database seeding script
├── dist/                  # Compiled production build artifacts (Client public assets + Server boot.js)
├── public/                # Static public assets (images, logos, local uploads)
├── src/                   # React Frontend Client code
│   ├── components/        # Reusable UI components (shadcn components, layouts, charts)
│   ├── hooks/             # Custom React Hooks
│   ├── pages/             # Page view components (Home, Shop, Checkout, Admin, etc.)
│   ├── sections/          # Modular page-specific UI sections
│   ├── types/             # Frontend-specific type definitions
│   ├── App.css            # Component-level styling rules
│   ├── App.tsx            # Root application router and layout wrapper
│   ├── index.css          # Global CSS styles (Tailwind CSS initialization)
│   └── main.tsx           # React entry point
├── package.json           # Project metadata, dependencies, and script declarations
├── tailwind.config.js     # Tailwind CSS theme configuration (custom styles, animations, variants)
├── tsconfig.json          # TypeScript compilation settings
└── vite.config.ts         # Vite build configuration (manual chunk splitting, plugins)
```

---

## 3. Interface Contracts

The client and server communicate via a type-safe boundary defined using tRPC. Shared resources are declared inside the `contracts/` directory:

### Shared Constants (`contracts/constants.ts`)
- **Session Config**:
  - `cookieName`: `"kimi_sid"`
  - `maxAgeMs`: `365 days`
- **Error Messages**:
  - `unauthenticated`: `"Authentication required"`
  - `insufficientRole`: `"Insufficient permissions"`
- **Redirect Paths**:
  - Login page: `/login`
  - OAuth callback endpoint: `/api/oauth/callback`

### Shared Application Errors (`contracts/errors.ts`)
Standardized response payload structure for errors:
```typescript
type AppError = { tag: "app_error"; status: number; message: string };
```
Supported helpers:
- `badRequest(msg)` -> Status 400
- `unauthorized(msg)` -> Status 401
- `forbidden(msg)` -> Status 403
- `notFound(msg)` -> Status 404
- `internal(msg)` -> Status 500

### API Router Structure (`api/router.ts`)
The `appRouter` aggregates sub-routers representing core business logic modules:
- `ping`: Health verification endpoint.
- `auth`: Credentials & OAuth login flow queries.
- `product`: Product listing, filtering, and catalog management.
- `category`: Catalog navigation and categories.
- `cart`: Shopping cart items state persistence.
- `order`: Checkout execution and order placement (verifies price, stock, and manages email notification dispatch).
- `settings`: Store configuration options and operational states.
- `analytics`: Order volume, revenue, and product sales telemetry data.
- `review`: Product rating and review submissions.

### Standard REST Endpoints (`api/boot.ts`)
Besides tRPC, the Hono router registers direct HTTP endpoints:
- `POST /api/upload`: Local multi-part file uploads (saves to `./public/uploads`).
- `POST /api/webhooks/payment`: Callback handler for Stripe/PayPal/STC Pay notifications.
- `GET /api/health`: Health status payload (`{ status: "ok" }`).
- `GET /api/seed`: Re-runs schema generation and mock seeding.
- `GET /api/auth/google/login`: Initiates Google authentication.
- `GET /api/auth/google/callback`: Receives Google callback and issues session JWT.

---

## 4. Development Milestones

The project roadmap is structured into three execution phases:

### Milestone 1: Exploration & Setup (Current)
*   **Objective**: Audit the source codebase layout, verify the compiling capabilities, and map existing interface contracts.
*   **Tasks**:
    *   Inspect components and page definitions.
    *   Establish structural documentation (`PROJECT.md`).
    *   Verify build integrity (`npm run check` and `npm run build`).

### Milestone 2: UI/UX & Functional QA Audit
*   **Objective**: Perform deep evaluations of layout rendering, theme integrations, and functional database transactions.
*   **Tasks**:
    *   Assess **Dark Glassmorphism** rendering consistency and responsive layouts.
    *   Verify EGP currency representations and Arabic translation overrides.
    *   Audit cart calculations, inventory validation, and admin dashboard operations.

### Milestone 3: Report Synthesis & Forensic Verification
*   **Objective**: Assemble validation summaries, perform consistency checks, and deliver the final audit package.
*   **Tasks**:
    *   Formulate a comprehensive `qa_report.md` detailing bugs, root causes, and modern fixes.
    *   Perform a final build compilation run.
    *   Run automated integrity audit checks.

---

## 5. Build and Typecheck Status

### TypeScript Type Check (`npm run check`)
- **Command**: `tsc -b`
- **Status**: **Failing**
- **Summary**: Currently contains compilation errors, including:
  1. *Unused variables*: declared imports not read (e.g. `env` in `auth-router.ts` and `context.ts`, `isRTL` in `TrackOrder.tsx`).
  2. *Strict Null checks*: properties or params allowing null are passed into types expecting non-null parameters (e.g., `string | null` instead of `string` in `OrderDetail.tsx` and `TrackOrder.tsx`).
  3. *Missing window properties*: TypeScript is unaware of analytics variables (e.g., `fbq`, `TiktokAnalyticsObject` on the `window` object in `TrackingPixels.tsx`).
  4. *Schema property mismatches*: Type `number` cannot be assigned to PgColumn expressions in `review-router.ts`.

### Project Compilation (`npm run build`)
- **Command**: `vite build && esbuild api/boot.ts ...`
- **Status**: **Passing**
- **Summary**: Vite client bundling and server bundling complete successfully. Build pipeline performs manual chunk splitting (`manualChunks`) separating React, Charting, tRPC, UI components, and the app code, optimizing payload size.
