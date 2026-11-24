// Screenshot helpers: log in as a demo user, capture a page, draw numbered call-outs.
import { chromium } from 'file:///C:/Users/welcome/Desktop/bigwigss/bigwigshrm/client/node_modules/playwright-core/index.mjs';
export const BASE = 'http://localhost:5133';
export const OUT = 'C:/Users/welcome/Desktop/bigwigss/bigwigshrm/documentation/images';

export async function open(email, viewport = { width: 1440, height: 900 }) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  if (email) {
    await page.goto(BASE + '/login');
    await page.fill('input[type=email], input[name=email]', email);
    await page.fill('input[type=password]', 'Demo@12345');
    await page.keyboard.press('Enter');
    await page.waitForURL('**/dashboard', { timeout: 25000 });
  }
  return { browser, page };
}

export async function visit(page, path, extraWait = 0) {
  await page.goto(BASE + path);
  await page.waitForTimeout(1200);
  for (let i = 0; i < 25; i++) {
    const t = await page.evaluate(() => (document.querySelector('main') || document.body).innerText);
    if (!/Loading|Refreshing|Opening your/.test(t)) break;
    await page.waitForTimeout(600);
  }
  await page.waitForTimeout(900 + extraWait);
}

/** items: [{ loc: Locator, n: number, pad?: number, chrome?: boolean, side?: 'tl'|'tr' }]
 *  The first VISIBLE match inside the viewport is used. Elements in the sidebar/top bar are skipped unless chrome is true. */
export async function callouts(page, items, name = '') {
  const boxes = [];
  const vp = page.viewportSize();
  for (const it of items) {
    let box = null;
    for (const el of await it.loc.all()) {
      let b = null;
      try { b = await el.boundingBox({ timeout: 800 }); } catch { b = null; }
      if (!b || b.width < 4 || b.height < 4) continue;
      if (b.y + b.height > vp.height + 2 || b.y < -2) continue;
      if (!it.chrome && (b.x < 56 || b.y < 52)) continue;
      box = b; break;
    }
    if (box) boxes.push({ ...box, n: it.n, pad: it.pad ?? 4, side: it.side ?? 'tl' });
    else console.log('  ! [' + name + '] no visible target for callout', it.n);
  }
  await page.evaluate((boxes) => {
    document.querySelectorAll('.__co').forEach((e) => e.remove());
    const Z = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
    for (let b of boxes) {
      b = { ...b, x: b.x / Z, y: b.y / Z, width: b.width / Z, height: b.height / Z };
      const r = document.createElement('div');
      r.className = '__co';
      Object.assign(r.style, { position: 'fixed', zIndex: 99999, pointerEvents: 'none', left: b.x - b.pad + 'px', top: b.y - b.pad + 'px', width: b.width + 2 * b.pad + 'px', height: b.height + 2 * b.pad + 'px', border: '3px solid #F28C28', borderRadius: '8px', boxShadow: '0 0 0 2px rgba(255,255,255,.7)' });
      document.body.appendChild(r);
      const c = document.createElement('div');
      c.className = '__co';
      c.textContent = String(b.n);
      const cx = b.side === 'tr' ? b.x + b.width + b.pad - 12 : b.x - b.pad - 12;
      Object.assign(c.style, { position: 'fixed', zIndex: 100000, pointerEvents: 'none', left: cx + 'px', top: b.y - b.pad - 12 + 'px', width: '26px', height: '26px', borderRadius: '50%', background: '#F28C28', color: '#fff', font: '700 14px Arial', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fff', boxShadow: '0 1px 4px rgba(0,0,0,.4)' });
      document.body.appendChild(c);
    }
  }, boxes);
}

export async function shot(page, name, items = [], opts = {}) {
  await page.evaluate(() => document.querySelectorAll('.__co').forEach((e) => e.remove()));
  if (items.length) await callouts(page, items, name);
  await page.waitForTimeout(250);
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: !!opts.full, clip: opts.clip });
  console.log('shot', name);
}
