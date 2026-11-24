"""Assembles the editable Markdown source for each document from markdown/parts/*.md."""
import re, os

ROOT = os.path.dirname(os.path.abspath(__file__))
PARTS = os.path.join(ROOT, '..', 'markdown', 'parts')
OUT = os.path.join(ROOT, '..', 'markdown')
VERSION = '1.0'
DATE = '19 November 2026'


def part(name):
    s = open(os.path.join(PARTS, name), encoding='utf-8').read()
    s = re.sub(r'\{\{include:([^}]+)\}\}', lambda m: part(m.group(1)).strip(), s)
    return s.strip() + '\n'


def shift(md, n=1):
    """Move headings H1-H3 down by n levels (the ##### SOP labels stay)."""
    out = []
    for line in md.split('\n'):
        m = re.match(r'^(#{1,3})\s+(.*)$', line)
        out.append('#' * min(len(m.group(1)) + n, 4) + ' ' + m.group(2) if m else line)
    return '\n'.join(out)


def front(title, subtitle, audience, doc_type='guide', h1='chapter'):
    return (f'---\ntitle: {title}\nsubtitle: {subtitle}\naudience: {audience}\n'
            f'version: {VERSION}\ndate: {DATE}\ntype: {doc_type}\nh1: {h1}\n---\n\n')


def bullets(items):
    return '\n'.join('- ' + i for i in items)


def guide_intro(who, can, cannot, notes):
    return f'''# About This Guide

## Who this guide is for

This guide is for people who use BIGWIGS WORKOS as {who}. It explains, step by step, how to do your work in the application. You do not need technical knowledge.

Only functions that exist in the application are described. They were checked against the running application and its permission settings on {DATE}. The screenshots come from a test installation with invented sample data.

## What you can and cannot do

**You can:**

{can}

**You cannot:**

{cannot}

{notes}

## How every procedure is written

Every procedure has the same seven parts, so that you always know where to look:

| Part | What it tells you |
|---|---|
| **Purpose** | Why you would do this. |
| **Required permissions** | The permission or role the function needs. If you do not see the function, you probably do not hold the permission. |
| **How to access** | Where to find it in the menu. |
| **Steps** | What to click and type, in order. |
| **Expected result** | What you should see when it worked. |
| **Important rules and restrictions** | Limits you must respect. |
| **Common problems and solutions** | What to do when something goes wrong. |

Orange numbered boxes on a screenshot match the numbers in the caption. **Bold** text is a label that you see on the screen.

## Getting help

If something does not work as described, first read the *Common problems and solutions* part of the procedure. Then contact your manager or HR. They can contact the system administrator.
'''


DOCS = {
    'Employee': dict(
        file='BIGWIGS_WORKOS_Employee_Guide', title='Employee User Guide',
        subtitle='Attendance, leave, projects, payslips and communication', audience='Employee',
        intro=guide_intro(
            'an **Employee**',
            bullets(['Check in and out, log work sessions and read your attendance report.',
                     'Apply for leave, track and cancel requests.',
                     'Open your projects, update tasks, comment and attach files.',
                     'Read your payslips and salary breakup.',
                     'Keep your personal details, emergency contacts, bank details and documents up to date.',
                     'Use chat, notifications, the holiday calendar, policies and My Assets.',
                     'Submit a resignation.']),
            bullets(["See other people's attendance, leave or salary.",
                     'Create or delete tasks, or change project members.',
                     'Approve leave or run payroll.',
                     'Open Team Attendance, People, Offboarding, Assets, Invoice & Billing or Company Setup.']),
            '> **Note.** Your pages depend on your role. If a page in this guide is not in your menu, your company has changed your role.'),
        body=['employee.md']),
    'Project Manager': dict(
        file='BIGWIGS_WORKOS_Project_Manager_Guide', title='Project Manager User Guide',
        subtitle='Projects, tasks, teams and project progress', audience='Project Manager',
        intro=guide_intro(
            'a **Project Manager**',
            bullets(['Read the project dashboard and **My Team** (attendance and hours of your team).',
                     'Create and edit projects, and add or remove project members.',
                     'Create tasks, assign people, set priority and due date, and arrange columns.',
                     'Monitor progress, read comments and files, and use project chat.',
                     'Approve, reject or send back leave requests.',
                     'Read the people directory and policies, and use the holiday calendar.',
                     'Check in and out and log work sessions.']),
            bullets(['See company-wide attendance, payroll or payslips.',
                     'Create, edit or deactivate employees.',
                     'Apply for leave or edit personal information in the default role.',
                     'Open Offboarding, Assets, Invoice & Billing, Audit Flags or Company Setup.']),
            '> **Note.** Inside each project you also have a project role (Owner, Manager, Member or Viewer). Owners and Managers can edit the project and its members.'),
        body=['pm.md']),
    'HR': dict(
        file='BIGWIGS_WORKOS_HR_Guide', title='HR User Guide',
        subtitle='Employee records, attendance, leave, payroll and exit management', audience='HR',
        intro=guide_intro(
            '**HR**',
            bullets(['Add and manage employees, documents, bank detail approvals and onboarding checklists.',
                     'Monitor and correct attendance, review audit flags and plan shifts.',
                     'Approve leave and manage leave balances.',
                     'Run payroll: salaries, structures, components, statutory rules, runs, payslips and reports.',
                     'Handle resignations: approval, handover, settlement, letters and access removal.',
                     'Publish policies and holidays, manage assets, and moderate chat.']),
            bullets(['Open Projects or Invoice & Billing.',
                     'Change departments, designations, shift definitions, leave types, roles or permissions (Company Setup is for the Super Admin).',
                     'Give the roles HR, Admin or Super Admin.',
                     'Create company events.']),
            '> **Note.** HR handles very sensitive information, such as salaries, bank accounts and identity documents. Keep it confidential.'),
        body=['hr.md']),
    'Admin': dict(
        file='BIGWIGS_WORKOS_Admin_Guide', title='Admin User Guide',
        subtitle='Operations, oversight and administration', audience='Admin and Super Admin',
        intro=guide_intro(
            'an **Admin** (and, where marked, the **Super Admin**)',
            bullets(['Manage employees, teams and employee records, and give roles when you add a person.',
                     'Oversee all projects and tasks.',
                     'Monitor attendance, correct records and review audit flags.',
                     'Oversee leave approvals and receive escalations.',
                     'Manage invoices, clients and payments, assets, policies, holidays and events.',
                     'Read the latest activity on the Dashboard.']),
            bullets(['Open Payroll, Company Setup, or the roles and permissions screens (these belong to the Super Admin).',
                     'Give the Super Admin role.',
                     'Use a personal Leave page (it is not shown to Admin and Super Admin accounts).']),
            '> **Note.** The chapter **Super Admin-Only Functions** documents Company Setup, roles and permissions, and payroll. It is for the Super Admin account. A standard Admin cannot open those pages.'),
        body=['admin.md']),
}


def build_guide(key):
    d = DOCS[key]
    md = front(d['title'], d['subtitle'], d['audience'])
    md += d['intro'] + '\n' + part('common-getting-started.md') + '\n'
    for b in d['body']:
        md += part(b) + '\n'
    md += part('glossary.md')
    open(os.path.join(OUT, d['file'] + '.md'), 'w', encoding='utf-8').write(md)
    return d['file']


def build_complete():
    md = front('Complete Standard Operating Procedures', 'All roles: Admin, HR, Project Manager and Employee',
               'All roles', 'sop', 'part')
    md += part('complete-intro.md') + '\n'
    md += '# Roles, Permissions and Workflows\n\n' + shift(part('complete-roles.md')) + '\n'
    gs = shift(part('common-getting-started.md'))
    gs = gs.replace('## Getting Started\n', '', 1)
    md += '# Getting Started\n\n' + gs + '\n'
    for title, f in [('Employee Procedures', 'employee.md'), ('Project Manager Procedures', 'pm.md'),
                     ('HR Procedures', 'hr.md'), ('Admin Procedures', 'admin.md')]:
        md += f'# {title}\n\n' + shift(part(f)) + '\n'
    md += part('glossary.md')
    open(os.path.join(OUT, 'BIGWIGS_WORKOS_Complete_SOP.md'), 'w', encoding='utf-8').write(md)
    return 'BIGWIGS_WORKOS_Complete_SOP'


if __name__ == '__main__':
    names = [build_guide(k) for k in DOCS] + [build_complete()]
    print('\n'.join(names))
