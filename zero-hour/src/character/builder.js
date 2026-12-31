// Geometry kit used to sculpt the fighters: lofted tubes, armour shells, hair locks and inlaid lines.
// All shapes are authored in rest-pose space and carry skin weights, so one skinned mesh = one character.
import * as THREE from 'three';
import { B, REST } from './rig.js';
import { clamp, lerp } from '../core/math.js';

export const MAT = { cloth: 0, armor: 1, skin: 2, hair: 3, glow: 4, face: 5, leather: 6 };
const v = (x, y, z) => new THREE.Vector3(x, y, z);

export class Builder {
  constructor() { this.pos = []; this.nor = []; this.col = []; this.aux = []; this.si = []; this.sw = []; this.idx = []; }

  /** @param style {color, mat, fold, flex, w:[[bone,weight],…]} */
  vert(p, n, st, w = st.w, flex = 0, color = st.color) {
    this.pos.push(p.x, p.y, p.z);
    this.nor.push(n.x, n.y, n.z);
    const c = new THREE.Color(color);
    this.col.push(c.r, c.g, c.b);
    this.aux.push(st.mat ?? 0, st.fold ?? 0, flex);
    const i = [0, 0, 0, 0], g = [0, 0, 0, 0];
    w.slice(0, 4).forEach(([bone, k], j) => { i[j] = B[bone]; g[j] = k; });
    this.si.push(...i); this.sw.push(...g);
    return this.pos.length / 3 - 1;
  }

  /** Adds an indexed patch whose normals are computed from its own faces (no seams between patches). */
  patch(points, faces, st, wFn, flexFn, colorFn) {
    const N = points.map(() => v(0, 0, 0)), e1 = v(), e2 = v();
    for (const [i, j, k] of faces) {
      e1.subVectors(points[j], points[i]); e2.subVectors(points[k], points[i]);
      const n = e1.cross(e2); N[i].add(n); N[j].add(n); N[k].add(n);
    }
    const base = this.pos.length / 3;
    points.forEach((p, i) => this.vert(p, N[i].normalize(), st, wFn ? wFn(p, i) : st.w, flexFn ? flexFn(p, i) : 0, colorFn ? colorFn(p, i) : st.color));
    for (const f of faces) this.idx.push(f[0] + base, f[1] + base, f[2] + base);
  }

  /** Vertical loft. Stations: {y, rx, rz, rb?, cx?, cz?, n?, w?}. Listed top to bottom. */
  tube(st, stations, seg = 16, o = {}) {
    const pts = [], ws = [], faces = [];
    stations.forEach(s => {
      for (let j = 0; j < seg; j++) { pts.push(tubePoint(s, (j / seg) * Math.PI * 2)); ws.push(s.w ?? st.w); }
    });
    const R = stations.length;
    for (let i = 0; i < R - 1; i++) for (let j = 0; j < seg; j++) {
      const a = i * seg + j, b = i * seg + (j + 1) % seg, c = a + seg, d = b + seg;
      faces.push([a, c, b], [b, c, d]);
    }
    for (const [ring, flip] of [[0, false], [R - 1, true]]) {
      if (o.open) break;
      const s = stations[ring], ci = pts.length;
      pts.push(v(s.cx ?? 0, s.y, s.cz ?? 0)); ws.push(s.w ?? st.w);
      for (let j = 0; j < seg; j++) {
        const a = ring * seg + j, b = ring * seg + (j + 1) % seg;
        faces.push(flip ? [ci, b, a] : [ci, a, b]);
      }
    }
    this.patch(pts, faces, st, (p, i) => ws[i], null, o.color);
    return stations;
  }

  /** Thick curved plate: fn(u,v)->Vector3 outer surface, u,v in 0..1. */
  shell(st, fn, nu, nv, th = 0.012, o = {}) {
    const pts = [], faces = [], G = [], id = (i, j) => i * (nv + 1) + j;
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) G.push(fn(i / nu, j / nv));
    const N = G.map((_, k) => {
      const i = Math.floor(k / (nv + 1)), j = k % (nv + 1);
      const du = G[id(Math.min(nu, i + 1), j)].clone().sub(G[id(Math.max(0, i - 1), j)]);
      const dv = G[id(i, Math.min(nv, j + 1))].clone().sub(G[id(i, Math.max(0, j - 1))]);
      return du.cross(dv).normalize();
    });
    const sgn = o.flip ? -1 : 1;
    // Bevel: the rim sits slightly inside the outer surface, which catches the cel highlight.
    G.forEach((p, k) => {
      const i = Math.floor(k / (nv + 1)), j = k % (nv + 1), rim = i === 0 || j === 0 || i === nu || j === nv;
      pts.push(p.clone().addScaledVector(N[k], sgn * (rim ? 0 : th * 0.8)));
    });
    const O = pts.length;
    G.forEach((p, k) => pts.push(p.clone().addScaledVector(N[k], -sgn * th)));
    const quad = (a, b, c, d) => (o.flip ? faces.push([a, c, b], [b, c, d]) : faces.push([a, b, c], [b, d, c]));
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const a = id(i, j), b = id(i + 1, j), c = id(i, j + 1), e = id(i + 1, j + 1);
      quad(a, b, c, e); quad(O + b, O + a, O + e, O + c);
    }
    for (let i = 0; i < nu; i++) { quad(id(i + 1, 0), id(i, 0), O + id(i + 1, 0), O + id(i, 0)); quad(id(i, nv), id(i + 1, nv), O + id(i, nv), O + id(i + 1, nv)); }
    for (let j = 0; j < nv; j++) { quad(id(0, j), id(0, j + 1), O + id(0, j), O + id(0, j + 1)); quad(id(nu, j + 1), id(nu, j), O + id(nu, j + 1), O + id(nu, j)); }
    this.patch(pts, faces, st, o.w, null, o.color);
  }

  /** Flat ribbon inlaid along a path; used for trims and the glowing circuitry. */
  line(st, pts, nors, width, lift = 0.004, ws, taper = false) {
    const P = [], F = [], W = [];
    pts.forEach((p, i) => {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
      const side = b.clone().sub(a).cross(nors[i]).normalize();
      const w = width * (taper ? 1 - Math.abs(i / (pts.length - 1) * 2 - 1) ** 3 : 1) * 0.5;
      const c = p.clone().addScaledVector(nors[i], lift);
      P.push(c.clone().addScaledVector(side, w), c.clone().addScaledVector(side, -w));
      W.push(ws?.[i] ?? st.w, ws?.[i] ?? st.w);
      if (i) { const k = i * 2; F.push([k - 2, k - 1, k], [k - 1, k + 1, k], [k - 2, k, k - 1], [k - 1, k, k + 1]); }
    });
    const base = this.pos.length / 3;
    P.forEach((p, i) => this.vert(p, nors[i >> 1], st, W[i]));
    F.forEach(f => this.idx.push(...f.map(x => x + base)));
  }

  /** Line that follows a tube surface: path = [[angle, y], …] (angle 0 = front, +x = left). */
  tubeLine(st, stations, path, width, lift = 0.004, steps = 6) {
    const P = [], N = [], W = [];
    for (let i = 0; i < path.length - 1; i++) for (let s = 0; s <= steps; s++) {
      if (s === steps && i < path.length - 2) continue;
      const a = lerp(path[i][0], path[i + 1][0], s / steps), y = lerp(path[i][1], path[i + 1][1], s / steps);
      const { p, n, w } = tubeSurface(stations, a, y); P.push(p); N.push(n); W.push(w);
    }
    this.line(st, P, N, width, lift, W);
  }

  /** Tapered, creased hair lock along a spine. */
  lock(st, spine, width, thick, center, o = {}) {
    const n = spine.length, base = this.pos.length / 3, taper = o.taper ?? (t => Math.pow(1 - t, 0.85) * (0.5 + 0.75 * Math.min(1, t * 2.6)));
    const T = v(), O = v(), S = v(); st = { ...st, fold: st.mat === MAT.hair ? (this.locks = (this.locks || 0) + 0.618) % 1 : st.fold };
    spine.forEach((p, i) => {
      const t = i / (n - 1), k = Math.max(0.02, taper(t));
      T.subVectors(spine[Math.min(n - 1, i + 1)], spine[Math.max(0, i - 1)]).normalize();
      O.subVectors(p, center); if (o.up) O.add(o.up);
      O.addScaledVector(T, -O.dot(T)).normalize();
      S.crossVectors(T, O);
      if (o.twist) { const c = Math.cos(o.twist * t), s = Math.sin(o.twist * t), O2 = O.clone().multiplyScalar(c).addScaledVector(S, s); S.multiplyScalar(c).addScaledVector(O, -s); O.copy(O2); }
      const w = width * k * 0.5, h = thick * k, flex = (o.flex ?? 0) * Math.pow(Math.max(0, t - 0.15) / 0.85, 1.7);
      const ring = [[0, 1], [0.62, 0.62], [1, 0], [0.5, -0.5], [-0.5, -0.5], [-1, 0], [-0.62, 0.62]];
      for (const [a, b] of ring) {
        const q = p.clone().addScaledVector(S, a * w).addScaledVector(O, b * h);
        const nn = O.clone().multiplyScalar(b * 0.9 + 0.35).addScaledVector(S, a * 0.85).normalize();
        this.vert(q, nn, st, st.w, flex, o.tip && t > 0.6 ? new THREE.Color(st.color).lerp(new THREE.Color(o.tip), (t - 0.6) / 0.4) : st.color);
      }
    });
    const m = 7;
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < m; j++) {
      const a = base + i * m + j, b = base + i * m + (j + 1) % m, c = a + m, d = b + m;
      this.idx.push(a, b, c, b, d, c);
    }
  }

  ellipsoid(st, c, r, seg = 12, rows = 8, rotM) {
    const pts = [], faces = [];
    for (let i = 0; i <= rows; i++) for (let j = 0; j < seg; j++) {
      const f = (i / rows) * Math.PI, a = (j / seg) * Math.PI * 2;
      const p = v(Math.sin(f) * Math.sin(a) * r[0], Math.cos(f) * r[1], Math.sin(f) * Math.cos(a) * r[2]);
      if (rotM) p.applyMatrix4(rotM);
      pts.push(p.add(v(...c)));
    }
    for (let i = 0; i < rows; i++) for (let j = 0; j < seg; j++) {
      const a = i * seg + j, b = i * seg + (j + 1) % seg; faces.push([a, a + seg, b], [b, a + seg, b + seg]);
    }
    this.patch(pts, faces, st);
  }

  /** Capsule-like finger segment chain through points. */
  finger(st, pts, r) {
    const P = [], F = [], seg = 6;
    pts.forEach((p, i) => {
      const T = pts[Math.min(pts.length - 1, i + 1)].clone().sub(pts[Math.max(0, i - 1)]).normalize();
      const U = Math.abs(T.x) > 0.8 ? v(0, 1, 0) : v(1, 0, 0), S = U.clone().cross(T).normalize(), O = T.clone().cross(S);
      const k = r * (i === pts.length - 1 ? 0.55 : 1 - i * 0.06);
      for (let j = 0; j < seg; j++) { const a = (j / seg) * Math.PI * 2; P.push(p.clone().addScaledVector(S, Math.cos(a) * k).addScaledVector(O, Math.sin(a) * k)); }
    });
    for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < seg; j++) {
      const a = i * seg + j, b = i * seg + (j + 1) % seg; F.push([a, b, a + seg], [b, b + seg, a + seg]);
    }
    const e = P.length; P.push(pts[pts.length - 1].clone()); for (let j = 0; j < seg; j++) F.push([e - seg + j, e - seg + (j + 1) % seg, e]);
    this.patch(P, F, st);
  }

  build() {
    const g = new THREE.BufferGeometry(), f = (n, a, k) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, k));
    f('position', this.pos, 3); f('normal', this.nor, 3); f('aColor', this.col, 3); f('aAux', this.aux, 3); f('skinWeight', this.sw, 4);
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(this.si, 4));
    g.setIndex(this.idx);
    return g;
  }
}

export function tubePoint(s, a) {
  const n = s.n ?? 2, ca = Math.cos(a), sa = Math.sin(a);
  const x = Math.sign(sa) * Math.pow(Math.abs(sa), 2 / n) * s.rx;
  const z = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / n) * (ca < 0 ? s.rb ?? s.rz : s.rz);
  return v((s.cx ?? 0) + x, s.y, (s.cz ?? 0) + z);
}
export function tubeSurface(stations, a, y) {
  let i = 0; while (i < stations.length - 2 && y < stations[i + 1].y) i++;
  const A = stations[i], C = stations[i + 1], t = clamp((A.y - y) / (A.y - C.y || 1));
  const at = (ang, tt) => tubePoint(A, ang).lerp(tubePoint(C, ang), tt);
  const p = at(a, t), n = at(a + 0.05, t).sub(at(a - 0.05, t)).cross(tubePoint(C, a).sub(tubePoint(A, a))).normalize().negate();
  return { p, n, w: (t < 0.5 ? A : C).w };
}

export const blend = (a, b, k) => [[a, 1 - k], [b, k]];
export const restOf = n => v(...REST[n]);
