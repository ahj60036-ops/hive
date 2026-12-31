// Camera plan of the opening. Every shot is a function of time that returns eye, target, lens and optional roll.
import { CUT, STOP, SX, NX, PZ, clamp, smooth, travelled, WALK } from './timeline.js';
import { noise1, lerp, EASE } from '../../../zero-hour/src/core/math.js';
import { CLOCK } from '../world/station.js';
const mix = (a, b, k) => a.map((x, i) => lerp(x, b[i], k)), u = (t, a, b) => clamp((t - a) / (b - a));
const sz = t => WALK.sahab.reduce((z, w) => (t >= w.take ? w.z + travelled(w, t) : z), -9.6), nz = t => WALK.nimr.reduce((z, w) => (t >= w.take ? w.z + travelled(w, t) : z), -13.4);
export const SHOTS = [
  { id: 'water', t: CUT.water, cam: (t, k) => ({ eye: [-4.9 + 0.10 * k, 0.62 - 0.05 * k, -20.55 - 0.15 * k], at: [-4.35 + 0.1 * k, -0.02, -23.2], fov: 38 }) },
  { id: 'hall', t: CUT.hall, cam: (t, k) => { const e = EASE.io(k); return { eye: [0, lerp(1.1, 3.0, e), lerp(23.5, 18.2, e)], at: [0, lerp(4.9, 5.0, e), -30], fov: 50 }; } },
  { id: 'clock', t: CUT.clock, cam: (t, k) => ({ eye: [2.6 - 0.5 * k, 7.6, -34 - 1.6 * k], at: [CLOCK[0] - 0.25, CLOCK[1] - 0.2, CLOCK[2]], fov: 22 }) },
  { id: 'boots', t: CUT.boots, cam: t => { const z = sz(t); return { eye: [-4.05, 0.26, z + 0.75], at: [-6.35, 0.36, z + 0.12], fov: 32 }; } },
  { id: 'front', t: CUT.front, cam: (t, k) => { const z = sz(t), e = EASE.io(k); return { eye: [lerp(-5.35, -5.75, e), lerp(1.05, 1.42, e), z + lerp(5.4, 3.0, e)], at: [lerp(-6.05, -6.16, e), lerp(1.05, 1.30, e), z], fov: 34 }; } },
  { id: 'face', t: CUT.face, cam: (t, k) => ({ eye: [-5.62 + 0.03 * k, 1.60, -1.34 - 0.10 * k], at: [-6.15, 1.585, -2.36], fov: 27 }) },
  { id: 'train', t: CUT.train, cam: t => { const z = nz(t); return { eye: [-3.25, 1.50, z + 0.75], at: [3.4, 1.63, z + 0.05], fov: 31 }; } },
  { id: 'bell', t: CUT.bell, cam: (t, k) => { const e = smooth(29.0, 30.3, t); return { eye: mix([5.95, 0.80, 0.75], [4.62, 1.32, 0.98], e), at: mix([5.60, 0.90, -0.45], [5.31, 1.66, -0.48], e), fov: lerp(36, 30, e) }; } },
  { id: 'wide', t: CUT.wide, cam: (t, k) => { const e = EASE.io(k); return { eye: [0, lerp(1.25, 1.10, e), PZ + lerp(8.6, 7.0, e)], at: [0, lerp(1.95, 1.75, e), PZ], fov: 44 }; } },
  { id: 'laugh', t: CUT.laugh, cam: (t, k) => { const e = smooth(36.6, 37.6, t); return { eye: mix([NX - 1.55, 1.50, PZ + 1.15], [NX - 2.9, 1.0, PZ + 1.9], e), at: mix([NX - 0.02, 1.66, PZ], [NX, 1.38, PZ - 0.05], e), fov: lerp(30, 36, e), shake: 0.5 * (1 - e) }; } },
  { id: 'ting', t: CUT.ting, cam: (t, k) => ({ eye: [SX + 1.30 + 0.05 * k, 1.56, PZ + 1.02 - 0.08 * k], at: [SX + 0.24, 1.47, PZ - 0.01], fov: 33 }) },
  { id: 'still', t: CUT.still, cam: (t, k) => { const e = EASE.io(k); return { eye: mix([SX - 1.7, 1.45, PZ + 3.3], [-2.2, 1.75, PZ + 7.4], e), at: mix([SX + 1.6, 1.35, PZ - 0.6], [0.35, 1.55, PZ - 0.4], e), fov: lerp(40, 44, e) }; } },
  { id: 'eye', t: CUT.eye, cam: (t, k) => ({ eye: [NX - 0.90, 1.70, PZ + 0.78], at: [NX - 0.02 + 0.03 * k, 1.745, PZ + 0.03], fov: 19 - 5 * EASE.io(k) }) },
  { id: 'title', t: CUT.title, cam: () => ({ eye: [0, 40, 0], at: [0, 50, -1], fov: 30 }) },
];
export const shotAt = t => { let i = SHOTS.length - 1; while (i > 0 && SHOTS[i].t > t) i--; return i; };
export function camera(t, cam) {
  const i = shotAt(t), s = SHOTS[i], end = SHOTS[i + 1]?.t ?? 60, c = s.cam(t, u(t, s.t, end)), h = 0.006 * (1 + (c.shake || 0) * 3), q = t * (0.55 + (c.shake || 0) * 6);
  cam.position.set(c.eye[0] + noise1(q, 1) * h, c.eye[1] + noise1(q, 2) * h, c.eye[2] + noise1(q, 3) * h * 0.6); cam.up.set(0, 1, 0); cam.lookAt(c.at[0] + noise1(q, 4) * h * 0.7, c.at[1] + noise1(q, 5) * h * 0.7, c.at[2]); cam.fov = c.fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(true); return { i, s };
}
export { STOP };
