// Acting: pose keys, walks and faces of the opening.
import { Animator } from '../../../zero-hour/src/film/animator.js';
import { pose } from '../../../zero-hour/src/character/rig.js';
import { noise1, TAU } from '../../../zero-hour/src/core/math.js';
import { P } from '../character/poses.js';
import { CUT, STOP, TING, WALK, walkK, travelled, worldAt, SX, NX, PZ, FLOORY, clamp, smooth } from './timeline.js';
const R = Math.PI / 2;

class Actor extends Animator {
  constructor(prefix, seed, walks, style) { super(prefix, seed, { poses: P, world: worldAt }); this.walks = walks; this.style = style; const base = this.sample; this.sample = (t, out = pose()) => this.walk(t, base(t, out)); }
  walk(t, o) {
    const s = this.style; for (const w of this.walks) {
      if (this.take(t) !== w.take || t < w.t0 || t > w.t1 + 1.2) continue;
      const k = walkK(w, t), ph = (t - w.t0) * w.hz, S = w.v * w.stance / w.hz, L = (a, b) => a + (b - a) * k;
      if (t < w.t1 + 0.55) { o.p[0] = w.x; o.p[2] = w.z + travelled(w, t); } if (k <= 0) continue;
      for (const [f, off, i] of [['fl', 0, 0], ['fr', 0.5, 1]]) {
        const u = (((ph - off) % 1) + 1) % 1; let z, y = 0, pit = 0;
        if (u < w.stance) { const q = u / w.stance; z = S * (0.5 - q); pit = q < 0.16 ? -0.30 * (1 - q / 0.16) : q > 0.72 ? 0.55 * ((q - 0.72) / 0.28) ** 1.5 : 0; y = q > 0.72 ? 0.055 * ((q - 0.72) / 0.28) ** 1.5 : 0; }
        else { const q = (u - w.stance) / (1 - w.stance), e = q * q * (3 - 2 * q); z = S * (-0.5 + e); y = w.lift * Math.sin(Math.PI * q ** 0.8) + 0.055 * (1 - q) ** 2; pit = 0.55 * (1 - q) ** 1.4 * (1 - q * 0.4) - 0.30 * q ** 3; }
        o[f][0] = L(o[f][0], s.wide); o[f][1] = L(o[f][1], y); o[f][2] = L(o[f][2], z); o[f][3] = L(o[f][3], s.toe); o[f][4] = L(o[f][4], pit);
      }
      const c = Math.cos(ph * TAU), sn = Math.sin(ph * TAU), c2 = Math.cos(ph * 2 * TAU);
      o.hip[1] += -s.bob * c2 * k - s.sink * k; o.hip[0] += s.sway * Math.sin(ph * TAU + 0.6) * k; o.hr[1] += -s.twist * c * k; o.hr[2] += s.roll * Math.sin(ph * TAU + 0.5) * k; o.sp[1] += s.twist * 1.7 * c * k; o.sp[2] -= s.roll * 1.2 * Math.sin(ph * TAU + 0.5) * k; o.hd[1] -= s.twist * 0.7 * c * k; o.hd[0] += 0.02 * c2 * k;
      o.hl[2] += -s.arm * c * k; o.hl[1] += s.arm * 0.22 * Math.abs(c) * k; o.hr_[2] += s.armR * c * k; o.hr_[1] += s.armR * 0.22 * Math.abs(c) * k; void sn;
    }
    return o;
  }
}
const pS = (x, z) => [x, FLOORY, z];
export const sahab = new Actor('s', 3, WALK.sahab, { wide: 0.055, toe: 0.05, bob: 0.014, sink: 0.015, sway: 0.022, twist: 0.10, roll: 0.045, arm: 0.15, armR: 0.05 });
export const nimr = new Actor('n', 8, WALK.nimr, { wide: 0.175, toe: 0.28, bob: 0.028, sink: 0.02, sway: 0.045, twist: 0.13, roll: 0.055, arm: 0.17, armR: 0.17 });

// ── Sahab ──
sahab.key(0, 'Walk', { p: pS(-6.2, -30), yaw: [0] }, 'cut').key(11.95, 'Walk', { p: pS(-6.2, -9.6), yaw: [0] }, 'cut')
  .key(CUT.front, 'Walk', {}, 'cut').key(19.3, 'Walk', { p: pS(-6.2, -2.477) }).key(20.2, 'Idle')
  .key(CUT.face, 'Listen', { p: pS(-6.2, -2.4), yaw: [0.18] }, 'cut').key(21.9, 'Listen').key(22.7, 'Idle', { hd: [0.0, 0.34, 0], hr: [0, 0.10, 0.02], yaw: [0.18] })
  .key(CUT.wide, 'Idle', { p: pS(SX, PZ), yaw: [R], hd: [0.04, 0, 0] }, 'cut').key(CUT.ting - 0.02, 'Idle', { hd: [0.04, 0, 0] })
  .key(CUT.ting, 'Idle', { p: pS(SX, PZ), yaw: [R - 0.2] }, 'cut').key(39.0, 'Strike', { hl: [0.02, -0.02, 0.24] }).key(TING - 0.12, 'Strike', { hl: [-0.05, 0.05, 0.25] }).key(TING, 'Strike', { hl: [-0.125, 0.085, 0.300] }, 'in').key(TING + 0.2, 'Strike', { hl: [-0.10, 0.03, 0.38] }, 'out')
  .key(STOP - 0.1, 'Strike', { hl: [-0.06, 0.02, 0.34] }).key(STOP, 'Strike', { hl: [-0.235, 0.11, 0.40], open: [0, 0] }, 'in')
  .key(CUT.still, 'Strike', { p: pS(SX, PZ), yaw: [R], hl: [-0.235, 0.11, 0.40], open: [0, 0] }, 'cut').key(41.6, 'Strike', { hl: [-0.235, 0.11, 0.40], open: [0, 0] }).key(43.4, 'Point', { hl: [0.12, -0.45, -0.05], open: [0, 0] }).key(CUT.title, 'Point', { hl: [0.12, -0.45, -0.05], open: [0, 0] });
sahab.face(0, 'calm').face(20.4, 'closed').face(CUT.face, 'closed', {}, 0.01).face(22.15, 'focus', { brow: 0.35, open: 0.92, gx: 0.55 }, 0.16).face(CUT.wide, 'calm').face(CUT.ting, 'calm', { gy: -0.35, open: 0.7 }).face(STOP, 'focus', { brow: 0.5, open: 0.9 }, 0.12);

// ── Nimr ── (after STOP his clock is frozen: see director)
nimr.key(0, 'Walk', { p: pS(3.5, -13.4), yaw: [0] }, 'cut').key(23.15, 'Walk', { p: pS(3.5, -13.4), yaw: [0] }, 'cut').key(CUT.bell, 'Walk', { p: pS(5.4, -1.6) }, 'cut').key(28.6, 'Walk', { p: pS(5.4, -0.55) }).key(29.6, 'Idle', { p: pS(5.4, -0.55), yaw: [-0.45], hd: [0.05, -0.2, 0] }).key(30.6, 'Idle', { yaw: [-0.55], hd: [0.16, -0.10, 0.08] })
  .key(CUT.wide, 'Idle', { p: pS(NX, PZ), yaw: [-R], hd: [0.03, 0, 0] }, 'cut').key(33.6, 'Idle', { hd: [0.03, 0, 0] }).key(34.4, 'Idle', { hd: [0.03, 0, 0.16], sp: [0.0, 0, 0.05] })
  .key(CUT.laugh, 'Idle', { p: pS(NX, PZ), yaw: [-R], hd: [0.10, 0, 0.05] }, 'cut').key(35.5, 'Laugh', { hd: [-0.12, 0.05, 0.05] }).key(36.4, 'Laugh', { hd: [-0.26, 0.05, -0.02] }).key(37.4, 'Open').key(CUT.ting, 'Open').key(STOP + 0.2, 'Open', { hd: [0.05, 0.02, -0.12], sp: [-0.24, 0, 0] }).key(DURATION_END(), 'Open', { hd: [0.05, 0.02, -0.12], sp: [-0.24, 0, 0] });
function DURATION_END() { return 60; }
nimr.shake(35.4, 37.3, 0.9);
nimr.face(0, 'calm', { open: 0.6 }).face(28.9, 'smirk', { open: 0.5, mo: 0 }).face(30.2, 'smirk', { open: 0.78, mo: 0.10 }, 0.35).face(CUT.wide, 'smirk').face(35.4, 'shout', { smirk: 1, mo: 0.75, open: 0.62, brow: 0.5 }, 0.2).face(37.0, 'smirk', { mo: 0.3, open: 0.8 }, 0.3).face(38, 'smirk', { mo: 0.35, open: 0.85 });
/** Laughter pumps the chest. */
const ns = nimr.sample; nimr.sample = (t, out) => { const o = ns(t, out), k = smooth(35.3, 35.6, t) * (1 - smooth(36.9, 37.4, t)); if (k > 0) { const h = Math.max(0, Math.sin(t * 26)) * k; o.sp[0] += 0.05 * h; o.hd[0] -= 0.05 * h; o.hip[1] -= 0.008 * h; o.hl[1] += 0.03 * h; o.hr_[1] += 0.03 * h; } return o; };
export { noise1, clamp };
