// One frame of the opening: clock -> actors -> light -> water -> camera -> post.
import * as THREE from 'three';
import { G } from '../../../zero-hour/src/core/globals.js';
import { Post } from '../../../zero-hour/src/core/post.js';
import { pose } from '../../../zero-hour/src/character/rig.js';
import { noise1, hash } from '../../../zero-hour/src/core/math.js';
import { Particles } from '../../../zero-hour/src/fx/particles.js';
import { Sahab, Nimr } from '../character/cast.js';
import { buildStation, hands } from '../world/station.js';
import { Water } from '../world/water.js';
import { Air, TOP, FALL } from '../world/air.js';
import { applyPalette } from './palette.js';
import { sahab as aS, nimr as aN } from './cast.js';
import { camera } from './shots.js';
import { CUT, SX, PZ, TING, STOP, STEPS, DRIPS, DURATION, worldAt, rateAt, clamp, smooth } from './timeline.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), hit = (a, t, k) => (t < a ? 0 : Math.exp(-(t - a) * k));

export class Director {
  constructor(renderer, opts = {}) {
    this.r = renderer; applyPalette(); this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(40, 16 / 9, 0.06, 400); this.post = new Post(renderer, opts);
    this.sahab = new Sahab(); this.nimr = new Nimr(); this.water = new Water(); this.air = new Air(); this.parts = new Particles(worldAt);
    this.rip = [...STEPS.map(([t, , x, z, who]) => [x, z, t, who === 'nimr' ? 1.25 : 0.75]), ...DRIPS.map(([t, x, z, s]) => [x, z, t, s])];
    for (const [t, , x, z, who] of STEPS) { const n = who === 'nimr'; this.parts.sparks(t, [x, 0.02, z], { n: n ? 22 : 11, axis: [0, 1, 0.35], spread: 0.35, speed: n ? [0.8, 2.6] : [0.5, 1.7], life: [0.22, 0.5], size: [0.005, 0.011], color: 'water', power: 2.2, jitter: 0.07, drag: 0.6 }); }
    for (const [t, x, z, s] of DRIPS) this.parts.sparks(t, [x, 0.01, z], { n: Math.round(9 * s), axis: [0, 1, 0], spread: 0.16, speed: [0.5, 1.5 * s + 0.2], life: [0.18, 0.36], size: [0.003, 0.006], color: 'water', power: 2.6, jitter: 0.008, drag: 0.4 });
    this.parts.debris(-99, [0, 0, 0], { n: 1 }); this.parts.dust(-99, [0, 0, 0], { n: 1 }); this.parts.build();
    // Drops seen in close-up fall exactly onto their authored ripples.
    this.hero = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), new THREE.ShaderMaterial({ uniforms: { ...G }, vertexShader: 'varying vec3 vN,vV; void main(){ mat4 m=modelViewMatrix*instanceMatrix; vec4 p=m*vec4(position,1.); vN=normalize(mat3(m)*normal); vV=normalize(-p.xyz); gl_Position=projectionMatrix*p; }', fragmentShader: 'varying vec3 vN,vV; void main(){ float f=1.-max(dot(normalize(vN),vV),0.); vec3 c=mix(vec3(.10,.20,.20),vec3(.85,1.,.95),smoothstep(.35,.9,f))+vec3(2.5)*smoothstep(.93,.96,dot(normalize(vN),normalize(vec3(-.5,.7,.6)))); gl_FragColor=vec4(c,1.); }' }), DRIPS.length); this.hero.frustumCulled = false;
    this.station = buildStation(); this.scene.add(this.station, this.water.mesh, this.sahab, this.nimr, this.air, this.parts, this.hero); this.last = -1; this.lastT = 0;
  }
  resize(w, h) { this.post.resize(w, h); this.water.resize(w, h); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  wind = (t, o) => o.set(0.16 + 0.12 * noise1(t * 0.5, 2), 0.01, 0.10 * noise1(t * 0.4, 6)).multiplyScalar(rateAt(t));
  update(t) {
    const w = worldAt(t), P = this.post.p, { sahab, nimr, cam, air, water } = this; G.uT.value = t; G.uW.value = w;
    const { i, s } = camera(t, cam); this.cut = i !== this.last || t < this.lastT || t - this.lastT > 0.2; this.dt = this.cut ? 1 / 24 : Math.max(1e-3, t - this.lastT); this.last = i; this.lastT = t;
    const id = s.id, on = (...a) => a.includes(id);
    sahab.visible = on('boots', 'front', 'face', 'wide', 'ting', 'still'); nimr.visible = on('train', 'bell', 'wide', 'laugh', 'still', 'eye');
    const E = aS.expr(t); if (sahab.visible) { sahab.face.update(E, 0); sahab.update(aS.sample, t, aS.take(t), aS.take(t), rateAt === null ? 1 : () => 1, worldAt, this.wind); }
    // Nimr belongs to the frozen world: his clock stops, only the porcelain eye keeps moving.
    const tn = Math.min(t, STOP + 0.2); if (nimr.visible) { const e = aN.expr(tn); if (id === 'eye') e.gx = 0.0 + 1.15 * smooth(45.25, 45.5, t) * -1; nimr.face.update(e, 0); nimr.update(aN.sample, tn, aN.take(tn), aN.take(tn), rateAt, worldAt, this.wind); }

    // ── Energy ──
    const ting = hit(TING, t, 1.6), hush = smooth(STOP - 0.02, STOP + 0.10, t);
    sahab.u.uGlow.value = 0.10 + 0.55 * Math.max(ting, hush * 0.75) * (t > TING ? 1 : 0); sahab.u.uEye.value = id === 'face' ? 0.45 * smooth(22.1, 22.35, t) : 0.12 + 0.5 * hush;
    const laugh = smooth(35.3, 36.2, t); nimr.u.uGlow.value = id === 'train' ? 0.18 : id === 'bell' ? 0.12 + 0.35 * smooth(30.0, 30.5, t) : id === 'eye' ? 0.25 + 0.7 * smooth(45.5, 46.2, t) : 0.22 + 0.25 * laugh * (0.7 + 0.3 * Math.sin(w * 9));
    nimr.u.uCrack.value = nimr.u.uGlow.value * 0.9; nimr.u.uEye.value = id === 'bell' ? 0.7 * smooth(29.9, 30.2, t) : id === 'train' ? 0.8 : 0.45;
    const fk = sahab.forkPoint(0.45, V()); G.uRed.value.set(fk.x, fk.y, fk.z, on('ting', 'still') ? 0.35 * ting + 0.22 * hush : 0); const nh = nimr.bonePos('chest', [0.2, 0.15, 0.3]); G.uBlue.value.set(nh.x, nh.y, nh.z, on('laugh', 'eye', 'bell') ? 0.35 * nimr.u.uGlow.value : 0);

    // ── Set dressing that moves ──
    const tick = Math.floor(t), f = t - tick, sec = 47 * 6; if (hands) { hands.h.rotation.z = -(3 + 47 / 60) * Math.PI / 6; hands.m.rotation.z = -47 * Math.PI / 30; hands.s.rotation.z = -(sec + (t < STOP ? 4.2 * Math.exp(-f * 7) * Math.cos(f * 38) * (f < 0.8 ? 1 : 0) : 0)) * Math.PI / 180 - 1.9; }
    const A = air.u; A.uDrops.value = id === 'water' ? 0.05 : on('wide', 'laugh', 'ting') ? 0.08 + 0.12 * smooth(31, 38, t) : on('still', 'eye') ? 0.85 : 0.025; A.uRate.value = rateAt(t); A.uGold.value = hush; A.uShaft.value = id === 'water' ? 0.35 : on('train', 'front') ? 0.40 : on('ting', 'face') ? 0.6 : 1; A.uMote.value = 1; water.u.uDrip.value = on('water', 'face') ? 0.0 : 0.10;
    const m = new THREE.Matrix4(); DRIPS.forEach(([td, x, z, st], k) => { const q = td - t, y = 0.5 * FALL * q * q, sp = FALL * Math.sqrt(2 * TOP / FALL) - FALL * q, r = (q > 0 && q < 1.2 ? 0.0085 + 0.004 * st : 0); m.makeScale(r, r * (1 + sp * 0.10), r).setPosition(x, FALL * Math.sqrt(2 * TOP / FALL) * q - y, z); this.hero.setMatrixAt(k, m); }); this.hero.instanceMatrix.needsUpdate = true;
    water.update(w, this.rip, cam.position); const pr = smooth(STOP, STOP + 0.05, t) * (1 - smooth(STOP + 1.6, STOP + 2.6, t)); water.u.uPulse.value.set(SX, PZ, Math.max(0, t - STOP - 0.02) * 9, pr);
    this.parts.update(w, cam.position); this.parts.du.visible = this.parts.mesh.visible = false;

    // ── Lens ──
    P.fade.value = Math.max(1 - smooth(0.25, 1.5, t), smooth(CUT.title - 0.03, CUT.title, t)); P.blur.value = 0.8; P.bloom.value = 0.8 + 0.5 * ting; P.exposure.value = id === 'train' ? 0.92 : 1; P.grain.value = 0.026;
    P.desat.value = 0.05 + (id === 'eye' ? 0.18 : 0.42) * hush; P.ca.value = 0.8 * hit(STOP, t, 5); P.flash.value = 0.10 * hit(TING, t, 9); P.flashCol.value.setRGB(1, 0.9, 0.65); P.radial.value = 0; P.lines.value = 0; P.impact.value = 0; P.split.value = 0; P.drops.value = 0;
    P.waves.value.forEach(q => q.set(0, 0, 0, 0)); if (t > STOP && t < STOP + 1.0 || t > TING && t < TING + 0.5) { const a = t > STOP ? STOP : TING, d = t - a, c = fk.clone().project(cam); if (c.z < 1) P.waves.value[0].set(c.x * 0.5 + 0.5, c.y * 0.5 + 0.5, 0.03 + d * (t > STOP ? 1.7 : 0.9), (t > STOP ? 0.05 : 0.014) * (1 - d / (t > STOP ? 1 : 0.5))); }
  }
  render(target = null) {
    const { r, post, scene, cam } = this; r.autoClear = true; this.water.reflect.call({ ...this.water, mesh: this.water.mesh }, r, scene, cam, [this.air.drop, this.air.mote, this.parts]);
    r.setRenderTarget(post.main); r.render(scene, cam); post.render(cam, target, { cut: this.cut, dtScale: clamp((1 / 60) / this.dt * 1.1, 0.2, 2) });
  }
}
export { DURATION, hash };
