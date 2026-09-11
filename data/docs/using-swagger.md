# Using Swagger

Step-by-step guide to testing the API through the Swagger UI.

## 1. Start the server

```bash
cd server
npm run start:dev
```

## 2. Open the docs page

**http://localhost:3000/api/docs**

You'll see every controller grouped by tag: `auth`, `employees`,
`employee-personal-info`, `employee-emergency-contacts`,
`employee-documents`, `departments`, `designations`, `teams`, `shifts`,
`roles`, `permissions`, `user-roles`, `leave-types`, `leave-balances`,
`leave-requests`, `holidays`, `events`, `calendar`, `audit-logs`.

## 3. Log in first

The API authenticates with an httpOnly cookie, not a header you paste in —
so there's no "Authorize" button to click before you start. Instead:

1. Expand **auth** → `POST /api/v1/auth/login`
2. Click **Try it out**
3. Fill in the request body:
   ```json
   {
     "email": "admin@company.com",
     "password": "YourPassword123!"
   }
   ```
4. Click **Execute**

A `200` response means the server just set an `access_token` cookie in your
browser. Because Swagger UI runs on the same origin as the API
(`localhost:3000`), every request you make from this page from now on
automatically carries that cookie — no extra setup needed.

## 4. Call protected endpoints

Expand any other section, click **Try it out** on an endpoint, fill in
parameters/body if needed, and **Execute**. You're already authenticated
from step 3.

Example: `GET /api/v1/employees` should return your employee list; if the
logged-in user's role doesn't include that permission you'll get a `403`
with a message naming exactly which permission is missing, e.g.:

```json
{ "message": "Missing permission(s): employees:read", "error": "Forbidden", "statusCode": 403 }
```

## 5. Managing roles

A role is just a named bundle of permissions. Do this as a user who already
holds a role with `roles:*` and `user-roles:*` permissions (Super Admin has
all of these).

### Create a role

1. Expand **permissions** → `GET /api/v1/permissions` → **Try it out** →
   **Execute**. Copy the `id` of each permission you want the new role to
   have (e.g. `leave-requests:approve`, `employees:read`).
2. Expand **roles** → `POST /api/v1/roles` → **Try it out**
3. Fill in the body:
   ```json
   {
     "name": "Manager",
     "description": "Team leads who approve leave",
     "permissionIds": ["<id-1>", "<id-2>"]
   }
   ```
4. **Execute** — the response includes the new role's `id` and its attached
   permissions.

### Change what a role can do

`PATCH /api/v1/roles/{id}` → **Try it out** → send a new `permissionIds`
array to replace the role's permissions entirely (it's a full swap, not a
merge), or `isActive: false` to deactivate the role without deleting it.

### Assign a role to a user

1. Expand **user-roles** → `POST /api/v1/users/{userId}/roles`
2. Fill in `userId` (path) and the body:
   ```json
   { "roleId": "<role-id>" }
   ```
3. **Execute**. Re-assigning a role the user previously had (and lost) just
   reactivates it — you'll get a `409 Conflict` only if they already hold it
   right now.

The user's new permissions take effect on their **next request** — no
re-login needed, since permissions are looked up fresh from the database on
every call, not baked into the JWT.

### Remove a role from a user

`DELETE /api/v1/users/{userId}/roles/{roleId}` → **Try it out**, filling in
both path params → **Execute**. This revokes the assignment (kept as a
record with `revokedAt` set) rather than deleting it outright.

### Delete a role entirely

`DELETE /api/v1/roles/{id}` → **Try it out** → **Execute**. Only do this for
roles nobody holds anymore — it removes the role's permission bundle along
with it.

## 6. Check who you're logged in as

`GET /api/v1/auth/me` → **Try it out** → **Execute** returns the current
user without needing any input.

## 7. Log out

`POST /api/v1/auth/logout` → **Try it out** → **Execute**. This revokes the
session server-side and clears the cookie — the next protected call will
return `401` until you log in again.

## About the padlock ("Authorize") button

Swagger shows a bearer-token Authorize button because the docs are wired
with `.addBearerAuth()`, but the login endpoint doesn't return the raw JWT
in its response body — it's only set as an httpOnly cookie, which
JavaScript (including Swagger UI) can't read. That's intentional (it's what
keeps the token safe from XSS). So for this API, ignore the Authorize
button and just log in through the `auth/login` endpoint as in step 3;
everything else follows automatically.

## Common flow to try end-to-end

1. `POST /departments`, `POST /designations`, `POST /shifts` — set up the org
2. `POST /employees` — create an employee (also creates their login)
3. `POST /leave-types`, `POST /employees/{employeeId}/leave-balances` — give them leave to use
4. Log in as that employee (`POST /auth/login` with their email/password) in a
   **second browser** or an incognito window, so you keep both sessions —
   Swagger's cookie is per-browser-profile, not per-tab
5. `POST /leave-requests` as the employee, then switch back to your admin
   session and `POST /leave-requests/{id}/approve`
