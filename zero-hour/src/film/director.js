// Orchestrates one frame: clock -> poses -> lights -> effects -> camera -> render.
import * as THREE from 'three';
import { G } from '../core/globals.js';
import { Post } from '../core/post.js';
import { Kai, Ren } from '../character/fighter.js';
import { pose } from '../character/rig.js';
import { buildSky } from '../world/sky.js';
import { buildCity } from '../world/city.js';
import { Ground, MAX_CRATERS } from '../world/ground.js';
import { Weather } from '../world/weather.js';
import { Particles } from '../fx/particles.js';
import { Ribbons } from '../fx/ribbons.js';
import { Energy } from '../fx/energy.js';
import { kai as aK, ren as aR } from './choreography.js';
import { camera, shotAt } from './shots.js';
import { worldAt, rateAt, rainAt, DURATION } from './time.js';
import { T, LIGHTNING, flashAt, cratersAt, groundY, impactAt, SHOCKS, HITS, comet } from './events.js';
import { bakeBursts } from './bursts.js';
import { clamp, smooth, lerp, hit, noise1, hash } from '../core/math.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const RED = [1, 0.07, 0.12], BLUE = [0.10, 0.42, 1], ICE = [0.35, 0.7, 1];

export class Director {
  constructor(renderer, opts = {}) {
    this.r = renderer; this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(40, 16 / 9, 0.08, 700); this.cam2 = this.cam.clone();
    this.post = new Post(renderer, opts); this.kai = new Kai(); this.ren = new Ren(); this.sky = buildSky(); this.city = buildCity(); this.ground = new Ground(); this.weather = new Weather();
    this.parts = new Particles(worldAt); this.rib = new Ribbons(); this.en = new Energy();
    this.poses = { kai: pose(), ren: pose() }; this.pKai = this.wrap(aK, 1); this.pRen = this.wrap(aR, -1);
    bakeBursts(this.parts, { kai: this.pKai, ren: this.pRen, rigK: this.kai.probe, rigR: this.ren.probe }); this.parts.build();
    this.scene.add(this.sky, this.city, this.ground.mesh, this.weather, this.kai, this.ren, this.parts, this.en, this.rib);
    this.lastShot = -1; this.lastT = 0; this.shotName = '';
  }
  /** Adds terrain height and the aerial-duel flight path on top of the authored poses. */
  wrap(anim, side) {
    const out = pose(), a = V(), b = V();
    return t => {
      anim.sample(t, out);
      if (t >= HITS[0][0] && t < 41) { comet(t, side, a); comet(t - 0.03, side, b); out.p[0] = a.x; out.p[1] = a.y - 1; out.p[2] = a.z; out.yaw[0] = Math.atan2(a.x - b.x, a.z - b.z); out.tilt[0] = 0.5; }
      else { const g = groundY(out.p[0], out.p[2], t); out.p[1] += g * (1 - smooth(0.3, 1.5, out.p[1])); }
      return out;
    };
  }
  resize(w, h) { this.post.resize(w, h); this.ground.resize(w, h); }

  wind = (t, out) => {
    const k = T.kAura(t), r = T.rAura(t), up = Math.max(0, Math.max(k, r) - 0.6);
    out.set(0.62 + 0.3 * noise1(t * 0.7, 2), 0.05 + up * 1.5, 0.22);
    out.x += -2.2 * hit(15.15, t, 2.2) * (t < 17) + 2.4 * hit(21.05, t, 2) * (t < 23) * -1 - 2.6 * hit(31.5, t, 1.2) * (t < 33.5) * -1 + 1.4 * smooth(34.6, 35.6, t) * (1 - smooth(38.2, 38.8, t)) + 3 * hit(51.25, t, 0.5) * (t < 54.2);
    return out;
  };
  /** Each fighter is blown away from the centre during the clash. */
  windFor(side) { return (t, out) => { this.wind(t, out); const c = smooth(47.6, 47.7, t) * (1 - smooth(50.6, 50.65, t)); out.x += side * (3.4 * c + 2.6 * smooth(45, 45.6, t) * (1 - smooth(46.6, 46.7, t))); out.y += 0.5 * c; if (t > 26 && t < 28.2 && side < 0) out.x += -0.9; return out; }; }

  update(t) {
    t = clamp(t, 0, DURATION - 1e-3);
    const { kai, ren, en, rib } = this, w = worldAt(t), rate = rateAt(t), shot = shotAt(t), cut = shot.i !== this.lastShot || t < this.lastT || t - this.lastT > 0.3;
    G.uT.value = t; G.uW.value = w; G.uFlash.value = (t > 51.2 && t < 54.2 ? 0.45 * (1 - smooth(51.4, 52.4, t)) : flashAt(t)); G.uRift.value = T.rift(t); G.uClear.value = T.clear(t);
    this.city.power.value = T.power(t) * (t > 34.7 && t < 38 ? 0.6 + 0.4 * noise1(t * 20) : 1); this.city.shatter.value = smooth(47.7, 51.4, t);

    // Fighters.
    kai.bladeU.uOn.value = T.blade(t); kai.bladeU.uPow.value = (0.9 + T.kGlow(t) * 0.18) * (t > 56.7 && t < 57.4 ? (hash(Math.floor(t * 22)) > 0.45 ? 1 : 0.25) : 1);
    const rf = t > 57.4 && t < 57.95 ? (hash(Math.floor(t * 20) + 3) > 0.5 ? 1 : 0.15) : 1;
    const set = (f, an, P, glow, eye, aura, side, dmg) => {
      f.u.uGlow.value = glow; f.u.uEye.value = eye; f.u.uCharge.value = Math.max(0, aura - 0.5) * 0.14; f.face.update(an.expr(t), dmg);
      const v = V(...P(t).p), q = P(Math.max(an.take(t), t - 0.014)).p, s = f.u.uSmear.value.set(v.x - q[0], v.y - q[1], v.z - q[2]).multiplyScalar(1 / 0.014), sp = s.length(), k = smooth(9, 26, sp); s.multiplyScalar(k * 0.42 / Math.max(sp, 1));
      f.update(P, t, an.take(t), an.take(t), rateAt, worldAt, this.windFor(side));
    };
    set(kai, aK, this.pKai, T.kGlow(t), T.kEye(t), T.kAura(t), -1, t < 24.9 ? 0 : t < 32 ? 0.3 : t < 47.6 ? 0.6 : 1);
    set(ren, aR, this.pRen, T.rGlow(t) * rf, T.rEye(t), T.rAura(t), 1, t < 31.5 ? 0 : t < 47.6 ? 0.6 : 1);
    const comets = t >= HITS[0][0] && t < 41;

    // Anchors for the camera.
    const kh = kai.bonePos('head', [0, 0.115, 0.03]).toArray(), rh = ren.bonePos('head', [0, 0.115, 0.03]).toArray(), kc = kai.bonePos('chest', [0, 0.05, 0]).toArray(), rc = ren.bonePos('chest', [0, 0.05, 0]).toArray();
    const kw = V().setFromMatrixPosition(kai.rig.sword).toArray(), rw = ren.bonePos('foreR', [0, -0.30, 0]).toArray();
    const c = { kh, rh, kc, rc, kw, rw, mx: (kc[0] + rc[0]) / 2 };
    this.anchors = c;
    this.frame(this.cam, camera(shot, t, c), shot.split); if (shot.split) this.frame(this.cam2, camera(shot, t, c, true), true);
    const eye = this.cam.position;

    // Lights ride on the blade and on the armour core / singularity.
    const A = V(), Bt = V(); Kai.edge(kai.rig, A, Bt); const bm = A.clone().lerp(Bt, 0.45); G.uRed.value.set(bm.x, bm.y, bm.z, T.kLight(t) * (T.blade(t) > 0.5 || t < 11.2 || t > 51 ? 1 : 1));
    const core = ren.bonePos('chest', [0, 0.13, 0.35]); let bp = core;
    const orbR = smooth(34.7, 37.0, t) * 1.45 * (1 + 0.03 * Math.sin(w * 24)), fly = clamp((t - 37.72) / 0.62), orbP = V(rw[0] + 0.05, rw[1] + 0.35 + orbR * 1.05, rw[2]);
    if (t > 37.45) orbP.lerp(V(5.0, 1.7, 0), smooth(37.45, 37.7, t)); if (fly > 0) orbP.lerp(V(-6.2, 1.2, 0), fly * fly * 0.4 + fly * 0.6);
    const orbK = t > 34.7 && t < 38.62 ? smooth(34.7, 34.95, t) * (1 - smooth(38.32, 38.42, t)) : 0; en.setOrb(orbP, Math.max(0.02, orbR), orbK); if (orbK > 0.1) bp = orbP;
    if (t > 11.5 && t < 12.4) bp = V(...rw); if (t > 21 && t < 22.4) bp = V(4.6, 0.6, 0.4);
    G.uBlue.value.set(bp.x, bp.y, bp.z, T.rLight(t) * rf);
    if (t >= 47.6 && t < 50.6) { const d = 1 - 0.55 * smooth(47.68, 47.9, t); G.uRed.value.set(-0.35, 1.4, 0.35, T.kLight(t) * d); G.uBlue.value.set(0.35, 1.4, 0.35, T.rLight(t) * d); }
    if (t >= 51.2 && t < 54.2) { const h = 6 + (t - 51.2) * 6; G.uRed.value.set(-7, h, 0, T.kLight(t)); G.uBlue.value.set(7, h, 0, T.rLight(t)); }
    if (shot.i === 5 || shot.name.startsWith('Ren, eyes')) G.uRed.value.w = 0; if (shot.name.startsWith('Kai, eyes') || shot.name === 'Ignition') G.uBlue.value.w = 0;
    if (t > 7.4 && t < 8.5) G.uRed.value.set(kh[0] + 0.5, kh[1] - 0.5, kh[2] + 0.5, T.kLight(t) * 1.4);

    // Ground and weather.
    const cr = cratersAt(t), gu = this.ground.u; for (let i = 0; i < MAX_CRATERS; i++) { const q = cr[i]; gu.uCr.value[i].set(q?.x ?? 0, q?.z ?? 0, q?.r ?? 1, q?.k ?? 0); if (q) gu.uCg.value[i].set(...q.c, q.g * (t > 47.6 && t < 50.6 ? 0.45 : 1)); }
    const rainK = T.rain(t); gu.uRain.value = rainK * (t > 34.4 && t < 38.6 ? 0.25 : 1); const ww = this.weather.u; ww.uFall.value = rainAt(t) * 15; ww.uLen.value = clamp(0.62 * rate, 0.018, 0.62); ww.uAmount.value = rainK; this.weather.splash.visible = !(t > 34.4 && t < 38.6) && !(t > 44.4 && t < 51.3); this.weather.rain.visible = rainK > 0.01;
    const ring = t > 51.2 && t < 54 ? [0, 0, (t - 51.2) * 24, 2.2 * (1 - smooth(52.5, 54, t))] : t > 21.04 && t < 22 ? [4.6, 0, (t - 21.04) * 11, 2 * (1 - smooth(21.3, 21.9, t))] : [0, 0, 0, 0]; gu.uRing.value.set(...ring);

    this.effects(t, w, shot, { kc, rc, rw, kw, kh, rh, orbP, orbR, orbK, comets, eye });
    this.parts.update(w, eye);
    this.lens(t, shot, c);
    const dt = Math.max(1e-3, t - this.lastT);
    this.cut = cut; this.dt = dt; this.shot = shot; this.lastShot = shot.i; this.lastT = t; this.shotName = shot.name;
  }

  frame(cam, o, split) {
    cam.position.set(...o.p); cam.up.set(0, 1, 0); cam.lookAt(...o.l); cam.rotateZ(o.r); cam.fov = o.f; cam.aspect = split ? (16 / 9) / (0.5 - this.post.p.bars.value) : 16 / 9; cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
  }

  effects(t, w, shot, c) {
    const { en, rib, kai, ren } = this; rib.begin(c.eye);
    const kR = V().setFromMatrixPosition(kai.rig.base), rR = V().setFromMatrixPosition(ren.rig.base), au = shot.split || this.cam.fov < 28.5 ? 0.22 : 1;
    en.setAura('red', c.comets ? V(c.kc[0], c.kc[1] - 1.2, c.kc[2]) : V(c.kc[0], c.kc[1] - 1.25, c.kc[2]), Math.min(1, T.kAura(t)) * au, 3.2 + T.kAura(t) * 0.9, 1.5 + T.kAura(t) * 0.5);
    en.setAura('blue', V(c.rc[0], c.rc[1] - 1.32, c.rc[2]), Math.min(1, T.rAura(t)) * au, 3.4 + T.rAura(t) * 0.9, 1.7 + T.rAura(t) * 0.5);

    // Sword smear: the blade's own path over the last tenth of a world second.
    if (T.blade(t) > 0.9 && !c.comets && !shot.split) {
      const A = [], Bv = [], t0 = aK.take(t), pr = kai.probe, n = 26, span = 0.13; let tt = t;
      for (let i = 0; i < n; i++) { if (tt < t0) break; pr.solve(this.pKai(tt)); const a = V(), b = V(); Kai.edge(pr, a, b); A.push(a); Bv.push(b); tt -= Math.min(0.02, span / n / Math.max(rateAt(tt), 0.12)); }
      if (A.length > 2) { const L = Bv[0].distanceTo(Bv[Math.min(5, Bv.length - 1)]), k = smooth(0.12, 0.6, L); if (k > 0.01) rib.strip(A, Bv, RED, u => 2.6 * k * Math.pow(1 - u, 1.4)); }
      rib.add([0, 0.25, 0.5, 0.75, 1].map(q => { const a = V(), b = V(); kai.rig && (a.set(0, 0.055 * q * q, 0.1 + Kai.BLADE * q).applyMatrix4(kai.rig.sword)); return a; }), u => 0.085 * (1 - u * 0.4), RED, 0.55 * kai.bladeU.uPow.value, 0);
    }
    // Ren's fists leave cold light behind when they move fast.
    if (!c.comets && t > 14.4 && t < 51) for (const s of ['foreR', 'foreL']) { const P = [], t0 = aR.take(t), pr = ren.probe; let tt = t; for (let i = 0; i < 14 && tt >= t0; i++) { pr.solve(this.pRen(tt)); P.push(pr.point(s, [0, -0.31, 0])); tt -= Math.min(0.02, 0.012 / Math.max(rateAt(tt), 0.12)); } if (P.length > 2) { const k = smooth(0.25, 1.0, P[0].distanceTo(P[Math.min(5, P.length - 1)])); if (k > 0.02) rib.add(P, u => 0.09 * (1 - u), BLUE, u => 2.2 * k * (1 - u)); } }
    // Kick arc.
    if (t > 24.68 && t < 25.15) { const P = [], pr = ren.probe; for (let i = 0; i < 16; i++) { const tt = Math.max(24.67, t - i * 0.009); pr.solve(this.pRen(tt)); P.push(pr.point('footR', [0, 0, 0.1])); } rib.add(P, u => 0.16 * (1 - u), BLUE, u => 3 * (1 - u) * (1 - smooth(24.9, 25.15, t))); }

    // Electricity crawling over Ren, and embers' counterpart arcs over Kai at full power.
    const arcs = (f, k, col, seed) => { const n = Math.floor(k * 5.5), q = Math.floor(t * 17), bones = ['chest', 'head', 'foreL', 'foreR', 'shinL', 'shinR', 'hips', 'armL']; for (let i = 0; i < n; i++) { const h = hash(q * 7 + i * 3 + seed), a = f.bonePos(bones[Math.floor(h * 8)]), b = f.bonePos(bones[Math.floor(hash(h * 91 + i) * 8)]); a.x += (hash(h * 13) - 0.5) * 0.5; a.z += 0.15 + (hash(h * 17) - 0.5) * 0.4; b.x += (hash(h * 23) - 0.5) * 0.9; b.y += (hash(h * 29) - 0.4) * 0.7; b.z += 0.2; if (a.distanceTo(b) < 0.15) continue; rib.bolt(a, b, { seed: h * 97 + i, jag: 0.28, width: 0.006, col, power: 3.4 * Math.min(1, k), depth: 5, forks: 1 }); } };
    if (!c.comets) { arcs(ren, Math.max(T.rAura(t) - 0.15, t > 11.88 && t < 12.4 ? 0.9 : 0) * (shot.split ? 0.4 : 1), ICE, 1); arcs(kai, Math.max(0, T.kAura(t) - 0.75) * (shot.split ? 0.4 : 0.9), RED, 5); }

    // Sky lightning.
    for (const [t0, k, [x, z]] of LIGHTNING) { const d = t - t0; if (d >= 0 && d < 0.42 && (d < 0.09 || (d > 0.12 && d < 0.3))) rib.bolt(V(x, 95, z), V(x + (hash(t0) - 0.5) * 40, 2, z + 6), { seed: t0 + (d > 0.12 ? 1 : 0), jag: 0.20, width: 0.16 + Math.abs(z) * 0.0016, col: [0.62, 0.66, 1], power: 9 * k * (1 - d * 1.8), depth: 7, forks: 5 }); }

    // ── Crimson Rift ──
    const op = (t0, d = 0.16) => { const u = clamp((t - t0) / d); return 1 - Math.pow(1 - u, 3); }, cl = (t0, d = 0.6) => smooth(t0, t0 + d, t);
    const R1 = [[30.56, [-2.4, 1.75, -0.9], 3.1, 0.42], [31.02, [0.4, 2.0, -0.2], 3.6, -0.5], [31.36, [3.0, 2.5, 0.0], 4.6, 1.35]];
    R1.forEach(([a, p, len, rz], i) => en.setRift(i, t >= a && t < 31.42 ? { pos: p, len, rz, ry: -0.95, open: op(a), k: 1 } : null));
    if (t >= 31.42 && t < 33) [[31.45, [5.4, 1.6, 0.9], 2.5, 0.5], [31.62, [6.7, 1.9, 0.7], 2.7, -0.7], [31.85, [6.1, 1.2, 1.1], 2.9, -0.12], [32.05, [6.0, 3.0, -1.4], 3.8, 1.1], [32.2, [7.6, 2.4, -1.2], 3.0, 0.2]].forEach(([a, p, len, rz], i) => en.setRift(i, t >= a ? { pos: p, len, rz, ry: -0.35, open: op(a, 0.1), close: cl(32.45 + i * 0.05, 0.5), k: 1 } : null));
    else if (t >= 34.6 && t < 37.6) [[[-3.6, 3.0, -4], 3.2, 0.5], [[0.5, 4.2, -5], 3.8, -0.3], [[9.5, 3.4, -4], 3.2, 0.9]].forEach(([p, len, rz], i) => { const g = smooth(35.0 + i * 0.35, 36.7 + i * 0.35, t); en.setRift(i, { pos: [lerp(p[0], c.orbP.x, g * g), lerp(p[1], c.orbP.y, g * g), lerp(p[2], c.orbP.z, g * g)], len: len * (1 - g * 0.8), rz: rz + g * 4, open: 1, close: g * 0.5, k: 1 - smooth(0.85, 1, g) }); });
    else if (t >= 43.8 && t < 50.6) [[[-9.5, 7.5, -13], 6.5, 0.9], [[-5.0, 11, -18], 7, -0.4]].forEach(([p, len, rz], i) => en.setRift(i, { pos: p, len, rz, open: op(43.9 + i * 0.35, 0.5), k: 1 }));
    else if (t >= 33) for (let i = 0; i < 6; i++) en.setRift(i, null);
    if (t >= 33 && t < 34.6) for (let i = 0; i < 6; i++) en.setRift(i, null); if (t >= 43.8) for (let i = 2; i < 6; i++) en.setRift(i, null);
    // Flying crescents.
    const waves = [[18.14, 18.5, [0, 1.3, 0.2], 9, 0.2, 0.55], [30.56, 31.42, [-6.2, 1.5, 0], 30, 0.45, 1.5], [31.02, 31.42, [-5.8, 1.6, 0], 34, -0.5, 1.7], [31.36, 31.7, [-5.2, 1.7, 0], 36, 1.4, 2.1], [31.46, 31.75, [-1, 1.6, 0.3], 34, 0.6, 1.5], [31.62, 32.0, [-2, 1.4, -0.2], 34, -0.6, 1.6], [31.85, 32.25, [-3, 1.5, 0.2], 34, 1.2, 1.7]];
    waves.forEach(([a, b, p, sp, roll, s], i) => { const d = worldAt(t) - worldAt(a), x = p[0] + d * sp; en.setWave(i, t >= a && t < b && x < 6.6 ? { pos: V(x, p[1], p[2]), dir: V(1, 0, 0), roll, s, k: 1.1 * Math.min(1, d * 12) } : null); });

    // ── Azure Collapse ── ruins lift off, light bends, streams fall inward.
    const lift = smooth(34.7, 36.8, t) * (1 - smooth(38.25, 38.6, t)), lift2 = smooth(43.6, 45.2, t) * (t < 51.2 ? 1 : 0);
    if (t < 40) en.setLevitate(w, t < 38.6 ? V(3.0, c.orbP.y, -1.5) : V(), lift, smooth(37.0, 38.2, t) * 0.8, 1, c.eye); else en.setLevitate(w, V(0, 1.4, -1), lift2, 0, 1 + smooth(47.6, 50.6, t) * 3, c.eye);
    if (c.orbK > 0.05) for (let i = 0; i < 26; i++) { const ph = (w * (0.7 + hash(i) * 0.8) + hash(i * 3)) % 1, a0 = hash(i * 7) * 6.28, y0 = (hash(i * 11) - 0.35) * 9, P = []; for (let j = 0; j < 9; j++) { const u = clamp(ph + j * 0.022), R = lerp(8.5, c.orbR * 1.02, u * u), a = a0 + u * u * 4.5; P.push(V(c.orbP.x + Math.cos(a) * R, c.orbP.y + y0 * (1 - u * u), c.orbP.z + Math.sin(a) * R * 0.8)); } rib.add(P, u => 0.028 * Math.sin(u * 3.1), i % 4 ? BLUE : [0.6, 0.3, 1], 1.8 * c.orbK * ph); }
    if (fly(t)) { const P = []; for (let i = 0; i < 12; i++) P.push(c.orbP.clone().add(V(i * 0.45, 0, 0))); rib.add(P, u => c.orbR * 0.9 * (1 - u), BLUE, u => 0.9 * (1 - u)); }

    // ── Two comets ──
    if (c.comets) {
      for (const [s, col] of [[1, RED], [-1, BLUE]]) { const P = []; for (let i = 0; i < 60; i++) { const tt = t - i * 0.009; if (tt < HITS[0][0]) break; P.push(comet(tt, s, V())); } if (P.length > 2) { rib.add(P, u => 0.50 * (1 - u) ** 1.4, col, u => 3.4 * (1 - u)); rib.add(P, u => 1.25 * (1 - u), col, u => 0.35 * (1 - u), 0); } }
      for (const [th, p] of HITS.slice(1, 7)) { const d = t - th; if (d >= 0 && d < 0.4) { const k = Math.exp(-d * 11), P = V(...p), big = th > 40.6 ? 2.2 : 1; for (let i = 0; i < 12; i++) { const a = hash(i + th) * 6.28, l = (1.5 + hash(i * 3 + th) * 4) * big * (0.4 + d * 5); rib.add([P.clone().add(V(Math.cos(a) * l * 0.25, Math.sin(a) * l * 0.25, 0)), P.clone().add(V(Math.cos(a) * l, Math.sin(a) * l, 0))], u => 0.10 * (1 - u) * big, i % 2 ? RED : BLUE, 7 * k); } this.starburst(P, 2.6 * big * (0.6 + d * 2), k * 3); } }
    }
    // Contact bursts at melee range.
    for (const [th, p, s] of [[15.14, [-0.02, 1.38, 0.1], 1.5], [17.62, [0.42, 1.3, 0.25], 0.7], [18.12, [0.8, 1.35, 0.25], 0.7], [18.64, [1.5, 1.35, 0.25], 0.9], [23.69, [5.3, 1.75, 0.15], 1.6], [24.84, [4.45, 1.35, 0.25], 1.2], [41.14, [0.05, 1.3, 0.25], 0.9], [41.6, [-0.4, 1.35, 0.25], 1], [42.0, [0, 1.35, 0.25], 1.5]]) { const d = worldAt(t) - worldAt(th); if (t >= th && d < 0.2) { const k = Math.exp(-Math.max(d * 20, (t - th) * 7)); if (k > 0.03) this.starburst(V(...p), s * (0.7 + d * 5) * (0.35 + 0.65 * k), k * 2.2); } }

    // ── Climax ──
    const cla = t >= 47.63 && t < 50.6, ctr = cla ? V(...c.kw).lerp(V(...c.rw), 0.5).add(V(0, 0.12, 0.06)) : V(0, 1.35, 0.05);
    const grow = smooth(47.63, 50.5, t); en.setDome(cla ? ctr : V(0, 0, 0), cla ? 0.24 + grow * grow * 0.75 + 0.02 * Math.sin(w * 60) : 3 + 62 * (1 - Math.pow(1 - clamp((t - 51.2) / 3.0), 3)), cla ? 0.42 : t >= 51.2 && t < 54.2 ? 1.0 * (1 - smooth(53.7, 54.2, t)) : 0, cla ? 0 : smooth(52.2, 55.0, t), cla ? 0.12 : 0.55 * (1 - smooth(51.4, 52.6, t)));
    en.setPillar(V(0, 0, 0), cla ? 0.04 + smooth(49.6, 50.5, t) * 0.16 : 2.2 * (1 - smooth(51.3, 53.6, t)) + 0.35, 260, cla ? smooth(49.5, 50.3, t) * 0.55 : t >= 51.2 && t < 54 ? 1.6 * (1 - smooth(52.6, 53.9, t)) : 0);
    [[15.15, [0, 0, 0], [0.9, 0.5, 1], 5, 0.8], [21.05, [4.6, 0, 0], [0.12, 0.5, 1], 9, 1.4], [23.7, [5.5, 0, 0], [1, 0.25, 0.35], 7, 1.1], [28.7, [-7.5, 0, 0], [1, 0.1, 0.15], 7, 1.0], [38.36, [-6.2, 0, 0], [0.12, 0.5, 1], 8, 1.4], [47.66, [0, 0, 0], [0.9, 0.5, 1], 9, 1.4], [48.6, [0, 0, 0], [1, 0.15, 0.2], 10, 1.2], [49.5, [0, 0, 0], [0.12, 0.45, 1], 11, 1.3]].reduce((n, [a, p, col, R, h]) => { const d = worldAt(t) - worldAt(a); if (t < a || d > 0.7 || n > 2) return n; en.setRing(n, p, 0.4 + R * (1 - Math.exp(-d * 4)), h * (0.4 + d), 1.5 * (1 - d / 0.7), col); return n + 1; }, 0) || 0;
    let used = 0; for (const a of [15.15, 21.05, 23.7, 28.7, 38.36, 47.66, 48.6, 49.5]) if (t >= a && worldAt(t) - worldAt(a) <= 0.7) used++; for (let i = Math.min(3, used); i < 3; i++) en.setRing(i, [0, 0, 0], 1, 1, 0);
    en.setRing(3, [0, 0, 0], t > 51.2 ? 4 + (t - 51.2) * 26 : 1, 9, t > 51.2 && t < 54 ? 0.7 * (1 - smooth(52.6, 54, t)) : 0, [0.95, 0.55, 1]);
    if (cla) { // power struggle: fighters' beams, arcs into the street, orbiting light
      const q = Math.floor(t * 20); for (let i = 0; i < 9; i++) { const h = hash(q + i * 5), a = h * 6.28, l = 2.5 + hash(h * 31) * 5.5 * (0.4 + grow); rib.bolt(ctr.clone(), V(Math.cos(a) * l, hash(h * 7) < 0.6 ? 0.02 : 1 + hash(h * 9) * 4 * (0.5 + grow), Math.sin(a) * l), { seed: h * 91 + i, jag: 0.22, width: 0.012 + grow * 0.012, col: Math.cos(a) < 0 ? RED : BLUE, power: 4.2, depth: 5, forks: 2 }); }
      for (let i = 0; i < 16; i++) { const P = [], a0 = hash(i) * 6.28, inc = (hash(i * 3) - 0.5) * 2.6, R = (0.9 + hash(i * 7) * 2.2) * (0.6 + grow); for (let j = 0; j < 12; j++) { const a = a0 + w * (5 + hash(i * 9) * 4) - j * 0.09; const x = Math.cos(a) * R, z = Math.sin(a) * R; P.push(V(ctr.x + x, ctr.y + z * Math.sin(inc), ctr.z + z * Math.cos(inc))); } rib.add(P, u => 0.024 * (1 - u), i % 2 ? RED : BLUE, u => 3 * (1 - u)); }
      this.starburst(ctr, 0.8 + grow * 1.3 + 0.12 * Math.sin(t * 60), 0.6);
    }
    if (t >= 50.6 && t < 51.2) { const u = smooth(50.6, 50.72, t); rib.add([V(-9 * u, 1.75 - 0.5 * u, 0.35), V(0, 1.42, 0.35), V(9 * u, 1.1 + 0.5 * u, 0.35)], q => 0.045 * Math.sin(q * 3.14) + 0.004, [1, 1, 1], 9); }
    // Sky torn open over the stand-off: two lines of power rise from the fighters.
    if (t > 44.2 && t < 46.6) for (const [p, col] of [[c.kc, RED], [c.rc, BLUE]]) { const k = smooth(44.2, 45.2, t); for (let i = 0; i < 9; i++) { const a = hash(i) * 6.28 + w, y0 = ((w * (2 + hash(i * 3)) + hash(i * 5)) % 1) * 9; rib.add([V(p[0] + Math.cos(a) * 0.9, y0, p[2] + Math.sin(a) * 0.9), V(p[0] + Math.cos(a) * 0.9, y0 + 1.8, p[2] + Math.sin(a) * 0.9)], q => 0.03 * Math.sin(q * 3.14), col, 3 * k * (1 - y0 / 9)); } }
    rib.end();
    function fly(q) { return q > 37.72 && q < 38.36; }
  }
  /** Four-point anime contact flash. */
  starburst(p, s, k) {
    const { rib, cam } = this, r = V(1, 0, 0).applyQuaternion(cam.quaternion), u = V(0, 1, 0).applyQuaternion(cam.quaternion), q = Math.floor(G.uT.value * 24);
    for (let i = 0; i < 4; i++) { const a = [0.35, 1.92, 1.1, 2.75][i] + (hash(q) - 0.5) * 0.25, l = s * [1.5, 1.0, 0.55, 0.5][i], d = r.clone().multiplyScalar(Math.cos(a) * l).addScaledVector(u, Math.sin(a) * l); rib.add([p.clone().sub(d), p.clone(), p.clone().add(d)], v => 0.042 * s * Math.pow(Math.sin(v * Math.PI), 3), [1, 0.85, 0.95], k * 2.2); }
  }

  lens(t, shot, c) {
    const P = this.post.p, cam = this.cam, im = impactAt(t), scr = p => { const v = V(...p).project(cam); return new THREE.Vector2(v.x * 0.5 + 0.5, v.y * 0.5 + 0.5); };
    P.impact.value = im ? 1 : 0; if (im) { P.impA.value.setRGB(...im[2]); P.impB.value.setRGB(...im[3]); P.impT.value = im[4]; }
    P.lines.value = T.lines(t); P.lineCol.value.setRGB(...(shot.split ? [1, 1, 1] : t > 47 && t < 47.6 ? [1, 1, 1] : [0.75, 0.8, 1])); P.radial.value = T.radial(t); P.ca.value = T.ca(t); P.flash.value = T.flash(t); P.flashCol.value.setRGB(...(t > 28 && t < 32 ? [1, 0.55, 0.55] : t > 20 && t < 22 || t > 38 && t < 38.6 ? [0.7, 0.88, 1] : [1, 0.98, 1]));
    P.fade.value = T.fade(t); P.exposure.value = T.exposure(t); P.desat.value = T.desat(t); P.split.value = shot.split ? 1 : 0; P.drops.value = t < 6.4 || t > 54.2 ? 1 : 0;
    let f = [0.5, 0.5]; const near = [[13.6, 14.45, c.kc], [14.45, 14.9, c.rc], [14.9, 17, [0, 1.3, 0]], [20.9, 22.2, [4.6, 0.6, 0]], [23.0, 23.66, c.kc], [23.66, 24.4, [5.2, 1.5, 0]], [24.4, 25.2, [4.4, 1.3, 0]], [28, 30.2, c.kc], [31.4, 33, c.rc], [34.6, 37.4, [c.rc[0], 3.2, 0]], [37.4, 38.6, c.kc], [47.5, 50.6, [0, 1.3, 0]]].find(q => t >= q[0] && t < q[1]); if (near && !shot.split) { const s = scr(near[2]); f = [clamp(s.x, 0.1, 0.9), clamp(s.y, 0.2, 0.8)]; } P.focus.value.set(...f);
    P.waves.value.forEach(v => v.set(0, 0, 0, 0)); let n = 0; for (const [a, p, k, sp] of SHOCKS) { const d = worldAt(t) - worldAt(a); if (t < a || d > 1.1 || n > 2) continue; const s = scr(p); P.waves.value[n++].set(s.x, s.y, 0.04 + d * sp * 1.4, k * (1 - d / 1.1)); }
    const l = P.lens.value; if (this.en.orb.visible) { const s = scr(this.en.orbU.uPos.value.toArray()), dist = cam.position.distanceTo(this.en.orbU.uPos.value); l.set(s.x, s.y, 0.30 * this.en.orbU.uK.value, this.en.orbU.uR.value / dist / Math.tan(cam.fov * Math.PI / 360) * 0.5 * 1.35); } else l.z = 0;
    if (shot.split) P.waves.value.forEach(v => v.set(0, 0, 0, 0));
  }

  render(target = null) {
    const { r, post, scene, cam, cam2, shot } = this, w = post.w, h = post.h; r.autoClear = true;
    if (!shot.split) this.ground.reflect(r, scene, cam, [this.weather.rain, this.weather.splash]);
    r.setRenderTarget(post.main);
    if (shot.split) {
      const b = post.p.bars.value, hh = Math.round(h * (0.5 - b)), y0 = Math.round(h * b), m = post.main; r.setClearColor(0, 1); r.clear();
      for (const [c, y] of [[cam, y0 + hh], [cam2, y0]]) { m.viewport.set(0, y, w, hh); m.scissor.set(0, y, w, hh); m.scissorTest = true; r.setRenderTarget(m); G.uRes.value.set(w, hh); r.render(scene, c); }
      m.viewport.set(0, 0, w, h); m.scissor.set(0, 0, w, h); m.scissorTest = false; G.uRes.value.set(w, h);
    } else r.render(scene, cam);
    post.render(cam, target, { cut: this.cut, dtScale: clamp((1 / 60) / this.dt * 1.1, 0.2, 2.5) });
  }
}
