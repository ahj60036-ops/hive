// Stateless GPU particles: every particle's whole life is baked into attributes and evaluated from the clock,
// so the film can be paused, scrubbed or slowed and always looks identical.
import * as THREE from 'three';
import { withG, GLSL_NOISE, GLSL_SCENE } from '../core/globals.js';
import { fxMaterial } from '../core/post.js';
import { rng, TAU, lerp, smooth } from '../core/math.js';
import { propMaterial, paint, rockGeo } from '../world/city.js';

const attr = (g, n, a, k) => g.setAttribute(n, new THREE.InstancedBufferAttribute(new Float32Array(a), k));
const quad = n => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = n; return g; };
export const COL = { red: [1, 0.08, 0.12], blue: [0.10, 0.45, 1], white: [1, 0.95, 0.9], hot: [1, 0.45, 0.25], ice: [0.55, 0.85, 1], violet: [0.6, 0.25, 1], water: [0.35, 0.42, 0.7], dust: [0.30, 0.32, 0.50] };

export class Particles extends THREE.Group {
  constructor(worldAt) { super(); this.W = worldAt; this.R = rng(99); this.s = { p: [], v: [], c: [], k: [] }; this.d = { p: [], v: [], c: [], k: [] }; this.rocks = []; }
  dir(axis, spread) { // random direction in a cone around axis (spread 0..1; 1 = sphere)
    const { R } = this, a = R() * TAU, z = lerp(1, -1, R() * spread), r = Math.sqrt(1 - z * z), d = new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, z);
    return d.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(...axis).normalize()));
  }
  /** kind 0 = streak, 1 = floating ember. */
  sparks(t, pos, { n = 60, axis = [0, 1, 0], spread = 1, speed = [3, 12], life = [0.25, 0.8], size = [0.008, 0.02], color = 'hot', grav = 9, drag = 1.6, kind = 0, jitter = 0.05, dur = 0, power = 3 } = {}) {
    const { R, s } = this, c0 = COL[color];
    for (let i = 0; i < n; i++) {
      const d = this.dir(axis, spread), v = lerp(speed[0], speed[1], R() ** 1.6), j = () => (R() - 0.5) * 2 * jitter, b = t + R() * dur, P = typeof pos === 'function' ? pos(b) : pos;
      s.p.push(P[0] + j(), P[1] + j(), P[2] + j(), this.W(b)); s.v.push(d.x * v, d.y * v, d.z * v, lerp(life[0], life[1], R()));
      const k = power * (0.6 + R() * 0.8); s.c.push(c0[0] * k, c0[1] * k, c0[2] * k, lerp(size[0], size[1], R())); s.k.push(drag, grav, kind, R());
    }
  }
  /** Cel-shaded smoke puffs. */
  dust(t, pos, { n = 24, axis = [0, 1, 0], spread = 0.5, speed = [1, 5], life = [0.7, 1.6], size = [0.25, 0.8], color = 'dust', ring = 0, rise = 0.5, drag = 2.6, jitter = 0.2, dur = 0, alpha = 0.85 } = {}) {
    const { R, d } = this, c = COL[color];
    for (let i = 0; i < n; i++) {
      const b = t + R() * dur, P = typeof pos === 'function' ? pos(b) : pos; let v;
      if (ring) { const a = R() * TAU, q = lerp(speed[0], speed[1], R()); v = new THREE.Vector3(Math.cos(a) * q, (0.1 + R() * 0.25) * q * ring, Math.sin(a) * q); } else v = this.dir(axis, spread).multiplyScalar(lerp(speed[0], speed[1], R()));
      const j = () => (R() - 0.5) * 2 * jitter; d.p.push(P[0] + j(), Math.max(0.05, P[1] + j()), P[2] + j(), this.W(b)); d.v.push(v.x, v.y, v.z, lerp(life[0], life[1], R())); d.c.push(...c, lerp(size[0], size[1], R())); d.k.push(drag, rise, alpha, R());
    }
  }
  /** Tumbling concrete that lands and stays. */
  debris(t, pos, { n = 14, axis = [0, 1, 0], spread = 0.55, speed = [3, 9], size = [0.05, 0.22], life = 4, jitter = 0.3 } = {}) {
    const { R } = this; for (let i = 0; i < n; i++) { const j = () => (R() - 0.5) * 2 * jitter; this.rocks.push({ w: this.W(t), p: [pos[0] + j(), Math.max(0.05, pos[1] + j() * 0.3), pos[2] + j()], v: this.dir(axis, spread).multiplyScalar(lerp(speed[0], speed[1], R())), s: lerp(size[0], size[1], R() ** 2), r: [R() * 6, R() * 6, (R() - 0.5) * 16], life }); }
  }
  build() {
    const { s, d } = this, g = quad(s.p.length / 4); attr(g, 'iP', s.p, 4); attr(g, 'iV', s.v, 4); attr(g, 'iC', s.c, 4); attr(g, 'iK', s.k, 4);
    this.sp = new THREE.Mesh(g, fxMaterial({ uniforms: withG(), vertexShader: `${GLSL_SCENE} attribute vec4 iP,iV,iC,iK; varying vec2 vU; varying vec4 vC;
      vec3 at(float t){ float k=iK.x; vec3 p=iP.xyz+iV.xyz*(1.-exp(-k*t))/k; p.y-=iK.y*t*t*.5*(iK.z>.5?-1.:1.); if(iK.z>.5) p+=vec3(sin(t*3.+iK.w*40.),0.,cos(t*2.6+iK.w*31.))*.16*t; if(iK.z<.5&&p.y<.02){ p.y=.02+abs(p.y)*.28; } return p; }
      void main(){ float t=uW-iP.w; float l=t/iV.w; if(l<0.||l>1.){ gl_Position=vec4(2.); return; } vec3 p=at(t); vec4 a=viewMatrix*vec4(p,1.); float fade=(1.-l)*(1.-l*.4); vU=position.xy; vC=vec4(iC.rgb*fade,1.);
       if(iK.z<.5){ vec4 b=viewMatrix*vec4(at(max(0.,t-.032)),1.); vec2 s=a.xy-b.xy; float L=length(s); s=L>1e-4?s/L:vec2(0.,1.); vec4 q=mix(b,a,position.y*.5+.5); q.xy+=vec2(-s.y,s.x)*position.x*max(iC.w*smoothstep(.0,3.2,-a.z)*.8,-a.z*.0011)*(1.-l*.6)+s*position.y*iC.w*.5; gl_Position=projectionMatrix*q; }
       else { a.xy+=position.xy*max(iC.w*smoothstep(.0,2.6,-a.z),-a.z*.0014)*(.7+.5*sin(t*20.+iK.w*50.)); gl_Position=projectionMatrix*a; } }`,
      fragmentShader: `precision highp float; varying vec2 vU; varying vec4 vC; void main(){ float r=length(vU*vec2(1.,.9)); float a=smoothstep(1.,.2,r); gl_FragColor=vec4(vC.rgb*a+vec3(.5)*smoothstep(.45,.0,r)*max(vC.r,vC.b)*.35,a); }` }));
    const h = quad(d.p.length / 4); attr(h, 'iP', d.p, 4); attr(h, 'iV', d.v, 4); attr(h, 'iC', d.c, 4); attr(h, 'iK', d.k, 4);
    this.du = new THREE.Mesh(h, fxMaterial({ uniforms: withG(), vertexShader: `${GLSL_SCENE} attribute vec4 iP,iV,iC,iK; varying vec2 vU; varying vec4 vC; varying vec3 vP; varying vec3 vL; void main(){ float t=uW-iP.w; float l=t/iV.w; if(l<0.||l>1.){ gl_Position=vec4(2.); return; } vec3 p=iP.xyz+iV.xyz*(1.-exp(-iK.x*t))/iK.x; p.y+=iK.y*t; float s=iC.w*(.45+1.5*(1.-exp(-t*3.2))); p.y=max(p.y,s*.35); vP=p; vL=vec3(l,iK.w,iK.z); vU=position.xy; vC=iC; vec4 q=viewMatrix*vec4(p,1.); float a=iK.w*6.28+t*.5*(iK.w-.5); q.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*s; gl_Position=projectionMatrix*q; }`,
      fragmentShader: `precision highp float; ${GLSL_NOISE}${GLSL_SCENE} varying vec2 vU; varying vec4 vC; varying vec3 vP,vL; void main(){ float r=length(vU); float n=fbm(vU*1.9+vL.y*37.); float n2=fbm(vU*1.9+vL.y*37.+vec2(-.16,.24)); float d=1.-r+(n-.5)*.95-vL.x*vL.x*.95; float a=smoothstep(.10,.17,d); if(a<.01) discard; float lit=smoothstep(.0,.03,n-n2+(vU.y*.12)); vec3 c=vC.rgb*mix(vec3(.09,.09,.18),vec3(.30,.32,.48),lit); for(int i=0;i<2;i++){ vec4 L=i==0?uRed:uBlue; vec3 q=L.xyz-vP; c+=(i==0?CRIM:AZUR)*(L.w/(1.+L.w*.45))*(.07+.30*lit)/(1.+dot(q,q)*.12); } c+=uFlash*vec3(.3,.35,.55)*(.3+lit); a*=vL.z*(1.-smoothstep(.6,1.,vL.x))*smoothstep(1.6,4.2,distance(vP,cameraPosition)); gl_FragColor=vec4(applyFog(c,vP),a); }` }, false));
    this.du.renderOrder = 3; this.sp.renderOrder = 7;
    this.mesh = new THREE.InstancedMesh(paint(rockGeo(3, 1), '#343a5a'), propMaterial(), Math.max(1, this.rocks.length)); this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    for (const m of [this.du, this.sp, this.mesh]) { m.frustumCulled = false; this.add(m); }
    this.tmp = { m: new THREE.Matrix4(), p: new THREE.Vector3(), q: new THREE.Quaternion(), e: new THREE.Euler(), s: new THREE.Vector3() };
  }
  update(w, eye) {
    const { tmp: { m, p, q, e, s } } = this; let n = 0;
    for (const r of this.rocks) {
      const t = w - r.w; if (t < 0 || t > r.life) continue;
      const land = (r.v.y + Math.sqrt(r.v.y * r.v.y + 2 * 11 * Math.max(0, r.p[1]))) / 11, u = Math.min(t, land), slide = t > land ? (1 - Math.exp(-(t - land) * 5)) * 0.12 : 0;
      p.set(r.p[0] + r.v.x * (u + slide), Math.max(r.s * 0.3, r.p[1] + r.v.y * u - 5.5 * u * u), r.p[2] + r.v.z * (u + slide)); e.set(r.r[0] + r.r[2] * u, r.r[1], r.r[2] * u * 0.7);
      m.compose(p, q.setFromEuler(e), s.setScalar(r.s * Math.min(1, (r.life - t) * 2) * smooth(0.8 + r.s * 3, 1.8 + r.s * 6, p.distanceTo(eye)))); this.mesh.setMatrixAt(n++, m);
    }
    this.mesh.count = n; this.mesh.instanceMatrix.needsUpdate = true;
  }
}
