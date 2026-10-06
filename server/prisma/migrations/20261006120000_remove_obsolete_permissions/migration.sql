-- Remove permissions for features that no longer exist: project targets and
-- the multi-board API. No route checks these keys any more, so the rows only
-- showed up as dead toggles in the role editor.
--
-- Data-only migration: no schema change. Role grants are removed first because
-- role_permissions.permission_id references permissions.id. Safe to run on a
-- database that never had these rows.

DELETE FROM "role_permissions"
WHERE "permission_id" IN (
  SELECT "id" FROM "permissions"
  WHERE "module" IN ('project-targets', 'boards')
);

DELETE FROM "permissions"
WHERE "module" IN ('project-targets', 'boards');
