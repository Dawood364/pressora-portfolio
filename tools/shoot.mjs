// Headless QA: screenshots + console errors + overflow checks. Usage: node shoot.mjs <baseUrl> <outDir>
import { chromium } from 'playwright-core';
const [base, out] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
const routes = ['/', '/projects/topshops', '/projects/anabia-fatima', '/projects/elara-luxe', '/projects/nope'];
for (const [name, vp] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
  const page = await browser.newPage({ viewport: vp });
  const errs = [];
  page.on('console', (m) => (m.type() === 'error' || m.type() === 'warning') && errs.push(m.text()));
  page.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  for (const r of routes) {
    await page.goto(base + r, { waitUntil: 'networkidle' });
    // scroll through to trigger reveals
    const h = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < h; y += 600) { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(60); }
    await page.waitForTimeout(900);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const slug = r.replace(/\W+/g, '_') || 'home';
    await page.screenshot({ path: `${out}/${name}${slug}.png`, fullPage: true });
    console.log(name, r, 'overflowX=', overflow, 'title=', await page.title());
  }
  console.log(name, 'console:', errs.length ? errs : 'clean');
  await page.close();
}
await browser.close();
