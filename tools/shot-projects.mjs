import { chromium } from 'playwright-core';
const [base, out] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
for (const [n, w] of [['d', 1440], ['t', 820]]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } });
  await p.goto(base + '/#projects', { waitUntil: 'networkidle' });
  const h = await p.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 500) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(40); }
  await p.waitForTimeout(800);
  await p.locator('#projects').screenshot({ path: `${out}/projects-${n}.png` });
  console.log(n, 'overflow', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
}
await b.close();
