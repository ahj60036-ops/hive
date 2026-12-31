// Animation state machine: turns a list of pose keys into a continuous, seekable pose function.
import { POSES } from '../character/poses.js';
import { NEUTRAL, POSE_KEYS, pose, lerpPose } from '../character/rig.js';
import { EASE, clamp, noise1, TAU, smooth } from '../core/math.js';
import { EXPR } from '../character/face.js';
import { worldAt } from './time.js';

export class Animator {
  constructor(prefix, seed, { poses = POSES, world = worldAt } = {}) { this.poses = poses; this.world = world; this.prefix = prefix; this.seed = seed; this.keys = []; this.runs = []; this.faces = []; this.tmp = pose(); this.shakes = []; }
  /** key(t, 'Pose', {overrides}, ease). Root position and yaw carry over when omitted. ease 'cut' starts a new take. */
  key(t, name, over = {}, ease = 'io') {
    const last = this.keys[this.keys.length - 1], base = this.poses[this.prefix + name]; if (!base) throw new Error('pose ' + name);
    const p = pose({ ...over }, base); if (!over.p && last) p.p = last.pose.p.slice(); if (!over.yaw && last) p.yaw = last.pose.yaw.slice(); if (!over.tilt && over.keepTilt && last) p.tilt = last.pose.tilt.slice();
    this.keys.push({ t, pose: p, ease, start: ease === 'cut' || !last ? t : last.start }); return this;
  }
  run(t0, t1, hz = 3.2, stride = 0.46) { this.runs.push({ t0, t1, hz, stride }); return this; }
  shake(t0, t1, a) { this.shakes.push({ t0, t1, a }); return this; }
  face(t, name, over = {}, d = 0.09) { this.faces.push({ t, e: { ...EXPR[name], ...over }, d }); return this; }
  index(t) { const K = this.keys; let a = 0, b = K.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (K[m].t <= t) a = m; else b = m - 1; } return a; }
  take(t) { return this.keys[this.index(t)].start; }
  sample = (t, out = pose()) => {
    const K = this.keys, i = this.index(t), A = K[i], C = K[i + 1];
    if (!C || C.ease === 'cut') lerpPose(A.pose, A.pose, 0, out);
    else {
      const u = clamp((t - A.t) / (C.t - A.t)), e = EASE[C.ease](u); lerpPose(A.pose, C.pose, e, out);
      // Stepping: a foot that travels lifts off the ground.
      if (out.plant[0] > 0.5) for (const f of ['fl', 'fr']) { const d = Math.hypot(A.pose[f][0] - C.pose[f][0], A.pose[f][2] - C.pose[f][2]); out[f][1] += Math.min(0.12, d * 0.22) * Math.sin(Math.PI * clamp(e)); }
    }
    const w = this.world(t), b = Math.sin(w * 2.1 + this.seed) * 0.011; out.sp[0] += b; out.hip[1] += b * 0.35; out.hl[1] += b * 0.5; out.hr_[1] += b * 0.5; out.hd[1] += noise1(w * 0.5, this.seed) * 0.03; out.hd[2] += noise1(w * 0.4, this.seed + 3) * 0.02;
    for (const r of this.runs) if (t >= r.t0 && t < r.t1) {
      const ph = w * r.hz * TAU, k = Math.min(1, smooth(r.t0, r.t0 + 0.08, t)), z = (p) => Math.cos(p) * r.stride, y = p => Math.max(0, Math.sin(p)) ** 0.8 * 0.36, pit = p => (Math.sin(p) > 0 ? 0.9 * Math.sin(p) : 0) - 0.25 * Math.max(0, Math.cos(p));
      for (const [f, o] of [['fl', 0], ['fr', Math.PI]]) { const p = ph + o; out[f][0] += (0.09 - out[f][0]) * k; out[f][1] += (y(p) - out[f][1]) * k; out[f][2] += (z(p) - 0.12 - out[f][2]) * k; out[f][3] += (0.05 - out[f][3]) * k; out[f][4] += (pit(p) - out[f][4]) * k; }
      out.hip[1] += Math.abs(Math.sin(ph)) * 0.05 * k; out.hr[1] += Math.cos(ph) * 0.16 * k; out.sp[1] -= Math.cos(ph) * 0.2 * k;
    }
    for (const s of this.shakes) if (t >= s.t0 && t < s.t1) { const q = t * 38; out.p[0] += noise1(q, 1) * 0.012 * s.a; out.sp[2] += noise1(q, 2) * 0.03 * s.a; out.hr_[1] += noise1(q, 3) * 0.02 * s.a; out.hl[1] += noise1(q, 5) * 0.02 * s.a; out.hd[2] += noise1(q, 4) * 0.02 * s.a; }
    return out;
  };
  expr(t) {
    const F = this.faces; let i = F.length - 1; while (i > 0 && F[i].t > t) i--; const A = F[Math.max(0, i - 1)].e, C = F[i], k = i ? smooth(0, 1, (t - C.t) / C.d) : 1, o = {};
    for (const q in C.e) o[q] = A[q] + (C.e[q] - A[q]) * k;
    const bl = (t * 0.37 + this.seed * 0.31) % 1; if (o.open > 0.5 && o.open < 0.9 && bl < 0.035) o.open *= Math.abs(bl / 0.035 * 2 - 1); // blink
    o.gx += noise1(t * 1.3, this.seed) * 0.05; return o;
  }
}
export { NEUTRAL, POSE_KEYS };
