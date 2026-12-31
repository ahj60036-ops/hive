// Supernatural effects: flame auras, tears in space (Crimson Rift), the singularity (Azure Collapse), the final dome.
import * as THREE from 'three';
import { withG, GLSL_NOISE, GLSL_SCENE } from '../core/globals.js';
import { fxMaterial } from '../core/post.js';
import { propMaterial, paint, rockGeo } from '../world/city.js';
import { rng, TAU, clamp, lerp, smooth } from '../core/math.js';

const hashA = i => (i * 0.618) % 1;
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), U = v => ({ value: v });
const HEAD = `precision highp float; ${GLSL_NOISE}${GLSL_SCENE} varying vec2 vU; varying vec3 vP;`;
const BB = `varying vec2 vU; varying vec3 vP; uniform vec3 uPos; uniform vec2 uSize; uniform float uPush; void main(){ vU=position.xy; vec3 f=normalize(cameraPosition-uPos); vec3 r=normalize(cross(vec3(0.,1.,0.),f)); vec3 p=uPos+r*position.x*uSize.x+vec3(0.,1.,0.)*(position.y*.5+.5)*uSize.y+f*uPush; vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
const FLAT = 'varying vec2 vU; varying vec3 vP; void main(){ vU=position.xy; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }';
const plane = () => new THREE.PlaneGeometry(2, 2);
const mesh = (g, m, o = 4) => { const x = new THREE.Mesh(g, m); x.frustumCulled = false; x.renderOrder = o; x.visible = false; return x; };

export class Energy extends THREE.Group {
  constructor() {
    super();
    // Auras: anime flame silhouettes behind and in front of each fighter.
    this.aura = { red: [], blue: [] };
    for (const c of ['red', 'blue']) for (const front of [0, 1]) {
      const u = withG({ uPos: U(V3()), uSize: U(new THREE.Vector2(1.7, 3.4)), uPush: U(front ? 0.35 : -0.35), uK: U(0), uC: U(c === 'red' ? V3(1, 0.06, 0.11) : V3(0.07, 0.36, 1)), uF: U(front) });
      const m = mesh(plane(), fxMaterial({ uniforms: u, vertexShader: BB, fragmentShader: `${HEAD} uniform float uK,uF; uniform vec3 uC; void main(){ vec2 p=vec2(vU.x,vU.y*.5+.5); float t=uW*2.6;
        float n=fbm(vec2(p.x*3.1+uF*7.,p.y*2.1-t)), n1=fbm(vec2(p.x*7.+9.,p.y*4.2-t*1.9)); float x=p.x+(n-.5)*.9*p.y+(n1-.5)*.35*p.y;
        float wd=.60*pow(max(0.,1.-p.y),.62)*(1.-.35*exp(-p.y*9.)); float sh=1.-abs(x)/max(wd,.001); float f=sh*.9+(n1-.48)*1.25-p.y*.35;
        // Three flat tones, like painted flame cels.
        float a1=smoothstep(.0,.07,f)*.16, a2=smoothstep(.34,.39,f)*.22*step(.0,n-.34), a3=smoothstep(.0,.03,f)*(1.-smoothstep(.03,.12,f))*.55; float lick=smoothstep(.60,.66,n1)*smoothstep(0.,.3,sh)*.5;
        float a=(a1+a2+a3+lick)*smoothstep(0.,.07,p.y)*smoothstep(1.,.72,p.y); if(uF>.5) a*=.16; a*=min(uK,1.6);
        vec3 c=uC*1.55+vec3(.35)*a3*uC.b; gl_FragColor=vec4(c*a,a); }` }), front ? 9 : 1);
      this.aura[c].push(m); this.add(m);
    }
    // Crimson Rift: a jagged wound in space with a starless interior.
    this.rifts = Array.from({ length: 6 }, (_, i) => { const u = withG({ uO: U(0), uK: U(1), uSeed: U(i * 3.7 + 1), uClose: U(0) });
      const m = mesh(new THREE.PlaneGeometry(2, 2), fxMaterial({ uniforms: u, vertexShader: FLAT, fragmentShader: `${HEAD} uniform float uO,uK,uSeed,uClose; void main(){ float x=vU.x; float len=uO*1.05; float env=pow(max(0.,1.-pow(abs(x)/max(len,.001),2.)),.7); if(env<=0.) discard;
        float bend=.16*x*x-.05; float jag=(vn(vec2(x*9.,uSeed))-.5)*.16+(vn(vec2(x*31.,uSeed+4.))-.5)*.075+(floor(vn(vec2(x*6.,uSeed+9.))*4.)/4.-.4)*.05; float y=vU.y-bend-jag; float w=(.20+.10*vn(vec2(x*5.,uSeed+2.)))*env*(1.-uClose); float d=w-abs(y); 
        float in_=smoothstep(0.,.012,d); float rimI=in_*(1.-smoothstep(.0,.055,d)); float hal=exp(-max(-d,0.)*16.)*(1.-in_); float hal2=exp(-max(-d,0.)*5.)*(1.-in_)*(1.-abs(vU.y));
        vec2 q=vec2(x*3.,y*7.); float n=fbm(q+vec2(uW*.9,uW*.3)+uSeed); vec3 inside=mix(vec3(.004,0.,.012),vec3(.34,.0,.05),smoothstep(.5,.75,n))+vec3(1.,.25,.35)*smoothstep(.72,.78,fbm(q*2.2-uW*1.3))*.9;
        vec3 c=inside*in_+vec3(4.2,1.5,1.35)*rimI*1.1+CRIM*(hal*3.+hal2*.55)*env; float crack=smoothstep(.03,.0,abs(vn(vec2(x*7.+uSeed,vU.y*8.))-.5))*exp(-abs(y)*4.5)*(1.-in_)*env; c+=CRIM*crack*2.2; float a=clamp(in_+rimI,0.,1.); c*=uK; 
        gl_FragColor=vec4(c,a*uK); }` }), 4); m.material.blendSrc = THREE.OneFactor; m.material.blendDst = THREE.OneMinusSrcAlphaFactor; this.add(m); return m; });
    // Flying crescent cuts.
    this.waves = Array.from({ length: 8 }, (_, i) => { const u = withG({ uK: U(0), uC: U(V3(1, 0.06, 0.1)), uSeed: U(i * 2.3) });
      const m = mesh(plane(), fxMaterial({ uniforms: u, vertexShader: FLAT, fragmentShader: `${HEAD} uniform float uK,uSeed; uniform vec3 uC; void main(){ vec2 p=vU; float r=length(p-vec2(-.35,0.)); float a=atan(p.y,p.x+.35); float env=max(0.,1.-pow(abs(a)/1.05,2.)); float R=.98; float th=.42*env; float n=fbm(vec2(a*5.,r*9.-uW*9.)+uSeed); float d=(r-(R-th))/max(th,.001); float m=step(0.,d)*step(r,R)*step(.001,env); float body=m*pow(clamp(d,0.,1.),1.6)*(.45+.9*n); float edge=smoothstep(.055,.0,abs(r-R+.02))*env; vec3 c=uC*body*2.6+vec3(1.)*edge*2.4+uC*edge*3.; gl_FragColor=vec4(c*uK,1.); }` }), 8); this.add(m); return m; });
    // Azure Collapse: black core, photon ring, lensed disc.
    this.orbU = withG({ uPos: U(V3()), uSize: U(new THREE.Vector2(1, 1)), uPush: U(0), uR: U(1), uK: U(0) });
    this.orb = mesh(plane(), fxMaterial({ uniforms: this.orbU, vertexShader: 'varying vec2 vU; varying vec3 vP; uniform vec3 uPos; uniform float uR; void main(){ vU=position.xy*4.; vec4 q=viewMatrix*vec4(uPos,1.); q.xy+=position.xy*uR*4.; vP=uPos; gl_Position=projectionMatrix*q; }', fragmentShader: `${HEAD} uniform float uK,uR; void main(){ float r=length(vU); float a=atan(vU.y,vU.x); if(r>4.) discard;
      float core=1.-smoothstep(.93,.97,r); float ring=exp(-pow((r-1.02)/.045,2.))*3.4+exp(-pow((r-1.12)/.12,2.))*1.1; float sw=fbm(vec2(a*2.+log(r+.1)*4.-uW*5.,log(r+.05)*3.+uW*2.4)); float inflow=smoothstep(.50,.86,sw)*exp(-(r-1.)*1.25)*(1.-core);
      vec2 dp=vec2(vU.x*.96+vU.y*.28,(vU.y*.96-vU.x*.28)*4.6); float dr=length(dp); float disc=smoothstep(1.15,1.4,dr)*smoothstep(3.6,1.9,dr)*(.35+.95*fbm(vec2(dr*7.,atan(dp.y,dp.x)*1.5+uW*4.)))*(vU.y*.96-vU.x*.28<0.?1.:1.-core); 
      float rays=pow(max(0.,vn(vec2(a*9.,uW*3.))*vn(vec2(a*23.,-uW*4.))),2.)*exp(-(r-1.)*.9)*(1.-core)*1.5; vec3 in_=AZUR*.05+AZUR*smoothstep(.55,.8,fbm(vU*2.4+vec2(uW,-uW)))*.35*smoothstep(.2,.95,r);
      vec3 c=in_*core*(1.-min(disc,1.))+vec3(.55,.85,1.)*ring+AZUR*(inflow*2.6+rays*2.)+mix(AZUR*2.,vec3(.8,.95,1.)*2.2,smoothstep(2.4,1.3,dr))*disc*1.25+AZUR*.55*exp(-(r-1.)*1.7)*(1.-core); c*=smoothstep(4.,2.4,r); float al=max(core,min(1.,disc)*.6); gl_FragColor=vec4(c*uK,al*uK); }` }), 5); this.orb.material.blendSrc = THREE.OneFactor; this.orb.material.blendDst = THREE.OneMinusSrcAlphaFactor; this.add(this.orb);
    // Final dome and light pillar, half crimson, half azure.
    this.domeU = withG({ uK: U(0), uR: U(1), uAge: U(0), uCore: U(1) });
    this.dome = mesh(new THREE.SphereGeometry(1, 64, 40), fxMaterial({ uniforms: this.domeU, vertexShader: 'varying vec3 vN,vP,vL; void main(){ vL=position; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: `precision highp float; ${GLSL_NOISE}${GLSL_SCENE} varying vec3 vN,vP,vL; uniform float uK,uR,uAge,uCore; void main(){ vec3 V=normalize(cameraPosition-vP); float f=1.-abs(dot(normalize(vN),V)); float n=fbm3(vL*3.2+vec3(0.,-uW*.8,0.)); float n2=fbm3(vL*7.+uW*.5); float s=smoothstep(-.12,.12,vL.x+(n-.5)*.5); vec3 col=mix(CRIM,AZUR,s); float rim=smoothstep(.50,1.,f); float vein=smoothstep(.06,.0,abs(n-.5))*1.1+smoothstep(.045,.0,abs(n2-.5))*.6; float core=pow(1.-f,2.)*(1.-uAge); vec3 c=col*(rim*1.7+vein*.95+.20)+vec3(1.)*(pow(f,7.)*2.2+vein*rim*.9)+mix(col,vec3(1.),.55)*core*1.5*uCore+vec3(.9,.7,1.)*exp(-pow((vL.x+(n-.5)*.35)*11.,2.))*1.1; float er=smoothstep(uAge*1.15-.25,uAge*1.15,n+.12); gl_FragColor=vec4(c*uK*er,1.); }` }), 5); this.add(this.dome);
    this.pilU = withG({ uK: U(0), uTw: U(0) });
    this.pillar = mesh(new THREE.CylinderGeometry(1, 1, 1, 48, 1, true).translate(0, 0.5, 0), fxMaterial({ uniforms: this.pilU, vertexShader: 'varying vec3 vN,vP,vL; void main(){ vL=position; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: `precision highp float; ${GLSL_NOISE}${GLSL_SCENE} varying vec3 vN,vP,vL; uniform float uK,uTw; void main(){ vec3 V=normalize(cameraPosition-vP); float f=abs(dot(normalize(vN),normalize(vec3(V.x,0.,V.z)))); float a=atan(vL.z,vL.x); float n=fbm(vec2(a*3.+vL.y*9.,vL.y*26.-uW*9.)); float h=fract(a/6.2831+vL.y*2.2-uW*.7); vec3 col=mix(CRIM,AZUR,smoothstep(.45,.55,abs(h-.5)*2.)); vec3 c=(col*(.5+2.2*smoothstep(.45,.8,n))*smoothstep(0.,.55,f)+vec3(1.7)*pow(f,5.))*uK*smoothstep(1.,.35,vL.y); gl_FragColor=vec4(c,1.); }` }), 5); this.add(this.pillar);
    // Shock ring standing off the ground.
    this.rings = Array.from({ length: 4 }, () => { const u = withG({ uK: U(0), uC: U(V3(1, 1, 1)) }); const m = mesh(new THREE.CylinderGeometry(1, 0.96, 1, 64, 1, true).translate(0, 0.5, 0), fxMaterial({ uniforms: u, vertexShader: 'varying vec3 vL,vP; void main(){ vL=position; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: `precision highp float; ${GLSL_NOISE}${GLSL_SCENE} varying vec3 vL,vP; uniform float uK; uniform vec3 uC; void main(){ float a=atan(vL.z,vL.x); float n=vn(vec2(a*26.,uW*3.))*.6+vn(vec2(a*70.,2.))*.4; float h=1.-vL.y; float k=pow(h,2.)*smoothstep(1.-n*.95,1.,h+.18); gl_FragColor=vec4((uC*1.6+vec3(.5)*pow(h,6.))*k*uK,1.); }` }), 5); this.add(m); return m; });
    // Levitating ruins, orbiting the singularity.
    const R = rng(77); this.lev = Array.from({ length: 150 }, (_, i) => ({ a: R() * TAU, r: 2.5 + R() * 11, h: 0.8 + R() * 8, s: i < 10 ? 0.7 + R() * 0.7 : 0.07 + R() * R() * 0.55, d: R(), sp: R() * 6, w: 0.3 + R() }));
    this.levM = new THREE.InstancedMesh(paint(rockGeo(9, 1), '#39406a'), propMaterial(), 150); this.levM.frustumCulled = false; this.levM.visible = false; this.add(this.levM);
  }
  setAura(c, pos, k, h = 3.4, w = 1.7) { for (const m of this.aura[c]) { const u = m.material.uniforms; m.visible = k > 0.01; u.uK.value = k; u.uPos.value.set(pos.x, pos.y - 0.12, pos.z); u.uSize.value.set(w, h); } }
  setRift(i, o) { const m = this.rifts[i]; m.visible = !!o && o.open > 0.01 && (o.k ?? 1) > 0.01; if (!m.visible) return; m.position.set(...o.pos); m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ'); m.scale.set(o.len, o.len * 0.55, 1); const u = m.material.uniforms; u.uO.value = o.open; u.uK.value = o.k ?? 1; u.uClose.value = o.close ?? 0; }
  setWave(i, o) { const m = this.waves[i]; m.visible = !!o && o.k > 0.01; if (!m.visible) return; m.position.copy(o.pos); m.quaternion.setFromUnitVectors(V3(1, 0, 0), o.dir).multiply(new THREE.Quaternion().setFromAxisAngle(V3(1, 0, 0), o.roll)); m.scale.setScalar(o.s); m.material.uniforms.uK.value = o.k; if (o.c) m.material.uniforms.uC.value.set(...o.c); }
  setOrb(pos, r, k) { this.orb.visible = k > 0.01 && r > 0.01; this.orbU.uPos.value.copy(pos); this.orbU.uR.value = r; this.orbU.uK.value = k; }
  setDome(pos, r, k, age, core = 1) { this.domeU.uCore.value = core; this.dome.visible = k > 0.01; this.dome.position.copy(pos); this.dome.scale.setScalar(Math.max(r, 0.01)); this.domeU.uK.value = k; this.domeU.uAge.value = age; }
  setPillar(pos, r, h, k) { this.pillar.visible = k > 0.01; this.pillar.position.copy(pos); this.pillar.scale.set(r, h, r); this.pilU.uK.value = k; }
  setRing(i, pos, r, h, k, c) { const m = this.rings[i]; m.visible = k > 0.01; m.position.set(...pos); m.scale.set(r, h, r); m.material.uniforms.uK.value = k; if (c) m.material.uniforms.uC.value.set(...c); }
  /** lift 0..1 raises the ruins, pull 0..1 drags them into `c`. */
  setLevitate(w, c, lift, pull, spin = 1, eye = null) {
    const M = this.levM; M.visible = lift > 0.001; if (!M.visible) return; const m = new THREE.Matrix4(), p = V3(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = V3();
    this.lev.forEach((r, i) => { if (i < 12) r.a = Math.PI + 0.5 + hashA(i) * 2.1; const k = smooth(r.d * 0.5, r.d * 0.5 + 0.5, lift), g = smooth(r.d * 0.6, r.d * 0.6 + 0.4, pull), a = r.a + w * (i < 12 ? 0.01 : 0.10) * spin * r.w + g * 4, R = lerp(i < 12 ? r.r + 4 : r.r, 0.4, g); p.set(c.x + Math.cos(a) * R, lerp(-0.3, r.h + Math.sin(w * 0.9 + r.sp) * 0.18, k), c.z + Math.sin(a) * R); p.y = lerp(p.y, c.y, g); const near = eye ? smooth(1.8 + r.s * 6, 4.5 + r.s * 9, p.distanceTo(eye)) : 1; e.set(w * r.w * 0.5 + r.sp, w * 0.4 * r.w, r.sp); s.setScalar(r.s * smooth(0, 0.08, k) * (1 - g * 0.85) * near); m.compose(p, q.setFromEuler(e), s); M.setMatrixAt(i, m); });
    M.instanceMatrix.needsUpdate = true;
  }
}
