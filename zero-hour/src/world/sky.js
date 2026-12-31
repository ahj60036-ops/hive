// Storm sky dome: layered clouds, lightning glow, and the climax vortex that splits it red and blue.
import * as THREE from 'three';
import { withG, GLSL_NOISE, GLSL_SCENE } from '../core/globals.js';
export function buildSky() {
  const m = new THREE.ShaderMaterial({
    uniforms: withG(), side: THREE.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.); gl_Position=p.xyww; }',
    fragmentShader: `precision highp float; ${GLSL_NOISE}${GLSL_SCENE} varying vec3 vD;
    void main(){ vec3 d=normalize(vD); float h=max(d.y,0.);
      vec2 p=d.xz/(h+.16)*.85; float t=uW*.02;
      float r=length(p); float a=uRift*2.6/(r+.35); p=mat2(cos(a),-sin(a),sin(a),cos(a))*p;
      vec2 q=vec2(fbm(p*1.1+t),fbm(p*1.1+vec2(5.2,1.3)-t));
      float n=fbm(p*1.6+q*1.7+vec2(t*1.4,0.)), n2=fbm(p*4.2+q*2.6-t*2.);
      float cl=n*.72+n2*.33;
      vec3 lo=vec3(.010,.013,.045), mid=vec3(.045,.055,.150), hi=vec3(.15,.155,.34);
      vec3 c=mix(lo,mid,smoothstep(.28,.52,cl)); c=mix(c,hi,smoothstep(.54,.60,cl)*.55+smoothstep(.62,.80,cl)*.45);
      float side=smoothstep(-.35,.35,d.x+(n-.5)*.35);
      vec3 rc=mix(CRIM,AZUR,side); c=mix(c,rc*(.05+.95*pow(max(cl,0.),2.2)*1.6),uRift*.88);
      c+=rc*uRift*smoothstep(.62,.72,cl)*.8;
      float fl=smoothstep(.40,.75,cl)*(.55+.45*vn(p*2.+floor(uT*20.)));
      c+=uFlash*vec3(.62,.70,1.15)*(fl*1.5+.12);
      float hole=uClear*2.4; float hr=length(d.xz/(h+.05)); float inside=1.-smoothstep(hole*.72,hole+.03,hr+(n-.5)*.7);
      vec3 mdir=normalize(vec3(-.045,.30,-1.)); float md=distance(d,mdir); inside=max(inside,(1.-smoothstep(.13,.40,md+(n-.5)*.42))*smoothstep(.2,.6,uClear)); vec2 sg=d.xz/(h+.1)*90.; float st=step(.988,h21(floor(sg)))*smoothstep(.45,.0,length(fract(sg)-.5));
      vec3 night=mix(vec3(.02,.025,.10),vec3(.10,.09,.26),smoothstep(1.,.0,h))+st*vec3(1.3,1.4,1.8)*(.6+.4*sin(uT*4.+sg.x));
      vec2 mq=(d.xy-mdir.xy)/.078; float disc=1.-smoothstep(.97,1.,length(mq)); float mar=smoothstep(.45,.62,fbm(mq*1.7+4.)); night=mix(night,mix(vec3(1.05,1.02,1.22),vec3(.55,.55,.86),mar)*1.25,disc); night+=vec3(.42,.38,.75)*exp(-max(length(mq)-1.,0.)*2.2)*.5*(1.-disc);
      if(uClear>0.){ c=mix(c,night,inside); c+=vec3(.55,.50,.95)*exp(-pow((hr+(n-.5)*.7-hole)/.12,2.))*uClear*.55; }
      vec3 hz=uFogFar; hz=mix(hz,mix(CRIM*.42,AZUR*.42,smoothstep(-.6,.6,d.x)),uRift*.6)+uFlash*vec3(.30,.34,.55);
      c=mix(c,hz,exp(-max(d.y,0.)*7.5)); gl_FragColor=vec4(c,1.); }`,
  });
  const s = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), m); s.frustumCulled = false; s.renderOrder = -10; return s;
}
