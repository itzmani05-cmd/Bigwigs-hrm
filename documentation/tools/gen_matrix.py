"""Builds the permission matrix from role_permissions.txt (exported from the seeded database)."""
import collections, sys
d = collections.defaultdict(set)
for l in open('role_permissions.txt', encoding='utf-8'):
    r, p = l.strip().split('|'); d[r].add(p)
COLS = ['Super Admin', 'Admin', 'HR', 'Project Manager', 'Employee']
# (label, [permission keys], mode) mode 'all' = every key needed, 'any' = one is enough
ROWS = [
 ('PEOPLE', None, None),
 ('View the employee directory', ['employees:read'], 'all'),
 ('Create employees', ['employees:create'], 'all'),
 ('Edit employee details', ['employees:update'], 'all'),
 ('Activate / deactivate employees', ['employees:activate', 'employees:deactivate'], 'all'),
 ('View and edit own personal information', ['employee-personal-info:read', 'employee-personal-info:update'], 'all'),
 ('Request a change of own bank details', ['employee-bank-details:update'], 'all'),
 ('Approve bank detail changes', ['employee-bank-details:approve'], 'all'),
 ('Verify employee documents', ['employee-documents:verify'], 'all'),
 ('Give roles HR / Admin (user-roles)', ['user-roles:assign'], 'all'),
 ('Create, edit and delete roles', ['roles:create', 'roles:update', 'roles:delete'], 'all'),
 ('Create and manage teams', ['teams:create', 'teams:update'], 'all'),
 ('Edit team members', ['teams:manage-members'], 'all'),
 ('Departments and designations (change)', ['departments:create', 'designations:create'], 'all'),
 ('ATTENDANCE AND SHIFTS', None, None),
 ('Check in and check out', ['attendance:check-in', 'attendance:check-out'], 'all'),
 ('View all employees\' attendance', ['attendance:read-all'], 'all'),
 ('Correct / mark attendance', ['attendance:correct'], 'all'),
 ('Manage work sessions (own)', ['work-sessions:manage'], 'all'),
 ('Review audit flags', ['audit-flags:read', 'audit-flags:manage'], 'all'),
 ('Plan shifts / assign shifts', ['shifts:update'], 'all'),
 ('Create and delete shift definitions', ['shifts:create', 'shifts:delete'], 'all'),
 ('LEAVE', None, None),
 ('Apply for own leave', ['leave-requests:apply'], 'all'),
 ('Approve, reject or send back leave', ['leave-requests:approve'], 'all'),
 ('Allocate and adjust leave balances', ['leave-balances:create', 'leave-balances:update'], 'all'),
 ('Create leave types', ['leave-types:create'], 'all'),
 ('PAYROLL', None, None),
 ('View own payslips', ['payroll-reports:read'], 'all'),
 ('View all payroll', ['payroll:read', 'payroll-reports:read-all'], 'all'),
 ('Manage salaries, structures and rules', ['payroll:manage'], 'all'),
 ('Create and calculate payroll runs', ['payroll:process'], 'all'),
 ('Approve, finalise, pay and publish payroll', ['payroll:approve'], 'all'),
 ('PROJECTS AND TASKS', None, None),
 ('See projects they belong to', ['projects:read'], 'all'),
 ('See every project (without membership)', ['projects:read-all'], 'all'),
 ('Create projects', ['projects:create'], 'all'),
 ('Delete projects', ['projects:delete'], 'all'),
 ('Manage project members', ['project-members:manage'], 'all'),
 ('Create tasks', ['tasks:create'], 'all'),
 ('Update tasks, comment, attach files', ['tasks:update', 'task-comments:create', 'task-attachments:create'], 'all'),
 ('Assign task assignees', ['task-assignees:manage'], 'all'),
 ('Manage board columns', ['board-groups:manage'], 'all'),
 ('Delete tasks', ['tasks:delete'], 'all'),
 ('COMPANY TOOLS', None, None),
 ('Exit: submit own resignation', ['exit:submit'], 'all'),
 ('Exit: approve and offboard others', ['exit:manage'], 'all'),
 ('Onboarding checklists (start and manage)', ['checklists:manage'], 'all'),
 ('Read chat and post messages', ['chat:read', 'chat:post'], 'all'),
 ('Delete other people\'s chat messages', ['chat:moderate'], 'all'),
 ('Read policies', ['policies:read'], 'all'),
 ('Upload and manage policies', ['policies:manage'], 'all'),
 ('Manage holidays', ['holidays:create', 'holidays:update', 'holidays:delete'], 'all'),
 ('Manage company events', ['events:create', 'events:update', 'events:delete'], 'all'),
 ('Asset register (manage)', ['assets:read', 'assets:create', 'assets:assign'], 'all'),
 ('My Assets (own assets and requests)', ['my-assets:read', 'my-assets:request'], 'all'),
 ('Invoice & Billing', ['invoices:read', 'invoices:create', 'payments:read'], 'all'),
 ('View recent activity (audit log)', ['audit-logs:read'], 'all'),
]
out = ['| Capability | ' + ' | '.join(COLS) + ' |', '|---|' + '---|' * len(COLS)]
for label, keys, mode in ROWS:
    if keys is None:
        out.append(f'| **{label}** |' + ' |' * len(COLS)); continue
    cells = []
    for c in COLS:
        ok = all(k in d[c] for k in keys) if mode == 'all' else any(k in d[c] for k in keys)
        cells.append('Yes' if ok else '-')
    out.append(f'| {label} | ' + ' | '.join(cells) + ' |')
open('../markdown/parts/_matrix.md', 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print('rows', len(ROWS))
