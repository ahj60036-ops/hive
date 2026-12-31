// The two leads as playable characters: skinned body, painted face, simulated cloth, braid, fork and bell.
import * as THREE from 'three';
import { Fighter, ringAnchor, ringOut } from '../../../zero-hour/src/character/fighter.js';
import { toonMaterial } from '../../../zero-hour/src/core/toon.js';
import { buildSahab, SahabFace, SAHAB_BODY, SAHAB_LOOK, COPPER, INNER, GOLD } from './sahab.js';
import { buildNimr, NimrFace, NIMR_BODY, NIMR_LOOK, SASH, BRONZE } from './nimr.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
/** Plain (unskinned) cel part following a matrix. mat ids as in the engine: 1 metal, 3 hair, 4 glow, 6 leather. */
function part(group, g, col, mat, u, line = 1.4) {
  const n = g.attributes.position.count, c = new THREE.Color(col), a = new Float32Array(n * 3), x = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a.set([c.r, c.g, c.b], i * 3); x[i * 3] = mat; }
  g.setAttribute('aColor', new THREE.BufferAttribute(a, 3)); g.setAttribute('aAux', new THREE.BufferAttribute(x, 3));
  for (const outline of [false, true]) { const m = new THREE.Mesh(g, toonMaterial({ outline, uniforms: { uGlowCol: u.uGlowCol, uGlow: u.uGlow, uSelf: u.uSelf, uShade: u.uShade, uLine: { value: line } } })); m.frustumCulled = false; group.add(m); }
}

export class Sahab extends Fighter {
  constructor() {
    super({ geo: buildSahab(), look: SAHAB_LOOK, face: new SahabFace(SAHAB_LOOK), body: SAHAB_BODY, scale: 1.02, glow: '#ffd98a', self: [0.4, 1], shade: V(0.46, 0.36, 0.58), line: 1.6 });
    this.name = 'sahab';
    const a0 = 0.34, a1 = Math.PI * 2 - 0.34;
    this.skirt = this.addCloth({ cols: 27, rows: 16, length: 0.86, anchor: ringAnchor('hips', 1.035, 0.146, 0.116, a0, a1), outward: ringOut('hips', a0, a1, 3.4), flare: 0.85, colors: { outer: COPPER, inner: INNER, trim: COPPER }, trimI: 0, tatter: 0.24, wind: 0.75, stiff: 0.32, lengthAt: u => 0.80 + 0.24 * u + 0.05 * Math.sin(u * 23) });
    // The braid is simulated as a narrow strip; three strands are wrapped around its centre line.
    this.braid = this.addCloth({ cols: 3, rows: 20, length: 0.80, anchor: (rig, u, out) => rig.point('head', [(u - 0.5) * 0.030, -0.008, -0.118], out), outward: (rig, u, out) => out.set(0, -1, -0.30).normalize().transformDirection(rig.get('head')), flare: 0, colors: { outer: '#000', inner: '#000', trim: '#000' }, wind: 0.30, stiff: 0.55, pinRows: 1, drag: 0.982 });
    this.braid.mesh.visible = false; this.buildBraid(); this.buildFork();
  }
  buildBraid() {
    const SEG = 13, J = 7, I = 8, pos = SEG * 2 * (I + 1) * J, idx = []; this.bg = new THREE.BufferGeometry(); this.lobes = []; let base = 0;
    for (let s = 0; s < SEG * 2; s++) { const side = s % 2 ? 1 : -1; this.lobes.push({ t: (s + 0.6) / (SEG * 2) * 0.90, side }); for (let i = 0; i < I; i++) for (let j = 0; j < J; j++) { const a = base + i * J + j, b = base + i * J + (j + 1) % J; idx.push(a, a + J, b, b, a + J, b + J); } base += (I + 1) * J; }
    const T = 10, tb = pos; for (let i = 0; i < T - 1; i++) for (let j = 0; j < J; j++) { const a = tb + i * J + j, b = tb + i * J + (j + 1) % J; idx.push(a, a + J, b, b, a + J, b + J); }
    const N = pos + T * J; this.bg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); this.bg.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); this.bg.setIndex(idx); this.bm = { SEG, J, I, T, tb };
    const g = new THREE.Group(); part(g, this.bg, '#1f1e2d', 3, this.u, 1.4); this.add(g);
    this.clasps = [0.33, 0.62, 0.905].map((t, i) => { const c = new THREE.Group(); part(c, new THREE.CylinderGeometry(0.0225 - i * 0.003, 0.0225 - i * 0.003, 0.016, 12), GOLD, 1, this.u, 1.2); c.matrixAutoUpdate = false; this.add(c); return { g: c, t }; });
  }
  frameAt(t, P, T, S, O) { // centre line of the strip at 0..1
    const c = this.braid, p = c.p, R = c.rows, q = Math.min(R - 1.001, Math.max(0, t * (R - 1))), i = Math.floor(q), f = q - i;
    const at = (r, k, out) => { r = Math.max(0, Math.min(R - 1, r)); const j = (r * 3 + k) * 3; return out.set(p[j], p[j + 1], p[j + 2]); }, cr = (a, b, c2, d, k) => 0.5 * (2 * b + (c2 - a) * k + (2 * a - 5 * b + 4 * c2 - d) * k * k + (3 * b - a - 3 * c2 + d) * k * k * k);
    const A = at(i - 1, 1, this.t1 ||= V()), B = at(i, 1, this.t2 ||= V()), C = at(i + 1, 1, this.t3 ||= V()), D = at(i + 2, 1, this.t4 ||= V());
    P.set(cr(A.x, B.x, C.x, D.x, f), cr(A.y, B.y, C.y, D.y, f), cr(A.z, B.z, C.z, D.z, f)); T.subVectors(C, B).lerp(D.clone().sub(C), f * 0.5).normalize();
    at(i, 2, S).sub(at(i, 0, A)); S.addScaledVector(T, -S.dot(T)).normalize(); O.crossVectors(S, T).normalize(); return P;
  }
  poseBraid() {
    const { J, I, T: TN, tb } = this.bm, pa = this.bg.attributes.position.array, na = this.bg.attributes.normal.array, P = V(), T = V(), S = V(), O = V(), c = V(), d = V(), a1 = V(), a2 = V(), n = V(); let k = 0;
    const s = this.rig.scale, put = (ax, r1, r2) => { for (let j = 0; j < J; j++) { const a = j / J * 6.283; n.copy(a1).multiplyScalar(Math.cos(a)).addScaledVector(a2, Math.sin(a)); c.copy(ax).addScaledVector(a1, Math.cos(a) * r1).addScaledVector(a2, Math.sin(a) * r2); pa[k * 3] = c.x; pa[k * 3 + 1] = c.y; pa[k * 3 + 2] = c.z; na[k * 3] = n.x; na[k * 3 + 1] = n.y; na[k * 3 + 2] = n.z; k++; } };
    for (const L of this.lobes) { const w = (0.0315 - 0.0135 * L.t) * s, len = 0.062; this.frameAt(L.t, P, T, S, O); // each lobe runs from the outer edge down to the middle
      const o = P.clone(), t0 = T.clone(), s0 = S.clone(), o0 = O.clone(); for (let i = 0; i <= I; i++) { const u = i / I, bul = Math.sin(Math.PI * Math.min(1, 0.08 + u * 0.94)) ** 0.6; d.copy(o).addScaledVector(s0, L.side * w * (0.95 - 1.15 * u) * (0.35 + 0.65 * Math.sin(0.5 + u * 1.9))).addScaledVector(t0, (u - 0.4) * len * s).addScaledVector(o0, w * 0.10 * (u - 0.5)); a1.copy(s0).addScaledVector(t0, L.side * 0.75).normalize(); a2.copy(o0); put(d, w * 0.52 * bul, w * 0.70 * bul); } }
    k = tb; for (let i = 0; i < TN; i++) { const u = i / (TN - 1); this.frameAt(0.90 + u * 0.10, P, T, S, O); const w = 0.021 * s * (1 - u) ** 0.6 * (0.7 + 0.8 * Math.sin(u * 2.4)); a1.copy(S); a2.copy(O); P.addScaledVector(T, u * 0.05 * s); put(P, w + 0.0005, w * 0.8 + 0.0005); }
    this.bg.attributes.position.needsUpdate = this.bg.attributes.normal.needsUpdate = true;
    for (const c2 of this.clasps) { this.frameAt(c2.t, P, T, S, O); c2.g.matrix.makeBasis(S.clone().multiplyScalar(1.15 * s), T.clone().multiplyScalar(-s), O.clone().multiplyScalar(s)).setPosition(P); }
  }
  /** Tuning-fork blade: two bright tines, long wrapped grip. Local +z is the direction it points. */
  buildFork() {
    const f = this.fork = new THREE.Group(), m = (g, c, k, l) => part(f, g, c, k, this.u, l), R = Math.PI / 2;
    m(new THREE.CylinderGeometry(0.0115, 0.0135, 0.34, 12).rotateX(R).translate(0, 0, -0.07), '#3a2226', 6); for (let i = 0; i < 7; i++) m(new THREE.TorusGeometry(0.0132, 0.0022, 5, 12).translate(0, 0, -0.20 + i * 0.040), COPPER, 6, 0.9);
    m(new THREE.SphereGeometry(0.019, 12, 8).translate(0, 0, -0.25), GOLD, 1); m(new THREE.CylinderGeometry(0.016, 0.012, 0.05, 10).rotateX(R).translate(0, 0, 0.12), GOLD, 1);
    // U-shaped yoke and tapering square tines.
    const P = []; for (let i = 0; i <= 14; i++) { const a = -R + i / 14 * Math.PI; P.push(V(0, Math.sin(a) * 0.034, 0.185 - Math.cos(a) * 0.040)); } m(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 20, 0.0095, 8), '#9aa3b4', 1);
    for (const k of [1, -1]) { const L = k > 0 ? 0.74 : 0.62, g = new THREE.CylinderGeometry(0.0052, 0.0125, L, 4, 1).rotateY(Math.PI / 4).rotateX(R).translate(0, k * 0.034, 0.185 + L / 2); m(g.toNonIndexed(), '#aeb7c6', 1); g.computeVertexNormals(); m(new THREE.BoxGeometry(0.003, 0.0035, L * 0.9).translate(0, k * 0.0235, 0.185 + L * 0.47), GOLD, 4); }
    f.traverse(o => { if (o.geometry && !o.geometry.done) { o.geometry.computeVertexNormals(); o.geometry.done = 1; } });
    f.matrixAutoUpdate = false; this.add(f);
  }
  update(...a) { super.update(...a); this.poseBraid(); this.fork.matrix.copy(this.rig.sword); this.updateMatrixWorld(true); }
  /** World position along the fork, 0 grip -> 1 tip. */
  forkPoint(k, out = V()) { return out.set(0, 0, 0.12 + 0.8 * k).applyMatrix4(this.rig.sword); }
}

export class Nimr extends Fighter {
  constructor() {
    super({ geo: buildNimr(), look: NIMR_LOOK, face: new NimrFace(NIMR_LOOK), body: NIMR_BODY, scale: 1.17, glow: '#12f07c', self: [1, 0.45], shade: V(0.42, 0.40, 0.58), line: 1.9 });
    this.name = 'nimr'; for (const c of this.caps) c.r *= 1.35;
    this.u.uCrack = { value: 0 }; for (const m of [this.body, this.ink]) m.material.uniforms.uCrack = this.u.uCrack;
    const colors = { outer: SASH, inner: '#0a4537', trim: SASH };
    for (const [x, len, w] of [[-0.135, 0.70, 0.115], [-0.065, 0.54, 0.10]]) this.addCloth({ cols: 6, rows: 14, length: len, anchor: (rig, u, out) => rig.point('hips', [x + (u - 0.5) * w, 0.035 - Math.abs(u - 0.5) * 0.01, 0.158 - (x + (u - 0.5) * w) ** 2 * 2.0], out), outward: (rig, u, out) => out.set(-0.25, -1, 0.42).normalize().transformDirection(rig.get('hips')), flare: 0.35, colors, tatter: 0.22, trimI: 0, wind: 0.9, stiff: 0.25 });
    // Bronze bell on a cord at the left hip: heard before he is seen.
    this.cord = this.addCloth({ cols: 2, rows: 6, length: 0.115, anchor: (rig, u, out) => rig.point('hips', [0.200, 0.050, 0.118 + (u - 0.5) * 0.016], out), outward: (rig, u, out) => out.set(0.35, -1, 0).normalize().transformDirection(rig.get('hips')), flare: 0, colors: { outer: '#d8c69a', inner: '#b7a276', trim: '#d8c69a' }, trimI: 0, wind: 0.12, stiff: 0.6, drag: 0.992 });
    const b = this.bell = new THREE.Group(), pts = [[0.002, 0.062], [0.016, 0.060], [0.026, 0.050], [0.031, 0.030], [0.036, 0.010], [0.047, 0.0], [0.046, -0.006], [0.036, -0.004], [0.004, 0.004]].map(p => new THREE.Vector2(...p));
    const g = new THREE.LatheGeometry(pts.reverse(), 20); g.computeVertexNormals(); part(b, g, BRONZE, 1, this.u, 1.4); part(b, new THREE.TorusGeometry(0.0125, 0.0036, 6, 14).translate(0, 0.072, 0), '#8a5f2a', 1, this.u, 1); part(b, new THREE.TorusGeometry(0.0335, 0.0022, 5, 20).rotateX(Math.PI / 2).translate(0, 0.020, 0), '#6b4820', 1, this.u, 0.8); part(b, new THREE.SphereGeometry(0.0115, 10, 8).translate(0, -0.012, 0), '#5a3d1c', 1, this.u, 1);
    b.matrixAutoUpdate = false; this.add(b);
  }
  update(...a) {
    super.update(...a);
    const c = this.cord, p = c.p, n = c.rows - 1, q = r => V((p[r * 6] + p[r * 6 + 3]) / 2, (p[r * 6 + 1] + p[r * 6 + 4]) / 2, (p[r * 6 + 2] + p[r * 6 + 5]) / 2), e = q(n), y = q(n - 2).sub(e).normalize(), z = V(0, 0, 1).addScaledVector(y, -y.z).normalize(), x = V().crossVectors(y, z), s = this.rig.scale * 1.15;
    this.bell.matrix.makeBasis(x.multiplyScalar(s), y.clone().multiplyScalar(s), z.multiplyScalar(s)).setPosition(e.addScaledVector(y, -0.078 * s)); this.updateMatrixWorld(true);
  }
}
