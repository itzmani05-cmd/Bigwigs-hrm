# BigWigs WorkOS — Setup Guide

Step-by-step instructions to get the client and server running locally, and to
get RBAC-protected endpoints usable end-to-end.

## 1. Prerequisites

- Node.js 20+ and npm
- A PostgreSQL database you can connect to (local Postgres, Docker, or a
  hosted instance like Supabase)

## 2. Install dependencies

```bash
cd server && npm install
cd ../client && npm install
```

## 3. Configure environment variables

Copy/edit `server/.env`:

```env
DATABASE_URL="postgresql://user:password@host:5432/dbname?schema=public"
PORT=3000
JWT_SECRET="change-me-in-production"
JWT_EXPIRES_IN="1d"
CLIENT_URL="http://localhost:5173"
```

If your database sits behind a connection pooler in transaction mode (e.g.
Supabase's default port `6543`), also set a session-mode URL for running
migrations — pooled transaction connections can't create the shadow database
`migrate dev` needs:

```env
DIRECT_URL="postgresql://user:password@host:5432/dbname?schema=public"
```

(For Supabase specifically, the direct URL is the same connection string on
port `5432` instead of `6543`.)

## 4. Set up the database schema

Generate the Prisma client:

```bash
cd server
npx prisma generate
```

Push the schema to your database. If you're on a pooled connection, point
`DATABASE_URL` at the direct/session URL just for this command:

```bash
DATABASE_URL="<your-direct-url>" npx prisma db push
```

(On Windows PowerShell: `$env:DATABASE_URL="<your-direct-url>"; npx prisma db push`)

## 5. Seed the permission catalog and default roles

This creates every `module:action` permission the API checks, plus two
starter roles: **Super Admin** (all permissions) and **Employee**
(self-service access — apply for leave, manage own personal info, etc.).

```bash
npx nest build
node -r dotenv/config dist/prisma/seed.js
```

## 6. Create your first user and grant them a role

There's no public "register" endpoint by design — accounts are created via
`POST /api/v1/employees` (which also provisions the login), and role
assignment happens over the API too. To bootstrap the very first admin
account before anyone can call those endpoints, insert directly:

```sql
-- 1. Create the user (hash the password with bcrypt first, e.g. via a
--    one-off Node script: require('bcryptjs').hashSync('YourPassword123!', 10))
INSERT INTO users (id, email, password_hash, is_active, is_verified, created_at, updated_at)
VALUES (gen_random_uuid(), 'admin@company.com', '<bcrypt-hash>', true, false, now(), now());

-- 2. Give that user an employee profile (approvers must be employees —
--    LeaveApproval.approverId references Employee, not User)
INSERT INTO employees (id, user_id, employee_code, first_name, employment_status, joining_date, created_at, updated_at)
VALUES (gen_random_uuid(), '<user-id-from-step-1>', 'ADMIN001', 'Admin', 'ACTIVE', now(), now(), now());

-- 3. Grant Super Admin
INSERT INTO user_roles (id, user_id, role_id, assigned_at)
SELECT gen_random_uuid(), '<user-id-from-step-1>', id, now()
FROM roles WHERE name = 'Super Admin';
```

From here on, this admin account can create further employees and assign
roles entirely through the API.

## 7. Run the server

```bash
cd server
npm run start:dev
```

Confirm it booted by checking the Swagger docs:

**http://localhost:3000/api/docs**

(All feature routes live under `/api/v1/...`; only the docs page is
unprefixed.)

## 8. Run the client

```bash
cd client
npm run dev
```

Open **http://localhost:5173** — you'll land on `/login`.

## 9. Log in and verify

```bash
curl -c cookies.txt -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@company.com","password":"YourPassword123!"}'

curl -b cookies.txt http://localhost:3000/api/v1/auth/me
```

A successful login sets an httpOnly `access_token` cookie and records a
session row in `auth_sessions` — logging out revokes that session
server-side, not just on the client.

## 10. Everyday workflow

- **Departments/Designations/Shifts/Teams** — set these up first
  (`/api/v1/departments`, `/designations`, `/shifts`, `/teams`), since
  employees reference them.
- **Employees** — `POST /api/v1/employees` creates both the login and the
  employee profile in one call.
- **Leave** — create leave types, allocate balances per employee per year,
  then employees can apply; approvers act on `pending-approvals`.
- **Calendar** — `GET /api/v1/calendar?from=...&to=...` merges holidays,
  approved leave, and events for a date range.
- **Audit** — every create/update/approve/assign action is logged to
  `audit_logs` with the acting user attached.

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `403 Forbidden` on an endpoint | The logged-in user's role doesn't include that permission | Assign a role that has it via `POST /api/v1/users/:userId/roles`, or check `GET /api/v1/permissions` for the exact key |
| `prisma migrate dev` hangs | Pooled connection can't create a shadow database | Use `prisma db push` against the direct/session URL instead (see step 4) |
| Leave approve/reject fails with "no employee profile" | The approver's user account has no `Employee` row | Every approver needs an employee profile — see step 6 |
| CORS errors from the browser | `CLIENT_URL` in `server/.env` doesn't match where the frontend runs | Update `CLIENT_URL` to match, restart the server |
