// Batched camera-facing ribbons rebuilt each frame: lightning, light trails, slash arcs, sword smears.
import * as THREE from 'three';
import { withG } from '../core/globals.js';
import { fxMaterial } from '../core/post.js';
import { rng } from '../core/math.js';
const MAX = 26000;
export class Ribbons extends THREE.Mesh {
  constructor() {
    const g = new THREE.BufferGeometry(); for (const [k, n] of [['position', 3], ['aCol', 3], ['aV', 2]]) g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(MAX * n), n).setUsage(THREE.DynamicDrawUsage)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(MAX * 3), 1).setUsage(THREE.DynamicDrawUsage));
    super(g, fxMaterial({ uniforms: withG(), vertexShader: 'attribute vec3 aCol; attribute vec2 aV; varying vec3 vC; varying vec2 vV; void main(){ vC=aCol; vV=aV; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', fragmentShader: 'precision highp float; varying vec3 vC; varying vec2 vV; void main(){ float e=1.-abs(vV.x); float g=e*e; vec3 c=vC*(g*.55+smoothstep(.55,.8,e)*1.2)+vec3(1.)*smoothstep(.72,.95,e)*max(vC.r,max(vC.g,vC.b))*.55*vV.y; gl_FragColor=vec4(c,g); }' }));
    this.frustumCulled = false; this.renderOrder = 8; this.n = 0; this.k = 0; this.eye = new THREE.Vector3(); this.a = new THREE.Vector3(); this.b = new THREE.Vector3();
  }
  begin(eye) { this.n = this.k = 0; this.eye.copy(eye); }
  v(x, y, z, c, i, s, hot) { const { position: p, aCol, aV } = this.geometry.attributes, n = this.n++; p.array[n * 3] = x; p.array[n * 3 + 1] = y; p.array[n * 3 + 2] = z; aCol.array[n * 3] = c[0] * i; aCol.array[n * 3 + 1] = c[1] * i; aCol.array[n * 3 + 2] = c[2] * i; aV.array[n * 2] = s; aV.array[n * 2 + 1] = hot; return n; }
  /** pts: Vector3[]; width & power may be functions of 0..1 along the ribbon. */
  add(pts, width, col, power = 1, hot = 1) {
    if (this.n + pts.length * 2 > MAX) return; const { a, b, eye } = this, W = typeof width === 'function' ? width : () => width, P = typeof power === 'function' ? power : () => power, idx = this.geometry.index.array; let l = -1;
    pts.forEach((p, i) => { const t = i / (pts.length - 1 || 1), w = W(t); a.subVectors(pts[Math.min(pts.length - 1, i + 1)], pts[Math.max(0, i - 1)]); b.subVectors(eye, p); a.cross(b).normalize().multiplyScalar(w); const k = P(t), q = this.v(p.x + a.x, p.y + a.y, p.z + a.z, col, k, -1, hot); this.v(p.x - a.x, p.y - a.y, p.z - a.z, col, k, 1, hot); if (l >= 0) { idx.set([l, l + 1, q, l + 1, q + 1, q], this.k); this.k += 6; } l = q; });
  }
  /** Explicit strip between two rails; used for blade smears. s runs 0 (root) -> 1 (tip). */
  strip(A, B, col, power, hot = 0.6) {
    if (this.n + A.length * 6 > MAX) return; const idx = this.geometry.index.array, S = [[0, 1, 0], [0.45, 0.72, 0.25], [0.9, 0.05, 1], [1, 1, 0.2]]; let l = -1;
    A.forEach((a, i) => { const k = power(i / (A.length - 1)), f = this.n; for (const [t, e, m] of S) this.v(a.x + (B[i].x - a.x) * t, a.y + (B[i].y - a.y) * t, a.z + (B[i].z - a.z) * t, col, k * (0.35 + m), e, hot); if (l >= 0) for (let j = 0; j < S.length - 1; j++) { idx.set([l + j, l + j + 1, f + j, l + j + 1, f + j + 1, f + j], this.k); this.k += 6; } l = f; });
  }
  bolt(p0, p1, { seed = 1, jag = 0.18, width = 0.03, col = [0.3, 0.6, 1], power = 4, depth = 6, forks = 2 } = {}) {
    const R = rng(Math.floor(seed * 7919) + 13), L = p0.distanceTo(p1); let pts = [p0.clone(), p1.clone()], amp = L * jag;
    for (let d = 0; d < depth; d++) { const o = [pts[0]]; for (let i = 1; i < pts.length; i++) { const m = pts[i - 1].clone().add(pts[i]).multiplyScalar(0.5); m.x += (R() - 0.5) * amp; m.y += (R() - 0.5) * amp; m.z += (R() - 0.5) * amp; o.push(m, pts[i]); } pts = o; amp *= 0.52; }
    this.add(pts, t => width * (1 - t * 0.5), col, power); this.add(pts, t => width * 5 * (1 - t * 0.4), col, power * 0.09, 0);
    for (let f = 0; f < forks; f++) { const i = Math.floor((0.2 + R() * 0.6) * pts.length), s = pts[i], e = s.clone().lerp(p1, 0.3 + R() * 0.3); e.x += (R() - 0.5) * L * 0.45; e.z += (R() - 0.5) * L * 0.3; e.y += (R() - 0.5) * L * 0.2; this.bolt(s, e, { seed: seed + f + 1.37, jag, width: width * 0.5, col, power: power * 0.6, depth: Math.max(2, depth - 2), forks: 0 }); }
  }
  end() { const g = this.geometry; for (const k of ['position', 'aCol', 'aV']) { const a = g.attributes[k]; a.clearUpdateRanges(); a.addUpdateRange(0, this.n * a.itemSize); a.needsUpdate = true; } g.index.clearUpdateRanges(); g.index.addUpdateRange(0, this.k); g.index.needsUpdate = true; g.setDrawRange(0, this.k); this.visible = this.k > 0; }
}
