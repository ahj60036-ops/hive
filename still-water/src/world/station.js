// The drowned terminus: iron-and-glass vault, two platforms, a dead commuter train, a stopped clock.
// Tracks run along z. y = 0 is the water surface; the platforms lie FLOOR metres below it.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { withG, GLSL_NOISE, GLSL_SCENE } from '../../../zero-hour/src/core/globals.js';
import { paint, rockGeo } from '../../../zero-hour/src/world/city.js';
import { rng } from '../../../zero-hour/src/core/math.js';

export const FLOOR = -0.075, Z0 = 26, Z1 = -56, BAY = 8, SPAN = 16, SPRING = 7, RISE = 9.5, CLOCK = [0, 11.4, Z1 + 1.6];
/** Holes in the roof: [x, z, radius] of the pool each one throws on the water. */
export const POOLS = [[-6.4, -3.2, 2.5], [6.6, -7.5, 2.7], [-8.4, -21, 3.0], [5.2, -27, 2.2], [-2.0, -40, 3.4], [8.8, 7.5, 2.4], [-7.2, 11, 2.0]];
const arch = a => [Math.sin(a) * SPAN, SPRING + Math.cos(a) * RISE]; // a = 0 crown
const v = (x, y, z) => new THREE.Vector3(x, y, z);
const C = { iron: '#2f4247', iron2: '#3f565a', rust: '#7a4a33', brick: '#6b5a52', brick2: '#59504e', stone: '#8f9a92', wood: '#6a4a36', green: '#2f5a4a', cream: '#c9bf9d', dark: '#141c20', pale: '#dff3ea', leaf: '#4f6b3e' };

export const setMaterial = () => new THREE.ShaderMaterial({
  uniforms: withG(), side: THREE.DoubleSide,
  vertexShader: 'attribute vec3 aC; attribute float aE; varying vec3 vC,vN,vP; varying float vE; void main(){ vC=aC; vE=aE; vec4 w=modelMatrix*vec4(position,1.); vN=normalize(mat3(modelMatrix)*normal); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
  fragmentShader: `precision highp float; ${GLSL_NOISE}${GLSL_SCENE} varying vec3 vC,vN,vP; varying float vE;
   void main(){ vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N;
    float n=vn3(vP*vec3(2.1,.7,2.1))*.6+vn3(vP*vec3(9.,2.2,9.))*.4;                    // vertical grime
    float l=smoothstep(.50,.55,dot(N,uKeyDir)*.5+.5+(n-.45)*.34), l2=smoothstep(.30,.34,dot(N,uKeyDir)*.5+.5+(n-.45)*.3);
    vec3 c=vC*mix(mix(vec3(.17,.27,.32),vec3(.32,.46,.50),l2),vec3(.98,1.,.88),l)*(.72+.5*n);
    float drip=smoothstep(.62,.80,vn(vec2(dot(vP.xz,vec2(1.,1.))*3.1,vP.y*.35)))*(1.-abs(N.y)); c=mix(c,c*vec3(.62,.50,.42),drip*.55);
    if(abs(vP.x)>15.5||vP.z<-55.5){ float q=abs(vP.x)>15.5?vP.z:vP.x; vec2 bk=vec2(q*2.1,vP.y*5.6); float rw=floor(bk.y); bk.x+=.5*mod(rw,2.); vec2 bf=fract(bk); float mo=max(step(bf.x,.05),step(bf.y,.13)); float far=exp(-distance(vP,cameraPosition)*.045); c*=mix(1.,mix(.80+.45*h21(vec2(floor(bk.x),rw)),.55,mo),far); }
    float line=smoothstep(1.35,.0,vP.y+(vn(vP.xz*1.7)-.5)*.5); c=mix(c,c*vec3(.42,.62,.52),line*.75);                 // tide mark
    c+=vec3(.20,.30,.30)*smoothstep(.8,.97,N.y)*.22*(.4+n);
    for(int i=0;i<2;i++){ vec4 L=i==0?uRed:uBlue; vec3 q=i==0?CRIM:AZUR; vec3 d=L.xyz-vP; float r=length(d); d/=r; c+=(vC*1.4+.02)*q*(L.w/(1.+L.w*.15))/(1.+r*r*.10)*.55*(.25+smoothstep(.0,.08,dot(N,d)+(n-.4)*.4)*1.2); }
    c+=vC*vE*2.4; gl_FragColor=vec4(applyFog(c,vP),1.); }` });

export function buildStation() {
  const g = new THREE.Group(), R = rng(77), S = [], M4 = new THREE.Matrix4();
  const box = (w, h, d, x, y, z, col, e = 0, rot) => { const q = new THREE.BoxGeometry(w, h, d); if (rot) q.applyMatrix4(M4.makeRotationFromEuler(new THREE.Euler(...rot))); S.push(paint(q.translate(x, y, z), col, e)); };
  const cyl = (r0, r1, h, x, y, z, col, e = 0, rot, seg = 10) => { const q = new THREE.CylinderGeometry(r0, r1, h, seg); if (rot) q.applyMatrix4(M4.makeRotationFromEuler(new THREE.Euler(...rot))); S.push(paint(q.translate(x, y, z), col, e)); };
  const beam = (a, b, w, h, col) => { const d = b.clone().sub(a), L = d.length(), q = new THREE.BoxGeometry(w, h, L + 0.05), m = new THREE.Matrix4().lookAt(a, b, Math.abs(d.y) > L * 0.98 ? v(1, 0, 0) : v(0, 1, 0)); q.applyMatrix4(m).translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); S.push(paint(q, col)); };
  const sheet = (shape, x, y, z, ry, col, e = 0) => { const q = new THREE.ShapeGeometry(shape, 20); if (ry) q.rotateY(ry); S.push(paint(q.translate(x, y, z), col, e)); };
  const zs = []; for (let z = Z0; z >= Z1; z -= BAY) zs.push(z);

  // ── Vault: latticed ribs, purlins, ridge. ──
  const N = 22, A = i => (i / N * 2 - 1) * Math.PI / 2;
  zs.forEach((z, k) => { for (let i = 0; i < N; i++) { if (R() < 0.05 && i > 6 && i < 16) continue; const [x0, y0] = arch(A(i)), [x1, y1] = arch(A(i + 1)); beam(v(x0, y0, z), v(x1, y1, z), 0.16, 0.34, C.iron); const k2 = 0.93, [u0, w0] = [x0 * k2, SPRING + (y0 - SPRING) * k2], [u1, w1] = [x1 * k2, SPRING + (y1 - SPRING) * k2]; beam(v(u0, w0, z), v(u1, w1, z), 0.10, 0.14, C.iron2); beam(v(i % 2 ? x0 : u0, i % 2 ? y0 : w0, z), v(i % 2 ? u1 : x1, i % 2 ? w1 : y1, z), 0.06, 0.07, C.iron2); } });
  for (let i = 1; i < N; i++) { const [x, y] = arch(A(i)); zs.slice(0, -1).forEach(z => { if (R() < 0.10) return; box(0.10, 0.16, BAY, x, y, z - BAY / 2, C.iron); }); }
  // Bent members hanging from the holes.
  for (let i = 0; i < 9; i++) { const a = (R() - 0.5) * 1.7, [x, y] = arch(a), z = Z0 - 6 - R() * 66; beam(v(x, y, z), v(x + (R() - 0.5) * 1.8, y - 1.6 - R() * 2.6, z + (R() - 0.5) * 2.4), 0.08, 0.12, C.rust); }

  // ── Side walls: brick piers, tall arched windows letting pale light in. ──
  for (const s of [1, -1]) {
    box(0.5, SPRING + 0.6, Z0 - Z1, s * (SPAN + 0.25), SPRING / 2 - 0.2, (Z0 + Z1) / 2, C.brick); box(0.9, 0.35, Z0 - Z1, s * (SPAN - 0.1), SPRING + 0.1, (Z0 + Z1) / 2, C.stone);
    zs.slice(0, -1).forEach(z => { const zc = z - BAY / 2, w = 1.7, sh = new THREE.Shape(); sh.moveTo(-w, 0); sh.lineTo(w, 0); sh.lineTo(w, 2.6); sh.absarc(0, 2.6, w, 0, Math.PI); sh.closePath(); sheet(sh, s * (SPAN - 0.03), 1.7, zc, -s * Math.PI / 2, C.pale, R() < 0.8 ? 0.34 : 0.10); for (const q of [-0.85, 0, 0.85]) box(0.08, 4.0, 0.07, s * (SPAN - 0.07), 3.6, zc + q, C.iron); for (const y of [2.9, 4.2]) box(0.08, 0.07, 3.4, s * (SPAN - 0.07), y, zc, C.iron); box(0.7, 7.2, 0.95, s * (SPAN - 0.15), 3.4, z, C.brick2); box(0.95, 0.3, 1.2, s * (SPAN - 0.15), 6.5, z, C.stone); });
  }
  // ── End wall with the great fan window. ──
  const wall = new THREE.Shape(); wall.moveTo(-SPAN - 1, -1); wall.lineTo(SPAN + 1, -1); wall.lineTo(SPAN + 1, SPRING + RISE + 2); wall.lineTo(-SPAN - 1, SPRING + RISE + 2); wall.closePath();
  const fan = new THREE.Path(); fan.moveTo(-10.6, 6.2); fan.absellipse(0, 6.2, 10.6, 9.2, Math.PI, 0, true); fan.closePath(); wall.holes.push(fan); const mk = (x0, w, h) => { const p = new THREE.Path(); p.moveTo(x0 - w, 0.2); p.lineTo(x0 - w, h - w); p.absarc(x0, h - w, w, Math.PI, 0, true); p.lineTo(x0 + w, 0.2); p.closePath(); return p; }; for (const x of [-9.5, 9.5]) wall.holes.push(mk(x, 1.6, 4.9)); sheet(wall, 0, 0, Z1, 0, C.brick2);
  for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12; beam(v(Math.cos(a) * 3.0, 6.2 + Math.sin(a) * 2.7, Z1 + 0.05), v(Math.cos(a) * 10.6, 6.2 + Math.sin(a) * 9.2, Z1 + 0.05), 0.12, 0.16, C.iron); }
  for (const r of [1, 0.72, 0.42]) for (let i = 0; i < 28; i++) { const a = Math.PI * i / 28, b = Math.PI * (i + 1) / 28, p = q => v(Math.cos(q) * 10.6 * r, 6.2 + Math.sin(q) * 9.2 * r, Z1 + 0.08); beam(p(a), p(b), 0.14, r === 1 ? 0.4 : 0.14, r === 1 ? C.stone : C.iron); }
  box(21.6, 0.5, 0.6, 0, 6.05, Z1 + 0.2, C.stone); beam(v(0, 7, CLOCK[2] - 0.6), v(0, 9.0, CLOCK[2] - 0.2), 0.35, 0.35, C.iron); beam(v(0, 13.8, CLOCK[2] - 0.2), v(0, 15.4, Z1), 0.25, 0.25, C.iron);

  // ── Columns along both platforms with curved brackets and lamps. ──
  zs.forEach(z => { for (const s of [1, -1]) { const x = s * 10.2; cyl(0.17, 0.21, 6.4, x, 3.1, z, C.iron2, 0, null, 12); cyl(0.36, 0.42, 0.9, x, 0.3, z, C.iron, 0, null, 8); cyl(0.26, 0.26, 0.12, x, 0.95, z, C.iron, 0, null, 12); cyl(0.42, 0.18, 0.55, x, 6.2, z, C.iron, 0, null, 10); box(0.9, 0.16, 0.9, x, 6.55, z, C.iron);
      for (const d of [1, -1]) for (let i = 0; i < 6; i++) { const p = q => { const a = q / 6 * Math.PI / 2; return [d * (1 - Math.cos(a)) * 1.9, 4.5 + Math.sin(a) * 2.1]; }, [a0, b0] = p(i), [a1, b1] = p(i + 1); beam(v(x, b0, z + a0), v(x, b1, z + a1), 0.07, 0.13, C.iron2); beam(v(x + a0, b0, z), v(x + a1, b1, z), 0.07, 0.13, C.iron2); }
    } }); for (const s of [1, -1]) box(0.28, 0.42, Z0 - Z1, s * 10.2, 6.82, (Z0 + Z1) / 2, C.iron);
  // Hanging lamps, all dead but two.
  zs.slice(0, -1).forEach((z, i) => { for (const s of [1, -1]) { const x = s * 6.4, zc = z - 4, on = (i * 2 + (s > 0)) % 7 === 3; cyl(0.012, 0.012, 9.2, x, 9.6, zc, C.dark, 0, null, 4); cyl(0.06, 0.34, 0.26, x, 4.95, zc, C.iron, 0, null, 12); cyl(0.10, 0.07, 0.10, x, 4.80, zc, on ? '#ffd48a' : '#9fb0a8', on ? 1.8 : 0.05, null, 10); } });
  // ── Platform furniture. ──
  const bench = (x, z, ry, tip = 0) => { const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(tip, ry, 0)).setPosition(x, tip ? 0.1 : 0, z), q0 = S.length; for (let i = 0; i < 4; i++) box(1.9, 0.04, 0.10, 0, 0.43, -0.17 + i * 0.125, C.wood); for (let i = 0; i < 3; i++) box(1.9, 0.10, 0.035, 0, 0.58 + i * 0.14, -0.26 - i * 0.02, C.wood); for (const s of [1, -1]) { box(0.06, 0.52, 0.06, s * 0.78, 0.17, 0.16, C.iron); box(0.06, 0.95, 0.06, s * 0.78, 0.40, -0.25, C.iron); box(0.05, 0.05, 0.5, s * 0.9, 0.66, -0.02, C.iron); } for (let i = q0; i < S.length; i++) S[i].applyMatrix4(m); };
  [[-12.6, 2, Math.PI / 2], [-12.6, -6, Math.PI / 2], [-12.4, -17, 1.4], [12.6, 1, -Math.PI / 2], [12.5, -13, -1.7], [12.6, -20, -Math.PI / 2], [-12.8, -30, Math.PI / 2], [11.6, 10, -1.2]].forEach(q => bench(...q)); bench(8.6, -3.4, 0.5, -1.45);
  for (const [x, z, w, h, c, r] of [[-11.2, 4.4, 0.75, 0.48, '#7c4a36', 0.3], [-11.0, 5.0, 0.5, 0.34, '#46606a', -0.4], [11.4, -9.6, 0.8, 0.52, '#5e4a3c', 0.6], [10.9, -10.3, 0.55, 0.36, '#8a6a44', 0.1], [-8.6, -13.5, 0.7, 0.44, '#5a3d34', 1.0]]) { box(w, h, 0.24, x, h / 2 - 0.08, z, c, 0, [0, r, 0.05]); box(w * 0.2, 0.05, 0.05, x, h - 0.03, z, C.dark, 0, [0, r, 0.05]); for (const q of [0.3, -0.3]) box(0.03, h + 0.01, 0.25, x + Math.cos(r) * w * q, h / 2 - 0.08, z - Math.sin(r) * w * q, C.cream, 0, [0, r, 0.05]); }
  // Rubble below the holes, half drowned.
  for (const [px, pz, pr] of POOLS) for (let i = 0; i < 9; i++) { const a = R() * 6.28, r = pr * (0.75 + R() * 0.9), x = px + Math.cos(a) * r, s = 0.10 + R() * R() * 0.34; if (Math.abs(x) < 3.6 || (Math.abs(Math.abs(x) - 6) < 1.6 && pz > -10)) continue; const q = rockGeo(R() * 9, s); S.push(paint(q.rotateY(R() * 6).translate(x, -0.04, pz + Math.sin(a) * r), R() < 0.5 ? C.brick : C.stone)); }
  beam(v(9.6, 3.2, -15.5), v(4.6, -0.1, -13.2), 0.22, 0.34, C.rust); beam(v(-14.5, 5.2, -26), v(-8.8, -0.1, -24), 0.2, 0.3, C.rust);

  trainInto(S, box, cyl, beam, sheet);
  const mesh = new THREE.Mesh(mergeGeometries(S.map(q => { q.deleteAttribute('uv'); return q; })), setMaterial()); mesh.frustumCulled = false; g.add(mesh);
  g.add(roofGlass(), signs(), ivy(R), sky(), clock(g)); return g;
}

/** Three carriages at x = 0: shell with real window openings, doors stuck open, seats, straps, poles. */
export const TRAIN = { z0: 2.4, len: 15.2, gap: 0.7, n: 3, half: 1.45, sill: 1.02, head: 2.12, eave: 2.62, roof: 3.12 };
function trainInto(S, box, cyl, beam) {
  const T = TRAIN;
  for (let c = 0; c < T.n; c++) {
    const zF = T.z0 - c * (T.len + T.gap), mid = zF - T.len / 2, doors = [zF - 3.6, zF - 11.6], isDoor = z => doors.some(d => Math.abs(z - d) < 0.72), q0 = S.length;
    box(T.half * 2, 0.14, T.len, 0, 0.02, mid, C.dark);
    for (const s of [1, -1]) {
      const x = s * T.half, step = 1.6; let run = [];
      // Walls are cut into slabs between the door gaps.
      const cuts = [zF, doors[0] + 0.72, doors[0] - 0.72, doors[1] + 0.72, doors[1] - 0.72, zF - T.len];
      for (let i = 0; i < 6; i += 2) { const a = cuts[i], b = cuts[i + 1], L = a - b, m = (a + b) / 2; box(0.07, T.sill + 0.12, L, x, T.sill / 2 - 0.06, m, C.green); box(0.085, 0.07, L, x, T.sill - 0.10, m, C.cream); box(0.09, 0.05, L, x, T.sill, m, C.iron); const n = Math.max(1, Math.round(L / step)), w = L / n; for (let k = 0; k <= n; k++) box(0.075, T.head - T.sill, k === 0 || k === n ? 0.16 : 0.10, x, (T.head + T.sill) / 2, a - k * w - (k === 0 ? 0.08 : k === n ? -0.08 : 0), C.cream); for (let k = 0; k < n; k++) box(0.05, 0.035, w, x, T.head - 0.30, a - (k + 0.5) * w, C.iron); }
      box(0.075, T.eave - T.head, T.len, x, (T.eave + T.head) / 2, mid, C.cream); box(0.10, 0.06, T.len, x, T.eave, mid, C.iron);
      for (const d of doors) { for (const dz of [0.99 + (c * 7 + (d === doors[0]) * 3) % 5 * 0.04, -1.02]) { const X = x + s * 0.05; box(0.05, 1.0, 0.62, X, 0.60, d + dz, C.green); box(0.05, 0.14, 0.62, X, 2.05, d + dz, C.green); for (const q of [0.26, -0.26]) box(0.05, 0.9, 0.10, X, 1.55, d + dz + q, C.green); } }
      // Roof slopes.
      for (let i = 0; i < 5; i++) { const a0 = i / 5 * Math.PI / 2, a1 = (i + 1) / 5 * Math.PI / 2, p = a => [s * Math.cos(a) * T.half, T.eave + Math.sin(a) * (T.roof - T.eave)], [x0, y0] = p(a0), [x1, y1] = p(a1), g = new THREE.BufferGeometry(), za = zF, zb = zF - T.len; g.setAttribute('position', new THREE.Float32BufferAttribute([x0, y0, za, x1, y1, za, x1, y1, zb, x0, y0, za, x1, y1, zb, x0, y0, zb], 3)); g.computeVertexNormals(); S.push(paint(g, '#4c5f5c')); }
      // Seats back to the windows, hand straps, poles.
      for (let i = 0; i < 6; i++) { const z = zF - 1.2 - i * 2.5; if (isDoor(z) || isDoor(z - 0.8)) continue; box(0.44, 0.10, 1.5, s * 1.12, 0.50, z - 0.4, '#7a3b34'); box(0.10, 0.52, 1.5, s * 1.36, 0.80, z - 0.4, '#7a3b34'); box(0.40, 0.40, 1.4, s * 1.14, 0.25, z - 0.4, C.dark); }
      for (let i = 0; i < 26; i++) { const z = zF - 0.6 - i * 0.56; box(0.018, 0.20, 0.03, s * 0.62, 2.18, z, '#8a7a5a'); const t = new THREE.TorusGeometry(0.055, 0.010, 5, 12).rotateY(Math.PI / 2 + 0.3 * Math.sin(i * 3)); S.push(paint(t.translate(s * 0.62, 2.03, z), C.cream)); }
      cyl(0.015, 0.015, T.len - 0.4, s * 0.62, 2.29, mid, '#a8b4ae', 0, [Math.PI / 2, 0, 0], 6); for (const d of doors) for (const q of [0.8, -0.8]) cyl(0.018, 0.018, 2.5, s * 0.95, 1.3, d + q, '#a8b4ae', 0, null, 6);
    }
    for (let i = 0; i < 4; i++) box(0.22, 0.03, 1.3, 0, T.roof - 0.16, zF - 2 - i * 3.7, i === (c + 1) % 4 ? '#ffe2a0' : '#8a978f', i === (c + 1) % 4 ? 1.5 : 0.05);
    for (const [ze, open] of [[zF, 0], [zF - T.len, 1]]) { // cab / gangway ends
      const lead = c === 0 && !open; box(T.half * 2, lead ? 1.12 : 1.05, 0.08, 0, 0.45, ze, C.green); for (const x of [-1.38, -0.46, 0.46, 1.38]) box(x * x > 1 ? 0.18 : 0.12, 1.16, 0.09, x, 1.57, ze, C.cream); box(T.half * 2, 0.56, 0.09, 0, 2.40, ze, C.cream); const f = new THREE.Shape(); f.moveTo(-T.half, 0); f.lineTo(T.half, 0); f.absellipse(0, 0, T.half, T.roof - T.eave, 0, Math.PI); S.push(paint(new THREE.ShapeGeometry(f, 16).translate(0, T.eave, ze + (open ? -0.02 : 0.02)), '#4c5f5c'));
      if (lead) { box(2.94, 0.09, 0.11, 0, 0.98, ze + 0.01, C.cream); for (const s of [1, -1]) { cyl(0.17, 0.17, 0.10, s * 0.95, 0.62, ze + 0.06, C.iron, 0, [Math.PI / 2, 0, 0], 16); cyl(0.13, 0.13, 0.12, s * 0.95, 0.62, ze + 0.06, '#b9c8bd', 0.12, [Math.PI / 2, 0, 0], 16); cyl(0.05, 0.05, 0.10, s * 0.62, 0.62, ze + 0.06, '#8c2f2a', 0.2, [Math.PI / 2, 0, 0], 10); } box(1.5, 0.30, 0.06, 0, 2.42, ze + 0.05, C.dark); box(2.5, 0.22, 0.16, 0, 0.06, ze + 0.08, C.iron); }
    }
    if (c === 1) { const m = new THREE.Matrix4().makeTranslation(0.12, -0.10, 0).multiply(new THREE.Matrix4().makeTranslation(0, 0, mid)).multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0, 0.018, 0.035))).multiply(new THREE.Matrix4().makeTranslation(0, 0, -mid)); for (let i = q0; i < S.length; i++) S[i].applyMatrix4(m); }
  }
}

function roofGlass() {
  const pos = [], uv = [], N = 22; for (let i = 0; i < N; i++) for (let z = Z0; z > Z1; z -= BAY) { const a = (i / N * 2 - 1) * Math.PI / 2, b = ((i + 1) / N * 2 - 1) * Math.PI / 2, [x0, y0] = arch(a), [x1, y1] = arch(b); pos.push(x0, y0, z, x1, y1, z, x1, y1, z - BAY, x0, y0, z, x1, y1, z - BAY, x0, y0, z - BAY); const u = i, w = (Z0 - z) / BAY; uv.push(u, w, u + 1, w, u + 1, w + 1, u, w, u + 1, w + 1, u, w + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: withG({ uH: { value: POOLS.map(p => new THREE.Vector3(...p)) } }), side: THREE.DoubleSide, vertexShader: 'varying vec2 vU; varying vec3 vP; void main(){ vU=uv; vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
    fragmentShader: `precision highp float; ${GLSL_NOISE}${GLSL_SCENE} uniform vec3 uH[${POOLS.length}]; varying vec2 vU; varying vec3 vP;
     void main(){ vec2 p=vU*vec2(1.,5.); vec2 id=floor(p), f=fract(p); float h=h21(id+3.7);
      vec2 down=vP.xz-uKeyDir.xz*(vP.y/uKeyDir.y); float hole=0.; for(int i=0;i<${POOLS.length};i++){ float r=length((down-uH[i].xy)/uH[i].z); hole=max(hole,1.-smoothstep(1.,1.35,r+(vn(vP.xz*1.3)-.5)*.6)); }
      float jag=vn(f*4.+id*7.)*.5; if(hole>.5||h<.16) { if(min(min(f.x,1.-f.x),min(f.y,1.-f.y))>.05+.22*jag*h21(id+9.)) discard; }
      if(h<.30&&f.x+f.y*.7+jag*.6>1.05+h) discard;
      float bar=1.-smoothstep(.03,.05,min(f.y,1.-f.y)); vec3 c=mix(vec3(.30,.47,.49),vec3(.62,.80,.78),smoothstep(.25,.75,fbm(vP.xz*.35+id*.2)))*(.65+.5*h21(id)); c*=1.-.6*smoothstep(.5,.75,fbm(vP.xz*vec2(2.,.5)+4.)); c=mix(c,vec3(.05,.08,.09),bar);
      gl_FragColor=vec4(applyFog(c,vP),1.); }` })); m.frustumCulled = false; return m;
}

function sky() {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), new THREE.ShaderMaterial({ uniforms: withG(), side: THREE.BackSide, depthWrite: false, vertexShader: 'varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.); gl_Position=p.xyww; }',
    fragmentShader: `precision highp float; ${GLSL_NOISE}${GLSL_SCENE} varying vec3 vD; void main(){ vec3 d=normalize(vD); vec2 p=d.xz/(max(d.y,0.)+.25)*1.4+uW*.006; float n=fbm(p*1.5+fbm(p*2.)*1.2); vec3 c=mix(vec3(.50,.70,.70),vec3(1.05,1.10,.98),smoothstep(.40,.46,n)*.55+smoothstep(.55,.60,n)*.45); c=mix(c,vec3(1.35,1.25,.95),exp(-distance(d,uKeyDir)*3.)); gl_FragColor=vec4(c,1.); }` })); m.frustumCulled = false; m.renderOrder = -10; return m;
}

/** Painted panels: clock dial, platform sign, dead departure board. All names invented. */
const panel = (cv, w, h, emis = 0) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({ uniforms: withG({ tM: { value: t } }), side: THREE.DoubleSide, vertexShader: 'varying vec2 vU; varying vec3 vP,vN; void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vN=mat3(modelMatrix)*normal; vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: `precision highp float; ${GLSL_NOISE}${GLSL_SCENE} uniform sampler2D tM; varying vec2 vU; varying vec3 vP,vN; void main(){ vec4 t=texture2D(tM,gl_FrontFacing?vU:vec2(1.-vU.x,vU.y)); if(t.a<.5) discard; float n=fbm(vU*vec2(7.,4.)); vec3 c=t.rgb*(${emis.toFixed(2)}+.62)*mix(vec3(.62,.74,.76),vec3(1.05,1.04,.92),smoothstep(.40,.48,n+.12)); gl_FragColor=vec4(applyFog(c,vP),1.); }` })); m.frustumCulled = false; return m; };
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const FONT = '"Alexandria", "DejaVu Sans", sans-serif';
export let hands = null;
function clock() {
  const g = new THREE.Group(), [cv, x] = canvas(1024, 1024), r = 2.55; x.translate(512, 512); x.fillStyle = '#eee4c6'; x.beginPath(); x.arc(0, 0, 505, 0, 7); x.fill(); x.strokeStyle = '#2b3230'; x.lineWidth = 8; x.beginPath(); x.arc(0, 0, 470, 0, 7); x.stroke(); x.lineWidth = 3; x.beginPath(); x.arc(0, 0, 422, 0, 7); x.stroke();
  x.fillStyle = '#20282a'; for (let i = 0; i < 60; i++) { x.save(); x.rotate(i * Math.PI / 30); x.fillRect(i % 5 ? -3 : -8, -466, i % 5 ? 6 : 16, i % 5 ? 30 : 44); x.restore(); } x.font = `800 104px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; '١٢ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ ١٠ ١١'.split(' ').forEach((n, i) => { const a = i * Math.PI / 6; x.fillText(n, Math.sin(a) * 340, -Math.cos(a) * 340 + 6); });
  x.strokeStyle = '#6f7a70'; x.lineWidth = 4; for (const P of [[[180, -470], [120, -260], [170, -120], [60, 40], [90, 210], [-40, 330], [-70, 480]], [[170, -120], [330, -60], [480, -90]], [[60, 40], [-130, 90], [-240, 60]]]) { x.beginPath(); P.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); } x.fillStyle = 'rgba(122,74,51,.35)'; for (const [a, b, l] of [[0, 20, 300], [90, 160, 180], [-160, 110, 220]]) x.fillRect(a, b, 9, l);
  const f = panel(cv, r * 2, r * 2, 0.35); g.add(f); const ring = []; for (const [R, w] of [[r + 0.12, 0.20], [r - 0.02, 0.07]]) ring.push(paint(new THREE.TorusGeometry(R, w, 10, 64), C.iron)); ring.push(paint(new THREE.CylinderGeometry(r + 0.25, r + 0.25, 0.5, 48).rotateX(Math.PI / 2).translate(0, 0, -0.32), C.iron)); for (let i = 0; i < 12; i++) ring.push(paint(new THREE.SphereGeometry(0.09, 8, 6).translate(Math.sin(i * Math.PI / 6) * (r + 0.13), Math.cos(i * Math.PI / 6) * (r + 0.13), 0.18), '#a9813f')); ring.forEach(q => q.deleteAttribute('uv')); g.add(new THREE.Mesh(mergeGeometries(ring), setMaterial()));
  const hand = (L, w, z, col, tail = 0.35) => { const s = new THREE.Shape(); s.moveTo(-w * 0.5, -tail); s.lineTo(w * 0.5, -tail); s.lineTo(w, L * 0.62); s.lineTo(0, L); s.lineTo(-w, L * 0.62); s.closePath(); const q = paint(new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false }).translate(0, 0, z), col); const m = new THREE.Mesh(q, setMaterial()); g.add(m); return m; };
  hands = { h: hand(1.25, 0.12, 0.10, '#141b1c'), m: hand(2.0, 0.085, 0.15, '#141b1c'), s: hand(2.12, 0.030, 0.20, '#9c2f24', 0.6) }; g.add(new THREE.Mesh(paint(new THREE.CylinderGeometry(0.12, 0.12, 0.28, 16).rotateX(Math.PI / 2).translate(0, 0, 0.12), '#a9813f'), setMaterial())); g.position.set(...CLOCK); return g;
}
function signs() {
  const g = new THREE.Group(); const board = (w, h, px, draw) => { const [c, x] = canvas(px, Math.round(px * h / w)); draw(x, c.width, c.height); return panel(c, w, h, 0.1); };
  const name = board(3.6, 0.9, 1024, (x, w, h) => { x.fillStyle = '#1f4f4a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#e9dfc0'; x.lineWidth = 9; x.strokeRect(16, 16, w - 32, h - 32); x.fillStyle = '#e9dfc0'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `800 118px ${FONT}`; x.direction = 'rtl'; x.fillText('محطة الصدى', w / 2, h / 2 + 4); });
  name.position.set(-6.4, 4.05, -9.5); name.rotation.z = -0.055; g.add(name); const n2 = name.clone(); n2.position.set(6.4, 4.1, -17.5); n2.rotation.z = 0.02; g.add(n2);
  const dep = board(4.4, 1.7, 1024, (x, w, h) => { x.fillStyle = '#0e1517'; x.fillRect(0, 0, w, h); x.textBaseline = 'middle'; x.direction = 'rtl'; x.font = `700 44px ${FONT}`; const rows = ['المغادرة', 'المرفأ القديم      متوقف', 'باب الريح          متوقف', 'الجسر الشرقي     ——', 'السكون             ٣:٤٧']; rows.forEach((s, i) => { const y = 46 + i * 74; if (i) { x.fillStyle = '#172225'; for (let k = 0; k < 24; k++) x.fillRect(24 + k * 41, y - 30, 38, 60); } x.fillStyle = i ? (i === 4 ? '#e8c46a' : '#a8b7ac') : '#e9dfc0'; x.textAlign = 'right'; x.fillText(s, w - 40, y); }); });
  dep.position.set(7.4, 5.5, -30); g.add(dep);
  const W = []; for (const [x, y, z, w] of [[-6.4, 4.5, -9.5, 1.5], [6.4, 4.55, -17.5, 1.5], [7.4, 6.35, -30, 1.9]]) for (const s of [1, -1]) W.push(paint(new THREE.CylinderGeometry(0.012, 0.012, 9, 4).translate(x + s * w, y + 4.5, z), C.dark)); const fr = paint(new THREE.BoxGeometry(4.6, 1.9, 0.16).translate(7.4, 5.5, -30.1), C.iron); W.forEach(q => q.deleteAttribute('uv')); g.add(new THREE.Mesh(mergeGeometries([...W, fr]), setMaterial())); return g;
}
function ivy(R) {
  const P = [], out = []; for (let i = 0; i < 70; i++) { const onCol = i < 26, a = (R() - 0.5) * 2.3, [ax, ay] = arch(a); let x = onCol ? (R() < 0.5 ? 1 : -1) * 10.2 + (R() - 0.5) * 0.5 : ax, y = onCol ? 6.6 : ay, z = onCol ? Z0 - Math.floor(R() * 10) * BAY + (R() - 0.5) * 0.5 : Z0 - R() * 78; const L = onCol ? 2 + R() * 3.6 : 1.4 + R() * 4.2, n = Math.floor(L * 7); for (let k = 0; k < n; k++) { const t = k / n; P.push([x + Math.sin(k * 0.7 + i) * 0.12, y - t * L, z + Math.cos(k * 0.9 + i) * 0.12, 0.10 + 0.10 * (1 - t)]); } }
  for (const [x, y, z, s] of P) { const a = R() * 6.28, b = 0.4 + R() * 0.8, c = Math.cos(a), q = Math.sin(a), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, s * 0.6, -s * 0.5, s * 0.15, 0, -s * 1.5, 0, 0, 0, 0, 0, -s * 1.5, 0, -s * 0.6, -s * 0.5, s * 0.15], 3)); g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(b * c, a, b * q))); g.computeVertexNormals(); out.push(paint(g.translate(x, y, z), R() < 0.3 ? '#6d8246' : C.leaf)); }
  const m = new THREE.Mesh(mergeGeometries(out), setMaterial()); m.frustumCulled = false; return m;
}
