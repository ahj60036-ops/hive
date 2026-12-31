// Page shell: window.__film.frame(t) draws one deterministic frame (used by tools/render.mjs).
import * as THREE from 'three';
import { Director, DURATION } from './film/director.js';
import { shotAt, SHOTS } from './film/shots.js';
const r = new THREE.WebGLRenderer({ canvas: document.getElementById('film'), antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); r.toneMapping = 0;
const boot = async () => {
  await Promise.all(['700 40px Alexandria', '800 40px Alexandria', '900 40px Alexandria'].map(f => document.fonts.load(f, 'سكون'))).catch(() => {});
  const d = new Director(r), title = document.getElementById('title'), size = () => { r.setSize(innerWidth, innerHeight, false); d.resize(innerWidth, innerHeight); }; size(); addEventListener('resize', () => { size(); frame(now); });
  let now = 0; const frame = t => { now = t; d.update(t); d.render(null); const k = Math.min(1, Math.max(0, (t - 47.0) / 0.5)), o = Math.min(1, Math.max(0, (48.95 - t) / 0.4)); title.style.display = t > 47 ? 'grid' : 'none'; title.style.opacity = k * o; title.style.setProperty('--k', (t - 47) / 2); };
  window.__film = { frame, d, DURATION, shot: t => SHOTS[shotAt(t)].id }; frame(0); document.body.dataset.ready = '1';
  if (!location.search.includes('capture')) { const t0 = performance.now(); (function loop() { frame(((performance.now() - t0) / 1000) % DURATION); requestAnimationFrame(loop); })(); }
};
boot().catch(e => console.log('BOOT', e.stack));
