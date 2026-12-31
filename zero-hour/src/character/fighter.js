// A playable character: skinned cel mesh + outline + face + cloth + weapon, driven by a pose function of time.
import * as THREE from 'three';
import { Rig, BONES, BODY, D, NEUTRAL } from './rig.js';
import { toonMaterial } from '../core/toon.js';
import { Face, FACE_UV } from './face.js';
import { Cloth } from './cloth.js';
import { CHIN } from './anatomy.js';
import { buildKai, KAI_LOOK } from './kai.js';
import { buildRen, REN_LOOK } from './ren.js';
import { withG, GLSL_SCENE } from '../core/globals.js';
import { clamp } from '../core/math.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const STEP = 1 / 60;

export class Fighter extends THREE.Group {
  constructor({ geo, look, scale, glow, line = 1.7, shade, self, body = BODY, face }) {
    super();
    this.rig = new Rig(scale, body); this.probe = new Rig(scale, body);
    this.hairV = V(); this.wind = V(1, 0.05, 0.25);
    this.bones = BONES.map(() => { const b = new THREE.Bone(); b.matrixAutoUpdate = false; b.matrixWorldAutoUpdate = false; return b; });
    const skel = new THREE.Skeleton(this.bones, BONES.map(n => new THREE.Matrix4().makeTranslation(...body.REST[n].map(x => -x))));
    this.face = face || new Face(look);
    this.u = {
      uHair: { value: V() }, uSmear: { value: V() }, uWind: { value: 0.35 }, uWindDir: { value: this.wind }, uGlow: { value: 0 }, uCharge: { value: 0 }, uEye: { value: 0 },
      uGlowCol: { value: new THREE.Color(glow) }, uFace: { value: this.face.tex }, uFaceUv: { value: V(...FACE_UV) }, uChin: { value: CHIN }, uLine: { value: line }, uShade: { value: shade }, uSelf: { value: new THREE.Vector2(...self) },
    };
    for (const outline of [false, true]) {
      const m = new THREE.SkinnedMesh(geo, toonMaterial({ outline, uniforms: this.u }));
      m.bind(skel, new THREE.Matrix4()); m.frustumCulled = false; this.add(m);
      if (outline) this.ink = m; else this.body = m;
    }
    this.cloths = []; this.simT = null; this.simShot = -1; this.dmg = 0;
    this.caps = ['L', 'R'].flatMap(s => [{ a: V(), b: V(), r: 0.112 * scale, n: ['thigh' + s, 'shin' + s] }, { a: V(), b: V(), r: 0.078 * scale, n: ['shin' + s, 'foot' + s] }])
      .concat([{ a: V(), b: V(), r: 0.145 * scale, n: ['hips', 'chest'] }]);
  }
  addCloth(o) { const c = new Cloth({ ...o, shared: { uGlowCol: this.u.uGlowCol, uShade: this.u.uShade, uSelf: this.u.uSelf } }); this.cloths.push(c); this.add(c.mesh); return c; }
  updateCaps(rig) { for (const c of this.caps) { c.a.setFromMatrixPosition(rig.get(c.n[0])); c.b.setFromMatrixPosition(rig.get(c.n[1])); } }

  /**
   * @param poseAt t -> pose, @param shot id of the current continuous span, @param t0 its start,
   * @param rate world speed at time t
   */
  update(poseAt, t, shot, t0, rate, worldAt, windAt) {
    const { rig, probe } = this;
    this.windAt = windAt;
    const run = tt => {
      probe.solve(poseAt(Math.max(tt, t0))); this.updateCaps(probe);
      const w = windAt(tt, this.wind); for (const c of this.cloths) c.step(probe, w, worldAt(tt), clamp(rate(tt), 0.12, 1), this.caps, poseAt(Math.max(tt, t0)).p[1] > 5 ? -99 : 0.02);
    };
    const jump = this.simShot !== shot || this.simT === null || t < this.simT - 1e-3 || t - this.simT > 0.35;
    if (jump) {
      probe.solve(poseAt(Math.max(t0, t - 0.6))); for (const c of this.cloths) c.reset(probe);
      for (let i = 0; i < 45; i++) run(t - 0.6 + i * 0.6 / 45);
      this.simT = t; this.simShot = shot;
    }
    while (this.simT + STEP <= t + 1e-6) { this.simT += STEP; run(this.simT); }
    rig.solve(poseAt(t));
    for (const c of this.cloths) { c.pin(rig); c.commit(); }
    rig.m.forEach((m, i) => this.bones[i].matrixWorld.copy(m));
    this.body.skeleton.update();

    // Hair inertia: weighted lag of the head, computed from the pose curve itself (seekable).
    const h = this.hairV.set(0, 0, 0), head = V().setFromMatrixPosition(rig.get('head')), tmp = V();
    for (const [lag, k] of [[0.05, 0.5], [0.1, 0.35], [0.17, 0.25]]) { probe.solve(poseAt(Math.max(t0, t - lag))); tmp.setFromMatrixPosition(probe.get('head')).sub(head).multiplyScalar(k); h.add(tmp); }
    const l = h.length(); if (l > 0.42) h.multiplyScalar(0.42 / l);
    this.u.uHair.value.copy(h);
    windAt(t, this.wind);
    this.u.uWind.value = 0.10 * this.wind.length(); this.u.uWindDir.value = V().copy(this.wind).normalize();
    this.updateMatrixWorld(true);
  }
  bonePos(n, off = [0, 0, 0], out = V()) { return this.rig.point(n, off, out); }
}

export const ringAnchor = (bone, y, rx, rz, a0, a1) => (rig, u, out) => { const a = a0 + (a1 - a0) * u; return rig.point(bone, [Math.sin(a) * rx, y - rig.body.REST[bone][1], Math.cos(a) * rz], out); };
export const ringOut = (bone, a0, a1, down = 1) => (rig, u, out) => { const a = a0 + (a1 - a0) * u; return out.set(Math.sin(a), -down, Math.cos(a)).normalize().transformDirection(rig.get(bone)); };

export class Kai extends Fighter {
  constructor() {
    super({ geo: buildKai(), look: KAI_LOOK, scale: 1, glow: '#ff1f36', self: [0.38, 1], shade: V(0.38, 0.35, 0.60) });
    this.name = 'kai';
    const colors = { outer: '#1a1b2b', inner: '#6d1024', trim: '#c3122f' };
    const a0 = 0.42, a1 = Math.PI * 2 - 0.42;
    this.addCloth({ cols: 25, rows: 12, length: 0.60, anchor: ringAnchor('hips', 0.985, 0.158, 0.122, a0, a1), outward: ringOut('hips', a0, a1, 3), flare: 0.75, colors, trimI: 0.55, wind: 0.9, stiff: 0.3, lengthAt: u => 1 - 0.28 * Math.pow(Math.abs(Math.cos(u * Math.PI)), 6) });
    // Two crimson scarf tails: small in area, large in silhouette.
    for (const [x, len] of [[0.05, 0.92], [-0.02, 0.74]])
      this.addCloth({ cols: 4, rows: 17, length: len, anchor: (rig, u, out) => rig.point('chest', [x + (u - 0.5) * 0.07, 0.262 - u * 0.012, -0.098], out), outward: (rig, u, out) => out.set(0, -0.25, -1).normalize().transformDirection(rig.get('chest')), flare: 0.7, colors: { outer: '#8f1027', inner: '#5d0c1e', trim: '#8f1027' }, tatter: 0.12, trimI: 0, wind: 2.1, stiff: 0.12, pinRows: 1, drag: 0.975 });
    this.buildSword();
  }
  buildSword() {
    const hilt = new THREE.Group(), mk = (g, col, m = 1) => {
      const n = g.attributes.position.count, c = new THREE.Color(col), a = new Float32Array(n * 3), x = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { a.set([c.r, c.g, c.b], i * 3); x[i * 3] = m; }
      g.setAttribute('aColor', new THREE.BufferAttribute(a, 3)); g.setAttribute('aAux', new THREE.BufferAttribute(x, 3));
      for (const outline of [false, true]) hilt.add(new THREE.Mesh(g, toonMaterial({ outline, uniforms: { uGlowCol: this.u.uGlowCol, uGlow: this.u.uGlow, uSelf: this.u.uSelf, uLine: { value: 1.4 } } })));
    };
    mk(new THREE.CylinderGeometry(0.0135, 0.015, 0.27, 10).rotateX(Math.PI / 2).translate(0, 0, -0.045), '#1a1218', 6);
    mk(new THREE.CylinderGeometry(0.044, 0.044, 0.012, 6).rotateX(Math.PI / 2).translate(0, 0, 0.092), '#5b6078');
    mk(new THREE.CylinderGeometry(0.017, 0.013, 0.03, 8).rotateX(Math.PI / 2).translate(0, 0, -0.19), '#5b6078');
    for (const z of [-0.12, -0.05, 0.02]) mk(new THREE.TorusGeometry(0.0148, 0.0032, 5, 12).translate(0, 0, z), '#c3122f', 4);
    this.hilt = hilt; hilt.matrixAutoUpdate = false; this.add(hilt);

    // Energy blade: a slim, slightly curved lens with a white-hot core.
    const L = Kai.BLADE, n = 26, pos = [], nor = [], uv = [], idx = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, z = 0.10 + t * L, y = 0.055 * t * t, w = 0.021 * (t > 0.86 ? Math.sqrt(Math.max(0, 1 - ((t - 0.86) / 0.14) ** 2)) : 1) * (1 - t * 0.18), h = 0.0055;
      for (const [a, b] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) { pos.push(a * h, y + b * w, z); nor.push(a, b * 0.4, 0); uv.push(t, b * 0.5 + 0.5); }
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) { const a = i * 4 + j, b = i * 4 + (j + 1) % 4; idx.push(a, b, a + 4, b, b + 4, a + 4); }
    const g = new THREE.BufferGeometry(); for (const [k, a, s] of [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2]]) g.setAttribute(k, new THREE.Float32BufferAttribute(a, s)); g.setIndex(idx);
    this.bladeU = { uOn: { value: 0 }, uPow: { value: 1 } };
    this.blade = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: withG(this.bladeU), side: THREE.DoubleSide,
      vertexShader: 'varying vec2 vU; varying vec3 vP; void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
      fragmentShader: `precision highp float;${GLSL_SCENE} varying vec2 vU; varying vec3 vP; uniform float uOn,uPow;
        void main(){ if(vU.x>uOn) discard; float e=abs(vU.y-.5)*2.; float tip=smoothstep(.06,0.,uOn-vU.x)*step(uOn,.995);
        vec3 c=mix(vec3(1.,.82,.80)*3.2,CRIM*3.4,smoothstep(.25,.95,e)); c*=(.85+.15*sin(uW*50.+vU.x*30.))*uPow; c+=tip*vec3(4.,1.5,1.5); gl_FragColor=vec4(c,0.);}`,
    }));
    this.blade.matrixAutoUpdate = false; this.add(this.blade);
  }
  update(...a) {
    super.update(...a);
    this.hilt.matrix.copy(this.rig.sword); this.blade.matrix.copy(this.rig.sword); this.blade.visible = this.bladeU.uOn.value > 0.01;
    this.updateMatrixWorld(true);
  }
  /** World-space root and tip of the blade for a solved rig. */
  static edge(rig, a, b, k0 = 0.12, k1 = 1) { a.set(0, 0, k0).applyMatrix4(rig.sword); b.set(0, 0.055, 0.1 + Kai.BLADE * k1).applyMatrix4(rig.sword); }
}
Kai.BLADE = 1.02;

export class Ren extends Fighter {
  constructor() {
    super({ geo: buildRen(), look: REN_LOOK, scale: 1.075, glow: '#3fb2ff', self: [1, 0.36], shade: V(0.36, 0.40, 0.68) });
    this.name = 'ren';
    const colors = { outer: '#1b2140', inner: '#123a78', trim: '#39a8ff' };
    this.addCloth({ cols: 15, rows: 17, length: 1.12, anchor: (rig, u, out) => rig.point('chest', [(u - 0.42) * 0.40, 0.205 - Math.abs(u - 0.5) * 0.05, -0.125 - 0.02 * Math.sin(u * 3.14)], out), outward: (rig, u, out) => out.set((u - 0.5) * 0.4, -1, -0.45).normalize().transformDirection(rig.get('chest')), flare: 1.0, colors, tatter: 0.38, wind: 1.05, stiff: 0.25, pinRows: 1 });
    for (const [a0, a1, len] of [[0.36, -0.36, 0.52]]) this.addCloth({ cols: 7, rows: 11, length: len, anchor: ringAnchor('hips', 0.99, 0.176, 0.138, a1, a0), outward: ringOut('hips', a1, a0, 4), flare: 0.2, colors, tatter: 0.22, wind: 0.6, stiff: 0.4 });
  }
}
export { NEUTRAL, D };
