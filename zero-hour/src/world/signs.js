// Neon signage painted at runtime. All shop names are generic words invented for this set.
import * as THREE from 'three';
import { rng } from '../core/math.js';
export const JP = '"ZH Mincho","Hiragino Mincho ProN","Yu Mincho","Noto Serif CJK JP",IPAMincho,IPAGothic,serif';
export const GO = '"ZH Gothic","Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP",IPAGothic,Unifont,sans-serif';
const RED = '#ff2f4a', BLUE = '#36a6ff', VIO = '#a56bff', PINK = '#ff4f9a', CY = '#5fe0ff';
const V = [['零時', RED], ['酒場', BLUE], ['夜市', VIO], ['電脳街', CY], ['薬局', BLUE], ['喫茶', PINK], ['質屋', RED], ['雨宿', CY], ['居酒屋', RED], ['深夜食堂', VIO], ['旅館', BLUE], ['占い', PINK]];
const HZ = [['ラーメン', RED], ['カラオケ', PINK], ['東九区', BLUE], ['NEON', CY], ['ホテル月', VIO], ['HOTEL', RED], ['二十四時', CY], ['劇場', RED]];
/** Atlas: vertical signs in the first two rows, horizontal ones in the last. */
export function signAtlas() {
  const cv = document.createElement('canvas'), W = cv.width = 2048, H = cv.height = 2048, g = cv.getContext('2d'), cells = []; g.fillStyle = '#04050c'; g.fillRect(0, 0, W, H);
  const neon = (txt, x, y, w, h, col, vertical, i) => {
    const solid = i % 3 === 1; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
    g.fillStyle = solid ? col : '#070914'; g.fillRect(x, y, w, h);
    g.strokeStyle = solid ? '#0a0a16' : col; g.lineWidth = 9; g.shadowColor = col; g.shadowBlur = solid ? 0 : 26; g.strokeRect(x + 16, y + 16, w - 32, h - 32);
    g.fillStyle = solid ? '#0a0a18' : '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const n = [...txt], s = vertical ? Math.min(w * 0.72, (h - 70) / n.length * 0.95) : Math.min(h * 0.62, (w - 60) / n.length * (/[A-Z]/.test(txt) ? 1.25 : 0.98)); g.font = `900 ${s}px ${GO}`;
    for (let k = 0; k < (solid ? 1 : 3); k++) { if (vertical) n.forEach((c, j) => g.fillText(c === 'ー' ? '｜' : c, x + w / 2, y + 40 + (h - 80) * (j + 0.5) / n.length)); else g.fillText(txt, x + w / 2, y + h / 2 + 4); }
    g.shadowBlur = 0; const R = rng(i + 5); g.globalAlpha = 0.5; g.fillStyle = '#04050c'; for (let k = 0; k < 7; k++) g.fillRect(x + R() * w, y + R() * h, R() * 40, 3 + R() * 7);
    g.restore(); cells.push({ u: x / W, v: 1 - (y + h) / H, w: w / W, h: h / H, col, vertical, asp: w / h });
  };
  V.forEach(([t, c], i) => neon(t, (i % 12) * 170, 0, 166, 690, c, true, i));
  V.forEach(([t], i) => neon(t, (i % 12) * 170, 700, 166, 560, [BLUE, RED, CY, PINK, RED, VIO, BLUE, RED, VIO, CY, PINK, BLUE][i], true, i + 1));
  HZ.forEach(([t, c], i) => neon(t, (i % 4) * 512, 1270 + Math.floor(i / 4) * 210, 504, 200, c, false, i));
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; return { tex, cells };
}
