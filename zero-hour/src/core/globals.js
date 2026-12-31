// Uniforms shared by every material, so light, weather and fog stay consistent across the frame.
import * as THREE from 'three';
const c = h => new THREE.Color(h);
export const G = {
  uT: { value: 0 },            // film time
  uW: { value: 0 },            // world time (slows down in slow motion)
  uKeyDir: { value: new THREE.Vector3(-0.45, 0.75, 0.5).normalize() },
  uKeyCol: { value: c('#c4d2ff') },
  uAmb: { value: c('#3a4380') },
  uRimCol: { value: c('#8ea4ff') },
  uRed: { value: new THREE.Vector4(0, 1, 0, 0) },   // xyz position, w intensity
  uBlue: { value: new THREE.Vector4(0, 1, 0, 0) },
  uColA: { value: new THREE.Vector3(1, 0.055, 0.10) }, uColB: { value: new THREE.Vector3(0.06, 0.34, 1) }, // energy colours of fighter A and B
  uFlash: { value: 0 },        // lightning
  uFogNear: { value: c('#0e1330') },
  uFogFar: { value: c('#1e2250') },
  uFogD: { value: 0.0125 },
  uRift: { value: 0 },         // 0 calm -> 1 sky torn between crimson and azure
  uClear: { value: 0 },        // hole blown in the clouds after the explosion
  uRes: { value: new THREE.Vector2(1920, 1080) },
};

export const GLSL_NOISE = /* glsl */`
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
float fbm3(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn3(p);p=p*2.03+7.1;a*=.5;}return s;}
`;
export const GLSL_SCENE = /* glsl */`
uniform float uT,uW,uFlash,uFogD,uRift,uClear; uniform vec3 uKeyDir,uKeyCol,uAmb,uRimCol,uFogNear,uFogFar; uniform vec4 uRed,uBlue; uniform vec2 uRes;
uniform vec3 uColA,uColB;
#define CRIM uColA
#define AZUR uColB

vec3 fogColor(vec3 wp){
  float h=clamp(wp.y/60.,0.,1.);
  vec3 f=mix(uFogFar,uFogNear,h);
  f=mix(f,mix(CRIM*.42,AZUR*.42,smoothstep(-26.,26.,wp.x)),uRift*.6);
  return f+uFlash*vec3(.30,.34,.55);
}
vec3 applyFog(vec3 c,vec3 wp){
  float d=distance(wp,cameraPosition);
  float k=1.-exp(-d*uFogD-pow(d*uFogD*.62,2.));
  k=max(k,(1.-exp(-d*.035))*exp(-max(wp.y,0.)*.45)*.55);
  return mix(c,fogColor(wp),clamp(k,0.,1.));
}
`;
/** Merge shared uniforms (by reference) with local ones. */
export const withG = (u = {}) => ({ ...G, ...u });
