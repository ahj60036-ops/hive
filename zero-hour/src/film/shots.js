// Shot list: every camera set-up of the film. u is 0..1 through the shot, c exposes fighter anchors.
import { EASE, lerp, smooth, noise1, clamp } from '../core/math.js';
const L = (a, b, u) => a.map((x, i) => lerp(x, b[i], u)), { io, out, in: ein } = EASE;
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
/** {a, b, cam(u,t,c) -> {p, l, f, r}, hand: handheld amount, name} */
export const SHOTS = [
  // 01 ─ Encounter
  { a: 0, name: 'Crane down over the ruined crossing', cam: u => { const e = io(clamp(u * 1.02)); return { p: L([-7, 24, 58], [1.2, 1.35, 15.5], 1 - Math.pow(1 - e, 1.25)), l: L([2, 17, -60], [0, 2.7, -6], e), f: lerp(44, 34, e), r: lerp(-0.05, 0, e) }; } },
  { a: 4.2, name: 'Puddle level, behind Kai', hand: 0.3, cam: u => ({ p: L([-7.3, 0.30, 1.75], [-6.5, 0.42, 1.25], u), l: L([1.5, 1.35, -0.7], [3.0, 1.45, -0.5], u), f: 38, r: 0.05 }) },
  { a: 6.4, name: 'Kai, eyes open', hand: 0.25, cam: (u, t, c) => ({ p: add(c.kh, L([1.20, -0.10, 0.62], [0.74, -0.015, 0.36], out(u))), l: add(c.kh, [0, 0.015, 0.04]), f: 25, r: -0.06 }) },
  { a: 8.5, name: 'Ren, eyes lift', hand: 0.25, cam: (u, t, c) => ({ p: add(c.rh, L([-0.82, -0.26, 0.40], [-1.05, -0.12, 0.62], io(u))), l: add(c.rh, [0, 0.0, 0.03]), f: 26, r: 0.07 }) },
  { a: 10.5, name: 'Ignition', hand: 0.4, cam: (u, t, c) => ({ p: add(c.kw, L([0.55, 0.05, 1.15], [0.75, 0.25, 1.45], out(u))), l: add(c.kw, L([0.05, 0, 0], [0.32, -0.12, 0], u)), f: 34, r: 0.12 }) },
  { a: 11.5, name: 'The fist closes', hand: 0.4, cam: (u, t, c) => ({ p: add(c.rw, L([-0.75, -0.15, 0.55], [-0.6, -0.08, 0.45], u)), l: add(c.rw, [0.04, 0.06, 0]), f: 30, r: -0.1 }) },
  { a: 12.4, name: 'Split screen: eyes', split: true, cam: (u, t, c) => ({ p: add(c.kh, L([0.80, -0.02, 0.10], [0.62, -0.02, 0.08], u)), l: add(c.kh, [0, -0.012, 0.0]), f: 17, r: 0 }), cam2: (u, t, c) => ({ p: add(c.rh, L([-0.80, -0.02, 0.10], [-0.64, -0.02, 0.08], u)), l: add(c.rh, [0, -0.014, 0.0]), f: 17, r: 0 }) },
  // 02 ─ First contact
  { a: 13.6, name: 'Kai sprints', hand: 0.8, cam: (u, t, c) => ({ p: add(c.kc, L([2.6, -0.62, 3.1], [1.6, -0.50, 2.7], u)), l: add(c.kc, [0.35, -0.12, 0]), f: 40, r: lerp(-0.12, -0.04, u) }) },
  { a: 14.45, name: 'Ren charges the lens', hand: 1, cam: (u, t, c) => ({ p: [lerp(2.9, 0.2, u), 0.55, 1.0], l: add(c.rc, [0, -0.05, 0]), f: 50, r: 0.12 }) },
  { a: 14.9, name: 'First clash, orbit', cam: (u, t) => { const k = smooth(15.14, 16.6, t), a = lerp(0.12, -0.72, k), d = lerp(4.6, 3.1, smooth(15.1, 16.2, t)) + 2.4 * smooth(16.35, 16.85, t); return { p: [Math.sin(a) * d, lerp(1.0, 1.55, k), Math.cos(a) * d], l: [0, 1.22, 0], f: lerp(42, 36, k), r: lerp(0.05, -0.07, k) }; } },
  { a: 17.3, name: 'Exchange, lateral tracking', hand: 0.7, cam: (u, t, c) => ({ p: [lerp(c.mx - 0.5, c.mx + 0.4, u), 1.15, lerp(4.7, 3.9, u)], l: [c.mx, 1.08, 0], f: 38, r: 0.03 * Math.sin(u * 5) }) },
  { a: 19.44, name: 'The blade passes his eyes', cam: (u, t, c) => ({ p: add(c.rh, L([-0.52, 0.74, 0.62], [-0.38, 0.80, 0.66], u)), l: add(c.rh, [-0.13, 0.05, 0.0]), f: 38, r: lerp(0.30, 0.12, u) }) },
  { a: 20.38, name: 'Slam', hand: 0.8, cam: (u, t, c) => ({ p: [lerp(5.6, 3.4, u), lerp(0.85, 1.3, u), lerp(7.2, 7.9, u) + 1.2 * smooth(21.1, 21.7, t)], l: [lerp(3.1, 3.2, u), lerp(1.2, 3.0, smooth(21.1, 21.7, t)), 0], f: lerp(44, 58, smooth(21.1, 21.7, t)), r: -0.04 }) },
  { a: 22.6, name: 'Falling star', hand: 0.4, cam: (u, t, c) => ({ p: [6.35, lerp(0.55, 0.7, u), 1.35], l: L([c.kc[0], Math.max(c.kc[1] - 0.35, 1.3), 0], [4.75, 1.35, 0], smooth(23.45, 23.62, t)), f: lerp(48, 58, u), r: lerp(0.24, 0.02, u) }) },
  { a: 23.62, name: 'Crater', cam: (u, t) => ({ p: L([3.3, 1.5, 5.4], [3.0, 0.9, 4.5], out(u)), l: [5.0, 1.15, 0], f: 42, r: 0.07 }) },
  { a: 24.42, name: 'Counter-kick', hand: 0.5, cam: (u, t) => ({ p: L([5.9, 0.62, 3.4], [6.3, 0.75, 3.7], u), l: [4.6, 1.25, 0], f: 46, r: -0.14 }) },
  { a: 25.2, name: 'Skid to camera', hand: 0.8, cam: (u, t, c) => ({ p: L([-9.4, 0.42, 1.5], [-9.0, 0.5, 1.35], u), l: add(c.kc, [0, -0.15, 0]), f: 44, r: 0.08 }) },
  { a: 26.35, name: 'Smirk', hand: 0.3, cam: (u, t, c) => ({ p: add(c.kh, L([0.90, -0.16, 0.46], [0.72, -0.13, 0.40], u)), l: add(c.kh, [0, -0.02, 0.02]), f: 27, r: 0.10 }) },
  // 03 ─ Escalation
  { a: 27.4, name: 'Crimson Rift awakens', hand: 0.3, cam: (u, t, c) => ({ p: L([-5.0, 0.32, 2.1], [-4.7, 0.42, 2.6], io(u)), l: [-7.4, lerp(1.15, 1.75, smooth(28.2, 28.8, t)), 0], f: lerp(40, 52, smooth(28.2, 29.0, t)), r: lerp(0.03, -0.09, u) }) },
  { a: 30.2, name: 'Space is cut', hand: 0.4, cam: (u, t, c) => ({ p: L([-9.8, 1.75, 2.6], [-10.6, 2.2, 3.3], out(u)), l: [-1.5, 1.7, -0.6], f: 46, r: lerp(0.10, -0.03, u) }) },
  { a: 31.42, name: 'Ren engulfed', hand: 0.6, cam: (u, t, c) => ({ p: L([2.6, 1.0, 5.0], [2.9, 1.3, 6.4], out(u)), l: [6.0, 1.3, 0], f: 44, r: -0.06 }) },
  { a: 33.0, name: 'He walks out of the smoke', hand: 0.3, cam: (u, t, c) => ({ p: L([3.7, 0.62, 1.1], [3.6, 0.75, 1.25], u), l: add(c.rc, [0, lerp(0.15, 0.42, u), 0]), f: 40, r: 0.06 }) },
  { a: 34.6, name: 'Azure Collapse', cam: (u, t) => ({ p: L([0.6, 0.7, 7.4], [-2.6, 1.5, 11.6], io(u)), l: L([5.2, 2.6, 0], [3.0, 3.7, 0], io(u)), f: lerp(46, 50, u), r: lerp(-0.06, 0.03, u) }) },
  { a: 37.38, name: 'Through the debris', hand: 0.7, cam: (u, t, c) => ({ p: add(c.kc, L([-2.6, 0.2, 2.6], [-2.4, -0.7, 2.7], u)), l: add(c.kc, [1.5, 0.35, -0.4]), f: 52, r: lerp(0.0, 0.2, u) }) },
  { a: 38.6, name: 'Two comets', cam: (u, t) => ({ p: L([-3, 1.6, 27], [4, 3.2, 25], u), l: L([0, 9.5, -6], [0, 8.8, -6], u), f: 46, r: lerp(-0.04, 0.04, u) }) },
  { a: 41.0, name: 'Cut one', hand: 1, cam: u => ({ p: L([1.9, 1.35, 2.0], [1.6, 1.3, 1.8], u), l: [-0.35, 1.25, 0], f: 44, r: -0.15 }) },
  { a: 41.45, name: 'Cut two', hand: 1, cam: u => ({ p: L([-1.9, 1.15, 1.9], [-2.2, 1.2, 2.1], u), l: [0.1, 1.25, 0], f: 44, r: 0.16 }) },
  { a: 41.85, name: 'Cut three', hand: 0.6, cam: (u, t) => ({ p: [0, lerp(0.8, 1.9, smooth(42.3, 43.0, t)), lerp(3.4, 8.9, smooth(42.28, 42.72, t))], l: [0, 1.15, 0], f: lerp(46, 64, smooth(42.3, 42.75, t)), r: 0 }) },
  // 04 ─ Climax
  { a: 43.2, name: 'The sky chooses sides', cam: u => ({ p: L([0, 0.75, 8.6], [0, 0.95, 10.2], io(u)), l: L([0, 1.75, 0], [0, 3.6, 0], io(u)), f: lerp(50, 58, u), r: 0 }) },
  { a: 45.2, name: 'Split screen: war cry', split: true, hand: 0.9, cam: (u, t, c) => ({ p: add(c.kh, L([1.15, -0.10, 0.50], [0.90, -0.06, 0.38], u)), l: add(c.kh, [0, -0.02, 0]), f: 15, r: 0.05 }), cam2: (u, t, c) => ({ p: add(c.rh, L([-1.15, 0.12, 0.42], [-0.92, 0.10, 0.30], u)), l: add(c.rh, [0, -0.02, 0]), f: 15, r: -0.05 }) },
  { a: 46.6, name: 'Launch: Kai', hand: 0.6, cam: (u, t, c) => ({ p: add(c.kc, L([2.3, -0.55, 2.5], [1.5, -0.45, 2.1], u)), l: add(c.kc, [0.4, 0.05, 0]), f: 42, r: -0.12 }) },
  { a: 46.96, name: 'Launch: Ren', hand: 0.6, cam: (u, t, c) => ({ p: add(c.rc, L([-3.1, 0.40, 0.35], [-2.2, 0.30, 0.10], u)), l: add(c.rc, [-0.1, 0.22, 0]), f: 42, r: 0.12 }) },
  { a: 47.26, name: 'Convergence', cam: u => ({ p: L([0, 1.5, 7.6], [0, 1.15, 5.4], ein(u)), l: [0, 1.2, 0], f: 58, r: 0 }) },
  { a: 47.54, name: 'The clash, orbit', cam: (u, t) => { const k = smooth(47.9, 50.6, t), a = lerp(0.60, -0.80, k), d = lerp(3.9, 5.6, smooth(48.6, 50.4, t)) - 0.4 * smooth(47.54, 48.0, t); return { p: [Math.sin(a) * d, lerp(0.85, 1.45, k), Math.cos(a) * d], l: [0, lerp(1.22, 1.6, k), 0], f: lerp(44, 58, k), r: lerp(-0.08, 0.10, k) }; } },
  { a: 50.6, name: 'Zero hour', cam: (u) => ({ p: L([0.3, 0.95, 3.7], [-0.3, 0.95, 3.4], u), l: [0, 1.15, 0], f: 42, r: 0.10 }) },
  { a: 51.2, name: 'Detonation', cam: u => ({ p: L([0, 58, 88], [0, 92, 150], out(u)), l: L([0, 10, 0], [0, 24, 0], u), f: 52, r: 0 }) },
  // 05 ─ Final shot
  { a: 54.2, name: 'Silence', hand: 0.2, cam: u => ({ p: L([-1.8, 0.35, 7.8], [0.6, 0.48, 6.9], io(u)), l: L([0, 1.15, 0], [0, 1.25, 0], u), f: 44, r: 0 }) },
  { a: 56.7, name: 'The blade dies', hand: 0.3, cam: (u, t, c) => ({ p: add(c.kw, L([0.75, 0.05, 1.15], [0.68, 0.0, 1.0], u)), l: add(c.kw, [0.22, -0.25, 0]), f: 36, r: -0.06 }) },
  { a: 57.5, name: 'The armour dies', hand: 0.3, cam: (u, t, c) => ({ p: add(c.rh, L([-1.0, -0.22, 0.75], [-0.92, -0.18, 0.68], u)), l: add(c.rh, [0.02, -0.13, 0]), f: 32, r: 0.06 }) },
  { a: 58.3, name: 'Neither falls', cam: u => ({ p: L([0, 0.42, 7.9], [0, 0.55, 9.3], io(u)), l: L([0, 1.95, 0], [0, 2.3, 0], u), f: 46, r: 0 }) },
];
SHOTS.forEach((s, i) => { s.b = SHOTS[i + 1]?.a ?? 60.001; s.i = i; });
export const shotAt = t => { let i = SHOTS.length - 1; while (i > 0 && SHOTS[i].a > t) i--; return SHOTS[i]; };

// Impulse shakes: short, directional, decaying. Only on real impacts.
const SHAKE = [[15.14, 0.09, 7], [17.62, 0.03, 9], [18.12, 0.03, 9], [18.62, 0.045, 9], [19.08, 0.02, 9], [21.04, 0.13, 5], [23.69, 0.17, 5], [24.84, 0.10, 6], [25.74, 0.04, 6], [28.68, 0.05, 3], [30.56, 0.09, 6], [31.02, 0.07, 6], [31.36, 0.12, 4], [32.0, 0.09, 5], [35.0, 0.03, 1], [37.7, 0.07, 5], [38.95, 0.2, 8], [39.4, 0.2, 8], [39.8, 0.2, 8], [40.15, 0.25, 8], [40.42, 0.25, 8], [40.62, 0.4, 5], [41.14, 0.05, 9], [41.58, 0.06, 9], [42.0, 0.10, 6], [42.3, 0.1, 5], [47.64, 0.16, 5], [51.35, 1.1, 1.6]];
export const camera = (s, t, c, second) => {
  const u = clamp((t - s.a) / (s.b - s.a)), o = (second ? s.cam2 : s.cam)(u, t, c), h = (s.hand ?? 0.12) * 0.012, p = [...o.p], l = [...o.l]; let r = o.r || 0;
  const d = Math.hypot(p[0] - l[0], p[1] - l[1], p[2] - l[2]);
  for (let i = 0; i < 3; i++) { p[i] += noise1(t * 1.7, i + 1) * h * d; l[i] += noise1(t * 2.1, i + 5) * h * d * 0.8; }
  let k = 0; for (const [t0, a, f] of SHAKE) if (t >= t0 && t - t0 < 2.5) k += a * Math.exp(-(t - t0) * f);
  if (t > 47.9 && t < 50.6) k += 0.022; if (t > 45 && t < 46.6) k += 0.004;
  l[0] += noise1(t * 26, 11) * k; l[1] += noise1(t * 29, 12) * k * 1.2; p[1] += noise1(t * 23, 13) * k * 0.35; r += noise1(t * 21, 14) * k * 0.10; p[1] = Math.max(0.12, p[1]);
  return { p, l, f: o.f, r };
};
