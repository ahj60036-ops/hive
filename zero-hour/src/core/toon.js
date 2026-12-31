// Cel shader: two hard tones, painterly shadow edges, stepped energy lights, coloured rim, ink outline.
import * as THREE from 'three';
import { GLSL_NOISE, GLSL_SCENE, withG } from './globals.js';

const VERT = /* glsl */`
#include <common>
#include <skinning_pars_vertex>
attribute vec3 aColor, aAux;
uniform vec3 uHair, uSmear; uniform float uW, uWind; uniform vec3 uWindDir;
varying vec3 vN, vP, vC, vAux, vR; 
#ifdef CLOTH
attribute vec2 aUv; varying vec2 vUv2;
#endif
#ifdef OUTLINE
uniform float uLine; uniform vec2 uRes;
#endif
float hv(vec3 p){return fract(sin(dot(p,vec3(41.3,289.1,97.7)))*43758.5);}
void main(){
  vec3 transformed=position, objectNormal=normal;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  vec4 wp=modelMatrix*vec4(transformed,1.);
  vec3 n=normalize(mat3(modelMatrix)*objectNormal);
  if(aAux.z>0.){
    float s=aAux.y;
    vec3 gust=uWindDir*uWind*(.55+.45*sin(uW*5.2+s*4.+position.y*9.))+vec3(sin(uW*7.1+s*9.),sin(uW*6.+s*7.)*.5,cos(uW*6.3+s*8.))*.05*(.4+uWind);
    vec3 off=(uHair+gust)*aAux.z;
    wp.xyz+=off*(1.-.25*length(off)); 
  }
  float sl=length(uSmear);
  if(sl>.001){ float k=max(0.,-dot(n,uSmear)/sl); wp.xyz-=uSmear*k*k*(.25+.75*hv(floor(position*vec3(26.,34.,26.)))); }
  vN=n; vP=wp.xyz; vC=aColor; vAux=aAux; vR=position;
  #ifdef CLOTH
  vUv2=aUv;
  #endif
  gl_Position=projectionMatrix*viewMatrix*wp;
  #ifdef OUTLINE
  vec2 cn=(projectionMatrix*viewMatrix*vec4(n,0.)).xy; cn=normalize(cn+1e-5);
  float px=uLine*uRes.y/1080.*clamp(3.4/gl_Position.w+.42,.55,1.9);
  if(aAux.x>4.5&&aAux.x<5.5) px*=.8; if(aAux.x>3.5&&aAux.x<4.5) px=0.;
  gl_Position.xy+=cn*px*2./uRes*gl_Position.w; gl_Position.z+=.00012*gl_Position.w;
  #endif
}`;

const FRAG = /* glsl */`
precision highp float;
${GLSL_NOISE}${GLSL_SCENE}
varying vec3 vN, vP, vC, vAux, vR;
uniform vec2 uSelf; uniform float uGlow, uCharge, uFade, uMask; uniform vec3 uGlowCol; uniform sampler2D uFace; uniform vec3 uFaceUv; uniform float uChin, uEye, uCrack; uniform vec3 uShade;
#ifdef CLOTH
varying vec2 vUv2; uniform vec3 uInner,uTrim; uniform float uTatter,uTrimI;
#endif
void main(){
  vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N;
  vec3 V=normalize(cameraPosition-vP), base=vC; float mat=vAux.x, fold=mat>2.5&&mat<3.5?0.:vAux.y, emis=0.; vec3 ecol=uGlowCol;
  #ifdef CLOTH
    float rip=vn(vec2(vUv2.x*23.,3.))*.6+vn(vec2(vUv2.x*70.,9.))*.4;
    if(vUv2.y>1.-uTatter*rip*rip) discard;
    if(!gl_FrontFacing) base=uInner;
    float e=min(min(vUv2.x,1.-vUv2.x)*float(CLOTH)*.6,1.-vUv2.y);
    if(uTatter<.02&&e<.022&&gl_FrontFacing){ base=uTrim; emis=uTrimI; }
    fold=1.;
  #endif
  // Painterly wobble on the terminator: folds on cloth, brush drag on hair.
  float w=0.;
  if(fold>0.){ vec3 q=vR*vec3(17.,5.,17.);
  #ifdef CLOTH
    q=vec3(vUv2.x*9.,vUv2.y*2.2,1.);
  #endif
    w=(vn3(q)+.5*vn3(q*2.3+3.)-.75)*.42*fold; }
  float ndl=dot(N,uKeyDir)*.5+.5+w;
  bool hair=mat>2.5&&mat<3.5, face=mat>4.5&&mat<5.5, armor=mat>.5&&mat<1.5, glow=mat>3.5&&mat<4.5, leather=mat>5.5;
  vec3 paint=vec3(0.); float pa=0.;
  if(face){
    vec2 uv=vec2(vR.x/uFaceUv.x+.5,(vR.y-uChin-uFaceUv.z)/uFaceUv.y);
    if(vR.z>.005&&uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){ vec4 t=texture2D(uFace,uv); pa=t.a; paint=t.rgb/max(t.a,.001); }
    ndl=ndl*.75+.14; // softer, flatter lighting on the face, as in hand-drawn work
  }
  float lit=smoothstep(.555,.575,ndl), deep=1.-smoothstep(.30,.33,ndl);
  vec3 shade=base*uShade; 
  vec3 c=mix(shade,base,lit)*mix(vec3(.9),uKeyCol*.9,.6); c*=1.-.42*deep;
  if(face&&pa>0.){ float ink=1.-smoothstep(.0,.6,max(paint.r,max(paint.g,paint.b)));
    c=mix(c,paint*mix(mix(vec3(.62,.60,.86),vec3(1.),lit),vec3(1.),.45),pa);
    float sat=max(paint.r,max(paint.g,paint.b))-min(paint.r,min(paint.g,paint.b));
    float eyeZone=step(.074,vR.y-uChin)*step(.012,abs(vR.x));
    eyeZone*=step((vR.y-uChin),.112); emis=pa*smoothstep(.35,.7,sat)*max(uEye*eyeZone,uCrack*step(-.03,vR.x)*step(.045,vR.y-uChin)); }
  vec3 amb=uAmb*.30; c=c*1.0+base*amb;
  float fr=1.-max(dot(N,V),0.);
  if(hair){ // broken highlight band
    float z=vR.y+.010*sin(vR.x*210.)+.012*sin(atan(vR.x,vR.z)*13.)+.006*vn(vR.xz*180.);
    vec3 H=normalize(V+uKeyDir); float band=smoothstep(.70,.74,dot(N,H)+.10*sin(atan(vR.x,vR.z+.02)*31.));
    c+=(base*1.1+vec3(.030,.036,.075))*band*(.25+.5*lit); }
  if(armor){ vec3 H=normalize(V+uKeyDir); float sp=smoothstep(.955,.965,dot(N,H)); c+=vec3(.50,.60,.95)*sp*.55; 
    float g=smoothstep(.2,.9,vn(vR.xy*38.+vR.z*21.)); c*=.88+.2*g; }
  if(leather){ vec3 H=normalize(V+uKeyDir); c+=vec3(.12,.12,.2)*smoothstep(.93,.95,dot(N,H)); }
  // Energy lights, quantised.
  for(int i=0;i<2;i++){ vec4 L=i==0?uRed:uBlue; vec3 C=i==0?CRIM:AZUR; vec3 d=L.xyz-vP; float r=length(d); d/=r;
    L.w*=i==0?uSelf.x:uSelf.y; float a=L.w/(1.+r*r*.16); a=a/(1.+a*.75); float s=smoothstep(.0,.05,dot(N,d)+w*.5-.12)*.75+smoothstep(.55,.6,dot(N,d))*.5;
    c+=(min(base,vec3(.42))*1.9+.035)*(C+.04)*a*s*(face?.26:hair?.6:1.);
    c+=C*a*(face?.22:.55)*smoothstep(.60,.66,fr+dot(N,d)*.16)*step(.0,dot(N,d)); }
  // Cool back rim + lightning.
  float back=smoothstep(-.2,.35,dot(N,normalize(vec3(-uKeyDir.x,.55,-uKeyDir.z))));
  float rim=smoothstep(.62,.68,fr+w*.12)*back; c+=uRimCol*rim*(face?.18:.42);
  c+=(base*1.6+.05)*uFlash*vec3(.75,.82,1.15)*(smoothstep(.0,.04,dot(N,normalize(vec3(.5,.8,-.35))))*1.2);
  if(glow){ bool hot=uGlow>.0; c=mix(base*.55,uGlowCol*(1.2+uGlow*2.6),clamp(uGlow+.15,0.,1.)); c+=vec3(1.)*max(0.,uGlow-.8)*.6; }
  c+=(emis>0.?1.:0.)*(face?paint*1.4+uGlowCol*.6:uTrimCol())*emis;
  c+=uGlowCol*uCharge*smoothstep(.45,.85,fr)*.9;
  c=applyFog(c,vP); 
  gl_FragColor=vec4(c,uMask);
}`;

const OUT_FRAG = /* glsl */`
precision highp float; ${GLSL_SCENE} varying vec3 vN, vP, vC, vAux, vR; uniform vec3 uInk; uniform float uMask;
void main(){ vec3 c=mix(uInk,vC*.10,.5); bool skin=vAux.x>4.5&&vAux.x<5.5||vAux.x>1.5&&vAux.x<2.5; if(skin) c=vec3(.10,.022,.035);
 c+=uFlash*vec3(.03,.03,.06); gl_FragColor=vec4(applyFog(c,vP),uMask); }`;

export function toonMaterial({ outline = false, cloth = 0, uniforms = {} } = {}) {
  const u = withG({
    uHair: { value: new THREE.Vector3() }, uSmear: { value: new THREE.Vector3() }, uWind: { value: 0.3 }, uWindDir: { value: new THREE.Vector3(1, 0.1, 0.2) },
    uGlow: { value: 0 }, uCharge: { value: 0 }, uFade: { value: 1 }, uSelf: { value: new THREE.Vector2(1, 1) }, uMask: { value: 0 }, uGlowCol: { value: new THREE.Color('#ff2a3a') }, uFace: { value: null }, uFaceUv: { value: new THREE.Vector3(1, 1, 0) },
    uChin: { value: 0 }, uEye: { value: 0 }, uCrack: { value: 0 }, uShade: { value: new THREE.Vector3(0.40, 0.38, 0.62) }, uLine: { value: 1.7 }, uInk: { value: new THREE.Color('#05050c') },
    uInner: { value: new THREE.Color('#5d0c1e') }, uTrim: { value: new THREE.Color('#c3122f') }, uTatter: { value: 0 }, uTrimI: { value: 0.4 }, ...uniforms,
  });
  const m = new THREE.ShaderMaterial({
    uniforms: u, vertexShader: VERT, side: outline ? THREE.BackSide : cloth ? THREE.DoubleSide : THREE.FrontSide,
    fragmentShader: outline ? OUT_FRAG : FRAG.replace('uTrimCol()', cloth ? 'uTrim' : 'uGlowCol'),
    defines: { ...(outline ? { OUTLINE: 1 } : {}), ...(cloth ? { CLOTH: cloth } : {}) },
  });
  // Keep shared uniforms shared: three clones nothing for ShaderMaterial passed by reference.
  m.uniforms = u;
  return m;
}
