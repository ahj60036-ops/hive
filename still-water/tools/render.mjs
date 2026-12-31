// Deterministic frame grabber (needs Playwright + Chromium). node tools/render.mjs out_dir 1920x1080 <"1,2.5" | "a:b:fps[:k:n]">
import { createRequire } from 'node:module'; import fs from 'node:fs';
const { chromium } = createRequire(process.env.PW || import.meta.url)('playwright');
const [out, size = '1280x720', spec = '0:1:24', q = '95'] = process.argv.slice(2), [w, h] = size.split('x').map(Number); let times;
if (spec.includes(':')) { const [a, b, f] = spec.split(':').map(Number); times = Array.from({ length: Math.round((b - a) * f) }, (_, i) => [Math.round(a * f) + i, (Math.round(a * f) + i) / f]); } else times = spec.split(',').map((x, i) => [i, +x]);
fs.mkdirSync(out, { recursive: true }); times = times.filter(([i]) => !fs.existsSync(`${out}/f${String(i).padStart(5, '0')}.jpg`));
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--allow-file-access-from-files'] }), page = await browser.newPage({ viewport: { width: w, height: h } });
page.on('console', m => { const s = m.text(); if (!s.includes('GPU stall')) console.log(s.slice(0, 3000)); }); page.on('pageerror', e => console.log('ERR', e.message, e.stack));
await page.goto(new URL('../index.html?capture', import.meta.url).href); await page.waitForFunction('document.body.dataset.ready', null, { timeout: 120000 });
for (const [i, t] of times) { await page.evaluate(x => window.__film.frame(x), t); const f = `${out}/f${String(i).padStart(5, '0')}.jpg`; await page.screenshot({ path: f + '.tmp', type: 'jpeg', quality: +q }); fs.renameSync(f + '.tmp', f); }
await browser.close();
