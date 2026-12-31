// Parts common to both fighters: head sculpt, hands, neck.
import * as THREE from 'three';
import { MAT, blend } from './builder.js';
import { BODY } from './rig.js';
import { clamp, rng } from '../core/math.js';

const v = (x, y, z) => new THREE.Vector3(x, y, z);
export const CHIN = 1.523;                         // rest height of the chin
export const SKULL = v(0, CHIN + 0.142, -0.012);   // hair normals radiate from here

export const PROFILE = [ // y, half width, front z, back z (metres above chin)
  [0.243, 0.004, 0.0, 0.02], [0.238, 0.030, 0.026, 0.046], [0.226, 0.050, 0.050, 0.072], [0.205, 0.066, 0.069, 0.092],
  [0.18, 0.0745, 0.0795, 0.105], [0.155, 0.078, 0.0835, 0.111], [0.13, 0.0785, 0.0845, 0.109], [0.112, 0.0778, 0.0835, 0.102],
  [0.095, 0.0762, 0.0815, 0.093], [0.08, 0.0740, 0.0815, 0.082], [0.065, 0.0705, 0.0820, 0.068], [0.05, 0.0655, 0.0818, 0.052],
  [0.036, 0.0575, 0.0820, 0.036], [0.024, 0.0465, 0.0805, 0.018], [0.013, 0.0325, 0.0790, -0.002], [0.005, 0.0195, 0.0755, -0.022], [0.0, 0.009, 0.068, -0.040],
];
/** o: jaw/cheek/neck/nose scale the sculpt, brow adds a heavier ridge. */
export function buildHead(b, skin, { jaw = 1, cheek = 1, neck = 1, nose = 1, brow = 0, ear = 1 } = {}) {
  const seg = 40, pts = [], faces = [];
  PROFILE.forEach(([y, w0, f, bk]) => {
    const lo = clamp((0.085 - y) / 0.06), mid = Math.exp(-((y - 0.085) ** 2) / 0.0012), w = w0 * (1 + (jaw - 1) * lo) * (1 + (cheek - 1) * mid);
    for (let j = 0; j < seg; j++) {
      const a = (j / seg) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), n = ca > 0 ? 2.25 : 2;
      const x = Math.sign(sa) * Math.pow(Math.abs(sa), 2 / n) * w;
      let z = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / n);
      z = 0.0 + (z > 0 ? z * f : z * bk);
      if (ca > 0) {
        const nx = Math.exp(-(x * x) / 0.00005), ny = Math.exp(-((y - 0.0605) ** 2) / 0.00009) + 0.4 * Math.exp(-((y - 0.08) ** 2) / 0.0003);
        z += nx * ny * 0.0125 * nose; if (brow) z += Math.exp(-((y - 0.118) ** 2) / 0.00012 - x * x / 0.004) * brow;                                                            // nose
        z -= Math.exp(-((Math.abs(x) - 0.036) ** 2) / 0.00022 - ((y - 0.096) ** 2) / 0.00016) * 0.004;  // eye sockets
        z += Math.exp(-(x * x) / 0.00025 - ((y - 0.031) ** 2) / 0.00009) * 0.003;         // lips
      }
      pts.push(v(x, CHIN + y, z));
    }
  });
  const R = PROFILE.length;
  for (let i = 0; i < R - 1; i++) for (let j = 0; j < seg; j++) { const a = i * seg + j, c = i * seg + (j + 1) % seg; faces.push([a, a + seg, c], [c, a + seg, c + seg]); }
  b.patch(pts, faces, { color: skin, mat: MAT.face, w: [['head', 1]] });
  for (const k of [1, -1]) b.ellipsoid({ color: skin, mat: MAT.skin, w: [['head', 1]] }, [k * 0.0805, CHIN + 0.082, -0.012], [0.009 * ear, 0.027 * ear, 0.016 * ear], 10, 6);
  b.tube({ color: skin, mat: MAT.skin, w: [['neck', 1]] }, [
    { y: CHIN + 0.055, rx: 0.045 * neck, rz: 0.044 * neck, cz: -0.022, w: [['head', 1]] }, { y: CHIN + 0.012, rx: 0.044 * neck, rz: 0.043 * neck, cz: -0.018, w: blend('head', 'neck', 0.5) },
    { y: CHIN - 0.04, rx: 0.047 * neck, rz: 0.044 * neck, cz: -0.012 }, { y: CHIN - 0.09, rx: 0.066 * neck, rz: 0.05 * neck, cz: -0.01, w: [['chest', 1]] },
  ], 14);
}

/** Skull-hugging cap so scalp never shows between the locks. */
export function hairCap(b, color, grow = 0.010) {
  const pts = [], faces = [], seg = 28, rows = 9, c = SKULL;
  for (let i = 0; i <= rows; i++) for (let j = 0; j < seg; j++) {
    const a = (j / seg) * Math.PI * 2, front = Math.max(0, Math.cos(a)), side = Math.abs(Math.sin(a));
    const maxF = 2.35 - front * 1.15 - side * 0.35, f = (i / rows) * maxF;
    pts.push(v(Math.sin(f) * Math.sin(a) * (0.079 + grow), c.y + Math.cos(f) * (0.101 + grow * 1.2), c.z + Math.sin(f) * Math.cos(a) * (0.098 + grow) + (Math.cos(a) < 0 ? 0.002 : 0)));
  }
  for (let i = 0; i < rows; i++) for (let j = 0; j < seg; j++) { const a = i * seg + j, d = i * seg + (j + 1) % seg; faces.push([a, a + seg, d], [d, a + seg, d + seg]); }
  b.patch(pts, faces, { color, mat: MAT.hair, w: [['head', 1]] });
}

/** Point on the inflated skull: az 0 = front (+ = character's left), el = angle from the crown. */
export const scalp = (az, el, off = 0.012) => v(
  Math.sin(el) * Math.sin(az) * (0.079 + off), SKULL.y + Math.cos(el) * (0.101 + off * 1.2), SKULL.z + Math.sin(el) * Math.cos(az) * (0.098 + off));

/**
 * One hair lock: hugs the scalp from el0 to el1, then leaves along `dir` with `droop`.
 */
export function hairLock(b, st, { az, el0, el1, dir, len, w, th = 0.012, droop = 0, off = 0.013, flex = 0.5, sway = 0, tip, n = 9, daz = 0, twist = 0 }) {
  const spine = [], hug = 4;
  for (let i = 0; i <= hug; i++) { const t = i / hug; spine.push(scalp(az + daz * t, el0 + (el1 - el0) * t, off + 0.006 * Math.sin(t * Math.PI))); }
  // The free part is one Bezier curve: smooth like a single brush stroke.
  const P0 = spine[hug].clone(), T = P0.clone().sub(spine[hug - 1]).normalize(), d = v(...dir).normalize();
  const P3 = P0.clone().addScaledVector(T, len * 0.28).addScaledVector(d, len * 0.78); P3.y -= droop * len * 0.3;
  const P1 = P0.clone().addScaledVector(T, len * 0.38), P2 = P3.clone().addScaledVector(d, -len * 0.34); P2.y += droop * len * 0.12;
  P2.x += Math.sin(az * 5) * sway * len; P1.x -= Math.sin(az * 5) * sway * len * 0.6;
  for (let i = 1; i <= n; i++) { const t = i / n, q = 1 - t; spine.push(v(0, 0, 0).addScaledVector(P0, q * q * q).addScaledVector(P1, 3 * q * q * t).addScaledVector(P2, 3 * q * t * t).addScaledVector(P3, t * t * t)); }
  b.lock(st, spine, w, th, SKULL, { flex, tip, twist });
}

/** `size` thickens the hands, `body` places them on the wrists of a custom build. */
export function buildHands(b, st, claw, { body = BODY, size = 1 } = {}) {
  const D = body.D, z1 = size;
  for (const [s, k] of [['L', 1], ['R', -1]]) {
    const x = k * D.shX, y = D.shY - D.uArm - D.fArm, P = (dx, dy, dz) => v(x + dx * k * z1, y + dy * z1, dz * z1);
    // Fist: grip axis runs along z.
    const F = { ...st, w: [['fist' + s, 1]] };
    b.ellipsoid(F, [x + k * 0.006, y - 0.05 * z1, 0.002], [0.021 * z1, 0.046 * z1, 0.040 * z1], 10, 7);
    for (let i = 0; i < 4; i++) { const z = 0.031 - i * 0.0205; b.finger(F, [P(0.014, -0.070, z), P(0.006, -0.097, z), P(-0.018, -0.103, z), P(-0.030, -0.085, z), P(-0.024, -0.068, z)], 0.0112 * z1); }
    b.finger(F, [P(0.0, -0.022, 0.034), P(-0.016, -0.052, 0.045), P(-0.030, -0.078, 0.032), P(-0.034, -0.090, 0.014)], 0.0118 * z1);
    // Open hand with spread fingers.
    const O = { ...st, w: [['open' + s, 1]] };
    b.ellipsoid(O, [x, y - 0.048 * z1, 0], [0.015 * z1, 0.049 * z1, 0.038 * z1], 10, 7);
    for (let i = 0; i < 4; i++) { const z = 0.029 - i * 0.0195, sp = (1.5 - i) * 0.0135, L = [0.076, 0.086, 0.079, 0.06][i]; b.finger(O, [P(0, -0.082, z), P(-0.002, -0.082 - L * 0.42, z + sp * 0.6), P(-0.009, -0.082 - L * 0.78, z + sp), P(-0.02, -0.082 - L * (claw ? 1.12 : 1), z + sp * 1.1)], 0.0102 * z1); }
    b.finger(O, [P(0, -0.028, 0.030), P(-0.008, -0.052, 0.056), P(-0.017, -0.078, 0.069), P(-0.022, -0.098, 0.072)], 0.0112 * z1);
  }
}
export { rng };
