/**
 * Browser smoke + screenshot run against a throwaway LOCAL copy of the demo database.
 *
 *   node testing/smoke/run.mjs --out <dir> [--dev] [--only <route substring>] [--roles superadmin,hr]
 *
 * It clones `bigwigs_demo` (never modified), starts the built API (`cd server && npm run build`
 * first), builds and serves the client, signs in once per role and visits every key page at
 * 1440px and 390px in light and dark. For each visit it records console errors/warnings,
 * uncaught exceptions, 4xx/5xx responses, crash screens and the time until the page settled.
 * `--dev` serves the client with the Vite dev server instead, so React's development
 * warnings show up. Mail and file storage are switched off; server/.env is never relied on.
 */
import { spawn, spawnSync } from 'node:child_process'
import { createReadStream, existsSync, mkdirSync, statSync, writeFileSync, createWriteStream } from 'node:fs'
import http from 'node:http'
import { createRequire } from 'node:module'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { routesFor, ROLES } from './routes.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const CLIENT = path.join(ROOT, 'client')
const SERVER = path.join(ROOT, 'server')
const { chromium } = createRequire(path.join(CLIENT, 'package.json'))('playwright')
const { Client } = createRequire(path.join(SERVER, 'package.json'))('pg')

const arg = (name) => {
  const at = process.argv.indexOf(`--${name}`)
  return at === -1 ? undefined : process.argv[at + 1]
}
const DEV = process.argv.includes('--dev')
const OUT = path.resolve(arg('out') ?? path.join(os.tmpdir(), 'hrm-smoke'))
const ONLY = arg('only')
const ROLE_FILTER = arg('roles')?.split(',')

const PG = process.env.SMOKE_PG_URL ?? 'postgresql://postgres@127.0.0.1:5432'
if (!/@(127\.0\.0\.1|localhost)[:/]/.test(PG)) throw new Error('The smoke run only talks to a local PostgreSQL server.')
const SOURCE_DB = process.env.SMOKE_SOURCE_DB ?? 'bigwigs_demo'
const CLONE_DB = 'hrm_smoke_clone'
const PASSWORD = process.env.SMOKE_PASSWORD ?? 'Demo@12345'
/** Frozen browser clock, so greetings, "today" and relative times match between runs. */
const NOW = process.env.SMOKE_NOW ?? new Date().toISOString().slice(0, 10) + 'T05:30:00.000Z'

const API_PORT = 3011
const PROXY_PORT = 3010
const WEB_PORT = 4173
const WEB = `http://localhost:${WEB_PORT}`
const VIEWPORTS = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } }
const THEMES = ['light', 'dark']

const withDb = async (database, fn) => {
  const client = new Client({ connectionString: `${PG}/${database}` })
  await client.connect()
  try {
    return await fn(client)
  } finally {
    await client.end()
  }
}

const localEnv = {
  ...process.env,
  DATABASE_URL: `${PG}/${CLONE_DB}`,
  DIRECT_URL: `${PG}/${CLONE_DB}`,
  SMTP_HOST: '',
  SMTP_USER: '',
  SMTP_PASSWORD: '',
  MAIL_REDIRECT_TO: '',
  SUPABASE_URL: '',
  SUPABASE_SERVICE_ROLE_KEY: '',
  SENTRY_DSN: '',
  CLIENT_URL: WEB,
  PORT: String(API_PORT),
}

const prepareDatabase = async () => {
  await withDb('postgres', async (db) => {
    await db.query(`DROP DATABASE IF EXISTS "${CLONE_DB}" WITH (FORCE)`)
    await db.query(`CREATE DATABASE "${CLONE_DB}" TEMPLATE "${SOURCE_DB}"`)
  })
  const migrate = spawnSync('npx prisma migrate deploy --config=prisma7.config.ts', { cwd: SERVER, env: localEnv, shell: true, encoding: 'utf8' })
  if (migrate.status !== 0) throw new Error(`migrate failed:\n${migrate.stdout}\n${migrate.stderr}`)

  return withDb(CLONE_DB, async (db) => {
    const one = async (sql, params) => (await db.query(sql, params)).rows[0]
    const emailFor = async (role) =>
      (await one(
        `select u.email from users u join user_roles ur on ur.user_id = u.id and ur.revoked_at is null
         join roles r on r.id = ur.role_id join employees e on e.user_id = u.id where r.name = $1 order by u.email limit 1`,
        [role],
      ))?.email
    // The demo data has no Admin; give the role to the last employee in the clone.
    await db.query(
      `update user_roles set role_id = (select id from roles where name = 'Admin')
       where user_id = (select u.id from users u join user_roles ur on ur.user_id = u.id join roles r on r.id = ur.role_id
                        where r.name = 'Employee' and ur.revoked_at is null order by u.email desc limit 1) and revoked_at is null`,
    )
    const emails = {
      superadmin: 'admin@company.com',
      admin: await emailFor('Admin'),
      hr: 'hr.user@company.com',
      pm: 'pm.user@company.com',
      teamlead: await emailFor('Team Leader'),
      employee: await emailFor('Employee'),
    }
    const id = async (sql) => (await one(sql))?.id
    return {
      emails,
      ids: {
        employee: await id(`select id from employees order by employee_code limit 1`),
        project: await id(`select p.id from projects p left join tasks t on t.project_id = p.id group by p.id order by count(t.id) desc, p.id limit 1`),
        run: await id(`select id from payroll_runs order by created_at desc, id limit 1`),
        client: await id(`select id from clients order by name limit 1`),
        invoice: await id(`select invoice_no as id from invoices order by invoice_no desc limit 1`),
      },
    }
  })
}

const run = (command, cwd, env, log) => {
  const child = spawn(command, { cwd, env, shell: true })
  const out = createWriteStream(path.join(OUT, log))
  child.stdout.pipe(out)
  child.stderr.pipe(out, { end: false })
  return child
}

const stop = (child) => {
  if (!child?.pid) return
  if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F'])
  else child.kill('SIGTERM')
}

const waitFor = async (url, label) => {
  for (let attempt = 0; attempt < 120; attempt += 1) {
    try {
      await fetch(url)
      return
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500))
    }
  }
  throw new Error(`${label} did not start (see ${OUT})`)
}

/** Gives every request its own client address, so the per-IP rate limit doesn't throttle the crawl. */
const startProxy = () => {
  let n = 0
  const server = http.createServer((req, res) => {
    n += 1
    const forwarded = `10.${(n >> 16) & 255}.${(n >> 8) & 255}.${n & 255}`
    const upstream = http.request(
      { host: '127.0.0.1', port: API_PORT, path: req.url, method: req.method, headers: { ...req.headers, 'x-forwarded-for': forwarded } },
      (answer) => {
        res.writeHead(answer.statusCode, answer.headers)
        answer.pipe(res)
      },
    )
    upstream.on('error', () => {
      res.writeHead(502)
      res.end()
    })
    res.on('close', () => upstream.destroy())
    req.pipe(upstream)
  })
  return new Promise((resolve) => server.listen(PROXY_PORT, () => resolve(server)))
}

const TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.json': 'application/json' }
const startStatic = (dir) => {
  const server = http.createServer((req, res) => {
    let file = path.join(dir, decodeURIComponent(req.url.split('?')[0]))
    if (!file.startsWith(dir) || !existsSync(file) || statSync(file).isDirectory()) file = path.join(dir, 'index.html')
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream' })
    createReadStream(file).pipe(res)
  })
  return new Promise((resolve) => server.listen(WEB_PORT, () => resolve(server)))
}

const CRASH_TEXT = /Something went wrong|Unexpected Application Error/i

/** Waits until no ordinary request has been in flight for a moment (live event streams never finish). */
const settle = async (page, pending) => {
  const deadline = Date.now() + 20_000
  let quietSince = Date.now()
  while (Date.now() < deadline) {
    if (pending.size > 0) quietSince = Date.now()
    else if (Date.now() - quietSince > 700) return true
    await page.waitForTimeout(100)
  }
  return false
}

const visit = async (context, role, route, variant) => {
  const page = await context.newPage()
  const issues = []
  const pending = new Set()
  const isStream = (url) => /\/(stream|events)(\?|$)/.test(url)
  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') issues.push({ kind: `console.${message.type()}`, text: message.text().slice(0, 500) })
  })
  page.on('pageerror', (error) => issues.push({ kind: 'pageerror', text: String(error).slice(0, 500) }))
  page.on('request', (request) => !isStream(request.url()) && pending.add(request))
  page.on('requestfinished', (request) => pending.delete(request))
  page.on('requestfailed', (request) => pending.delete(request))
  page.on('response', (response) => {
    if (response.status() >= 400) issues.push({ kind: 'http', text: `${response.status()} ${response.request().method()} ${response.url().replace(/^https?:\/\/[^/]+/, '')}` })
  })
  const started = Date.now()
  try {
    await page.goto(`${WEB}${route.path}`, { waitUntil: 'domcontentloaded' })
    const settled = await settle(page, pending)
    const ms = Date.now() - started - 700
    if (!settled) issues.push({ kind: 'timeout', text: 'page did not settle within 20s' })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(600)
    const text = await page.locator('body').innerText()
    if (CRASH_TEXT.test(text)) issues.push({ kind: 'crash', text: 'error screen shown' })
    const name = `${role}__${route.name}__${variant}.png`
    await page.screenshot({ path: path.join(OUT, 'shots', name), fullPage: true, animations: 'disabled', caret: 'hide' })
    return { role, route: route.name, path: route.path, variant, ms, finalPath: new URL(page.url()).pathname, textLength: text.length, issues }
  } catch (error) {
    return { role, route: route.name, path: route.path, variant, ms: Date.now() - started, issues: [...issues, { kind: 'harness', text: String(error).slice(0, 500) }] }
  } finally {
    await page.close()
  }
}

const main = async () => {
  mkdirSync(path.join(OUT, 'shots'), { recursive: true })
  const children = []
  const servers = []
  let browser
  try {
    const { emails, ids } = await prepareDatabase()
    if (!existsSync(path.join(SERVER, 'dist/src/main.js'))) throw new Error('Build the server first: cd server && npm run build')
    children.push(run('node dist/src/main.js', SERVER, localEnv, 'api.log'))
    await waitFor(`http://127.0.0.1:${API_PORT}/api/v1`, 'API')
    servers.push(await startProxy())

    const clientEnv = { ...process.env, VITE_API_URL: `http://localhost:${PROXY_PORT}/api/v1`, VITE_SENTRY_DSN: '' }
    if (DEV) {
      children.push(run(`npx vite --port ${WEB_PORT} --strictPort`, CLIENT, clientEnv, 'vite.log'))
      await waitFor(WEB, 'Vite')
    } else {
      const dist = path.join(OUT, 'client-dist')
      const build = spawnSync(`npx vite build --outDir "${dist}" --emptyOutDir`, { cwd: CLIENT, env: clientEnv, shell: true, encoding: 'utf8' })
      if (build.status !== 0) throw new Error(`client build failed:\n${build.stdout}\n${build.stderr}`)
      writeFileSync(path.join(OUT, 'client-build.log'), build.stdout)
      servers.push(await startStatic(dist))
    }

    browser = await chromium.launch()
    const results = []
    const roles = ROLES.filter((role) => !ROLE_FILTER || ROLE_FILTER.includes(role))
    for (const role of ['anonymous', ...roles]) {
      let storageState
      if (role !== 'anonymous') {
        const context = await browser.newContext()
        const response = await context.request.post(`http://localhost:${PROXY_PORT}/api/v1/auth/login`, {
          data: { email: emails[role], password: PASSWORD },
          headers: { origin: WEB },
        })
        if (!response.ok()) {
          results.push({ role, route: 'login', variant: '-', issues: [{ kind: 'harness', text: `login failed ${response.status()}` }] })
          await context.close()
          continue
        }
        storageState = await context.storageState()
        await context.close()
      }
      const routes = routesFor(role, ids).filter((route) => !ONLY || route.path.includes(ONLY))
      for (const [viewport, size] of Object.entries(VIEWPORTS)) {
        for (const theme of THEMES) {
          const context = await browser.newContext({ viewport: size, storageState, reducedMotion: 'reduce', colorScheme: theme, timezoneId: 'Asia/Kolkata', locale: 'en-IN' })
          await context.addInitScript((value) => localStorage.setItem('bigwigs-theme', value), theme)
          // One clock per browser context, shared by its pages.
          await context.clock.setFixedTime(new Date(NOW))
          // Three pages at a time keeps the run short without starving the database pool.
          const queue = [...routes]
          await Promise.all(
            Array.from({ length: 3 }, async () => {
              for (let route = queue.shift(); route; route = queue.shift()) results.push(await visit(context, role, route, `${viewport}-${theme}`))
            }),
          )
          await context.close()
          console.log(`${role} ${viewport}-${theme}: ${routes.length} pages`)
        }
      }
    }
    results.sort((a, b) => `${a.role}${a.route}${a.variant}`.localeCompare(`${b.role}${b.route}${b.variant}`))
    writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(results, null, 1))
    const failing = results.filter((r) => r.issues.length)
    console.log(`${results.length} visits, ${failing.length} with issues. Report: ${path.join(OUT, 'report.json')}`)
  } finally {
    await browser?.close()
    servers.forEach((server) => {
      server.closeAllConnections()
      server.close()
    })
    children.forEach(stop)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    await withDb('postgres', (db) => db.query(`DROP DATABASE IF EXISTS "${CLONE_DB}" WITH (FORCE)`)).catch((error) => console.error(error.message))
  }
}

await main()
