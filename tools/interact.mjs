// Interaction QA. Usage: node interact.mjs <baseUrl> <outDir>
import { chromium } from 'playwright-core';
const [base, out] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
const errs = [];
const check = (name, ok) => console.log(ok ? 'PASS' : 'FAIL', name);

// Desktop
let page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on('pageerror', (e) => errs.push(e.message));
page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
await page.goto(base + '/', { waitUntil: 'networkidle' });

const hrefs = await page.$$eval('a[href^="https://wa.me"]', (as) => as.map((a) => a.href));
check(`WhatsApp links (${hrefs.length}) all use 923286809179`, hrefs.length > 5 && hrefs.every((h) => h.startsWith('https://wa.me/923286809179?text=')));
const ext = await page.$$eval('a[target=_blank]', (as) => as.every((a) => a.rel.includes('noopener')));
check('external links have rel=noopener', ext);
const live = await page.$$eval('a', (as) => as.filter((a) => a.textContent.includes('View Live Website')).map((a) => a.href));
console.log('  live links:', live.join(' '));
const imgsNoAlt = await page.$$eval('img', (is) => is.filter((i) => !i.hasAttribute('alt')).length);
check('all images have alt', imgsNoAlt === 0);

// Services accordion
await page.click('button[aria-controls="service-panel-meta-ads"]');
await page.waitForTimeout(600);
check('service accordion opens Meta Ads', await page.isVisible('#service-panel-meta-ads'));
const svcHref = await page.getAttribute('#service-panel-meta-ads a', 'href');
check('service CTA prefilled', decodeURIComponent(svcHref).includes('Meta Ads Management'));

// Lightbox
await page.click('button[aria-label="View AutoGlow PK screenshots"]');
await page.waitForTimeout(500);
check('lightbox opens', await page.isVisible('[role=dialog]'));
await page.keyboard.press('ArrowRight');
await page.waitForTimeout(300);
const counter = await page.textContent('[role=dialog] p');
check('lightbox arrow nav -> ' + counter.trim(), counter.includes('2 /'));
await page.screenshot({ path: out + '/lightbox.png' });
await page.keyboard.press('Escape');
await page.waitForTimeout(500);
check('lightbox closes with Escape', !(await page.isVisible('[role=dialog]')));

// Form validation
await page.click('button[type=submit]');
await page.waitForTimeout(300);
const errCount = await page.$$eval('[aria-invalid=true]', (e) => e.length);
check('form shows 4 validation errors', errCount === 4);
await page.fill('#f-name', 'Jane Tester');
await page.fill('#f-email', 'jane@example.com');
await page.selectOption('#f-service', 'Shopify Development');
await page.fill('#f-message', 'I need a new Shopify store for my clothing brand.');
await page.click('button[type=submit]');
await page.waitForSelector('[role=alert]', { timeout: 15000 });
const alertText = await page.textContent('[role=alert]');
check('DB-less submit shows WhatsApp fallback', alertText.includes('WhatsApp'));
const fb = await page.getAttribute('[role=alert] a', 'href');
check('fallback message includes form data', decodeURIComponent(fb).includes('Jane Tester') && decodeURIComponent(fb).includes('Shopify Development'));
await page.locator('#contact').screenshot({ path: out + '/form-fallback.png' });

// Case study navigation + footer service deep link
await page.click('article a[href="/projects/minabakes"]:has-text("Case Study")');
await page.waitForURL('**/projects/minabakes');
await page.waitForTimeout(800);
check('case study route loads', (await page.textContent('h1')).includes('Mina Bakes'));
await page.click('footer a:has-text("Video Ad Creatives")');
await page.waitForTimeout(1500);
check('footer deep link opens Video service', page.url().endsWith('/#service-video-creatives') && (await page.isVisible('#service-panel-video-creatives')));
await page.close();

// Mobile menu
page = await browser.newPage({ viewport: { width: 390, height: 844 } });
page.on('pageerror', (e) => errs.push(e.message));
await page.goto(base + '/', { waitUntil: 'networkidle' });
await page.click('button[aria-label="Open menu"]');
await page.waitForTimeout(500);
check('mobile menu opens', await page.isVisible('#mobile-menu'));
await page.screenshot({ path: out + '/mobile-menu.png' });
await page.click('#mobile-menu a:has-text("Process")');
await page.waitForTimeout(1200);
check('mobile menu closes on link + scrolls', !(await page.isVisible('#mobile-menu')) && (await page.evaluate(() => window.scrollY)) > 1000);
check('floating WhatsApp visible on mobile', await page.isVisible('a[aria-label^="Chat on WhatsApp"]'));
await page.close();

console.log('errors:', errs.length ? errs : 'none');
await browser.close();
