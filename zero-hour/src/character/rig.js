// Skeleton: pose description -> world matrix of every bone.
// Poses are authored with IK targets (hands, feet) plus pelvis/spine/head angles.
import * as THREE from 'three';
import { clamp } from '../core/math.js';

export const BONES = ['hips', 'spine', 'chest', 'neck', 'head',
  'armL', 'foreL', 'fistL', 'openL', 'thighL', 'shinL', 'footL',
  'armR', 'foreR', 'fistR', 'openR', 'thighR', 'shinR', 'footR'];
export const B = Object.fromEntries(BONES.map((n, i) => [n, i]));

// Rest-pose dimensions in metres (about 7.4 heads tall).
export const D = {
  hipY: 0.97, spineY: 1.07, chestY: 1.22, neckY: 1.455, headY: 1.525,
  shX: 0.175, shY: 1.415, hipX: 0.092, hipJ: 0.935,
  uArm: 0.285, fArm: 0.255, thigh: 0.43, shin: 0.42, ankle: 0.085,
};
/** Proportions -> joint positions of the rest pose. Films can pass their own overrides per character. */
export function makeBody(over = {}) {
  const d = { ...D, ...over }, D0 = d, kneeY = d.hipJ - d.thigh, wristY = d.shY - d.uArm - d.fArm;
  const REST = {
  hips: [0, D0.hipY, 0], spine: [0, D0.spineY, 0], chest: [0, D0.chestY, 0], neck: [0, D0.neckY, -0.008], head: [0, D0.headY, 0.004],
  };
  for (const [s, k] of [['L', 1], ['R', -1]]) {
  REST['arm' + s] = [k * D0.shX, D0.shY, 0];
  REST['fore' + s] = [k * D0.shX, D0.shY - D0.uArm, 0];
  REST['fist' + s] = REST['open' + s] = [k * D0.shX, wristY, 0];
  REST['thigh' + s] = [k * D0.hipX, D0.hipJ, 0];
  REST['shin' + s] = [k * D0.hipX, kneeY, 0];
  REST['foot' + s] = [k * D0.hipX, D0.ankle, 0];
  }
  return { D: d, REST, head: over.head ?? HEAD };
}

const HEAD = 1.12; // slightly enlarged head: anime proportions
export const BODY = makeBody(), REST = BODY.REST;

/** Neutral pose. Angles are radians [pitch, yaw, roll]; hand x is outward, foot x is outward. */
export const NEUTRAL = {
  p: [0, 0, 0], yaw: [0], tilt: [0, 0, 0],
  hip: [0, 0, 0], hr: [0, 0, 0], sp: [0, 0, 0], hd: [0, 0, 0],
  hl: [0.07, -0.5, 0.06], hr_: [0.07, -0.5, 0.06],
  el: [0.45, -0.3, -0.85], er: [0.45, -0.3, -0.85],
  sd: [0.1, -0.35, 0.9],
  fl: [0.13, 0, 0.02, 0.25, 0], fr: [0.13, 0, -0.04, 0.35, 0],
  kn: [0.18, 0.18],
  two: [0], open: [0, 0], plant: [1], limp: [0],
};
export const POSE_KEYS = Object.keys(NEUTRAL);
export const pose = (o = {}, base = NEUTRAL) => {
  const out = {};
  for (const k of POSE_KEYS) out[k] = (o[k] ?? base[k]).slice();
  return out;
};
export const clonePose = p => pose(p);
export function lerpPose(a, b, t, out) {
  for (const k of POSE_KEYS) {
    const x = a[k], y = b[k], o = out[k];
    for (let i = 0; i < o.length; i++) o[i] = x[i] + (y[i] - x[i]) * t;
  }
  return out;
}

const V = () => new THREE.Vector3();
const M = () => new THREE.Matrix4();
const m1 = M(), m2 = M(), q = new THREE.Quaternion(), eu = new THREE.Euler(0, 0, 0, 'YXZ');
const a = V(), b = V(), c = V(), d = V(), x = V(), y = V(), z = V(), pole = V(), one = new THREE.Vector3(1, 1, 1), zero = new THREE.Vector3(1e-4, 1e-4, 1e-4);

const rot = (out, r, k = 1) => out.makeRotationFromEuler(eu.set(r[0] * k, r[1] * k, r[2] * k));
const joint = (out, parent, off, r, k) => out.copy(parent).multiply(m1.makeTranslation(off[0], off[1], off[2])).multiply(rot(m2, r, k));

function limbMatrix(out, from, to, zDir) {
  y.subVectors(from, to).normalize();
  z.copy(zDir).addScaledVector(y, -zDir.dot(y)).normalize();
  x.crossVectors(y, z);
  return out.makeBasis(x, y, z).setPosition(from);
}

/** Analytic two-bone IK. `poleDir` is where the middle joint points; zSign flips hinge axis (arm vs leg). */
function ik(mUp, mLow, end, S, T, l1, l2, poleDir, zSign) {
  d.subVectors(T, S);
  const len = clamp(d.length(), Math.abs(l1 - l2) + 0.02, (l1 + l2) * 0.998);
  d.normalize();
  pole.copy(poleDir).addScaledVector(d, -poleDir.dot(d)).normalize();
  const ca = (l1 * l1 + len * len - l2 * l2) / (2 * l1 * len), sa = Math.sqrt(Math.max(0, 1 - ca * ca));
  const mid = c.copy(S).addScaledVector(d, l1 * ca).addScaledVector(pole, l1 * sa).clone();
  end.copy(S).addScaledVector(d, len);
  pole.multiplyScalar(zSign);
  limbMatrix(mUp, S, mid, pole);
  limbMatrix(mLow, mid, end, pole);
}

export class Rig {
  constructor(scale = 1, body = BODY) {
    this.scale = scale; this.body = body;
    this.m = BONES.map(() => M());
    this.base = M();
    this.sword = M();
    this.end = V();
  }
  get(n) { return this.m[B[n]]; }
  /** World position of a point given in rest-pose coordinates relative to a bone's joint. */
  point(n, off, out = V()) { return out.set(off[0], off[1], off[2]).applyMatrix4(this.get(n)); }

  solve(p) {
    const { m, base } = this, s = this.scale, D = this.body.D, HEAD = this.body.head;
    base.makeTranslation(p.p[0], p.p[1], p.p[2]).multiply(m1.makeRotationY(p.yaw[0])).multiply(m1.makeScale(s, s, s));
    let hy = D.hipY + p.hip[1];
    // Keep planted feet reachable: sink the pelvis instead of over-stretching the legs.
    if (p.plant[0] > 0.5) {
      const L = (D.thigh + D.shin) * 0.985;
      for (const [f, k] of [[p.fl, 1], [p.fr, -1]]) {
        const dx = f[0] * k - (p.hip[0] + D.hipX * k), dz = f[2] - p.hip[2];
        const h = Math.sqrt(Math.max(0.04, L * L - dx * dx - dz * dz)) + D.ankle + f[1] + (D.hipY - D.hipJ);
        hy = Math.min(hy, h);
      }
    }
    base.multiply(m1.makeTranslation(p.hip[0], hy, p.hip[2])).multiply(rot(m2, p.tilt));
    const hips = m[B.hips].copy(base).multiply(rot(m2, p.hr));
    base.multiply(m1.makeTranslation(-p.hip[0], -hy, -p.hip[2]));
    joint(m[B.spine], hips, [0, D.spineY - D.hipY, 0], p.sp, 0.45);
    const chest = joint(m[B.chest], m[B.spine], [0, D.chestY - D.spineY, 0], p.sp, 0.55);
    joint(m[B.neck], chest, [0, D.neckY - D.chestY, -0.008], p.hd, 0.35);
    joint(m[B.head], m[B.neck], [0, D.headY - D.neckY, 0.012], p.hd, 0.65).scale(b.set(HEAD, HEAD, HEAD));

    // Right arm first: the left hand may need to grab the sword hilt.
    this.arm('R', -1, p.hr_, p.er, p, null);
    const grip = p.two[0] > 0.01 ? a.set(0, -0.075, -0.115).applyMatrix4(m[B.fistR]).clone() : null;
    this.arm('L', 1, p.hl, p.el, p, grip);
    this.leg('L', 1, p.fl, p.kn[0]);
    this.leg('R', -1, p.fr, p.kn[1]);
    return this;
  }

  arm(sd, k, h, e, p, grip) {
    const { m } = this, chest = m[B.chest], s = this.scale, D = this.body.D;
    const reach = Math.hypot(h[0], h[1], h[2]) || 1, lift = clamp(h[1] / reach + 0.2) * 0.045;
    const S = V().set(k * (D.shX + clamp(h[0] / reach) * 0.01), D.shY - D.chestY + lift, clamp(h[2] / reach) * 0.03).applyMatrix4(chest);
    const T = V().set(k * (D.shX + h[0]), D.shY - D.chestY + h[1], h[2]).applyMatrix4(chest);
    if (grip) {
      // Aim the wrist so that the palm meets the grip.
      const w = b.subVectors(S, grip).normalize().multiplyScalar(0.075 * s).add(grip);
      T.lerp(w, p.two[0]);
    }
    const poleW = V().set(k * e[0], e[1], e[2]).transformDirection(chest);
    ik(m[B['arm' + sd]], m[B['fore' + sd]], this.end, S, T, D.uArm * s, D.fArm * s, poleW, -1);
    // Hand: blade (local +z) follows the requested direction, knuckles follow the forearm.
    const fore = m[B['fore' + sd]], hand = M();
    y.setFromMatrixColumn(fore, 1).normalize();
    if (sd === 'R' || p.two[0] > 0.5) {
      const dir = V().set(-p.sd[0], p.sd[1], p.sd[2]).normalize().transformDirection(chest);
      const yy = V().copy(y).addScaledVector(dir, -y.dot(dir));
      if (yy.lengthSq() < 0.05) yy.setFromMatrixColumn(fore, 2).negate().addScaledVector(dir, 0);
      yy.addScaledVector(dir, -yy.dot(dir)).normalize();
      x.crossVectors(yy, dir);
      hand.makeBasis(x, yy, dir);
    } else {
      hand.extractRotation(fore);
    }
    hand.setPosition(this.end).multiply(m1.makeScale(s, s, s));
    const op = p.open[sd === 'L' ? 0 : 1] > 0.5;
    m[B['fist' + sd]].copy(hand).scale(op ? zero : one);
    m[B['open' + sd]].copy(hand).scale(op ? one : zero);
    if (sd === 'R') this.sword.copy(hand).multiply(m1.makeTranslation(0, -0.075, 0));
    for (const n of ['arm', 'fore']) m[B[n + sd]].scale(b.set(s, s, s));
  }

  leg(sd, k, f, kn) {
    const { m, base } = this, s = this.scale, D = this.body.D;
    const S = V().set(k * D.hipX, D.hipJ - D.hipY, 0).applyMatrix4(m[B.hips]);
    const T = V().set(k * f[0], D.ankle + f[1], f[2]).applyMatrix4(base);
    const yaw = k * f[3];
    const poleW = V().set(Math.sin(yaw) * 0.8 + k * kn, 0.12, Math.cos(yaw)).transformDirection(base);
    ik(m[B['thigh' + sd]], m[B['shin' + sd]], this.end, S, T, D.thigh * s, D.shin * s, poleW, 1);
    m[B['foot' + sd]].copy(base).setPosition(this.end)
      .multiply(rot(m2, [f[4], yaw, 0]));
    for (const n of ['thigh', 'shin']) m[B[n + sd]].scale(b.set(s, s, s));
  }
}
