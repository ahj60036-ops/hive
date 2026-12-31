// The ruined district: broken towers, neon, poles and wires, wrecks, a collapsed torii and a leaning skyscraper.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { withG, GLSL_NOISE, GLSL_SCENE } from '../core/globals.js';
import { fxMaterial } from '../core/post.js';
import { rng, TAU } from '../core/math.js';
import { signAtlas } from './signs.js';

const v = (x, y, z) => new THREE.Vector3(x, y, z);

/** Tower with storey grid, broken crown and exposed slabs. aW = (metres along wall, height, seed, kind) */
function tower(R, cx, cz, w, d, h, rot, ruin, out) {
  const seed = R() * 97, cs = Math.cos(rot), sn = Math.sin(rot);
  const W = (x, y, z) => [cx + x * cs + z * sn, y, cz - x * sn + z * cs];
  const FL = 3.4, hw = w / 2, hd = d / 2, P = [[-hw, hd], [hw, hd], [hw, -hd], [-hw, -hd]];
  let along = 0; const topAt = (x, z) => { const n = Math.sin(x * 0.7 + seed) * 0.5 + Math.sin(z * 0.9 + seed * 2) * 0.5, s = Math.floor((n * 0.5 + 0.5) * 4) / 4; return h - ruin * s * FL * 3.2 - (ruin > 0.3 ? Math.abs(Math.sin(x * 5.1 + z * 3.7 + seed)) * 1.3 : 0); };
  const push = (a, uv, n) => { out.pos.push(...a); out.w.push(...uv); out.nor.push(...n); return out.pos.length / 3 - 1; };
  for (let s = 0; s < 4; s++) {
    const a = P[s], b = P[(s + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1]), N = Math.max(3, Math.round(L / (ruin > 0.2 ? 1.1 : 4))), nx = (b[1] - a[1]) / L * -1, nz = (b[0] - a[0]) / L, nn = [-(nx) * cs * 1 + 0, 0, 0];
    const n = v(-(a[1] - b[1]) / L, 0, (a[0] - b[0]) / L).negate(); // outward
    n.set((a[0] + b[0]), 0, (a[1] + b[1])).normalize(); const nw = [n.x * cs + n.z * sn, 0, -n.x * sn + n.z * cs];
    for (let i = 0; i < N; i++) {
      const t0 = i / N, t1 = (i + 1) / N, x0 = a[0] + (b[0] - a[0]) * t0, z0 = a[1] + (b[1] - a[1]) * t0, x1 = a[0] + (b[0] - a[0]) * t1, z1 = a[1] + (b[1] - a[1]) * t1;
      const h0 = topAt(x0, z0), h1 = topAt(x1, z1);
      const q = [push(W(x0, 0, z0), [along + L * t0, 0, seed, h0], nw), push(W(x1, 0, z1), [along + L * t1, 0, seed, h1], nw), push(W(x1, h1, z1), [along + L * t1, h1, seed, h1], nw), push(W(x0, h0, z0), [along + L * t0, h0, seed, h0], nw)];
      out.idx.push(q[0], q[1], q[2], q[0], q[2], q[3]);
      // Torn edge thickness.
      const ix0 = x0 * 0.94, iz0 = z0 * 0.94, ix1 = x1 * 0.94, iz1 = z1 * 0.94;
      const e = [push(W(x0, h0, z0), [0, h0, -1, 0], [0, 1, 0]), push(W(x1, h1, z1), [1, h1, -1, 0], [0, 1, 0]), push(W(ix1, h1 - 0.5, iz1), [1, h1, -1, 0], [0, 1, 0]), push(W(ix0, h0 - 0.5, iz0), [0, h0, -1, 0], [0, 1, 0])];
      out.idx.push(e[0], e[1], e[2], e[0], e[2], e[3]);
    }
    along += L;
  }
  const ry = h - ruin * FL * 3.4 - 0.6, r = P.map(p => push(W(p[0] * 0.98, ry, p[1] * 0.98), [p[0], ry, -1, 0], [0, 1, 0])); out.idx.push(r[0], r[1], r[2], r[0], r[2], r[3]);
  return { cx, cz, w, d, h: ry, rot };
}

export const propMaterial = (extra = {}) => new THREE.ShaderMaterial({
  uniforms: withG(), vertexColors: false, side: THREE.DoubleSide, ...extra,
  vertexShader: `attribute vec3 aC; attribute float aE; varying vec3 vC,vN,vP; varying float vE;
   void main(){ vC=aC; vE=aE; mat4 m=modelMatrix; 
   #ifdef USE_INSTANCING
    m=modelMatrix*instanceMatrix;
   #endif
   vec4 w=m*vec4(position,1.); vN=normalize(mat3(m)*normal); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
  fragmentShader: `precision highp float; ${GLSL_NOISE}${GLSL_SCENE} varying vec3 vC,vN,vP; varying float vE;
   void main(){ vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N; float n=vn3(vP*2.3)*.5+vn3(vP*7.)*.3;
    float l=smoothstep(.48,.54,dot(N,uKeyDir)*.5+.5+(n-.4)*.3); vec3 c=vC*(mix(vec3(.22,.23,.42),vec3(.72,.78,1.),l))*(.7+.5*n);
    c+=vec3(.10,.12,.26)*smoothstep(.75,.95,N.y)*(.3+.7*n)*.5;
    for(int i=0;i<2;i++){ vec4 L=i==0?uRed:uBlue; vec3 C=i==0?CRIM:AZUR; vec3 d=L.xyz-vP; float r=length(d); d/=r; c+=(vC*1.5+.03)*C*(L.w/(1.+L.w*.15))/(1.+r*r*.09)*.6*(.25+smoothstep(.0,.08,dot(N,d)+(n-.4)*.4)*1.2); }
    c+=(vC+.05)*uFlash*vec3(.9,1.,1.4)*smoothstep(.0,.05,dot(N,normalize(vec3(.4,.8,-.4))));
    c+=vC*vE*2.6; gl_FragColor=vec4(applyFog(c,vP),1.); }`,
});
export function paint(g, col, e = 0) {
  g = g.index ? g.toNonIndexed() : g; const c = new THREE.Color(col), n = g.attributes.position.count, a = new Float32Array(n * 3), b = new Float32Array(n).fill(e);
  for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
  g.setAttribute('aC', new THREE.BufferAttribute(a, 3)); g.setAttribute('aE', new THREE.BufferAttribute(b, 1)); g.deleteAttribute('uv'); return g;
}
const box = (w, h, d, x, y, z, col, e = 0, rot) => { const g = new THREE.BoxGeometry(w, h, d); if (rot) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...rot))); return paint(g.translate(x, y, z), col, e); };
const cyl = (r0, r1, h, x, y, z, col, e = 0, rot, seg = 8) => { const g = new THREE.CylinderGeometry(r0, r1, h, seg); if (rot) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...rot))); return paint(g.translate(x, y, z), col, e); };
export function rockGeo(seed, r = 1) {
  const g = new THREE.IcosahedronGeometry(r, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = v().fromBufferAttribute(p, i), k = 0.72 + 0.5 * Math.abs(Math.sin(a.x * 3.1 + seed) * Math.cos(a.y * 2.7 + seed * 2) + Math.sin(a.z * 4 + seed)) * 0.6; a.multiplyScalar(k); a.y *= 0.75; p.setXYZ(i, a.x, a.y, a.z); }
  g.computeVertexNormals(); return g;
}

function car(R, x, z, ry, tip = 0) {
  const parts = [], body = R() < 0.5 ? '#2a2f47' : '#3a2a3a', m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0, ry, tip)).setPosition(x, tip ? 0.55 : 0, z);
  const s = new THREE.Shape(); s.moveTo(-2.1, 0.35); s.lineTo(-2.15, 0.8); s.lineTo(-1.35, 0.95); s.lineTo(-0.75, 1.42); s.lineTo(0.75, 1.45); s.lineTo(1.45, 0.98); s.lineTo(2.1, 0.9); s.lineTo(2.15, 0.35); s.closePath();
  parts.push(paint(new THREE.ExtrudeGeometry(s, { depth: 1.6, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 1 }).translate(0, 0, -0.8), body));
  for (const k of [1, -1]) { const w = new THREE.Shape(); w.moveTo(-1.2, 0.98); w.lineTo(-0.7, 1.34); w.lineTo(0.7, 1.36); w.lineTo(1.25, 1.0); w.closePath(); parts.push(paint(new THREE.ShapeGeometry(w).translate(0, 0, k * 0.895), '#0a0d1c')); for (const q of [-1.35, 1.35]) parts.push(cyl(0.34, 0.34, 0.24, q, 0.34, k * 0.8, '#0b0b12', 0, [Math.PI / 2, 0, 0], 14)); }
  parts.push(box(0.05, 0.1, 0.3, 2.2, 0.72, 0.55, '#ff2338', R() < 0.5 ? 1.2 : 0.1), box(0.05, 0.1, 0.3, 2.2, 0.72, -0.55, '#ff2338', 0.1));
  return parts.map(g => g.applyMatrix4(m));
}

export function buildCity() {
  const group = new THREE.Group(), R = rng(2024), out = { pos: [], nor: [], w: [], idx: [] }, blocks = [];
  // ── Towers on four quadrants of the crossing; streets run along x and z. ──
  const HALF = 13;
  for (const sx of [1, -1]) for (const sz of [1, -1]) {
    for (let k = 0; k < 6; k++) { // fronts along the z streets
      const w = 9 + R() * 6, d = 9 + R() * 5, z = sz * (HALF + d / 2 + k * 15), h = 15 + R() * 26 + k * 3; blocks.push(tower(R, sx * (HALF + w / 2), z, w, d, h, (R() - 0.5) * 0.05, R() < 0.6 ? 0.4 + R() * 0.6 : 0.05, out));
    }
    for (let k = 1; k < 6; k++) { // fronts along the x streets
      const w = 10 + R() * 5, d = 9 + R() * 6, x = sx * (HALF + 12 + w / 2 + (k - 1) * 15.5), h = 14 + R() * 24 + k * 3; blocks.push(tower(R, x, sz * (HALF + d / 2), w, d, h, (R() - 0.5) * 0.05, R() < 0.6 ? 0.4 + R() * 0.6 : 0.05, out));
    }
  }
  // Skyline layers for depth.
  for (let i = 0; i < 90; i++) { const a = R() * TAU, r = 120 + R() * 130, w = 12 + R() * 18; const x = Math.cos(a) * r, z = Math.sin(a) * r; if (Math.abs(x) < 14 || Math.abs(z) < 14) continue; tower(R, x, z, w, w, 30 + R() * R() * 110, R(), R() < 0.5 ? 0.6 : 0, out); }
  // Leaning landmark at the end of the main street.
  const lm = { pos: [], nor: [], w: [], idx: [] }; tower(R, 0, 0, 24, 24, 118, 0.5, 1.0, lm);
  const M = new THREE.Matrix4().makeRotationZ(-0.17).setPosition(9, -6, -165); for (let i = 0; i < lm.pos.length; i += 3) { const p = v(lm.pos[i], lm.pos[i + 1], lm.pos[i + 2]).applyMatrix4(M); lm.pos[i] = p.x; lm.pos[i + 1] = p.y; lm.pos[i + 2] = p.z; }
  const off = out.pos.length / 3; out.pos.push(...lm.pos); out.nor.push(...lm.nor); out.w.push(...lm.w); lm.idx.forEach(i => out.idx.push(i + off));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(out.pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(out.nor, 3)); g.setAttribute('aW', new THREE.Float32BufferAttribute(out.w, 4)); g.setIndex(out.idx);
  const bm = new THREE.ShaderMaterial({
    uniforms: withG({ uShatter: { value: 0 } }), side: THREE.DoubleSide,
    vertexShader: 'attribute vec4 aW; varying vec4 vW; varying vec3 vN,vP; void main(){ vW=aW; vN=normal; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: `precision highp float; ${GLSL_NOISE}${GLSL_SCENE} varying vec4 vW; varying vec3 vN,vP; uniform float uShatter;
    void main(){ vec3 N=normalize(vN); float seed=vW.z; vec3 base; float emi=0.; vec3 ecol=vec3(0.); float dist=distance(vP,cameraPosition);
      float br=fbm(vP.xy*.35+vP.zy*.35+seed)*.6+vn(vec2(vW.x*3.,vW.y*.35+seed))*.4;
      if(seed<0.){ base=vec3(.055,.06,.10)*(.6+br); }
      else {
        float st=floor(seed*3.7); vec3 wall=mix(vec3(.040,.048,.095),vec3(.075,.070,.125),h11(seed)); if(h11(seed+4.)<.25) wall=vec3(.075,.045,.075);
        float cw=1.7+floor(h11(seed+1.)*3.)*.55; vec2 g=vec2(vW.x/cw,vW.y/3.4), id=floor(g), f=fract(g);
        float rnd=h21(id+st*17.); bool strip=h11(seed+2.)<.35;
        float mx=strip?.03:.17, win=step(mx,f.x)*step(f.x,1.-mx)*step(.26,f.y)*step(f.y,strip?.80:.84);
        base=wall*(.55+.9*br); base*=1.-.35*smoothstep(.055,.0,abs(f.y-.08)); // slab line
        base+=wall*.45*step(f.y,.07); // ledge catches light
        float drip=smoothstep(.55,.8,vn(vec2(vW.x*2.2,seed)))*smoothstep(1.,.2,f.y); base*=1.-.3*drip;
        if(win>.5&&vW.y>4.2){ vec2 wf=(f-vec2(mx,.26))/vec2(1.-2.*mx,.56); float bar=step(abs(fract(wf.x*2.)-.5),.46)*step(.05,wf.y);
          float broken=step(.62-uShatter*.5,rnd); vec3 gl=mix(vec3(.020,.028,.075),vec3(.10,.12,.27),smoothstep(.2,1.,wf.y*.7+.4*vn(vP.xy*.4+vP.zz*.3)));
          gl+=vec3(.12,.14,.32)*step(abs(fract((wf.x+wf.y*.6)*1.1+rnd*3.)-.5),.10)*.5;
          float shard=step(.30+.34*vn(vec2(wf.x*7.,rnd*40.)),abs(wf.y-.5)+abs(wf.x-.5)*.3); vec3 hole=vec3(.006,.007,.02); 
          base=mix(gl,mix(hole,gl,shard),broken)*mix(.5,1.,bar);
          float on=step(.945,h21(id*1.7+st)); float fk=.6+.4*step(.25,h11(floor(uT*9.+rnd*50.)+rnd*9.)); ecol=mix(vec3(.62,.25,1.),h11(rnd*7.)<.5?vec3(.18,.5,1.):vec3(1.,.13,.20),.75); emi=on*(1.-broken*.6)*bar*fk*(.25+.9*wf.y)*.85*(1.-uShatter*.8); }
        // Shop-front gloom and structural cracks.
        if(vW.y<4.2){ float sh=step(.10,fract(vW.x/4.6))*step(vW.y,3.3); base=mix(base,vec3(.012,.013,.03)+vec3(.05,.055,.12)*step(.86,fract(vW.y*3.5))*step(.4,h11(floor(vW.x/4.6)+seed)),sh); }
        float cr=abs(vn(vec2(vW.x*.5,vW.y*.32)+seed*3.)-.5); base*=1.-.75*smoothstep(.018,.0,cr)*step(.45,h11(seed+7.));
        base*=1.-.5*smoothstep(2.6,.0,vW.w-vW.y);
      }
      float nl=smoothstep(.42,.50,dot(N,uKeyDir)*.5+.5+(br-.5)*.25); vec3 c=base*mix(vec3(.62,.62,.98),vec3(1.7,1.8,2.2),nl);
      c+=base*vec3(1.4,.55,1.5)*exp(-vP.y*.13)*1.1; // street glow
      for(int i=0;i<2;i++){ vec4 L=i==0?uRed:uBlue; vec3 C=i==0?CRIM:AZUR; vec3 d=L.xyz-vP; float r=length(d); c+=(base*2.6+.012)*C*(L.w/(1.+L.w*.12))*(.35+max(dot(N,d/r),0.))/(1.+r*r*.030)*.52; }
      c+=(base*3.+.02)*uFlash*vec3(.8,.95,1.4)*smoothstep(.0,.06,dot(N,normalize(vec3(.35,.3,.6)))+.1);
      c+=ecol*emi*1.5; gl_FragColor=vec4(applyFog(c,vP),1.); }`,
  });
  const towers = new THREE.Mesh(g, bm); towers.frustumCulled = false; group.add(towers); group.shatter = bm.uniforms.uShatter;

  // ── Signs ──
  const { tex, cells } = signAtlas(), sp = { p: [], uv: [], s: [], i: [] }, glow = { p: [], c: [], k: [] }, props = [];
  const sign = (cell, c, right, up, w, h, seed) => { const b = sp.p.length / 3; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, e]) => { const q = c.clone().addScaledVector(right, a * w / 2).addScaledVector(up, e * h / 2); sp.p.push(q.x, q.y, q.z); sp.uv.push(cell.u + (a + 1) / 2 * cell.w, cell.v + (e + 1) / 2 * cell.h); sp.s.push(seed); }); sp.i.push(b, b + 1, b + 2, b, b + 2, b + 3);
    const col = new THREE.Color(cell.col); glow.p.push([c, Math.max(w, h) * 1.5]); glow.c.push(col); glow.k.push(seed); };
  const vert = cells.filter(c => c.vertical), hor = cells.filter(c => !c.vertical), UP = v(0, 1, 0);
  let sc = 0;
  for (const b of blocks) {
    const nearZ = Math.abs(b.cx) < 22, dirIn = nearZ ? v(-Math.sign(b.cx), 0, 0) : v(0, 0, -Math.sign(b.cz)), face = nearZ ? v(b.cx, 0, b.cz).addScaledVector(dirIn, b.w / 2) : v(b.cx, 0, b.cz).addScaledVector(dirIn, b.d / 2), along = nearZ ? v(0, 0, 1) : v(1, 0, 0), span = nearZ ? b.d : b.w;
    const n = 1 + (R() < 0.75) + (R() < 0.4);
    for (let i = 0; i < n; i++) { // blade signs, perpendicular to the wall
      const c = vert[(sc++ * 7) % vert.length], h = 3.6 + R() * 3.4, w = h * c.asp, p = face.clone().addScaledVector(dirIn, w / 2 + 0.25).addScaledVector(along, (R() - 0.5) * span * 0.8); p.y = 5 + R() * Math.min(10, Math.max(2, b.h - 9)); const seed = R();
      sign(c, p.clone().addScaledVector(along, 0.16), dirIn.clone().multiplyScalar(-1), UP, w, h, seed); sign(c, p.clone().addScaledVector(along, -0.16), dirIn, UP, w, h, seed);
      props.push(nearZ ? box(w + 0.12, h + 0.12, 0.28, p.x, p.y, p.z, '#0c0e1a') : box(0.28, h + 0.12, w + 0.12, p.x, p.y, p.z, '#0c0e1a'));
    }
    if (R() < 0.7) { const c = hor[Math.floor(R() * hor.length)], w = 4.6 + R() * 1.6, p = face.clone().addScaledVector(dirIn, 0.2).addScaledVector(along, (R() - 0.5) * 2); p.y = 4.3; const right = v().crossVectors(UP, dirIn); sign(c, p.clone().addScaledVector(dirIn, 0.12), right, UP, w, w / c.asp, R()); }
    // Pipes, AC units, balconies, awnings.
    for (let i = 0; i < 5; i++) { const p = face.clone().addScaledVector(dirIn, 0.35).addScaledVector(along, (R() - 0.5) * span * 0.9); p.y = 4 + R() * 12; props.push(box(nearZ ? 0.6 : 0.95, 0.75, nearZ ? 0.95 : 0.6, p.x, p.y, p.z, '#1a1e33')); }
    for (let i = 0; i < 2; i++) { const p = face.clone().addScaledVector(dirIn, 0.12).addScaledVector(along, (R() - 0.5) * span * 0.95); props.push(cyl(0.09, 0.09, b.h * 0.8, p.x, b.h * 0.4, p.z, '#12162a')); }
    if (R() < 0.6) { const p = face.clone().addScaledVector(dirIn, 0.8).addScaledVector(along, (R() - 0.5) * 3); props.push(box(nearZ ? 1.7 : 4.2, 0.1, nearZ ? 4.2 : 1.7, p.x, 3.15, p.z, R() < 0.5 ? '#4a1428' : '#1a2350', 0, [nearZ ? 0 : 0.25, 0, nearZ ? 0.2 : 0])); }
    if (R() < 0.6) { props.push(cyl(1.1, 1.1, 1.9, b.cx + (R() - 0.5) * 3, b.h + 1.6, b.cz, '#161a2e', 0, null, 12)); props.push(cyl(0.04, 0.06, 6, b.cx - 2, b.h + 3, b.cz, '#0c0e1a')); }
  }
  // ── Poles and wires ──
  const poles = [], wire = [];
  for (const [ax, s] of [['z', 11.2], ['z', -11.2], ['x', 11.4], ['x', -11.4]]) {
    let prev = null;
    for (let k = -4; k <= 4; k++) { if (Math.abs(k) < 1) { prev = null; continue; } const q = k * 14 + Math.sign(k) * 1, x = ax === 'z' ? s : q, z = ax === 'z' ? q : s, lean = (R() - 0.5) * 0.22;
      props.push(cyl(0.11, 0.17, 9, x, 4.4, z, '#171a2b', 0, [lean, 0, lean * 0.6])); props.push(ax === 'z' ? box(2.1, 0.12, 0.12, x, 8, z, '#171a2b', 0, [0, 0, lean]) : box(0.12, 0.12, 2.1, x, 8, z, '#171a2b', 0, [lean, 0, 0])); props.push(cyl(0.28, 0.28, 0.8, x + 0.35, 6.7, z, '#22263c'));
      if (prev) for (const o of [-0.9, 0, 0.9]) wire.push([v(prev[0] + (ax === 'z' ? o : 0), 8.05, prev[1] + (ax === 'x' ? o : 0)), v(x + (ax === 'z' ? o : 0), 8.05, z + (ax === 'x' ? o : 0)), 0.5 + R()]);
      prev = [x, z]; poles.push([x, z]);
    }
  }
  for (let i = 0; i < 9; i++) { const a = poles[Math.floor(R() * poles.length)], b = poles[Math.floor(R() * poles.length)]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 34 && Math.hypot(a[0], a[1]) > 20) wire.push([v(a[0], 8, a[1]), v(b[0], 8, b[1]), 1.4]); }
  for (const [a, b, sag] of wire) { const c = new THREE.QuadraticBezierCurve3(a, a.clone().add(b).multiplyScalar(0.5).add(v(0, -sag * 2, 0)), b); props.push(paint(new THREE.TubeGeometry(c, 12, 0.022, 4), '#080a14')); }
  // ── Traffic lights at the crossing (one still blinking) ──
  for (const [x, z, r] of [[10.6, -10.6, 0], [-10.6, -10.2, 0.05], [-10.6, 10.6, 0]]) { props.push(cyl(0.09, 0.12, 6, x, 3, z, '#1c2036')); props.push(box(3.4, 0.09, 0.09, x - Math.sign(x) * 1.6, 5.8, z, '#1c2036')); props.push(box(1.25, 0.42, 0.3, x - Math.sign(x) * 3, 5.6, z, '#0d1020')); ['#ff2338', '#4a3a1a', '#123a5a'].forEach((c, i) => props.push(cyl(0.14, 0.14, 0.06, x - Math.sign(x) * 3 + (i - 1) * 0.38, 5.6, z + 0.17, c, i === 0 ? 2.2 : 0.1, [Math.PI / 2, 0, 0], 12))); }
  // ── Torii, broken ── stands across the main street behind the fighters.
  { const z = -27, c = '#8e1a30'; props.push(cyl(0.42, 0.5, 8.6, -5.4, 4.3, z, c, 0, [0, 0, 0.03], 14), cyl(0.42, 0.5, 6.4, 5.4, 3.2, z, c, 0, [0, 0, -0.05], 14), box(11.4, 0.55, 0.5, -1.4, 6.5, z, c, 0, [0, 0, -0.05]), box(9.4, 0.62, 0.95, -3.4, 8.75, z, '#701428', 0, [0, 0, 0.03]), box(9.8, 0.2, 1.15, -3.5, 9.15, z, '#14131f', 0, [0, 0, 0.03]), box(3.6, 0.6, 0.9, 6.6, 0.75, z + 2.2, '#701428', 0, [0.2, 0.6, 0.38])); for (let i = 0; i < 5; i++) props.push(box(0.35, 1 + R() * 0.4, 0.03, -4 + i * 1.6, 5.6, z + 0.2, '#b9b6cf', 0, [0, 0.4 * i, 0.1])); }
  // ── Wrecks, vending machines, rubble ──
  for (const a of [[-9.2, -7.8, 0.5], [9.5, 6.5, 2.2], [8.4, -13, 1.2, 1.5], [-8.6, 12.5, 2.7], [-17, -6, 0.1], [21, -5.4, 3.0], [-3.5, -20, 1.8], [4.8, 24, 1.3]]) props.push(...car(R, ...a));
  for (const [x, z, c, r] of [[12.5, -8.6, '#2a7bff', 0], [12.5, -9.8, '#ff2f4a', 0], [-12.5, 8.8, '#a56bff', 0]]) { props.push(box(0.75, 1.85, 1.0, x, 0.95, z, '#1a1e34')); props.push(box(0.03, 0.95, 0.85, x - Math.sign(x) * 0.39, 1.3, z, c, 0.9)); for (let i = 0; i < 3; i++) props.push(box(0.04, 0.04, 0.86, x - Math.sign(x) * 0.41, 1.02 + i * 0.28, z, '#0b0d18')); glow.p.push([v(x - Math.sign(x) * 0.6, 1.2, z), 3]); glow.c.push(new THREE.Color(c)); glow.k.push(0.9); }
  for (let i = 0; i < 230; i++) { const a = R() * TAU, r = 10.5 + R() * R() * 34; let x = Math.cos(a) * r, z = Math.sin(a) * r; const s = (0.15 + R() * R() * 1.0) * (Math.abs(x) < 7 && z > 0 ? 0.22 : 1); props.push(paint(rockGeo(i, s).applyMatrix4(new THREE.Matrix4().makeRotationY(i)).translate(x, s * 0.25, z), R() < 0.8 ? '#2b2f49' : '#3d3447')); }
  for (let i = 0; i < 26; i++) { const r = 11 + R() * 14; let a = R() * TAU; if (Math.sin(a) > 0.75) a += Math.PI; props.push(box(1.6 + R() * 2, 0.22, 1.2 + R() * 1.6, Math.cos(a) * r, 0.35 + R() * 0.4, Math.sin(a) * r, '#262a44', 0, [(R() - 0.5) * 0.9, R() * 6, (R() - 0.5) * 0.9])); if (i % 2) props.push(cyl(0.02, 0.02, 1.6, Math.cos(a) * r, 0.9, Math.sin(a) * r, '#4a2f38', 0, [R() - 0.5, 0, R() - 0.5], 4)); }
  // Guard rails.
  for (const sx of [1, -1]) for (const sz of [1, -1]) for (let i = 0; i < 5; i++) if (R() < 0.75) props.push(box(0.08, 0.32, 2.6, sx * 10.4, 0.68, sz * (13.5 + i * 2.8), '#5a6184', 0, [0, (R() - 0.5) * 0.15, 0]), cyl(0.05, 0.05, 0.8, sx * 10.4, 0.4, sz * (12.4 + i * 2.8), '#3b4163'));
  props.forEach(p => { for (const k of Object.keys(p.attributes)) if (!['position', 'normal', 'aC', 'aE'].includes(k)) p.deleteAttribute(k); });
  const pm = new THREE.Mesh(mergeGeometries(props), propMaterial()); pm.frustumCulled = false; group.add(pm);

  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp.p, 3)); sg.setAttribute('uv', new THREE.Float32BufferAttribute(sp.uv, 2)); sg.setAttribute('aS', new THREE.Float32BufferAttribute(sp.s, 1)); sg.setIndex(sp.i);
  const FLICK = `float flick(float s){ float a=.86+.14*sin(uT*(30.+s*40.)); float g=step(.78,s); float b=step(.42,h11(floor(uT*14.)+s*91.)); float slow=step(.25,h11(floor(uT*1.7+s*8.)+s*13.)); return mix(a,b*slow,g)*uPower; }`;
  const power = group.power = { value: 1 };
  const signs = new THREE.Mesh(sg, new THREE.ShaderMaterial({ uniforms: withG({ tS: { value: tex }, uPower: power }), vertexShader: 'attribute float aS; varying vec2 vU; varying float vS; varying vec3 vP; void main(){ vU=uv; vS=aS; vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
    fragmentShader: `precision highp float; ${GLSL_NOISE}${GLSL_SCENE} uniform sampler2D tS; uniform float uPower; varying vec2 vU; varying float vS; varying vec3 vP; ${FLICK}
    void main(){ vec3 t=texture2D(tS,vU).rgb; float f=flick(vS); vec3 c=t*(.10+2.0*f); gl_FragColor=vec4(applyFog(c,vP)+t*f*.25,1.); }` })); signs.frustumCulled = false; group.add(signs);
  // Soft halo sprites around every sign.
  const n = glow.p.length, hg = new THREE.InstancedBufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); hg.setIndex([0, 1, 2, 0, 2, 3]); hg.instanceCount = n;
  hg.setAttribute('iP', new THREE.InstancedBufferAttribute(new Float32Array(glow.p.flatMap(([p, s]) => [p.x, p.y, p.z, s])), 4)); hg.setAttribute('iC', new THREE.InstancedBufferAttribute(new Float32Array(glow.c.flatMap((c, i) => [c.r, c.g, c.b, glow.k[i]])), 4));
  const halo = new THREE.Mesh(hg, fxMaterial({ uniforms: withG({ uPower: power }), vertexShader: 'attribute vec4 iP,iC; varying vec2 vU; varying vec4 vC; varying float vD; void main(){ vU=position.xy; vC=iC; vec4 p=viewMatrix*vec4(iP.xyz,1.); vD=-p.z; p.xy+=position.xy*iP.w; p.z+=1.2; gl_Position=projectionMatrix*p; }',
    fragmentShader: `precision highp float; ${GLSL_NOISE}${GLSL_SCENE} uniform float uPower; varying vec2 vU; varying vec4 vC; varying float vD; ${FLICK} void main(){ float r=length(vU); float a=pow(max(0.,1.-r),2.2)*.20*flick(vC.a)*exp(-vD*.012); gl_FragColor=vec4(vC.rgb*a,a); }` })); halo.frustumCulled = false; group.add(halo);
  return group;
}
