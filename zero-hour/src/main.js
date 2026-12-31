import * as THREE from 'three';
import { Director } from './film/director.js';
import { DURATION } from './film/time.js';
import { UI } from './ui.js';
import { Sound } from './audio/sound.js';
import { shotAt } from './film/shots.js';

const q = new URLSearchParams(location.search), canvas = document.getElementById('film');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: q.has('capture') }); }
catch { document.getElementById('nogl').hidden = false; throw new Error('WebGL2 is not available'); }
renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping;

const film = new Director(renderer, { samples: 4 }), sound = new Sound();
const ui = new UI({ duration: DURATION, sound });
let scale = q.get('scale') ? +q.get('scale') : Math.min(devicePixelRatio || 1, 1.5), t = +(q.get('t') || 0), playing = false, started = false, last = 0;

// The picture is always 16:9 with a 2.39:1 matte, fitted to the window.
function resize() {
  const w = innerWidth, h = innerHeight, W = Math.min(w, h * 16 / 9), H = W * 9 / 16; const stage = document.getElementById('stage'); stage.style.width = W + 'px'; stage.style.height = H + 'px'; stage.style.fontSize = W / 100 + 'px';
  let k = scale; if (W * k > 2560) k = 2560 / W; renderer.setPixelRatio(1); renderer.setSize(Math.max(2, Math.round(W * k / 2) * 2), Math.max(2, Math.round(H * k / 2) * 2), false); film.resize(canvas.width, canvas.height);
}
const draw = () => { film.update(t); film.render(); ui.time(t, playing, film.shotName); };
resize(); addEventListener('resize', () => { resize(); if (started) draw(); });

// Adaptive resolution keeps the frame rate steady on slower GPUs.
let slow = 0, fast = 0, avg = 16;
function adapt(ms) { avg += (ms - avg) * 0.08; if (avg > 24) { if (++slow > 25 && scale > 0.5) { scale = Math.max(0.5, scale * 0.86); slow = 0; avg = 16; resize(); } } else slow = 0; }

function loop(now) {
  requestAnimationFrame(loop); const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (playing) { const s = sound.now(); t = s ?? t + dt; if (t >= DURATION) { t = DURATION - 0.001; stop(); ui.ended(); } adapt(dt * 1000); draw(); }
  else if (!started) { t = (now / 1000 * 0.35) % 1.0 + 4.6; film.update(4.6 + Math.sin(now / 9000) * 0.35 + 0.4); film.render(); }
}
function play() { if (t >= DURATION - 0.01) t = 0; if (!started) { started = true; t = +(q.get('t') || 0); } playing = true; last = performance.now(); sound.play(t); ui.playing(true); }
function stop() { playing = false; sound.stop(); ui.playing(false); }
function seek(x) { t = Math.max(0, Math.min(DURATION - 0.001, x)); started = true; if (playing) sound.play(t); draw(); }
// Draw one frame from every part of the film before it starts, so no shader compiles mid-fight.
ui.warm = async () => { for (const x of [5, 10.9, 15.2, 21.2, 28.9, 31.4, 36, 39.5, 45.8, 48.5, 50.7, 52.4, 57]) { film.update(x); film.render(); await new Promise(r => setTimeout(r)); } };
ui.on({ play, stop, seek, toggle: () => (playing ? stop() : play()), step: d => { stop(); seek(t + d); }, shot: d => { const s = shotAt(t); seek(d > 0 ? s.b + 0.001 : t - s.a > 0.6 ? s.a : shotAt(Math.max(0, s.a - 0.01)).a); }, get: () => t });

// Deterministic frame access used by tools/capture.mjs.
window.__film = { DURATION, frame: x => { started = true; t = x; draw(); renderer.getContext().finish(); }, sound, film };
if (!q.has('capture')) { setTimeout(() => sound.warm(), 400); ui.intro(() => play()); requestAnimationFrame(loop); if (q.has('autoplay')) { ui.begin(); } } else document.body.classList.add('capture');
document.body.dataset.ready = '1';
