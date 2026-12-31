// KAI: slim swordsman. Long split coat, raised collar, narrow crimson trims, messy black hair.
import * as THREE from 'three';
import { Builder, MAT, blend, tubePoint } from './builder.js';
import { buildHead, buildHands, hairCap, hairLock, CHIN, rng } from './anatomy.js';

const v = (x, y, z) => new THREE.Vector3(x, y, z);
const INK = '#0e0f1a', COAT = '#1a1b2b', COAT2 = '#24263a', RED = '#c3122f', DARKRED = '#5d0c1e', PANTS = '#15161f', BOOT = '#1e1a22', STEEL = '#565c74', SKIN = '#f3d3c4';

export const KAI_LOOK = {
  skin: SKIN, skinShade: '#b87d86', skinHi: '#fff1e6', sclera: '#eef0f7', lash: '#0b0a12', brow: '#100f18', crease: '#8a4a55', pupil: '#1c0207',
  iris: ['#3c0210', '#a20d25', '#ff3a3f', '#ff9a7a'], irisRim: '#2a0009', fibre: '#ff7a66', tilt: 0.001, slit: false,
  fringe: [[-0.07, 0.112], [-0.056, 0.098], [-0.045, 0.116], [-0.03, 0.104], [-0.018, 0.118], [-0.004, 0.092], [0.008, 0.115], [0.024, 0.108], [0.036, 0.119], [0.05, 0.1], [0.064, 0.114]],
};

export function buildKai() {
  const b = new Builder();
  buildHead(b, SKIN);

  // ── Hair ──
  const hair = { color: '#191a29', mat: MAT.hair, w: [['head', 1]] }, R = rng(7);
  hairCap(b, '#0d0d16');
  const L = o => hairLock(b, hair, { tip: '#2a1020', ...o });
  // Fringe: broken into uneven spikes, one long lock falling between the eyes.
  [[-1.02, 0.115, 0.036, -0.35], [-0.72, 0.088, 0.034, -0.22], [-0.44, 0.092, 0.034, -0.05], [-0.17, 0.112, 0.036, 0.1], [0.1, 0.082, 0.032, -0.16], [0.36, 0.09, 0.034, 0.22], [0.66, 0.098, 0.036, 0.2], [0.98, 0.12, 0.036, 0.42]]
    .forEach(([az, len, w, dx]) => L({ az: az * 0.95, el0: 0.35, el1: 1.12, dir: [dx + az * 0.12, -1, 0.34], len, w, th: 0.011, off: 0.020, flex: 0.12, twist: dx }));
  // Side locks framing the jaw.
  for (const k of [1, -1]) [[1.28, 0.150, 0.034, 0.12], [1.55, 0.135, 0.038, 0.02], [1.85, 0.125, 0.04, -0.2]].forEach(([az, len, w, z]) => L({ az: k * az, el0: 0.5, el1: 1.42, dir: [k * 0.28, -1, z], len, w, flex: 0.2 }));
  // Crown and back: chunky overlapping spikes that kick up and away from the face.
  for (let i = 0; i < 11; i++) { const t = i / 10 * 2 - 1, az = Math.PI + t * 1.8; L({ az, el0: 0.2, el1: 1.1 + R() * 0.12, dir: [Math.sin(az) * 0.8, -0.25 - R() * 0.4, Math.cos(az) * 0.9], len: 0.115 + R() * 0.05, w: 0.092, th: 0.024, flex: 0.2 }); }
  for (let i = 0; i < 11; i++) { const t = i / 10 * 2 - 1, az = Math.PI + t * 1.5; L({ az, el0: 0.9, el1: 1.7 + R() * 0.2, dir: [Math.sin(az) * 0.45, -0.85, Math.cos(az) * 0.65], len: 0.11 + R() * 0.05, w: 0.080, th: 0.02, flex: 0.25 }); }
  [[-1.45, 0.10, 0.9], [-1.0, 0.09, 0.8], [1.05, 0.085, 0.8], [1.5, 0.10, 0.9], [2.0, 0.11, 0.8], [2.6, 0.12, 0.7], [3.14, 0.12, 0.6], [-2.6, 0.115, 0.7], [-2.0, 0.12, 0.8]]
    .forEach(([az, len, el]) => L({ az, el0: 0.03, el1: el, dir: [Math.sin(az) * 0.95, -0.12, Math.cos(az) * 0.8 - 0.25], len, w: 0.098, th: 0.022, droop: 0.2, flex: 0.18, off: 0.015 }));
  // Two loose strands at the parting break the symmetry.
  L({ az: 0.35, el0: 0.03, el1: 0.35, dir: [0.75, 0.35, -0.2], len: 0.075, w: 0.03, th: 0.008, droop: 0.9, flex: 0.3 });
  L({ az: -0.5, el0: 0.03, el1: 0.35, dir: [-0.8, 0.25, 0.1], len: 0.06, w: 0.026, th: 0.008, droop: 0.9, flex: 0.3 });

  // ── Torso ──
  const cloth = { color: COAT, mat: MAT.cloth, fold: 1, w: [['chest', 1]] };
  const torso = b.tube(cloth, [
    { y: 1.478, rx: 0.070, rz: 0.058, cz: -0.012 }, { y: 1.462, rx: 0.115, rz: 0.070, cz: -0.012, n: 2.2 }, { y: 1.435, rx: 0.168, rz: 0.088, cz: -0.010, n: 2.4 },
    { y: 1.39, rx: 0.186, rz: 0.108, cz: -0.004, n: 2.5 }, { y: 1.33, rx: 0.178, rz: 0.121, cz: 0.0, n: 2.5 }, { y: 1.26, rx: 0.158, rz: 0.113, n: 2.4, w: blend('chest', 'spine', 0.25) },
    { y: 1.19, rx: 0.139, rz: 0.100, n: 2.3, w: blend('chest', 'spine', 0.6) }, { y: 1.12, rx: 0.129, rz: 0.095, n: 2.2, w: [['spine', 1]] },
    { y: 1.05, rx: 0.133, rz: 0.099, n: 2.2, w: blend('spine', 'hips', 0.5) }, { y: 0.98, rx: 0.148, rz: 0.110, n: 2.2, w: [['hips', 1]] }, { y: 0.91, rx: 0.156, rz: 0.118, n: 2.2, w: [['hips', 1]] }, { y: 0.87, rx: 0.13, rz: 0.10, w: [['hips', 1]] },
  ], 28);
  // Open coat front: dark undershirt inset + crimson lapel edges.
  const trim = { color: RED, mat: MAT.glow, w: [['chest', 1]] }, seam = { color: '#07070d', mat: MAT.cloth, w: [['chest', 1]] };
  for (const k of [1, -1]) {
    b.tubeLine({ ...cloth, color: COAT2, fold: 0 }, torso, [[k * 0.62, 1.455], [k * 0.34, 1.33], [k * 0.13, 1.17], [k * 0.10, 0.93]], 0.030, 0.006, 8);
    b.tubeLine(trim, torso, [[k * 0.50, 1.452], [k * 0.225, 1.33], [k * 0.045, 1.17], [k * 0.03, 0.93]], 0.0055, 0.008, 8);
    b.tubeLine(seam, torso, [[k * 1.5, 1.40], [k * 1.15, 1.25], [k * 1.2, 1.06]], 0.004, 0.003, 6);
  }
  // High collar, flared and open at the throat.
  const collar = (rad, h, th, col, m) => b.shell({ color: col, mat: MAT.cloth, w: blend('chest', 'neck', 0.5) }, (u, t) => {
    const a = 0.62 + t * (Math.PI * 2 - 1.24), f = Math.cos(a);
    const r = rad + u * 0.026, top = h * (0.82 + 0.3 * Math.max(0, f));
    return v(Math.sin(a) * r * 1.12, 1.452 + u * top - (1 - Math.abs(f)) * 0.006, -0.014 + Math.cos(a) * r * 0.98);
  }, 4, 22, th, m);
  collar(0.068, 0.098, 0.006, COAT2);
  for (const k of [1, -1]) { const P = [], N = []; for (let i = 0; i <= 10; i++) { const u = i / 10, a = k * 0.62, r = 0.068 + u * 0.026 + 0.004; P.push(v(Math.sin(a) * r * 1.12, 1.452 + u * 0.098 * 1.06, -0.014 + Math.cos(a) * r * 0.98)); N.push(v(Math.sin(a), 0, Math.cos(a))); } b.line({ ...trim, w: blend('chest', 'neck', 0.5) }, P, N, 0.006, 0.004); }

  // Belts, buckle, diagonal strap.
  const belt = (y, r, h, col) => b.tube({ color: col, mat: MAT.leather, w: [['hips', 1]] }, [{ y: y + h, rx: r, rz: r * 0.76, n: 2.2 }, { y: y + h * 0.5, rx: r + 0.006, rz: r * 0.76 + 0.006, n: 2.2 }, { y: y, rx: r + 0.003, rz: r * 0.76 + 0.003, n: 2.2 }], 26);
  belt(1.005, 0.146, 0.034, '#2b2027'); belt(0.965, 0.157, 0.02, DARKRED);
  b.shell({ color: STEEL, mat: MAT.armor, w: [['hips', 1]] }, (u, t) => v((t - 0.5) * 0.05, 1.045 - u * 0.045, 0.122), 1, 1, 0.006, { flip: true });
  b.tubeLine({ color: '#2b2027', mat: MAT.leather, w: [['chest', 1]] }, torso, [[1.05, 1.43], [0.55, 1.33], [0.0, 1.2], [-0.8, 1.06]], 0.028, 0.012, 7);

  // ── Arms ──
  for (const [s, k] of [['L', 1], ['R', -1]]) {
    const A = 'arm' + s, F = 'fore' + s, x = k * 0.175;
    const slv = b.tube({ ...cloth, w: [[A, 1]] }, [
      { y: 1.462, rx: 0.026, rz: 0.03, cx: x - k * 0.012 }, { y: 1.448, rx: 0.05, rz: 0.054, cx: x - k * 0.006 }, { y: 1.415, rx: 0.0615, rz: 0.0655, cx: x }, { y: 1.36, rx: 0.0565, rz: 0.062, cx: x }, { y: 1.28, rx: 0.049, rz: 0.054, cx: x },
      { y: 1.18, rx: 0.047, rz: 0.05, cx: x, w: blend(A, F, 0.18) }, { y: 1.13, rx: 0.050, rz: 0.053, cx: x, w: blend(A, F, 0.5) }, { y: 1.08, rx: 0.046, rz: 0.05, cx: x, w: blend(A, F, 0.85) },
      { y: 1.02, rx: 0.048, rz: 0.053, cx: x, w: [[F, 1]] }, { y: 0.96, rx: 0.053, rz: 0.06, cx: x, w: [[F, 1]] }, { y: 0.915, rx: 0.058, rz: 0.067, cx: x, w: [[F, 1]] }, { y: 0.913, rx: 0.045, rz: 0.054, cx: x, w: [[F, 1]] },
    ], 16);
    for (const y of [0.925]) b.tubeLine({ ...trim, w: [[F, 1]] }, slv, Array.from({ length: 13 }, (_, i) => [i / 12 * Math.PI * 2, y]), 0.0065, 0.003, 2);
    b.tubeLine({ ...trim, w: [[A, 1]] }, slv, [[k * 1.57, 1.44], [k * 1.57, 1.17]], 0.005, 0.003, 10);
    // Glove cuff.
    b.tube({ color: '#17131b', mat: MAT.leather, w: [[F, 1]] }, [{ y: 0.935, rx: 0.034, rz: 0.036, cx: x }, { y: 0.895, rx: 0.029, rz: 0.032, cx: x }, { y: 0.865, rx: 0.026, rz: 0.033, cx: x }], 12);
    // Shoulder guard, small and asymmetrical.
    if (k < 0) for (let i = 0; i < 2; i++) b.shell({ color: i ? '#262a3d' : '#343a52', mat: MAT.armor, w: [[A, 0.7], ['chest', 0.3]] }, (u, t) => {
      const a = (t - 0.5) * 2.5, r = 0.071 + i * 0.004 + u * 0.012; return v(x + k * (Math.cos(a) * r * (0.35 + 0.65 * Math.sin(0.35 + u * 1.25))), 1.487 - i * 0.042 - u * 0.062, Math.sin(a) * r);
    }, 4, 10, 0.006, { flip: false });
  }
  buildHands(b, { color: '#1d1922', mat: MAT.leather });

  // ── Legs ──
  for (const [s, k] of [['L', 1], ['R', -1]]) {
    const T = 'thigh' + s, S = 'shin' + s, Fo = 'foot' + s, x = k * 0.092;
    const leg = b.tube({ color: PANTS, mat: MAT.cloth, fold: 0.9, w: [[T, 1]] }, [
      { y: 0.965, rx: 0.062, rz: 0.075, cx: x, w: blend('hips', T, 0.4) }, { y: 0.90, rx: 0.078, rz: 0.092, cx: x, w: blend('hips', T, 0.75) }, { y: 0.80, rx: 0.076, rz: 0.088, cx: x }, { y: 0.68, rx: 0.066, rz: 0.076, cx: x }, { y: 0.57, rx: 0.056, rz: 0.063, cx: x, w: blend(T, S, 0.12) },
      { y: 0.505, rx: 0.055, rz: 0.061, cx: x, cz: 0.004, w: blend(T, S, 0.5) }, { y: 0.44, rx: 0.054, rz: 0.058, cx: x, w: blend(T, S, 0.9) }, { y: 0.36, rx: 0.056, rz: 0.062, cx: x, cz: -0.008, w: [[S, 1]] }, { y: 0.30, rx: 0.050, rz: 0.055, cx: x, w: [[S, 1]] },
    ], 18);
    const boot = b.tube({ color: BOOT, mat: MAT.leather, fold: 0.3, w: [[S, 1]] }, [
      { y: 0.405, rx: 0.058, rz: 0.068, cx: x, cz: -0.006 }, { y: 0.395, rx: 0.061, rz: 0.070, cx: x, cz: -0.006 }, { y: 0.32, rx: 0.053, rz: 0.062, cx: x, cz: -0.008 }, { y: 0.22, rx: 0.043, rz: 0.048, cx: x, cz: -0.004 }, { y: 0.13, rx: 0.040, rz: 0.044, cx: x, w: blend(S, Fo, 0.3) }, { y: 0.075, rx: 0.040, rz: 0.05, cx: x, cz: 0.0, w: [[Fo, 1]] },
    ], 16);
    foot(b, Fo, x, BOOT, '#0b0a0f', 1);
    for (const y of [0.33, 0.25, 0.17]) b.tubeLine({ color: '#3a2c34', mat: MAT.leather, w: [[S, 1]] }, boot, Array.from({ length: 13 }, (_, i) => [i / 12 * Math.PI * 2, y]), 0.013, 0.004, 2);
    b.tubeLine({ ...trim, w: [[S, 1]] }, boot, Array.from({ length: 13 }, (_, i) => [i / 12 * Math.PI * 2, 0.397]), 0.006, 0.004, 2);
    if (k > 0) for (const y of [0.76, 0.72]) b.tubeLine({ color: '#33262e', mat: MAT.leather, w: [[T, 1]] }, leg, Array.from({ length: 13 }, (_, i) => [i / 12 * Math.PI * 2, y]), 0.015, 0.005, 2);
  }
  return b.build();
}

export function foot(b, bone, x, col, sole, k = 1, mat = MAT.leather) {
  const st = { color: col, mat, w: [[bone, 1]] }, pts = [], faces = [], seg = 14;
  // Loft along z: heel -> toe.
  const S = [[-0.062, 0.028, 0.060, 0.02], [-0.05, 0.036, 0.085, 0.0], [-0.01, 0.040, 0.105, 0.0], [0.045, 0.041, 0.085, 0.0], [0.10, 0.045, 0.058, 0.0], [0.145, 0.040, 0.046, 0.0], [0.178, 0.024, 0.032, 0.004]];
  S.forEach(([z, w, h, lo]) => { for (let j = 0; j < seg; j++) { const a = j / seg * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); pts.push(v(x + Math.sign(s) * Math.abs(s) ** 0.7 * w * k, lo + (h - lo) * (0.5 + 0.5 * Math.sign(c) * Math.abs(c) ** 0.7), z)); } });
  for (let i = 0; i < S.length - 1; i++) for (let j = 0; j < seg; j++) { const a = i * seg + j, c = i * seg + (j + 1) % seg; faces.push([a, a + seg, c], [c, a + seg, c + seg]); }
  const e0 = pts.length; pts.push(v(x, 0.04, -0.066), v(x, 0.02, 0.182));
  for (let j = 0; j < seg; j++) { faces.push([e0, j, (j + 1) % seg]); const q = (S.length - 1) * seg; faces.push([e0 + 1, q + (j + 1) % seg, q + j]); }
  b.patch(pts, faces, st, null, null, p => (p.y < 0.016 ? sole : col));
}

/** Hilt mesh lives on the fist bone; the energy blade is an effect. */
export function buildHilt() {
  const g = new THREE.Group();
  return g;
}
