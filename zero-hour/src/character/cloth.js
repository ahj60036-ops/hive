// Position-based cloth: coat tails, capes and scarves. Fixed step, deterministic, collides with leg capsules.
import * as THREE from 'three';
import { toonMaterial } from '../core/toon.js';
import { noise1 } from '../core/math.js';

const STEP = 1 / 60;
export class Cloth {
  /** anchor(rig, u, out) gives the world position of the pinned edge; normal(rig,u,out) the outward direction. */
  constructor({ cols, rows, length, anchor, outward, flare = 0.5, colors, tatter = 0, trimI = 0.3, wind = 1, stiff = 0.35, pinRows = 1, shared, lengthAt = () => 1, drag = 0.985 }) {
    Object.assign(this, { cols, rows, length, anchor, outward, flare, wind, stiff, pinRows, lengthAt, drag });
    const n = cols * rows;
    this.p = new Float32Array(n * 3); this.o = new Float32Array(n * 3); this.nrm = new Float32Array(n * 3);
    const g = this.geo = new THREE.BufferGeometry(), col = [], aux = [], uv = [], idx = [], c = new THREE.Color(colors.outer);
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { col.push(c.r, c.g, c.b); aux.push(0, 1, 0); uv.push(j / (cols - 1), i / (rows - 1)); }
    for (let i = 0; i < rows - 1; i++) for (let j = 0; j < cols - 1; j++) { const a = i * cols + j; idx.push(a, a + cols, a + 1, a + 1, a + cols, a + cols + 1); }
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('normal', new THREE.BufferAttribute(this.nrm, 3).setUsage(THREE.DynamicDrawUsage));
    for (const [k, a, s] of [['aColor', col, 3], ['aAux', aux, 3], ['aUv', uv, 2]]) g.setAttribute(k, new THREE.Float32BufferAttribute(a, s));
    g.setIndex(idx);
    this.mat = toonMaterial({ cloth: cols, uniforms: { ...shared, uInner: { value: new THREE.Color(colors.inner) }, uTrim: { value: new THREE.Color(colors.trim) }, uTatter: { value: tatter }, uTrimI: { value: trimI } } });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false;
    this.rest = new Float32Array(cols); this.a = new THREE.Vector3(); this.b = new THREE.Vector3();
    this.seed = Math.random;
  }
  pin(rig) {
    const { p, o, cols, a, b } = this;
    for (let j = 0; j < cols; j++) {
      const u = j / (cols - 1); this.anchor(rig, u, a); this.outward(rig, u, b);
      const seg = this.length * this.lengthAt(u) / (this.rows - 1) * rig.scale;
      for (let i = 0; i < this.pinRows; i++) { const k = (i * cols + j) * 3; const y = i * seg;
        o[k] = p[k] = a.x + b.x * y; o[k + 1] = p[k + 1] = a.y + b.y * y; o[k + 2] = p[k + 2] = a.z + b.z * y; }
    }
  }
  reset(rig) {
    const { p, o, cols, rows, a, b } = this;
    for (let j = 0; j < cols; j++) {
      const u = j / (cols - 1); this.anchor(rig, u, a); this.outward(rig, u, b);
      const seg = this.length * this.lengthAt(u) / (rows - 1) * rig.scale;
      for (let i = 0; i < rows; i++) { const k = (i * cols + j) * 3; const f = i * seg;
        o[k] = p[k] = a.x + b.x * f * 0.35; o[k + 1] = p[k + 1] = a.y - f * 0.93; o[k + 2] = p[k + 2] = a.z + b.z * f * 0.35; }
    }
    for (let j = 0; j < cols - 1; j++) { this.anchor(rig, j / (cols - 1), a); this.anchor(rig, (j + 1) / (cols - 1), b); this.rest[j] = a.distanceTo(b); }
  }
  step(rig, wind, w, k, caps, floor = 0.02) {
    // k scales the step for slow motion.
    const { p, o, cols, rows } = this, dt = STEP * k, g = 9.8 * dt * dt * 0.9, n = cols * rows, dr = Math.pow(this.drag, k);
    for (let q = this.pinRows * cols; q < n; q++) {
      const i = q * 3, row = Math.floor(q / cols) / rows, j = q % cols;
      const f = this.wind * dt * dt * (0.4 + row) * (6 + 5 * noise1(w * 2.3 + j * 0.22 - row * 1.5, 3) + 3 * noise1(w * 6.1 + j * 0.5 - row * 3, 5));
      const vx = (p[i] - o[i]) * dr, vy = (p[i + 1] - o[i + 1]) * dr, vz = (p[i + 2] - o[i + 2]) * dr;
      o[i] = p[i]; o[i + 1] = p[i + 1]; o[i + 2] = p[i + 2];
      p[i] += vx + wind.x * f; p[i + 1] += vy - g + wind.y * f; p[i + 2] += vz + wind.z * f + noise1(w * 3 + j * 0.7 - row * 4, 9) * dt * dt * 5 * this.wind;
    }
    this.pin(rig);
    for (let it = 0; it < 5; it++) {
      for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
        const q = i * cols + j, L = this.length * this.lengthAt(j / (cols - 1)) / (rows - 1) * rig.scale;
        if (i + 1 < rows) this.link(q, q + cols, L, i < this.pinRows ? 0 : 0.5, 1);
        if (i + 2 < rows) this.link(q, q + 2 * cols, L * 2, i < this.pinRows ? 0 : 0.5, this.stiff);
        if (j + 1 < cols && i >= this.pinRows) this.link(q, q + 1, this.rest[j] * (1 + this.flare * i / rows), 0.5, 0.9);
      }
      for (let q = this.pinRows * cols; q < n; q++) {
        const i = q * 3; if (p[i + 1] < floor) { p[i + 1] = floor; o[i] = p[i] * 0.5 + o[i] * 0.5; o[i + 2] = p[i + 2] * 0.5 + o[i + 2] * 0.5; }
        for (const c of caps) collide(p, i, c);
      }
    }
  }
  link(a, b, L, wa, k) {
    const p = this.p; a *= 3; b *= 3;
    const x = p[b] - p[a], y = p[b + 1] - p[a + 1], z = p[b + 2] - p[a + 2], d = Math.sqrt(x * x + y * y + z * z) || 1e-6, f = (d - L) / d * k, wb = 1 - wa;
    p[a] += x * f * wa; p[a + 1] += y * f * wa; p[a + 2] += z * f * wa; p[b] -= x * f * wb; p[b + 1] -= y * f * wb; p[b + 2] -= z * f * wb;
  }
  commit() {
    const { p, nrm, cols, rows } = this;
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
      const l = (i * cols + Math.max(0, j - 1)) * 3, r = (i * cols + Math.min(cols - 1, j + 1)) * 3, u = (Math.max(0, i - 1) * cols + j) * 3, d = (Math.min(rows - 1, i + 1) * cols + j) * 3, q = (i * cols + j) * 3;
      const ax = p[d] - p[u], ay = p[d + 1] - p[u + 1], az = p[d + 2] - p[u + 2], bx = p[r] - p[l], by = p[r + 1] - p[l + 1], bz = p[r + 2] - p[l + 2];
      const x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx, m = Math.hypot(x, y, z) || 1;
      nrm[q] = x / m; nrm[q + 1] = y / m; nrm[q + 2] = z / m;
    }
    this.geo.attributes.position.needsUpdate = this.geo.attributes.normal.needsUpdate = true;
  }
}
function collide(p, i, c) {
  const { a, b, r } = c, abx = b.x - a.x, aby = b.y - a.y, abz = b.z - a.z;
  let t = ((p[i] - a.x) * abx + (p[i + 1] - a.y) * aby + (p[i + 2] - a.z) * abz) / (abx * abx + aby * aby + abz * abz);
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  const x = p[i] - a.x - abx * t, y = p[i + 1] - a.y - aby * t, z = p[i + 2] - a.z - abz * t, d = Math.sqrt(x * x + y * y + z * z);
  if (d < r && d > 1e-5) { const k = (r - d) / d; p[i] += x * k; p[i + 1] += y * k; p[i + 2] += z * k; }
}
