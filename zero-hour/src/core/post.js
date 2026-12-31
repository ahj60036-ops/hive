// Film pipeline: HDR scene -> ink lines, camera motion blur, shock distortion -> bloom -> grade, impact frames, lens.
import * as THREE from 'three';
import { G, GLSL_NOISE } from './globals.js';

const QUAD_VS = 'varying vec2 vU; void main(){vU=uv; gl_Position=vec4(position.xy,0.,1.);}';
const U = (v) => ({ value: v });

/** Material for effects that must not disturb the character mask stored in destination alpha. */
export function fxMaterial(o, additive = true) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, ...o, blending: THREE.CustomBlending,
    blendSrc: additive ? THREE.OneFactor : THREE.SrcAlphaFactor, blendDst: additive ? THREE.OneFactor : THREE.OneMinusSrcAlphaFactor,
    blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: additive ? THREE.OneFactor : THREE.OneMinusSrcAlphaFactor, // smoke also mutes ink lines behind it
  });
}

export class Post {
  constructor(renderer, { samples = 4 } = {}) {
    this.r = renderer; this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.scene = new THREE.Scene(); this.scene.add(this.quad);
    const rt = (o = {}) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false, ...o });
    this.main = rt({ depthBuffer: true, samples }); this.main.depthTexture = new THREE.DepthTexture(4, 4); this.main.depthTexture.type = THREE.UnsignedIntType;
    this.fx = rt(); this.down = Array.from({ length: 6 }, () => rt()); this.up = Array.from({ length: 5 }, () => rt());
    this.prevVP = new THREE.Matrix4(); this.vp = new THREE.Matrix4(); this.has = false;

    // Everything the director can touch.
    this.p = {
      blur: U(1), radial: U(0), focus: U(new THREE.Vector2(0.5, 0.5)), waves: U([0, 1, 2].map(() => new THREE.Vector4())), lens: U(new THREE.Vector4(0.5, 0.5, 0, 0.1)),
      bloom: U(0.85), exposure: U(1), ca: U(0), impact: U(0), impA: U(new THREE.Color(0, 0, 0)), impB: U(new THREE.Color(1, 1, 1)), impT: U(0.35), lines: U(0), lineCol: U(new THREE.Color(1, 1, 1)),
      flash: U(0), flashCol: U(new THREE.Color(1, 1, 1)), fade: U(0), bars: U(0.128), grain: U(0.032), split: U(0), desat: U(0), hazard: U(0), tintL: U(new THREE.Vector3(1, 1, 1)), drops: U(0),
    };
    const P = this.p;
    this.mFx = this.mat({ tC: U(null), tD: U(null), uInv: U(new THREE.Matrix4()), uPrev: U(this.prevVP), uNF: U(new THREE.Vector2(0.1, 400)), uRes: G.uRes, uT: G.uT, uBlur: P.blur, uRadial: P.radial, uFocus: P.focus, uWaves: P.waves, uLens: P.lens, uSplit: P.split, uInkK: U(1) }, `
      uniform sampler2D tC,tD; uniform mat4 uInv,uPrev; uniform vec2 uNF,uRes,uFocus; uniform float uBlur,uRadial,uSplit,uT,uInkK; uniform vec4 uWaves[3]; uniform vec4 uLens;
      float lin(float d){ return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x)); }
      float dz(vec2 u){ return lin(texture2D(tD,u).x); }
      void main(){
        vec2 asp=vec2(uRes.x/uRes.y,1.), uv=vU;
        for(int i=0;i<3;i++){ vec4 w=uWaves[i]; if(w.w<=0.) continue; vec2 d=(vU-w.xy)*asp; float r=length(d); float k=(r-w.z)/.07; uv-=normalize(d+1e-5)/asp*exp(-k*k)*w.w*(k*.6+.5); }
        if(uLens.z>0.){ vec2 d=(uv-uLens.xy)*asp; float r=length(d); float f=uLens.z*uLens.w*uLens.w/(r*r+uLens.w*uLens.w*.35); f*=smoothstep(uLens.w*.95,uLens.w*1.5,r); float sw=f*1.5; vec2 q=mat2(cos(sw),-sin(sw),sin(sw),cos(sw))*d; uv=uLens.xy+(q*(1.+f*.8))/asp; }
        uv=clamp(uv,.001,.999);
        vec4 c0=texture2D(tC,uv); float d0=texture2D(tD,uv).x;
        // Camera motion blur by depth reprojection. alpha 0 = fighter, stays crisp.
        vec4 w=uInv*vec4(vec3(uv,d0)*2.-1.,1.); w/=w.w; vec4 pc=uPrev*w; vec2 vel=(uv-(pc.xy/pc.w*.5+.5))*uBlur; if(uSplit>.5) vel=vec2(0.);
        vel=vel*step(.5,c0.a); float vl=length(vel); vel*=min(1.,.075/max(vl,1e-5));
        vec2 rad=(uv-uFocus)*uRadial*.22*mix(.25,1.,step(.5,c0.a)); vel+=rad;
        vec3 c=c0.rgb; float W=1.; 
        if(length(vel)*uRes.x>.8){ float j=h21(gl_FragCoord.xy+fract(uT)*61.)-.5; for(int i=-5;i<=5;i++){ if(i==0) continue; vec2 q=clamp(uv+vel*(float(i)+j)/10.,.001,.999); vec4 s=texture2D(tC,q); float k=mix(1.,s.a,step(.5,c0.a)*(1.-min(1.,uRadial*4.))); c+=min(s.rgb,vec3(14.))*k; W+=k; } c/=W; }
        // Ink contour on the set, from depth curvature.
        if(uInkK>0.&&c0.a>.5){ vec2 px=1.25/uRes; float a=dz(uv); float e=abs(dz(uv+vec2(px.x,0.))+dz(uv-vec2(px.x,0.))-2.*a)+abs(dz(uv+vec2(0.,px.y))+dz(uv-vec2(0.,px.y))-2.*a);
          float k=smoothstep(.55,.95,c0.a)*smoothstep(.018,.075,e/a)*(1.-smoothstep(45.,150.,a))*uInkK*exp(-vl*70.); c*=1.-.72*k*(1.-smoothstep(.8,2.4,max(c.r,max(c.g,c.b)))); }
        gl_FragColor=vec4(max(c,0.),c0.a); }`);
    this.mPre = this.mat({ tC: U(null), uPx: U(new THREE.Vector2()) }, `uniform sampler2D tC; uniform vec2 uPx;
      vec3 s(vec2 o){ vec3 c=min(texture2D(tC,vU+o*uPx).rgb,vec3(18.)); float l=max(c.r,max(c.g,c.b)); return c*smoothstep(.55,1.25,l)/(1.+l*.04); }
      void main(){ gl_FragColor=vec4((s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.25,1.); }`);
    this.mDown = this.mat({ tC: U(null), uPx: U(new THREE.Vector2()) }, `uniform sampler2D tC; uniform vec2 uPx; vec3 s(float x,float y){return texture2D(tC,vU+vec2(x,y)*uPx).rgb;}
      void main(){ vec3 c=s(0.,0.)*.125+(s(-2.,-2.)+s(2.,-2.)+s(-2.,2.)+s(2.,2.))*.03125+(s(-2.,0.)+s(2.,0.)+s(0.,-2.)+s(0.,2.))*.0625+(s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.))*.125; gl_FragColor=vec4(c,1.);} `);
    this.mUp = this.mat({ tC: U(null), tB: U(null), uPx: U(new THREE.Vector2()), uK: U(1) }, `uniform sampler2D tC,tB; uniform vec2 uPx; uniform float uK; vec3 s(float x,float y){return texture2D(tC,vU+vec2(x,y)*uPx).rgb;}
      void main(){ vec3 c=s(0.,0.)*.25+(s(-1.,0.)+s(1.,0.)+s(0.,-1.)+s(0.,1.))*.125+(s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.))*.0625; gl_FragColor=vec4(texture2D(tB,vU).rgb+c*uK,1.);} `);
    this.mFin = this.mat({ tC: U(null), tB: U(null), uRes: G.uRes, uT: G.uT, uFlashL: G.uFlash, uBloom: P.bloom, uExp: P.exposure, uCA: P.ca, uImp: P.impact, uA: P.impA, uB: P.impB, uImpT: P.impT, uLines: P.lines, uLineCol: P.lineCol, uFocus: P.focus,
      uFl: P.flash, uFlCol: P.flashCol, uFade: P.fade, uBars: P.bars, uGrain: P.grain, uSplit: P.split, uDesat: P.desat, uDrops: P.drops }, `
      uniform sampler2D tC,tB; uniform vec2 uRes,uFocus; uniform float uT,uFlashL,uBloom,uExp,uCA,uImp,uImpT,uLines,uFl,uFade,uBars,uGrain,uSplit,uDesat,uDrops; uniform vec3 uA,uB,uFlCol,uLineCol;
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      vec3 enc(vec3 c){ return mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); }
      float speed(vec2 d,float seed){ float a=atan(d.y,d.x)*22.; float n=vn(vec2(a*1.6,seed))*.6+vn(vec2(a*5.,seed+9.))*.4; float r=length(d); return smoothstep(.60,.74,n)*smoothstep(.26+.22*vn(vec2(a,seed+3.)),.78,r); }
      void main(){
        vec2 asp=vec2(uRes.x/uRes.y,1.), uv=vU, q=vU-.5;
        if(uDrops>0.){ vec2 g=uv*asp*7.; vec2 id=floor(g); vec2 o=h22(id+3.); float life=fract(uT*.25+o.x*7.); vec2 f=fract(g)-.5-(o-.5)*.6; f.y+=life*.12; float r=.05+.07*o.y; float m=smoothstep(r,r*.3,length(f))*(1.-life)*step(.72,h21(id+17.))*uDrops; uv-=f*m*.35/asp; }
        vec2 k=q*(uCA*.02+.0009); vec3 c=vec3(texture2D(tC,uv+k).r,texture2D(tC,uv).g,texture2D(tC,uv-k).b);
        vec3 b=texture2D(tB,uv).rgb; c+=b*uBloom*.17;
        float sl=0.; if(uLines>0.){ sl=speed((uv-uFocus)*asp,floor(uT*18.)*3.7)*uLines; c=mix(c,uLineCol*1.4,sl*.8); }
        c*=uExp*1.12;
        // Grade: navy toe, violet mids, clean highlights.
        float l0=dot(c,vec3(.25,.6,.15)); c=mix(vec3(l0),c,1.12-uDesat);
        c=aces(c*.86); float l=dot(c,vec3(.3,.59,.11));
        c+=vec3(.004,.006,.024)*(1.-smoothstep(0.,.35,l)); c*=mix(vec3(1.),vec3(1.04,.965,1.07),smoothstep(.05,.3,l)*(1.-smoothstep(.45,.9,l)));
        c=enc(c); c=mix(c,c*c*(3.-2.*c),.42);
        c*=1.-.42*smoothstep(.32,1.02,length(q*vec2(1.05,1.25)));
        // Impact frame: two-tone ink with dry-brush edge.
        if(uImp>0.){ float L=dot(texture2D(tC,uv).rgb+b*.05,vec3(.35,.45,.2)); float br=(vn(vec2(dot(q*asp,vec2(.8,.6))*9.,dot(q*asp,vec2(-.6,.8))*150.)+uT*40.)-.5)*.35; float m=smoothstep(uImpT-.02,uImpT+.02,L*(1.+br)+br*.04); m=max(m,step(.5,sl)); c=mix(c,mix(uA,uB,m),uImp); }
        c=mix(c,uFlCol,clamp(uFl,0.,1.));
        if(uSplit>.5){ float d=abs((vU.y-.5)*uRes.y-0.)/uRes.y; c=mix(vec3(1.),c,smoothstep(.0035,.0048,d)); c=mix(vec3(.02,.02,.05),c,smoothstep(.0085,.0098,d)*1.+step(d,.0045)); }
        c+=(h21(gl_FragCoord.xy+fract(uT*7.13)*311.)-.5)*uGrain;
        c*=1.-uFade; c*=step(uBars,vU.y)*step(uBars,1.-vU.y);
        gl_FragColor=vec4(c,1.); }`);
  }
  mat(uniforms, fs) { return new THREE.ShaderMaterial({ uniforms, vertexShader: QUAD_VS, fragmentShader: `precision highp float; varying vec2 vU; ${GLSL_NOISE}\n${fs}`, depthTest: false, depthWrite: false, blending: THREE.NoBlending }); }
  resize(w, h) {
    this.w = w; this.h = h; this.main.setSize(w, h); this.fx.setSize(w, h); G.uRes.value.set(w, h);
    let a = w, b = h; this.down.forEach((t, i) => { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); t.setSize(a, b); if (i < 5) this.up[i].setSize(a, b); });
  }
  pass(m, target) { this.quad.material = m; this.r.setRenderTarget(target); this.r.render(this.scene, this.cam); }
  /** shotCut resets motion history. */
  render(camera, target = null, { cut = false, dtScale = 1 } = {}) {
    const { mFx, mPre, mDown, mUp, mFin, down, up } = this;
    this.vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    if (cut || !this.has) this.prevVP.copy(this.vp); this.has = true;
    const f = mFx.uniforms; f.tC.value = this.main.texture; f.tD.value = this.main.depthTexture; f.uInv.value.copy(this.vp).invert(); f.uNF.value.set(camera.near, camera.far);
    const keep = this.p.blur.value; this.p.blur.value = keep * dtScale; this.pass(mFx, this.fx); this.p.blur.value = keep;
    let src = this.fx; const px = (u, t) => u.value.set(1 / t.width, 1 / t.height);
    mPre.uniforms.tC.value = src.texture; px(mPre.uniforms.uPx, src); this.pass(mPre, down[0]);
    for (let i = 1; i < 6; i++) { mDown.uniforms.tC.value = down[i - 1].texture; px(mDown.uniforms.uPx, down[i - 1]); this.pass(mDown, down[i]); }
    src = down[5];
    for (let i = 4; i >= 0; i--) { mUp.uniforms.tC.value = src.texture; mUp.uniforms.tB.value = down[i].texture; mUp.uniforms.uK.value = 1.0; px(mUp.uniforms.uPx, src); this.pass(mUp, up[i]); src = up[i]; }
    mFin.uniforms.tC.value = this.fx.texture; mFin.uniforms.tB.value = up[0].texture; this.pass(mFin, target);
    this.prevVP.copy(this.vp);
  }
}
