// NIMR: a wall of a man. Shaved head, bare torso, half his face a broken porcelain mask whose cracks light up with every blow he keeps.
import * as THREE from 'three';
import { Builder, MAT, blend } from '../../../zero-hour/src/character/builder.js';
import { buildHead, buildHands, CHIN, PROFILE, rng } from '../../../zero-hour/src/character/anatomy.js';
import { makeBody } from '../../../zero-hour/src/character/rig.js';
import { Face } from '../../../zero-hour/src/character/face.js';
import { foot } from '../../../zero-hour/src/character/kai.js';

const v = (x, y, z) => new THREE.Vector3(x, y, z);
export const NIMR_BODY = makeBody({ shX: 0.232, shY: 1.418, hipX: 0.118, uArm: 0.300, fArm: 0.268, head: 0.97 });
export const SKIN = '#7b5140', PORCELAIN = '#eceade', EMERALD = '#12d678', SASH = '#0f7a58', DARK = '#1a2a2a', WRAP = '#c9bda2', ROPE = '#d8c69a', BRONZE = '#c08a3c';
const HEADO = { jaw: 1.20, cheek: 1.05, neck: 1.62, nose: 1.35, brow: 0.0045, ear: 1.12 };

export const NIMR_LOOK = {
  skin: SKIN, skinShade: '#4a2a30', skinHi: '#c99274', sclera: '#f1ede2', lash: '#120a0c', brow: '#1a0f10', crease: '#4d2430', pupil: '#021a10',
  iris: ['#03402a', '#0a9562', '#2df0a4', '#c8ffe6'], irisRim: '#02281a', fibre: '#9fffd8', tilt: 0.0004, slit: false,
  fringe: [[-0.09, 0.2], [0.09, 0.2]],
};

/** Mask outline in face space (metres; x = his left, y above the chin). The same curve cuts the 3D shell. */
const jag = (t, s) => 0.5 * Math.sin(t * 41 + s) + 0.5 * Math.sin(t * 97 + s * 2.3);
const inner = y => 0.0125 - 0.062 * Math.max(0, (y - 0.108) / 0.10) + 0.0045 * jag(y * 9, 1.3); // x of the broken edge near the nose
const lower = x => 0.052 - 0.030 * Math.max(0, (x - 0.02) / 0.06) + 0.0040 * jag(x * 11, 4.1);

export class NimrFace extends Face {
  draw(e, dmg) { this.e = e; super.draw(e, dmg); }
  shade(g) {
    super.shade(g); const L = this.look; g.fillStyle = L.skinShade; g.globalAlpha = 0.55;
    // Heavy brow shadow, hollow cheek, stubble.
    g.beginPath(); g.moveTo(-0.006, 0.112); g.quadraticCurveTo(-0.036, 0.118, -0.070, 0.106); g.quadraticCurveTo(-0.045, 0.104, -0.012, 0.098); g.fill();
    g.fillStyle = '#33211f'; g.globalAlpha = 0.22; g.beginPath(); g.moveTo(-0.085, 0.045); g.quadraticCurveTo(-0.045, 0.040, -0.034, 0.020); g.quadraticCurveTo(0, 0.012, 0.034, 0.020); g.quadraticCurveTo(0.045, 0.040, 0.085, 0.045); g.lineTo(0.085, -0.01); g.lineTo(-0.085, -0.01); g.fill(); g.globalAlpha = 1;
  }
  eye(g, e, side) {
    if (side < 0) { g.save(); g.translate(0.038, 0.0935); g.scale(0.96, 0.90); g.translate(-0.038, -0.0955); const I = this.look; this.look = { ...I, iris: ['#1c0c06', '#4a2712', '#8a5426', '#c99a5c'], irisRim: '#140805', fibre: '#b98a50' }; super.eye(g, { ...e, gx: e.gx + 0.12 }, side); this.look = I; this.heavyBrow(g, e); g.restore(); return; }
    // ── Porcelain side: hollow socket, one burning iris, cracks. ──
    const cy = 0.095, ix = 0.040 + e.gx * 0.007, iy = cy + e.gy * 0.005, o = Math.max(0.25, Math.min(1.1, e.open));
    const X = () => { g.beginPath(); g.moveTo(-0.04, 0.25); for (let i = 0; i <= 60; i++) { const y = 0.24 - i / 60 * 0.188; g.lineTo(inner(y), y); } for (let i = 0; i <= 40; i++) { const x = 0.0125 + i / 40 * 0.08; g.lineTo(x, lower(x)); } g.lineTo(0.1, 0.25); g.closePath(); };
    g.save(); X(); g.clip();
    g.globalAlpha = 0.5; g.fillStyle = '#a9b8b8'; g.beginPath(); g.moveTo(0.012, 0.112); g.quadraticCurveTo(0.040, 0.126, 0.074, 0.108); g.quadraticCurveTo(0.070, 0.074, 0.040, 0.072); g.quadraticCurveTo(0.016, 0.078, 0.012, 0.112); g.fill();
    g.globalAlpha = 0.42; g.beginPath(); g.moveTo(0.09, 0.07); g.quadraticCurveTo(0.055, 0.060, 0.030, 0.038); g.lineTo(0.09, 0.0); g.fill(); g.globalAlpha = 1;
    // Moulded brow and painted scroll at the temple.
    g.fillStyle = '#26332f'; g.beginPath(); g.moveTo(0.013, 0.1115 - e.brow * 0.003); g.quadraticCurveTo(0.040, 0.128, 0.074, 0.116); g.quadraticCurveTo(0.042, 0.121, 0.0135, 0.1075 - e.brow * 0.003); g.fill();
    g.strokeStyle = '#2c6b58'; g.lineWidth = 0.0011; g.beginPath(); g.moveTo(0.030, 0.140); g.bezierCurveTo(0.048, 0.150, 0.066, 0.146, 0.064, 0.134); g.bezierCurveTo(0.062, 0.127, 0.052, 0.130, 0.055, 0.137); g.stroke(); g.beginPath(); g.moveTo(0.034, 0.146); g.bezierCurveTo(0.044, 0.160, 0.060, 0.160, 0.070, 0.150); g.stroke();
    g.beginPath(); g.moveTo(0.044, 0.066); g.quadraticCurveTo(0.050, 0.054, 0.047, 0.040); g.stroke(); g.fillStyle = '#2c6b58'; el(g, 0.047, 0.0385, 0.0014, 0.0022);
    // Socket.
    const socket = () => { g.beginPath(); g.moveTo(0.0190, cy - 0.003); g.bezierCurveTo(0.026, cy + 0.0125 * o, 0.048, cy + 0.0145 * o, 0.0625, cy + 0.0035); g.bezierCurveTo(0.054, cy - 0.0125, 0.032, cy - 0.0135, 0.0190, cy - 0.003); };
    g.fillStyle = '#0a100f'; socket(); g.fill(); g.save(); socket(); g.clip();
    const gr = g.createRadialGradient(ix, iy, 0, ix, iy, 0.0125); gr.addColorStop(0, 'rgba(210,255,235,1)'); gr.addColorStop(0.32, 'rgba(45,240,164,1)'); gr.addColorStop(0.62, 'rgba(10,140,90,.85)'); gr.addColorStop(1, 'rgba(4,40,28,0)'); g.fillStyle = gr; el(g, ix, iy, 0.0125, 0.0125);
    g.fillStyle = '#02120b'; el(g, ix, iy, 0.0014, 0.0062); g.restore();
    g.strokeStyle = '#1a2320'; g.lineWidth = 0.0016; socket(); g.stroke();
    // Cracks: dark groove, emerald core (the shader makes the core glow with stored blows).
    const crack = (P, w) => { for (const [c, k] of [['#17332a', 1.9], ['#0cd873', 0.95]]) { g.strokeStyle = c; g.lineWidth = w * k; g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); } };
    crack([[0.058, 0.103], [0.063, 0.113], [0.0595, 0.122], [0.069, 0.133], [0.066, 0.145], [0.075, 0.158]], 0.0015); crack([[0.0595, 0.122], [0.047, 0.129], [0.043, 0.139], [0.030, 0.146], [0.022, 0.160], [0.006, 0.166], [-0.010, 0.180]], 0.0013); crack([[0.043, 0.139], [0.047, 0.152], [0.040, 0.168], [0.046, 0.186]], 0.0010);
    crack([[0.049, 0.084], [0.052, 0.073], [0.0465, 0.064], [0.053, 0.052], [0.049, 0.040], [0.056, 0.028]], 0.0015); crack([[0.052, 0.073], [0.063, 0.069], [0.069, 0.058], [0.080, 0.054]], 0.0011); crack([[0.0465, 0.064], [0.034, 0.060], [0.026, 0.051]], 0.0010); crack([[0.030, 0.146], [0.018, 0.140], [0.010, 0.128]], 0.0009);
    g.restore();
  }
  heavyBrow(g, e) { const a = Math.max(0, e.brow); g.fillStyle = this.look.brow; g.beginPath(); g.moveTo(0.010, 0.1085 - a * 0.006); g.lineTo(0.0135, 0.1175 - a * 0.005); g.quadraticCurveTo(0.040, 0.1262, 0.070, 0.1165 + a * 0.002); g.quadraticCurveTo(0.044, 0.1150, 0.010, 0.1085 - a * 0.006); g.fill(); }
  nose(g) { g.save(); g.translate(0, 0.0565); g.scale(1.45, 1.1); g.translate(0, -0.0565); super.nose(g); g.restore(); const L = this.look; g.strokeStyle = L.crease; g.lineWidth = 0.0011; g.globalAlpha = 0.8; for (const k of [1, -1]) { g.beginPath(); g.moveTo(k * 0.0135, 0.0575); g.quadraticCurveTo(k * 0.026, 0.050, k * (0.029 + 0.002 * (this.e?.smirk || 0)), 0.036); g.stroke(); } g.globalAlpha = 1; }
  mouth(g, e) {
    const L = this.look, y = 0.0315, w = 0.0275 * e.mw, sm = e.smirk;
    if (e.mo <= 0.05 && sm < 0.5) { g.save(); g.translate(0, y); g.scale(1.55, 1.15); g.translate(0, -y); super.mouth(g, e); g.restore(); return; }
    // The grin: corners pulled up, two full rows of teeth.
    const h = 0.006 + e.mo * 0.017, up = 0.0045 + sm * 0.0055;
    const shape = () => { g.beginPath(); g.moveTo(-w, y + up); g.quadraticCurveTo(-w * 0.5, y + 0.0030, 0, y + 0.0028); g.quadraticCurveTo(w * 0.5, y + 0.0030, w, y + up * 0.9); g.bezierCurveTo(w * 0.86, y - h * 0.75, w * 0.5, y - h * 1.15, 0, y - h * 1.18); g.bezierCurveTo(-w * 0.5, y - h * 1.15, -w * 0.86, y - h * 0.75, -w, y + up); g.closePath(); };
    g.fillStyle = '#2a0a12'; shape(); g.fill(); g.save(); shape(); g.clip();
    if (e.mo > 0.3) { g.fillStyle = '#93343c'; el(g, 0, y - h * 1.2, w * 0.55, h * 0.55); }
    const gap = Math.max(0, e.mo - 0.25) * 0.016, mid = y - h * 0.38, rows = [[1, mid + gap * 0.5], [-1, mid - gap * 0.5]];
    for (const [d, y0] of rows) { g.fillStyle = d > 0 ? '#f4f1e4' : '#ddd8ca'; const N = 9; for (let i = 0; i < N; i++) { const x0 = -w * 0.96 + i * (2 * w * 0.96) / N, x1 = x0 + 2 * w * 0.96 / N, m = (x0 + x1) / 2, c = Math.abs(i - 4) === 2 ? 0.0022 : 0; g.beginPath(); g.moveTo(x0 + 0.0002, y0 + d * 0.022); g.lineTo(x0 + 0.0003, y0 + d * 0.0006); g.quadraticCurveTo(m, y0 - d * (0.0003 + c), x1 - 0.0003, y0 + d * 0.0006); g.lineTo(x1 - 0.0002, y0 + d * 0.022); g.fill(); } }
    g.globalAlpha = 0.35; g.fillStyle = '#3a1420'; g.beginPath(); g.moveTo(-w, y + up); g.quadraticCurveTo(-w * 0.5, y + 0.003, 0, y + 0.0028); g.quadraticCurveTo(w * 0.5, y + 0.003, w, y + up); g.lineTo(w, y + up - 0.0035); g.quadraticCurveTo(0, y - 0.0015, -w, y + up - 0.0035); g.fill(); g.globalAlpha = 1; g.restore();
    g.strokeStyle = L.lash; g.lineWidth = 0.0014; shape(); g.stroke();
    g.lineWidth = 0.0013; for (const k of [1, -1]) { g.beginPath(); g.moveTo(k * w * 0.99, y + up + 0.0036); g.quadraticCurveTo(k * w * 1.13, y + up * 0.7, k * w * 1.05, y + up - 0.0055); g.stroke(); }
    g.strokeStyle = L.crease; g.lineWidth = 0.0011; g.beginPath(); g.moveTo(-0.009, y - h * 1.2 - 0.0048); g.quadraticCurveTo(0, y - h * 1.2 - 0.0068, 0.009, y - h * 1.2 - 0.0048); g.stroke();
  }
}
const el = (g, x, y, rx, ry) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); };

/** Head surface with the same sculpt options as buildHead. */
function headAt(x, y, off) {
  let i = 0; while (i < PROFILE.length - 2 && y < PROFILE[i + 1][0]) i++; const A = PROFILE[i], C = PROFILE[i + 1], t = Math.min(1, Math.max(0, (A[0] - y) / (A[0] - C[0]))), m = k => A[k] + (C[k] - A[k]) * t;
  const lo = Math.min(1, Math.max(0, (0.085 - y) / 0.06)), mid = Math.exp(-((y - 0.085) ** 2) / 0.0012), w = m(1) * (1 + (HEADO.jaw - 1) * lo) * (1 + (HEADO.cheek - 1) * mid) + off, f = m(2) + off;
  return [w, f];
}
const onHead = (a, y, off) => { const [w, f] = headAt(0, y, off), sa = Math.sin(a), ca = Math.cos(a), n = ca > 0 ? 2.25 : 2, x = Math.sign(sa) * Math.abs(sa) ** (2 / n) * w; let z = Math.sign(ca) * Math.abs(ca) ** (2 / n) * (ca > 0 ? f : f * 1.2); if (ca > 0) z += Math.exp(-((y - 0.118) ** 2) / 0.00012 - x * x / 0.004) * 0.0045 + 0.004 * Math.exp(-((y - 0.075) ** 2) / 0.0004 - (x - 0.05) ** 2 / 0.0006); return v(x, CHIN + y, z); };

export function buildNimr() {
  const b = new Builder(), R = rng(5), D = NIMR_BODY.D, C = [['chest', 1]];
  buildHead(b, SKIN, HEADO);
  // ── Porcelain half mask ──
  const nu = 26, nv = 22, th = 0.0042;
  b.shell({ color: PORCELAIN, mat: MAT.face, w: [['head', 1]] }, (u, t) => {
    // t: broken inner edge -> behind the temple; u: scalp -> cheek.
    const aOut = 1.72, y0 = 0.236 - 0.040 * t * t + 0.004 * jag(t * 2, 0.7) * Math.min(1, t * 6), x0g = 0.0125; let a = 0, y = 0.1;
    for (let it = 0; it < 3; it++) { const [w] = headAt(0, y, 0.005), xi = inner(y), ai = Math.sign(xi) * Math.asin(Math.min(1, Math.abs(xi / w) ** 1.125)); a = ai + (aOut - ai) * t; const x = Math.sin(a) ** 0.89 * w || 0; y = y0 + (lower(Math.max(x0g, Number.isFinite(x) ? x : 0)) - y0) * u; }
    return onHead(a, y, 0.0062);
  }, nu, nv, th, { flip: false });
  // Strap stud behind the temple and an old scar over the bare scalp.
  b.ellipsoid({ color: BRONZE, mat: MAT.armor, w: [['head', 1]] }, [0.088, CHIN + 0.115, -0.012], [0.005, 0.010, 0.010], 10, 6);

  // ── Torso ──
  const skin = (w, fold = 0.16) => ({ color: SKIN, mat: MAT.skin, fold, w }), ink = '#57303a';
  const T = [
    { y: 1.515, rx: 0.078, rz: 0.072, cz: -0.016, w: blend('neck', 'chest', 0.5) }, { y: 1.488, rx: 0.120, rz: 0.084, cz: -0.020, n: 2.1 }, { y: 1.462, rx: 0.180, rz: 0.100, cz: -0.018, n: 2.3 }, { y: 1.43, rx: 0.232, rz: 0.118, cz: -0.010, n: 2.4 }, { y: 1.38, rx: 0.250, rz: 0.136, rb: 0.150, n: 2.5 },
    { y: 1.32, rx: 0.244, rz: 0.140, rb: 0.152, n: 2.4 }, { y: 1.26, rx: 0.224, rz: 0.134, rb: 0.138, n: 2.3, w: blend('chest', 'spine', 0.25) }, { y: 1.19, rx: 0.196, rz: 0.128, n: 2.2, w: blend('chest', 'spine', 0.65) }, { y: 1.12, rx: 0.180, rz: 0.126, n: 2.2, w: [['spine', 1]] }, { y: 1.05, rx: 0.178, rz: 0.128, n: 2.2, w: blend('spine', 'hips', 0.5) }, { y: 0.98, rx: 0.186, rz: 0.134, w: [['hips', 1]] }, { y: 0.90, rx: 0.17, rz: 0.12, w: [['hips', 1]] },
  ];
  const torso = b.tube(skin(C), T, 34);
  for (const k of [1, -1]) {
    const M = new THREE.Matrix4().makeRotationZ(k * -0.16);
    b.ellipsoid(skin(C), [k * 0.108, 1.366, 0.084], [0.118, 0.070, 0.056], 20, 12, M);                      // pectoral
    b.ellipsoid(skin(C), [k * 0.115, 1.468, -0.030], [0.120, 0.046, 0.062], 16, 10, new THREE.Matrix4().makeRotationZ(k * -0.30)); // trapezius
    b.ellipsoid(skin(C), [k * 0.170, 1.300, -0.055], [0.085, 0.120, 0.085], 16, 10);                         // back
    for (const [i, y] of [[0, 1.236], [1, 1.176], [2, 1.114]]) b.ellipsoid(skin(i ? [['spine', 1]] : blend('chest', 'spine', 0.5)), [k * 0.041, y, 0.112 - i * 0.002], [0.042, 0.033, 0.026], 14, 8);
    for (const [i, y] of [[0, 1.262], [1, 1.215], [2, 1.168]]) b.ellipsoid(skin(blend('chest', 'spine', 0.5)), [k * (0.150 - i * 0.012), y, 0.078], [0.036, 0.022, 0.030], 10, 6, new THREE.Matrix4().makeRotationZ(k * 0.5)); // serratus
    b.tubeLine({ color: ink, mat: MAT.skin, w: C }, torso, [[Math.PI - k * 0.30, 1.42], [Math.PI - k * 0.75, 1.34], [Math.PI - k * 0.5, 1.24]], 0.004, 0.003, 6);
    b.line({ color: ink, mat: MAT.skin, w: C }, Array.from({ length: 9 }, (_, i) => { const t = i / 8; return v(k * (0.012 + t * 0.165), 1.300 - 0.022 * Math.sin(t * 2.6) + t * t * 0.055, 0.146 - 0.012 * t - t * t * 0.050); }), Array.from({ length: 9 }, (_, i) => v(k * 0.4 * i / 8, -0.1, 1).normalize()), 0.0055, 0.004, null, true);
  }
  b.tubeLine({ color: ink, mat: MAT.skin, w: C }, torso, [[Math.PI, 1.44], [Math.PI, 1.2], [Math.PI, 1.08]], 0.005, 0.004, 8);
  // Scars: he keeps every blow.
  const scar = '#c08a70'; for (const [P, z] of [[[[-0.10, 1.25], [-0.03, 1.20], [0.02, 1.13]], 0.142]]) b.line({ color: scar, mat: MAT.skin, w: C }, P.map(([x, y]) => v(x, y, z - x * x * 0.9)), P.map(([x]) => v(x * 2, 0, 1).normalize()), 0.008, 0.004, P.map(p => (p[1] > 1.27 ? C : [['spine', 1]])), true);

  // ── Porcelain spreading over the left shoulder. ──
  const W = [['armL', 0.72], ['chest', 0.28]], sx = D.shX;
  const ball = (a, th, r) => v(sx - 0.010 + Math.cos(a) * Math.sin(th) * r, 1.410 + Math.cos(th) * r * 1.04, Math.sin(a) * Math.sin(th) * r * 1.04);
  const plate = (r, a0, a1, th0, th1, sd) => b.shell({ color: PORCELAIN, mat: MAT.armor, w: W }, (u, t) => ball(a0 + (a1 - a0) * t + 0.05 * jag(u * 2, sd) * (Math.abs(t - 0.5) * 2) ** 4, th0 + (th1 + 0.16 * jag(t * 2.2, sd) - th0) * u, r), 12, 22, 0.006);
  plate(0.121, -1.75, 1.75, 0.10, 1.62, 2.2);
  const g = w => ({ color: EMERALD, mat: MAT.glow, w });
  const path = (P, wd) => { const V = [], N = [], c = v(sx - 0.010, 1.410, 0); for (let i = 0; i < P.length - 1; i++) for (let q = 0; q <= 4; q++) { if (q === 4 && i < P.length - 2) continue; const t = q / 4, p = ball(P[i][0] + (P[i + 1][0] - P[i][0]) * t, P[i][1] + (P[i + 1][1] - P[i][1]) * t, 0.1275); V.push(p); N.push(p.clone().sub(c).normalize()); } b.line(g(W), V, N, wd, 0.002); };
  path([[1.5, 0.25], [1.1, 0.55], [1.35, 0.80], [0.95, 1.02], [1.15, 1.40]], 0.0062); path([[0.95, 1.02], [0.55, 0.95], [0.30, 1.20], [0.38, 1.50]], 0.0050); path([[1.35, 0.80], [1.62, 1.05]], 0.0045); path([[0.55, 0.95], [0.35, 0.65], [-0.1, 0.60]], 0.0045); path([[-0.7, 0.35], [-0.9, 0.75], [-0.6, 1.0], [-0.85, 1.4]], 0.0055);
  // Glowing fissures crossing the chest from that shoulder; they follow the muscle surface.
  const chestZ = (x, y) => { const q = Math.min(0.999, Math.abs(x) / 0.250), z0 = 0.137 * (1 - q ** 2.5) ** 0.4 - 0.006, dx = Math.abs(x) - 0.108, dy = y - 1.366, cs = Math.cos(0.16), sn = Math.sin(0.16), ex = (dx * cs - dy * sn) / 0.118, ey = (dx * sn + dy * cs) / 0.070, r = 1 - ex * ex - ey * ey; return Math.max(z0, r > 0 ? 0.084 + 0.056 * Math.sqrt(r) : 0); };
  const onChest = (st, P, wd, w) => { const V = [], N = []; for (let i = 0; i < P.length - 1; i++) for (let q = 0; q <= 5; q++) { if (q === 5 && i < P.length - 2) continue; const t = q / 5, x = P[i][0] + (P[i + 1][0] - P[i][0]) * t, y = P[i][1] + (P[i + 1][1] - P[i][1]) * t, e = 0.004; V.push(v(x, y, chestZ(x, y))); N.push(v(-(chestZ(x + e, y) - chestZ(x - e, y)) / (2 * e), -(chestZ(x, y + e) - chestZ(x, y - e)) / (2 * e), 1).normalize()); } b.line(st, V, N, wd, 0.0045, null, true); };
  const fis = (P, w = 0.0062) => onChest(g(C), P, w);
  fis([[0.196, 1.418], [0.165, 1.398], [0.150, 1.372], [0.112, 1.378], [0.088, 1.345], [0.052, 1.356], [0.030, 1.330]], 0.0075); fis([[0.150, 1.372], [0.158, 1.345], [0.134, 1.326], [0.140, 1.306]]); fis([[0.112, 1.378], [0.098, 1.402], [0.068, 1.408], [0.050, 1.426]]);
  onChest({ color: '#c08a70', mat: MAT.skin, w: C }, [[-0.190, 1.405], [-0.120, 1.360], [-0.055, 1.325]], 0.009);

  // ── Arms ──
  for (const [s, k] of [['L', 1], ['R', -1]]) {
    const A = 'arm' + s, F = 'fore' + s, x = k * D.shX, e = D.shY - D.uArm, wr = e - D.fArm;
    b.ellipsoid(skin([[A, 0.75], ['chest', 0.25]]), [x + k * 0.010, 1.412, 0], [0.090, 0.094, 0.098], 18, 12); // deltoid
    const arm = b.tube(skin([[A, 1]]), [
      { y: 1.45, rx: 0.05, rz: 0.06, cx: x }, { y: 1.40, rx: 0.080, rz: 0.088, cx: x }, { y: 1.33, rx: 0.076, rz: 0.086, cx: x + k * 0.004 }, { y: 1.27, rx: 0.077, rz: 0.090, cx: x + k * 0.004 }, { y: 1.20, rx: 0.068, rz: 0.077, cx: x }, { y: e + 0.02, rx: 0.058, rz: 0.062, cx: x, w: blend(A, F, 0.25) }, { y: e - 0.01, rx: 0.059, rz: 0.062, cx: x, w: blend(A, F, 0.6) }, { y: e - 0.05, rx: 0.068, rz: 0.070, cx: x, w: [[F, 1]] },
      { y: e - 0.10, rx: 0.069, rz: 0.071, cx: x, w: [[F, 1]] }, { y: e - 0.18, rx: 0.056, rz: 0.058, cx: x, w: [[F, 1]] }, { y: wr + 0.02, rx: 0.042, rz: 0.048, cx: x, w: [[F, 1]] }, { y: wr - 0.01, rx: 0.038, rz: 0.045, cx: x, w: [[F, 1]] },
    ], 20);
    b.tubeLine({ color: ink, mat: MAT.skin, w: [[A, 1]] }, arm, [[k * 1.2, 1.335], [k * 0.75, 1.29], [k * 0.70, 1.215]], 0.0045, 0.003, 6);
    if (k > 0) { // porcelain bracer, cracked
      const br = b.tube({ color: PORCELAIN, mat: MAT.armor, w: [[F, 1]] }, [{ y: e - 0.050, rx: 0.066, rz: 0.068, cx: x }, { y: e - 0.054, rx: 0.078, rz: 0.081, cx: x }, { y: e - 0.10, rx: 0.079, rz: 0.081, cx: x }, { y: e - 0.18, rx: 0.065, rz: 0.068, cx: x }, { y: wr + 0.022, rx: 0.053, rz: 0.059, cx: x }, { y: wr + 0.018, rx: 0.042, rz: 0.048, cx: x }], 18);
      b.tubeLine(g([[F, 1]]), br, [[0.7, e - 0.056], [1.0, e - 0.09], [0.75, e - 0.12], [1.05, e - 0.17], [0.85, wr + 0.026]], 0.0062, 0.004, 4); b.tubeLine(g([[F, 1]]), br, [[0.75, e - 0.12], [0.3, e - 0.14], [0.1, e - 0.18]], 0.0050, 0.004, 4); b.tubeLine(g([[F, 1]]), br, [[2.6, e - 0.056], [2.3, e - 0.11], [2.7, e - 0.16], [2.4, wr + 0.026]], 0.0055, 0.004, 4);
    } else { // linen wraps
      const wrp = b.tube({ color: WRAP, mat: MAT.cloth, fold: 0.7, w: [[F, 1]] }, [{ y: e - 0.075, rx: 0.066, rz: 0.068, cx: x }, { y: e - 0.080, rx: 0.074, rz: 0.076, cx: x }, { y: e - 0.18, rx: 0.061, rz: 0.063, cx: x }, { y: wr + 0.004, rx: 0.045, rz: 0.052, cx: x }, { y: wr, rx: 0.036, rz: 0.042, cx: x }], 18);
      for (let i = 0; i < 6; i++) b.tubeLine({ color: '#7a6a55', mat: MAT.cloth, w: [[F, 1]] }, wrp, Array.from({ length: 13 }, (_, q) => [q / 12 * 6.283, e - 0.10 - i * 0.027 - 0.012 * Math.sin(q / 12 * 6.283 + i)]), 0.0032, 0.002, 2);
    }
  }
  buildHands(b, skin([['hips', 1]], 0), false, { body: NIMR_BODY, size: 1.42 });

  // ── Waist: broad sash, twisted rope, bronze bell. ──
  const H = [['hips', 1]], hs = blend('spine', 'hips', 0.7);
  b.tube({ color: SASH, mat: MAT.cloth, fold: 1, w: hs }, [{ y: 1.125, rx: 0.180, rz: 0.132, w: [['spine', 1]] }, { y: 1.110, rx: 0.194, rz: 0.146, w: blend('spine', 'hips', 0.3) }, { y: 1.05, rx: 0.200, rz: 0.152, w: hs }, { y: 0.985, rx: 0.204, rz: 0.154, w: H }, { y: 0.972, rx: 0.19, rz: 0.14, w: H }], 30);
  for (const ph of [0, Math.PI]) { const P = [], N = [], seg = 150; for (let i = 0; i <= seg; i++) { const a = i / seg * 6.283, q = a * 17 + ph, r = 0.206 + Math.cos(q) * 0.012; P.push(v(Math.sin(a) * r, 1.030 + Math.sin(q) * 0.012 - 0.018 * Math.cos(a), Math.cos(a) * r * 0.77)); N.push(v(Math.sin(a), 0, Math.cos(a))); }
    const F = [], pts = [], sg = 6; P.forEach((p, i) => { const t = P[Math.min(seg, i + 1)].clone().sub(P[Math.max(0, i - 1)]).normalize(), n = N[i], o = t.clone().cross(n); for (let j = 0; j < sg; j++) { const a = j / sg * 6.283; pts.push(p.clone().addScaledVector(n, Math.cos(a) * 0.0125).addScaledVector(o, Math.sin(a) * 0.0125)); } }); for (let i = 0; i < seg; i++) for (let j = 0; j < sg; j++) { const a = i * sg + j, c = i * sg + (j + 1) % sg; F.push([a, c, a + sg], [c, c + sg, a + sg]); } b.patch(pts, F, { color: ph ? ROPE : '#b7a276', mat: MAT.cloth, w: hs }); }

  b.tube({ color: DARK, mat: MAT.cloth, fold: 1, w: H }, [{ y: 1.00, rx: 0.188, rz: 0.138 }, { y: 0.94, rx: 0.200, rz: 0.146 }, { y: 0.88, rx: 0.180, rz: 0.140 }, { y: 0.835, rx: 0.10, rz: 0.105 }], 26);

  // ── Wide trousers gathered into shin wraps, bare feet. ──
  for (const [s, k] of [['L', 1], ['R', -1]]) {
    const Th = 'thigh' + s, S = 'shin' + s, Fo = 'foot' + s, x = k * D.hipX, kn = D.hipJ - D.thigh, x2 = x + k * 0.012;
    b.tube({ color: DARK, mat: MAT.cloth, fold: 1.25, w: [[Th, 1]] }, [
      { y: 0.985, rx: 0.090, rz: 0.120, cx: x - k * 0.010, w: H }, { y: 0.93, rx: 0.108, rz: 0.136, cx: x, w: blend('hips', Th, 0.5) }, { y: 0.84, rx: 0.120, rz: 0.140, cx: x2, w: blend('hips', Th, 0.85) }, { y: 0.70, rx: 0.121, rz: 0.134, cx: x2 }, { y: kn + 0.07, rx: 0.117, rz: 0.128, cx: x2, w: blend(Th, S, 0.15) }, { y: kn, rx: 0.119, rz: 0.128, cx: x2, w: blend(Th, S, 0.5) }, { y: kn - 0.07, rx: 0.126, rz: 0.134, cx: x2, w: blend(Th, S, 0.9) }, { y: 0.335, rx: 0.132, rz: 0.140, cx: x2, w: [[S, 1]] }, { y: 0.275, rx: 0.122, rz: 0.128, cx: x2, w: [[S, 1]] }, { y: 0.245, rx: 0.074, rz: 0.080, cx: x, w: [[S, 1]] },
    ], 26);
    const wrp = b.tube({ color: WRAP, mat: MAT.cloth, fold: 0.7, w: [[S, 1]] }, [{ y: 0.300, rx: 0.070, rz: 0.076, cx: x }, { y: 0.22, rx: 0.062, rz: 0.069, cx: x }, { y: 0.13, rx: 0.049, rz: 0.056, cx: x, w: blend(S, Fo, 0.3) }, { y: 0.080, rx: 0.052, rz: 0.062, cx: x, w: [[Fo, 1]] }], 18);
    for (let i = 0; i < 6; i++) b.tubeLine({ color: '#7a6a55', mat: MAT.cloth, w: [[S, 1]] }, wrp, Array.from({ length: 13 }, (_, q) => [q / 12 * 6.283, 0.235 - i * 0.022 + 0.008 * Math.sin(q / 12 * 6.283 + i * 2)]), 0.0032, 0.002, 2);
    foot(b, Fo, x, SKIN, SKIN, 1.28, MAT.skin);
    for (let i = 0; i < 5; i++) b.ellipsoid({ color: SKIN, mat: MAT.skin, w: [[Fo, 1]] }, [x + k * (-0.034 + i * 0.0185), 0.020 - i * 0.001, 0.182 - i * i * 0.0030], [0.0115 - i * 0.0007, 0.013, 0.018], 8, 6);
  }
  return b.build();
}
