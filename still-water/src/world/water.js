// Still water: a mirror broken only by baked ripples, so it can be frozen, scrubbed and rendered in any order.
import * as THREE from 'three';
import { withG, GLSL_NOISE, GLSL_SCENE } from '../../../zero-hour/src/core/globals.js';
import { Ground } from '../../../zero-hour/src/world/ground.js';
import { POOLS } from './station.js';
export const MAX_RIP = 18;
export class Water {
  constructor() {
    this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }); this.cam = new THREE.PerspectiveCamera(); this.tm = new THREE.Matrix4();
    this.u = withG({ tR: { value: this.rt.texture }, uTM: { value: this.tm }, uRip: { value: Array.from({ length: MAX_RIP }, () => new THREE.Vector4()) }, uDrip: { value: 0 }, uPool: { value: POOLS.map(p => new THREE.Vector3(...p)) }, uPulse: { value: new THREE.Vector4() }, uSun: { value: 1 } });
    this.mat = new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: 'uniform mat4 uTM; varying vec3 vP; varying vec4 vR; void main(){ vP=position; vR=uTM*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
      fragmentShader: `precision highp float; ${GLSL_NOISE}${GLSL_SCENE} uniform sampler2D tR; uniform vec4 uRip[${MAX_RIP}]; uniform vec3 uPool[${POOLS.length}]; uniform vec4 uPulse; uniform float uDrip,uSun; varying vec3 vP; varying vec4 vR;
      vec2 rip(vec2 p,float s){ vec2 i=floor(p),r=vec2(0.); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=i+vec2(x,y); vec2 o=h22(g+s*13.); if(h21(g+s*5.)>uDrip) continue; float t=fract(uW*(.55+o.x*.3)+o.y*7.); vec2 d=p-g-o; float l=length(d); float w=sin((l-t*1.1)*30.)*smoothstep(.15,.0,abs(l-t*1.1))*(1.-t)*(1.-t); r+=d/(l+.001)*w; } return r; }
      void main(){ vec2 p=vP.xz; float D=distance(vP,cameraPosition); vec2 g=vec2(0.); float crest=0.;
        for(int i=0;i<${MAX_RIP};i++){ vec4 q=uRip[i]; if(q.w<=0.) continue; vec2 d=p-q.xy; float r=length(d), a=q.z, R=a*.62; if(r>R+.35) continue; // packet travelling outward
          float env=smoothstep(R+.30,R-.05,r)*smoothstep(R-1.25-a*.3,R-.1,r), k=34./(1.+a*.55); float s=sin((r-R)*k), am=q.w*env*exp(-a*.85)/(1.+r*.9); g+=d/(r+.01)*s*am; crest+=max(0.,s)*am; }
        g+=rip(p*.85,1.)*.55*exp(-D*.05); 
        g+=(vec2(vn(p*1.1+uW*.10),vn(p*1.1+7.-uW*.09))-.5)*.030+(vec2(vn(p*4.+uW*.2),vn(p*4.+3.-uW*.17))-.5)*.012;
        if(uPulse.w>0.){ float r=length(p-uPulse.xy)-uPulse.z; g+=normalize(p-uPulse.xy+1e-4)*sin(r*22.)*exp(-r*r*9.)*.5*uPulse.w; }
        vec3 N=normalize(vec3(-g.x*.55,1.,-g.y*.55)), V=normalize(cameraPosition-vP); float nv=max(dot(N,V),0.), fr=.05+.95*pow(1.-nv,3.6);
        vec2 dis=N.xz*vec2(.30,-.42)/(1.+D*.035); vec3 rf=texture2D(tR,clamp(vR.xy/vR.w+dis,.002,.998)).rgb; rf=min(rf,vec3(5.));
        // What lies beneath: tiled platform, yellow edge, dark track pit.
        vec2 b=p-g*.10+V.xz/max(V.y,.12)*-.05; float ax=abs(b.x); vec2 t=b*vec2(1.6,1.6); vec2 f=abs(fract(t)-.5); float gr=smoothstep(.47,.49,max(f.x,f.y)); vec3 bed=mix(vec3(.22,.36,.34),vec3(.32,.47,.42),h21(floor(t)))*(.6+.5*fbm(b*1.3)); bed*=1.-.45*gr; bed=mix(bed,vec3(.72,.55,.20)*(.6+.5*vn(b*5.)),step(3.45,ax)*step(ax,3.80)); bed=mix(vec3(.035,.085,.095),bed,smoothstep(3.02,3.08,ax));
        float sun=0.; for(int i=0;i<${POOLS.length};i++){ vec3 q=uPool[i]; vec2 d=(p-q.xy)/q.z; d.x*=.9; float r=length(d)+(vn(p*1.6+float(i)*9.)-.5)*.35; sun=max(sun,smoothstep(1.02,.90,r)); }
        float ca=pow(1.-abs(vn(b*5.+g*3.+uW*.35)-vn(b*5.3-g*3.-uW*.3+4.)),7.); bed*=mix(vec3(.55,.68,.72),vec3(1.7,1.62,1.25)+ca*.9,sun*uSun);
        vec3 c=mix(bed*vec3(.62,.86,.84),vec3(.05,.13,.145),.28); c=mix(c,rf*vec3(.86,.97,.96),clamp(fr+.16,0.,.97)); c+=vec3(.16,.15,.10)*sun*uSun*(1.-fr);
        c+=vec3(.75,.90,.88)*smoothstep(.05,.22,crest)*.30+vec3(.8,.95,.92)*smoothstep(.42,.75,length(g))*.22;
        for(int i=0;i<2;i++){ vec4 L=i==0?uRed:uBlue; vec3 C=i==0?CRIM:AZUR; vec3 d=L.xyz-vP; float r=length(d); c+=(vec3(.06)+bed*.4)*C*(L.w/(1.+L.w*.12))/(1.+r*r*.14); }
        if(uPulse.w>0.){ float r=length(p-uPulse.xy)-uPulse.z; c+=CRIM*(exp(-r*r*14.)*1.6+exp(-abs(r)*1.4)*step(r,0.)*.16)*uPulse.w; }
        gl_FragColor=vec4(applyFog(c,vP),1.); }` });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(36, 120, 9, 30).rotateX(-Math.PI / 2).translate(0, 0, -14), this.mat); this.mesh.frustumCulled = false;
  }
  resize(w, h) { this.rt.setSize(Math.max(2, Math.round(w * 0.6)), Math.max(2, Math.round(h * 0.6))); }
  /** events: [x, z, worldTime, amplitude] sorted by time; the strongest living ones are shown. */
  update(w, events, eye) {
    const live = []; for (const e of events) { const a = w - e[2]; if (a > 0 && a < 5) live.push([e, a, e[3] * Math.exp(-a * 0.8) / (1 + Math.hypot(e[0] - eye.x, e[1] - eye.z) * 0.12)]); }
    live.sort((a, b) => b[2] - a[2]); this.u.uRip.value.forEach((q, i) => { const l = live[i]; l ? q.set(l[0][0], l[0][1], l[1], l[0][3]) : q.set(0, 0, 0, 0); });
  }
}
Water.prototype.reflect = Ground.prototype.reflect;
