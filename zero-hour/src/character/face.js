// Hand-drawn style face, painted on a canvas and projected on the head.
// Fully parametric, so blinking, gaze and emotions are animated rather than swapped images.
import * as THREE from 'three';
import { clamp, lerp } from '../core/math.js';

const W = 1536, H = 1344, SPAN = 0.18, S = W / SPAN, Y0 = -0.005;
export const FACE_UV = [SPAN, H / S, Y0];

export const EXPR = {
  calm: { open: 0.82, brow: 0.35, my: 0, mo: 0, mw: 1, smirk: 0, teeth: 0, gx: 0, gy: 0 },
  closed: { open: 0.02, brow: 0.1, mo: 0, mw: 0.9, smirk: 0, teeth: 0, gx: 0, gy: 0 },
  focus: { open: 0.72, brow: 0.85, mo: 0, mw: 0.95, smirk: 0, teeth: 0, gx: 0, gy: 0 },
  fierce: { open: 1.0, brow: 1.15, mo: 0.3, mw: 1.15, smirk: 0, teeth: 1, gx: 0, gy: 0 },
  shout: { open: 1.12, brow: 1.25, mo: 1.0, mw: 1.15, smirk: 0, teeth: 0.7, gx: 0, gy: 0 },
  smirk: { open: 0.68, brow: 0.55, mo: 0.0, mw: 1.1, smirk: 1, teeth: 0, gx: 0, gy: 0 },
  shock: { open: 1.3, brow: -0.4, mo: 0.35, mw: 0.7, smirk: 0, teeth: 0, gx: 0, gy: 0 },
  pain: { open: 0.35, brow: 1.1, mo: 0.35, mw: 1.1, smirk: 0.2, teeth: 1, gx: 0, gy: -0.1 },
  tired: { open: 0.55, brow: 0.5, mo: 0.08, mw: 0.85, smirk: 0, teeth: 0, gx: 0, gy: -0.1 },
};

export class Face {
  constructor(look) {
    this.look = look;
    this.cv = document.createElement('canvas'); this.cv.width = W; this.cv.height = H;
    this.g = this.cv.getContext('2d');
    this.tex = new THREE.CanvasTexture(this.cv);
    this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8; this.tex.generateMipmaps = true;
    this.tex.minFilter = THREE.LinearMipmapLinearFilter;
    this.key = '';
  }
  /** e: expression params; dmg 0..1 adds scratches. Redraws only when something visibly changed. */
  update(e, dmg = 0) {
    const q = k => Math.round((e[k] ?? 0) * 24);
    const key = ['open', 'brow', 'mo', 'mw', 'smirk', 'teeth', 'gx', 'gy'].map(q).join() + Math.round(dmg * 4);
    if (key === this.key) return;
    this.key = key; this.draw(e, dmg); this.tex.needsUpdate = true;
  }
  draw(e, dmg) {
    const { g, look } = this;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
    g.setTransform(S, 0, 0, -S, W / 2, H + Y0 * S);     // metres, y up, x = character's left
    g.lineCap = g.lineJoin = 'round';
    this.shade(g);
    for (const k of [1, -1]) { g.save(); g.scale(k, 1); this.eye(g, e, k); g.restore(); }
    this.nose(g); this.mouth(g, e);
    if (dmg > 0.1) this.scratches(g, dmg);
  }
  shade(g) {
    const L = this.look;
    // Cel shadow cast by the fringe.
    g.fillStyle = L.skinShade; g.globalAlpha = 0.85;
    g.beginPath(); g.moveTo(-0.09, 0.16); g.lineTo(-0.09, 0.085);
    for (const [x, y] of L.fringe) g.lineTo(x, y);
    g.lineTo(0.09, 0.085); g.lineTo(0.09, 0.16); g.fill();
    // Eye-socket planes and cheekbone.
    for (const k of [1, -1]) {
      g.beginPath(); g.moveTo(k * 0.012, 0.106); g.quadraticCurveTo(k * 0.016, 0.094, k * 0.0135, 0.082);
      g.quadraticCurveTo(k * 0.02, 0.09, k * 0.021, 0.1); g.fill();
      g.beginPath(); g.moveTo(k * 0.078, 0.075); g.quadraticCurveTo(k * 0.058, 0.055, k * 0.036, 0.018);
      g.quadraticCurveTo(k * 0.05, 0.02, k * 0.08, 0.05); g.fill();
    }
    g.globalAlpha = 1;
  }
  eye(g, e, side) {
    const L = this.look, o = e.open, a = clamp(e.brow, -0.5, 1.3), cy = 0.0955;
    const inn = [0.0185, cy - 0.0035 - a * 0.001], out = [0.0565, cy + 0.0035 + L.tilt];
    const top = lerp(-0.006, 0.0105, clamp(o, 0, 1.3)), bot = lerp(-0.0065, -0.0098, clamp(o));
    const lid = () => { g.moveTo(...inn); g.bezierCurveTo(0.023, cy + top * 0.8 - a * 0.0022, 0.038, cy + top * 1.35, out[0], out[1]); };
    if (o > 0.12) {
      g.save();
      g.beginPath(); lid(); g.quadraticCurveTo(0.052, cy + bot * 0.85, 0.040, cy + bot); g.quadraticCurveTo(0.027, cy + bot * 1.02, ...inn); g.clip();
      g.fillStyle = L.sclera; g.fillRect(0, 0, 0.09, 0.15);
      const ix = 0.0375 + e.gx * 0.009 * side, iy = cy + 0.0002 + e.gy * 0.006, rx = 0.0088, ry = 0.0112;
      const gr = g.createLinearGradient(0, iy + ry, 0, iy - ry);
      L.iris.forEach((c, i) => gr.addColorStop(i / (L.iris.length - 1), c));
      g.fillStyle = L.irisRim; el(g, ix, iy, rx * 1.09, ry * 1.07);
      g.fillStyle = gr; el(g, ix, iy, rx * 0.95, ry * 0.94);
      // Radial iris fibres.
      g.strokeStyle = L.fibre; g.lineWidth = 0.00035;
      for (let i = 0; i < 26; i++) { const t = i / 26 * 6.283, r0 = 0.5, r1 = 0.8 + 0.12 * Math.sin(i * 5); g.beginPath(); g.moveTo(ix + Math.cos(t) * rx * r0, iy + Math.sin(t) * ry * r0); g.lineTo(ix + Math.cos(t) * rx * r1, iy + Math.sin(t) * ry * r1); g.stroke(); }
      g.fillStyle = L.pupil; L.slit ? el(g, ix, iy, 0.0019, 0.0066) : el(g, ix, iy, 0.0034, 0.0045);
      g.strokeStyle = L.iris[L.iris.length - 1]; g.lineWidth = 0.0005; g.beginPath(); g.ellipse(ix, iy, 0.0052, 0.0068, 0, 0, 7); g.stroke();
      // Lid shadow over the eyeball.
      g.globalAlpha = 0.45; g.fillStyle = '#141433'; g.beginPath(); lid(); g.lineTo(out[0], out[1] - 0.004); g.bezierCurveTo(0.038, cy + top * 1.35 - 0.0058, 0.023, cy + top * 0.8 - 0.006, inn[0], inn[1] - 0.001); g.fill(); g.globalAlpha = 1;
      g.fillStyle = '#ffffff'; el(g, ix - 0.0034 * side, iy + 0.0046, 0.0023, 0.0029); g.globalAlpha = 0.8; el(g, ix + 0.0036 * side, iy - 0.0052, 0.0013, 0.0015); g.globalAlpha = 1;
      g.restore();
    }
    // Upper lash: one confident tapered stroke with flicks.
    g.fillStyle = L.lash; g.beginPath(); lid();
    g.lineTo(out[0] + 0.0052, out[1] + 0.0042); g.lineTo(out[0] + 0.0005, out[1] + 0.0044);
    g.bezierCurveTo(0.044, cy + top * 1.35 + 0.0036, 0.026, cy + top * 0.95 + 0.0026 - a * 0.0022, inn[0] - 0.0012, inn[1] + 0.0002); g.fill();
    g.beginPath(); g.moveTo(out[0] - 0.006, out[1] + 0.001); g.lineTo(out[0] + 0.0036, out[1] - 0.0014); g.lineTo(out[0] - 0.001, out[1] + 0.003); g.fill();
    // Lower lash, crease.
    g.strokeStyle = L.lash; g.lineWidth = 0.0009; g.beginPath(); g.moveTo(out[0] - 0.0015, out[1] - 0.002); g.quadraticCurveTo(0.050, cy + bot * 0.95, 0.038, cy + bot * 1.02); g.stroke();
    g.globalAlpha = 0.5; g.lineWidth = 0.0006; g.beginPath(); g.moveTo(0.038, cy + bot * 1.02); g.quadraticCurveTo(0.03, cy + bot, 0.025, cy + bot * 0.8); g.stroke();
    g.strokeStyle = L.crease; g.globalAlpha = 0.9; g.lineWidth = 0.0009; g.beginPath(); g.moveTo(0.0225, cy + top * 0.9 + 0.004 - a * 0.003); g.bezierCurveTo(0.032, cy + top + 0.0078 - a * 0.0015, 0.046, cy + top + 0.0076, 0.056, out[1] + 0.0066); g.stroke(); g.globalAlpha = 1;
    // Brow.
    const by = cy + 0.0185 + top * 0.25;
    g.fillStyle = L.brow; g.beginPath();
    g.moveTo(0.0125, by - 0.0035 - a * 0.0062); g.lineTo(0.0145, by + 0.0014 - a * 0.0058);
    g.quadraticCurveTo(0.036, by + 0.0082 - a * 0.0005, 0.0655, by + 0.0035 + a * 0.0032);
    g.quadraticCurveTo(0.040, by + 0.0036 - a * 0.001, 0.0125, by - 0.0035 - a * 0.0062); g.fill();
    if (a > 0.7) { g.strokeStyle = L.crease; g.lineWidth = 0.0008; g.globalAlpha = (a - 0.7) * 1.6; g.beginPath(); g.moveTo(0.004, by + 0.002); g.quadraticCurveTo(0.0065, by - 0.004, 0.005, by - 0.0095); g.stroke(); g.globalAlpha = 1; }
  }
  nose(g) {
    const L = this.look;
    g.fillStyle = L.skinShade; g.beginPath(); g.moveTo(-0.0005, 0.0665); g.lineTo(-0.0072, 0.0565); g.quadraticCurveTo(-0.004, 0.0535, 0.001, 0.0545); g.fill();
    g.strokeStyle = L.crease; g.lineWidth = 0.0009; g.beginPath(); g.moveTo(-0.0062, 0.0562); g.quadraticCurveTo(-0.0035, 0.0545, -0.0008, 0.0552); g.stroke();
    g.fillStyle = L.skinHi; el(g, 0.0012, 0.0628, 0.0011, 0.0018);
  }
  mouth(g, e) {
    const L = this.look, y = 0.0315, w = 0.0165 * e.mw, sm = e.smirk * 0.0042, dn = e.brow > 0.6 ? 0.0018 : 0.0006;
    if (e.mo > 0.05) {
      const h = e.mo * 0.0175, sq = e.teeth;
      const shape = () => { g.beginPath(); g.moveTo(-w, y - dn); g.quadraticCurveTo(-w * 0.5, y + 0.0035 + h * 0.18, 0, y + 0.0022 + h * 0.15); g.quadraticCurveTo(w * 0.5, y + 0.0035 + h * 0.18, w, y - dn + sm); g.bezierCurveTo(w * 0.95, y - h * 0.9, w * 0.6, y - h * 1.15, 0, y - h * 1.12); g.bezierCurveTo(-w * 0.6, y - h * 1.15, -w * 0.95, y - h * 0.9, -w, y - dn); g.closePath(); };
      g.fillStyle = '#2a0a18'; shape(); g.fill(); g.save(); shape(); g.clip();
      g.fillStyle = '#9b3040'; el(g, 0, y - h * 1.15, w * 0.6, h * 0.5);
      g.fillStyle = '#f2f3fa'; g.fillRect(-w, y + 0.0045 + h * 0.2 - 0.004 - 0.003 * sq - h * 0.12, 2 * w, 0.02);
      if (sq > 0.5) { g.fillRect(-w, y - h * 1.3, 2 * w, h * 0.42 + 0.0015); if (e.mo < 0.5) { g.fillRect(-w, y - h * 1.2, 2 * w, h * 1.6); g.strokeStyle = '#6a5068'; g.lineWidth = 0.0006; g.beginPath(); g.moveTo(-w, y - h * 0.35); g.lineTo(w, y - h * 0.35); for (let i = -4; i <= 4; i++) { g.moveTo(i * w * 0.22, y + h); g.lineTo(i * w * 0.22, y - h * 1.2); } g.globalAlpha = 0.45; g.stroke(); g.globalAlpha = 1; } }
      g.restore(); g.strokeStyle = L.lash; g.lineWidth = 0.0011; shape(); g.stroke();
    } else {
      g.strokeStyle = L.lash; g.lineWidth = 0.0012; g.beginPath(); g.moveTo(-w * 0.85, y - dn); g.quadraticCurveTo(-w * 0.2, y + 0.0014, w * 0.35, y + sm * 0.35); g.quadraticCurveTo(w * 0.8, y + sm * 0.7, w * 0.95, y - dn + sm * 1.4); g.stroke();
      g.lineWidth = 0.0019; g.beginPath(); g.moveTo(-w * 0.85, y - dn); g.lineTo(-w * 0.72, y - dn * 0.6); g.stroke();
      if (sm > 0) { g.lineWidth = 0.0009; g.beginPath(); g.moveTo(w * 1.02, y + sm * 1.9); g.quadraticCurveTo(w * 1.16, y + sm, w * 1.05, y - 0.001); g.stroke(); }
    }
    g.strokeStyle = L.crease; g.globalAlpha = 0.55; g.lineWidth = 0.0009; g.beginPath(); g.moveTo(-0.0055, y - 0.0095 - e.mo * 0.018); g.quadraticCurveTo(0, y - 0.0112 - e.mo * 0.018, 0.0055, y - 0.0095 - e.mo * 0.018); g.stroke(); g.globalAlpha = 1;
  }
  scratches(g, d) {
    g.lineCap = 'butt';
    const cut = (x0, y0, x1, y1, w) => { const nx = -(y1 - y0), ny = x1 - x0, l = Math.hypot(nx, ny), mx = (x0 + x1) / 2 + nx / l * w, my = (y0 + y1) / 2 + ny / l * w; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(mx, my, x1, y1); g.quadraticCurveTo((x0 + x1) / 2 - nx / l * w, (y0 + y1) / 2 - ny / l * w, x0, y0); g.fill(); };
    g.fillStyle = '#a3142c';
    cut(0.036, 0.068, 0.061, 0.0585, 0.0014);
    if (d > 0.5) { cut(-0.05, 0.063, -0.034, 0.0535, 0.0012); cut(-0.047, 0.057, -0.037, 0.0505, 0.0009); g.fillRect(0.044, 0.0545, 0.0011, 0.0095); }
    if (d > 0.8) { cut(0.0185, 0.0245, 0.0225, 0.0115, 0.0011); cut(-0.012, 0.1255, -0.032, 0.1305, 0.0013); }
  }
}
const el = (g, x, y, rx, ry) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); };
