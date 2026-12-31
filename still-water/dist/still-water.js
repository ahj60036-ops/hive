(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var R0=0,vh=1,C0=2;var _o=1,P0=2,pr=3,gi=0,en=1,ke=2,Di=0,mr=1,_h=2,yh=3,Mh=4,cl=5;var ys=100,I0=101,L0=102,N0=103,D0=104,hl=200,gr=201,U0=202,F0=203,yo=204,xr=205,O0=206,z0=207,B0=208,k0=209,H0=210,G0=211,V0=212,W0=213,X0=214,Aa=0,Ra=1,Ca=2,Qs=3,Pa=4,Ia=5,La=6,Na=7,Sh=0,q0=1,Y0=2,xi=0,bh=1,wh=2,Eh=3,Th=4,Ah=5,Rh=6,Ch=7,lh="attached",Z0="detached",Ph=300,Ui=301,Ji=302,Mo=303,So=304,Da=1e3,ci=1001,Ua=1002,De=1003,ul=1004;var Ih=1005;var yn=1006,J0=1007;var Fi=1008;var Dn=1009,Lh=1010,Nh=1011,vr=1012,fl=1013,Un=1014,gn=1015,hn=1016,dl=1017,pl=1018,Ms=1020,Dh=35902,Uh=35899,Fh=1021,Oh=1022,Hn=1023,fi=1026,vi=1027,ml=1028,gl=1029,Ki=1030,xl=1031;var vl=1033,bo=33776,wo=33777,Eo=33778,To=33779,_l=35840,yl=35841,Ml=35842,Sl=35843,bl=36196,wl=37492,El=37496,Tl=37488,Al=37489,Ao=37490,Rl=37491,Cl=37808,Pl=37809,Il=37810,Ll=37811,Nl=37812,Dl=37813,Ul=37814,Fl=37815,Ol=37816,zl=37817,Bl=37818,kl=37819,Hl=37820,Gl=37821,Vl=36492,Wl=36494,Xl=36495,ql=36283,Yl=36284,Ro=36285,Zl=36286;var Yr=2300,Fa=2301,Ea=2302,ch=2303,hh=2400,uh=2401,fh=2402;var K0=3200;var zh=0,$0=1,Oi="",cn="srgb",Zr="srgb-linear",Jr="linear",_e="srgb";var Ta=7680;var j0=519,Q0=512,tf=513,ef=514,Bh=515,nf=516,sf=517,kh=518,Hh=519,rf=35044,_r=35048;var Gh="300 es",zn=2e3,Kr=2001;function kd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Hd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hd.Float16Array=Float16Array);function Gd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function of(){let i=$r("canvas");return i.style.display="block",i}var Xu={},tr=null;function Vh(...i){let t="THREE."+i.shift();tr?tr("log",t,...i):console.log(t,...i)}function af(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ht(...i){i=af(i);let t="THREE."+i.shift();if(tr)tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Wt(...i){i=af(i);let t="THREE."+i.shift();if(tr)tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function hi(...i){let t=i.join(" ");t in Xu||(Xu[t]=!0,Ht(...i))}function lf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var cf={[Aa]:Aa,[Ca]:La,[Pa]:Pa,[Qs]:Ia,[Ra]:Ra,[La]:Ca,[Na]:Na,[Ia]:Qs},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dc=Math.PI/180,Oa=180/Math.PI;function Ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function Vd(i,t){return(i%t+t)%t}function Uc(i,t,e){return(1-e)*i+e*t}function Jl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Wh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Xd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Wh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var tt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(u!==v||l!==f||c!==p||h!==g){let d=l*f+c*p+h*g+u*v;d<0&&(f=-f,p=-p,g=-g,v=-v,d=-d);let m=1-a;if(d<.9995){let _=Math.acos(d),y=Math.sin(_);m=Math.sin(m*_)/y,a=Math.sin(a*_)/y,l=l*m+f*a,c=c*m+p*a,h=h*m+g*a,u=u*m+v*a}else{l=l*m+f*a,c=c*m+p*a,h=h*m+g*a,u=u*m+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-a*p,t[e+2]=c*g+h*p+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fc.copy(this).projectOnVector(t),this.sub(Fc)}reflect(t){return this.sub(Fc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fc=new L,qu=new Mn,Jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],v=s[0],d=s[3],m=s[6],_=s[1],y=s[4],M=s[7],w=s[2],b=s[5],x=s[8];return r[0]=o*v+a*_+l*w,r[3]=o*d+a*y+l*b,r[6]=o*m+a*M+l*x,r[1]=c*v+h*_+u*w,r[4]=c*d+h*y+u*b,r[7]=c*m+h*M+u*x,r[2]=f*v+p*_+g*w,r[5]=f*d+p*y+g*b,r[8]=f*m+p*M+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oc.makeScale(t,e)),this}rotate(t){return hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oc.makeRotation(-t)),this}translate(t,e){return hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Oc=new Jt,Yu=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){let i={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?Jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zr]:{primaries:t,whitePoint:n,transfer:Jr,toXYZ:Yu,fromXYZ:Zu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Yu,fromXYZ:Zu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var ue=qd();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zs,za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{zs===void 0&&(zs=$r("canvas")),zs.width=t.width,zs.height=t.height;let s=zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yd=0,er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zc(s[o].image)):r.push(zc(s[o]))}else r=zc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var Zd=0,Bc=new L,Sn=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ci,s=ci,r=yn,o=Fi,a=Hn,l=Dn,c=i.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Ss(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bc).x}get height(){return this.source.getSize(Bc).y}get depth(){return this.source.getSize(Bc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Da:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case Ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Da:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case Ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Ph;Sn.DEFAULT_ANISOTROPY=1;var Zt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],v=l[2],d=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(p+1)/2,w=(m+1)/2,b=(h+f)/4,x=(u+v)/4,S=(g+d)/4;return y>M&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=x/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=S/r),this.set(n,s,r,e),this}let _=Math.sqrt((d-g)*(d-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(d-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Zt(0,0,t,e),this.scissorTest=!1,this.viewport=new Zt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new er(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends Ba{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},jr=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ka=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Tt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,f,p,g,v,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,p,g,v,d)}set(t,e,n,s,r,o,a,l,c,h,u,f,p,g,v,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=g,m[11]=v,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),o=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jd,t,Kd)}lookAt(t,e,n){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Hi.crossVectors(n,Tn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Hi.crossVectors(n,Tn)),Hi.normalize(),Ko.crossVectors(Tn,Hi),s[0]=Hi.x,s[4]=Ko.x,s[8]=Tn.x,s[1]=Hi.y,s[5]=Ko.y,s[9]=Tn.y,s[2]=Hi.z,s[6]=Ko.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],v=n[6],d=n[10],m=n[14],_=n[3],y=n[7],M=n[11],w=n[15],b=s[0],x=s[4],S=s[8],R=s[12],A=s[1],P=s[5],N=s[9],I=s[13],O=s[2],z=s[6],k=s[10],B=s[14],q=s[3],X=s[7],j=s[11],ht=s[15];return r[0]=o*b+a*A+l*O+c*q,r[4]=o*x+a*P+l*z+c*X,r[8]=o*S+a*N+l*k+c*j,r[12]=o*R+a*I+l*B+c*ht,r[1]=h*b+u*A+f*O+p*q,r[5]=h*x+u*P+f*z+p*X,r[9]=h*S+u*N+f*k+p*j,r[13]=h*R+u*I+f*B+p*ht,r[2]=g*b+v*A+d*O+m*q,r[6]=g*x+v*P+d*z+m*X,r[10]=g*S+v*N+d*k+m*j,r[14]=g*R+v*I+d*B+m*ht,r[3]=_*b+y*A+M*O+w*q,r[7]=_*x+y*P+M*z+w*X,r[11]=_*S+y*N+M*k+w*j,r[15]=_*R+y*I+M*B+w*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],v=t[7],d=t[11],m=t[15],_=l*p-c*f,y=a*p-c*u,M=a*f-l*u,w=o*p-c*h,b=o*f-l*h,x=o*u-a*h;return e*(v*_-d*y+m*M)-n*(g*_-d*w+m*b)+s*(g*y-v*w+m*x)-r*(g*M-v*b+d*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],v=t[13],d=t[14],m=t[15],_=e*a-n*o,y=e*l-s*o,M=e*c-r*o,w=n*l-s*a,b=n*c-r*a,x=s*c-r*l,S=h*v-u*g,R=h*d-f*g,A=h*m-p*g,P=u*d-f*v,N=u*m-p*v,I=f*m-p*d,O=_*I-y*N+M*P+w*A-b*R+x*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return t[0]=(a*I-l*N+c*P)*z,t[1]=(s*N-n*I-r*P)*z,t[2]=(v*x-d*b+m*w)*z,t[3]=(f*b-u*x-p*w)*z,t[4]=(l*A-o*I-c*R)*z,t[5]=(e*I-s*A+r*R)*z,t[6]=(d*M-g*x-m*y)*z,t[7]=(h*x-f*M+p*y)*z,t[8]=(o*N-a*A+c*S)*z,t[9]=(n*A-e*N-r*S)*z,t[10]=(g*b-v*M+m*_)*z,t[11]=(u*M-h*b-p*_)*z,t[12]=(a*R-o*P-l*S)*z,t[13]=(e*P-n*R+s*S)*z,t[14]=(v*y-g*w-d*_)*z,t[15]=(h*w-u*y+f*_)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,v=o*h,d=o*u,m=a*u,_=l*c,y=l*h,M=l*u,w=n.x,b=n.y,x=n.z;return s[0]=(1-(v+m))*w,s[1]=(p+M)*w,s[2]=(g-y)*w,s[3]=0,s[4]=(p-M)*b,s[5]=(1-(f+m))*b,s[6]=(d+_)*b,s[7]=0,s[8]=(g+y)*x,s[9]=(d-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Bs.set(s[0],s[1],s[2]).length(),a=Bs.set(s[4],s[5],s[6]).length(),l=Bs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zn.copy(this);let c=1/o,h=1/a,u=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,e.setFromRotationMatrix(Zn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=zn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===zn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Kr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=zn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===zn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Kr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bs=new L,Zn=new Tt,Jd=new L(0,0,0),Kd=new L(1,1,1),Hi=new L,Ko=new L,Tn=new L,Ju=new Tt,Ku=new Mn,tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ju,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ku.setFromEuler(this),this.setFromQuaternion(Ku,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$d=0,$u=new L,ks=new Mn,Ti=new Tt,$o=new L,Fr=new L,jd=new L,Qd=new Mn,ju=new L(1,0,0),Qu=new L(0,1,0),t0=new L(0,0,1),e0={type:"added"},tp={type:"removed"},Hs={type:"childadded",child:null},kc={type:"childremoved",child:null},Hc=!0,Gc=!0,jn=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new tn,n=new Mn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new Jt}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=Hc,this.matrixWorldAutoUpdate=Gc,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(ju,t)}rotateY(t){return this.rotateOnAxis(Qu,t)}rotateZ(t){return this.rotateOnAxis(t0,t)}translateOnAxis(t,e){return $u.copy(t).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ju,t)}translateY(t){return this.translateOnAxis(Qu,t)}translateZ(t){return this.translateOnAxis(t0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$o.copy(t):$o.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Fr,$o,this.up):Ti.lookAt($o,Fr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Ti),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(e0),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tp),kc.child=t,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(e0),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,Qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gc=t}};jn.DEFAULT_UP=new L(0,1,0);var we=class extends jn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ep={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let d=e.getJointPose(v,n),m=this._getHandJoint(c,v);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ep)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new we;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},cs={h:0,s:0,l:0};function Vc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Vd(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Vc(o,r,t+1/3),this.g=Vc(o,r,t),this.b=Vc(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let n=hf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return ue.workingToColorSpace(mn.copy(this),t),Math.round(re(mn.r*255,0,255))*65536+Math.round(re(mn.g*255,0,255))*256+Math.round(re(mn.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(mn.copy(this),e);let n=mn.r,s=mn.g,r=mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=cn){ue.workingToColorSpace(mn.copy(this),t);let e=mn.r,n=mn.g,s=mn.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(cs),Jn.s===0&&(Jn.h=cs.h),cs.s===0&&(cs.h=Jn.h);let n=Uc(Jn.h,cs.h,e),s=Uc(Jn.s,cs.s,e),r=Uc(Jn.l,cs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Lt;Lt.NAMES=hf;var ps=class extends jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new L,Ai=new L,Wc=new L,Ri=new L,Gs=new L,Vs=new L,n0=new L,Xc=new L,qc=new L,Yc=new L,Zc=new Zt,Jc=new Zt,Kc=new Zt,to=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),Ai.subVectors(n,e),Wc.subVectors(t,e);let o=Kn.dot(Kn),a=Kn.dot(Ai),l=Kn.dot(Wc),c=Ai.dot(Ai),h=Ai.dot(Wc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(o,Ri.y),l.addScaledVector(a,Ri.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Zc.setScalar(0),Jc.setScalar(0),Kc.setScalar(0),Zc.fromBufferAttribute(t,e),Jc.fromBufferAttribute(t,n),Kc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Zc,r.x),o.addScaledVector(Jc,r.y),o.addScaledVector(Kc,r.z),o}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),Ai.subVectors(t,e),Kn.cross(Ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Kn.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Gs.subVectors(s,n),Vs.subVectors(r,n),Xc.subVectors(t,n);let l=Gs.dot(Xc),c=Vs.dot(Xc);if(l<=0&&c<=0)return e.copy(n);qc.subVectors(t,s);let h=Gs.dot(qc),u=Vs.dot(qc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Gs,o);Yc.subVectors(t,r);let p=Gs.dot(Yc),g=Vs.dot(Yc);if(g>=0&&p<=g)return e.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Vs,a);let d=h*g-p*u;if(d<=0&&u-h>=0&&p-g>=0)return n0.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(n0,a);let m=1/(d+v+f);return o=v*m,a=f*m,e.copy(n).addScaledVector(Gs,o).addScaledVector(Vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jo.copy(n.boundingBox)),jo.applyMatrix4(t.matrixWorld),this.union(jo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Or),Qo.subVectors(this.max,Or),Ws.subVectors(t.a,Or),Xs.subVectors(t.b,Or),qs.subVectors(t.c,Or),!$c(np,Ws,Xs,qs,Qo)))return!1;Gi.subVectors(Xs,Ws),Vi.subVectors(qs,Xs),hs.subVectors(Ws,qs);let e=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-hs.z,hs.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,hs.z,0,-hs.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-hs.y,hs.x,0];return $c(e,Ws,Xs,qs,Qo)?(ta.crossVectors(Gi,Vi),e=[ta.x,ta.y,ta.z],$c(e,Ws,Xs,qs,Qo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ci=[new L,new L,new L,new L,new L,new L,new L,new L],$n=new L,jo=new Qn,Ws=new L,Xs=new L,qs=new L,Gi=new L,Vi=new L,hs=new L,Or=new L,Qo=new L,ta=new L,us=new L,np=[1,0,0,0,1,0,0,0,1];function $c(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){us.fromArray(i,r);let a=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=t.dot(us),c=e.dot(us),h=n.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ye=new L,ea=new tt,ip=0,Ee=class extends di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ip++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rf,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=t!==void 0?Wh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ea.fromBufferAttribute(this,e),ea.applyMatrix3(t),this.setXY(e,ea.x,ea.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xd(t,this.array)}};var Xi=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ir=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var kt=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},sp=new Qn,zr=new L,jc=new L,pi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zr.subVectors(t,this.center);let e=zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zr.copy(t.center).add(jc)),this.expandByPoint(zr.copy(t.center).sub(jc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rp=0,On=new Tt,Qc=new jn,Ys=new L,An=new Qn,Br=new Qn,ai=new L,na=new L,ia=new L,xe=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kd(t)?ir:Xi)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return Qc.lookAt(t),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(na.addVectors(this.boundingBox.min,An.min),ia.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(na),this.boundingBox.expandByPoint(ia)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(na.addVectors(An.min,Br.min),ia.addVectors(An.max,Br.max),An.expandByPoint(na),An.expandByPoint(ia)):(An.expandByPoint(Br.min),An.expandByPoint(Br.max))}An.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ai.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ai));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ai.fromBufferAttribute(a,c),l&&(Ys.fromBufferAttribute(t,c),ai.add(Ys)),s=Math.max(s,n.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new L,l[R]=new L;let h=new L,u=new L,f=new L,p=new tt,g=new tt,v=new tt,d=new L,m=new L;function _(R,A,P){c[R]=c[A]=c[P]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,P),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,A),v.fromBufferAttribute(r,P),u.sub(h),f.sub(h),g.sub(p),v.sub(p);let N=1/(g.x*v.y-v.x*g.y);isFinite(N)&&(d.copy(u).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(N),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(N),a[R].add(d),a[A].add(d),a[P].add(d),l[R].add(m),l[A].add(m),l[P].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,A=y.length;R<A;++R){let P=y[R],N=P.start,I=P.count;for(let O=N,z=Math.min(t.count,N+I);O<z;O+=3)_(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new L,w=new L,b=new L,x=new L;function S(R){b.fromBufferAttribute(s,R),x.copy(b);let A=a[R];M.copy(A),M.sub(b.multiplyScalar(b.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),w.crossVectors(x,A);let N=w.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,N)}for(let R=0,A=n.count;R<A;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),v=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,d),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ai.fromBufferAttribute(t,e),ai.normalize(),t.setXYZ(e,ai.x,ai.y,ai.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let v=0,d=l.length;v<d;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let m=0;m<h;m++)f[g++]=c[p++]}return new Ee(f,h,u)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var th=new L,op=new L,ap=new Jt,Rn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=th.subVectors(n,e).cross(op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ap.getNormalMatrix(t),s=this.coplanarPoint(th).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lp=0,ms=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=mr,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yo,this.blendDst=xr,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=j0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ta,this.stencilZFail=Ta,this.stencilZPass=Ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Rn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Pi=new L,eh=new L,sa=new L,ra=new L,eo=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){eh.copy(t).add(e).multiplyScalar(.5),sa.copy(e).sub(t).normalize(),ra.copy(this.origin).sub(eh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(sa),a=ra.dot(this.direction),l=-ra.dot(sa),c=ra.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(eh).addScaledVector(sa,f),p}intersectSphere(t,e){if(t.radius<0)return null;Pi.subVectors(t.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,p=t.z-o.z,g=e.x-o.x,v=e.y-o.y,d=e.z-o.z,m=n.x-o.x,_=n.y-o.y,y=n.z-o.z,M=Math.abs(l),w=Math.abs(c),b=Math.abs(h),x,S,R,A,P,N,I,O,z,k,B,q;if(M>=w&&M>=b?(R=l,N=u,z=g,q=m,l>=0?(x=c,S=h,A=f,P=p,I=v,O=d,k=_,B=y):(x=h,S=c,A=p,P=f,I=d,O=v,k=y,B=_)):w>=b?(R=c,N=f,z=v,q=_,c>=0?(x=h,S=l,A=p,P=u,I=d,O=g,k=y,B=m):(x=l,S=h,A=u,P=p,I=g,O=d,k=m,B=y)):(R=h,N=p,z=d,q=y,h>=0?(x=l,S=c,A=u,P=f,I=g,O=v,k=m,B=_):(x=c,S=l,A=f,P=u,I=v,O=g,k=_,B=m)),R===0)return null;let X=x/R,j=S/R,ht=1/R,bt=A-X*N,Kt=P-j*N,Z=I-X*z,gt=O-j*z,Et=k-X*q,zt=B-j*q,xt=Et*gt-zt*Z,Bt=bt*zt-Kt*Et,Re=Z*Kt-gt*bt;if(s){if(xt<0||Bt<0||Re<0)return null}else if((xt<0||Bt<0||Re<0)&&(xt>0||Bt>0||Re>0))return null;let Gt=xt+Bt+Re;if(Gt===0)return null;let se=ht*(xt*N+Bt*z+Re*q);return(Gt>0?se<0:se>0)?null:this.at(se/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ha=class extends ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},i0=new Tt,fs=new eo,oa=new pi,s0=new L,aa=new L,la=new L,ca=new L,r0=new L,o0=new L,a0=new L,ha=new tt,ua=new tt,fa=new tt,nh=new Zt,da=new Zt,l0=new L,pa=new L,jt=class extends jn{constructor(t=new xe,e=new Ha){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){da.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(nh.fromBufferAttribute(o[c],e),a?da.addScaledVector(nh,u):da.addScaledVector(nh.sub(n),u))}n.add(da)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!(oa.containsPoint(fs.origin)===!1&&(fs.intersectSphere(oa,s0)===null||fs.origin.distanceToSquared(s0)>(t.far-t.near)**2))&&(i0.copy(r).invert(),fs.copy(t.ray).applyMatrix4(i0),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let d=f[g],m=o[d.materialIndex],_=Math.max(d.start,p.start),y=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let M=_,w=y;M<w;M+=3){let b=a.getX(M),x=a.getX(M+1),S=a.getX(M+2);s=ma(this,m,t,n,c,h,u,b,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let d=g,m=v;d<m;d+=3){let _=a.getX(d),y=a.getX(d+1),M=a.getX(d+2);s=ma(this,o,t,n,c,h,u,_,y,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let d=f[g],m=o[d.materialIndex],_=Math.max(d.start,p.start),y=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let M=_,w=y;M<w;M+=3){let b=M,x=M+1,S=M+2;s=ma(this,m,t,n,c,h,u,b,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let d=g,m=v;d<m;d+=3){let _=d,y=d+1,M=d+2;s=ma(this,o,t,n,c,h,u,_,y,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function cp(i,t,e,n,s,r,o,a){let l;if(t.side===en?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===gi,a),l===null)return null;pa.copy(a),pa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(pa);return c<e.near||c>e.far?null:{distance:c,point:pa.clone(),object:i}}function ma(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,aa),i.getVertexAttribute("position",l,la),i.getVertexAttribute("position",c,ca);let h=cp(i,t,e,n,aa,la,ca,l0);if(h){let u=new L;to.getBarycoord(l0,aa,la,ca,u),s&&(i.getVertexAttribute("uv",a,ha),i.getVertexAttribute("uv",l,ua),i.getVertexAttribute("uv",c,fa),h.uv=new tt().addScaledVector(ha,u.x).addScaledVector(ua,u.y).addScaledVector(fa,u.z)),r&&(i.getVertexAttribute("uv1",a,ha),i.getVertexAttribute("uv1",l,ua),i.getVertexAttribute("uv1",c,fa),h.uv1=new tt().addScaledVector(ha,u.x).addScaledVector(ua,u.y).addScaledVector(fa,u.z)),o&&(i.getVertexAttribute("normal",a,r0),i.getVertexAttribute("normal",l,o0),i.getVertexAttribute("normal",c,a0),h.normal=new L().addScaledVector(r0,u.x).addScaledVector(o0,u.y).addScaledVector(a0,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};to.getNormal(aa,la,ca,f.normal),h.face=f,h.barycoord=u}return h}var kr=new Zt,c0=new Zt,h0=new Zt,u0=new Zt,Hr=new Zt,ga=new L,ih=new pi,f0=new Tt,sh=new eo,no=class extends jt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=lh,this.bindMatrix=new Tt,this.bindMatrixInverse=new Tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ga),this.boundingBox.expandByPoint(ga)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ga),this.boundingSphere.expandByPoint(ga)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ih.copy(this.boundingSphere),ih.applyMatrix4(s),t.ray.intersectsSphere(ih)!==!1&&(f0.copy(s).invert(),sh.copy(t.ray).applyMatrix4(f0),!(this.boundingBox!==null&&sh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,sh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Hr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Hr),n.x=Hr.x,n.y=Hr.y,n.z=Hr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Zt,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===lh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Z0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ht("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;c0.fromBufferAttribute(s.attributes.skinIndex,t),h0.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(kr.copy(e),e.set(0,0,0,0)):(kr.set(e.x,e.y,e.z,1),e.set(0,0,0)),kr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=h0.getComponent(r);if(o!==0){let a=c0.getComponent(r);u0.copy(kr).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(u0,o)}}return e.isVector4&&(e.w=kr.w),e.applyMatrix4(this.bindMatrixInverse)}},sr=class extends jn{constructor(){super(),this.isBone=!0,this.type="Bone"}},rr=class extends Sn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=De,h=De,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},d0=new Tt,hp=new Tt,io=class i{constructor(t=[],e=[]){this.uuid=Ss(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ht("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Tt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Tt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:hp;d0.multiplyMatrices(a,e[r]),d0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new rr(e,t,t,Hn,gn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Ht("Skeleton: No bone found with UUID:",r),o=new sr),this.bones.push(o),this.boneInverses.push(new Tt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Bn=class extends Ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zs=new Tt,p0=new Tt,xa=[],m0=new Qn,up=new Tt,Gr=new jt,Vr=new pi,gs=class extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,up)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),m0.copy(t.boundingBox).applyMatrix4(Zs),this.boundingBox.union(m0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),Vr.copy(t.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),t.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zs),p0.multiplyMatrices(n,Zs),Gr.matrixWorld=p0,Gr.raycast(t,xa);for(let o=0,a=xa.length;o<a;o++){let l=xa[o];l.instanceId=r,l.object=this,e.push(l)}xa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rr(new Float32Array(s*this.count),s,this.count,ml,gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ds=new pi,fp=new tt(.5,.5),va=new L,xs=class{constructor(t=new Rn,e=new Rn,n=new Rn,s=new Rn,r=new Rn,o=new Rn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],v=r[9],d=r[10],m=r[11],_=r[12],y=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-o,p-h,m-g,w-_).normalize(),s[1].setComponents(c+o,p+h,m+g,w+_).normalize(),s[2].setComponents(c+a,p+u,m+v,w+y).normalize(),s[3].setComponents(c-a,p-u,m-v,w-y).normalize(),n)s[4].setComponents(l,f,d,M).normalize(),s[5].setComponents(c-l,p-f,m-d,w-M).normalize();else if(s[4].setComponents(c-l,p-f,m-d,w-M).normalize(),e===zn)s[5].setComponents(c+l,p+f,m+d,w+M).normalize();else if(e===Kr)s[5].setComponents(l,f,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(t){ds.center.set(0,0,0);let e=fp.distanceTo(t.center);return ds.radius=.7071067811865476+e,ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(va.x=s.normal.x>0?t.max.x:t.min.x,va.y=s.normal.y>0?t.max.y:t.min.y,va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},g0=new Tt,Ga=class i{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];g0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xs),n[s].setFromProjectionMatrix(g0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new xs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var so=class extends Sn{constructor(t=[],e=Ui,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vs=class extends Sn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ti=class extends Sn{constructor(t,e,n=Un,s,r,o,a=De,l=De,c,h=fi,u=1){if(h!==fi&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ro=class extends ti{constructor(t,e=Un,n=Ui,s,r,o=De,a=De,l,c=fi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},oo=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Cn=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function g(v,d,m,_,y,M,w,b,x,S,R){let A=M/x,P=w/S,N=M/2,I=w/2,O=b/2,z=x+1,k=S+1,B=0,q=0,X=new L;for(let j=0;j<k;j++){let ht=j*P-I;for(let bt=0;bt<z;bt++){let Kt=bt*A-N;X[v]=Kt*_,X[d]=ht*y,X[m]=O,c.push(X.x,X.y,X.z),X[v]=0,X[d]=0,X[m]=b>0?1:-1,h.push(X.x,X.y,X.z),u.push(bt/x),u.push(1-j/S),B+=1}}for(let j=0;j<S;j++)for(let ht=0;ht<x;ht++){let bt=f+ht+z*j,Kt=f+ht+z*(j+1),Z=f+(ht+1)+z*(j+1),gt=f+(ht+1)+z*j;l.push(bt,Kt,gt),l.push(Kt,Z,gt),q+=6}a.addGroup(p,q,R),p+=q,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var an=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,v=[],d=n/2,m=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(p,2));function _(){let M=new L,w=new L,b=0,x=(e-t)/n;for(let S=0;S<=r;S++){let R=[],A=S/r,P=A*(e-t)+t;for(let N=0;N<=s;N++){let I=N/s,O=I*l+a,z=Math.sin(O),k=Math.cos(O);w.x=P*z,w.y=-A*n+d,w.z=P*k,u.push(w.x,w.y,w.z),M.set(z,x,k).normalize(),f.push(M.x,M.y,M.z),p.push(I,1-A),R.push(g++)}v.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let A=v[R][S],P=v[R+1][S],N=v[R+1][S+1],I=v[R][S+1];(t>0||R!==0)&&(h.push(A,P,I),b+=3),(e>0||R!==r-1)&&(h.push(P,N,I),b+=3)}c.addGroup(m,b,0),m+=b}function y(M){let w=g,b=new tt,x=new L,S=0,R=M===!0?t:e,A=M===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,d*A,0),f.push(0,A,0),p.push(.5,.5),g++;let P=g;for(let N=0;N<=s;N++){let O=N/s*l+a,z=Math.cos(O),k=Math.sin(O);x.x=R*k,x.y=d*A,x.z=R*z,u.push(x.x,x.y,x.z),f.push(0,A,0),b.x=z*.5+.5,b.y=k*.5*A+.5,p.push(b.x,b.y),g++}for(let N=0;N<s;N++){let I=w+N,O=P+N;M===!0?h.push(O,O+1,I):h.push(O+1,O,I),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Va=class i extends xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new L,M=new L,w=new L;for(let b=0;b<e.length;b+=3)p(e[b+0],y),p(e[b+1],M),p(e[b+2],w),l(y,M,w,_)}function l(_,y,M,w){let b=w+1,x=[];for(let S=0;S<=b;S++){x[S]=[];let R=_.clone().lerp(M,S/b),A=y.clone().lerp(M,S/b),P=b-S;for(let N=0;N<=P;N++)N===0&&S===b?x[S][N]=R:x[S][N]=R.clone().lerp(A,N/P)}for(let S=0;S<b;S++)for(let R=0;R<2*(b-S)-1;R++){let A=Math.floor(R/2);R%2===0?(f(x[S][A+1]),f(x[S+1][A]),f(x[S][A])):(f(x[S][A+1]),f(x[S+1][A+1]),f(x[S+1][A]))}}function c(_){let y=new L;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let _=new L;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let M=d(_)/2/Math.PI+.5,w=m(_)/Math.PI+.5;o.push(M,1-w)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],M=o[_+2],w=o[_+4],b=Math.max(y,M,w),x=Math.min(y,M,w);b>.9&&x<.1&&(y<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,y){let M=_*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function g(){let _=new L,y=new L,M=new L,w=new L,b=new tt,x=new tt,S=new tt;for(let R=0,A=0;R<r.length;R+=9,A+=6){_.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),b.set(o[A+0],o[A+1]),x.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),w.copy(_).add(y).add(M).divideScalar(3);let P=d(w);v(b,A+0,_,P),v(x,A+2,y,P),v(S,A+4,M,P)}}function v(_,y,M,w){w<0&&_.x===1&&(o[y]=_.x-1),M.x===0&&M.z===0&&(o[y]=w/2/Math.PI+.5)}function d(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new tt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new Tt;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(re(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(re(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},or=class extends Pn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wa=class extends or{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var x0=new L,v0=new L,rh=new Xh,oh=new Xh,ah=new Xh,ar=class extends Pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(v0.subVectors(s[0],s[1]).add(s[0]),c=v0);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(x0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=x0),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),d=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),d<1e-4&&(d=v),rh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,d),oh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,d),ah.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,d)}else this.curveType==="catmullrom"&&(rh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),oh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ah.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(rh.calc(l),oh.calc(l),ah.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _0(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function dp(i,t){let e=1-i;return e*e*t}function pp(i,t){return 2*(1-i)*i*t}function mp(i,t){return i*i*t}function Xr(i,t,e,n){return dp(i,t)+pp(i,e)+mp(i,n)}function gp(i,t){let e=1-i;return e*e*e*t}function xp(i,t){let e=1-i;return 3*e*e*i*t}function vp(i,t){return 3*(1-i)*i*i*t}function _p(i,t){return i*i*i*t}function qr(i,t,e,n,s){return gp(i,t)+xp(i,e)+vp(i,n)+_p(i,s)}var ao=class extends Pn{constructor(t=new tt,e=new tt,n=new tt,s=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qr(t,s.x,r.x,o.x,a.x),qr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xa=class extends Pn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qr(t,s.x,r.x,o.x,a.x),qr(t,s.y,r.y,o.y,a.y),qr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lo=class extends Pn{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends Pn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends Pn{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xr(t,s.x,r.x,o.x),Xr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lr=class extends Pn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xr(t,s.x,r.x,o.x),Xr(t,s.y,r.y,o.y),Xr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(_0(a,l.x,c.x,h.x,u.x),_0(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new tt().fromArray(s))}return this}},Ya=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:ar,CubicBezierCurve:ao,CubicBezierCurve3:Xa,EllipseCurve:or,LineCurve:lo,LineCurve3:qa,QuadraticBezierCurve:co,QuadraticBezierCurve3:lr,SplineCurve:ho}),Za=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ya[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ya[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},mi=class extends Za{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new lo(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new co(this.currentPoint.clone(),new tt(t,e),new tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ao(this.currentPoint.clone(),new tt(t,e),new tt(n,s),new tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ho(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new or(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},In=class extends mi{constructor(t){super(t),this.uuid=Ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new mi().fromJSON(s))}return this}};function yp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=uf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Ep(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){let p=i[f],g=i[f+1];p<a&&(a=p),g<l&&(l=g),p>h&&(h=p),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return uo(r,o,e,a,l,c,0),o}function uf(i,t,e,n,s){let r;if(s===Fp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=y0(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=y0(o/n|0,i[o],i[o+1],r);return r&&cr(r,r.next)&&(po(r),r=r.next),r}function _s(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(cr(e,e.next)||Ne(e.prev,e,e.next)===0)){if(po(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function uo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Pp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Sp(i,n,s,r):Mp(i)){t.push(l.i,i.i,c.i),po(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=bp(_s(i),t),uo(i,t,e,n,s,r,2)):o===2&&wp(i,t,e,n,s,r):uo(_s(i),t,e,n,s,r,1);break}}}function Mp(i){let t=i.prev,e=i,n=i.next;if(Ne(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),p=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&Wr(s,a,r,l,o,c,g.x,g.y)&&Ne(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Sp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ne(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(a,l,c),g=Math.min(h,u,f),v=Math.max(a,l,c),d=Math.max(h,u,f),m=dh(p,g,t,e,n),_=dh(v,d,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=m&&M&&M.z<=_;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=d&&y!==s&&y!==o&&Wr(a,h,l,u,c,f,y.x,y.y)&&Ne(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=p&&M.x<=v&&M.y>=g&&M.y<=d&&M!==s&&M!==o&&Wr(a,h,l,u,c,f,M.x,M.y)&&Ne(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=d&&y!==s&&y!==o&&Wr(a,h,l,u,c,f,y.x,y.y)&&Ne(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=d&&M!==s&&M!==o&&Wr(a,h,l,u,c,f,M.x,M.y)&&Ne(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function bp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!cr(n,s)&&df(n,e,e.next,s)&&fo(n,s)&&fo(s,n)&&(t.push(n.i,e.i,s.i),po(e),po(e.next),e=i=s),e=e.next}while(e!==i);return _s(e)}function wp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Np(o,a)){let l=pf(o,a);o=_s(o,o.next),l=_s(l,l.next),uo(o,t,e,n,s,r,0),uo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ep(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=uf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Lp(c))}s.sort(Tp);for(let r=0;r<s.length;r++)e=Ap(s[r],e);return e}function Tp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ap(i,t){let e=Rp(i,t);if(!e)return t;let n=pf(e,i);return _s(n,n.next),_s(e,e.next)}function Rp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(cr(i,e))return e;do{if(cr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ff(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);fo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Cp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Cp(i,t){return Ne(i.prev,i,t.prev)<0&&Ne(t.next,i,i.next)<0}function Pp(i,t,e,n){let s=i;do s.z===0&&(s.z=dh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ip(s)}function Ip(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function dh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Lp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ff(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Wr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&ff(i,t,e,n,s,r,o,a)}function Np(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Dp(i,t)&&(fo(i,t)&&fo(t,i)&&Up(i,t)&&(Ne(i.prev,i,t.prev)||Ne(i,t.prev,t))||cr(i,t)&&Ne(i.prev,i,i.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function cr(i,t){return i.x===t.x&&i.y===t.y}function df(i,t,e,n){let s=ya(Ne(i,t,e)),r=ya(Ne(i,t,n)),o=ya(Ne(e,n,i)),a=ya(Ne(e,n,t));return!!(s!==r&&o!==a||s===0&&_a(i,e,t)||r===0&&_a(i,n,t)||o===0&&_a(e,i,n)||a===0&&_a(e,t,n))}function _a(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ya(i){return i>0?1:i<0?-1:0}function Dp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&df(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function fo(i,t){return Ne(i.prev,i,i.next)<0?Ne(i,t,i.next)>=0&&Ne(i,i.prev,t)>=0:Ne(i,t,i.prev)<0||Ne(i,i.next,t)<0}function Up(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function pf(i,t){let e=ph(i.i,i.x,i.y),n=ph(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function y0(i,t,e,n){let s=ph(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function po(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ph(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var mh=class{static triangulate(t,e,n=2){return yp(t,e,n)}},ui=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];M0(t),S0(n,t);let o=t.length;e.forEach(M0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,S0(n,e[l]);let a=mh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function M0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function S0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var hr=class i extends xe{constructor(t=new In([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new kt(s,3)),this.setAttribute("uv",new kt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Op,y,M=!1,w,b,x,S;if(m){y=m.getSpacedPoints(h),M=!0,f=!1;let Q=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,Q),b=new L,x=new L,S=new L}f||(d=0,p=0,g=0,v=0);let R=a.extractPoints(c),A=R.shape,P=R.holes;!ui.isClockWise(A)&&(A=A.reverse());for(let Q=0,lt=P.length;Q<lt;Q++){let rt=P[Q];ui.isClockWise(rt)&&(P[Q]=rt.reverse())}function I(Q){let rt=10000000000000001e-36,wt=Q[0];for(let pt=1;pt<=Q.length;pt++){let $t=pt%Q.length,Dt=Q[$t],oe=Dt.x-wt.x,ce=Dt.y-wt.y,ge=oe*oe+ce*ce,F=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(wt.x),Math.abs(wt.y)),Xe=rt*F*F;if(ge<=Xe){Q.splice($t,1),pt--;continue}wt=Dt}}I(A),P.forEach(I);let O=P.length,z=A;for(let Q=0;Q<O;Q++){let lt=P[Q];A=A.concat(lt)}function k(Q,lt,rt){return lt||Wt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(lt,rt)}let B=A.length;function q(Q,lt,rt){let wt,pt,$t,Dt=Q.x-lt.x,oe=Q.y-lt.y,ce=rt.x-Q.x,ge=rt.y-Q.y,F=Dt*Dt+oe*oe,Xe=Dt*ge-oe*ce;if(Math.abs(Xe)>Number.EPSILON){let ae=Math.sqrt(F),Se=Math.sqrt(ce*ce+ge*ge),ot=lt.x-oe/ae,ze=lt.y+Dt/ae,Vt=rt.x-ge/Se,Yt=rt.y+ce/Se,C=((Vt-ot)*ge-(Yt-ze)*ce)/(Dt*ge-oe*ce);wt=ot+Dt*C-Q.x,pt=ze+oe*C-Q.y;let E=wt*wt+pt*pt;if(E<=2)return new tt(wt,pt);$t=Math.sqrt(E/2)}else{let ae=!1;Dt>Number.EPSILON?ce>Number.EPSILON&&(ae=!0):Dt<-Number.EPSILON?ce<-Number.EPSILON&&(ae=!0):Math.sign(oe)===Math.sign(ge)&&(ae=!0),ae?(wt=-oe,pt=Dt,$t=Math.sqrt(F)):(wt=Dt,pt=oe,$t=Math.sqrt(F/2))}return new tt(wt/$t,pt/$t)}let X=[];for(let Q=0,lt=z.length,rt=lt-1,wt=Q+1;Q<lt;Q++,rt++,wt++)rt===lt&&(rt=0),wt===lt&&(wt=0),X[Q]=q(z[Q],z[rt],z[wt]);let j=[],ht,bt=X.concat();for(let Q=0,lt=O;Q<lt;Q++){let rt=P[Q];ht=[];for(let wt=0,pt=rt.length,$t=pt-1,Dt=wt+1;wt<pt;wt++,$t++,Dt++)$t===pt&&($t=0),Dt===pt&&(Dt=0),ht[wt]=q(rt[wt],rt[$t],rt[Dt]);j.push(ht),bt=bt.concat(ht)}let Kt;if(d===0)Kt=ui.triangulateShape(z,P);else{let Q=[],lt=[];for(let rt=0;rt<d;rt++){let wt=rt/d,pt=p*Math.cos(wt*Math.PI/2),$t=g*Math.sin(wt*Math.PI/2)+v;for(let Dt=0,oe=z.length;Dt<oe;Dt++){let ce=k(z[Dt],X[Dt],$t);Bt(ce.x,ce.y,-pt),wt===0&&Q.push(ce)}for(let Dt=0,oe=O;Dt<oe;Dt++){let ce=P[Dt];ht=j[Dt];let ge=[];for(let F=0,Xe=ce.length;F<Xe;F++){let ae=k(ce[F],ht[F],$t);Bt(ae.x,ae.y,-pt),wt===0&&ge.push(ae)}wt===0&&lt.push(ge)}}Kt=ui.triangulateShape(Q,lt)}let Z=Kt.length,gt=g+v;for(let Q=0;Q<B;Q++){let lt=f?k(A[Q],bt[Q],gt):A[Q];M?(x.copy(w.normals[0]).multiplyScalar(lt.x),b.copy(w.binormals[0]).multiplyScalar(lt.y),S.copy(y[0]).add(x).add(b),Bt(S.x,S.y,S.z)):Bt(lt.x,lt.y,0)}for(let Q=1;Q<=h;Q++)for(let lt=0;lt<B;lt++){let rt=f?k(A[lt],bt[lt],gt):A[lt];M?(x.copy(w.normals[Q]).multiplyScalar(rt.x),b.copy(w.binormals[Q]).multiplyScalar(rt.y),S.copy(y[Q]).add(x).add(b),Bt(S.x,S.y,S.z)):Bt(rt.x,rt.y,u/h*Q)}for(let Q=d-1;Q>=0;Q--){let lt=Q/d,rt=p*Math.cos(lt*Math.PI/2),wt=g*Math.sin(lt*Math.PI/2)+v;for(let pt=0,$t=z.length;pt<$t;pt++){let Dt=k(z[pt],X[pt],wt);Bt(Dt.x,Dt.y,u+rt)}for(let pt=0,$t=P.length;pt<$t;pt++){let Dt=P[pt];ht=j[pt];for(let oe=0,ce=Dt.length;oe<ce;oe++){let ge=k(Dt[oe],ht[oe],wt);M?Bt(ge.x,ge.y+y[h-1].y,y[h-1].x+rt):Bt(ge.x,ge.y,u+rt)}}}Et(),zt();function Et(){let Q=s.length/3;if(f){let lt=0,rt=B*lt;for(let wt=0;wt<Z;wt++){let pt=Kt[wt];Re(pt[2]+rt,pt[1]+rt,pt[0]+rt)}lt=h+d*2,rt=B*lt;for(let wt=0;wt<Z;wt++){let pt=Kt[wt];Re(pt[0]+rt,pt[1]+rt,pt[2]+rt)}}else{for(let lt=0;lt<Z;lt++){let rt=Kt[lt];Re(rt[2],rt[1],rt[0])}for(let lt=0;lt<Z;lt++){let rt=Kt[lt];Re(rt[0]+B*h,rt[1]+B*h,rt[2]+B*h)}}n.addGroup(Q,s.length/3-Q,0)}function zt(){let Q=s.length/3,lt=0;xt(z,lt),lt+=z.length;for(let rt=0,wt=P.length;rt<wt;rt++){let pt=P[rt];xt(pt,lt),lt+=pt.length}n.addGroup(Q,s.length/3-Q,1)}function xt(Q,lt){let rt=Q.length;for(;--rt>=0;){let wt=rt,pt=rt-1;pt<0&&(pt=Q.length-1);for(let $t=0,Dt=h+d*2;$t<Dt;$t++){let oe=B*$t,ce=B*($t+1),ge=lt+wt+oe,F=lt+pt+oe,Xe=lt+pt+ce,ae=lt+wt+ce;Gt(ge,F,Xe,ae)}}}function Bt(Q,lt,rt){l.push(Q),l.push(lt),l.push(rt)}function Re(Q,lt,rt){se(Q),se(lt),se(rt);let wt=s.length/3,pt=_.generateTopUV(n,s,wt-3,wt-2,wt-1);de(pt[0]),de(pt[1]),de(pt[2])}function Gt(Q,lt,rt,wt){se(Q),se(lt),se(wt),se(lt),se(rt),se(wt);let pt=s.length/3,$t=_.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);de($t[0]),de($t[1]),de($t[3]),de($t[1]),de($t[2]),de($t[3])}function se(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function de(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return zp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ya[s.type]().fromJSON(s)),new i(n,t.options)}},Op={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new tt(r,o),new tt(a,l),new tt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],p=t[s*3+1],g=t[s*3+2],v=t[r*3],d=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new tt(o,1-l),new tt(c,1-u),new tt(f,1-g),new tt(v,1-m)]:[new tt(a,1-l),new tt(h,1-u),new tt(p,1-g),new tt(d,1-m)]}};function zp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var mo=class i extends Va{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},go=class i extends xe{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=re(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new L,f=new tt,p=new L,g=new L,v=new L,d=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:d=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,p.x=m*1,p.y=-d,p.z=m*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:d=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,p.x=m*1,p.y=-d,p.z=m*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let _=0;_<=e;_++){let y=n+_*h*s,M=Math.sin(y),w=Math.cos(y);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*M,u.y=t[b].y,u.z=t[b].x*w,o.push(u.x,u.y,u.z),f.x=_/e,f.y=b/(t.length-1),a.push(f.x,f.y);let x=l[3*b+0]*M,S=l[3*b+1],R=l[3*b+0]*w;c.push(x,S,R)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let M=y+_*t.length,w=M,b=M+t.length,x=M+t.length+1,S=M+1;r.push(w,b,S),r.push(x,S,b)}this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("uv",new kt(a,2)),this.setAttribute("normal",new kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ln=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,p=[],g=[],v=[],d=[];for(let m=0;m<h;m++){let _=m*f-o;for(let y=0;y<c;y++){let M=y*u-r;g.push(M,-_,0),v.push(0,0,1),d.push(y/a),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let y=_+c*m,M=_+c*(m+1),w=_+1+c*(m+1),b=_+1+c*m;p.push(y,M,b),p.push(M,w,b)}this.setIndex(p),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(v,3)),this.setAttribute("uv",new kt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Li=class i extends xe{constructor(t=new In([new tt(0,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new kt(s,3)),this.setAttribute("normal",new kt(r,3)),this.setAttribute("uv",new kt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),p=f.shape,g=f.holes;ui.isClockWise(p)===!1&&(p=p.reverse());for(let d=0,m=g.length;d<m;d++){let _=g[d];ui.isClockWise(_)===!0&&(g[d]=_.reverse())}let v=ui.triangulateShape(p,g);for(let d=0,m=g.length;d<m;d++){let _=g[d];p=p.concat(_)}for(let d=0,m=p.length;d<m;d++){let _=p[d];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let d=0,m=v.length;d<m;d++){let _=v[d],y=_[0]+u,M=_[1]+u,w=_[2]+u;n.push(y,M,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Bp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Bp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ei=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,f=new L,p=[],g=[],v=[],d=[];for(let m=0;m<=n;m++){let _=[],y=m/n,M=o+y*a,w=t*Math.cos(M),b=Math.sqrt(t*t-w*w),x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let R=S/e,A=s+R*r;u.x=-b*Math.cos(A),u.y=w,u.z=b*Math.sin(A),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),d.push(R+x,1-y),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let y=h[m][_+1],M=h[m][_],w=h[m+1][_],b=h[m+1][_+1];(m!==0||o>0)&&p.push(y,M,b),(m!==n-1||l<Math.PI)&&p.push(M,w,b)}this.setIndex(p),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(v,3)),this.setAttribute("uv",new kt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var kn=class i extends xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new L,p=new L,g=new L;for(let v=0;v<=n;v++){let d=o+v/n*a;for(let m=0;m<=s;m++){let _=m/s*r;p.x=(t+e*Math.cos(d))*Math.cos(_),p.y=(t+e*Math.cos(d))*Math.sin(_),p.z=e*Math.sin(d),c.push(p.x,p.y,p.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),g.subVectors(p,f).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let d=1;d<=s;d++){let m=(s+1)*v+d-1,_=(s+1)*(v-1)+d-1,y=(s+1)*(v-1)+d,M=(s+1)*v+d;l.push(m,_,M),l.push(_,y,M)}this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ur=class i extends xe{constructor(t=new lr(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new tt,h=new L,u=[],f=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(p,2));function v(){for(let y=0;y<e;y++)d(y);d(r===!1?e:0),_(),m()}function d(y){h=t.getPointAt(y/e,h);let M=o.normals[y],w=o.binormals[y];for(let b=0;b<=s;b++){let x=b/s*Math.PI*2,S=Math.sin(x),R=-Math.cos(x);l.x=R*M.x+S*w.x,l.y=R*M.y+S*w.y,l.z=R*M.z+S*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){let w=(s+1)*(y-1)+(M-1),b=(s+1)*y+(M-1),x=(s+1)*y+M,S=(s+1)*(y-1)+M;g.push(w,b,S),g.push(b,x,S)}}function _(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)c.x=y/e,c.y=M/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ya[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function bs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(b0(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(b0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=bs(i[e]);for(let s in n)t[s]=n[s]}return t}function b0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var mf={clone:bs,merge:xn},Hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hp,this.fragmentShader=Gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=kp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ja=class extends ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ka=class extends ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=K0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$a=class extends ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Js(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ma(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var qi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ja=class extends qi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uh:r=t,a=2*e-n;break;case fh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uh:o=t,l=2*n-e;break;case fh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),v=g*g,d=v*g,m=-f*d+2*f*v-f*g,_=(1+f)*d+(-1.5-2*f)*v+(-.5+f)*g+1,y=(-1-p)*d+(1.5+p)*v+.5*g,M=p*d-p*v;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+_*o[c+w]+y*o[l+w]+M*o[u+w];return r}},Qa=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},tl=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},el=class extends qi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),v=1-g;for(let d=0;d!==a;++d)r[d]=o[c+d]*v+o[l+d]*g;return r}let f=a*2,p=t-1;for(let g=0;g!==a;++g){let v=o[c+g],d=o[l+g],m=p*f+g*2,_=u[m],y=u[m+1],M=t*f+g*2,w=h[M],b=h[M+1],x=Wp(n,e,_,w,s);r[g]=gf(x,v,y,b,d)}return r}};function gf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Vp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Wp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=gf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Vp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Js(e,this.TimeBufferType),this.values=Js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Js(t.times,Array),values:Js(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ma(t.settings)&&(n.settings={inTangents:Js(t.settings.inTangents,Array),outTangents:Js(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new el(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Yr:e=this.InterpolantFactoryMethodDiscrete;break;case Fa:e=this.InterpolantFactoryMethodLinear;break;case Ea:e=this.InterpolantFactoryMethodSmooth;break;case ch:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ht("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return Ea;case this.InterpolantFactoryMethodBezier:return ch}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ma(this.settings)&&(w0(this.settings.inTangents,t),w0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ma(this.settings)&&(E0(this.settings.inTangents,t),E0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Wt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Gd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ea,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function w0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function E0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Fa;var Yi=class extends Nn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Yr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};nl.prototype.ValueTypeName="color";var il=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="number";var sl=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Mn.slerpFlat(r,0,o,c-a,o,c,l);return r}},xo=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}};xo.prototype.ValueTypeName="quaternion";xo.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Nn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Yr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};rl.prototype.ValueTypeName="vector";var ol=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xf=new ol,al=class{constructor(t){this.manager=t!==void 0?t:xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sa=new L,ba=new Mn,li=new L,vo=class extends jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sa,ba,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,ba,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Sa,ba,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,ba,li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Wi=new L,T0=new tt,A0=new tt,je=class extends vo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(Dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,T0,A0),e.subVectors(A0,T0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var fr=class extends vo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ni=class extends xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ks=-90,$s=1,dr=class extends jn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(Ks,$s,t,e);s.layers=this.layers,this.add(s);let r=new je(Ks,$s,t,e);r.layers=this.layers,this.add(r);let o=new je(Ks,$s,t,e);o.layers=this.layers,this.add(o);let a=new je(Ks,$s,t,e);a.layers=this.layers,this.add(a);let l=new je(Ks,$s,t,e);l.layers=this.layers,this.add(l);let c=new je(Ks,$s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ll=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Yh="\\[\\]\\.:\\/",Xp=new RegExp("["+Yh+"]","g"),Zh="[^"+Yh+"]",qp="[^"+Yh.replace("\\.","")+"]",Yp=/((?:WC+[\/:])*)/.source.replace("WC",Zh),Zp=/(WCOD+)?/.source.replace("WCOD",qp),Jp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),Kp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),$p=new RegExp("^"+Yp+Zp+Jp+Kp+"$"),jp=["material","materials","bones","map"],wa=["__proto__","constructor","prototype"],gh=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xp,"")}static parseTrackName(t){let e=$p.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(wa.includes(n)||wa.includes(e.objectIndex)||wa.includes(s)||wa.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=gh;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F_=new Float32Array(1);var xh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Jh(i,t,e,n){let s=Qp(n);switch(e){case Fh:return i*t;case ml:return i*t/s.components*s.byteLength;case gl:return i*t/s.components*s.byteLength;case Ki:return i*t*2/s.components*s.byteLength;case xl:return i*t*2/s.components*s.byteLength;case Oh:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case vl:return i*t*4/s.components*s.byteLength;case bo:case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Eo:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:case Sl:return Math.max(i,16)*Math.max(t,8)/4;case _l:case Ml:return Math.max(i,8)*Math.max(t,8)/2;case bl:case wl:case Tl:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case El:case Ao:case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vl:case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ql:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ro:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qp(i){switch(i){case Dn:case Lh:return{byteLength:1,components:1};case vr:case Nh:case hn:return{byteLength:2,components:1};case dl:case pl:return{byteLength:2,components:4};case Un:case fl:case gn:return{byteLength:4,components:1};case Dh:case Uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Bf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function am(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let p=0;for(let g=1;g<f.length;g++){let v=f[p],d=f[g];d.start<=v.start+v.count+1?v.count=Math.max(v.count,d.start+d.count-v.start):(++p,f[p]=d)}f.length=p+1;for(let g=0,v=f.length;g<v;g++){let d=f[g];i.bufferSubData(h,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ym=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Mm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Sm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Im=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Lm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Om="gl_FragColor = linearToOutputTexel( gl_FragColor );",zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Km=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Qm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,rg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,og=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ag=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,xg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,qg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,$g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,e1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,n1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,o1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,p1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,m1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,g1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,y1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,M1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,S1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,w1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,T1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,R1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,C1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,P1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,L1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,F1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,O1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,z1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,B1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,k1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ee={alphahash_fragment:lm,alphahash_pars_fragment:cm,alphamap_fragment:hm,alphamap_pars_fragment:um,alphatest_fragment:fm,alphatest_pars_fragment:dm,aomap_fragment:pm,aomap_pars_fragment:mm,batching_pars_vertex:gm,batching_vertex:xm,begin_vertex:vm,beginnormal_vertex:_m,bsdfs:ym,iridescence_fragment:Mm,bumpmap_pars_fragment:Sm,clipping_planes_fragment:bm,clipping_planes_pars_fragment:wm,clipping_planes_pars_vertex:Em,clipping_planes_vertex:Tm,color_fragment:Am,color_pars_fragment:Rm,color_pars_vertex:Cm,color_vertex:Pm,common:Im,defaultnormal_vertex:Lm,displacementmap_pars_vertex:Nm,displacementmap_vertex:Dm,emissivemap_fragment:Um,emissivemap_pars_fragment:Fm,colorspace_fragment:Om,colorspace_pars_fragment:zm,envmap_fragment:Bm,envmap_common_pars_fragment:km,envmap_pars_fragment:Hm,envmap_pars_vertex:Gm,envmap_physical_pars_fragment:Qm,envmap_vertex:Vm,fog_vertex:Wm,fog_pars_vertex:Xm,fog_fragment:qm,fog_pars_fragment:Ym,gradientmap_pars_fragment:Zm,lightmap_pars_fragment:Jm,lights_lambert_fragment:Km,lights_lambert_pars_fragment:$m,lights_pars_begin:jm,lights_toon_fragment:tg,lights_toon_pars_fragment:eg,lights_phong_fragment:ng,lights_phong_pars_fragment:ig,lights_physical_fragment:sg,lights_physical_pars_fragment:rg,lights_fragment_begin:og,lights_fragment_maps:ag,lights_fragment_end:lg,lightprobes_pars_fragment:cg,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:dg,map_fragment:pg,map_pars_fragment:mg,map_particle_fragment:gg,map_particle_pars_fragment:xg,metalnessmap_fragment:vg,metalnessmap_pars_fragment:_g,morphinstance_vertex:yg,morphcolor_vertex:Mg,morphnormal_vertex:Sg,morphtarget_pars_vertex:bg,morphtarget_vertex:wg,normal_fragment_begin:Eg,normal_fragment_maps:Tg,normal_pars_fragment:Ag,normal_pars_vertex:Rg,normal_vertex:Cg,normalmap_pars_fragment:Pg,clearcoat_normal_fragment_begin:Ig,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Ng,iridescence_pars_fragment:Dg,opaque_fragment:Ug,packing:Fg,premultiplied_alpha_fragment:Og,project_vertex:zg,dithering_fragment:Bg,dithering_pars_fragment:kg,roughnessmap_fragment:Hg,roughnessmap_pars_fragment:Gg,shadowmap_pars_fragment:Vg,shadowmap_pars_vertex:Wg,shadowmap_vertex:Xg,shadowmask_pars_fragment:qg,skinbase_vertex:Yg,skinning_pars_vertex:Zg,skinning_vertex:Jg,skinnormal_vertex:Kg,specularmap_fragment:$g,specularmap_pars_fragment:jg,tonemapping_fragment:Qg,tonemapping_pars_fragment:t1,transmission_fragment:e1,transmission_pars_fragment:n1,uv_pars_fragment:i1,uv_pars_vertex:s1,uv_vertex:r1,worldpos_vertex:o1,background_vert:a1,background_frag:l1,backgroundCube_vert:c1,backgroundCube_frag:h1,cube_vert:u1,cube_frag:f1,depth_vert:d1,depth_frag:p1,distance_vert:m1,distance_frag:g1,equirect_vert:x1,equirect_frag:v1,linedashed_vert:_1,linedashed_frag:y1,meshbasic_vert:M1,meshbasic_frag:S1,meshlambert_vert:b1,meshlambert_frag:w1,meshmatcap_vert:E1,meshmatcap_frag:T1,meshnormal_vert:A1,meshnormal_frag:R1,meshphong_vert:C1,meshphong_frag:P1,meshphysical_vert:I1,meshphysical_frag:L1,meshtoon_vert:N1,meshtoon_frag:D1,points_vert:U1,points_frag:F1,shadow_vert:O1,shadow_frag:z1,sprite_vert:B1,sprite_frag:k1},Io=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new so(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Cn(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Di});r.uniforms.tEquirect.value=e;let o=new jt(s,r),a=e.minFilter;return e.minFilter===Fi&&(e.minFilter=yn),new dr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},jl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new dr(1,10,null),this._boxMesh=new jt(new Cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ui||t.mapping===Ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ql(i,t,e){return new Io(i,{minFilter:Fi,generateMipmaps:t,type:hn,colorSpace:Zr,depthBuffer:e})}function Mr(i,t,e){return new ye({name:i,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:en,blending:Di,depthTest:!1,depthWrite:!1})}function vf(i){return Mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _f(i){return Mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var H1=256,yf=256,G1=512,jh=class{constructor(t){this._cubeMapGenerator=new jl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Jl(6/r),16),H1),a=Math.min(2*o,yf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ql(o,!1,!1),n.texture.minFilter=yn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=V1());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ui||t.mapping===Ji?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Jl(s),yf),G1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ql(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function V1(){return Mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var yt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},yi={basic:{uniforms:xn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:xn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:xn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:xn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:xn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:xn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:xn([yt.points,yt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:xn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:xn([yt.common,yt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:xn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:xn([yt.sprite,yt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:xn([yt.common,yt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:xn([yt.lights,yt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};yi.physical={uniforms:xn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Kl={r:0,b:0,g:0},W1=new Tt,kf=new Jt;kf.set(-1,0,0,0,1,0,0,0,1);function X1(i,t,e,n,s,r){let o=new Lt(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,p=new WeakMap,g=null;function v(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Ui||x===Ji||x===Mo||x===So)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=d(w):b=t.get(b)}return b}function d(w){let b=w.background,x=p.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(w,x));let S=w.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new jh(i)),x.renderTarget=g.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(w){let b=!1,x=v(w);x===null?y(o,a):x&&x.isColor&&(y(x,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(w,b){let x=v(b);x&&x.isCubeTexture?(c===void 0&&(c=new jt(new Cn(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:bs(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(W1.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kf),c.material.toneMapped=ue.getTransfer(x.colorSpace)!==_e,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new jt(new Ln(2,2),new ye({name:"BackgroundMaterial",uniforms:bs(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ue.getTransfer(x.colorSpace)!==_e,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function y(w,b){w.getRGB(Kl,qh(i)),e.buffers.color.setClear(Kl.r,Kl.g,Kl.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),a=b,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,y(o,a)},render:m,addToRenderList:_,dispose:M}}function q1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(P,N,I,O,z){let k=!1,B=u(P,O,I,N);r!==B&&(r=B,c(r.object)),k=p(P,O,I,z),k&&g(P,O,I,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(P,N,I,O),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,N,I,O){let z=O.wireframe===!0,k=n[N.id];k===void 0&&(k={},n[N.id]=k);let B=P.isInstancedMesh===!0?P.id:0,q=k[B];q===void 0&&(q={},k[B]=q);let X=q[I.id];X===void 0&&(X={},q[I.id]=X);let j=X[z];return j===void 0&&(j=f(l()),X[z]=j),j}function f(P){let N=[],I=[],O=[];for(let z=0;z<e;z++)N[z]=0,I[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:O,object:P,attributes:{},index:null}}function p(P,N,I,O){let z=r.attributes,k=N.attributes,B=0,q=I.getAttributes();for(let X in q)if(q[X].location>=0){let ht=z[X],bt=k[X];if(bt===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(bt=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(bt=P.instanceColor)),ht===void 0||ht.attribute!==bt||bt&&ht.data!==bt.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function g(P,N,I,O){let z={},k=N.attributes,B=0,q=I.getAttributes();for(let X in q)if(q[X].location>=0){let ht=k[X];ht===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ht=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ht=P.instanceColor));let bt={};bt.attribute=ht,ht&&ht.data&&(bt.data=ht.data),z[X]=bt,B++}r.attributes=z,r.attributesNum=B,r.index=O}function v(){let P=r.newAttributes;for(let N=0,I=P.length;N<I;N++)P[N]=0}function d(P){m(P,0)}function m(P,N){let I=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;I[P]=1,O[P]===0&&(i.enableVertexAttribArray(P),O[P]=1),z[P]!==N&&(i.vertexAttribDivisor(P,N),z[P]=N)}function _(){let P=r.newAttributes,N=r.enabledAttributes;for(let I=0,O=N.length;I<O;I++)N[I]!==P[I]&&(i.disableVertexAttribArray(I),N[I]=0)}function y(P,N,I,O,z,k,B){B===!0?i.vertexAttribIPointer(P,N,I,z,k):i.vertexAttribPointer(P,N,I,O,z,k)}function M(P,N,I,O){v();let z=O.attributes,k=I.getAttributes(),B=N.defaultAttributeValues;for(let q in k){let X=k[q];if(X.location>=0){let j=z[q];if(j===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){let ht=j.normalized,bt=j.itemSize,Kt=t.get(j);if(Kt===void 0)continue;let Z=Kt.buffer,gt=Kt.type,Et=Kt.bytesPerElement,zt=gt===i.INT||gt===i.UNSIGNED_INT||j.gpuType===fl;if(j.isInterleavedBufferAttribute){let xt=j.data,Bt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Re=j.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Gt=0;Gt<X.locationSize;Gt++)m(X.location+Gt,xt.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Gt=0;Gt<X.locationSize;Gt++)d(X.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Gt=0;Gt<X.locationSize;Gt++)y(X.location+Gt,bt/X.locationSize,gt,ht,Bt*Et,(Re+bt/X.locationSize*Gt)*Et,zt)}else{if(j.isInstancedBufferAttribute){for(let xt=0;xt<X.locationSize;xt++)m(X.location+xt,j.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let xt=0;xt<X.locationSize;xt++)d(X.location+xt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let xt=0;xt<X.locationSize;xt++)y(X.location+xt,bt/X.locationSize,gt,ht,bt*Et,bt/X.locationSize*xt*Et,zt)}}else if(B!==void 0){let ht=B[q];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(X.location,ht);break;case 3:i.vertexAttrib3fv(X.location,ht);break;case 4:i.vertexAttrib4fv(X.location,ht);break;default:i.vertexAttrib1fv(X.location,ht)}}}}_()}function w(){R();for(let P in n){let N=n[P];for(let I in N){let O=N[I];for(let z in O){let k=O[z];for(let B in k)h(k[B].object),delete k[B];delete O[z]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let N=n[P.id];for(let I in N){let O=N[I];for(let z in O){let k=O[z];for(let B in k)h(k[B].object),delete k[B];delete O[z]}}delete n[P.id]}function x(P){for(let N in n){let I=n[N];for(let O in I){let z=I[O];if(z[P.id]===void 0)continue;let k=z[P.id];for(let B in k)h(k[B].object),delete k[B];delete z[P.id]}}}function S(P){for(let N in n){let I=n[N],O=P.isInstancedMesh===!0?P.id:0,z=I[O];if(z!==void 0){for(let k in z){let B=z[k];for(let q in B)h(B[q].object),delete B[q];delete z[k]}delete I[O],Object.keys(I).length===0&&delete n[N]}}}function R(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:d,disableUnusedAttributes:_}}function Y1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Z1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Hn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Dn&&x!==gn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:w,samples:b}}function J1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Rn,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,v=u.clipIntersection,d=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let _=r?0:n,y=_*4,M=m.clippingState||null;l.value=M,M=h(g,f,y,p);for(let w=0;w!==y;++w)M[w]=e[w];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){let v=u!==null?u.length:0,d=null;if(v!==0){if(d=l.value,g!==!0||d===null){let m=p+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(d===null||d.length<m)&&(d=new Float32Array(m));for(let y=0,M=p;y!==v;++y,M+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(d,M),d[M+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}var Mf=256,K1=3,$1=20,Hf=256,Gf=16,j1=3,Q1=new L,tx=new Lt,tc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Q1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(tx));let d=new dr(n,s,h);return d.position.copy(a),d.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mf,Jl(t))}_fromTexture(t,e){t.mapping===Ui||t.mapping===Ji?this._setSize(t.image.length===0?Mf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ql(t,!1,!1),n=Math.log2(t)-K1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ql(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ex(),this._integrationMaterial=nx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-j1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Hf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ix());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ex(){return Mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function nx(){return Mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ix(){return Mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function sx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Mo||p===So)if(t.has(f)){let g=t.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new Io(g.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,g=p===Mo||p===So,v=p===Ui||p===Ji;if(g||v){let d=e.get(f),m=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new tc(i)),d=g?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let _=f.image;return g&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new tc(i)),d=g?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function a(f,p){return p===Mo?f.mapping=Ui:p===So&&(f.mapping=Ji),f}function l(f){let p=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&p++;return p===g}function c(f){let p=f.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function rx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&hi("WebGLRenderer: "+n+" extension not supported."),s}}}function ox(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let d in v)t.update(v[d],i.ARRAY_BUFFER)}function u(g){let v=g.index,d=g.attributes.position,m=0;if(d===void 0)return;let _=v!==null?v.count:d.count-1,y=d.count>=65535?ir:Xi,M=new y(Math.ceil(_/3)*6,1),w=M.array;if(v!==null){let x=v.array;m=v.version;for(let S=0,R=0;S<_;S+=3){let A=x[S+0],P=x[S+1],N=x[S+2];w[R++]=A,w[R++]=P,w[R++]=P,w[R++]=N,w[R++]=N,w[R++]=A}}else{m=d.version;for(let x=0,S=0;x<_;x+=3){let R=x+0,A=x+1,P=x+2;w[S++]=R,w[S++]=A,w[S++]=A,w[S++]=P,w[S++]=P,w[S++]=R}}M.version=m;let b=r.get(g);b&&t.remove(b),r.set(g,M)}function f(g){let v=r.get(g);if(v){let d=g.index;d!==null&&v.version<d.version&&u(g)}else u(g);return r.get(g)}function p(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function ax(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*o,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let v=0;for(let d=0;d<p;d++)v+=f[d];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function lx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Wt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cx(i,t,e){let n=new WeakMap,s=new Zt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let R=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let M=a.attributes.position.count*y,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*w*4*u),x=new jr(b,M,w,u);x.type=gn,x.needsUpdate=!0;let S=y*4;for(let A=0;A<u;A++){let P=d[A],N=m[A],I=_[A],O=M*w*4*A;for(let z=0;z<P.count;z++){let k=z*S;p===!0&&(s.fromBufferAttribute(P,z),b[O+k+0]=s.x,b[O+k+1]=s.y,b[O+k+2]=s.z,b[O+k+3]=0),g===!0&&(s.fromBufferAttribute(N,z),b[O+k+4]=s.x,b[O+k+5]=s.y,b[O+k+6]=s.z,b[O+k+7]=0),v===!0&&(s.fromBufferAttribute(I,z),b[O+k+8]=s.x,b[O+k+9]=s.y,b[O+k+10]=s.z,b[O+k+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new tt(M,w)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function hx(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var ux={[bh]:"LINEAR_TONE_MAPPING",[wh]:"REINHARD_TONE_MAPPING",[Eh]:"CINEON_TONE_MAPPING",[Th]:"ACES_FILMIC_TONE_MAPPING",[Rh]:"AGX_TONE_MAPPING",[Ch]:"NEUTRAL_TONE_MAPPING",[Ah]:"CUSTOM_TONE_MAPPING"};function fx(i,t,e,n,s,r){let o=new Qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new xe;h.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new kt([0,2,0,0,2,0],2));let u=new Ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new jt(h,u),p=new fr(-1,1,1,-1,0,1),g=null,v=null,d=!1,m,_=null,y=[],M=!1,w=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),l!==null&&l.setSize(b,x);for(let S=0;S<y.length;S++){let R=y[S];R.setSize&&R.setSize(b,x)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;let x=o.width,S=o.height;y.length>0&&a===null&&(a=new Qe(x,S,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new Qe(x,S,{type:hn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&y.some(A=>A.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new ti(x,S),r===!0&&(c.format=vi,c.type=Ms)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let A=0;A<y.length;A++){let P=y[A];P.setSize&&P.setSize(x,S),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,x){if(d||b.toneMapping===xi&&y.length===0)return!1;if(_=x,x!==null){let S=x.width,R=x.height;(o.width!==S||o.height!==R)&&this.setSize(S,R)}return M===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=xi,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=m,d=!0;let x=performance.now(),S=(x-w)/1e3;w=x;let R=o,A=a;for(let P=0;P<y.length;P++){let N=y[P];N.enabled!==!1&&(N.render(b,A,R,S),N.needsSwap!==!1&&(R=A,A=A===a?l:a))}if(g!==b.outputColorSpace||v!==b.toneMapping){g=b.outputColorSpace,v=b.toneMapping,u.defines={},ue.getTransfer(g)===_e&&(u.defines.SRGB_TRANSFER="");let P=ux[v];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(_),b.render(f,p),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Vf=new Sn,Wf=new ti(1,1),Xf=new ro(1),qf=new jr,Yf=new ka,Zf=new so,Sf=[],bf=[],wf=new Float32Array(16),Ef=new Float32Array(9),Tf=new Float32Array(4);function Sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Sf[s];if(r===void 0&&(r=new Float32Array(s),Sf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nc(i,t){let e=bf[t];e===void 0&&(e=new Int32Array(t),bf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function xx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Tf.set(n),i.uniformMatrix2fv(this.addr,!1,Tf),sn(e,n)}}function vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Ef.set(n),i.uniformMatrix3fv(this.addr,!1,Ef),sn(e,n)}}function _x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;wf.set(n),i.uniformMatrix4fv(this.addr,!1,wf),sn(e,n)}}function yx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function wx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function ic(i){return i.version===0&&(i.compareFunction=Hh,i.needsUpdate=!0),i}function Rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ic(Wf):r=Vf,e.setTexture2D(t||r,s)}function Cx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yf,s)}function Px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ic(Xf):r=Zf,e.setTextureCube(t||r,s)}function Ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qf,s)}function Lx(i){switch(i){case 5126:return dx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return vx;case 35676:return _x;case 5124:case 35670:return yx;case 35667:case 35671:return Mx;case 35668:case 35672:return Sx;case 35669:case 35673:return bx;case 5125:return wx;case 36294:return Ex;case 36295:return Tx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Ix}}function Nx(i,t){i.uniform1fv(this.addr,t)}function Dx(i,t){let e=Sr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ux(i,t){let e=Sr(t,this.size,3);i.uniform3fv(this.addr,e)}function Fx(i,t){let e=Sr(t,this.size,4);i.uniform4fv(this.addr,e)}function Ox(i,t){let e=Sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zx(i,t){let e=Sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bx(i,t){let e=Sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function kx(i,t){i.uniform1iv(this.addr,t)}function Hx(i,t){i.uniform2iv(this.addr,t)}function Gx(i,t){i.uniform3iv(this.addr,t)}function Vx(i,t){i.uniform4iv(this.addr,t)}function Wx(i,t){i.uniform1uiv(this.addr,t)}function Xx(i,t){i.uniform2uiv(this.addr,t)}function qx(i,t){i.uniform3uiv(this.addr,t)}function Yx(i,t){i.uniform4uiv(this.addr,t)}function Zx(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ic(Wf):o=Vf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Jx(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Yf,r[o])}function Kx(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ic(Xf):o=Zf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function $x(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qf,r[o])}function jx(i){switch(i){case 5126:return Nx;case 35664:return Dx;case 35665:return Ux;case 35666:return Fx;case 35674:return Ox;case 35675:return zx;case 35676:return Bx;case 5124:case 35670:return kx;case 35667:case 35671:return Hx;case 35668:case 35672:return Gx;case 35669:case 35673:return Vx;case 5125:return Wx;case 36294:return Xx;case 36295:return qx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Jx;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return $x}}var Qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lx(e.type)}},tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jx(e.type)}},eu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Kh=/(\w+)(\])?(\[|\.)?/g;function Af(i,t){i.seq.push(t),i.map[t.id]=t}function Qx(i,t,e){let n=i.name,s=n.length;for(Kh.lastIndex=0;;){let r=Kh.exec(n),o=Kh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Af(e,c===void 0?new Qh(a,i,t):new tu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new eu(a),Af(e,u)),e=u}}}var yr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Qx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Rf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var tv=37297,ev=0;function nv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Cf=new Jt;function iv(i){ue._getMatrix(Cf,ue.workingColorSpace,i);let t=`mat3( ${Cf.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Jr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+nv(i.getShaderSource(t),a)}else return r}function sv(i,t){let e=iv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rv={[bh]:"Linear",[wh]:"Reinhard",[Eh]:"Cineon",[Th]:"ACESFilmic",[Rh]:"AgX",[Ch]:"Neutral",[Ah]:"Custom"};function ov(i,t){let e=rv[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $l=new L;function av(){ue.getLuminanceCoefficients($l);let i=$l.x.toFixed(4),t=$l.y.toFixed(4),e=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function cv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Po(i){return i!==""}function If(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(i){return i.replace(uv,fv)}function fv(i,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nu(e)}var dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nf(i){return i.replace(dv,pv)}function pv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Df(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var mv={[_o]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function gv(i){return mv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xv={[Ji]:"ENVMAP_MODE_REFRACTION"};function vv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _v={[Sh]:"ENVMAP_BLENDING_MULTIPLY",[q0]:"ENVMAP_BLENDING_MIX",[Y0]:"ENVMAP_BLENDING_ADD"};function yv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_v[i.combine]||"ENVMAP_BLENDING_NONE"}function Mv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=gv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=vv(e),u=yv(e),f=lv(e),p=cv(r),g=s.createProgram(),v,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Po).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Po).join(`
`),d.length>0&&(d+=`
`)):(v=[Df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),d=[Df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?ee.tonemapping_pars_fragment:"",e.toneMapping!==xi?ov("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,sv("linearToOutputTexel",e.outputColorSpace),av(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Po).join(`
`)),o=nu(o),o=If(o,e),o=Lf(o,e),a=nu(a),a=If(a,e),a=Lf(a,e),o=Nf(o),a=Nf(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",e.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=m+v+o,y=m+d+a,M=Rf(s,s.VERTEX_SHADER,_),w=Rf(s,s.FRAGMENT_SHADER,y);s.attachShader(g,M),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(w)||"",O=P.trim(),z=N.trim(),k=I.trim(),B=!0,q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,w);else{let X=Pf(s,M,"vertex"),j=Pf(s,w,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+X+`
`+j)}else O!==""?Ht("WebGLProgram: Program Info Log:",O):(z===""||k==="")&&(q=!1);q&&(A.diagnostics={runnable:B,programLog:O,vertexShader:{log:z,prefix:v},fragmentShader:{log:k,prefix:d}})}s.deleteShader(M),s.deleteShader(w),x=new yr(s,g),S=hv(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,tv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ev++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}var Sv=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new su(t),e.set(t,n)),n}},su=class{constructor(t){this.id=Sv++,this.code=t,this.usedTimes=0}};function bv(i){return i===Ki||i===Ao||i===Ro}function wv(i,t,e,n,s,r){let o=new Qr,a=new iu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,R,A,P,N){let I=A.fog,O=P.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||z,k),q=f[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Ht("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ht=j!==void 0?j.length:0,bt=0;O.morphAttributes.position!==void 0&&(bt=1),O.morphAttributes.normal!==void 0&&(bt=2),O.morphAttributes.color!==void 0&&(bt=3);let Kt,Z,gt,Et;if(q){let _t=yi[q];Kt=_t.vertexShader,Z=_t.fragmentShader}else{Kt=x.vertexShader,Z=x.fragmentShader;let _t=a.getVertexShaderStage(x),te=a.getFragmentShaderStage(x);a.update(x,_t,te),gt=_t.id,Et=te.id}let zt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Bt=P.isInstancedMesh===!0,Re=P.isBatchedMesh===!0,Gt=!!x.map,se=!!x.matcap,de=!!B,Q=de&&B.isPMREMTexture===!0,lt=!!x.aoMap,rt=!!x.lightMap,wt=!!x.bumpMap&&x.wireframe===!1,pt=!!x.normalMap,$t=!!x.displacementMap,Dt=!!x.emissiveMap,oe=!!x.metalnessMap,ce=!!x.roughnessMap,ge=x.anisotropy>0,F=x.clearcoat>0,Xe=x.diffuseRoughness>0,ae=x.dispersion>0,Se=x.retroreflectivity>0,ot=x.iridescence>0,ze=x.sheen>0,Vt=x.transmission>0,Yt=ge&&!!x.anisotropyMap,C=F&&!!x.clearcoatMap,E=F&&!!x.clearcoatNormalMap,H=F&&!!x.clearcoatRoughnessMap,et=Xe&&!!x.diffuseRoughnessMap,$=ot&&!!x.iridescenceMap,at=ot&&!!x.iridescenceThicknessMap,ut=ze&&!!x.sheenColorMap,J=ze&&!!x.sheenRoughnessMap,K=!!x.specularMap,ct=!!x.specularColorMap,Rt=!!x.specularIntensityMap,D=Vt&&!!x.transmissionMap,Y=Vt&&!!x.thicknessMap,nt=!!x.gradientMap,st=!!x.alphaMap,mt=x.alphaTest>0,vt=!!x.alphaHash,Xt=!!x.extensions,it=xi;x.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(it=i.toneMapping);let Qt=Q?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Nt={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:Kt,fragmentShader:Z,defines:x.defines,customVertexShaderID:gt,customFragmentShaderID:Et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Re,batchingColor:Re&&P._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&P.instanceColor!==null,instancingMorph:Bt&&P.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Gt,matcap:se,envMap:de,envMapMode:de&&B.mapping,envMapPMREM:Q,envMapMaxLod:Q?Qt.length-1:null,envMapSize:Q?Qt[0].width:null,aoMap:lt,lightMap:rt,bumpMap:wt,normalMap:pt,displacementMap:$t,emissiveMap:Dt,normalMapObjectSpace:pt&&x.normalMapType===$0,normalMapTangentSpace:pt&&x.normalMapType===zh,packedNormalMap:pt&&x.normalMapType===zh&&bv(x.normalMap.format),metalnessMap:oe,roughnessMap:ce,anisotropy:ge,anisotropyMap:Yt,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:Xe,diffuseRoughnessMap:et,dispersion:ae,retroreflection:Se,iridescence:ot,iridescenceMap:$,iridescenceThicknessMap:at,sheen:ze,sheenColorMap:ut,sheenRoughnessMap:J,specularMap:K,specularColorMap:ct,specularIntensityMap:Rt,transmission:Vt,transmissionMap:D,thicknessMap:Y,gradientMap:nt,opaque:x.transparent===!1&&x.blending===mr&&x.alphaToCoverage===!1,alphaMap:st,alphaTest:mt,alphaHash:vt,combine:x.combine,mapUv:Gt&&p(x.map.channel),aoMapUv:lt&&p(x.aoMap.channel),lightMapUv:rt&&p(x.lightMap.channel),bumpMapUv:wt&&p(x.bumpMap.channel),normalMapUv:pt&&p(x.normalMap.channel),displacementMapUv:$t&&p(x.displacementMap.channel),emissiveMapUv:Dt&&p(x.emissiveMap.channel),metalnessMapUv:oe&&p(x.metalnessMap.channel),roughnessMapUv:ce&&p(x.roughnessMap.channel),anisotropyMapUv:Yt&&p(x.anisotropyMap.channel),clearcoatMapUv:C&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:$&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:at&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(x.sheenRoughnessMap.channel),specularMapUv:K&&p(x.specularMap.channel),specularColorMapUv:ct&&p(x.specularColorMap.channel),specularIntensityMapUv:Rt&&p(x.specularIntensityMap.channel),transmissionMapUv:D&&p(x.transmissionMap.channel),thicknessMapUv:Y&&p(x.thicknessMap.channel),alphaMapUv:st&&p(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(pt||ge),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(Gt||st),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&pt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:bt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Gt&&x.map.isVideoTexture===!0&&ue.getTransfer(x.map.colorSpace)===_e,decodeVideoTextureEmissive:Dt&&x.emissiveMap.isVideoTexture===!0&&ue.getTransfer(x.emissiveMap.colorSpace)===_e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ke,flipSided:x.side===en,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&x.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)S.push(R),S.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(d(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function d(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let S=f[x.type],R;if(S){let A=yi[S];R=mf.clone(A.uniforms)}else R=x.uniforms;return R}function y(x,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new Mv(i,S,x,s),c.push(R),h.set(S,R)),R}function M(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:b}}function Ev(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Tv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Uf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ff(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,g,v,d,m){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:p,material:g,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:d,group:m},i[t]=_):(_.id=f.id,_.object=f,_.geometry=p,_.material=g,_.materialVariant=o(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=d,_.group=m),t++,_}function l(f,p,g,v,d,m,_){_.reversedDepth===!0&&(d=-d);let y=a(f,p,g,v,d,m);g.transmission>0?n.push(y):g.transparent===!0?s.push(y):e.push(y)}function c(f,p,g,v,d,m){let _=a(f,p,g,v,d,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,p){e.length>1&&e.sort(f||Tv),n.length>1&&n.sort(p||Uf),s.length>1&&s.sort(p||Uf)}function u(){for(let f=t,p=i.length;f<p;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Av(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ff,i.set(n,[o])):s>=r.length?(o=new Ff,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Rv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Lt};break;case"SpotLight":e={position:new L,direction:new L,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Cv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Pv=0;function Iv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Lv(i){let t=new Rv,e=Cv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new Tt,o=new Tt;function a(c){let h=0,u=0,f=0,p=0,g=0,v=0,d=0,m=0,_=0,y=0,M=0,w=0,b=0,x=0,S=0,R=0;c.sort(Iv);for(let P=0,N=c.length;P<N;P++){let I=c[P],O=I.color,z=I.intensity,k=I.distance,B=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ki?B=I.shadow.map.texture:B=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*z,u+=O.g*z,f+=O.b*z;else if(I.isSunLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=j,n.sunShadowMap[g]=B;let ht=X.getViewportCount();for(let bt=0;bt<ht;bt++)n.sunShadowMatrix[v+bt]=X.getMatrix(bt),n.sunShadowCascade[v+bt]=X._cascadeData[bt];v+=ht,g++}n.sun[p]=q,p++}else if(I.isDirectionalLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.directionalShadow[d]=j,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=I.shadow.matrix,w++}n.directional[d]=q,d++}else if(I.isSpotLight){let q=t.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(O).multiplyScalar(z),q.distance=k,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[_]=q;let X=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,X.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[_]=X.matrix,I.castShadow){let j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=B,x++}_++}else if(I.isRectAreaLight){let q=t.get(I);q.color.copy(O).multiplyScalar(z),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=q,y++}else if(I.isPointLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let X=I.shadow,j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=I.shadow.matrix,b++}n.point[m]=q,m++}else if(I.isHemisphereLight){let q=t.get(I);q.skyColor.copy(I.color).multiplyScalar(z),q.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[M]=q,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.sunLength!==p||A.directionalLength!==d||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==y||A.hemiLength!==M||A.numSunShadows!==g||A.numDirectionalShadows!==w||A.numPointShadows!==b||A.numSpotShadows!==x||A.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=d,n.spot.length=_,n.rectArea.length=y,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,A.sunLength=p,A.directionalLength=d,A.pointLength=m,A.spotLength=_,A.rectAreaLength=y,A.hemiLength=M,A.numSunShadows=g,A.numDirectionalShadows=w,A.numPointShadows=b,A.numSpotShadows=x,A.numSpotMaps=S,n.version=Pv++)}function l(c,h){let u=0,f=0,p=0,g=0,v=0,d=0,m=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),f++}else if(M.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let w=n.hemi[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),d++}}}return{setup:a,setupView:l,state:n}}function Of(i){let t=new Lv(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Nv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Of(i),t.set(s,[a])):r>=o.length?(a=new Of(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Fv=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Ov=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],zf=new Tt,Co=new L,$h=new L;function zv(i,t,e){let n=new xs,s=new tt,r=new tt,o=new Zt,a=new Ka,l=new $a,c={},h=e.maxTextureSize,u={[gi]:en,[en]:gi,[ke]:ke},f=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Dv,fragmentShader:Uv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new xe;g.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new jt(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_o;let m=this.type;this.render=function(b,x,S){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===P0&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_o);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Di),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=m!==this.type;I&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=b.length;O<z;O++){let k=b[O],B=k.shadow;if(B===void 0){Ht("WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let q=B.getFrameExtents();s.multiply(q),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,B.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===pr){if(k.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Qe(s.x,s.y,{format:Ki,type:hn,minFilter:yn,magFilter:yn,generateMipmaps:!1}),B.map.texture.name=k.name+".shadowMap",B.map.depthTexture=new ti(s.x,s.y,gn),B.map.depthTexture.name=k.name+".shadowMapDepth",B.map.depthTexture.format=fi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=De,B.map.depthTexture.magFilter=De}else k.isPointLight?(B.map=new Io(s.x),B.map.depthTexture=new ro(s.x,Un)):(B.map=new Qe(s.x,s.y),B.map.depthTexture=new ti(s.x,s.y,Un)),B.map.depthTexture.name=k.name+".shadowMap",B.map.depthTexture.format=fi,this.type===_o?(B.map.depthTexture.compareFunction=X?kh:Bh,B.map.depthTexture.minFilter=yn,B.map.depthTexture.magFilter=yn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=De,B.map.depthTexture.magFilter=De);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let j=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();k.isPointLight!==!0&&B.updateMatrices(k,S);let ht=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let bt=0;bt<j;bt++){let Kt=B.getCamera(bt);if(k.isPointLight){let Z=B.camera,gt=B.matrix,Et=k.distance||Z.far;Et!==Z.far&&(Z.far=Et,Z.updateProjectionMatrix()),Co.setFromMatrixPosition(k.matrixWorld),Z.position.copy(Co),$h.copy(Z.position),$h.add(Fv[bt]),Z.up.copy(Ov[bt]),Z.lookAt($h),Z.updateMatrixWorld(),gt.makeTranslation(-Co.x,-Co.y,-Co.z),zf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(zf,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(B.map),i.clear());let Z=B.getViewport(bt);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(o)}n=B.getFrustum(bt),M(x,S,Kt,k,ht,this.type)}B.isPointLightShadow!==!0&&this.type===pr&&_(B,S),B.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(R,A,P)};function _(b,x){let S=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Qe(s.x,s.y,{format:Ki,type:hn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,v,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,S,p,v,null)}function y(b,x,S,R){let A=null,P=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)A=P;else if(A=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=A.uuid,I=x.uuid,O=c[N];O===void 0&&(O={},c[N]=O);let z=O[I];z===void 0&&(z=A.clone(),O[I]=z,x.addEventListener("dispose",w)),A=z}if(A.visible=x.visible,A.wireframe=x.wireframe,R===pr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=S}return A}function M(b,x,S,R,A,P){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===pr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let O=t.update(b),z=b.material;if(Array.isArray(z)){let k=O.groups;for(let B=0,q=k.length;B<q;B++){let X=k[B],j=z[X.materialIndex];if(j&&j.visible){let ht=y(b,j,R,P);b.onBeforeShadow(i,b,x,S,O,ht,X),i.renderBufferDirect(S,null,O,ht,b,X),b.onAfterShadow(i,b,x,S,O,ht,X)}}}else if(z.visible){let k=y(b,z,R,P);b.onBeforeShadow(i,b,x,S,O,k,null),i.renderBufferDirect(S,null,O,k,b,null),b.onAfterShadow(i,b,x,S,O,k,null)}}let I=b.children;for(let O=0,z=I.length;O<z;O++)M(I[O],x,S,R,A,P)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let R=c[S],A=b.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function Bv(i,t){function e(){let D=!1,Y=new Zt,nt=null,st=new Zt(0,0,0,0);return{setMask:function(mt){nt!==mt&&!D&&(i.colorMask(mt,mt,mt,mt),nt=mt)},setLocked:function(mt){D=mt},setClear:function(mt,vt,Xt,it,Qt){Qt===!0&&(mt*=it,vt*=it,Xt*=it),Y.set(mt,vt,Xt,it),st.equals(Y)===!1&&(i.clearColor(mt,vt,Xt,it),st.copy(Y))},reset:function(){D=!1,nt=null,st.set(-1,0,0,0)}}}function n(){let D=!1,Y=!1,nt=null,st=null,mt=null;return{setReversed:function(vt){if(Y!==vt){let Xt=t.get("EXT_clip_control");vt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),Y=vt;let it=mt;mt=null,this.setClear(it)}},getReversed:function(){return Y},setTest:function(vt){vt?xt(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(vt){nt!==vt&&!D&&(i.depthMask(vt),nt=vt)},setFunc:function(vt){if(Y&&(vt=cf[vt]),st!==vt){switch(vt){case Aa:i.depthFunc(i.NEVER);break;case Ra:i.depthFunc(i.ALWAYS);break;case Ca:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case Pa:i.depthFunc(i.EQUAL);break;case Ia:i.depthFunc(i.GEQUAL);break;case La:i.depthFunc(i.GREATER);break;case Na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=vt}},setLocked:function(vt){D=vt},setClear:function(vt){mt!==vt&&(mt=vt,Y&&(vt=1-vt),i.clearDepth(vt))},reset:function(){D=!1,nt=null,st=null,mt=null,Y=!1}}}function s(){let D=!1,Y=null,nt=null,st=null,mt=null,vt=null,Xt=null,it=null,Qt=null;return{setTest:function(Nt){D||(Nt?xt(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(Nt){Y!==Nt&&!D&&(i.stencilMask(Nt),Y=Nt)},setFunc:function(Nt,_t,te){(nt!==Nt||st!==_t||mt!==te)&&(i.stencilFunc(Nt,_t,te),nt=Nt,st=_t,mt=te)},setOp:function(Nt,_t,te){(vt!==Nt||Xt!==_t||it!==te)&&(i.stencilOp(Nt,_t,te),vt=Nt,Xt=_t,it=te)},setLocked:function(Nt){D=Nt},setClear:function(Nt){Qt!==Nt&&(i.clearStencil(Nt),Qt=Nt)},reset:function(){D=!1,Y=null,nt=null,st=null,mt=null,vt=null,Xt=null,it=null,Qt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,g=[],v=null,d=!1,m=null,_=null,y=null,M=null,w=null,b=null,x=null,S=new Lt(0,0,0),R=0,A=!1,P=null,N=null,I=null,O=null,z=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,q=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=q>=1):X.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=q>=2);let j=null,ht={},bt=i.getParameter(i.SCISSOR_BOX),Kt=i.getParameter(i.VIEWPORT),Z=new Zt().fromArray(bt),gt=new Zt().fromArray(Kt);function Et(D,Y,nt,st){let mt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(D,vt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<nt;Xt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(Y+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return vt}let zt={};zt[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(i.DEPTH_TEST),o.setFunc(Qs),pt(!1),$t(vh),xt(i.CULL_FACE),rt(Di);function xt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Bt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Re(D,Y){return D===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Y&&f[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),f[i.DRAW_FRAMEBUFFER]=Y,f[i.READ_FRAMEBUFFER]=Y,!0):f[D]===Y?!1:(i.bindFramebuffer(D,Y),f[D]=Y,!0)}function Gt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),f[D]||null}function se(D,Y){let nt=g,st=!1;if(D){nt=p.get(Y),nt===void 0&&(nt=[],p.set(Y,nt));let mt=D.textures;if(nt.length!==mt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Xt=mt.length;vt<Xt;vt++)nt[vt]=i.COLOR_ATTACHMENT0+vt;nt.length=mt.length,st=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,st=!0);st&&i.drawBuffers(nt)}function de(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let Q={[ys]:i.FUNC_ADD,[I0]:i.FUNC_SUBTRACT,[L0]:i.FUNC_REVERSE_SUBTRACT};Q[N0]=i.MIN,Q[D0]=i.MAX;let lt={[hl]:i.ZERO,[gr]:i.ONE,[U0]:i.SRC_COLOR,[yo]:i.SRC_ALPHA,[H0]:i.SRC_ALPHA_SATURATE,[B0]:i.DST_COLOR,[O0]:i.DST_ALPHA,[F0]:i.ONE_MINUS_SRC_COLOR,[xr]:i.ONE_MINUS_SRC_ALPHA,[k0]:i.ONE_MINUS_DST_COLOR,[z0]:i.ONE_MINUS_DST_ALPHA,[G0]:i.CONSTANT_COLOR,[V0]:i.ONE_MINUS_CONSTANT_COLOR,[W0]:i.CONSTANT_ALPHA,[X0]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(D,Y,nt,st,mt,vt,Xt,it,Qt,Nt){if(D===Di){d===!0&&(Bt(i.BLEND),d=!1);return}if(d===!1&&(xt(i.BLEND),d=!0),D!==cl){if(D!==m||Nt!==A){if((_!==ys||w!==ys)&&(i.blendEquation(i.FUNC_ADD),_=ys,w=ys),Nt)switch(D){case mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _h:i.blendFunc(i.ONE,i.ONE);break;case yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Wt("WebGLState: Invalid blending: ",D);break}else switch(D){case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _h:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yh:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mh:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",D);break}y=null,M=null,b=null,x=null,S.set(0,0,0),R=0,m=D,A=Nt}return}mt=mt||Y,vt=vt||nt,Xt=Xt||st,(Y!==_||mt!==w)&&(i.blendEquationSeparate(Q[Y],Q[mt]),_=Y,w=mt),(nt!==y||st!==M||vt!==b||Xt!==x)&&(i.blendFuncSeparate(lt[nt],lt[st],lt[vt],lt[Xt]),y=nt,M=st,b=vt,x=Xt),(it.equals(S)===!1||Qt!==R)&&(i.blendColor(it.r,it.g,it.b,Qt),S.copy(it),R=Qt),m=D,A=!1}function wt(D,Y){D.side===ke?Bt(i.CULL_FACE):xt(i.CULL_FACE);let nt=D.side===en;Y&&(nt=!nt),pt(nt),D.blending===mr&&D.transparent===!1?rt(Di):rt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let st=D.stencilWrite;a.setTest(st),st&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),oe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(D){P!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),P=D)}function $t(D){D!==R0?(xt(i.CULL_FACE),D!==N&&(D===vh?i.cullFace(i.BACK):D===C0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),N=D}function Dt(D){D!==I&&(B&&i.lineWidth(D),I=D)}function oe(D,Y,nt){D?(xt(i.POLYGON_OFFSET_FILL),(O!==Y||z!==nt)&&(O=Y,z=nt,o.getReversed()&&(Y=-Y,nt=-nt),i.polygonOffset(Y,nt))):Bt(i.POLYGON_OFFSET_FILL)}function ce(D){D?xt(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function ge(D){D===void 0&&(D=i.TEXTURE0+k-1),j!==D&&(i.activeTexture(D),j=D)}function F(D,Y,nt){nt===void 0&&(j===null?nt=i.TEXTURE0+k-1:nt=j);let st=ht[nt];st===void 0&&(st={type:void 0,texture:void 0},ht[nt]=st),(st.type!==D||st.texture!==Y)&&(j!==nt&&(i.activeTexture(nt),j=nt),i.bindTexture(D,Y||zt[D]),st.type=D,st.texture=Y)}function Xe(){let D=ht[j];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ae(){try{i.compressedTexImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Se(){try{i.compressedTexImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function ot(){try{i.texSubImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function ze(){try{i.texSubImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function E(){try{i.texStorage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function H(){try{i.texImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function et(){try{i.texImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function $(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function at(D,Y){u[D]!==Y&&(i.pixelStorei(D,Y),u[D]=Y)}function ut(D){Z.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function J(D){gt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),gt.copy(D))}function K(D,Y){let nt=c.get(Y);nt===void 0&&(nt=new WeakMap,c.set(Y,nt));let st=nt.get(D);st===void 0&&(st=i.getUniformBlockIndex(Y,D.name),i.uniformBlockBinding(Y,st,st),nt.set(D,st))}function ct(D,Y,nt){let mt=c.get(Y).get(D);l[mt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,nt),l[mt]=nt)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,ht={},f={},l={},p=new WeakMap,g=[],v=null,d=!1,m=null,_=null,y=null,M=null,w=null,b=null,x=null,S=new Lt(0,0,0),R=0,A=!1,P=null,N=null,I=null,O=null,z=null,Z.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:Bt,bindFramebuffer:Re,getBoundFramebuffer:Gt,drawBuffers:se,useProgram:de,setBlending:rt,setMaterial:wt,setFlipSided:pt,setCullFace:$t,setLineWidth:Dt,setPolygonOffset:oe,setScissorTest:ce,activeTexture:ge,bindTexture:F,unbindTexture:Xe,compressedTexImage2D:ae,compressedTexImage3D:Se,texImage2D:H,texImage3D:et,pixelStorei:at,getParameter:$,updateUBOMapping:K,uniformBlockBinding:ct,texStorage2D:C,texStorage3D:E,texSubImage2D:ot,texSubImage3D:ze,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Yt,scissor:ut,viewport:J,reset:Rt}}function kv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap,u=new Set,f,p=new WeakMap,g=new Set,v=new FinalizationRegistry(C=>g.delete(C)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,E){return d?new OffscreenCanvas(C,E):$r("canvas")}function _(C,E,H){let et=1,$=Yt(C);if(($.width>H||$.height>H)&&(et=H/Math.max($.width,$.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let at=Math.floor(et*$.width),ut=Math.floor(et*$.height);f===void 0&&(f=m(at,ut));let J=E?m(at,ut):f;return J.width=at,J.height=ut,J.getContext("2d").drawImage(C,0,0,at,ut),Ht("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+at+"x"+ut+")."),J}else return"data"in C&&Ht("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),C;return C}function y(C){return C.type===gn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,E,H,et,$,at=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ut;et&&(ut=t.get("EXT_texture_norm16"),ut||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===i.RED&&(H===i.FLOAT&&(J=i.R32F),H===i.HALF_FLOAT&&(J=i.R16F),H===i.UNSIGNED_BYTE&&(J=i.R8),H===i.UNSIGNED_SHORT&&ut&&(J=ut.R16_EXT),H===i.SHORT&&ut&&(J=ut.R16_SNORM_EXT)),E===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.R8UI),H===i.UNSIGNED_SHORT&&(J=i.R16UI),H===i.UNSIGNED_INT&&(J=i.R32UI),H===i.BYTE&&(J=i.R8I),H===i.SHORT&&(J=i.R16I),H===i.INT&&(J=i.R32I)),E===i.RG&&(H===i.FLOAT&&(J=i.RG32F),H===i.HALF_FLOAT&&(J=i.RG16F),H===i.UNSIGNED_BYTE&&(J=i.RG8),H===i.UNSIGNED_SHORT&&ut&&(J=ut.RG16_EXT),H===i.SHORT&&ut&&(J=ut.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RG8UI),H===i.UNSIGNED_SHORT&&(J=i.RG16UI),H===i.UNSIGNED_INT&&(J=i.RG32UI),H===i.BYTE&&(J=i.RG8I),H===i.SHORT&&(J=i.RG16I),H===i.INT&&(J=i.RG32I)),E===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGB8UI),H===i.UNSIGNED_SHORT&&(J=i.RGB16UI),H===i.UNSIGNED_INT&&(J=i.RGB32UI),H===i.BYTE&&(J=i.RGB8I),H===i.SHORT&&(J=i.RGB16I),H===i.INT&&(J=i.RGB32I)),E===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),H===i.UNSIGNED_INT&&(J=i.RGBA32UI),H===i.BYTE&&(J=i.RGBA8I),H===i.SHORT&&(J=i.RGBA16I),H===i.INT&&(J=i.RGBA32I)),E===i.RGB&&(H===i.UNSIGNED_SHORT&&ut&&(J=ut.RGB16_EXT),H===i.SHORT&&ut&&(J=ut.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),E===i.RGBA){let K=at?Jr:ue.getTransfer($);H===i.FLOAT&&(J=i.RGBA32F),H===i.HALF_FLOAT&&(J=i.RGBA16F),H===i.UNSIGNED_BYTE&&(J=K===_e?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ut&&(J=ut.RGBA16_EXT),H===i.SHORT&&ut&&(J=ut.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(C,E){let H;return C?E===null||E===Un||E===Ms?H=i.DEPTH24_STENCIL8:E===gn?H=i.DEPTH32F_STENCIL8:E===vr&&(H=i.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Un||E===Ms?H=i.DEPTH_COMPONENT24:E===gn?H=i.DEPTH_COMPONENT32F:E===vr&&(H=i.DEPTH_COMPONENT16),H}function S(C,E){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==De&&C.minFilter!==yn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){let E=new WeakRef(C);n.get(C).__ref=E,g.add(E),v.register(C,E,E)}function A(C){let E=n.get(C).__ref;E!==void 0&&(g.delete(E),v.unregister(E))}function P(C){I(C.target)}function N(C){O(C.target)}function I(C){C.removeEventListener("dispose",P),A(C),k(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function O(C){C.removeEventListener("dispose",N),A(C),q(C)}function z(){for(let C of g){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?O(E):I(E))}g.clear(),u.clear()}function k(C){let E=n.get(C);if(E.__webglInit===void 0)return;let H=C.source,et=p.get(H);if(et){let $=et[E.__cacheKey];$.usedTimes--,$.usedTimes===0&&B(C),Object.keys(et).length===0&&p.delete(H)}n.remove(C)}function B(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let H=C.source,et=p.get(H);delete et[E.__cacheKey],o.memory.textures--}function q(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&I(H),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(E.__webglFramebuffer[$]))for(let at=0;at<E.__webglFramebuffer[$].length;at++)i.deleteFramebuffer(E.__webglFramebuffer[$][at]);else i.deleteFramebuffer(E.__webglFramebuffer[$]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[$])}else{if(Array.isArray(E.__webglFramebuffer))for(let $=0;$<E.__webglFramebuffer.length;$++)i.deleteFramebuffer(E.__webglFramebuffer[$]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let $=0;$<E.__webglColorRenderbuffer.length;$++)E.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[$]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let et=C.textures;for(let $=0,at=et.length;$<at;$++){let ut=n.get(et[$]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(et[$])}n.remove(C)}let X=0;function j(){X=0}function ht(){return X}function bt(C){X=C}function Kt(){let C=X;return C>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function Z(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function gt(C,E){let H=n.get(C);if(C.isVideoTexture&&ze(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let et=C.image;if(et===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(H,C,E);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+E)}function Et(C,E){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){rt(H,C,E);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+E)}function zt(C,E){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){rt(H,C,E);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+E)}function xt(C,E){let H=n.get(C);if(C.version>0&&H.__version!==C.version){wt(H,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+E)}let Bt={[Da]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[Ua]:i.MIRRORED_REPEAT},Re={[De]:i.NEAREST,[ul]:i.NEAREST_MIPMAP_NEAREST,[Ih]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[J0]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},Gt={[Q0]:i.NEVER,[Hh]:i.ALWAYS,[tf]:i.LESS,[Bh]:i.LEQUAL,[ef]:i.EQUAL,[kh]:i.GEQUAL,[nf]:i.GREATER,[sf]:i.NOTEQUAL};function se(C,E){let H=E.magFilter,et=E.minFilter;if(E.type===gn&&E.format!==fi&&E.format!==vi&&t.has("OES_texture_float_linear")===!1&&((H!==De||et!==De&&et!==ul)&&hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=De,et=et!==De&&et!==yn&&E.mipmaps.length>0?ul:De),i.texParameteri(C,i.TEXTURE_WRAP_S,Bt[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Bt[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Bt[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Re[H]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Re[et]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Gt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===De||E.minFilter!==Ih&&E.minFilter!==Fi||E.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function de(C,E){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",P),R(E));let et=E.source,$=p.get(et);$===void 0&&($={},p.set(et,$));let at=Z(E);if(at!==C.__cacheKey){$[at]===void 0&&($[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),$[at].usedTimes++;let ut=$[C.__cacheKey];ut!==void 0&&($[C.__cacheKey].usedTimes--,ut.usedTimes===0&&B(E)),C.__cacheKey=at,C.__webglTexture=$[at].texture}return H}function Q(C,E,H){return Math.floor(Math.floor(C/H)/E)}function lt(C,E,H,et){let at=C.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,H,et,E.data);else{at.sort((Rt,D)=>Rt.start-D.start);let ut=0;for(let Rt=1;Rt<at.length;Rt++){let D=at[ut],Y=at[Rt],nt=D.start+D.count,st=Q(Y.start,E.width,4),mt=Q(D.start,E.width,4);Y.start<=nt+1&&st===mt&&Q(Y.start+Y.count-1,E.width,4)===st?D.count=Math.max(D.count,Y.start+Y.count-D.start):(++ut,at[ut]=Y)}at.length=ut+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Rt=0,D=at.length;Rt<D;Rt++){let Y=at[Rt],nt=Math.floor(Y.start/4),st=Math.ceil(Y.count/4),mt=nt%E.width,vt=Math.floor(nt/E.width),Xt=st,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,mt,vt,Xt,it,H,et,E.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function rt(C,E,H){let et=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(et=i.TEXTURE_3D);let $=de(C,E),at=E.source;e.bindTexture(et,C.__webglTexture,i.TEXTURE0+H);let ut=n.get(at);if(at.version!==ut.__version||$===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let it=ue.getPrimaries(ue.workingColorSpace),Qt=E.colorSpace===Oi?null:ue.getPrimaries(E.colorSpace),Nt=E.colorSpace===Oi||it===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let K=_(E.image,!1,s.maxTextureSize);K=Vt(E,K);let ct=r.convert(E.format,E.colorSpace),Rt=r.convert(E.type),D=b(E.internalFormat,ct,Rt,E.normalized,E.colorSpace,E.isVideoTexture);se(et,E);let Y,nt=E.mipmaps,st=E.isVideoTexture!==!0,mt=ut.__version===void 0||$===!0,vt=at.dataReady,Xt=S(E,K);if(E.isDepthTexture)D=x(E.format===vi,E.type),mt&&(st?e.texStorage2D(i.TEXTURE_2D,1,D,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,D,K.width,K.height,0,ct,Rt,null));else if(E.isDataTexture)if(nt.length>0){st&&mt&&e.texStorage2D(i.TEXTURE_2D,Xt,D,nt[0].width,nt[0].height);for(let it=0,Qt=nt.length;it<Qt;it++)Y=nt[it],st?vt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Y.width,Y.height,ct,Rt,Y.data):e.texImage2D(i.TEXTURE_2D,it,D,Y.width,Y.height,0,ct,Rt,Y.data);E.generateMipmaps=!1}else st?(mt&&e.texStorage2D(i.TEXTURE_2D,Xt,D,K.width,K.height),vt&&lt(E,K,ct,Rt)):e.texImage2D(i.TEXTURE_2D,0,D,K.width,K.height,0,ct,Rt,K.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){st&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,D,nt[0].width,nt[0].height,K.depth);for(let it=0,Qt=nt.length;it<Qt;it++)if(Y=nt[it],E.format!==Hn)if(ct!==null)if(st){if(vt)if(E.layerUpdates.size>0){let Nt=Jh(Y.width,Y.height,E.format,E.type);for(let _t of E.layerUpdates){let te=Y.data.subarray(_t*Nt/Y.data.BYTES_PER_ELEMENT,(_t+1)*Nt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,_t,Y.width,Y.height,1,ct,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,K.depth,ct,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,D,Y.width,Y.height,K.depth,0,Y.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,K.depth,ct,Rt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,D,Y.width,Y.height,K.depth,0,ct,Rt,Y.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{st&&mt&&e.texStorage2D(i.TEXTURE_2D,Xt,D,nt[0].width,nt[0].height);for(let it=0,Qt=nt.length;it<Qt;it++)Y=nt[it],E.format!==Hn?ct!==null?st?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Y.width,Y.height,ct,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,it,D,Y.width,Y.height,0,Y.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?vt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Y.width,Y.height,ct,Rt,Y.data):e.texImage2D(i.TEXTURE_2D,it,D,Y.width,Y.height,0,ct,Rt,Y.data)}else if(E.isDataArrayTexture)if(st){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,D,K.width,K.height,K.depth),vt)if(E.layerUpdates.size>0){let it=Jh(K.width,K.height,E.format,E.type);for(let Qt of E.layerUpdates){let Nt=K.data.subarray(Qt*it/K.data.BYTES_PER_ELEMENT,(Qt+1)*it/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qt,K.width,K.height,1,ct,Rt,Nt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ct,Rt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,K.width,K.height,K.depth,0,ct,Rt,K.data);else if(E.isData3DTexture)st?(mt&&e.texStorage3D(i.TEXTURE_3D,Xt,D,K.width,K.height,K.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ct,Rt,K.data)):e.texImage3D(i.TEXTURE_3D,0,D,K.width,K.height,K.depth,0,ct,Rt,K.data);else if(E.isFramebufferTexture){if(mt)if(st)e.texStorage2D(i.TEXTURE_2D,Xt,D,K.width,K.height);else{let it=K.width,Qt=K.height;for(let Nt=0;Nt<Xt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,D,it,Qt,0,ct,Rt,null),it>>=1,Qt>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==it){it.appendChild(K),u.add(E),it.onpaint=te=>{let qe=te.changedElements;for(let qn of u)qe.includes(qn.image)&&(qn.needsUpdate=!0)},it.requestPaint();return}let Qt;try{Qt=it.getElementImageDefaultSize(K)}catch(te){if(te.name!=="InvalidStateError")throw te;it.requestPaint();return}let Nt=Math.ceil(Qt.width),_t=Math.ceil(Qt.height);if(Nt===0||_t===0)return;(mt||C.__width!==Nt||C.__height!==_t)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,_t,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Nt,C.__height=_t),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Nt,height:_t}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(st&&mt){let it=Yt(nt[0]);e.texStorage2D(i.TEXTURE_2D,Xt,D,it.width,it.height)}for(let it=0,Qt=nt.length;it<Qt;it++)Y=nt[it],st?vt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ct,Rt,Y):e.texImage2D(i.TEXTURE_2D,it,D,ct,Rt,Y);E.generateMipmaps=!1}else if(st){if(mt){let it=Yt(K);e.texStorage2D(i.TEXTURE_2D,Xt,D,it.width,it.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,Rt,K)}else e.texImage2D(i.TEXTURE_2D,0,D,ct,Rt,K);y(E)&&E.mipmapsAutoUpdate===!0&&M(et),ut.__version=at.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function wt(C,E,H){if(E.image.length!==6)return;let et=de(C,E),$=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);let at=n.get($);if($.version!==at.__version||et===!0){e.activeTexture(i.TEXTURE0+H);let ut=ue.getPrimaries(ue.workingColorSpace),J=E.colorSpace===Oi?null:ue.getPrimaries(E.colorSpace),K=E.colorSpace===Oi||ut===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ct=E.isCompressedTexture||E.image[0].isCompressedTexture,Rt=E.image[0]&&E.image[0].isDataTexture,D=[];for(let _t=0;_t<6;_t++)!ct&&!Rt?D[_t]=_(E.image[_t],!0,s.maxCubemapSize):D[_t]=Rt?E.image[_t].image:E.image[_t],D[_t]=Vt(E,D[_t]);let Y=D[0],nt=r.convert(E.format,E.colorSpace),st=r.convert(E.type),mt=b(E.internalFormat,nt,st,E.normalized,E.colorSpace),vt=E.isVideoTexture!==!0,Xt=at.__version===void 0||et===!0,it=$.dataReady,Qt=S(E,Y);se(i.TEXTURE_CUBE_MAP,E);let Nt;if(E.isDepthTexture){if(mt=x(E.format===vi,E.type),Xt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,Y.width,Y.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,Y.width,Y.height,0,nt,st,null)}else if(ct){vt&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,mt,Y.width,Y.height);for(let _t=0;_t<6;_t++){Nt=D[_t].mipmaps;for(let te=0;te<Nt.length;te++){let qe=Nt[te];E.format!==Hn?nt!==null?vt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,te,0,0,qe.width,qe.height,nt,qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,te,mt,qe.width,qe.height,0,qe.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,te,0,0,qe.width,qe.height,nt,st,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,te,mt,qe.width,qe.height,0,nt,st,qe.data)}}}else{if(Nt=E.mipmaps,vt&&Xt){Nt.length>0&&Qt++;let _t=Yt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,mt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Rt){vt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,D[_t].width,D[_t].height,nt,st,D[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,D[_t].width,D[_t].height,0,nt,st,D[_t].data);for(let te=0;te<Nt.length;te++){let qn=Nt[te].image[_t].image;vt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,te+1,0,0,qn.width,qn.height,nt,st,qn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,te+1,mt,qn.width,qn.height,0,nt,st,qn.data)}}else{vt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,nt,st,D[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,nt,st,D[_t]);for(let te=0;te<Nt.length;te++){let qe=Nt[te];vt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,te+1,0,0,nt,st,qe.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,te+1,mt,nt,st,qe.image[_t])}}}y(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),at.__version=$.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function pt(C,E,H,et,$,at){let ut=r.convert(H.format,H.colorSpace),J=r.convert(H.type),K=b(H.internalFormat,ut,J,H.normalized,H.colorSpace),ct=n.get(E),Rt=n.get(H);if(Rt.__renderTarget=E,!ct.__hasExternalTextures){let D=Math.max(1,E.width>>at),Y=Math.max(1,E.height>>at);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,at,K,D,Y,E.depth,0,ut,J,null):e.texImage2D($,at,K,D,Y,0,ut,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ot(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,$,Rt.__webglTexture,0,Se(E)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,$,Rt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(C,E,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let et=E.depthTexture,$=et&&et.isDepthTexture?et.type:null,at=x(E.stencilBuffer,$),ut=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ot(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(E),at,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(E),at,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,at,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,C)}else{let et=E.textures;for(let $=0;$<et.length;$++){let at=et[$],ut=r.convert(at.format,at.colorSpace),J=r.convert(at.type),K=b(at.internalFormat,ut,J,at.normalized,at.colorSpace);ot(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(E),K,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(E),K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(C,E,H){let et=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(E.depthTexture);$.__renderTarget=E;let at=et?E.depthTexture.image[0]:E.depthTexture.image;(!$.__webglTexture||at.width!==E.width||at.height!==E.height)&&(at.width=E.width,at.height=E.height,E.depthTexture.needsUpdate=!0),et?xt(E.depthTexture,0):gt(E.depthTexture,0);let ut=$.__webglTexture,J=Se(E),K=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ct=E.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===fi)ot(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,K,ut,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ct,K,ut,0);else if(E.depthTexture.format===vi)ot(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,K,ut,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ct,K,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(C){let E=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let et=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),et){let $=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,et.removeEventListener("dispose",$)};et.addEventListener("dispose",$),E.__depthDisposeCallback=$}E.__boundDepthTexture=et}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let et=0;et<6;et++)Dt(E.__webglFramebuffer[et],C,et);else C.texture.mipmaps.length>0?Dt(E.__webglFramebuffer[0],C,0):Dt(E.__webglFramebuffer,C,0);else if(H){E.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[et]),E.__webglDepthbuffer[et]===void 0)E.__webglDepthbuffer[et]=i.createRenderbuffer(),$t(E.__webglDepthbuffer[et],C,!1);else{let $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=E.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,at)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),$t(E.__webglDepthbuffer,C,!1);else{let $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(C,E,H){let et=n.get(C);E!==void 0&&pt(et.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&oe(C)}function ge(C){let E=C.texture,H=n.get(C),et=n.get(E);C.addEventListener("dispose",N),R(C);let $=C.textures,at=C.isWebGLCubeRenderTarget===!0,ut=$.length>1;if(ut||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=E.version,o.memory.textures++),at){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let K=0;K<E.mipmaps.length;K++)H.__webglFramebuffer[J][K]=i.createFramebuffer()}else H.__webglFramebuffer[J]=i.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)H.__webglFramebuffer[J]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ut)for(let J=0,K=$.length;J<K;J++){let ct=n.get($[J]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ot(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<$.length;J++){let K=$[J];H.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let ct=r.convert(K.format,K.colorSpace),Rt=r.convert(K.type),D=b(K.internalFormat,ct,Rt,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),Y=Se(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,H.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),$t(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),se(i.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)pt(H.__webglFramebuffer[J][K],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else pt(H.__webglFramebuffer[J],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let J=0,K=$.length;J<K;J++){let ct=$[J],Rt=n.get(ct),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Rt.__webglTexture),se(D,ct),pt(H.__webglFramebuffer,C,ct,i.COLOR_ATTACHMENT0+J,D,0),y(ct)&&M(D)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,et.__webglTexture),se(J,E),E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)pt(H.__webglFramebuffer[K],C,E,i.COLOR_ATTACHMENT0,J,K);else pt(H.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,J,0);y(E)?M(J):E.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&oe(C)}function F(C){let E=C.textures;for(let H=0,et=E.length;H<et;H++){let $=E[H];if(y($)&&$.mipmapsAutoUpdate===!0){let at=w(C),ut=n.get($).__webglTexture;e.bindTexture(at,ut),M(at),e.unbindTexture()}}}let Xe=[];function ae(C){if(C.samples>0){if(ot(C)===!1){let E=C.textures,H=C.width,et=C.height,$=i.COLOR_BUFFER_BIT,at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(C),J=E.length>1;if(J)for(let ct=0;ct<E.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ct=0;ct<E.length;ct++){if(C.resolveDepthBuffer&&(C.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let Rt=n.get(E[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,H,et,0,0,H,et,$,i.NEAREST),l===!0&&(Xe.length=0,Xe.push(i.COLOR_ATTACHMENT0+ct),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Xe.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ct=0;ct<E.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let Rt=n.get(E[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Se(C){return Math.min(s.maxSamples,C.samples)}function ot(C){let E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ze(C){let E=o.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Vt(C,E){let H=C.colorSpace,et=C.format,$=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Zr&&H!==Oi&&(ue.getTransfer(H)===_e?(et!==Hn||$!==Dn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",H)),E}function Yt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Kt,this.resetTextureUnits=j,this.getTextureUnits=ht,this.setTextureUnits=bt,this.setTexture2D=gt,this.setTexture2DArray=Et,this.setTexture3D=zt,this.setTextureCube=xt,this.rebindTextures=ce,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ot,this.dispose=z}function Hv(i,t){function e(n,s=Oi){let r,o=ue.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lh)return i.BYTE;if(n===Nh)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===Fh)return i.ALPHA;if(n===Oh)return i.RGB;if(n===Hn)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===vl)return i.RGBA_INTEGER;if(n===bo||n===wo||n===Eo||n===To)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===yl||n===Ml||n===Sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===wl||n===El||n===Tl||n===Al||n===Ao||n===Rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===wl)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===El)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tl)return r.COMPRESSED_R11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ao)return r.COMPRESSED_RG11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cl||n===Pl||n===Il||n===Ll||n===Nl||n===Dl||n===Ul||n===Fl||n===Ol||n===zl||n===Bl||n===kl||n===Hl||n===Gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vl||n===Wl||n===Xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vl)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===Yl||n===Ro||n===Zl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new oo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ye({vertexShader:Gv,fragmentShader:Vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ou=class extends di{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,v=typeof XRWebGLBinding<"u",d=new ru,m={},_=e.getContextAttributes(),y=null,M=null,w=[],b=[],x=new tt,S=null,R=null,A=new je;A.viewport=new Zt;let P=new je;P.viewport=new Zt;let N=[A,P],I=new ll,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let gt=w[Z];return gt===void 0&&(gt=new nr,w[Z]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Z){let gt=w[Z];return gt===void 0&&(gt=new nr,w[Z]=gt),gt.getGripSpace()},this.getHand=function(Z){let gt=w[Z];return gt===void 0&&(gt=new nr,w[Z]=gt),gt.getHandSpace()};function k(Z){let gt=b.indexOf(Z.inputSource);if(gt===-1)return;let Et=w[gt];Et!==void 0&&(Et.update(Z.inputSource,Z.frame,c||o),Et.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",q);for(let Z=0;Z<w.length;Z++){let gt=b[Z];gt!==null&&(b[Z]=null,w[Z].disconnect(gt))}O=null,z=null,d.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(y),p=null,f=null,u=null,s=null,M=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),R!==null){let Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",B),s.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,zt=null,xt=null;_.depth&&(xt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=_.stencil?vi:fi,zt=_.stencil?Ms:Un);let Bt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Qe(f.textureWidth,f.textureHeight,{format:Hn,type:Dn,depthTexture:new ti(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Et={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Qe(p.framebufferWidth,p.framebufferHeight,{format:Hn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function q(Z){for(let gt=0;gt<Z.removed.length;gt++){let Et=Z.removed[gt],zt=b.indexOf(Et);zt>=0&&(b[zt]=null,w[zt].disconnect(Et))}for(let gt=0;gt<Z.added.length;gt++){let Et=Z.added[gt],zt=b.indexOf(Et);if(zt===-1){for(let Bt=0;Bt<w.length;Bt++)if(Bt>=b.length){b.push(Et),zt=Bt;break}else if(b[Bt]===null){b[Bt]=Et,zt=Bt;break}if(zt===-1)break}let xt=w[zt];xt&&xt.connect(Et)}}function X(Z,gt){gt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(gt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let gt=Z.near,Et=Z.far;d.texture!==null&&(d.depthNear>0&&(gt=d.depthNear),d.depthFar>0&&(Et=d.depthFar)),I.near=P.near=A.near=gt,I.far=P.far=A.far=Et,(O!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,z=I.far),I.layers.mask=Z.layers.mask|6,A.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let zt=Z.parent,xt=I.cameras;X(I,zt);for(let Bt=0;Bt<xt.length;Bt++)X(xt[Bt],zt);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,I,zt)};function j(Z,gt,Et){Et===null?Z.matrix.copy(gt.matrixWorld):(Z.matrix.copy(Et.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(gt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(gt.projectionMatrix),Z.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Oa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(I)},this.getCameraTexture=function(Z){return m[Z]};let ht=null;function bt(Z,gt){if(h=gt.getViewerPose(c||o),g=gt,h!==null){let Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let zt=!1;Et.length!==I.cameras.length&&(I.cameras.length=0,zt=!0);for(let Gt=0;Gt<Et.length;Gt++){let se=Et[Gt],de=null;if(p!==null)de=p.getViewport(se);else{let lt=u.getViewSubImage(f,se);de=lt.viewport,Gt===0&&(t.setRenderTargetTextures(M,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(M))}let Q=N[Gt];Q===void 0&&(Q=new je,Q.layers.enable(Gt),Q.viewport=new Zt,N[Gt]=Q),Q.matrix.fromArray(se.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(se.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(de.x,de.y,de.width,de.height),Gt===0&&(I.matrix.copy(Q.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),zt===!0&&I.cameras.push(Q)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Gt=u.getDepthInformation(Et[0]);Gt&&Gt.isValid&&Gt.texture&&d.init(Gt,s.renderState)}if(xt&&xt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Gt=0;Gt<Et.length;Gt++){let se=Et[Gt].camera;if(se){let de=m[se];de||(de=new oo,m[se]=de);let Q=u.getCameraImage(se);de.sourceTexture=Q}}}}for(let Et=0;Et<w.length;Et++){let zt=b[Et],xt=w[Et];zt!==null&&xt!==void 0&&xt.update(zt,gt,c||o)}ht&&ht(Z,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),g=null}let Kt=new Bf;Kt.setAnimationLoop(bt),this.setAnimationLoop=function(Z){ht=Z},this.dispose=function(){}}},Wv=new Tt,Jf=new Jt;Jf.set(-1,0,0,0,1,0,0,0,1);function Xv(i,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,qh(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,_,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),u(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,M)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),v(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?l(d,m,_,y):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===en&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===en&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,M=_.envMapRotation;y&&(d.envMap.value=y,d.envMapRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Jf),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,_,y){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*_,d.scale.value=y*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function u(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,_){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===en&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function v(d,m){let _=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qv(i,t,e,n){let s={},r={};function o(_,y){let M=y.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,y){let M=s[_.id];M===void 0&&(g(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",d));let w=y.program;n.updateUBOMapping(_,w);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let y=i.createBuffer(),M=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],M=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,x=M.length;b<x;b++){let S=M[b];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)h(S[R],b,R,w);else h(S,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,y,M,w){if(f(_,y,M,w)===!0){let b=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let R=0;R<x.length;R++){let A=x[R],P=v(A,!0);u(A,_.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function u(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function f(_,y,M,w){let b=_.value,x=y+"_"+M;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);let S=w[x],R=!1;for(let A=0;A<b.length;A++)p(b[A],S,A)===!0&&(R=!0);return R}return p(b,w,x)}function p(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let w=y[M];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function g(_){let y=_.uniforms,M=0,w=16;for(let x=0,S=y.length;x<S;x++){let R=Array.isArray(y[x])?y[x]:[y[x]];for(let A=0,P=R.length;A<P;A++){let N=R[A],I=Array.isArray(N.value)?N.value:[N.value],O=Array.isArray(y[x])||Array.isArray(N.value),z=M;for(let B=0,q=I.length;B<q;B++){let X=I[B],j=v(X,O),ht=M%w,bt=ht%j.boundary,Kt=ht+bt;M+=bt,Kt!==0&&w-Kt<j.storage&&(M+=w-Kt),B===0&&(z=M),M+=j.storage}let k=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new k((M-z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=z}}let b=M%w;return b>0&&(M+=w-b),_.__size=M,_.__cache={},this}function v(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(_){let y=_.target;y.removeEventListener("dispose",d),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var Yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function Zv(){return _i===null&&(_i=new rr(Yv,16,16,Ki,hn),_i.name="DFG_LUT",_i.minFilter=yn,_i.magFilter=yn,_i.wrapS=ci,_i.wrapT=ci,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var ec=class{constructor(t={}){let{canvas:e=of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Dn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=p,d=new Set([vl,xl,gl]),m=new Set([Dn,Un,vr,Ms,dl,pl]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,x=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,N=null,I=null,O=null,z=null;this._outputColorSpace=cn;let k=0,B=0,q=null,X=-1,j=null,ht=new Zt,bt=new Zt,Kt=null,Z=new Lt(0),gt=0,Et=e.width,zt=e.height,xt=1,Bt=null,Re=null,Gt=new Zt(0,0,Et,zt),se=new Zt(0,0,Et,zt),de=!1,Q=new xs,lt=new Ga,rt=!1,wt=!1,pt=new Tt,$t=new L,Dt=new Zt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function ge(){return q===null?xt:1}let F=n;function Xe(T,U){return e.getContext(T,U)}let ae,Se,ot,ze,Vt,Yt,C,E,H,et,$,at,ut,J,K,ct,Rt,D,Y,nt,st,mt,vt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),F===null){let U="webgl2";if(F=Xe(U,T),F===null)throw Xe(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(T){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Wt("WebGLRenderer: "+T.message),T}function Xt(){ae=new rx(F),ae.init(),st=new Hv(F,ae),Se=new Z1(F,ae,t,st),ot=new Bv(F,ae),Se.reversedDepthBuffer&&f&&ot.buffers.depth.setReversed(!0),I=F.createFramebuffer(),O=F.createFramebuffer(),z=F.createFramebuffer(),ze=new lx(F),Vt=new Ev,Yt=new kv(F,ae,ot,Vt,Se,st,ze),C=new sx(A),E=new am(F),mt=new q1(F,E),H=new ox(F,E,ze,mt),et=new hx(F,H,E,mt,ze),D=new cx(F,Se,Yt),K=new J1(Vt),$=new wv(A,C,ae,Se,mt,K),at=new Xv(A,Vt),ut=new Av,J=new Nv(ae),Rt=new X1(A,C,ot,et,g,l),ct=new zv(A,et,Se),vt=new qv(F,ze,Se,ot),Y=new Y1(F,ae,ze),nt=new ax(F,ae,ze),ze.programs=$.programs,A.capabilities=Se,A.extensions=ae,A.properties=Vt,A.renderLists=ut,A.shadowMap=ct,A.state=ot,A.info=ze}v!==Dn&&(R=new fx(v,e.width,e.height,a,s,r));let it=new ou(A,F);this.xr=it,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=ae.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ae.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(T){T===void 0||T===xt||(xt=T,this.setSize(Et,zt,!1))},this.getSize=function(T){return T.set(Et,zt)},this.setSize=function(T,U,W=!0){if(it.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=T,zt=U,e.width=Math.floor(T*xt),e.height=Math.floor(U*xt),W===!0&&(e.style.width=T+"px",e.style.height=U+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(Et*xt,zt*xt).floor()},this.setDrawingBufferSize=function(T,U,W){Et=T,zt=U,xt=W,e.width=Math.floor(T*W),e.height=Math.floor(U*W),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(v===Dn){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ht)},this.getViewport=function(T){return T.copy(Gt)},this.setViewport=function(T,U,W,G){T.isVector4?Gt.set(T.x,T.y,T.z,T.w):Gt.set(T,U,W,G),ot.viewport(ht.copy(Gt).multiplyScalar(ge()).round())},this.getScissor=function(T){return T.copy(se)},this.setScissor=function(T,U,W,G){T.isVector4?se.set(T.x,T.y,T.z,T.w):se.set(T,U,W,G),ot.scissor(bt.copy(se).multiplyScalar(ge()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(T){ot.setScissorTest(de=T)},this.setOpaqueSort=function(T){Bt=T},this.setTransparentSort=function(T){Re=T},this.getClearColor=function(T){return T.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,W=!0){let G=0;if(T){let V=!1;if(q!==null){let ft=q.texture.format;V=d.has(ft)}if(V){let ft=q.texture.type,Ct=m.has(ft),dt=Rt.getClearColor(),Mt=Rt.getClearAlpha(),Ot=dt.r,qt=dt.g,he=dt.b;Ct?(_[0]=Ot,_[1]=qt,_[2]=he,_[3]=Mt,F.clearBufferuiv(F.COLOR,0,_)):(y[0]=Ot,y[1]=qt,y[2]=he,y[3]=Mt,F.clearBufferiv(F.COLOR,0,y))}else G|=F.COLOR_BUFFER_BIT}U&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),R!==null&&R.dispose(),Rt.dispose(),ut.dispose(),J.dispose(),Yt.dispose(),Vt.dispose(),C.dispose(),et.dispose(),H.dispose(),mt.dispose(),vt.dispose(),$.dispose(),it.dispose(),it.removeEventListener("sessionstart",Uu),it.removeEventListener("sessionend",Fu),os.stop()};function Qt(T){T.preventDefault(),Vh("WebGLRenderer: Context Lost."),P=!0}function Nt(){Vh("WebGLRenderer: Context Restored."),P=!1;let T=ze.autoReset,U=ct.enabled,W=ct.autoUpdate,G=ct.needsUpdate,V=ct.type;Xt(),ze.autoReset=T,ct.enabled=U,ct.autoUpdate=W,ct.needsUpdate=G,ct.type=V}function _t(T){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function te(T){let U=T.target;U.removeEventListener("dispose",te),qe(U)}function qe(T){qn(T),Vt.remove(T)}function qn(T){let U=Vt.get(T).programs;U!==void 0&&(U.forEach(function(W){$.releaseProgram(W)}),(T.isShaderMaterial||T.isNodeMaterial)&&$.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,W,G,V,ft){U===null&&(U=oe);let Ct=V.isMesh&&V.matrixWorld.determinantAffine()<0,dt=Od(T,U,W,G,V);ot.setMaterial(G,Ct);let Mt=W.index,Ot=1;if(G.wireframe===!0){if(Mt=H.getWireframeAttribute(W),Mt===void 0)return;Ot=2}let qt=W.drawRange,he=W.attributes.position,It=qt.start*Ot,le=(qt.start+qt.count)*Ot;ft!==null&&(It=Math.max(It,ft.start*Ot),le=Math.min(le,(ft.start+ft.count)*Ot)),Mt!==null?(It=Math.max(It,0),le=Math.min(le,Mt.count)):he!=null&&(It=Math.max(It,0),le=Math.min(le,he.count));let Be=le-It;if(Be<0||Be===1/0)return;mt.setup(V,G,dt,W,Mt);let Te,be=Y;if(Mt!==null&&(Te=E.get(Mt),be=nt,be.setIndex(Te)),V.isMesh)G.wireframe===!0?(ot.setLineWidth(G.wireframeLinewidth*ge()),be.setMode(F.LINES)):be.setMode(F.TRIANGLES);else if(V.isLine){let fn=G.linewidth;fn===void 0&&(fn=1),ot.setLineWidth(fn*ge()),V.isLineSegments?be.setMode(F.LINES):V.isLineLoop?be.setMode(F.LINE_LOOP):be.setMode(F.LINE_STRIP)}else V.isPoints?be.setMode(F.POINTS):V.isSprite&&be.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))be.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let fn=V._multiDrawStarts,Pt=V._multiDrawCounts,_n=V._multiDrawCount,ve=Mt?E.get(Mt).bytesPerElement:1,as=Vt.get(G).currentProgram.getUniforms();for(let dn=0;dn<_n;dn++)as.setValue(F,"_gl_DrawID",dn),be.render(fn[dn]/ve,Pt[dn])}else if(V.isInstancedMesh)be.renderInstances(It,Be,V.count);else if(W.isInstancedBufferGeometry){let fn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Pt=Math.min(W.instanceCount,fn);be.renderInstances(It,Be,Pt)}else be.render(It,Be)};function Du(T,U,W,G){N!==null&&T.isNodeMaterial&&N.setObject(G,T),rt===!0&&K.setState(T,W,!1),T.transparent===!0&&T.side===ke&&T.forceSinglePass===!1?(T.side=en,T.needsUpdate=!0,Ur(T,U,G),T.side=gi,T.needsUpdate=!0,Ur(T,U,G),T.side=ke):Ur(T,U,G)}this.compile=function(T,U,W=null){W===null&&(W=T),N!==null&&N.renderStart(T,U,W),b=J.get(W),b.init(U),S.push(b),W.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),T!==W&&T.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),wt=this.localClippingEnabled,rt=K.init(this.clippingPlanes,wt),rt===!0&&K.setGlobalState(this.clippingPlanes,U),N!==null&&ct.render(b.state.shadowsArray,W,U);let G=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ft=V.material;if(ft)if(Array.isArray(ft))for(let Ct=0;Ct<ft.length;Ct++){let dt=ft[Ct];Du(dt,W,U,V),G.add(dt)}else Du(ft,W,U,V),G.add(ft)}),b=S.pop(),N!==null&&N.renderEnd(),G},this.compileAsync=function(T,U,W=null){let G=this.compile(T,U,W);return new Promise(V=>{function ft(){if(G.forEach(function(Ct){let Mt=Vt.get(Ct).currentProgram;(Mt===void 0||Mt.isReady())&&G.delete(Ct)}),G.size===0){V(T);return}setTimeout(ft,10)}ae.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Lc=null;function Ud(T){Lc&&Lc(T)}function Uu(){os.stop()}function Fu(){os.start()}let os=new Bf;os.setAnimationLoop(Ud),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(T){Lc=T,it.setAnimationLoop(T),T===null?os.stop():os.start()},it.addEventListener("sessionstart",Uu),it.addEventListener("sessionend",Fu),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(T,U);let W=it.enabled===!0&&it.isPresenting===!0,G=R!==null&&(q===null||W)&&R.begin(A,q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(U),U=it.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,U,q),b=J.get(T,S.length),b.init(U),b.state.textureUnits=Yt.getTextureUnits(),S.push(b),pt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?lt.setFromArrayCamera(U):Q.setFromProjectionMatrix(pt,zn,U.reversedDepth),wt=this.localClippingEnabled,rt=K.init(this.clippingPlanes,wt),w=ut.get(T,x.length),w.init(),x.push(w),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Ct=A.xr.getDepthSensingMesh();Ct!==null&&Nc(Ct,U,-1/0,A.sortObjects)}Nc(T,U,0,A.sortObjects),w.finish(),N!==null&&N.updateLights(b.state.lightsArray),A.sortObjects===!0&&w.sort(Bt,Re),ce=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,ce&&Rt.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),rt===!0&&K.beginShadows();let V=b.state.shadowsArray;if(ct.render(V,T,U),rt===!0&&K.endShadows(),(G&&R.hasRenderPass())===!1){let Ct=w.opaque,dt=w.transmissive;if(b.setupLights(),U.isArrayCamera){let Mt=U.cameras;if(dt.length>0)for(let Ot=0,qt=Mt.length;Ot<qt;Ot++){let he=Mt[Ot];zu(Ct,dt,T,he)}ce&&Rt.render(T);for(let Ot=0,qt=Mt.length;Ot<qt;Ot++){let he=Mt[Ot];Ou(w,T,he,he.viewport)}}else dt.length>0&&zu(Ct,dt,T,U),ce&&Rt.render(T),Ou(w,T,U)}q!==null&&B===0&&(Yt.updateMultisampleRenderTarget(q),Yt.updateRenderTargetMipmap(q)),G&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,U),mt.resetDefaultState(),X=-1,j=null,S.pop(),S.length>0?(b=S[S.length-1],Yt.setTextureUnits(b.state.textureUnits),rt===!0&&K.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,N!==null&&N.renderEnd()};function Nc(T,U,W,G){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Ct=U.isArrayCamera?lt:Q;if(!T.frustumCulled||T.intersectsFrustum(Ct)){G&&Dt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(pt);let dt=et.update(T),Mt=T.material;Mt.visible&&w.push(T,dt,Mt,W,Dt.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Ct=U.isArrayCamera?lt:Q;if(!T.frustumCulled||T.intersectsFrustum(Ct)){let dt=et.update(T),Mt=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Dt.copy(T.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Dt.copy(dt.boundingSphere.center)),Dt.applyMatrix4(T.matrixWorld).applyMatrix4(pt)),Array.isArray(Mt)){let Ot=dt.groups;for(let qt=0,he=Ot.length;qt<he;qt++){let It=Ot[qt],le=Mt[It.materialIndex];le&&le.visible&&w.push(T,dt,le,W,Dt.z,It,U)}}else Mt.visible&&w.push(T,dt,Mt,W,Dt.z,null,U)}}}let ft=T.children;for(let Ct=0,dt=ft.length;Ct<dt;Ct++)Nc(ft[Ct],U,W,G)}function Ou(T,U,W,G){let{opaque:V,transmissive:ft,transparent:Ct}=T;b.setupLightsView(W),rt===!0&&K.setGlobalState(A.clippingPlanes,W),G&&ot.viewport(ht.copy(G)),V.length>0&&Zo(V,U,W),ft.length>0&&Zo(ft,U,W),Ct.length>0&&Zo(Ct,U,W),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function zu(T,U,W,G){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let It=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new Qe(1,1,{generateMipmaps:!0,type:It?hn:Dn,minFilter:Fi,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let ft=b.state.transmissionRenderTarget[G.id],Ct=G.viewport||ht;ft.setSize(Ct.z*A.transmissionResolutionScale,Ct.w*A.transmissionResolutionScale);let dt=A.getRenderTarget(),Mt=A.getActiveCubeFace(),Ot=A.getActiveMipmapLevel();A.setRenderTarget(ft),A.getClearColor(Z),gt=A.getClearAlpha(),gt<1&&A.setClearColor(16777215,.5),A.clear(),ce&&Rt.render(W);let qt=A.toneMapping;A.toneMapping=xi;let he=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),rt===!0&&K.setGlobalState(A.clippingPlanes,G),Zo(T,W,G),Yt.updateMultisampleRenderTarget(ft),Yt.updateRenderTargetMipmap(ft),ae.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let le=0,Be=U.length;le<Be;le++){let Te=U[le],{object:be,geometry:fn,material:Pt,group:_n}=Te;if(Pt.side===ke&&be.layers.test(G.layers)){let ve=Pt.side;Pt.side=en,Pt.needsUpdate=!0,Bu(be,W,G,fn,Pt,_n),Pt.side=ve,Pt.needsUpdate=!0,It=!0}}It===!0&&(Yt.updateMultisampleRenderTarget(ft),Yt.updateRenderTargetMipmap(ft))}A.setRenderTarget(dt,Mt,Ot),A.setClearColor(Z,gt),he!==void 0&&(G.viewport=he),A.toneMapping=qt}function Zo(T,U,W){let G=U.isScene===!0?U.overrideMaterial:null;for(let V=0,ft=T.length;V<ft;V++){let Ct=T[V],{object:dt,geometry:Mt,group:Ot}=Ct,qt=Ct.material;qt.allowOverride===!0&&G!==null&&(qt=G),dt.layers.test(W.layers)&&Bu(dt,U,W,Mt,qt,Ot)}}function Bu(T,U,W,G,V,ft){N!==null&&V.isNodeMaterial&&N.setObject(T,V),T.onBeforeRender(A,U,W,G,V,ft),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(A,U,W,G,T,ft),V.transparent===!0&&V.side===ke&&V.forceSinglePass===!1?(V.side=en,V.needsUpdate=!0,A.renderBufferDirect(W,U,G,V,T,ft),V.side=gi,V.needsUpdate=!0,A.renderBufferDirect(W,U,G,V,T,ft),V.side=ke):A.renderBufferDirect(W,U,G,V,T,ft),T.onAfterRender(A,U,W,G,V,ft)}function ku(T){let U=0;for(let W of T)W.texture!==null&&U++;return U}function Ur(T,U,W){U.isScene!==!0&&(U=oe);let G=Vt.get(T),V=b.state.lights,ft=b.state.shadowsArray,Ct=V.state.version,dt=$.getParameters(T,V.state,ft,U,W,b.state.lightProbeGridArray),Mt=$.getProgramCacheKey(dt),Ot=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let qt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=C.get(T.envMap||G.environment,qt),G.envMapRotation=G.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ot===void 0&&(T.addEventListener("dispose",te),Ot=new Map,G.programs=Ot,G.programVariants=new Map);let he=Ot.get(Mt);if(he!==void 0){if(G.currentProgram===he&&G.lightsStateVersion===Ct)return Gu(T,dt),he}else dt.uniforms=$.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,W,dt),T.onBeforeCompile(dt,A),he=$.acquireProgram(dt,Mt),Ot.set(Mt,he),G.uniforms=dt.uniforms;let It=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(It.clippingPlanes=K.uniform),Gu(T,dt),G.needsLights=Bd(T),G.lightsStateVersion=Ct,G.needsLights&&(It.ambientLightColor.value=V.state.ambient,It.sunLights.value=V.state.sun,It.sunLightShadows.value=V.state.sunShadow,It.directionalLights.value=V.state.directional,It.directionalLightShadows.value=V.state.directionalShadow,It.spotLights.value=V.state.spot,It.spotLightShadows.value=V.state.spotShadow,It.rectAreaLights.value=V.state.rectArea,It.ltc_1.value=V.state.rectAreaLTC1,It.ltc_2.value=V.state.rectAreaLTC2,It.pointLights.value=V.state.point,It.pointLightShadows.value=V.state.pointShadow,It.hemisphereLights.value=V.state.hemi,It.sunShadowMatrix.value=V.state.sunShadowMatrix,It.sunShadowCascade.value=V.state.sunShadowCascade,It.directionalShadowMatrix.value=V.state.directionalShadowMatrix,It.spotLightMatrix.value=V.state.spotLightMatrix,It.spotLightMap.value=V.state.spotLightMap,It.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=ku(b.state.lightProbeGridArray),G.currentProgram=he,G.uniformsList=null,he}function Fd(T,U,W,G,V){let ft=Vt.get(T),Ct=ft.currentProgram.id+","+G+","+V,dt=ft.programVariants.get(Ct);return dt===void 0?(dt=Ur(T,U,W),ft.programVariants.set(Ct,dt)):(ft.currentProgram=dt,ft.uniformsList=null,ft.outputColorSpace=G,ft.toneMapping=V),dt}function Hu(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=yr.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Gu(T,U){let W=Vt.get(T);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function Od(T,U,W,G,V){U.isScene!==!0&&(U=oe),Yt.resetTextureUnits();let ft=U.fog,Ct=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,dt=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ue.workingColorSpace,Mt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ot=C.get(G.envMap||Ct,Mt),qt=G.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,he=!!W.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),It=!!W.morphAttributes.position,le=!!W.morphAttributes.normal,Be=!!W.morphAttributes.color,Te=xi;G.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Te=A.toneMapping);let be=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,fn=be!==void 0?be.length:0,Pt=Vt.get(G),_n=b.state.lights;if(rt===!0&&(wt===!0||T!==j)){let Ce=T===j&&G.id===X;K.setState(G,T,Ce)}let ve=!1,as=!1;G.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==_n.state.version||V.isBatchedMesh&&Pt.batching===!1||!V.isBatchedMesh&&Pt.batching===!0||V.isBatchedMesh&&Pt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Pt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Pt.instancing===!1||!V.isInstancedMesh&&Pt.instancing===!0||V.isSkinnedMesh&&Pt.skinning===!1||!V.isSkinnedMesh&&Pt.skinning===!0||V.isInstancedMesh&&Pt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Pt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Pt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Pt.instancingMorph===!1&&V.morphTexture!==null||Pt.envMap!==Ot||G.fog===!0&&Pt.fog!==ft||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==K.numPlanes||Pt.numIntersection!==K.numIntersection)||Pt.vertexAlphas!==qt||Pt.vertexTangents!==he||Pt.morphTargets!==It||Pt.morphNormals!==le||Pt.morphColors!==Be||Pt.morphTargetsCount!==fn||Pt.numLightProbeGrids!==ku(b.state.lightProbeGridArray)?ve=!0:(Pt.outputColorSpace!==dt||Pt.toneMapping!==Te)&&(as=!0):(ve=!0,Pt.__version=G.version);let dn=Pt.currentProgram;(ve===!0||as===!0)&&(dn=as===!0?Fd(G,U,V,dt,Te):Ur(G,U,V),N&&G.isNodeMaterial&&N.onUpdateProgram(G,dn,Pt));let Jo=!1,ki=!1,ls=!1,me=dn.getUniforms(),on=Pt.uniforms;if(ot.useProgram(dn.program)&&(Jo=!0,ki=!0,ls=!0),G.id!==X&&(X=G.id,ki=!0),Jo||j!==T){ot.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),me.setValue(F,"projectionMatrix",T.projectionMatrix),me.setValue(F,"viewMatrix",T.matrixWorldInverse);let $e=me.map.cameraPosition;$e!==void 0&&$e.setValue(F,$t.setFromMatrixPosition(T.matrixWorld)),Se.logarithmicDepthBuffer&&me.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&me.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,ki=!0,ls=!0)}if(Pt.needsLights&&(_n.state.sunShadowMap.length>0&&me.setValue(F,"sunShadowMap",_n.state.sunShadowMap,Yt),_n.state.directionalShadowMap.length>0&&me.setValue(F,"directionalShadowMap",_n.state.directionalShadowMap,Yt),_n.state.spotShadowMap.length>0&&me.setValue(F,"spotShadowMap",_n.state.spotShadowMap,Yt),_n.state.pointShadowMap.length>0&&me.setValue(F,"pointShadowMap",_n.state.pointShadowMap,Yt)),V.isSkinnedMesh){me.setOptional(F,V,"bindMatrix"),me.setOptional(F,V,"bindMatrixInverse");let Ce=V.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),me.setValue(F,"boneTexture",Ce.boneTexture,Yt))}V.isBatchedMesh&&(me.setOptional(F,V,"batchingTexture"),me.setValue(F,"batchingTexture",V._matricesTexture,Yt),me.setOptional(F,V,"batchingIdTexture"),me.setValue(F,"batchingIdTexture",V._indirectTexture,Yt),me.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&me.setValue(F,"batchingColorTexture",V._colorsTexture,Yt));let Yn=W.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&D.update(V,W,dn),(ki||Pt.receiveShadow!==V.receiveShadow)&&(Pt.receiveShadow=V.receiveShadow,me.setValue(F,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(on.envMapIntensity.value=U.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=Zv()),ki){if(me.setValue(F,"toneMappingExposure",A.toneMappingExposure),Pt.needsLights&&zd(on,ls),ft&&G.fog===!0&&at.refreshFogUniforms(on,ft),at.refreshMaterialUniforms(on,G,xt,zt,b.state.transmissionRenderTarget[T.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Ce=M,$e=0;for(let oi of b.state.lightProbeGridArray)oi.texture!==null&&(Ce.textures[$e]=oi.texture,Ce.min[$e]=oi.boundingBox.min,Ce.max[$e]=oi.boundingBox.max,Ce.resolution[$e]=oi.resolution,Ce.intensity[$e]=oi.intensity,$e++);for(let oi in Ce)Ce[oi].length=$e;on.probesSH.value=Ce.textures,on.probesMin.value=Ce.min,on.probesMax.value=Ce.max,on.probesResolution.value=Ce.resolution,on.probesIntensity.value=Ce.intensity}yr.upload(F,Hu(Pt),on,Yt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(yr.upload(F,Hu(Pt),on,Yt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&me.setValue(F,"center",V.center),me.setValue(F,"modelViewMatrix",V.modelViewMatrix),me.setValue(F,"normalMatrix",V.normalMatrix),me.setValue(F,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let Ce=G.uniformsGroups;for(let $e=0,oi=Ce.length;$e<oi;$e++){let Wu=Ce[$e];vt.update(Wu,dn),vt.bind(Wu,dn)}}return dn}function zd(T,U){T.ambientLightColor.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Bd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(T,U,W){let G=Vt.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Vt.get(T.texture).__webglTexture=U,Vt.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:W,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let W=Vt.get(T);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,W=0){q=T,k=U,B=W;let G=null,V=!1,ft=!1;if(T){let dt=Vt.get(T);if(dt.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(F.FRAMEBUFFER,dt.__webglFramebuffer),ht.copy(T.viewport),bt.copy(T.scissor),Kt=T.scissorTest,ot.viewport(ht),ot.scissor(bt),ot.setScissorTest(Kt),X=-1;return}else if(dt.__webglFramebuffer===void 0)Yt.setupRenderTarget(T);else if(dt.__hasExternalTextures)Yt.rebindTextures(T,Vt.get(T.texture).__webglTexture,Vt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let qt=T.depthTexture;if(dt.__boundDepthTexture!==qt){if(qt!==null&&Vt.has(qt)&&(T.width!==qt.image.width||T.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(T)}}let Mt=T.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ft=!0);let Ot=Vt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ot[U])?G=Ot[U][W]:G=Ot[U],V=!0):T.samples>0&&Yt.useMultisampledRTT(T)===!1?G=Vt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ot)?G=Ot[W]:G=Ot,ht.copy(T.viewport),bt.copy(T.scissor),Kt=T.scissorTest}else ht.copy(Gt).multiplyScalar(xt).round(),bt.copy(se).multiplyScalar(xt).round(),Kt=de;if(W!==0&&(G=I),ot.bindFramebuffer(F.FRAMEBUFFER,G)&&ot.drawBuffers(T,G),ot.viewport(ht),ot.scissor(bt),ot.setScissorTest(Kt),V){let dt=Vt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,dt.__webglTexture,W)}else if(ft){let dt=U;for(let Mt=0;Mt<T.textures.length;Mt++){let Ot=Vt.get(T.textures[Mt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Mt,Ot.__webglTexture,W,dt)}}else if(T!==null&&W!==0){let dt=Vt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,dt.__webglTexture,W)}X=-1};function Vu(T){let U=Vt.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=Se.textureFormatReadable(T.format),U.__typeReadable=Se.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,W,G,V,ft,Ct,dt=0){if(!(T&&T.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Mt=Mt[Ct]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Ot=ot.getBoundFramebuffer(F.READ_FRAMEBUFFER);ot.bindFramebuffer(F.READ_FRAMEBUFFER,Mt);try{let qt=T.textures[dt],he=qt.format,It=qt.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+dt);let le=Vu(qt);if(le.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-G&&W>=0&&W<=T.height-V&&F.readPixels(U,W,G,V,st.convert(he),st.convert(It),ft)}finally{ot.bindFramebuffer(F.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(T,U,W,G,V,ft,Ct,dt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Mt=Mt[Ct]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(U>=0&&U<=T.width-G&&W>=0&&W<=T.height-V){let Ot=ot.getBoundFramebuffer(F.READ_FRAMEBUFFER);ot.bindFramebuffer(F.READ_FRAMEBUFFER,Mt);let qt=T.textures[dt],he=qt.format,It=qt.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+dt);let le=Vu(qt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Be),F.bufferData(F.PIXEL_PACK_BUFFER,ft.byteLength,F.STREAM_READ),F.readPixels(U,W,G,V,st.convert(he),st.convert(It),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(F.READ_FRAMEBUFFER,Ot);let Te=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await lf(F,Te,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Be),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ft),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Be),F.deleteSync(Te),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,W=0){let G=Math.pow(2,-W),V=Math.floor(T.image.width*G),ft=Math.floor(T.image.height*G),Ct=U!==null?U.x:0,dt=U!==null?U.y:0;Yt.setTexture2D(T,0),ot.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,Ct,dt,V,ft),ot.unbindTexture()},this.copyTextureToTexture=function(T,U,W=null,G=null,V=0,ft=0){let Ct,dt,Mt,Ot,qt,he,It,le,Be,Te=T.isCompressedTexture?T.mipmaps[ft]:T.image;if(W!==null)Ct=W.max.x-W.min.x,dt=W.max.y-W.min.y,Mt=W.isBox3?W.max.z-W.min.z:1,Ot=W.min.x,qt=W.min.y,he=W.isBox3?W.min.z:0;else{let me=Math.pow(2,-V);Ct=Math.floor(T.width*me),dt=Math.floor(T.height*me),T.isDataArrayTexture?Mt=Te.depth:T.isData3DTexture?Mt=Math.floor(Te.depth*me):Mt=1,Ot=0,qt=0,he=0}G!==null?(It=G.x,le=G.y,Be=G.z):(It=0,le=0,Be=0);let be=st.convert(U.format),fn=st.convert(U.type),Pt;U.isData3DTexture?(Yt.setTexture3D(U,0),Pt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Yt.setTexture2DArray(U,0),Pt=F.TEXTURE_2D_ARRAY):(Yt.setTexture2D(U,0),Pt=F.TEXTURE_2D),ot.activeTexture(F.TEXTURE0),ot.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),ot.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ot.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let _n=ot.getParameter(F.UNPACK_ROW_LENGTH),ve=ot.getParameter(F.UNPACK_IMAGE_HEIGHT),as=ot.getParameter(F.UNPACK_SKIP_PIXELS),dn=ot.getParameter(F.UNPACK_SKIP_ROWS),Jo=ot.getParameter(F.UNPACK_SKIP_IMAGES);ot.pixelStorei(F.UNPACK_ROW_LENGTH,Te.width),ot.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Te.height),ot.pixelStorei(F.UNPACK_SKIP_PIXELS,Ot),ot.pixelStorei(F.UNPACK_SKIP_ROWS,qt),ot.pixelStorei(F.UNPACK_SKIP_IMAGES,he);let ki=T.isDataArrayTexture||T.isData3DTexture,ls=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let me=Vt.get(T),on=Vt.get(U),Yn=Vt.get(me.__renderTarget),Ce=Vt.get(on.__renderTarget);ot.bindFramebuffer(F.READ_FRAMEBUFFER,Yn.__webglFramebuffer),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let $e=0;$e<Mt;$e++)ki&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Vt.get(T).__webglTexture,V,he+$e),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Vt.get(U).__webglTexture,ft,Be+$e)),F.blitFramebuffer(Ot,qt,Ot+Ct,qt+dt,It,le,It+Ct,le+dt,F.DEPTH_BUFFER_BIT,F.NEAREST);ot.bindFramebuffer(F.READ_FRAMEBUFFER,null),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Vt.has(T)){let me=Vt.get(T),on=Vt.get(U);ot.bindFramebuffer(F.READ_FRAMEBUFFER,O),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let Yn=0;Yn<Mt;Yn++)ki?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,me.__webglTexture,V,he+Yn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,me.__webglTexture,V),ls?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,on.__webglTexture,ft,Be+Yn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,on.__webglTexture,ft),V!==0?F.blitFramebuffer(Ot,qt,Ot+Ct,qt+dt,It,le,It+Ct,le+dt,F.COLOR_BUFFER_BIT,F.NEAREST):ls?F.copyTexSubImage3D(Pt,ft,It,le,Be+Yn,Ot,qt,Ct,dt):F.copyTexSubImage2D(Pt,ft,It,le,Ot,qt,Ct,dt);ot.bindFramebuffer(F.READ_FRAMEBUFFER,null),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ls?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Pt,ft,It,le,Be,Ct,dt,Mt,be,fn,Te.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Pt,ft,It,le,Be,Te.width,Te.height,Mt,be,Te.data):F.texSubImage3D(Pt,ft,It,le,Be,Ct,dt,Mt,be,fn,Te):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ft,It,le,Ct,dt,be,fn,Te.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ft,It,le,Te.width,Te.height,be,Te.data):F.texSubImage2D(F.TEXTURE_2D,ft,It,le,Ct,dt,be,fn,Te);ot.pixelStorei(F.UNPACK_ROW_LENGTH,_n),ot.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ve),ot.pixelStorei(F.UNPACK_SKIP_PIXELS,as),ot.pixelStorei(F.UNPACK_SKIP_ROWS,dn),ot.pixelStorei(F.UNPACK_SKIP_IMAGES,Jo),ft===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Pt),ot.unbindTexture()},this.initRenderTarget=function(T){Vt.get(T).__webglFramebuffer===void 0&&Yt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Yt.setTextureCube(T,0):T.isData3DTexture?Yt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Yt.setTexture2DArray(T,0):Yt.setTexture2D(T,0),ot.unbindTexture()},this.resetState=function(){k=0,B=0,q=null,ot.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var Lo=i=>new Lt(i),Ae={uT:{value:0},uW:{value:0},uKeyDir:{value:new L(-.45,.75,.5).normalize()},uKeyCol:{value:Lo("#c4d2ff")},uAmb:{value:Lo("#3a4380")},uRimCol:{value:Lo("#8ea4ff")},uRed:{value:new Zt(0,1,0,0)},uBlue:{value:new Zt(0,1,0,0)},uColA:{value:new L(1,.055,.1)},uColB:{value:new L(.06,.34,1)},uFlash:{value:0},uFogNear:{value:Lo("#0e1330")},uFogFar:{value:Lo("#1e2250")},uFogD:{value:.0125},uRift:{value:0},uClear:{value:0},uRes:{value:new tt(1920,1080)}},Ze=`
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
`,Ie=`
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
`,He=(i={})=>({...Ae,...i});var Jv="varying vec2 vU; void main(){vU=uv; gl_Position=vec4(position.xy,0.,1.);}",ne=i=>({value:i});function $i(i,t=!0){return new ye({transparent:!0,depthWrite:!1,side:ke,...i,blending:cl,blendSrc:t?gr:yo,blendDst:t?gr:xr,blendSrcAlpha:hl,blendDstAlpha:t?gr:xr})}var sc=class{constructor(t,{samples:e=4}={}){this.r=t,this.cam=new fr(-1,1,1,-1,0,1),this.quad=new jt(new Ln(2,2)),this.quad.frustumCulled=!1,this.scene=new ps,this.scene.add(this.quad);let n=(r={})=>new Qe(4,4,{type:hn,depthBuffer:!1,...r});this.main=n({depthBuffer:!0,samples:e}),this.main.depthTexture=new ti(4,4),this.main.depthTexture.type=Un,this.fx=n(),this.down=Array.from({length:6},()=>n()),this.up=Array.from({length:5},()=>n()),this.prevVP=new Tt,this.vp=new Tt,this.has=!1,this.p={blur:ne(1),radial:ne(0),focus:ne(new tt(.5,.5)),waves:ne([0,1,2].map(()=>new Zt)),lens:ne(new Zt(.5,.5,0,.1)),bloom:ne(.85),exposure:ne(1),ca:ne(0),impact:ne(0),impA:ne(new Lt(0,0,0)),impB:ne(new Lt(1,1,1)),impT:ne(.35),lines:ne(0),lineCol:ne(new Lt(1,1,1)),flash:ne(0),flashCol:ne(new Lt(1,1,1)),fade:ne(0),bars:ne(.128),grain:ne(.032),split:ne(0),desat:ne(0),hazard:ne(0),tintL:ne(new L(1,1,1)),drops:ne(0)};let s=this.p;this.mFx=this.mat({tC:ne(null),tD:ne(null),uInv:ne(new Tt),uPrev:ne(this.prevVP),uNF:ne(new tt(.1,400)),uRes:Ae.uRes,uT:Ae.uT,uBlur:s.blur,uRadial:s.radial,uFocus:s.focus,uWaves:s.waves,uLens:s.lens,uSplit:s.split,uInkK:ne(1)},`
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
        gl_FragColor=vec4(max(c,0.),c0.a); }`),this.mPre=this.mat({tC:ne(null),uPx:ne(new tt)},`uniform sampler2D tC; uniform vec2 uPx;
      vec3 s(vec2 o){ vec3 c=min(texture2D(tC,vU+o*uPx).rgb,vec3(18.)); float l=max(c.r,max(c.g,c.b)); return c*smoothstep(.55,1.25,l)/(1.+l*.04); }
      void main(){ gl_FragColor=vec4((s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.25,1.); }`),this.mDown=this.mat({tC:ne(null),uPx:ne(new tt)},`uniform sampler2D tC; uniform vec2 uPx; vec3 s(float x,float y){return texture2D(tC,vU+vec2(x,y)*uPx).rgb;}
      void main(){ vec3 c=s(0.,0.)*.125+(s(-2.,-2.)+s(2.,-2.)+s(-2.,2.)+s(2.,2.))*.03125+(s(-2.,0.)+s(2.,0.)+s(0.,-2.)+s(0.,2.))*.0625+(s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.))*.125; gl_FragColor=vec4(c,1.);} `),this.mUp=this.mat({tC:ne(null),tB:ne(null),uPx:ne(new tt),uK:ne(1)},`uniform sampler2D tC,tB; uniform vec2 uPx; uniform float uK; vec3 s(float x,float y){return texture2D(tC,vU+vec2(x,y)*uPx).rgb;}
      void main(){ vec3 c=s(0.,0.)*.25+(s(-1.,0.)+s(1.,0.)+s(0.,-1.)+s(0.,1.))*.125+(s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.))*.0625; gl_FragColor=vec4(texture2D(tB,vU).rgb+c*uK,1.);} `),this.mFin=this.mat({tC:ne(null),tB:ne(null),uRes:Ae.uRes,uT:Ae.uT,uFlashL:Ae.uFlash,uBloom:s.bloom,uExp:s.exposure,uCA:s.ca,uImp:s.impact,uA:s.impA,uB:s.impB,uImpT:s.impT,uLines:s.lines,uLineCol:s.lineCol,uFocus:s.focus,uFl:s.flash,uFlCol:s.flashCol,uFade:s.fade,uBars:s.bars,uGrain:s.grain,uSplit:s.split,uDesat:s.desat,uDrops:s.drops},`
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
        gl_FragColor=vec4(c,1.); }`)}mat(t,e){return new ye({uniforms:t,vertexShader:Jv,fragmentShader:`precision highp float; varying vec2 vU; ${Ze}
${e}`,depthTest:!1,depthWrite:!1,blending:Di})}resize(t,e){this.w=t,this.h=e,this.main.setSize(t,e),this.fx.setSize(t,e),Ae.uRes.value.set(t,e);let n=t,s=e;this.down.forEach((r,o)=>{n=Math.max(2,n>>1),s=Math.max(2,s>>1),r.setSize(n,s),o<5&&this.up[o].setSize(n,s)})}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e=null,{cut:n=!1,dtScale:s=1}={}){let{mFx:r,mPre:o,mDown:a,mUp:l,mFin:c,down:h,up:u}=this;this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),(n||!this.has)&&this.prevVP.copy(this.vp),this.has=!0;let f=r.uniforms;f.tC.value=this.main.texture,f.tD.value=this.main.depthTexture,f.uInv.value.copy(this.vp).invert(),f.uNF.value.set(t.near,t.far);let p=this.p.blur.value;this.p.blur.value=p*s,this.pass(r,this.fx),this.p.blur.value=p;let g=this.fx,v=(d,m)=>d.value.set(1/m.width,1/m.height);o.uniforms.tC.value=g.texture,v(o.uniforms.uPx,g),this.pass(o,h[0]);for(let d=1;d<6;d++)a.uniforms.tC.value=h[d-1].texture,v(a.uniforms.uPx,h[d-1]),this.pass(a,h[d]);g=h[5];for(let d=4;d>=0;d--)l.uniforms.tC.value=g.texture,l.uniforms.tB.value=h[d].texture,l.uniforms.uK.value=1,v(l.uniforms.uPx,g),this.pass(l,u[d]),g=u[d];c.uniforms.tC.value=this.fx.texture,c.uniforms.tB.value=u[0].texture,this.pass(c,e),this.prevVP.copy(this.vp)}};var Fn=Math.PI*2,V2=Math.PI/180,Ve=(i,t=0,e=1)=>i<t?t:i>e?e:i,fe=(i,t,e)=>i+(t-i)*e,No=(i,t,e)=>{let n=Ve((e-i)/(t-i));return n*n*(3-2*n)};var zi={lin:i=>i,io:i=>i*i*(3-2*i),in:i=>i*i*i,out:i=>1-Math.pow(1-i,3),snap:i=>1-Math.pow(1-i,5),whip:i=>i<.5?16*i**5:1-Math.pow(-2*i+2,5)/2,back:i=>1+2.2*Math.pow(i-1,3)+1.2*Math.pow(i-1,2),hold:()=>0};function un(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var au=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},Ue=(i,t=0)=>{let e=Math.floor(i),n=i-e,s=n*n*(3-2*n);return fe(au(e+t*57),au(e+1+t*57),s)*2-1};function lu(i){return t=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<i[e][0]){let[n,s]=i[e-1],[r,o,a="io"]=i[e];return fe(s,o,zi[a]((t-n)/(r-n)))}return i[i.length-1][1]}}var Fo=["hips","spine","chest","neck","head","armL","foreL","fistL","openL","thighL","shinL","footL","armR","foreR","fistR","openR","thighR","shinR","footR"],Fe=Object.fromEntries(Fo.map((i,t)=>[i,t])),td={hipY:.97,spineY:1.07,chestY:1.22,neckY:1.455,headY:1.525,shX:.175,shY:1.415,hipX:.092,hipJ:.935,uArm:.285,fArm:.255,thigh:.43,shin:.42,ankle:.085};function Oo(i={}){let t={...td,...i},e=t,n=t.hipJ-t.thigh,s=t.shY-t.uArm-t.fArm,r={hips:[0,e.hipY,0],spine:[0,e.spineY,0],chest:[0,e.chestY,0],neck:[0,e.neckY,-.008],head:[0,e.headY,.004]};for(let[o,a]of[["L",1],["R",-1]])r["arm"+o]=[a*e.shX,e.shY,0],r["fore"+o]=[a*e.shX,e.shY-e.uArm,0],r["fist"+o]=r["open"+o]=[a*e.shX,s,0],r["thigh"+o]=[a*e.hipX,e.hipJ,0],r["shin"+o]=[a*e.hipX,n,0],r["foot"+o]=[a*e.hipX,e.ankle,0];return{D:t,REST:r,head:i.head??Kv}}var Kv=1.12,wr=Oo(),$v=wr.REST,hc={p:[0,0,0],yaw:[0],tilt:[0,0,0],hip:[0,0,0],hr:[0,0,0],sp:[0,0,0],hd:[0,0,0],hl:[.07,-.5,.06],hr_:[.07,-.5,.06],el:[.45,-.3,-.85],er:[.45,-.3,-.85],sd:[.1,-.35,.9],fl:[.13,0,.02,.25,0],fr:[.13,0,-.04,.35,0],kn:[.18,.18],two:[0],open:[0,0],plant:[1],limp:[0]},hu=Object.keys(hc),Ft=(i={},t=hc)=>{let e={};for(let n of hu)e[n]=(i[n]??t[n]).slice();return e};function uu(i,t,e,n){for(let s of hu){let r=i[s],o=t[s],a=n[s];for(let l=0;l<a.length;l++)a[l]=r[l]+(o[l]-r[l])*e}return n}var ln=()=>new L,br=()=>new Tt,Es=br(),ac=br(),q2=new Mn,jv=new tn(0,0,0,"YXZ"),Qv=ln(),rc=ln(),t_=ln(),ws=ln(),cc=ln(),ji=ln(),cu=ln(),Do=ln(),Kf=new L(1,1,1),$f=new L(1e-4,1e-4,1e-4),lc=(i,t,e=1)=>i.makeRotationFromEuler(jv.set(t[0]*e,t[1]*e,t[2]*e)),oc=(i,t,e,n,s)=>i.copy(t).multiply(Es.makeTranslation(e[0],e[1],e[2])).multiply(lc(ac,n,s));function jf(i,t,e,n){return ji.subVectors(t,e).normalize(),cu.copy(n).addScaledVector(ji,-n.dot(ji)).normalize(),cc.crossVectors(ji,cu),i.makeBasis(cc,ji,cu).setPosition(t)}function Qf(i,t,e,n,s,r,o,a,l){ws.subVectors(s,n);let c=Ve(ws.length(),Math.abs(r-o)+.02,(r+o)*.998);ws.normalize(),Do.copy(a).addScaledVector(ws,-a.dot(ws)).normalize();let h=(r*r+c*c-o*o)/(2*r*c),u=Math.sqrt(Math.max(0,1-h*h)),f=t_.copy(n).addScaledVector(ws,r*h).addScaledVector(Do,r*u).clone();e.copy(n).addScaledVector(ws,c),Do.multiplyScalar(l),jf(i,n,f,Do),jf(t,f,e,Do)}var Uo=class{constructor(t=1,e=wr){this.scale=t,this.body=e,this.m=Fo.map(()=>br()),this.base=br(),this.sword=br(),this.end=ln()}get(t){return this.m[Fe[t]]}point(t,e,n=ln()){return n.set(e[0],e[1],e[2]).applyMatrix4(this.get(t))}solve(t){let{m:e,base:n}=this,s=this.scale,r=this.body.D,o=this.body.head;n.makeTranslation(t.p[0],t.p[1],t.p[2]).multiply(Es.makeRotationY(t.yaw[0])).multiply(Es.makeScale(s,s,s));let a=r.hipY+t.hip[1];if(t.plant[0]>.5){let u=(r.thigh+r.shin)*.985;for(let[f,p]of[[t.fl,1],[t.fr,-1]]){let g=f[0]*p-(t.hip[0]+r.hipX*p),v=f[2]-t.hip[2],d=Math.sqrt(Math.max(.04,u*u-g*g-v*v))+r.ankle+f[1]+(r.hipY-r.hipJ);a=Math.min(a,d)}}n.multiply(Es.makeTranslation(t.hip[0],a,t.hip[2])).multiply(lc(ac,t.tilt));let l=e[Fe.hips].copy(n).multiply(lc(ac,t.hr));n.multiply(Es.makeTranslation(-t.hip[0],-a,-t.hip[2])),oc(e[Fe.spine],l,[0,r.spineY-r.hipY,0],t.sp,.45);let c=oc(e[Fe.chest],e[Fe.spine],[0,r.chestY-r.spineY,0],t.sp,.55);oc(e[Fe.neck],c,[0,r.neckY-r.chestY,-.008],t.hd,.35),oc(e[Fe.head],e[Fe.neck],[0,r.headY-r.neckY,.012],t.hd,.65).scale(rc.set(o,o,o)),this.arm("R",-1,t.hr_,t.er,t,null);let h=t.two[0]>.01?Qv.set(0,-.075,-.115).applyMatrix4(e[Fe.fistR]).clone():null;return this.arm("L",1,t.hl,t.el,t,h),this.leg("L",1,t.fl,t.kn[0]),this.leg("R",-1,t.fr,t.kn[1]),this}arm(t,e,n,s,r,o){let{m:a}=this,l=a[Fe.chest],c=this.scale,h=this.body.D,u=Math.hypot(n[0],n[1],n[2])||1,f=Ve(n[1]/u+.2)*.045,p=ln().set(e*(h.shX+Ve(n[0]/u)*.01),h.shY-h.chestY+f,Ve(n[2]/u)*.03).applyMatrix4(l),g=ln().set(e*(h.shX+n[0]),h.shY-h.chestY+n[1],n[2]).applyMatrix4(l);if(o){let y=rc.subVectors(p,o).normalize().multiplyScalar(.075*c).add(o);g.lerp(y,r.two[0])}let v=ln().set(e*s[0],s[1],s[2]).transformDirection(l);Qf(a[Fe["arm"+t]],a[Fe["fore"+t]],this.end,p,g,h.uArm*c,h.fArm*c,v,-1);let d=a[Fe["fore"+t]],m=br();if(ji.setFromMatrixColumn(d,1).normalize(),t==="R"||r.two[0]>.5){let y=ln().set(-r.sd[0],r.sd[1],r.sd[2]).normalize().transformDirection(l),M=ln().copy(ji).addScaledVector(y,-ji.dot(y));M.lengthSq()<.05&&M.setFromMatrixColumn(d,2).negate().addScaledVector(y,0),M.addScaledVector(y,-M.dot(y)).normalize(),cc.crossVectors(M,y),m.makeBasis(cc,M,y)}else m.extractRotation(d);m.setPosition(this.end).multiply(Es.makeScale(c,c,c));let _=r.open[t==="L"?0:1]>.5;a[Fe["fist"+t]].copy(m).scale(_?$f:Kf),a[Fe["open"+t]].copy(m).scale(_?Kf:$f),t==="R"&&this.sword.copy(m).multiply(Es.makeTranslation(0,-.075,0));for(let y of["arm","fore"])a[Fe[y+t]].scale(rc.set(c,c,c))}leg(t,e,n,s){let{m:r,base:o}=this,a=this.scale,l=this.body.D,c=ln().set(e*l.hipX,l.hipJ-l.hipY,0).applyMatrix4(r[Fe.hips]),h=ln().set(e*n[0],l.ankle+n[1],n[2]).applyMatrix4(o),u=e*n[3],f=ln().set(Math.sin(u)*.8+e*s,.12,Math.cos(u)).transformDirection(o);Qf(r[Fe["thigh"+t]],r[Fe["shin"+t]],this.end,c,h,l.thigh*a,l.shin*a,f,1),r[Fe["foot"+t]].copy(o).setPosition(this.end).multiply(lc(ac,[n[4],u,0]));for(let p of["thigh","shin"])r[Fe[p+t]].scale(rc.set(a,a,a))}};function zo(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new xe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=ed(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let v=0;v<o[h].length;++v)p.push(o[h][v][f]);let g=ed(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function ed(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?gn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ee(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<e;g++){let v=h.getComponent(f,g);a.setComponent(f+u,g,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var e_=new Float64Array(1),J2=new Int32Array(e_.buffer);var n_=(i,t,e)=>new L(i,t,e);var nd=(i={})=>new ye({uniforms:He(),vertexColors:!1,side:ke,...i,vertexShader:`attribute vec3 aC; attribute float aE; varying vec3 vC,vN,vP; varying float vE;
   void main(){ vC=aC; vE=aE; mat4 m=modelMatrix; 
   #ifdef USE_INSTANCING
    m=modelMatrix*instanceMatrix;
   #endif
   vec4 w=m*vec4(position,1.); vN=normalize(mat3(m)*normal); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`precision highp float; ${Ze}${Ie} varying vec3 vC,vN,vP; varying float vE;
   void main(){ vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N; float n=vn3(vP*2.3)*.5+vn3(vP*7.)*.3;
    float l=smoothstep(.48,.54,dot(N,uKeyDir)*.5+.5+(n-.4)*.3); vec3 c=vC*(mix(vec3(.22,.23,.42),vec3(.72,.78,1.),l))*(.7+.5*n);
    c+=vec3(.10,.12,.26)*smoothstep(.75,.95,N.y)*(.3+.7*n)*.5;
    for(int i=0;i<2;i++){ vec4 L=i==0?uRed:uBlue; vec3 C=i==0?CRIM:AZUR; vec3 d=L.xyz-vP; float r=length(d); d/=r; c+=(vC*1.5+.03)*C*(L.w/(1.+L.w*.15))/(1.+r*r*.09)*.6*(.25+smoothstep(.0,.08,dot(N,d)+(n-.4)*.4)*1.2); }
    c+=(vC+.05)*uFlash*vec3(.9,1.,1.4)*smoothstep(.0,.05,dot(N,normalize(vec3(.4,.8,-.4))));
    c+=vC*vE*2.6; gl_FragColor=vec4(applyFog(c,vP),1.); }`});function rn(i,t,e=0){i=i.index?i.toNonIndexed():i;let n=new Lt(t),s=i.attributes.position.count,r=new Float32Array(s*3),o=new Float32Array(s).fill(e);for(let a=0;a<s;a++)r.set([n.r,n.g,n.b],a*3);return i.setAttribute("aC",new Ee(r,3)),i.setAttribute("aE",new Ee(o,1)),i.deleteAttribute("uv"),i}function uc(i,t=1){let e=new mo(t,1),n=e.attributes.position;for(let s=0;s<n.count;s++){let r=n_().fromBufferAttribute(n,s),o=.72+.5*Math.abs(Math.sin(r.x*3.1+i)*Math.cos(r.y*2.7+i*2)+Math.sin(r.z*4+i))*.6;r.multiplyScalar(o),r.y*=.75,n.setXYZ(s,r.x,r.y,r.z)}return e.computeVertexNormals(),e}var Qi=(i,t,e,n)=>i.setAttribute(t,new Bn(new Float32Array(e),n)),id=i=>{let t=new Ni;return t.setAttribute("position",new kt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.instanceCount=i,t},sd={red:[1,.08,.12],blue:[.1,.45,1],white:[1,.95,.9],hot:[1,.45,.25],ice:[.55,.85,1],violet:[.6,.25,1],water:[.35,.42,.7],dust:[.3,.32,.5]},fc=class extends we{constructor(t){super(),this.W=t,this.R=un(99),this.s={p:[],v:[],c:[],k:[]},this.d={p:[],v:[],c:[],k:[]},this.rocks=[]}dir(t,e){let{R:n}=this,s=n()*Fn,r=fe(1,-1,n()*e),o=Math.sqrt(1-r*r);return new L(Math.cos(s)*o,Math.sin(s)*o,r).applyQuaternion(new Mn().setFromUnitVectors(new L(0,0,1),new L(...t).normalize()))}sparks(t,e,{n=60,axis:s=[0,1,0],spread:r=1,speed:o=[3,12],life:a=[.25,.8],size:l=[.008,.02],color:c="hot",grav:h=9,drag:u=1.6,kind:f=0,jitter:p=.05,dur:g=0,power:v=3}={}){let{R:d,s:m}=this,_=sd[c];for(let y=0;y<n;y++){let M=this.dir(s,r),w=fe(o[0],o[1],d()**1.6),b=()=>(d()-.5)*2*p,x=t+d()*g,S=typeof e=="function"?e(x):e;m.p.push(S[0]+b(),S[1]+b(),S[2]+b(),this.W(x)),m.v.push(M.x*w,M.y*w,M.z*w,fe(a[0],a[1],d()));let R=v*(.6+d()*.8);m.c.push(_[0]*R,_[1]*R,_[2]*R,fe(l[0],l[1],d())),m.k.push(u,h,f,d())}}dust(t,e,{n=24,axis:s=[0,1,0],spread:r=.5,speed:o=[1,5],life:a=[.7,1.6],size:l=[.25,.8],color:c="dust",ring:h=0,rise:u=.5,drag:f=2.6,jitter:p=.2,dur:g=0,alpha:v=.85}={}){let{R:d,d:m}=this,_=sd[c];for(let y=0;y<n;y++){let M=t+d()*g,w=typeof e=="function"?e(M):e,b;if(h){let S=d()*Fn,R=fe(o[0],o[1],d());b=new L(Math.cos(S)*R,(.1+d()*.25)*R*h,Math.sin(S)*R)}else b=this.dir(s,r).multiplyScalar(fe(o[0],o[1],d()));let x=()=>(d()-.5)*2*p;m.p.push(w[0]+x(),Math.max(.05,w[1]+x()),w[2]+x(),this.W(M)),m.v.push(b.x,b.y,b.z,fe(a[0],a[1],d())),m.c.push(..._,fe(l[0],l[1],d())),m.k.push(f,u,v,d())}}debris(t,e,{n=14,axis:s=[0,1,0],spread:r=.55,speed:o=[3,9],size:a=[.05,.22],life:l=4,jitter:c=.3}={}){let{R:h}=this;for(let u=0;u<n;u++){let f=()=>(h()-.5)*2*c;this.rocks.push({w:this.W(t),p:[e[0]+f(),Math.max(.05,e[1]+f()*.3),e[2]+f()],v:this.dir(s,r).multiplyScalar(fe(o[0],o[1],h())),s:fe(a[0],a[1],h()**2),r:[h()*6,h()*6,(h()-.5)*16],life:l})}}build(){let{s:t,d:e}=this,n=id(t.p.length/4);Qi(n,"iP",t.p,4),Qi(n,"iV",t.v,4),Qi(n,"iC",t.c,4),Qi(n,"iK",t.k,4),this.sp=new jt(n,$i({uniforms:He(),vertexShader:`${Ie} attribute vec4 iP,iV,iC,iK; varying vec2 vU; varying vec4 vC;
      vec3 at(float t){ float k=iK.x; vec3 p=iP.xyz+iV.xyz*(1.-exp(-k*t))/k; p.y-=iK.y*t*t*.5*(iK.z>.5?-1.:1.); if(iK.z>.5) p+=vec3(sin(t*3.+iK.w*40.),0.,cos(t*2.6+iK.w*31.))*.16*t; if(iK.z<.5&&p.y<.02){ p.y=.02+abs(p.y)*.28; } return p; }
      void main(){ float t=uW-iP.w; float l=t/iV.w; if(l<0.||l>1.){ gl_Position=vec4(2.); return; } vec3 p=at(t); vec4 a=viewMatrix*vec4(p,1.); float fade=(1.-l)*(1.-l*.4); vU=position.xy; vC=vec4(iC.rgb*fade,1.);
       if(iK.z<.5){ vec4 b=viewMatrix*vec4(at(max(0.,t-.032)),1.); vec2 s=a.xy-b.xy; float L=length(s); s=L>1e-4?s/L:vec2(0.,1.); vec4 q=mix(b,a,position.y*.5+.5); q.xy+=vec2(-s.y,s.x)*position.x*max(iC.w*smoothstep(.0,3.2,-a.z)*.8,-a.z*.0011)*(1.-l*.6)+s*position.y*iC.w*.5; gl_Position=projectionMatrix*q; }
       else { a.xy+=position.xy*max(iC.w*smoothstep(.0,2.6,-a.z),-a.z*.0014)*(.7+.5*sin(t*20.+iK.w*50.)); gl_Position=projectionMatrix*a; } }`,fragmentShader:"precision highp float; varying vec2 vU; varying vec4 vC; void main(){ float r=length(vU*vec2(1.,.9)); float a=smoothstep(1.,.2,r); gl_FragColor=vec4(vC.rgb*a+vec3(.5)*smoothstep(.45,.0,r)*max(vC.r,vC.b)*.35,a); }"}));let s=id(e.p.length/4);Qi(s,"iP",e.p,4),Qi(s,"iV",e.v,4),Qi(s,"iC",e.c,4),Qi(s,"iK",e.k,4),this.du=new jt(s,$i({uniforms:He(),vertexShader:`${Ie} attribute vec4 iP,iV,iC,iK; varying vec2 vU; varying vec4 vC; varying vec3 vP; varying vec3 vL; void main(){ float t=uW-iP.w; float l=t/iV.w; if(l<0.||l>1.){ gl_Position=vec4(2.); return; } vec3 p=iP.xyz+iV.xyz*(1.-exp(-iK.x*t))/iK.x; p.y+=iK.y*t; float s=iC.w*(.45+1.5*(1.-exp(-t*3.2))); p.y=max(p.y,s*.35); vP=p; vL=vec3(l,iK.w,iK.z); vU=position.xy; vC=iC; vec4 q=viewMatrix*vec4(p,1.); float a=iK.w*6.28+t*.5*(iK.w-.5); q.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*s; gl_Position=projectionMatrix*q; }`,fragmentShader:`precision highp float; ${Ze}${Ie} varying vec2 vU; varying vec4 vC; varying vec3 vP,vL; void main(){ float r=length(vU); float n=fbm(vU*1.9+vL.y*37.); float n2=fbm(vU*1.9+vL.y*37.+vec2(-.16,.24)); float d=1.-r+(n-.5)*.95-vL.x*vL.x*.95; float a=smoothstep(.10,.17,d); if(a<.01) discard; float lit=smoothstep(.0,.03,n-n2+(vU.y*.12)); vec3 c=vC.rgb*mix(vec3(.09,.09,.18),vec3(.30,.32,.48),lit); for(int i=0;i<2;i++){ vec4 L=i==0?uRed:uBlue; vec3 q=L.xyz-vP; c+=(i==0?CRIM:AZUR)*(L.w/(1.+L.w*.45))*(.07+.30*lit)/(1.+dot(q,q)*.12); } c+=uFlash*vec3(.3,.35,.55)*(.3+lit); a*=vL.z*(1.-smoothstep(.6,1.,vL.x))*smoothstep(1.6,4.2,distance(vP,cameraPosition)); gl_FragColor=vec4(applyFog(c,vP),a); }`},!1)),this.du.renderOrder=3,this.sp.renderOrder=7,this.mesh=new gs(rn(uc(3,1),"#343a5a"),nd(),Math.max(1,this.rocks.length)),this.mesh.instanceMatrix.setUsage(_r);for(let r of[this.du,this.sp,this.mesh])r.frustumCulled=!1,this.add(r);this.tmp={m:new Tt,p:new L,q:new Mn,e:new tn,s:new L}}update(t,e){let{tmp:{m:n,p:s,q:r,e:o,s:a}}=this,l=0;for(let c of this.rocks){let h=t-c.w;if(h<0||h>c.life)continue;let u=(c.v.y+Math.sqrt(c.v.y*c.v.y+22*Math.max(0,c.p[1])))/11,f=Math.min(h,u),p=h>u?(1-Math.exp(-(h-u)*5))*.12:0;s.set(c.p[0]+c.v.x*(f+p),Math.max(c.s*.3,c.p[1]+c.v.y*f-5.5*f*f),c.p[2]+c.v.z*(f+p)),o.set(c.r[0]+c.r[2]*f,c.r[1],c.r[2]*f*.7),n.compose(s,r.setFromEuler(o),a.setScalar(c.s*Math.min(1,(c.life-h)*2)*No(.8+c.s*3,1.8+c.s*6,s.distanceTo(e)))),this.mesh.setMatrixAt(l++,n)}this.mesh.count=l,this.mesh.instanceMatrix.needsUpdate=!0}};var i_=`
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
}`,s_=`
precision highp float;
${Ze}${Ie}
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
}`,r_=`
precision highp float; ${Ie} varying vec3 vN, vP, vC, vAux, vR; uniform vec3 uInk; uniform float uMask;
void main(){ vec3 c=mix(uInk,vC*.10,.5); bool skin=vAux.x>4.5&&vAux.x<5.5||vAux.x>1.5&&vAux.x<2.5; if(skin) c=vec3(.10,.022,.035);
 c+=uFlash*vec3(.03,.03,.06); gl_FragColor=vec4(applyFog(c,vP),uMask); }`;function Ts({outline:i=!1,cloth:t=0,uniforms:e={}}={}){let n=He({uHair:{value:new L},uSmear:{value:new L},uWind:{value:.3},uWindDir:{value:new L(1,.1,.2)},uGlow:{value:0},uCharge:{value:0},uFade:{value:1},uSelf:{value:new tt(1,1)},uMask:{value:0},uGlowCol:{value:new Lt("#ff2a3a")},uFace:{value:null},uFaceUv:{value:new L(1,1,0)},uChin:{value:0},uEye:{value:0},uCrack:{value:0},uShade:{value:new L(.4,.38,.62)},uLine:{value:1.7},uInk:{value:new Lt("#05050c")},uInner:{value:new Lt("#5d0c1e")},uTrim:{value:new Lt("#c3122f")},uTatter:{value:0},uTrimI:{value:.4},...e}),s=new ye({uniforms:n,vertexShader:i_,side:i?en:t?ke:gi,fragmentShader:i?r_:s_.replace("uTrimCol()",t?"uTrim":"uGlowCol"),defines:{...i?{OUTLINE:1}:{},...t?{CLOTH:t}:{}}});return s.uniforms=n,s}var dc=1536,pc=1344,rd=.18,mc=dc/rd,od=-.005,ad=[rd,pc/mc,od],ld={calm:{open:.82,brow:.35,my:0,mo:0,mw:1,smirk:0,teeth:0,gx:0,gy:0},closed:{open:.02,brow:.1,mo:0,mw:.9,smirk:0,teeth:0,gx:0,gy:0},focus:{open:.72,brow:.85,mo:0,mw:.95,smirk:0,teeth:0,gx:0,gy:0},fierce:{open:1,brow:1.15,mo:.3,mw:1.15,smirk:0,teeth:1,gx:0,gy:0},shout:{open:1.12,brow:1.25,mo:1,mw:1.15,smirk:0,teeth:.7,gx:0,gy:0},smirk:{open:.68,brow:.55,mo:0,mw:1.1,smirk:1,teeth:0,gx:0,gy:0},shock:{open:1.3,brow:-.4,mo:.35,mw:.7,smirk:0,teeth:0,gx:0,gy:0},pain:{open:.35,brow:1.1,mo:.35,mw:1.1,smirk:.2,teeth:1,gx:0,gy:-.1},tired:{open:.55,brow:.5,mo:.08,mw:.85,smirk:0,teeth:0,gx:0,gy:-.1}},es=class{constructor(t){this.look=t,this.cv=document.createElement("canvas"),this.cv.width=dc,this.cv.height=pc,this.g=this.cv.getContext("2d"),this.tex=new vs(this.cv),this.tex.colorSpace=cn,this.tex.anisotropy=8,this.tex.generateMipmaps=!0,this.tex.minFilter=Fi,this.key=""}update(t,e=0){let n=r=>Math.round((t[r]??0)*24),s=["open","brow","mo","mw","smirk","teeth","gx","gy"].map(n).join()+Math.round(e*4);s!==this.key&&(this.key=s,this.draw(t,e),this.tex.needsUpdate=!0)}draw(t,e){let{g:n,look:s}=this;n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,dc,pc),n.setTransform(mc,0,0,-mc,dc/2,pc+od*mc),n.lineCap=n.lineJoin="round",this.shade(n);for(let r of[1,-1])n.save(),n.scale(r,1),this.eye(n,t,r),n.restore();this.nose(n),this.mouth(n,t),e>.1&&this.scratches(n,e)}shade(t){let e=this.look;t.fillStyle=e.skinShade,t.globalAlpha=.85,t.beginPath(),t.moveTo(-.09,.16),t.lineTo(-.09,.085);for(let[n,s]of e.fringe)t.lineTo(n,s);t.lineTo(.09,.085),t.lineTo(.09,.16),t.fill();for(let n of[1,-1])t.beginPath(),t.moveTo(n*.012,.106),t.quadraticCurveTo(n*.016,.094,n*.0135,.082),t.quadraticCurveTo(n*.02,.09,n*.021,.1),t.fill(),t.beginPath(),t.moveTo(n*.078,.075),t.quadraticCurveTo(n*.058,.055,n*.036,.018),t.quadraticCurveTo(n*.05,.02,n*.08,.05),t.fill();t.globalAlpha=1}eye(t,e,n){let s=this.look,r=e.open,o=Ve(e.brow,-.5,1.3),a=.0955,l=[.0185,a-.0035-o*.001],c=[.0565,a+.0035+s.tilt],h=fe(-.006,.0105,Ve(r,0,1.3)),u=fe(-.0065,-.0098,Ve(r)),f=()=>{t.moveTo(...l),t.bezierCurveTo(.023,a+h*.8-o*.0022,.038,a+h*1.35,c[0],c[1])};if(r>.12){t.save(),t.beginPath(),f(),t.quadraticCurveTo(.052,a+u*.85,.04,a+u),t.quadraticCurveTo(.027,a+u*1.02,...l),t.clip(),t.fillStyle=s.sclera,t.fillRect(0,0,.09,.15);let g=.0375+e.gx*.009*n,v=a+2e-4+e.gy*.006,d=.0088,m=.0112,_=t.createLinearGradient(0,v+m,0,v-m);s.iris.forEach((y,M)=>_.addColorStop(M/(s.iris.length-1),y)),t.fillStyle=s.irisRim,ts(t,g,v,d*1.09,m*1.07),t.fillStyle=_,ts(t,g,v,d*.95,m*.94),t.strokeStyle=s.fibre,t.lineWidth=35e-5;for(let y=0;y<26;y++){let M=y/26*6.283,w=.5,b=.8+.12*Math.sin(y*5);t.beginPath(),t.moveTo(g+Math.cos(M)*d*w,v+Math.sin(M)*m*w),t.lineTo(g+Math.cos(M)*d*b,v+Math.sin(M)*m*b),t.stroke()}t.fillStyle=s.pupil,s.slit?ts(t,g,v,.0019,.0066):ts(t,g,v,.0034,.0045),t.strokeStyle=s.iris[s.iris.length-1],t.lineWidth=5e-4,t.beginPath(),t.ellipse(g,v,.0052,.0068,0,0,7),t.stroke(),t.globalAlpha=.45,t.fillStyle="#141433",t.beginPath(),f(),t.lineTo(c[0],c[1]-.004),t.bezierCurveTo(.038,a+h*1.35-.0058,.023,a+h*.8-.006,l[0],l[1]-.001),t.fill(),t.globalAlpha=1,t.fillStyle="#ffffff",ts(t,g-.0034*n,v+.0046,.0023,.0029),t.globalAlpha=.8,ts(t,g+.0036*n,v-.0052,.0013,.0015),t.globalAlpha=1,t.restore()}t.fillStyle=s.lash,t.beginPath(),f(),t.lineTo(c[0]+.0052,c[1]+.0042),t.lineTo(c[0]+5e-4,c[1]+.0044),t.bezierCurveTo(.044,a+h*1.35+.0036,.026,a+h*.95+.0026-o*.0022,l[0]-.0012,l[1]+2e-4),t.fill(),t.beginPath(),t.moveTo(c[0]-.006,c[1]+.001),t.lineTo(c[0]+.0036,c[1]-.0014),t.lineTo(c[0]-.001,c[1]+.003),t.fill(),t.strokeStyle=s.lash,t.lineWidth=9e-4,t.beginPath(),t.moveTo(c[0]-.0015,c[1]-.002),t.quadraticCurveTo(.05,a+u*.95,.038,a+u*1.02),t.stroke(),t.globalAlpha=.5,t.lineWidth=6e-4,t.beginPath(),t.moveTo(.038,a+u*1.02),t.quadraticCurveTo(.03,a+u,.025,a+u*.8),t.stroke(),t.strokeStyle=s.crease,t.globalAlpha=.9,t.lineWidth=9e-4,t.beginPath(),t.moveTo(.0225,a+h*.9+.004-o*.003),t.bezierCurveTo(.032,a+h+.0078-o*.0015,.046,a+h+.0076,.056,c[1]+.0066),t.stroke(),t.globalAlpha=1;let p=a+.0185+h*.25;t.fillStyle=s.brow,t.beginPath(),t.moveTo(.0125,p-.0035-o*.0062),t.lineTo(.0145,p+.0014-o*.0058),t.quadraticCurveTo(.036,p+.0082-o*5e-4,.0655,p+.0035+o*.0032),t.quadraticCurveTo(.04,p+.0036-o*.001,.0125,p-.0035-o*.0062),t.fill(),o>.7&&(t.strokeStyle=s.crease,t.lineWidth=8e-4,t.globalAlpha=(o-.7)*1.6,t.beginPath(),t.moveTo(.004,p+.002),t.quadraticCurveTo(.0065,p-.004,.005,p-.0095),t.stroke(),t.globalAlpha=1)}nose(t){let e=this.look;t.fillStyle=e.skinShade,t.beginPath(),t.moveTo(-5e-4,.0665),t.lineTo(-.0072,.0565),t.quadraticCurveTo(-.004,.0535,.001,.0545),t.fill(),t.strokeStyle=e.crease,t.lineWidth=9e-4,t.beginPath(),t.moveTo(-.0062,.0562),t.quadraticCurveTo(-.0035,.0545,-8e-4,.0552),t.stroke(),t.fillStyle=e.skinHi,ts(t,.0012,.0628,.0011,.0018)}mouth(t,e){let n=this.look,s=.0315,r=.0165*e.mw,o=e.smirk*.0042,a=e.brow>.6?.0018:6e-4;if(e.mo>.05){let l=e.mo*.0175,c=e.teeth,h=()=>{t.beginPath(),t.moveTo(-r,s-a),t.quadraticCurveTo(-r*.5,s+.0035+l*.18,0,s+.0022+l*.15),t.quadraticCurveTo(r*.5,s+.0035+l*.18,r,s-a+o),t.bezierCurveTo(r*.95,s-l*.9,r*.6,s-l*1.15,0,s-l*1.12),t.bezierCurveTo(-r*.6,s-l*1.15,-r*.95,s-l*.9,-r,s-a),t.closePath()};if(t.fillStyle="#2a0a18",h(),t.fill(),t.save(),h(),t.clip(),t.fillStyle="#9b3040",ts(t,0,s-l*1.15,r*.6,l*.5),t.fillStyle="#f2f3fa",t.fillRect(-r,s+.0045+l*.2-.004-.003*c-l*.12,2*r,.02),c>.5&&(t.fillRect(-r,s-l*1.3,2*r,l*.42+.0015),e.mo<.5)){t.fillRect(-r,s-l*1.2,2*r,l*1.6),t.strokeStyle="#6a5068",t.lineWidth=6e-4,t.beginPath(),t.moveTo(-r,s-l*.35),t.lineTo(r,s-l*.35);for(let u=-4;u<=4;u++)t.moveTo(u*r*.22,s+l),t.lineTo(u*r*.22,s-l*1.2);t.globalAlpha=.45,t.stroke(),t.globalAlpha=1}t.restore(),t.strokeStyle=n.lash,t.lineWidth=.0011,h(),t.stroke()}else t.strokeStyle=n.lash,t.lineWidth=.0012,t.beginPath(),t.moveTo(-r*.85,s-a),t.quadraticCurveTo(-r*.2,s+.0014,r*.35,s+o*.35),t.quadraticCurveTo(r*.8,s+o*.7,r*.95,s-a+o*1.4),t.stroke(),t.lineWidth=.0019,t.beginPath(),t.moveTo(-r*.85,s-a),t.lineTo(-r*.72,s-a*.6),t.stroke(),o>0&&(t.lineWidth=9e-4,t.beginPath(),t.moveTo(r*1.02,s+o*1.9),t.quadraticCurveTo(r*1.16,s+o,r*1.05,s-.001),t.stroke());t.strokeStyle=n.crease,t.globalAlpha=.55,t.lineWidth=9e-4,t.beginPath(),t.moveTo(-.0055,s-.0095-e.mo*.018),t.quadraticCurveTo(0,s-.0112-e.mo*.018,.0055,s-.0095-e.mo*.018),t.stroke(),t.globalAlpha=1}scratches(t,e){t.lineCap="butt";let n=(s,r,o,a,l)=>{let c=-(a-r),h=o-s,u=Math.hypot(c,h),f=(s+o)/2+c/u*l,p=(r+a)/2+h/u*l;t.beginPath(),t.moveTo(s,r),t.quadraticCurveTo(f,p,o,a),t.quadraticCurveTo((s+o)/2-c/u*l,(r+a)/2-h/u*l,s,r),t.fill()};t.fillStyle="#a3142c",n(.036,.068,.061,.0585,.0014),e>.5&&(n(-.05,.063,-.034,.0535,.0012),n(-.047,.057,-.037,.0505,9e-4),t.fillRect(.044,.0545,.0011,.0095)),e>.8&&(n(.0185,.0245,.0225,.0115,.0011),n(-.012,.1255,-.032,.1305,.0013))}},ts=(i,t,e,n,s)=>{i.beginPath(),i.ellipse(t,e,n,s,0,0,7),i.fill()};var o_=1/60,gc=class{constructor({cols:t,rows:e,length:n,anchor:s,outward:r,flare:o=.5,colors:a,tatter:l=0,trimI:c=.3,wind:h=1,stiff:u=.35,pinRows:f=1,shared:p,lengthAt:g=()=>1,drag:v=.985}){Object.assign(this,{cols:t,rows:e,length:n,anchor:s,outward:r,flare:o,wind:h,stiff:u,pinRows:f,lengthAt:g,drag:v});let d=t*e;this.p=new Float32Array(d*3),this.o=new Float32Array(d*3),this.nrm=new Float32Array(d*3);let m=this.geo=new xe,_=[],y=[],M=[],w=[],b=new Lt(a.outer);for(let x=0;x<e;x++)for(let S=0;S<t;S++)_.push(b.r,b.g,b.b),y.push(0,1,0),M.push(S/(t-1),x/(e-1));for(let x=0;x<e-1;x++)for(let S=0;S<t-1;S++){let R=x*t+S;w.push(R,R+t,R+1,R+1,R+t,R+t+1)}m.setAttribute("position",new Ee(this.p,3).setUsage(_r)),m.setAttribute("normal",new Ee(this.nrm,3).setUsage(_r));for(let[x,S,R]of[["aColor",_,3],["aAux",y,3],["aUv",M,2]])m.setAttribute(x,new kt(S,R));m.setIndex(w),this.mat=Ts({cloth:t,uniforms:{...p,uInner:{value:new Lt(a.inner)},uTrim:{value:new Lt(a.trim)},uTatter:{value:l},uTrimI:{value:c}}}),this.mesh=new jt(m,this.mat),this.mesh.frustumCulled=!1,this.rest=new Float32Array(t),this.a=new L,this.b=new L,this.seed=Math.random}pin(t){let{p:e,o:n,cols:s,a:r,b:o}=this;for(let a=0;a<s;a++){let l=a/(s-1);this.anchor(t,l,r),this.outward(t,l,o);let c=this.length*this.lengthAt(l)/(this.rows-1)*t.scale;for(let h=0;h<this.pinRows;h++){let u=(h*s+a)*3,f=h*c;n[u]=e[u]=r.x+o.x*f,n[u+1]=e[u+1]=r.y+o.y*f,n[u+2]=e[u+2]=r.z+o.z*f}}}reset(t){let{p:e,o:n,cols:s,rows:r,a:o,b:a}=this;for(let l=0;l<s;l++){let c=l/(s-1);this.anchor(t,c,o),this.outward(t,c,a);let h=this.length*this.lengthAt(c)/(r-1)*t.scale;for(let u=0;u<r;u++){let f=(u*s+l)*3,p=u*h;n[f]=e[f]=o.x+a.x*p*.35,n[f+1]=e[f+1]=o.y-p*.93,n[f+2]=e[f+2]=o.z+a.z*p*.35}}for(let l=0;l<s-1;l++)this.anchor(t,l/(s-1),o),this.anchor(t,(l+1)/(s-1),a),this.rest[l]=o.distanceTo(a)}step(t,e,n,s,r,o=.02){let{p:a,o:l,cols:c,rows:h}=this,u=o_*s,f=9.8*u*u*.9,p=c*h,g=Math.pow(this.drag,s);for(let v=this.pinRows*c;v<p;v++){let d=v*3,m=Math.floor(v/c)/h,_=v%c,y=this.wind*u*u*(.4+m)*(6+5*Ue(n*2.3+_*.22-m*1.5,3)+3*Ue(n*6.1+_*.5-m*3,5)),M=(a[d]-l[d])*g,w=(a[d+1]-l[d+1])*g,b=(a[d+2]-l[d+2])*g;l[d]=a[d],l[d+1]=a[d+1],l[d+2]=a[d+2],a[d]+=M+e.x*y,a[d+1]+=w-f+e.y*y,a[d+2]+=b+e.z*y+Ue(n*3+_*.7-m*4,9)*u*u*5*this.wind}this.pin(t);for(let v=0;v<5;v++){for(let d=0;d<h;d++)for(let m=0;m<c;m++){let _=d*c+m,y=this.length*this.lengthAt(m/(c-1))/(h-1)*t.scale;d+1<h&&this.link(_,_+c,y,d<this.pinRows?0:.5,1),d+2<h&&this.link(_,_+2*c,y*2,d<this.pinRows?0:.5,this.stiff),m+1<c&&d>=this.pinRows&&this.link(_,_+1,this.rest[m]*(1+this.flare*d/h),.5,.9)}for(let d=this.pinRows*c;d<p;d++){let m=d*3;a[m+1]<o&&(a[m+1]=o,l[m]=a[m]*.5+l[m]*.5,l[m+2]=a[m+2]*.5+l[m+2]*.5);for(let _ of r)a_(a,m,_)}}}link(t,e,n,s,r){let o=this.p;t*=3,e*=3;let a=o[e]-o[t],l=o[e+1]-o[t+1],c=o[e+2]-o[t+2],h=Math.sqrt(a*a+l*l+c*c)||1e-6,u=(h-n)/h*r,f=1-s;o[t]+=a*u*s,o[t+1]+=l*u*s,o[t+2]+=c*u*s,o[e]-=a*u*f,o[e+1]-=l*u*f,o[e+2]-=c*u*f}commit(){let{p:t,nrm:e,cols:n,rows:s}=this;for(let r=0;r<s;r++)for(let o=0;o<n;o++){let a=(r*n+Math.max(0,o-1))*3,l=(r*n+Math.min(n-1,o+1))*3,c=(Math.max(0,r-1)*n+o)*3,h=(Math.min(s-1,r+1)*n+o)*3,u=(r*n+o)*3,f=t[h]-t[c],p=t[h+1]-t[c+1],g=t[h+2]-t[c+2],v=t[l]-t[a],d=t[l+1]-t[a+1],m=t[l+2]-t[a+2],_=p*m-g*d,y=g*v-f*m,M=f*d-p*v,w=Math.hypot(_,y,M)||1;e[u]=_/w,e[u+1]=y/w,e[u+2]=M/w}this.geo.attributes.position.needsUpdate=this.geo.attributes.normal.needsUpdate=!0}};function a_(i,t,e){let{a:n,b:s,r}=e,o=s.x-n.x,a=s.y-n.y,l=s.z-n.z,c=((i[t]-n.x)*o+(i[t+1]-n.y)*a+(i[t+2]-n.z)*l)/(o*o+a*a+l*l);c=c<0?0:c>1?1:c;let h=i[t]-n.x-o*c,u=i[t+1]-n.y-a*c,f=i[t+2]-n.z-l*c,p=Math.sqrt(h*h+u*u+f*f);if(p<r&&p>1e-5){let g=(r-p)/p;i[t]+=h*g,i[t+1]+=u*g,i[t+2]+=f*g}}var St={cloth:0,armor:1,skin:2,hair:3,glow:4,face:5,leather:6},Gn=(i,t,e)=>new L(i,t,e),Bi=class{constructor(){this.pos=[],this.nor=[],this.col=[],this.aux=[],this.si=[],this.sw=[],this.idx=[]}vert(t,e,n,s=n.w,r=0,o=n.color){this.pos.push(t.x,t.y,t.z),this.nor.push(e.x,e.y,e.z);let a=new Lt(o);this.col.push(a.r,a.g,a.b),this.aux.push(n.mat??0,n.fold??0,r);let l=[0,0,0,0],c=[0,0,0,0];return s.slice(0,4).forEach(([h,u],f)=>{l[f]=Fe[h],c[f]=u}),this.si.push(...l),this.sw.push(...c),this.pos.length/3-1}patch(t,e,n,s,r,o){let a=t.map(()=>Gn(0,0,0)),l=Gn(),c=Gn();for(let[u,f,p]of e){l.subVectors(t[f],t[u]),c.subVectors(t[p],t[u]);let g=l.cross(c);a[u].add(g),a[f].add(g),a[p].add(g)}let h=this.pos.length/3;t.forEach((u,f)=>this.vert(u,a[f].normalize(),n,s?s(u,f):n.w,r?r(u,f):0,o?o(u,f):n.color));for(let u of e)this.idx.push(u[0]+h,u[1]+h,u[2]+h)}tube(t,e,n=16,s={}){let r=[],o=[],a=[];e.forEach(c=>{for(let h=0;h<n;h++)r.push(Bo(c,h/n*Math.PI*2)),o.push(c.w??t.w)});let l=e.length;for(let c=0;c<l-1;c++)for(let h=0;h<n;h++){let u=c*n+h,f=c*n+(h+1)%n,p=u+n,g=f+n;a.push([u,p,f],[f,p,g])}for(let[c,h]of[[0,!1],[l-1,!0]]){if(s.open)break;let u=e[c],f=r.length;r.push(Gn(u.cx??0,u.y,u.cz??0)),o.push(u.w??t.w);for(let p=0;p<n;p++){let g=c*n+p,v=c*n+(p+1)%n;a.push(h?[f,v,g]:[f,g,v])}}return this.patch(r,a,t,(c,h)=>o[h],null,s.color),e}shell(t,e,n,s,r=.012,o={}){let a=[],l=[],c=[],h=(v,d)=>v*(s+1)+d;for(let v=0;v<=n;v++)for(let d=0;d<=s;d++)c.push(e(v/n,d/s));let u=c.map((v,d)=>{let m=Math.floor(d/(s+1)),_=d%(s+1),y=c[h(Math.min(n,m+1),_)].clone().sub(c[h(Math.max(0,m-1),_)]),M=c[h(m,Math.min(s,_+1))].clone().sub(c[h(m,Math.max(0,_-1))]);return y.cross(M).normalize()}),f=o.flip?-1:1;c.forEach((v,d)=>{let m=Math.floor(d/(s+1)),_=d%(s+1),y=m===0||_===0||m===n||_===s;a.push(v.clone().addScaledVector(u[d],f*(y?0:r*.8)))});let p=a.length;c.forEach((v,d)=>a.push(v.clone().addScaledVector(u[d],-f*r)));let g=(v,d,m,_)=>o.flip?l.push([v,m,d],[d,m,_]):l.push([v,d,m],[d,_,m]);for(let v=0;v<n;v++)for(let d=0;d<s;d++){let m=h(v,d),_=h(v+1,d),y=h(v,d+1),M=h(v+1,d+1);g(m,_,y,M),g(p+_,p+m,p+M,p+y)}for(let v=0;v<n;v++)g(h(v+1,0),h(v,0),p+h(v+1,0),p+h(v,0)),g(h(v,s),h(v+1,s),p+h(v,s),p+h(v+1,s));for(let v=0;v<s;v++)g(h(0,v),h(0,v+1),p+h(0,v),p+h(0,v+1)),g(h(n,v+1),h(n,v),p+h(n,v+1),p+h(n,v));this.patch(a,l,t,o.w,null,o.color)}line(t,e,n,s,r=.004,o,a=!1){let l=[],c=[],h=[];e.forEach((f,p)=>{let g=e[Math.max(0,p-1)],d=e[Math.min(e.length-1,p+1)].clone().sub(g).cross(n[p]).normalize(),m=s*(a?1-Math.abs(p/(e.length-1)*2-1)**3:1)*.5,_=f.clone().addScaledVector(n[p],r);if(l.push(_.clone().addScaledVector(d,m),_.clone().addScaledVector(d,-m)),h.push(o?.[p]??t.w,o?.[p]??t.w),p){let y=p*2;c.push([y-2,y-1,y],[y-1,y+1,y],[y-2,y,y-1],[y-1,y,y+1])}});let u=this.pos.length/3;l.forEach((f,p)=>this.vert(f,n[p>>1],t,h[p])),c.forEach(f=>this.idx.push(...f.map(p=>p+u)))}tubeLine(t,e,n,s,r=.004,o=6){let a=[],l=[],c=[];for(let h=0;h<n.length-1;h++)for(let u=0;u<=o;u++){if(u===o&&h<n.length-2)continue;let f=fe(n[h][0],n[h+1][0],u/o),p=fe(n[h][1],n[h+1][1],u/o),{p:g,n:v,w:d}=l_(e,f,p);a.push(g),l.push(v),c.push(d)}this.line(t,a,l,s,r,c)}lock(t,e,n,s,r,o={}){let a=e.length,l=this.pos.length/3,c=o.taper??(g=>Math.pow(1-g,.85)*(.5+.75*Math.min(1,g*2.6))),h=Gn(),u=Gn(),f=Gn();t={...t,fold:t.mat===St.hair?(this.locks=(this.locks||0)+.618)%1:t.fold},e.forEach((g,v)=>{let d=v/(a-1),m=Math.max(.02,c(d));if(h.subVectors(e[Math.min(a-1,v+1)],e[Math.max(0,v-1)]).normalize(),u.subVectors(g,r),o.up&&u.add(o.up),u.addScaledVector(h,-u.dot(h)).normalize(),f.crossVectors(h,u),o.twist){let b=Math.cos(o.twist*d),x=Math.sin(o.twist*d),S=u.clone().multiplyScalar(b).addScaledVector(f,x);f.multiplyScalar(b).addScaledVector(u,-x),u.copy(S)}let _=n*m*.5,y=s*m,M=(o.flex??0)*Math.pow(Math.max(0,d-.15)/.85,1.7),w=[[0,1],[.62,.62],[1,0],[.5,-.5],[-.5,-.5],[-1,0],[-.62,.62]];for(let[b,x]of w){let S=g.clone().addScaledVector(f,b*_).addScaledVector(u,x*y),R=u.clone().multiplyScalar(x*.9+.35).addScaledVector(f,b*.85).normalize();this.vert(S,R,t,t.w,M,o.tip&&d>.6?new Lt(t.color).lerp(new Lt(o.tip),(d-.6)/.4):t.color)}});let p=7;for(let g=0;g<a-1;g++)for(let v=0;v<p;v++){let d=l+g*p+v,m=l+g*p+(v+1)%p,_=d+p,y=m+p;this.idx.push(d,m,_,m,y,_)}}ellipsoid(t,e,n,s=12,r=8,o){let a=[],l=[];for(let c=0;c<=r;c++)for(let h=0;h<s;h++){let u=c/r*Math.PI,f=h/s*Math.PI*2,p=Gn(Math.sin(u)*Math.sin(f)*n[0],Math.cos(u)*n[1],Math.sin(u)*Math.cos(f)*n[2]);o&&p.applyMatrix4(o),a.push(p.add(Gn(...e)))}for(let c=0;c<r;c++)for(let h=0;h<s;h++){let u=c*s+h,f=c*s+(h+1)%s;l.push([u,u+s,f],[f,u+s,f+s])}this.patch(a,l,t)}finger(t,e,n){let s=[],r=[];e.forEach((l,c)=>{let h=e[Math.min(e.length-1,c+1)].clone().sub(e[Math.max(0,c-1)]).normalize(),u=Math.abs(h.x)>.8?Gn(0,1,0):Gn(1,0,0),f=u.clone().cross(h).normalize(),p=h.clone().cross(f),g=n*(c===e.length-1?.55:1-c*.06);for(let v=0;v<6;v++){let d=v/6*Math.PI*2;s.push(l.clone().addScaledVector(f,Math.cos(d)*g).addScaledVector(p,Math.sin(d)*g))}});for(let l=0;l<e.length-1;l++)for(let c=0;c<6;c++){let h=l*6+c,u=l*6+(c+1)%6;r.push([h,u,h+6],[u,u+6,h+6])}let a=s.length;s.push(e[e.length-1].clone());for(let l=0;l<6;l++)r.push([a-6+l,a-6+(l+1)%6,a]);this.patch(s,r,t)}build(){let t=new xe,e=(n,s,r)=>t.setAttribute(n,new kt(s,r));return e("position",this.pos,3),e("normal",this.nor,3),e("aColor",this.col,3),e("aAux",this.aux,3),e("skinWeight",this.sw,4),t.setAttribute("skinIndex",new Xi(this.si,4)),t.setIndex(this.idx),t}};function Bo(i,t){let e=i.n??2,n=Math.cos(t),s=Math.sin(t),r=Math.sign(s)*Math.pow(Math.abs(s),2/e)*i.rx,o=Math.sign(n)*Math.pow(Math.abs(n),2/e)*(n<0?i.rb??i.rz:i.rz);return Gn((i.cx??0)+r,i.y,(i.cz??0)+o)}function l_(i,t,e){let n=0;for(;n<i.length-2&&e<i[n+1].y;)n++;let s=i[n],r=i[n+1],o=Ve((s.y-e)/(s.y-r.y||1)),a=(h,u)=>Bo(s,h).lerp(Bo(r,h),u),l=a(t,o),c=a(t+.05,o).sub(a(t-.05,o)).cross(Bo(r,t).sub(Bo(s,t))).normalize().negate();return{p:l,n:c,w:(o<.5?s:r).w}}var Ut=(i,t,e)=>[[i,1-e],[t,e]];var As=(i,t,e)=>new L(i,t,e),Je=1.523,Er=As(0,Je+.142,-.012),Rs=[[.243,.004,0,.02],[.238,.03,.026,.046],[.226,.05,.05,.072],[.205,.066,.069,.092],[.18,.0745,.0795,.105],[.155,.078,.0835,.111],[.13,.0785,.0845,.109],[.112,.0778,.0835,.102],[.095,.0762,.0815,.093],[.08,.074,.0815,.082],[.065,.0705,.082,.068],[.05,.0655,.0818,.052],[.036,.0575,.082,.036],[.024,.0465,.0805,.018],[.013,.0325,.079,-.002],[.005,.0195,.0755,-.022],[0,.009,.068,-.04]];function Cs(i,t,{jaw:e=1,cheek:n=1,neck:s=1,nose:r=1,brow:o=0,ear:a=1}={}){let c=[],h=[];Rs.forEach(([f,p,g,v])=>{let d=Ve((.085-f)/.06),m=Math.exp(-((f-.085)**2)/.0012),_=p*(1+(e-1)*d)*(1+(n-1)*m);for(let y=0;y<40;y++){let M=y/40*Math.PI*2,w=Math.cos(M),b=Math.sin(M),x=w>0?2.25:2,S=Math.sign(b)*Math.pow(Math.abs(b),2/x)*_,R=Math.sign(w)*Math.pow(Math.abs(w),2/x);if(R=0+(R>0?R*g:R*v),w>0){let A=Math.exp(-(S*S)/5e-5),P=Math.exp(-((f-.0605)**2)/9e-5)+.4*Math.exp(-((f-.08)**2)/3e-4);R+=A*P*.0125*r,o&&(R+=Math.exp(-((f-.118)**2)/12e-5-S*S/.004)*o),R-=Math.exp(-((Math.abs(S)-.036)**2)/22e-5-(f-.096)**2/16e-5)*.004,R+=Math.exp(-(S*S)/25e-5-(f-.031)**2/9e-5)*.003}c.push(As(S,Je+f,R))}});let u=Rs.length;for(let f=0;f<u-1;f++)for(let p=0;p<40;p++){let g=f*40+p,v=f*40+(p+1)%40;h.push([g,g+40,v],[v,g+40,v+40])}i.patch(c,h,{color:t,mat:St.face,w:[["head",1]]});for(let f of[1,-1])i.ellipsoid({color:t,mat:St.skin,w:[["head",1]]},[f*.0805,Je+.082,-.012],[.009*a,.027*a,.016*a],10,6);i.tube({color:t,mat:St.skin,w:[["neck",1]]},[{y:Je+.055,rx:.045*s,rz:.044*s,cz:-.022,w:[["head",1]]},{y:Je+.012,rx:.044*s,rz:.043*s,cz:-.018,w:Ut("head","neck",.5)},{y:Je-.04,rx:.047*s,rz:.044*s,cz:-.012},{y:Je-.09,rx:.066*s,rz:.05*s,cz:-.01,w:[["chest",1]]}],14)}function ko(i,t,e=.01){let n=[],s=[],a=Er;for(let l=0;l<=9;l++)for(let c=0;c<28;c++){let h=c/28*Math.PI*2,u=Math.max(0,Math.cos(h)),f=Math.abs(Math.sin(h)),p=2.35-u*1.15-f*.35,g=l/9*p;n.push(As(Math.sin(g)*Math.sin(h)*(.079+e),a.y+Math.cos(g)*(.101+e*1.2),a.z+Math.sin(g)*Math.cos(h)*(.098+e)+(Math.cos(h)<0?.002:0)))}for(let l=0;l<9;l++)for(let c=0;c<28;c++){let h=l*28+c,u=l*28+(c+1)%28;s.push([h,h+28,u],[u,h+28,u+28])}i.patch(n,s,{color:t,mat:St.hair,w:[["head",1]]})}var fu=(i,t,e=.012)=>As(Math.sin(t)*Math.sin(i)*(.079+e),Er.y+Math.cos(t)*(.101+e*1.2),Er.z+Math.sin(t)*Math.cos(i)*(.098+e));function Ho(i,t,{az:e,el0:n,el1:s,dir:r,len:o,w:a,th:l=.012,droop:c=0,off:h=.013,flex:u=.5,sway:f=0,tip:p,n:g=9,daz:v=0,twist:d=0}){let m=[];for(let R=0;R<=4;R++){let A=R/4;m.push(fu(e+v*A,n+(s-n)*A,h+.006*Math.sin(A*Math.PI)))}let y=m[4].clone(),M=y.clone().sub(m[3]).normalize(),w=As(...r).normalize(),b=y.clone().addScaledVector(M,o*.28).addScaledVector(w,o*.78);b.y-=c*o*.3;let x=y.clone().addScaledVector(M,o*.38),S=b.clone().addScaledVector(w,-o*.34);S.y+=c*o*.12,S.x+=Math.sin(e*5)*f*o,x.x-=Math.sin(e*5)*f*o*.6;for(let R=1;R<=g;R++){let A=R/g,P=1-A;m.push(As(0,0,0).addScaledVector(y,P*P*P).addScaledVector(x,3*P*P*A).addScaledVector(S,3*P*A*A).addScaledVector(b,A*A*A))}i.lock(t,m,a,l,Er,{flex:u,tip:p,twist:d})}function Ps(i,t,e,{body:n=wr,size:s=1}={}){let r=n.D,o=s;for(let[a,l]of[["L",1],["R",-1]]){let c=l*r.shX,h=r.shY-r.uArm-r.fArm,u=(g,v,d)=>As(c+g*l*o,h+v*o,d*o),f={...t,w:[["fist"+a,1]]};i.ellipsoid(f,[c+l*.006,h-.05*o,.002],[.021*o,.046*o,.04*o],10,7);for(let g=0;g<4;g++){let v=.031-g*.0205;i.finger(f,[u(.014,-.07,v),u(.006,-.097,v),u(-.018,-.103,v),u(-.03,-.085,v),u(-.024,-.068,v)],.0112*o)}i.finger(f,[u(0,-.022,.034),u(-.016,-.052,.045),u(-.03,-.078,.032),u(-.034,-.09,.014)],.0118*o);let p={...t,w:[["open"+a,1]]};i.ellipsoid(p,[c,h-.048*o,0],[.015*o,.049*o,.038*o],10,7);for(let g=0;g<4;g++){let v=.029-g*.0195,d=(1.5-g)*.0135,m=[.076,.086,.079,.06][g];i.finger(p,[u(0,-.082,v),u(-.002,-.082-m*.42,v+d*.6),u(-.009,-.082-m*.78,v+d),u(-.02,-.082-m*(e?1.12:1),v+d*1.1)],.0102*o)}i.finger(p,[u(0,-.028,.03),u(-.008,-.052,.056),u(-.017,-.078,.069),u(-.022,-.098,.072)],.0112*o)}}var ns=(i,t,e)=>new L(i,t,e);var c_="#1a1b2b",cd="#24263a",h_="#c3122f",u_="#5d0c1e",f_="#15161f",hd="#1e1a22",d_="#565c74",ud="#f3d3c4",fd={skin:ud,skinShade:"#b87d86",skinHi:"#fff1e6",sclera:"#eef0f7",lash:"#0b0a12",brow:"#100f18",crease:"#8a4a55",pupil:"#1c0207",iris:["#3c0210","#a20d25","#ff3a3f","#ff9a7a"],irisRim:"#2a0009",fibre:"#ff7a66",tilt:.001,slit:!1,fringe:[[-.07,.112],[-.056,.098],[-.045,.116],[-.03,.104],[-.018,.118],[-.004,.092],[.008,.115],[.024,.108],[.036,.119],[.05,.1],[.064,.114]]};function dd(){let i=new Bi;Cs(i,ud);let t={color:"#191a29",mat:St.hair,w:[["head",1]]},e=un(7);ko(i,"#0d0d16");let n=h=>Ho(i,t,{tip:"#2a1020",...h});[[-1.02,.115,.036,-.35],[-.72,.088,.034,-.22],[-.44,.092,.034,-.05],[-.17,.112,.036,.1],[.1,.082,.032,-.16],[.36,.09,.034,.22],[.66,.098,.036,.2],[.98,.12,.036,.42]].forEach(([h,u,f,p])=>n({az:h*.95,el0:.35,el1:1.12,dir:[p+h*.12,-1,.34],len:u,w:f,th:.011,off:.02,flex:.12,twist:p}));for(let h of[1,-1])[[1.28,.15,.034,.12],[1.55,.135,.038,.02],[1.85,.125,.04,-.2]].forEach(([u,f,p,g])=>n({az:h*u,el0:.5,el1:1.42,dir:[h*.28,-1,g],len:f,w:p,flex:.2}));for(let h=0;h<11;h++){let u=h/10*2-1,f=Math.PI+u*1.8;n({az:f,el0:.2,el1:1.1+e()*.12,dir:[Math.sin(f)*.8,-.25-e()*.4,Math.cos(f)*.9],len:.115+e()*.05,w:.092,th:.024,flex:.2})}for(let h=0;h<11;h++){let u=h/10*2-1,f=Math.PI+u*1.5;n({az:f,el0:.9,el1:1.7+e()*.2,dir:[Math.sin(f)*.45,-.85,Math.cos(f)*.65],len:.11+e()*.05,w:.08,th:.02,flex:.25})}[[-1.45,.1,.9],[-1,.09,.8],[1.05,.085,.8],[1.5,.1,.9],[2,.11,.8],[2.6,.12,.7],[3.14,.12,.6],[-2.6,.115,.7],[-2,.12,.8]].forEach(([h,u,f])=>n({az:h,el0:.03,el1:f,dir:[Math.sin(h)*.95,-.12,Math.cos(h)*.8-.25],len:u,w:.098,th:.022,droop:.2,flex:.18,off:.015})),n({az:.35,el0:.03,el1:.35,dir:[.75,.35,-.2],len:.075,w:.03,th:.008,droop:.9,flex:.3}),n({az:-.5,el0:.03,el1:.35,dir:[-.8,.25,.1],len:.06,w:.026,th:.008,droop:.9,flex:.3});let s={color:c_,mat:St.cloth,fold:1,w:[["chest",1]]},r=i.tube(s,[{y:1.478,rx:.07,rz:.058,cz:-.012},{y:1.462,rx:.115,rz:.07,cz:-.012,n:2.2},{y:1.435,rx:.168,rz:.088,cz:-.01,n:2.4},{y:1.39,rx:.186,rz:.108,cz:-.004,n:2.5},{y:1.33,rx:.178,rz:.121,cz:0,n:2.5},{y:1.26,rx:.158,rz:.113,n:2.4,w:Ut("chest","spine",.25)},{y:1.19,rx:.139,rz:.1,n:2.3,w:Ut("chest","spine",.6)},{y:1.12,rx:.129,rz:.095,n:2.2,w:[["spine",1]]},{y:1.05,rx:.133,rz:.099,n:2.2,w:Ut("spine","hips",.5)},{y:.98,rx:.148,rz:.11,n:2.2,w:[["hips",1]]},{y:.91,rx:.156,rz:.118,n:2.2,w:[["hips",1]]},{y:.87,rx:.13,rz:.1,w:[["hips",1]]}],28),o={color:h_,mat:St.glow,w:[["chest",1]]},a={color:"#07070d",mat:St.cloth,w:[["chest",1]]};for(let h of[1,-1])i.tubeLine({...s,color:cd,fold:0},r,[[h*.62,1.455],[h*.34,1.33],[h*.13,1.17],[h*.1,.93]],.03,.006,8),i.tubeLine(o,r,[[h*.5,1.452],[h*.225,1.33],[h*.045,1.17],[h*.03,.93]],.0055,.008,8),i.tubeLine(a,r,[[h*1.5,1.4],[h*1.15,1.25],[h*1.2,1.06]],.004,.003,6);((h,u,f,p,g)=>i.shell({color:p,mat:St.cloth,w:Ut("chest","neck",.5)},(v,d)=>{let m=.62+d*(Math.PI*2-1.24),_=Math.cos(m),y=h+v*.026,M=u*(.82+.3*Math.max(0,_));return ns(Math.sin(m)*y*1.12,1.452+v*M-(1-Math.abs(_))*.006,-.014+Math.cos(m)*y*.98)},4,22,f,g))(.068,.098,.006,cd);for(let h of[1,-1]){let u=[],f=[];for(let p=0;p<=10;p++){let g=p/10,v=h*.62,d=.068+g*.026+.004;u.push(ns(Math.sin(v)*d*1.12,1.452+g*.098*1.06,-.014+Math.cos(v)*d*.98)),f.push(ns(Math.sin(v),0,Math.cos(v)))}i.line({...o,w:Ut("chest","neck",.5)},u,f,.006,.004)}let c=(h,u,f,p)=>i.tube({color:p,mat:St.leather,w:[["hips",1]]},[{y:h+f,rx:u,rz:u*.76,n:2.2},{y:h+f*.5,rx:u+.006,rz:u*.76+.006,n:2.2},{y:h,rx:u+.003,rz:u*.76+.003,n:2.2}],26);c(1.005,.146,.034,"#2b2027"),c(.965,.157,.02,u_),i.shell({color:d_,mat:St.armor,w:[["hips",1]]},(h,u)=>ns((u-.5)*.05,1.045-h*.045,.122),1,1,.006,{flip:!0}),i.tubeLine({color:"#2b2027",mat:St.leather,w:[["chest",1]]},r,[[1.05,1.43],[.55,1.33],[0,1.2],[-.8,1.06]],.028,.012,7);for(let[h,u]of[["L",1],["R",-1]]){let f="arm"+h,p="fore"+h,g=u*.175,v=i.tube({...s,w:[[f,1]]},[{y:1.462,rx:.026,rz:.03,cx:g-u*.012},{y:1.448,rx:.05,rz:.054,cx:g-u*.006},{y:1.415,rx:.0615,rz:.0655,cx:g},{y:1.36,rx:.0565,rz:.062,cx:g},{y:1.28,rx:.049,rz:.054,cx:g},{y:1.18,rx:.047,rz:.05,cx:g,w:Ut(f,p,.18)},{y:1.13,rx:.05,rz:.053,cx:g,w:Ut(f,p,.5)},{y:1.08,rx:.046,rz:.05,cx:g,w:Ut(f,p,.85)},{y:1.02,rx:.048,rz:.053,cx:g,w:[[p,1]]},{y:.96,rx:.053,rz:.06,cx:g,w:[[p,1]]},{y:.915,rx:.058,rz:.067,cx:g,w:[[p,1]]},{y:.913,rx:.045,rz:.054,cx:g,w:[[p,1]]}],16);for(let d of[.925])i.tubeLine({...o,w:[[p,1]]},v,Array.from({length:13},(m,_)=>[_/12*Math.PI*2,d]),.0065,.003,2);if(i.tubeLine({...o,w:[[f,1]]},v,[[u*1.57,1.44],[u*1.57,1.17]],.005,.003,10),i.tube({color:"#17131b",mat:St.leather,w:[[p,1]]},[{y:.935,rx:.034,rz:.036,cx:g},{y:.895,rx:.029,rz:.032,cx:g},{y:.865,rx:.026,rz:.033,cx:g}],12),u<0)for(let d=0;d<2;d++)i.shell({color:d?"#262a3d":"#343a52",mat:St.armor,w:[[f,.7],["chest",.3]]},(m,_)=>{let y=(_-.5)*2.5,M=.071+d*.004+m*.012;return ns(g+u*(Math.cos(y)*M*(.35+.65*Math.sin(.35+m*1.25))),1.487-d*.042-m*.062,Math.sin(y)*M)},4,10,.006,{flip:!1})}Ps(i,{color:"#1d1922",mat:St.leather});for(let[h,u]of[["L",1],["R",-1]]){let f="thigh"+h,p="shin"+h,g="foot"+h,v=u*.092,d=i.tube({color:f_,mat:St.cloth,fold:.9,w:[[f,1]]},[{y:.965,rx:.062,rz:.075,cx:v,w:Ut("hips",f,.4)},{y:.9,rx:.078,rz:.092,cx:v,w:Ut("hips",f,.75)},{y:.8,rx:.076,rz:.088,cx:v},{y:.68,rx:.066,rz:.076,cx:v},{y:.57,rx:.056,rz:.063,cx:v,w:Ut(f,p,.12)},{y:.505,rx:.055,rz:.061,cx:v,cz:.004,w:Ut(f,p,.5)},{y:.44,rx:.054,rz:.058,cx:v,w:Ut(f,p,.9)},{y:.36,rx:.056,rz:.062,cx:v,cz:-.008,w:[[p,1]]},{y:.3,rx:.05,rz:.055,cx:v,w:[[p,1]]}],18),m=i.tube({color:hd,mat:St.leather,fold:.3,w:[[p,1]]},[{y:.405,rx:.058,rz:.068,cx:v,cz:-.006},{y:.395,rx:.061,rz:.07,cx:v,cz:-.006},{y:.32,rx:.053,rz:.062,cx:v,cz:-.008},{y:.22,rx:.043,rz:.048,cx:v,cz:-.004},{y:.13,rx:.04,rz:.044,cx:v,w:Ut(p,g,.3)},{y:.075,rx:.04,rz:.05,cx:v,cz:0,w:[[g,1]]}],16);Tr(i,g,v,hd,"#0b0a0f",1);for(let _ of[.33,.25,.17])i.tubeLine({color:"#3a2c34",mat:St.leather,w:[[p,1]]},m,Array.from({length:13},(y,M)=>[M/12*Math.PI*2,_]),.013,.004,2);if(i.tubeLine({...o,w:[[p,1]]},m,Array.from({length:13},(_,y)=>[y/12*Math.PI*2,.397]),.006,.004,2),u>0)for(let _ of[.76,.72])i.tubeLine({color:"#33262e",mat:St.leather,w:[[f,1]]},d,Array.from({length:13},(y,M)=>[M/12*Math.PI*2,_]),.015,.005,2)}return i.build()}function Tr(i,t,e,n,s,r=1,o=St.leather){let a={color:n,mat:o,w:[[t,1]]},l=[],c=[],h=14,u=[[-.062,.028,.06,.02],[-.05,.036,.085,0],[-.01,.04,.105,0],[.045,.041,.085,0],[.1,.045,.058,0],[.145,.04,.046,0],[.178,.024,.032,.004]];u.forEach(([p,g,v,d])=>{for(let m=0;m<h;m++){let _=m/h*Math.PI*2,y=Math.cos(_),M=Math.sin(_);l.push(ns(e+Math.sign(M)*Math.abs(M)**.7*g*r,d+(v-d)*(.5+.5*Math.sign(y)*Math.abs(y)**.7),p))}});for(let p=0;p<u.length-1;p++)for(let g=0;g<h;g++){let v=p*h+g,d=p*h+(g+1)%h;c.push([v,v+h,d],[d,v+h,d+h])}let f=l.length;l.push(ns(e,.04,-.066),ns(e,.02,.182));for(let p=0;p<h;p++){c.push([f,p,(p+1)%h]);let g=(u.length-1)*h;c.push([f+1,g+(p+1)%h,g+p])}i.patch(l,c,a,null,null,p=>p.y<.016?s:n)}var vn=(i=0,t=0,e=0)=>new L(i,t,e),pd=1/60,Ar=class extends we{constructor({geo:t,look:e,scale:n,glow:s,line:r=1.7,shade:o,self:a,body:l=wr,face:c}){super(),this.rig=new Uo(n,l),this.probe=new Uo(n,l),this.hairV=vn(),this.wind=vn(1,.05,.25),this.bones=Fo.map(()=>{let u=new sr;return u.matrixAutoUpdate=!1,u.matrixWorldAutoUpdate=!1,u});let h=new io(this.bones,Fo.map(u=>new Tt().makeTranslation(...l.REST[u].map(f=>-f))));this.face=c||new es(e),this.u={uHair:{value:vn()},uSmear:{value:vn()},uWind:{value:.35},uWindDir:{value:this.wind},uGlow:{value:0},uCharge:{value:0},uEye:{value:0},uGlowCol:{value:new Lt(s)},uFace:{value:this.face.tex},uFaceUv:{value:vn(...ad)},uChin:{value:Je},uLine:{value:r},uShade:{value:o},uSelf:{value:new tt(...a)}};for(let u of[!1,!0]){let f=new no(t,Ts({outline:u,uniforms:this.u}));f.bind(h,new Tt),f.frustumCulled=!1,this.add(f),u?this.ink=f:this.body=f}this.cloths=[],this.simT=null,this.simShot=-1,this.dmg=0,this.caps=["L","R"].flatMap(u=>[{a:vn(),b:vn(),r:.112*n,n:["thigh"+u,"shin"+u]},{a:vn(),b:vn(),r:.078*n,n:["shin"+u,"foot"+u]}]).concat([{a:vn(),b:vn(),r:.145*n,n:["hips","chest"]}])}addCloth(t){let e=new gc({...t,shared:{uGlowCol:this.u.uGlowCol,uShade:this.u.uShade,uSelf:this.u.uSelf}});return this.cloths.push(e),this.add(e.mesh),e}updateCaps(t){for(let e of this.caps)e.a.setFromMatrixPosition(t.get(e.n[0])),e.b.setFromMatrixPosition(t.get(e.n[1]))}update(t,e,n,s,r,o,a){let{rig:l,probe:c}=this;this.windAt=a;let h=d=>{c.solve(t(Math.max(d,s))),this.updateCaps(c);let m=a(d,this.wind);for(let _ of this.cloths)_.step(c,m,o(d),Ve(r(d),.12,1),this.caps,t(Math.max(d,s)).p[1]>5?-99:.02)};if(this.simShot!==n||this.simT===null||e<this.simT-.001||e-this.simT>.35){c.solve(t(Math.max(s,e-.6)));for(let d of this.cloths)d.reset(c);for(let d=0;d<45;d++)h(e-.6+d*.6/45);this.simT=e,this.simShot=n}for(;this.simT+pd<=e+1e-6;)this.simT+=pd,h(this.simT);l.solve(t(e));for(let d of this.cloths)d.pin(l),d.commit();l.m.forEach((d,m)=>this.bones[m].matrixWorld.copy(d)),this.body.skeleton.update();let f=this.hairV.set(0,0,0),p=vn().setFromMatrixPosition(l.get("head")),g=vn();for(let[d,m]of[[.05,.5],[.1,.35],[.17,.25]])c.solve(t(Math.max(s,e-d))),g.setFromMatrixPosition(c.get("head")).sub(p).multiplyScalar(m),f.add(g);let v=f.length();v>.42&&f.multiplyScalar(.42/v),this.u.uHair.value.copy(f),a(e,this.wind),this.u.uWind.value=.1*this.wind.length(),this.u.uWindDir.value=vn().copy(this.wind).normalize(),this.updateMatrixWorld(!0)}bonePos(t,e=[0,0,0],n=vn()){return this.rig.point(t,e,n)}},pu=(i,t,e,n,s,r)=>(o,a,l)=>{let c=s+(r-s)*a;return o.point(i,[Math.sin(c)*e,t-o.body.REST[i][1],Math.cos(c)*n],l)},mu=(i,t,e,n=1)=>(s,r,o)=>{let a=t+(e-t)*r;return o.set(Math.sin(a),-n,Math.cos(a)).normalize().transformDirection(s.get(i))},du=class i extends Ar{constructor(){super({geo:dd(),look:fd,scale:1,glow:"#ff1f36",self:[.38,1],shade:vn(.38,.35,.6)}),this.name="kai";let t={outer:"#1a1b2b",inner:"#6d1024",trim:"#c3122f"},e=.42,n=Math.PI*2-.42;this.addCloth({cols:25,rows:12,length:.6,anchor:pu("hips",.985,.158,.122,e,n),outward:mu("hips",e,n,3),flare:.75,colors:t,trimI:.55,wind:.9,stiff:.3,lengthAt:s=>1-.28*Math.pow(Math.abs(Math.cos(s*Math.PI)),6)});for(let[s,r]of[[.05,.92],[-.02,.74]])this.addCloth({cols:4,rows:17,length:r,anchor:(o,a,l)=>o.point("chest",[s+(a-.5)*.07,.262-a*.012,-.098],l),outward:(o,a,l)=>l.set(0,-.25,-1).normalize().transformDirection(o.get("chest")),flare:.7,colors:{outer:"#8f1027",inner:"#5d0c1e",trim:"#8f1027"},tatter:.12,trimI:0,wind:2.1,stiff:.12,pinRows:1,drag:.975});this.buildSword()}buildSword(){let t=new we,e=(h,u,f=1)=>{let p=h.attributes.position.count,g=new Lt(u),v=new Float32Array(p*3),d=new Float32Array(p*3);for(let m=0;m<p;m++)v.set([g.r,g.g,g.b],m*3),d[m*3]=f;h.setAttribute("aColor",new Ee(v,3)),h.setAttribute("aAux",new Ee(d,3));for(let m of[!1,!0])t.add(new jt(h,Ts({outline:m,uniforms:{uGlowCol:this.u.uGlowCol,uGlow:this.u.uGlow,uSelf:this.u.uSelf,uLine:{value:1.4}}})))};e(new an(.0135,.015,.27,10).rotateX(Math.PI/2).translate(0,0,-.045),"#1a1218",6),e(new an(.044,.044,.012,6).rotateX(Math.PI/2).translate(0,0,.092),"#5b6078"),e(new an(.017,.013,.03,8).rotateX(Math.PI/2).translate(0,0,-.19),"#5b6078");for(let h of[-.12,-.05,.02])e(new kn(.0148,.0032,5,12).translate(0,0,h),"#c3122f",4);this.hilt=t,t.matrixAutoUpdate=!1,this.add(t);let n=i.BLADE,s=26,r=[],o=[],a=[],l=[];for(let h=0;h<=s;h++){let u=h/s,f=.1+u*n,p=.055*u*u,g=.021*(u>.86?Math.sqrt(Math.max(0,1-((u-.86)/.14)**2)):1)*(1-u*.18),v=.0055;for(let[d,m]of[[0,1],[1,0],[0,-1],[-1,0]])r.push(d*v,p+m*g,f),o.push(d,m*.4,0),a.push(u,m*.5+.5)}for(let h=0;h<s;h++)for(let u=0;u<4;u++){let f=h*4+u,p=h*4+(u+1)%4;l.push(f,p,f+4,p,p+4,f+4)}let c=new xe;for(let[h,u,f]of[["position",r,3],["normal",o,3],["uv",a,2]])c.setAttribute(h,new kt(u,f));c.setIndex(l),this.bladeU={uOn:{value:0},uPow:{value:1}},this.blade=new jt(c,new ye({uniforms:He(this.bladeU),side:ke,vertexShader:"varying vec2 vU; varying vec3 vP; void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;${Ie} varying vec2 vU; varying vec3 vP; uniform float uOn,uPow;
        void main(){ if(vU.x>uOn) discard; float e=abs(vU.y-.5)*2.; float tip=smoothstep(.06,0.,uOn-vU.x)*step(uOn,.995);
        vec3 c=mix(vec3(1.,.82,.80)*3.2,CRIM*3.4,smoothstep(.25,.95,e)); c*=(.85+.15*sin(uW*50.+vU.x*30.))*uPow; c+=tip*vec3(4.,1.5,1.5); gl_FragColor=vec4(c,0.);}`})),this.blade.matrixAutoUpdate=!1,this.add(this.blade)}update(...t){super.update(...t),this.hilt.matrix.copy(this.rig.sword),this.blade.matrix.copy(this.rig.sword),this.blade.visible=this.bladeU.uOn.value>.01,this.updateMatrixWorld(!0)}static edge(t,e,n,s=.12,r=1){e.set(0,0,s).applyMatrix4(t.sword),n.set(0,.055,.1+i.BLADE*r).applyMatrix4(t.sword)}};du.BLADE=1.02;var is=(i,t,e)=>new L(i,t,e),xc=Oo({shX:.146,shY:1.418,hipY:1,hipJ:.965,thigh:.445,shin:.435,spineY:1.09,hipX:.08,uArm:.278,fArm:.25,head:1.1}),Is="#7d4a34",md="#5a3228",vc="#33222f",p_="#1f2438",wn="#f3cf7a",xu="#e2a987",gd="#2a2029",m_="#4a2c26",vu={skin:xu,skinShade:"#a8646a",skinHi:"#ffe6cf",sclera:"#f3efe9",lash:"#0d0a12",brow:"#17121b",crease:"#7d3f45",pupil:"#2a1403",iris:["#5b3406","#b87a1c","#f1c457","#fff0b4"],irisRim:"#2b1605",fibre:"#ffe9a0",tilt:.0036,slit:!1,lip:"#a8474c",lipHi:"#d98078",fringe:[[-.08,.12],[-.066,.108],[-.058,.128],[-.044,.139],[-.02,.147],[0,.151],[.016,.146],[.042,.136],[.055,.112],[.064,.13],[.08,.118]]},_c=class extends es{shade(t){let e=this.look;t.fillStyle=e.skinShade,t.globalAlpha=.8,t.beginPath(),t.moveTo(-.09,.23),t.lineTo(-.09,.09),t.quadraticCurveTo(-.073,.115,-.066,.146),t.quadraticCurveTo(-.042,.178,-.004,.186),t.lineTo(.004,.186),t.quadraticCurveTo(.042,.178,.066,.146),t.quadraticCurveTo(.073,.115,.09,.09),t.lineTo(.09,.23),t.fill();for(let n of[1,-1])t.beginPath(),t.moveTo(n*.012,.106),t.quadraticCurveTo(n*.016,.094,n*.0135,.084),t.quadraticCurveTo(n*.019,.09,n*.02,.1),t.fill(),t.globalAlpha=.6,t.beginPath(),t.moveTo(n*.08,.078),t.quadraticCurveTo(n*.063,.052,n*.044,.018),t.quadraticCurveTo(n*.055,.022,n*.082,.05),t.fill(),t.globalAlpha=.8;t.globalAlpha=1}eye(t,e,n){if(e.open<.18){let l=this.look,c=.0905,h=(f,p)=>{t.lineWidth=p,t.beginPath(),t.moveTo(.0165,c+.0035+f),t.quadraticCurveTo(.037,c-.0085+f,.0605,c+.005+f),t.stroke()};t.strokeStyle=l.lash,h(0,.0019),t.lineWidth=.0013;for(let[f,p,g,v]of[[.06,c+.0046,.0068,-.001],[.0565,c+.0026,.0066,-.0042],[.052,c+2e-4,.0052,-.0056],[.0465,c-.0016,.0034,-.0056]])t.beginPath(),t.moveTo(f,p),t.quadraticCurveTo(f+g*.6,p+v*.8,f+g,p+v*.7),t.stroke();t.strokeStyle=l.crease,t.globalAlpha=.6,t.lineWidth=9e-4,t.beginPath(),t.moveTo(.022,c+.0105),t.quadraticCurveTo(.04,c+.0075,.058,c+.0125),t.stroke(),t.globalAlpha=1;let u=.1165;t.fillStyle=l.brow,t.beginPath(),t.moveTo(.0135,u-.001),t.lineTo(.015,u+.0024),t.quadraticCurveTo(.04,u+.0085,.068,u+.0015),t.quadraticCurveTo(.041,u+.005,.0135,u-.001),t.fill();return}t.save(),t.translate(.0378,.0945),t.scale(1.1,1.14),t.translate(-.0378,-.0955),super.eye(t,{...e,gx:e.gx-n*.16},n);let s=this.look,r=Math.min(1.2,e.open),o=-.006+.0165*r*.77,a=.099+s.tilt;t.fillStyle=s.lash;for(let[l,c,h,u,f]of[[.0092,.0036,.056,a+.0018,.0016],[.0082,.0066,.0535,a+.003,.0014],[.0056,.0076,.05,a+.0036+o*.12,.0011]])t.beginPath(),t.moveTo(h-.004,u-6e-4),t.quadraticCurveTo(h+l*.55,u+c*.2,h+l,u+c),t.quadraticCurveTo(h+l*.4,u+c*.55+f,h-.005,u+f),t.fill();t.restore()}mouth(t,e){let n=this.look,s=.0305,r=.0128*e.mw;if(e.mo<=.05){let o=e.smirk*.003;t.fillStyle=n.lip,t.beginPath(),t.moveTo(-r,s),t.quadraticCurveTo(-r*.45,s+.0042,-.0016,s+.0036),t.lineTo(0,s+.0029),t.lineTo(.0016,s+.0036),t.quadraticCurveTo(r*.45,s+.0042,r,s+o),t.quadraticCurveTo(r*.45,s-.0062,0,s-.0064),t.quadraticCurveTo(-r*.45,s-.0062,-r,s),t.fill(),t.fillStyle=n.lipHi,t.beginPath(),t.ellipse(.0012,s-.0034,r*.42,.0011,0,0,7),t.fill(),t.strokeStyle="#4a1420",t.lineWidth=.0011,t.beginPath(),t.moveTo(-r*1.04,s-4e-4),t.quadraticCurveTo(-r*.4,s+9e-4,0,s-1e-4),t.quadraticCurveTo(r*.4,s+9e-4,r*1.04,s-2e-4+o),t.stroke(),t.strokeStyle=n.crease,t.globalAlpha=.45,t.lineWidth=8e-4,t.beginPath(),t.moveTo(-.0045,s-.0098),t.quadraticCurveTo(0,s-.0109,.0045,s-.0098),t.stroke(),t.globalAlpha=1}else t.save(),t.translate(0,.0315),t.scale(.84,.84),t.translate(0,-.0315),super.mouth(t,e),t.restore()}nose(t){t.save(),t.translate(0,.0565),t.scale(.8,.84),t.translate(0,-.0565),super.nose(t),t.restore()}},g_=i=>t=>{let e=0;for(;e<i.length-2&&t.y<i[e+1][0];)e++;let[n,s]=i[e],[r,o]=i[e+1],a=Math.min(1,Math.max(0,(n-t.y)/(n-r)));return s===o?[[s,1]]:Ut(s,o,a)},gu=g_([[1.3,"chest"],[1.18,"chest"],[1.1,"spine"],[1,"hips"],[.8,"hips"]]);function xd(){let i=new Bi,t=un(11),e=xc.D;Cs(i,xu,{jaw:.95,cheek:.985,neck:.8,nose:.78,ear:.9});let n={color:"#17141d",mat:St.hair,w:[["head",1]]};ko(i,"#100e16",.008);let s=v=>Ho(i,n,{...v});for(let v of[1,-1])[[.05,.1,1.62,.052],[.05,.34,1.7,.056],[.06,.6,1.78,.058],[.09,.86,1.86,.058],[.2,1.06,1.94,.054],[.62,1.16,2.02,.05],[1.02,1.3,2.08,.046]].forEach(([d,m,_,y],M)=>{let w=[];for(let x=0;x<=16;x++){let S=x/16,R=v*(d+(Math.PI-.1-d)*(.25*S+.75*S*S*(3-2*S))),A=m+(_-m)*S+.2*Math.sin(S*Math.PI)*(M>2?.55:-.4);w.push(fu(R,A,.011+.007*Math.sin(S*Math.PI)+M%2*.0025))}i.lock({...n,color:M%2?"#1b1822":"#15131b"},w,y,.01,Er,{taper:x=>.35+.65*Math.sin(Math.PI*Math.min(1,.12+x*.8))})}),s({az:v*.8,el0:.35,el1:1.02,dir:[v*.2,-1,.16],len:.15,w:.02,th:.008,off:.021,flex:.28,sway:.14,n:11}),s({az:v*.95,el0:.45,el1:1.22,dir:[v*.06,-1,.06],len:.215,w:.026,th:.009,off:.02,flex:.4,sway:.16,n:12}),s({az:v*1.25,el0:.5,el1:1.36,dir:[v*.03,-1,-.02],len:.12,w:.022,th:.007,off:.018,flex:.3,sway:.1});s({az:.2,el0:.55,el1:.96,dir:[.5,-1,.22],len:.085,w:.015,th:.006,off:.016,flex:.2,droop:.3}),i.ellipsoid({color:"#17141d",mat:St.hair,w:[["head",1]]},[0,Je+.035,-.098],[.04,.044,.03],14,8),i.tube({color:wn,mat:St.armor,w:[["head",1]]},[{y:Je+.014,rx:.026,rz:.021,cz:-.11},{y:Je-.006,rx:.026,rz:.021,cz:-.113}],12);for(let v of[1,-1])i.ellipsoid({color:wn,mat:St.armor,w:[["head",1]]},[v*.084,Je+.05,-.01],[.0045,.006,.0045],8,5),i.tube({color:wn,mat:St.armor,w:[["head",1]]},[{y:Je+.043,rx:.0016,rz:.0016,cx:v*.085,cz:-.01},{y:Je+.012,rx:.0042,rz:.0042,cx:v*.085,cz:-.01},{y:Je+.008,rx:.002,rz:.002,cx:v*.085,cz:-.01}],8);let r={color:p_,mat:St.cloth,fold:.7,w:[["chest",1]]},o=[{y:1.515,rx:.044,rz:.043,cz:-.014,w:Ut("neck","chest",.35)},{y:1.478,rx:.05,rz:.047,cz:-.012,w:Ut("neck","chest",.7)},{y:1.46,rx:.088,rz:.058,cz:-.012,n:2.1},{y:1.436,rx:.138,rz:.074,cz:-.01,n:2.3},{y:1.39,rx:.152,rz:.098,rb:.092,cz:-.004,n:2.4},{y:1.345,rx:.146,rz:.122,rb:.096,n:2.25},{y:1.305,rx:.138,rz:.121,rb:.092,n:2.2},{y:1.255,rx:.122,rz:.096,rb:.086,w:Ut("chest","spine",.35)},{y:1.19,rx:.107,rz:.083,w:Ut("chest","spine",.75)},{y:1.13,rx:.106,rz:.083,w:[["spine",1]]},{y:1.07,rx:.122,rz:.092,w:Ut("spine","hips",.5)},{y:1,rx:.143,rz:.106,rb:.115,w:[["hips",1]]},{y:.93,rx:.148,rz:.108,rb:.118,w:[["hips",1]]},{y:.885,rx:.12,rz:.09,w:[["hips",1]]}],a=i.tube(r,o,30);i.tubeLine({color:wn,mat:St.glow,w:[["chest",1]]},a,[[0,1.508],[0,1.1]],.0042,.004,26);for(let v of[1,-1])i.tubeLine({color:"#10131f",mat:St.cloth,w:[["chest",1]]},a,[[v*.3,1.43],[v*.55,1.35],[v*.6,1.2],[v*.5,1.1]],.0035,.003,7);let l=(v,d,m)=>{let _=0;for(;_<o.length-2&&d<o[_+1].y;)_++;let y=o[_],M=o[_+1],w=(y.y-d)/(y.y-M.y),b=A=>(y[A]??y.rz)+((M[A]??M.rz)-(y[A]??y.rz))*w,x=Math.cos(v),S=Math.sin(v),R=2.25;return is(Math.sign(S)*Math.abs(S)**(2/R)*(b("rx")+m),d,(y.cz??0)+Math.sign(x)*Math.abs(x)**(2/R)*((x<0?b("rb"):b("rz"))+m))},c={color:Is,mat:St.cloth,fold:1},h=(v,d)=>.4+.38*Math.max(0,(v-1.2)/.25)-(d>0?.05:0)+.06*Math.max(0,(1.12-v)/.12);i.shell(c,(v,d)=>{let m=1.462-v*.47,_=h(m,1),y=Math.PI*2-h(m,-1);return l(_+(y-_)*d,m,.013+.01*Math.max(0,v-.6))},14,34,.0055,{w:gu,flip:!0});for(let v of[1,-1]){i.shell({color:v>0?vc:md,mat:St.cloth,fold:.6},(_,y)=>{let M=1.455-_*.3,w=.44*Math.sin(.5+_*2.5)*(1-.25*_);return l(v*(h(M,v)+w*y),M,.021+.006*Math.sin(y*3))},9,4,.004,{w:gu,flip:!(v<0)});let d=[],m=[];for(let _=0;_<=16;_++){let y=1.455-_/16*.45,M=v*(h(y,v)+.012);d.push(l(M,y,.024)),m.push(is(Math.sin(M),0,Math.cos(M)))}i.line({color:wn,mat:St.leather,w:[["chest",1]]},d,m,.0042,.003,d.map(_=>gu(_)))}i.shell({color:Is,mat:St.cloth,fold:.4},(v,d)=>{let m=.62+d*(Math.PI*2-1.24),_=.5+.5*Math.sin(m),y=.062+v*(.03+.012*_);return is(Math.sin(m)*y*1.12,1.455+v*(.06+.052*_*(.6+.4*Math.max(0,Math.cos(m)+.4)))-Math.abs(Math.sin(m))*.004,-.014+Math.cos(m)*y)},5,26,.0055,{w:()=>Ut("chest","neck",.45)});let u=[["hips",1]],f=Ut("spine","hips",.5);i.tube({color:"#2a1c26",mat:St.leather,w:f},[{y:1.105,rx:.122,rz:.098,w:[["spine",1]]},{y:1.085,rx:.131,rz:.105,w:f},{y:1.045,rx:.141,rz:.112,w:f},{y:1.028,rx:.138,rz:.11,w:u}],26);for(let[v,d,m]of[[1.075,1.062,.137],[1.062,1.05,.14]])i.tube({color:wn,mat:St.armor,w:f},[{y:v,rx:m-.004,rz:m*.8-.003},{y:(v+d)/2,rx:m+.002,rz:m*.8+.002},{y:d,rx:m-.003,rz:m*.8-.002}],26);i.ellipsoid({color:wn,mat:St.armor,w:f},[.028,1.062,.113],[.015,.015,.008],10,6);for(let[v,d]of[["L",1],["R",-1]]){let m="arm"+v,_="fore"+v,y=d*e.shX,M=e.shY-e.uArm,w=M-e.fArm;i.tube({...r,w:[[m,1]]},[{y:1.452,rx:.022,rz:.026,cx:y-d*.008},{y:1.44,rx:.04,rz:.044,cx:y-d*.004},{y:1.41,rx:.0475,rz:.052,cx:y},{y:1.34,rx:.042,rz:.047,cx:y},{y:1.24,rx:.036,rz:.04,cx:y},{y:M+.03,rx:.034,rz:.037,cx:y,w:Ut(m,_,.2)},{y:M,rx:.034,rz:.037,cx:y,w:Ut(m,_,.5)},{y:M-.035,rx:.036,rz:.038,cx:y,w:Ut(m,_,.88)},{y:M-.09,rx:.035,rz:.038,cx:y,w:[[_,1]]},{y:w+.05,rx:.026,rz:.029,cx:y,w:[[_,1]]},{y:w-.004,rx:.022,rz:.027,cx:y,w:[[_,1]]}],16);let b=[{y:1.468,rx:.022,rz:.03,cx:y-d*.016},{y:1.456,rx:.048,rz:.054,cx:y-d*.008},{y:1.418,rx:.0615,rz:.066,cx:y},{y:1.35,rx:.056,rz:.061,cx:y},{y:1.27,rx:.052,rz:.057,cx:y}];if(d>0){i.tube({...c,w:[[m,1]]},[...b,{y:1.205,rx:.055,rz:.061,cx:y},{y:1.203,rx:.044,rz:.049,cx:y}],18);for(let R=0;R<9;R++){let A=R/9*6.283+.2,P=is(Math.sin(A)*.052,0,Math.cos(A)*.058),N=.03+t()*.055;i.lock({color:R%3?Is:md,mat:St.cloth,w:[[m,1]]},[0,.35,.7,1].map(I=>is(y+P.x*(1+I*.12),1.215-I*N,P.z*(1+I*.12))),.046,.005,is(y,1.2,0),{taper:I=>1-I*.95,flex:.05})}let x=[],S=[];for(let R=0;R<=90;R++){let A=R/90,P=A*6.283*6.5,N=M-.045-A*.17,I=.0385-A*.012;x.push(is(y+Math.sin(P)*I,N,Math.cos(P)*(I+.003))),S.push(is(Math.sin(P),0,Math.cos(P)))}i.line({color:wn,mat:St.glow,w:[[_,1]]},x,S,.0055,.0025)}else i.tube({...c,w:[[m,1]]},[...b,{y:M+.05,rx:.05,rz:.056,cx:y,w:Ut(m,_,.15)},{y:M,rx:.052,rz:.057,cx:y,w:Ut(m,_,.5)},{y:M-.05,rx:.052,rz:.058,cx:y,w:Ut(m,_,.88)},{y:M-.12,rx:.058,rz:.066,cx:y,w:[[_,1]]},{y:w+.055,rx:.068,rz:.08,cx:y,w:[[_,1]]},{y:w+.053,rx:.05,rz:.06,cx:y,w:[[_,1]]}],18),i.tube({color:vc,mat:St.cloth,w:[[_,1]]},[{y:w+.082,rx:.0695,rz:.0815,cx:y},{y:w+.052,rx:.0715,rz:.084,cx:y},{y:w+.05,rx:.052,rz:.062,cx:y}],18)}Ps(i,{color:xu,mat:St.skin},!1,{body:xc,size:.86});let p=e.hipJ,g=p-e.thigh;for(let[v,d]of[["L",1],["R",-1]]){let m="thigh"+v,_="shin"+v,y="foot"+v,M=d*e.hipX;i.tube({color:"#23263a",mat:St.cloth,fold:.6,w:[[m,1]]},[{y:p+.03,rx:.058,rz:.074,cx:M,w:Ut("hips",m,.4)},{y:p-.03,rx:.072,rz:.09,cx:M,w:Ut("hips",m,.75)},{y:p-.13,rx:.069,rz:.083,cx:M},{y:g+.16,rx:.057,rz:.066,cx:M},{y:g+.05,rx:.046,rz:.053,cx:M,w:Ut(m,_,.12)},{y:g,rx:.045,rz:.052,cx:M,cz:.004,w:Ut(m,_,.5)},{y:g-.06,rx:.044,rz:.049,cx:M,w:Ut(m,_,.9)},{y:g-.16,rx:.045,rz:.052,cx:M,cz:-.008,w:[[_,1]]}],18);let w=i.tube({color:gd,mat:St.leather,fold:.3,w:[[_,1]]},[{y:g-.05,rx:.049,rz:.057,cx:M,cz:.002},{y:g-.06,rx:.053,rz:.061,cx:M,cz:0},{y:g-.15,rx:.049,rz:.058,cx:M,cz:-.009},{y:g-.27,rx:.036,rz:.042,cx:M,cz:-.004},{y:.13,rx:.033,rz:.039,cx:M,w:Ut(_,y,.3)},{y:.075,rx:.035,rz:.046,cx:M,w:[[y,1]]}],16),b=x=>Array.from({length:13},(S,R)=>[R/12*Math.PI*2,x]);i.tubeLine({color:wn,mat:St.leather,w:[[_,1]]},w,b(g-.066),.006,.004,2);for(let x of[g-.2,g-.24,g-.28])i.tubeLine({color:m_,mat:St.leather,w:[[_,1]]},w,b(x),.012,.004,2);Tr(i,y,M,gd,"#0b0a0f",.84)}return i.build()}var ni=(i,t,e)=>new L(i,t,e),Mc=Oo({shX:.232,shY:1.418,hipX:.118,uArm:.3,fArm:.268,head:.97}),Rr="#7b5140",_u="#eceade",x_="#12d678",bc="#0f7a58",vd="#1a2a2a",_d="#c9bda2",v_="#d8c69a",Mu="#c08a3c",yu={jaw:1.2,cheek:1.05,neck:1.62,nose:1.35,brow:.0045,ear:1.12},Su={skin:Rr,skinShade:"#4a2a30",skinHi:"#c99274",sclera:"#f1ede2",lash:"#120a0c",brow:"#1a0f10",crease:"#4d2430",pupil:"#021a10",iris:["#03402a","#0a9562","#2df0a4","#c8ffe6"],irisRim:"#02281a",fibre:"#9fffd8",tilt:4e-4,slit:!1,fringe:[[-.09,.2],[.09,.2]]},Go=(i,t)=>.5*Math.sin(i*41+t)+.5*Math.sin(i*97+t*2.3),yd=i=>.0125-.062*Math.max(0,(i-.108)/.1)+.0045*Go(i*9,1.3),Md=i=>.052-.03*Math.max(0,(i-.02)/.06)+.004*Go(i*11,4.1),Sc=class extends es{draw(t,e){this.e=t,super.draw(t,e)}shade(t){super.shade(t);let e=this.look;t.fillStyle=e.skinShade,t.globalAlpha=.55,t.beginPath(),t.moveTo(-.006,.112),t.quadraticCurveTo(-.036,.118,-.07,.106),t.quadraticCurveTo(-.045,.104,-.012,.098),t.fill(),t.fillStyle="#33211f",t.globalAlpha=.22,t.beginPath(),t.moveTo(-.085,.045),t.quadraticCurveTo(-.045,.04,-.034,.02),t.quadraticCurveTo(0,.012,.034,.02),t.quadraticCurveTo(.045,.04,.085,.045),t.lineTo(.085,-.01),t.lineTo(-.085,-.01),t.fill(),t.globalAlpha=1}eye(t,e,n){if(n<0){t.save(),t.translate(.038,.0935),t.scale(.96,.9),t.translate(-.038,-.0955);let f=this.look;this.look={...f,iris:["#1c0c06","#4a2712","#8a5426","#c99a5c"],irisRim:"#140805",fibre:"#b98a50"},super.eye(t,{...e,gx:e.gx+.12},n),this.look=f,this.heavyBrow(t,e),t.restore();return}let s=.095,r=.04+e.gx*.007,o=s+e.gy*.005,a=Math.max(.25,Math.min(1.1,e.open)),l=()=>{t.beginPath(),t.moveTo(-.04,.25);for(let f=0;f<=60;f++){let p=.24-f/60*.188;t.lineTo(yd(p),p)}for(let f=0;f<=40;f++){let p=.0125+f/40*.08;t.lineTo(p,Md(p))}t.lineTo(.1,.25),t.closePath()};t.save(),l(),t.clip(),t.globalAlpha=.5,t.fillStyle="#a9b8b8",t.beginPath(),t.moveTo(.012,.112),t.quadraticCurveTo(.04,.126,.074,.108),t.quadraticCurveTo(.07,.074,.04,.072),t.quadraticCurveTo(.016,.078,.012,.112),t.fill(),t.globalAlpha=.42,t.beginPath(),t.moveTo(.09,.07),t.quadraticCurveTo(.055,.06,.03,.038),t.lineTo(.09,0),t.fill(),t.globalAlpha=1,t.fillStyle="#26332f",t.beginPath(),t.moveTo(.013,.1115-e.brow*.003),t.quadraticCurveTo(.04,.128,.074,.116),t.quadraticCurveTo(.042,.121,.0135,.1075-e.brow*.003),t.fill(),t.strokeStyle="#2c6b58",t.lineWidth=.0011,t.beginPath(),t.moveTo(.03,.14),t.bezierCurveTo(.048,.15,.066,.146,.064,.134),t.bezierCurveTo(.062,.127,.052,.13,.055,.137),t.stroke(),t.beginPath(),t.moveTo(.034,.146),t.bezierCurveTo(.044,.16,.06,.16,.07,.15),t.stroke(),t.beginPath(),t.moveTo(.044,.066),t.quadraticCurveTo(.05,.054,.047,.04),t.stroke(),t.fillStyle="#2c6b58",yc(t,.047,.0385,.0014,.0022);let c=()=>{t.beginPath(),t.moveTo(.019,s-.003),t.bezierCurveTo(.026,s+.0125*a,.048,s+.0145*a,.0625,s+.0035),t.bezierCurveTo(.054,s-.0125,.032,s-.0135,.019,s-.003)};t.fillStyle="#0a100f",c(),t.fill(),t.save(),c(),t.clip();let h=t.createRadialGradient(r,o,0,r,o,.0125);h.addColorStop(0,"rgba(210,255,235,1)"),h.addColorStop(.32,"rgba(45,240,164,1)"),h.addColorStop(.62,"rgba(10,140,90,.85)"),h.addColorStop(1,"rgba(4,40,28,0)"),t.fillStyle=h,yc(t,r,o,.0125,.0125),t.fillStyle="#02120b",yc(t,r,o,.0014,.0062),t.restore(),t.strokeStyle="#1a2320",t.lineWidth=.0016,c(),t.stroke();let u=(f,p)=>{for(let[g,v]of[["#17332a",1.9],["#0cd873",.95]])t.strokeStyle=g,t.lineWidth=p*v,t.beginPath(),f.forEach(([d,m],_)=>_?t.lineTo(d,m):t.moveTo(d,m)),t.stroke()};u([[.058,.103],[.063,.113],[.0595,.122],[.069,.133],[.066,.145],[.075,.158]],.0015),u([[.0595,.122],[.047,.129],[.043,.139],[.03,.146],[.022,.16],[.006,.166],[-.01,.18]],.0013),u([[.043,.139],[.047,.152],[.04,.168],[.046,.186]],.001),u([[.049,.084],[.052,.073],[.0465,.064],[.053,.052],[.049,.04],[.056,.028]],.0015),u([[.052,.073],[.063,.069],[.069,.058],[.08,.054]],.0011),u([[.0465,.064],[.034,.06],[.026,.051]],.001),u([[.03,.146],[.018,.14],[.01,.128]],9e-4),t.restore()}heavyBrow(t,e){let n=Math.max(0,e.brow);t.fillStyle=this.look.brow,t.beginPath(),t.moveTo(.01,.1085-n*.006),t.lineTo(.0135,.1175-n*.005),t.quadraticCurveTo(.04,.1262,.07,.1165+n*.002),t.quadraticCurveTo(.044,.115,.01,.1085-n*.006),t.fill()}nose(t){t.save(),t.translate(0,.0565),t.scale(1.45,1.1),t.translate(0,-.0565),super.nose(t),t.restore();let e=this.look;t.strokeStyle=e.crease,t.lineWidth=.0011,t.globalAlpha=.8;for(let n of[1,-1])t.beginPath(),t.moveTo(n*.0135,.0575),t.quadraticCurveTo(n*.026,.05,n*(.029+.002*(this.e?.smirk||0)),.036),t.stroke();t.globalAlpha=1}mouth(t,e){let n=this.look,s=.0315,r=.0275*e.mw,o=e.smirk;if(e.mo<=.05&&o<.5){t.save(),t.translate(0,s),t.scale(1.55,1.15),t.translate(0,-s),super.mouth(t,e),t.restore();return}let a=.006+e.mo*.017,l=.0045+o*.0055,c=()=>{t.beginPath(),t.moveTo(-r,s+l),t.quadraticCurveTo(-r*.5,s+.003,0,s+.0028),t.quadraticCurveTo(r*.5,s+.003,r,s+l*.9),t.bezierCurveTo(r*.86,s-a*.75,r*.5,s-a*1.15,0,s-a*1.18),t.bezierCurveTo(-r*.5,s-a*1.15,-r*.86,s-a*.75,-r,s+l),t.closePath()};t.fillStyle="#2a0a12",c(),t.fill(),t.save(),c(),t.clip(),e.mo>.3&&(t.fillStyle="#93343c",yc(t,0,s-a*1.2,r*.55,a*.55));let h=Math.max(0,e.mo-.25)*.016,u=s-a*.38,f=[[1,u+h*.5],[-1,u-h*.5]];for(let[p,g]of f){t.fillStyle=p>0?"#f4f1e4":"#ddd8ca";let v=9;for(let d=0;d<v;d++){let m=-r*.96+d*(2*r*.96)/v,_=m+2*r*.96/v,y=(m+_)/2,M=Math.abs(d-4)===2?.0022:0;t.beginPath(),t.moveTo(m+2e-4,g+p*.022),t.lineTo(m+3e-4,g+p*6e-4),t.quadraticCurveTo(y,g-p*(3e-4+M),_-3e-4,g+p*6e-4),t.lineTo(_-2e-4,g+p*.022),t.fill()}}t.globalAlpha=.35,t.fillStyle="#3a1420",t.beginPath(),t.moveTo(-r,s+l),t.quadraticCurveTo(-r*.5,s+.003,0,s+.0028),t.quadraticCurveTo(r*.5,s+.003,r,s+l),t.lineTo(r,s+l-.0035),t.quadraticCurveTo(0,s-.0015,-r,s+l-.0035),t.fill(),t.globalAlpha=1,t.restore(),t.strokeStyle=n.lash,t.lineWidth=.0014,c(),t.stroke(),t.lineWidth=.0013;for(let p of[1,-1])t.beginPath(),t.moveTo(p*r*.99,s+l+.0036),t.quadraticCurveTo(p*r*1.13,s+l*.7,p*r*1.05,s+l-.0055),t.stroke();t.strokeStyle=n.crease,t.lineWidth=.0011,t.beginPath(),t.moveTo(-.009,s-a*1.2-.0048),t.quadraticCurveTo(0,s-a*1.2-.0068,.009,s-a*1.2-.0048),t.stroke()}},yc=(i,t,e,n,s)=>{i.beginPath(),i.ellipse(t,e,n,s,0,0,7),i.fill()};function Sd(i,t,e){let n=0;for(;n<Rs.length-2&&t<Rs[n+1][0];)n++;let s=Rs[n],r=Rs[n+1],o=Math.min(1,Math.max(0,(s[0]-t)/(s[0]-r[0]))),a=f=>s[f]+(r[f]-s[f])*o,l=Math.min(1,Math.max(0,(.085-t)/.06)),c=Math.exp(-((t-.085)**2)/.0012),h=a(1)*(1+(yu.jaw-1)*l)*(1+(yu.cheek-1)*c)+e,u=a(2)+e;return[h,u]}var __=(i,t,e)=>{let[n,s]=Sd(0,t,e),r=Math.sin(i),o=Math.cos(i),a=o>0?2.25:2,l=Math.sign(r)*Math.abs(r)**(2/a)*n,c=Math.sign(o)*Math.abs(o)**(2/a)*(o>0?s:s*1.2);return o>0&&(c+=Math.exp(-((t-.118)**2)/12e-5-l*l/.004)*.0045+.004*Math.exp(-((t-.075)**2)/4e-4-(l-.05)**2/6e-4)),ni(l,Je+t,c)};function bd(){let i=new Bi,t=un(5),e=Mc.D,n=[["chest",1]];Cs(i,Rr,yu),i.shell({color:_u,mat:St.face,w:[["head",1]]},(x,S)=>{let A=.236-.04*S*S+.004*Go(S*2,.7)*Math.min(1,S*6),P=.0125,N=0,I=.1;for(let O=0;O<3;O++){let[z]=Sd(0,I,.005),k=yd(I),B=Math.sign(k)*Math.asin(Math.min(1,Math.abs(k/z)**1.125));N=B+(1.72-B)*S;let q=Math.sin(N)**.89*z||0;I=A+(Md(Math.max(P,Number.isFinite(q)?q:0))-A)*x}return __(N,I,.0062)},26,22,.0042,{flip:!1}),i.ellipsoid({color:Mu,mat:St.armor,w:[["head",1]]},[.088,Je+.115,-.012],[.005,.01,.01],10,6);let a=(x,S=.16)=>({color:Rr,mat:St.skin,fold:S,w:x}),l="#57303a",c=[{y:1.515,rx:.078,rz:.072,cz:-.016,w:Ut("neck","chest",.5)},{y:1.488,rx:.12,rz:.084,cz:-.02,n:2.1},{y:1.462,rx:.18,rz:.1,cz:-.018,n:2.3},{y:1.43,rx:.232,rz:.118,cz:-.01,n:2.4},{y:1.38,rx:.25,rz:.136,rb:.15,n:2.5},{y:1.32,rx:.244,rz:.14,rb:.152,n:2.4},{y:1.26,rx:.224,rz:.134,rb:.138,n:2.3,w:Ut("chest","spine",.25)},{y:1.19,rx:.196,rz:.128,n:2.2,w:Ut("chest","spine",.65)},{y:1.12,rx:.18,rz:.126,n:2.2,w:[["spine",1]]},{y:1.05,rx:.178,rz:.128,n:2.2,w:Ut("spine","hips",.5)},{y:.98,rx:.186,rz:.134,w:[["hips",1]]},{y:.9,rx:.17,rz:.12,w:[["hips",1]]}],h=i.tube(a(n),c,34);for(let x of[1,-1]){let S=new Tt().makeRotationZ(x*-.16);i.ellipsoid(a(n),[x*.108,1.366,.084],[.118,.07,.056],20,12,S),i.ellipsoid(a(n),[x*.115,1.468,-.03],[.12,.046,.062],16,10,new Tt().makeRotationZ(x*-.3)),i.ellipsoid(a(n),[x*.17,1.3,-.055],[.085,.12,.085],16,10);for(let[R,A]of[[0,1.236],[1,1.176],[2,1.114]])i.ellipsoid(a(R?[["spine",1]]:Ut("chest","spine",.5)),[x*.041,A,.112-R*.002],[.042,.033,.026],14,8);for(let[R,A]of[[0,1.262],[1,1.215],[2,1.168]])i.ellipsoid(a(Ut("chest","spine",.5)),[x*(.15-R*.012),A,.078],[.036,.022,.03],10,6,new Tt().makeRotationZ(x*.5));i.tubeLine({color:l,mat:St.skin,w:n},h,[[Math.PI-x*.3,1.42],[Math.PI-x*.75,1.34],[Math.PI-x*.5,1.24]],.004,.003,6),i.line({color:l,mat:St.skin,w:n},Array.from({length:9},(R,A)=>{let P=A/8;return ni(x*(.012+P*.165),1.3-.022*Math.sin(P*2.6)+P*P*.055,.146-.012*P-P*P*.05)}),Array.from({length:9},(R,A)=>ni(x*.4*A/8,-.1,1).normalize()),.0055,.004,null,!0)}i.tubeLine({color:l,mat:St.skin,w:n},h,[[Math.PI,1.44],[Math.PI,1.2],[Math.PI,1.08]],.005,.004,8);let u="#c08a70";for(let[x,S]of[[[[-.1,1.25],[-.03,1.2],[.02,1.13]],.142]])i.line({color:u,mat:St.skin,w:n},x.map(([R,A])=>ni(R,A,S-R*R*.9)),x.map(([R])=>ni(R*2,0,1).normalize()),.008,.004,x.map(R=>R[1]>1.27?n:[["spine",1]]),!0);let f=[["armL",.72],["chest",.28]],p=e.shX,g=(x,S,R)=>ni(p-.01+Math.cos(x)*Math.sin(S)*R,1.41+Math.cos(S)*R*1.04,Math.sin(x)*Math.sin(S)*R*1.04);((x,S,R,A,P,N)=>i.shell({color:_u,mat:St.armor,w:f},(I,O)=>g(S+(R-S)*O+.05*Go(I*2,N)*(Math.abs(O-.5)*2)**4,A+(P+.16*Go(O*2.2,N)-A)*I,x),12,22,.006))(.121,-1.75,1.75,.1,1.62,2.2);let d=x=>({color:x_,mat:St.glow,w:x}),m=(x,S)=>{let R=[],A=[],P=ni(p-.01,1.41,0);for(let N=0;N<x.length-1;N++)for(let I=0;I<=4;I++){if(I===4&&N<x.length-2)continue;let O=I/4,z=g(x[N][0]+(x[N+1][0]-x[N][0])*O,x[N][1]+(x[N+1][1]-x[N][1])*O,.1275);R.push(z),A.push(z.clone().sub(P).normalize())}i.line(d(f),R,A,S,.002)};m([[1.5,.25],[1.1,.55],[1.35,.8],[.95,1.02],[1.15,1.4]],.0062),m([[.95,1.02],[.55,.95],[.3,1.2],[.38,1.5]],.005),m([[1.35,.8],[1.62,1.05]],.0045),m([[.55,.95],[.35,.65],[-.1,.6]],.0045),m([[-.7,.35],[-.9,.75],[-.6,1],[-.85,1.4]],.0055);let _=(x,S)=>{let R=Math.min(.999,Math.abs(x)/.25),A=.137*(1-R**2.5)**.4-.006,P=Math.abs(x)-.108,N=S-1.366,I=Math.cos(.16),O=Math.sin(.16),z=(P*I-N*O)/.118,k=(P*O+N*I)/.07,B=1-z*z-k*k;return Math.max(A,B>0?.084+.056*Math.sqrt(B):0)},y=(x,S,R,A)=>{let P=[],N=[];for(let I=0;I<S.length-1;I++)for(let O=0;O<=5;O++){if(O===5&&I<S.length-2)continue;let z=O/5,k=S[I][0]+(S[I+1][0]-S[I][0])*z,B=S[I][1]+(S[I+1][1]-S[I][1])*z,q=.004;P.push(ni(k,B,_(k,B))),N.push(ni(-(_(k+q,B)-_(k-q,B))/(2*q),-(_(k,B+q)-_(k,B-q))/(2*q),1).normalize())}i.line(x,P,N,R,.0045,null,!0)},M=(x,S=.0062)=>y(d(n),x,S);M([[.196,1.418],[.165,1.398],[.15,1.372],[.112,1.378],[.088,1.345],[.052,1.356],[.03,1.33]],.0075),M([[.15,1.372],[.158,1.345],[.134,1.326],[.14,1.306]]),M([[.112,1.378],[.098,1.402],[.068,1.408],[.05,1.426]]),y({color:"#c08a70",mat:St.skin,w:n},[[-.19,1.405],[-.12,1.36],[-.055,1.325]],.009);for(let[x,S]of[["L",1],["R",-1]]){let R="arm"+x,A="fore"+x,P=S*e.shX,N=e.shY-e.uArm,I=N-e.fArm;i.ellipsoid(a([[R,.75],["chest",.25]]),[P+S*.01,1.412,0],[.09,.094,.098],18,12);let O=i.tube(a([[R,1]]),[{y:1.45,rx:.05,rz:.06,cx:P},{y:1.4,rx:.08,rz:.088,cx:P},{y:1.33,rx:.076,rz:.086,cx:P+S*.004},{y:1.27,rx:.077,rz:.09,cx:P+S*.004},{y:1.2,rx:.068,rz:.077,cx:P},{y:N+.02,rx:.058,rz:.062,cx:P,w:Ut(R,A,.25)},{y:N-.01,rx:.059,rz:.062,cx:P,w:Ut(R,A,.6)},{y:N-.05,rx:.068,rz:.07,cx:P,w:[[A,1]]},{y:N-.1,rx:.069,rz:.071,cx:P,w:[[A,1]]},{y:N-.18,rx:.056,rz:.058,cx:P,w:[[A,1]]},{y:I+.02,rx:.042,rz:.048,cx:P,w:[[A,1]]},{y:I-.01,rx:.038,rz:.045,cx:P,w:[[A,1]]}],20);if(i.tubeLine({color:l,mat:St.skin,w:[[R,1]]},O,[[S*1.2,1.335],[S*.75,1.29],[S*.7,1.215]],.0045,.003,6),S>0){let z=i.tube({color:_u,mat:St.armor,w:[[A,1]]},[{y:N-.05,rx:.066,rz:.068,cx:P},{y:N-.054,rx:.078,rz:.081,cx:P},{y:N-.1,rx:.079,rz:.081,cx:P},{y:N-.18,rx:.065,rz:.068,cx:P},{y:I+.022,rx:.053,rz:.059,cx:P},{y:I+.018,rx:.042,rz:.048,cx:P}],18);i.tubeLine(d([[A,1]]),z,[[.7,N-.056],[1,N-.09],[.75,N-.12],[1.05,N-.17],[.85,I+.026]],.0062,.004,4),i.tubeLine(d([[A,1]]),z,[[.75,N-.12],[.3,N-.14],[.1,N-.18]],.005,.004,4),i.tubeLine(d([[A,1]]),z,[[2.6,N-.056],[2.3,N-.11],[2.7,N-.16],[2.4,I+.026]],.0055,.004,4)}else{let z=i.tube({color:_d,mat:St.cloth,fold:.7,w:[[A,1]]},[{y:N-.075,rx:.066,rz:.068,cx:P},{y:N-.08,rx:.074,rz:.076,cx:P},{y:N-.18,rx:.061,rz:.063,cx:P},{y:I+.004,rx:.045,rz:.052,cx:P},{y:I,rx:.036,rz:.042,cx:P}],18);for(let k=0;k<6;k++)i.tubeLine({color:"#7a6a55",mat:St.cloth,w:[[A,1]]},z,Array.from({length:13},(B,q)=>[q/12*6.283,N-.1-k*.027-.012*Math.sin(q/12*6.283+k)]),.0032,.002,2)}}Ps(i,a([["hips",1]],0),!1,{body:Mc,size:1.42});let w=[["hips",1]],b=Ut("spine","hips",.7);i.tube({color:bc,mat:St.cloth,fold:1,w:b},[{y:1.125,rx:.18,rz:.132,w:[["spine",1]]},{y:1.11,rx:.194,rz:.146,w:Ut("spine","hips",.3)},{y:1.05,rx:.2,rz:.152,w:b},{y:.985,rx:.204,rz:.154,w},{y:.972,rx:.19,rz:.14,w}],30);for(let x of[0,Math.PI]){let S=[],R=[];for(let O=0;O<=150;O++){let z=O/150*6.283,k=z*17+x,B=.206+Math.cos(k)*.012;S.push(ni(Math.sin(z)*B,1.03+Math.sin(k)*.012-.018*Math.cos(z),Math.cos(z)*B*.77)),R.push(ni(Math.sin(z),0,Math.cos(z)))}let P=[],N=[],I=6;S.forEach((O,z)=>{let k=S[Math.min(150,z+1)].clone().sub(S[Math.max(0,z-1)]).normalize(),B=R[z],q=k.clone().cross(B);for(let X=0;X<I;X++){let j=X/I*6.283;N.push(O.clone().addScaledVector(B,Math.cos(j)*.0125).addScaledVector(q,Math.sin(j)*.0125))}});for(let O=0;O<150;O++)for(let z=0;z<I;z++){let k=O*I+z,B=O*I+(z+1)%I;P.push([k,B,k+I],[B,B+I,k+I])}i.patch(N,P,{color:x?v_:"#b7a276",mat:St.cloth,w:b})}i.tube({color:vd,mat:St.cloth,fold:1,w},[{y:1,rx:.188,rz:.138},{y:.94,rx:.2,rz:.146},{y:.88,rx:.18,rz:.14},{y:.835,rx:.1,rz:.105}],26);for(let[x,S]of[["L",1],["R",-1]]){let R="thigh"+x,A="shin"+x,P="foot"+x,N=S*e.hipX,I=e.hipJ-e.thigh,O=N+S*.012;i.tube({color:vd,mat:St.cloth,fold:1.25,w:[[R,1]]},[{y:.985,rx:.09,rz:.12,cx:N-S*.01,w},{y:.93,rx:.108,rz:.136,cx:N,w:Ut("hips",R,.5)},{y:.84,rx:.12,rz:.14,cx:O,w:Ut("hips",R,.85)},{y:.7,rx:.121,rz:.134,cx:O},{y:I+.07,rx:.117,rz:.128,cx:O,w:Ut(R,A,.15)},{y:I,rx:.119,rz:.128,cx:O,w:Ut(R,A,.5)},{y:I-.07,rx:.126,rz:.134,cx:O,w:Ut(R,A,.9)},{y:.335,rx:.132,rz:.14,cx:O,w:[[A,1]]},{y:.275,rx:.122,rz:.128,cx:O,w:[[A,1]]},{y:.245,rx:.074,rz:.08,cx:N,w:[[A,1]]}],26);let z=i.tube({color:_d,mat:St.cloth,fold:.7,w:[[A,1]]},[{y:.3,rx:.07,rz:.076,cx:N},{y:.22,rx:.062,rz:.069,cx:N},{y:.13,rx:.049,rz:.056,cx:N,w:Ut(A,P,.3)},{y:.08,rx:.052,rz:.062,cx:N,w:[[P,1]]}],18);for(let k=0;k<6;k++)i.tubeLine({color:"#7a6a55",mat:St.cloth,w:[[A,1]]},z,Array.from({length:13},(B,q)=>[q/12*6.283,.235-k*.022+.008*Math.sin(q/12*6.283+k*2)]),.0032,.002,2);Tr(i,P,N,Rr,Rr,1.28,St.skin);for(let k=0;k<5;k++)i.ellipsoid({color:Rr,mat:St.skin,w:[[P,1]]},[N+S*(-.034+k*.0185),.02-k*.001,.182-k*k*.003],[.0115-k*7e-4,.013,.018],8,6)}return i.build()}var Ke=(i=0,t=0,e=0)=>new L(i,t,e);function Ls(i,t,e,n,s,r=1.4){let o=t.attributes.position.count,a=new Lt(e),l=new Float32Array(o*3),c=new Float32Array(o*3);for(let h=0;h<o;h++)l.set([a.r,a.g,a.b],h*3),c[h*3]=n;t.setAttribute("aColor",new Ee(l,3)),t.setAttribute("aAux",new Ee(c,3));for(let h of[!1,!0]){let u=new jt(t,Ts({outline:h,uniforms:{uGlowCol:s.uGlowCol,uGlow:s.uGlow,uSelf:s.uSelf,uShade:s.uShade,uLine:{value:r}}}));u.frustumCulled=!1,i.add(u)}}var wc=class extends Ar{constructor(){super({geo:xd(),look:vu,face:new _c(vu),body:xc,scale:1.02,glow:"#ffd98a",self:[.4,1],shade:Ke(.46,.36,.58),line:1.6}),this.name="sahab";let t=.34,e=Math.PI*2-.34;this.skirt=this.addCloth({cols:27,rows:16,length:.86,anchor:pu("hips",1.035,.146,.116,t,e),outward:mu("hips",t,e,3.4),flare:.85,colors:{outer:Is,inner:vc,trim:Is},trimI:0,tatter:.24,wind:.75,stiff:.32,lengthAt:n=>.8+.24*n+.05*Math.sin(n*23)}),this.braid=this.addCloth({cols:3,rows:20,length:.8,anchor:(n,s,r)=>n.point("head",[(s-.5)*.03,-.008,-.118],r),outward:(n,s,r)=>r.set(0,-1,-.3).normalize().transformDirection(n.get("head")),flare:0,colors:{outer:"#000",inner:"#000",trim:"#000"},wind:.3,stiff:.55,pinRows:1,drag:.982}),this.braid.mesh.visible=!1,this.buildBraid(),this.buildFork()}buildBraid(){let r=[];this.bg=new xe,this.lobes=[];let o=0;for(let u=0;u<26;u++){let f=u%2?1:-1;this.lobes.push({t:(u+.6)/26*.9,side:f});for(let p=0;p<8;p++)for(let g=0;g<7;g++){let v=o+p*7+g,d=o+p*7+(g+1)%7;r.push(v,v+7,d,d,v+7,d+7)}o+=63}let a=10,l=1638;for(let u=0;u<a-1;u++)for(let f=0;f<7;f++){let p=l+u*7+f,g=l+u*7+(f+1)%7;r.push(p,p+7,g,g,p+7,g+7)}let c=1638+a*7;this.bg.setAttribute("position",new Ee(new Float32Array(c*3),3)),this.bg.setAttribute("normal",new Ee(new Float32Array(c*3),3)),this.bg.setIndex(r),this.bm={SEG:13,J:7,I:8,T:a,tb:l};let h=new we;Ls(h,this.bg,"#1f1e2d",3,this.u,1.4),this.add(h),this.clasps=[.33,.62,.905].map((u,f)=>{let p=new we;return Ls(p,new an(.0225-f*.003,.0225-f*.003,.016,12),wn,1,this.u,1.2),p.matrixAutoUpdate=!1,this.add(p),{g:p,t:u}})}frameAt(t,e,n,s,r){let o=this.braid,a=o.p,l=o.rows,c=Math.min(l-1.001,Math.max(0,t*(l-1))),h=Math.floor(c),u=c-h,f=(_,y,M)=>{_=Math.max(0,Math.min(l-1,_));let w=(_*3+y)*3;return M.set(a[w],a[w+1],a[w+2])},p=(_,y,M,w,b)=>.5*(2*y+(M-_)*b+(2*_-5*y+4*M-w)*b*b+(3*y-_-3*M+w)*b*b*b),g=f(h-1,1,this.t1||=Ke()),v=f(h,1,this.t2||=Ke()),d=f(h+1,1,this.t3||=Ke()),m=f(h+2,1,this.t4||=Ke());return e.set(p(g.x,v.x,d.x,m.x,u),p(g.y,v.y,d.y,m.y,u),p(g.z,v.z,d.z,m.z,u)),n.subVectors(d,v).lerp(m.clone().sub(d),u*.5).normalize(),f(h,2,s).sub(f(h,0,g)),s.addScaledVector(n,-s.dot(n)).normalize(),r.crossVectors(s,n).normalize(),e}poseBraid(){let{J:t,I:e,T:n,tb:s}=this.bm,r=this.bg.attributes.position.array,o=this.bg.attributes.normal.array,a=Ke(),l=Ke(),c=Ke(),h=Ke(),u=Ke(),f=Ke(),p=Ke(),g=Ke(),v=Ke(),d=0,m=this.rig.scale,_=(y,M,w)=>{for(let b=0;b<t;b++){let x=b/t*6.283;v.copy(p).multiplyScalar(Math.cos(x)).addScaledVector(g,Math.sin(x)),u.copy(y).addScaledVector(p,Math.cos(x)*M).addScaledVector(g,Math.sin(x)*w),r[d*3]=u.x,r[d*3+1]=u.y,r[d*3+2]=u.z,o[d*3]=v.x,o[d*3+1]=v.y,o[d*3+2]=v.z,d++}};for(let y of this.lobes){let M=(.0315-.0135*y.t)*m,w=.062;this.frameAt(y.t,a,l,c,h);let b=a.clone(),x=l.clone(),S=c.clone(),R=h.clone();for(let A=0;A<=e;A++){let P=A/e,N=Math.sin(Math.PI*Math.min(1,.08+P*.94))**.6;f.copy(b).addScaledVector(S,y.side*M*(.95-1.15*P)*(.35+.65*Math.sin(.5+P*1.9))).addScaledVector(x,(P-.4)*w*m).addScaledVector(R,M*.1*(P-.5)),p.copy(S).addScaledVector(x,y.side*.75).normalize(),g.copy(R),_(f,M*.52*N,M*.7*N)}}d=s;for(let y=0;y<n;y++){let M=y/(n-1);this.frameAt(.9+M*.1,a,l,c,h);let w=.021*m*(1-M)**.6*(.7+.8*Math.sin(M*2.4));p.copy(c),g.copy(h),a.addScaledVector(l,M*.05*m),_(a,w+5e-4,w*.8+5e-4)}this.bg.attributes.position.needsUpdate=this.bg.attributes.normal.needsUpdate=!0;for(let y of this.clasps)this.frameAt(y.t,a,l,c,h),y.g.matrix.makeBasis(c.clone().multiplyScalar(1.15*m),l.clone().multiplyScalar(-m),h.clone().multiplyScalar(m)).setPosition(a)}buildFork(){let t=this.fork=new we,e=(r,o,a,l)=>Ls(t,r,o,a,this.u,l),n=Math.PI/2;e(new an(.0115,.0135,.34,12).rotateX(n).translate(0,0,-.07),"#3a2226",6);for(let r=0;r<7;r++)e(new kn(.0132,.0022,5,12).translate(0,0,-.2+r*.04),Is,6,.9);e(new ei(.019,12,8).translate(0,0,-.25),wn,1),e(new an(.016,.012,.05,10).rotateX(n).translate(0,0,.12),wn,1);let s=[];for(let r=0;r<=14;r++){let o=-n+r/14*Math.PI;s.push(Ke(0,Math.sin(o)*.034,.185-Math.cos(o)*.04))}e(new ur(new ar(s),20,.0095,8),"#9aa3b4",1);for(let r of[1,-1]){let o=r>0?.74:.62,a=new an(.0052,.0125,o,4,1).rotateY(Math.PI/4).rotateX(n).translate(0,r*.034,.185+o/2);e(a.toNonIndexed(),"#aeb7c6",1),a.computeVertexNormals(),e(new Cn(.003,.0035,o*.9).translate(0,r*.0235,.185+o*.47),wn,4)}t.traverse(r=>{r.geometry&&!r.geometry.done&&(r.geometry.computeVertexNormals(),r.geometry.done=1)}),t.matrixAutoUpdate=!1,this.add(t)}update(...t){super.update(...t),this.poseBraid(),this.fork.matrix.copy(this.rig.sword),this.updateMatrixWorld(!0)}forkPoint(t,e=Ke()){return e.set(0,0,.12+.8*t).applyMatrix4(this.rig.sword)}},Ec=class extends Ar{constructor(){super({geo:bd(),look:Su,face:new Sc(Su),body:Mc,scale:1.17,glow:"#12f07c",self:[1,.45],shade:Ke(.42,.4,.58),line:1.9}),this.name="nimr";for(let r of this.caps)r.r*=1.35;this.u.uCrack={value:0};for(let r of[this.body,this.ink])r.material.uniforms.uCrack=this.u.uCrack;let t={outer:bc,inner:"#0a4537",trim:bc};for(let[r,o,a]of[[-.135,.7,.115],[-.065,.54,.1]])this.addCloth({cols:6,rows:14,length:o,anchor:(l,c,h)=>l.point("hips",[r+(c-.5)*a,.035-Math.abs(c-.5)*.01,.158-(r+(c-.5)*a)**2*2],h),outward:(l,c,h)=>h.set(-.25,-1,.42).normalize().transformDirection(l.get("hips")),flare:.35,colors:t,tatter:.22,trimI:0,wind:.9,stiff:.25});this.cord=this.addCloth({cols:2,rows:6,length:.115,anchor:(r,o,a)=>r.point("hips",[.2,.05,.118+(o-.5)*.016],a),outward:(r,o,a)=>a.set(.35,-1,0).normalize().transformDirection(r.get("hips")),flare:0,colors:{outer:"#d8c69a",inner:"#b7a276",trim:"#d8c69a"},trimI:0,wind:.12,stiff:.6,drag:.992});let e=this.bell=new we,n=[[.002,.062],[.016,.06],[.026,.05],[.031,.03],[.036,.01],[.047,0],[.046,-.006],[.036,-.004],[.004,.004]].map(r=>new tt(...r)),s=new go(n.reverse(),20);s.computeVertexNormals(),Ls(e,s,Mu,1,this.u,1.4),Ls(e,new kn(.0125,.0036,6,14).translate(0,.072,0),"#8a5f2a",1,this.u,1),Ls(e,new kn(.0335,.0022,5,20).rotateX(Math.PI/2).translate(0,.02,0),"#6b4820",1,this.u,.8),Ls(e,new ei(.0115,10,8).translate(0,-.012,0),"#5a3d1c",1,this.u,1),e.matrixAutoUpdate=!1,this.add(e)}update(...t){super.update(...t);let e=this.cord,n=e.p,s=e.rows-1,r=u=>Ke((n[u*6]+n[u*6+3])/2,(n[u*6+1]+n[u*6+4])/2,(n[u*6+2]+n[u*6+5])/2),o=r(s),a=r(s-2).sub(o).normalize(),l=Ke(0,0,1).addScaledVector(a,-a.z).normalize(),c=Ke().crossVectors(a,l),h=this.rig.scale*1.15;this.bell.matrix.makeBasis(c.multiplyScalar(h),a.clone().multiplyScalar(h),l.multiplyScalar(h)).setPosition(o.addScaledVector(a,-.078*h)),this.updateMatrixWorld(!0)}};var Wn=26,bn=-56,Si=8,Vn=16,Mi=7,bu=9.5,ss=[0,11.4,bn+1.6],Xn=[[-6.4,-3.2,2.5],[6.6,-7.5,2.7],[-8.4,-21,3],[5.2,-27,2.2],[-2,-40,3.4],[8.8,7.5,2.4],[-7.2,11,2]],Ns=i=>[Math.sin(i)*Vn,Mi+Math.cos(i)*bu],Le=(i,t,e)=>new L(i,t,e),At={iron:"#2f4247",iron2:"#3f565a",rust:"#7a4a33",brick:"#6b5a52",brick2:"#59504e",stone:"#8f9a92",wood:"#6a4a36",green:"#2f5a4a",cream:"#c9bf9d",dark:"#141c20",pale:"#dff3ea",leaf:"#4f6b3e"},Cr=()=>new ye({uniforms:He(),side:ke,vertexShader:"attribute vec3 aC; attribute float aE; varying vec3 vC,vN,vP; varying float vE; void main(){ vC=aC; vE=aE; vec4 w=modelMatrix*vec4(position,1.); vN=normalize(mat3(modelMatrix)*normal); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`precision highp float; ${Ze}${Ie} varying vec3 vC,vN,vP; varying float vE;
   void main(){ vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N;
    float n=vn3(vP*vec3(2.1,.7,2.1))*.6+vn3(vP*vec3(9.,2.2,9.))*.4;                    // vertical grime
    float l=smoothstep(.50,.55,dot(N,uKeyDir)*.5+.5+(n-.45)*.34), l2=smoothstep(.30,.34,dot(N,uKeyDir)*.5+.5+(n-.45)*.3);
    vec3 c=vC*mix(mix(vec3(.17,.27,.32),vec3(.32,.46,.50),l2),vec3(.98,1.,.88),l)*(.72+.5*n);
    float drip=smoothstep(.62,.80,vn(vec2(dot(vP.xz,vec2(1.,1.))*3.1,vP.y*.35)))*(1.-abs(N.y)); c=mix(c,c*vec3(.62,.50,.42),drip*.55);
    if(abs(vP.x)>15.5||vP.z<-55.5){ float q=abs(vP.x)>15.5?vP.z:vP.x; vec2 bk=vec2(q*2.1,vP.y*5.6); float rw=floor(bk.y); bk.x+=.5*mod(rw,2.); vec2 bf=fract(bk); float mo=max(step(bf.x,.05),step(bf.y,.13)); float far=exp(-distance(vP,cameraPosition)*.045); c*=mix(1.,mix(.80+.45*h21(vec2(floor(bk.x),rw)),.55,mo),far); }
    float line=smoothstep(1.35,.0,vP.y+(vn(vP.xz*1.7)-.5)*.5); c=mix(c,c*vec3(.42,.62,.52),line*.75);                 // tide mark
    c+=vec3(.20,.30,.30)*smoothstep(.8,.97,N.y)*.22*(.4+n);
    for(int i=0;i<2;i++){ vec4 L=i==0?uRed:uBlue; vec3 q=i==0?CRIM:AZUR; vec3 d=L.xyz-vP; float r=length(d); d/=r; c+=(vC*1.4+.02)*q*(L.w/(1.+L.w*.15))/(1.+r*r*.10)*.55*(.25+smoothstep(.0,.08,dot(N,d)+(n-.4)*.4)*1.2); }
    c+=vC*vE*2.4; gl_FragColor=vec4(applyFog(c,vP),1.); }`});function wd(){let i=new we,t=un(77),e=[],n=new Tt,s=(d,m,_,y,M,w,b,x=0,S)=>{let R=new Cn(d,m,_);S&&R.applyMatrix4(n.makeRotationFromEuler(new tn(...S))),e.push(rn(R.translate(y,M,w),b,x))},r=(d,m,_,y,M,w,b,x=0,S,R=10)=>{let A=new an(d,m,_,R);S&&A.applyMatrix4(n.makeRotationFromEuler(new tn(...S))),e.push(rn(A.translate(y,M,w),b,x))},o=(d,m,_,y,M)=>{let w=m.clone().sub(d),b=w.length(),x=new Cn(_,y,b+.05),S=new Tt().lookAt(d,m,Math.abs(w.y)>b*.98?Le(1,0,0):Le(0,1,0));x.applyMatrix4(S).translate((d.x+m.x)/2,(d.y+m.y)/2,(d.z+m.z)/2),e.push(rn(x,M))},a=(d,m,_,y,M,w,b=0)=>{let x=new Li(d,20);M&&x.rotateY(M),e.push(rn(x.translate(m,_,y),w,b))},l=[];for(let d=Wn;d>=bn;d-=Si)l.push(d);let c=22,h=d=>(d/c*2-1)*Math.PI/2;l.forEach((d,m)=>{for(let _=0;_<c;_++){if(t()<.05&&_>6&&_<16)continue;let[y,M]=Ns(h(_)),[w,b]=Ns(h(_+1));o(Le(y,M,d),Le(w,b,d),.16,.34,At.iron);let x=.93,[S,R]=[y*x,Mi+(M-Mi)*x],[A,P]=[w*x,Mi+(b-Mi)*x];o(Le(S,R,d),Le(A,P,d),.1,.14,At.iron2),o(Le(_%2?y:S,_%2?M:R,d),Le(_%2?A:w,_%2?P:b,d),.06,.07,At.iron2)}});for(let d=1;d<c;d++){let[m,_]=Ns(h(d));l.slice(0,-1).forEach(y=>{t()<.1||s(.1,.16,Si,m,_,y-Si/2,At.iron)})}for(let d=0;d<9;d++){let m=(t()-.5)*1.7,[_,y]=Ns(m),M=Wn-6-t()*66;o(Le(_,y,M),Le(_+(t()-.5)*1.8,y-1.6-t()*2.6,M+(t()-.5)*2.4),.08,.12,At.rust)}for(let d of[1,-1])s(.5,Mi+.6,Wn-bn,d*(Vn+.25),Mi/2-.2,(Wn+bn)/2,At.brick),s(.9,.35,Wn-bn,d*(Vn-.1),Mi+.1,(Wn+bn)/2,At.stone),l.slice(0,-1).forEach(m=>{let _=m-Si/2,y=1.7,M=new In;M.moveTo(-y,0),M.lineTo(y,0),M.lineTo(y,2.6),M.absarc(0,2.6,y,0,Math.PI),M.closePath(),a(M,d*(Vn-.03),1.7,_,-d*Math.PI/2,At.pale,t()<.8?.34:.1);for(let w of[-.85,0,.85])s(.08,4,.07,d*(Vn-.07),3.6,_+w,At.iron);for(let w of[2.9,4.2])s(.08,.07,3.4,d*(Vn-.07),w,_,At.iron);s(.7,7.2,.95,d*(Vn-.15),3.4,m,At.brick2),s(.95,.3,1.2,d*(Vn-.15),6.5,m,At.stone)});let u=new In;u.moveTo(-Vn-1,-1),u.lineTo(Vn+1,-1),u.lineTo(Vn+1,Mi+bu+2),u.lineTo(-Vn-1,Mi+bu+2),u.closePath();let f=new mi;f.moveTo(-10.6,6.2),f.absellipse(0,6.2,10.6,9.2,Math.PI,0,!0),f.closePath(),u.holes.push(f);let p=(d,m,_)=>{let y=new mi;return y.moveTo(d-m,.2),y.lineTo(d-m,_-m),y.absarc(d,_-m,m,Math.PI,0,!0),y.lineTo(d+m,.2),y.closePath(),y};for(let d of[-9.5,9.5])u.holes.push(p(d,1.6,4.9));a(u,0,0,bn,0,At.brick2);for(let d=0;d<=12;d++){let m=Math.PI*d/12;o(Le(Math.cos(m)*3,6.2+Math.sin(m)*2.7,bn+.05),Le(Math.cos(m)*10.6,6.2+Math.sin(m)*9.2,bn+.05),.12,.16,At.iron)}for(let d of[1,.72,.42])for(let m=0;m<28;m++){let _=Math.PI*m/28,y=Math.PI*(m+1)/28,M=w=>Le(Math.cos(w)*10.6*d,6.2+Math.sin(w)*9.2*d,bn+.08);o(M(_),M(y),.14,d===1?.4:.14,d===1?At.stone:At.iron)}s(21.6,.5,.6,0,6.05,bn+.2,At.stone),o(Le(0,7,ss[2]-.6),Le(0,9,ss[2]-.2),.35,.35,At.iron),o(Le(0,13.8,ss[2]-.2),Le(0,15.4,bn),.25,.25,At.iron),l.forEach(d=>{for(let m of[1,-1]){let _=m*10.2;r(.17,.21,6.4,_,3.1,d,At.iron2,0,null,12),r(.36,.42,.9,_,.3,d,At.iron,0,null,8),r(.26,.26,.12,_,.95,d,At.iron,0,null,12),r(.42,.18,.55,_,6.2,d,At.iron,0,null,10),s(.9,.16,.9,_,6.55,d,At.iron);for(let y of[1,-1])for(let M=0;M<6;M++){let w=A=>{let P=A/6*Math.PI/2;return[y*(1-Math.cos(P))*1.9,4.5+Math.sin(P)*2.1]},[b,x]=w(M),[S,R]=w(M+1);o(Le(_,x,d+b),Le(_,R,d+S),.07,.13,At.iron2),o(Le(_+b,x,d),Le(_+S,R,d),.07,.13,At.iron2)}}});for(let d of[1,-1])s(.28,.42,Wn-bn,d*10.2,6.82,(Wn+bn)/2,At.iron);l.slice(0,-1).forEach((d,m)=>{for(let _ of[1,-1]){let y=_*6.4,M=d-4,w=(m*2+(_>0))%7===3;r(.012,.012,9.2,y,9.6,M,At.dark,0,null,4),r(.06,.34,.26,y,4.95,M,At.iron,0,null,12),r(.1,.07,.1,y,4.8,M,w?"#ffd48a":"#9fb0a8",w?1.8:.05,null,10)}});let g=(d,m,_,y=0)=>{let M=new Tt().makeRotationFromEuler(new tn(y,_,0)).setPosition(d,y?.1:0,m),w=e.length;for(let b=0;b<4;b++)s(1.9,.04,.1,0,.43,-.17+b*.125,At.wood);for(let b=0;b<3;b++)s(1.9,.1,.035,0,.58+b*.14,-.26-b*.02,At.wood);for(let b of[1,-1])s(.06,.52,.06,b*.78,.17,.16,At.iron),s(.06,.95,.06,b*.78,.4,-.25,At.iron),s(.05,.05,.5,b*.9,.66,-.02,At.iron);for(let b=w;b<e.length;b++)e[b].applyMatrix4(M)};[[-12.6,2,Math.PI/2],[-12.6,-6,Math.PI/2],[-12.4,-17,1.4],[12.6,1,-Math.PI/2],[12.5,-13,-1.7],[12.6,-20,-Math.PI/2],[-12.8,-30,Math.PI/2],[11.6,10,-1.2]].forEach(d=>g(...d)),g(8.6,-3.4,.5,-1.45);for(let[d,m,_,y,M,w]of[[-11.2,4.4,.75,.48,"#7c4a36",.3],[-11,5,.5,.34,"#46606a",-.4],[11.4,-9.6,.8,.52,"#5e4a3c",.6],[10.9,-10.3,.55,.36,"#8a6a44",.1],[-8.6,-13.5,.7,.44,"#5a3d34",1]]){s(_,y,.24,d,y/2-.08,m,M,0,[0,w,.05]),s(_*.2,.05,.05,d,y-.03,m,At.dark,0,[0,w,.05]);for(let b of[.3,-.3])s(.03,y+.01,.25,d+Math.cos(w)*_*b,y/2-.08,m-Math.sin(w)*_*b,At.cream,0,[0,w,.05])}for(let[d,m,_]of Xn)for(let y=0;y<9;y++){let M=t()*6.28,w=_*(.75+t()*.9),b=d+Math.cos(M)*w,x=.1+t()*t()*.34;if(Math.abs(b)<3.6||Math.abs(Math.abs(b)-6)<1.6&&m>-10)continue;let S=uc(t()*9,x);e.push(rn(S.rotateY(t()*6).translate(b,-.04,m+Math.sin(M)*w),t()<.5?At.brick:At.stone))}o(Le(9.6,3.2,-15.5),Le(4.6,-.1,-13.2),.22,.34,At.rust),o(Le(-14.5,5.2,-26),Le(-8.8,-.1,-24),.2,.3,At.rust),M_(e,s,r,o,a);let v=new jt(zo(e.map(d=>(d.deleteAttribute("uv"),d))),Cr());return v.frustumCulled=!1,i.add(v),i.add(S_(),E_(),T_(t),b_(),w_(i)),i}var y_={z0:2.4,len:15.2,gap:.7,n:3,half:1.45,sill:1.02,head:2.12,eave:2.62,roof:3.12};function M_(i,t,e,n){let s=y_;for(let r=0;r<s.n;r++){let o=s.z0-r*(s.len+s.gap),a=o-s.len/2,l=[o-3.6,o-11.6],c=u=>l.some(f=>Math.abs(u-f)<.72),h=i.length;t(s.half*2,.14,s.len,0,.02,a,At.dark);for(let u of[1,-1]){let f=u*s.half,p=1.6,g=[],v=[o,l[0]+.72,l[0]-.72,l[1]+.72,l[1]-.72,o-s.len];for(let d=0;d<6;d+=2){let m=v[d],_=v[d+1],y=m-_,M=(m+_)/2;t(.07,s.sill+.12,y,f,s.sill/2-.06,M,At.green),t(.085,.07,y,f,s.sill-.1,M,At.cream),t(.09,.05,y,f,s.sill,M,At.iron);let w=Math.max(1,Math.round(y/p)),b=y/w;for(let x=0;x<=w;x++)t(.075,s.head-s.sill,x===0||x===w?.16:.1,f,(s.head+s.sill)/2,m-x*b-(x===0?.08:x===w?-.08:0),At.cream);for(let x=0;x<w;x++)t(.05,.035,b,f,s.head-.3,m-(x+.5)*b,At.iron)}t(.075,s.eave-s.head,s.len,f,(s.eave+s.head)/2,a,At.cream),t(.1,.06,s.len,f,s.eave,a,At.iron);for(let d of l)for(let m of[.99+(r*7+(d===l[0])*3)%5*.04,-1.02]){let _=f+u*.05;t(.05,1,.62,_,.6,d+m,At.green),t(.05,.14,.62,_,2.05,d+m,At.green);for(let y of[.26,-.26])t(.05,.9,.1,_,1.55,d+m+y,At.green)}for(let d=0;d<5;d++){let m=d/5*Math.PI/2,_=(d+1)/5*Math.PI/2,y=P=>[u*Math.cos(P)*s.half,s.eave+Math.sin(P)*(s.roof-s.eave)],[M,w]=y(m),[b,x]=y(_),S=new xe,R=o,A=o-s.len;S.setAttribute("position",new kt([M,w,R,b,x,R,b,x,A,M,w,R,b,x,A,M,w,A],3)),S.computeVertexNormals(),i.push(rn(S,"#4c5f5c"))}for(let d=0;d<6;d++){let m=o-1.2-d*2.5;c(m)||c(m-.8)||(t(.44,.1,1.5,u*1.12,.5,m-.4,"#7a3b34"),t(.1,.52,1.5,u*1.36,.8,m-.4,"#7a3b34"),t(.4,.4,1.4,u*1.14,.25,m-.4,At.dark))}for(let d=0;d<26;d++){let m=o-.6-d*.56;t(.018,.2,.03,u*.62,2.18,m,"#8a7a5a");let _=new kn(.055,.01,5,12).rotateY(Math.PI/2+.3*Math.sin(d*3));i.push(rn(_.translate(u*.62,2.03,m),At.cream))}e(.015,.015,s.len-.4,u*.62,2.29,a,"#a8b4ae",0,[Math.PI/2,0,0],6);for(let d of l)for(let m of[.8,-.8])e(.018,.018,2.5,u*.95,1.3,d+m,"#a8b4ae",0,null,6)}for(let u=0;u<4;u++)t(.22,.03,1.3,0,s.roof-.16,o-2-u*3.7,u===(r+1)%4?"#ffe2a0":"#8a978f",u===(r+1)%4?1.5:.05);for(let[u,f]of[[o,0],[o-s.len,1]]){let p=r===0&&!f;t(s.half*2,p?1.12:1.05,.08,0,.45,u,At.green);for(let v of[-1.38,-.46,.46,1.38])t(v*v>1?.18:.12,1.16,.09,v,1.57,u,At.cream);t(s.half*2,.56,.09,0,2.4,u,At.cream);let g=new In;if(g.moveTo(-s.half,0),g.lineTo(s.half,0),g.absellipse(0,0,s.half,s.roof-s.eave,0,Math.PI),i.push(rn(new Li(g,16).translate(0,s.eave,u+(f?-.02:.02)),"#4c5f5c")),p){t(2.94,.09,.11,0,.98,u+.01,At.cream);for(let v of[1,-1])e(.17,.17,.1,v*.95,.62,u+.06,At.iron,0,[Math.PI/2,0,0],16),e(.13,.13,.12,v*.95,.62,u+.06,"#b9c8bd",.12,[Math.PI/2,0,0],16),e(.05,.05,.1,v*.62,.62,u+.06,"#8c2f2a",.2,[Math.PI/2,0,0],10);t(1.5,.3,.06,0,2.42,u+.05,At.dark),t(2.5,.22,.16,0,.06,u+.08,At.iron)}}if(r===1){let u=new Tt().makeTranslation(.12,-.1,0).multiply(new Tt().makeTranslation(0,0,a)).multiply(new Tt().makeRotationFromEuler(new tn(0,.018,.035))).multiply(new Tt().makeTranslation(0,0,-a));for(let f=h;f<i.length;f++)i[f].applyMatrix4(u)}}}function S_(){let i=[],t=[];for(let r=0;r<22;r++)for(let o=Wn;o>bn;o-=Si){let a=(r/22*2-1)*Math.PI/2,l=((r+1)/22*2-1)*Math.PI/2,[c,h]=Ns(a),[u,f]=Ns(l);i.push(c,h,o,u,f,o,u,f,o-Si,c,h,o,u,f,o-Si,c,h,o-Si);let p=r,g=(Wn-o)/Si;t.push(p,g,p+1,g,p+1,g+1,p,g,p+1,g+1,p,g+1)}let n=new xe;n.setAttribute("position",new kt(i,3)),n.setAttribute("uv",new kt(t,2));let s=new jt(n,new ye({uniforms:He({uH:{value:Xn.map(r=>new L(...r))}}),side:ke,vertexShader:"varying vec2 vU; varying vec3 vP; void main(){ vU=uv; vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`precision highp float; ${Ze}${Ie} uniform vec3 uH[${Xn.length}]; varying vec2 vU; varying vec3 vP;
     void main(){ vec2 p=vU*vec2(1.,5.); vec2 id=floor(p), f=fract(p); float h=h21(id+3.7);
      vec2 down=vP.xz-uKeyDir.xz*(vP.y/uKeyDir.y); float hole=0.; for(int i=0;i<${Xn.length};i++){ float r=length((down-uH[i].xy)/uH[i].z); hole=max(hole,1.-smoothstep(1.,1.35,r+(vn(vP.xz*1.3)-.5)*.6)); }
      float jag=vn(f*4.+id*7.)*.5; if(hole>.5||h<.16) { if(min(min(f.x,1.-f.x),min(f.y,1.-f.y))>.05+.22*jag*h21(id+9.)) discard; }
      if(h<.30&&f.x+f.y*.7+jag*.6>1.05+h) discard;
      float bar=1.-smoothstep(.03,.05,min(f.y,1.-f.y)); vec3 c=mix(vec3(.30,.47,.49),vec3(.62,.80,.78),smoothstep(.25,.75,fbm(vP.xz*.35+id*.2)))*(.65+.5*h21(id)); c*=1.-.6*smoothstep(.5,.75,fbm(vP.xz*vec2(2.,.5)+4.)); c=mix(c,vec3(.05,.08,.09),bar);
      gl_FragColor=vec4(applyFog(c,vP),1.); }`}));return s.frustumCulled=!1,s}function b_(){let i=new jt(new ei(1,32,20),new ye({uniforms:He(),side:en,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.); gl_Position=p.xyww; }",fragmentShader:`precision highp float; ${Ze}${Ie} varying vec3 vD; void main(){ vec3 d=normalize(vD); vec2 p=d.xz/(max(d.y,0.)+.25)*1.4+uW*.006; float n=fbm(p*1.5+fbm(p*2.)*1.2); vec3 c=mix(vec3(.50,.70,.70),vec3(1.05,1.10,.98),smoothstep(.40,.46,n)*.55+smoothstep(.55,.60,n)*.45); c=mix(c,vec3(1.35,1.25,.95),exp(-distance(d,uKeyDir)*3.)); gl_FragColor=vec4(c,1.); }`}));return i.frustumCulled=!1,i.renderOrder=-10,i}var Ed=(i,t,e,n=0)=>{let s=new vs(i);s.colorSpace=cn,s.anisotropy=8;let r=new jt(new Ln(t,e),new ye({uniforms:He({tM:{value:s}}),side:ke,vertexShader:"varying vec2 vU; varying vec3 vP,vN; void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vN=mat3(modelMatrix)*normal; vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`precision highp float; ${Ze}${Ie} uniform sampler2D tM; varying vec2 vU; varying vec3 vP,vN; void main(){ vec4 t=texture2D(tM,gl_FrontFacing?vU:vec2(1.-vU.x,vU.y)); if(t.a<.5) discard; float n=fbm(vU*vec2(7.,4.)); vec3 c=t.rgb*(${n.toFixed(2)}+.62)*mix(vec3(.62,.74,.76),vec3(1.05,1.04,.92),smoothstep(.40,.48,n+.12)); gl_FragColor=vec4(applyFog(c,vP),1.); }`}));return r.frustumCulled=!1,r},Td=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},wu='"Alexandria", "DejaVu Sans", sans-serif',Pr=null;function w_(){let i=new we,[t,e]=Td(1024,1024),n=2.55;e.translate(512,512),e.fillStyle="#eee4c6",e.beginPath(),e.arc(0,0,505,0,7),e.fill(),e.strokeStyle="#2b3230",e.lineWidth=8,e.beginPath(),e.arc(0,0,470,0,7),e.stroke(),e.lineWidth=3,e.beginPath(),e.arc(0,0,422,0,7),e.stroke(),e.fillStyle="#20282a";for(let a=0;a<60;a++)e.save(),e.rotate(a*Math.PI/30),e.fillRect(a%5?-3:-8,-466,a%5?6:16,a%5?30:44),e.restore();e.font=`800 104px ${wu}`,e.textAlign="center",e.textBaseline="middle","١٢ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ ١٠ ١١".split(" ").forEach((a,l)=>{let c=l*Math.PI/6;e.fillText(a,Math.sin(c)*340,-Math.cos(c)*340+6)}),e.strokeStyle="#6f7a70",e.lineWidth=4;for(let a of[[[180,-470],[120,-260],[170,-120],[60,40],[90,210],[-40,330],[-70,480]],[[170,-120],[330,-60],[480,-90]],[[60,40],[-130,90],[-240,60]]])e.beginPath(),a.forEach(([l,c],h)=>h?e.lineTo(l,c):e.moveTo(l,c)),e.stroke();e.fillStyle="rgba(122,74,51,.35)";for(let[a,l,c]of[[0,20,300],[90,160,180],[-160,110,220]])e.fillRect(a,l,9,c);let s=Ed(t,n*2,n*2,.35);i.add(s);let r=[];for(let[a,l]of[[n+.12,.2],[n-.02,.07]])r.push(rn(new kn(a,l,10,64),At.iron));r.push(rn(new an(n+.25,n+.25,.5,48).rotateX(Math.PI/2).translate(0,0,-.32),At.iron));for(let a=0;a<12;a++)r.push(rn(new ei(.09,8,6).translate(Math.sin(a*Math.PI/6)*(n+.13),Math.cos(a*Math.PI/6)*(n+.13),.18),"#a9813f"));r.forEach(a=>a.deleteAttribute("uv")),i.add(new jt(zo(r),Cr()));let o=(a,l,c,h,u=.35)=>{let f=new In;f.moveTo(-l*.5,-u),f.lineTo(l*.5,-u),f.lineTo(l,a*.62),f.lineTo(0,a),f.lineTo(-l,a*.62),f.closePath();let p=rn(new hr(f,{depth:.03,bevelEnabled:!1}).translate(0,0,c),h),g=new jt(p,Cr());return i.add(g),g};return Pr={h:o(1.25,.12,.1,"#141b1c"),m:o(2,.085,.15,"#141b1c"),s:o(2.12,.03,.2,"#9c2f24",.6)},i.add(new jt(rn(new an(.12,.12,.28,16).rotateX(Math.PI/2).translate(0,0,.12),"#a9813f"),Cr())),i.position.set(...ss),i}function E_(){let i=new we,t=(a,l,c,h)=>{let[u,f]=Td(c,Math.round(c*l/a));return h(f,u.width,u.height),Ed(u,a,l,.1)},e=t(3.6,.9,1024,(a,l,c)=>{a.fillStyle="#1f4f4a",a.fillRect(0,0,l,c),a.strokeStyle="#e9dfc0",a.lineWidth=9,a.strokeRect(16,16,l-32,c-32),a.fillStyle="#e9dfc0",a.textAlign="center",a.textBaseline="middle",a.font=`800 118px ${wu}`,a.direction="rtl",a.fillText("محطة الصدى",l/2,c/2+4)});e.position.set(-6.4,4.05,-9.5),e.rotation.z=-.055,i.add(e);let n=e.clone();n.position.set(6.4,4.1,-17.5),n.rotation.z=.02,i.add(n);let s=t(4.4,1.7,1024,(a,l,c)=>{a.fillStyle="#0e1517",a.fillRect(0,0,l,c),a.textBaseline="middle",a.direction="rtl",a.font=`700 44px ${wu}`,["المغادرة","المرفأ القديم      متوقف","باب الريح          متوقف","الجسر الشرقي     ——","السكون             ٣:٤٧"].forEach((u,f)=>{let p=46+f*74;if(f){a.fillStyle="#172225";for(let g=0;g<24;g++)a.fillRect(24+g*41,p-30,38,60)}a.fillStyle=f?f===4?"#e8c46a":"#a8b7ac":"#e9dfc0",a.textAlign="right",a.fillText(u,l-40,p)})});s.position.set(7.4,5.5,-30),i.add(s);let r=[];for(let[a,l,c,h]of[[-6.4,4.5,-9.5,1.5],[6.4,4.55,-17.5,1.5],[7.4,6.35,-30,1.9]])for(let u of[1,-1])r.push(rn(new an(.012,.012,9,4).translate(a+u*h,l+4.5,c),At.dark));let o=rn(new Cn(4.6,1.9,.16).translate(7.4,5.5,-30.1),At.iron);return r.forEach(a=>a.deleteAttribute("uv")),i.add(new jt(zo([...r,o]),Cr())),i}function T_(i){let t=[],e=[];for(let s=0;s<70;s++){let r=s<26,o=(i()-.5)*2.3,[a,l]=Ns(o),c=r?(i()<.5?1:-1)*10.2+(i()-.5)*.5:a,h=r?6.6:l,u=r?Wn-Math.floor(i()*10)*Si+(i()-.5)*.5:Wn-i()*78,f=r?2+i()*3.6:1.4+i()*4.2,p=Math.floor(f*7);for(let g=0;g<p;g++){let v=g/p;t.push([c+Math.sin(g*.7+s)*.12,h-v*f,u+Math.cos(g*.9+s)*.12,.1+.1*(1-v)])}}for(let[s,r,o,a]of t){let l=i()*6.28,c=.4+i()*.8,h=Math.cos(l),u=Math.sin(l),f=new xe;f.setAttribute("position",new kt([0,0,0,a*.6,-a*.5,a*.15,0,-a*1.5,0,0,0,0,0,-a*1.5,0,-a*.6,-a*.5,a*.15],3)),f.applyMatrix4(new Tt().makeRotationFromEuler(new tn(c*h,l,c*u))),f.computeVertexNormals(),e.push(rn(f.translate(s,r,o),i()<.3?"#6d8246":At.leaf))}let n=new jt(zo(e),Cr());return n.frustumCulled=!1,n}var Ds=6,Tc=class{constructor(){this.rt=new Qe(4,4,{type:hn}),this.cam=new je,this.tm=new Tt,this.u=He({tR:{value:this.rt.texture},uTM:{value:this.tm},uCr:{value:Array.from({length:Ds},()=>new Zt)},uCg:{value:Array.from({length:Ds},()=>new Zt)},uRain:{value:1},uRing:{value:new Zt},uWet:{value:1}});let t=`uniform vec4 uCr[${Ds}]; uniform mat4 uTM; varying vec3 vP; varying vec4 vR; varying float vH; ${Ze}
      void main(){ vec3 p=position; float hh=0.; for(int i=0;i<${Ds};i++){ vec4 c=uCr[i]; if(c.w<=0.) continue; vec2 d=p.xz-c.xy; float r=length(d)/c.z; float a=atan(d.y,d.x); float jag=.75+.5*vn(vec2(a*4.,c.z)); float s=min(c.z*.13,.5)*c.w; hh+=s*(-1.1*exp(-r*r*3.4)+.85*jag*exp(-pow((r-1.)/.17,2.))); } p.y+=hh; vH=hh; vP=p; vR=uTM*vec4(p,1.); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,e=`precision highp float; ${Ze}${Ie} uniform sampler2D tR; uniform vec4 uCr[${Ds}],uCg[${Ds}],uRing; uniform float uRain,uWet; varying vec3 vP; varying vec4 vR; varying float vH;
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
        for(int i=0;i<${Ds};i++){ vec4 c=uCr[i]; if(c.w<=0.) continue; vec2 d=p-c.xy; float r=length(d)/c.z; if(r>3.2) continue; float a=atan(d.y,d.x);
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
        gl_FragColor=vec4(applyFog(c,vP),1.); }`;this.mat=new ye({uniforms:this.u,vertexShader:t,fragmentShader:e});let n=new Ln(64,64,180,180).rotateX(-Math.PI/2),s=new In([[-400,-400],[400,-400],[400,400],[-400,400]].map(r=>new tt(...r)));s.holes.push(new mi([[-32,-32],[-32,32],[32,32],[32,-32]].map(r=>new tt(...r)))),this.mesh=new we;for(let r of[n,new Li(s).rotateX(-Math.PI/2)]){let o=new jt(r,this.mat);o.frustumCulled=!1,this.mesh.add(o)}}resize(t,e){this.rt.setSize(Math.max(2,t>>1),Math.max(2,e>>1))}reflect(t,e,n,s=[]){let r=this.cam,o=new L().setFromMatrixPosition(n.matrixWorld),a=new L(0,0,-1).transformDirection(n.matrixWorld),l=new L(0,1,0).transformDirection(n.matrixWorld);r.position.set(o.x,-o.y,o.z),r.up.set(-l.x,l.y,-l.z).multiplyScalar(1),r.up.set(l.x,-l.y,l.z).negate(),r.lookAt(o.x+a.x,-(o.y+a.y),o.z+a.z),r.near=n.near,r.far=n.far,r.updateMatrixWorld(),r.projectionMatrix.copy(n.projectionMatrix),this.tm.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);let c=new Rn(new L(0,1,0),0).applyMatrix4(r.matrixWorldInverse),h=new Zt(c.normal.x,c.normal.y,c.normal.z,c.constant),u=r.projectionMatrix,f=u.elements,p=new Zt((Math.sign(h.x)+f[8])/f[0],(Math.sign(h.y)+f[9])/f[5],-1,(1+f[10])/f[14]);h.multiplyScalar(2/h.dot(p)),f[2]=h.x,f[6]=h.y,f[10]=h.z+1,f[14]=h.w,r.projectionMatrixInverse.copy(u).invert();let g=[this.mesh,...s].map(v=>[v,v.visible]);g.forEach(([v])=>v.visible=!1),t.setRenderTarget(this.rt),t.clear(),t.render(e,r),g.forEach(([v,d])=>v.visible=d)}};var Eu=18,Vo=class{constructor(){this.rt=new Qe(4,4,{type:hn,samples:4}),this.cam=new je,this.tm=new Tt,this.u=He({tR:{value:this.rt.texture},uTM:{value:this.tm},uRip:{value:Array.from({length:Eu},()=>new Zt)},uDrip:{value:0},uPool:{value:Xn.map(t=>new L(...t))},uPulse:{value:new Zt},uSun:{value:1}}),this.mat=new ye({uniforms:this.u,vertexShader:"uniform mat4 uTM; varying vec3 vP; varying vec4 vR; void main(){ vP=position; vR=uTM*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`precision highp float; ${Ze}${Ie} uniform sampler2D tR; uniform vec4 uRip[${Eu}]; uniform vec3 uPool[${Xn.length}]; uniform vec4 uPulse; uniform float uDrip,uSun; varying vec3 vP; varying vec4 vR;
      vec2 rip(vec2 p,float s){ vec2 i=floor(p),r=vec2(0.); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=i+vec2(x,y); vec2 o=h22(g+s*13.); if(h21(g+s*5.)>uDrip) continue; float t=fract(uW*(.55+o.x*.3)+o.y*7.); vec2 d=p-g-o; float l=length(d); float w=sin((l-t*1.1)*30.)*smoothstep(.15,.0,abs(l-t*1.1))*(1.-t)*(1.-t); r+=d/(l+.001)*w; } return r; }
      void main(){ vec2 p=vP.xz; float D=distance(vP,cameraPosition); vec2 g=vec2(0.); float crest=0.;
        for(int i=0;i<${Eu};i++){ vec4 q=uRip[i]; if(q.w<=0.) continue; vec2 d=p-q.xy; float r=length(d), a=q.z, R=a*.62; if(r>R+.35) continue; // packet travelling outward
          float env=smoothstep(R+.30,R-.05,r)*smoothstep(R-1.25-a*.3,R-.1,r), k=34./(1.+a*.55); float s=sin((r-R)*k), am=q.w*env*exp(-a*.85)/(1.+r*.9); g+=d/(r+.01)*s*am; crest+=max(0.,s)*am; }
        g+=rip(p*.85,1.)*.55*exp(-D*.05); 
        g+=(vec2(vn(p*1.1+uW*.10),vn(p*1.1+7.-uW*.09))-.5)*.030+(vec2(vn(p*4.+uW*.2),vn(p*4.+3.-uW*.17))-.5)*.012;
        if(uPulse.w>0.){ float r=length(p-uPulse.xy)-uPulse.z; g+=normalize(p-uPulse.xy+1e-4)*sin(r*22.)*exp(-r*r*9.)*.5*uPulse.w; }
        vec3 N=normalize(vec3(-g.x*.55,1.,-g.y*.55)), V=normalize(cameraPosition-vP); float nv=max(dot(N,V),0.), fr=.05+.95*pow(1.-nv,3.6);
        vec2 dis=N.xz*vec2(.30,-.42)/(1.+D*.035); vec3 rf=texture2D(tR,clamp(vR.xy/vR.w+dis,.002,.998)).rgb; rf=min(rf,vec3(5.));
        // What lies beneath: tiled platform, yellow edge, dark track pit.
        vec2 b=p-g*.10+V.xz/max(V.y,.12)*-.05; float ax=abs(b.x); vec2 t=b*vec2(1.6,1.6); vec2 f=abs(fract(t)-.5); float gr=smoothstep(.47,.49,max(f.x,f.y)); vec3 bed=mix(vec3(.22,.36,.34),vec3(.32,.47,.42),h21(floor(t)))*(.6+.5*fbm(b*1.3)); bed*=1.-.45*gr; bed=mix(bed,vec3(.72,.55,.20)*(.6+.5*vn(b*5.)),step(3.45,ax)*step(ax,3.80)); bed=mix(vec3(.035,.085,.095),bed,smoothstep(3.02,3.08,ax));
        float sun=0.; for(int i=0;i<${Xn.length};i++){ vec3 q=uPool[i]; vec2 d=(p-q.xy)/q.z; d.x*=.9; float r=length(d)+(vn(p*1.6+float(i)*9.)-.5)*.35; sun=max(sun,smoothstep(1.02,.90,r)); }
        float ca=pow(1.-abs(vn(b*5.+g*3.+uW*.35)-vn(b*5.3-g*3.-uW*.3+4.)),7.); bed*=mix(vec3(.55,.68,.72),vec3(1.7,1.62,1.25)+ca*.9,sun*uSun);
        vec3 c=mix(bed*vec3(.62,.86,.84),vec3(.05,.13,.145),.28); c=mix(c,rf*vec3(.86,.97,.96),clamp(fr+.16,0.,.97)); c+=vec3(.16,.15,.10)*sun*uSun*(1.-fr);
        c+=vec3(.75,.90,.88)*smoothstep(.05,.22,crest)*.30+vec3(.8,.95,.92)*smoothstep(.42,.75,length(g))*.22;
        for(int i=0;i<2;i++){ vec4 L=i==0?uRed:uBlue; vec3 C=i==0?CRIM:AZUR; vec3 d=L.xyz-vP; float r=length(d); c+=(vec3(.06)+bed*.4)*C*(L.w/(1.+L.w*.12))/(1.+r*r*.14); }
        if(uPulse.w>0.){ float r=length(p-uPulse.xy)-uPulse.z; c+=CRIM*(exp(-r*r*14.)*1.6+exp(-abs(r)*1.4)*step(r,0.)*.16)*uPulse.w; }
        gl_FragColor=vec4(applyFog(c,vP),1.); }`}),this.mesh=new jt(new Ln(36,120,9,30).rotateX(-Math.PI/2).translate(0,0,-14),this.mat),this.mesh.frustumCulled=!1}resize(t,e){this.rt.setSize(Math.max(2,Math.round(t*.6)),Math.max(2,Math.round(e*.6)))}update(t,e,n){let s=[];for(let r of e){let o=t-r[2];o>0&&o<5&&s.push([r,o,r[3]*Math.exp(-o*.8)/(1+Math.hypot(r[0]-n.x,r[1]-n.z)*.12)])}s.sort((r,o)=>o[2]-r[2]),this.u.uRip.value.forEach((r,o)=>{let a=s[o];a?r.set(a[0][0],a[0][1],a[1],a[0][3]):r.set(0,0,0,0)})}};Vo.prototype.reflect=Tc.prototype.reflect;var Ad=(i,t)=>{let e=un(t),n=new Ni;return n.setAttribute("position",new kt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.instanceCount=i,n.setAttribute("iA",new Bn(Float32Array.from({length:i*4},()=>e()),4)),n},bi=9,Wo=13.5,Ac=class extends we{constructor(){super(),this.u={uDrops:{value:.2},uRate:{value:1},uShaft:{value:1},uMote:{value:1},uGold:{value:0}};let t=new Ni;t.setAttribute("position",new kt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let e=[];Xn.forEach((a,l)=>{for(let c=0;c<3;c++)e.push(a[0]+(c-1)*a[2]*.42,a[1]+((c*7+l)%3-1)*a[2]*.4,a[2]*(c===1?.82:.42),l*3+c)}),t.instanceCount=e.length/4,t.setAttribute("iA",new Bn(new Float32Array(e),4)),this.shaft=new jt(t,$i({uniforms:He(this.u),vertexShader:`${Ie} attribute vec4 iA; varying vec2 vU; varying vec3 vP; varying float vS; void main(){ vec3 a=vec3(iA.x,0.,iA.y), p=a+uKeyDir*position.y*17.5; vec3 side=normalize(cross(uKeyDir,cameraPosition-p)); p+=side*position.x*iA.z; vU=position.xy; vP=p; vS=iA.w; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`precision highp float; ${Ze}${Ie} uniform float uShaft; varying vec2 vU; varying vec3 vP; varying float vS; void main(){ float x=abs(vU.x); float a=smoothstep(1.,.35,x)*(.55+.45*smoothstep(.35,.6,vn(vec2(vU.x*4.+vS*9.,vS)))); a*=smoothstep(.0,.10,vU.y+.06)*smoothstep(1.,.65,vU.y)*(.75+.35*vn(vec2(vU.x*3.+uW*.12,vU.y*5.-uW*.10+vS))); a*=smoothstep(1.,6.,distance(vP,cameraPosition)); float d=distance(vP,cameraPosition); gl_FragColor=vec4(vec3(1.,.96,.78)*a*.125*uShaft*exp(-d*.012),a*.0); }`})),this.mote=new jt(Ad(700,3),$i({uniforms:He(this.u),vertexShader:`${Ie} attribute vec4 iA; varying vec2 vU; varying float vA; void main(){ vec3 B=vec3(16.,6.,18.); vec3 p=iA.xyz*B+vec3(sin(uW*.21+iA.w*40.),-uW*.05+sin(uW*.3+iA.x*30.)*.3,cos(uW*.17+iA.y*40.))*.8; p=mod(p-cameraPosition+B*.5,B)-B*.5+cameraPosition; vec4 q=viewMatrix*vec4(p,1.); float s=mix(.0035,.010,iA.w*iA.w); q.xy+=position.xy*max(s,-q.z*.0008); vU=position.xy; vA=step(.05,p.y)*smoothstep(.4,1.2,-q.z)*smoothstep(10.,6.,-q.z)*(.5+.5*sin(uW*.9+iA.w*60.)); gl_Position=projectionMatrix*q; }`,fragmentShader:"precision highp float; uniform float uMote,uGold; varying vec2 vU; varying float vA; void main(){ float a=smoothstep(1.,.1,length(vU))*vA*uMote; gl_FragColor=vec4(mix(vec3(.75,.80,.66),vec3(1.4,1.0,.45),uGold)*a*.42,0.); }"}));let n=7e3,s=Ad(n,9),r=un(31),o=s.attributes.iA.array;for(let a=0;a<n;a++){let l=Xn[Math.floor(r()*Xn.length)],c=r()*6.283,h=Math.sqrt(r())*l[2]*1.7,u=a%5!==0;o[a*4]=u?(r()-.5)*17:l[0]+Math.cos(c)*h,o[a*4+1]=u?11.5-r()*17:l[1]+Math.sin(c)*h}this.drop=new jt(s,$i({uniforms:He(this.u),vertexShader:`${Ie} attribute vec4 iA; uniform float uDrops,uRate,uGold; varying vec2 vU; varying float vA,vB; void main(){ float P=1.9+iA.z*3.4, t=mod(uW+iA.w*P*7.,P), T=${Math.sqrt(2*Wo/bi).toFixed(4)}; float y=${Wo.toFixed(1)}-.5*${bi.toFixed(1)}*t*t, sp=${bi.toFixed(1)}*t*uRate; vec4 q=viewMatrix*vec4(iA.x,y,iA.y,1.); float r=(.0075+.0075*fract(iA.z*37.))*mix(1.,1.9,uGold); float w=max(r,-q.z*mix(.0011,.0022,uGold)); q.xy+=vec2(position.x*w,position.y*(w*1.12+sp*.012)); vU=position.xy; vB=clamp(1.-sp*.25,0.,1.); vA=step(t,T)*step(fract(iA.w*91.7),uDrops)*smoothstep(.25,.7,-q.z)*smoothstep(26.,16.,-q.z); gl_Position=projectionMatrix*q; if(vA<=0.) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; uniform float uGold; varying vec2 vU; varying float vA,vB; void main(){ float r=length(vU); if(r>1.) discard; vec3 st=vec3(.62,.80,.78)*smoothstep(1.,.2,abs(vU.x))*smoothstep(1.,.3,abs(vU.y))*.55; vec3 bead=vec3(.10,.17,.17)+vec3(.55,.75,.72)*smoothstep(.62,.95,r)*.8+vec3(.5,.7,.66)*smoothstep(.1,-.8,vU.y)*.5+vec3(3.2,3.1,2.6)*smoothstep(.26,.14,length(vU-vec2(-.34,.42))); bead=mix(bead,bead*vec3(1.35,1.05,.6),uGold*.7); gl_FragColor=vec4(mix(st,bead,vB)*vA,1.); }"})),this.shaft.renderOrder=4,this.mote.renderOrder=5,this.drop.renderOrder=6;for(let a of[this.shaft,this.mote,this.drop])a.frustumCulled=!1,this.add(a)}};function Rd(){Ae.uColA.value.set(1,.7,.28),Ae.uColB.value.set(.05,1,.55),Ae.uKeyDir.value.set(-.38,.8,.46).normalize(),Ae.uKeyCol.value.set("#f2f1df"),Ae.uAmb.value.set("#4d6f78"),Ae.uRimCol.value.set("#a9dcdc"),Ae.uFogNear.value.set("#3f5f66"),Ae.uFogFar.value.set("#5d858a"),Ae.uFogD.value=.011,Ae.uFlash.value=0}var ie={};ie.kIdle=Ft({hip:[0,-.02,0],hr:[0,.18,0],sp:[.04,-.05,0],hd:[.06,-.12,0],hl:[.09,-.49,.05],hr_:[.13,-.48,.04],sd:[.35,-.7,.55],fl:[.12,0,-.1,.4,0],fr:[.12,0,.12,.2,0]});ie.kGuard=Ft({hip:[0,-.15,-.02],hr:[.08,.45,0],sp:[.14,-.1,0],hd:[-.12,-.36,0],hr_:[-.12,-.25,.36],er:[.7,-.6,-.1],el:[.7,-.5,.1],sd:[.02,.45,.9],two:[1],fl:[.2,0,-.42,.7,0],fr:[.1,0,.34,.1,0]});ie.kLow=Ft({hip:[0,-.3,-.05],hr:[.25,.35,0],sp:[.42,.15,0],hd:[-.5,-.4,0],hl:[.02,-.38,.28],hr_:[.3,-.33,-.22],er:[.5,.4,-.8],sd:[.45,-.15,-.88],fl:[.18,0,.42,.1,0],fr:[.22,0,-.55,.6,.45]});ie.kRun=Ft({plant:[0],hip:[0,-.16,.05],hr:[.42,.05,0],sp:[.36,.1,0],hd:[-.6,-.1,0],hl:[.16,-.32,-.34],el:[.5,.5,-.6],hr_:[.22,-.34,-.33],er:[.5,.5,-.6],sd:[.25,.12,-.96]});ie.kWindR=Ft({hip:[0,-.18,-.05],hr:[.05,-.45,0],sp:[.08,-.65,.05],hd:[-.05,.85,0],hl:[-.18,-.02,.36],hr_:[.16,.2,-.16],er:[.9,.1,-.3],sd:[.15,.55,-.82],fl:[.14,0,.36,.1,0],fr:[.2,0,-.42,.7,0]});ie.kCutR=Ft({hip:[0,-.26,.12],hr:[.15,.4,0],sp:[.32,.62,.05],hd:[-.3,-.8,0],hl:[.32,-.25,-.28],hr_:[-.36,-.26,.26],er:[.6,.2,.3],sd:[-.86,-.42,.28],fl:[.18,0,-.45,.7,.3],fr:[.12,0,.46,.1,0]});ie.kMidR=Ft({hip:[0,-.22,.06],hr:[.1,0,0],sp:[.18,.05,0],hd:[-.2,0,0],hl:[.2,-.2,0],hr_:[0,-.04,.5],er:[.8,-.2,-.1],sd:[-.12,.1,.98],fl:[.16,0,-.2,.5,0],fr:[.14,.04,.2,.2,0]});ie.kWindL=Ft({hip:[0,-.22,0],hr:[.12,.55,0],sp:[.2,.7,0],hd:[-.15,-1,0],hl:[.1,-.3,.25],hr_:[-.36,-.16,.14],er:[.6,.5,.4],sd:[-.5,.15,-.85],fl:[.2,0,-.42,.7,.2],fr:[.12,0,.36,.1,0]});ie.kCutL=Ft({hip:[0,-.18,.05],hr:[0,-.4,0],sp:[0,-.75,0],hd:[-.05,1,0],hl:[0,-.2,.38],hr_:[.42,.1,.12],er:[.4,-.6,-.5],sd:[.92,.32,.18],fl:[.12,0,.42,.1,0],fr:[.2,0,-.45,.8,.25]});ie.kWindUp=Ft({hip:[0,-.34,0],hr:[.2,.6,0],sp:[.42,.45,0],hd:[-.45,-.9,0],hl:[.2,-.3,-.2],hr_:[-.26,-.4,.12],er:[.6,.4,.2],sd:[-.55,-.45,-.7],fl:[.2,0,-.45,.7,.3],fr:[.14,0,.42,.1,0]});ie.kCutUp=Ft({hip:[0,-.02,.05],hr:[-.05,-.3,0],sp:[-.22,-.5,0],hd:[.05,.7,0],hl:[.25,-.35,-.1],hr_:[.22,.42,.18],er:[.8,-.2,-.4],sd:[.42,.88,-.1],fl:[.12,0,.35,.1,0],fr:[.18,.02,-.35,.8,.5]});ie.kOver=Ft({plant:[0],hip:[0,.02,0],hr:[-.2,0,0],sp:[-.38,0,0],hd:[.35,0,0],hr_:[-.1,.34,-.02],er:[.9,.3,.4],el:[.9,.3,.4],two:[1],sd:[0,.35,-.94],fl:[.14,.42,-.1,.2,.8],fr:[.12,.62,.22,.2,.5]});ie.kOverCut=Ft({hip:[0,-.36,.05],hr:[.35,0,0],sp:[.55,0,0],hd:[-.55,0,0],hr_:[-.14,-.14,.44],er:[.8,-.3,0],el:[.8,-.3,0],two:[1],sd:[0,.12,.99],fl:[.22,0,-.45,.5,.5],fr:[.16,0,.36,.2,0]});ie.kPress=Ft({hip:[0,-.24,.1],hr:[.22,.25,0],sp:[.32,.1,0],hd:[-.4,-.25,.08],hr_:[-.06,-.12,.4],er:[.85,-.3,0],el:[.8,-.4,0],two:[1],sd:[-.55,.62,.56],fl:[.2,0,-.55,.6,.45],fr:[.14,0,.32,.1,0]});ie.kTuck=Ft({plant:[0],hip:[0,.05,0],hr:[.3,0,0],sp:[.7,.2,0],hd:[.2,0,0],hl:[.1,-.3,.3],hr_:[.35,-.2,0],sd:[.7,.1,-.6],fl:[.12,.52,.14,.1,.8],fr:[.12,.42,.02,.1,.9]});ie.kFly=Ft({plant:[0],hip:[0,0,0],hr:[-.2,.2,0],sp:[.42,.2,.1],hd:[.35,0,.1],hl:[.22,.05,.42],hr_:[.28,.05,.38],sd:[.6,.6,.5],fl:[.14,.22,.45,.1,-.4],fr:[.16,.35,.52,.1,-.3]});ie.kSkid=Ft({hip:[0,-.46,-.06],hr:[.35,.5,0],sp:[.38,.1,.1],hd:[-.6,-.55,0],hl:[.1,-.5,.24],el:[.8,.1,-.3],hr_:[.36,-.36,-.1],er:[.5,.3,-.8],sd:[.72,-.42,-.4],fl:[.32,0,-.42,.9,0],fr:[.18,0,.44,.2,0]});ie.kRaise=Ft({hip:[0,-.06,0],hr:[0,-.2,0],sp:[-.16,-.1,0],hd:[.02,.25,0],hl:[.22,-.4,.08],hr_:[.05,.5,.08],er:[.9,0,-.2],sd:[.06,1,.05],fl:[.18,0,.18,.2,0],fr:[.2,0,-.2,.6,0]});ie.kThrust=Ft({hip:[0,-.22,.2],hr:[.25,.5,0],sp:[.25,.35,0],hd:[-.35,-.75,0],hl:[.35,-.15,-.3],hr_:[-.12,0,.52],er:[.6,-.6,0],sd:[.15,.05,.98],fl:[.18,0,-.7,.6,.6],fr:[.12,0,.42,.1,0]});ie.kSpent=Ft({hip:[0,-.1,0],hr:[.08,.15,.03],sp:[.3,.05,.05],hd:[.22,-.05,-.05],hl:[.05,-.46,.12],hr_:[.12,-.48,.06],sd:[.35,-.72,.4],fl:[.17,0,-.14,.5,0],fr:[.15,0,.16,.3,0]});ie.rIdle=Ft({hip:[0,0,0],hr:[0,-.12,0],sp:[-.03,.02,0],hd:[.05,.1,0],hl:[.13,-.49,.05],hr_:[.13,-.49,.05],fl:[.16,0,.08,.3,0],fr:[.16,0,-.08,.4,0]});ie.rGuard=Ft({hip:[0,-.14,-.02],hr:[.05,-.45,0],sp:[.12,-.1,0],hd:[-.08,.5,0],hl:[-.02,-.08,.4],el:[.6,-.7,0],hr_:[.06,-.2,.2],er:[.7,-.6,-.3],fl:[.12,0,.34,.1,0],fr:[.22,0,-.38,.8,0]});ie.rCharge=Ft({plant:[0],hip:[0,-.18,.05],hr:[.38,-.1,0],sp:[.35,-.35,0],hd:[-.55,.35,0],hl:[-.05,-.1,.34],hr_:[.22,-.22,-.32],er:[.6,.3,-.7]});ie.rBlock=Ft({hip:[0,-.22,-.1],hr:[-.02,-.4,0],sp:[.05,-.15,0],hd:[-.05,.5,0],hl:[-.14,.1,.33],el:[.75,-.6,.2],hr_:[-.04,-.06,.3],er:[.8,-.5,.1],fl:[.14,0,.36,.1,0],fr:[.2,0,-.52,.8,.2]});ie.rBlock2=Ft({hip:[0,-.18,-.12],hr:[0,.3,0],sp:[0,.45,0],hd:[0,-.7,0],hl:[.05,-.2,.2],hr_:[-.12,.08,.36],er:[.8,-.6,.1],fl:[.2,0,-.42,.8,.1],fr:[.14,0,.32,.1,0]});ie.rCross=Ft({hip:[0,-.42,0],hr:[-.1,0,0],sp:[.02,0,0],hd:[-.35,0,0],hl:[-.17,.28,.26],el:[.9,-.2,.2],hr_:[-.17,.25,.3],er:[.9,-.2,.2],fl:[.3,0,.18,.7,0],fr:[.3,0,-.18,.7,0]});ie.rWind=Ft({hip:[0,-.24,-.08],hr:[.05,-.6,0],sp:[.1,-.7,0],hd:[-.05,1.1,0],hl:[0,-.05,.38],hr_:[.25,-.1,-.25],er:[.6,.1,-.8],fl:[.12,0,.36,.1,0],fr:[.2,0,-.42,.8,0]});ie.rPunch=Ft({hip:[0,-.24,.22],hr:[.15,.5,0],sp:[.18,.55,0],hd:[-.2,-.95,0],hl:[.2,-.25,-.1],el:[.5,0,-.9],hr_:[-.14,.02,.53],er:[.8,-.3,0],fl:[.18,0,-.55,.7,.5],fr:[.12,0,.45,.1,0]});ie.rLean=Ft({hip:[0,-.2,.14],hr:[-.35,-.2,0],sp:[-.62,-.1,.08],hd:[-.25,.1,.1],hl:[.3,-.25,.1],hr_:[.3,-.28,0],fl:[.2,0,.3,.3,0],fr:[.22,0,-.3,.6,0]});ie.rUp=Ft({plant:[0],hip:[0,.05,0],hr:[-.15,0,0],sp:[-.35,0,0],hd:[.25,0,0],hl:[-.05,.45,-.05],el:[.9,.2,.3],hr_:[-.05,.45,-.05],er:[.9,.2,.3],fl:[.16,.45,-.1,.2,.7],fr:[.16,.35,-.2,.3,.8]});ie.rSlam=Ft({hip:[0,-.52,0],hr:[.45,-.2,0],sp:[.75,-.2,0],hd:[-.75,.3,0],hl:[.12,-.34,.3],el:[.8,.2,-.2],hr_:[-.1,-.5,.2],er:[.8,.3,0],fl:[.24,0,.34,.4,0],fr:[.24,0,-.4,.7,.6]});ie.rKickW=Ft({hip:[0,-.1,0],hr:[0,-.6,0],sp:[.1,-.3,0],hd:[0,.8,0],hl:[.1,0,.35],hr_:[.25,-.2,.05],fl:[.08,0,.05,.6,0],fr:[.15,.45,-.12,.3,.7],plant:[0]});ie.rKick=Ft({plant:[0],hip:[0,-.02,-.05],hr:[-.35,.55,-.35],sp:[-.18,.1,.25],hd:[.3,-.5,.1],hl:[.35,-.1,-.1],hr_:[.3,-.25,-.2],fl:[.02,0,-.1,1.2,0],fr:[-.1,1.02,.78,0,-.9],kn:[.2,.6]});ie.rHand=Ft({hip:[0,-.03,0],hr:[0,.12,0],sp:[-.14,.1,0],hd:[.02,-.18,0],hl:[.2,-.42,.1],hr_:[.1,.5,.1],er:[.9,-.2,-.2],open:[0,1],sd:[0,.4,1],fl:[.18,0,-.14,.4,0],fr:[.18,0,.16,.3,0]});ie.rCast=Ft({hip:[0,-.16,.12],hr:[.15,.35,0],sp:[.2,.3,0],hd:[-.25,-.55,0],hl:[.25,-.35,-.1],hr_:[-.05,.05,.52],er:[.8,-.4,0],open:[0,1],sd:[.2,1,.05],fl:[.2,0,-.5,.7,.3],fr:[.14,0,.35,.1,0]});ie.rBrace=Ft({hip:[0,-.3,-.02],hr:[.15,-.35,0],sp:[.25,-.35,0],hd:[-.35,.65,0],hl:[.05,-.28,.3],hr_:[.2,-.3,-.16],er:[.7,.1,-.7],fl:[.2,0,.42,.2,0],fr:[.26,0,-.48,.8,.3]});ie.rHurt=Ft({plant:[0],hip:[0,0,0],hr:[-.25,0,0],sp:[.4,0,0],hd:[.3,0,0],hl:[.25,.05,.4],hr_:[.25,0,.42],fl:[.16,.2,.42,.2,-.3],fr:[.16,.32,.45,.2,-.3]});ie.rSpent=Ft({hip:[0,-.09,0],hr:[.05,-.12,-.02],sp:[.24,-.1,-.05],hd:[.2,.05,.05],hl:[.13,-.47,.08],hr_:[-.12,-.34,.26],er:[.8,-.3,-.3],fl:[.19,0,.12,.3,0],fr:[.2,0,-.14,.5,0]});var A_=60,Ir=240,R_=lu([[0,1],[15.24,1],[15.36,.45],[15.55,.1],[16.55,.16],[16.72,1.25,"in"],[17.2,1],[19.42,1],[19.52,.12,"out"],[20.25,.14],[20.42,1.3,"in"],[21.02,1],[21.12,.9],[21.3,.4],[21.7,.7],[22.75,.85],[23,.28],[23.45,.35],[23.62,1.2,"in"],[23.76,1],[23.84,.9],[23.98,.14],[24.2,.5],[24.82,1],[24.92,.5],[25.02,.18],[25.12,1.2,"in"],[26.3,1],[27.4,.8],[29.6,.8],[30.35,.9],[30.5,.12,"out"],[30.7,.3],[30.95,1.3],[32.4,1],[33.4,.7],[34.6,.8],[38.4,1.1],[41,1.25],[42.4,1.1],[43.4,.8],[46.7,.8],[47,1.2],[47.8,1],[48,.14],[48.5,.3],[50.2,.55],[50.55,.08],[51.2,.05],[51.3,1.1,"lin"],[53.5,.8],[54.4,.75],[60,.8]]),C_=lu([[0,1],[33.7,1],[34.7,-.28],[37.3,-.35],[38.6,1],[43.4,1],[44.4,0],[46.8,-.35],[51.2,-.5],[51.4,1,"lin"],[60,1]]),Rc=A_*Ir+Ir,Tu=new Float64Array(Rc+1),Au=new Float64Array(Rc+1);for(let i=1;i<=Rc;i++){let t=(i-.5)/Ir,e=R_(t);Tu[i]=Tu[i-1]+e/Ir,Au[i]=Au[i-1]+e*C_(t)/Ir}var Cd=i=>t=>{let e=Ve(t*Ir,0,Rc-1),n=Math.floor(e);return i[n]+(i[n+1]-i[n])*(e-n)};var Pd=Cd(Tu),Cb=Cd(Au);var Cc=class{constructor(t,e,{poses:n=ie,world:s=Pd}={}){this.poses=n,this.world=s,this.prefix=t,this.seed=e,this.keys=[],this.runs=[],this.faces=[],this.tmp=Ft(),this.shakes=[]}key(t,e,n={},s="io"){let r=this.keys[this.keys.length-1],o=this.poses[this.prefix+e];if(!o)throw new Error("pose "+e);let a=Ft({...n},o);return!n.p&&r&&(a.p=r.pose.p.slice()),!n.yaw&&r&&(a.yaw=r.pose.yaw.slice()),!n.tilt&&n.keepTilt&&r&&(a.tilt=r.pose.tilt.slice()),this.keys.push({t,pose:a,ease:s,start:s==="cut"||!r?t:r.start}),this}run(t,e,n=3.2,s=.46){return this.runs.push({t0:t,t1:e,hz:n,stride:s}),this}shake(t,e,n){return this.shakes.push({t0:t,t1:e,a:n}),this}face(t,e,n={},s=.09){return this.faces.push({t,e:{...ld[e],...n},d:s}),this}index(t){let e=this.keys,n=0,s=e.length-1;for(;n<s;){let r=n+s+1>>1;e[r].t<=t?n=r:s=r-1}return n}take(t){return this.keys[this.index(t)].start}sample=(t,e=Ft())=>{let n=this.keys,s=this.index(t),r=n[s],o=n[s+1];if(!o||o.ease==="cut")uu(r.pose,r.pose,0,e);else{let c=Ve((t-r.t)/(o.t-r.t)),h=zi[o.ease](c);if(uu(r.pose,o.pose,h,e),e.plant[0]>.5)for(let u of["fl","fr"]){let f=Math.hypot(r.pose[u][0]-o.pose[u][0],r.pose[u][2]-o.pose[u][2]);e[u][1]+=Math.min(.12,f*.22)*Math.sin(Math.PI*Ve(h))}}let a=this.world(t),l=Math.sin(a*2.1+this.seed)*.011;e.sp[0]+=l,e.hip[1]+=l*.35,e.hl[1]+=l*.5,e.hr_[1]+=l*.5,e.hd[1]+=Ue(a*.5,this.seed)*.03,e.hd[2]+=Ue(a*.4,this.seed+3)*.02;for(let c of this.runs)if(t>=c.t0&&t<c.t1){let h=a*c.hz*Fn,u=Math.min(1,No(c.t0,c.t0+.08,t)),f=v=>Math.cos(v)*c.stride,p=v=>Math.max(0,Math.sin(v))**.8*.36,g=v=>(Math.sin(v)>0?.9*Math.sin(v):0)-.25*Math.max(0,Math.cos(v));for(let[v,d]of[["fl",0],["fr",Math.PI]]){let m=h+d;e[v][0]+=(.09-e[v][0])*u,e[v][1]+=(p(m)-e[v][1])*u,e[v][2]+=(f(m)-.12-e[v][2])*u,e[v][3]+=(.05-e[v][3])*u,e[v][4]+=(g(m)-e[v][4])*u}e.hip[1]+=Math.abs(Math.sin(h))*.05*u,e.hr[1]+=Math.cos(h)*.16*u,e.sp[1]-=Math.cos(h)*.2*u}for(let c of this.shakes)if(t>=c.t0&&t<c.t1){let h=t*38;e.p[0]+=Ue(h,1)*.012*c.a,e.sp[2]+=Ue(h,2)*.03*c.a,e.hr_[1]+=Ue(h,3)*.02*c.a,e.hl[1]+=Ue(h,5)*.02*c.a,e.hd[2]+=Ue(h,4)*.02*c.a}return e};expr(t){let e=this.faces,n=e.length-1;for(;n>0&&e[n].t>t;)n--;let s=e[Math.max(0,n-1)].e,r=e[n],o=n?No(0,1,(t-r.t)/r.d):1,a={};for(let c in r.e)a[c]=s[c]+(r.e[c]-s[c])*o;let l=(t*.37+this.seed*.31)%1;return a.open>.5&&a.open<.9&&l<.035&&(a.open*=Math.abs(l/.035*2-1)),a.gx+=Ue(t*1.3,this.seed)*.05,a}};var ii={};ii.sIdle=Ft({hip:[.012,-.012,0],hr:[0,.1,.03],sp:[-.03,-.04,-.03],hd:[.05,-.06,0],hl:[.055,-.505,.05],el:[.5,0,-.85],hr_:[.1,-.48,.08],er:[.5,0,-.85],sd:[.12,-.8,.55],fl:[.085,0,.04,.25,0],fr:[.1,0,-.07,.4,0]});ii.sWalk=Ft({hip:[0,-.035,0],hr:[.02,0,0],sp:[.03,0,0],hd:[.02,0,0],hl:[.05,-.5,.03],hr_:[.1,-.47,.04],er:[.5,.1,-.8],sd:[.18,-.62,-.75],fl:[.07,0,0,.08,0],fr:[.07,0,0,.08,0]});ii.sPoint=Ft({hip:[0,-.05,.02],hr:[0,.4,0],sp:[-.02,.3,0],hd:[.02,-.66,0],hl:[.1,-.47,-.1],hr_:[-.03,.02,.5],er:[.85,-.55,0],sd:[-.06,.03,1],fl:[.1,0,-.22,.7,0],fr:[.08,0,.22,.05,0]});ii.sStrike=Ft({hip:[0,-.02,0],hr:[0,.25,0],sp:[0,.12,0],hd:[.08,-.28,0],hl:[-.075,-.12,.33],el:[.8,-.6,0],hr_:[-.02,-.2,.28],er:[.8,-.55,0],sd:[.1,1,.16],open:[1,0],fl:[.09,0,-.1,.5,0],fr:[.09,0,.1,.1,0]});ii.sListen=Ft({hip:[.01,-.015,0],hr:[0,.05,.02],sp:[.02,0,0],hd:[.16,.1,-.1],hl:[.05,-.505,.04],hr_:[.1,-.48,.05],er:[.5,0,-.85],sd:[.12,-.85,.4],fl:[.08,0,.03,.2,0],fr:[.09,0,-.06,.35,0]});ii.nIdle=Ft({hip:[0,-.05,0],hr:[0,-.1,0],sp:[.04,0,0],hd:[.03,.1,0],hl:[.16,-.5,.06],el:[.9,0,-.5],hr_:[.16,-.5,.06],er:[.9,0,-.5],fl:[.24,0,.08,.45,0],fr:[.24,0,-.08,.5,0]});ii.nWalk=Ft({hip:[0,-.07,0],hr:[.03,0,0],sp:[.1,0,0],hd:[-.04,0,0],hl:[.15,-.49,.08],el:[.9,0,-.5],hr_:[.15,-.49,.08],er:[.9,0,-.5],fl:[.17,0,0,.25,0],fr:[.17,0,0,.25,0]});ii.nOpen=Ft({hip:[0,-.07,.02],hr:[-.05,-.08,0],sp:[-.2,0,0],hd:[.14,.06,-.08],hl:[.44,-.16,.06],el:[.2,-1,-.2],hr_:[.44,-.16,.06],er:[.2,-1,-.2],open:[1,1],sd:[.1,.15,1],fl:[.27,0,.12,.5,0],fr:[.27,0,-.1,.55,0]});ii.nLaugh=Ft({hip:[0,-.05,0],hr:[-.03,-.1,0],sp:[-.14,0,0],hd:[-.22,.1,.06],hl:[.12,-.42,.22],el:[1,0,-.3],hr_:[.18,-.48,.05],er:[.9,0,-.5],fl:[.24,0,.08,.45,0],fr:[.24,0,-.08,.5,0]});var pe={water:0,hall:4.6,clock:9.6,boots:12.6,front:16.2,face:20.8,train:23.8,bell:28,wide:31.2,laugh:35,ting:38,still:40.6,eye:44.6,title:46.6},si=-4.25,wi=4.35,Oe=2.7,ri=39.75,Me=40.35,Id=-.075,rs=(i,t=0,e=1)=>i<t?t:i>e?e:i,We=(i,t,e)=>{let n=rs((e-i)/(t-i));return n*n*(3-2*n)},Xo=i=>i<Me?1:Math.max(0,1-(i-Me)/.3)**2,Us=i=>i<Me?i:Me+(i>Me+.3?.1:.1*(1-(1-(i-Me)/.3)**3)),Fs={sahab:[{take:11.95,t0:12,t1:16.2,v:1.02,hz:.86,stance:.62,x:-6.2,z:-9.6,lift:.085},{take:16.2,t0:16,t1:19.4,v:1.02,hz:.86,stance:.62,x:-6.2,z:-6.2,lift:.085}],nimr:[{take:23.15,t0:23.2,t1:28,v:1.22,hz:.76,stance:.64,x:3.5,z:-13.4,lift:.075},{take:28,t0:27.9,t1:28.5,v:1.22,hz:.76,stance:.64,x:5.4,z:-1.6,lift:.075}]},Ru=.5,Lr=(i,t)=>{let e=rs(t-i.t1,0,Ru);return i.v*(rs(t,i.t0,i.t1)-i.t0+e-e*e/(2*Ru))},Ld=(i,t)=>We(i.t0-.01,i.t0,t)*(1-We(i.t1+.05,i.t1+Ru,t)),Cu=Object.entries(Fs).flatMap(([i,t])=>t.flatMap((e,n)=>{let s=[],r=t[n+1]?.take??99;for(let o=0;;o++){let a=e.t0+o/2/e.hz;if(a>e.t1+.35||a>r)break;if(a<e.take)continue;let l=e.v*e.stance/e.hz;s.push([a,o%2?"R":"L",e.x+(o%2?-1:1)*(i==="nimr"?.19:.08),e.z+Lr(e,a)+l*.5,i])}return s})).sort((i,t)=>i[0]-t[0]),qo=[[1.75,-4.62,-22.4,1],[3.35,-4.95,-23.3,.55],[6.1,-2,12,.6],[8.2,3.2,9,.5],[21.2,-6.9,-1.9,.5],[33,-3,5.8,.6]],Bb=[[18.55,.22],[20.05,.3],[21.75,.42],...[23.45,24.1,24.77,25.42,26.08,26.75,27.4].map((i,t)=>[i,.55+.05*t]),[28.15,1],[28.75,.7],[29.3,.45],[35.55,.5],[36.1,.45],[36.75,.5],[39.1,.3]];var Yo=Math.PI/2,Pc=class extends Cc{constructor(t,e,n,s){super(t,e,{poses:ii,world:Us}),this.walks=n,this.style=s;let r=this.sample;this.sample=(o,a=Ft())=>this.walk(o,r(o,a))}walk(t,e){let n=this.style;for(let s of this.walks){if(this.take(t)!==s.take||t<s.t0||t>s.t1+1.2)continue;let r=Ld(s,t),o=(t-s.t0)*s.hz,a=s.v*s.stance/s.hz,l=(f,p)=>f+(p-f)*r;if(t<s.t1+.55&&(e.p[0]=s.x,e.p[2]=s.z+Lr(s,t)),r<=0)continue;for(let[f,p,g]of[["fl",0,0],["fr",.5,1]]){let v=((o-p)%1+1)%1,d,m=0,_=0;if(v<s.stance){let y=v/s.stance;d=a*(.5-y),_=y<.16?-.3*(1-y/.16):y>.72?.55*((y-.72)/.28)**1.5:0,m=y>.72?.055*((y-.72)/.28)**1.5:0}else{let y=(v-s.stance)/(1-s.stance),M=y*y*(3-2*y);d=a*(-.5+M),m=s.lift*Math.sin(Math.PI*y**.8)+.055*(1-y)**2,_=.55*(1-y)**1.4*(1-y*.4)-.3*y**3}e[f][0]=l(e[f][0],n.wide),e[f][1]=l(e[f][1],m),e[f][2]=l(e[f][2],d),e[f][3]=l(e[f][3],n.toe),e[f][4]=l(e[f][4],_)}let c=Math.cos(o*Fn),h=Math.sin(o*Fn),u=Math.cos(o*2*Fn);e.hip[1]+=-n.bob*u*r-n.sink*r,e.hip[0]+=n.sway*Math.sin(o*Fn+.6)*r,e.hr[1]+=-n.twist*c*r,e.hr[2]+=n.roll*Math.sin(o*Fn+.5)*r,e.sp[1]+=n.twist*1.7*c*r,e.sp[2]-=n.roll*1.2*Math.sin(o*Fn+.5)*r,e.hd[1]-=n.twist*.7*c*r,e.hd[0]+=.02*u*r,e.hl[2]+=-n.arm*c*r,e.hl[1]+=n.arm*.22*Math.abs(c)*r,e.hr_[2]+=n.armR*c*r,e.hr_[1]+=n.armR*.22*Math.abs(c)*r}return e}},En=(i,t)=>[i,Id,t],Os=new Pc("s",3,Fs.sahab,{wide:.055,toe:.05,bob:.014,sink:.015,sway:.022,twist:.1,roll:.045,arm:.15,armR:.05}),Ei=new Pc("n",8,Fs.nimr,{wide:.175,toe:.28,bob:.028,sink:.02,sway:.045,twist:.13,roll:.055,arm:.17,armR:.17});Os.key(0,"Walk",{p:En(-6.2,-30),yaw:[0]},"cut").key(11.95,"Walk",{p:En(-6.2,-9.6),yaw:[0]},"cut").key(pe.front,"Walk",{},"cut").key(19.3,"Walk",{p:En(-6.2,-2.477)}).key(20.2,"Idle").key(pe.face,"Listen",{p:En(-6.2,-2.4),yaw:[.18]},"cut").key(21.9,"Listen").key(22.7,"Idle",{hd:[0,.34,0],hr:[0,.1,.02],yaw:[.18]}).key(pe.wide,"Idle",{p:En(si,Oe),yaw:[Yo],hd:[.04,0,0]},"cut").key(pe.ting-.02,"Idle",{hd:[.04,0,0]}).key(pe.ting,"Idle",{p:En(si,Oe),yaw:[Yo-.2]},"cut").key(39,"Strike",{hl:[.02,-.02,.24]}).key(ri-.12,"Strike",{hl:[-.05,.05,.25]}).key(ri,"Strike",{hl:[-.125,.085,.3]},"in").key(ri+.2,"Strike",{hl:[-.1,.03,.38]},"out").key(Me-.1,"Strike",{hl:[-.06,.02,.34]}).key(Me,"Strike",{hl:[-.235,.11,.4],open:[0,0]},"in").key(pe.still,"Strike",{p:En(si,Oe),yaw:[Yo],hl:[-.235,.11,.4],open:[0,0]},"cut").key(41.6,"Strike",{hl:[-.235,.11,.4],open:[0,0]}).key(43.4,"Point",{hl:[.12,-.45,-.05],open:[0,0]}).key(pe.title,"Point",{hl:[.12,-.45,-.05],open:[0,0]});Os.face(0,"calm").face(20.4,"closed").face(pe.face,"closed",{},.01).face(22.15,"focus",{brow:.35,open:.92,gx:.55},.16).face(pe.wide,"calm").face(pe.ting,"calm",{gy:-.35,open:.7}).face(Me,"focus",{brow:.5,open:.9},.12);Ei.key(0,"Walk",{p:En(3.5,-13.4),yaw:[0]},"cut").key(23.15,"Walk",{p:En(3.5,-13.4),yaw:[0]},"cut").key(pe.bell,"Walk",{p:En(5.4,-1.6)},"cut").key(28.6,"Walk",{p:En(5.4,-.55)}).key(29.6,"Idle",{p:En(5.4,-.55),yaw:[-.45],hd:[.05,-.2,0]}).key(30.6,"Idle",{yaw:[-.55],hd:[.16,-.1,.08]}).key(pe.wide,"Idle",{p:En(wi,Oe),yaw:[-Yo],hd:[.03,0,0]},"cut").key(33.6,"Idle",{hd:[.03,0,0]}).key(34.4,"Idle",{hd:[.03,0,.16],sp:[0,0,.05]}).key(pe.laugh,"Idle",{p:En(wi,Oe),yaw:[-Yo],hd:[.1,0,.05]},"cut").key(35.5,"Laugh",{hd:[-.12,.05,.05]}).key(36.4,"Laugh",{hd:[-.26,.05,-.02]}).key(37.4,"Open").key(pe.ting,"Open").key(Me+.2,"Open",{hd:[.05,.02,-.12],sp:[-.24,0,0]}).key(P_(),"Open",{hd:[.05,.02,-.12],sp:[-.24,0,0]});function P_(){return 60}Ei.shake(35.4,37.3,.9);Ei.face(0,"calm",{open:.6}).face(28.9,"smirk",{open:.5,mo:0}).face(30.2,"smirk",{open:.78,mo:.1},.35).face(pe.wide,"smirk").face(35.4,"shout",{smirk:1,mo:.75,open:.62,brow:.5},.2).face(37,"smirk",{mo:.3,open:.8},.3).face(38,"smirk",{mo:.35,open:.85});var I_=Ei.sample;Ei.sample=(i,t)=>{let e=I_(i,t),n=We(35.3,35.6,i)*(1-We(36.9,37.4,i));if(n>0){let s=Math.max(0,Math.sin(i*26))*n;e.sp[0]+=.05*s,e.hd[0]-=.05*s,e.hip[1]-=.008*s,e.hl[1]+=.03*s,e.hr_[1]+=.03*s}return e};var Nr=(i,t,e)=>i.map((n,s)=>fe(n,t[s],e)),L_=(i,t,e)=>rs((i-t)/(e-t)),Nd=i=>Fs.sahab.reduce((t,e)=>i>=e.take?e.z+Lr(e,i):t,-9.6),N_=i=>Fs.nimr.reduce((t,e)=>i>=e.take?e.z+Lr(e,i):t,-13.4),Dr=[{id:"water",t:pe.water,cam:(i,t)=>({eye:[-4.9+.1*t,.62-.05*t,-20.55-.15*t],at:[-4.35+.1*t,-.02,-23.2],fov:38})},{id:"hall",t:pe.hall,cam:(i,t)=>{let e=zi.io(t);return{eye:[0,fe(1.1,3,e),fe(23.5,18.2,e)],at:[0,fe(4.9,5,e),-30],fov:50}}},{id:"clock",t:pe.clock,cam:(i,t)=>({eye:[2.6-.5*t,7.6,-34-1.6*t],at:[ss[0]-.25,ss[1]-.2,ss[2]],fov:22})},{id:"boots",t:pe.boots,cam:i=>{let t=Nd(i);return{eye:[-4.05,.26,t+.75],at:[-6.35,.36,t+.12],fov:32}}},{id:"front",t:pe.front,cam:(i,t)=>{let e=Nd(i),n=zi.io(t);return{eye:[fe(-5.35,-5.75,n),fe(1.05,1.42,n),e+fe(5.4,3,n)],at:[fe(-6.05,-6.16,n),fe(1.05,1.3,n),e],fov:34}}},{id:"face",t:pe.face,cam:(i,t)=>({eye:[-5.62+.03*t,1.6,-1.34-.1*t],at:[-6.15,1.585,-2.36],fov:27})},{id:"train",t:pe.train,cam:i=>{let t=N_(i);return{eye:[-3.25,1.5,t+.75],at:[3.4,1.63,t+.05],fov:31}}},{id:"bell",t:pe.bell,cam:(i,t)=>{let e=We(29,30.3,i);return{eye:Nr([5.95,.8,.75],[4.62,1.32,.98],e),at:Nr([5.6,.9,-.45],[5.31,1.66,-.48],e),fov:fe(36,30,e)}}},{id:"wide",t:pe.wide,cam:(i,t)=>{let e=zi.io(t);return{eye:[0,fe(1.25,1.1,e),Oe+fe(8.6,7,e)],at:[0,fe(1.95,1.75,e),Oe],fov:44}}},{id:"laugh",t:pe.laugh,cam:(i,t)=>{let e=We(36.6,37.6,i);return{eye:Nr([wi-1.55,1.5,Oe+1.15],[wi-2.9,1,Oe+1.9],e),at:Nr([wi-.02,1.66,Oe],[wi,1.38,Oe-.05],e),fov:fe(30,36,e),shake:.5*(1-e)}}},{id:"ting",t:pe.ting,cam:(i,t)=>({eye:[si+1.3+.05*t,1.56,Oe+1.02-.08*t],at:[si+.24,1.47,Oe-.01],fov:33})},{id:"still",t:pe.still,cam:(i,t)=>{let e=zi.io(t);return{eye:Nr([si-1.7,1.45,Oe+3.3],[-2.2,1.75,Oe+7.4],e),at:Nr([si+1.6,1.35,Oe-.6],[.35,1.55,Oe-.4],e),fov:fe(40,44,e)}}},{id:"eye",t:pe.eye,cam:(i,t)=>({eye:[wi-.9,1.7,Oe+.78],at:[wi-.02+.03*t,1.745,Oe+.03],fov:19-5*zi.io(t)})},{id:"title",t:pe.title,cam:()=>({eye:[0,40,0],at:[0,50,-1],fov:30})}],Pu=i=>{let t=Dr.length-1;for(;t>0&&Dr[t].t>i;)t--;return t};function Dd(i,t){let e=Pu(i),n=Dr[e],s=Dr[e+1]?.t??60,r=n.cam(i,L_(i,n.t,s)),o=.006*(1+(r.shake||0)*3),a=i*(.55+(r.shake||0)*6);return t.position.set(r.eye[0]+Ue(a,1)*o,r.eye[1]+Ue(a,2)*o,r.eye[2]+Ue(a,3)*o*.6),t.up.set(0,1,0),t.lookAt(r.at[0]+Ue(a,4)*o*.7,r.at[1]+Ue(a,5)*o*.7,r.at[2]),t.fov=r.fov,t.updateProjectionMatrix(),t.updateMatrixWorld(!0),{i:e,s:n}}var D_=(i=0,t=0,e=0)=>new L(i,t,e),Iu=(i,t,e)=>t<i?0:Math.exp(-(t-i)*e),Ic=class{constructor(t,e={}){this.r=t,Rd(),this.scene=new ps,this.cam=new je(40,16/9,.06,400),this.post=new sc(t,e),this.sahab=new wc,this.nimr=new Ec,this.water=new Vo,this.air=new Ac,this.parts=new fc(Us),this.rip=[...Cu.map(([n,,s,r,o])=>[s,r,n,o==="nimr"?1.25:.75]),...qo.map(([n,s,r,o])=>[s,r,n,o])];for(let[n,,s,r,o]of Cu){let a=o==="nimr";this.parts.sparks(n,[s,.02,r],{n:a?22:11,axis:[0,1,.35],spread:.35,speed:a?[.8,2.6]:[.5,1.7],life:[.22,.5],size:[.005,.011],color:"water",power:2.2,jitter:.07,drag:.6})}for(let[n,s,r,o]of qo)this.parts.sparks(n,[s,.01,r],{n:Math.round(9*o),axis:[0,1,0],spread:.16,speed:[.5,1.5*o+.2],life:[.18,.36],size:[.003,.006],color:"water",power:2.6,jitter:.008,drag:.4});this.parts.debris(-99,[0,0,0],{n:1}),this.parts.dust(-99,[0,0,0],{n:1}),this.parts.build(),this.hero=new gs(new ei(1,14,10),new ye({uniforms:{...Ae},vertexShader:"varying vec3 vN,vV; void main(){ mat4 m=modelViewMatrix*instanceMatrix; vec4 p=m*vec4(position,1.); vN=normalize(mat3(m)*normal); vV=normalize(-p.xyz); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec3 vN,vV; void main(){ float f=1.-max(dot(normalize(vN),vV),0.); vec3 c=mix(vec3(.10,.20,.20),vec3(.85,1.,.95),smoothstep(.35,.9,f))+vec3(2.5)*smoothstep(.93,.96,dot(normalize(vN),normalize(vec3(-.5,.7,.6)))); gl_FragColor=vec4(c,1.); }"}),qo.length),this.hero.frustumCulled=!1,this.station=wd(),this.scene.add(this.station,this.water.mesh,this.sahab,this.nimr,this.air,this.parts,this.hero),this.last=-1,this.lastT=0}resize(t,e){this.post.resize(t,e),this.water.resize(t,e),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}wind=(t,e)=>e.set(.16+.12*Ue(t*.5,2),.01,.1*Ue(t*.4,6)).multiplyScalar(Xo(t));update(t){let e=Us(t),n=this.post.p,{sahab:s,nimr:r,cam:o,air:a,water:l}=this;Ae.uT.value=t,Ae.uW.value=e;let{i:c,s:h}=Dd(t,o);this.cut=c!==this.last||t<this.lastT||t-this.lastT>.2,this.dt=this.cut?1/24:Math.max(.001,t-this.lastT),this.last=c,this.lastT=t;let u=h.id,f=(...A)=>A.includes(u);s.visible=f("boots","front","face","wide","ting","still"),r.visible=f("train","bell","wide","laugh","still","eye");let p=Os.expr(t);s.visible&&(s.face.update(p,0),s.update(Os.sample,t,Os.take(t),Os.take(t),Xo===null?1:()=>1,Us,this.wind));let g=Math.min(t,Me+.2);if(r.visible){let A=Ei.expr(g);u==="eye"&&(A.gx=0+1.15*We(45.25,45.5,t)*-1),r.face.update(A,0),r.update(Ei.sample,g,Ei.take(g),Ei.take(g),Xo,Us,this.wind)}let v=Iu(ri,t,1.6),d=We(Me-.02,Me+.1,t);s.u.uGlow.value=.1+.55*Math.max(v,d*.75)*(t>ri?1:0),s.u.uEye.value=u==="face"?.45*We(22.1,22.35,t):.12+.5*d;let m=We(35.3,36.2,t);r.u.uGlow.value=u==="train"?.18:u==="bell"?.12+.35*We(30,30.5,t):u==="eye"?.25+.7*We(45.5,46.2,t):.22+.25*m*(.7+.3*Math.sin(e*9)),r.u.uCrack.value=r.u.uGlow.value*.9,r.u.uEye.value=u==="bell"?.7*We(29.9,30.2,t):u==="train"?.8:.45;let _=s.forkPoint(.45,D_());Ae.uRed.value.set(_.x,_.y,_.z,f("ting","still")?.35*v+.22*d:0);let y=r.bonePos("chest",[.2,.15,.3]);Ae.uBlue.value.set(y.x,y.y,y.z,f("laugh","eye","bell")?.35*r.u.uGlow.value:0);let M=Math.floor(t),w=t-M,b=282;Pr&&(Pr.h.rotation.z=-(3+47/60)*Math.PI/6,Pr.m.rotation.z=-47*Math.PI/30,Pr.s.rotation.z=-(b+(t<Me?4.2*Math.exp(-w*7)*Math.cos(w*38)*(w<.8?1:0):0))*Math.PI/180-1.9);let x=a.u;x.uDrops.value=u==="water"?.05:f("wide","laugh","ting")?.08+.12*We(31,38,t):f("still","eye")?.85:.025,x.uRate.value=Xo(t),x.uGold.value=d,x.uShaft.value=u==="water"?.35:f("train","front")?.4:f("ting","face")?.6:1,x.uMote.value=1,l.u.uDrip.value=f("water","face")?0:.1;let S=new Tt;qo.forEach(([A,P,N,I],O)=>{let z=A-t,k=.5*bi*z*z,B=bi*Math.sqrt(2*Wo/bi)-bi*z,q=z>0&&z<1.2?.0085+.004*I:0;S.makeScale(q,q*(1+B*.1),q).setPosition(P,bi*Math.sqrt(2*Wo/bi)*z-k,N),this.hero.setMatrixAt(O,S)}),this.hero.instanceMatrix.needsUpdate=!0,l.update(e,this.rip,o.position);let R=We(Me,Me+.05,t)*(1-We(Me+1.6,Me+2.6,t));if(l.u.uPulse.value.set(si,Oe,Math.max(0,t-Me-.02)*9,R),this.parts.update(e,o.position),this.parts.du.visible=this.parts.mesh.visible=!1,n.fade.value=Math.max(1-We(.25,1.5,t),We(pe.title-.03,pe.title,t)),n.blur.value=.8,n.bloom.value=.8+.5*v,n.exposure.value=u==="train"?.92:1,n.grain.value=.026,n.desat.value=.05+(u==="eye"?.18:.42)*d,n.ca.value=.8*Iu(Me,t,5),n.flash.value=.1*Iu(ri,t,9),n.flashCol.value.setRGB(1,.9,.65),n.radial.value=0,n.lines.value=0,n.impact.value=0,n.split.value=0,n.drops.value=0,n.waves.value.forEach(A=>A.set(0,0,0,0)),t>Me&&t<Me+1||t>ri&&t<ri+.5){let A=t>Me?Me:ri,P=t-A,N=_.clone().project(o);N.z<1&&n.waves.value[0].set(N.x*.5+.5,N.y*.5+.5,.03+P*(t>Me?1.7:.9),(t>Me?.05:.014)*(1-P/(t>Me?1:.5)))}}render(t=null){let{r:e,post:n,scene:s,cam:r}=this;e.autoClear=!0,this.water.reflect.call({...this.water,mesh:this.water.mesh},e,s,r,[this.air.drop,this.air.mote,this.parts]),e.setRenderTarget(n.main),e.render(s,r),n.render(r,t,{cut:this.cut,dtScale:rs(1/60/this.dt*1.1,.2,2)})}};var Nu=new ec({canvas:document.getElementById("film"),antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});Nu.toneMapping=0;var U_=async()=>{await Promise.all(["700 40px Alexandria","800 40px Alexandria","900 40px Alexandria"].map(r=>document.fonts.load(r,"سكون"))).catch(()=>{});let i=new Ic(Nu),t=document.getElementById("title"),e=()=>{Nu.setSize(innerWidth,innerHeight,!1),i.resize(innerWidth,innerHeight)};e(),addEventListener("resize",()=>{e(),s(n)});let n=0,s=r=>{n=r,i.update(r),i.render(null);let o=Math.min(1,Math.max(0,(r-47)/.5)),a=Math.min(1,Math.max(0,(48.95-r)/.4));t.style.display=r>47?"grid":"none",t.style.opacity=o*a,t.style.setProperty("--k",(r-47)/2)};if(window.__film={frame:s,d:i,DURATION:49,shot:r=>Dr[Pu(r)].id},s(0),document.body.dataset.ready="1",!location.search.includes("capture")){let r=performance.now();(function o(){s((performance.now()-r)/1e3%49),requestAnimationFrame(o)})()}};U_().catch(i=>console.log("BOOT",i.stack));})();
