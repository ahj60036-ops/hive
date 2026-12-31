// SAHAB: tall, still, vertical. Torn copper coat, waist-long braid, a tuning-fork blade that silences whatever it points at.
import * as THREE from 'three';
import { Builder, MAT, blend } from '../../../zero-hour/src/character/builder.js';
import { buildHead, buildHands, hairCap, hairLock, scalp, SKULL, CHIN, rng } from '../../../zero-hour/src/character/anatomy.js';
import { makeBody } from '../../../zero-hour/src/character/rig.js';
import { Face } from '../../../zero-hour/src/character/face.js';
import { foot } from '../../../zero-hour/src/character/kai.js';

const v = (x, y, z) => new THREE.Vector3(x, y, z);
export const SAHAB_BODY = makeBody({ shX: 0.146, shY: 1.418, hipY: 1.0, hipJ: 0.965, thigh: 0.445, shin: 0.435, spineY: 1.09, hipX: 0.080, uArm: 0.278, fArm: 0.250, head: 1.10 });
export const COPPER = '#7d4a34', COPPER2 = '#5a3228', INNER = '#33222f', INKY = '#1f2438', GOLD = '#f3cf7a', SKIN = '#e2a987';
const BOOT = '#2a2029', LEATHER = '#4a2c26';

export const SAHAB_LOOK = {
  skin: SKIN, skinShade: '#a8646a', skinHi: '#ffe6cf', sclera: '#f3efe9', lash: '#0d0a12', brow: '#17121b', crease: '#7d3f45', pupil: '#2a1403',
  iris: ['#5b3406', '#b87a1c', '#f1c457', '#fff0b4'], irisRim: '#2b1605', fibre: '#ffe9a0', tilt: 0.0036, slit: false, lip: '#a8474c', lipHi: '#d98078',
  fringe: [[-0.080, 0.120], [-0.066, 0.108], [-0.058, 0.128], [-0.044, 0.139], [-0.020, 0.147], [0.0, 0.151], [0.016, 0.146], [0.042, 0.136], [0.055, 0.112], [0.064, 0.13], [0.080, 0.118]],
};

/** Longer lashes, slimmer brow, tinted lips. */
export class SahabFace extends Face {
  shade(g) {
    const L = this.look; g.fillStyle = L.skinShade; g.globalAlpha = 0.8; // soft shadow under the hairline only
    g.beginPath(); g.moveTo(-0.09, 0.23); g.lineTo(-0.09, 0.09); g.quadraticCurveTo(-0.073, 0.115, -0.066, 0.146); g.quadraticCurveTo(-0.042, 0.178, -0.004, 0.186); g.lineTo(0.004, 0.186); g.quadraticCurveTo(0.042, 0.178, 0.066, 0.146); g.quadraticCurveTo(0.073, 0.115, 0.09, 0.09); g.lineTo(0.09, 0.23); g.fill();
    for (const k of [1, -1]) { g.beginPath(); g.moveTo(k * 0.012, 0.106); g.quadraticCurveTo(k * 0.016, 0.094, k * 0.0135, 0.084); g.quadraticCurveTo(k * 0.019, 0.09, k * 0.020, 0.1); g.fill(); g.globalAlpha = 0.6; g.beginPath(); g.moveTo(k * 0.080, 0.078); g.quadraticCurveTo(k * 0.063, 0.052, k * 0.044, 0.018); g.quadraticCurveTo(k * 0.055, 0.022, k * 0.082, 0.05); g.fill(); g.globalAlpha = 0.8; }
    g.globalAlpha = 1;
  }
  eye(g, e, side) {
    if (e.open < 0.18) { // closed: one calm downward arc with three lashes, a resting brow
      const L = this.look, cy = 0.0905, arc = (d, w) => { g.lineWidth = w; g.beginPath(); g.moveTo(0.0165, cy + 0.0035 + d); g.quadraticCurveTo(0.037, cy - 0.0085 + d, 0.0605, cy + 0.0050 + d); g.stroke(); };
      g.strokeStyle = L.lash; arc(0, 0.0019); g.lineWidth = 0.0013; for (const [x, y, dx, dy] of [[0.0600, cy + 0.0046, 0.0068, -0.0010], [0.0565, cy + 0.0026, 0.0066, -0.0042], [0.0520, cy + 0.0002, 0.0052, -0.0056], [0.0465, cy - 0.0016, 0.0034, -0.0056]]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + dx * 0.6, y + dy * 0.8, x + dx, y + dy * 0.7); g.stroke(); }
      g.strokeStyle = L.crease; g.globalAlpha = 0.6; g.lineWidth = 0.0009; g.beginPath(); g.moveTo(0.022, cy + 0.0105); g.quadraticCurveTo(0.040, cy + 0.0075, 0.058, cy + 0.0125); g.stroke(); g.globalAlpha = 1;
      const by = 0.1165; g.fillStyle = L.brow; g.beginPath(); g.moveTo(0.0135, by - 0.0010); g.lineTo(0.0150, by + 0.0024); g.quadraticCurveTo(0.040, by + 0.0085, 0.068, by + 0.0015); g.quadraticCurveTo(0.041, by + 0.0050, 0.0135, by - 0.0010); g.fill(); return;
    }
    g.save(); g.translate(0.0378, 0.0945); g.scale(1.10, 1.14); g.translate(-0.0378, -0.0955); super.eye(g, { ...e, gx: e.gx - side * 0.16 }, side);
    const L = this.look, o = Math.min(1.2, e.open), top = -0.006 + 0.0165 * o * 0.77, oy = 0.099 + L.tilt;
    g.fillStyle = L.lash; // outer lash wing
    for (const [dx, dy, x0, y0, w] of [[0.0092, 0.0036, 0.0560, oy + 0.0018, 0.0016], [0.0082, 0.0066, 0.0535, oy + 0.0030, 0.0014], [0.0056, 0.0076, 0.0500, oy + 0.0036 + top * 0.12, 0.0011]]) { g.beginPath(); g.moveTo(x0 - 0.004, y0 - 0.0006); g.quadraticCurveTo(x0 + dx * 0.55, y0 + dy * 0.2, x0 + dx, y0 + dy); g.quadraticCurveTo(x0 + dx * 0.4, y0 + dy * 0.55 + w, x0 - 0.005, y0 + w); g.fill(); }
    g.restore();
  }
  mouth(g, e) {
    const L = this.look, y = 0.0305, w = 0.0128 * e.mw;
    if (e.mo <= 0.05) {
      const sm = e.smirk * 0.003;
      g.fillStyle = L.lip; g.beginPath(); g.moveTo(-w, y); g.quadraticCurveTo(-w * 0.45, y + 0.0042, -0.0016, y + 0.0036); g.lineTo(0, y + 0.0029); g.lineTo(0.0016, y + 0.0036); g.quadraticCurveTo(w * 0.45, y + 0.0042, w, y + sm); g.quadraticCurveTo(w * 0.45, y - 0.0062, 0, y - 0.0064); g.quadraticCurveTo(-w * 0.45, y - 0.0062, -w, y); g.fill();
      g.fillStyle = L.lipHi; g.beginPath(); g.ellipse(0.0012, y - 0.0034, w * 0.42, 0.0011, 0, 0, 7); g.fill();
      g.strokeStyle = '#4a1420'; g.lineWidth = 0.0011; g.beginPath(); g.moveTo(-w * 1.04, y - 0.0004); g.quadraticCurveTo(-w * 0.4, y + 0.0009, 0, y - 0.0001); g.quadraticCurveTo(w * 0.4, y + 0.0009, w * 1.04, y - 0.0002 + sm); g.stroke();
      g.strokeStyle = L.crease; g.globalAlpha = 0.45; g.lineWidth = 0.0008; g.beginPath(); g.moveTo(-0.0045, y - 0.0098); g.quadraticCurveTo(0, y - 0.0109, 0.0045, y - 0.0098); g.stroke(); g.globalAlpha = 1;
    } else { g.save(); g.translate(0, 0.0315); g.scale(0.84, 0.84); g.translate(0, -0.0315); super.mouth(g, e); g.restore(); }
  }
  nose(g) { g.save(); g.translate(0, 0.0565); g.scale(0.8, 0.84); g.translate(0, -0.0565); super.nose(g); g.restore(); }
}

const byY = keys => p => { // bone weights as a function of height
  let i = 0; while (i < keys.length - 2 && p.y < keys[i + 1][0]) i++; const [ya, a] = keys[i], [yb, c] = keys[i + 1], t = Math.min(1, Math.max(0, (ya - p.y) / (ya - yb)));
  return a === c ? [[a, 1]] : blend(a, c, t);
};
const TORSO_W = byY([[1.30, 'chest'], [1.18, 'chest'], [1.10, 'spine'], [1.0, 'hips'], [0.8, 'hips']]);

export function buildSahab() {
  const b = new Builder(), R = rng(11), D = SAHAB_BODY.D;
  buildHead(b, SKIN, { jaw: 0.95, cheek: 0.985, neck: 0.80, nose: 0.78, ear: 0.9 });

  // ── Hair: centre part, swept over the ears and drawn into the braid. ──
  const hair = { color: '#17141d', mat: MAT.hair, w: [['head', 1]] };
  hairCap(b, '#100e16', 0.008);
  const L = o => hairLock(b, hair, { ...o });
  // Hair pulled back from the part: long flat locks hugging the skull towards the nape.
  for (const k of [1, -1]) {
    [[0.05, 0.10, 1.62, 0.052], [0.05, 0.34, 1.70, 0.056], [0.06, 0.60, 1.78, 0.058], [0.09, 0.86, 1.86, 0.058], [0.20, 1.06, 1.94, 0.054], [0.62, 1.16, 2.02, 0.050], [1.02, 1.30, 2.08, 0.046]].forEach(([a0, e0, e1, w], i) => {
      const sp = [], n = 16; for (let q = 0; q <= n; q++) { const t = q / n, az = k * (a0 + (Math.PI - 0.10 - a0) * (0.25 * t + 0.75 * t * t * (3 - 2 * t))), el = e0 + (e1 - e0) * t + 0.20 * Math.sin(t * Math.PI) * (i > 2 ? 0.55 : -0.4); sp.push(scalp(az, el, 0.011 + 0.007 * Math.sin(t * Math.PI) + (i % 2) * 0.0025)); }
      b.lock({ ...hair, color: i % 2 ? '#1b1822' : '#15131b' }, sp, w, 0.010, SKULL, { taper: t => 0.35 + 0.65 * Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.80)) });
    });
    // Escaped face-framing strands: long and thin.
    L({ az: k * 0.80, el0: 0.35, el1: 1.02, dir: [k * 0.20, -1, 0.16], len: 0.150, w: 0.020, th: 0.008, off: 0.021, flex: 0.28, sway: 0.14, n: 11 });
    L({ az: k * 0.95, el0: 0.45, el1: 1.22, dir: [k * 0.06, -1, 0.06], len: 0.215, w: 0.026, th: 0.009, off: 0.020, flex: 0.4, sway: 0.16, n: 12 });
    L({ az: k * 1.25, el0: 0.5, el1: 1.36, dir: [k * 0.03, -1, -0.02], len: 0.12, w: 0.022, th: 0.007, off: 0.018, flex: 0.3, sway: 0.1 });
  }
  L({ az: 0.20, el0: 0.55, el1: 0.96, dir: [0.50, -1, 0.22], len: 0.085, w: 0.015, th: 0.006, off: 0.016, flex: 0.2, droop: 0.3 });
  b.ellipsoid({ color: '#17141d', mat: MAT.hair, w: [['head', 1]] }, [0, CHIN + 0.035, -0.098], [0.040, 0.044, 0.030], 14, 8);
  // Gold clasp at the nape and drop earrings.
  b.tube({ color: GOLD, mat: MAT.armor, w: [['head', 1]] }, [{ y: CHIN + 0.014, rx: 0.026, rz: 0.021, cz: -0.110 }, { y: CHIN - 0.006, rx: 0.026, rz: 0.021, cz: -0.113 }], 12);
  for (const k of [1, -1]) { b.ellipsoid({ color: GOLD, mat: MAT.armor, w: [['head', 1]] }, [k * 0.084, CHIN + 0.050, -0.010], [0.0045, 0.006, 0.0045], 8, 5); b.tube({ color: GOLD, mat: MAT.armor, w: [['head', 1]] }, [{ y: CHIN + 0.043, rx: 0.0016, rz: 0.0016, cx: k * 0.085, cz: -0.010 }, { y: CHIN + 0.012, rx: 0.0042, rz: 0.0042, cx: k * 0.085, cz: -0.010 }, { y: CHIN + 0.008, rx: 0.002, rz: 0.002, cx: k * 0.085, cz: -0.010 }], 8); }

  // ── Torso: fitted high-neck top. ──
  const top = { color: INKY, mat: MAT.cloth, fold: 0.7, w: [['chest', 1]] };
  const S = [
    { y: 1.515, rx: 0.044, rz: 0.043, cz: -0.014, w: blend('neck', 'chest', 0.35) }, { y: 1.478, rx: 0.050, rz: 0.047, cz: -0.012, w: blend('neck', 'chest', 0.7) }, { y: 1.460, rx: 0.088, rz: 0.058, cz: -0.012, n: 2.1 }, { y: 1.436, rx: 0.138, rz: 0.074, cz: -0.010, n: 2.3 },
    { y: 1.39, rx: 0.152, rz: 0.098, rb: 0.092, cz: -0.004, n: 2.4 }, { y: 1.345, rx: 0.146, rz: 0.122, rb: 0.096, n: 2.25 }, { y: 1.305, rx: 0.138, rz: 0.121, rb: 0.092, n: 2.2 }, { y: 1.255, rx: 0.122, rz: 0.096, rb: 0.086, w: blend('chest', 'spine', 0.35) },
    { y: 1.19, rx: 0.107, rz: 0.083, w: blend('chest', 'spine', 0.75) }, { y: 1.13, rx: 0.106, rz: 0.083, w: [['spine', 1]] }, { y: 1.07, rx: 0.122, rz: 0.092, w: blend('spine', 'hips', 0.5) }, { y: 1.0, rx: 0.143, rz: 0.106, rb: 0.115, w: [['hips', 1]] }, { y: 0.93, rx: 0.148, rz: 0.108, rb: 0.118, w: [['hips', 1]] }, { y: 0.885, rx: 0.12, rz: 0.09, w: [['hips', 1]] },
  ];
  const torso = b.tube(top, S, 30);
  b.tubeLine({ color: GOLD, mat: MAT.glow, w: [['chest', 1]] }, torso, [[0, 1.508], [0, 1.10]], 0.0042, 0.004, 26);
  for (const k of [1, -1]) b.tubeLine({ color: '#10131f', mat: MAT.cloth, w: [['chest', 1]] }, torso, [[k * 0.30, 1.43], [k * 0.55, 1.35], [k * 0.60, 1.2], [k * 0.5, 1.1]], 0.0035, 0.003, 7);

  // ── Coat bodice: open front, one lapel folded back. ──
  const at = (a, y, off) => { let i = 0; while (i < S.length - 2 && y < S[i + 1].y) i++; const A = S[i], B = S[i + 1], t = (A.y - y) / (A.y - B.y), mix = q => (A[q] ?? A.rz) + ((B[q] ?? B.rz) - (A[q] ?? A.rz)) * t, ca = Math.cos(a), sa = Math.sin(a), n = 2.25; return v(Math.sign(sa) * Math.abs(sa) ** (2 / n) * (mix('rx') + off), y, (A.cz ?? 0) + Math.sign(ca) * Math.abs(ca) ** (2 / n) * ((ca < 0 ? mix('rb') : mix('rz')) + off)); };
  const coat = { color: COPPER, mat: MAT.cloth, fold: 1 }, edge = (y, k) => 0.40 + 0.38 * Math.max(0, (y - 1.2) / 0.25) - (k > 0 ? 0.05 : 0) + 0.06 * Math.max(0, (1.12 - y) / 0.12);
  b.shell(coat, (u, t) => { const y = 1.462 - u * 0.47, a0 = edge(y, 1), a1 = Math.PI * 2 - edge(y, -1); return at(a0 + (a1 - a0) * t, y, 0.013 + 0.010 * Math.max(0, u - 0.6)); }, 14, 34, 0.0055, { w: TORSO_W, flip: true });
  for (const k of [1, -1]) { // dark lapels with a stitched gold edge
    b.shell({ color: k > 0 ? INNER : COPPER2, mat: MAT.cloth, fold: 0.6 }, (u, t) => { const y = 1.455 - u * 0.30, w = 0.44 * Math.sin(0.5 + u * 2.5) * (1 - 0.25 * u); return at(k * (edge(y, k) + w * t), y, 0.021 + 0.006 * Math.sin(t * 3)); }, 9, 4, 0.004, { w: TORSO_W, flip: k < 0 ? false : true });
    const P = [], N = []; for (let i = 0; i <= 16; i++) { const y = 1.455 - i / 16 * 0.45, a = k * (edge(y, k) + 0.012); P.push(at(a, y, 0.024)); N.push(v(Math.sin(a), 0, Math.cos(a))); } b.line({ color: GOLD, mat: MAT.leather, w: [['chest', 1]] }, P, N, 0.0042, 0.003, P.map(p => TORSO_W(p)));
  }
  // Standing collar, taller on her left: hides the jaw from one side.
  b.shell({ color: COPPER, mat: MAT.cloth, fold: 0.4 }, (u, t) => { const a = 0.62 + t * (Math.PI * 2 - 1.24), lean = 0.5 + 0.5 * Math.sin(a), r = 0.062 + u * (0.030 + 0.012 * lean); return v(Math.sin(a) * r * 1.12, 1.455 + u * (0.060 + 0.052 * lean * (0.6 + 0.4 * Math.max(0, Math.cos(a) + 0.4))) - Math.abs(Math.sin(a)) * 0.004, -0.014 + Math.cos(a) * r); }, 5, 26, 0.0055, { w: () => blend('chest', 'neck', 0.45) });

  // Waist: dark sash, gold cord, buckle.
  const H = [['hips', 1]], sp = blend('spine', 'hips', 0.5);
  b.tube({ color: '#2a1c26', mat: MAT.leather, w: sp }, [{ y: 1.105, rx: 0.122, rz: 0.098, w: [['spine', 1]] }, { y: 1.085, rx: 0.131, rz: 0.105, w: sp }, { y: 1.045, rx: 0.141, rz: 0.112, w: sp }, { y: 1.028, rx: 0.138, rz: 0.110, w: H }], 26);
  for (const [y0, y1, r] of [[1.075, 1.062, 0.137], [1.062, 1.050, 0.140]]) b.tube({ color: GOLD, mat: MAT.armor, w: sp }, [{ y: y0, rx: r - 0.004, rz: r * 0.8 - 0.003 }, { y: (y0 + y1) / 2, rx: r + 0.002, rz: r * 0.8 + 0.002 }, { y: y1, rx: r - 0.003, rz: r * 0.8 - 0.002 }], 26);
  b.ellipsoid({ color: GOLD, mat: MAT.armor, w: sp }, [0.028, 1.062, 0.113], [0.015, 0.015, 0.008], 10, 6);

  // ── Arms: right sleeve whole and wide, left torn above the elbow. ──
  for (const [s, k] of [['L', 1], ['R', -1]]) {
    const A = 'arm' + s, F = 'fore' + s, x = k * D.shX, el = D.shY - D.uArm, wr = el - D.fArm;
    b.tube({ ...top, w: [[A, 1]] }, [
      { y: 1.452, rx: 0.022, rz: 0.026, cx: x - k * 0.008 }, { y: 1.440, rx: 0.040, rz: 0.044, cx: x - k * 0.004 }, { y: 1.41, rx: 0.0475, rz: 0.052, cx: x }, { y: 1.34, rx: 0.042, rz: 0.047, cx: x }, { y: 1.24, rx: 0.036, rz: 0.040, cx: x }, { y: el + 0.03, rx: 0.034, rz: 0.037, cx: x, w: blend(A, F, 0.2) }, { y: el, rx: 0.034, rz: 0.037, cx: x, w: blend(A, F, 0.5) }, { y: el - 0.035, rx: 0.036, rz: 0.038, cx: x, w: blend(A, F, 0.88) },
      { y: el - 0.09, rx: 0.035, rz: 0.038, cx: x, w: [[F, 1]] }, { y: wr + 0.05, rx: 0.026, rz: 0.029, cx: x, w: [[F, 1]] }, { y: wr - 0.004, rx: 0.022, rz: 0.027, cx: x, w: [[F, 1]] },
    ], 16);
    const shoulder = [{ y: 1.468, rx: 0.022, rz: 0.03, cx: x - k * 0.016 }, { y: 1.456, rx: 0.048, rz: 0.054, cx: x - k * 0.008 }, { y: 1.418, rx: 0.0615, rz: 0.066, cx: x }, { y: 1.35, rx: 0.056, rz: 0.061, cx: x }, { y: 1.27, rx: 0.052, rz: 0.057, cx: x }];
    if (k > 0) { // torn left sleeve
      b.tube({ ...coat, w: [[A, 1]] }, [...shoulder, { y: 1.205, rx: 0.055, rz: 0.061, cx: x }, { y: 1.203, rx: 0.044, rz: 0.049, cx: x }], 18);
      for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + 0.2, q = v(Math.sin(a) * 0.052, 0, Math.cos(a) * 0.058), l = 0.03 + R() * 0.055; b.lock({ color: i % 3 ? COPPER : COPPER2, mat: MAT.cloth, w: [[A, 1]] }, [0, 0.35, 0.7, 1].map(t => v(x + q.x * (1 + t * 0.12), 1.215 - t * l, q.z * (1 + t * 0.12))), 0.046, 0.005, v(x, 1.2, 0), { taper: t => 1 - t * 0.95, flex: 0.05 }); }
      // Gold cord wound round the bare forearm.
      const P = [], N = []; for (let i = 0; i <= 90; i++) { const t = i / 90, a = t * 6.283 * 6.5, y = el - 0.045 - t * 0.17, r = 0.0385 - t * 0.012; P.push(v(x + Math.sin(a) * r, y, Math.cos(a) * (r + 0.003))); N.push(v(Math.sin(a), 0, Math.cos(a))); } b.line({ color: GOLD, mat: MAT.glow, w: [[F, 1]] }, P, N, 0.0055, 0.0025);
    } else {
      b.tube({ ...coat, w: [[A, 1]] }, [...shoulder, { y: el + 0.05, rx: 0.050, rz: 0.056, cx: x, w: blend(A, F, 0.15) }, { y: el, rx: 0.052, rz: 0.057, cx: x, w: blend(A, F, 0.5) }, { y: el - 0.05, rx: 0.052, rz: 0.058, cx: x, w: blend(A, F, 0.88) }, { y: el - 0.12, rx: 0.058, rz: 0.066, cx: x, w: [[F, 1]] }, { y: wr + 0.055, rx: 0.068, rz: 0.080, cx: x, w: [[F, 1]] }, { y: wr + 0.053, rx: 0.050, rz: 0.060, cx: x, w: [[F, 1]] }], 18);
      b.tube({ color: INNER, mat: MAT.cloth, w: [[F, 1]] }, [{ y: wr + 0.082, rx: 0.0695, rz: 0.0815, cx: x }, { y: wr + 0.052, rx: 0.0715, rz: 0.084, cx: x }, { y: wr + 0.050, rx: 0.052, rz: 0.062, cx: x }], 18);
    }
  }
  buildHands(b, { color: SKIN, mat: MAT.skin }, false, { body: SAHAB_BODY, size: 0.86 });

  // ── Legs: slim trousers, knee boots. ──
  const hj = D.hipJ, kn = hj - D.thigh;
  for (const [s, k] of [['L', 1], ['R', -1]]) {
    const T = 'thigh' + s, Sh = 'shin' + s, Fo = 'foot' + s, x = k * D.hipX;
    b.tube({ color: '#23263a', mat: MAT.cloth, fold: 0.6, w: [[T, 1]] }, [
      { y: hj + 0.03, rx: 0.058, rz: 0.074, cx: x, w: blend('hips', T, 0.4) }, { y: hj - 0.03, rx: 0.072, rz: 0.090, cx: x, w: blend('hips', T, 0.75) }, { y: hj - 0.13, rx: 0.069, rz: 0.083, cx: x }, { y: kn + 0.16, rx: 0.057, rz: 0.066, cx: x }, { y: kn + 0.05, rx: 0.046, rz: 0.053, cx: x, w: blend(T, Sh, 0.12) },
      { y: kn, rx: 0.045, rz: 0.052, cx: x, cz: 0.004, w: blend(T, Sh, 0.5) }, { y: kn - 0.06, rx: 0.044, rz: 0.049, cx: x, w: blend(T, Sh, 0.9) }, { y: kn - 0.16, rx: 0.045, rz: 0.052, cx: x, cz: -0.008, w: [[Sh, 1]] },
    ], 18);
    const boot = b.tube({ color: BOOT, mat: MAT.leather, fold: 0.3, w: [[Sh, 1]] }, [
      { y: kn - 0.050, rx: 0.049, rz: 0.057, cx: x, cz: 0.002 }, { y: kn - 0.060, rx: 0.053, rz: 0.061, cx: x, cz: 0.0 }, { y: kn - 0.15, rx: 0.049, rz: 0.058, cx: x, cz: -0.009 }, { y: kn - 0.27, rx: 0.036, rz: 0.042, cx: x, cz: -0.004 }, { y: 0.13, rx: 0.033, rz: 0.039, cx: x, w: blend(Sh, Fo, 0.3) }, { y: 0.075, rx: 0.035, rz: 0.046, cx: x, w: [[Fo, 1]] },
    ], 16);
    const ring = y => Array.from({ length: 13 }, (_, i) => [i / 12 * Math.PI * 2, y]);
    b.tubeLine({ color: GOLD, mat: MAT.leather, w: [[Sh, 1]] }, boot, ring(kn - 0.066), 0.006, 0.004, 2);
    for (const y of [kn - 0.20, kn - 0.24, kn - 0.28]) b.tubeLine({ color: LEATHER, mat: MAT.leather, w: [[Sh, 1]] }, boot, ring(y), 0.012, 0.004, 2);
    foot(b, Fo, x, BOOT, '#0b0a0f', 0.84);
  }
  return b.build();
}
