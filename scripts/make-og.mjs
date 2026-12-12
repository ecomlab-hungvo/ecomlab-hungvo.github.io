// Renders the share image (Open Graph / Twitter card) from scripts/og/share.html.
// Run: node scripts/make-og.mjs  ->  public/assets/img/og/ecomlab-share.png (1200x630)
// Needs internet once for the Google Fonts (Be Vietnam Pro, JetBrains Mono).
import { chromium } from '@playwright/test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = pathToFileURL(path.join(root, 'scripts/og/share.html')).href;
const out = path.join(root, 'public/assets/img/og/ecomlab-share.png');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(src, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const ok = await page.evaluate(() => document.fonts.check('800 60px "Be Vietnam Pro"'));
if (!ok) throw new Error('Be Vietnam Pro did not load; check the internet connection and run again.');
await page.screenshot({ path: out, clip: { x: 0, y: 0, width: 1200, height: 630 } });
await browser.close();
console.log('Wrote', path.relative(root, out));
