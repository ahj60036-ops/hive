// Deterministic frame grabber (needs Playwright + Chromium).
// node tools/capture.mjs out_dir 1280x720 <times: "1,2.5,3" | "a:b:fps">
import { createRequire } from 'node:module'; import fs from 'node:fs';
const { chromium } = createRequire(process.env.PW || import.meta.url)('playwright');
const [out, size = '1280x720', spec = '0:60:1'] = process.argv.slice(2), [w, h] = size.split('x').map(Number);
const times = spec.includes(':') ? (([a, b, f]) => Array.from({ length: Math.round((b - a) * f) }, (_, i) => [Math.round(a * f) + i, (Math.round(a * f) + i) / f]))(spec.split(':').map(Number)) : spec.split(',').map((x, i) => [i, +x]);
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--allow-file-access-from-files'] });
const page = await browser.newPage({ viewport: { width: w, height: h } });
page.on('console', m => { const s = m.text(); if (!s.includes('GPU stall')) console.log(s.slice(0, 3000)); }); page.on('pageerror', e => console.log('ERR', e.message, e.stack));
await page.goto(new URL('../index.html?capture&scale=1', import.meta.url).href); await page.waitForFunction('document.body.dataset.ready', null, { timeout: 120000 }); await page.evaluate('document.fonts.ready');
for (const [i, t] of times) { await page.evaluate(x => window.__film.frame(x), t); await page.screenshot({ path: `${out}/f${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 94 }); }
await browser.close();
