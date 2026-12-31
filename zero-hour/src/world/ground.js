// Rain-soaked crossing: planar reflections broken by ripples, road paint, cracks, glowing craters.
import * as THREE from 'three';
import { withG, GLSL_NOISE, GLSL_SCENE } from '../core/globals.js';
export const MAX_CRATERS = 6;
export class Ground {
  constructor() {
    this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType }); this.cam = new THREE.PerspectiveCamera(); this.tm = new THREE.Matrix4();
    this.u = withG({ tR: { value: this.rt.texture }, uTM: { value: this.tm }, uCr: { value: Array.from({ length: MAX_CRATERS }, () => new THREE.Vector4()) }, uCg: { value: Array.from({ length: MAX_CRATERS }, () => new THREE.Vector4()) }, uRain: { value: 1 }, uRing: { value: new THREE.Vector4() }, uWet: { value: 1 } });
    const vs = `uniform vec4 uCr[${MAX_CRATERS}]; uniform mat4 uTM; varying vec3 vP; varying vec4 vR; varying float vH; ${GLSL_NOISE}
      void main(){ vec3 p=position; float hh=0.; for(int i=0;i<${MAX_CRATERS};i++){ vec4 c=uCr[i]; if(c.w<=0.) continue; vec2 d=p.xz-c.xy; float r=length(d)/c.z; float a=atan(d.y,d.x); float jag=.75+.5*vn(vec2(a*4.,c.z)); float s=min(c.z*.13,.5)*c.w; hh+=s*(-1.1*exp(-r*r*3.4)+.85*jag*exp(-pow((r-1.)/.17,2.))); } p.y+=hh; vH=hh; vP=p; vR=uTM*vec4(p,1.); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
    const fs = `precision highp float; ${GLSL_NOISE}${GLSL_SCENE} uniform sampler2D tR; uniform vec4 uCr[${MAX_CRATERS}],uCg[${MAX_CRATERS}],uRing; uniform float uRain,uWet; varying vec3 vP; varying vec4 vR; varying float vH;
      vec2 rip(vec2 p,float s){ vec2 i=floor(p),r=vec2(0.); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=i+vec2(x,y); vec2 o=h22(g+s*13.); float t=fract(uW*(.9+o.x*.5)+o.y*7.+s*.37); vec2 d=p-g-o; float l=length(d); float w=sin((l-t*1.1)*26.)*smoothstep(.16,.0,abs(l-t*1.1))*(1.-t)*(1.-t); r+=d/(l+.001)*w; } return r; }
      float cell(vec2 p,out vec2 idd){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 o=h22(i+g); float d=length(g+o-f); if(d<a){b=a;a=d;idd=i+g;} else b=min(b,d);} return b-a; }
      float stripe(float x,float w){ return step(abs(x),w); }
      void main(){ vec2 p=vP.xz; float D=distance(vP,cameraPosition); float n=fbm(p*.55), fine=vn(p*9.)*.5+vn(p*31.)*.5;
        vec3 base=mix(vec3(.030,.034,.062),vec3(.052,.055,.092),n)*(.75+.5*fine);
        // Road paint: zebra crossings on all four arms, centre lines, stop lines.
        vec2 q=abs(p); float worn=smoothstep(.30,.62,fbm(p*1.7+4.)+.12*fine); float pt=0.;
        if(q.x<8.4&&q.y>9.2&&q.y<12.4) pt=step(.5,fract(p.x/1.35)); if(q.y<8.4&&q.x>9.2&&q.x<12.4) pt=step(.5,fract(p.y/1.35));
        if(q.y>14.&&q.x<9.) pt=max(pt,max(stripe(p.x,.09)*step(.35,fract(p.y/5.)),stripe(q.x-4.4,.07)*step(.5,fract(p.y/7.)))); if(q.x>14.&&q.y<9.) pt=max(pt,stripe(p.y,.09)*step(.35,fract(p.x/5.)));
        float dg=stripe(abs(p.x)-abs(p.y),.11)*step(q.x,7.); pt=max(pt,dg*.6);
        base=mix(base,vec3(.24,.26,.36),pt*worn*.8);
        base*=mix(1.,.55,step(10.9,max(min(q.x,q.y),0.))); // kerb
        vec2 cid; float ck=cell(p*.42+vn(p*.8)*.7,cid); float cr=smoothstep(.030,.0,ck)*smoothstep(.45,.62,vn(p*.13+7.)); base*=1.-.75*cr;
        float wet=smoothstep(.36,.60,fbm(p*.23+11.)+.05*n); vec3 glow=vec3(0.); float dry=0.; vec3 N=vec3(0.,1.,0.);
        for(int i=0;i<${MAX_CRATERS};i++){ vec4 c=uCr[i]; if(c.w<=0.) continue; vec2 d=p-c.xy; float r=length(d)/c.z; if(r>3.2) continue; float a=atan(d.y,d.x);
          vec2 id2; float k=cell(vec2(a*2.3+h11(c.z)*9.,log(r+.12)*2.3)*1.35,id2); float reach=c.w*(1.35+1.4*h11(id2.x*3.1+c.z)); float line=smoothstep(.10*(1.-r/3.4),.0,k)*smoothstep(reach,reach*.55,r); 
          float slab=h21(id2+c.z); float inb=smoothstep(1.25,.9,r)*c.w; base=mix(base,base*(.45+1.0*slab),inb); N.xz+=(h22(id2+3.)-.5)*.9*inb; base*=1.-.9*line; dry=max(dry,inb*.75);
          glow+=uCg[i].rgb*uCg[i].w*(line*2.6+exp(-r*r*2.)*.16); }
        vec2 rp=(rip(p*1.7,0.)+rip(p*3.3+5.,1.)*.6)*uRain*exp(-D*.045); wet*=1.-dry;
        N=normalize(N+vec3(rp.x,0.,rp.y)*.22*wet+vec3(vn(p*3.+uW*.7)-.5,0.,vn(p*3.+9.-uW*.6)-.5)*.05*wet);
        vec3 V=normalize(cameraPosition-vP); float fr=pow(1.-max(dot(N,V),0.),3.2);
        vec2 ruv=vR.xy/vR.w; vec2 dis=N.xz*vec2(.42,.55)/(1.+D*.05); vec3 rf=texture2D(tR,clamp(ruv+dis,.002,.998)).rgb;
        vec3 rb=vec3(0.); for(int i=-3;i<=3;i++) rb+=texture2D(tR,clamp(ruv+dis*.5+vec2(0.,float(i)*.018+(fine-.5)*.02),.002,.998)).rgb; rb/=7.;
        rf=min(rf,vec3(9.)); rb=min(rb,vec3(9.));
        float nl=smoothstep(.62,.70,dot(N,uKeyDir)+(n-.5)*.2); vec3 c=base*mix(vec3(.62,.64,1.),vec3(1.35,1.45,1.9),nl);
        c+=rb*(.10+.42*fr)*(1.-wet)*(1.-dry*.7); c=mix(c,rf*vec3(.86,.90,1.)*.95+base*.25,wet*clamp(.34+.75*fr,0.,.96));
        c+=vec3(.35,.40,.65)*smoothstep(.55,.9,length(rp))*wet*.18;
        for(int i=0;i<2;i++){ vec4 L=i==0?uRed:uBlue; vec3 C=i==0?CRIM:AZUR; vec3 d=L.xyz-vP; float r=length(d); float g=smoothstep(.0,.05,dot(N,d/r)*(.8+.5*fine)-.05); c+=(base*2.8+.022)*C*(L.w/(1.+L.w*.12))*g*.72/(1.+r*r*.12); }
        c+=(base*3.+.03)*uFlash*vec3(.8,.95,1.4); c+=glow;
        if(uRing.w>0.){ float r=length(p-uRing.xy); float k=(r-uRing.z)/(.5+uRing.z*.06); c+=mix(CRIM,AZUR,step(uRing.x,p.x))*exp(-k*k)*uRing.w*(.5+fine); }
        gl_FragColor=vec4(applyFog(c,vP),1.); }`;
    this.mat = new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: vs, fragmentShader: fs });
    const inner = new THREE.PlaneGeometry(64, 64, 180, 180).rotateX(-Math.PI / 2), sh = new THREE.Shape([[-400, -400], [400, -400], [400, 400], [-400, 400]].map(p => new THREE.Vector2(...p)));
    sh.holes.push(new THREE.Path([[-32, -32], [-32, 32], [32, 32], [32, -32]].map(p => new THREE.Vector2(...p))));
    this.mesh = new THREE.Group(); for (const g of [inner, new THREE.ShapeGeometry(sh).rotateX(-Math.PI / 2)]) { const m = new THREE.Mesh(g, this.mat); m.frustumCulled = false; this.mesh.add(m); }
  }
  resize(w, h) { this.rt.setSize(Math.max(2, w >> 1), Math.max(2, h >> 1)); }
  /** Renders the mirrored scene. */
  reflect(renderer, scene, camera, hide = []) {
    const c = this.cam, pos = new THREE.Vector3().setFromMatrixPosition(camera.matrixWorld), dir = new THREE.Vector3(0, 0, -1).transformDirection(camera.matrixWorld), up = new THREE.Vector3(0, 1, 0).transformDirection(camera.matrixWorld);
    c.position.set(pos.x, -pos.y, pos.z); c.up.set(-up.x, up.y, -up.z).multiplyScalar(1); c.up.set(up.x, -up.y, up.z).negate();
    c.lookAt(pos.x + dir.x, -(pos.y + dir.y), pos.z + dir.z); c.near = camera.near; c.far = camera.far; c.updateMatrixWorld(); c.projectionMatrix.copy(camera.projectionMatrix);
    this.tm.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    // Oblique near plane at the road surface so nothing below it leaks in.
    const pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.0).applyMatrix4(c.matrixWorldInverse), cp = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), P = c.projectionMatrix, e = P.elements;
    const q = new THREE.Vector4((Math.sign(cp.x) + e[8]) / e[0], (Math.sign(cp.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); cp.multiplyScalar(2 / cp.dot(q)); e[2] = cp.x; e[6] = cp.y; e[10] = cp.z + 1; e[14] = cp.w; c.projectionMatrixInverse.copy(P).invert();
    const vis = [this.mesh, ...hide].map(o => [o, o.visible]); vis.forEach(([o]) => (o.visible = false));
    renderer.setRenderTarget(this.rt); renderer.clear(); renderer.render(scene, c); vis.forEach(([o, s]) => (o.visible = s));
  }
}
