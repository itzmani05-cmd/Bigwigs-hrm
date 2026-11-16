# 02 - API test cases (endpoint by endpoint)

Generated from static analysis of the NestJS controllers: **379 endpoints** in 65 controller files, **3055 cases**. The same data, filterable, is in `01-master-test-cases.xlsx` > *API Test Cases*.

**How to read the status column.** `Pass` = an automated test for exactly this case was executed in this audit (evidence given). `Not Run` = designed but not executed. `N/A` = not applicable (public route). Nothing is marked Pass without an executed test.

**Case catalogue** (applied to each endpoint where relevant): anonymous -> 401; missing permission -> 403; valid request; malformed id -> 400; non-existent id -> 404; IDOR; pagination/filter boundaries; missing body; wrong types; mass assignment; stored XSS; duplicate -> 409; parallel duplicates; repeat after state change; delete twice; delete referenced row.

| Status | Cases |
|---|---|
| Pass | 406 |
| Fail | 0 |
| Blocked | 0 |
| Not Run | 2644 |
| N/A | 5 |

## activity  (6 endpoints)

### `POST /api/v1/activity/heartbeat`  - handler `heartbeat`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-001-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-001-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-001-3 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-001-4 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-001-5 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-001-6 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-001-7 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-001-8 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-001-9 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `GET /api/v1/activity/me`  - handler `me`, permission: activity:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-002-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-002-2 | Authenticated user WITHOUT activity:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-002-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-002-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/activity/users/:userId`  - handler `userActivity`, permission: activity:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-003-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-003-2 | Authenticated user WITHOUT activity:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-003-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-003-4 | Malformed path id (:userId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-003-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-003-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `GET /api/v1/activity/users/:userId/sessions`  - handler `sessions`, permission: activity:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-004-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-004-2 | Authenticated user WITHOUT activity:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-004-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-004-4 | Malformed path id (:userId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-004-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-004-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `GET /api/v1/presence`  - handler `list`, permission: activity:read-all

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-005-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-005-2 | Authenticated user WITHOUT activity:read-all | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-005-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-005-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/presence/:userId`  - handler `get`, permission: activity:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-006-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-006-2 | Authenticated user WITHOUT activity:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-006-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-006-4 | Malformed path id (:userId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-006-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-006-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

## analytics  (1 endpoints)

### `GET /api/v1/analytics/headcount`  - handler `headcount`, permission: employees:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-007-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-007-2 | Authenticated user WITHOUT employees:read | 403 Forbidden with "Missing permission(s)", no side effects | Pass | server/test/auth-security.e2e-spec.ts > an employee is refused every admin-only area |
| API-007-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-007-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

## app.controller.ts  (1 endpoints)

### `GET /api/v1/`  - handler `getHello`, permission: public

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-008-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | N/A | See SEC cases for public-route abuse (rate limit, enumeration) |
| API-008-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-008-3 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

## assets  (34 endpoints)

### `GET /api/v1/asset-requests`  - handler `list`, permission: asset-requests:review

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-009-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-009-2 | Authenticated user WITHOUT asset-requests:review | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-009-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-009-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `POST /api/v1/asset-requests/:id/approve`  - handler `approve`, permission: asset-requests:review

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-010-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-010-2 | Authenticated user WITHOUT asset-requests:review | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-010-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-010-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-010-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-010-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-010-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-010-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-010-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-010-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-010-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-010-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-010-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/asset-requests/:id/reject`  - handler `reject`, permission: asset-requests:review

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-011-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-011-2 | Authenticated user WITHOUT asset-requests:review | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-011-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-011-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-011-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-011-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-011-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-011-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-011-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-011-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-011-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-011-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-011-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `GET /api/v1/my-assets`  - handler `overview`, permission: my-assets:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-012-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-012-2 | Authenticated user WITHOUT my-assets:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-012-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-012-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `POST /api/v1/my-assets/requests`  - handler `createRequest`, permission: my-assets:request

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-013-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-013-2 | Authenticated user WITHOUT my-assets:request | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-013-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-013-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-013-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-013-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-013-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-013-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-013-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-013-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/my-assets/requests/:id/cancel`  - handler `cancelRequest`, permission: my-assets:request

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-014-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-014-2 | Authenticated user WITHOUT my-assets:request | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-014-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-014-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-014-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-014-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-014-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-014-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-014-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-014-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-014-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-014-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-014-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `GET /api/v1/asset-categories`  - handler `listCategories`, permission: assets:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-015-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-015-2 | Authenticated user WITHOUT assets:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-015-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-015-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `POST /api/v1/asset-categories`  - handler `createCategory`, permission: asset-setup:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-016-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-016-2 | Authenticated user WITHOUT asset-setup:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-016-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-016-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-016-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-016-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-016-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-016-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-016-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-016-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/asset-categories/:id`  - handler `updateCategory`, permission: asset-setup:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-017-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-017-2 | Authenticated user WITHOUT asset-setup:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-017-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-017-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-017-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-017-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-017-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-017-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-017-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-017-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-017-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/asset-categories/:id`  - handler `removeCategory`, permission: asset-setup:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-018-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-018-2 | Authenticated user WITHOUT asset-setup:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-018-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-018-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-018-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-018-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-018-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-018-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `GET /api/v1/asset-locations`  - handler `listLocations`, permission: assets:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-019-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-019-2 | Authenticated user WITHOUT assets:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-019-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-019-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `POST /api/v1/asset-locations`  - handler `createLocation`, permission: asset-setup:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-020-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-020-2 | Authenticated user WITHOUT asset-setup:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-020-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-020-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-020-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-020-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-020-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-020-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-020-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-020-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/asset-locations/:id`  - handler `updateLocation`, permission: asset-setup:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-021-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-021-2 | Authenticated user WITHOUT asset-setup:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-021-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-021-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-021-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-021-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-021-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-021-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-021-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-021-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-021-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/asset-locations/:id`  - handler `removeLocation`, permission: asset-setup:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-022-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-022-2 | Authenticated user WITHOUT asset-setup:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-022-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-022-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-022-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-022-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-022-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-022-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `GET /api/v1/asset-vendors`  - handler `listVendors`, permission: assets:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-023-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-023-2 | Authenticated user WITHOUT assets:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-023-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-023-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `POST /api/v1/asset-vendors`  - handler `createVendor`, permission: asset-setup:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-024-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-024-2 | Authenticated user WITHOUT asset-setup:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-024-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-024-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-024-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-024-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-024-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-024-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-024-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-024-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/asset-vendors/:id`  - handler `updateVendor`, permission: asset-setup:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-025-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-025-2 | Authenticated user WITHOUT asset-setup:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-025-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-025-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-025-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-025-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-025-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-025-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-025-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-025-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-025-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/asset-vendors/:id`  - handler `removeVendor`, permission: asset-setup:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-026-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-026-2 | Authenticated user WITHOUT asset-setup:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-026-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-026-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-026-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-026-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-026-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-026-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `GET /api/v1/assets`  - handler `list`, permission: assets:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-027-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-027-2 | Authenticated user WITHOUT assets:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-027-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-027-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/assets/filters`  - handler `filters`, permission: assets:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-028-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-028-2 | Authenticated user WITHOUT assets:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-028-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-028-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/assets/assignable-employees`  - handler `assignableEmployees`, permission: assets:assign

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-029-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-029-2 | Authenticated user WITHOUT assets:assign | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-029-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-029-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/assets/documents/:documentId/download`  - handler `downloadDocument`, permission: assets:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-030-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-030-2 | Authenticated user WITHOUT assets:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-030-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-030-4 | Malformed path id (:documentId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-030-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-030-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `DELETE /api/v1/assets/documents/:documentId`  - handler `removeDocument`, permission: assets:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-031-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-031-2 | Authenticated user WITHOUT assets:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-031-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-031-4 | Malformed path id (:documentId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-031-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-031-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-031-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-031-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `GET /api/v1/assets/:id`  - handler `get`, permission: assets:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-032-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-032-2 | Authenticated user WITHOUT assets:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-032-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-032-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-032-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-032-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/assets`  - handler `create`, permission: assets:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-033-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-033-2 | Authenticated user WITHOUT assets:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-033-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-033-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-033-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-033-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-033-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-033-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-033-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-033-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/assets/:id`  - handler `update`, permission: assets:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-034-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-034-2 | Authenticated user WITHOUT assets:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-034-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-034-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-034-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-034-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-034-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-034-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-034-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-034-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-034-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/assets/:id`  - handler `remove`, permission: assets:delete

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-035-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-035-2 | Authenticated user WITHOUT assets:delete | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-035-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-035-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-035-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-035-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-035-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-035-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `POST /api/v1/assets/:id/assign`  - handler `assign`, permission: assets:assign

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-036-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-036-2 | Authenticated user WITHOUT assets:assign | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-036-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-036-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-036-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-036-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-036-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-036-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-036-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-036-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-036-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-036-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-036-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/assets/:id/return`  - handler `markReturned`, permission: assets:assign

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-037-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-037-2 | Authenticated user WITHOUT assets:assign | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-037-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-037-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-037-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-037-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-037-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-037-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-037-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-037-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-037-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-037-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-037-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/assets/:id/maintenance`  - handler `startMaintenance`, permission: assets:maintain

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-038-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-038-2 | Authenticated user WITHOUT assets:maintain | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-038-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-038-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-038-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-038-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-038-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-038-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-038-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-038-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-038-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-038-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-038-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/assets/:id/maintenance/resolve`  - handler `resolveMaintenance`, permission: assets:maintain

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-039-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-039-2 | Authenticated user WITHOUT assets:maintain | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-039-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-039-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-039-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-039-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-039-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-039-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-039-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-039-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-039-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-039-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-039-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/assets/:id/retire`  - handler `retire`, permission: assets:retire

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-040-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-040-2 | Authenticated user WITHOUT assets:retire | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-040-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-040-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-040-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-040-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-040-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-040-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-040-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-040-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-040-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-040-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-040-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/assets/:id/restore`  - handler `restore`, permission: assets:retire

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-041-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-041-2 | Authenticated user WITHOUT assets:retire | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-041-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-041-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-041-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-041-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-041-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-041-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-041-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-041-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-041-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-041-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-041-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/assets/:id/documents`  - handler `uploadDocument`, permission: assets:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-042-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-042-2 | Authenticated user WITHOUT assets:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-042-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-042-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-042-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-042-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-042-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-042-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-042-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-042-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-042-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-042-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-042-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

## attendance  (10 endpoints)

### `GET /api/v1/attendance`  - handler `list`, permission: attendance:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-043-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-043-2 | Authenticated user WITHOUT attendance:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-043-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-043-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/attendance/report`  - handler `report`, permission: attendance:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-044-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-044-2 | Authenticated user WITHOUT attendance:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-044-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-044-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/attendance/daily-summary`  - handler `dailySummary`, permission: attendance:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-045-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-045-2 | Authenticated user WITHOUT attendance:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-045-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-045-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `POST /api/v1/attendance/check-in`  - handler `checkIn`, permission: attendance:check-in

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-046-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-046-2 | Authenticated user WITHOUT attendance:check-in | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-046-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-046-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-046-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-046-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-046-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-046-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-046-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-046-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/attendance/check-out`  - handler `checkOut`, permission: attendance:check-out

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-047-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-047-2 | Authenticated user WITHOUT attendance:check-out | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-047-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-047-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-047-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-047-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-047-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-047-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-047-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-047-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/attendance/manual`  - handler `markForEmployee`, permission: attendance:correct

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-048-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-048-2 | Authenticated user WITHOUT attendance:correct | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-048-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-048-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-048-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-048-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-048-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-048-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-048-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-048-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `GET /api/v1/attendance/:attendanceId`  - handler `get`, permission: attendance:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-049-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-049-2 | Authenticated user WITHOUT attendance:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-049-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-049-4 | Malformed path id (:attendanceId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-049-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-049-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `PATCH /api/v1/attendance/:attendanceId`  - handler `update`, permission: attendance:correct

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-050-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-050-2 | Authenticated user WITHOUT attendance:correct | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-050-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-050-4 | Malformed path id (:attendanceId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-050-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-050-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-050-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-050-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-050-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-050-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-050-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `POST /api/v1/attendance/:attendanceId/correct`  - handler `correctAttendance`, permission: attendance:correct

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-051-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-051-2 | Authenticated user WITHOUT attendance:correct | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-051-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-051-4 | Malformed path id (:attendanceId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-051-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-051-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-051-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-051-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-051-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-051-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-051-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-051-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-051-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `GET /api/v1/employees/:employeeId/attendance`  - handler `list`, permission: attendance:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-052-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-052-2 | Authenticated user WITHOUT attendance:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-052-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-052-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-052-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-052-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

## audit  (2 endpoints)

### `GET /api/v1/audit-logs`  - handler `list`, permission: audit-logs:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-053-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-053-2 | Authenticated user WITHOUT audit-logs:read | 403 Forbidden with "Missing permission(s)", no side effects | Pass | server/test/auth-security.e2e-spec.ts > an employee is refused every admin-only area |
| API-053-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-053-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/audit-logs/:id`  - handler `get`, permission: audit-logs:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-054-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-054-2 | Authenticated user WITHOUT audit-logs:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-054-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-054-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-054-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-054-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

## audit-flags  (9 endpoints)

### `GET /api/v1/audit-flags`  - handler `list`, permission: audit-flags:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-055-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-055-2 | Authenticated user WITHOUT audit-flags:read | 403 Forbidden with "Missing permission(s)", no side effects | Pass | server/test/auth-security.e2e-spec.ts > an employee is refused every admin-only area |
| API-055-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-055-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/audit-flags/summary`  - handler `summary`, permission: audit-flags:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-056-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-056-2 | Authenticated user WITHOUT audit-flags:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-056-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-056-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/audit-flags/filters`  - handler `filters`, permission: audit-flags:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-057-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-057-2 | Authenticated user WITHOUT audit-flags:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-057-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-057-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `POST /api/v1/audit-flags/scan`  - handler `scan`, permission: audit-flags:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-058-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-058-2 | Authenticated user WITHOUT audit-flags:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-058-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-058-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-058-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-058-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-058-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-058-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-058-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-058-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `GET /api/v1/audit-flags/:id`  - handler `get`, permission: audit-flags:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-059-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-059-2 | Authenticated user WITHOUT audit-flags:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-059-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-059-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-059-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-059-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `PATCH /api/v1/audit-flags/:id/status`  - handler `setStatus`, permission: audit-flags:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-060-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-060-2 | Authenticated user WITHOUT audit-flags:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-060-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-060-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-060-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-060-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-060-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-060-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-060-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-060-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-060-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `POST /api/v1/audit-flags/:id/resolve`  - handler `resolve`, permission: audit-flags:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-061-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-061-2 | Authenticated user WITHOUT audit-flags:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-061-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-061-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-061-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-061-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-061-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-061-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-061-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-061-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-061-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-061-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-061-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/audit-flags/:id/dismiss`  - handler `dismiss`, permission: audit-flags:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-062-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-062-2 | Authenticated user WITHOUT audit-flags:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-062-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-062-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-062-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-062-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-062-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-062-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-062-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-062-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-062-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-062-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-062-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/audit-flags/:id/assign`  - handler `assign`, permission: audit-flags:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-063-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-063-2 | Authenticated user WITHOUT audit-flags:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-063-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-063-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-063-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-063-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-063-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-063-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-063-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-063-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-063-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-063-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-063-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

## auth  (6 endpoints)

### `POST /api/v1/auth/register`  - handler `register`, permission: public

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-064-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | N/A | See SEC cases for public-route abuse (rate limit, enumeration) |
| API-064-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Pass | server/test/auth-security.e2e-spec.ts > registers, trims and lower-cases |
| API-064-3 | Missing body / missing required fields | 400 with field-level messages | Pass | server/test/auth-security.e2e-spec.ts > rejects a weak password |
| API-064-4 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-064-5 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-064-6 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-064-7 | Duplicate of an existing unique record | 409 Conflict, one row | Pass | server/test/auth-security.e2e-spec.ts > 409 for a duplicate email |
| API-064-8 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-064-9 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/auth/login`  - handler `login`, permission: public

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-065-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | N/A | See SEC cases for public-route abuse (rate limit, enumeration) |
| API-065-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Pass | server/test/auth-security.e2e-spec.ts > login |
| API-065-3 | Missing body / missing required fields | 400 with field-level messages | Pass | server/test/auth-security.e2e-spec.ts > login > 400 for ... |
| API-065-4 | Wrong data types, over-long strings, malformed dates/enums | 400 | Pass | server/test/auth-security.e2e-spec.ts > 400 for non-string types |
| API-065-5 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-065-6 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-065-7 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-065-8 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Pass | server/test/auth-security.e2e-spec.ts > REGRESSION same-second sign-ins |
| API-065-9 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/auth/logout`  - handler `logout`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-066-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-066-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Pass | server/test/auth-security.e2e-spec.ts > logout revokes the session |
| API-066-3 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-066-4 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-066-5 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-066-6 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-066-7 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-066-8 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-066-9 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/auth/me`  - handler `me`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-067-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-067-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Pass | server/test/auth-security.e2e-spec.ts > JWT and session validation |
| API-067-3 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/auth/forgot-password`  - handler `forgotPassword`, permission: public

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-068-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | N/A | See SEC cases for public-route abuse (rate limit, enumeration) |
| API-068-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-068-3 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-068-4 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-068-5 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-068-6 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-068-7 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-068-8 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-068-9 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/auth/reset-password`  - handler `resetPassword`, permission: public

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-069-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | N/A | See SEC cases for public-route abuse (rate limit, enumeration) |
| API-069-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-069-3 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-069-4 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-069-5 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-069-6 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-069-7 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-069-8 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-069-9 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

## bank-details  (7 endpoints)

### `GET /api/v1/bank-detail-requests`  - handler `list`, permission: employee-bank-details:approve

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-070-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-070-2 | Authenticated user WITHOUT employee-bank-details:approve | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-070-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-070-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/bank-detail-requests/:id/reveal`  - handler `reveal`, permission: employee-bank-details:approve

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-071-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-071-2 | Authenticated user WITHOUT employee-bank-details:approve | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-071-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-071-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-071-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-071-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/bank-detail-requests/:id/approve`  - handler `approve`, permission: employee-bank-details:approve

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-072-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-072-2 | Authenticated user WITHOUT employee-bank-details:approve | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-072-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-072-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-072-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-072-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-072-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-072-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-072-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-072-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-072-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-072-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-072-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/bank-detail-requests/:id/reject`  - handler `reject`, permission: employee-bank-details:approve

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-073-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-073-2 | Authenticated user WITHOUT employee-bank-details:approve | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-073-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-073-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-073-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-073-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-073-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-073-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-073-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-073-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-073-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-073-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-073-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `GET /api/v1/employees/:employeeId/bank-details`  - handler `get`, permission: employee-bank-details:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-074-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-074-2 | Authenticated user WITHOUT employee-bank-details:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-074-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-074-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-074-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-074-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/employees/:employeeId/bank-details/change-requests`  - handler `requestChange`, permission: employee-bank-details:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-075-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-075-2 | Authenticated user WITHOUT employee-bank-details:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-075-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-075-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-075-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-075-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-075-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-075-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-075-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-075-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-075-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-075-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-075-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `DELETE /api/v1/employees/:employeeId/bank-details/change-requests/:requestId`  - handler `cancel`, permission: employee-bank-details:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-076-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-076-2 | Authenticated user WITHOUT employee-bank-details:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-076-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-076-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-076-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-076-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-076-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-076-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

## billing  (36 endpoints)

### `GET /api/v1/client-industries`  - handler `list`, permission: clients:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-077-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-077-2 | Authenticated user WITHOUT clients:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-077-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-077-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `POST /api/v1/client-industries`  - handler `create`, permission: client-industries:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-078-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-078-2 | Authenticated user WITHOUT client-industries:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-078-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-078-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-078-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-078-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-078-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-078-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-078-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-078-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/client-industries/:id`  - handler `update`, permission: client-industries:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-079-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-079-2 | Authenticated user WITHOUT client-industries:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-079-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-079-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-079-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-079-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-079-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-079-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-079-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-079-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-079-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/client-industries/:id`  - handler `remove`, permission: client-industries:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-080-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-080-2 | Authenticated user WITHOUT client-industries:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-080-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-080-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-080-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-080-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-080-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-080-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `GET /api/v1/clients`  - handler `list`, permission: clients:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-081-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-081-2 | Authenticated user WITHOUT clients:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-081-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-081-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/clients/filters`  - handler `filters`, permission: clients:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-082-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-082-2 | Authenticated user WITHOUT clients:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-082-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-082-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/clients/:id`  - handler `get`, permission: clients:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-083-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-083-2 | Authenticated user WITHOUT clients:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-083-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-083-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-083-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-083-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/clients`  - handler `create`, permission: clients:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-084-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-084-2 | Authenticated user WITHOUT clients:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-084-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-084-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-084-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-084-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-084-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-084-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-084-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-084-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/clients/:id`  - handler `update`, permission: clients:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-085-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-085-2 | Authenticated user WITHOUT clients:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-085-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-085-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-085-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-085-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-085-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-085-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-085-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-085-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-085-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/clients/:id`  - handler `remove`, permission: clients:delete

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-086-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-086-2 | Authenticated user WITHOUT clients:delete | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-086-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-086-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-086-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-086-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-086-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-086-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `GET /api/v1/invoices`  - handler `list`, permission: invoices:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-087-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-087-2 | Authenticated user WITHOUT invoices:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-087-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-087-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/invoices/export`  - handler `export`, permission: invoices:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-088-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-088-2 | Authenticated user WITHOUT invoices:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-088-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-088-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/invoices/:idOrNo`  - handler `get`, permission: invoices:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-089-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-089-2 | Authenticated user WITHOUT invoices:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-089-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-089-4 | Malformed path id (:idOrNo) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-089-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-089-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `GET /api/v1/invoices/:idOrNo/activity`  - handler `activity`, permission: invoices:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-090-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-090-2 | Authenticated user WITHOUT invoices:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-090-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-090-4 | Malformed path id (:idOrNo) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-090-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-090-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `GET /api/v1/invoices/:idOrNo/pdf`  - handler `pdf`, permission: invoices:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-091-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-091-2 | Authenticated user WITHOUT invoices:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-091-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-091-4 | Malformed path id (:idOrNo) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-091-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-091-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/invoices`  - handler `create`, permission: invoices:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-092-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-092-2 | Authenticated user WITHOUT invoices:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-092-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-092-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-092-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-092-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-092-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-092-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-092-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-092-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/invoices/:idOrNo`  - handler `update`, permission: invoices:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-093-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-093-2 | Authenticated user WITHOUT invoices:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-093-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-093-4 | Malformed path id (:idOrNo) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-093-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-093-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-093-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-093-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-093-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-093-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-093-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `POST /api/v1/invoices/:idOrNo/send`  - handler `send`, permission: invoices:send

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-094-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-094-2 | Authenticated user WITHOUT invoices:send | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-094-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-094-4 | Malformed path id (:idOrNo) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-094-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-094-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-094-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-094-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-094-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-094-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-094-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-094-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-094-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/invoices/:idOrNo/cancel`  - handler `cancel`, permission: invoices:cancel

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-095-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-095-2 | Authenticated user WITHOUT invoices:cancel | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-095-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-095-4 | Malformed path id (:idOrNo) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-095-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-095-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-095-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-095-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-095-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-095-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-095-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-095-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-095-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `DELETE /api/v1/invoices/:idOrNo`  - handler `remove`, permission: invoices:delete

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-096-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-096-2 | Authenticated user WITHOUT invoices:delete | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-096-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-096-4 | Malformed path id (:idOrNo) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-096-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-096-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-096-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-096-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `GET /api/v1/payments`  - handler `list`, permission: payments:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-097-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-097-2 | Authenticated user WITHOUT payments:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-097-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-097-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/payments/export`  - handler `export`, permission: payments:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-098-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-098-2 | Authenticated user WITHOUT payments:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-098-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-098-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/payments/open-invoices/:clientId`  - handler `openInvoices`, permission: payments:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-099-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-099-2 | Authenticated user WITHOUT payments:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-099-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-099-4 | Malformed path id (:clientId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-099-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-099-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `GET /api/v1/payments/:idOrNo`  - handler `get`, permission: payments:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-100-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-100-2 | Authenticated user WITHOUT payments:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-100-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-100-4 | Malformed path id (:idOrNo) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-100-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-100-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/payments`  - handler `create`, permission: payments:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-101-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-101-2 | Authenticated user WITHOUT payments:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-101-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-101-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-101-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-101-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-101-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-101-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-101-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-101-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/payments/:idOrNo`  - handler `update`, permission: payments:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-102-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-102-2 | Authenticated user WITHOUT payments:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-102-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-102-4 | Malformed path id (:idOrNo) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-102-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-102-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-102-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-102-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-102-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-102-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-102-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/payments/:idOrNo`  - handler `remove`, permission: payments:delete

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-103-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-103-2 | Authenticated user WITHOUT payments:delete | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-103-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-103-4 | Malformed path id (:idOrNo) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-103-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-103-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-103-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-103-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `GET /api/v1/billing/reports/overview`  - handler `overview`, permission: billing-reports:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-104-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-104-2 | Authenticated user WITHOUT billing-reports:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-104-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-104-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/billing/reports/summary`  - handler `summary`, permission: billing-reports:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-105-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-105-2 | Authenticated user WITHOUT billing-reports:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-105-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-105-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/billing/reports/revenue-trend`  - handler `trend`, permission: billing-reports:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-106-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-106-2 | Authenticated user WITHOUT billing-reports:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-106-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-106-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/billing/reports/status-breakdown`  - handler `statusBreakdown`, permission: billing-reports:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-107-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-107-2 | Authenticated user WITHOUT billing-reports:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-107-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-107-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/billing/reports/revenue-by-client`  - handler `byClient`, permission: billing-reports:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-108-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-108-2 | Authenticated user WITHOUT billing-reports:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-108-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-108-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/billing/reports/revenue-by-project`  - handler `byProject`, permission: billing-reports:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-109-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-109-2 | Authenticated user WITHOUT billing-reports:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-109-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-109-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/billing/reports/aging`  - handler `aging`, permission: billing-reports:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-110-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-110-2 | Authenticated user WITHOUT billing-reports:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-110-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-110-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/billing/reports/upcoming-dues`  - handler `upcomingDues`, permission: billing-reports:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-111-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-111-2 | Authenticated user WITHOUT billing-reports:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-111-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-111-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/billing/reports/export`  - handler `export`, permission: billing-reports:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-112-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-112-2 | Authenticated user WITHOUT billing-reports:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-112-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-112-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

## boards  (6 endpoints)

### `GET /api/v1/boards/:boardId/groups`  - handler `list`, permission: board-groups:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-113-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-113-2 | Authenticated user WITHOUT board-groups:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-113-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-113-4 | Malformed path id (:boardId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-113-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-113-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/boards/:boardId/groups`  - handler `create`, permission: board-groups:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-114-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-114-2 | Authenticated user WITHOUT board-groups:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-114-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-114-4 | Malformed path id (:boardId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-114-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-114-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-114-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-114-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-114-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-114-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-114-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-114-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-114-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/boards/:boardId/groups/reorder`  - handler `reorder`, permission: board-groups:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-115-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-115-2 | Authenticated user WITHOUT board-groups:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-115-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-115-4 | Malformed path id (:boardId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-115-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-115-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-115-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-115-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-115-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-115-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-115-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `PATCH /api/v1/groups/:groupId`  - handler `update`, permission: board-groups:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-116-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-116-2 | Authenticated user WITHOUT board-groups:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-116-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-116-4 | Malformed path id (:groupId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-116-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-116-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-116-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-116-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-116-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-116-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-116-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/groups/:groupId`  - handler `remove`, permission: board-groups:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-117-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-117-2 | Authenticated user WITHOUT board-groups:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-117-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-117-4 | Malformed path id (:groupId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-117-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-117-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-117-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-117-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `GET /api/v1/projects/:projectId/task-board`  - handler `taskBoard`, permission: tasks:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-118-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-118-2 | Authenticated user WITHOUT tasks:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-118-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-118-4 | Malformed path id (:projectId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-118-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-118-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

## calendar  (15 endpoints)

### `GET /api/v1/calendar`  - handler `getCombined`, permission: calendar:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-119-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-119-2 | Authenticated user WITHOUT calendar:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-119-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-119-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/calendar/birthdays`  - handler `getBirthdays`, permission: calendar:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-120-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-120-2 | Authenticated user WITHOUT calendar:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-120-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-120-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/employees/:employeeId/calendar`  - handler `getForEmployee`, permission: calendar:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-121-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-121-2 | Authenticated user WITHOUT calendar:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-121-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-121-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-121-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-121-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `GET /api/v1/events`  - handler `list`, permission: events:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-122-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-122-2 | Authenticated user WITHOUT events:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-122-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-122-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/events/:id`  - handler `get`, permission: events:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-123-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-123-2 | Authenticated user WITHOUT events:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-123-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-123-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-123-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-123-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/events`  - handler `create`, permission: events:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-124-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-124-2 | Authenticated user WITHOUT events:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-124-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-124-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-124-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-124-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-124-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-124-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-124-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-124-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/events/:id`  - handler `update`, permission: events:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-125-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-125-2 | Authenticated user WITHOUT events:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-125-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-125-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-125-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-125-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-125-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-125-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-125-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-125-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-125-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/events/:id`  - handler `remove`, permission: events:delete

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-126-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-126-2 | Authenticated user WITHOUT events:delete | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-126-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-126-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-126-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-126-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-126-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-126-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `GET /api/v1/events/:eventId/attendees`  - handler `listAttendees`, permission: events:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-127-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-127-2 | Authenticated user WITHOUT events:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-127-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-127-4 | Malformed path id (:eventId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-127-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-127-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/events/:eventId/attendees`  - handler `addAttendee`, permission: events:manage-attendees

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-128-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-128-2 | Authenticated user WITHOUT events:manage-attendees | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-128-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-128-4 | Malformed path id (:eventId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-128-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-128-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-128-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-128-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-128-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-128-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-128-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-128-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-128-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `DELETE /api/v1/events/:eventId/attendees/:employeeId`  - handler `removeAttendee`, permission: events:manage-attendees

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-129-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-129-2 | Authenticated user WITHOUT events:manage-attendees | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-129-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-129-4 | Malformed path id (:eventId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-129-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-129-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-129-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-129-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `GET /api/v1/holidays`  - handler `list`, permission: holidays:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-130-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-130-2 | Authenticated user WITHOUT holidays:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-130-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-130-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `POST /api/v1/holidays`  - handler `create`, permission: holidays:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-131-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-131-2 | Authenticated user WITHOUT holidays:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-131-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-131-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-131-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-131-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-131-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-131-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-131-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-131-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/holidays/:id`  - handler `update`, permission: holidays:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-132-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-132-2 | Authenticated user WITHOUT holidays:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-132-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-132-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-132-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-132-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-132-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-132-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-132-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-132-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-132-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/holidays/:id`  - handler `remove`, permission: holidays:delete

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-133-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-133-2 | Authenticated user WITHOUT holidays:delete | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-133-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-133-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-133-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-133-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-133-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-133-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

## chat  (10 endpoints)

### `GET /api/v1/chat/channels`  - handler `listChannels`, permission: chat:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-134-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-134-2 | Authenticated user WITHOUT chat:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-134-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-134-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/chat/unread`  - handler `unread`, permission: chat:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-135-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-135-2 | Authenticated user WITHOUT chat:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-135-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-135-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/chat/channels/company`  - handler `companyChannel`, permission: chat:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-136-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-136-2 | Authenticated user WITHOUT chat:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-136-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-136-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/chat/projects/:projectId/channel`  - handler `projectChannel`, permission: chat:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-137-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-137-2 | Authenticated user WITHOUT chat:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-137-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-137-4 | Malformed path id (:projectId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-137-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-137-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `GET /api/v1/chat/channels/:channelId`  - handler `channel`, permission: chat:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-138-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-138-2 | Authenticated user WITHOUT chat:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-138-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-138-4 | Malformed path id (:channelId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-138-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-138-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `GET /api/v1/chat/channels/:channelId/messages`  - handler `listMessages`, permission: chat:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-139-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-139-2 | Authenticated user WITHOUT chat:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-139-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-139-4 | Malformed path id (:channelId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-139-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-139-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/chat/channels/:channelId/messages`  - handler `send`, permission: chat:read, chat:post

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-140-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-140-2 | Authenticated user WITHOUT chat:read, chat:post | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-140-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-140-4 | Malformed path id (:channelId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-140-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-140-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-140-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-140-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-140-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-140-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-140-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-140-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-140-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/chat/channels/:channelId/read`  - handler `markRead`, permission: chat:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-141-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-141-2 | Authenticated user WITHOUT chat:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-141-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-141-4 | Malformed path id (:channelId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-141-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-141-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-141-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-141-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-141-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-141-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-141-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-141-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-141-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/chat/messages/:messageId`  - handler `update`, permission: chat:read, chat:post

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-142-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-142-2 | Authenticated user WITHOUT chat:read, chat:post | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-142-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-142-4 | Malformed path id (:messageId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-142-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-142-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-142-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-142-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-142-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-142-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-142-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/chat/messages/:messageId`  - handler `remove`, permission: chat:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-143-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-143-2 | Authenticated user WITHOUT chat:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-143-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-143-4 | Malformed path id (:messageId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-143-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-143-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-143-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-143-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

## checklists  (8 endpoints)

### `GET /api/v1/checklists/mine`  - handler `mine`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-144-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-144-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-144-3 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `PATCH /api/v1/checklists/mine/items/:itemId`  - handler `updateOwnItem`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-145-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-145-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-145-3 | Malformed path id (:itemId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-145-4 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-145-5 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-145-6 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-145-7 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-145-8 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-145-9 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-145-10 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `GET /api/v1/checklists`  - handler `list`, permission: checklists:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-146-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-146-2 | Authenticated user WITHOUT checklists:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-146-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-146-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/checklist-templates`  - handler `listTemplates`, permission: checklists:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-147-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-147-2 | Authenticated user WITHOUT checklists:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-147-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-147-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `PUT /api/v1/checklist-templates/:id/items`  - handler `replaceTemplateItems`, permission: checklists:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-148-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-148-2 | Authenticated user WITHOUT checklists:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-148-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PUT) | Not Run |  |
| API-148-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-148-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-148-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-148-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-148-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-148-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-148-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-148-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `GET /api/v1/employees/:employeeId/checklists/:type`  - handler `get`, permission: checklists:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-149-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-149-2 | Authenticated user WITHOUT checklists:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-149-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-149-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-149-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-149-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/employees/:employeeId/checklists/:type/start`  - handler `start`, permission: checklists:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-150-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-150-2 | Authenticated user WITHOUT checklists:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-150-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-150-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-150-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-150-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-150-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-150-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-150-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-150-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-150-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-150-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-150-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/checklist-items/:itemId`  - handler `updateItem`, permission: checklists:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-151-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-151-2 | Authenticated user WITHOUT checklists:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-151-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-151-4 | Malformed path id (:itemId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-151-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-151-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-151-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-151-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-151-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-151-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-151-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

## employees  (24 endpoints)

### `GET /api/v1/employees/:employeeId/documents`  - handler `list`, permission: employee-documents:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-152-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-152-2 | Authenticated user WITHOUT employee-documents:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-152-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-152-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-152-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-152-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/employees/:employeeId/documents`  - handler `create`, permission: employee-documents:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-153-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-153-2 | Authenticated user WITHOUT employee-documents:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-153-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-153-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-153-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-153-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-153-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-153-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-153-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-153-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-153-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-153-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-153-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `GET /api/v1/employees/:employeeId/documents/:documentId/url`  - handler `getFileUrl`, permission: employee-documents:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-154-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-154-2 | Authenticated user WITHOUT employee-documents:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-154-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-154-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-154-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-154-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `PATCH /api/v1/employees/:employeeId/documents/:documentId/verify`  - handler `verify`, permission: employee-documents:verify

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-155-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-155-2 | Authenticated user WITHOUT employee-documents:verify | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-155-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-155-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-155-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-155-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-155-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-155-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-155-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-155-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-155-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/employees/:employeeId/documents/:documentId`  - handler `remove`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-156-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-156-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-156-3 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-156-4 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-156-5 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-156-6 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-156-7 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `GET /api/v1/employees/:employeeId/emergency-contacts`  - handler `list`, permission: employee-emergency-contacts:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-157-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-157-2 | Authenticated user WITHOUT employee-emergency-contacts:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-157-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-157-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-157-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-157-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/employees/:employeeId/emergency-contacts`  - handler `create`, permission: employee-emergency-contacts:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-158-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-158-2 | Authenticated user WITHOUT employee-emergency-contacts:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-158-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-158-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-158-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-158-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-158-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-158-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-158-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-158-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-158-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-158-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-158-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/employees/:employeeId/emergency-contacts/:contactId`  - handler `update`, permission: employee-emergency-contacts:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-159-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-159-2 | Authenticated user WITHOUT employee-emergency-contacts:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-159-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-159-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-159-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-159-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-159-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-159-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-159-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-159-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-159-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/employees/:employeeId/emergency-contacts/:contactId`  - handler `remove`, permission: employee-emergency-contacts:delete

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-160-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-160-2 | Authenticated user WITHOUT employee-emergency-contacts:delete | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-160-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-160-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-160-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-160-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-160-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-160-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `GET /api/v1/employees/:employeeId/photo`  - handler `get`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-161-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-161-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-161-3 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-161-4 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-161-5 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/employees/:employeeId/photo`  - handler `upload`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-162-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-162-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-162-3 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-162-4 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-162-5 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-162-6 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-162-7 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-162-8 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-162-9 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-162-10 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-162-11 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-162-12 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `DELETE /api/v1/employees/:employeeId/photo`  - handler `remove`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-163-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-163-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-163-3 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-163-4 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-163-5 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-163-6 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-163-7 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `GET /api/v1/employees/:employeeId/projects`  - handler `get`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-164-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-164-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-164-3 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-164-4 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-164-5 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/employees/:employeeId/team`  - handler `get`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-165-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-165-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-165-3 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-165-4 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-165-5 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/employees/:employeeId/timeline`  - handler `get`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-166-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-166-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-166-3 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-166-4 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-166-5 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/employees`  - handler `list`, permission: employees:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-167-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-167-2 | Authenticated user WITHOUT employees:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-167-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-167-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/employees/assignable-roles`  - handler `listAssignableRoles`, permission: employees:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-168-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-168-2 | Authenticated user WITHOUT employees:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-168-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-168-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/employees/:employeeId`  - handler `get`, permission: employees:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-169-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-169-2 | Authenticated user WITHOUT employees:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-169-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-169-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-169-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-169-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/employees`  - handler `create`, permission: employees:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-170-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-170-2 | Authenticated user WITHOUT employees:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-170-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-170-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-170-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-170-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-170-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-170-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-170-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-170-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/employees/:employeeId`  - handler `update`, permission: employees:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-171-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-171-2 | Authenticated user WITHOUT employees:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-171-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-171-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-171-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-171-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-171-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-171-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-171-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-171-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-171-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `PATCH /api/v1/employees/:employeeId/activate`  - handler `activate`, permission: employees:activate

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-172-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-172-2 | Authenticated user WITHOUT employees:activate | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-172-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-172-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-172-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-172-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-172-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-172-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-172-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-172-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-172-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `PATCH /api/v1/employees/:employeeId/deactivate`  - handler `deactivate`, permission: employees:deactivate

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-173-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-173-2 | Authenticated user WITHOUT employees:deactivate | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-173-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-173-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-173-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-173-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-173-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-173-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-173-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-173-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-173-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `GET /api/v1/employees/:employeeId/personal-info`  - handler `get`, permission: employee-personal-info:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-174-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-174-2 | Authenticated user WITHOUT employee-personal-info:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-174-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-174-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-174-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-174-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `PUT /api/v1/employees/:employeeId/personal-info`  - handler `upsert`, permission: employee-personal-info:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-175-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-175-2 | Authenticated user WITHOUT employee-personal-info:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-175-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PUT) | Not Run |  |
| API-175-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-175-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-175-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-175-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-175-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-175-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-175-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-175-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

## exits  (26 endpoints)

### `GET /api/v1/exits`  - handler `list`, permission: exit:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-176-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-176-2 | Authenticated user WITHOUT exit:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-176-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-176-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/exits/mine`  - handler `mine`, permission: exit:submit

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-177-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-177-2 | Authenticated user WITHOUT exit:submit | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-177-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-177-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/exits/tasks`  - handler `tasks`, permission: exit:submit

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-178-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-178-2 | Authenticated user WITHOUT exit:submit | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-178-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-178-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `PATCH /api/v1/exits/tasks/:itemId`  - handler `setTaskStatus`, permission: exit:submit

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-179-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-179-2 | Authenticated user WITHOUT exit:submit | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-179-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-179-4 | Malformed path id (:itemId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-179-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-179-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-179-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-179-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-179-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-179-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-179-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `GET /api/v1/exits/team`  - handler `team`, permission: exit:submit

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-180-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-180-2 | Authenticated user WITHOUT exit:submit | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-180-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-180-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/exits/:id`  - handler `get`, permission: exit:submit

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-181-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-181-2 | Authenticated user WITHOUT exit:submit | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-181-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-181-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-181-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-181-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/exits`  - handler `submit`, permission: exit:submit

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-182-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-182-2 | Authenticated user WITHOUT exit:submit | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-182-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-182-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-182-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-182-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-182-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-182-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-182-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-182-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/exits/:id/manager-approve`  - handler `managerApprove`, permission: exit:submit

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-183-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-183-2 | Authenticated user WITHOUT exit:submit | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-183-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-183-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-183-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-183-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-183-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-183-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-183-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-183-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-183-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-183-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-183-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/exits/:id/approve`  - handler `approve`, permission: exit:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-184-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-184-2 | Authenticated user WITHOUT exit:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-184-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-184-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-184-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-184-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-184-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-184-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-184-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-184-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-184-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-184-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-184-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/exits/:id/reject`  - handler `reject`, permission: exit:submit

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-185-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-185-2 | Authenticated user WITHOUT exit:submit | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-185-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-185-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-185-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-185-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-185-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-185-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-185-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-185-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-185-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-185-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-185-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/exits/:id/withdraw`  - handler `withdraw`, permission: exit:submit

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-186-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-186-2 | Authenticated user WITHOUT exit:submit | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-186-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-186-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-186-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-186-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-186-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-186-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-186-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-186-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-186-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-186-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-186-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `GET /api/v1/exits/:id/handover`  - handler `handoverPreview`, permission: exit:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-187-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-187-2 | Authenticated user WITHOUT exit:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-187-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-187-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-187-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-187-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/exits/:id/handover`  - handler `handoverTo`, permission: exit:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-188-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-188-2 | Authenticated user WITHOUT exit:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-188-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-188-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-188-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-188-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-188-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-188-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-188-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-188-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-188-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-188-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-188-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/exits/:id/revoke-access`  - handler `revokeAccess`, permission: exit:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-189-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-189-2 | Authenticated user WITHOUT exit:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-189-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-189-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-189-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-189-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-189-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-189-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-189-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-189-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-189-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-189-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-189-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/exits/:id/close`  - handler `close`, permission: exit:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-190-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-190-2 | Authenticated user WITHOUT exit:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-190-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-190-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-190-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-190-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-190-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-190-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-190-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-190-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-190-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-190-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-190-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `GET /api/v1/exits/:id/letters`  - handler `list`, permission: exit:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-191-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-191-2 | Authenticated user WITHOUT exit:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-191-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-191-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-191-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-191-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/exits/:id/letters/:type`  - handler `issue`, permission: exit:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-192-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-192-2 | Authenticated user WITHOUT exit:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-192-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-192-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-192-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-192-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-192-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-192-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-192-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-192-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-192-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-192-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-192-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `GET /api/v1/exits/:id/letters/:type/pdf`  - handler `pdf`, permission: exit:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-193-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-193-2 | Authenticated user WITHOUT exit:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-193-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-193-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-193-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-193-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `GET /api/v1/exits/:id/settlement`  - handler `get`, permission: exit:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-194-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-194-2 | Authenticated user WITHOUT exit:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-194-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-194-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-194-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-194-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/exits/:id/settlement`  - handler `generate`, permission: exit:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-195-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-195-2 | Authenticated user WITHOUT exit:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-195-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-195-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-195-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-195-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-195-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-195-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-195-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-195-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-195-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-195-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-195-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/exits/:id/settlement/recalculate`  - handler `recalculate`, permission: exit:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-196-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-196-2 | Authenticated user WITHOUT exit:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-196-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-196-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-196-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-196-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-196-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-196-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-196-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-196-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-196-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-196-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-196-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/exits/:id/settlement/lines`  - handler `addLine`, permission: exit:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-197-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-197-2 | Authenticated user WITHOUT exit:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-197-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-197-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-197-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-197-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-197-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-197-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-197-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-197-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-197-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-197-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-197-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/exits/settlement-lines/:lineId`  - handler `updateLine`, permission: exit:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-198-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-198-2 | Authenticated user WITHOUT exit:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-198-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-198-4 | Malformed path id (:lineId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-198-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-198-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-198-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-198-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-198-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-198-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-198-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/exits/settlement-lines/:lineId`  - handler `removeLine`, permission: exit:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-199-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-199-2 | Authenticated user WITHOUT exit:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-199-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-199-4 | Malformed path id (:lineId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-199-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-199-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-199-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-199-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `POST /api/v1/exits/:id/settlement/approve`  - handler `approve`, permission: exit:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-200-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-200-2 | Authenticated user WITHOUT exit:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-200-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-200-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-200-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-200-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-200-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-200-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-200-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-200-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-200-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-200-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-200-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/exits/:id/settlement/pay`  - handler `markPaid`, permission: exit:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-201-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-201-2 | Authenticated user WITHOUT exit:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-201-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-201-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-201-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-201-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-201-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-201-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-201-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-201-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-201-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-201-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-201-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

## leave  (17 endpoints)

### `GET /api/v1/employees/:employeeId/leave-balances`  - handler `list`, permission: leave-balances:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-202-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-202-2 | Authenticated user WITHOUT leave-balances:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-202-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-202-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-202-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-202-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/employees/:employeeId/leave-balances`  - handler `create`, permission: leave-balances:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-203-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-203-2 | Authenticated user WITHOUT leave-balances:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-203-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-203-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-203-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-203-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-203-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-203-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-203-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-203-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-203-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-203-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-203-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/employees/:employeeId/leave-balances/:balanceId`  - handler `update`, permission: leave-balances:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-204-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-204-2 | Authenticated user WITHOUT leave-balances:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-204-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-204-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-204-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-204-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-204-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-204-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-204-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-204-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-204-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `POST /api/v1/leave-requests`  - handler `apply`, permission: leave-requests:apply

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-205-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-205-2 | Authenticated user WITHOUT leave-requests:apply | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-205-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Pass | server/test/leave.e2e-spec.ts > apply approve cancel |
| API-205-4 | Missing body / missing required fields | 400 with field-level messages | Pass | server/test/leave.e2e-spec.ts > validation |
| API-205-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Pass | server/test/leave.e2e-spec.ts > validation (not a uuid / bad date) |
| API-205-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Pass | server/test/leave.e2e-spec.ts > unknown fields |
| API-205-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-205-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-205-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Pass | server/test/leave.e2e-spec.ts > five simultaneous applications |
| API-205-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/leave-requests`  - handler `list`, permission: leave-requests:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-206-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-206-2 | Authenticated user WITHOUT leave-requests:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-206-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-206-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/leave-requests/me`  - handler `listMine`, permission: leave-requests:apply

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-207-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-207-2 | Authenticated user WITHOUT leave-requests:apply | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-207-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-207-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/leave-requests/pending-approvals`  - handler `pendingApprovals`, permission: leave-requests:approve

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-208-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-208-2 | Authenticated user WITHOUT leave-requests:approve | 403 Forbidden with "Missing permission(s)", no side effects | Pass | server/test/leave.e2e-spec.ts > an employee cannot approve (queue) |
| API-208-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Pass | server/test/leave.e2e-spec.ts > flagged overdue |
| API-208-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/leave-requests/:id`  - handler `get`, permission: leave-requests:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-209-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-209-2 | Authenticated user WITHOUT leave-requests:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-209-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-209-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-209-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-209-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `PATCH /api/v1/leave-requests/:id/cancel`  - handler `cancel`, permission: leave-requests:cancel

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-210-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-210-2 | Authenticated user WITHOUT leave-requests:cancel | 403 Forbidden with "Missing permission(s)", no side effects | Pass | server/test/leave.e2e-spec.ts > cannot cancel a colleague's request |
| API-210-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Pass | server/test/leave.e2e-spec.ts > apply approve cancel |
| API-210-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-210-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-210-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-210-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-210-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-210-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-210-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-210-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/leave-requests/:id/approve`  - handler `approve`, permission: leave-requests:approve

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-211-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-211-2 | Authenticated user WITHOUT leave-requests:approve | 403 Forbidden with "Missing permission(s)", no side effects | Pass | server/test/leave.e2e-spec.ts > an employee cannot approve |
| API-211-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Pass | server/test/leave.e2e-spec.ts > apply approve cancel |
| API-211-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-211-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-211-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-211-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-211-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-211-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-211-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-211-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-211-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Pass | server/test/leave.e2e-spec.ts > two approvers approving at once |
| API-211-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Pass | server/test/leave.e2e-spec.ts > terminal states cannot be re-decided |

### `POST /api/v1/leave-requests/:id/reject`  - handler `reject`, permission: leave-requests:approve

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-212-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-212-2 | Authenticated user WITHOUT leave-requests:approve | 403 Forbidden with "Missing permission(s)", no side effects | Pass | server/test/leave.e2e-spec.ts > an employee cannot approve |
| API-212-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Pass | server/test/leave.e2e-spec.ts > late rejection |
| API-212-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-212-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-212-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-212-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-212-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-212-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-212-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-212-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-212-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-212-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Pass | server/test/leave.e2e-spec.ts > terminal states cannot be re-decided |

### `POST /api/v1/leave-requests/:id/send-back`  - handler `sendBack`, permission: leave-requests:approve

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-213-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-213-2 | Authenticated user WITHOUT leave-requests:approve | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-213-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Pass | server/test/leave.e2e-spec.ts > send-back releases the held days |
| API-213-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-213-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-213-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-213-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-213-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-213-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-213-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-213-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-213-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-213-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/leave-types`  - handler `list`, permission: leave-types:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-214-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-214-2 | Authenticated user WITHOUT leave-types:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-214-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-214-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/leave-types/:id`  - handler `get`, permission: leave-types:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-215-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-215-2 | Authenticated user WITHOUT leave-types:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-215-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-215-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-215-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-215-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/leave-types`  - handler `create`, permission: leave-types:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-216-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-216-2 | Authenticated user WITHOUT leave-types:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-216-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-216-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-216-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-216-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-216-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-216-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-216-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-216-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/leave-types/:id`  - handler `update`, permission: leave-types:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-217-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-217-2 | Authenticated user WITHOUT leave-types:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-217-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-217-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-217-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-217-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-217-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-217-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-217-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-217-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-217-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/leave-types/:id`  - handler `remove`, permission: leave-types:delete

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-218-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-218-2 | Authenticated user WITHOUT leave-types:delete | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-218-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-218-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-218-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-218-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-218-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-218-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

## my-team  (2 endpoints)

### `GET /api/v1/my-team`  - handler `overview`, permission: teams:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-219-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-219-2 | Authenticated user WITHOUT teams:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-219-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-219-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/my-team/projects`  - handler `projects`, permission: projects:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-220-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-220-2 | Authenticated user WITHOUT projects:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-220-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-220-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

## notifications  (4 endpoints)

### `GET /api/v1/notifications`  - handler `list`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-221-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-221-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-221-3 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/notifications/unread-count`  - handler `unreadCount`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-222-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-222-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-222-3 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `POST /api/v1/notifications/read-all`  - handler `markAllRead`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-223-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-223-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-223-3 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-223-4 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-223-5 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-223-6 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-223-7 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-223-8 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-223-9 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/notifications/:id/read`  - handler `markRead`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-224-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-224-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-224-3 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-224-4 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-224-5 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-224-6 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-224-7 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-224-8 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-224-9 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-224-10 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-224-11 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-224-12 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

## organization  (22 endpoints)

### `GET /api/v1/departments`  - handler `list`, permission: departments:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-225-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-225-2 | Authenticated user WITHOUT departments:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-225-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-225-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/departments/:id`  - handler `get`, permission: departments:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-226-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-226-2 | Authenticated user WITHOUT departments:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-226-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-226-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-226-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-226-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/departments`  - handler `create`, permission: departments:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-227-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-227-2 | Authenticated user WITHOUT departments:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-227-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-227-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-227-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-227-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-227-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-227-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-227-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-227-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/departments/:id`  - handler `update`, permission: departments:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-228-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-228-2 | Authenticated user WITHOUT departments:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-228-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-228-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-228-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-228-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-228-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-228-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-228-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-228-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-228-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/departments/:id`  - handler `remove`, permission: departments:delete

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-229-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-229-2 | Authenticated user WITHOUT departments:delete | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-229-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-229-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-229-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-229-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-229-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-229-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `GET /api/v1/designations`  - handler `list`, permission: designations:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-230-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-230-2 | Authenticated user WITHOUT designations:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-230-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-230-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/designations/:id`  - handler `get`, permission: designations:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-231-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-231-2 | Authenticated user WITHOUT designations:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-231-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-231-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-231-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-231-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/designations`  - handler `create`, permission: designations:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-232-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-232-2 | Authenticated user WITHOUT designations:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-232-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-232-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-232-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-232-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-232-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-232-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-232-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-232-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/designations/:id`  - handler `update`, permission: designations:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-233-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-233-2 | Authenticated user WITHOUT designations:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-233-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-233-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-233-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-233-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-233-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-233-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-233-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-233-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-233-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/designations/:id`  - handler `remove`, permission: designations:delete

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-234-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-234-2 | Authenticated user WITHOUT designations:delete | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-234-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-234-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-234-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-234-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-234-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-234-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `GET /api/v1/shifts`  - handler `list`, permission: shifts:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-235-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-235-2 | Authenticated user WITHOUT shifts:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-235-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-235-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/shifts/:id`  - handler `get`, permission: shifts:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-236-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-236-2 | Authenticated user WITHOUT shifts:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-236-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-236-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-236-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-236-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/shifts`  - handler `create`, permission: shifts:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-237-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-237-2 | Authenticated user WITHOUT shifts:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-237-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-237-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-237-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-237-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-237-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-237-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-237-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-237-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/shifts/:id`  - handler `update`, permission: shifts:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-238-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-238-2 | Authenticated user WITHOUT shifts:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-238-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-238-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-238-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-238-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-238-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-238-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-238-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-238-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-238-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/shifts/:id`  - handler `remove`, permission: shifts:delete

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-239-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-239-2 | Authenticated user WITHOUT shifts:delete | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-239-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-239-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-239-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-239-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-239-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-239-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `GET /api/v1/teams`  - handler `list`, permission: teams:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-240-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-240-2 | Authenticated user WITHOUT teams:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-240-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-240-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/teams/:id`  - handler `get`, permission: teams:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-241-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-241-2 | Authenticated user WITHOUT teams:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-241-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-241-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-241-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-241-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/teams`  - handler `create`, permission: teams:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-242-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-242-2 | Authenticated user WITHOUT teams:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-242-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-242-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-242-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-242-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-242-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-242-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-242-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-242-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/teams/:id`  - handler `update`, permission: teams:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-243-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-243-2 | Authenticated user WITHOUT teams:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-243-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-243-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-243-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-243-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-243-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-243-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-243-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-243-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-243-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `GET /api/v1/teams/:teamId/members`  - handler `listMembers`, permission: teams:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-244-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-244-2 | Authenticated user WITHOUT teams:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-244-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-244-4 | Malformed path id (:teamId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-244-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-244-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/teams/:teamId/members`  - handler `addMember`, permission: teams:manage-members

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-245-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-245-2 | Authenticated user WITHOUT teams:manage-members | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-245-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-245-4 | Malformed path id (:teamId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-245-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-245-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-245-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-245-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-245-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-245-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-245-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-245-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-245-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `DELETE /api/v1/teams/:teamId/members/:employeeId`  - handler `removeMember`, permission: teams:manage-members

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-246-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-246-2 | Authenticated user WITHOUT teams:manage-members | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-246-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-246-4 | Malformed path id (:teamId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-246-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-246-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-246-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-246-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

## payroll  (44 endpoints)

### `GET /api/v1/payroll/employees`  - handler `list`, permission: PAYROLL_READ

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-247-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-247-2 | Authenticated user WITHOUT PAYROLL_READ | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-247-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-247-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/employees/:employeeId`  - handler `get`, permission: PAYROLL_READ

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-248-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-248-2 | Authenticated user WITHOUT PAYROLL_READ | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-248-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-248-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-248-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-248-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/payroll/employees/:employeeId/salary`  - handler `assign`, permission: PAYROLL_MANAGE

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-249-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-249-2 | Authenticated user WITHOUT PAYROLL_MANAGE | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-249-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-249-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-249-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-249-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-249-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-249-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-249-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-249-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-249-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-249-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-249-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/payroll/employees/:employeeId/salary/end`  - handler `endSalary`, permission: PAYROLL_MANAGE

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-250-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-250-2 | Authenticated user WITHOUT PAYROLL_MANAGE | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-250-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-250-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-250-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-250-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-250-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-250-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-250-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-250-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-250-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-250-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-250-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `DELETE /api/v1/payroll/employees/:employeeId/salary/:salaryId`  - handler `removeSalary`, permission: PAYROLL_MANAGE

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-251-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-251-2 | Authenticated user WITHOUT PAYROLL_MANAGE | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-251-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-251-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-251-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-251-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-251-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-251-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/overview`  - handler `getOverview`, permission: PAYROLL_READ

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-252-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-252-2 | Authenticated user WITHOUT PAYROLL_READ | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-252-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-252-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/analytics`  - handler `getAnalytics`, permission: PAYROLL_READ

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-253-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-253-2 | Authenticated user WITHOUT PAYROLL_READ | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-253-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-253-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/payroll/runs`  - handler `list`, permission: PAYROLL_READ

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-254-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-254-2 | Authenticated user WITHOUT PAYROLL_READ | 403 Forbidden with "Missing permission(s)", no side effects | Pass | server/test/auth-security.e2e-spec.ts > an employee is refused every admin-only area |
| API-254-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-254-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/runs/:id`  - handler `get`, permission: PAYROLL_READ

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-255-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-255-2 | Authenticated user WITHOUT PAYROLL_READ | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-255-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-255-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-255-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-255-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/runs/:id/export`  - handler `export`, permission: PAYROLL_READ

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-256-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-256-2 | Authenticated user WITHOUT PAYROLL_READ | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-256-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-256-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-256-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-256-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `GET /api/v1/payroll/runs/:id/items`  - handler `items`, permission: PAYROLL_READ

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-257-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-257-2 | Authenticated user WITHOUT PAYROLL_READ | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-257-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-257-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-257-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-257-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/runs/:id/items/:itemId`  - handler `item`, permission: PAYROLL_READ

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-258-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-258-2 | Authenticated user WITHOUT PAYROLL_READ | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-258-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-258-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-258-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-258-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/payroll/runs`  - handler `create`, permission: PAYROLL_PROCESS

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-259-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-259-2 | Authenticated user WITHOUT PAYROLL_PROCESS | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-259-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-259-4 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-259-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-259-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-259-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-259-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-259-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-259-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `PATCH /api/v1/payroll/runs/:id`  - handler `update`, permission: PAYROLL_PROCESS

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-260-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-260-2 | Authenticated user WITHOUT PAYROLL_PROCESS | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-260-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-260-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-260-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-260-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-260-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-260-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-260-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-260-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-260-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `DELETE /api/v1/payroll/runs/:id`  - handler `remove`, permission: PAYROLL_PROCESS

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-261-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-261-2 | Authenticated user WITHOUT PAYROLL_PROCESS | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-261-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-261-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-261-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-261-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-261-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-261-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/payroll/runs/:id/calculate`  - handler `calculate`, permission: PAYROLL_PROCESS

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-262-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-262-2 | Authenticated user WITHOUT PAYROLL_PROCESS | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-262-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-262-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-262-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-262-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-262-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-262-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-262-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-262-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-262-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-262-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-262-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/payroll/runs/:id/cancel`  - handler `cancel`, permission: PAYROLL_PROCESS

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-263-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-263-2 | Authenticated user WITHOUT PAYROLL_PROCESS | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-263-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-263-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-263-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-263-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-263-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-263-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-263-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-263-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-263-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-263-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-263-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/payroll/runs/:id/approve`  - handler `approve`, permission: PAYROLL_APPROVE

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-264-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-264-2 | Authenticated user WITHOUT PAYROLL_APPROVE | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-264-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-264-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-264-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-264-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-264-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-264-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-264-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-264-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-264-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-264-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-264-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/payroll/runs/:id/reopen`  - handler `reopen`, permission: PAYROLL_APPROVE

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-265-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-265-2 | Authenticated user WITHOUT PAYROLL_APPROVE | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-265-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-265-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-265-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-265-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-265-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-265-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-265-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-265-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-265-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-265-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-265-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/payroll/runs/:id/finalize`  - handler `finalize`, permission: PAYROLL_APPROVE

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-266-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-266-2 | Authenticated user WITHOUT PAYROLL_APPROVE | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-266-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-266-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-266-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-266-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-266-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-266-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-266-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-266-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-266-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-266-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-266-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/payroll/runs/:id/items/:itemId/hold`  - handler `hold`, permission: PAYROLL_PROCESS

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-267-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-267-2 | Authenticated user WITHOUT PAYROLL_PROCESS | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-267-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-267-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-267-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-267-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-267-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-267-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-267-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-267-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-267-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-267-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-267-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/payroll/runs/:id/items/:itemId/release`  - handler `release`, permission: PAYROLL_PROCESS

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-268-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-268-2 | Authenticated user WITHOUT PAYROLL_PROCESS | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-268-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-268-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-268-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-268-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-268-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-268-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-268-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-268-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-268-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-268-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-268-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/payroll/runs/:id/items/:itemId/adjustments`  - handler `addAdjustment`, permission: PAYROLL_PROCESS

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-269-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-269-2 | Authenticated user WITHOUT PAYROLL_PROCESS | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-269-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-269-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-269-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-269-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-269-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-269-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-269-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-269-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-269-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-269-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-269-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `DELETE /api/v1/payroll/runs/:id/items/:itemId/adjustments/:adjustmentId`  - handler `removeAdjustment`, permission: PAYROLL_PROCESS

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-270-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-270-2 | Authenticated user WITHOUT PAYROLL_PROCESS | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-270-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-270-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-270-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-270-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-270-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-270-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/payroll/runs/:id/payments/mark-paid`  - handler `markPaid`, permission: PAYROLL_APPROVE

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-271-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-271-2 | Authenticated user WITHOUT PAYROLL_APPROVE | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-271-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-271-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-271-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-271-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-271-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-271-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-271-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-271-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-271-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-271-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-271-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/payroll/runs/:id/payments/:paymentId/fail`  - handler `failPayment`, permission: PAYROLL_APPROVE

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-272-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-272-2 | Authenticated user WITHOUT PAYROLL_APPROVE | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-272-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-272-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-272-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-272-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-272-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-272-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-272-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-272-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-272-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-272-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-272-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/payroll/runs/:id/payslips/publish`  - handler `publishPayslips`, permission: PAYROLL_APPROVE

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-273-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-273-2 | Authenticated user WITHOUT PAYROLL_APPROVE | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-273-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-273-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-273-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-273-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-273-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-273-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-273-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-273-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-273-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-273-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-273-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/components`  - handler `listComponents`, permission: PAYROLL_READ

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-274-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-274-2 | Authenticated user WITHOUT PAYROLL_READ | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-274-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-274-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/payroll/components`  - handler `createComponent`, permission: PAYROLL_MANAGE

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-275-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-275-2 | Authenticated user WITHOUT PAYROLL_MANAGE | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-275-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-275-4 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-275-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-275-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-275-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-275-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-275-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-275-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `PATCH /api/v1/payroll/components/:id`  - handler `updateComponent`, permission: PAYROLL_MANAGE

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-276-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-276-2 | Authenticated user WITHOUT PAYROLL_MANAGE | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-276-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-276-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-276-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-276-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-276-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-276-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-276-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-276-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-276-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `DELETE /api/v1/payroll/components/:id`  - handler `removeComponent`, permission: PAYROLL_MANAGE

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-277-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-277-2 | Authenticated user WITHOUT PAYROLL_MANAGE | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-277-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-277-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-277-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-277-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-277-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-277-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/salary-structures`  - handler `listStructures`, permission: PAYROLL_READ

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-278-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-278-2 | Authenticated user WITHOUT PAYROLL_READ | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-278-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-278-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/salary-structures/:id`  - handler `getStructure`, permission: PAYROLL_READ

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-279-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-279-2 | Authenticated user WITHOUT PAYROLL_READ | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-279-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-279-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-279-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-279-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `GET /api/v1/payroll/salary-structures/:id/preview`  - handler `previewStructure`, permission: PAYROLL_READ

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-280-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-280-2 | Authenticated user WITHOUT PAYROLL_READ | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-280-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-280-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-280-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-280-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/payroll/salary-structures`  - handler `createStructure`, permission: PAYROLL_MANAGE

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-281-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-281-2 | Authenticated user WITHOUT PAYROLL_MANAGE | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-281-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-281-4 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-281-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-281-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-281-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-281-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-281-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-281-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `PATCH /api/v1/payroll/salary-structures/:id`  - handler `updateStructure`, permission: PAYROLL_MANAGE

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-282-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-282-2 | Authenticated user WITHOUT PAYROLL_MANAGE | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-282-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-282-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-282-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-282-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-282-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-282-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-282-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-282-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-282-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `DELETE /api/v1/payroll/salary-structures/:id`  - handler `removeStructure`, permission: PAYROLL_MANAGE

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-283-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-283-2 | Authenticated user WITHOUT PAYROLL_MANAGE | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-283-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-283-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-283-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-283-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-283-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-283-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/statutory-rules`  - handler `listRules`, permission: PAYROLL_READ

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-284-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-284-2 | Authenticated user WITHOUT PAYROLL_READ | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-284-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-284-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/payroll/statutory-rules`  - handler `createRule`, permission: PAYROLL_MANAGE

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-285-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-285-2 | Authenticated user WITHOUT PAYROLL_MANAGE | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-285-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-285-4 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-285-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-285-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-285-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-285-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-285-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-285-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `PATCH /api/v1/payroll/statutory-rules/:id`  - handler `updateRule`, permission: PAYROLL_MANAGE

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-286-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-286-2 | Authenticated user WITHOUT PAYROLL_MANAGE | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-286-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-286-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-286-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-286-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-286-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-286-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-286-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-286-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-286-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `DELETE /api/v1/payroll/statutory-rules/:id`  - handler `removeRule`, permission: PAYROLL_MANAGE

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-287-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-287-2 | Authenticated user WITHOUT PAYROLL_MANAGE | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-287-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-287-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-287-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-287-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-287-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-287-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `POST /api/v1/payroll/professional-tax-rules`  - handler `createProfessionalTaxRule`, permission: PAYROLL_MANAGE

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-288-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-288-2 | Authenticated user WITHOUT PAYROLL_MANAGE | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-288-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-288-4 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-288-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-288-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-288-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-288-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-288-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-288-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `PATCH /api/v1/payroll/professional-tax-rules/:id`  - handler `updateProfessionalTaxRule`, permission: PAYROLL_MANAGE

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-289-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-289-2 | Authenticated user WITHOUT PAYROLL_MANAGE | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-289-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-289-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-289-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-289-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-289-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-289-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-289-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-289-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-289-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `DELETE /api/v1/payroll/professional-tax-rules/:id`  - handler `removeProfessionalTaxRule`, permission: PAYROLL_MANAGE

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-290-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-290-2 | Authenticated user WITHOUT PAYROLL_MANAGE | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-290-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-290-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-290-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-290-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-290-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-290-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

## payroll-reports  (15 endpoints)

### `GET /api/v1/payroll/reports/types`  - handler `getTypes`, permission: PAYROLL_REPORTS_READ_PERMISSION

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-291-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-291-2 | Authenticated user WITHOUT PAYROLL_REPORTS_READ_PERMISSION | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-291-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-291-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/reports/summary`  - handler `getSummary`, permission: PAYROLL_REPORTS_READ_ALL_PERMISSION

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-292-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-292-2 | Authenticated user WITHOUT PAYROLL_REPORTS_READ_ALL_PERMISSION | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-292-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-292-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/reports/payroll-register`  - handler `payrollRegister`, permission: PAYROLL_REPORTS_READ_ALL_PERMISSION

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-293-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-293-2 | Authenticated user WITHOUT PAYROLL_REPORTS_READ_ALL_PERMISSION | 403 Forbidden with "Missing permission(s)", no side effects | Pass | server/test/auth-security.e2e-spec.ts > an employee is refused every admin-only area |
| API-293-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-293-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/reports/payslips`  - handler `payslips`, permission: PAYROLL_REPORTS_READ_PERMISSION

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-294-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-294-2 | Authenticated user WITHOUT PAYROLL_REPORTS_READ_PERMISSION | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-294-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-294-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/reports/payslips/:payrollItemId/pdf`  - handler `payslipPdfFile`, permission: PAYROLL_REPORTS_READ_PERMISSION

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-295-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-295-2 | Authenticated user WITHOUT PAYROLL_REPORTS_READ_PERMISSION | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-295-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-295-4 | Malformed path id (:payrollItemId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-295-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-295-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/reports/employee-salary-summary`  - handler `employeeSalarySummary`, permission: PAYROLL_REPORTS_READ_PERMISSION

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-296-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-296-2 | Authenticated user WITHOUT PAYROLL_REPORTS_READ_PERMISSION | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-296-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-296-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/reports/department-payroll`  - handler `departmentPayroll`, permission: PAYROLL_REPORTS_READ_ALL_PERMISSION

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-297-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-297-2 | Authenticated user WITHOUT PAYROLL_REPORTS_READ_ALL_PERMISSION | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-297-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-297-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/reports/bank-transfer`  - handler `bankTransfer`, permission: PAYROLL_REPORTS_READ_ALL_PERMISSION

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-298-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-298-2 | Authenticated user WITHOUT PAYROLL_REPORTS_READ_ALL_PERMISSION | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-298-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-298-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/reports/pf`  - handler `pf`, permission: PAYROLL_REPORTS_READ_PERMISSION

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-299-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-299-2 | Authenticated user WITHOUT PAYROLL_REPORTS_READ_PERMISSION | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-299-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-299-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/reports/esi`  - handler `esi`, permission: PAYROLL_REPORTS_READ_PERMISSION

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-300-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-300-2 | Authenticated user WITHOUT PAYROLL_REPORTS_READ_PERMISSION | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-300-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-300-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/reports/professional-tax`  - handler `professionalTax`, permission: PAYROLL_REPORTS_READ_PERMISSION

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-301-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-301-2 | Authenticated user WITHOUT PAYROLL_REPORTS_READ_PERMISSION | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-301-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-301-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/reports/tds`  - handler `tds`, permission: PAYROLL_REPORTS_READ_PERMISSION

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-302-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-302-2 | Authenticated user WITHOUT PAYROLL_REPORTS_READ_PERMISSION | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-302-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-302-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/reports/ctc`  - handler `ctc`, permission: PAYROLL_REPORTS_READ_PERMISSION

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-303-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-303-2 | Authenticated user WITHOUT PAYROLL_REPORTS_READ_PERMISSION | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-303-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-303-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/reports/employee-loans`  - handler `employeeLoans`, permission: PAYROLL_REPORTS_READ_PERMISSION

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-304-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-304-2 | Authenticated user WITHOUT PAYROLL_REPORTS_READ_PERMISSION | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-304-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-304-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/payroll/reports/leave-lop`  - handler `leaveLop`, permission: PAYROLL_REPORTS_READ_PERMISSION

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-305-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-305-2 | Authenticated user WITHOUT PAYROLL_REPORTS_READ_PERMISSION | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-305-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-305-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

## policies  (6 endpoints)

### `GET /api/v1/policies`  - handler `list`, permission: policies:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-306-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-306-2 | Authenticated user WITHOUT policies:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-306-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-306-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/policies/categories`  - handler `categories`, permission: policies:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-307-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-307-2 | Authenticated user WITHOUT policies:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-307-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-307-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/policies/:id/url`  - handler `url`, permission: policies:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-308-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-308-2 | Authenticated user WITHOUT policies:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-308-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-308-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-308-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-308-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `POST /api/v1/policies`  - handler `create`, permission: policies:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-309-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-309-2 | Authenticated user WITHOUT policies:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-309-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-309-4 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-309-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-309-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-309-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-309-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-309-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-309-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `PATCH /api/v1/policies/:id`  - handler `update`, permission: policies:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-310-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-310-2 | Authenticated user WITHOUT policies:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-310-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-310-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-310-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-310-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-310-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-310-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-310-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-310-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-310-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `DELETE /api/v1/policies/:id`  - handler `remove`, permission: policies:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-311-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-311-2 | Authenticated user WITHOUT policies:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-311-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-311-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-311-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-311-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-311-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-311-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

## projects  (12 endpoints)

### `GET /api/v1/projects/:projectId/members`  - handler `list`, permission: project-members:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-312-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-312-2 | Authenticated user WITHOUT project-members:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-312-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-312-4 | Malformed path id (:projectId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-312-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-312-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/projects/:projectId/members`  - handler `add`, permission: project-members:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-313-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-313-2 | Authenticated user WITHOUT project-members:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-313-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-313-4 | Malformed path id (:projectId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-313-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-313-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-313-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-313-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-313-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-313-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-313-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-313-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-313-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/projects/:projectId/members/:memberId`  - handler `updateRole`, permission: project-members:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-314-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-314-2 | Authenticated user WITHOUT project-members:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-314-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-314-4 | Malformed path id (:projectId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-314-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-314-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-314-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-314-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-314-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-314-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-314-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/projects/:projectId/members/:memberId`  - handler `remove`, permission: project-members:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-315-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-315-2 | Authenticated user WITHOUT project-members:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-315-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-315-4 | Malformed path id (:projectId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-315-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-315-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-315-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-315-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `GET /api/v1/projects`  - handler `list`, permission: projects:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-316-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-316-2 | Authenticated user WITHOUT projects:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-316-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-316-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/projects/:id/summary`  - handler `summary`, permission: projects:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-317-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-317-2 | Authenticated user WITHOUT projects:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-317-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-317-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-317-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-317-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `GET /api/v1/projects/:id/sheet`  - handler `getSheet`, permission: projects:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-318-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-318-2 | Authenticated user WITHOUT projects:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-318-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-318-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-318-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-318-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `PUT /api/v1/projects/:id/sheet`  - handler `saveSheet`, permission: projects:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-319-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-319-2 | Authenticated user WITHOUT projects:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-319-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PUT) | Not Run |  |
| API-319-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-319-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-319-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-319-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-319-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-319-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-319-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-319-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `GET /api/v1/projects/:id`  - handler `get`, permission: projects:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-320-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-320-2 | Authenticated user WITHOUT projects:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-320-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-320-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-320-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-320-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/projects`  - handler `create`, permission: projects:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-321-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-321-2 | Authenticated user WITHOUT projects:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-321-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-321-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-321-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-321-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-321-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-321-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-321-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-321-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/projects/:id`  - handler `update`, permission: projects:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-322-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-322-2 | Authenticated user WITHOUT projects:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-322-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-322-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-322-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-322-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-322-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-322-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-322-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-322-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-322-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/projects/:id`  - handler `remove`, permission: projects:delete

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-323-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-323-2 | Authenticated user WITHOUT projects:delete | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-323-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-323-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-323-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-323-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-323-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-323-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

## rbac  (9 endpoints)

### `GET /api/v1/permissions`  - handler `list`, permission: permissions:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-324-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-324-2 | Authenticated user WITHOUT permissions:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-324-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-324-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/roles`  - handler `list`, permission: roles:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-325-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-325-2 | Authenticated user WITHOUT roles:read | 403 Forbidden with "Missing permission(s)", no side effects | Pass | server/test/auth-security.e2e-spec.ts > an employee is refused every admin-only area |
| API-325-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-325-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `GET /api/v1/roles/:id`  - handler `get`, permission: roles:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-326-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-326-2 | Authenticated user WITHOUT roles:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-326-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-326-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-326-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-326-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/roles`  - handler `create`, permission: roles:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-327-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-327-2 | Authenticated user WITHOUT roles:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-327-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-327-4 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-327-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-327-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-327-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-327-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-327-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-327-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `PATCH /api/v1/roles/:id`  - handler `update`, permission: roles:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-328-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-328-2 | Authenticated user WITHOUT roles:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-328-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-328-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-328-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-328-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-328-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-328-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-328-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-328-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-328-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `DELETE /api/v1/roles/:id`  - handler `remove`, permission: roles:delete

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-329-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-329-2 | Authenticated user WITHOUT roles:delete | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-329-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-329-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-329-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-329-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-329-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-329-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `GET /api/v1/users/:userId/roles`  - handler `list`, permission: user-roles:assign

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-330-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-330-2 | Authenticated user WITHOUT user-roles:assign | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-330-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-330-4 | Malformed path id (:userId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-330-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-330-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/users/:userId/roles`  - handler `assign`, permission: user-roles:assign

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-331-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-331-2 | Authenticated user WITHOUT user-roles:assign | 403 Forbidden with "Missing permission(s)", no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-331-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-331-4 | Malformed path id (:userId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-331-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-331-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-331-7 | Missing body / missing required fields | 400 with field-level messages | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-331-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-331-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-331-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-331-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-331-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |
| API-331-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run | Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case |

### `DELETE /api/v1/users/:userId/roles/:roleId`  - handler `remove`, permission: user-roles:remove

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-332-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-332-2 | Authenticated user WITHOUT user-roles:remove | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-332-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-332-4 | Malformed path id (:userId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-332-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-332-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-332-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-332-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

## shift-assignments  (19 endpoints)

### `GET /api/v1/shifts/:shiftId/roster`  - handler `roster`, permission: shifts:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-333-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-333-2 | Authenticated user WITHOUT shifts:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-333-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-333-4 | Malformed path id (:shiftId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-333-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-333-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `GET /api/v1/employees/:employeeId/shift-assignments`  - handler `history`, permission: shifts:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-334-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-334-2 | Authenticated user WITHOUT shifts:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-334-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-334-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-334-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-334-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/employees/:employeeId/shift-assignments`  - handler `assign`, permission: shifts:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-335-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-335-2 | Authenticated user WITHOUT shifts:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-335-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-335-4 | Malformed path id (:employeeId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-335-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-335-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-335-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-335-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-335-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-335-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-335-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-335-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-335-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `DELETE /api/v1/shift-assignments/:id`  - handler `cancel`, permission: shifts:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-336-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-336-2 | Authenticated user WITHOUT shifts:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-336-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-336-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-336-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-336-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-336-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-336-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `POST /api/v1/shift-assignments/bulk`  - handler `bulkAssign`, permission: shifts:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-337-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-337-2 | Authenticated user WITHOUT shifts:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-337-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-337-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-337-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-337-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-337-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-337-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-337-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-337-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `GET /api/v1/shift-rotations`  - handler `listRotations`, permission: shifts:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-338-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-338-2 | Authenticated user WITHOUT shifts:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-338-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-338-4 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `POST /api/v1/shift-rotations`  - handler `createRotation`, permission: shifts:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-339-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-339-2 | Authenticated user WITHOUT shifts:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-339-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-339-4 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-339-5 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-339-6 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-339-7 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-339-8 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-339-9 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-339-10 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/shift-rotations/:id`  - handler `updateRotation`, permission: shifts:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-340-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-340-2 | Authenticated user WITHOUT shifts:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-340-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-340-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-340-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-340-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-340-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-340-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-340-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-340-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-340-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/shift-rotations/:id`  - handler `removeRotation`, permission: shifts:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-341-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-341-2 | Authenticated user WITHOUT shifts:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-341-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-341-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-341-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-341-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-341-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-341-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `POST /api/v1/shift-rotations/:id/apply`  - handler `applyRotation`, permission: shifts:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-342-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-342-2 | Authenticated user WITHOUT shifts:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-342-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-342-4 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-342-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-342-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-342-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-342-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-342-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-342-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-342-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-342-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-342-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `GET /api/v1/shift-assignments/mine`  - handler `mySchedule`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-343-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-343-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-343-3 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/shift-requests/shifts`  - handler `shifts`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-344-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-344-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-344-3 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/shift-requests/colleagues`  - handler `colleagues`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-345-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-345-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-345-3 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/shift-requests/mine`  - handler `myRequests`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-346-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-346-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-346-3 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `GET /api/v1/shift-requests/approvals`  - handler `approvals`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-347-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-347-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-347-3 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `POST /api/v1/shift-requests`  - handler `createRequest`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-348-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-348-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-348-3 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-348-4 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-348-5 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-348-6 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-348-7 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-348-8 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-348-9 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/shift-requests/:id/partner`  - handler `respondToSwap`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-349-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-349-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-349-3 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-349-4 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-349-5 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-349-6 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-349-7 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-349-8 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-349-9 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-349-10 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-349-11 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-349-12 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/shift-requests/:id/decision`  - handler `decide`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-350-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-350-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-350-3 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-350-4 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-350-5 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-350-6 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-350-7 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-350-8 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-350-9 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-350-10 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-350-11 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-350-12 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/shift-requests/:id/cancel`  - handler `cancelRequest`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-351-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-351-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-351-3 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-351-4 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-351-5 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-351-6 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-351-7 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-351-8 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-351-9 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-351-10 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-351-11 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-351-12 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

## sticky-notes  (5 endpoints)

### `GET /api/v1/sticky-notes`  - handler `list`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-352-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-352-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-352-3 | Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range) | 400 or clamped to documented bounds; never 500 | Not Run |  |

### `POST /api/v1/sticky-notes`  - handler `create`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-353-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-353-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-353-3 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-353-4 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-353-5 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-353-6 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-353-7 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-353-8 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-353-9 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `POST /api/v1/sticky-notes/import`  - handler `import`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-354-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-354-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-354-3 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-354-4 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-354-5 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-354-6 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-354-7 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-354-8 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-354-9 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/sticky-notes/:id`  - handler `update`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-355-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-355-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-355-3 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-355-4 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-355-5 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-355-6 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-355-7 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-355-8 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-355-9 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-355-10 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/sticky-notes/:id`  - handler `remove`, permission: authenticated only

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-356-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-356-2 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-356-3 | Malformed path id (:id) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-356-4 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-356-5 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-356-6 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-356-7 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

## tasks  (18 endpoints)

### `GET /api/v1/tasks/:taskId/assignees`  - handler `list`, permission: task-assignees:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-357-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-357-2 | Authenticated user WITHOUT task-assignees:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-357-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-357-4 | Malformed path id (:taskId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-357-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-357-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/tasks/:taskId/assignees`  - handler `add`, permission: task-assignees:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-358-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-358-2 | Authenticated user WITHOUT task-assignees:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-358-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-358-4 | Malformed path id (:taskId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-358-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-358-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-358-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-358-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-358-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-358-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-358-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-358-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-358-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `DELETE /api/v1/tasks/:taskId/assignees/:userId`  - handler `remove`, permission: task-assignees:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-359-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-359-2 | Authenticated user WITHOUT task-assignees:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-359-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-359-4 | Malformed path id (:taskId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-359-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-359-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-359-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-359-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `GET /api/v1/tasks/:taskId/attachments`  - handler `list`, permission: task-attachments:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-360-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-360-2 | Authenticated user WITHOUT task-attachments:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-360-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-360-4 | Malformed path id (:taskId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-360-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-360-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/tasks/:taskId/attachments`  - handler `create`, permission: task-attachments:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-361-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-361-2 | Authenticated user WITHOUT task-attachments:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-361-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-361-4 | Malformed path id (:taskId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-361-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-361-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-361-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-361-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-361-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-361-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-361-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-361-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-361-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `GET /api/v1/attachments/:attachmentId/download`  - handler `download`, permission: task-attachments:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-362-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-362-2 | Authenticated user WITHOUT task-attachments:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-362-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-362-4 | Malformed path id (:attachmentId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-362-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-362-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `DELETE /api/v1/attachments/:attachmentId`  - handler `remove`, permission: task-attachments:delete

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-363-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-363-2 | Authenticated user WITHOUT task-attachments:delete | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-363-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-363-4 | Malformed path id (:attachmentId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-363-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-363-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-363-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-363-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `GET /api/v1/tasks/:taskId/comments`  - handler `list`, permission: task-comments:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-364-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-364-2 | Authenticated user WITHOUT task-comments:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-364-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-364-4 | Malformed path id (:taskId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-364-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-364-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/tasks/:taskId/comments`  - handler `create`, permission: task-comments:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-365-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-365-2 | Authenticated user WITHOUT task-comments:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-365-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-365-4 | Malformed path id (:taskId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-365-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-365-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-365-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-365-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-365-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-365-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-365-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-365-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-365-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `PATCH /api/v1/comments/:commentId`  - handler `update`, permission: task-comments:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-366-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-366-2 | Authenticated user WITHOUT task-comments:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-366-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-366-4 | Malformed path id (:commentId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-366-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-366-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-366-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-366-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-366-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-366-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-366-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/comments/:commentId`  - handler `remove`, permission: task-comments:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-367-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-367-2 | Authenticated user WITHOUT task-comments:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-367-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-367-4 | Malformed path id (:commentId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-367-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-367-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-367-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-367-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `GET /api/v1/boards/:boardId/tasks`  - handler `list`, permission: tasks:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-368-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-368-2 | Authenticated user WITHOUT tasks:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-368-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-368-4 | Malformed path id (:boardId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-368-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-368-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/boards/:boardId/tasks`  - handler `create`, permission: tasks:create

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-369-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-369-2 | Authenticated user WITHOUT tasks:create | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-369-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-369-4 | Malformed path id (:boardId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-369-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-369-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-369-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-369-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-369-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-369-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-369-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-369-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-369-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `GET /api/v1/tasks/:taskId`  - handler `get`, permission: tasks:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-370-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-370-2 | Authenticated user WITHOUT tasks:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-370-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-370-4 | Malformed path id (:taskId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-370-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-370-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `PATCH /api/v1/tasks/:taskId`  - handler `update`, permission: tasks:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-371-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-371-2 | Authenticated user WITHOUT tasks:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-371-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-371-4 | Malformed path id (:taskId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-371-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-371-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-371-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-371-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-371-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-371-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-371-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `DELETE /api/v1/tasks/:taskId`  - handler `remove`, permission: tasks:delete

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-372-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-372-2 | Authenticated user WITHOUT tasks:delete | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-372-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (DELETE) | Not Run |  |
| API-372-4 | Malformed path id (:taskId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-372-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-372-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-372-7 | Delete twice | 2nd call 404; no cascade surprises | Not Run |  |
| API-372-8 | Delete a record referenced by others | 409 (or documented cascade), nothing orphaned | Not Run |  |

### `PATCH /api/v1/tasks/:taskId/move`  - handler `move`, permission: tasks:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-373-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-373-2 | Authenticated user WITHOUT tasks:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-373-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-373-4 | Malformed path id (:taskId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-373-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-373-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-373-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-373-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-373-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-373-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-373-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `PATCH /api/v1/tasks/:taskId/reorder`  - handler `reorder`, permission: tasks:update

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-374-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-374-2 | Authenticated user WITHOUT tasks:update | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-374-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-374-4 | Malformed path id (:taskId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-374-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-374-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-374-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-374-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-374-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-374-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-374-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

## work-sessions  (5 endpoints)

### `GET /api/v1/attendance/:attendanceId/sessions`  - handler `list`, permission: work-sessions:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-375-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-375-2 | Authenticated user WITHOUT work-sessions:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-375-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-375-4 | Malformed path id (:attendanceId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-375-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-375-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `POST /api/v1/attendance/:attendanceId/sessions`  - handler `start`, permission: work-sessions:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-376-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-376-2 | Authenticated user WITHOUT work-sessions:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-376-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-376-4 | Malformed path id (:attendanceId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-376-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-376-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-376-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-376-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-376-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-376-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-376-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-376-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-376-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |

### `GET /api/v1/work-sessions/:sessionId`  - handler `get`, permission: work-sessions:read

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-377-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-377-2 | Authenticated user WITHOUT work-sessions:read | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-377-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (GET) | Not Run |  |
| API-377-4 | Malformed path id (:sessionId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-377-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-377-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |

### `PATCH /api/v1/work-sessions/:sessionId`  - handler `update`, permission: work-sessions:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-378-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-378-2 | Authenticated user WITHOUT work-sessions:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-378-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (PATCH) | Not Run |  |
| API-378-4 | Malformed path id (:sessionId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-378-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-378-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-378-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-378-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-378-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-378-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-378-11 | Two clients update the same record | No corruption; last-write rules documented | Not Run |  |

### `POST /api/v1/work-sessions/:sessionId/end`  - handler `end`, permission: work-sessions:manage

| ID | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|
| API-379-1 | Unauthenticated request | 401 Unauthorized, no data, no side effects | Pass | server/test/auth-security.e2e-spec.ts > every route turns anonymous callers away |
| API-379-2 | Authenticated user WITHOUT work-sessions:manage | 403 Forbidden with "Missing permission(s)", no side effects | Not Run |  |
| API-379-3 | Valid request by an authorised user | 2xx; response shape matches DTO; DB reflects exactly the intended change (POST) | Not Run |  |
| API-379-4 | Malformed path id (:sessionId) e.g. 'abc', '123', SQL text | 400 (ParseUUIDPipe) - never 500 | Not Run |  |
| API-379-5 | Well-formed but non-existent id | 404 Not Found, no side effects | Not Run |  |
| API-379-6 | Valid id belonging to another user/project/employee | 403/404; record unchanged | Not Run |  |
| API-379-7 | Missing body / missing required fields | 400 with field-level messages | Not Run |  |
| API-379-8 | Wrong data types, over-long strings, malformed dates/enums | 400 | Not Run |  |
| API-379-9 | Mass assignment: extra fields (role, status, id, employeeId, isActive) | Stripped or 400; never applied | Not Run |  |
| API-379-10 | Stored XSS / HTML in text fields | Stored inert; escaped on render; no script execution | Not Run |  |
| API-379-11 | Duplicate of an existing unique record | 409 Conflict, one row | Not Run |  |
| API-379-12 | Same request sent 5x in parallel (double-click / retry) | Exactly one effect, or all succeed idempotently; no 500 | Not Run |  |
| API-379-13 | Repeat after the action already happened (state-machine) | 400/409 with clear message; no second side effect | Not Run |  |
