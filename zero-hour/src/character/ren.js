// REN: heavier silhouette. Plate armour with recessed blue circuitry, one oversized pauldron,
// clawed gauntlets, half cape and long silver hair.
import * as THREE from 'three';
import { Builder, MAT, blend } from './builder.js';
import { buildHead, buildHands, hairCap, hairLock, rng } from './anatomy.js';
import { foot } from './kai.js';

const v = (x, y, z) => new THREE.Vector3(x, y, z);
const PLATE = '#2b3350', PLATE2 = '#3d4769', DARK = '#12141f', GLOW = '#39a8ff', EDGE = '#6b7aa6', SKIN = '#ecd6d2';

export const REN_LOOK = {
  skin: SKIN, skinShade: '#9a80a4', skinHi: '#fff6f2', sclera: '#eaf0fa', lash: '#1b1c30', brow: '#8f9bbd', crease: '#7b5f85', pupil: '#02122e',
  iris: ['#041a4a', '#0d55c4', '#2fb4ff', '#b8f3ff'], irisRim: '#031033', fibre: '#8fe2ff', tilt: 0.003, slit: true,
  fringe: [[-0.082, 0.112], [-0.066, 0.138], [-0.05, 0.134], [-0.038, 0.146], [-0.012, 0.149], [-0.004, 0.128], [0.004, 0.15], [0.034, 0.147], [0.046, 0.136], [0.064, 0.140], [0.082, 0.112]],
};

export function buildRen() {
  const b = new Builder(), R = rng(21);
  buildHead(b, SKIN);

  // ── Hair ── parted, long, swept back.
  const hair = { color: '#8d99c0', mat: MAT.hair, w: [['head', 1]] };
  hairCap(b, '#7c87ac');
  const L = o => hairLock(b, hair, { tip: '#7f97d6', ...o });
  [[-1.18, 0.21, 0.036, -0.52], [-0.78, 0.110, 0.032, -0.95], [-0.42, 0.075, 0.030, -0.75], [-0.12, 0.118, 0.024, 0.02], [0.14, 0.072, 0.030, 0.62], [0.5, 0.075, 0.032, 0.85], [0.82, 0.10, 0.030, 1.0], [1.18, 0.21, 0.036, 0.52]]
    .forEach(([az, len, w, dx]) => L({ az, el0: 0.25, el1: 0.98, dir: [dx, -0.95, 0.24 - Math.abs(dx) * 0.42], len, w, th: 0.011, off: 0.021, flex: 0.2, twist: dx * 0.6 }));
  for (const k of [1, -1]) [[1.25, 0.30, 0.036, 0.10], [1.5, 0.36, 0.040, -0.02], [1.8, 0.40, 0.042, -0.15]].forEach(([az, len, w, z]) => L({ az: k * az, el0: 0.35, el1: 1.42, dir: [k * 0.26, -1, z - 0.12], len, w, flex: 0.45, sway: 0.10, n: 11 }));
  for (let i = 0; i < 13; i++) { const t = i / 12 * 2 - 1, az = Math.PI + t * 1.5; L({ az, el0: 0.2, el1: 1.35, dir: [Math.sin(az) * 0.4, -0.75, Math.cos(az) * 0.55], len: 0.46 + R() * 0.14, w: 0.082, th: 0.02, droop: 0.2, flex: 0.85, sway: 0.12, n: 13 }); }
  for (let i = 0; i < 9; i++) { const t = i / 8 * 2 - 1, az = Math.PI + t * 1.25; L({ az, el0: 0.9, el1: 1.8, dir: [Math.sin(az) * 0.22, -0.95, Math.cos(az) * 0.35], len: 0.40 + R() * 0.12, w: 0.076, th: 0.018, flex: 0.75, sway: 0.12, n: 12 }); }
  for (let i = 0; i < 9; i++) { const az = -1.7 + i * 0.42; if (Math.abs(az) < 1.0) continue; L({ az, el0: 0.05, el1: 0.95, dir: [Math.sin(az) * 0.35, -0.75, Math.cos(az) * 0.2 - 0.6], len: 0.20 + R() * 0.08, w: 0.075, th: 0.02, droop: 0.5, flex: 0.25 }); }

  // ── Undersuit ──
  const suit = { color: DARK, mat: MAT.cloth, fold: 0.5, w: [['chest', 1]] };
  const arm = (w, color = PLATE) => ({ color, mat: MAT.armor, w });
  const glow = w => ({ color: GLOW, mat: MAT.glow, w });
  b.tube(suit, [
    { y: 1.485, rx: 0.060, rz: 0.056, cz: -0.012 }, { y: 1.462, rx: 0.12, rz: 0.075, cz: -0.012 }, { y: 1.43, rx: 0.175, rz: 0.092, cz: -0.01, n: 2.4 }, { y: 1.36, rx: 0.185, rz: 0.115, n: 2.5 }, { y: 1.26, rx: 0.165, rz: 0.112, n: 2.4, w: blend('chest', 'spine', 0.3) },
    { y: 1.17, rx: 0.142, rz: 0.100, n: 2.3, w: blend('chest', 'spine', 0.7) }, { y: 1.09, rx: 0.136, rz: 0.098, w: blend('spine', 'hips', 0.3) }, { y: 1.0, rx: 0.15, rz: 0.110, w: [['hips', 1]] }, { y: 0.92, rx: 0.158, rz: 0.118, w: [['hips', 1]] }, { y: 0.87, rx: 0.13, rz: 0.10, w: [['hips', 1]] },
  ], 26);
  // Breastplate: faceted, keeled centre.
  const chestP = [
    { y: 1.448, rx: 0.135, rz: 0.090, cz: -0.004, n: 2.3 }, { y: 1.425, rx: 0.182, rz: 0.108, cz: -0.004, n: 2.5 }, { y: 1.375, rx: 0.202, rz: 0.140, n: 2.6 }, { y: 1.32, rx: 0.199, rz: 0.150, n: 2.5 }, { y: 1.27, rx: 0.183, rz: 0.140, rb: 0.128, n: 2.3 }, { y: 1.235, rx: 0.166, rz: 0.124, rb: 0.118, n: 2.2 }, { y: 1.232, rx: 0.15, rz: 0.105, n: 2.2 },
  ];
  b.tube(arm([['chest', 1]]), chestP, 24);
  const plates = [
    { y: 1.232, rx: 0.163, rz: 0.122, n: 2.2, w: blend('chest', 'spine', 0.5) }, { y: 1.178, rx: 0.156, rz: 0.116, n: 2.2, w: blend('chest', 'spine', 0.7) }, { y: 1.175, rx: 0.149, rz: 0.110, n: 2.2, w: [['spine', 1]] }, { y: 1.12, rx: 0.151, rz: 0.113, n: 2.2, w: [['spine', 1]] }, { y: 1.117, rx: 0.145, rz: 0.107, n: 2.2, w: blend('spine', 'hips', 0.3) }, { y: 1.06, rx: 0.154, rz: 0.116, n: 2.2, w: blend('spine', 'hips', 0.6) }, { y: 1.055, rx: 0.14, rz: 0.1, w: blend('spine', 'hips', 0.6) },
  ];
  b.tube({ ...arm([['spine', 1]], '#222943') }, plates, 22);
  // Core and circuitry.
  const C = [['chest', 1]];
  b.ellipsoid(glow(C), [0, 1.352, 0.146], [0.021, 0.028, 0.014], 6, 4);
  for (const k of [1, -1]) {
    b.tubeLine(glow(C), chestP, [[k * 0.15, 1.358], [k * 0.42, 1.385], [k * 0.72, 1.372], [k * 1.15, 1.40]], 0.0062, 0.005, 5);
    b.tubeLine(glow(C), chestP, [[k * 0.13, 1.335], [k * 0.40, 1.30], [k * 0.62, 1.255]], 0.0055, 0.005, 5);
    b.tubeLine(glow(C), chestP, [[k * 0.62, 1.31], [k * 1.1, 1.325], [k * 1.55, 1.29]], 0.0045, 0.005, 5);
    b.tubeLine(glow(C), chestP, [[Math.PI - k * 0.12, 1.41], [Math.PI - k * 0.12, 1.33], [Math.PI - k * 0.5, 1.27]], 0.0065, 0.005, 5);
    b.tubeLine({ ...arm(C, EDGE) }, chestP, [[k * 0.02, 1.405], [k * 0.55, 1.42], [k * 1.0, 1.428]], 0.008, 0.004, 6);
    b.tubeLine(glow([['spine', 1]]), plates, [[k * 0.35, 1.215], [k * 0.22, 1.15], [k * 0.3, 1.07]], 0.0045, 0.004, 5);
  }
  b.tubeLine(glow(C), chestP, [[0, 1.325], [0, 1.24]], 0.006, 0.006, 6);
  // Gorget.
  b.shell(arm(blend('chest', 'neck', 0.35), PLATE2), (u, t) => { const a = 0.45 + t * (Math.PI * 2 - 0.9), r = 0.074 + u * 0.02; return v(Math.sin(a) * r * 1.15, 1.45 + u * (0.055 + 0.02 * Math.cos(a)), -0.012 + Math.cos(a) * r); }, 3, 20, 0.007);

  // Waist: faulds and belt.
  b.tube(arm([['hips', 1]], '#1d2238'), [{ y: 1.05, rx: 0.156, rz: 0.118, n: 2.2 }, { y: 1.02, rx: 0.166, rz: 0.127, n: 2.2 }, { y: 0.985, rx: 0.168, rz: 0.129, n: 2.2 }, { y: 0.983, rx: 0.15, rz: 0.112 }], 22);
  b.ellipsoid(glow([['hips', 1]]), [0, 1.017, 0.128], [0.016, 0.016, 0.009], 6, 4);
  for (const k of [1, -1]) for (const [a0, len, bone, wd] of [[0.62, 0.17, 'thigh', 0.36], [1.42, 0.215, 'thigh', 0.42], [2.25, 0.18, 'thigh', 0.38]]) {
    const s = k > 0 ? 'L' : 'R', w = [['hips', 0.55], [bone + s, 0.45]];
    const fn = (u, t) => { const a = k * a0 + (t - 0.5) * 2 * wd * (1 - 0.35 * u * u), r = 1 + u * 0.18; return v(Math.sin(a) * 0.170 * r, 1.005 - u * len * (1 - 0.28 * Math.abs(t - 0.5) * 2 * u), Math.cos(a) * 0.132 * r * 1.03); };
    b.shell(arm(w, PLATE), fn, 5, 5, 0.007);
    const P = [], N = []; for (let i = 0; i <= 8; i++) { const u = 0.12 + i / 8 * 0.72; P.push(fn(u, 0.5)); N.push(v(Math.sin(k * a0), 0.1, Math.cos(k * a0)).normalize()); } b.line(glow(w), P, N, 0.0055, 0.012, null, true);
  }

  // ── Arms ──
  for (const [s, k] of [['L', 1], ['R', -1]]) {
    const A = 'arm' + s, F = 'fore' + s, x = k * 0.182;
    b.tube({ ...suit, w: [[A, 1]] }, [
      { y: 1.455, rx: 0.03, rz: 0.035, cx: x }, { y: 1.415, rx: 0.060, rz: 0.062, cx: x }, { y: 1.33, rx: 0.057, rz: 0.061, cx: x }, { y: 1.24, rx: 0.050, rz: 0.054, cx: x }, { y: 1.17, rx: 0.044, rz: 0.048, cx: x, w: blend(A, F, 0.2) }, { y: 1.13, rx: 0.045, rz: 0.048, cx: x, w: blend(A, F, 0.5) }, { y: 1.08, rx: 0.045, rz: 0.049, cx: x, w: [[F, 1]] }, { y: 0.88, rx: 0.032, rz: 0.036, cx: x, w: [[F, 1]] },
    ], 14);
    const up = b.tube(arm([[A, 1]], '#262d47'), [{ y: 1.335, rx: 0.062, rz: 0.066, cx: x }, { y: 1.30, rx: 0.066, rz: 0.070, cx: x }, { y: 1.215, rx: 0.056, rz: 0.060, cx: x }, { y: 1.21, rx: 0.045, rz: 0.05, cx: x }], 12);
    b.tubeLine(glow([[A, 1]]), up, [[k * 1.57, 1.33], [k * 1.57, 1.22]], 0.006, 0.004, 4);
    // Gauntlet flares toward the elbow.
    const g = b.tube(arm([[F, 1]], PLATE2), [{ y: 1.105, rx: 0.050, rz: 0.054, cx: x }, { y: 1.10, rx: 0.069, rz: 0.076, cx: x }, { y: 1.04, rx: 0.063, rz: 0.069, cx: x }, { y: 0.95, rx: 0.050, rz: 0.055, cx: x }, { y: 0.885, rx: 0.045, rz: 0.051, cx: x }, { y: 0.88, rx: 0.034, rz: 0.04, cx: x }], 12);
    for (const [a, w] of [[1.57, 0.0065], [0.75, 0.0045], [2.4, 0.0045]]) b.tubeLine(glow([[F, 1]]), g, [[k * a, 1.092], [k * (a + (a > 1.57 ? -0.25 : a < 1.5 ? 0.25 : 0)), 1.0], [k * 1.57, 0.895]], w, 0.005, 5);
    // Elbow blade.
    b.shell(arm([[F, 1]], EDGE), (u, t) => v(x + k * (t - 0.5) * 0.02 * (1 - u), 1.07 + u * 0.115, -0.055 - Math.sin(u * 1.4) * 0.045 + (t - 0.5) * 0.0), 5, 2, 0.008);
    // Pauldrons: left one is oversized and layered, the silhouette's signature.
    const big = k > 0, n = big ? 3 : 2, W = [[A, 0.55], ['chest', 0.45]];
    for (let i = n - 1; i >= 0; i--) {
      const r0 = (big ? 0.108 : 0.082) + i * 0.006, h = (big ? 0.105 : 0.075), dy = i * (big ? 0.052 : 0.042);
      const fn = (u, t) => {
        const a = (t - 0.5) * (big ? 3.0 : 2.8), prof = Math.sin(0.25 + u * 1.35), flare = big ? 0.035 * Math.pow(u, 3) : 0.012 * u * u;
        return v(x - k * 0.022 + k * (Math.cos(a) * (r0 * prof + flare)), 1.50 + (big ? 0.022 : 0.0) - dy - u * u * h, Math.sin(a) * (r0 * prof * 0.98 + flare * 0.4));
      };
      b.shell(arm(W, i === 0 ? PLATE2 : PLATE), fn, 6, 12, 0.008, { flip: k < 0 });
      const P = [], N = []; for (let j = 0; j <= 14; j++) { const t = 0.08 + j / 14 * 0.84, a = (t - 0.5) * 3; P.push(fn(0.88, t)); N.push(v(k * Math.cos(a), 0.25, Math.sin(a)).normalize()); } b.line(glow(W), P, N, big ? 0.0065 : 0.005, 0.011);
    }
    if (big) for (let j = 0; j < 3; j++) { // horn-like spikes on the great pauldron
      const z = (j - 1) * 0.055, P = [v(x + 0.035, 1.515, z), v(x + 0.075, 1.555, z * 1.15), v(x + 0.10, 1.60 + (j === 1 ? 0.03 : 0), z * 1.35), v(x + 0.112, 1.645 + (j === 1 ? 0.045 : 0), z * 1.5)];
      b.lock({ color: EDGE, mat: MAT.armor, w: W }, P, 0.034, 0.013, v(x - 0.1, 1.45, z), { taper: t => 1 - t * 0.98 });
    }
  }
  buildHands(b, { color: '#30395a', mat: MAT.armor }, true);

  // ── Legs ──
  for (const [s, k] of [['L', 1], ['R', -1]]) {
    const T = 'thigh' + s, S = 'shin' + s, Fo = 'foot' + s, x = k * 0.095;
    b.tube({ ...suit, w: [[T, 1]] }, [
      { y: 0.965, rx: 0.062, rz: 0.075, cx: x, w: blend('hips', T, 0.4) }, { y: 0.90, rx: 0.082, rz: 0.094, cx: x, w: blend('hips', T, 0.75) }, { y: 0.78, rx: 0.080, rz: 0.090, cx: x }, { y: 0.64, rx: 0.066, rz: 0.074, cx: x }, { y: 0.55, rx: 0.056, rz: 0.062, cx: x, w: blend(T, S, 0.2) }, { y: 0.505, rx: 0.055, rz: 0.06, cx: x, w: blend(T, S, 0.5) }, { y: 0.45, rx: 0.053, rz: 0.058, cx: x, w: [[S, 1]] }, { y: 0.10, rx: 0.036, rz: 0.04, cx: x, w: [[S, 1]] },
    ], 16);
    const th = b.tube(arm([[T, 1]], '#262d47'), [{ y: 0.80, rx: 0.078, rz: 0.09, cx: x }, { y: 0.79, rx: 0.087, rz: 0.099, cx: x, n: 2.3 }, { y: 0.66, rx: 0.075, rz: 0.084, cx: x, n: 2.3 }, { y: 0.60, rx: 0.066, rz: 0.075, cx: x }, { y: 0.597, rx: 0.055, rz: 0.06, cx: x }], 14);
    b.tubeLine(glow([[T, 1]]), th, [[k * 0.9, 0.785], [k * 0.5, 0.70], [k * 0.75, 0.61]], 0.0055, 0.005, 5);
    // Knee cop.
    b.shell(arm([[T, 0.5], [S, 0.5]], PLATE2), (u, t) => { const a = (t - 0.5) * 2.4; return v(x + Math.sin(a) * 0.066, 0.578 - u * 0.135, 0.018 + Math.cos(a) * (0.05 + 0.03 * Math.sin(u * 3.14))); }, 4, 7, 0.008);
    const gr = b.tube(arm([[S, 1]], PLATE), [{ y: 0.462, rx: 0.052, rz: 0.058, cx: x }, { y: 0.458, rx: 0.069, rz: 0.082, cx: x, cz: -0.003 }, { y: 0.36, rx: 0.067, rz: 0.078, cx: x, cz: -0.008 }, { y: 0.24, rx: 0.053, rz: 0.061, cx: x, cz: -0.002 }, { y: 0.14, rx: 0.049, rz: 0.057, cx: x }, { y: 0.115, rx: 0.053, rz: 0.062, cx: x }, { y: 0.11, rx: 0.036, rz: 0.04, cx: x }], 12);
    b.tubeLine(glow([[S, 1]]), gr, [[0, 0.44], [k * 0.12, 0.33], [0, 0.22], [0, 0.13]], 0.0065, 0.005, 5);
    b.tubeLine(glow([[S, 1]]), gr, [[k * 1.0, 0.43], [k * 0.7, 0.32], [k * 0.35, 0.25]], 0.0045, 0.005, 5);
    foot(b, Fo, x, PLATE, '#0b0c14', 1.12, MAT.armor);
  }
  return b.build();
}
