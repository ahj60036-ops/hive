// Renders src/audio/score.js, masters it and writes dist/score.js (needs Playwright + ffmpeg).
// node tools/score.mjs [keep.wav]   Run `npm run build` afterwards to refresh the single-file edition.
import { createRequire } from 'node:module'; import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const { chromium } = createRequire(process.env.PW || import.meta.url)('playwright');
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 160, height: 90 } }); p.on('pageerror', e => console.log(e.stack));
await p.goto(new URL('../index.html?capture&scale=1', import.meta.url).href); await p.waitForFunction('document.body.dataset.ready', null, { timeout: 120000 });
const r = await p.evaluate(() => window.__film.sound.wav(true)); await b.close();
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'zh-')), raw = dir + '/a.pcm', mp3 = dir + '/a.mp3'; fs.writeFileSync(raw, Buffer.from(r.pcm, 'base64'));
const src = ['-y', '-v', 'error', '-f', 's16le', '-ar', String(r.rate), '-ac', '2', '-i', raw, '-af', 'volume=4dB,alimiter=limit=0.7:attack=2:release=60:level=false:latency=true'];
execFileSync('ffmpeg', [...src, '-b:a', '192k', mp3]); if (process.argv[2]) execFileSync('ffmpeg', [...src, process.argv[2]]);
fs.writeFileSync(new URL('../dist/score.js', import.meta.url), `globalThis.ZERO_HOUR_SCORE="${fs.readFileSync(mp3).toString('base64')}";\n`); fs.rmSync(dir, { recursive: true }); console.log('raw peak', r.peak.toFixed(2));
