# BigWigs WorkOS

**An all-in-one HR and workplace operations platform** — people, attendance, leave, payroll, projects, assets, billing and team chat in a single, role-aware workspace.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-11-E0234E?logo=nestjs&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Supabase-4169E1?logo=postgresql&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

---

## Table of contents

- [Overview](#overview)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Available scripts](#available-scripts)
- [Roles and permissions](#roles-and-permissions)
- [API documentation](#api-documentation)
- [Deployment](#deployment)
- [Project documentation](#project-documentation)

---

## Overview

BigWigs WorkOS replaces the spreadsheets and disconnected tools a growing company uses to run its people operations. Every screen is driven by a fine-grained permission model, so an employee, a team leader, HR and a super admin each see exactly the workspace their role needs — from the same application.

The repository is a monorepo with two applications:

| App | Path | Description |
|---|---|---|
| **Client** | [`client/`](client) | React single-page app (Vite) |
| **Server** | [`server/`](server) | NestJS REST API with Prisma and PostgreSQL |

---

## Features

### People
- **Employee directory** with profiles, departments, designations, shifts (name and hours shown in the list and on each profile) and reporting lines
- **Profile photos** with a built-in crop step (drag to reposition, zoom, then save a square image) and **employee documents**, stored in private Supabase Storage and served through short-lived signed URLs. Employees change their own photo from **Profile & Settings**; HR and admins can change anyone's
- Personal information, emergency contacts and document verification
- **Teams** with leaders and members, and an organisation-wide **Company Setup**

### Time and attendance
- Check-in / check-out with **work sessions** and automatic total-hours calculation
- Team attendance view, manual corrections and **attendance audit flags**
- Shift-aware late and early-leave detection, including **overnight shifts** (for example 22:00 to 06:00): a night shift's attendance belongs to the day it started, and the shift end is the next morning
- Any number of shifts, one assigned per employee
- **Shift planner** — plan shift assignments and rotations, let employees request a shift change from **My Shifts**, and approve or reject requests from the **Approvals** tab. An employee's upcoming shift schedule also shows on their profile

### Onboarding and offboarding
- **Onboarding checklists** for new joiners, with templates, auto-checked items and a personal **My Onboarding** page
- **Exit management** — resignation and offboarding workflow, task batches, asset and work **handover**, final **settlement** calculation, and generated exit letters

### Leave
- Configurable leave types and yearly allowances
- Apply, approve, reject or send back — with per-employee balances
- Company-wide request history for HR and managers

### Payroll
- Salary structures and components, statutory rules (PF, ESI, PT, TDS)
- Payroll runs with payslips, tax declarations and reports
- Self-service payslip and tax view for employees

### Projects
- Projects with members, a **kanban / table task board**, drag-and-drop ordering
- Task assignees, comments and attachments
- Project-manager and team-leader dashboards

### Operations
- **Asset management** — register, assign, return, maintain and retire company assets; employee asset requests
- **Invoice and billing** — clients, invoices (with PDF generation), payments and reports
- **Company policies** library and a built-in **spreadsheet** workspace (Univer)
- **Holidays and events** calendar with event attendees
- **Company chat** with live updates (server-sent events)
- Sticky notes, activity and presence tracking, and a full **audit log**

### Platform
- JWT authentication in an httpOnly cookie, with server-side session revocation
- Password reset by email (SMTP), in-app notifications, and Sentry error reporting
- Encrypted employee bank details
- Role-based access control at both the API and the UI level
- Light and dark themes, responsive layout down to phone width

---

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS 4, TanStack Query, React Router 7, React Hook Form + Zod, Recharts, Univer (spreadsheets) |
| Backend | NestJS 11, Prisma 7, PostgreSQL, Passport JWT, class-validator, Swagger / OpenAPI |
| Storage | Supabase Storage (private bucket, signed URLs) |
| Email | Nodemailer over SMTP |
| Hosting | Vercel (client), Render (server), Supabase (database and storage) |

---

## Architecture

```
┌──────────────────┐   HTTPS + httpOnly cookie   ┌──────────────────┐   Prisma   ┌──────────────┐
│  React client    │ ──────────────────────────► │   NestJS API     │ ─────────► │  PostgreSQL  │
│  (Vercel)        │ ◄── JSON / SSE (chat) ───── │   (Render)       │            │  (Supabase)  │
└──────────────────┘                             └────────┬─────────┘            └──────────────┘
        ▲                                                  │ service-role key
        │            short-lived signed URL                ▼
        └──────────────────────────────────────── ┌──────────────────┐
                                                  │ Supabase Storage │
                                                  └──────────────────┘
```

```
bigwigshrm/
├── client/                 # React SPA
│   └── src/
│       ├── pages/          # Route-level screens (lazy-loaded)
│       ├── components/     # Feature and UI components
│       ├── lib/            # API clients, formatting and access helpers
│       ├── context/        # Auth and confirm-dialog providers
│       └── types/          # Shared API types
├── server/                 # NestJS API
│   ├── prisma/             # Schema, migrations and seed
│   └── src/                # One module per domain (auth, employees, payroll, …)
└── data/docs/              # Setup, roles and API guides
```

Every API route is protected by `JwtAuthGuard` and `PermissionsGuard`, and declares the permission it needs (for example `employees:update`). The client reads the same permission keys from `/auth/me` to decide what to show.

---

## Getting started

### Prerequisites

- **Node.js** 20.19+ or 22.13+, and npm
- A **PostgreSQL** database — a [Supabase](https://supabase.com) project is recommended, since it also provides file storage

### 1. Clone and install

```bash
git clone https://github.com/itzmani05-cmd/Bigwigs-hrm.git
cd Bigwigs-hrm

cd server && npm install
cd ../client && npm install
```

### 2. Configure the server

```bash
cd server
cp .env.example .env
```

Fill in at least `DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET` and `CLIENT_URL`. See [Environment variables](#environment-variables) for the full list.

### 3. Set up the database

```bash
npm run prisma:generate   # generate the Prisma client
npm run prisma:deploy     # apply all migrations
```

Seed the permission catalogue, the default roles and reference data:

```bash
npm run build
node -r dotenv/config dist/prisma/seed.js
```

### 4. Start both apps

```bash
# terminal 1 — API on http://localhost:3000
cd server
npm run start:dev

# terminal 2 — client on http://localhost:5133
cd client
npm run dev
```

### 5. Create the first administrator

Sign up at **http://localhost:5133/signup**, then grant that account the Super Admin role directly in the database:

```sql
INSERT INTO user_roles (id, user_id, role_id, assigned_at)
SELECT gen_random_uuid(), u.id, r.id, now()
FROM users u, roles r
WHERE u.email = 'you@company.com' AND r.name = 'Super Admin';
```

Log in again. From here, every further employee, role and setting can be managed from the app.

### 6. (Optional) Load demo data

To see every screen filled in, load the sample data into a **development** database. Each script only adds rows, skips anything already there, can be run twice, and refuses to run with `NODE_ENV=production`. Run them from `server/`, and pass `--yes` to confirm:

```bash
npm run seed:demo-data -- --yes     # company, 20 people, ~2 months of attendance, leave, projects, invoices, assets, chat
npm run seed:shift-data -- --yes    # 3 shifts, 12 people, ~2 months of shift-wise attendance
npm run seed:payroll-demo -- --yes  # sample payroll runs and payslips (needs the payroll setup first)
```

`seed:demo-data` expects the Super Admin `admin@company.com` from step 5 to exist, and the base seed from step 3.

**Shifts in the sample data**

| Shift | Hours | Overnight | People |
|---|---|---|---|
| Morning (`MRN`) | 06:00–14:00 | no | 4 |
| Afternoon (`AFT`) | 14:00–22:00 | no | 4 |
| Night (`NGT`) | 22:00–06:00 | yes | 4 |

The earlier demo shifts (`EAR`, `GEN`, `FLX`) are day-time shifts. Night attendance is stored against the day the shift started: a check-in at 22:00 on Monday and a check-out at 06:00 on Tuesday are one record dated Monday.

**Demo logins** all use the password `Demo@12345`. Emails end in `@bigwigs-demo.test`, and employee codes start with `DEMO` or `SHF`.

| Role | Email |
|---|---|
| HR | `meenakshi.pillai@bigwigs-demo.test` |
| Project Manager | `vikram.rao@bigwigs-demo.test` |
| Team Leader | `ananya.krishnan@bigwigs-demo.test` |
| Employee | `aditi.chawla@bigwigs-demo.test` |
| Team Leader, Morning / Afternoon / Night shift | `harsh.vardhan@…`, `smita.deshpande@…`, `jaideep.mehta@…` |
| Employee, Night shift | `naveen.kumar@bigwigs-demo.test` |

There are no demo logins for the Super Admin or Admin roles; use the account you created in step 5. Never run the demo seeds against a production database.

---

## Environment variables

### Server (`server/.env`)

| Variable | Required | Description |
|---|:---:|---|
| `DATABASE_URL` | ✅ | Runtime Postgres connection (may be pooled, e.g. Supabase port `6543`) |
| `DIRECT_URL` | ✅ | Direct connection used by Prisma Migrate (Supabase port `5432`) |
| `JWT_SECRET` | ✅ | Random string of at least 32 characters (`openssl rand -base64 48`) |
| `JWT_EXPIRES_IN` | | Token lifetime, e.g. `1h` or `1d` |
| `BANK_DATA_KEY` | production | Encrypts employee bank account numbers (32 bytes, base64 or hex: `openssl rand -base64 32`). Never change it once data exists |
| `CLIENT_URL` | ✅ | Allowed CORS origin(s), comma-separated; also used in password-reset links |
| `PORT` | | API port (default `3000`) |
| `SUPABASE_URL` | ✅* | Supabase project URL — *required for documents and photos* |
| `SUPABASE_SERVICE_ROLE_KEY` | ✅* | Supabase service-role key. **Server only — never expose to the client** |
| `SUPABASE_EMPLOYEE_DOCUMENTS_BUCKET` | | Private bucket name (default `employee_details`) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD` | | Outgoing email. Leave `SMTP_HOST` empty in development to log reset links instead |
| `MAIL_FROM` | | Sender shown on emails (defaults to `SMTP_USER`) |
| `COMPANY_TIMEZONE` | | IANA timezone for attendance days (default `Asia/Kolkata`) |
| `UPLOADS_DIR` | | Local folder for task and asset attachments (default `./uploads`) |
| `COMPANY_NAME`, `COMPANY_ADDRESS`, `COMPANY_GSTIN`, `COMPANY_EMAIL`, `COMPANY_PHONE` | | Issuer details printed on invoice PDFs |

[`server/.env.example`](server/.env.example) documents every variable, including presence and heartbeat tuning.

### Client (`client/.env`)

| Variable | Description |
|---|---|
| `VITE_API_URL` | API base URL, e.g. `http://localhost:3000/api/v1` |

---

## Available scripts

### Server

| Command | Description |
|---|---|
| `npm run start:dev` | Start the API with hot reload |
| `npm run build` | Compile to `dist/` |
| `npm run start:prod` | Run the compiled API |
| `npm run prisma:generate` | Generate the Prisma client |
| `npm run prisma:deploy` | Apply database migrations |
| `npm run seed:demo-data -- --yes` | Add the sample company, people and two months of data |
| `npm run seed:shift-data -- --yes` | Add the Morning, Afternoon and Night shifts with people and attendance |
| `npm run seed:payroll-demo -- --yes` | Add sample payroll runs and payslips |
| `npm test` | Run unit tests (Jest) |
| `npm run lint` | Lint and auto-fix with ESLint |

### Client

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Lint with Oxlint |
| `npm test` | Run component and unit tests (Vitest + Testing Library) |
| `npm run test:watch` | Run tests in watch mode |

---

## Roles and permissions

Access is controlled by `module:action` permissions (for example `leave-requests:approve`), grouped into roles. The seed creates these default roles:

| Role | Primary access |
|---|---|
| **Super Admin** | Everything, including company setup, roles and permissions |
| **Admin** | Operational management, billing and administration |
| **HR** | Employees, attendance, leave, holidays, salary and payroll |
| **Project Manager** | Projects, project teams and progress |
| **Team Leader** | Team members, task allocation and daily performance |
| **Employee** | Personal dashboard, attendance, leave, payslips and own assets |

Roles and their permissions can be edited from **Roles & Permissions** in the app. See [`data/docs/roles.md`](data/docs/roles.md).

---

## API documentation

With the server running, interactive Swagger documentation is available at:

**http://localhost:3000/api/docs**

Swagger is turned off when `NODE_ENV=production`, so the deployed API does not expose it.

All endpoints live under `/api/v1`. See [`data/docs/using-swagger.md`](data/docs/using-swagger.md) for authenticating in Swagger.

---

## Deployment

| Component | Platform | Notes |
|---|---|---|
| Client | **Vercel** | Root directory `client/`. Set `VITE_API_URL` to the Render API URL. [`client/vercel.json`](client/vercel.json) rewrites all routes to the SPA. |
| Server | **Render** | Root directory `server/`. Build command `npm install && npm run build:render` (generates Prisma, applies migrations, builds). Start command `npm run start:prod`. |
| Database and storage | **Supabase** | Use the pooled URL for `DATABASE_URL` and the direct URL for `DIRECT_URL`. Create the private `employee_details` bucket. |

On Render, set `NODE_ENV=production` and point `CLIENT_URL` at the Vercel URL. The client and API are on different sites, so the auth cookie is only sent cross-site (`SameSite=None; Secure`) in production mode — without it, logins will not stick.

Profile photos are loaded as plain `<img>` tags from the API, so the photo endpoint sends `Cross-Origin-Resource-Policy: cross-origin` (the rest of the API keeps helmet's stricter default). If photos upload but only initials show after deploying, check that the server includes this change.

---

## Continuous integration

A GitHub Actions workflow ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) lints, tests and builds the client and server on pull requests and pushes to `main`.

---

## Project documentation

| Document | Contents |
|---|---|
| [`data/docs/setup-guide.md`](data/docs/setup-guide.md) | Detailed local setup and troubleshooting |
| [`data/docs/roles.md`](data/docs/roles.md) | Role responsibilities |
| [`data/docs/using-swagger.md`](data/docs/using-swagger.md) | Testing the API through Swagger |

---

<p align="center">Built for BigWigs · © 2026</p>
