(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var A0=0,Ah=1,R0=2;var ma=1,C0=2,gr=3,xi=0,en=1,tn=2,Li=0,xr=1,Rh=2,Ch=3,Ph=4,ol=5;var Ps=100,P0=101,I0=102,L0=103,D0=104,ll=200,Di=201,N0=202,U0=203,ga=204,Ni=205,F0=206,O0=207,B0=208,z0=209,k0=210,H0=211,V0=212,G0=213,W0=214,wo=0,Eo=1,To=2,rr=3,Ao=4,Ro=5,Co=6,Po=7,Ih=0,q0=1,X0=2,Yn=0,Lh=1,Dh=2,Nh=3,Uh=4,Fh=5,Oh=6,Bh=7,xh="attached",Y0="detached",zh=300,Ui=301,ts=302,xa=303,va=304,Io=1e3,hi=1001,Lo=1002,zt=1003,cl=1004;var kh=1005;var Pn=1006,Z0=1007;var Fi=1008;var zn=1009,Hh=1010,Vh=1011,vr=1012,hl=1013,kn=1014,wn=1015,Ln=1016,ul=1017,fl=1018,Is=1020,Gh=35902,Wh=35899,qh=1021,Xh=1022,Zn=1023,di=1026,vi=1027,dl=1028,pl=1029,ns=1030,ml=1031;var gl=1033,_a=33776,ya=33777,Ma=33778,Sa=33779,xl=35840,vl=35841,_l=35842,yl=35843,Ml=36196,Sl=37492,bl=37496,wl=37488,El=37489,ba=37490,Tl=37491,Al=37808,Rl=37809,Cl=37810,Pl=37811,Il=37812,Ll=37813,Dl=37814,Nl=37815,Ul=37816,Fl=37817,Ol=37818,Bl=37819,zl=37820,kl=37821,Hl=36492,Vl=36494,Gl=36495,Wl=36283,ql=36284,wa=36285,Xl=36286;var Gr=2300,Do=2301,So=2302,vh=2303,_h=2400,yh=2401,Mh=2402;var K0=3200;var Yh=0,$0=1,Oi="",dn="srgb",_s="srgb-linear",Wr="linear",bt="srgb";var bo=7680;var J0=519,j0=512,Q0=513,ef=514,Zh=515,tf=516,nf=517,Kh=518,$h=519,sf=35044,Bi=35048;var Jh="300 es",Wn=2e3,qr=2001;function kd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Hd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hd.Float16Array=Float16Array);function Vd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rf(){let i=Xr("canvas");return i.style.display="block",i}var Wu={},ar=null;function jh(...i){let e="THREE."+i.shift();ar?ar("log",e,...i):console.log(e,...i)}function af(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=af(i);let e="THREE."+i.shift();if(ar)ar("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=af(i);let e="THREE."+i.shift();if(ar)ar("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ui(...i){let e=i.join(" ");e in Wu||(Wu[e]=!0,qe(...i))}function of(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var lf={[wo]:wo,[To]:Co,[Ao]:Ao,[rr]:Ro,[Eo]:Eo,[Co]:To,[Po]:Po,[Ro]:rr},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gc=Math.PI/180,No=180/Math.PI;function Ls(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function Gd(i,e){return(i%e+e)%e}function Wc(i,e,t){return(1-t)*i+t*e}function Yl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Qh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Qh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function qd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Qh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],g=r[a+3];if(u!==g||l!==f||h!==d||c!==m){let p=l*f+h*d+c*m+u*g;p<0&&(f=-f,d=-d,m=-m,g=-g,p=-p);let x=1-o;if(p<.9995){let M=Math.acos(p),S=Math.sin(M);x=Math.sin(x*M)/S,o=Math.sin(o*M)/S,l=l*x+f*o,h=h*x+d*o,c=c*x+m*o,u=u*x+g*o}else{l=l*x+f*o,h=h*x+d*o,c=c*x+m*o,u=u*x+g*o;let M=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=M,h*=M,c*=M,u*=M}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+c*u+l*d-h*f,e[t+1]=l*m+c*f+h*u-o*d,e[t+2]=h*m+c*d+o*f-l*u,e[t+3]=c*m-o*u-l*f-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*c*u+h*d*m,this._y=h*d*u-f*c*m,this._z=h*c*m+f*d*u,this._w=h*c*u-f*d*m;break;case"YXZ":this._x=f*c*u+h*d*m,this._y=h*d*u-f*c*m,this._z=h*c*m-f*d*u,this._w=h*c*u+f*d*m;break;case"ZXY":this._x=f*c*u-h*d*m,this._y=h*d*u+f*c*m,this._z=h*c*m+f*d*u,this._w=h*c*u-f*d*m;break;case"ZYX":this._x=f*c*u-h*d*m,this._y=h*d*u+f*c*m,this._z=h*c*m-f*d*u,this._w=h*c*u+f*d*m;break;case"YZX":this._x=f*c*u+h*d*m,this._y=h*d*u+f*c*m,this._z=h*c*m-f*d*u,this._w=h*c*u-f*d*m;break;case"XZY":this._x=f*c*u-h*d*m,this._y=h*d*u-f*c*m,this._z=h*c*m+f*d*u,this._w=h*c*u+f*d*m;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],c=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(c-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,t=Math.sin(t*h)/c,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*n),c=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*h+a*u-o*c,this.y=n+l*c+o*h-r*u,this.z=s+l*u+r*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qc.copy(this).projectOnVector(e),this.sub(qc)}reflect(e){return this.sub(qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qc=new D,qu=new cn,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h)}set(e,t,n,s,r,a,o,l,h){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],u=n[7],f=n[2],d=n[5],m=n[8],g=s[0],p=s[3],x=s[6],M=s[1],S=s[4],y=s[7],E=s[2],b=s[5],v=s[8];return r[0]=a*g+o*M+l*E,r[3]=a*p+o*S+l*b,r[6]=a*x+o*y+l*v,r[1]=h*g+c*M+u*E,r[4]=h*p+c*S+u*b,r[7]=h*x+c*y+u*v,r[2]=f*g+d*M+m*E,r[5]=f*p+d*S+m*b,r[8]=f*x+d*y+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=c*a-o*h,f=o*l-c*r,d=h*r-a*l,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(s*h-c*n)*g,e[2]=(o*n-s*a)*g,e[3]=f*g,e[4]=(c*t-s*l)*g,e[5]=(s*r-o*t)*g,e[6]=d*g,e[7]=(n*l-h*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xc.makeScale(e,t)),this}rotate(e){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xc.makeRotation(-e)),this}translate(e,t){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xc=new tt,Xu=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yu=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xd(){let i={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_s]:{primaries:e,whitePoint:n,transfer:Wr,toXYZ:Xu,fromXYZ:Yu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:Xu,fromXYZ:Yu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}var xt=Xd();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ws,Uo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ws===void 0&&(Ws=Xr("canvas")),Ws.width=e.width,Ws.height=e.height;let s=Ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ws}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yd=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Ls(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yc(s[a].image)):r.push(Yc(s[a]))}else r=Yc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var Zd=0,Zc=new D,In=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hi,s=hi,r=Pn,a=Fi,o=Zn,l=zn,h=i.DEFAULT_ANISOTROPY,c=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Ls(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Io:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case Lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Io:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case Lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=zh;In.DEFAULT_ANISOTROPY=1;var it=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=mt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,h=l[0],c=l[4],u=l[8],f=l[1],d=l[5],m=l[9],g=l[2],p=l[6],x=l[10];if(Math.abs(c-f)<.01&&Math.abs(u-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+g)<.1&&Math.abs(m+p)<.1&&Math.abs(h+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(h+1)/2,y=(d+1)/2,E=(x+1)/2,b=(c+f)/4,v=(u+g)/4,_=(m+p)/4;return S>y&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=v/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=_/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=_/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-m)*(p-m)+(u-g)*(u-g)+(f-c)*(f-c));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(u-g)/M,this.z=(f-c)/M,this.w=Math.acos((h+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fo=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new or(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Fo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yr=class extends In{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oo=class extends In{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ge=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,h,c,u,f,d,m,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h,c,u,f,d,m,g,p)}set(e,t,n,s,r,a,o,l,h,c,u,f,d,m,g,p){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=h,x[6]=c,x[10]=u,x[14]=f,x[3]=d,x[7]=m,x[11]=g,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/qs.setFromMatrixColumn(e,0).length(),r=1/qs.setFromMatrixColumn(e,1).length(),a=1/qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*c,d=a*u,m=o*c,g=o*u;t[0]=l*c,t[4]=-l*u,t[8]=h,t[1]=d+m*h,t[5]=f-g*h,t[9]=-o*l,t[2]=g-f*h,t[6]=m+d*h,t[10]=a*l}else if(e.order==="YXZ"){let f=l*c,d=l*u,m=h*c,g=h*u;t[0]=f+g*o,t[4]=m*o-d,t[8]=a*h,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=d*o-m,t[6]=g+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*c,d=l*u,m=h*c,g=h*u;t[0]=f-g*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*c,t[9]=g-f*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*c,d=a*u,m=o*c,g=o*u;t[0]=l*c,t[4]=m*h-d,t[8]=f*h+g,t[1]=l*u,t[5]=g*h+f,t[9]=d*h-m,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*h,m=o*l,g=o*h;t[0]=l*c,t[4]=g-f*u,t[8]=m*u+d,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=d*u+m,t[10]=f-g*u}else if(e.order==="XZY"){let f=a*l,d=a*h,m=o*l,g=o*h;t[0]=l*c,t[4]=-u,t[8]=h*c,t[1]=f*u+g,t[5]=a*c,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*c,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kd,e,$d)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Xi.crossVectors(n,Nn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Xi.crossVectors(n,Nn)),Xi.normalize(),Xa.crossVectors(Nn,Xi),s[0]=Xi.x,s[4]=Xa.x,s[8]=Nn.x,s[1]=Xi.y,s[5]=Xa.y,s[9]=Nn.y,s[2]=Xi.z,s[6]=Xa.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],u=n[5],f=n[9],d=n[13],m=n[2],g=n[6],p=n[10],x=n[14],M=n[3],S=n[7],y=n[11],E=n[15],b=s[0],v=s[4],_=s[8],A=s[12],R=s[1],I=s[5],U=s[9],F=s[13],k=s[2],C=s[6],O=s[10],N=s[14],W=s[3],G=s[7],q=s[11],Q=s[15];return r[0]=a*b+o*R+l*k+h*W,r[4]=a*v+o*I+l*C+h*G,r[8]=a*_+o*U+l*O+h*q,r[12]=a*A+o*F+l*N+h*Q,r[1]=c*b+u*R+f*k+d*W,r[5]=c*v+u*I+f*C+d*G,r[9]=c*_+u*U+f*O+d*q,r[13]=c*A+u*F+f*N+d*Q,r[2]=m*b+g*R+p*k+x*W,r[6]=m*v+g*I+p*C+x*G,r[10]=m*_+g*U+p*O+x*q,r[14]=m*A+g*F+p*N+x*Q,r[3]=M*b+S*R+y*k+E*W,r[7]=M*v+S*I+y*C+E*G,r[11]=M*_+S*U+y*O+E*q,r[15]=M*A+S*F+y*N+E*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],u=e[6],f=e[10],d=e[14],m=e[3],g=e[7],p=e[11],x=e[15],M=l*d-h*f,S=o*d-h*u,y=o*f-l*u,E=a*d-h*c,b=a*f-l*c,v=a*u-o*c;return t*(g*M-p*S+x*y)-n*(m*M-p*E+x*b)+s*(m*S-g*E+x*v)-r*(m*y-g*b+p*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],h=e[6],c=e[10];return t*(a*c-o*h)-n*(r*c-o*l)+s*(r*h-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=e[9],f=e[10],d=e[11],m=e[12],g=e[13],p=e[14],x=e[15],M=t*o-n*a,S=t*l-s*a,y=t*h-r*a,E=n*l-s*o,b=n*h-r*o,v=s*h-r*l,_=c*g-u*m,A=c*p-f*m,R=c*x-d*m,I=u*p-f*g,U=u*x-d*g,F=f*x-d*p,k=M*F-S*U+y*I+E*R-b*A+v*_;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/k;return e[0]=(o*F-l*U+h*I)*C,e[1]=(s*U-n*F-r*I)*C,e[2]=(g*v-p*b+x*E)*C,e[3]=(f*b-u*v-d*E)*C,e[4]=(l*R-a*F-h*A)*C,e[5]=(t*F-s*R+r*A)*C,e[6]=(p*y-m*v-x*S)*C,e[7]=(c*v-f*y+d*S)*C,e[8]=(a*U-o*R+h*_)*C,e[9]=(n*R-t*U-r*_)*C,e[10]=(m*b-g*y+x*M)*C,e[11]=(u*y-c*b-d*M)*C,e[12]=(o*A-a*I-l*_)*C,e[13]=(t*I-n*A+s*_)*C,e[14]=(g*S-m*E-p*M)*C,e[15]=(c*E-u*S+f*M)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,c=a+a,u=o+o,f=r*h,d=r*c,m=r*u,g=a*c,p=a*u,x=o*u,M=l*h,S=l*c,y=l*u,E=n.x,b=n.y,v=n.z;return s[0]=(1-(g+x))*E,s[1]=(d+y)*E,s[2]=(m-S)*E,s[3]=0,s[4]=(d-y)*b,s[5]=(1-(f+x))*b,s[6]=(p+M)*b,s[7]=0,s[8]=(m+S)*v,s[9]=(p-M)*v,s[10]=(1-(f+g))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=qs.set(s[0],s[1],s[2]).length(),o=qs.set(s[4],s[5],s[6]).length(),l=qs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ei.copy(this);let h=1/a,c=1/o,u=1/l;return ei.elements[0]*=h,ei.elements[1]*=h,ei.elements[2]*=h,ei.elements[4]*=c,ei.elements[5]*=c,ei.elements[6]*=c,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Wn,l=!1){let h=this.elements,c=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,g;if(l)m=r/(a-r),g=a*r/(a-r);else if(o===Wn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===qr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=u,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=g,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Wn,l=!1){let h=this.elements,c=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,g;if(l)m=1/(a-r),g=a/(a-r);else if(o===Wn)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===qr)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=u,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=m,h[14]=g,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qs=new D,ei=new Ge,Kd=new D(0,0,0),$d=new D(1,1,1),Xi=new D,Xa=new D,Nn=new D,Zu=new Ge,Ku=new cn,hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ku.setFromEuler(this),this.setFromQuaternion(Ku,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jd=0,$u=new D,Xs=new cn,Ei=new Ge,Ya=new D,Lr=new D,jd=new D,Qd=new cn,Ju=new D(1,0,0),ju=new D(0,1,0),Qu=new D(0,0,1),e0={type:"added"},ep={type:"removed"},Ys={type:"childadded",child:null},Kc={type:"childremoved",child:null},$c=!0,Jc=!0,si=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new hn,n=new cn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new tt}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=$c,this.matrixWorldAutoUpdate=Jc,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(Ju,e)}rotateY(e){return this.rotateOnAxis(ju,e)}rotateZ(e){return this.rotateOnAxis(Qu,e)}translateOnAxis(e,t){return $u.copy(e).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ju,e)}translateY(e){return this.translateOnAxis(ju,e)}translateZ(e){return this.translateOnAxis(Qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ya.copy(e):Ya.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Lr,Ya,this.up):Ei.lookAt(Ya,Lr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(Ei),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(e0),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ep),Kc.child=e,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(e0),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc=e}};si.DEFAULT_UP=new D(0,1,0);var Yt=class extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}},tp={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,n),x=this._getHandJoint(h,g);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=c.position.distanceTo(u.position),d=.02,m=.005;h.inputState.pinching&&f>d+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=d-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},ps={h:0,s:0,l:0};function jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=Gd(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=jc(a,r,e+1/3),this.g=jc(a,r,e),this.b=jc(a,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=dn){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){let n=cf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return xt.workingToColorSpace(Sn.copy(this),e),Math.round(mt(Sn.r*255,0,255))*65536+Math.round(mt(Sn.g*255,0,255))*256+Math.round(mt(Sn.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Sn.copy(this),t);let n=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=dn){xt.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,n=Sn.g,s=Sn.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(ps),ti.s===0&&(ti.h=ps.h),ps.s===0&&(ps.h=ti.h);let n=Wc(ti.h,ps.h,t),s=Wc(ti.s,ps.s,t),r=Wc(ti.l,ps.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new ke;ke.NAMES=cf;var ys=class extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ni=new D,Ti=new D,Qc=new D,Ai=new D,Zs=new D,Ks=new D,t0=new D,eh=new D,th=new D,nh=new D,ih=new it,sh=new it,rh=new it,Kr=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ni.subVectors(s,t),Ti.subVectors(n,t),Qc.subVectors(e,t);let a=ni.dot(ni),o=ni.dot(Ti),l=ni.dot(Qc),h=Ti.dot(Ti),c=Ti.dot(Qc),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(h*l-o*c)*f,m=(a*c-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ih.setScalar(0),sh.setScalar(0),rh.setScalar(0),ih.fromBufferAttribute(e,t),sh.fromBufferAttribute(e,n),rh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ih,r.x),a.addScaledVector(sh,r.y),a.addScaledVector(rh,r.z),a}static isFrontFacing(e,t,n,s){return ni.subVectors(n,t),Ti.subVectors(e,t),ni.cross(Ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ni.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Zs.subVectors(s,n),Ks.subVectors(r,n),eh.subVectors(e,n);let l=Zs.dot(eh),h=Ks.dot(eh);if(l<=0&&h<=0)return t.copy(n);th.subVectors(e,s);let c=Zs.dot(th),u=Ks.dot(th);if(c>=0&&u<=c)return t.copy(s);let f=l*u-c*h;if(f<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),t.copy(n).addScaledVector(Zs,a);nh.subVectors(e,r);let d=Zs.dot(nh),m=Ks.dot(nh);if(m>=0&&d<=m)return t.copy(r);let g=d*h-l*m;if(g<=0&&h>=0&&m<=0)return o=h/(h-m),t.copy(n).addScaledVector(Ks,o);let p=c*m-d*u;if(p<=0&&u-c>=0&&d-m>=0)return t0.subVectors(r,s),o=(u-c)/(u-c+(d-m)),t.copy(s).addScaledVector(t0,o);let x=1/(p+g+f);return a=g*x,o=f*x,t.copy(n).addScaledVector(Zs,a).addScaledVector(Ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ri=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Za.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Za.copy(n.boundingBox)),Za.applyMatrix4(e.matrixWorld),this.union(Za)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Dr),Ka.subVectors(this.max,Dr),$s.subVectors(e.a,Dr),Js.subVectors(e.b,Dr),js.subVectors(e.c,Dr),!ah(np,$s,Js,js,Ka)))return!1;Yi.subVectors(Js,$s),Zi.subVectors(js,Js),ms.subVectors($s,js);let t=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-ms.z,ms.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,ms.z,0,-ms.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-ms.y,ms.x,0];return ah(t,$s,Js,js,Ka)?($a.crossVectors(Yi,Zi),t=[$a.x,$a.y,$a.z],ah(t,$s,Js,js,Ka)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new D,new D,new D,new D,new D,new D,new D,new D],ii=new D,Za=new ri,$s=new D,Js=new D,js=new D,Yi=new D,Zi=new D,ms=new D,Dr=new D,Ka=new D,$a=new D,gs=new D,np=[1,0,0,0,1,0,0,0,1];function ah(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gs.fromArray(i,r);let o=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=e.dot(gs),h=t.dot(gs),c=n.dot(gs);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Jt=new D,Ja=new ce,ip=0,Ft=class extends pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ip++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sf,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=e!==void 0?Qh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ja.fromBufferAttribute(this,t),Ja.applyMatrix3(e),this.setXY(t,Ja.x,Ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qd(e,this.array)}};var $i=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var cr=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},sp=new ri,Nr=new D,oh=new D,mi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):sp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);let t=Nr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Nr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(oh)),this.expandByPoint(Nr.copy(e.center).sub(oh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rp=0,Gn=new Ge,lh=new si,Qs=new D,Un=new ri,Ur=new ri,li=new D,ja=new D,Qa=new D,At=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kd(e)?cr:$i)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return lh.lookAt(e),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(ja.addVectors(this.boundingBox.min,Un.min),Qa.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(ja),this.boundingBox.expandByPoint(Qa)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ur.setFromBufferAttribute(o),this.morphTargetsRelative?(ja.addVectors(Un.min,Ur.min),Qa.addVectors(Un.max,Ur.max),Un.expandByPoint(ja),Un.expandByPoint(Qa)):(Un.expandByPoint(Ur.min),Un.expandByPoint(Ur.max))}Un.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)li.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(li));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)li.fromBufferAttribute(o,h),l&&(Qs.fromBufferAttribute(e,h),li.add(Qs)),s=Math.max(s,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new D,l[A]=new D;let c=new D,u=new D,f=new D,d=new ce,m=new ce,g=new ce,p=new D,x=new D;function M(A,R,I){h[A]=h[R]=h[I]=1,c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,A),m.fromBufferAttribute(r,R),g.fromBufferAttribute(r,I),u.sub(c),f.sub(c),m.sub(d),g.sub(d);let U=1/(m.x*g.y-g.x*m.y);isFinite(U)&&(p.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(U),x.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(U),o[A].add(p),o[R].add(p),o[I].add(p),l[A].add(x),l[R].add(x),l[I].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let A=0,R=S.length;A<R;++A){let I=S[A],U=I.start,F=I.count;for(let k=U,C=Math.min(e.count,U+F);k<C;k+=3)M(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let y=new D,E=new D,b=new D,v=new D;function _(A){b.fromBufferAttribute(s,A),v.copy(b);let R=o[A];y.copy(R),y.sub(b.multiplyScalar(b.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),E.crossVectors(v,R);let U=E.dot(l[A])<0?-1:1;a.setXYZW(A,y.x,y.y,y.z,U)}for(let A=0,R=n.count;A<R;++A)h[A]&&_(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,h=new D,c=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),g=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,p),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),h.fromBufferAttribute(n,p),o.add(c),l.add(c),h.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)li.fromBufferAttribute(e,t),li.normalize(),e.setXYZ(t,li.x,li.y,li.z)}toNonIndexed(){function e(o,l){let h=o.array,c=o.itemSize,u=o.normalized,f=new h.constructor(l.length*c),d=0,m=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*c;for(let x=0;x<c;x++)f[m++]=h[d++]}return new Ft(f,c,u)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,n);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){let f=h[c],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,f=h.length;u<f;u++){let d=h[u];c.push(d.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(t))}let r=e.morphAttributes;for(let h in r){let c=[],u=r[h];for(let f=0,d=u.length;f<d;f++)c.push(u[f].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ch=new D,ap=new D,op=new tt,Fn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ch.subVectors(n,t).cross(ap.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ch),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||op.getNormalMatrix(e),s=this.coplanarPoint(ch).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lp=0,Ms=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Ls(),this.name="",this.type="Material",this.blending=xr,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ga,this.blendDst=Ni,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=J0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ci=new D,hh=new D,eo=new D,to=new D,$r=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){hh.copy(e).add(t).multiplyScalar(.5),eo.copy(t).sub(e).normalize(),to.copy(this.origin).sub(hh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(eo),o=to.dot(this.direction),l=-to.dot(eo),h=to.lengthSq(),c=Math.abs(1-a*a),u,f,d,m;if(c>0)if(u=a*l-o,f=a*o-l,m=r*c,u>=0)if(f>=-m)if(f<=m){let g=1/c;u*=g,f*=g,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+h}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+h):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+h):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+h);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hh).addScaledVector(eo,f),d}intersectSphere(e,t){if(e.radius<0)return null;Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(n=(e.min.x-f.x)*h,s=(e.max.x-f.x)*h):(n=(e.max.x-f.x)*h,s=(e.min.x-f.x)*h),c>=0?(r=(e.min.y-f.y)*c,a=(e.max.y-f.y)*c):(r=(e.max.y-f.y)*c,a=(e.min.y-f.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,m=t.x-a.x,g=t.y-a.y,p=t.z-a.z,x=n.x-a.x,M=n.y-a.y,S=n.z-a.z,y=Math.abs(l),E=Math.abs(h),b=Math.abs(c),v,_,A,R,I,U,F,k,C,O,N,W;if(y>=E&&y>=b?(A=l,U=u,C=m,W=x,l>=0?(v=h,_=c,R=f,I=d,F=g,k=p,O=M,N=S):(v=c,_=h,R=d,I=f,F=p,k=g,O=S,N=M)):E>=b?(A=h,U=f,C=g,W=M,h>=0?(v=c,_=l,R=d,I=u,F=p,k=m,O=S,N=x):(v=l,_=c,R=u,I=d,F=m,k=p,O=x,N=S)):(A=c,U=d,C=p,W=S,c>=0?(v=l,_=h,R=u,I=f,F=m,k=g,O=x,N=M):(v=h,_=l,R=f,I=u,F=g,k=m,O=M,N=x)),A===0)return null;let G=v/A,q=_/A,Q=1/A,se=R-G*U,me=I-q*U,$=F-G*C,le=k-q*C,xe=O-G*W,P=N-q*W,z=xe*le-P*$,Z=se*P-me*xe,de=$*me-le*se;if(s){if(z<0||Z<0||de<0)return null}else if((z<0||Z<0||de<0)&&(z>0||Z>0||de>0))return null;let oe=z+Z+de;if(oe===0)return null;let _e=Q*(z*U+Z*C+de*W);return(oe>0?_e<0:_e>0)?null:this.at(_e/oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bo=class extends Ms{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},n0=new Ge,xs=new $r,no=new mi,i0=new D,io=new D,so=new D,ro=new D,s0=new D,r0=new D,a0=new D,ao=new ce,oo=new ce,lo=new ce,uh=new it,co=new it,o0=new D,ho=new D,lt=class extends si{constructor(e=new At,t=new Bo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){co.setScalar(0);for(let h=0,c=a.length;h<c;h++){let u=l[h];u!==0&&(uh.fromBufferAttribute(a[h],t),o?co.addScaledVector(uh,u):co.addScaledVector(uh.sub(n),u))}n.add(co)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(no.containsPoint(xs.origin)===!1&&(xs.intersectSphere(no,i0)===null||xs.origin.distanceToSquared(i0)>(e.far-e.near)**2))&&(n0.copy(r).invert(),xs.copy(e.ray).applyMatrix4(n0),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){let p=f[m],x=a[p.materialIndex],M=Math.max(p.start,d.start),S=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=M,E=S;y<E;y+=3){let b=o.getX(y),v=o.getX(y+1),_=o.getX(y+2);s=uo(this,x,e,n,h,c,u,b,v,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let p=m,x=g;p<x;p+=3){let M=o.getX(p),S=o.getX(p+1),y=o.getX(p+2);s=uo(this,a,e,n,h,c,u,M,S,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){let p=f[m],x=a[p.materialIndex],M=Math.max(p.start,d.start),S=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=M,E=S;y<E;y+=3){let b=y,v=y+1,_=y+2;s=uo(this,x,e,n,h,c,u,b,v,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let p=m,x=g;p<x;p+=3){let M=p,S=p+1,y=p+2;s=uo(this,a,e,n,h,c,u,M,S,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function cp(i,e,t,n,s,r,a,o){let l;if(e.side===en?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===xi,o),l===null)return null;ho.copy(o),ho.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(ho);return h<t.near||h>t.far?null:{distance:h,point:ho.clone(),object:i}}function uo(i,e,t,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,io),i.getVertexAttribute("position",l,so),i.getVertexAttribute("position",h,ro);let c=cp(i,e,t,n,io,so,ro,o0);if(c){let u=new D;Kr.getBarycoord(o0,io,so,ro,u),s&&(i.getVertexAttribute("uv",o,ao),i.getVertexAttribute("uv",l,oo),i.getVertexAttribute("uv",h,lo),c.uv=new ce().addScaledVector(ao,u.x).addScaledVector(oo,u.y).addScaledVector(lo,u.z)),r&&(i.getVertexAttribute("uv1",o,ao),i.getVertexAttribute("uv1",l,oo),i.getVertexAttribute("uv1",h,lo),c.uv1=new ce().addScaledVector(ao,u.x).addScaledVector(oo,u.y).addScaledVector(lo,u.z)),a&&(i.getVertexAttribute("normal",o,s0),i.getVertexAttribute("normal",l,r0),i.getVertexAttribute("normal",h,a0),c.normal=new D().addScaledVector(s0,u.x).addScaledVector(r0,u.y).addScaledVector(a0,u.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new D,materialIndex:0};Kr.getNormal(io,so,ro,f.normal),c.face=f,c.barycoord=u}return c}var Fr=new it,l0=new it,c0=new it,h0=new it,Or=new it,fo=new D,fh=new mi,u0=new Ge,dh=new $r,Jr=class extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xh,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fo),this.boundingBox.expandByPoint(fo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new mi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fo),this.boundingSphere.expandByPoint(fo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fh.copy(this.boundingSphere),fh.applyMatrix4(s),e.ray.intersectsSphere(fh)!==!1&&(u0.copy(s).invert(),dh.copy(e.ray).applyMatrix4(u0),!(this.boundingBox!==null&&dh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,dh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Or.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Or),n.x=Or.x,n.y=Or.y,n.z=Or.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Y0?this.bindMatrixInverse.copy(this.bindMatrix).invert():qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;l0.fromBufferAttribute(s.attributes.skinIndex,e),c0.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Fr.copy(t),t.set(0,0,0,0)):(Fr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Fr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=c0.getComponent(r);if(a!==0){let o=l0.getComponent(r);h0.copy(Fr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(h0,a)}}return t.isVector4&&(t.w=Fr.w),t.applyMatrix4(this.bindMatrixInverse)}},hr=class extends si{constructor(){super(),this.isBone=!0,this.type="Bone"}},ur=class extends In{constructor(e=null,t=1,n=1,s,r,a,o,l,h=zt,c=zt,u,f){super(null,a,o,l,h,c,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},f0=new Ge,hp=new Ge,jr=class i{constructor(e=[],t=[]){this.uuid=Ls(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:hp;f0.multiplyMatrices(o,t[r]),f0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ur(t,e,e,Zn,wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(qe("Skeleton: No bone found with UUID:",r),a=new hr),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},bn=class extends Ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},er=new Ge,d0=new Ge,po=[],p0=new ri,up=new Ge,Br=new lt,zr=new mi,Ss=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,up)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),p0.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(p0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),zr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),e.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),d0.multiplyMatrices(n,er),Br.matrixWorld=d0,Br.raycast(e,po);for(let a=0,o=po.length;a<o;a++){let l=po[a];l.instanceId=r,l.object=this,t.push(l)}po.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ur(new Float32Array(s*this.count),s,this.count,dl,wn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vs=new mi,fp=new ce(.5,.5),mo=new D,bs=class{constructor(e=new Fn,t=new Fn,n=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],u=r[5],f=r[6],d=r[7],m=r[8],g=r[9],p=r[10],x=r[11],M=r[12],S=r[13],y=r[14],E=r[15];if(s[0].setComponents(h-a,d-c,x-m,E-M).normalize(),s[1].setComponents(h+a,d+c,x+m,E+M).normalize(),s[2].setComponents(h+o,d+u,x+g,E+S).normalize(),s[3].setComponents(h-o,d-u,x-g,E-S).normalize(),n)s[4].setComponents(l,f,p,y).normalize(),s[5].setComponents(h-l,d-f,x-p,E-y).normalize();else if(s[4].setComponents(h-l,d-f,x-p,E-y).normalize(),t===Wn)s[5].setComponents(h+l,d+f,x+p,E+y).normalize();else if(t===qr)s[5].setComponents(l,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);let t=fp.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(mo.x=s.normal.x>0?e.max.x:e.min.x,mo.y=s.normal.y>0?e.max.y:e.min.y,mo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},m0=new Ge,zo=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];m0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bs),n[s].setFromProjectionMatrix(m0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new bs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Qr=class extends In{constructor(e=[],t=Ui,n,s,r,a,o,l,h,c){super(e,t,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ws=class extends In{constructor(e,t,n,s,r,a,o,l,h){super(e,t,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ai=class extends In{constructor(e,t,n=kn,s,r,a,o=zt,l=zt,h,c=di,u=1){if(c!==di&&c!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ea=class extends ai{constructor(e,t=kn,n=Ui,s,r,a=zt,o=zt,l,h=di){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,s,r,a,o,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ta=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ji=class i extends At{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ye(h,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(u,2));function m(g,p,x,M,S,y,E,b,v,_,A){let R=y/v,I=E/_,U=y/2,F=E/2,k=b/2,C=v+1,O=_+1,N=0,W=0,G=new D;for(let q=0;q<O;q++){let Q=q*I-F;for(let se=0;se<C;se++){let me=se*R-U;G[g]=me*M,G[p]=Q*S,G[x]=k,h.push(G.x,G.y,G.z),G[g]=0,G[p]=0,G[x]=b>0?1:-1,c.push(G.x,G.y,G.z),u.push(se/v),u.push(1-q/_),N+=1}}for(let q=0;q<_;q++)for(let Q=0;Q<v;Q++){let se=f+Q+C*q,me=f+Q+C*(q+1),$=f+(Q+1)+C*(q+1),le=f+(Q+1)+C*q;l.push(se,me,le),l.push(me,$,le),W+=6}o.addGroup(d,W,A),d+=W,f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var qn=class i extends At{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],f=[],d=[],m=0,g=[],p=n/2,x=0;M(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(d,2));function M(){let y=new D,E=new D,b=0,v=(t-e)/n;for(let _=0;_<=r;_++){let A=[],R=_/r,I=R*(t-e)+e;for(let U=0;U<=s;U++){let F=U/s,k=F*l+o,C=Math.sin(k),O=Math.cos(k);E.x=I*C,E.y=-R*n+p,E.z=I*O,u.push(E.x,E.y,E.z),y.set(C,v,O).normalize(),f.push(y.x,y.y,y.z),d.push(F,1-R),A.push(m++)}g.push(A)}for(let _=0;_<s;_++)for(let A=0;A<r;A++){let R=g[A][_],I=g[A+1][_],U=g[A+1][_+1],F=g[A][_+1];(e>0||A!==0)&&(c.push(R,I,F),b+=3),(t>0||A!==r-1)&&(c.push(I,U,F),b+=3)}h.addGroup(x,b,0),x+=b}function S(y){let E=m,b=new ce,v=new D,_=0,A=y===!0?e:t,R=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,p*R,0),f.push(0,R,0),d.push(.5,.5),m++;let I=m;for(let U=0;U<=s;U++){let k=U/s*l+o,C=Math.cos(k),O=Math.sin(k);v.x=A*O,v.y=p*R,v.z=A*C,u.push(v.x,v.y,v.z),f.push(0,R,0),b.x=C*.5+.5,b.y=O*.5*R+.5,d.push(b.x,b.y),m++}for(let U=0;U<s;U++){let F=E+U,k=I+U;y===!0?c.push(k,k+1,F):c.push(k+1,k,F),_+=3}h.addGroup(x,_,y===!0?1:2),x+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ko=class i extends At{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),h(n),c(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let S=new D,y=new D,E=new D;for(let b=0;b<t.length;b+=3)d(t[b+0],S),d(t[b+1],y),d(t[b+2],E),l(S,y,E,M)}function l(M,S,y,E){let b=E+1,v=[];for(let _=0;_<=b;_++){v[_]=[];let A=M.clone().lerp(y,_/b),R=S.clone().lerp(y,_/b),I=b-_;for(let U=0;U<=I;U++)U===0&&_===b?v[_][U]=A:v[_][U]=A.clone().lerp(R,U/I)}for(let _=0;_<b;_++)for(let A=0;A<2*(b-_)-1;A++){let R=Math.floor(A/2);A%2===0?(f(v[_][R+1]),f(v[_+1][R]),f(v[_][R])):(f(v[_][R+1]),f(v[_+1][R+1]),f(v[_+1][R]))}}function h(M){let S=new D;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(M),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function c(){let M=new D;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];let y=p(M)/2/Math.PI+.5,E=x(M)/Math.PI+.5;a.push(y,1-E)}m(),u()}function u(){for(let M=0;M<a.length;M+=6){let S=a[M+0],y=a[M+2],E=a[M+4],b=Math.max(S,y,E),v=Math.min(S,y,E);b>.9&&v<.1&&(S<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),E<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,S){let y=M*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function m(){let M=new D,S=new D,y=new D,E=new D,b=new ce,v=new ce,_=new ce;for(let A=0,R=0;A<r.length;A+=9,R+=6){M.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),b.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),_.set(a[R+4],a[R+5]),E.copy(M).add(S).add(y).divideScalar(3);let I=p(E);g(b,R+0,M,I),g(v,R+2,S,I),g(_,R+4,y,I)}}function g(M,S,y,E){E<0&&M.x===1&&(a[S]=M.x-1),y.x===0&&y.z===0&&(a[S]=E/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let c=n[s],f=n[s+1]-c,d=(a-c)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ce:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new Ge;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),f<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(mt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(mt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},fr=class extends On{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=h-this.aY;l=f*c-d*u+this.aX,h=f*u+d*c+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ho=class extends fr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function eu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,u){let f=(a-r)/h-(o-r)/(h+c)+(o-a)/c,d=(o-a)/c-(l-a)/(c+u)+(l-o)/u;f*=c,d*=c,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var g0=new D,x0=new D,ph=new eu,mh=new eu,gh=new eu,Vo=class extends On{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(x0.subVectors(s[0],s[1]).add(s[0]),h=x0);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(g0.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=g0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(c),d);g<1e-4&&(g=1),m<1e-4&&(m=g),p<1e-4&&(p=g),ph.initNonuniformCatmullRom(h.x,u.x,f.x,c.x,m,g,p),mh.initNonuniformCatmullRom(h.y,u.y,f.y,c.y,m,g,p),gh.initNonuniformCatmullRom(h.z,u.z,f.z,c.z,m,g,p)}else this.curveType==="catmullrom"&&(ph.initCatmullRom(h.x,u.x,f.x,c.x,this.tension),mh.initCatmullRom(h.y,u.y,f.y,c.y,this.tension),gh.initCatmullRom(h.z,u.z,f.z,c.z,this.tension));return n.set(ph.calc(l),mh.calc(l),gh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function v0(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function dp(i,e){let t=1-i;return t*t*e}function pp(i,e){return 2*(1-i)*i*e}function mp(i,e){return i*i*e}function Hr(i,e,t,n){return dp(i,e)+pp(i,t)+mp(i,n)}function gp(i,e){let t=1-i;return t*t*t*e}function xp(i,e){let t=1-i;return 3*t*t*i*e}function vp(i,e){return 3*(1-i)*i*i*e}function _p(i,e){return i*i*i*e}function Vr(i,e,t,n,s){return gp(i,e)+xp(i,t)+vp(i,n)+_p(i,s)}var na=class extends On{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(e,s.x,r.x,a.x,o.x),Vr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Go=class extends On{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(e,s.x,r.x,a.x,o.x),Vr(e,s.y,r.y,a.y,o.y),Vr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ia=class extends On{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wo=class extends On{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sa=class extends On{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Hr(e,s.x,r.x,a.x),Hr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Es=class extends On{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Hr(e,s.x,r.x,a.x),Hr(e,s.y,r.y,a.y),Hr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ra=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(v0(o,l.x,h.x,c.x,u.x),v0(o,l.y,h.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},qo=Object.freeze({__proto__:null,ArcCurve:Ho,CatmullRomCurve3:Vo,CubicBezierCurve:na,CubicBezierCurve3:Go,EllipseCurve:fr,LineCurve:ia,LineCurve3:Wo,QuadraticBezierCurve:sa,QuadraticBezierCurve3:Es,SplineCurve:ra}),Xo=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new qo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ts=class extends Xo{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ia(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new sa(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new na(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ra(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let h=new fr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gi=class extends Ts{constructor(e){super(e),this.uuid=Ls(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ts().fromJSON(s))}return this}};function yp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=hf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(n&&(r=Ep(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let c=o,u=l;for(let f=t;f<s;f+=t){let d=i[f],m=i[f+1];d<o&&(o=d),m<l&&(l=m),d>c&&(c=d),m>u&&(u=m)}h=Math.max(c-o,u-l),h=h!==0?32767/h:0}return aa(r,a,t,o,l,h,0),a}function hf(i,e,t,n,s){let r;if(s===Fp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=_0(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=_0(a/n|0,i[a],i[a+1],r);return r&&dr(r,r.next)&&(la(r),r=r.next),r}function As(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(dr(t,t.next)||Bt(t.prev,t,t.next)===0)){if(la(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function aa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Pp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?Sp(i,n,s,r):Mp(i)){e.push(l.i,i.i,h.i),la(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=bp(As(i),e),aa(i,e,t,n,s,r,2)):a===2&&wp(i,e,t,n,s,r):aa(As(i),e,t,n,s,r,1);break}}}function Mp(i){let e=i.prev,t=i,n=i.next;if(Bt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,h=n.y,c=Math.min(s,r,a),u=Math.min(o,l,h),f=Math.max(s,r,a),d=Math.max(o,l,h),m=n.next;for(;m!==e;){if(m.x>=c&&m.x<=f&&m.y>=u&&m.y<=d&&kr(s,o,r,l,a,h,m.x,m.y)&&Bt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Sp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Bt(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,c=s.y,u=r.y,f=a.y,d=Math.min(o,l,h),m=Math.min(c,u,f),g=Math.max(o,l,h),p=Math.max(c,u,f),x=Sh(d,m,e,t,n),M=Sh(g,p,e,t,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=x&&y&&y.z<=M;){if(S.x>=d&&S.x<=g&&S.y>=m&&S.y<=p&&S!==s&&S!==a&&kr(o,c,l,u,h,f,S.x,S.y)&&Bt(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=d&&y.x<=g&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&kr(o,c,l,u,h,f,y.x,y.y)&&Bt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=x;){if(S.x>=d&&S.x<=g&&S.y>=m&&S.y<=p&&S!==s&&S!==a&&kr(o,c,l,u,h,f,S.x,S.y)&&Bt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=M;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&kr(o,c,l,u,h,f,y.x,y.y)&&Bt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function bp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!dr(n,s)&&ff(n,t,t.next,s)&&oa(n,s)&&oa(s,n)&&(e.push(n.i,t.i,s.i),la(t),la(t.next),t=i=s),t=t.next}while(t!==i);return As(t)}function wp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dp(a,o)){let l=df(a,o);a=As(a,a.next),l=As(l,l.next),aa(a,e,t,n,s,r,0),aa(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ep(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,h=hf(i,o,l,n,!1);h===h.next&&(h.steiner=!0),s.push(Lp(h))}s.sort(Tp);for(let r=0;r<s.length;r++)t=Ap(s[r],t);return t}function Tp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ap(i,e){let t=Rp(i,e);if(!t)return e;let n=df(t,i);return As(n,n.next),As(t,t.next)}function Rp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(dr(i,t))return t;do{if(dr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&uf(s<h?n:r,s,l,h,s<h?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);oa(t,i)&&(u<c||u===c&&(t.x>a.x||t.x===a.x&&Cp(a,t)))&&(a=t,c=u)}t=t.next}while(t!==o);return a}function Cp(i,e){return Bt(i.prev,i,e.prev)<0&&Bt(e.next,i,i.next)<0}function Pp(i,e,t,n){let s=i;do s.z===0&&(s.z=Sh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ip(s)}function Ip(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let h=0;h<t&&(o++,a=a.nextZ,!!a);h++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Sh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Lp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function uf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function kr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&uf(i,e,t,n,s,r,a,o)}function Dp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Np(i,e)&&(oa(i,e)&&oa(e,i)&&Up(i,e)&&(Bt(i.prev,i,e.prev)||Bt(i,e.prev,e))||dr(i,e)&&Bt(i.prev,i,i.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function dr(i,e){return i.x===e.x&&i.y===e.y}function ff(i,e,t,n){let s=xo(Bt(i,e,t)),r=xo(Bt(i,e,n)),a=xo(Bt(t,n,i)),o=xo(Bt(t,n,e));return!!(s!==r&&a!==o||s===0&&go(i,t,e)||r===0&&go(i,n,e)||a===0&&go(t,i,n)||o===0&&go(t,e,n))}function go(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function xo(i){return i>0?1:i<0?-1:0}function Np(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ff(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function oa(i,e){return Bt(i.prev,i,i.next)<0?Bt(i,e,i.next)>=0&&Bt(i,i.prev,e)>=0:Bt(i,e,i.prev)<0||Bt(i,i.next,e)<0}function Up(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function df(i,e){let t=bh(i.i,i.x,i.y),n=bh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _0(i,e,t,n){let s=bh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function la(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var wh=class{static triangulate(e,t,n=2){return yp(e,t,n)}},fi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];y0(e),M0(n,e);let a=e.length;t.forEach(y0);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,M0(n,t[l]);let o=wh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function y0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function M0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ca=class i extends At{constructor(e=new gi([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let h=e[o];a(h)}this.setAttribute("position",new Ye(s,3)),this.setAttribute("uv",new Ye(r,2)),this.computeVertexNormals();function a(o){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Op,S,y=!1,E,b,v,_;if(x){S=x.getSpacedPoints(c),y=!0,f=!1;let J=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(c,J),b=new D,v=new D,_=new D}f||(p=0,d=0,m=0,g=0);let A=o.extractPoints(h),R=A.shape,I=A.holes;!fi.isClockWise(R)&&(R=R.reverse());for(let J=0,ae=I.length;J<ae;J++){let re=I[J];fi.isClockWise(re)&&(I[J]=re.reverse())}function F(J){let re=10000000000000001e-36,ye=J[0];for(let pe=1;pe<=J.length;pe++){let Ne=pe%J.length,ve=J[Ne],Ve=ve.x-ye.x,Je=ve.y-ye.y,at=Ve*Ve+Je*Je,V=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(ye.x),Math.abs(ye.y)),Kt=re*V*V;if(at<=Kt){J.splice(Ne,1),pe--;continue}ye=ve}}F(R),I.forEach(F);let k=I.length,C=R;for(let J=0;J<k;J++){let ae=I[J];R=R.concat(ae)}function O(J,ae,re){return ae||Ze("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(ae,re)}let N=R.length;function W(J,ae,re){let ye,pe,Ne,ve=J.x-ae.x,Ve=J.y-ae.y,Je=re.x-J.x,at=re.y-J.y,V=ve*ve+Ve*Ve,Kt=ve*at-Ve*Je;if(Math.abs(Kt)>Number.EPSILON){let dt=Math.sqrt(V),Rt=Math.sqrt(Je*Je+at*at),Me=ae.x-Ve/dt,Wt=ae.y+ve/dt,Xe=re.x-at/Rt,Qe=re.y+Je/Rt,L=((Xe-Me)*at-(Qe-Wt)*Je)/(ve*at-Ve*Je);ye=Me+ve*L-J.x,pe=Wt+Ve*L-J.y;let w=ye*ye+pe*pe;if(w<=2)return new ce(ye,pe);Ne=Math.sqrt(w/2)}else{let dt=!1;ve>Number.EPSILON?Je>Number.EPSILON&&(dt=!0):ve<-Number.EPSILON?Je<-Number.EPSILON&&(dt=!0):Math.sign(Ve)===Math.sign(at)&&(dt=!0),dt?(ye=-Ve,pe=ve,Ne=Math.sqrt(V)):(ye=ve,pe=Ve,Ne=Math.sqrt(V/2))}return new ce(ye/Ne,pe/Ne)}let G=[];for(let J=0,ae=C.length,re=ae-1,ye=J+1;J<ae;J++,re++,ye++)re===ae&&(re=0),ye===ae&&(ye=0),G[J]=W(C[J],C[re],C[ye]);let q=[],Q,se=G.concat();for(let J=0,ae=k;J<ae;J++){let re=I[J];Q=[];for(let ye=0,pe=re.length,Ne=pe-1,ve=ye+1;ye<pe;ye++,Ne++,ve++)Ne===pe&&(Ne=0),ve===pe&&(ve=0),Q[ye]=W(re[ye],re[Ne],re[ve]);q.push(Q),se=se.concat(Q)}let me;if(p===0)me=fi.triangulateShape(C,I);else{let J=[],ae=[];for(let re=0;re<p;re++){let ye=re/p,pe=d*Math.cos(ye*Math.PI/2),Ne=m*Math.sin(ye*Math.PI/2)+g;for(let ve=0,Ve=C.length;ve<Ve;ve++){let Je=O(C[ve],G[ve],Ne);Z(Je.x,Je.y,-pe),ye===0&&J.push(Je)}for(let ve=0,Ve=k;ve<Ve;ve++){let Je=I[ve];Q=q[ve];let at=[];for(let V=0,Kt=Je.length;V<Kt;V++){let dt=O(Je[V],Q[V],Ne);Z(dt.x,dt.y,-pe),ye===0&&at.push(dt)}ye===0&&ae.push(at)}}me=fi.triangulateShape(J,ae)}let $=me.length,le=m+g;for(let J=0;J<N;J++){let ae=f?O(R[J],se[J],le):R[J];y?(v.copy(E.normals[0]).multiplyScalar(ae.x),b.copy(E.binormals[0]).multiplyScalar(ae.y),_.copy(S[0]).add(v).add(b),Z(_.x,_.y,_.z)):Z(ae.x,ae.y,0)}for(let J=1;J<=c;J++)for(let ae=0;ae<N;ae++){let re=f?O(R[ae],se[ae],le):R[ae];y?(v.copy(E.normals[J]).multiplyScalar(re.x),b.copy(E.binormals[J]).multiplyScalar(re.y),_.copy(S[J]).add(v).add(b),Z(_.x,_.y,_.z)):Z(re.x,re.y,u/c*J)}for(let J=p-1;J>=0;J--){let ae=J/p,re=d*Math.cos(ae*Math.PI/2),ye=m*Math.sin(ae*Math.PI/2)+g;for(let pe=0,Ne=C.length;pe<Ne;pe++){let ve=O(C[pe],G[pe],ye);Z(ve.x,ve.y,u+re)}for(let pe=0,Ne=I.length;pe<Ne;pe++){let ve=I[pe];Q=q[pe];for(let Ve=0,Je=ve.length;Ve<Je;Ve++){let at=O(ve[Ve],Q[Ve],ye);y?Z(at.x,at.y+S[c-1].y,S[c-1].x+re):Z(at.x,at.y,u+re)}}}xe(),P();function xe(){let J=s.length/3;if(f){let ae=0,re=N*ae;for(let ye=0;ye<$;ye++){let pe=me[ye];de(pe[2]+re,pe[1]+re,pe[0]+re)}ae=c+p*2,re=N*ae;for(let ye=0;ye<$;ye++){let pe=me[ye];de(pe[0]+re,pe[1]+re,pe[2]+re)}}else{for(let ae=0;ae<$;ae++){let re=me[ae];de(re[2],re[1],re[0])}for(let ae=0;ae<$;ae++){let re=me[ae];de(re[0]+N*c,re[1]+N*c,re[2]+N*c)}}n.addGroup(J,s.length/3-J,0)}function P(){let J=s.length/3,ae=0;z(C,ae),ae+=C.length;for(let re=0,ye=I.length;re<ye;re++){let pe=I[re];z(pe,ae),ae+=pe.length}n.addGroup(J,s.length/3-J,1)}function z(J,ae){let re=J.length;for(;--re>=0;){let ye=re,pe=re-1;pe<0&&(pe=J.length-1);for(let Ne=0,ve=c+p*2;Ne<ve;Ne++){let Ve=N*Ne,Je=N*(Ne+1),at=ae+ye+Ve,V=ae+pe+Ve,Kt=ae+pe+Je,dt=ae+ye+Je;oe(at,V,Kt,dt)}}}function Z(J,ae,re){l.push(J),l.push(ae),l.push(re)}function de(J,ae,re){_e(J),_e(ae),_e(re);let ye=s.length/3,pe=M.generateTopUV(n,s,ye-3,ye-2,ye-1);De(pe[0]),De(pe[1]),De(pe[2])}function oe(J,ae,re,ye){_e(J),_e(ae),_e(ye),_e(ae),_e(re),_e(ye);let pe=s.length/3,Ne=M.generateSideWallUV(n,s,pe-6,pe-3,pe-2,pe-1);De(Ne[0]),De(Ne[1]),De(Ne[3]),De(Ne[1]),De(Ne[2]),De(Ne[3])}function _e(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function De(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Bp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new qo[s.type]().fromJSON(s)),new i(n,e.options)}},Op={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],h=e[s*3],c=e[s*3+1];return[new ce(r,a),new ce(o,l),new ce(h,c)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],h=e[n*3],c=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],g=e[r*3],p=e[r*3+1],x=e[r*3+2];return Math.abs(o-c)<Math.abs(a-h)?[new ce(a,1-l),new ce(h,1-u),new ce(f,1-m),new ce(g,1-x)]:[new ce(o,1-l),new ce(c,1-u),new ce(d,1-m),new ce(p,1-x)]}};function Bp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ha=class i extends ko{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Xn=class i extends At{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,u=e/o,f=t/l,d=[],m=[],g=[],p=[];for(let x=0;x<c;x++){let M=x*f-a;for(let S=0;S<h;S++){let y=S*u-r;m.push(y,-M,0),g.push(0,0,1),p.push(S/o),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<o;M++){let S=M+h*x,y=M+h*(x+1),E=M+1+h*(x+1),b=M+1+h*x;d.push(S,y,b),d.push(y,E,b)}this.setIndex(d),this.setAttribute("position",new Ye(m,3)),this.setAttribute("normal",new Ye(g,3)),this.setAttribute("uv",new Ye(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Rs=class i extends At{constructor(e=new gi([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)h(e);else for(let c=0;c<e.length;c++)h(e[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ye(s,3)),this.setAttribute("normal",new Ye(r,3)),this.setAttribute("uv",new Ye(a,2));function h(c){let u=s.length/3,f=c.extractPoints(t),d=f.shape,m=f.holes;fi.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,x=m.length;p<x;p++){let M=m[p];fi.isClockWise(M)===!0&&(m[p]=M.reverse())}let g=fi.triangulateShape(d,m);for(let p=0,x=m.length;p<x;p++){let M=m[p];d=d.concat(M)}for(let p=0,x=d.length;p<x;p++){let M=d[p];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let p=0,x=g.length;p<x;p++){let M=g[p],S=M[0]+u,y=M[1]+u,E=M[2]+u;n.push(S,y,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return zp(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function zp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Cs=class i extends At{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new D,f=new D,d=[],m=[],g=[],p=[];for(let x=0;x<=n;x++){let M=[],S=x/n,y=a+S*o,E=e*Math.cos(y),b=Math.sqrt(e*e-E*E),v=0;x===0&&a===0?v=.5/t:x===n&&l===Math.PI&&(v=-.5/t);for(let _=0;_<=t;_++){let A=_/t,R=s+A*r;u.x=-b*Math.cos(R),u.y=E,u.z=b*Math.sin(R),m.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),p.push(A+v,1-S),M.push(h++)}c.push(M)}for(let x=0;x<n;x++)for(let M=0;M<t;M++){let S=c[x][M+1],y=c[x][M],E=c[x+1][M],b=c[x+1][M+1];(x!==0||a>0)&&d.push(S,y,b),(x!==n-1||l<Math.PI)&&d.push(y,E,b)}this.setIndex(d),this.setAttribute("position",new Ye(m,3)),this.setAttribute("normal",new Ye(g,3)),this.setAttribute("uv",new Ye(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ua=class i extends At{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],u=[],f=new D,d=new D,m=new D;for(let g=0;g<=n;g++){let p=a+g/n*o;for(let x=0;x<=s;x++){let M=x/s*r;d.x=(e+t*Math.cos(p))*Math.cos(M),d.y=(e+t*Math.cos(p))*Math.sin(M),d.z=t*Math.sin(p),h.push(d.x,d.y,d.z),f.x=e*Math.cos(M),f.y=e*Math.sin(M),m.subVectors(d,f).normalize(),c.push(m.x,m.y,m.z),u.push(x/s),u.push(g/n)}}for(let g=1;g<=n;g++)for(let p=1;p<=s;p++){let x=(s+1)*g+p-1,M=(s+1)*(g-1)+p-1,S=(s+1)*(g-1)+p,y=(s+1)*g+p;l.push(x,M,y),l.push(M,S,y)}this.setIndex(l),this.setAttribute("position",new Ye(h,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var fa=class i extends At{constructor(e=new Es(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,h=new ce,c=new D,u=[],f=[],d=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(d,2));function g(){for(let S=0;S<t;S++)p(S);p(r===!1?t:0),M(),x()}function p(S){c=e.getPointAt(S/t,c);let y=a.normals[S],E=a.binormals[S];for(let b=0;b<=s;b++){let v=b/s*Math.PI*2,_=Math.sin(v),A=-Math.cos(v);l.x=A*y.x+_*E.x,l.y=A*y.y+_*E.y,l.z=A*y.z+_*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=c.x+n*l.x,o.y=c.y+n*l.y,o.z=c.z+n*l.z,u.push(o.x,o.y,o.z)}}function x(){for(let S=1;S<=t;S++)for(let y=1;y<=s;y++){let E=(s+1)*(S-1)+(y-1),b=(s+1)*S+(y-1),v=(s+1)*S+y,_=(s+1)*(S-1)+y;m.push(E,b,_),m.push(b,v,_)}}function M(){for(let S=0;S<=t;S++)for(let y=0;y<=s;y++)h.x=S/t,h.y=y/s,d.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new qo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(S0(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(S0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=Ds(i[t]);for(let s in n)e[s]=n[s]}return e}function S0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var pf={clone:Ds,merge:En},Hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ot=class extends Ms{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hp,this.fragmentShader=Vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=kp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new it().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yo=class extends Ot{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Zo=class extends Ms{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=K0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ko=class extends Ms{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function tr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function vo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ji=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$o=class extends ji{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_h,endingEnd:_h}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yh:r=e,o=2*t-n;break;case Mh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yh:a=e,l=2*n-t;break;case Mh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let h=(n-t)*.5,c=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),g=m*m,p=g*m,x=-f*p+2*f*g-f*m,M=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*m+1,S=(-1-d)*p+(1.5+d)*g+.5*m,y=d*p-d*g;for(let E=0;E!==o;++E)r[E]=x*a[c+E]+M*a[h+E]+S*a[l+E]+y*a[u+E];return r}},Jo=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=(n-t)/(s-t),u=1-c;for(let f=0;f!==o;++f)r[f]=a[h+f]*u+a[l+f]*c;return r}},jo=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qo=class extends ji{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let m=(n-t)/(s-t),g=1-m;for(let p=0;p!==o;++p)r[p]=a[h+p]*g+a[l+p]*m;return r}let f=o*2,d=e-1;for(let m=0;m!==o;++m){let g=a[h+m],p=a[l+m],x=d*f+m*2,M=u[x],S=u[x+1],y=e*f+m*2,E=c[y],b=c[y+1],v=Wp(n,t,M,E,s);r[m]=mf(v,g,S,b,p)}return r}};function mf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Gp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Wp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=mf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Gp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tr(t,this.TimeBufferType),this.values=tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:tr(e.times,Array),values:tr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),vo(e.settings)&&(n.settings={inTangents:tr(e.settings.inTangents,Array),outTangents:tr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gr:t=this.InterpolantFactoryMethodDiscrete;break;case Do:t=this.InterpolantFactoryMethodLinear;break;case So:t=this.InterpolantFactoryMethodSmooth;break;case vh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return So;case this.InterpolantFactoryMethodBezier:return vh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;vo(this.settings)&&(b0(this.settings.inTangents,e),b0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;vo(this.settings)&&(w0(this.settings.inTangents,e),w0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Vd(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){Ze("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===So,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],c=e[o+1];if(h!==c&&(o!==1||h!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let g=t[u+m];if(g!==t[f+m]||g!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,vo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function b0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function w0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Do;var Qi=class extends Bn{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Gr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};el.prototype.ValueTypeName="color";var tl=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};tl.prototype.ValueTypeName="number";var nl=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),h=e*o;for(let c=h+o;h!==c;h+=4)cn.slerpFlat(r,0,a,h-o,a,h,l);return r}},da=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Bn{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Gr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};il.prototype.ValueTypeName="vector";var sl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=h.length;u<f;u+=2){let d=h[u],m=h[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gf=new sl,rl=class{constructor(e){this.manager=e!==void 0?e:gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var _o=new D,yo=new cn,ci=new D,pa=class extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_o,yo,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,yo,ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(_o,yo,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,yo,ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ki=new D,E0=new ce,T0=new ce,pn=class extends pa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=No*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return No*2*Math.atan(Math.tan(Gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,E0,T0),t.subVectors(T0,E0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var pr=class extends pa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ii=class extends At{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var nr=-90,ir=1,mr=class extends si{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(nr,ir,e,t);s.layers=this.layers,this.add(s);let r=new pn(nr,ir,e,t);r.layers=this.layers,this.add(r);let a=new pn(nr,ir,e,t);a.layers=this.layers,this.add(a);let o=new pn(nr,ir,e,t);o.layers=this.layers,this.add(o);let l=new pn(nr,ir,e,t);l.layers=this.layers,this.add(l);let h=new pn(nr,ir,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},al=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var nu="\\[\\]\\.:\\/",qp=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",Xp="[^"+nu.replace("\\.","")+"]",Yp=/((?:WC+[\/:])*)/.source.replace("WC",iu),Zp=/(WCOD+)?/.source.replace("WCOD",Xp),Kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),$p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),Jp=new RegExp("^"+Yp+Zp+Kp+$p+"$"),jp=["material","materials","bones","map"],Mo=["__proto__","constructor","prototype"],Eh=class{constructor(e,t,n){let s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qp,"")}static parseTrackName(e){let t=Jp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Mo.includes(n)||Mo.includes(t.objectIndex)||Mo.includes(s)||Mo.includes(r)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=Eh;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var C_=new Float32Array(1);var Th=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function su(i,e,t,n){let s=Qp(n);switch(t){case qh:return i*e;case dl:return i*e/s.components*s.byteLength;case pl:return i*e/s.components*s.byteLength;case ns:return i*e*2/s.components*s.byteLength;case ml:return i*e*2/s.components*s.byteLength;case Xh:return i*e*3/s.components*s.byteLength;case Zn:return i*e*4/s.components*s.byteLength;case gl:return i*e*4/s.components*s.byteLength;case _a:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:case yl:return Math.max(i,16)*Math.max(e,8)/4;case xl:case _l:return Math.max(i,8)*Math.max(e,8)/2;case Ml:case Sl:case wl:case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bl:case ba:case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hl:case Vl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wl:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wa:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qp(i){switch(i){case zn:case Hh:return{byteLength:1,components:1};case vr:case Vh:case Ln:return{byteLength:2,components:1};case ul:case fl:return{byteLength:2,components:4};case kn:case hl:case wn:return{byteLength:4,components:1};case Gh:case Wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Bf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function om(i){let e=new WeakMap;function t(l,h){let c=l.array,u=l.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,c,u),l.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,h,c){let u=h.array,f=h.updateRanges;if(i.bindBuffer(c,l),f.length===0)i.bufferSubData(c,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let g=f[d],p=f[m];p.start<=g.start+g.count+1?g.count=Math.max(g.count,p.start+p.count-g.start):(++d,f[d]=p)}f.length=d+1;for(let m=0,g=f.length;m<g;m++){let p=f[m];i.bufferSubData(c,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(i.deleteBuffer(h.buffer),e.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:r,remove:a,update:o}}var lm=`#ifdef USE_ALPHAHASH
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
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Om="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xm=`#ifdef USE_FOG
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
}`,Km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#endif`,eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tg=`varying vec3 vViewPosition;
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
}`,ag=`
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ng=`#ifdef USE_IRIDESCENCEMAP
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
#endif`,Bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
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
#endif`,Vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xg=`float getShadowMask() {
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
#endif`,Kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,a1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o1=`varying vec2 vUv;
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
}`,D1=`#define TOON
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
}`,N1=`#define TOON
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
}`,B1=`uniform vec3 color;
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
}`,z1=`uniform float rotation;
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
}`,ct={alphahash_fragment:lm,alphahash_pars_fragment:cm,alphamap_fragment:hm,alphamap_pars_fragment:um,alphatest_fragment:fm,alphatest_pars_fragment:dm,aomap_fragment:pm,aomap_pars_fragment:mm,batching_pars_vertex:gm,batching_vertex:xm,begin_vertex:vm,beginnormal_vertex:_m,bsdfs:ym,iridescence_fragment:Mm,bumpmap_pars_fragment:Sm,clipping_planes_fragment:bm,clipping_planes_pars_fragment:wm,clipping_planes_pars_vertex:Em,clipping_planes_vertex:Tm,color_fragment:Am,color_pars_fragment:Rm,color_pars_vertex:Cm,color_vertex:Pm,common:Im,defaultnormal_vertex:Lm,displacementmap_pars_vertex:Dm,displacementmap_vertex:Nm,emissivemap_fragment:Um,emissivemap_pars_fragment:Fm,colorspace_fragment:Om,colorspace_pars_fragment:Bm,envmap_fragment:zm,envmap_common_pars_fragment:km,envmap_pars_fragment:Hm,envmap_pars_vertex:Vm,envmap_physical_pars_fragment:Qm,envmap_vertex:Gm,fog_vertex:Wm,fog_pars_vertex:qm,fog_fragment:Xm,fog_pars_fragment:Ym,gradientmap_pars_fragment:Zm,lightmap_pars_fragment:Km,lights_lambert_fragment:$m,lights_lambert_pars_fragment:Jm,lights_pars_begin:jm,lights_toon_fragment:eg,lights_toon_pars_fragment:tg,lights_phong_fragment:ng,lights_phong_pars_fragment:ig,lights_physical_fragment:sg,lights_physical_pars_fragment:rg,lights_fragment_begin:ag,lights_fragment_maps:og,lights_fragment_end:lg,lightprobes_pars_fragment:cg,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:dg,map_fragment:pg,map_pars_fragment:mg,map_particle_fragment:gg,map_particle_pars_fragment:xg,metalnessmap_fragment:vg,metalnessmap_pars_fragment:_g,morphinstance_vertex:yg,morphcolor_vertex:Mg,morphnormal_vertex:Sg,morphtarget_pars_vertex:bg,morphtarget_vertex:wg,normal_fragment_begin:Eg,normal_fragment_maps:Tg,normal_pars_fragment:Ag,normal_pars_vertex:Rg,normal_vertex:Cg,normalmap_pars_fragment:Pg,clearcoat_normal_fragment_begin:Ig,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Dg,iridescence_pars_fragment:Ng,opaque_fragment:Ug,packing:Fg,premultiplied_alpha_fragment:Og,project_vertex:Bg,dithering_fragment:zg,dithering_pars_fragment:kg,roughnessmap_fragment:Hg,roughnessmap_pars_fragment:Vg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:Wg,shadowmap_vertex:qg,shadowmask_pars_fragment:Xg,skinbase_vertex:Yg,skinning_pars_vertex:Zg,skinning_vertex:Kg,skinnormal_vertex:$g,specularmap_fragment:Jg,specularmap_pars_fragment:jg,tonemapping_fragment:Qg,tonemapping_pars_fragment:e1,transmission_fragment:t1,transmission_pars_fragment:n1,uv_pars_fragment:i1,uv_pars_vertex:s1,uv_vertex:r1,worldpos_vertex:a1,background_vert:o1,background_frag:l1,backgroundCube_vert:c1,backgroundCube_frag:h1,cube_vert:u1,cube_frag:f1,depth_vert:d1,depth_frag:p1,distance_vert:m1,distance_frag:g1,equirect_vert:x1,equirect_frag:v1,linedashed_vert:_1,linedashed_frag:y1,meshbasic_vert:M1,meshbasic_frag:S1,meshlambert_vert:b1,meshlambert_frag:w1,meshmatcap_vert:E1,meshmatcap_frag:T1,meshnormal_vert:A1,meshnormal_frag:R1,meshphong_vert:C1,meshphong_frag:P1,meshphysical_vert:I1,meshphysical_frag:L1,meshtoon_vert:D1,meshtoon_frag:N1,points_vert:U1,points_frag:F1,shadow_vert:O1,shadow_frag:B1,sprite_vert:z1,sprite_frag:k1},Aa=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ji(5,5,5),r=new Ot({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Li});r.uniforms.tEquirect.value=t;let a=new lt(s,r),o=t.minFilter;return t.minFilter===Fi&&(t.minFilter=Pn),new mr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},$l=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new mr(1,10,null),this._boxMesh=new lt(new Ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ui||e.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=vf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Jl(i,e,t){return new Aa(i,{minFilter:Fi,generateMipmaps:e,type:Ln,colorSpace:_s,depthBuffer:t})}function yr(i,e,t){return new Ot({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:en,blending:Li,depthTest:!1,depthWrite:!1})}function xf(i){return yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vf(i){return yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var H1=256,_f=256,V1=512,ou=class{constructor(e){this._cubeMapGenerator=new $l(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Yl(6/r),16),H1),o=Math.min(2*a,_f),l=2/o,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Jl(a,!1,!1),n.texture.minFilter=Pn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=G1());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(c*c),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ui||e.mapping===ts?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Yl(s),_f),V1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function G1(){return yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pe={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},yi={basic:{uniforms:En([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:En([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:En([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:En([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:En([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new ke(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:En([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:En([Pe.points,Pe.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:En([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:En([Pe.common,Pe.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:En([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:En([Pe.sprite,Pe.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:En([Pe.common,Pe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:En([Pe.lights,Pe.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};yi.physical={uniforms:En([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Zl={r:0,b:0,g:0},W1=new Ge,zf=new tt;zf.set(-1,0,0,0,1,0,0,0,1);function q1(i,e,t,n,s,r){let a=new ke(0),o=s===!0?0:1,l,h,c=null,u=0,f=null,d=new WeakMap,m=null;function g(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let v=b.mapping;(v===Ui||v===ts||v===xa||v===va)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(E):b=e.get(b)}return b}function p(E){let b=E.background,v=d.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(E,v));let _=E.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==_){let A=b.image;if(!(A&&(b.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;m===null&&(m=new ou(i)),v.renderTarget=m.fromTexture(b,_,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=_}return v.renderTarget.texture}function x(E){let b=!1,v=g(E);v===null?S(a,o):v&&v.isColor&&(S(v,1),b=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(E,b){let v=g(b);v&&v.isCubeTexture?(h===void 0&&(h=new lt(new Ji(1,1,1),new Ot({name:"BackgroundCubeMaterial",uniforms:Ds(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(W1.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(zf),h.material.toneMapped=xt.getTransfer(v.colorSpace)!==bt,(c!==v||u!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,c=v,u=v.version,f=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new lt(new Xn(2,2),new Ot({name:"BackgroundMaterial",uniforms:Ds(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=xt.getTransfer(v.colorSpace)!==bt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(c!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,c=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,b){E.getRGB(Zl,tu(i)),t.buffers.color.setClear(Zl.r,Zl.g,Zl.b,b,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),o=b,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,S(a,o)},render:x,addToRenderList:M,dispose:y}}function X1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(I,U,F,k,C){let O=!1,N=u(I,k,F,U);r!==N&&(r=N,h(r.object)),O=d(I,k,F,C),O&&m(I,k,F,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,y(I,U,F,k),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function l(){return i.createVertexArray()}function h(I){return i.bindVertexArray(I)}function c(I){return i.deleteVertexArray(I)}function u(I,U,F,k){let C=k.wireframe===!0,O=n[U.id];O===void 0&&(O={},n[U.id]=O);let N=I.isInstancedMesh===!0?I.id:0,W=O[N];W===void 0&&(W={},O[N]=W);let G=W[F.id];G===void 0&&(G={},W[F.id]=G);let q=G[C];return q===void 0&&(q=f(l()),G[C]=q),q}function f(I){let U=[],F=[],k=[];for(let C=0;C<t;C++)U[C]=0,F[C]=0,k[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:F,attributeDivisors:k,object:I,attributes:{},index:null}}function d(I,U,F,k){let C=r.attributes,O=U.attributes,N=0,W=F.getAttributes();for(let G in W)if(W[G].location>=0){let Q=C[G],se=O[G];if(se===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(se=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(se=I.instanceColor)),Q===void 0||Q.attribute!==se||se&&Q.data!==se.data)return!0;N++}return r.attributesNum!==N||r.index!==k}function m(I,U,F,k){let C={},O=U.attributes,N=0,W=F.getAttributes();for(let G in W)if(W[G].location>=0){let Q=O[G];Q===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor));let se={};se.attribute=Q,Q&&Q.data&&(se.data=Q.data),C[G]=se,N++}r.attributes=C,r.attributesNum=N,r.index=k}function g(){let I=r.newAttributes;for(let U=0,F=I.length;U<F;U++)I[U]=0}function p(I){x(I,0)}function x(I,U){let F=r.newAttributes,k=r.enabledAttributes,C=r.attributeDivisors;F[I]=1,k[I]===0&&(i.enableVertexAttribArray(I),k[I]=1),C[I]!==U&&(i.vertexAttribDivisor(I,U),C[I]=U)}function M(){let I=r.newAttributes,U=r.enabledAttributes;for(let F=0,k=U.length;F<k;F++)U[F]!==I[F]&&(i.disableVertexAttribArray(F),U[F]=0)}function S(I,U,F,k,C,O,N){N===!0?i.vertexAttribIPointer(I,U,F,C,O):i.vertexAttribPointer(I,U,F,k,C,O)}function y(I,U,F,k){g();let C=k.attributes,O=F.getAttributes(),N=U.defaultAttributeValues;for(let W in O){let G=O[W];if(G.location>=0){let q=C[W];if(q===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){let Q=q.normalized,se=q.itemSize,me=e.get(q);if(me===void 0)continue;let $=me.buffer,le=me.type,xe=me.bytesPerElement,P=le===i.INT||le===i.UNSIGNED_INT||q.gpuType===hl;if(q.isInterleavedBufferAttribute){let z=q.data,Z=z.isInterleavedBuffer===!0?z.stride:z.itemSize,de=q.offset;if(z.isInstancedInterleavedBuffer||z.isInstancedBufferAttribute){for(let oe=0;oe<G.locationSize;oe++)x(G.location+oe,z.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let oe=0;oe<G.locationSize;oe++)p(G.location+oe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let oe=0;oe<G.locationSize;oe++)S(G.location+oe,se/G.locationSize,le,Q,Z*xe,(de+se/G.locationSize*oe)*xe,P)}else{if(q.isInstancedBufferAttribute){for(let z=0;z<G.locationSize;z++)x(G.location+z,q.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let z=0;z<G.locationSize;z++)p(G.location+z);i.bindBuffer(i.ARRAY_BUFFER,$);for(let z=0;z<G.locationSize;z++)S(G.location+z,se/G.locationSize,le,Q,se*xe,se/G.locationSize*z*xe,P)}}else if(N!==void 0){let Q=N[W];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(G.location,Q);break;case 3:i.vertexAttrib3fv(G.location,Q);break;case 4:i.vertexAttrib4fv(G.location,Q);break;default:i.vertexAttrib1fv(G.location,Q)}}}}M()}function E(){A();for(let I in n){let U=n[I];for(let F in U){let k=U[F];for(let C in k){let O=k[C];for(let N in O)c(O[N].object),delete O[N];delete k[C]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let F in U){let k=U[F];for(let C in k){let O=k[C];for(let N in O)c(O[N].object),delete O[N];delete k[C]}}delete n[I.id]}function v(I){for(let U in n){let F=n[U];for(let k in F){let C=F[k];if(C[I.id]===void 0)continue;let O=C[I.id];for(let N in O)c(O[N].object),delete O[N];delete C[I.id]}}}function _(I){for(let U in n){let F=n[U],k=I.isInstancedMesh===!0?I.id:0,C=F[k];if(C!==void 0){for(let O in C){let N=C[O];for(let W in N)c(N[W].object),delete N[W];delete C[O]}delete F[k],Object.keys(F).length===0&&delete n[U]}}}function A(){R(),a=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:p,disableUnusedAttributes:M}}function Y1(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,c){c!==0&&(i.drawArraysInstanced(n,l,h,c),t.update(h,n,c))}function o(l,h,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let f=0;for(let d=0;d<c;d++)f+=h[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Z1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Zn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let _=v===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==zn&&v!==wn&&!_&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",c=l(h);c!==h&&(qe("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:y,maxSamples:E,samples:b}}function K1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Fn,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=c(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,x=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?c(null):h();else{let M=r?0:n,S=M*4,y=x.clippingState||null;l.value=y,y=c(m,f,S,d);for(let E=0;E!==S;++E)y[E]=t[E];x.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,f,d,m){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=l.value,m!==!0||p===null){let x=d+g*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<x)&&(p=new Float32Array(x));for(let S=0,y=d;S!==g;++S,y+=4)a.copy(u[S]).applyMatrix4(M,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}var yf=256,$1=3,J1=20,kf=256,Hf=16,j1=3,Q1=new D,ex=new ke,jl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $l(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Q1}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(ex));let p=new mr(n,s,c);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=g,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yf,Yl(e))}_fromTexture(e,t){e.mapping===Ui||e.mapping===ts?this._setSize(e.image.length===0?yf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Jl(e,!1,!1),n=Math.log2(e)-$1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tx(),this._integrationMaterial=nx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Hf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-j1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(kf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ix());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function tx(){return yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kf}u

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
	`)}function nx(){return yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hf}},`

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
	`)}function ix(){return yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${J1}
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
	`)}function sx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===xa||d===va)if(e.has(f)){let m=e.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let g=new Aa(m.height);return g.fromEquirectangularTexture(i,f),e.set(f,g),f.addEventListener("dispose",h),o(g.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===xa||d===va,g=d===Ui||d===ts;if(m||g){let p=t.get(f),x=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new jl(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let M=f.image;return m&&M&&M.height>0||g&&M&&l(M)?(n===null&&(n=new jl(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",c),p.texture):null}}}return f}function o(f,d){return d===xa?f.mapping=Ui:d===va&&(f.mapping=ts),f}function l(f){let d=0,m=6;for(let g=0;g<m;g++)f[g]!==void 0&&d++;return d===m}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function rx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ui("WebGLRenderer: "+n+" extension not supported."),s}}}function ax(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let g=r.get(m);g&&(e.remove(g),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function h(m,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function c(m){let g=m.attributes;for(let p in g)e.update(g[p],i.ARRAY_BUFFER)}function u(m){let g=m.index,p=m.attributes.position,x=0;if(p===void 0)return;let M=g!==null?g.count:p.count-1,S=p.count>=65535?cr:$i,y=new S(Math.ceil(M/3)*6,1),E=y.array;if(g!==null){let v=g.array;x=g.version;for(let _=0,A=0;_<M;_+=3){let R=v[_+0],I=v[_+1],U=v[_+2];E[A++]=R,E[A++]=I,E[A++]=I,E[A++]=U,E[A++]=U,E[A++]=R}}else{x=p.version;for(let v=0,_=0;v<M;v+=3){let A=v+0,R=v+1,I=v+2;E[_++]=A,E[_++]=R,E[_++]=R,E[_++]=I,E[_++]=I,E[_++]=A}}y.version=x;let b=r.get(m);b&&e.remove(b),r.set(m,y)}function f(m){let g=r.get(m);if(g){let p=m.index;p!==null&&g.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let g=s[m].deref();g!==void 0&&l(g)}}return{get:h,update:c,getWireframeAttribute:f,dispose:d}}function ox(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function h(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function c(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let g=0;for(let p=0;p<d;p++)g+=f[p];t.update(g,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function lx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cx(i,e,t){let n=new WeakMap,s=new it;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,f=n.get(o);if(f===void 0||f.count!==u){let A=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),g===!0&&(S=3);let y=o.attributes.position.count*S,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*E*4*u),v=new Yr(b,y,E,u);v.type=wn,v.needsUpdate=!0;let _=S*4;for(let R=0;R<u;R++){let I=p[R],U=x[R],F=M[R],k=y*E*4*R;for(let C=0;C<I.count;C++){let O=C*_;d===!0&&(s.fromBufferAttribute(I,C),b[k+O+0]=s.x,b[k+O+1]=s.y,b[k+O+2]=s.z,b[k+O+3]=0),m===!0&&(s.fromBufferAttribute(U,C),b[k+O+4]=s.x,b[k+O+5]=s.y,b[k+O+6]=s.z,b[k+O+7]=0),g===!0&&(s.fromBufferAttribute(F,C),b[k+O+8]=s.x,b[k+O+9]=s.y,b[k+O+10]=s.z,b[k+O+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new ce(y,E)},n.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let g=0;g<h.length;g++)d+=h[g];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function hx(i,e,t,n,s){let r=new WeakMap;function a(h){let c=s.render.frame,u=h.geometry,f=e.get(h,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:o}}var ux={[Lh]:"LINEAR_TONE_MAPPING",[Dh]:"REINHARD_TONE_MAPPING",[Nh]:"CINEON_TONE_MAPPING",[Uh]:"ACES_FILMIC_TONE_MAPPING",[Oh]:"AGX_TONE_MAPPING",[Bh]:"NEUTRAL_TONE_MAPPING",[Fh]:"CUSTOM_TONE_MAPPING"};function fx(i,e,t,n,s,r){let a=new mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new At;c.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let u=new Yo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new lt(c,u),d=new pr(-1,1,1,-1,0,1),m=null,g=null,p=!1,x,M=null,S=[],y=!1,E=performance.now();this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),l!==null&&l.setSize(b,v);for(let _=0;_<S.length;_++){let A=S[_];A.setSize&&A.setSize(b,v)}},this.setEffects=function(b){S=b,y=S.length>0&&S[0].isRenderPass===!0;let v=a.width,_=a.height;S.length>0&&o===null&&(o=new mn(v,_,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new mn(v,_,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&S.some(R=>R.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&h===null&&(h=new ai(v,_),r===!0&&(h.format=vi,h.type=Is)),a.dispose(),a.depthTexture=A?h:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let R=0;R<S.length;R++){let I=S[R];I.setSize&&I.setSize(v,_),A&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(h)}},this.begin=function(b,v){if(p||b.toneMapping===Yn&&S.length===0)return!1;if(M=v,v!==null){let _=v.width,A=v.height;(a.width!==_||a.height!==A)&&this.setSize(_,A)}return y===!1&&b.setRenderTarget(a),x=b.toneMapping,b.toneMapping=Yn,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=x,p=!0;let v=performance.now(),_=(v-E)/1e3;E=v;let A=a,R=o;for(let I=0;I<S.length;I++){let U=S[I];U.enabled!==!1&&(U.render(b,R,A,_),U.needsSwap!==!1&&(A=R,R=R===o?l:o))}if(m!==b.outputColorSpace||g!==b.toneMapping){m=b.outputColorSpace,g=b.toneMapping,u.defines={},xt.getTransfer(m)===bt&&(u.defines.SRGB_TRANSFER="");let I=ux[g];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,b.setRenderTarget(M),b.render(f,d),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),u.dispose()}}var Vf=new In,Gf=new ai(1,1),Wf=new ea(1),qf=new Yr,Xf=new Oo,Yf=new Qr,Mf=[],Sf=[],bf=new Float32Array(16),wf=new Float32Array(9),Ef=new Float32Array(4);function Mr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Mf[s];if(r===void 0&&(r=new Float32Array(s),Mf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ec(i,e){let t=Sf[e];t===void 0&&(t=new Int32Array(e),Sf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Ef.set(n),i.uniformMatrix2fv(this.addr,!1,Ef),sn(t,n)}}function vx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;wf.set(n),i.uniformMatrix3fv(this.addr,!1,wf),sn(t,n)}}function _x(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;bf.set(n),i.uniformMatrix4fv(this.addr,!1,bf),sn(t,n)}}function yx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function wx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function tc(i){return i.version===0&&(i.compareFunction=$h,i.needsUpdate=!0),i}function Rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=tc(Gf):r=Vf,t.setTexture2D(e||r,s)}function Cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Xf,s)}function Px(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=tc(Wf):r=Yf,t.setTextureCube(e||r,s)}function Ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||qf,s)}function Lx(i){switch(i){case 5126:return dx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return vx;case 35676:return _x;case 5124:case 35670:return yx;case 35667:case 35671:return Mx;case 35668:case 35672:return Sx;case 35669:case 35673:return bx;case 5125:return wx;case 36294:return Ex;case 36295:return Tx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Ix}}function Dx(i,e){i.uniform1fv(this.addr,e)}function Nx(i,e){let t=Mr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ux(i,e){let t=Mr(e,this.size,3);i.uniform3fv(this.addr,t)}function Fx(i,e){let t=Mr(e,this.size,4);i.uniform4fv(this.addr,t)}function Ox(i,e){let t=Mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bx(i,e){let t=Mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zx(i,e){let t=Mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kx(i,e){i.uniform1iv(this.addr,e)}function Hx(i,e){i.uniform2iv(this.addr,e)}function Vx(i,e){i.uniform3iv(this.addr,e)}function Gx(i,e){i.uniform4iv(this.addr,e)}function Wx(i,e){i.uniform1uiv(this.addr,e)}function qx(i,e){i.uniform2uiv(this.addr,e)}function Xx(i,e){i.uniform3uiv(this.addr,e)}function Yx(i,e){i.uniform4uiv(this.addr,e)}function Zx(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=tc(Gf):a=Vf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Kx(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Xf,r[a])}function $x(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=tc(Wf):a=Yf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Jx(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||qf,r[a])}function jx(i){switch(i){case 5126:return Dx;case 35664:return Nx;case 35665:return Ux;case 35666:return Fx;case 35674:return Ox;case 35675:return Bx;case 35676:return zx;case 5124:case 35670:return kx;case 35667:case 35671:return Hx;case 35668:case 35672:return Vx;case 35669:case 35673:return Gx;case 5125:return Wx;case 36294:return qx;case 36295:return Xx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Jx}}var lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lx(t.type)}},cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jx(t.type)}},hu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ru=/(\w+)(\])?(\[|\.)?/g;function Tf(i,e){i.seq.push(e),i.map[e.id]=e}function Qx(i,e,t){let n=i.name,s=n.length;for(ru.lastIndex=0;;){let r=ru.exec(n),a=ru.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Tf(t,h===void 0?new lu(o,i,e):new cu(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new hu(o),Tf(t,u)),t=u}}}var _r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Qx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Af(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ev=37297,tv=0;function nv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Rf=new tt;function iv(i){xt._getMatrix(Rf,xt.workingColorSpace,i);let e=`mat3( ${Rf.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case Wr:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Cf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+nv(i.getShaderSource(e),o)}else return r}function sv(i,e){let t=iv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rv={[Lh]:"Linear",[Dh]:"Reinhard",[Nh]:"Cineon",[Uh]:"ACESFilmic",[Oh]:"AgX",[Bh]:"Neutral",[Fh]:"Custom"};function av(i,e){let t=rv[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kl=new D;function ov(){xt.getLuminanceCoefficients(Kl);let i=Kl.x.toFixed(4),e=Kl.y.toFixed(4),t=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function cv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ta(i){return i!==""}function Pf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function If(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function uu(i){return i.replace(uv,fv)}function fv(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return uu(t)}var dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lf(i){return i.replace(dv,pv)}function pv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Df(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var mv={[ma]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function gv(i){return mv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xv={[ts]:"ENVMAP_MODE_REFRACTION"};function vv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _v={[Ih]:"ENVMAP_BLENDING_MULTIPLY",[q0]:"ENVMAP_BLENDING_MIX",[X0]:"ENVMAP_BLENDING_ADD"};function yv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_v[i.combine]||"ENVMAP_BLENDING_NONE"}function Mv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=gv(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=vv(t),u=yv(t),f=lv(t),d=cv(r),m=s.createProgram(),g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ta).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ta).join(`
`),p.length>0&&(p+=`
`)):(g=[Df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),p=[Df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?ct.tonemapping_pars_fragment:"",t.toneMapping!==Yn?av("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,sv("linearToOutputTexel",t.outputColorSpace),ov(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),a=uu(a),a=Pf(a,t),a=If(a,t),o=uu(o),o=Pf(o,t),o=If(o,t),a=Lf(a),o=Lf(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=x+g+a,S=x+p+o,y=Af(s,s.VERTEX_SHADER,M),E=Af(s,s.FRAGMENT_SHADER,S);s.attachShader(m,y),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(y)||"",F=s.getShaderInfoLog(E)||"",k=I.trim(),C=U.trim(),O=F.trim(),N=!0,W=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,E);else{let G=Cf(s,y,"vertex"),q=Cf(s,E,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+G+`
`+q)}else k!==""?qe("WebGLProgram: Program Info Log:",k):(C===""||O==="")&&(W=!1);W&&(R.diagnostics={runnable:N,programLog:k,vertexShader:{log:C,prefix:g},fragmentShader:{log:O,prefix:p}})}s.deleteShader(y),s.deleteShader(E),v=new _r(s,m),_=hv(s,m)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(m,ev)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=E,this}var Sv=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new du(e),t.set(e,n)),n}},du=class{constructor(e){this.id=Sv++,this.code=e,this.usedTimes=0}};function bv(i){return i===ns||i===ba||i===wa}function wv(i,e,t,n,s,r){let a=new Zr,o=new fu,l=new Set,h=[],c=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,_,A,R,I,U){let F=R.fog,k=I.geometry,C=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,N=e.get(v.envMap||C,O),W=f[v.type],G=n.precision;v.precision!==null&&(G=n.getMaxPrecision(v.precision),G!==v.precision&&qe("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Q=q!==void 0?q.length:0,se=0;k.morphAttributes.position!==void 0&&(se=1),k.morphAttributes.normal!==void 0&&(se=2),k.morphAttributes.color!==void 0&&(se=3);let me,$,le,xe;if(W){let Ce=yi[W];me=Ce.vertexShader,$=Ce.fragmentShader}else{me=v.vertexShader,$=v.fragmentShader;let Ce=o.getVertexShaderStage(v),ot=o.getFragmentShaderStage(v);o.update(v,Ce,ot),le=Ce.id,xe=ot.id}let P=i.getRenderTarget(),z=i.state.buffers.depth.getReversed(),Z=I.isInstancedMesh===!0,de=I.isBatchedMesh===!0,oe=!!v.map,_e=!!v.matcap,De=!!N,J=De&&N.isPMREMTexture===!0,ae=!!v.aoMap,re=!!v.lightMap,ye=!!v.bumpMap&&v.wireframe===!1,pe=!!v.normalMap,Ne=!!v.displacementMap,ve=!!v.emissiveMap,Ve=!!v.metalnessMap,Je=!!v.roughnessMap,at=v.anisotropy>0,V=v.clearcoat>0,Kt=v.diffuseRoughness>0,dt=v.dispersion>0,Rt=v.retroreflectivity>0,Me=v.iridescence>0,Wt=v.sheen>0,Xe=v.transmission>0,Qe=at&&!!v.anisotropyMap,L=V&&!!v.clearcoatMap,w=V&&!!v.clearcoatNormalMap,X=V&&!!v.clearcoatRoughnessMap,he=Kt&&!!v.diffuseRoughnessMap,ie=Me&&!!v.iridescenceMap,Se=Me&&!!v.iridescenceThicknessMap,we=Wt&&!!v.sheenColorMap,te=Wt&&!!v.sheenRoughnessMap,ne=!!v.specularMap,be=!!v.specularColorMap,Fe=!!v.specularIntensityMap,B=Xe&&!!v.transmissionMap,ee=Xe&&!!v.thicknessMap,ue=!!v.gradientMap,ge=!!v.alphaMap,Ae=v.alphaTest>0,Re=!!v.alphaHash,$e=!!v.extensions,fe=Yn;v.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(fe=i.toneMapping);let st=J?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,He={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:me,fragmentShader:$,defines:v.defines,customVertexShaderID:le,customFragmentShaderID:xe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:de,batchingColor:de&&I._colorsTexture!==null,instancing:Z,instancingColor:Z&&I.instanceColor!==null,instancingMorph:Z&&I.morphTexture!==null,outputColorSpace:P===null?i.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:oe,matcap:_e,envMap:De,envMapMode:De&&N.mapping,envMapPMREM:J,envMapMaxLod:J?st.length-1:null,envMapSize:J?st[0].width:null,aoMap:ae,lightMap:re,bumpMap:ye,normalMap:pe,displacementMap:Ne,emissiveMap:ve,normalMapObjectSpace:pe&&v.normalMapType===$0,normalMapTangentSpace:pe&&v.normalMapType===Yh,packedNormalMap:pe&&v.normalMapType===Yh&&bv(v.normalMap.format),metalnessMap:Ve,roughnessMap:Je,anisotropy:at,anisotropyMap:Qe,clearcoat:V,clearcoatMap:L,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:Kt,diffuseRoughnessMap:he,dispersion:dt,retroreflection:Rt,iridescence:Me,iridescenceMap:ie,iridescenceThicknessMap:Se,sheen:Wt,sheenColorMap:we,sheenRoughnessMap:te,specularMap:ne,specularColorMap:be,specularIntensityMap:Fe,transmission:Xe,transmissionMap:B,thicknessMap:ee,gradientMap:ue,opaque:v.transparent===!1&&v.blending===xr&&v.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ae,alphaHash:Re,combine:v.combine,mapUv:oe&&d(v.map.channel),aoMapUv:ae&&d(v.aoMap.channel),lightMapUv:re&&d(v.lightMap.channel),bumpMapUv:ye&&d(v.bumpMap.channel),normalMapUv:pe&&d(v.normalMap.channel),displacementMapUv:Ne&&d(v.displacementMap.channel),emissiveMapUv:ve&&d(v.emissiveMap.channel),metalnessMapUv:Ve&&d(v.metalnessMap.channel),roughnessMapUv:Je&&d(v.roughnessMap.channel),anisotropyMapUv:Qe&&d(v.anisotropyMap.channel),clearcoatMapUv:L&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:we&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:te&&d(v.sheenRoughnessMap.channel),specularMapUv:ne&&d(v.specularMap.channel),specularColorMapUv:be&&d(v.specularColorMap.channel),specularIntensityMapUv:Fe&&d(v.specularIntensityMap.channel),transmissionMapUv:B&&d(v.transmissionMap.channel),thicknessMapUv:ee&&d(v.thicknessMap.channel),alphaMapUv:ge&&d(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(pe||at),vertexNormals:!!k.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(oe||ge),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||k.attributes.normal===void 0&&pe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:z,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:se,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:oe&&v.map.isVideoTexture===!0&&xt.getTransfer(v.map.colorSpace)===bt,decodeVideoTextureEmissive:ve&&v.emissiveMap.isVideoTexture===!0&&xt.getTransfer(v.emissiveMap.colorSpace)===bt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===tn,flipSided:v.side===en,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$e&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&v.extensions.multiDraw===!0||de)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function g(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)_.push(A),_.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(p(_,v),x(_,v)),_.push(v.customProgramCacheKey),_.join()}function p(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function x(v,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){let _=f[v.type],A;if(_){let R=yi[_];A=pf.clone(R.uniforms)}else A=v.uniforms;return A}function S(v,_){let A=c.get(_);return A!==void 0?++A.usedTimes:(A=new Mv(i,_,v,s),h.push(A),c.set(_,A)),A}function y(v){if(--v.usedTimes===0){let _=h.indexOf(v);h[_]=h[h.length-1],h.pop(),c.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:M,acquireProgram:S,releaseProgram:y,releaseShaderCache:E,programs:h,dispose:b}}function Ev(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Tv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Nf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Uf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,g,p,x){let M=i[e];return M===void 0?(M={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:g,renderOrder:f.renderOrder,z:p,group:x},i[e]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=m,M.materialVariant=a(f),M.groupOrder=g,M.renderOrder=f.renderOrder,M.z=p,M.group=x),e++,M}function l(f,d,m,g,p,x,M){M.reversedDepth===!0&&(p=-p);let S=o(f,d,m,g,p,x);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):t.push(S)}function h(f,d,m,g,p,x){let M=o(f,d,m,g,p,x);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function c(f,d){t.length>1&&t.sort(f||Tv),n.length>1&&n.sort(d||Nf),s.length>1&&s.sort(d||Nf)}function u(){for(let f=e,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:u,sort:c}}function Av(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Uf,i.set(n,[a])):s>=r.length?(a=new Uf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new ke};break;case"SpotLight":t={position:new D,direction:new D,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Cv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Pv=0;function Iv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Lv(i){let e=new Rv,t=Cv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Ge,a=new Ge;function o(h){let c=0,u=0,f=0,d=0,m=0,g=0,p=0,x=0,M=0,S=0,y=0,E=0,b=0,v=0,_=0,A=0;h.sort(Iv);for(let I=0,U=h.length;I<U;I++){let F=h[I],k=F.color,C=F.intensity,O=F.distance,N=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ns?N=F.shadow.map.texture:N=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)c+=k.r*C,u+=k.g*C,f+=k.b*C;else if(F.isSunLight){let W=e.get(F);if(W.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let G=F.shadow,q=t.get(F);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[m]=q,n.sunShadowMap[m]=N;let Q=G.getViewportCount();for(let se=0;se<Q;se++)n.sunShadowMatrix[g+se]=G.getMatrix(se),n.sunShadowCascade[g+se]=G._cascadeData[se];g+=Q,m++}n.sun[d]=W,d++}else if(F.isDirectionalLight){let W=e.get(F);if(W.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let G=F.shadow,q=t.get(F);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=F.shadow.matrix,E++}n.directional[p]=W,p++}else if(F.isSpotLight){let W=e.get(F);W.position.setFromMatrixPosition(F.matrixWorld),W.color.copy(k).multiplyScalar(C),W.distance=O,W.coneCos=Math.cos(F.angle),W.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),W.decay=F.decay,n.spot[M]=W;let G=F.shadow;if(F.map&&(n.spotLightMap[_]=F.map,_++,G.updateMatrices(F),F.castShadow&&A++),n.spotLightMatrix[M]=G.matrix,F.castShadow){let q=t.get(F);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.spotShadow[M]=q,n.spotShadowMap[M]=N,v++}M++}else if(F.isRectAreaLight){let W=e.get(F);W.color.copy(k).multiplyScalar(C),W.halfWidth.set(F.width*.5,0,0),W.halfHeight.set(0,F.height*.5,0),n.rectArea[S]=W,S++}else if(F.isPointLight){let W=e.get(F);if(W.color.copy(F.color).multiplyScalar(F.intensity),W.distance=F.distance,W.decay=F.decay,F.castShadow){let G=F.shadow,q=t.get(F);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,n.pointShadow[x]=q,n.pointShadowMap[x]=N,n.pointShadowMatrix[x]=F.shadow.matrix,b++}n.point[x]=W,x++}else if(F.isHemisphereLight){let W=e.get(F);W.skyColor.copy(F.color).multiplyScalar(C),W.groundColor.copy(F.groundColor).multiplyScalar(C),n.hemi[y]=W,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==x||R.spotLength!==M||R.rectAreaLength!==S||R.hemiLength!==y||R.numSunShadows!==m||R.numDirectionalShadows!==E||R.numPointShadows!==b||R.numSpotShadows!==v||R.numSpotMaps!==_)&&(n.sun.length=d,n.directional.length=p,n.spot.length=M,n.rectArea.length=S,n.point.length=x,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+_-A,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=A,R.sunLength=d,R.directionalLength=p,R.pointLength=x,R.spotLength=M,R.rectAreaLength=S,R.hemiLength=y,R.numSunShadows=m,R.numDirectionalShadows=E,R.numPointShadows=b,R.numSpotShadows=v,R.numSpotMaps=_,n.version=Pv++)}function l(h,c){let u=0,f=0,d=0,m=0,g=0,p=0,x=c.matrixWorldInverse;for(let M=0,S=h.length;M<S;M++){let y=h[M];if(y.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(x),u++}else if(y.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),f++}else if(y.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),m++}else if(y.isRectAreaLight){let E=n.rectArea[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(x),a.identity(),r.copy(y.matrixWorld),r.premultiply(x),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(x),d++}else if(y.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(x),p++}}}return{setup:o,setupView:l,state:n}}function Ff(i){let e=new Lv(i),t=[],n=[],s=[];function r(u){c.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function h(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function Dv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ff(i),e.set(s,[o])):r>=a.length?(o=new Ff(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Nv=`void main() {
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
}`,Fv=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Ov=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Of=new Ge,Ea=new D,au=new D;function Bv(i,e,t){let n=new bs,s=new ce,r=new ce,a=new it,o=new Zo,l=new Ko,h={},c=t.maxTextureSize,u={[xi]:en,[en]:xi,[tn]:tn},f=new Ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Nv,fragmentShader:Uv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new At;m.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new lt(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ma;let x=this.type;this.render=function(b,v,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===C0&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ma);let A=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Li),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let F=x!==this.type;F&&v.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(C=>C.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,C=b.length;k<C;k++){let O=b[k],N=O.shadow;if(N===void 0){qe("WebGLShadowMap:",O,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let W=N.getFrameExtents();s.multiply(W),r.copy(N.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/W.x),s.x=r.x*W.x,N.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/W.y),s.y=r.y*W.y,N.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=G,N.map===null||F===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===gr){if(O.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new mn(s.x,s.y,{format:ns,type:Ln,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),N.map.texture.name=O.name+".shadowMap",N.map.depthTexture=new ai(s.x,s.y,wn),N.map.depthTexture.name=O.name+".shadowMapDepth",N.map.depthTexture.format=di,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=zt,N.map.depthTexture.magFilter=zt}else O.isPointLight?(N.map=new Aa(s.x),N.map.depthTexture=new ea(s.x,kn)):(N.map=new mn(s.x,s.y),N.map.depthTexture=new ai(s.x,s.y,kn)),N.map.depthTexture.name=O.name+".shadowMap",N.map.depthTexture.format=di,this.type===ma?(N.map.depthTexture.compareFunction=G?Kh:Zh,N.map.depthTexture.minFilter=Pn,N.map.depthTexture.magFilter=Pn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=zt,N.map.depthTexture.magFilter=zt);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let q=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();O.isPointLight!==!0&&N.updateMatrices(O,_);let Q=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:_.layers;for(let se=0;se<q;se++){let me=N.getCamera(se);if(O.isPointLight){let $=N.camera,le=N.matrix,xe=O.distance||$.far;xe!==$.far&&($.far=xe,$.updateProjectionMatrix()),Ea.setFromMatrixPosition(O.matrixWorld),$.position.copy(Ea),au.copy($.position),au.add(Fv[se]),$.up.copy(Ov[se]),$.lookAt(au),$.updateMatrixWorld(),le.makeTranslation(-Ea.x,-Ea.y,-Ea.z),Of.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Of,$.coordinateSystem,$.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,se),i.clear();else{se===0&&(i.setRenderTarget(N.map),i.clear());let $=N.getViewport(se);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),U.viewport(a)}n=N.getFrustum(se),y(v,_,me,O,Q,this.type)}N.isPointLightShadow!==!0&&this.type===gr&&M(N,_),N.needsUpdate=!1}x=this.type,p.needsUpdate=!1,i.setRenderTarget(A,R,I)};function M(b,v){let _=e.update(g);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new mn(s.x,s.y,{format:ns,type:Ln}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,_,f,g,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,_,d,g,null)}function S(b,v,_,A){let R=null,I=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)R=I;else if(R=_.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let U=R.uuid,F=v.uuid,k=h[U];k===void 0&&(k={},h[U]=k);let C=k[F];C===void 0&&(C=R.clone(),k[F]=C,v.addEventListener("dispose",E)),R=C}if(R.visible=v.visible,R.wireframe=v.wireframe,A===gr?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=_}return R}function y(b,v,_,A,R,I){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===gr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);let k=e.update(b),C=b.material;if(Array.isArray(C)){let O=k.groups;for(let N=0,W=O.length;N<W;N++){let G=O[N],q=C[G.materialIndex];if(q&&q.visible){let Q=S(b,q,A,I);b.onBeforeShadow(i,b,v,_,k,Q,G),i.renderBufferDirect(_,null,k,Q,b,G),b.onAfterShadow(i,b,v,_,k,Q,G)}}}else if(C.visible){let O=S(b,C,A,I);b.onBeforeShadow(i,b,v,_,k,O,null),i.renderBufferDirect(_,null,k,O,b,null),b.onAfterShadow(i,b,v,_,k,O,null)}}let F=b.children;for(let k=0,C=F.length;k<C;k++)y(F[k],v,_,A,R,I)}function E(b){b.target.removeEventListener("dispose",E);for(let _ in h){let A=h[_],R=b.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function zv(i,e){function t(){let B=!1,ee=new it,ue=null,ge=new it(0,0,0,0);return{setMask:function(Ae){ue!==Ae&&!B&&(i.colorMask(Ae,Ae,Ae,Ae),ue=Ae)},setLocked:function(Ae){B=Ae},setClear:function(Ae,Re,$e,fe,st){st===!0&&(Ae*=fe,Re*=fe,$e*=fe),ee.set(Ae,Re,$e,fe),ge.equals(ee)===!1&&(i.clearColor(Ae,Re,$e,fe),ge.copy(ee))},reset:function(){B=!1,ue=null,ge.set(-1,0,0,0)}}}function n(){let B=!1,ee=!1,ue=null,ge=null,Ae=null;return{setReversed:function(Re){if(ee!==Re){let $e=e.get("EXT_clip_control");Re?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),ee=Re;let fe=Ae;Ae=null,this.setClear(fe)}},getReversed:function(){return ee},setTest:function(Re){Re?z(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(Re){ue!==Re&&!B&&(i.depthMask(Re),ue=Re)},setFunc:function(Re){if(ee&&(Re=lf[Re]),ge!==Re){switch(Re){case wo:i.depthFunc(i.NEVER);break;case Eo:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case rr:i.depthFunc(i.LEQUAL);break;case Ao:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Co:i.depthFunc(i.GREATER);break;case Po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Re}},setLocked:function(Re){B=Re},setClear:function(Re){Ae!==Re&&(Ae=Re,ee&&(Re=1-Re),i.clearDepth(Re))},reset:function(){B=!1,ue=null,ge=null,Ae=null,ee=!1}}}function s(){let B=!1,ee=null,ue=null,ge=null,Ae=null,Re=null,$e=null,fe=null,st=null;return{setTest:function(He){B||(He?z(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(He){ee!==He&&!B&&(i.stencilMask(He),ee=He)},setFunc:function(He,Ce,ot){(ue!==He||ge!==Ce||Ae!==ot)&&(i.stencilFunc(He,Ce,ot),ue=He,ge=Ce,Ae=ot)},setOp:function(He,Ce,ot){(Re!==He||$e!==Ce||fe!==ot)&&(i.stencilOp(He,Ce,ot),Re=He,$e=Ce,fe=ot)},setLocked:function(He){B=He},setClear:function(He){st!==He&&(i.clearStencil(He),st=He)},reset:function(){B=!1,ee=null,ue=null,ge=null,Ae=null,Re=null,$e=null,fe=null,st=null}}}let r=new t,a=new n,o=new s,l={},h=new WeakMap,c={},u={},f={},d=new WeakMap,m=[],g=null,p=!1,x=null,M=null,S=null,y=null,E=null,b=null,v=null,_=new ke(0,0,0),A=0,R=!1,I=null,U=null,F=null,k=null,C=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,W=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),N=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),N=W>=2);let q=null,Q={},se=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),$=new it().fromArray(se),le=new it().fromArray(me);function xe(B,ee,ue,ge){let Ae=new Uint8Array(4),Re=i.createTexture();i.bindTexture(B,Re),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<ue;$e++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(ee+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Re}let P={};P[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),P[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),P[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),z(i.DEPTH_TEST),a.setFunc(rr),pe(!1),Ne(Ah),z(i.CULL_FACE),re(Li);function z(B){c[B]!==!0&&(i.enable(B),c[B]=!0)}function Z(B){c[B]!==!1&&(i.disable(B),c[B]=!1)}function de(B,ee){return B===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===ee&&f[i.READ_FRAMEBUFFER]===ee?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ee),f[i.DRAW_FRAMEBUFFER]=ee,f[i.READ_FRAMEBUFFER]=ee,!0):f[B]===ee?!1:(i.bindFramebuffer(B,ee),f[B]=ee,!0)}function oe(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),f[B]||null}function _e(B,ee){let ue=m,ge=!1;if(B){ue=d.get(ee),ue===void 0&&(ue=[],d.set(ee,ue));let Ae=B.textures;if(ue.length!==Ae.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,$e=Ae.length;Re<$e;Re++)ue[Re]=i.COLOR_ATTACHMENT0+Re;ue.length=Ae.length,ge=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,ge=!0);ge&&i.drawBuffers(ue)}function De(B){return g!==B?(i.useProgram(B),g=B,!0):!1}let J={[Ps]:i.FUNC_ADD,[P0]:i.FUNC_SUBTRACT,[I0]:i.FUNC_REVERSE_SUBTRACT};J[L0]=i.MIN,J[D0]=i.MAX;let ae={[ll]:i.ZERO,[Di]:i.ONE,[N0]:i.SRC_COLOR,[ga]:i.SRC_ALPHA,[k0]:i.SRC_ALPHA_SATURATE,[B0]:i.DST_COLOR,[F0]:i.DST_ALPHA,[U0]:i.ONE_MINUS_SRC_COLOR,[Ni]:i.ONE_MINUS_SRC_ALPHA,[z0]:i.ONE_MINUS_DST_COLOR,[O0]:i.ONE_MINUS_DST_ALPHA,[H0]:i.CONSTANT_COLOR,[V0]:i.ONE_MINUS_CONSTANT_COLOR,[G0]:i.CONSTANT_ALPHA,[W0]:i.ONE_MINUS_CONSTANT_ALPHA};function re(B,ee,ue,ge,Ae,Re,$e,fe,st,He){if(B===Li){p===!0&&(Z(i.BLEND),p=!1);return}if(p===!1&&(z(i.BLEND),p=!0),B!==ol){if(B!==x||He!==R){if((M!==Ps||E!==Ps)&&(i.blendEquation(i.FUNC_ADD),M=Ps,E=Ps),He)switch(B){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rh:i.blendFunc(i.ONE,i.ONE);break;case Ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",B);break}else switch(B){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ch:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",B);break}S=null,y=null,b=null,v=null,_.set(0,0,0),A=0,x=B,R=He}return}Ae=Ae||ee,Re=Re||ue,$e=$e||ge,(ee!==M||Ae!==E)&&(i.blendEquationSeparate(J[ee],J[Ae]),M=ee,E=Ae),(ue!==S||ge!==y||Re!==b||$e!==v)&&(i.blendFuncSeparate(ae[ue],ae[ge],ae[Re],ae[$e]),S=ue,y=ge,b=Re,v=$e),(fe.equals(_)===!1||st!==A)&&(i.blendColor(fe.r,fe.g,fe.b,st),_.copy(fe),A=st),x=B,R=!1}function ye(B,ee){B.side===tn?Z(i.CULL_FACE):z(i.CULL_FACE);let ue=B.side===en;ee&&(ue=!ue),pe(ue),B.blending===xr&&B.transparent===!1?re(Li):re(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let ge=B.stencilWrite;o.setTest(ge),ge&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ve(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(B){I!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),I=B)}function Ne(B){B!==A0?(z(i.CULL_FACE),B!==U&&(B===Ah?i.cullFace(i.BACK):B===R0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),U=B}function ve(B){B!==F&&(N&&i.lineWidth(B),F=B)}function Ve(B,ee,ue){B?(z(i.POLYGON_OFFSET_FILL),(k!==ee||C!==ue)&&(k=ee,C=ue,a.getReversed()&&(ee=-ee,ue=-ue),i.polygonOffset(ee,ue))):Z(i.POLYGON_OFFSET_FILL)}function Je(B){B?z(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function at(B){B===void 0&&(B=i.TEXTURE0+O-1),q!==B&&(i.activeTexture(B),q=B)}function V(B,ee,ue){ue===void 0&&(q===null?ue=i.TEXTURE0+O-1:ue=q);let ge=Q[ue];ge===void 0&&(ge={type:void 0,texture:void 0},Q[ue]=ge),(ge.type!==B||ge.texture!==ee)&&(q!==ue&&(i.activeTexture(ue),q=ue),i.bindTexture(B,ee||P[B]),ge.type=B,ge.texture=ee)}function Kt(){let B=Q[q];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function dt(){try{i.compressedTexImage2D(...arguments)}catch(B){Ze("WebGLState:",B)}}function Rt(){try{i.compressedTexImage3D(...arguments)}catch(B){Ze("WebGLState:",B)}}function Me(){try{i.texSubImage2D(...arguments)}catch(B){Ze("WebGLState:",B)}}function Wt(){try{i.texSubImage3D(...arguments)}catch(B){Ze("WebGLState:",B)}}function Xe(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Ze("WebGLState:",B)}}function Qe(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Ze("WebGLState:",B)}}function L(){try{i.texStorage2D(...arguments)}catch(B){Ze("WebGLState:",B)}}function w(){try{i.texStorage3D(...arguments)}catch(B){Ze("WebGLState:",B)}}function X(){try{i.texImage2D(...arguments)}catch(B){Ze("WebGLState:",B)}}function he(){try{i.texImage3D(...arguments)}catch(B){Ze("WebGLState:",B)}}function ie(B){return u[B]!==void 0?u[B]:i.getParameter(B)}function Se(B,ee){u[B]!==ee&&(i.pixelStorei(B,ee),u[B]=ee)}function we(B){$.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),$.copy(B))}function te(B){le.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),le.copy(B))}function ne(B,ee){let ue=h.get(ee);ue===void 0&&(ue=new WeakMap,h.set(ee,ue));let ge=ue.get(B);ge===void 0&&(ge=i.getUniformBlockIndex(ee,B.name),i.uniformBlockBinding(ee,ge,ge),ue.set(B,ge))}function be(B,ee,ue){let Ae=h.get(ee).get(B);l[Ae]!==ue&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,ue),l[Ae]=ue)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},q=null,Q={},f={},l={},d=new WeakMap,m=[],g=null,p=!1,x=null,M=null,S=null,y=null,E=null,b=null,v=null,_=new ke(0,0,0),A=0,R=!1,I=null,U=null,F=null,k=null,C=null,$.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:z,disable:Z,bindFramebuffer:de,getBoundFramebuffer:oe,drawBuffers:_e,useProgram:De,setBlending:re,setMaterial:ye,setFlipSided:pe,setCullFace:Ne,setLineWidth:ve,setPolygonOffset:Ve,setScissorTest:Je,activeTexture:at,bindTexture:V,unbindTexture:Kt,compressedTexImage2D:dt,compressedTexImage3D:Rt,texImage2D:X,texImage3D:he,pixelStorei:Se,getParameter:ie,updateUBOMapping:ne,uniformBlockBinding:be,texStorage2D:L,texStorage3D:w,texSubImage2D:Me,texSubImage3D:Wt,compressedTexSubImage2D:Xe,compressedTexSubImage3D:Qe,scissor:we,viewport:te,reset:Fe}}function kv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ce,c=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,g=new FinalizationRegistry(L=>m.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,w){return p?new OffscreenCanvas(L,w):Xr("canvas")}function M(L,w,X){let he=1,ie=Qe(L);if((ie.width>X||ie.height>X)&&(he=X/Math.max(ie.width,ie.height)),he<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Se=Math.floor(he*ie.width),we=Math.floor(he*ie.height);f===void 0&&(f=x(Se,we));let te=w?x(Se,we):f;return te.width=Se,te.height=we,te.getContext("2d").drawImage(L,0,0,Se,we),qe("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Se+"x"+we+")."),te}else return"data"in L&&qe("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),L;return L}function S(L){return L.type===wn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function y(L){i.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,w,X,he,ie,Se=!1){if(L!==null){if(i[L]!==void 0)return i[L];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let we;he&&(we=e.get("EXT_texture_norm16"),we||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=w;if(w===i.RED&&(X===i.FLOAT&&(te=i.R32F),X===i.HALF_FLOAT&&(te=i.R16F),X===i.UNSIGNED_BYTE&&(te=i.R8),X===i.UNSIGNED_SHORT&&we&&(te=we.R16_EXT),X===i.SHORT&&we&&(te=we.R16_SNORM_EXT)),w===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(te=i.R8UI),X===i.UNSIGNED_SHORT&&(te=i.R16UI),X===i.UNSIGNED_INT&&(te=i.R32UI),X===i.BYTE&&(te=i.R8I),X===i.SHORT&&(te=i.R16I),X===i.INT&&(te=i.R32I)),w===i.RG&&(X===i.FLOAT&&(te=i.RG32F),X===i.HALF_FLOAT&&(te=i.RG16F),X===i.UNSIGNED_BYTE&&(te=i.RG8),X===i.UNSIGNED_SHORT&&we&&(te=we.RG16_EXT),X===i.SHORT&&we&&(te=we.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(te=i.RG8UI),X===i.UNSIGNED_SHORT&&(te=i.RG16UI),X===i.UNSIGNED_INT&&(te=i.RG32UI),X===i.BYTE&&(te=i.RG8I),X===i.SHORT&&(te=i.RG16I),X===i.INT&&(te=i.RG32I)),w===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(te=i.RGB8UI),X===i.UNSIGNED_SHORT&&(te=i.RGB16UI),X===i.UNSIGNED_INT&&(te=i.RGB32UI),X===i.BYTE&&(te=i.RGB8I),X===i.SHORT&&(te=i.RGB16I),X===i.INT&&(te=i.RGB32I)),w===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),X===i.UNSIGNED_INT&&(te=i.RGBA32UI),X===i.BYTE&&(te=i.RGBA8I),X===i.SHORT&&(te=i.RGBA16I),X===i.INT&&(te=i.RGBA32I)),w===i.RGB&&(X===i.UNSIGNED_SHORT&&we&&(te=we.RGB16_EXT),X===i.SHORT&&we&&(te=we.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),w===i.RGBA){let ne=Se?Wr:xt.getTransfer(ie);X===i.FLOAT&&(te=i.RGBA32F),X===i.HALF_FLOAT&&(te=i.RGBA16F),X===i.UNSIGNED_BYTE&&(te=ne===bt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&we&&(te=we.RGBA16_EXT),X===i.SHORT&&we&&(te=we.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function v(L,w){let X;return L?w===null||w===kn||w===Is?X=i.DEPTH24_STENCIL8:w===wn?X=i.DEPTH32F_STENCIL8:w===vr&&(X=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===kn||w===Is?X=i.DEPTH_COMPONENT24:w===wn?X=i.DEPTH_COMPONENT32F:w===vr&&(X=i.DEPTH_COMPONENT16),X}function _(L,w){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==zt&&L.minFilter!==Pn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function A(L){let w=new WeakRef(L);n.get(L).__ref=w,m.add(w),g.register(L,w,w)}function R(L){let w=n.get(L).__ref;w!==void 0&&(m.delete(w),g.unregister(w))}function I(L){F(L.target)}function U(L){k(L.target)}function F(L){L.removeEventListener("dispose",I),R(L),O(L),L.isVideoTexture&&c.delete(L),L.isHTMLTexture&&u.delete(L)}function k(L){L.removeEventListener("dispose",U),R(L),W(L)}function C(){for(let L of m){let w=L.deref();w!==void 0&&(w.isRenderTarget===!0?k(w):F(w))}m.clear(),u.clear()}function O(L){let w=n.get(L);if(w.__webglInit===void 0)return;let X=L.source,he=d.get(X);if(he){let ie=he[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&N(L),Object.keys(he).length===0&&d.delete(X)}n.remove(L)}function N(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let X=L.source,he=d.get(X);delete he[w.__cacheKey],a.memory.textures--}function W(L){let w=n.get(L);w.__depthDisposeCallback&&w.__depthDisposeCallback();let X=L.depthTexture;if(X&&X.renderTarget===L&&F(X),L.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(w.__webglFramebuffer[ie]))for(let Se=0;Se<w.__webglFramebuffer[ie].length;Se++)i.deleteFramebuffer(w.__webglFramebuffer[ie][Se]);else i.deleteFramebuffer(w.__webglFramebuffer[ie]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ie])}else{if(Array.isArray(w.__webglFramebuffer))for(let ie=0;ie<w.__webglFramebuffer.length;ie++)i.deleteFramebuffer(w.__webglFramebuffer[ie]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ie=0;ie<w.__webglColorRenderbuffer.length;ie++)w.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ie]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let he=L.textures;for(let ie=0,Se=he.length;ie<Se;ie++){let we=n.get(he[ie]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),a.memory.textures--),n.remove(he[ie])}n.remove(L)}let G=0;function q(){G=0}function Q(){return G}function se(L){G=L}function me(){let L=G;return L>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,L}function $(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.mipmapsAutoUpdate),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function le(L,w){let X=n.get(L);if(L.isVideoTexture&&Wt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let he=L.image;if(he===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{re(X,L,w);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+w)}function xe(L,w){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){re(X,L,w);return}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+w)}function P(L,w){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){re(X,L,w);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+w)}function z(L,w){let X=n.get(L);if(L.version>0&&X.__version!==L.version){ye(X,L,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+w)}let Z={[Io]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[Lo]:i.MIRRORED_REPEAT},de={[zt]:i.NEAREST,[cl]:i.NEAREST_MIPMAP_NEAREST,[kh]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[Z0]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},oe={[j0]:i.NEVER,[$h]:i.ALWAYS,[Q0]:i.LESS,[Zh]:i.LEQUAL,[ef]:i.EQUAL,[Kh]:i.GEQUAL,[tf]:i.GREATER,[nf]:i.NOTEQUAL};function _e(L,w){let X=w.magFilter,he=w.minFilter;if(w.type===wn&&w.format!==di&&w.format!==vi&&e.has("OES_texture_float_linear")===!1&&((X!==zt||he!==zt&&he!==cl)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=zt,he=he!==zt&&he!==Pn&&w.mipmaps.length>0?cl:zt),i.texParameteri(L,i.TEXTURE_WRAP_S,Z[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Z[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Z[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,de[X]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,de[he]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,oe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===zt||w.minFilter!==kh&&w.minFilter!==Fi||w.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function De(L,w){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",I),A(w));let he=w.source,ie=d.get(he);ie===void 0&&(ie={},d.set(he,ie));let Se=$(w);if(Se!==L.__cacheKey){ie[Se]===void 0&&(ie[Se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ie[Se].usedTimes++;let we=ie[L.__cacheKey];we!==void 0&&(ie[L.__cacheKey].usedTimes--,we.usedTimes===0&&N(w)),L.__cacheKey=Se,L.__webglTexture=ie[Se].texture}return X}function J(L,w,X){return Math.floor(Math.floor(L/X)/w)}function ae(L,w,X,he){let Se=L.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,X,he,w.data);else{Se.sort((Fe,B)=>Fe.start-B.start);let we=0;for(let Fe=1;Fe<Se.length;Fe++){let B=Se[we],ee=Se[Fe],ue=B.start+B.count,ge=J(ee.start,w.width,4),Ae=J(B.start,w.width,4);ee.start<=ue+1&&ge===Ae&&J(ee.start+ee.count-1,w.width,4)===ge?B.count=Math.max(B.count,ee.start+ee.count-B.start):(++we,Se[we]=ee)}Se.length=we+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Fe=0,B=Se.length;Fe<B;Fe++){let ee=Se[Fe],ue=Math.floor(ee.start/4),ge=Math.ceil(ee.count/4),Ae=ue%w.width,Re=Math.floor(ue/w.width),$e=ge,fe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,Ae,Re,$e,fe,X,he,w.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function re(L,w,X){let he=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(he=i.TEXTURE_3D);let ie=De(L,w),Se=w.source;t.bindTexture(he,L.__webglTexture,i.TEXTURE0+X);let we=n.get(Se);if(Se.version!==we.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let fe=xt.getPrimaries(xt.workingColorSpace),st=w.colorSpace===Oi?null:xt.getPrimaries(w.colorSpace),He=w.colorSpace===Oi||fe===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ne=M(w.image,!1,s.maxTextureSize);ne=Xe(w,ne);let be=r.convert(w.format,w.colorSpace),Fe=r.convert(w.type),B=b(w.internalFormat,be,Fe,w.normalized,w.colorSpace,w.isVideoTexture);_e(he,w);let ee,ue=w.mipmaps,ge=w.isVideoTexture!==!0,Ae=we.__version===void 0||ie===!0,Re=Se.dataReady,$e=_(w,ne);if(w.isDepthTexture)B=v(w.format===vi,w.type),Ae&&(ge?t.texStorage2D(i.TEXTURE_2D,1,B,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,B,ne.width,ne.height,0,be,Fe,null));else if(w.isDataTexture)if(ue.length>0){ge&&Ae&&t.texStorage2D(i.TEXTURE_2D,$e,B,ue[0].width,ue[0].height);for(let fe=0,st=ue.length;fe<st;fe++)ee=ue[fe],ge?Re&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ee.width,ee.height,be,Fe,ee.data):t.texImage2D(i.TEXTURE_2D,fe,B,ee.width,ee.height,0,be,Fe,ee.data);w.generateMipmaps=!1}else ge?(Ae&&t.texStorage2D(i.TEXTURE_2D,$e,B,ne.width,ne.height),Re&&ae(w,ne,be,Fe)):t.texImage2D(i.TEXTURE_2D,0,B,ne.width,ne.height,0,be,Fe,ne.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ge&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,B,ue[0].width,ue[0].height,ne.depth);for(let fe=0,st=ue.length;fe<st;fe++)if(ee=ue[fe],w.format!==Zn)if(be!==null)if(ge){if(Re)if(w.layerUpdates.size>0){let He=su(ee.width,ee.height,w.format,w.type);for(let Ce of w.layerUpdates){let ot=ee.data.subarray(Ce*He/ee.data.BYTES_PER_ELEMENT,(Ce+1)*He/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Ce,ee.width,ee.height,1,be,ot)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ee.width,ee.height,ne.depth,be,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,B,ee.width,ee.height,ne.depth,0,ee.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ee.width,ee.height,ne.depth,be,Fe,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,B,ee.width,ee.height,ne.depth,0,be,Fe,ee.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ge&&Ae&&t.texStorage2D(i.TEXTURE_2D,$e,B,ue[0].width,ue[0].height);for(let fe=0,st=ue.length;fe<st;fe++)ee=ue[fe],w.format!==Zn?be!==null?ge?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,ee.width,ee.height,be,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,B,ee.width,ee.height,0,ee.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Re&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ee.width,ee.height,be,Fe,ee.data):t.texImage2D(i.TEXTURE_2D,fe,B,ee.width,ee.height,0,be,Fe,ee.data)}else if(w.isDataArrayTexture)if(ge){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,B,ne.width,ne.height,ne.depth),Re)if(w.layerUpdates.size>0){let fe=su(ne.width,ne.height,w.format,w.type);for(let st of w.layerUpdates){let He=ne.data.subarray(st*fe/ne.data.BYTES_PER_ELEMENT,(st+1)*fe/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,ne.width,ne.height,1,be,Fe,He)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,be,Fe,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,B,ne.width,ne.height,ne.depth,0,be,Fe,ne.data);else if(w.isData3DTexture)ge?(Ae&&t.texStorage3D(i.TEXTURE_3D,$e,B,ne.width,ne.height,ne.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,be,Fe,ne.data)):t.texImage3D(i.TEXTURE_3D,0,B,ne.width,ne.height,ne.depth,0,be,Fe,ne.data);else if(w.isFramebufferTexture){if(Ae)if(ge)t.texStorage2D(i.TEXTURE_2D,$e,B,ne.width,ne.height);else{let fe=ne.width,st=ne.height;for(let He=0;He<$e;He++)t.texImage2D(i.TEXTURE_2D,He,B,fe,st,0,be,Fe,null),fe>>=1,st>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let fe=i.canvas;if(fe.getAttribute("content")!=="drawable"&&fe.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==fe){fe.appendChild(ne),u.add(w),fe.onpaint=ot=>{let $t=ot.changedElements;for(let jn of u)$t.includes(jn.image)&&(jn.needsUpdate=!0)},fe.requestPaint();return}let st;try{st=fe.getElementImageDefaultSize(ne)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;fe.requestPaint();return}let He=Math.ceil(st.width),Ce=Math.ceil(st.height);if(He===0||Ce===0)return;(Ae||L.__width!==He||L.__height!==Ce)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,He,Ce,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=He,L.__height=Ce),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ne,{width:He,height:Ce}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ge&&Ae){let fe=Qe(ue[0]);t.texStorage2D(i.TEXTURE_2D,$e,B,fe.width,fe.height)}for(let fe=0,st=ue.length;fe<st;fe++)ee=ue[fe],ge?Re&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,be,Fe,ee):t.texImage2D(i.TEXTURE_2D,fe,B,be,Fe,ee);w.generateMipmaps=!1}else if(ge){if(Ae){let fe=Qe(ne);t.texStorage2D(i.TEXTURE_2D,$e,B,fe.width,fe.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Fe,ne)}else t.texImage2D(i.TEXTURE_2D,0,B,be,Fe,ne);S(w)&&w.mipmapsAutoUpdate===!0&&y(he),we.__version=Se.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ye(L,w,X){if(w.image.length!==6)return;let he=De(L,w),ie=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+X);let Se=n.get(ie);if(ie.version!==Se.__version||he===!0){t.activeTexture(i.TEXTURE0+X);let we=xt.getPrimaries(xt.workingColorSpace),te=w.colorSpace===Oi?null:xt.getPrimaries(w.colorSpace),ne=w.colorSpace===Oi||we===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let be=w.isCompressedTexture||w.image[0].isCompressedTexture,Fe=w.image[0]&&w.image[0].isDataTexture,B=[];for(let Ce=0;Ce<6;Ce++)!be&&!Fe?B[Ce]=M(w.image[Ce],!0,s.maxCubemapSize):B[Ce]=Fe?w.image[Ce].image:w.image[Ce],B[Ce]=Xe(w,B[Ce]);let ee=B[0],ue=r.convert(w.format,w.colorSpace),ge=r.convert(w.type),Ae=b(w.internalFormat,ue,ge,w.normalized,w.colorSpace),Re=w.isVideoTexture!==!0,$e=Se.__version===void 0||he===!0,fe=ie.dataReady,st=_(w,ee);_e(i.TEXTURE_CUBE_MAP,w);let He;if(w.isDepthTexture){if(Ae=v(w.format===vi,w.type),$e)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,ee.width,ee.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,ee.width,ee.height,0,ue,ge,null)}else if(be){Re&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Ae,ee.width,ee.height);for(let Ce=0;Ce<6;Ce++){He=B[Ce].mipmaps;for(let ot=0;ot<He.length;ot++){let $t=He[ot];w.format!==Zn?ue!==null?Re?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot,0,0,$t.width,$t.height,ue,$t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot,Ae,$t.width,$t.height,0,$t.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot,0,0,$t.width,$t.height,ue,ge,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot,Ae,$t.width,$t.height,0,ue,ge,$t.data)}}}else{if(He=w.mipmaps,Re&&$e){He.length>0&&st++;let Ce=Qe(B[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Ae,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(Fe){Re?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,B[Ce].width,B[Ce].height,ue,ge,B[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,B[Ce].width,B[Ce].height,0,ue,ge,B[Ce].data);for(let ot=0;ot<He.length;ot++){let jn=He[ot].image[Ce].image;Re?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot+1,0,0,jn.width,jn.height,ue,ge,jn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot+1,Ae,jn.width,jn.height,0,ue,ge,jn.data)}}else{Re?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ue,ge,B[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,ue,ge,B[Ce]);for(let ot=0;ot<He.length;ot++){let $t=He[ot];Re?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot+1,0,0,ue,ge,$t.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot+1,Ae,ue,ge,$t.image[Ce])}}}S(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Se.__version=ie.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function pe(L,w,X,he,ie,Se){let we=r.convert(X.format,X.colorSpace),te=r.convert(X.type),ne=b(X.internalFormat,we,te,X.normalized,X.colorSpace),be=n.get(w),Fe=n.get(X);if(Fe.__renderTarget=w,!be.__hasExternalTextures){let B=Math.max(1,w.width>>Se),ee=Math.max(1,w.height>>Se);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,Se,ne,B,ee,w.depth,0,we,te,null):t.texImage2D(ie,Se,ne,B,ee,0,we,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Me(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ie,Fe.__webglTexture,0,Rt(w)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,ie,Fe.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(L,w,X){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){let he=w.depthTexture,ie=he&&he.isDepthTexture?he.type:null,Se=v(w.stencilBuffer,ie),we=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(w),Se,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(w),Se,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Se,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,L)}else{let he=w.textures;for(let ie=0;ie<he.length;ie++){let Se=he[ie],we=r.convert(Se.format,Se.colorSpace),te=r.convert(Se.type),ne=b(Se.internalFormat,we,te,Se.normalized,Se.colorSpace);Me(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(w),ne,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(w),ne,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ne,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(L,w,X){let he=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(w.depthTexture);ie.__renderTarget=w;let Se=he?w.depthTexture.image[0]:w.depthTexture.image;(!ie.__webglTexture||Se.width!==w.width||Se.height!==w.height)&&(Se.width=w.width,Se.height=w.height,w.depthTexture.needsUpdate=!0),he?z(w.depthTexture,0):le(w.depthTexture,0);let we=ie.__webglTexture,te=Rt(w),ne=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,be=w.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===di)Me(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ne,we,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,be,ne,we,0);else if(w.depthTexture.format===vi)Me(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ne,we,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,be,ne,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(L){let w=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let he=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),he){let ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,he.removeEventListener("dispose",ie)};he.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=he}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let he=0;he<6;he++)ve(w.__webglFramebuffer[he],L,he);else L.texture.mipmaps.length>0?ve(w.__webglFramebuffer[0],L,0):ve(w.__webglFramebuffer,L,0);else if(X){w.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[he]),w.__webglDepthbuffer[he]===void 0)w.__webglDepthbuffer[he]=i.createRenderbuffer(),Ne(w.__webglDepthbuffer[he],L,!1);else{let ie=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=w.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,Se)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ne(w.__webglDepthbuffer,L,!1);else{let ie=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,Se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(L,w,X){let he=n.get(L);w!==void 0&&pe(he.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Ve(L)}function at(L){let w=L.texture,X=n.get(L),he=n.get(w);L.addEventListener("dispose",U),A(L);let ie=L.textures,Se=L.isWebGLCubeRenderTarget===!0,we=ie.length>1;if(we||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=w.version,a.memory.textures++),Se){X.__webglFramebuffer=[];for(let te=0;te<6;te++)if(w.mipmaps.length>0){X.__webglFramebuffer[te]=[];for(let ne=0;ne<w.mipmaps.length;ne++)X.__webglFramebuffer[te][ne]=i.createFramebuffer()}else X.__webglFramebuffer[te]=i.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let te=0;te<w.mipmaps.length;te++)X.__webglFramebuffer[te]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(we)for(let te=0,ne=ie.length;te<ne;te++){let be=n.get(ie[te]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Me(L)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let te=0;te<ie.length;te++){let ne=ie[te];X.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[te]);let be=r.convert(ne.format,ne.colorSpace),Fe=r.convert(ne.type),B=b(ne.internalFormat,be,Fe,ne.normalized,ne.colorSpace,L.isXRRenderTarget===!0),ee=Rt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,B,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,X.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Ne(X.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),_e(i.TEXTURE_CUBE_MAP,w);for(let te=0;te<6;te++)if(w.mipmaps.length>0)for(let ne=0;ne<w.mipmaps.length;ne++)pe(X.__webglFramebuffer[te][ne],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else pe(X.__webglFramebuffer[te],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);S(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(we){for(let te=0,ne=ie.length;te<ne;te++){let be=ie[te],Fe=n.get(be),B=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(B=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,Fe.__webglTexture),_e(B,be),pe(X.__webglFramebuffer,L,be,i.COLOR_ATTACHMENT0+te,B,0),S(be)&&y(B)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(te=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,he.__webglTexture),_e(te,w),w.mipmaps.length>0)for(let ne=0;ne<w.mipmaps.length;ne++)pe(X.__webglFramebuffer[ne],L,w,i.COLOR_ATTACHMENT0,te,ne);else pe(X.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,te,0);S(w)?y(te):w.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Ve(L)}function V(L){let w=L.textures;for(let X=0,he=w.length;X<he;X++){let ie=w[X];if(S(ie)&&ie.mipmapsAutoUpdate===!0){let Se=E(L),we=n.get(ie).__webglTexture;t.bindTexture(Se,we),y(Se),t.unbindTexture()}}}let Kt=[];function dt(L){if(L.samples>0){if(Me(L)===!1){let w=L.textures,X=L.width,he=L.height,ie=i.COLOR_BUFFER_BIT,Se=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(L),te=w.length>1;if(te)for(let be=0;be<w.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let be=0;be<w.length;be++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[be]);let Fe=n.get(w[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,X,he,0,0,X,he,ie,i.NEAREST),l===!0&&(Kt.length=0,Kt.push(i.COLOR_ATTACHMENT0+be),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Kt.push(Se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Kt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let be=0;be<w.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,we.__webglColorRenderbuffer[be]);let Fe=n.get(w[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Rt(L){return Math.min(s.maxSamples,L.samples)}function Me(L){let w=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Wt(L){let w=a.render.frame;c.get(L)!==w&&(c.set(L,w),L.update())}function Xe(L,w){let X=L.colorSpace,he=L.format,ie=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==_s&&X!==Oi&&(xt.getTransfer(X)===bt?(he!==Zn||ie!==zn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",X)),w}function Qe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=me,this.resetTextureUnits=q,this.getTextureUnits=Q,this.setTextureUnits=se,this.setTexture2D=le,this.setTexture2DArray=xe,this.setTexture3D=P,this.setTextureCube=z,this.rebindTextures=Je,this.setupRenderTarget=at,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Me,this.dispose=C}function Hv(i,e){function t(n,s=Oi){let r,a=xt.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hh)return i.BYTE;if(n===Vh)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===hl)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===qh)return i.ALPHA;if(n===Xh)return i.RGB;if(n===Zn)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===dl)return i.RED;if(n===pl)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===ml)return i.RG_INTEGER;if(n===gl)return i.RGBA_INTEGER;if(n===_a||n===ya||n===Ma||n===Sa)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===vl||n===_l||n===yl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===Sl||n===bl||n===wl||n===El||n===ba||n===Tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ml||n===Sl)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wl)return r.COMPRESSED_R11_EAC;if(n===El)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ba)return r.COMPRESSED_RG11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hl||n===Vl||n===Gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Hl)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wl||n===ql||n===wa||n===Xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gv=`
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

}`,pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ot({vertexShader:Vv,fragmentShader:Gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mu=class extends pi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,f=null,d=null,m=null,g=typeof XRWebGLBinding<"u",p=new pu,x={},M=t.getContextAttributes(),S=null,y=null,E=[],b=[],v=new ce,_=null,A=null,R=new pn;R.viewport=new it;let I=new pn;I.viewport=new it;let U=[R,I],F=new al,k=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let le=E[$];return le===void 0&&(le=new lr,E[$]=le),le.getTargetRaySpace()},this.getControllerGrip=function($){let le=E[$];return le===void 0&&(le=new lr,E[$]=le),le.getGripSpace()},this.getHand=function($){let le=E[$];return le===void 0&&(le=new lr,E[$]=le),le.getHandSpace()};function O($){let le=b.indexOf($.inputSource);if(le===-1)return;let xe=E[le];xe!==void 0&&(xe.update($.inputSource,$.frame,h||a),xe.dispatchEvent({type:$.type,data:$.inputSource}))}function N(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",W);for(let $=0;$<E.length;$++){let le=b[$];le!==null&&(b[$]=null,E[$].disconnect(le))}k=null,C=null,p.reset();for(let $ in x)delete x[$];if(e.setRenderTarget(S),d=null,f=null,u=null,s=null,y=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(v.width,v.height,!1),A!==null){let $=A.camera;$.fov=A.fov,$.zoom=A.zoom,$.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",N),s.addEventListener("inputsourceschange",W),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,P=null,z=null;M.depth&&(z=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=M.stencil?vi:di,P=M.stencil?Is:kn);let Z={colorFormat:t.RGBA8,depthFormat:z,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Z),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new mn(f.textureWidth,f.textureHeight,{format:Zn,type:zn,depthTexture:new ai(f.textureWidth,f.textureHeight,P,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let xe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new mn(d.framebufferWidth,d.framebufferHeight,{format:Zn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function W($){for(let le=0;le<$.removed.length;le++){let xe=$.removed[le],P=b.indexOf(xe);P>=0&&(b[P]=null,E[P].disconnect(xe))}for(let le=0;le<$.added.length;le++){let xe=$.added[le],P=b.indexOf(xe);if(P===-1){for(let Z=0;Z<E.length;Z++)if(Z>=b.length){b.push(xe),P=Z;break}else if(b[Z]===null){b[Z]=xe,P=Z;break}if(P===-1)break}let z=E[P];z&&z.connect(xe)}}function G($,le){le===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(le.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let le=$.near,xe=$.far;p.texture!==null&&(p.depthNear>0&&(le=p.depthNear),p.depthFar>0&&(xe=p.depthFar)),F.near=I.near=R.near=le,F.far=I.far=R.far=xe,(k!==F.near||C!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),k=F.near,C=F.far),F.layers.mask=$.layers.mask|6,R.layers.mask=F.layers.mask&-5,I.layers.mask=F.layers.mask&-3;let P=$.parent,z=F.cameras;G(F,P);for(let Z=0;Z<z.length;Z++)G(z[Z],P);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),A===null&&$.isPerspectiveCamera&&(A={camera:$,fov:$.fov,zoom:$.zoom}),q($,F,P)};function q($,le,xe){xe===null?$.matrix.copy(le.matrixWorld):($.matrix.copy(xe.matrixWorld),$.matrix.invert(),$.matrix.multiply(le.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(le.projectionMatrix),$.projectionMatrixInverse.copy(le.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=No*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function($){return x[$]};let Q=null;function se($,le){if(c=le.getViewerPose(h||a),m=le,c!==null){let xe=c.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let P=!1;xe.length!==F.cameras.length&&(F.cameras.length=0,P=!0);for(let oe=0;oe<xe.length;oe++){let _e=xe[oe],De=null;if(d!==null)De=d.getViewport(_e);else{let ae=u.getViewSubImage(f,_e);De=ae.viewport,oe===0&&(e.setRenderTargetTextures(y,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(y))}let J=U[oe];J===void 0&&(J=new pn,J.layers.enable(oe),J.viewport=new it,U[oe]=J),J.matrix.fromArray(_e.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(_e.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(De.x,De.y,De.width,De.height),oe===0&&(F.matrix.copy(J.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),P===!0&&F.cameras.push(J)}let z=s.enabledFeatures;if(z&&z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let oe=u.getDepthInformation(xe[0]);oe&&oe.isValid&&oe.texture&&p.init(oe,s.renderState)}if(z&&z.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let oe=0;oe<xe.length;oe++){let _e=xe[oe].camera;if(_e){let De=x[_e];De||(De=new ta,x[_e]=De);let J=u.getCameraImage(_e);De.sourceTexture=J}}}}for(let xe=0;xe<E.length;xe++){let P=b[xe],z=E[xe];P!==null&&z!==void 0&&z.update(P,le,h||a)}Q&&Q($,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),m=null}let me=new Bf;me.setAnimationLoop(se),this.setAnimationLoop=function($){Q=$},this.dispose=function(){}}},Wv=new Ge,Zf=new tt;Zf.set(-1,0,0,0,1,0,0,0,1);function qv(i,e){function t(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,tu(i)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function s(p,x,M,S,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),u(p,x)):x.isMeshPhongMaterial?(r(p,x),c(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),f(p,x),x.isMeshPhysicalMaterial&&d(p,x,y)):x.isMeshMatcapMaterial?(r(p,x),m(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),g(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(a(p,x),x.isLineDashedMaterial&&o(p,x)):x.isPointsMaterial?l(p,x,M,S):x.isSpriteMaterial?h(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,t(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===en&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,t(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===en&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,t(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,t(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let M=e.get(x),S=M.envMap,y=M.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Zf),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,p.aoMapTransform))}function a(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform))}function o(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,M,S){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*M,p.scale.value=S*.5,x.map&&(p.map.value=x.map,t(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function u(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function f(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function d(p,x,M){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===en&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,x){x.matcap&&(p.matcap.value=x.matcap)}function g(p,x){let M=e.get(x).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xv(i,e,t,n){let s={},r={};function a(M,S){let y=S.program;n.uniformBlockBinding(M,y,s[M.id])}function o(M,S){let y=s[M.id];y===void 0&&(m(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",p));let E=S.program;n.updateUBOMapping(M,E);let b=e.render.frame;r[M.id]!==b&&(h(M),r[M.id]=b)}function l(M){let S=i.createBuffer(),y=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function h(M){let S=s[M.id],y=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,v=y.length;b<v;b++){let _=y[b];if(Array.isArray(_))for(let A=0,R=_.length;A<R;A++)c(_[A],b,A,E);else c(_,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(M,S,y,E){if(f(M,S,y,E)===!0){let b=M.__offset,v=M.value;if(Array.isArray(v)){let _=0;for(let A=0;A<v.length;A++){let R=v[A],I=g(R,!0);u(R,M.__data,_),_+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function u(M,S,y){typeof M=="number"||typeof M=="boolean"?S[y]=M:M.isMatrix3?(S[y]=M.elements[0],S[y+1]=M.elements[1],S[y+2]=M.elements[2],S[y+3]=0,S[y+4]=M.elements[3],S[y+5]=M.elements[4],S[y+6]=M.elements[5],S[y+7]=0,S[y+8]=M.elements[6],S[y+9]=M.elements[7],S[y+10]=M.elements[8],S[y+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-y),y):M.toArray(S,y)}function f(M,S,y,E){let b=M.value,v=S+"_"+y;if(Array.isArray(b)){E[v]===void 0&&(E[v]=[]);let _=E[v],A=!1;for(let R=0;R<b.length;R++)d(b[R],_,R)===!0&&(A=!0);return A}return d(b,E,v)}function d(M,S,y){if(S[y]===void 0)return typeof M=="number"||typeof M=="boolean"?S[y]=M:ArrayBuffer.isView(M)?S[y]=M.slice():S[y]=M.clone(),!0;{let E=S[y];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return S[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function m(M){let S=M.uniforms,y=0,E=16;for(let v=0,_=S.length;v<_;v++){let A=Array.isArray(S[v])?S[v]:[S[v]];for(let R=0,I=A.length;R<I;R++){let U=A[R],F=Array.isArray(U.value)?U.value:[U.value],k=Array.isArray(S[v])||Array.isArray(U.value),C=y;for(let N=0,W=F.length;N<W;N++){let G=F[N],q=g(G,k),Q=y%E,se=Q%q.boundary,me=Q+se;y+=se,me!==0&&E-me<q.storage&&(y+=E-me),N===0&&(C=y),y+=q.storage}let O=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new O((y-C)/Float32Array.BYTES_PER_ELEMENT),U.__offset=C}}let b=y%E;return b>0&&(y+=E-b),M.__size=y,M.__cache={},this}function g(M,S){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",M),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(M){let S=M.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:x}}var Yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function Zv(){return _i===null&&(_i=new ur(Yv,16,16,ns,Ln),_i.name="DFG_LUT",_i.minFilter=Pn,_i.magFilter=Pn,_i.wrapS=hi,_i.wrapT=hi,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var Ql=class{constructor(e={}){let{canvas:t=rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=zn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=d,p=new Set([gl,ml,pl]),x=new Set([zn,kn,vr,Is,ul,fl]),M=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,v=[],_=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,U=null,F=null,k=null,C=null;this._outputColorSpace=dn;let O=0,N=0,W=null,G=-1,q=null,Q=new it,se=new it,me=null,$=new ke(0),le=0,xe=t.width,P=t.height,z=1,Z=null,de=null,oe=new it(0,0,xe,P),_e=new it(0,0,xe,P),De=!1,J=new bs,ae=new zo,re=!1,ye=!1,pe=new Ge,Ne=new D,ve=new it,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function at(){return W===null?z:1}let V=n;function Kt(T,H){return t.getContext(T,H)}let dt,Rt,Me,Wt,Xe,Qe,L,w,X,he,ie,Se,we,te,ne,be,Fe,B,ee,ue,ge,Ae,Re;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),V===null){let H="webgl2";if(V=Kt(H,T),V===null)throw Kt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(T){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Ze("WebGLRenderer: "+T.message),T}function $e(){dt=new rx(V),dt.init(),ge=new Hv(V,dt),Rt=new Z1(V,dt,e,ge),Me=new zv(V,dt),Rt.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),F=V.createFramebuffer(),k=V.createFramebuffer(),C=V.createFramebuffer(),Wt=new lx(V),Xe=new Ev,Qe=new kv(V,dt,Me,Xe,Rt,ge,Wt),L=new sx(R),w=new om(V),Ae=new X1(V,w),X=new ax(V,w,Wt,Ae),he=new hx(V,X,w,Ae,Wt),B=new cx(V,Rt,Qe),ne=new K1(Xe),ie=new wv(R,L,dt,Rt,Ae,ne),Se=new qv(R,Xe),we=new Av,te=new Dv(dt),Fe=new q1(R,L,Me,he,m,l),be=new Bv(R,he,Rt),Re=new Xv(V,Wt,Rt,Me),ee=new Y1(V,dt,Wt),ue=new ox(V,dt,Wt),Wt.programs=ie.programs,R.capabilities=Rt,R.extensions=dt,R.properties=Xe,R.renderLists=we,R.shadowMap=be,R.state=Me,R.info=Wt}g!==zn&&(A=new fx(g,t.width,t.height,o,s,r));let fe=new mu(R,V);this.xr=fe,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let T=dt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=dt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(T){T===void 0||T===z||(z=T,this.setSize(xe,P,!1))},this.getSize=function(T){return T.set(xe,P)},this.setSize=function(T,H,j=!0){if(fe.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=T,P=H,t.width=Math.floor(T*z),t.height=Math.floor(H*z),j===!0&&(t.style.width=T+"px",t.style.height=H+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(xe*z,P*z).floor()},this.setDrawingBufferSize=function(T,H,j){xe=T,P=H,z=j,t.width=Math.floor(T*j),t.height=Math.floor(H*j),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,T,H)},this.setEffects=function(T){if(g===zn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let H=0;H<T.length;H++)if(T[H].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Q)},this.getViewport=function(T){return T.copy(oe)},this.setViewport=function(T,H,j,Y){T.isVector4?oe.set(T.x,T.y,T.z,T.w):oe.set(T,H,j,Y),Me.viewport(Q.copy(oe).multiplyScalar(at()).round())},this.getScissor=function(T){return T.copy(_e)},this.setScissor=function(T,H,j,Y){T.isVector4?_e.set(T.x,T.y,T.z,T.w):_e.set(T,H,j,Y),Me.scissor(se.copy(_e).multiplyScalar(at()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(T){Me.setScissorTest(De=T)},this.setOpaqueSort=function(T){Z=T},this.setTransparentSort=function(T){de=T},this.getClearColor=function(T){return T.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,j=!0){let Y=0;if(T){let K=!1;if(W!==null){let Ee=W.texture.format;K=p.has(Ee)}if(K){let Ee=W.texture.type,Oe=x.has(Ee),Te=Fe.getClearColor(),Le=Fe.getClearAlpha(),We=Te.r,je=Te.g,gt=Te.b;Oe?(M[0]=We,M[1]=je,M[2]=gt,M[3]=Le,V.clearBufferuiv(V.COLOR,0,M)):(S[0]=We,S[1]=je,S[2]=gt,S[3]=Le,V.clearBufferiv(V.COLOR,0,S))}else Y|=V.COLOR_BUFFER_BIT}H&&(Y|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Y|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&V.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),A!==null&&A.dispose(),Fe.dispose(),we.dispose(),te.dispose(),Qe.dispose(),Xe.dispose(),L.dispose(),he.dispose(),X.dispose(),Ae.dispose(),Re.dispose(),ie.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Nu),fe.removeEventListener("sessionend",Uu),us.stop()};function st(T){T.preventDefault(),jh("WebGLRenderer: Context Lost."),I=!0}function He(){jh("WebGLRenderer: Context Restored."),I=!1;let T=Wt.autoReset,H=be.enabled,j=be.autoUpdate,Y=be.needsUpdate,K=be.type;$e(),Wt.autoReset=T,be.enabled=H,be.autoUpdate=j,be.needsUpdate=Y,be.type=K}function Ce(T){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ot(T){let H=T.target;H.removeEventListener("dispose",ot),$t(H)}function $t(T){jn(T),Xe.remove(T)}function jn(T){let H=Xe.get(T).programs;H!==void 0&&(H.forEach(function(j){ie.releaseProgram(j)}),(T.isShaderMaterial||T.isNodeMaterial)&&ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,j,Y,K,Ee){H===null&&(H=Ve);let Oe=K.isMesh&&K.matrixWorld.determinantAffine()<0,Te=Od(T,H,j,Y,K);Me.setMaterial(Y,Oe);let Le=j.index,We=1;if(Y.wireframe===!0){if(Le=X.getWireframeAttribute(j),Le===void 0)return;We=2}let je=j.drawRange,gt=j.attributes.position,ze=je.start*We,pt=(je.start+je.count)*We;Ee!==null&&(ze=Math.max(ze,Ee.start*We),pt=Math.min(pt,(Ee.start+Ee.count)*We)),Le!==null?(ze=Math.max(ze,0),pt=Math.min(pt,Le.count)):gt!=null&&(ze=Math.max(ze,0),pt=Math.min(pt,gt.count));let qt=pt-ze;if(qt<0||qt===1/0)return;Ae.setup(K,Y,Te,j,Le);let It,Ct=ee;if(Le!==null&&(It=w.get(Le),Ct=ue,Ct.setIndex(It)),K.isMesh)Y.wireframe===!0?(Me.setLineWidth(Y.wireframeLinewidth*at()),Ct.setMode(V.LINES)):Ct.setMode(V.TRIANGLES);else if(K.isLine){let _n=Y.linewidth;_n===void 0&&(_n=1),Me.setLineWidth(_n*at()),K.isLineSegments?Ct.setMode(V.LINES):K.isLineLoop?Ct.setMode(V.LINE_LOOP):Ct.setMode(V.LINE_STRIP)}else K.isPoints?Ct.setMode(V.POINTS):K.isSprite&&Ct.setMode(V.TRIANGLES);if(K.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))Ct.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let _n=K._multiDrawStarts,Be=K._multiDrawCounts,Cn=K._multiDrawCount,Mt=Le?w.get(Le).bytesPerElement:1,fs=Xe.get(Y).currentProgram.getUniforms();for(let yn=0;yn<Cn;yn++)fs.setValue(V,"_gl_DrawID",yn),Ct.render(_n[yn]/Mt,Be[yn])}else if(K.isInstancedMesh)Ct.renderInstances(ze,qt,K.count);else if(j.isInstancedBufferGeometry){let _n=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Be=Math.min(j.instanceCount,_n);Ct.renderInstances(ze,qt,Be)}else Ct.render(ze,qt)};function Du(T,H,j,Y){U!==null&&T.isNodeMaterial&&U.setObject(Y,T),re===!0&&ne.setState(T,j,!1),T.transparent===!0&&T.side===tn&&T.forceSinglePass===!1?(T.side=en,T.needsUpdate=!0,Ir(T,H,Y),T.side=xi,T.needsUpdate=!0,Ir(T,H,Y),T.side=tn):Ir(T,H,Y)}this.compile=function(T,H,j=null){j===null&&(j=T),U!==null&&U.renderStart(T,H,j),b=te.get(j),b.init(H),_.push(b),j.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),T!==j&&T.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),ye=this.localClippingEnabled,re=ne.init(this.clippingPlanes,ye),re===!0&&ne.setGlobalState(this.clippingPlanes,H),U!==null&&be.render(b.state.shadowsArray,j,H);let Y=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ee=K.material;if(Ee)if(Array.isArray(Ee))for(let Oe=0;Oe<Ee.length;Oe++){let Te=Ee[Oe];Du(Te,j,H,K),Y.add(Te)}else Du(Ee,j,H,K),Y.add(Ee)}),b=_.pop(),U!==null&&U.renderEnd(),Y},this.compileAsync=function(T,H,j=null){let Y=this.compile(T,H,j);return new Promise(K=>{function Ee(){if(Y.forEach(function(Oe){let Le=Xe.get(Oe).currentProgram;(Le===void 0||Le.isReady())&&Y.delete(Oe)}),Y.size===0){K(T);return}setTimeout(Ee,10)}dt.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Hc=null;function Ud(T){Hc&&Hc(T)}function Nu(){us.stop()}function Uu(){us.start()}let us=new Bf;us.setAnimationLoop(Ud),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(T){Hc=T,fe.setAnimationLoop(T),T===null?us.stop():us.start()},fe.addEventListener("sessionstart",Nu),fe.addEventListener("sessionend",Uu),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(T,H);let j=fe.enabled===!0&&fe.isPresenting===!0,Y=A!==null&&(W===null||j)&&A.begin(R,W);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(H),H=fe.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,H,W),b=te.get(T,_.length),b.init(H),b.state.textureUnits=Qe.getTextureUnits(),_.push(b),pe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?ae.setFromArrayCamera(H):J.setFromProjectionMatrix(pe,Wn,H.reversedDepth),ye=this.localClippingEnabled,re=ne.init(this.clippingPlanes,ye),E=we.get(T,v.length),E.init(),v.push(E),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let Oe=R.xr.getDepthSensingMesh();Oe!==null&&Vc(Oe,H,-1/0,R.sortObjects)}Vc(T,H,0,R.sortObjects),E.finish(),U!==null&&U.updateLights(b.state.lightsArray),R.sortObjects===!0&&E.sort(Z,de),Je=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Je&&Fe.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),re===!0&&ne.beginShadows();let K=b.state.shadowsArray;if(be.render(K,T,H),re===!0&&ne.endShadows(),(Y&&A.hasRenderPass())===!1){let Oe=E.opaque,Te=E.transmissive;if(b.setupLights(),H.isArrayCamera){let Le=H.cameras;if(Te.length>0)for(let We=0,je=Le.length;We<je;We++){let gt=Le[We];Ou(Oe,Te,T,gt)}Je&&Fe.render(T);for(let We=0,je=Le.length;We<je;We++){let gt=Le[We];Fu(E,T,gt,gt.viewport)}}else Te.length>0&&Ou(Oe,Te,T,H),Je&&Fe.render(T),Fu(E,T,H)}W!==null&&N===0&&(Qe.updateMultisampleRenderTarget(W),Qe.updateRenderTargetMipmap(W)),Y&&A.end(R),T.isScene===!0&&T.onAfterRender(R,T,H),Ae.resetDefaultState(),G=-1,q=null,_.pop(),_.length>0?(b=_[_.length-1],Qe.setTextureUnits(b.state.textureUnits),re===!0&&ne.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,U!==null&&U.renderEnd()};function Vc(T,H,j,Y){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Oe=H.isArrayCamera?ae:J;if(!T.frustumCulled||T.intersectsFrustum(Oe)){Y&&ve.setFromMatrixPosition(T.matrixWorld).applyMatrix4(pe);let Te=he.update(T),Le=T.material;Le.visible&&E.push(T,Te,Le,j,ve.z,null,H)}}else if(T.isMesh||T.isLine||T.isPoints){let Oe=H.isArrayCamera?ae:J;if(!T.frustumCulled||T.intersectsFrustum(Oe)){let Te=he.update(T),Le=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ve.copy(T.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),ve.copy(Te.boundingSphere.center)),ve.applyMatrix4(T.matrixWorld).applyMatrix4(pe)),Array.isArray(Le)){let We=Te.groups;for(let je=0,gt=We.length;je<gt;je++){let ze=We[je],pt=Le[ze.materialIndex];pt&&pt.visible&&E.push(T,Te,pt,j,ve.z,ze,H)}}else Le.visible&&E.push(T,Te,Le,j,ve.z,null,H)}}}let Ee=T.children;for(let Oe=0,Te=Ee.length;Oe<Te;Oe++)Vc(Ee[Oe],H,j,Y)}function Fu(T,H,j,Y){let{opaque:K,transmissive:Ee,transparent:Oe}=T;b.setupLightsView(j),re===!0&&ne.setGlobalState(R.clippingPlanes,j),Y&&Me.viewport(Q.copy(Y)),K.length>0&&Wa(K,H,j),Ee.length>0&&Wa(Ee,H,j),Oe.length>0&&Wa(Oe,H,j),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Ou(T,H,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Y.id]===void 0){let ze=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Y.id]=new mn(1,1,{generateMipmaps:!0,type:ze?Ln:zn,minFilter:Fi,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Ee=b.state.transmissionRenderTarget[Y.id],Oe=Y.viewport||Q;Ee.setSize(Oe.z*R.transmissionResolutionScale,Oe.w*R.transmissionResolutionScale);let Te=R.getRenderTarget(),Le=R.getActiveCubeFace(),We=R.getActiveMipmapLevel();R.setRenderTarget(Ee),R.getClearColor($),le=R.getClearAlpha(),le<1&&R.setClearColor(16777215,.5),R.clear(),Je&&Fe.render(j);let je=R.toneMapping;R.toneMapping=Yn;let gt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),re===!0&&ne.setGlobalState(R.clippingPlanes,Y),Wa(T,j,Y),Qe.updateMultisampleRenderTarget(Ee),Qe.updateRenderTargetMipmap(Ee),dt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let pt=0,qt=H.length;pt<qt;pt++){let It=H[pt],{object:Ct,geometry:_n,material:Be,group:Cn}=It;if(Be.side===tn&&Ct.layers.test(Y.layers)){let Mt=Be.side;Be.side=en,Be.needsUpdate=!0,Bu(Ct,j,Y,_n,Be,Cn),Be.side=Mt,Be.needsUpdate=!0,ze=!0}}ze===!0&&(Qe.updateMultisampleRenderTarget(Ee),Qe.updateRenderTargetMipmap(Ee))}R.setRenderTarget(Te,Le,We),R.setClearColor($,le),gt!==void 0&&(Y.viewport=gt),R.toneMapping=je}function Wa(T,H,j){let Y=H.isScene===!0?H.overrideMaterial:null;for(let K=0,Ee=T.length;K<Ee;K++){let Oe=T[K],{object:Te,geometry:Le,group:We}=Oe,je=Oe.material;je.allowOverride===!0&&Y!==null&&(je=Y),Te.layers.test(j.layers)&&Bu(Te,H,j,Le,je,We)}}function Bu(T,H,j,Y,K,Ee){U!==null&&K.isNodeMaterial&&U.setObject(T,K),T.onBeforeRender(R,H,j,Y,K,Ee),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(R,H,j,Y,T,Ee),K.transparent===!0&&K.side===tn&&K.forceSinglePass===!1?(K.side=en,K.needsUpdate=!0,R.renderBufferDirect(j,H,Y,K,T,Ee),K.side=xi,K.needsUpdate=!0,R.renderBufferDirect(j,H,Y,K,T,Ee),K.side=tn):R.renderBufferDirect(j,H,Y,K,T,Ee),T.onAfterRender(R,H,j,Y,K,Ee)}function zu(T){let H=0;for(let j of T)j.texture!==null&&H++;return H}function Ir(T,H,j){H.isScene!==!0&&(H=Ve);let Y=Xe.get(T),K=b.state.lights,Ee=b.state.shadowsArray,Oe=K.state.version,Te=ie.getParameters(T,K.state,Ee,H,j,b.state.lightProbeGridArray),Le=ie.getProgramCacheKey(Te),We=Y.programs;Y.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?H.environment:null,Y.fog=H.fog;let je=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Y.envMap=L.get(T.envMap||Y.environment,je),Y.envMapRotation=Y.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,We===void 0&&(T.addEventListener("dispose",ot),We=new Map,Y.programs=We,Y.programVariants=new Map);let gt=We.get(Le);if(gt!==void 0){if(Y.currentProgram===gt&&Y.lightsStateVersion===Oe)return Hu(T,Te),gt}else Te.uniforms=ie.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,j,Te),T.onBeforeCompile(Te,R),gt=ie.acquireProgram(Te,Le),We.set(Le,gt),Y.uniforms=Te.uniforms;let ze=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ze.clippingPlanes=ne.uniform),Hu(T,Te),Y.needsLights=zd(T),Y.lightsStateVersion=Oe,Y.needsLights&&(ze.ambientLightColor.value=K.state.ambient,ze.sunLights.value=K.state.sun,ze.sunLightShadows.value=K.state.sunShadow,ze.directionalLights.value=K.state.directional,ze.directionalLightShadows.value=K.state.directionalShadow,ze.spotLights.value=K.state.spot,ze.spotLightShadows.value=K.state.spotShadow,ze.rectAreaLights.value=K.state.rectArea,ze.ltc_1.value=K.state.rectAreaLTC1,ze.ltc_2.value=K.state.rectAreaLTC2,ze.pointLights.value=K.state.point,ze.pointLightShadows.value=K.state.pointShadow,ze.hemisphereLights.value=K.state.hemi,ze.sunShadowMatrix.value=K.state.sunShadowMatrix,ze.sunShadowCascade.value=K.state.sunShadowCascade,ze.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ze.spotLightMatrix.value=K.state.spotLightMatrix,ze.spotLightMap.value=K.state.spotLightMap,ze.pointShadowMatrix.value=K.state.pointShadowMatrix),Y.numLightProbeGrids=zu(b.state.lightProbeGridArray),Y.currentProgram=gt,Y.uniformsList=null,gt}function Fd(T,H,j,Y,K){let Ee=Xe.get(T),Oe=Ee.currentProgram.id+","+Y+","+K,Te=Ee.programVariants.get(Oe);return Te===void 0?(Te=Ir(T,H,j),Ee.programVariants.set(Oe,Te)):(Ee.currentProgram=Te,Ee.uniformsList=null,Ee.outputColorSpace=Y,Ee.toneMapping=K),Te}function ku(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=_r.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function Hu(T,H){let j=Xe.get(T);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function Od(T,H,j,Y,K){H.isScene!==!0&&(H=Ve),Qe.resetTextureUnits();let Ee=H.fog,Oe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?H.environment:null,Te=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:xt.workingColorSpace,Le=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,We=L.get(Y.envMap||Oe,Le),je=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,gt=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),ze=!!j.morphAttributes.position,pt=!!j.morphAttributes.normal,qt=!!j.morphAttributes.color,It=Yn;Y.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(It=R.toneMapping);let Ct=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,_n=Ct!==void 0?Ct.length:0,Be=Xe.get(Y),Cn=b.state.lights;if(re===!0&&(ye===!0||T!==q)){let Nt=T===q&&Y.id===G;ne.setState(Y,T,Nt)}let Mt=!1,fs=!1;Y.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==Cn.state.version||K.isBatchedMesh&&Be.batching===!1||!K.isBatchedMesh&&Be.batching===!0||K.isBatchedMesh&&Be.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Be.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Be.instancing===!1||!K.isInstancedMesh&&Be.instancing===!0||K.isSkinnedMesh&&Be.skinning===!1||!K.isSkinnedMesh&&Be.skinning===!0||K.isInstancedMesh&&Be.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Be.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Be.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Be.instancingMorph===!1&&K.morphTexture!==null||Be.envMap!==We||Y.fog===!0&&Be.fog!==Ee||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ne.numPlanes||Be.numIntersection!==ne.numIntersection)||Be.vertexAlphas!==je||Be.vertexTangents!==gt||Be.morphTargets!==ze||Be.morphNormals!==pt||Be.morphColors!==qt||Be.morphTargetsCount!==_n||Be.numLightProbeGrids!==zu(b.state.lightProbeGridArray)?Mt=!0:(Be.outputColorSpace!==Te||Be.toneMapping!==It)&&(fs=!0):(Mt=!0,Be.__version=Y.version);let yn=Be.currentProgram;(Mt===!0||fs===!0)&&(yn=fs===!0?Fd(Y,H,K,Te,It):Ir(Y,H,K),U&&Y.isNodeMaterial&&U.onUpdateProgram(Y,yn,Be));let qa=!1,qi=!1,ds=!1,_t=yn.getUniforms(),ln=Be.uniforms;if(Me.useProgram(yn.program)&&(qa=!0,qi=!0,ds=!0),Y.id!==G&&(G=Y.id,qi=!0),qa||q!==T){Me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),_t.setValue(V,"projectionMatrix",T.projectionMatrix),_t.setValue(V,"viewMatrix",T.matrixWorldInverse);let Qt=_t.map.cameraPosition;Qt!==void 0&&Qt.setValue(V,Ne.setFromMatrixPosition(T.matrixWorld)),Rt.logarithmicDepthBuffer&&_t.setValue(V,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&_t.setValue(V,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,qi=!0,ds=!0)}if(Be.needsLights&&(Cn.state.sunShadowMap.length>0&&_t.setValue(V,"sunShadowMap",Cn.state.sunShadowMap,Qe),Cn.state.directionalShadowMap.length>0&&_t.setValue(V,"directionalShadowMap",Cn.state.directionalShadowMap,Qe),Cn.state.spotShadowMap.length>0&&_t.setValue(V,"spotShadowMap",Cn.state.spotShadowMap,Qe),Cn.state.pointShadowMap.length>0&&_t.setValue(V,"pointShadowMap",Cn.state.pointShadowMap,Qe)),K.isSkinnedMesh){_t.setOptional(V,K,"bindMatrix"),_t.setOptional(V,K,"bindMatrixInverse");let Nt=K.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),_t.setValue(V,"boneTexture",Nt.boneTexture,Qe))}K.isBatchedMesh&&(_t.setOptional(V,K,"batchingTexture"),_t.setValue(V,"batchingTexture",K._matricesTexture,Qe),_t.setOptional(V,K,"batchingIdTexture"),_t.setValue(V,"batchingIdTexture",K._indirectTexture,Qe),_t.setOptional(V,K,"batchingColorTexture"),K._colorsTexture!==null&&_t.setValue(V,"batchingColorTexture",K._colorsTexture,Qe));let Qn=j.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&B.update(K,j,yn),(qi||Be.receiveShadow!==K.receiveShadow)&&(Be.receiveShadow=K.receiveShadow,_t.setValue(V,"receiveShadow",K.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&H.environment!==null&&(ln.envMapIntensity.value=H.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=Zv()),qi){if(_t.setValue(V,"toneMappingExposure",R.toneMappingExposure),Be.needsLights&&Bd(ln,ds),Ee&&Y.fog===!0&&Se.refreshFogUniforms(ln,Ee),Se.refreshMaterialUniforms(ln,Y,z,P,b.state.transmissionRenderTarget[T.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Nt=y,Qt=0;for(let oi of b.state.lightProbeGridArray)oi.texture!==null&&(Nt.textures[Qt]=oi.texture,Nt.min[Qt]=oi.boundingBox.min,Nt.max[Qt]=oi.boundingBox.max,Nt.resolution[Qt]=oi.resolution,Nt.intensity[Qt]=oi.intensity,Qt++);for(let oi in Nt)Nt[oi].length=Qt;ln.probesSH.value=Nt.textures,ln.probesMin.value=Nt.min,ln.probesMax.value=Nt.max,ln.probesResolution.value=Nt.resolution,ln.probesIntensity.value=Nt.intensity}_r.upload(V,ku(Be),ln,Qe)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(_r.upload(V,ku(Be),ln,Qe),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&_t.setValue(V,"center",K.center),_t.setValue(V,"modelViewMatrix",K.modelViewMatrix),_t.setValue(V,"normalMatrix",K.normalMatrix),_t.setValue(V,"modelMatrix",K.matrixWorld),Y.uniformsGroups!==void 0){let Nt=Y.uniformsGroups;for(let Qt=0,oi=Nt.length;Qt<oi;Qt++){let Gu=Nt[Qt];Re.update(Gu,yn),Re.bind(Gu,yn)}}return yn}function Bd(T,H){T.ambientLightColor.needsUpdate=H,T.sunLights.needsUpdate=H,T.sunLightShadows.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function zd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(T,H,j){let Y=Xe.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Xe.get(T.texture).__webglTexture=H,Xe.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let j=Xe.get(T);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,j=0){W=T,O=H,N=j;let Y=null,K=!1,Ee=!1;if(T){let Te=Xe.get(T);if(Te.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(V.FRAMEBUFFER,Te.__webglFramebuffer),Q.copy(T.viewport),se.copy(T.scissor),me=T.scissorTest,Me.viewport(Q),Me.scissor(se),Me.setScissorTest(me),G=-1;return}else if(Te.__webglFramebuffer===void 0)Qe.setupRenderTarget(T);else if(Te.__hasExternalTextures)Qe.rebindTextures(T,Xe.get(T.texture).__webglTexture,Xe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let je=T.depthTexture;if(Te.__boundDepthTexture!==je){if(je!==null&&Xe.has(je)&&(T.width!==je.image.width||T.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(T)}}let Le=T.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Ee=!0);let We=Xe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(We[H])?Y=We[H][j]:Y=We[H],K=!0):T.samples>0&&Qe.useMultisampledRTT(T)===!1?Y=Xe.get(T).__webglMultisampledFramebuffer:Array.isArray(We)?Y=We[j]:Y=We,Q.copy(T.viewport),se.copy(T.scissor),me=T.scissorTest}else Q.copy(oe).multiplyScalar(z).round(),se.copy(_e).multiplyScalar(z).round(),me=De;if(j!==0&&(Y=F),Me.bindFramebuffer(V.FRAMEBUFFER,Y)&&Me.drawBuffers(T,Y),Me.viewport(Q),Me.scissor(se),Me.setScissorTest(me),K){let Te=Xe.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+H,Te.__webglTexture,j)}else if(Ee){let Te=H;for(let Le=0;Le<T.textures.length;Le++){let We=Xe.get(T.textures[Le]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Le,We.__webglTexture,j,Te)}}else if(T!==null&&j!==0){let Te=Xe.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Te.__webglTexture,j)}G=-1};function Vu(T){let H=Xe.get(T);return(H.__readFormat!==T.format||H.__readType!==T.type)&&(H.__readFormat=T.format,H.__readType=T.type,H.__formatReadable=Rt.textureFormatReadable(T.format),H.__typeReadable=Rt.textureTypeReadable(T.type)),H}this.readRenderTargetPixels=function(T,H,j,Y,K,Ee,Oe,Te=0){if(!(T&&T.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(Le=Le[Oe]),Array.isArray(Le)&&(Le=Le[0]),Le){let We=Me.getBoundFramebuffer(V.READ_FRAMEBUFFER);Me.bindFramebuffer(V.READ_FRAMEBUFFER,Le);try{let je=T.textures[Te],gt=je.format,ze=je.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Te);let pt=Vu(je);if(pt.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pt.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-Y&&j>=0&&j<=T.height-K&&V.readPixels(H,j,Y,K,ge.convert(gt),ge.convert(ze),Ee)}finally{Me.bindFramebuffer(V.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(T,H,j,Y,K,Ee,Oe,Te=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(Le=Le[Oe]),Array.isArray(Le)&&(Le=Le[0]),Le)if(H>=0&&H<=T.width-Y&&j>=0&&j<=T.height-K){let We=Me.getBoundFramebuffer(V.READ_FRAMEBUFFER);Me.bindFramebuffer(V.READ_FRAMEBUFFER,Le);let je=T.textures[Te],gt=je.format,ze=je.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Te);let pt=Vu(je);if(pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,qt),V.bufferData(V.PIXEL_PACK_BUFFER,Ee.byteLength,V.STREAM_READ),V.readPixels(H,j,Y,K,ge.convert(gt),ge.convert(ze),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Me.bindFramebuffer(V.READ_FRAMEBUFFER,We);let It=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await of(V,It,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,qt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ee),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(qt),V.deleteSync(It),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,j=0){let Y=Math.pow(2,-j),K=Math.floor(T.image.width*Y),Ee=Math.floor(T.image.height*Y),Oe=H!==null?H.x:0,Te=H!==null?H.y:0;Qe.setTexture2D(T,0),Me.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,j,0,0,Oe,Te,K,Ee),Me.unbindTexture()},this.copyTextureToTexture=function(T,H,j=null,Y=null,K=0,Ee=0){let Oe,Te,Le,We,je,gt,ze,pt,qt,It=T.isCompressedTexture?T.mipmaps[Ee]:T.image;if(j!==null)Oe=j.max.x-j.min.x,Te=j.max.y-j.min.y,Le=j.isBox3?j.max.z-j.min.z:1,We=j.min.x,je=j.min.y,gt=j.isBox3?j.min.z:0;else{let _t=Math.pow(2,-K);Oe=Math.floor(T.width*_t),Te=Math.floor(T.height*_t),T.isDataArrayTexture?Le=It.depth:T.isData3DTexture?Le=Math.floor(It.depth*_t):Le=1,We=0,je=0,gt=0}Y!==null?(ze=Y.x,pt=Y.y,qt=Y.z):(ze=0,pt=0,qt=0);let Ct=ge.convert(H.format),_n=ge.convert(H.type),Be;H.isData3DTexture?(Qe.setTexture3D(H,0),Be=V.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Qe.setTexture2DArray(H,0),Be=V.TEXTURE_2D_ARRAY):(Qe.setTexture2D(H,0),Be=V.TEXTURE_2D),Me.activeTexture(V.TEXTURE0),Me.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,H.flipY),Me.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Me.pixelStorei(V.UNPACK_ALIGNMENT,H.unpackAlignment);let Cn=Me.getParameter(V.UNPACK_ROW_LENGTH),Mt=Me.getParameter(V.UNPACK_IMAGE_HEIGHT),fs=Me.getParameter(V.UNPACK_SKIP_PIXELS),yn=Me.getParameter(V.UNPACK_SKIP_ROWS),qa=Me.getParameter(V.UNPACK_SKIP_IMAGES);Me.pixelStorei(V.UNPACK_ROW_LENGTH,It.width),Me.pixelStorei(V.UNPACK_IMAGE_HEIGHT,It.height),Me.pixelStorei(V.UNPACK_SKIP_PIXELS,We),Me.pixelStorei(V.UNPACK_SKIP_ROWS,je),Me.pixelStorei(V.UNPACK_SKIP_IMAGES,gt);let qi=T.isDataArrayTexture||T.isData3DTexture,ds=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let _t=Xe.get(T),ln=Xe.get(H),Qn=Xe.get(_t.__renderTarget),Nt=Xe.get(ln.__renderTarget);Me.bindFramebuffer(V.READ_FRAMEBUFFER,Qn.__webglFramebuffer),Me.bindFramebuffer(V.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Qt=0;Qt<Le;Qt++)qi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Xe.get(T).__webglTexture,K,gt+Qt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Xe.get(H).__webglTexture,Ee,qt+Qt)),V.blitFramebuffer(We,je,We+Oe,je+Te,ze,pt,ze+Oe,pt+Te,V.DEPTH_BUFFER_BIT,V.NEAREST);Me.bindFramebuffer(V.READ_FRAMEBUFFER,null),Me.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||Xe.has(T)){let _t=Xe.get(T),ln=Xe.get(H);Me.bindFramebuffer(V.READ_FRAMEBUFFER,k),Me.bindFramebuffer(V.DRAW_FRAMEBUFFER,C);for(let Qn=0;Qn<Le;Qn++)qi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,_t.__webglTexture,K,gt+Qn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,_t.__webglTexture,K),ds?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ln.__webglTexture,Ee,qt+Qn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ln.__webglTexture,Ee),K!==0?V.blitFramebuffer(We,je,We+Oe,je+Te,ze,pt,ze+Oe,pt+Te,V.COLOR_BUFFER_BIT,V.NEAREST):ds?V.copyTexSubImage3D(Be,Ee,ze,pt,qt+Qn,We,je,Oe,Te):V.copyTexSubImage2D(Be,Ee,ze,pt,We,je,Oe,Te);Me.bindFramebuffer(V.READ_FRAMEBUFFER,null),Me.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ds?T.isDataTexture||T.isData3DTexture?V.texSubImage3D(Be,Ee,ze,pt,qt,Oe,Te,Le,Ct,_n,It.data):H.isCompressedArrayTexture?V.compressedTexSubImage3D(Be,Ee,ze,pt,qt,It.width,It.height,Le,Ct,It.data):V.texSubImage3D(Be,Ee,ze,pt,qt,Oe,Te,Le,Ct,_n,It):T.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ee,ze,pt,Oe,Te,Ct,_n,It.data):T.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ee,ze,pt,It.width,It.height,Ct,It.data):V.texSubImage2D(V.TEXTURE_2D,Ee,ze,pt,Oe,Te,Ct,_n,It);Me.pixelStorei(V.UNPACK_ROW_LENGTH,Cn),Me.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Mt),Me.pixelStorei(V.UNPACK_SKIP_PIXELS,fs),Me.pixelStorei(V.UNPACK_SKIP_ROWS,yn),Me.pixelStorei(V.UNPACK_SKIP_IMAGES,qa),Ee===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&V.generateMipmap(Be),Me.unbindTexture()},this.initRenderTarget=function(T){Xe.get(T).__webglFramebuffer===void 0&&Qe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Qe.setTextureCube(T,0):T.isData3DTexture?Qe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Qe.setTexture2DArray(T,0):Qe.setTexture2D(T,0),Me.unbindTexture()},this.resetState=function(){O=0,N=0,W=null,Me.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var Ra=i=>new ke(i),Lt={uT:{value:0},uW:{value:0},uKeyDir:{value:new D(-.45,.75,.5).normalize()},uKeyCol:{value:Ra("#c4d2ff")},uAmb:{value:Ra("#3a4380")},uRimCol:{value:Ra("#8ea4ff")},uRed:{value:new it(0,1,0,0)},uBlue:{value:new it(0,1,0,0)},uColA:{value:new D(1,.055,.1)},uColB:{value:new D(.06,.34,1)},uFlash:{value:0},uFogNear:{value:Ra("#0e1330")},uFogFar:{value:Ra("#1e2250")},uFogD:{value:.0125},uRift:{value:0},uClear:{value:0},uRes:{value:new ce(1920,1080)}},kt=`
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
`,wt=`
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
`,Et=(i={})=>({...Lt,...i});var Kv="varying vec2 vU; void main(){vU=uv; gl_Position=vec4(position.xy,0.,1.);}",ht=i=>({value:i});function rn(i,e=!0){return new Ot({transparent:!0,depthWrite:!1,side:tn,...i,blending:ol,blendSrc:e?Di:ga,blendDst:e?Di:Ni,blendSrcAlpha:ll,blendDstAlpha:e?Di:Ni})}var nc=class{constructor(e,{samples:t=4}={}){this.r=e,this.cam=new pr(-1,1,1,-1,0,1),this.quad=new lt(new Xn(2,2)),this.quad.frustumCulled=!1,this.scene=new ys,this.scene.add(this.quad);let n=(r={})=>new mn(4,4,{type:Ln,depthBuffer:!1,...r});this.main=n({depthBuffer:!0,samples:t}),this.main.depthTexture=new ai(4,4),this.main.depthTexture.type=kn,this.fx=n(),this.down=Array.from({length:6},()=>n()),this.up=Array.from({length:5},()=>n()),this.prevVP=new Ge,this.vp=new Ge,this.has=!1,this.p={blur:ht(1),radial:ht(0),focus:ht(new ce(.5,.5)),waves:ht([0,1,2].map(()=>new it)),lens:ht(new it(.5,.5,0,.1)),bloom:ht(.85),exposure:ht(1),ca:ht(0),impact:ht(0),impA:ht(new ke(0,0,0)),impB:ht(new ke(1,1,1)),impT:ht(.35),lines:ht(0),lineCol:ht(new ke(1,1,1)),flash:ht(0),flashCol:ht(new ke(1,1,1)),fade:ht(0),bars:ht(.128),grain:ht(.032),split:ht(0),desat:ht(0),hazard:ht(0),tintL:ht(new D(1,1,1)),drops:ht(0)};let s=this.p;this.mFx=this.mat({tC:ht(null),tD:ht(null),uInv:ht(new Ge),uPrev:ht(this.prevVP),uNF:ht(new ce(.1,400)),uRes:Lt.uRes,uT:Lt.uT,uBlur:s.blur,uRadial:s.radial,uFocus:s.focus,uWaves:s.waves,uLens:s.lens,uSplit:s.split,uInkK:ht(1)},`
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
        gl_FragColor=vec4(max(c,0.),c0.a); }`),this.mPre=this.mat({tC:ht(null),uPx:ht(new ce)},`uniform sampler2D tC; uniform vec2 uPx;
      vec3 s(vec2 o){ vec3 c=min(texture2D(tC,vU+o*uPx).rgb,vec3(18.)); float l=max(c.r,max(c.g,c.b)); return c*smoothstep(.55,1.25,l)/(1.+l*.04); }
      void main(){ gl_FragColor=vec4((s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.25,1.); }`),this.mDown=this.mat({tC:ht(null),uPx:ht(new ce)},`uniform sampler2D tC; uniform vec2 uPx; vec3 s(float x,float y){return texture2D(tC,vU+vec2(x,y)*uPx).rgb;}
      void main(){ vec3 c=s(0.,0.)*.125+(s(-2.,-2.)+s(2.,-2.)+s(-2.,2.)+s(2.,2.))*.03125+(s(-2.,0.)+s(2.,0.)+s(0.,-2.)+s(0.,2.))*.0625+(s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.))*.125; gl_FragColor=vec4(c,1.);} `),this.mUp=this.mat({tC:ht(null),tB:ht(null),uPx:ht(new ce),uK:ht(1)},`uniform sampler2D tC,tB; uniform vec2 uPx; uniform float uK; vec3 s(float x,float y){return texture2D(tC,vU+vec2(x,y)*uPx).rgb;}
      void main(){ vec3 c=s(0.,0.)*.25+(s(-1.,0.)+s(1.,0.)+s(0.,-1.)+s(0.,1.))*.125+(s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.))*.0625; gl_FragColor=vec4(texture2D(tB,vU).rgb+c*uK,1.);} `),this.mFin=this.mat({tC:ht(null),tB:ht(null),uRes:Lt.uRes,uT:Lt.uT,uFlashL:Lt.uFlash,uBloom:s.bloom,uExp:s.exposure,uCA:s.ca,uImp:s.impact,uA:s.impA,uB:s.impB,uImpT:s.impT,uLines:s.lines,uLineCol:s.lineCol,uFocus:s.focus,uFl:s.flash,uFlCol:s.flashCol,uFade:s.fade,uBars:s.bars,uGrain:s.grain,uSplit:s.split,uDesat:s.desat,uDrops:s.drops},`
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
        gl_FragColor=vec4(c,1.); }`)}mat(e,t){return new Ot({uniforms:e,vertexShader:Kv,fragmentShader:`precision highp float; varying vec2 vU; ${kt}
${t}`,depthTest:!1,depthWrite:!1,blending:Li})}resize(e,t){this.w=e,this.h=t,this.main.setSize(e,t),this.fx.setSize(e,t),Lt.uRes.value.set(e,t);let n=e,s=t;this.down.forEach((r,a)=>{n=Math.max(2,n>>1),s=Math.max(2,s>>1),r.setSize(n,s),a<5&&this.up[a].setSize(n,s)})}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam)}render(e,t=null,{cut:n=!1,dtScale:s=1}={}){let{mFx:r,mPre:a,mDown:o,mUp:l,mFin:h,down:c,up:u}=this;this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),(n||!this.has)&&this.prevVP.copy(this.vp),this.has=!0;let f=r.uniforms;f.tC.value=this.main.texture,f.tD.value=this.main.depthTexture,f.uInv.value.copy(this.vp).invert(),f.uNF.value.set(e.near,e.far);let d=this.p.blur.value;this.p.blur.value=d*s,this.pass(r,this.fx),this.p.blur.value=d;let m=this.fx,g=(p,x)=>p.value.set(1/x.width,1/x.height);a.uniforms.tC.value=m.texture,g(a.uniforms.uPx,m),this.pass(a,c[0]);for(let p=1;p<6;p++)o.uniforms.tC.value=c[p-1].texture,g(o.uniforms.uPx,c[p-1]),this.pass(o,c[p]);m=c[5];for(let p=4;p>=0;p--)l.uniforms.tC.value=m.texture,l.uniforms.tB.value=c[p].texture,l.uniforms.uK.value=1,g(l.uniforms.uPx,m),this.pass(l,u[p]),m=u[p];h.uniforms.tC.value=this.fx.texture,h.uniforms.tB.value=u[0].texture,this.pass(h,t),this.prevVP.copy(this.vp)}};var Hn=Math.PI*2,OM=Math.PI/180,rt=(i,e=0,t=1)=>i<e?e:i>t?t:i,Ue=(i,e,t)=>i+(e-i)*t,Ie=(i,e,t)=>{let n=rt((t-i)/(e-i));return n*n*(3-2*n)};var an=(i,e,t=6)=>e<i?0:Math.exp(-(e-i)*t),Ca={lin:i=>i,io:i=>i*i*(3-2*i),in:i=>i*i*i,out:i=>1-Math.pow(1-i,3),snap:i=>1-Math.pow(1-i,5),whip:i=>i<.5?16*i**5:1-Math.pow(-2*i+2,5)/2,back:i=>1+2.2*Math.pow(i-1,3)+1.2*Math.pow(i-1,2),hold:()=>0};function on(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Tt=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},Ht=(i,e=0)=>{let t=Math.floor(i),n=i-t,s=n*n*(3-2*n);return Ue(Tt(t+e*57),Tt(t+1+e*57),s)*2-1};function Vt(i){return e=>{if(e<=i[0][0])return i[0][1];for(let t=1;t<i.length;t++)if(e<i[t][0]){let[n,s]=i[t-1],[r,a,o="io"]=i[t];return Ue(s,a,Ca[o]((e-n)/(r-n)))}return i[i.length-1][1]}}var La=["hips","spine","chest","neck","head","armL","foreL","fistL","openL","thighL","shinL","footL","armR","foreR","fistR","openR","thighR","shinR","footR"],Gt=Object.fromEntries(La.map((i,e)=>[i,e])),Qf={hipY:.97,spineY:1.07,chestY:1.22,neckY:1.455,headY:1.525,shX:.175,shY:1.415,hipX:.092,hipJ:.935,uArm:.285,fArm:.255,thigh:.43,shin:.42,ankle:.085};function $v(i={}){let e={...Qf,...i},t=e,n=e.hipJ-e.thigh,s=e.shY-e.uArm-e.fArm,r={hips:[0,t.hipY,0],spine:[0,t.spineY,0],chest:[0,t.chestY,0],neck:[0,t.neckY,-.008],head:[0,t.headY,.004]};for(let[a,o]of[["L",1],["R",-1]])r["arm"+a]=[o*t.shX,t.shY,0],r["fore"+a]=[o*t.shX,t.shY-t.uArm,0],r["fist"+a]=r["open"+a]=[o*t.shX,s,0],r["thigh"+a]=[o*t.hipX,t.hipJ,0],r["shin"+a]=[o*t.hipX,n,0],r["foot"+a]=[o*t.hipX,t.ankle,0];return{D:e,REST:r,head:i.head??Jv}}var Jv=1.12,br=$v(),jv=br.REST,lc={p:[0,0,0],yaw:[0],tilt:[0,0,0],hip:[0,0,0],hr:[0,0,0],sp:[0,0,0],hd:[0,0,0],hl:[.07,-.5,.06],hr_:[.07,-.5,.06],el:[.45,-.3,-.85],er:[.45,-.3,-.85],sd:[.1,-.35,.9],fl:[.13,0,.02,.25,0],fr:[.13,0,-.04,.35,0],kn:[.18,.18],two:[0],open:[0,0],plant:[1],limp:[0]},xu=Object.keys(lc),et=(i={},e=lc)=>{let t={};for(let n of xu)t[n]=(i[n]??e[n]).slice();return t};function vu(i,e,t,n){for(let s of xu){let r=i[s],a=e[s],o=n[s];for(let l=0;l<o.length;l++)o[l]=r[l]+(a[l]-r[l])*t}return n}var un=()=>new D,Sr=()=>new Ge,Us=Sr(),rc=Sr(),kM=new cn,Qv=new hn(0,0,0,"YXZ"),e_=un(),ic=un(),t_=un(),Ns=un(),oc=un(),is=un(),gu=un(),Pa=un(),Kf=new D(1,1,1),$f=new D(1e-4,1e-4,1e-4),ac=(i,e,t=1)=>i.makeRotationFromEuler(Qv.set(e[0]*t,e[1]*t,e[2]*t)),sc=(i,e,t,n,s)=>i.copy(e).multiply(Us.makeTranslation(t[0],t[1],t[2])).multiply(ac(rc,n,s));function Jf(i,e,t,n){return is.subVectors(e,t).normalize(),gu.copy(n).addScaledVector(is,-n.dot(is)).normalize(),oc.crossVectors(is,gu),i.makeBasis(oc,is,gu).setPosition(e)}function jf(i,e,t,n,s,r,a,o,l){Ns.subVectors(s,n);let h=rt(Ns.length(),Math.abs(r-a)+.02,(r+a)*.998);Ns.normalize(),Pa.copy(o).addScaledVector(Ns,-o.dot(Ns)).normalize();let c=(r*r+h*h-a*a)/(2*r*h),u=Math.sqrt(Math.max(0,1-c*c)),f=t_.copy(n).addScaledVector(Ns,r*c).addScaledVector(Pa,r*u).clone();t.copy(n).addScaledVector(Ns,h),Pa.multiplyScalar(l),Jf(i,n,f,Pa),Jf(e,f,t,Pa)}var Ia=class{constructor(e=1,t=br){this.scale=e,this.body=t,this.m=La.map(()=>Sr()),this.base=Sr(),this.sword=Sr(),this.end=un()}get(e){return this.m[Gt[e]]}point(e,t,n=un()){return n.set(t[0],t[1],t[2]).applyMatrix4(this.get(e))}solve(e){let{m:t,base:n}=this,s=this.scale,r=this.body.D,a=this.body.head;n.makeTranslation(e.p[0],e.p[1],e.p[2]).multiply(Us.makeRotationY(e.yaw[0])).multiply(Us.makeScale(s,s,s));let o=r.hipY+e.hip[1];if(e.plant[0]>.5){let u=(r.thigh+r.shin)*.985;for(let[f,d]of[[e.fl,1],[e.fr,-1]]){let m=f[0]*d-(e.hip[0]+r.hipX*d),g=f[2]-e.hip[2],p=Math.sqrt(Math.max(.04,u*u-m*m-g*g))+r.ankle+f[1]+(r.hipY-r.hipJ);o=Math.min(o,p)}}n.multiply(Us.makeTranslation(e.hip[0],o,e.hip[2])).multiply(ac(rc,e.tilt));let l=t[Gt.hips].copy(n).multiply(ac(rc,e.hr));n.multiply(Us.makeTranslation(-e.hip[0],-o,-e.hip[2])),sc(t[Gt.spine],l,[0,r.spineY-r.hipY,0],e.sp,.45);let h=sc(t[Gt.chest],t[Gt.spine],[0,r.chestY-r.spineY,0],e.sp,.55);sc(t[Gt.neck],h,[0,r.neckY-r.chestY,-.008],e.hd,.35),sc(t[Gt.head],t[Gt.neck],[0,r.headY-r.neckY,.012],e.hd,.65).scale(ic.set(a,a,a)),this.arm("R",-1,e.hr_,e.er,e,null);let c=e.two[0]>.01?e_.set(0,-.075,-.115).applyMatrix4(t[Gt.fistR]).clone():null;return this.arm("L",1,e.hl,e.el,e,c),this.leg("L",1,e.fl,e.kn[0]),this.leg("R",-1,e.fr,e.kn[1]),this}arm(e,t,n,s,r,a){let{m:o}=this,l=o[Gt.chest],h=this.scale,c=this.body.D,u=Math.hypot(n[0],n[1],n[2])||1,f=rt(n[1]/u+.2)*.045,d=un().set(t*(c.shX+rt(n[0]/u)*.01),c.shY-c.chestY+f,rt(n[2]/u)*.03).applyMatrix4(l),m=un().set(t*(c.shX+n[0]),c.shY-c.chestY+n[1],n[2]).applyMatrix4(l);if(a){let S=ic.subVectors(d,a).normalize().multiplyScalar(.075*h).add(a);m.lerp(S,r.two[0])}let g=un().set(t*s[0],s[1],s[2]).transformDirection(l);jf(o[Gt["arm"+e]],o[Gt["fore"+e]],this.end,d,m,c.uArm*h,c.fArm*h,g,-1);let p=o[Gt["fore"+e]],x=Sr();if(is.setFromMatrixColumn(p,1).normalize(),e==="R"||r.two[0]>.5){let S=un().set(-r.sd[0],r.sd[1],r.sd[2]).normalize().transformDirection(l),y=un().copy(is).addScaledVector(S,-is.dot(S));y.lengthSq()<.05&&y.setFromMatrixColumn(p,2).negate().addScaledVector(S,0),y.addScaledVector(S,-y.dot(S)).normalize(),oc.crossVectors(y,S),x.makeBasis(oc,y,S)}else x.extractRotation(p);x.setPosition(this.end).multiply(Us.makeScale(h,h,h));let M=r.open[e==="L"?0:1]>.5;o[Gt["fist"+e]].copy(x).scale(M?$f:Kf),o[Gt["open"+e]].copy(x).scale(M?Kf:$f),e==="R"&&this.sword.copy(x).multiply(Us.makeTranslation(0,-.075,0));for(let S of["arm","fore"])o[Gt[S+e]].scale(ic.set(h,h,h))}leg(e,t,n,s){let{m:r,base:a}=this,o=this.scale,l=this.body.D,h=un().set(t*l.hipX,l.hipJ-l.hipY,0).applyMatrix4(r[Gt.hips]),c=un().set(t*n[0],l.ankle+n[1],n[2]).applyMatrix4(a),u=t*n[3],f=un().set(Math.sin(u)*.8+t*s,.12,Math.cos(u)).transformDirection(a);jf(r[Gt["thigh"+e]],r[Gt["shin"+e]],this.end,h,c,l.thigh*o,l.shin*o,f,1),r[Gt["foot"+e]].copy(a).setPosition(this.end).multiply(ac(rc,[n[4],u,0]));for(let d of["thigh","shin"])r[Gt[d+e]].scale(ic.set(o,o,o))}};var n_=`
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
}`,i_=`
precision highp float;
${kt}${wt}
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
}`,s_=`
precision highp float; ${wt} varying vec3 vN, vP, vC, vAux, vR; uniform vec3 uInk; uniform float uMask;
void main(){ vec3 c=mix(uInk,vC*.10,.5); bool skin=vAux.x>4.5&&vAux.x<5.5||vAux.x>1.5&&vAux.x<2.5; if(skin) c=vec3(.10,.022,.035);
 c+=uFlash*vec3(.03,.03,.06); gl_FragColor=vec4(applyFog(c,vP),uMask); }`;function Da({outline:i=!1,cloth:e=0,uniforms:t={}}={}){let n=Et({uHair:{value:new D},uSmear:{value:new D},uWind:{value:.3},uWindDir:{value:new D(1,.1,.2)},uGlow:{value:0},uCharge:{value:0},uFade:{value:1},uSelf:{value:new ce(1,1)},uMask:{value:0},uGlowCol:{value:new ke("#ff2a3a")},uFace:{value:null},uFaceUv:{value:new D(1,1,0)},uChin:{value:0},uEye:{value:0},uCrack:{value:0},uShade:{value:new D(.4,.38,.62)},uLine:{value:1.7},uInk:{value:new ke("#05050c")},uInner:{value:new ke("#5d0c1e")},uTrim:{value:new ke("#c3122f")},uTatter:{value:0},uTrimI:{value:.4},...t}),s=new Ot({uniforms:n,vertexShader:n_,side:i?en:e?tn:xi,fragmentShader:i?s_:i_.replace("uTrimCol()",e?"uTrim":"uGlowCol"),defines:{...i?{OUTLINE:1}:{},...e?{CLOTH:e}:{}}});return s.uniforms=n,s}var cc=1536,hc=1344,ed=.18,uc=cc/ed,td=-.005,nd=[ed,hc/uc,td],id={calm:{open:.82,brow:.35,my:0,mo:0,mw:1,smirk:0,teeth:0,gx:0,gy:0},closed:{open:.02,brow:.1,mo:0,mw:.9,smirk:0,teeth:0,gx:0,gy:0},focus:{open:.72,brow:.85,mo:0,mw:.95,smirk:0,teeth:0,gx:0,gy:0},fierce:{open:1,brow:1.15,mo:.3,mw:1.15,smirk:0,teeth:1,gx:0,gy:0},shout:{open:1.12,brow:1.25,mo:1,mw:1.15,smirk:0,teeth:.7,gx:0,gy:0},smirk:{open:.68,brow:.55,mo:0,mw:1.1,smirk:1,teeth:0,gx:0,gy:0},shock:{open:1.3,brow:-.4,mo:.35,mw:.7,smirk:0,teeth:0,gx:0,gy:0},pain:{open:.35,brow:1.1,mo:.35,mw:1.1,smirk:.2,teeth:1,gx:0,gy:-.1},tired:{open:.55,brow:.5,mo:.08,mw:.85,smirk:0,teeth:0,gx:0,gy:-.1}},fc=class{constructor(e){this.look=e,this.cv=document.createElement("canvas"),this.cv.width=cc,this.cv.height=hc,this.g=this.cv.getContext("2d"),this.tex=new ws(this.cv),this.tex.colorSpace=dn,this.tex.anisotropy=8,this.tex.generateMipmaps=!0,this.tex.minFilter=Fi,this.key=""}update(e,t=0){let n=r=>Math.round((e[r]??0)*24),s=["open","brow","mo","mw","smirk","teeth","gx","gy"].map(n).join()+Math.round(t*4);s!==this.key&&(this.key=s,this.draw(e,t),this.tex.needsUpdate=!0)}draw(e,t){let{g:n,look:s}=this;n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,cc,hc),n.setTransform(uc,0,0,-uc,cc/2,hc+td*uc),n.lineCap=n.lineJoin="round",this.shade(n);for(let r of[1,-1])n.save(),n.scale(r,1),this.eye(n,e,r),n.restore();this.nose(n),this.mouth(n,e),t>.1&&this.scratches(n,t)}shade(e){let t=this.look;e.fillStyle=t.skinShade,e.globalAlpha=.85,e.beginPath(),e.moveTo(-.09,.16),e.lineTo(-.09,.085);for(let[n,s]of t.fringe)e.lineTo(n,s);e.lineTo(.09,.085),e.lineTo(.09,.16),e.fill();for(let n of[1,-1])e.beginPath(),e.moveTo(n*.012,.106),e.quadraticCurveTo(n*.016,.094,n*.0135,.082),e.quadraticCurveTo(n*.02,.09,n*.021,.1),e.fill(),e.beginPath(),e.moveTo(n*.078,.075),e.quadraticCurveTo(n*.058,.055,n*.036,.018),e.quadraticCurveTo(n*.05,.02,n*.08,.05),e.fill();e.globalAlpha=1}eye(e,t,n){let s=this.look,r=t.open,a=rt(t.brow,-.5,1.3),o=.0955,l=[.0185,o-.0035-a*.001],h=[.0565,o+.0035+s.tilt],c=Ue(-.006,.0105,rt(r,0,1.3)),u=Ue(-.0065,-.0098,rt(r)),f=()=>{e.moveTo(...l),e.bezierCurveTo(.023,o+c*.8-a*.0022,.038,o+c*1.35,h[0],h[1])};if(r>.12){e.save(),e.beginPath(),f(),e.quadraticCurveTo(.052,o+u*.85,.04,o+u),e.quadraticCurveTo(.027,o+u*1.02,...l),e.clip(),e.fillStyle=s.sclera,e.fillRect(0,0,.09,.15);let m=.0375+t.gx*.009*n,g=o+2e-4+t.gy*.006,p=.0088,x=.0112,M=e.createLinearGradient(0,g+x,0,g-x);s.iris.forEach((S,y)=>M.addColorStop(y/(s.iris.length-1),S)),e.fillStyle=s.irisRim,ss(e,m,g,p*1.09,x*1.07),e.fillStyle=M,ss(e,m,g,p*.95,x*.94),e.strokeStyle=s.fibre,e.lineWidth=35e-5;for(let S=0;S<26;S++){let y=S/26*6.283,E=.5,b=.8+.12*Math.sin(S*5);e.beginPath(),e.moveTo(m+Math.cos(y)*p*E,g+Math.sin(y)*x*E),e.lineTo(m+Math.cos(y)*p*b,g+Math.sin(y)*x*b),e.stroke()}e.fillStyle=s.pupil,s.slit?ss(e,m,g,.0019,.0066):ss(e,m,g,.0034,.0045),e.strokeStyle=s.iris[s.iris.length-1],e.lineWidth=5e-4,e.beginPath(),e.ellipse(m,g,.0052,.0068,0,0,7),e.stroke(),e.globalAlpha=.45,e.fillStyle="#141433",e.beginPath(),f(),e.lineTo(h[0],h[1]-.004),e.bezierCurveTo(.038,o+c*1.35-.0058,.023,o+c*.8-.006,l[0],l[1]-.001),e.fill(),e.globalAlpha=1,e.fillStyle="#ffffff",ss(e,m-.0034*n,g+.0046,.0023,.0029),e.globalAlpha=.8,ss(e,m+.0036*n,g-.0052,.0013,.0015),e.globalAlpha=1,e.restore()}e.fillStyle=s.lash,e.beginPath(),f(),e.lineTo(h[0]+.0052,h[1]+.0042),e.lineTo(h[0]+5e-4,h[1]+.0044),e.bezierCurveTo(.044,o+c*1.35+.0036,.026,o+c*.95+.0026-a*.0022,l[0]-.0012,l[1]+2e-4),e.fill(),e.beginPath(),e.moveTo(h[0]-.006,h[1]+.001),e.lineTo(h[0]+.0036,h[1]-.0014),e.lineTo(h[0]-.001,h[1]+.003),e.fill(),e.strokeStyle=s.lash,e.lineWidth=9e-4,e.beginPath(),e.moveTo(h[0]-.0015,h[1]-.002),e.quadraticCurveTo(.05,o+u*.95,.038,o+u*1.02),e.stroke(),e.globalAlpha=.5,e.lineWidth=6e-4,e.beginPath(),e.moveTo(.038,o+u*1.02),e.quadraticCurveTo(.03,o+u,.025,o+u*.8),e.stroke(),e.strokeStyle=s.crease,e.globalAlpha=.9,e.lineWidth=9e-4,e.beginPath(),e.moveTo(.0225,o+c*.9+.004-a*.003),e.bezierCurveTo(.032,o+c+.0078-a*.0015,.046,o+c+.0076,.056,h[1]+.0066),e.stroke(),e.globalAlpha=1;let d=o+.0185+c*.25;e.fillStyle=s.brow,e.beginPath(),e.moveTo(.0125,d-.0035-a*.0062),e.lineTo(.0145,d+.0014-a*.0058),e.quadraticCurveTo(.036,d+.0082-a*5e-4,.0655,d+.0035+a*.0032),e.quadraticCurveTo(.04,d+.0036-a*.001,.0125,d-.0035-a*.0062),e.fill(),a>.7&&(e.strokeStyle=s.crease,e.lineWidth=8e-4,e.globalAlpha=(a-.7)*1.6,e.beginPath(),e.moveTo(.004,d+.002),e.quadraticCurveTo(.0065,d-.004,.005,d-.0095),e.stroke(),e.globalAlpha=1)}nose(e){let t=this.look;e.fillStyle=t.skinShade,e.beginPath(),e.moveTo(-5e-4,.0665),e.lineTo(-.0072,.0565),e.quadraticCurveTo(-.004,.0535,.001,.0545),e.fill(),e.strokeStyle=t.crease,e.lineWidth=9e-4,e.beginPath(),e.moveTo(-.0062,.0562),e.quadraticCurveTo(-.0035,.0545,-8e-4,.0552),e.stroke(),e.fillStyle=t.skinHi,ss(e,.0012,.0628,.0011,.0018)}mouth(e,t){let n=this.look,s=.0315,r=.0165*t.mw,a=t.smirk*.0042,o=t.brow>.6?.0018:6e-4;if(t.mo>.05){let l=t.mo*.0175,h=t.teeth,c=()=>{e.beginPath(),e.moveTo(-r,s-o),e.quadraticCurveTo(-r*.5,s+.0035+l*.18,0,s+.0022+l*.15),e.quadraticCurveTo(r*.5,s+.0035+l*.18,r,s-o+a),e.bezierCurveTo(r*.95,s-l*.9,r*.6,s-l*1.15,0,s-l*1.12),e.bezierCurveTo(-r*.6,s-l*1.15,-r*.95,s-l*.9,-r,s-o),e.closePath()};if(e.fillStyle="#2a0a18",c(),e.fill(),e.save(),c(),e.clip(),e.fillStyle="#9b3040",ss(e,0,s-l*1.15,r*.6,l*.5),e.fillStyle="#f2f3fa",e.fillRect(-r,s+.0045+l*.2-.004-.003*h-l*.12,2*r,.02),h>.5&&(e.fillRect(-r,s-l*1.3,2*r,l*.42+.0015),t.mo<.5)){e.fillRect(-r,s-l*1.2,2*r,l*1.6),e.strokeStyle="#6a5068",e.lineWidth=6e-4,e.beginPath(),e.moveTo(-r,s-l*.35),e.lineTo(r,s-l*.35);for(let u=-4;u<=4;u++)e.moveTo(u*r*.22,s+l),e.lineTo(u*r*.22,s-l*1.2);e.globalAlpha=.45,e.stroke(),e.globalAlpha=1}e.restore(),e.strokeStyle=n.lash,e.lineWidth=.0011,c(),e.stroke()}else e.strokeStyle=n.lash,e.lineWidth=.0012,e.beginPath(),e.moveTo(-r*.85,s-o),e.quadraticCurveTo(-r*.2,s+.0014,r*.35,s+a*.35),e.quadraticCurveTo(r*.8,s+a*.7,r*.95,s-o+a*1.4),e.stroke(),e.lineWidth=.0019,e.beginPath(),e.moveTo(-r*.85,s-o),e.lineTo(-r*.72,s-o*.6),e.stroke(),a>0&&(e.lineWidth=9e-4,e.beginPath(),e.moveTo(r*1.02,s+a*1.9),e.quadraticCurveTo(r*1.16,s+a,r*1.05,s-.001),e.stroke());e.strokeStyle=n.crease,e.globalAlpha=.55,e.lineWidth=9e-4,e.beginPath(),e.moveTo(-.0055,s-.0095-t.mo*.018),e.quadraticCurveTo(0,s-.0112-t.mo*.018,.0055,s-.0095-t.mo*.018),e.stroke(),e.globalAlpha=1}scratches(e,t){e.lineCap="butt";let n=(s,r,a,o,l)=>{let h=-(o-r),c=a-s,u=Math.hypot(h,c),f=(s+a)/2+h/u*l,d=(r+o)/2+c/u*l;e.beginPath(),e.moveTo(s,r),e.quadraticCurveTo(f,d,a,o),e.quadraticCurveTo((s+a)/2-h/u*l,(r+o)/2-c/u*l,s,r),e.fill()};e.fillStyle="#a3142c",n(.036,.068,.061,.0585,.0014),t>.5&&(n(-.05,.063,-.034,.0535,.0012),n(-.047,.057,-.037,.0505,9e-4),e.fillRect(.044,.0545,.0011,.0095)),t>.8&&(n(.0185,.0245,.0225,.0115,.0011),n(-.012,.1255,-.032,.1305,.0013))}},ss=(i,e,t,n,s)=>{i.beginPath(),i.ellipse(e,t,n,s,0,0,7),i.fill()};var r_=1/60,dc=class{constructor({cols:e,rows:t,length:n,anchor:s,outward:r,flare:a=.5,colors:o,tatter:l=0,trimI:h=.3,wind:c=1,stiff:u=.35,pinRows:f=1,shared:d,lengthAt:m=()=>1,drag:g=.985}){Object.assign(this,{cols:e,rows:t,length:n,anchor:s,outward:r,flare:a,wind:c,stiff:u,pinRows:f,lengthAt:m,drag:g});let p=e*t;this.p=new Float32Array(p*3),this.o=new Float32Array(p*3),this.nrm=new Float32Array(p*3);let x=this.geo=new At,M=[],S=[],y=[],E=[],b=new ke(o.outer);for(let v=0;v<t;v++)for(let _=0;_<e;_++)M.push(b.r,b.g,b.b),S.push(0,1,0),y.push(_/(e-1),v/(t-1));for(let v=0;v<t-1;v++)for(let _=0;_<e-1;_++){let A=v*e+_;E.push(A,A+e,A+1,A+1,A+e,A+e+1)}x.setAttribute("position",new Ft(this.p,3).setUsage(Bi)),x.setAttribute("normal",new Ft(this.nrm,3).setUsage(Bi));for(let[v,_,A]of[["aColor",M,3],["aAux",S,3],["aUv",y,2]])x.setAttribute(v,new Ye(_,A));x.setIndex(E),this.mat=Da({cloth:e,uniforms:{...d,uInner:{value:new ke(o.inner)},uTrim:{value:new ke(o.trim)},uTatter:{value:l},uTrimI:{value:h}}}),this.mesh=new lt(x,this.mat),this.mesh.frustumCulled=!1,this.rest=new Float32Array(e),this.a=new D,this.b=new D,this.seed=Math.random}pin(e){let{p:t,o:n,cols:s,a:r,b:a}=this;for(let o=0;o<s;o++){let l=o/(s-1);this.anchor(e,l,r),this.outward(e,l,a);let h=this.length*this.lengthAt(l)/(this.rows-1)*e.scale;for(let c=0;c<this.pinRows;c++){let u=(c*s+o)*3,f=c*h;n[u]=t[u]=r.x+a.x*f,n[u+1]=t[u+1]=r.y+a.y*f,n[u+2]=t[u+2]=r.z+a.z*f}}}reset(e){let{p:t,o:n,cols:s,rows:r,a,b:o}=this;for(let l=0;l<s;l++){let h=l/(s-1);this.anchor(e,h,a),this.outward(e,h,o);let c=this.length*this.lengthAt(h)/(r-1)*e.scale;for(let u=0;u<r;u++){let f=(u*s+l)*3,d=u*c;n[f]=t[f]=a.x+o.x*d*.35,n[f+1]=t[f+1]=a.y-d*.93,n[f+2]=t[f+2]=a.z+o.z*d*.35}}for(let l=0;l<s-1;l++)this.anchor(e,l/(s-1),a),this.anchor(e,(l+1)/(s-1),o),this.rest[l]=a.distanceTo(o)}step(e,t,n,s,r,a=.02){let{p:o,o:l,cols:h,rows:c}=this,u=r_*s,f=9.8*u*u*.9,d=h*c,m=Math.pow(this.drag,s);for(let g=this.pinRows*h;g<d;g++){let p=g*3,x=Math.floor(g/h)/c,M=g%h,S=this.wind*u*u*(.4+x)*(6+5*Ht(n*2.3+M*.22-x*1.5,3)+3*Ht(n*6.1+M*.5-x*3,5)),y=(o[p]-l[p])*m,E=(o[p+1]-l[p+1])*m,b=(o[p+2]-l[p+2])*m;l[p]=o[p],l[p+1]=o[p+1],l[p+2]=o[p+2],o[p]+=y+t.x*S,o[p+1]+=E-f+t.y*S,o[p+2]+=b+t.z*S+Ht(n*3+M*.7-x*4,9)*u*u*5*this.wind}this.pin(e);for(let g=0;g<5;g++){for(let p=0;p<c;p++)for(let x=0;x<h;x++){let M=p*h+x,S=this.length*this.lengthAt(x/(h-1))/(c-1)*e.scale;p+1<c&&this.link(M,M+h,S,p<this.pinRows?0:.5,1),p+2<c&&this.link(M,M+2*h,S*2,p<this.pinRows?0:.5,this.stiff),x+1<h&&p>=this.pinRows&&this.link(M,M+1,this.rest[x]*(1+this.flare*p/c),.5,.9)}for(let p=this.pinRows*h;p<d;p++){let x=p*3;o[x+1]<a&&(o[x+1]=a,l[x]=o[x]*.5+l[x]*.5,l[x+2]=o[x+2]*.5+l[x+2]*.5);for(let M of r)a_(o,x,M)}}}link(e,t,n,s,r){let a=this.p;e*=3,t*=3;let o=a[t]-a[e],l=a[t+1]-a[e+1],h=a[t+2]-a[e+2],c=Math.sqrt(o*o+l*l+h*h)||1e-6,u=(c-n)/c*r,f=1-s;a[e]+=o*u*s,a[e+1]+=l*u*s,a[e+2]+=h*u*s,a[t]-=o*u*f,a[t+1]-=l*u*f,a[t+2]-=h*u*f}commit(){let{p:e,nrm:t,cols:n,rows:s}=this;for(let r=0;r<s;r++)for(let a=0;a<n;a++){let o=(r*n+Math.max(0,a-1))*3,l=(r*n+Math.min(n-1,a+1))*3,h=(Math.max(0,r-1)*n+a)*3,c=(Math.min(s-1,r+1)*n+a)*3,u=(r*n+a)*3,f=e[c]-e[h],d=e[c+1]-e[h+1],m=e[c+2]-e[h+2],g=e[l]-e[o],p=e[l+1]-e[o+1],x=e[l+2]-e[o+2],M=d*x-m*p,S=m*g-f*x,y=f*p-d*g,E=Math.hypot(M,S,y)||1;t[u]=M/E,t[u+1]=S/E,t[u+2]=y/E}this.geo.attributes.position.needsUpdate=this.geo.attributes.normal.needsUpdate=!0}};function a_(i,e,t){let{a:n,b:s,r}=t,a=s.x-n.x,o=s.y-n.y,l=s.z-n.z,h=((i[e]-n.x)*a+(i[e+1]-n.y)*o+(i[e+2]-n.z)*l)/(a*a+o*o+l*l);h=h<0?0:h>1?1:h;let c=i[e]-n.x-a*h,u=i[e+1]-n.y-o*h,f=i[e+2]-n.z-l*h,d=Math.sqrt(c*c+u*u+f*f);if(d<r&&d>1e-5){let m=(r-d)/d;i[e]+=c*m,i[e+1]+=u*m,i[e+2]+=f*m}}var St={cloth:0,armor:1,skin:2,hair:3,glow:4,face:5,leather:6},Kn=(i,e,t)=>new D(i,e,t),wr=class{constructor(){this.pos=[],this.nor=[],this.col=[],this.aux=[],this.si=[],this.sw=[],this.idx=[]}vert(e,t,n,s=n.w,r=0,a=n.color){this.pos.push(e.x,e.y,e.z),this.nor.push(t.x,t.y,t.z);let o=new ke(a);this.col.push(o.r,o.g,o.b),this.aux.push(n.mat??0,n.fold??0,r);let l=[0,0,0,0],h=[0,0,0,0];return s.slice(0,4).forEach(([c,u],f)=>{l[f]=Gt[c],h[f]=u}),this.si.push(...l),this.sw.push(...h),this.pos.length/3-1}patch(e,t,n,s,r,a){let o=e.map(()=>Kn(0,0,0)),l=Kn(),h=Kn();for(let[u,f,d]of t){l.subVectors(e[f],e[u]),h.subVectors(e[d],e[u]);let m=l.cross(h);o[u].add(m),o[f].add(m),o[d].add(m)}let c=this.pos.length/3;e.forEach((u,f)=>this.vert(u,o[f].normalize(),n,s?s(u,f):n.w,r?r(u,f):0,a?a(u,f):n.color));for(let u of t)this.idx.push(u[0]+c,u[1]+c,u[2]+c)}tube(e,t,n=16,s={}){let r=[],a=[],o=[];t.forEach(h=>{for(let c=0;c<n;c++)r.push(Na(h,c/n*Math.PI*2)),a.push(h.w??e.w)});let l=t.length;for(let h=0;h<l-1;h++)for(let c=0;c<n;c++){let u=h*n+c,f=h*n+(c+1)%n,d=u+n,m=f+n;o.push([u,d,f],[f,d,m])}for(let[h,c]of[[0,!1],[l-1,!0]]){if(s.open)break;let u=t[h],f=r.length;r.push(Kn(u.cx??0,u.y,u.cz??0)),a.push(u.w??e.w);for(let d=0;d<n;d++){let m=h*n+d,g=h*n+(d+1)%n;o.push(c?[f,g,m]:[f,m,g])}}return this.patch(r,o,e,(h,c)=>a[c],null,s.color),t}shell(e,t,n,s,r=.012,a={}){let o=[],l=[],h=[],c=(g,p)=>g*(s+1)+p;for(let g=0;g<=n;g++)for(let p=0;p<=s;p++)h.push(t(g/n,p/s));let u=h.map((g,p)=>{let x=Math.floor(p/(s+1)),M=p%(s+1),S=h[c(Math.min(n,x+1),M)].clone().sub(h[c(Math.max(0,x-1),M)]),y=h[c(x,Math.min(s,M+1))].clone().sub(h[c(x,Math.max(0,M-1))]);return S.cross(y).normalize()}),f=a.flip?-1:1;h.forEach((g,p)=>{let x=Math.floor(p/(s+1)),M=p%(s+1),S=x===0||M===0||x===n||M===s;o.push(g.clone().addScaledVector(u[p],f*(S?0:r*.8)))});let d=o.length;h.forEach((g,p)=>o.push(g.clone().addScaledVector(u[p],-f*r)));let m=(g,p,x,M)=>a.flip?l.push([g,x,p],[p,x,M]):l.push([g,p,x],[p,M,x]);for(let g=0;g<n;g++)for(let p=0;p<s;p++){let x=c(g,p),M=c(g+1,p),S=c(g,p+1),y=c(g+1,p+1);m(x,M,S,y),m(d+M,d+x,d+y,d+S)}for(let g=0;g<n;g++)m(c(g+1,0),c(g,0),d+c(g+1,0),d+c(g,0)),m(c(g,s),c(g+1,s),d+c(g,s),d+c(g+1,s));for(let g=0;g<s;g++)m(c(0,g),c(0,g+1),d+c(0,g),d+c(0,g+1)),m(c(n,g+1),c(n,g),d+c(n,g+1),d+c(n,g));this.patch(o,l,e,a.w,null,a.color)}line(e,t,n,s,r=.004,a,o=!1){let l=[],h=[],c=[];t.forEach((f,d)=>{let m=t[Math.max(0,d-1)],p=t[Math.min(t.length-1,d+1)].clone().sub(m).cross(n[d]).normalize(),x=s*(o?1-Math.abs(d/(t.length-1)*2-1)**3:1)*.5,M=f.clone().addScaledVector(n[d],r);if(l.push(M.clone().addScaledVector(p,x),M.clone().addScaledVector(p,-x)),c.push(a?.[d]??e.w,a?.[d]??e.w),d){let S=d*2;h.push([S-2,S-1,S],[S-1,S+1,S],[S-2,S,S-1],[S-1,S,S+1])}});let u=this.pos.length/3;l.forEach((f,d)=>this.vert(f,n[d>>1],e,c[d])),h.forEach(f=>this.idx.push(...f.map(d=>d+u)))}tubeLine(e,t,n,s,r=.004,a=6){let o=[],l=[],h=[];for(let c=0;c<n.length-1;c++)for(let u=0;u<=a;u++){if(u===a&&c<n.length-2)continue;let f=Ue(n[c][0],n[c+1][0],u/a),d=Ue(n[c][1],n[c+1][1],u/a),{p:m,n:g,w:p}=o_(t,f,d);o.push(m),l.push(g),h.push(p)}this.line(e,o,l,s,r,h)}lock(e,t,n,s,r,a={}){let o=t.length,l=this.pos.length/3,h=a.taper??(m=>Math.pow(1-m,.85)*(.5+.75*Math.min(1,m*2.6))),c=Kn(),u=Kn(),f=Kn();e={...e,fold:e.mat===St.hair?(this.locks=(this.locks||0)+.618)%1:e.fold},t.forEach((m,g)=>{let p=g/(o-1),x=Math.max(.02,h(p));if(c.subVectors(t[Math.min(o-1,g+1)],t[Math.max(0,g-1)]).normalize(),u.subVectors(m,r),a.up&&u.add(a.up),u.addScaledVector(c,-u.dot(c)).normalize(),f.crossVectors(c,u),a.twist){let b=Math.cos(a.twist*p),v=Math.sin(a.twist*p),_=u.clone().multiplyScalar(b).addScaledVector(f,v);f.multiplyScalar(b).addScaledVector(u,-v),u.copy(_)}let M=n*x*.5,S=s*x,y=(a.flex??0)*Math.pow(Math.max(0,p-.15)/.85,1.7),E=[[0,1],[.62,.62],[1,0],[.5,-.5],[-.5,-.5],[-1,0],[-.62,.62]];for(let[b,v]of E){let _=m.clone().addScaledVector(f,b*M).addScaledVector(u,v*S),A=u.clone().multiplyScalar(v*.9+.35).addScaledVector(f,b*.85).normalize();this.vert(_,A,e,e.w,y,a.tip&&p>.6?new ke(e.color).lerp(new ke(a.tip),(p-.6)/.4):e.color)}});let d=7;for(let m=0;m<o-1;m++)for(let g=0;g<d;g++){let p=l+m*d+g,x=l+m*d+(g+1)%d,M=p+d,S=x+d;this.idx.push(p,x,M,x,S,M)}}ellipsoid(e,t,n,s=12,r=8,a){let o=[],l=[];for(let h=0;h<=r;h++)for(let c=0;c<s;c++){let u=h/r*Math.PI,f=c/s*Math.PI*2,d=Kn(Math.sin(u)*Math.sin(f)*n[0],Math.cos(u)*n[1],Math.sin(u)*Math.cos(f)*n[2]);a&&d.applyMatrix4(a),o.push(d.add(Kn(...t)))}for(let h=0;h<r;h++)for(let c=0;c<s;c++){let u=h*s+c,f=h*s+(c+1)%s;l.push([u,u+s,f],[f,u+s,f+s])}this.patch(o,l,e)}finger(e,t,n){let s=[],r=[];t.forEach((l,h)=>{let c=t[Math.min(t.length-1,h+1)].clone().sub(t[Math.max(0,h-1)]).normalize(),u=Math.abs(c.x)>.8?Kn(0,1,0):Kn(1,0,0),f=u.clone().cross(c).normalize(),d=c.clone().cross(f),m=n*(h===t.length-1?.55:1-h*.06);for(let g=0;g<6;g++){let p=g/6*Math.PI*2;s.push(l.clone().addScaledVector(f,Math.cos(p)*m).addScaledVector(d,Math.sin(p)*m))}});for(let l=0;l<t.length-1;l++)for(let h=0;h<6;h++){let c=l*6+h,u=l*6+(h+1)%6;r.push([c,u,c+6],[u,u+6,c+6])}let o=s.length;s.push(t[t.length-1].clone());for(let l=0;l<6;l++)r.push([o-6+l,o-6+(l+1)%6,o]);this.patch(s,r,e)}build(){let e=new At,t=(n,s,r)=>e.setAttribute(n,new Ye(s,r));return t("position",this.pos,3),t("normal",this.nor,3),t("aColor",this.col,3),t("aAux",this.aux,3),t("skinWeight",this.sw,4),e.setAttribute("skinIndex",new $i(this.si,4)),e.setIndex(this.idx),e}};function Na(i,e){let t=i.n??2,n=Math.cos(e),s=Math.sin(e),r=Math.sign(s)*Math.pow(Math.abs(s),2/t)*i.rx,a=Math.sign(n)*Math.pow(Math.abs(n),2/t)*(n<0?i.rb??i.rz:i.rz);return Kn((i.cx??0)+r,i.y,(i.cz??0)+a)}function o_(i,e,t){let n=0;for(;n<i.length-2&&t<i[n+1].y;)n++;let s=i[n],r=i[n+1],a=rt((s.y-t)/(s.y-r.y||1)),o=(c,u)=>Na(s,c).lerp(Na(r,c),u),l=o(e,a),h=o(e+.05,a).sub(o(e-.05,a)).cross(Na(r,e).sub(Na(s,e))).normalize().negate();return{p:l,n:h,w:(a<.5?s:r).w}}var yt=(i,e,t)=>[[i,1-t],[e,t]];var Fs=(i,e,t)=>new D(i,e,t),zi=1.523,pc=Fs(0,zi+.142,-.012),sd=[[.243,.004,0,.02],[.238,.03,.026,.046],[.226,.05,.05,.072],[.205,.066,.069,.092],[.18,.0745,.0795,.105],[.155,.078,.0835,.111],[.13,.0785,.0845,.109],[.112,.0778,.0835,.102],[.095,.0762,.0815,.093],[.08,.074,.0815,.082],[.065,.0705,.082,.068],[.05,.0655,.0818,.052],[.036,.0575,.082,.036],[.024,.0465,.0805,.018],[.013,.0325,.079,-.002],[.005,.0195,.0755,-.022],[0,.009,.068,-.04]];function mc(i,e,{jaw:t=1,cheek:n=1,neck:s=1,nose:r=1,brow:a=0,ear:o=1}={}){let h=[],c=[];sd.forEach(([f,d,m,g])=>{let p=rt((.085-f)/.06),x=Math.exp(-((f-.085)**2)/.0012),M=d*(1+(t-1)*p)*(1+(n-1)*x);for(let S=0;S<40;S++){let y=S/40*Math.PI*2,E=Math.cos(y),b=Math.sin(y),v=E>0?2.25:2,_=Math.sign(b)*Math.pow(Math.abs(b),2/v)*M,A=Math.sign(E)*Math.pow(Math.abs(E),2/v);if(A=0+(A>0?A*m:A*g),E>0){let R=Math.exp(-(_*_)/5e-5),I=Math.exp(-((f-.0605)**2)/9e-5)+.4*Math.exp(-((f-.08)**2)/3e-4);A+=R*I*.0125*r,a&&(A+=Math.exp(-((f-.118)**2)/12e-5-_*_/.004)*a),A-=Math.exp(-((Math.abs(_)-.036)**2)/22e-5-(f-.096)**2/16e-5)*.004,A+=Math.exp(-(_*_)/25e-5-(f-.031)**2/9e-5)*.003}h.push(Fs(_,zi+f,A))}});let u=sd.length;for(let f=0;f<u-1;f++)for(let d=0;d<40;d++){let m=f*40+d,g=f*40+(d+1)%40;c.push([m,m+40,g],[g,m+40,g+40])}i.patch(h,c,{color:e,mat:St.face,w:[["head",1]]});for(let f of[1,-1])i.ellipsoid({color:e,mat:St.skin,w:[["head",1]]},[f*.0805,zi+.082,-.012],[.009*o,.027*o,.016*o],10,6);i.tube({color:e,mat:St.skin,w:[["neck",1]]},[{y:zi+.055,rx:.045*s,rz:.044*s,cz:-.022,w:[["head",1]]},{y:zi+.012,rx:.044*s,rz:.043*s,cz:-.018,w:yt("head","neck",.5)},{y:zi-.04,rx:.047*s,rz:.044*s,cz:-.012},{y:zi-.09,rx:.066*s,rz:.05*s,cz:-.01,w:[["chest",1]]}],14)}function gc(i,e,t=.01){let n=[],s=[],o=pc;for(let l=0;l<=9;l++)for(let h=0;h<28;h++){let c=h/28*Math.PI*2,u=Math.max(0,Math.cos(c)),f=Math.abs(Math.sin(c)),d=2.35-u*1.15-f*.35,m=l/9*d;n.push(Fs(Math.sin(m)*Math.sin(c)*(.079+t),o.y+Math.cos(m)*(.101+t*1.2),o.z+Math.sin(m)*Math.cos(c)*(.098+t)+(Math.cos(c)<0?.002:0)))}for(let l=0;l<9;l++)for(let h=0;h<28;h++){let c=l*28+h,u=l*28+(h+1)%28;s.push([c,c+28,u],[u,c+28,u+28])}i.patch(n,s,{color:e,mat:St.hair,w:[["head",1]]})}var l_=(i,e,t=.012)=>Fs(Math.sin(e)*Math.sin(i)*(.079+t),pc.y+Math.cos(e)*(.101+t*1.2),pc.z+Math.sin(e)*Math.cos(i)*(.098+t));function xc(i,e,{az:t,el0:n,el1:s,dir:r,len:a,w:o,th:l=.012,droop:h=0,off:c=.013,flex:u=.5,sway:f=0,tip:d,n:m=9,daz:g=0,twist:p=0}){let x=[];for(let A=0;A<=4;A++){let R=A/4;x.push(l_(t+g*R,n+(s-n)*R,c+.006*Math.sin(R*Math.PI)))}let S=x[4].clone(),y=S.clone().sub(x[3]).normalize(),E=Fs(...r).normalize(),b=S.clone().addScaledVector(y,a*.28).addScaledVector(E,a*.78);b.y-=h*a*.3;let v=S.clone().addScaledVector(y,a*.38),_=b.clone().addScaledVector(E,-a*.34);_.y+=h*a*.12,_.x+=Math.sin(t*5)*f*a,v.x-=Math.sin(t*5)*f*a*.6;for(let A=1;A<=m;A++){let R=A/m,I=1-R;x.push(Fs(0,0,0).addScaledVector(S,I*I*I).addScaledVector(v,3*I*I*R).addScaledVector(_,3*I*R*R).addScaledVector(b,R*R*R))}i.lock(e,x,o,l,pc,{flex:u,tip:d,twist:p})}function vc(i,e,t,{body:n=br,size:s=1}={}){let r=n.D,a=s;for(let[o,l]of[["L",1],["R",-1]]){let h=l*r.shX,c=r.shY-r.uArm-r.fArm,u=(m,g,p)=>Fs(h+m*l*a,c+g*a,p*a),f={...e,w:[["fist"+o,1]]};i.ellipsoid(f,[h+l*.006,c-.05*a,.002],[.021*a,.046*a,.04*a],10,7);for(let m=0;m<4;m++){let g=.031-m*.0205;i.finger(f,[u(.014,-.07,g),u(.006,-.097,g),u(-.018,-.103,g),u(-.03,-.085,g),u(-.024,-.068,g)],.0112*a)}i.finger(f,[u(0,-.022,.034),u(-.016,-.052,.045),u(-.03,-.078,.032),u(-.034,-.09,.014)],.0118*a);let d={...e,w:[["open"+o,1]]};i.ellipsoid(d,[h,c-.048*a,0],[.015*a,.049*a,.038*a],10,7);for(let m=0;m<4;m++){let g=.029-m*.0195,p=(1.5-m)*.0135,x=[.076,.086,.079,.06][m];i.finger(d,[u(0,-.082,g),u(-.002,-.082-x*.42,g+p*.6),u(-.009,-.082-x*.78,g+p),u(-.02,-.082-x*(t?1.12:1),g+p*1.1)],.0102*a)}i.finger(d,[u(0,-.028,.03),u(-.008,-.052,.056),u(-.017,-.078,.069),u(-.022,-.098,.072)],.0112*a)}}var rs=(i,e,t)=>new D(i,e,t);var c_="#1a1b2b",rd="#24263a",h_="#c3122f",u_="#5d0c1e",f_="#15161f",ad="#1e1a22",d_="#565c74",od="#f3d3c4",ld={skin:od,skinShade:"#b87d86",skinHi:"#fff1e6",sclera:"#eef0f7",lash:"#0b0a12",brow:"#100f18",crease:"#8a4a55",pupil:"#1c0207",iris:["#3c0210","#a20d25","#ff3a3f","#ff9a7a"],irisRim:"#2a0009",fibre:"#ff7a66",tilt:.001,slit:!1,fringe:[[-.07,.112],[-.056,.098],[-.045,.116],[-.03,.104],[-.018,.118],[-.004,.092],[.008,.115],[.024,.108],[.036,.119],[.05,.1],[.064,.114]]};function cd(){let i=new wr;mc(i,od);let e={color:"#191a29",mat:St.hair,w:[["head",1]]},t=on(7);gc(i,"#0d0d16");let n=c=>xc(i,e,{tip:"#2a1020",...c});[[-1.02,.115,.036,-.35],[-.72,.088,.034,-.22],[-.44,.092,.034,-.05],[-.17,.112,.036,.1],[.1,.082,.032,-.16],[.36,.09,.034,.22],[.66,.098,.036,.2],[.98,.12,.036,.42]].forEach(([c,u,f,d])=>n({az:c*.95,el0:.35,el1:1.12,dir:[d+c*.12,-1,.34],len:u,w:f,th:.011,off:.02,flex:.12,twist:d}));for(let c of[1,-1])[[1.28,.15,.034,.12],[1.55,.135,.038,.02],[1.85,.125,.04,-.2]].forEach(([u,f,d,m])=>n({az:c*u,el0:.5,el1:1.42,dir:[c*.28,-1,m],len:f,w:d,flex:.2}));for(let c=0;c<11;c++){let u=c/10*2-1,f=Math.PI+u*1.8;n({az:f,el0:.2,el1:1.1+t()*.12,dir:[Math.sin(f)*.8,-.25-t()*.4,Math.cos(f)*.9],len:.115+t()*.05,w:.092,th:.024,flex:.2})}for(let c=0;c<11;c++){let u=c/10*2-1,f=Math.PI+u*1.5;n({az:f,el0:.9,el1:1.7+t()*.2,dir:[Math.sin(f)*.45,-.85,Math.cos(f)*.65],len:.11+t()*.05,w:.08,th:.02,flex:.25})}[[-1.45,.1,.9],[-1,.09,.8],[1.05,.085,.8],[1.5,.1,.9],[2,.11,.8],[2.6,.12,.7],[3.14,.12,.6],[-2.6,.115,.7],[-2,.12,.8]].forEach(([c,u,f])=>n({az:c,el0:.03,el1:f,dir:[Math.sin(c)*.95,-.12,Math.cos(c)*.8-.25],len:u,w:.098,th:.022,droop:.2,flex:.18,off:.015})),n({az:.35,el0:.03,el1:.35,dir:[.75,.35,-.2],len:.075,w:.03,th:.008,droop:.9,flex:.3}),n({az:-.5,el0:.03,el1:.35,dir:[-.8,.25,.1],len:.06,w:.026,th:.008,droop:.9,flex:.3});let s={color:c_,mat:St.cloth,fold:1,w:[["chest",1]]},r=i.tube(s,[{y:1.478,rx:.07,rz:.058,cz:-.012},{y:1.462,rx:.115,rz:.07,cz:-.012,n:2.2},{y:1.435,rx:.168,rz:.088,cz:-.01,n:2.4},{y:1.39,rx:.186,rz:.108,cz:-.004,n:2.5},{y:1.33,rx:.178,rz:.121,cz:0,n:2.5},{y:1.26,rx:.158,rz:.113,n:2.4,w:yt("chest","spine",.25)},{y:1.19,rx:.139,rz:.1,n:2.3,w:yt("chest","spine",.6)},{y:1.12,rx:.129,rz:.095,n:2.2,w:[["spine",1]]},{y:1.05,rx:.133,rz:.099,n:2.2,w:yt("spine","hips",.5)},{y:.98,rx:.148,rz:.11,n:2.2,w:[["hips",1]]},{y:.91,rx:.156,rz:.118,n:2.2,w:[["hips",1]]},{y:.87,rx:.13,rz:.1,w:[["hips",1]]}],28),a={color:h_,mat:St.glow,w:[["chest",1]]},o={color:"#07070d",mat:St.cloth,w:[["chest",1]]};for(let c of[1,-1])i.tubeLine({...s,color:rd,fold:0},r,[[c*.62,1.455],[c*.34,1.33],[c*.13,1.17],[c*.1,.93]],.03,.006,8),i.tubeLine(a,r,[[c*.5,1.452],[c*.225,1.33],[c*.045,1.17],[c*.03,.93]],.0055,.008,8),i.tubeLine(o,r,[[c*1.5,1.4],[c*1.15,1.25],[c*1.2,1.06]],.004,.003,6);((c,u,f,d,m)=>i.shell({color:d,mat:St.cloth,w:yt("chest","neck",.5)},(g,p)=>{let x=.62+p*(Math.PI*2-1.24),M=Math.cos(x),S=c+g*.026,y=u*(.82+.3*Math.max(0,M));return rs(Math.sin(x)*S*1.12,1.452+g*y-(1-Math.abs(M))*.006,-.014+Math.cos(x)*S*.98)},4,22,f,m))(.068,.098,.006,rd);for(let c of[1,-1]){let u=[],f=[];for(let d=0;d<=10;d++){let m=d/10,g=c*.62,p=.068+m*.026+.004;u.push(rs(Math.sin(g)*p*1.12,1.452+m*.098*1.06,-.014+Math.cos(g)*p*.98)),f.push(rs(Math.sin(g),0,Math.cos(g)))}i.line({...a,w:yt("chest","neck",.5)},u,f,.006,.004)}let h=(c,u,f,d)=>i.tube({color:d,mat:St.leather,w:[["hips",1]]},[{y:c+f,rx:u,rz:u*.76,n:2.2},{y:c+f*.5,rx:u+.006,rz:u*.76+.006,n:2.2},{y:c,rx:u+.003,rz:u*.76+.003,n:2.2}],26);h(1.005,.146,.034,"#2b2027"),h(.965,.157,.02,u_),i.shell({color:d_,mat:St.armor,w:[["hips",1]]},(c,u)=>rs((u-.5)*.05,1.045-c*.045,.122),1,1,.006,{flip:!0}),i.tubeLine({color:"#2b2027",mat:St.leather,w:[["chest",1]]},r,[[1.05,1.43],[.55,1.33],[0,1.2],[-.8,1.06]],.028,.012,7);for(let[c,u]of[["L",1],["R",-1]]){let f="arm"+c,d="fore"+c,m=u*.175,g=i.tube({...s,w:[[f,1]]},[{y:1.462,rx:.026,rz:.03,cx:m-u*.012},{y:1.448,rx:.05,rz:.054,cx:m-u*.006},{y:1.415,rx:.0615,rz:.0655,cx:m},{y:1.36,rx:.0565,rz:.062,cx:m},{y:1.28,rx:.049,rz:.054,cx:m},{y:1.18,rx:.047,rz:.05,cx:m,w:yt(f,d,.18)},{y:1.13,rx:.05,rz:.053,cx:m,w:yt(f,d,.5)},{y:1.08,rx:.046,rz:.05,cx:m,w:yt(f,d,.85)},{y:1.02,rx:.048,rz:.053,cx:m,w:[[d,1]]},{y:.96,rx:.053,rz:.06,cx:m,w:[[d,1]]},{y:.915,rx:.058,rz:.067,cx:m,w:[[d,1]]},{y:.913,rx:.045,rz:.054,cx:m,w:[[d,1]]}],16);for(let p of[.925])i.tubeLine({...a,w:[[d,1]]},g,Array.from({length:13},(x,M)=>[M/12*Math.PI*2,p]),.0065,.003,2);if(i.tubeLine({...a,w:[[f,1]]},g,[[u*1.57,1.44],[u*1.57,1.17]],.005,.003,10),i.tube({color:"#17131b",mat:St.leather,w:[[d,1]]},[{y:.935,rx:.034,rz:.036,cx:m},{y:.895,rx:.029,rz:.032,cx:m},{y:.865,rx:.026,rz:.033,cx:m}],12),u<0)for(let p=0;p<2;p++)i.shell({color:p?"#262a3d":"#343a52",mat:St.armor,w:[[f,.7],["chest",.3]]},(x,M)=>{let S=(M-.5)*2.5,y=.071+p*.004+x*.012;return rs(m+u*(Math.cos(S)*y*(.35+.65*Math.sin(.35+x*1.25))),1.487-p*.042-x*.062,Math.sin(S)*y)},4,10,.006,{flip:!1})}vc(i,{color:"#1d1922",mat:St.leather});for(let[c,u]of[["L",1],["R",-1]]){let f="thigh"+c,d="shin"+c,m="foot"+c,g=u*.092,p=i.tube({color:f_,mat:St.cloth,fold:.9,w:[[f,1]]},[{y:.965,rx:.062,rz:.075,cx:g,w:yt("hips",f,.4)},{y:.9,rx:.078,rz:.092,cx:g,w:yt("hips",f,.75)},{y:.8,rx:.076,rz:.088,cx:g},{y:.68,rx:.066,rz:.076,cx:g},{y:.57,rx:.056,rz:.063,cx:g,w:yt(f,d,.12)},{y:.505,rx:.055,rz:.061,cx:g,cz:.004,w:yt(f,d,.5)},{y:.44,rx:.054,rz:.058,cx:g,w:yt(f,d,.9)},{y:.36,rx:.056,rz:.062,cx:g,cz:-.008,w:[[d,1]]},{y:.3,rx:.05,rz:.055,cx:g,w:[[d,1]]}],18),x=i.tube({color:ad,mat:St.leather,fold:.3,w:[[d,1]]},[{y:.405,rx:.058,rz:.068,cx:g,cz:-.006},{y:.395,rx:.061,rz:.07,cx:g,cz:-.006},{y:.32,rx:.053,rz:.062,cx:g,cz:-.008},{y:.22,rx:.043,rz:.048,cx:g,cz:-.004},{y:.13,rx:.04,rz:.044,cx:g,w:yt(d,m,.3)},{y:.075,rx:.04,rz:.05,cx:g,cz:0,w:[[m,1]]}],16);_u(i,m,g,ad,"#0b0a0f",1);for(let M of[.33,.25,.17])i.tubeLine({color:"#3a2c34",mat:St.leather,w:[[d,1]]},x,Array.from({length:13},(S,y)=>[y/12*Math.PI*2,M]),.013,.004,2);if(i.tubeLine({...a,w:[[d,1]]},x,Array.from({length:13},(M,S)=>[S/12*Math.PI*2,.397]),.006,.004,2),u>0)for(let M of[.76,.72])i.tubeLine({color:"#33262e",mat:St.leather,w:[[f,1]]},p,Array.from({length:13},(S,y)=>[y/12*Math.PI*2,M]),.015,.005,2)}return i.build()}function _u(i,e,t,n,s,r=1,a=St.leather){let o={color:n,mat:a,w:[[e,1]]},l=[],h=[],c=14,u=[[-.062,.028,.06,.02],[-.05,.036,.085,0],[-.01,.04,.105,0],[.045,.041,.085,0],[.1,.045,.058,0],[.145,.04,.046,0],[.178,.024,.032,.004]];u.forEach(([d,m,g,p])=>{for(let x=0;x<c;x++){let M=x/c*Math.PI*2,S=Math.cos(M),y=Math.sin(M);l.push(rs(t+Math.sign(y)*Math.abs(y)**.7*m*r,p+(g-p)*(.5+.5*Math.sign(S)*Math.abs(S)**.7),d))}});for(let d=0;d<u.length-1;d++)for(let m=0;m<c;m++){let g=d*c+m,p=d*c+(m+1)%c;h.push([g,g+c,p],[p,g+c,p+c])}let f=l.length;l.push(rs(t,.04,-.066),rs(t,.02,.182));for(let d=0;d<c;d++){h.push([f,d,(d+1)%c]);let m=(u.length-1)*c;h.push([f+1,m+(d+1)%c,m+d])}i.patch(l,h,o,null,null,d=>d.y<.016?s:n)}var $n=(i,e,t)=>new D(i,e,t),Ua="#2b3350",_c="#3d4769",p_="#12141f",m_="#39a8ff",yu="#6b7aa6",hd="#ecd6d2",ud={skin:hd,skinShade:"#9a80a4",skinHi:"#fff6f2",sclera:"#eaf0fa",lash:"#1b1c30",brow:"#8f9bbd",crease:"#7b5f85",pupil:"#02122e",iris:["#041a4a","#0d55c4","#2fb4ff","#b8f3ff"],irisRim:"#031033",fibre:"#8fe2ff",tilt:.003,slit:!0,fringe:[[-.082,.112],[-.066,.138],[-.05,.134],[-.038,.146],[-.012,.149],[-.004,.128],[.004,.15],[.034,.147],[.046,.136],[.064,.14],[.082,.112]]};function fd(){let i=new wr,e=on(21);mc(i,hd);let t={color:"#8d99c0",mat:St.hair,w:[["head",1]]};gc(i,"#7c87ac");let n=c=>xc(i,t,{tip:"#7f97d6",...c});[[-1.18,.21,.036,-.52],[-.78,.11,.032,-.95],[-.42,.075,.03,-.75],[-.12,.118,.024,.02],[.14,.072,.03,.62],[.5,.075,.032,.85],[.82,.1,.03,1],[1.18,.21,.036,.52]].forEach(([c,u,f,d])=>n({az:c,el0:.25,el1:.98,dir:[d,-.95,.24-Math.abs(d)*.42],len:u,w:f,th:.011,off:.021,flex:.2,twist:d*.6}));for(let c of[1,-1])[[1.25,.3,.036,.1],[1.5,.36,.04,-.02],[1.8,.4,.042,-.15]].forEach(([u,f,d,m])=>n({az:c*u,el0:.35,el1:1.42,dir:[c*.26,-1,m-.12],len:f,w:d,flex:.45,sway:.1,n:11}));for(let c=0;c<13;c++){let u=c/12*2-1,f=Math.PI+u*1.5;n({az:f,el0:.2,el1:1.35,dir:[Math.sin(f)*.4,-.75,Math.cos(f)*.55],len:.46+e()*.14,w:.082,th:.02,droop:.2,flex:.85,sway:.12,n:13})}for(let c=0;c<9;c++){let u=c/8*2-1,f=Math.PI+u*1.25;n({az:f,el0:.9,el1:1.8,dir:[Math.sin(f)*.22,-.95,Math.cos(f)*.35],len:.4+e()*.12,w:.076,th:.018,flex:.75,sway:.12,n:12})}for(let c=0;c<9;c++){let u=-1.7+c*.42;Math.abs(u)<1||n({az:u,el0:.05,el1:.95,dir:[Math.sin(u)*.35,-.75,Math.cos(u)*.2-.6],len:.2+e()*.08,w:.075,th:.02,droop:.5,flex:.25})}let s={color:p_,mat:St.cloth,fold:.5,w:[["chest",1]]},r=(c,u=Ua)=>({color:u,mat:St.armor,w:c}),a=c=>({color:m_,mat:St.glow,w:c});i.tube(s,[{y:1.485,rx:.06,rz:.056,cz:-.012},{y:1.462,rx:.12,rz:.075,cz:-.012},{y:1.43,rx:.175,rz:.092,cz:-.01,n:2.4},{y:1.36,rx:.185,rz:.115,n:2.5},{y:1.26,rx:.165,rz:.112,n:2.4,w:yt("chest","spine",.3)},{y:1.17,rx:.142,rz:.1,n:2.3,w:yt("chest","spine",.7)},{y:1.09,rx:.136,rz:.098,w:yt("spine","hips",.3)},{y:1,rx:.15,rz:.11,w:[["hips",1]]},{y:.92,rx:.158,rz:.118,w:[["hips",1]]},{y:.87,rx:.13,rz:.1,w:[["hips",1]]}],26);let o=[{y:1.448,rx:.135,rz:.09,cz:-.004,n:2.3},{y:1.425,rx:.182,rz:.108,cz:-.004,n:2.5},{y:1.375,rx:.202,rz:.14,n:2.6},{y:1.32,rx:.199,rz:.15,n:2.5},{y:1.27,rx:.183,rz:.14,rb:.128,n:2.3},{y:1.235,rx:.166,rz:.124,rb:.118,n:2.2},{y:1.232,rx:.15,rz:.105,n:2.2}];i.tube(r([["chest",1]]),o,24);let l=[{y:1.232,rx:.163,rz:.122,n:2.2,w:yt("chest","spine",.5)},{y:1.178,rx:.156,rz:.116,n:2.2,w:yt("chest","spine",.7)},{y:1.175,rx:.149,rz:.11,n:2.2,w:[["spine",1]]},{y:1.12,rx:.151,rz:.113,n:2.2,w:[["spine",1]]},{y:1.117,rx:.145,rz:.107,n:2.2,w:yt("spine","hips",.3)},{y:1.06,rx:.154,rz:.116,n:2.2,w:yt("spine","hips",.6)},{y:1.055,rx:.14,rz:.1,w:yt("spine","hips",.6)}];i.tube({...r([["spine",1]],"#222943")},l,22);let h=[["chest",1]];i.ellipsoid(a(h),[0,1.352,.146],[.021,.028,.014],6,4);for(let c of[1,-1])i.tubeLine(a(h),o,[[c*.15,1.358],[c*.42,1.385],[c*.72,1.372],[c*1.15,1.4]],.0062,.005,5),i.tubeLine(a(h),o,[[c*.13,1.335],[c*.4,1.3],[c*.62,1.255]],.0055,.005,5),i.tubeLine(a(h),o,[[c*.62,1.31],[c*1.1,1.325],[c*1.55,1.29]],.0045,.005,5),i.tubeLine(a(h),o,[[Math.PI-c*.12,1.41],[Math.PI-c*.12,1.33],[Math.PI-c*.5,1.27]],.0065,.005,5),i.tubeLine({...r(h,yu)},o,[[c*.02,1.405],[c*.55,1.42],[c*1,1.428]],.008,.004,6),i.tubeLine(a([["spine",1]]),l,[[c*.35,1.215],[c*.22,1.15],[c*.3,1.07]],.0045,.004,5);i.tubeLine(a(h),o,[[0,1.325],[0,1.24]],.006,.006,6),i.shell(r(yt("chest","neck",.35),_c),(c,u)=>{let f=.45+u*(Math.PI*2-.9),d=.074+c*.02;return $n(Math.sin(f)*d*1.15,1.45+c*(.055+.02*Math.cos(f)),-.012+Math.cos(f)*d)},3,20,.007),i.tube(r([["hips",1]],"#1d2238"),[{y:1.05,rx:.156,rz:.118,n:2.2},{y:1.02,rx:.166,rz:.127,n:2.2},{y:.985,rx:.168,rz:.129,n:2.2},{y:.983,rx:.15,rz:.112}],22),i.ellipsoid(a([["hips",1]]),[0,1.017,.128],[.016,.016,.009],6,4);for(let c of[1,-1])for(let[u,f,d,m]of[[.62,.17,"thigh",.36],[1.42,.215,"thigh",.42],[2.25,.18,"thigh",.38]]){let g=c>0?"L":"R",p=[["hips",.55],[d+g,.45]],x=(y,E)=>{let b=c*u+(E-.5)*2*m*(1-.35*y*y),v=1+y*.18;return $n(Math.sin(b)*.17*v,1.005-y*f*(1-.28*Math.abs(E-.5)*2*y),Math.cos(b)*.132*v*1.03)};i.shell(r(p,Ua),x,5,5,.007);let M=[],S=[];for(let y=0;y<=8;y++){let E=.12+y/8*.72;M.push(x(E,.5)),S.push($n(Math.sin(c*u),.1,Math.cos(c*u)).normalize())}i.line(a(p),M,S,.0055,.012,null,!0)}for(let[c,u]of[["L",1],["R",-1]]){let f="arm"+c,d="fore"+c,m=u*.182;i.tube({...s,w:[[f,1]]},[{y:1.455,rx:.03,rz:.035,cx:m},{y:1.415,rx:.06,rz:.062,cx:m},{y:1.33,rx:.057,rz:.061,cx:m},{y:1.24,rx:.05,rz:.054,cx:m},{y:1.17,rx:.044,rz:.048,cx:m,w:yt(f,d,.2)},{y:1.13,rx:.045,rz:.048,cx:m,w:yt(f,d,.5)},{y:1.08,rx:.045,rz:.049,cx:m,w:[[d,1]]},{y:.88,rx:.032,rz:.036,cx:m,w:[[d,1]]}],14);let g=i.tube(r([[f,1]],"#262d47"),[{y:1.335,rx:.062,rz:.066,cx:m},{y:1.3,rx:.066,rz:.07,cx:m},{y:1.215,rx:.056,rz:.06,cx:m},{y:1.21,rx:.045,rz:.05,cx:m}],12);i.tubeLine(a([[f,1]]),g,[[u*1.57,1.33],[u*1.57,1.22]],.006,.004,4);let p=i.tube(r([[d,1]],_c),[{y:1.105,rx:.05,rz:.054,cx:m},{y:1.1,rx:.069,rz:.076,cx:m},{y:1.04,rx:.063,rz:.069,cx:m},{y:.95,rx:.05,rz:.055,cx:m},{y:.885,rx:.045,rz:.051,cx:m},{y:.88,rx:.034,rz:.04,cx:m}],12);for(let[y,E]of[[1.57,.0065],[.75,.0045],[2.4,.0045]])i.tubeLine(a([[d,1]]),p,[[u*y,1.092],[u*(y+(y>1.57?-.25:y<1.5?.25:0)),1],[u*1.57,.895]],E,.005,5);i.shell(r([[d,1]],yu),(y,E)=>$n(m+u*(E-.5)*.02*(1-y),1.07+y*.115,-.055-Math.sin(y*1.4)*.045+(E-.5)*0),5,2,.008);let x=u>0,M=x?3:2,S=[[f,.55],["chest",.45]];for(let y=M-1;y>=0;y--){let E=(x?.108:.082)+y*.006,b=x?.105:.075,v=y*(x?.052:.042),_=(I,U)=>{let F=(U-.5)*(x?3:2.8),k=Math.sin(.25+I*1.35),C=x?.035*Math.pow(I,3):.012*I*I;return $n(m-u*.022+u*(Math.cos(F)*(E*k+C)),1.5+(x?.022:0)-v-I*I*b,Math.sin(F)*(E*k*.98+C*.4))};i.shell(r(S,y===0?_c:Ua),_,6,12,.008,{flip:u<0});let A=[],R=[];for(let I=0;I<=14;I++){let U=.08+I/14*.84,F=(U-.5)*3;A.push(_(.88,U)),R.push($n(u*Math.cos(F),.25,Math.sin(F)).normalize())}i.line(a(S),A,R,x?.0065:.005,.011)}if(x)for(let y=0;y<3;y++){let E=(y-1)*.055,b=[$n(m+.035,1.515,E),$n(m+.075,1.555,E*1.15),$n(m+.1,1.6+(y===1?.03:0),E*1.35),$n(m+.112,1.645+(y===1?.045:0),E*1.5)];i.lock({color:yu,mat:St.armor,w:S},b,.034,.013,$n(m-.1,1.45,E),{taper:v=>1-v*.98})}}vc(i,{color:"#30395a",mat:St.armor},!0);for(let[c,u]of[["L",1],["R",-1]]){let f="thigh"+c,d="shin"+c,m="foot"+c,g=u*.095;i.tube({...s,w:[[f,1]]},[{y:.965,rx:.062,rz:.075,cx:g,w:yt("hips",f,.4)},{y:.9,rx:.082,rz:.094,cx:g,w:yt("hips",f,.75)},{y:.78,rx:.08,rz:.09,cx:g},{y:.64,rx:.066,rz:.074,cx:g},{y:.55,rx:.056,rz:.062,cx:g,w:yt(f,d,.2)},{y:.505,rx:.055,rz:.06,cx:g,w:yt(f,d,.5)},{y:.45,rx:.053,rz:.058,cx:g,w:[[d,1]]},{y:.1,rx:.036,rz:.04,cx:g,w:[[d,1]]}],16);let p=i.tube(r([[f,1]],"#262d47"),[{y:.8,rx:.078,rz:.09,cx:g},{y:.79,rx:.087,rz:.099,cx:g,n:2.3},{y:.66,rx:.075,rz:.084,cx:g,n:2.3},{y:.6,rx:.066,rz:.075,cx:g},{y:.597,rx:.055,rz:.06,cx:g}],14);i.tubeLine(a([[f,1]]),p,[[u*.9,.785],[u*.5,.7],[u*.75,.61]],.0055,.005,5),i.shell(r([[f,.5],[d,.5]],_c),(M,S)=>{let y=(S-.5)*2.4;return $n(g+Math.sin(y)*.066,.578-M*.135,.018+Math.cos(y)*(.05+.03*Math.sin(M*3.14)))},4,7,.008);let x=i.tube(r([[d,1]],Ua),[{y:.462,rx:.052,rz:.058,cx:g},{y:.458,rx:.069,rz:.082,cx:g,cz:-.003},{y:.36,rx:.067,rz:.078,cx:g,cz:-.008},{y:.24,rx:.053,rz:.061,cx:g,cz:-.002},{y:.14,rx:.049,rz:.057,cx:g},{y:.115,rx:.053,rz:.062,cx:g},{y:.11,rx:.036,rz:.04,cx:g}],12);i.tubeLine(a([[d,1]]),x,[[0,.44],[u*.12,.33],[0,.22],[0,.13]],.0065,.005,5),i.tubeLine(a([[d,1]]),x,[[u*1,.43],[u*.7,.32],[u*.35,.25]],.0045,.005,5),_u(i,m,g,Ua,"#0b0c14",1.12,St.armor)}return i.build()}var gn=(i=0,e=0,t=0)=>new D(i,e,t),dd=1/60,yc=class extends Yt{constructor({geo:e,look:t,scale:n,glow:s,line:r=1.7,shade:a,self:o,body:l=br,face:h}){super(),this.rig=new Ia(n,l),this.probe=new Ia(n,l),this.hairV=gn(),this.wind=gn(1,.05,.25),this.bones=La.map(()=>{let u=new hr;return u.matrixAutoUpdate=!1,u.matrixWorldAutoUpdate=!1,u});let c=new jr(this.bones,La.map(u=>new Ge().makeTranslation(...l.REST[u].map(f=>-f))));this.face=h||new fc(t),this.u={uHair:{value:gn()},uSmear:{value:gn()},uWind:{value:.35},uWindDir:{value:this.wind},uGlow:{value:0},uCharge:{value:0},uEye:{value:0},uGlowCol:{value:new ke(s)},uFace:{value:this.face.tex},uFaceUv:{value:gn(...nd)},uChin:{value:zi},uLine:{value:r},uShade:{value:a},uSelf:{value:new ce(...o)}};for(let u of[!1,!0]){let f=new Jr(e,Da({outline:u,uniforms:this.u}));f.bind(c,new Ge),f.frustumCulled=!1,this.add(f),u?this.ink=f:this.body=f}this.cloths=[],this.simT=null,this.simShot=-1,this.dmg=0,this.caps=["L","R"].flatMap(u=>[{a:gn(),b:gn(),r:.112*n,n:["thigh"+u,"shin"+u]},{a:gn(),b:gn(),r:.078*n,n:["shin"+u,"foot"+u]}]).concat([{a:gn(),b:gn(),r:.145*n,n:["hips","chest"]}])}addCloth(e){let t=new dc({...e,shared:{uGlowCol:this.u.uGlowCol,uShade:this.u.uShade,uSelf:this.u.uSelf}});return this.cloths.push(t),this.add(t.mesh),t}updateCaps(e){for(let t of this.caps)t.a.setFromMatrixPosition(e.get(t.n[0])),t.b.setFromMatrixPosition(e.get(t.n[1]))}update(e,t,n,s,r,a,o){let{rig:l,probe:h}=this;this.windAt=o;let c=p=>{h.solve(e(Math.max(p,s))),this.updateCaps(h);let x=o(p,this.wind);for(let M of this.cloths)M.step(h,x,a(p),rt(r(p),.12,1),this.caps,e(Math.max(p,s)).p[1]>5?-99:.02)};if(this.simShot!==n||this.simT===null||t<this.simT-.001||t-this.simT>.35){h.solve(e(Math.max(s,t-.6)));for(let p of this.cloths)p.reset(h);for(let p=0;p<45;p++)c(t-.6+p*.6/45);this.simT=t,this.simShot=n}for(;this.simT+dd<=t+1e-6;)this.simT+=dd,c(this.simT);l.solve(e(t));for(let p of this.cloths)p.pin(l),p.commit();l.m.forEach((p,x)=>this.bones[x].matrixWorld.copy(p)),this.body.skeleton.update();let f=this.hairV.set(0,0,0),d=gn().setFromMatrixPosition(l.get("head")),m=gn();for(let[p,x]of[[.05,.5],[.1,.35],[.17,.25]])h.solve(e(Math.max(s,t-p))),m.setFromMatrixPosition(h.get("head")).sub(d).multiplyScalar(x),f.add(m);let g=f.length();g>.42&&f.multiplyScalar(.42/g),this.u.uHair.value.copy(f),o(t,this.wind),this.u.uWind.value=.1*this.wind.length(),this.u.uWindDir.value=gn().copy(this.wind).normalize(),this.updateMatrixWorld(!0)}bonePos(e,t=[0,0,0],n=gn()){return this.rig.point(e,t,n)}},pd=(i,e,t,n,s,r)=>(a,o,l)=>{let h=s+(r-s)*o;return a.point(i,[Math.sin(h)*t,e-a.body.REST[i][1],Math.cos(h)*n],l)},md=(i,e,t,n=1)=>(s,r,a)=>{let o=e+(t-e)*r;return a.set(Math.sin(o),-n,Math.cos(o)).normalize().transformDirection(s.get(i))},Mi=class i extends yc{constructor(){super({geo:cd(),look:ld,scale:1,glow:"#ff1f36",self:[.38,1],shade:gn(.38,.35,.6)}),this.name="kai";let e={outer:"#1a1b2b",inner:"#6d1024",trim:"#c3122f"},t=.42,n=Math.PI*2-.42;this.addCloth({cols:25,rows:12,length:.6,anchor:pd("hips",.985,.158,.122,t,n),outward:md("hips",t,n,3),flare:.75,colors:e,trimI:.55,wind:.9,stiff:.3,lengthAt:s=>1-.28*Math.pow(Math.abs(Math.cos(s*Math.PI)),6)});for(let[s,r]of[[.05,.92],[-.02,.74]])this.addCloth({cols:4,rows:17,length:r,anchor:(a,o,l)=>a.point("chest",[s+(o-.5)*.07,.262-o*.012,-.098],l),outward:(a,o,l)=>l.set(0,-.25,-1).normalize().transformDirection(a.get("chest")),flare:.7,colors:{outer:"#8f1027",inner:"#5d0c1e",trim:"#8f1027"},tatter:.12,trimI:0,wind:2.1,stiff:.12,pinRows:1,drag:.975});this.buildSword()}buildSword(){let e=new Yt,t=(c,u,f=1)=>{let d=c.attributes.position.count,m=new ke(u),g=new Float32Array(d*3),p=new Float32Array(d*3);for(let x=0;x<d;x++)g.set([m.r,m.g,m.b],x*3),p[x*3]=f;c.setAttribute("aColor",new Ft(g,3)),c.setAttribute("aAux",new Ft(p,3));for(let x of[!1,!0])e.add(new lt(c,Da({outline:x,uniforms:{uGlowCol:this.u.uGlowCol,uGlow:this.u.uGlow,uSelf:this.u.uSelf,uLine:{value:1.4}}})))};t(new qn(.0135,.015,.27,10).rotateX(Math.PI/2).translate(0,0,-.045),"#1a1218",6),t(new qn(.044,.044,.012,6).rotateX(Math.PI/2).translate(0,0,.092),"#5b6078"),t(new qn(.017,.013,.03,8).rotateX(Math.PI/2).translate(0,0,-.19),"#5b6078");for(let c of[-.12,-.05,.02])t(new ua(.0148,.0032,5,12).translate(0,0,c),"#c3122f",4);this.hilt=e,e.matrixAutoUpdate=!1,this.add(e);let n=i.BLADE,s=26,r=[],a=[],o=[],l=[];for(let c=0;c<=s;c++){let u=c/s,f=.1+u*n,d=.055*u*u,m=.021*(u>.86?Math.sqrt(Math.max(0,1-((u-.86)/.14)**2)):1)*(1-u*.18),g=.0055;for(let[p,x]of[[0,1],[1,0],[0,-1],[-1,0]])r.push(p*g,d+x*m,f),a.push(p,x*.4,0),o.push(u,x*.5+.5)}for(let c=0;c<s;c++)for(let u=0;u<4;u++){let f=c*4+u,d=c*4+(u+1)%4;l.push(f,d,f+4,d,d+4,f+4)}let h=new At;for(let[c,u,f]of[["position",r,3],["normal",a,3],["uv",o,2]])h.setAttribute(c,new Ye(u,f));h.setIndex(l),this.bladeU={uOn:{value:0},uPow:{value:1}},this.blade=new lt(h,new Ot({uniforms:Et(this.bladeU),side:tn,vertexShader:"varying vec2 vU; varying vec3 vP; void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;${wt} varying vec2 vU; varying vec3 vP; uniform float uOn,uPow;
        void main(){ if(vU.x>uOn) discard; float e=abs(vU.y-.5)*2.; float tip=smoothstep(.06,0.,uOn-vU.x)*step(uOn,.995);
        vec3 c=mix(vec3(1.,.82,.80)*3.2,CRIM*3.4,smoothstep(.25,.95,e)); c*=(.85+.15*sin(uW*50.+vU.x*30.))*uPow; c+=tip*vec3(4.,1.5,1.5); gl_FragColor=vec4(c,0.);}`})),this.blade.matrixAutoUpdate=!1,this.add(this.blade)}update(...e){super.update(...e),this.hilt.matrix.copy(this.rig.sword),this.blade.matrix.copy(this.rig.sword),this.blade.visible=this.bladeU.uOn.value>.01,this.updateMatrixWorld(!0)}static edge(e,t,n,s=.12,r=1){t.set(0,0,s).applyMatrix4(e.sword),n.set(0,.055,.1+i.BLADE*r).applyMatrix4(e.sword)}};Mi.BLADE=1.02;var Mc=class extends yc{constructor(){super({geo:fd(),look:ud,scale:1.075,glow:"#3fb2ff",self:[1,.36],shade:gn(.36,.4,.68)}),this.name="ren";let e={outer:"#1b2140",inner:"#123a78",trim:"#39a8ff"};this.addCloth({cols:15,rows:17,length:1.12,anchor:(t,n,s)=>t.point("chest",[(n-.42)*.4,.205-Math.abs(n-.5)*.05,-.125-.02*Math.sin(n*3.14)],s),outward:(t,n,s)=>s.set((n-.5)*.4,-1,-.45).normalize().transformDirection(t.get("chest")),flare:1,colors:e,tatter:.38,wind:1.05,stiff:.25,pinRows:1});for(let[t,n,s]of[[.36,-.36,.52]])this.addCloth({cols:7,rows:11,length:s,anchor:pd("hips",.99,.176,.138,n,t),outward:md("hips",n,t,4),flare:.2,colors:e,tatter:.22,wind:.6,stiff:.4})}};function gd(){let i=new Ot({uniforms:Et(),side:en,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.); gl_Position=p.xyww; }",fragmentShader:`precision highp float; ${kt}${wt} varying vec3 vD;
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
      c=mix(c,hz,exp(-max(d.y,0.)*7.5)); gl_FragColor=vec4(c,1.); }`}),e=new lt(new Cs(1,48,32),i);return e.frustumCulled=!1,e.renderOrder=-10,e}function vd(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new At;l.morphTargetsRelative=o;let h=0;for(let c=0;c<i.length;++c){let u=i[c],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,m,c),h+=m}}if(t){let c=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+c);c+=i[f].attributes.position.count}l.setIndex(u)}for(let c in r){let u=xd(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in a){let u=a[c][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<u;++f){let d=[];for(let g=0;g<a[c].length;++g)d.push(a[c][g][f]);let m=xd(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}}return l}function xd(i){let e,t,n,s=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=c.isInterleavedBufferAttribute?wn:c.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*t}let a=new e(r),o=new Ft(a,t,n),l=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=c.count;f<d;f++)for(let m=0;m<t;m++){let g=c.getComponent(f,m);o.setComponent(f+u,m,g)}}else a.set(c.array,l);l+=c.count*t}return s!==void 0&&(o.gpuType=s),o}var g_=new Float64Array(1),wS=new Int32Array(g_.buffer);var x_='"ZH Gothic","Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP",IPAGothic,Unifont,sans-serif',ki="#ff2f4a",Os="#36a6ff",Fa="#a56bff",Oa="#ff4f9a",Er="#5fe0ff",_d=[["零時",ki],["酒場",Os],["夜市",Fa],["電脳街",Er],["薬局",Os],["喫茶",Oa],["質屋",ki],["雨宿",Er],["居酒屋",ki],["深夜食堂",Fa],["旅館",Os],["占い",Oa]],v_=[["ラーメン",ki],["カラオケ",Oa],["東九区",Os],["NEON",Er],["ホテル月",Fa],["HOTEL",ki],["二十四時",Er],["劇場",ki]];function yd(){let i=document.createElement("canvas"),e=i.width=2048,t=i.height=2048,n=i.getContext("2d"),s=[];n.fillStyle="#04050c",n.fillRect(0,0,e,t);let r=(o,l,h,c,u,f,d,m)=>{let g=m%3===1;n.save(),n.beginPath(),n.rect(l,h,c,u),n.clip(),n.fillStyle=g?f:"#070914",n.fillRect(l,h,c,u),n.strokeStyle=g?"#0a0a16":f,n.lineWidth=9,n.shadowColor=f,n.shadowBlur=g?0:26,n.strokeRect(l+16,h+16,c-32,u-32),n.fillStyle=g?"#0a0a18":"#fff",n.textAlign="center",n.textBaseline="middle";let p=[...o],x=d?Math.min(c*.72,(u-70)/p.length*.95):Math.min(u*.62,(c-60)/p.length*(/[A-Z]/.test(o)?1.25:.98));n.font=`900 ${x}px ${x_}`;for(let S=0;S<(g?1:3);S++)d?p.forEach((y,E)=>n.fillText(y==="ー"?"｜":y,l+c/2,h+40+(u-80)*(E+.5)/p.length)):n.fillText(o,l+c/2,h+u/2+4);n.shadowBlur=0;let M=on(m+5);n.globalAlpha=.5,n.fillStyle="#04050c";for(let S=0;S<7;S++)n.fillRect(l+M()*c,h+M()*u,M()*40,3+M()*7);n.restore(),s.push({u:l/e,v:1-(h+u)/t,w:c/e,h:u/t,col:f,vertical:d,asp:c/u})};_d.forEach(([o,l],h)=>r(o,h%12*170,0,166,690,l,!0,h)),_d.forEach(([o],l)=>r(o,l%12*170,700,166,560,[Os,ki,Er,Oa,ki,Fa,Os,ki,Fa,Er,Oa,Os][l],!0,l+1)),v_.forEach(([o,l],h)=>r(o,h%4*512,1270+Math.floor(h/4)*210,504,200,l,!1,h));let a=new ws(i);return a.colorSpace=dn,a.anisotropy=8,{tex:a,cells:s}}var xn=(i,e,t)=>new D(i,e,t);function Sc(i,e,t,n,s,r,a,o,l){let h=i()*97,c=Math.cos(a),u=Math.sin(a),f=(b,v,_)=>[e+b*c+_*u,v,t-b*u+_*c],d=3.4,m=n/2,g=s/2,p=[[-m,g],[m,g],[m,-g],[-m,-g]],x=0,M=(b,v)=>{let _=Math.sin(b*.7+h)*.5+Math.sin(v*.9+h*2)*.5,A=Math.floor((_*.5+.5)*4)/4;return r-o*A*d*3.2-(o>.3?Math.abs(Math.sin(b*5.1+v*3.7+h))*1.3:0)},S=(b,v,_)=>(l.pos.push(...b),l.w.push(...v),l.nor.push(..._),l.pos.length/3-1);for(let b=0;b<4;b++){let v=p[b],_=p[(b+1)%4],A=Math.hypot(_[0]-v[0],_[1]-v[1]),R=Math.max(3,Math.round(A/(o>.2?1.1:4))),I=(_[1]-v[1])/A*-1,U=(_[0]-v[0])/A,F=[-I*c*1+0,0,0],k=xn(-(v[1]-_[1])/A,0,(v[0]-_[0])/A).negate();k.set(v[0]+_[0],0,v[1]+_[1]).normalize();let C=[k.x*c+k.z*u,0,-k.x*u+k.z*c];for(let O=0;O<R;O++){let N=O/R,W=(O+1)/R,G=v[0]+(_[0]-v[0])*N,q=v[1]+(_[1]-v[1])*N,Q=v[0]+(_[0]-v[0])*W,se=v[1]+(_[1]-v[1])*W,me=M(G,q),$=M(Q,se),le=[S(f(G,0,q),[x+A*N,0,h,me],C),S(f(Q,0,se),[x+A*W,0,h,$],C),S(f(Q,$,se),[x+A*W,$,h,$],C),S(f(G,me,q),[x+A*N,me,h,me],C)];l.idx.push(le[0],le[1],le[2],le[0],le[2],le[3]);let xe=G*.94,P=q*.94,z=Q*.94,Z=se*.94,de=[S(f(G,me,q),[0,me,-1,0],[0,1,0]),S(f(Q,$,se),[1,$,-1,0],[0,1,0]),S(f(z,$-.5,Z),[1,$,-1,0],[0,1,0]),S(f(xe,me-.5,P),[0,me,-1,0],[0,1,0])];l.idx.push(de[0],de[1],de[2],de[0],de[2],de[3])}x+=A}let y=r-o*d*3.4-.6,E=p.map(b=>S(f(b[0]*.98,y,b[1]*.98),[b[0],y,-1,0],[0,1,0]));return l.idx.push(E[0],E[1],E[2],E[0],E[2],E[3]),{cx:e,cz:t,w:n,d:s,h:y,rot:a}}var Ba=(i={})=>new Ot({uniforms:Et(),vertexColors:!1,side:tn,...i,vertexShader:`attribute vec3 aC; attribute float aE; varying vec3 vC,vN,vP; varying float vE;
   void main(){ vC=aC; vE=aE; mat4 m=modelMatrix; 
   #ifdef USE_INSTANCING
    m=modelMatrix*instanceMatrix;
   #endif
   vec4 w=m*vec4(position,1.); vN=normalize(mat3(m)*normal); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`precision highp float; ${kt}${wt} varying vec3 vC,vN,vP; varying float vE;
   void main(){ vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N; float n=vn3(vP*2.3)*.5+vn3(vP*7.)*.3;
    float l=smoothstep(.48,.54,dot(N,uKeyDir)*.5+.5+(n-.4)*.3); vec3 c=vC*(mix(vec3(.22,.23,.42),vec3(.72,.78,1.),l))*(.7+.5*n);
    c+=vec3(.10,.12,.26)*smoothstep(.75,.95,N.y)*(.3+.7*n)*.5;
    for(int i=0;i<2;i++){ vec4 L=i==0?uRed:uBlue; vec3 C=i==0?CRIM:AZUR; vec3 d=L.xyz-vP; float r=length(d); d/=r; c+=(vC*1.5+.03)*C*(L.w/(1.+L.w*.15))/(1.+r*r*.09)*.6*(.25+smoothstep(.0,.08,dot(N,d)+(n-.4)*.4)*1.2); }
    c+=(vC+.05)*uFlash*vec3(.9,1.,1.4)*smoothstep(.0,.05,dot(N,normalize(vec3(.4,.8,-.4))));
    c+=vC*vE*2.6; gl_FragColor=vec4(applyFog(c,vP),1.); }`});function Si(i,e,t=0){i=i.index?i.toNonIndexed():i;let n=new ke(e),s=i.attributes.position.count,r=new Float32Array(s*3),a=new Float32Array(s).fill(t);for(let o=0;o<s;o++)r.set([n.r,n.g,n.b],o*3);return i.setAttribute("aC",new Ft(r,3)),i.setAttribute("aE",new Ft(a,1)),i.deleteAttribute("uv"),i}var jt=(i,e,t,n,s,r,a,o=0,l)=>{let h=new Ji(i,e,t);return l&&h.applyMatrix4(new Ge().makeRotationFromEuler(new hn(...l))),Si(h.translate(n,s,r),a,o)},Jn=(i,e,t,n,s,r,a,o=0,l,h=8)=>{let c=new qn(i,e,t,h);return l&&c.applyMatrix4(new Ge().makeRotationFromEuler(new hn(...l))),Si(c.translate(n,s,r),a,o)};function za(i,e=1){let t=new ha(e,1),n=t.attributes.position;for(let s=0;s<n.count;s++){let r=xn().fromBufferAttribute(n,s),a=.72+.5*Math.abs(Math.sin(r.x*3.1+i)*Math.cos(r.y*2.7+i*2)+Math.sin(r.z*4+i))*.6;r.multiplyScalar(a),r.y*=.75,n.setXYZ(s,r.x,r.y,r.z)}return t.computeVertexNormals(),t}function __(i,e,t,n,s=0){let r=[],a=i()<.5?"#2a2f47":"#3a2a3a",o=new Ge().makeRotationFromEuler(new hn(0,n,s)).setPosition(e,s?.55:0,t),l=new gi;l.moveTo(-2.1,.35),l.lineTo(-2.15,.8),l.lineTo(-1.35,.95),l.lineTo(-.75,1.42),l.lineTo(.75,1.45),l.lineTo(1.45,.98),l.lineTo(2.1,.9),l.lineTo(2.15,.35),l.closePath(),r.push(Si(new ca(l,{depth:1.6,bevelSize:.08,bevelThickness:.08,bevelSegments:1}).translate(0,0,-.8),a));for(let h of[1,-1]){let c=new gi;c.moveTo(-1.2,.98),c.lineTo(-.7,1.34),c.lineTo(.7,1.36),c.lineTo(1.25,1),c.closePath(),r.push(Si(new Rs(c).translate(0,0,h*.895),"#0a0d1c"));for(let u of[-1.35,1.35])r.push(Jn(.34,.34,.24,u,.34,h*.8,"#0b0b12",0,[Math.PI/2,0,0],14))}return r.push(jt(.05,.1,.3,2.2,.72,.55,"#ff2338",i()<.5?1.2:.1),jt(.05,.1,.3,2.2,.72,-.55,"#ff2338",.1)),r.map(h=>h.applyMatrix4(o))}function Md(){let i=new Yt,e=on(2024),t={pos:[],nor:[],w:[],idx:[]},n=[],s=13;for(let C of[1,-1])for(let O of[1,-1]){for(let N=0;N<6;N++){let W=9+e()*6,G=9+e()*5,q=O*(s+G/2+N*15),Q=15+e()*26+N*3;n.push(Sc(e,C*(s+W/2),q,W,G,Q,(e()-.5)*.05,e()<.6?.4+e()*.6:.05,t))}for(let N=1;N<6;N++){let W=10+e()*5,G=9+e()*6,q=C*(s+12+W/2+(N-1)*15.5),Q=14+e()*24+N*3;n.push(Sc(e,q,O*(s+G/2),W,G,Q,(e()-.5)*.05,e()<.6?.4+e()*.6:.05,t))}}for(let C=0;C<90;C++){let O=e()*Hn,N=120+e()*130,W=12+e()*18,G=Math.cos(O)*N,q=Math.sin(O)*N;Math.abs(G)<14||Math.abs(q)<14||Sc(e,G,q,W,W,30+e()*e()*110,e(),e()<.5?.6:0,t)}let r={pos:[],nor:[],w:[],idx:[]};Sc(e,0,0,24,24,118,.5,1,r);let a=new Ge().makeRotationZ(-.17).setPosition(9,-6,-165);for(let C=0;C<r.pos.length;C+=3){let O=xn(r.pos[C],r.pos[C+1],r.pos[C+2]).applyMatrix4(a);r.pos[C]=O.x,r.pos[C+1]=O.y,r.pos[C+2]=O.z}let o=t.pos.length/3;t.pos.push(...r.pos),t.nor.push(...r.nor),t.w.push(...r.w),r.idx.forEach(C=>t.idx.push(C+o));let l=new At;l.setAttribute("position",new Ye(t.pos,3)),l.setAttribute("normal",new Ye(t.nor,3)),l.setAttribute("aW",new Ye(t.w,4)),l.setIndex(t.idx);let h=new Ot({uniforms:Et({uShatter:{value:0}}),side:tn,vertexShader:"attribute vec4 aW; varying vec4 vW; varying vec3 vN,vP; void main(){ vW=aW; vN=normal; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`precision highp float; ${kt}${wt} varying vec4 vW; varying vec3 vN,vP; uniform float uShatter;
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
      c+=ecol*emi*1.5; gl_FragColor=vec4(applyFog(c,vP),1.); }`}),c=new lt(l,h);c.frustumCulled=!1,i.add(c),i.shatter=h.uniforms.uShatter;let{tex:u,cells:f}=yd(),d={p:[],uv:[],s:[],i:[]},m={p:[],c:[],k:[]},g=[],p=(C,O,N,W,G,q,Q)=>{let se=d.p.length/3;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([$,le])=>{let xe=O.clone().addScaledVector(N,$*G/2).addScaledVector(W,le*q/2);d.p.push(xe.x,xe.y,xe.z),d.uv.push(C.u+($+1)/2*C.w,C.v+(le+1)/2*C.h),d.s.push(Q)}),d.i.push(se,se+1,se+2,se,se+2,se+3);let me=new ke(C.col);m.p.push([O,Math.max(G,q)*1.5]),m.c.push(me),m.k.push(Q)},x=f.filter(C=>C.vertical),M=f.filter(C=>!C.vertical),S=xn(0,1,0),y=0;for(let C of n){let O=Math.abs(C.cx)<22,N=O?xn(-Math.sign(C.cx),0,0):xn(0,0,-Math.sign(C.cz)),W=O?xn(C.cx,0,C.cz).addScaledVector(N,C.w/2):xn(C.cx,0,C.cz).addScaledVector(N,C.d/2),G=O?xn(0,0,1):xn(1,0,0),q=O?C.d:C.w,Q=1+(e()<.75)+(e()<.4);for(let se=0;se<Q;se++){let me=x[y++*7%x.length],$=3.6+e()*3.4,le=$*me.asp,xe=W.clone().addScaledVector(N,le/2+.25).addScaledVector(G,(e()-.5)*q*.8);xe.y=5+e()*Math.min(10,Math.max(2,C.h-9));let P=e();p(me,xe.clone().addScaledVector(G,.16),N.clone().multiplyScalar(-1),S,le,$,P),p(me,xe.clone().addScaledVector(G,-.16),N,S,le,$,P),g.push(O?jt(le+.12,$+.12,.28,xe.x,xe.y,xe.z,"#0c0e1a"):jt(.28,$+.12,le+.12,xe.x,xe.y,xe.z,"#0c0e1a"))}if(e()<.7){let se=M[Math.floor(e()*M.length)],me=4.6+e()*1.6,$=W.clone().addScaledVector(N,.2).addScaledVector(G,(e()-.5)*2);$.y=4.3;let le=xn().crossVectors(S,N);p(se,$.clone().addScaledVector(N,.12),le,S,me,me/se.asp,e())}for(let se=0;se<5;se++){let me=W.clone().addScaledVector(N,.35).addScaledVector(G,(e()-.5)*q*.9);me.y=4+e()*12,g.push(jt(O?.6:.95,.75,O?.95:.6,me.x,me.y,me.z,"#1a1e33"))}for(let se=0;se<2;se++){let me=W.clone().addScaledVector(N,.12).addScaledVector(G,(e()-.5)*q*.95);g.push(Jn(.09,.09,C.h*.8,me.x,C.h*.4,me.z,"#12162a"))}if(e()<.6){let se=W.clone().addScaledVector(N,.8).addScaledVector(G,(e()-.5)*3);g.push(jt(O?1.7:4.2,.1,O?4.2:1.7,se.x,3.15,se.z,e()<.5?"#4a1428":"#1a2350",0,[O?0:.25,0,O?.2:0]))}e()<.6&&(g.push(Jn(1.1,1.1,1.9,C.cx+(e()-.5)*3,C.h+1.6,C.cz,"#161a2e",0,null,12)),g.push(Jn(.04,.06,6,C.cx-2,C.h+3,C.cz,"#0c0e1a")))}let E=[],b=[];for(let[C,O]of[["z",11.2],["z",-11.2],["x",11.4],["x",-11.4]]){let N=null;for(let W=-4;W<=4;W++){if(Math.abs(W)<1){N=null;continue}let G=W*14+Math.sign(W)*1,q=C==="z"?O:G,Q=C==="z"?G:O,se=(e()-.5)*.22;if(g.push(Jn(.11,.17,9,q,4.4,Q,"#171a2b",0,[se,0,se*.6])),g.push(C==="z"?jt(2.1,.12,.12,q,8,Q,"#171a2b",0,[0,0,se]):jt(.12,.12,2.1,q,8,Q,"#171a2b",0,[se,0,0])),g.push(Jn(.28,.28,.8,q+.35,6.7,Q,"#22263c")),N)for(let me of[-.9,0,.9])b.push([xn(N[0]+(C==="z"?me:0),8.05,N[1]+(C==="x"?me:0)),xn(q+(C==="z"?me:0),8.05,Q+(C==="x"?me:0)),.5+e()]);N=[q,Q],E.push([q,Q])}}for(let C=0;C<9;C++){let O=E[Math.floor(e()*E.length)],N=E[Math.floor(e()*E.length)];Math.hypot(O[0]-N[0],O[1]-N[1])<34&&Math.hypot(O[0],O[1])>20&&b.push([xn(O[0],8,O[1]),xn(N[0],8,N[1]),1.4])}for(let[C,O,N]of b){let W=new Es(C,C.clone().add(O).multiplyScalar(.5).add(xn(0,-N*2,0)),O);g.push(Si(new fa(W,12,.022,4),"#080a14"))}for(let[C,O,N]of[[10.6,-10.6,0],[-10.6,-10.2,.05],[-10.6,10.6,0]])g.push(Jn(.09,.12,6,C,3,O,"#1c2036")),g.push(jt(3.4,.09,.09,C-Math.sign(C)*1.6,5.8,O,"#1c2036")),g.push(jt(1.25,.42,.3,C-Math.sign(C)*3,5.6,O,"#0d1020")),["#ff2338","#4a3a1a","#123a5a"].forEach((W,G)=>g.push(Jn(.14,.14,.06,C-Math.sign(C)*3+(G-1)*.38,5.6,O+.17,W,G===0?2.2:.1,[Math.PI/2,0,0],12)));{let O="#8e1a30";g.push(Jn(.42,.5,8.6,-5.4,4.3,-27,O,0,[0,0,.03],14),Jn(.42,.5,6.4,5.4,3.2,-27,O,0,[0,0,-.05],14),jt(11.4,.55,.5,-1.4,6.5,-27,O,0,[0,0,-.05]),jt(9.4,.62,.95,-3.4,8.75,-27,"#701428",0,[0,0,.03]),jt(9.8,.2,1.15,-3.5,9.15,-27,"#14131f",0,[0,0,.03]),jt(3.6,.6,.9,6.6,.75,-27+2.2,"#701428",0,[.2,.6,.38]));for(let N=0;N<5;N++)g.push(jt(.35,1+e()*.4,.03,-4+N*1.6,5.6,-27+.2,"#b9b6cf",0,[0,.4*N,.1]))}for(let C of[[-9.2,-7.8,.5],[9.5,6.5,2.2],[8.4,-13,1.2,1.5],[-8.6,12.5,2.7],[-17,-6,.1],[21,-5.4,3],[-3.5,-20,1.8],[4.8,24,1.3]])g.push(...__(e,...C));for(let[C,O,N,W]of[[12.5,-8.6,"#2a7bff",0],[12.5,-9.8,"#ff2f4a",0],[-12.5,8.8,"#a56bff",0]]){g.push(jt(.75,1.85,1,C,.95,O,"#1a1e34")),g.push(jt(.03,.95,.85,C-Math.sign(C)*.39,1.3,O,N,.9));for(let G=0;G<3;G++)g.push(jt(.04,.04,.86,C-Math.sign(C)*.41,1.02+G*.28,O,"#0b0d18"));m.p.push([xn(C-Math.sign(C)*.6,1.2,O),3]),m.c.push(new ke(N)),m.k.push(.9)}for(let C=0;C<230;C++){let O=e()*Hn,N=10.5+e()*e()*34,W=Math.cos(O)*N,G=Math.sin(O)*N,q=(.15+e()*e()*1)*(Math.abs(W)<7&&G>0?.22:1);g.push(Si(za(C,q).applyMatrix4(new Ge().makeRotationY(C)).translate(W,q*.25,G),e()<.8?"#2b2f49":"#3d3447"))}for(let C=0;C<26;C++){let O=11+e()*14,N=e()*Hn;Math.sin(N)>.75&&(N+=Math.PI),g.push(jt(1.6+e()*2,.22,1.2+e()*1.6,Math.cos(N)*O,.35+e()*.4,Math.sin(N)*O,"#262a44",0,[(e()-.5)*.9,e()*6,(e()-.5)*.9])),C%2&&g.push(Jn(.02,.02,1.6,Math.cos(N)*O,.9,Math.sin(N)*O,"#4a2f38",0,[e()-.5,0,e()-.5],4))}for(let C of[1,-1])for(let O of[1,-1])for(let N=0;N<5;N++)e()<.75&&g.push(jt(.08,.32,2.6,C*10.4,.68,O*(13.5+N*2.8),"#5a6184",0,[0,(e()-.5)*.15,0]),Jn(.05,.05,.8,C*10.4,.4,O*(12.4+N*2.8),"#3b4163"));g.forEach(C=>{for(let O of Object.keys(C.attributes))["position","normal","aC","aE"].includes(O)||C.deleteAttribute(O)});let v=new lt(vd(g),Ba());v.frustumCulled=!1,i.add(v);let _=new At;_.setAttribute("position",new Ye(d.p,3)),_.setAttribute("uv",new Ye(d.uv,2)),_.setAttribute("aS",new Ye(d.s,1)),_.setIndex(d.i);let A="float flick(float s){ float a=.86+.14*sin(uT*(30.+s*40.)); float g=step(.78,s); float b=step(.42,h11(floor(uT*14.)+s*91.)); float slow=step(.25,h11(floor(uT*1.7+s*8.)+s*13.)); return mix(a,b*slow,g)*uPower; }",R=i.power={value:1},I=new lt(_,new Ot({uniforms:Et({tS:{value:u},uPower:R}),vertexShader:"attribute float aS; varying vec2 vU; varying float vS; varying vec3 vP; void main(){ vU=uv; vS=aS; vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`precision highp float; ${kt}${wt} uniform sampler2D tS; uniform float uPower; varying vec2 vU; varying float vS; varying vec3 vP; ${A}
    void main(){ vec3 t=texture2D(tS,vU).rgb; float f=flick(vS); vec3 c=t*(.10+2.0*f); gl_FragColor=vec4(applyFog(c,vP)+t*f*.25,1.); }`}));I.frustumCulled=!1,i.add(I);let U=m.p.length,F=new Ii;F.setAttribute("position",new Ye([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),F.setIndex([0,1,2,0,2,3]),F.instanceCount=U,F.setAttribute("iP",new bn(new Float32Array(m.p.flatMap(([C,O])=>[C.x,C.y,C.z,O])),4)),F.setAttribute("iC",new bn(new Float32Array(m.c.flatMap((C,O)=>[C.r,C.g,C.b,m.k[O]])),4));let k=new lt(F,rn({uniforms:Et({uPower:R}),vertexShader:"attribute vec4 iP,iC; varying vec2 vU; varying vec4 vC; varying float vD; void main(){ vU=position.xy; vC=iC; vec4 p=viewMatrix*vec4(iP.xyz,1.); vD=-p.z; p.xy+=position.xy*iP.w; p.z+=1.2; gl_Position=projectionMatrix*p; }",fragmentShader:`precision highp float; ${kt}${wt} uniform float uPower; varying vec2 vU; varying vec4 vC; varying float vD; ${A} void main(){ float r=length(vU); float a=pow(max(0.,1.-r),2.2)*.20*flick(vC.a)*exp(-vD*.012); gl_FragColor=vec4(vC.rgb*a,a); }`}));return k.frustumCulled=!1,i.add(k),i}var Hi=6,bc=class{constructor(){this.rt=new mn(4,4,{type:Ln}),this.cam=new pn,this.tm=new Ge,this.u=Et({tR:{value:this.rt.texture},uTM:{value:this.tm},uCr:{value:Array.from({length:Hi},()=>new it)},uCg:{value:Array.from({length:Hi},()=>new it)},uRain:{value:1},uRing:{value:new it},uWet:{value:1}});let e=`uniform vec4 uCr[${Hi}]; uniform mat4 uTM; varying vec3 vP; varying vec4 vR; varying float vH; ${kt}
      void main(){ vec3 p=position; float hh=0.; for(int i=0;i<${Hi};i++){ vec4 c=uCr[i]; if(c.w<=0.) continue; vec2 d=p.xz-c.xy; float r=length(d)/c.z; float a=atan(d.y,d.x); float jag=.75+.5*vn(vec2(a*4.,c.z)); float s=min(c.z*.13,.5)*c.w; hh+=s*(-1.1*exp(-r*r*3.4)+.85*jag*exp(-pow((r-1.)/.17,2.))); } p.y+=hh; vH=hh; vP=p; vR=uTM*vec4(p,1.); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,t=`precision highp float; ${kt}${wt} uniform sampler2D tR; uniform vec4 uCr[${Hi}],uCg[${Hi}],uRing; uniform float uRain,uWet; varying vec3 vP; varying vec4 vR; varying float vH;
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
        for(int i=0;i<${Hi};i++){ vec4 c=uCr[i]; if(c.w<=0.) continue; vec2 d=p-c.xy; float r=length(d)/c.z; if(r>3.2) continue; float a=atan(d.y,d.x);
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
        gl_FragColor=vec4(applyFog(c,vP),1.); }`;this.mat=new Ot({uniforms:this.u,vertexShader:e,fragmentShader:t});let n=new Xn(64,64,180,180).rotateX(-Math.PI/2),s=new gi([[-400,-400],[400,-400],[400,400],[-400,400]].map(r=>new ce(...r)));s.holes.push(new Ts([[-32,-32],[-32,32],[32,32],[32,-32]].map(r=>new ce(...r)))),this.mesh=new Yt;for(let r of[n,new Rs(s).rotateX(-Math.PI/2)]){let a=new lt(r,this.mat);a.frustumCulled=!1,this.mesh.add(a)}}resize(e,t){this.rt.setSize(Math.max(2,e>>1),Math.max(2,t>>1))}reflect(e,t,n,s=[]){let r=this.cam,a=new D().setFromMatrixPosition(n.matrixWorld),o=new D(0,0,-1).transformDirection(n.matrixWorld),l=new D(0,1,0).transformDirection(n.matrixWorld);r.position.set(a.x,-a.y,a.z),r.up.set(-l.x,l.y,-l.z).multiplyScalar(1),r.up.set(l.x,-l.y,l.z).negate(),r.lookAt(a.x+o.x,-(a.y+o.y),a.z+o.z),r.near=n.near,r.far=n.far,r.updateMatrixWorld(),r.projectionMatrix.copy(n.projectionMatrix),this.tm.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);let h=new Fn(new D(0,1,0),0).applyMatrix4(r.matrixWorldInverse),c=new it(h.normal.x,h.normal.y,h.normal.z,h.constant),u=r.projectionMatrix,f=u.elements,d=new it((Math.sign(c.x)+f[8])/f[0],(Math.sign(c.y)+f[9])/f[5],-1,(1+f[10])/f[14]);c.multiplyScalar(2/c.dot(d)),f[2]=c.x,f[6]=c.y,f[10]=c.z+1,f[14]=c.w,r.projectionMatrixInverse.copy(u).invert();let m=[this.mesh,...s].map(g=>[g,g.visible]);m.forEach(([g])=>g.visible=!1),e.setRenderTarget(this.rt),e.clear(),e.render(t,r),m.forEach(([g,p])=>g.visible=p)}};var Mu=i=>{let e=new Ii;return e.setAttribute("position",new Ye([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e.instanceCount=i,e},wc=class extends Yt{constructor(){super();let e=on(5);this.u={uFall:{value:0},uLen:{value:.5},uAmount:{value:1},uSlant:{value:new D(.14,0,.04)},uSmoke:{value:1}};let t=5200,n=Mu(t),s=new Float32Array(t*4);for(let u=0;u<t*4;u++)s[u]=e();n.setAttribute("iA",new bn(s,4)),this.rain=new lt(n,rn({uniforms:Et(this.u),vertexShader:`${wt} attribute vec4 iA; uniform float uFall,uLen,uAmount; uniform vec3 uSlant; varying vec2 vU; varying float vA; varying vec3 vP;
      void main(){ vec3 B=vec3(34.,20.,34.); vec3 dir=normalize(vec3(uSlant.x,1.,uSlant.z)*vec3(-1.,1.,-1.)); float sp=.85+iA.w*.4; vec3 p=iA.xyz*B; p-=dir*uFall*sp; vec3 c=cameraPosition; p=mod(p-c+B*.5,B)-B*.5+c;
       vec4 a=viewMatrix*vec4(p,1.), b=viewMatrix*vec4(p+dir*(uLen*sp+.02),1.); vec2 s=normalize((b.xy/-b.z-a.xy/-a.z)+vec2(1e-5,1e-4)); vec2 nn=vec2(-s.y,s.x); vec4 q=mix(a,b,position.y*.5+.5); float w=max(.0042,-q.z*.00055)*(1.+(1.-smoothstep(.0,.12,uLen))*2.4); q.xy+=nn*position.x*w; vU=position.xy; vP=p;
       vA=step(iA.w,uAmount)*step(.02,p.y)*smoothstep(.35,1.6,-q.z)*(1.-smoothstep(13.,17.,length(p-c))); gl_Position=projectionMatrix*q; if(vA<=0.) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:`precision highp float; ${wt} uniform float uLen; varying vec2 vU; varying float vA; varying vec3 vP; void main(){ float a=(1.-abs(vU.x))*smoothstep(0.,.35,1.-abs(vU.y))*vA; vec3 c=vec3(.34,.40,.72)*.40; c+=uFlash*vec3(.5,.6,.9)*.6; for(int i=0;i<2;i++){ vec4 L=i==0?uRed:uBlue; vec3 d=L.xyz-vP; c+=(i==0?CRIM:AZUR)*L.w*1.1/(1.+dot(d,d)*.22); } gl_FragColor=vec4(c*a*(1.+(1.-smoothstep(0.,.12,uLen))*1.2),a); }`}));let r=900,a=Mu(r),o=new Float32Array(r*4);for(let u=0;u<r*4;u++)o[u]=e();a.setAttribute("iA",new bn(o,4)),this.splash=new lt(a,rn({uniforms:Et(this.u),vertexShader:`${wt} attribute vec4 iA; uniform float uAmount; varying vec2 vU; varying float vT; varying vec3 vP; float hh(float n){return fract(sin(n)*43758.5);} void main(){ float t=uW*2.6+iA.z*7.; float k=floor(t); vT=fract(t); vec2 o=vec2(hh(k*1.7+iA.x*91.),hh(k*2.3+iA.y*57.)); vec3 c=cameraPosition; vec2 p=mod(o*26.-c.xz+13.,26.)-13.+c.xz; vP=vec3(p.x,0.,p.y); vec4 q=viewMatrix*vec4(vP,1.); q.xy+=vec2(position.x*.030,(position.y+.9)*.032)*(.6+iA.w); vU=position.xy; gl_Position=projectionMatrix*q; if(iA.w>uAmount||uAmount<.05) gl_Position=vec4(2.); }`,fragmentShader:`precision highp float; ${wt} varying vec2 vU; varying float vT; varying vec3 vP; void main(){ vec2 p=vec2(vU.x,vU.y+.9); float y=p.y; float x=abs(p.x); float arc=abs(y-(vT*2.2*(1.-vT)*2.*(1.-pow(x-vT*.8,2.)*3.))); float a=smoothstep(.16,.0,arc)*(1.-vT)*step(x,.2+vT)+smoothstep(.12,.0,length(vec2(x-.5*vT-.2,y-2.6*vT*(1.-vT)-.1)))*(1.-vT); vec3 c=vec3(.45,.52,.9)*.34+uFlash*.6; for(int i=0;i<2;i++){ vec4 L=i==0?uRed:uBlue; vec3 d=L.xyz-vP; c+=(i==0?CRIM:AZUR)*L.w*1.5/(1.+dot(d,d)*.15); } gl_FragColor=vec4(c*a*exp(-distance(vP,cameraPosition)*.06),a); }`}));let l=[[-15,-9,1],[17,-15,1.2],[-9,-31,1.5],[12,-44,1.8],[-19,17,1.2],[23,9,1.1],[-34,-7,1.6],[37,-6,1.7],[0,-70,2.4],[14,30,1.5]],h=[];l.forEach(([u,f,d])=>{for(let m=0;m<7;m++)h.push([u,f,d,m/7,e(),0])});for(let u=0;u<26;u++){let f=e()*Hn,d=7+e()*30;h.push([Math.cos(f)*d,Math.sin(f)*d,1,e(),e(),1])}let c=Mu(h.length);c.setAttribute("iA",new bn(new Float32Array(h.flatMap(u=>u.slice(0,4))),4)),c.setAttribute("iB",new bn(new Float32Array(h.flatMap(u=>u.slice(4))),2)),this.smoke=new lt(c,rn({uniforms:Et(this.u),vertexShader:`${wt} attribute vec4 iA; attribute vec2 iB; varying vec2 vU; varying float vL,vS,vK; varying vec3 vP; void main(){ float mist=iB.y; float l=fract(iA.w+uW*(mist>.5?.03:.055)); vec3 p; float s; if(mist>.5){ p=vec3(iA.x+(l-.5)*9.,.7,iA.y+(l-.5)*3.); s=4.2; } else { p=vec3(iA.x+l*l*5.*iA.z,l*15.*iA.z,iA.y+l*2.); s=(1.1+l*4.2)*iA.z; } vL=l; vS=iB.x; vK=mist; vP=p; vU=position.xy; vec4 q=viewMatrix*vec4(p,1.); q.xy+=position.xy*vec2(s,mist>.5?s*.32:s); gl_Position=projectionMatrix*q; }`,fragmentShader:`precision highp float; ${kt}${wt} uniform float uSmoke; varying vec2 vU; varying float vL,vS,vK; varying vec3 vP; void main(){ float r=length(vU); if(r>1.) discard; vec2 p=vU*1.5+vS*31.; float n=fbm(p*1.3+vec2(0.,-uW*.16)); float d=(1.-r)*1.35+(n-.52)*1.5; float a=smoothstep(.12,.55,d)*(vK>.5?.16:.42)*smoothstep(0.,.12,vL)*smoothstep(1.,.55,vL)*uSmoke; float n2=fbm(p*1.3+vec2(.22,.30-uW*.16)); float lit=smoothstep(.0,.06,n-n2+.02); vec3 c=mix(vec3(.022,.026,.062),vec3(.075,.082,.17),lit); for(int i=0;i<2;i++){ vec4 L=i==0?uRed:uBlue; vec3 q=L.xyz-vP; c+=(i==0?CRIM:AZUR)*L.w*.16*(.35+lit)/(1.+dot(q,q)*.02); } c+=uFlash*vec3(.22,.26,.42)*(.4+lit); a*=smoothstep(.8,3.5,distance(vP,cameraPosition)); gl_FragColor=vec4(applyFog(c,vP),a); }`},!1)),this.smoke.renderOrder=2,this.splash.renderOrder=5,this.rain.renderOrder=6;for(let u of[this.rain,this.splash,this.smoke])u.frustumCulled=!1,this.add(u)}};var as=(i,e,t,n)=>i.setAttribute(e,new bn(new Float32Array(t),n)),Sd=i=>{let e=new Ii;return e.setAttribute("position",new Ye([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e.instanceCount=i,e},bd={red:[1,.08,.12],blue:[.1,.45,1],white:[1,.95,.9],hot:[1,.45,.25],ice:[.55,.85,1],violet:[.6,.25,1],water:[.35,.42,.7],dust:[.3,.32,.5]},Ec=class extends Yt{constructor(e){super(),this.W=e,this.R=on(99),this.s={p:[],v:[],c:[],k:[]},this.d={p:[],v:[],c:[],k:[]},this.rocks=[]}dir(e,t){let{R:n}=this,s=n()*Hn,r=Ue(1,-1,n()*t),a=Math.sqrt(1-r*r);return new D(Math.cos(s)*a,Math.sin(s)*a,r).applyQuaternion(new cn().setFromUnitVectors(new D(0,0,1),new D(...e).normalize()))}sparks(e,t,{n=60,axis:s=[0,1,0],spread:r=1,speed:a=[3,12],life:o=[.25,.8],size:l=[.008,.02],color:h="hot",grav:c=9,drag:u=1.6,kind:f=0,jitter:d=.05,dur:m=0,power:g=3}={}){let{R:p,s:x}=this,M=bd[h];for(let S=0;S<n;S++){let y=this.dir(s,r),E=Ue(a[0],a[1],p()**1.6),b=()=>(p()-.5)*2*d,v=e+p()*m,_=typeof t=="function"?t(v):t;x.p.push(_[0]+b(),_[1]+b(),_[2]+b(),this.W(v)),x.v.push(y.x*E,y.y*E,y.z*E,Ue(o[0],o[1],p()));let A=g*(.6+p()*.8);x.c.push(M[0]*A,M[1]*A,M[2]*A,Ue(l[0],l[1],p())),x.k.push(u,c,f,p())}}dust(e,t,{n=24,axis:s=[0,1,0],spread:r=.5,speed:a=[1,5],life:o=[.7,1.6],size:l=[.25,.8],color:h="dust",ring:c=0,rise:u=.5,drag:f=2.6,jitter:d=.2,dur:m=0,alpha:g=.85}={}){let{R:p,d:x}=this,M=bd[h];for(let S=0;S<n;S++){let y=e+p()*m,E=typeof t=="function"?t(y):t,b;if(c){let _=p()*Hn,A=Ue(a[0],a[1],p());b=new D(Math.cos(_)*A,(.1+p()*.25)*A*c,Math.sin(_)*A)}else b=this.dir(s,r).multiplyScalar(Ue(a[0],a[1],p()));let v=()=>(p()-.5)*2*d;x.p.push(E[0]+v(),Math.max(.05,E[1]+v()),E[2]+v(),this.W(y)),x.v.push(b.x,b.y,b.z,Ue(o[0],o[1],p())),x.c.push(...M,Ue(l[0],l[1],p())),x.k.push(f,u,g,p())}}debris(e,t,{n=14,axis:s=[0,1,0],spread:r=.55,speed:a=[3,9],size:o=[.05,.22],life:l=4,jitter:h=.3}={}){let{R:c}=this;for(let u=0;u<n;u++){let f=()=>(c()-.5)*2*h;this.rocks.push({w:this.W(e),p:[t[0]+f(),Math.max(.05,t[1]+f()*.3),t[2]+f()],v:this.dir(s,r).multiplyScalar(Ue(a[0],a[1],c())),s:Ue(o[0],o[1],c()**2),r:[c()*6,c()*6,(c()-.5)*16],life:l})}}build(){let{s:e,d:t}=this,n=Sd(e.p.length/4);as(n,"iP",e.p,4),as(n,"iV",e.v,4),as(n,"iC",e.c,4),as(n,"iK",e.k,4),this.sp=new lt(n,rn({uniforms:Et(),vertexShader:`${wt} attribute vec4 iP,iV,iC,iK; varying vec2 vU; varying vec4 vC;
      vec3 at(float t){ float k=iK.x; vec3 p=iP.xyz+iV.xyz*(1.-exp(-k*t))/k; p.y-=iK.y*t*t*.5*(iK.z>.5?-1.:1.); if(iK.z>.5) p+=vec3(sin(t*3.+iK.w*40.),0.,cos(t*2.6+iK.w*31.))*.16*t; if(iK.z<.5&&p.y<.02){ p.y=.02+abs(p.y)*.28; } return p; }
      void main(){ float t=uW-iP.w; float l=t/iV.w; if(l<0.||l>1.){ gl_Position=vec4(2.); return; } vec3 p=at(t); vec4 a=viewMatrix*vec4(p,1.); float fade=(1.-l)*(1.-l*.4); vU=position.xy; vC=vec4(iC.rgb*fade,1.);
       if(iK.z<.5){ vec4 b=viewMatrix*vec4(at(max(0.,t-.032)),1.); vec2 s=a.xy-b.xy; float L=length(s); s=L>1e-4?s/L:vec2(0.,1.); vec4 q=mix(b,a,position.y*.5+.5); q.xy+=vec2(-s.y,s.x)*position.x*max(iC.w*smoothstep(.0,3.2,-a.z)*.8,-a.z*.0011)*(1.-l*.6)+s*position.y*iC.w*.5; gl_Position=projectionMatrix*q; }
       else { a.xy+=position.xy*max(iC.w*smoothstep(.0,2.6,-a.z),-a.z*.0014)*(.7+.5*sin(t*20.+iK.w*50.)); gl_Position=projectionMatrix*a; } }`,fragmentShader:"precision highp float; varying vec2 vU; varying vec4 vC; void main(){ float r=length(vU*vec2(1.,.9)); float a=smoothstep(1.,.2,r); gl_FragColor=vec4(vC.rgb*a+vec3(.5)*smoothstep(.45,.0,r)*max(vC.r,vC.b)*.35,a); }"}));let s=Sd(t.p.length/4);as(s,"iP",t.p,4),as(s,"iV",t.v,4),as(s,"iC",t.c,4),as(s,"iK",t.k,4),this.du=new lt(s,rn({uniforms:Et(),vertexShader:`${wt} attribute vec4 iP,iV,iC,iK; varying vec2 vU; varying vec4 vC; varying vec3 vP; varying vec3 vL; void main(){ float t=uW-iP.w; float l=t/iV.w; if(l<0.||l>1.){ gl_Position=vec4(2.); return; } vec3 p=iP.xyz+iV.xyz*(1.-exp(-iK.x*t))/iK.x; p.y+=iK.y*t; float s=iC.w*(.45+1.5*(1.-exp(-t*3.2))); p.y=max(p.y,s*.35); vP=p; vL=vec3(l,iK.w,iK.z); vU=position.xy; vC=iC; vec4 q=viewMatrix*vec4(p,1.); float a=iK.w*6.28+t*.5*(iK.w-.5); q.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*s; gl_Position=projectionMatrix*q; }`,fragmentShader:`precision highp float; ${kt}${wt} varying vec2 vU; varying vec4 vC; varying vec3 vP,vL; void main(){ float r=length(vU); float n=fbm(vU*1.9+vL.y*37.); float n2=fbm(vU*1.9+vL.y*37.+vec2(-.16,.24)); float d=1.-r+(n-.5)*.95-vL.x*vL.x*.95; float a=smoothstep(.10,.17,d); if(a<.01) discard; float lit=smoothstep(.0,.03,n-n2+(vU.y*.12)); vec3 c=vC.rgb*mix(vec3(.09,.09,.18),vec3(.30,.32,.48),lit); for(int i=0;i<2;i++){ vec4 L=i==0?uRed:uBlue; vec3 q=L.xyz-vP; c+=(i==0?CRIM:AZUR)*(L.w/(1.+L.w*.45))*(.07+.30*lit)/(1.+dot(q,q)*.12); } c+=uFlash*vec3(.3,.35,.55)*(.3+lit); a*=vL.z*(1.-smoothstep(.6,1.,vL.x))*smoothstep(1.6,4.2,distance(vP,cameraPosition)); gl_FragColor=vec4(applyFog(c,vP),a); }`},!1)),this.du.renderOrder=3,this.sp.renderOrder=7,this.mesh=new Ss(Si(za(3,1),"#343a5a"),Ba(),Math.max(1,this.rocks.length)),this.mesh.instanceMatrix.setUsage(Bi);for(let r of[this.du,this.sp,this.mesh])r.frustumCulled=!1,this.add(r);this.tmp={m:new Ge,p:new D,q:new cn,e:new hn,s:new D}}update(e,t){let{tmp:{m:n,p:s,q:r,e:a,s:o}}=this,l=0;for(let h of this.rocks){let c=e-h.w;if(c<0||c>h.life)continue;let u=(h.v.y+Math.sqrt(h.v.y*h.v.y+22*Math.max(0,h.p[1])))/11,f=Math.min(c,u),d=c>u?(1-Math.exp(-(c-u)*5))*.12:0;s.set(h.p[0]+h.v.x*(f+d),Math.max(h.s*.3,h.p[1]+h.v.y*f-5.5*f*f),h.p[2]+h.v.z*(f+d)),a.set(h.r[0]+h.r[2]*f,h.r[1],h.r[2]*f*.7),n.compose(s,r.setFromEuler(a),o.setScalar(h.s*Math.min(1,(h.life-c)*2)*Ie(.8+h.s*3,1.8+h.s*6,s.distanceTo(t)))),this.mesh.setMatrixAt(l++,n)}this.mesh.count=l,this.mesh.instanceMatrix.needsUpdate=!0}};var Tc=26e3,Ac=class extends lt{constructor(){let e=new At;for(let[t,n]of[["position",3],["aCol",3],["aV",2]])e.setAttribute(t,new Ft(new Float32Array(Tc*n),n).setUsage(Bi));e.setIndex(new Ft(new Uint32Array(Tc*3),1).setUsage(Bi)),super(e,rn({uniforms:Et(),vertexShader:"attribute vec3 aCol; attribute vec2 aV; varying vec3 vC; varying vec2 vV; void main(){ vC=aCol; vV=aV; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"precision highp float; varying vec3 vC; varying vec2 vV; void main(){ float e=1.-abs(vV.x); float g=e*e; vec3 c=vC*(g*.55+smoothstep(.55,.8,e)*1.2)+vec3(1.)*smoothstep(.72,.95,e)*max(vC.r,max(vC.g,vC.b))*.55*vV.y; gl_FragColor=vec4(c,g); }"})),this.frustumCulled=!1,this.renderOrder=8,this.n=0,this.k=0,this.eye=new D,this.a=new D,this.b=new D}begin(e){this.n=this.k=0,this.eye.copy(e)}v(e,t,n,s,r,a,o){let{position:l,aCol:h,aV:c}=this.geometry.attributes,u=this.n++;return l.array[u*3]=e,l.array[u*3+1]=t,l.array[u*3+2]=n,h.array[u*3]=s[0]*r,h.array[u*3+1]=s[1]*r,h.array[u*3+2]=s[2]*r,c.array[u*2]=a,c.array[u*2+1]=o,u}add(e,t,n,s=1,r=1){if(this.n+e.length*2>Tc)return;let{a,b:o,eye:l}=this,h=typeof t=="function"?t:()=>t,c=typeof s=="function"?s:()=>s,u=this.geometry.index.array,f=-1;e.forEach((d,m)=>{let g=m/(e.length-1||1),p=h(g);a.subVectors(e[Math.min(e.length-1,m+1)],e[Math.max(0,m-1)]),o.subVectors(l,d),a.cross(o).normalize().multiplyScalar(p);let x=c(g),M=this.v(d.x+a.x,d.y+a.y,d.z+a.z,n,x,-1,r);this.v(d.x-a.x,d.y-a.y,d.z-a.z,n,x,1,r),f>=0&&(u.set([f,f+1,M,f+1,M+1,M],this.k),this.k+=6),f=M})}strip(e,t,n,s,r=.6){if(this.n+e.length*6>Tc)return;let a=this.geometry.index.array,o=[[0,1,0],[.45,.72,.25],[.9,.05,1],[1,1,.2]],l=-1;e.forEach((h,c)=>{let u=s(c/(e.length-1)),f=this.n;for(let[d,m,g]of o)this.v(h.x+(t[c].x-h.x)*d,h.y+(t[c].y-h.y)*d,h.z+(t[c].z-h.z)*d,n,u*(.35+g),m,r);if(l>=0)for(let d=0;d<o.length-1;d++)a.set([l+d,l+d+1,f+d,l+d+1,f+d+1,f+d],this.k),this.k+=6;l=f})}bolt(e,t,{seed:n=1,jag:s=.18,width:r=.03,col:a=[.3,.6,1],power:o=4,depth:l=6,forks:h=2}={}){let c=on(Math.floor(n*7919)+13),u=e.distanceTo(t),f=[e.clone(),t.clone()],d=u*s;for(let m=0;m<l;m++){let g=[f[0]];for(let p=1;p<f.length;p++){let x=f[p-1].clone().add(f[p]).multiplyScalar(.5);x.x+=(c()-.5)*d,x.y+=(c()-.5)*d,x.z+=(c()-.5)*d,g.push(x,f[p])}f=g,d*=.52}this.add(f,m=>r*(1-m*.5),a,o),this.add(f,m=>r*5*(1-m*.4),a,o*.09,0);for(let m=0;m<h;m++){let g=Math.floor((.2+c()*.6)*f.length),p=f[g],x=p.clone().lerp(t,.3+c()*.3);x.x+=(c()-.5)*u*.45,x.z+=(c()-.5)*u*.3,x.y+=(c()-.5)*u*.2,this.bolt(p,x,{seed:n+m+1.37,jag:s,width:r*.5,col:a,power:o*.6,depth:Math.max(2,l-2),forks:0})}}end(){let e=this.geometry;for(let t of["position","aCol","aV"]){let n=e.attributes[t];n.clearUpdateRanges(),n.addUpdateRange(0,this.n*n.itemSize),n.needsUpdate=!0}e.index.clearUpdateRanges(),e.index.addUpdateRange(0,this.k),e.index.needsUpdate=!0,e.setDrawRange(0,this.k),this.visible=this.k>0}};var y_=i=>i*.618%1,bi=(i=0,e=0,t=0)=>new D(i,e,t),Dt=i=>({value:i}),Rc=`precision highp float; ${kt}${wt} varying vec2 vU; varying vec3 vP;`,M_="varying vec2 vU; varying vec3 vP; uniform vec3 uPos; uniform vec2 uSize; uniform float uPush; void main(){ vU=position.xy; vec3 f=normalize(cameraPosition-uPos); vec3 r=normalize(cross(vec3(0.,1.,0.),f)); vec3 p=uPos+r*position.x*uSize.x+vec3(0.,1.,0.)*(position.y*.5+.5)*uSize.y+f*uPush; vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",wd="varying vec2 vU; varying vec3 vP; void main(){ vU=position.xy; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",Su=()=>new Xn(2,2),Bs=(i,e,t=4)=>{let n=new lt(i,e);return n.frustumCulled=!1,n.renderOrder=t,n.visible=!1,n},Cc=class extends Yt{constructor(){super(),this.aura={red:[],blue:[]};for(let t of["red","blue"])for(let n of[0,1]){let s=Et({uPos:Dt(bi()),uSize:Dt(new ce(1.7,3.4)),uPush:Dt(n?.35:-.35),uK:Dt(0),uC:Dt(t==="red"?bi(1,.06,.11):bi(.07,.36,1)),uF:Dt(n)}),r=Bs(Su(),rn({uniforms:s,vertexShader:M_,fragmentShader:`${Rc} uniform float uK,uF; uniform vec3 uC; void main(){ vec2 p=vec2(vU.x,vU.y*.5+.5); float t=uW*2.6;
        float n=fbm(vec2(p.x*3.1+uF*7.,p.y*2.1-t)), n1=fbm(vec2(p.x*7.+9.,p.y*4.2-t*1.9)); float x=p.x+(n-.5)*.9*p.y+(n1-.5)*.35*p.y;
        float wd=.60*pow(max(0.,1.-p.y),.62)*(1.-.35*exp(-p.y*9.)); float sh=1.-abs(x)/max(wd,.001); float f=sh*.9+(n1-.48)*1.25-p.y*.35;
        // Three flat tones, like painted flame cels.
        float a1=smoothstep(.0,.07,f)*.16, a2=smoothstep(.34,.39,f)*.22*step(.0,n-.34), a3=smoothstep(.0,.03,f)*(1.-smoothstep(.03,.12,f))*.55; float lick=smoothstep(.60,.66,n1)*smoothstep(0.,.3,sh)*.5;
        float a=(a1+a2+a3+lick)*smoothstep(0.,.07,p.y)*smoothstep(1.,.72,p.y); if(uF>.5) a*=.16; a*=min(uK,1.6);
        vec3 c=uC*1.55+vec3(.35)*a3*uC.b; gl_FragColor=vec4(c*a,a); }`}),n?9:1);this.aura[t].push(r),this.add(r)}this.rifts=Array.from({length:6},(t,n)=>{let s=Et({uO:Dt(0),uK:Dt(1),uSeed:Dt(n*3.7+1),uClose:Dt(0)}),r=Bs(new Xn(2,2),rn({uniforms:s,vertexShader:wd,fragmentShader:`${Rc} uniform float uO,uK,uSeed,uClose; void main(){ float x=vU.x; float len=uO*1.05; float env=pow(max(0.,1.-pow(abs(x)/max(len,.001),2.)),.7); if(env<=0.) discard;
        float bend=.16*x*x-.05; float jag=(vn(vec2(x*9.,uSeed))-.5)*.16+(vn(vec2(x*31.,uSeed+4.))-.5)*.075+(floor(vn(vec2(x*6.,uSeed+9.))*4.)/4.-.4)*.05; float y=vU.y-bend-jag; float w=(.20+.10*vn(vec2(x*5.,uSeed+2.)))*env*(1.-uClose); float d=w-abs(y); 
        float in_=smoothstep(0.,.012,d); float rimI=in_*(1.-smoothstep(.0,.055,d)); float hal=exp(-max(-d,0.)*16.)*(1.-in_); float hal2=exp(-max(-d,0.)*5.)*(1.-in_)*(1.-abs(vU.y));
        vec2 q=vec2(x*3.,y*7.); float n=fbm(q+vec2(uW*.9,uW*.3)+uSeed); vec3 inside=mix(vec3(.004,0.,.012),vec3(.34,.0,.05),smoothstep(.5,.75,n))+vec3(1.,.25,.35)*smoothstep(.72,.78,fbm(q*2.2-uW*1.3))*.9;
        vec3 c=inside*in_+vec3(4.2,1.5,1.35)*rimI*1.1+CRIM*(hal*3.+hal2*.55)*env; float crack=smoothstep(.03,.0,abs(vn(vec2(x*7.+uSeed,vU.y*8.))-.5))*exp(-abs(y)*4.5)*(1.-in_)*env; c+=CRIM*crack*2.2; float a=clamp(in_+rimI,0.,1.); c*=uK; 
        gl_FragColor=vec4(c,a*uK); }`}),4);return r.material.blendSrc=Di,r.material.blendDst=Ni,this.add(r),r}),this.waves=Array.from({length:8},(t,n)=>{let s=Et({uK:Dt(0),uC:Dt(bi(1,.06,.1)),uSeed:Dt(n*2.3)}),r=Bs(Su(),rn({uniforms:s,vertexShader:wd,fragmentShader:`${Rc} uniform float uK,uSeed; uniform vec3 uC; void main(){ vec2 p=vU; float r=length(p-vec2(-.35,0.)); float a=atan(p.y,p.x+.35); float env=max(0.,1.-pow(abs(a)/1.05,2.)); float R=.98; float th=.42*env; float n=fbm(vec2(a*5.,r*9.-uW*9.)+uSeed); float d=(r-(R-th))/max(th,.001); float m=step(0.,d)*step(r,R)*step(.001,env); float body=m*pow(clamp(d,0.,1.),1.6)*(.45+.9*n); float edge=smoothstep(.055,.0,abs(r-R+.02))*env; vec3 c=uC*body*2.6+vec3(1.)*edge*2.4+uC*edge*3.; gl_FragColor=vec4(c*uK,1.); }`}),8);return this.add(r),r}),this.orbU=Et({uPos:Dt(bi()),uSize:Dt(new ce(1,1)),uPush:Dt(0),uR:Dt(1),uK:Dt(0)}),this.orb=Bs(Su(),rn({uniforms:this.orbU,vertexShader:"varying vec2 vU; varying vec3 vP; uniform vec3 uPos; uniform float uR; void main(){ vU=position.xy*4.; vec4 q=viewMatrix*vec4(uPos,1.); q.xy+=position.xy*uR*4.; vP=uPos; gl_Position=projectionMatrix*q; }",fragmentShader:`${Rc} uniform float uK,uR; void main(){ float r=length(vU); float a=atan(vU.y,vU.x); if(r>4.) discard;
      float core=1.-smoothstep(.93,.97,r); float ring=exp(-pow((r-1.02)/.045,2.))*3.4+exp(-pow((r-1.12)/.12,2.))*1.1; float sw=fbm(vec2(a*2.+log(r+.1)*4.-uW*5.,log(r+.05)*3.+uW*2.4)); float inflow=smoothstep(.50,.86,sw)*exp(-(r-1.)*1.25)*(1.-core);
      vec2 dp=vec2(vU.x*.96+vU.y*.28,(vU.y*.96-vU.x*.28)*4.6); float dr=length(dp); float disc=smoothstep(1.15,1.4,dr)*smoothstep(3.6,1.9,dr)*(.35+.95*fbm(vec2(dr*7.,atan(dp.y,dp.x)*1.5+uW*4.)))*(vU.y*.96-vU.x*.28<0.?1.:1.-core); 
      float rays=pow(max(0.,vn(vec2(a*9.,uW*3.))*vn(vec2(a*23.,-uW*4.))),2.)*exp(-(r-1.)*.9)*(1.-core)*1.5; vec3 in_=AZUR*.05+AZUR*smoothstep(.55,.8,fbm(vU*2.4+vec2(uW,-uW)))*.35*smoothstep(.2,.95,r);
      vec3 c=in_*core*(1.-min(disc,1.))+vec3(.55,.85,1.)*ring+AZUR*(inflow*2.6+rays*2.)+mix(AZUR*2.,vec3(.8,.95,1.)*2.2,smoothstep(2.4,1.3,dr))*disc*1.25+AZUR*.55*exp(-(r-1.)*1.7)*(1.-core); c*=smoothstep(4.,2.4,r); float al=max(core,min(1.,disc)*.6); gl_FragColor=vec4(c*uK,al*uK); }`}),5),this.orb.material.blendSrc=Di,this.orb.material.blendDst=Ni,this.add(this.orb),this.domeU=Et({uK:Dt(0),uR:Dt(1),uAge:Dt(0),uCore:Dt(1)}),this.dome=Bs(new Cs(1,64,40),rn({uniforms:this.domeU,vertexShader:"varying vec3 vN,vP,vL; void main(){ vL=position; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`precision highp float; ${kt}${wt} varying vec3 vN,vP,vL; uniform float uK,uR,uAge,uCore; void main(){ vec3 V=normalize(cameraPosition-vP); float f=1.-abs(dot(normalize(vN),V)); float n=fbm3(vL*3.2+vec3(0.,-uW*.8,0.)); float n2=fbm3(vL*7.+uW*.5); float s=smoothstep(-.12,.12,vL.x+(n-.5)*.5); vec3 col=mix(CRIM,AZUR,s); float rim=smoothstep(.50,1.,f); float vein=smoothstep(.06,.0,abs(n-.5))*1.1+smoothstep(.045,.0,abs(n2-.5))*.6; float core=pow(1.-f,2.)*(1.-uAge); vec3 c=col*(rim*1.7+vein*.95+.20)+vec3(1.)*(pow(f,7.)*2.2+vein*rim*.9)+mix(col,vec3(1.),.55)*core*1.5*uCore+vec3(.9,.7,1.)*exp(-pow((vL.x+(n-.5)*.35)*11.,2.))*1.1; float er=smoothstep(uAge*1.15-.25,uAge*1.15,n+.12); gl_FragColor=vec4(c*uK*er,1.); }`}),5),this.add(this.dome),this.pilU=Et({uK:Dt(0),uTw:Dt(0)}),this.pillar=Bs(new qn(1,1,1,48,1,!0).translate(0,.5,0),rn({uniforms:this.pilU,vertexShader:"varying vec3 vN,vP,vL; void main(){ vL=position; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`precision highp float; ${kt}${wt} varying vec3 vN,vP,vL; uniform float uK,uTw; void main(){ vec3 V=normalize(cameraPosition-vP); float f=abs(dot(normalize(vN),normalize(vec3(V.x,0.,V.z)))); float a=atan(vL.z,vL.x); float n=fbm(vec2(a*3.+vL.y*9.,vL.y*26.-uW*9.)); float h=fract(a/6.2831+vL.y*2.2-uW*.7); vec3 col=mix(CRIM,AZUR,smoothstep(.45,.55,abs(h-.5)*2.)); vec3 c=(col*(.5+2.2*smoothstep(.45,.8,n))*smoothstep(0.,.55,f)+vec3(1.7)*pow(f,5.))*uK*smoothstep(1.,.35,vL.y); gl_FragColor=vec4(c,1.); }`}),5),this.add(this.pillar),this.rings=Array.from({length:4},()=>{let t=Et({uK:Dt(0),uC:Dt(bi(1,1,1))}),n=Bs(new qn(1,.96,1,64,1,!0).translate(0,.5,0),rn({uniforms:t,vertexShader:"varying vec3 vL,vP; void main(){ vL=position; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`precision highp float; ${kt}${wt} varying vec3 vL,vP; uniform float uK; uniform vec3 uC; void main(){ float a=atan(vL.z,vL.x); float n=vn(vec2(a*26.,uW*3.))*.6+vn(vec2(a*70.,2.))*.4; float h=1.-vL.y; float k=pow(h,2.)*smoothstep(1.-n*.95,1.,h+.18); gl_FragColor=vec4((uC*1.6+vec3(.5)*pow(h,6.))*k*uK,1.); }`}),5);return this.add(n),n});let e=on(77);this.lev=Array.from({length:150},(t,n)=>({a:e()*Hn,r:2.5+e()*11,h:.8+e()*8,s:n<10?.7+e()*.7:.07+e()*e()*.55,d:e(),sp:e()*6,w:.3+e()})),this.levM=new Ss(Si(za(9,1),"#39406a"),Ba(),150),this.levM.frustumCulled=!1,this.levM.visible=!1,this.add(this.levM)}setAura(e,t,n,s=3.4,r=1.7){for(let a of this.aura[e]){let o=a.material.uniforms;a.visible=n>.01,o.uK.value=n,o.uPos.value.set(t.x,t.y-.12,t.z),o.uSize.value.set(r,s)}}setRift(e,t){let n=this.rifts[e];if(n.visible=!!t&&t.open>.01&&(t.k??1)>.01,!n.visible)return;n.position.set(...t.pos),n.rotation.set(t.rx||0,t.ry||0,t.rz||0,"YXZ"),n.scale.set(t.len,t.len*.55,1);let s=n.material.uniforms;s.uO.value=t.open,s.uK.value=t.k??1,s.uClose.value=t.close??0}setWave(e,t){let n=this.waves[e];n.visible=!!t&&t.k>.01,n.visible&&(n.position.copy(t.pos),n.quaternion.setFromUnitVectors(bi(1,0,0),t.dir).multiply(new cn().setFromAxisAngle(bi(1,0,0),t.roll)),n.scale.setScalar(t.s),n.material.uniforms.uK.value=t.k,t.c&&n.material.uniforms.uC.value.set(...t.c))}setOrb(e,t,n){this.orb.visible=n>.01&&t>.01,this.orbU.uPos.value.copy(e),this.orbU.uR.value=t,this.orbU.uK.value=n}setDome(e,t,n,s,r=1){this.domeU.uCore.value=r,this.dome.visible=n>.01,this.dome.position.copy(e),this.dome.scale.setScalar(Math.max(t,.01)),this.domeU.uK.value=n,this.domeU.uAge.value=s}setPillar(e,t,n,s){this.pillar.visible=s>.01,this.pillar.position.copy(e),this.pillar.scale.set(t,n,t),this.pilU.uK.value=s}setRing(e,t,n,s,r,a){let o=this.rings[e];o.visible=r>.01,o.position.set(...t),o.scale.set(n,s,n),o.material.uniforms.uK.value=r,a&&o.material.uniforms.uC.value.set(...a)}setLevitate(e,t,n,s,r=1,a=null){let o=this.levM;if(o.visible=n>.001,!o.visible)return;let l=new Ge,h=bi(),c=new cn,u=new hn,f=bi();this.lev.forEach((d,m)=>{m<12&&(d.a=Math.PI+.5+y_(m)*2.1);let g=Ie(d.d*.5,d.d*.5+.5,n),p=Ie(d.d*.6,d.d*.6+.4,s),x=d.a+e*(m<12?.01:.1)*r*d.w+p*4,M=Ue(m<12?d.r+4:d.r,.4,p);h.set(t.x+Math.cos(x)*M,Ue(-.3,d.h+Math.sin(e*.9+d.sp)*.18,g),t.z+Math.sin(x)*M),h.y=Ue(h.y,t.y,p);let S=a?Ie(1.8+d.s*6,4.5+d.s*9,h.distanceTo(a)):1;u.set(e*d.w*.5+d.sp,e*.4*d.w,d.sp),f.setScalar(d.s*Ie(0,.08,g)*(1-p*.85)*S),l.compose(h,c.setFromEuler(u),f),o.setMatrixAt(m,l)}),o.instanceMatrix.needsUpdate=!0}};var ut={};ut.kIdle=et({hip:[0,-.02,0],hr:[0,.18,0],sp:[.04,-.05,0],hd:[.06,-.12,0],hl:[.09,-.49,.05],hr_:[.13,-.48,.04],sd:[.35,-.7,.55],fl:[.12,0,-.1,.4,0],fr:[.12,0,.12,.2,0]});ut.kGuard=et({hip:[0,-.15,-.02],hr:[.08,.45,0],sp:[.14,-.1,0],hd:[-.12,-.36,0],hr_:[-.12,-.25,.36],er:[.7,-.6,-.1],el:[.7,-.5,.1],sd:[.02,.45,.9],two:[1],fl:[.2,0,-.42,.7,0],fr:[.1,0,.34,.1,0]});ut.kLow=et({hip:[0,-.3,-.05],hr:[.25,.35,0],sp:[.42,.15,0],hd:[-.5,-.4,0],hl:[.02,-.38,.28],hr_:[.3,-.33,-.22],er:[.5,.4,-.8],sd:[.45,-.15,-.88],fl:[.18,0,.42,.1,0],fr:[.22,0,-.55,.6,.45]});ut.kRun=et({plant:[0],hip:[0,-.16,.05],hr:[.42,.05,0],sp:[.36,.1,0],hd:[-.6,-.1,0],hl:[.16,-.32,-.34],el:[.5,.5,-.6],hr_:[.22,-.34,-.33],er:[.5,.5,-.6],sd:[.25,.12,-.96]});ut.kWindR=et({hip:[0,-.18,-.05],hr:[.05,-.45,0],sp:[.08,-.65,.05],hd:[-.05,.85,0],hl:[-.18,-.02,.36],hr_:[.16,.2,-.16],er:[.9,.1,-.3],sd:[.15,.55,-.82],fl:[.14,0,.36,.1,0],fr:[.2,0,-.42,.7,0]});ut.kCutR=et({hip:[0,-.26,.12],hr:[.15,.4,0],sp:[.32,.62,.05],hd:[-.3,-.8,0],hl:[.32,-.25,-.28],hr_:[-.36,-.26,.26],er:[.6,.2,.3],sd:[-.86,-.42,.28],fl:[.18,0,-.45,.7,.3],fr:[.12,0,.46,.1,0]});ut.kMidR=et({hip:[0,-.22,.06],hr:[.1,0,0],sp:[.18,.05,0],hd:[-.2,0,0],hl:[.2,-.2,0],hr_:[0,-.04,.5],er:[.8,-.2,-.1],sd:[-.12,.1,.98],fl:[.16,0,-.2,.5,0],fr:[.14,.04,.2,.2,0]});ut.kWindL=et({hip:[0,-.22,0],hr:[.12,.55,0],sp:[.2,.7,0],hd:[-.15,-1,0],hl:[.1,-.3,.25],hr_:[-.36,-.16,.14],er:[.6,.5,.4],sd:[-.5,.15,-.85],fl:[.2,0,-.42,.7,.2],fr:[.12,0,.36,.1,0]});ut.kCutL=et({hip:[0,-.18,.05],hr:[0,-.4,0],sp:[0,-.75,0],hd:[-.05,1,0],hl:[0,-.2,.38],hr_:[.42,.1,.12],er:[.4,-.6,-.5],sd:[.92,.32,.18],fl:[.12,0,.42,.1,0],fr:[.2,0,-.45,.8,.25]});ut.kWindUp=et({hip:[0,-.34,0],hr:[.2,.6,0],sp:[.42,.45,0],hd:[-.45,-.9,0],hl:[.2,-.3,-.2],hr_:[-.26,-.4,.12],er:[.6,.4,.2],sd:[-.55,-.45,-.7],fl:[.2,0,-.45,.7,.3],fr:[.14,0,.42,.1,0]});ut.kCutUp=et({hip:[0,-.02,.05],hr:[-.05,-.3,0],sp:[-.22,-.5,0],hd:[.05,.7,0],hl:[.25,-.35,-.1],hr_:[.22,.42,.18],er:[.8,-.2,-.4],sd:[.42,.88,-.1],fl:[.12,0,.35,.1,0],fr:[.18,.02,-.35,.8,.5]});ut.kOver=et({plant:[0],hip:[0,.02,0],hr:[-.2,0,0],sp:[-.38,0,0],hd:[.35,0,0],hr_:[-.1,.34,-.02],er:[.9,.3,.4],el:[.9,.3,.4],two:[1],sd:[0,.35,-.94],fl:[.14,.42,-.1,.2,.8],fr:[.12,.62,.22,.2,.5]});ut.kOverCut=et({hip:[0,-.36,.05],hr:[.35,0,0],sp:[.55,0,0],hd:[-.55,0,0],hr_:[-.14,-.14,.44],er:[.8,-.3,0],el:[.8,-.3,0],two:[1],sd:[0,.12,.99],fl:[.22,0,-.45,.5,.5],fr:[.16,0,.36,.2,0]});ut.kPress=et({hip:[0,-.24,.1],hr:[.22,.25,0],sp:[.32,.1,0],hd:[-.4,-.25,.08],hr_:[-.06,-.12,.4],er:[.85,-.3,0],el:[.8,-.4,0],two:[1],sd:[-.55,.62,.56],fl:[.2,0,-.55,.6,.45],fr:[.14,0,.32,.1,0]});ut.kTuck=et({plant:[0],hip:[0,.05,0],hr:[.3,0,0],sp:[.7,.2,0],hd:[.2,0,0],hl:[.1,-.3,.3],hr_:[.35,-.2,0],sd:[.7,.1,-.6],fl:[.12,.52,.14,.1,.8],fr:[.12,.42,.02,.1,.9]});ut.kFly=et({plant:[0],hip:[0,0,0],hr:[-.2,.2,0],sp:[.42,.2,.1],hd:[.35,0,.1],hl:[.22,.05,.42],hr_:[.28,.05,.38],sd:[.6,.6,.5],fl:[.14,.22,.45,.1,-.4],fr:[.16,.35,.52,.1,-.3]});ut.kSkid=et({hip:[0,-.46,-.06],hr:[.35,.5,0],sp:[.38,.1,.1],hd:[-.6,-.55,0],hl:[.1,-.5,.24],el:[.8,.1,-.3],hr_:[.36,-.36,-.1],er:[.5,.3,-.8],sd:[.72,-.42,-.4],fl:[.32,0,-.42,.9,0],fr:[.18,0,.44,.2,0]});ut.kRaise=et({hip:[0,-.06,0],hr:[0,-.2,0],sp:[-.16,-.1,0],hd:[.02,.25,0],hl:[.22,-.4,.08],hr_:[.05,.5,.08],er:[.9,0,-.2],sd:[.06,1,.05],fl:[.18,0,.18,.2,0],fr:[.2,0,-.2,.6,0]});ut.kThrust=et({hip:[0,-.22,.2],hr:[.25,.5,0],sp:[.25,.35,0],hd:[-.35,-.75,0],hl:[.35,-.15,-.3],hr_:[-.12,0,.52],er:[.6,-.6,0],sd:[.15,.05,.98],fl:[.18,0,-.7,.6,.6],fr:[.12,0,.42,.1,0]});ut.kSpent=et({hip:[0,-.1,0],hr:[.08,.15,.03],sp:[.3,.05,.05],hd:[.22,-.05,-.05],hl:[.05,-.46,.12],hr_:[.12,-.48,.06],sd:[.35,-.72,.4],fl:[.17,0,-.14,.5,0],fr:[.15,0,.16,.3,0]});ut.rIdle=et({hip:[0,0,0],hr:[0,-.12,0],sp:[-.03,.02,0],hd:[.05,.1,0],hl:[.13,-.49,.05],hr_:[.13,-.49,.05],fl:[.16,0,.08,.3,0],fr:[.16,0,-.08,.4,0]});ut.rGuard=et({hip:[0,-.14,-.02],hr:[.05,-.45,0],sp:[.12,-.1,0],hd:[-.08,.5,0],hl:[-.02,-.08,.4],el:[.6,-.7,0],hr_:[.06,-.2,.2],er:[.7,-.6,-.3],fl:[.12,0,.34,.1,0],fr:[.22,0,-.38,.8,0]});ut.rCharge=et({plant:[0],hip:[0,-.18,.05],hr:[.38,-.1,0],sp:[.35,-.35,0],hd:[-.55,.35,0],hl:[-.05,-.1,.34],hr_:[.22,-.22,-.32],er:[.6,.3,-.7]});ut.rBlock=et({hip:[0,-.22,-.1],hr:[-.02,-.4,0],sp:[.05,-.15,0],hd:[-.05,.5,0],hl:[-.14,.1,.33],el:[.75,-.6,.2],hr_:[-.04,-.06,.3],er:[.8,-.5,.1],fl:[.14,0,.36,.1,0],fr:[.2,0,-.52,.8,.2]});ut.rBlock2=et({hip:[0,-.18,-.12],hr:[0,.3,0],sp:[0,.45,0],hd:[0,-.7,0],hl:[.05,-.2,.2],hr_:[-.12,.08,.36],er:[.8,-.6,.1],fl:[.2,0,-.42,.8,.1],fr:[.14,0,.32,.1,0]});ut.rCross=et({hip:[0,-.42,0],hr:[-.1,0,0],sp:[.02,0,0],hd:[-.35,0,0],hl:[-.17,.28,.26],el:[.9,-.2,.2],hr_:[-.17,.25,.3],er:[.9,-.2,.2],fl:[.3,0,.18,.7,0],fr:[.3,0,-.18,.7,0]});ut.rWind=et({hip:[0,-.24,-.08],hr:[.05,-.6,0],sp:[.1,-.7,0],hd:[-.05,1.1,0],hl:[0,-.05,.38],hr_:[.25,-.1,-.25],er:[.6,.1,-.8],fl:[.12,0,.36,.1,0],fr:[.2,0,-.42,.8,0]});ut.rPunch=et({hip:[0,-.24,.22],hr:[.15,.5,0],sp:[.18,.55,0],hd:[-.2,-.95,0],hl:[.2,-.25,-.1],el:[.5,0,-.9],hr_:[-.14,.02,.53],er:[.8,-.3,0],fl:[.18,0,-.55,.7,.5],fr:[.12,0,.45,.1,0]});ut.rLean=et({hip:[0,-.2,.14],hr:[-.35,-.2,0],sp:[-.62,-.1,.08],hd:[-.25,.1,.1],hl:[.3,-.25,.1],hr_:[.3,-.28,0],fl:[.2,0,.3,.3,0],fr:[.22,0,-.3,.6,0]});ut.rUp=et({plant:[0],hip:[0,.05,0],hr:[-.15,0,0],sp:[-.35,0,0],hd:[.25,0,0],hl:[-.05,.45,-.05],el:[.9,.2,.3],hr_:[-.05,.45,-.05],er:[.9,.2,.3],fl:[.16,.45,-.1,.2,.7],fr:[.16,.35,-.2,.3,.8]});ut.rSlam=et({hip:[0,-.52,0],hr:[.45,-.2,0],sp:[.75,-.2,0],hd:[-.75,.3,0],hl:[.12,-.34,.3],el:[.8,.2,-.2],hr_:[-.1,-.5,.2],er:[.8,.3,0],fl:[.24,0,.34,.4,0],fr:[.24,0,-.4,.7,.6]});ut.rKickW=et({hip:[0,-.1,0],hr:[0,-.6,0],sp:[.1,-.3,0],hd:[0,.8,0],hl:[.1,0,.35],hr_:[.25,-.2,.05],fl:[.08,0,.05,.6,0],fr:[.15,.45,-.12,.3,.7],plant:[0]});ut.rKick=et({plant:[0],hip:[0,-.02,-.05],hr:[-.35,.55,-.35],sp:[-.18,.1,.25],hd:[.3,-.5,.1],hl:[.35,-.1,-.1],hr_:[.3,-.25,-.2],fl:[.02,0,-.1,1.2,0],fr:[-.1,1.02,.78,0,-.9],kn:[.2,.6]});ut.rHand=et({hip:[0,-.03,0],hr:[0,.12,0],sp:[-.14,.1,0],hd:[.02,-.18,0],hl:[.2,-.42,.1],hr_:[.1,.5,.1],er:[.9,-.2,-.2],open:[0,1],sd:[0,.4,1],fl:[.18,0,-.14,.4,0],fr:[.18,0,.16,.3,0]});ut.rCast=et({hip:[0,-.16,.12],hr:[.15,.35,0],sp:[.2,.3,0],hd:[-.25,-.55,0],hl:[.25,-.35,-.1],hr_:[-.05,.05,.52],er:[.8,-.4,0],open:[0,1],sd:[.2,1,.05],fl:[.2,0,-.5,.7,.3],fr:[.14,0,.35,.1,0]});ut.rBrace=et({hip:[0,-.3,-.02],hr:[.15,-.35,0],sp:[.25,-.35,0],hd:[-.35,.65,0],hl:[.05,-.28,.3],hr_:[.2,-.3,-.16],er:[.7,.1,-.7],fl:[.2,0,.42,.2,0],fr:[.26,0,-.48,.8,.3]});ut.rHurt=et({plant:[0],hip:[0,0,0],hr:[-.25,0,0],sp:[.4,0,0],hd:[.3,0,0],hl:[.25,.05,.4],hr_:[.25,0,.42],fl:[.16,.2,.42,.2,-.3],fr:[.16,.32,.45,.2,-.3]});ut.rSpent=et({hip:[0,-.09,0],hr:[.05,-.12,-.02],sp:[.24,-.1,-.05],hd:[.2,.05,.05],hl:[.13,-.47,.08],hr_:[-.12,-.34,.26],er:[.8,-.3,-.3],fl:[.19,0,.12,.3,0],fr:[.2,0,-.14,.5,0]});var wi=60,Tr=240,Ed=Vt([[0,1],[15.24,1],[15.36,.45],[15.55,.1],[16.55,.16],[16.72,1.25,"in"],[17.2,1],[19.42,1],[19.52,.12,"out"],[20.25,.14],[20.42,1.3,"in"],[21.02,1],[21.12,.9],[21.3,.4],[21.7,.7],[22.75,.85],[23,.28],[23.45,.35],[23.62,1.2,"in"],[23.76,1],[23.84,.9],[23.98,.14],[24.2,.5],[24.82,1],[24.92,.5],[25.02,.18],[25.12,1.2,"in"],[26.3,1],[27.4,.8],[29.6,.8],[30.35,.9],[30.5,.12,"out"],[30.7,.3],[30.95,1.3],[32.4,1],[33.4,.7],[34.6,.8],[38.4,1.1],[41,1.25],[42.4,1.1],[43.4,.8],[46.7,.8],[47,1.2],[47.8,1],[48,.14],[48.5,.3],[50.2,.55],[50.55,.08],[51.2,.05],[51.3,1.1,"lin"],[53.5,.8],[54.4,.75],[60,.8]]),S_=Vt([[0,1],[33.7,1],[34.7,-.28],[37.3,-.35],[38.6,1],[43.4,1],[44.4,0],[46.8,-.35],[51.2,-.5],[51.4,1,"lin"],[60,1]]),Pc=wi*Tr+Tr,bu=new Float64Array(Pc+1),wu=new Float64Array(Pc+1);for(let i=1;i<=Pc;i++){let e=(i-.5)/Tr,t=Ed(e);bu[i]=bu[i-1]+t/Tr,wu[i]=wu[i-1]+t*S_(e)/Tr}var Td=i=>e=>{let t=rt(e*Tr,0,Pc-1),n=Math.floor(t);return i[n]+(i[n+1]-i[n])*(t-n)},os=Ed,Tn=Td(bu),Ad=Td(wu);var ka=class{constructor(e,t,{poses:n=ut,world:s=Tn}={}){this.poses=n,this.world=s,this.prefix=e,this.seed=t,this.keys=[],this.runs=[],this.faces=[],this.tmp=et(),this.shakes=[]}key(e,t,n={},s="io"){let r=this.keys[this.keys.length-1],a=this.poses[this.prefix+t];if(!a)throw new Error("pose "+t);let o=et({...n},a);return!n.p&&r&&(o.p=r.pose.p.slice()),!n.yaw&&r&&(o.yaw=r.pose.yaw.slice()),!n.tilt&&n.keepTilt&&r&&(o.tilt=r.pose.tilt.slice()),this.keys.push({t:e,pose:o,ease:s,start:s==="cut"||!r?e:r.start}),this}run(e,t,n=3.2,s=.46){return this.runs.push({t0:e,t1:t,hz:n,stride:s}),this}shake(e,t,n){return this.shakes.push({t0:e,t1:t,a:n}),this}face(e,t,n={},s=.09){return this.faces.push({t:e,e:{...id[t],...n},d:s}),this}index(e){let t=this.keys,n=0,s=t.length-1;for(;n<s;){let r=n+s+1>>1;t[r].t<=e?n=r:s=r-1}return n}take(e){return this.keys[this.index(e)].start}sample=(e,t=et())=>{let n=this.keys,s=this.index(e),r=n[s],a=n[s+1];if(!a||a.ease==="cut")vu(r.pose,r.pose,0,t);else{let h=rt((e-r.t)/(a.t-r.t)),c=Ca[a.ease](h);if(vu(r.pose,a.pose,c,t),t.plant[0]>.5)for(let u of["fl","fr"]){let f=Math.hypot(r.pose[u][0]-a.pose[u][0],r.pose[u][2]-a.pose[u][2]);t[u][1]+=Math.min(.12,f*.22)*Math.sin(Math.PI*rt(c))}}let o=this.world(e),l=Math.sin(o*2.1+this.seed)*.011;t.sp[0]+=l,t.hip[1]+=l*.35,t.hl[1]+=l*.5,t.hr_[1]+=l*.5,t.hd[1]+=Ht(o*.5,this.seed)*.03,t.hd[2]+=Ht(o*.4,this.seed+3)*.02;for(let h of this.runs)if(e>=h.t0&&e<h.t1){let c=o*h.hz*Hn,u=Math.min(1,Ie(h.t0,h.t0+.08,e)),f=g=>Math.cos(g)*h.stride,d=g=>Math.max(0,Math.sin(g))**.8*.36,m=g=>(Math.sin(g)>0?.9*Math.sin(g):0)-.25*Math.max(0,Math.cos(g));for(let[g,p]of[["fl",0],["fr",Math.PI]]){let x=c+p;t[g][0]+=(.09-t[g][0])*u,t[g][1]+=(d(x)-t[g][1])*u,t[g][2]+=(f(x)-.12-t[g][2])*u,t[g][3]+=(.05-t[g][3])*u,t[g][4]+=(m(x)-t[g][4])*u}t.hip[1]+=Math.abs(Math.sin(c))*.05*u,t.hr[1]+=Math.cos(c)*.16*u,t.sp[1]-=Math.cos(c)*.2*u}for(let h of this.shakes)if(e>=h.t0&&e<h.t1){let c=e*38;t.p[0]+=Ht(c,1)*.012*h.a,t.sp[2]+=Ht(c,2)*.03*h.a,t.hr_[1]+=Ht(c,3)*.02*h.a,t.hl[1]+=Ht(c,5)*.02*h.a,t.hd[2]+=Ht(c,4)*.02*h.a}return t};expr(e){let t=this.faces,n=t.length-1;for(;n>0&&t[n].t>e;)n--;let s=t[Math.max(0,n-1)].e,r=t[n],a=n?Ie(0,1,(e-r.t)/r.d):1,o={};for(let h in r.e)o[h]=s[h]+(r.e[h]-s[h])*a;let l=(e*.37+this.seed*.31)%1;return o.open>.5&&o.open<.9&&l<.035&&(o.open*=Math.abs(l/.035*2-1)),o.gx+=Ht(e*1.3,this.seed)*.05,o}};var Zt=Math.PI/2,An=new ka("k",1),Rn=new ka("r",7);An.key(0,"Idle",{p:[-4.6,0,0],yaw:[Zt]}).key(6.4,"Idle",{hd:[.3,-.12,0]}).key(7.25,"Idle",{hd:[.3,-.12,0]}).key(7.55,"Idle",{hd:[-.05,-.15,0]},"out").key(10.45,"Idle").key(10.9,"Idle",{hr_:[.24,-.42,.16],sd:[.45,-.45,.8],sp:[.02,-.2,0]},"out").key(12.3,"Guard").key(13,"Low",{},"io").key(13.6,"Low",{p:[-13,0,0],yaw:[Zt]},"cut");An.face(0,"closed").face(7.28,"focus",{},.12).face(12.4,"fierce",{mo:0,open:.85}).face(13.6,"fierce",{mo:.2});Rn.key(0,"Idle",{p:[4.6,0,0],yaw:[-Zt]}).key(8.5,"Idle",{hd:[.28,.1,0]}).key(8.9,"Idle",{hd:[.28,.1,0]}).key(9.4,"Idle",{hd:[-.12,.12,0]},"io").key(11.4,"Idle",{open:[0,1]}).key(11.5,"Idle",{open:[0,1],hr_:[.16,-.3,.26],sd:[0,.2,1]},"cut").key(11.86,"Idle",{open:[0,1],hr_:[.16,-.28,.27],sd:[0,.2,1]}).key(11.9,"Idle",{hr_:[.15,-.33,.24],sd:[0,.2,1]},"lin").key(12.4,"Idle",{hr_:[.15,-.32,.24],sd:[0,.2,1]}).key(13.4,"Guard").key(14.45,"Brace",{p:[9.5,0,0],yaw:[-Zt]},"cut");Rn.face(0,"calm",{open:.35}).face(9.05,"calm",{open:.75,brow:.6},.35).face(12.4,"focus").face(14.4,"fierce",{mo:0});An.key(13.78,"Run",{p:[-11.6,0,0]},"in").key(14.95,"WindR",{p:[-1.9,.1,0],plant:[0]},"lin").key(15.13,"Press",{p:[-.8,0,0]},"lin").key(16.55,"Press",{p:[-.7,0,0],sp:[.4,.18,0]}).key(16.8,"Guard",{p:[-1.9,0,0]},"out").key(17.4,"WindR",{p:[-1.5,0,0]}).key(17.62,"CutR",{p:[-.95,0,0]},"whip").key(17.95,"WindL",{p:[-.8,0,0]}).key(18.14,"CutL",{p:[-.35,0,0]},"whip").key(18.42,"WindL",{p:[-.1,.12,0],yaw:[Zt-2.2]},"in").key(18.63,"CutL",{p:[.55,0,0],yaw:[Zt-Math.PI*2],sd:[.12,.22,.95],sp:[.12,-.15,0],hr_:[.12,.02,.36]},"in").key(18.64,"CutL",{p:[.55,0,0],yaw:[Zt],sd:[.12,.22,.95],sp:[.12,-.15,0],hr_:[.12,.02,.36]},"hold").key(18.84,"CutL",{p:[.6,0,0],yaw:[Zt]},"out").key(19.08,"WindUp",{p:[.85,0,.1],hip:[0,-.48,0]},"out").key(19.36,"WindUp",{p:[1,0,.1]}).key(19.46,"MidR",{p:[1.1,0,.1],hr_:[-.02,-.12,.5],sd:[-.18,.25,.95]},"in").key(20.3,"CutUp",{p:[1.2,.02,.1],sp:[-.26,-.55,0]},"lin").key(20.55,"Guard",{p:[.9,0,0]}).key(20.95,"Low",{}).key(21.15,"Tuck",{p:[1,.9,0],tilt:[.6,0,0]},"out").key(21.75,"Tuck",{p:[1.6,4.1,0],tilt:[4.4,0,0]},"out").key(22.3,"Over",{p:[2.2,5.3,0],tilt:[6.1,0,0]},"out").key(22.6,"Over",{p:[2.2,5.6,0],tilt:[-.2,0,0]},"cut").key(23.42,"Over",{p:[3.1,4.6,0],tilt:[.25,0,0]},"in").key(23.68,"OverCut",{p:[4.55,.62,0],hip:[0,-.06,0],plant:[0],fl:[.2,.32,-.45,.4,.9],fr:[.16,.22,.25,.2,.2]},"in").key(24.3,"OverCut",{p:[4.6,.55,0],hip:[0,-.06,0],plant:[0],fl:[.2,.3,-.5,.4,.9],fr:[.16,.18,.25,.2,.2]}).key(24.55,"Guard",{p:[4.35,0,0]},"out").key(24.8,"Guard",{p:[4.4,0,0],sp:[.3,-.1,0]}).key(24.86,"Fly",{p:[4.2,.35,0]},"lin").key(25.1,"Fly",{p:[3.7,.7,0],tilt:[-.3,0,0]},"lin").key(25.2,"Fly",{p:[1.5,1,0],tilt:[-.35,0,0]},"cut").key(25.55,"Tuck",{p:[-2.6,.75,0],tilt:[-1.2,0,0],sp:[.5,.2,0]},"lin").key(25.72,"Skid",{p:[-4.2,0,0]},"out").key(26.45,"Skid",{p:[-7,0,0]},"out").key(27.4,"Skid",{p:[-7,0,0],hip:[0,-.4,-.04],hd:[-.55,-.5,.05]});An.run(13.7,14.85,2.9,.56).face(14.9,"shout").face(15.6,"fierce").face(16.8,"focus").face(17.45,"fierce").face(18.6,"shout",{mo:.7}).face(19,"focus").face(19.45,"fierce").face(20.8,"focus").face(22.6,"shout").face(24,"fierce").face(24.84,"pain").face(26.35,"tired",{open:.5}).face(26.75,"smirk",{gx:0},.22);An.shake(15.14,16.5,1).shake(23.7,24.3,1);Rn.key(14.62,"Charge",{p:[8.4,0,0]},"in").key(15,"Charge",{p:[1.7,.03,0]},"lin").key(15.13,"Block",{p:[.62,0,0]},"lin").key(16.55,"Block",{p:[.72,0,0],sp:[.1,-.2,0]}).key(16.8,"Guard",{p:[1.6,0,0]},"out").key(17.45,"Guard",{p:[1,0,0]}).key(17.6,"Block",{p:[.75,0,0]},"snap").key(17.8,"Block",{p:[.95,0,0]},"out").key(18.1,"Block2",{p:[1.15,0,0]},"snap").key(18.4,"Block2",{p:[1.45,0,0]},"out").key(18.62,"Cross",{p:[1.95,0,0],hip:[0,-.2,-.05],hl:[-.17,.05,.34],hr_:[-.17,0,.38]},"snap").key(18.86,"Wind",{p:[2.05,0,0]},"io").key(19.06,"Punch",{p:[1.95,0,0]},"snap").key(19.32,"Punch",{p:[1.95,0,0]}).key(19.55,"Lean",{p:[2.25,0,0]},"out").key(20.3,"Lean",{p:[2.32,0,0],sp:[-.7,-.12,.1]}).key(20.52,"Guard",{p:[3.2,0,0]},"out").key(20.78,"Up",{p:[4.2,1.1,0]},"out").key(20.92,"Up",{p:[4.4,1,0]},"lin").key(21.03,"Slam",{p:[4.6,0,0]},"in").key(21.9,"Slam",{p:[4.6,0,0]}).key(22.6,"Guard",{p:[5.6,0,0],hd:[-.6,.4,0]}).key(23.3,"Guard",{p:[5.6,0,0],hd:[-.7,.4,0]}).key(23.64,"Cross",{p:[5.6,0,0]},"out").key(23.8,"Cross",{p:[5.6,-.12,0],hip:[0,-.52,0]},"out").key(24.2,"Cross",{p:[5.6,-.12,0],hip:[0,-.5,0]}).key(24.45,"Cross",{p:[5.5,0,0],hip:[0,-.2,0],hl:[.1,.35,.35],hr_:[.1,.35,.35]},"snap").key(24.66,"KickW",{p:[5.4,0,0]}).key(24.83,"Kick",{p:[5.2,0,0]},"snap").key(25.18,"Kick",{p:[5.2,0,0]}).key(25.6,"Guard",{p:[5.4,0,0]},"io").key(27.3,"Idle",{p:[5.4,0,0]});Rn.run(14.6,15,2.2,.5).face(15.12,"fierce").face(16.8,"focus").face(18.95,"fierce").face(19.5,"shock").face(20.45,"focus").face(20.85,"shout").face(22,"fierce",{mo:0}).face(23.6,"fierce").face(24.7,"shout").face(25.6,"calm",{brow:.7});Rn.shake(15.14,16.5,1).shake(23.7,24.3,1.3);An.key(27.41,"Spent",{p:[-7.5,0,0],yaw:[Zt]},"cut").key(28.2,"Spent",{}).key(28.65,"Raise",{},"out").key(30.2,"Raise",{sp:[-.2,-.1,0]}).key(30.36,"WindR",{},"in").key(30.56,"CutR",{p:[-6.9,0,0]},"whip").key(30.85,"WindL",{p:[-6.8,0,0]}).key(31.02,"CutL",{p:[-6.4,0,0]},"whip").key(31.18,"Over",{p:[-6.4,0,0],fl:[.2,0,-.3,.5,0],fr:[.14,0,.3,.1,0],plant:[1],hip:[0,-.1,0]}).key(31.36,"OverCut",{p:[-6,0,0]},"whip").key(33,"OverCut",{}).key(34.6,"Guard",{}).key(36.4,"Guard",{p:[-6,0,0]}).key(37.4,"Low",{p:[-6,0,0]}).key(37.72,"Tuck",{p:[-5.2,1.7,.4],tilt:[.4,0,0]},"out").key(38.1,"Fly",{p:[-3.8,3.4,.6],tilt:[.5,0,0],sp:[.2,0,0],sd:[.3,.2,-.9]},"lin").key(38.6,"Over",{p:[-2,6,0],tilt:[.2,0,0]},"lin").key(41,"WindR",{p:[-1.6,0,0],yaw:[Zt]},"cut").key(41.16,"CutR",{p:[-.95,0,0]},"whip").key(41.36,"CutR",{p:[-.9,0,0]}).key(41.45,"WindUp",{p:[-.9,0,0]},"cut").key(41.62,"Fly",{p:[-1.1,.15,0],sp:[.1,.2,0]},"out").key(41.85,"WindR",{p:[-1.4,0,0]},"cut").key(42,"Press",{p:[-.75,0,0]},"in").key(42.28,"Press",{p:[-.7,0,0]}).key(42.4,"Fly",{p:[-2.4,.7,0]},"out").key(42.75,"Skid",{p:[-5.6,0,0]},"out").key(43.2,"Skid",{p:[-7.6,0,0]},"out");An.face(27.41,"closed").face(28.35,"focus",{},.1).face(28.7,"shout",{mo:.8}).face(30.2,"fierce").face(33,"focus").face(35.4,"shock",{mo:.1,open:1.1}).face(36.6,"fierce").face(41,"shout").face(41.55,"pain").face(41.9,"fierce").face(42.4,"pain").face(43,"fierce");An.shake(28.7,30.2,.7).shake(42,42.3,1.4);Rn.key(27.41,"Idle",{p:[5.6,0,0],yaw:[-Zt]},"cut").key(30.2,"Idle",{}).key(30.7,"Guard",{}).key(31.3,"Cross",{hip:[0,-.28,0],hl:[-.17,.05,.34],hr_:[-.17,0,.38]}).key(32.9,"Cross",{p:[6.4,0,0],hip:[0,-.3,0],hl:[-.17,.05,.34],hr_:[-.17,0,.38]},"out").key(33,"Idle",{p:[6.9,0,0],yaw:[-Zt]},"cut").key(33.45,"Idle",{p:[6.4,0,0],fl:[.14,0,.3,.2,0],fr:[.14,0,-.3,.3,.4]},"lin").key(33.95,"Idle",{p:[5.9,0,0],fl:[.14,0,-.25,.2,.3],fr:[.14,0,.28,.3,0]},"lin").key(34.6,"Hand",{p:[5.8,0,0],open:[0,1]},"io").key(37.2,"Hand",{sp:[-.2,.1,0]}).key(37.45,"Wind",{open:[0,1]},"io").key(37.7,"Cast",{p:[5.4,0,0]},"whip").key(38.6,"Cast",{}).key(41,"Guard",{p:[.75,0,0],yaw:[-Zt]},"cut").key(41.14,"Block",{p:[.7,0,0]},"snap").key(41.36,"Block",{p:[.9,0,0]},"out").key(41.45,"Wind",{p:[.95,0,0]},"cut").key(41.6,"Punch",{p:[.45,0,0]},"whip").key(41.8,"Punch",{p:[.4,0,0]}).key(41.85,"Wind",{p:[1.3,0,0]},"cut").key(42,"Punch",{p:[.7,0,0]},"in").key(42.28,"Punch",{p:[.65,0,0]}).key(42.4,"Hurt",{p:[2.4,.7,0]},"out").key(42.75,"Brace",{p:[5.6,0,0]},"out").key(43.2,"Brace",{p:[7.6,0,0]},"out");Rn.face(27.41,"calm").face(30.6,"shock",{mo:0}).face(31.4,"pain").face(33,"fierce",{mo:0,open:.8}).face(34.4,"smirk",{brow:.95}).face(37.45,"shout").face(41,"fierce").face(41.5,"shout").face(42.4,"pain").face(43,"fierce");Rn.shake(31.4,32.8,1.2).shake(35,37.2,.5).shake(42,42.3,1.4);An.key(43.21,"Guard",{p:[-3.7,0,2.7],yaw:[Zt]},"cut").key(44.2,"Guard",{}).key(45.2,"Low",{}).key(46.6,"Low",{hip:[0,-.36,-.05]}).key(46.61,"Low",{p:[-15,0,0],yaw:[Zt]},"cut").key(46.72,"Run",{p:[-14.4,0,0]},"in").key(47.45,"WindR",{p:[-2.4,.12,0],plant:[0]},"lin").key(47.63,"Press",{p:[-.92,0,0]},"lin").key(49.2,"Press",{p:[-.92,0,0],sp:[.42,.2,0],hip:[0,-.3,.1]}).key(50.55,"Press",{p:[-.78,0,0],sp:[.46,.25,0],hip:[0,-.32,.14]}).key(50.6,"Thrust",{p:[.3,0,.32],yaw:[Zt]},"cut").key(51.2,"CutR",{p:[1.7,0,.32]},"lin");Rn.key(43.21,"Brace",{p:[3.7,0,2.7],yaw:[-Zt]},"cut").key(45.2,"Brace",{hip:[0,-.36,-.02]}).key(46.6,"Brace",{hip:[0,-.4,-.02]}).key(46.61,"Brace",{p:[15,0,0],yaw:[-Zt]},"cut").key(46.72,"Charge",{p:[14.4,0,0]},"in").key(47.45,"Wind",{p:[2.2,.05,0],plant:[0]},"lin").key(47.63,"Cast",{p:[.92,0,0]},"lin").key(49.2,"Cast",{p:[.92,0,0],sp:[.28,.35,0],hip:[0,-.22,.14]}).key(50.55,"Cast",{p:[.8,0,0],sp:[.32,.4,0],hip:[0,-.24,.18]}).key(50.6,"Punch",{p:[-.3,0,-.32],yaw:[-Zt]},"cut").key(51.2,"Punch",{p:[-1.7,0,-.32]},"lin");An.run(46.68,47.4,2.9,.58).face(43.21,"fierce").face(45.2,"fierce",{}).face(45.55,"shout",{mo:1.1},.2).face(47.6,"fierce").face(49,"shout",{},.3).face(50.6,"focus").shake(45.2,46.6,.8).shake(47.64,50.55,1.3);Rn.run(46.68,47.4,2.5,.55).face(43.21,"fierce").face(45.55,"shout",{mo:1.1},.2).face(47.6,"fierce").face(49,"shout",{},.3).face(50.6,"focus").shake(45.2,46.6,.8).shake(47.64,50.55,1.3);An.key(51.21,"CutR",{p:[3.4,0,.3],yaw:[Zt]},"cut").key(54.2,"CutR",{}).key(55.6,"Spent",{p:[3.4,0,.3]}).key(57.9,"Spent",{}).key(58.6,"Spent",{hip:[0,-.24,0],sp:[.42,.1,.06],fl:[.2,0,-.3,.5,.2]},"out").key(59.1,"Spent",{hip:[0,-.2,0],sp:[.38,.1,.05],fl:[.2,0,-.3,.5,.2]}).key(59.45,"Spent",{hip:[0,-.16,0],sp:[.18,.35,0],hd:[0,.75,0],fl:[.2,0,-.3,.5,.2]},"out").key(61,"Spent",{hip:[0,-.16,0],sp:[.18,.35,0],hd:[0,.78,0],fl:[.2,0,-.3,.5,.2]});Rn.key(51.21,"Punch",{p:[-3.4,0,-.3],yaw:[-Zt]},"cut").key(54.2,"Punch",{}).key(55.6,"Spent",{p:[-3.4,0,-.3]}).key(58.2,"Spent",{}).key(58.9,"Spent",{hip:[0,-.2,0],sp:[.36,-.1,-.06]},"out").key(59.15,"Spent",{hip:[0,-.18,0],sp:[.34,-.1,-.05]}).key(59.5,"Spent",{sp:[.14,.35,0],hd:[0,.7,0]},"out").key(61,"Spent",{sp:[.14,.35,0],hd:[0,.72,0]});An.face(51.21,"focus").face(55,"tired").face(57.6,"pain",{mo:.1}).face(59.15,"focus",{gx:.5});Rn.face(51.21,"focus").face(55,"tired").face(57.9,"pain",{mo:.1}).face(59.2,"focus",{gx:.5});var nt=(i,e,t)=>i.map((n,s)=>Ue(n,e[s],t)),{io:Vi,out:Ar,in:b_}=Ca,vt=(i,e)=>[i[0]+e[0],i[1]+e[1],i[2]+e[2]],Ha=[{a:0,name:"Crane down over the ruined crossing",cam:i=>{let e=Vi(rt(i*1.02));return{p:nt([-7,24,58],[1.2,1.35,15.5],1-Math.pow(1-e,1.25)),l:nt([2,17,-60],[0,2.7,-6],e),f:Ue(44,34,e),r:Ue(-.05,0,e)}}},{a:4.2,name:"Puddle level, behind Kai",hand:.3,cam:i=>({p:nt([-7.3,.3,1.75],[-6.5,.42,1.25],i),l:nt([1.5,1.35,-.7],[3,1.45,-.5],i),f:38,r:.05})},{a:6.4,name:"Kai, eyes open",hand:.25,cam:(i,e,t)=>({p:vt(t.kh,nt([1.2,-.1,.62],[.74,-.015,.36],Ar(i))),l:vt(t.kh,[0,.015,.04]),f:25,r:-.06})},{a:8.5,name:"Ren, eyes lift",hand:.25,cam:(i,e,t)=>({p:vt(t.rh,nt([-.82,-.26,.4],[-1.05,-.12,.62],Vi(i))),l:vt(t.rh,[0,0,.03]),f:26,r:.07})},{a:10.5,name:"Ignition",hand:.4,cam:(i,e,t)=>({p:vt(t.kw,nt([.55,.05,1.15],[.75,.25,1.45],Ar(i))),l:vt(t.kw,nt([.05,0,0],[.32,-.12,0],i)),f:34,r:.12})},{a:11.5,name:"The fist closes",hand:.4,cam:(i,e,t)=>({p:vt(t.rw,nt([-.75,-.15,.55],[-.6,-.08,.45],i)),l:vt(t.rw,[.04,.06,0]),f:30,r:-.1})},{a:12.4,name:"Split screen: eyes",split:!0,cam:(i,e,t)=>({p:vt(t.kh,nt([.8,-.02,.1],[.62,-.02,.08],i)),l:vt(t.kh,[0,-.012,0]),f:17,r:0}),cam2:(i,e,t)=>({p:vt(t.rh,nt([-.8,-.02,.1],[-.64,-.02,.08],i)),l:vt(t.rh,[0,-.014,0]),f:17,r:0})},{a:13.6,name:"Kai sprints",hand:.8,cam:(i,e,t)=>({p:vt(t.kc,nt([2.6,-.62,3.1],[1.6,-.5,2.7],i)),l:vt(t.kc,[.35,-.12,0]),f:40,r:Ue(-.12,-.04,i)})},{a:14.45,name:"Ren charges the lens",hand:1,cam:(i,e,t)=>({p:[Ue(2.9,.2,i),.55,1],l:vt(t.rc,[0,-.05,0]),f:50,r:.12})},{a:14.9,name:"First clash, orbit",cam:(i,e)=>{let t=Ie(15.14,16.6,e),n=Ue(.12,-.72,t),s=Ue(4.6,3.1,Ie(15.1,16.2,e))+2.4*Ie(16.35,16.85,e);return{p:[Math.sin(n)*s,Ue(1,1.55,t),Math.cos(n)*s],l:[0,1.22,0],f:Ue(42,36,t),r:Ue(.05,-.07,t)}}},{a:17.3,name:"Exchange, lateral tracking",hand:.7,cam:(i,e,t)=>({p:[Ue(t.mx-.5,t.mx+.4,i),1.15,Ue(4.7,3.9,i)],l:[t.mx,1.08,0],f:38,r:.03*Math.sin(i*5)})},{a:19.44,name:"The blade passes his eyes",cam:(i,e,t)=>({p:vt(t.rh,nt([-.52,.74,.62],[-.38,.8,.66],i)),l:vt(t.rh,[-.13,.05,0]),f:38,r:Ue(.3,.12,i)})},{a:20.38,name:"Slam",hand:.8,cam:(i,e,t)=>({p:[Ue(5.6,3.4,i),Ue(.85,1.3,i),Ue(7.2,7.9,i)+1.2*Ie(21.1,21.7,e)],l:[Ue(3.1,3.2,i),Ue(1.2,3,Ie(21.1,21.7,e)),0],f:Ue(44,58,Ie(21.1,21.7,e)),r:-.04})},{a:22.6,name:"Falling star",hand:.4,cam:(i,e,t)=>({p:[6.35,Ue(.55,.7,i),1.35],l:nt([t.kc[0],Math.max(t.kc[1]-.35,1.3),0],[4.75,1.35,0],Ie(23.45,23.62,e)),f:Ue(48,58,i),r:Ue(.24,.02,i)})},{a:23.62,name:"Crater",cam:(i,e)=>({p:nt([3.3,1.5,5.4],[3,.9,4.5],Ar(i)),l:[5,1.15,0],f:42,r:.07})},{a:24.42,name:"Counter-kick",hand:.5,cam:(i,e)=>({p:nt([5.9,.62,3.4],[6.3,.75,3.7],i),l:[4.6,1.25,0],f:46,r:-.14})},{a:25.2,name:"Skid to camera",hand:.8,cam:(i,e,t)=>({p:nt([-9.4,.42,1.5],[-9,.5,1.35],i),l:vt(t.kc,[0,-.15,0]),f:44,r:.08})},{a:26.35,name:"Smirk",hand:.3,cam:(i,e,t)=>({p:vt(t.kh,nt([.9,-.16,.46],[.72,-.13,.4],i)),l:vt(t.kh,[0,-.02,.02]),f:27,r:.1})},{a:27.4,name:"Crimson Rift awakens",hand:.3,cam:(i,e,t)=>({p:nt([-5,.32,2.1],[-4.7,.42,2.6],Vi(i)),l:[-7.4,Ue(1.15,1.75,Ie(28.2,28.8,e)),0],f:Ue(40,52,Ie(28.2,29,e)),r:Ue(.03,-.09,i)})},{a:30.2,name:"Space is cut",hand:.4,cam:(i,e,t)=>({p:nt([-9.8,1.75,2.6],[-10.6,2.2,3.3],Ar(i)),l:[-1.5,1.7,-.6],f:46,r:Ue(.1,-.03,i)})},{a:31.42,name:"Ren engulfed",hand:.6,cam:(i,e,t)=>({p:nt([2.6,1,5],[2.9,1.3,6.4],Ar(i)),l:[6,1.3,0],f:44,r:-.06})},{a:33,name:"He walks out of the smoke",hand:.3,cam:(i,e,t)=>({p:nt([3.7,.62,1.1],[3.6,.75,1.25],i),l:vt(t.rc,[0,Ue(.15,.42,i),0]),f:40,r:.06})},{a:34.6,name:"Azure Collapse",cam:(i,e)=>({p:nt([.6,.7,7.4],[-2.6,1.5,11.6],Vi(i)),l:nt([5.2,2.6,0],[3,3.7,0],Vi(i)),f:Ue(46,50,i),r:Ue(-.06,.03,i)})},{a:37.38,name:"Through the debris",hand:.7,cam:(i,e,t)=>({p:vt(t.kc,nt([-2.6,.2,2.6],[-2.4,-.7,2.7],i)),l:vt(t.kc,[1.5,.35,-.4]),f:52,r:Ue(0,.2,i)})},{a:38.6,name:"Two comets",cam:(i,e)=>({p:nt([-3,1.6,27],[4,3.2,25],i),l:nt([0,9.5,-6],[0,8.8,-6],i),f:46,r:Ue(-.04,.04,i)})},{a:41,name:"Cut one",hand:1,cam:i=>({p:nt([1.9,1.35,2],[1.6,1.3,1.8],i),l:[-.35,1.25,0],f:44,r:-.15})},{a:41.45,name:"Cut two",hand:1,cam:i=>({p:nt([-1.9,1.15,1.9],[-2.2,1.2,2.1],i),l:[.1,1.25,0],f:44,r:.16})},{a:41.85,name:"Cut three",hand:.6,cam:(i,e)=>({p:[0,Ue(.8,1.9,Ie(42.3,43,e)),Ue(3.4,8.9,Ie(42.28,42.72,e))],l:[0,1.15,0],f:Ue(46,64,Ie(42.3,42.75,e)),r:0})},{a:43.2,name:"The sky chooses sides",cam:i=>({p:nt([0,.75,8.6],[0,.95,10.2],Vi(i)),l:nt([0,1.75,0],[0,3.6,0],Vi(i)),f:Ue(50,58,i),r:0})},{a:45.2,name:"Split screen: war cry",split:!0,hand:.9,cam:(i,e,t)=>({p:vt(t.kh,nt([1.15,-.1,.5],[.9,-.06,.38],i)),l:vt(t.kh,[0,-.02,0]),f:15,r:.05}),cam2:(i,e,t)=>({p:vt(t.rh,nt([-1.15,.12,.42],[-.92,.1,.3],i)),l:vt(t.rh,[0,-.02,0]),f:15,r:-.05})},{a:46.6,name:"Launch: Kai",hand:.6,cam:(i,e,t)=>({p:vt(t.kc,nt([2.3,-.55,2.5],[1.5,-.45,2.1],i)),l:vt(t.kc,[.4,.05,0]),f:42,r:-.12})},{a:46.96,name:"Launch: Ren",hand:.6,cam:(i,e,t)=>({p:vt(t.rc,nt([-3.1,.4,.35],[-2.2,.3,.1],i)),l:vt(t.rc,[-.1,.22,0]),f:42,r:.12})},{a:47.26,name:"Convergence",cam:i=>({p:nt([0,1.5,7.6],[0,1.15,5.4],b_(i)),l:[0,1.2,0],f:58,r:0})},{a:47.54,name:"The clash, orbit",cam:(i,e)=>{let t=Ie(47.9,50.6,e),n=Ue(.6,-.8,t),s=Ue(3.9,5.6,Ie(48.6,50.4,e))-.4*Ie(47.54,48,e);return{p:[Math.sin(n)*s,Ue(.85,1.45,t),Math.cos(n)*s],l:[0,Ue(1.22,1.6,t),0],f:Ue(44,58,t),r:Ue(-.08,.1,t)}}},{a:50.6,name:"Zero hour",cam:i=>({p:nt([.3,.95,3.7],[-.3,.95,3.4],i),l:[0,1.15,0],f:42,r:.1})},{a:51.2,name:"Detonation",cam:i=>({p:nt([0,58,88],[0,92,150],Ar(i)),l:nt([0,10,0],[0,24,0],i),f:52,r:0})},{a:54.2,name:"Silence",hand:.2,cam:i=>({p:nt([-1.8,.35,7.8],[.6,.48,6.9],Vi(i)),l:nt([0,1.15,0],[0,1.25,0],i),f:44,r:0})},{a:56.7,name:"The blade dies",hand:.3,cam:(i,e,t)=>({p:vt(t.kw,nt([.75,.05,1.15],[.68,0,1],i)),l:vt(t.kw,[.22,-.25,0]),f:36,r:-.06})},{a:57.5,name:"The armour dies",hand:.3,cam:(i,e,t)=>({p:vt(t.rh,nt([-1,-.22,.75],[-.92,-.18,.68],i)),l:vt(t.rh,[.02,-.13,0]),f:32,r:.06})},{a:58.3,name:"Neither falls",cam:i=>({p:nt([0,.42,7.9],[0,.55,9.3],Vi(i)),l:nt([0,1.95,0],[0,2.3,0],i),f:46,r:0})}];Ha.forEach((i,e)=>{i.b=Ha[e+1]?.a??60.001,i.i=e});var Va=i=>{let e=Ha.length-1;for(;e>0&&Ha[e].a>i;)e--;return Ha[e]},w_=[[15.14,.09,7],[17.62,.03,9],[18.12,.03,9],[18.62,.045,9],[19.08,.02,9],[21.04,.13,5],[23.69,.17,5],[24.84,.1,6],[25.74,.04,6],[28.68,.05,3],[30.56,.09,6],[31.02,.07,6],[31.36,.12,4],[32,.09,5],[35,.03,1],[37.7,.07,5],[38.95,.2,8],[39.4,.2,8],[39.8,.2,8],[40.15,.25,8],[40.42,.25,8],[40.62,.4,5],[41.14,.05,9],[41.58,.06,9],[42,.1,6],[42.3,.1,5],[47.64,.16,5],[51.35,1.1,1.6]],Eu=(i,e,t,n)=>{let s=rt((e-i.a)/(i.b-i.a)),r=(n?i.cam2:i.cam)(s,e,t),a=(i.hand??.12)*.012,o=[...r.p],l=[...r.l],h=r.r||0,c=Math.hypot(o[0]-l[0],o[1]-l[1],o[2]-l[2]);for(let f=0;f<3;f++)o[f]+=Ht(e*1.7,f+1)*a*c,l[f]+=Ht(e*2.1,f+5)*a*c*.8;let u=0;for(let[f,d,m]of w_)e>=f&&e-f<2.5&&(u+=d*Math.exp(-(e-f)*m));return e>47.9&&e<50.6&&(u+=.022),e>45&&e<46.6&&(u+=.004),l[0]+=Ht(e*26,11)*u,l[1]+=Ht(e*29,12)*u*1.2,o[1]+=Ht(e*23,13)*u*.35,h+=Ht(e*21,14)*u*.1,o[1]=Math.max(.12,o[1]),{p:o,l,f:r.f,r:h}};var Ga=[[1.3,1,[-38,-150]],[3.5,.7,[60,-140]],[8.42,.8,[40,60]],[13.5,.7,[-30,-90]],[16.62,.5,[20,-100]],[22.62,1.1,[-26,-20]],[28.68,.8,[-60,-60]],[34.9,.7,[50,-110]],[43.25,.5,[-46,-110]],[43.6,.5,[48,-120]],[45.15,.6,[0,-100]],[59.32,.7,[-30,-130]]],Rd=i=>{let e=0;for(let[t,n]of Ga)e+=n*(an(t,i,16)*.8+an(t+.13,i,9)+an(t+.3,i,14)*.4);return Math.min(e,1.5)},E_=[[15.14,0,0,1.2,[.9,.3,.8],1.2,2.5],[21.04,4.6,0,3,[.1,.45,1],2.4,.5],[23.69,5.5,0,2.5,[1,.12,.2],1.8,.7],[32,6.1,0,2.7,[1,.08,.14],1.8,.35],[38.35,-6.2,0,3.4,[.1,.4,1],2.5,.4],[47.64,0,0,3,[.8,.35,1],2.6,.02],[51.22,0,0,13,[.75,.25,.7],1.2,.45]];function Tu(i){return E_.filter(e=>i>=e[0]).slice(-6).map(e=>({x:e[1],z:e[2],r:e[3],k:1-Math.pow(1-rt((i-e[0])/.12),3),c:e[4],g:i>51.2&&e[0]<51?0:e[5]*Math.exp(-(i-e[0])*e[6])}))}function Cd(i,e,t){let n=0;for(let s of Tu(t)){let r=Math.hypot(i-s.x,e-s.z)/s.r;n+=Math.min(s.r*.13,.5)*s.k*(-1.1*Math.exp(-r*r*3.4)+.7*Math.exp(-(((r-1)/.17)**2)))}return n}var Pt=[.012,.012,.03],Dn=[.97,.96,1],zs=[.86,.03,.12],Rr=[.05,.33,.95],T_=[[15.135,.045,Dn,Pt,.1],[15.18,.055,Pt,Dn,.16],[15.235,.045,Pt,zs,.2],[18.62,.04,Pt,Dn,.16],[21.04,.05,Pt,Rr,.16],[21.09,.04,Dn,Pt,.12],[23.685,.05,Dn,Pt,.1],[23.735,.06,Pt,Dn,.18],[23.795,.05,zs,Pt,.12],[24.835,.045,Pt,Dn,.16],[24.88,.045,Rr,Pt,.12],[30.56,.05,Pt,zs,.12],[30.61,.05,Dn,Pt,.1],[31.36,.05,zs,Pt,.14],[37.7,.05,Rr,Pt,.14],[40.62,.06,Dn,Pt,.12],[41.15,.04,Pt,Dn,.16],[41.59,.04,Pt,Rr,.14],[42.02,.05,Dn,Pt,.12],[42.07,.05,Pt,zs,.16],[47.635,.05,Dn,Pt,.1],[47.685,.06,Pt,Dn,.2],[47.745,.05,zs,Pt,.14],[47.795,.05,Pt,Rr,.16],[50.6,.34,Pt,Dn,.24],[50.94,.1,zs,Pt,.2],[51.04,.1,Rr,Pt,.2]],Pd=i=>{for(let e of T_)if(i>=e[0]&&i<e[0]+e[1])return e;return null},Id=[[15.15,[0,1.35,0],.035,.9],[18.64,[1.2,1.3,0],.02,1.2],[21.05,[4.6,.2,0],.05,.8],[23.7,[5.2,1.3,0],.05,.9],[24.85,[4.5,1.3,0],.035,1],[28.7,[-7.4,2,0],.03,.7],[30.58,[-4,1.7,0],.03,1],[31.38,[-3,1.7,0],.03,1],[35,[5.6,3.3,0],.03,.6],[37.72,[4.6,1.5,0],.045,.9],[38.36,[-6,1,0],.04,.8],[40.63,[0,9,-6],.05,.9],[42.02,[0,1.3,0],.045,.9],[47.65,[0,1.3,0],.05,.7],[48.5,[0,1.3,0],.03,.8],[49.3,[0,1.3,0],.035,.8],[50,[0,1.3,0],.04,.8],[51.25,[0,4,0],.06,.55]],Vn=[[38.62,[0,5,-4]],[38.95,[-5,8,-6]],[39.4,[6,11.5,-9]],[39.8,[-7,13,-8]],[40.15,[3,7.5,-5]],[40.42,[-3,10.5,-7]],[40.62,[0,9,-6]],[41.02,[0,1,0]]];function Ic(i,e,t){let n=0;for(;n<Vn.length-2&&Vn[n+1][0]<=i;)n++;let[s,r]=Vn[n],[a,o]=Vn[n+1],l=rt((i-s)/(a-s)),h=l*l*(3-2*l),c=Math.sin(Math.PI*l),u=n*2.2+(e>0?0:Math.PI),f=6.5*Math.min(1,(a-s)/.42);return t.set(r[0]+(o[0]-r[0])*h+Math.cos(u)*c*f*1.35,Math.max(.5,r[1]+(o[1]-r[1])*h+Math.sin(u)*c*f*.75),r[2]+(o[2]-r[2])*h+Math.sin(u*1.7)*c*f*.5)}var ft={blade:Vt([[10.78,0],[11.12,1,"out"],[56.9,1],[57.35,0,"in"]]),kGlow:Vt([[0,0],[7.4,0],[7.6,.8,"out"],[10.7,.45],[10.95,1.1,"out"],[13,.8],[28.2,.8],[28.75,1.8,"out"],[31.5,1.2],[33,.8],[38.6,1.2],[43.3,1],[45.5,1.8],[50.6,1.8],[51.3,1],[55,.45],[57.2,.05],[59.3,.05]]),kEye:Vt([[0,0],[7.4,0],[7.62,1.5,"out"],[8.6,.6],[12.4,.7],[13.4,1.6],[15,.8],[26.4,.5],[28.3,.6],[28.75,2.2,"out"],[32,1],[45.2,1.6],[46.5,2.4],[51,1],[54,.3],[59.2,.3],[59.4,1.6,"out"]]),kLight:Vt([[0,0],[7.4,0],[7.6,.5,"out"],[8.4,.2],[10.75,.1],[11,1.4,"out"],[12,.8],[13.6,.9],[15.14,1],[15.16,4,"lin"],[16.6,1.6],[17,.9],[23.6,1.1],[23.7,4,"lin"],[24.3,1],[28.2,.8],[28.75,3.2,"out"],[30.5,3],[30.6,5,"lin"],[32.4,4],[33.4,1.2],[37,.9],[38.6,2.5],[40.9,2.5],[41,1.2,"lin"],[42,1.5],[42.05,4,"lin"],[42.6,1.2],[43.3,2],[45.5,3.4],[47.5,2.4],[47.65,3.6,"lin"],[50.55,4.2],[50.6,1,"lin"],[51.2,1],[51.3,60,"lin"],[54,14],[54.3,1.1,"lin"],[56.8,.7],[57.35,0],[60,0]]),rGlow:Vt([[0,.12],[9.3,.12],[9.7,1.1,"out"],[11.8,.7],[11.95,1.6,"out"],[13,.9],[20.6,.9],[20.95,1.8],[22,1],[31.4,.9],[33,1.6],[35,1.4],[35.4,2],[38,1.6],[43,1],[45.5,1.9],[50.6,1.9],[51.3,1],[55,.5],[57.6,.5],[57.95,.03,"in"],[60,.03]]),rEye:Vt([[0,0],[9.2,.1],[9.6,1.4,"out"],[11,.6],[12.4,.7],[13.4,1.6],[15,.8],[33,2.4],[35,1.2],[45.2,1.6],[46.5,2.4],[51,1],[54,.3],[59.25,.25],[59.45,1.5,"out"]]),rLight:Vt([[0,.12],[9.3,.12],[9.7,.8,"out"],[11.8,.6],[11.95,1.8,"out"],[12.6,.8],[15.14,.8],[15.16,3.5,"lin"],[16.6,1.4],[17,.8],[20.9,1.6],[21.05,5,"lin"],[22.4,1.2],[23.65,1.2],[23.7,3,"lin"],[24.3,1],[24.83,1],[24.86,3,"lin"],[25.4,.8],[31.4,.5],[32.6,.5],[33.2,2.2],[34.7,1.6],[35.5,4.5],[37.7,5.5],[38.3,6],[38.7,2.5],[40.9,2.5],[41,1.2,"lin"],[42,1.5],[42.05,4,"lin"],[42.6,1.2],[43.3,2],[45.5,3.4],[47.5,2.4],[47.65,3.6,"lin"],[50.55,4.2],[50.6,1,"lin"],[51.2,1],[51.3,60,"lin"],[54,14],[54.3,1.1,"lin"],[57.5,.6],[57.95,.05],[60,.05]]),kAura:Vt([[7.4,0],[7.65,.5,"out"],[8.4,.25],[10.8,.2],[11.1,.7,"out"],[12.4,.35],[13.4,.9],[14.9,.7],[16.6,.25],[28.3,0],[28.72,1.5,"out"],[31.4,1.2],[32.5,.3],[36.6,.3],[37.5,.9],[38.5,.9],[41,.6],[43.2,.7],[45.4,1.5],[50.6,1.4],[51.2,.5],[51.3,0]]),rAura:Vt([[9.3,0],[9.7,.6,"out"],[10.6,.3],[11.95,.8,"out"],[12.4,.35],[13.4,.9],[14.9,.7],[16.6,.25],[20.6,.5],[21,1.1],[22.2,.2],[32.9,.2],[33.1,1.1],[35,1.4],[38.4,1],[41,.6],[43.2,.7],[45.4,1.5],[50.6,1.4],[51.2,.5],[51.3,0]]),rift:Vt([[27.8,0],[28.7,.45,"out"],[31.4,.5],[33.2,.12],[35.5,.35],[38.6,.3],[41,.2],[43.2,.35],[44.6,1],[50.6,1],[51.4,.7],[53.2,0]]),clear:Vt([[51.6,0],[54.1,.85,"out"],[60,.62]]),power:Vt([[0,1],[15.13,1],[15.16,.25,"lin"],[15.6,1],[34.7,1],[35.6,.35],[38.6,.8],[43.4,.8],[45.2,.4],[51.2,.25],[51.4,.02,"lin"],[55,.1],[60,.22]]),lines:Vt([[13.55,0],[13.75,.35],[14.44,.55],[14.46,.75,"lin"],[14.9,.75],[15.12,0],[23,0],[23.3,.3],[23.66,.6],[23.7,0,"lin"],[24.82,0],[24.86,.7,"lin"],[25.15,.3],[25.5,0],[37.6,0],[37.8,.4],[38.55,.4],[38.6,0,"lin"],[40.98,0],[41,.45,"lin"],[42.28,.35],[42.4,0],[45.3,0],[45.7,.55],[46.6,.7],[46.62,.45,"lin"],[47.5,.85],[47.63,0]]),radial:Vt([[7.35,0],[7.5,.25],[7.9,0],[14.4,0],[14.5,.35],[14.95,.4],[15.12,0],[15.16,.6,"lin"],[15.5,.04],[16.5,.04],[16.7,0],[21.02,0],[21.06,.5,"lin"],[21.4,0],[23.3,.05],[23.66,.35],[23.7,.7,"lin"],[24,0],[24.82,0],[24.86,.6,"lin"],[25.1,.05],[28.5,0],[28.7,.4,"out"],[29.4,.03],[30.54,0],[30.6,.4],[31,0],[31.4,.3],[31.8,0],[34.9,0],[35.1,.2],[36,.06],[37.6,.06],[37.74,.5],[38.2,.08],[38.6,0],[41.98,0],[42.02,.5,"lin"],[42.3,.1],[43,0],[45.4,0],[45.7,.2],[46.6,.25],[47.5,.5],[47.6,0],[47.65,.7,"lin"],[48.2,.05],[50.2,.16],[50.6,.1],[51.2,.1],[51.24,.5,"lin"],[52.4,.05],[54,0]]),ca:Vt([[15.12,0],[15.16,2.2,"lin"],[15.7,.2],[16.6,0],[21.03,0],[21.06,2,"lin"],[21.5,0],[23.68,0],[23.7,2.5,"lin"],[24.2,0],[24.83,0],[24.86,2,"lin"],[25.2,0],[28.65,0],[28.72,1.6,"lin"],[30,.4],[30.56,2],[31.4,1.5],[32.4,.2],[35,.4],[37.7,1],[38.6,.2],[42,.4],[42.05,2.4,"lin"],[42.6,0],[45.6,.8],[47.63,.5],[47.66,3,"lin"],[48.3,.9],[50.6,1.6],[51.25,3],[53,.4],[54.2,0]]),flash:i=>Math.max(an(15.29,i,9)*.55*(i<16),an(21.13,i,12)*.4*(i<22),an(23.85,i,8)*.6*(i<24.6),an(24.93,i,12)*.35*(i<25.2),an(28.7,i,8)*.45*(i<30),an(31.41,i,9)*.5*(i<33),an(38.36,i,9)*.4*(i<38.6),an(40.68,i,7)*.8*(i<41),an(42.12,i,9)*.5*(i<43),an(47.83,i,9)*.35*(i<49.5),Ie(51.08,51.2,i)*(1-Ie(51.22,52.2,i))*1.05,0),fade:Vt([[0,1],[.7,0,"out"],[54.12,0],[54.2,.85,"in"],[54.75,0,"out"],[59.62,0],[59.72,1,"lin"],[60,1]]),exposure:Vt([[0,1],[38.55,1],[38.6,1.1,"lin"],[40.98,1.1],[41,1,"lin"],[47.8,1],[47.92,.72],[50.5,.7],[51.3,.9],[54.2,1.05]]),desat:Vt([[50.5,0],[50.6,.6,"lin"],[51.2,.6],[51.3,0,"lin"],[54.2,.18,"lin"],[59.2,.12]]),rain:Vt([[0,1],[51.2,1],[51.3,0,"lin"],[54,0],[54.9,.45],[57,1]])},Ld=[[1.55,4.05,"title","零時","ZERO HOUR"],[6.95,8.4,"nameL","灰","KAI"],[9.15,10.4,"nameR","蓮","REN"],[28.72,30.15,"skill red","紅裂","CRIMSON RIFT"],[35.25,37.2,"skill blue","蒼崩","AZURE COLLAPSE"],[58.85,60.5,"end","零時","ZERO HOUR"]];function Dd(i,{kai:e,ren:t,rigK:n,rigR:s}){let r=new D,a=new D,o=(g,p=.7)=>(Mi.edge(n.solve(e(g)),r,a),r.clone().lerp(a,p).toArray()),l=(g,p=[0,0,0])=>x=>n.solve(e(x)).point(g,p).toArray(),h=(g,p=[0,0,0])=>x=>s.solve(t(x)).point(g,p).toArray(),c=g=>{let p=e(g).p;return[p[0],.08,p[2]]},u=g=>{let p=t(g).p;return[p[0],.08,p[2]]},f=(g,p,x,M,S,y={})=>i.sparks(g,x,{n:S,dur:p,color:M,kind:1,grav:.9,drag:1.2,speed:[.2,1.1],life:[.8,2],size:[.007,.018],jitter:.6,power:2.6,...y}),d=(g,p,x=1,M={})=>{i.sparks(g,p,{n:100*x,color:"hot",speed:[3,15],life:[.3,.9],size:[.005,.013],...M}),i.sparks(g,p,{n:55*x,color:"red",speed:[2,11],size:[.005,.013]}),i.sparks(g,p,{n:55*x,color:"blue",speed:[2,11],size:[.005,.013]}),i.sparks(g,p,{n:40*x,color:"white",speed:[6,20],life:[.15,.4],size:[.007,.015]})},m=(g,p,x=60,M=1)=>{i.sparks(g,p,{n:x,color:"water",axis:[0,1,0],spread:.5,speed:[2*M,7*M],life:[.4,1],size:[.007,.016],power:1.2,jitter:.4*M})};f(7.45,1,l("chest",[0,-.2,.2]),"red",90,{grav:1.6}),f(9.5,1,h("chest",[0,-.3,.2]),"blue",90,{grav:1.6}),i.sparks(10.8,g=>o(g,Math.min(1,(g-10.78)*3)),{n:170,dur:.32,color:"hot",speed:[.6,3.2],grav:3,life:[.3,.9]}),f(10.9,1.4,g=>o(g,.5),"red",70,{jitter:.35}),i.sparks(11.89,h("foreR",[0,-.32,0]),{n:130,color:"ice",speed:[.8,4.5],grav:1,life:[.25,.8]}),f(11.9,.5,h("foreR",[0,-.3,0]),"blue",50,{jitter:.25}),f(12.4,1.2,l("chest"),"red",60),f(12.4,1.2,h("chest"),"blue",60),i.dust(13.68,[-13,.1,0],{n:26,axis:[-1,.5,0],speed:[1,6]}),m(13.7,[-12.8,.05,0],120,1.1),i.sparks(13.75,g=>c(g),{n:330,dur:1.2,color:"water",axis:[-1,.7,0],spread:.35,speed:[2,7],life:[.3,.8],power:1.3,jitter:.15}),f(13.7,1.4,l("chest"),"red",150,{jitter:.3,grav:.3}),i.dust(14.6,[8.6,.1,0],{n:22,axis:[1,.6,0],speed:[1,6]}),i.sparks(14.6,g=>u(g),{n:240,dur:.45,color:"water",axis:[1,.8,0],spread:.35,speed:[2,8],life:[.3,.8],power:1.3,jitter:.2}),f(14.5,.6,h("chest"),"blue",90,{jitter:.35,grav:.3}),d(15.145,[-.02,1.38,.05],1.9),m(15.15,[0,.05,0],280,1.4),i.dust(15.16,[0,.1,0],{n:24,ring:.5,speed:[6,13],size:[.2,.5],life:[.5,.9]}),i.sparks(15.4,[-.02,1.38,.05],{n:90,dur:1.1,color:"hot",axis:[.2,.9,.1],spread:.6,speed:[1.5,6],size:[.004,.01]}),i.debris(15.16,[0,.1,0],{n:14,speed:[2,6],size:[.03,.1]}),d(17.62,[.42,1.3,.2],.7),d(18.12,[.8,1.35,.2],.7),d(18.64,[1.5,1.3,.2],1.1),m(17.6,[-.5,.05,0],40),m(18.7,[.6,.05,0],80),m(19.08,[1.9,.05,0],50),i.sparks(19.5,g=>o(g,.8),{n:160,dur:.12,color:"red",speed:[.5,4],grav:2,life:[.4,1]}),i.sparks(19.52,h("head",[.1,.1,.1]),{n:26,color:"water",speed:[.3,1.8],grav:4,power:2,life:[.4,1]}),i.debris(21.04,[4.6,.1,0],{n:46,axis:[0,1,0],spread:.42,speed:[4,13],size:[.06,.38],jitter:1.4,life:3.4}),i.dust(21.05,[4.6,.1,0],{n:28,ring:1.3,speed:[4,12],size:[.3,.75],life:[.5,1.2]}),i.sparks(21.05,[4.6,.2,0],{n:340,color:"ice",axis:[0,1,0],spread:.55,speed:[4,17],life:[.3,1]}),m(21.05,[4.6,.05,0],260,1.8),m(21.1,[1,.05,0],80),f(21.2,1.3,l("chest"),"red",80,{jitter:.4}),f(22.6,1.05,g=>o(g,.6),"red",220,{jitter:.35,grav:.2,life:[.4,1.1]}),f(22.8,.8,h("chest"),"blue",60),d(23.69,[5.3,1.72,.1],2.1),i.debris(23.7,[5.5,.1,0],{n:50,speed:[4,12],size:[.05,.34],jitter:1.2,life:3}),i.dust(23.71,[5.5,.1,0],{n:24,ring:1.2,speed:[5,12],size:[.25,.65],life:[.4,.9]}),m(23.7,[5.5,.05,0],260,1.7),i.sparks(23.9,[5.3,1.7,.1],{n:160,dur:.4,color:"hot",speed:[2,9]}),d(24.845,[4.45,1.35,.15],1.1,{axis:[-1,.4,.2],spread:.4}),i.dust(24.86,[4.3,1.2,0],{n:16,axis:[-1,.2,0],spread:.25,speed:[3,10],size:[.2,.6]}),i.sparks(25.7,g=>{let p=o(g,.95);return[p[0],.04,p[2]]},{n:620,dur:.78,color:"hot",axis:[.8,.8,.1],spread:.28,speed:[2,9],life:[.25,.8]}),i.dust(25.7,g=>c(g),{n:50,dur:.75,axis:[.8,.5,0],speed:[.5,3],size:[.2,.6]}),i.sparks(25.68,g=>c(g),{n:320,dur:.75,color:"water",axis:[.7,.9,0],spread:.4,speed:[2,6],power:1.3}),f(28.3,2,g=>[-7.5+Math.sin(g*40)*.9,.1,Math.cos(g*31)*.9],"red",420,{grav:5,speed:[.5,3],life:[.7,1.6],size:[.008,.026]}),i.debris(28.7,[-7.5,.1,0],{n:22,speed:[2,7],size:[.03,.14],jitter:.8}),i.dust(28.7,[-7.5,.1,0],{n:22,ring:.5,speed:[6,12],size:[.2,.5],life:[.5,.9],rise:.1}),m(28.7,[-7.5,.05,0],160,1.3);for(let[g,p,x]of[[30.57,-2.4,1.75],[31.03,.4,2],[31.37,3,2.5]])i.sparks(g,[p,x,-.5],{n:260,color:"red",speed:[2,13],jitter:1.6,life:[.4,1.1]}),i.sparks(g,[p,x,-.5],{n:70,color:"hot",speed:[4,16],jitter:1.2});for(let[g,p,x]of[[31.46,5.6,1.5],[31.63,6.5,1.7],[31.87,6,1.2],[32.07,6.2,2.2],[32.22,6.6,1.4]])d(g,[p,x,.4],.9),i.dust(g,[p,.4,0],{n:26,ring:1.4,speed:[2,9],size:[.4,1],life:[.6,1.2]}),i.debris(g,[p,.1,0],{n:18,speed:[4,12],size:[.05,.3],jitter:.9,life:2.5});i.dust(32.3,[6.6,.5,-.6],{n:34,dur:.5,speed:[.5,3],size:[.7,1.5],life:[.9,1.6],jitter:1,rise:.35}),i.dust(32.95,[8.6,.6,-1.3],{n:30,dur:.6,speed:[.3,1.2],size:[.8,1.6],life:[1.2,2.2],jitter:.9}),i.dust(33,[6.3,0,-.5],{n:16,dur:.3,ring:.2,speed:[.5,1.6],size:[.35,.7],life:[.7,1.3],jitter:.6}),f(33,1.8,h("chest",[0,-.2,.2]),"blue",200,{grav:2.4}),f(33,1.6,[6,.4,.4],"red",70,{jitter:1.4}),f(34.7,3.2,g=>[5.6+Math.sin(g*37)*5,.05,Math.cos(g*29)*4],"blue",520,{grav:4,speed:[.3,2],life:[.9,2.2]}),i.sparks(37.71,[5,1.7,0],{n:240,color:"ice",axis:[-1,.2,0],spread:.35,speed:[6,20],life:[.3,.9]}),i.dust(37.72,[5,.2,0],{n:30,ring:1,speed:[3,9]}),i.sparks(37.72,g=>[5-(g-37.72)*18,.05,0],{n:300,dur:.6,color:"ice",axis:[0,1,0],spread:.4,speed:[3,11]}),i.debris(38.35,[-6.2,.1,0],{n:60,speed:[5,14],size:[.08,.45],jitter:1.6,life:3}),i.dust(38.36,[-6.2,.2,0],{n:50,ring:1.3,speed:[4,13],size:[.5,1.3]}),i.sparks(38.35,[-6.2,.4,0],{n:420,color:"ice",spread:.6,speed:[5,20],life:[.4,1.2]}),f(37.4,1.2,l("chest"),"red",140,{jitter:.35,grav:.4}),Vn.slice(1,7).forEach(([g,p],x)=>{let M=x===5?2.6:1.2;for(let[S,y]of[["red",130],["blue",130],["white",60]])i.sparks(g,p,{n:y*M,color:S,speed:[5,26*Math.sqrt(M)],life:[.3,.9],size:[.03,.07],grav:6,drag:2.4})}),d(41.15,[.05,1.3,.2],.9),d(41.59,[-.4,1.35,.2],1,{axis:[-1,.3,.2],spread:.5}),m(41.15,[0,.05,0],70),m(41.6,[0,.05,0],90),d(42.01,[0,1.35,.2],1.8),i.dust(42.03,[0,.1,0],{n:18,ring:1,speed:[4,11],size:[.2,.6],life:[.4,.9]}),m(42.02,[0,.05,0],180,1.5);for(let[g,p,x]of[[c,1,"hot"],[u,-1,"ice"]])i.sparks(42.7,M=>g(M),{n:320,dur:.5,color:x,axis:[p,.8,0],spread:.3,speed:[2,9]}),i.dust(42.7,M=>g(M),{n:34,dur:.5,axis:[p,.5,0],speed:[.5,3],size:[.3,.7]});for(let[g,p]of[[-3.7,"red"],[3.7,"blue"]])f(43.6,3,x=>[g+Math.sin(x*40)*1.8,.05,2+Math.cos(x*31)*1.5],p,620,{grav:6,speed:[.5,4],life:[.8,2],size:[.012,.032]}),i.dust(45.2,[g,.1,1.6],{n:14,ring:.8,speed:[2,7]});for(let[g,p,x]of[[c,-1,"red"],[u,1,"blue"]])i.sparks(46.7,M=>g(M),{n:420,dur:.85,color:"water",axis:[p,.9,0],spread:.35,speed:[3,10],power:1.5,size:[.012,.03]}),f(46.7,.9,M=>{let S=g(M);return[S[0],1.2,S[2]]},x,240,{jitter:.5,grav:.4,size:[.014,.034]}),i.dust(46.7,M=>g(M),{n:40,dur:.8,axis:[p,.5,0],speed:[1,5],size:[.4,1]});d(47.645,[0,1.35,.05],2.8),i.debris(47.66,[0,.1,0],{n:60,speed:[5,14],size:[.04,.16],jitter:1.6,life:4}),i.dust(47.66,[0,.1,0],{n:12,ring:.5,speed:[9,18],size:[.25,.6],life:[.5,1]}),m(47.66,[0,.05,0],380,2.2);for(let g of["red","blue","hot","ice"])i.sparks(47.9,[0,1.35,.05],{n:240,dur:2.6,color:g,speed:[3,16],life:[.3,1],grav:3,drag:1.4,size:[.006,.016]});f(47.8,2.8,g=>[Math.sin(g*77)*3.2,.05,Math.cos(g*51)*3.2],"violet",420,{grav:7,speed:[.5,4]});for(let g of["red","blue","white"])i.sparks(51.24,[0,3,0],{n:700,color:g,speed:[12,75],life:[.8,2.6],size:[.08,.2],grav:7,drag:1.1,jitter:2});i.debris(51.26,[0,.3,0],{n:110,spread:.6,speed:[14,34],size:[.3,1.5],jitter:4,life:3.2}),i.dust(51.4,[0,.5,0],{n:110,dur:.6,ring:.5,speed:[18,60],size:[3,7],life:[1.6,2.7],drag:1.2}),i.dust(53.9,[0,.3,-5],{n:16,dur:.6,speed:[.2,1],size:[.7,1.5],life:[.8,1.5],jitter:5,rise:.05,alpha:.28}),f(53.8,5.5,g=>[Math.sin(g*57)*7,.2+(Math.sin(g*91)+1)*2.4,Math.cos(g*43)*4],"hot",300,{grav:.25,speed:[.1,.5],life:[1.5,3.5],size:[.006,.014],power:2}),i.sparks(56.85,g=>o(g,1-Math.min(1,(g-56.85)*2)),{n:150,dur:.5,color:"red",speed:[.2,1.8],grav:2.4,life:[.5,1.2]}),i.sparks(57.45,h("chest",[0,.1,.15]),{n:110,dur:.5,color:"ice",speed:[.4,2.6],grav:5,life:[.3,.8],jitter:.25})}var Ke=(i=0,e=0,t=0)=>new D(i,e,t),ls=[1,.07,.12],Gi=[.1,.42,1],A_=[.35,.7,1],Lc=class{constructor(e,t={}){this.r=e,this.scene=new ys,this.cam=new pn(40,16/9,.08,700),this.cam2=this.cam.clone(),this.post=new nc(e,t),this.kai=new Mi,this.ren=new Mc,this.sky=gd(),this.city=Md(),this.ground=new bc,this.weather=new wc,this.parts=new Ec(Tn),this.rib=new Ac,this.en=new Cc,this.poses={kai:et(),ren:et()},this.pKai=this.wrap(An,1),this.pRen=this.wrap(Rn,-1),Dd(this.parts,{kai:this.pKai,ren:this.pRen,rigK:this.kai.probe,rigR:this.ren.probe}),this.parts.build(),this.scene.add(this.sky,this.city,this.ground.mesh,this.weather,this.kai,this.ren,this.parts,this.en,this.rib),this.lastShot=-1,this.lastT=0,this.shotName=""}wrap(e,t){let n=et(),s=Ke(),r=Ke();return a=>{if(e.sample(a,n),a>=Vn[0][0]&&a<41)Ic(a,t,s),Ic(a-.03,t,r),n.p[0]=s.x,n.p[1]=s.y-1,n.p[2]=s.z,n.yaw[0]=Math.atan2(s.x-r.x,s.z-r.z),n.tilt[0]=.5;else{let o=Cd(n.p[0],n.p[2],a);n.p[1]+=o*(1-Ie(.3,1.5,n.p[1]))}return n}}resize(e,t){this.post.resize(e,t),this.ground.resize(e,t)}wind=(e,t)=>{let n=ft.kAura(e),s=ft.rAura(e),r=Math.max(0,Math.max(n,s)-.6);return t.set(.62+.3*Ht(e*.7,2),.05+r*1.5,.22),t.x+=-2.2*an(15.15,e,2.2)*(e<17)+2.4*an(21.05,e,2)*(e<23)*-1-2.6*an(31.5,e,1.2)*(e<33.5)*-1+1.4*Ie(34.6,35.6,e)*(1-Ie(38.2,38.8,e))+3*an(51.25,e,.5)*(e<54.2),t};windFor(e){return(t,n)=>{this.wind(t,n);let s=Ie(47.6,47.7,t)*(1-Ie(50.6,50.65,t));return n.x+=e*(3.4*s+2.6*Ie(45,45.6,t)*(1-Ie(46.6,46.7,t))),n.y+=.5*s,t>26&&t<28.2&&e<0&&(n.x+=-.9),n}}update(e){e=rt(e,0,wi-.001);let{kai:t,ren:n,en:s,rib:r}=this,a=Tn(e),o=os(e),l=Va(e),h=l.i!==this.lastShot||e<this.lastT||e-this.lastT>.3;Lt.uT.value=e,Lt.uW.value=a,Lt.uFlash.value=e>51.2&&e<54.2?.45*(1-Ie(51.4,52.4,e)):Rd(e),Lt.uRift.value=ft.rift(e),Lt.uClear.value=ft.clear(e),this.city.power.value=ft.power(e)*(e>34.7&&e<38?.6+.4*Ht(e*20):1),this.city.shatter.value=Ie(47.7,51.4,e),t.bladeU.uOn.value=ft.blade(e),t.bladeU.uPow.value=(.9+ft.kGlow(e)*.18)*(e>56.7&&e<57.4?Tt(Math.floor(e*22))>.45?1:.25:1);let c=e>57.4&&e<57.95?Tt(Math.floor(e*20)+3)>.5?1:.15:1,u=(q,Q,se,me,$,le,xe,P)=>{q.u.uGlow.value=me,q.u.uEye.value=$,q.u.uCharge.value=Math.max(0,le-.5)*.14,q.face.update(Q.expr(e),P);let z=Ke(...se(e).p),Z=se(Math.max(Q.take(e),e-.014)).p,de=q.u.uSmear.value.set(z.x-Z[0],z.y-Z[1],z.z-Z[2]).multiplyScalar(1/.014),oe=de.length(),_e=Ie(9,26,oe);de.multiplyScalar(_e*.42/Math.max(oe,1)),q.update(se,e,Q.take(e),Q.take(e),os,Tn,this.windFor(xe))};u(t,An,this.pKai,ft.kGlow(e),ft.kEye(e),ft.kAura(e),-1,e<24.9?0:e<32?.3:e<47.6?.6:1),u(n,Rn,this.pRen,ft.rGlow(e)*c,ft.rEye(e),ft.rAura(e),1,e<31.5?0:e<47.6?.6:1);let f=e>=Vn[0][0]&&e<41,d=t.bonePos("head",[0,.115,.03]).toArray(),m=n.bonePos("head",[0,.115,.03]).toArray(),g=t.bonePos("chest",[0,.05,0]).toArray(),p=n.bonePos("chest",[0,.05,0]).toArray(),x=Ke().setFromMatrixPosition(t.rig.sword).toArray(),M=n.bonePos("foreR",[0,-.3,0]).toArray(),S={kh:d,rh:m,kc:g,rc:p,kw:x,rw:M,mx:(g[0]+p[0])/2};this.anchors=S,this.frame(this.cam,Eu(l,e,S),l.split),l.split&&this.frame(this.cam2,Eu(l,e,S,!0),!0);let y=this.cam.position,E=Ke(),b=Ke();Mi.edge(t.rig,E,b);let v=E.clone().lerp(b,.45);Lt.uRed.value.set(v.x,v.y,v.z,ft.kLight(e)*(ft.blade(e)>.5||e<11.2||e>51,1));let A=n.bonePos("chest",[0,.13,.35]),R=Ie(34.7,37,e)*1.45*(1+.03*Math.sin(a*24)),I=rt((e-37.72)/.62),U=Ke(M[0]+.05,M[1]+.35+R*1.05,M[2]);e>37.45&&U.lerp(Ke(5,1.7,0),Ie(37.45,37.7,e)),I>0&&U.lerp(Ke(-6.2,1.2,0),I*I*.4+I*.6);let F=e>34.7&&e<38.62?Ie(34.7,34.95,e)*(1-Ie(38.32,38.42,e)):0;if(s.setOrb(U,Math.max(.02,R),F),F>.1&&(A=U),e>11.5&&e<12.4&&(A=Ke(...M)),e>21&&e<22.4&&(A=Ke(4.6,.6,.4)),Lt.uBlue.value.set(A.x,A.y,A.z,ft.rLight(e)*c),e>=47.6&&e<50.6){let q=1-.55*Ie(47.68,47.9,e);Lt.uRed.value.set(-.35,1.4,.35,ft.kLight(e)*q),Lt.uBlue.value.set(.35,1.4,.35,ft.rLight(e)*q)}if(e>=51.2&&e<54.2){let q=6+(e-51.2)*6;Lt.uRed.value.set(-7,q,0,ft.kLight(e)),Lt.uBlue.value.set(7,q,0,ft.rLight(e))}(l.i===5||l.name.startsWith("Ren, eyes"))&&(Lt.uRed.value.w=0),(l.name.startsWith("Kai, eyes")||l.name==="Ignition")&&(Lt.uBlue.value.w=0),e>7.4&&e<8.5&&Lt.uRed.value.set(d[0]+.5,d[1]-.5,d[2]+.5,ft.kLight(e)*1.4);let k=Tu(e),C=this.ground.u;for(let q=0;q<Hi;q++){let Q=k[q];C.uCr.value[q].set(Q?.x??0,Q?.z??0,Q?.r??1,Q?.k??0),Q&&C.uCg.value[q].set(...Q.c,Q.g*(e>47.6&&e<50.6?.45:1))}let O=ft.rain(e);C.uRain.value=O*(e>34.4&&e<38.6?.25:1);let N=this.weather.u;N.uFall.value=Ad(e)*15,N.uLen.value=rt(.62*o,.018,.62),N.uAmount.value=O,this.weather.splash.visible=!(e>34.4&&e<38.6)&&!(e>44.4&&e<51.3),this.weather.rain.visible=O>.01;let W=e>51.2&&e<54?[0,0,(e-51.2)*24,2.2*(1-Ie(52.5,54,e))]:e>21.04&&e<22?[4.6,0,(e-21.04)*11,2*(1-Ie(21.3,21.9,e))]:[0,0,0,0];C.uRing.value.set(...W),this.effects(e,a,l,{kc:g,rc:p,rw:M,kw:x,kh:d,rh:m,orbP:U,orbR:R,orbK:F,comets:f,eye:y}),this.parts.update(a,y),this.lens(e,l,S);let G=Math.max(.001,e-this.lastT);this.cut=h,this.dt=G,this.shot=l,this.lastShot=l.i,this.lastT=e,this.shotName=l.name}frame(e,t,n){e.position.set(...t.p),e.up.set(0,1,0),e.lookAt(...t.l),e.rotateZ(t.r),e.fov=t.f,e.aspect=n?16/9/(.5-this.post.p.bars.value):16/9,e.updateProjectionMatrix(),e.updateMatrixWorld(!0)}effects(e,t,n,s){let{en:r,rib:a,kai:o,ren:l}=this;a.begin(s.eye);let h=Ke().setFromMatrixPosition(o.rig.base),c=Ke().setFromMatrixPosition(l.rig.base),u=n.split||this.cam.fov<28.5?.22:1;if(r.setAura("red",s.comets?Ke(s.kc[0],s.kc[1]-1.2,s.kc[2]):Ke(s.kc[0],s.kc[1]-1.25,s.kc[2]),Math.min(1,ft.kAura(e))*u,3.2+ft.kAura(e)*.9,1.5+ft.kAura(e)*.5),r.setAura("blue",Ke(s.rc[0],s.rc[1]-1.32,s.rc[2]),Math.min(1,ft.rAura(e))*u,3.4+ft.rAura(e)*.9,1.7+ft.rAura(e)*.5),ft.blade(e)>.9&&!s.comets&&!n.split){let _=[],A=[],R=An.take(e),I=o.probe,U=26,F=.13,k=e;for(let C=0;C<U&&!(k<R);C++){I.solve(this.pKai(k));let O=Ke(),N=Ke();Mi.edge(I,O,N),_.push(O),A.push(N),k-=Math.min(.02,F/U/Math.max(os(k),.12))}if(_.length>2){let C=A[0].distanceTo(A[Math.min(5,A.length-1)]),O=Ie(.12,.6,C);O>.01&&a.strip(_,A,ls,N=>2.6*O*Math.pow(1-N,1.4))}a.add([0,.25,.5,.75,1].map(C=>{let O=Ke(),N=Ke();return o.rig&&O.set(0,.055*C*C,.1+Mi.BLADE*C).applyMatrix4(o.rig.sword),O}),C=>.085*(1-C*.4),ls,.55*o.bladeU.uPow.value,0)}if(!s.comets&&e>14.4&&e<51)for(let _ of["foreR","foreL"]){let A=[],R=Rn.take(e),I=l.probe,U=e;for(let F=0;F<14&&U>=R;F++)I.solve(this.pRen(U)),A.push(I.point(_,[0,-.31,0])),U-=Math.min(.02,.012/Math.max(os(U),.12));if(A.length>2){let F=Ie(.25,1,A[0].distanceTo(A[Math.min(5,A.length-1)]));F>.02&&a.add(A,k=>.09*(1-k),Gi,k=>2.2*F*(1-k))}}if(e>24.68&&e<25.15){let _=[],A=l.probe;for(let R=0;R<16;R++){let I=Math.max(24.67,e-R*.009);A.solve(this.pRen(I)),_.push(A.point("footR",[0,0,.1]))}a.add(_,R=>.16*(1-R),Gi,R=>3*(1-R)*(1-Ie(24.9,25.15,e)))}let f=(_,A,R,I)=>{let U=Math.floor(A*5.5),F=Math.floor(e*17),k=["chest","head","foreL","foreR","shinL","shinR","hips","armL"];for(let C=0;C<U;C++){let O=Tt(F*7+C*3+I),N=_.bonePos(k[Math.floor(O*8)]),W=_.bonePos(k[Math.floor(Tt(O*91+C)*8)]);N.x+=(Tt(O*13)-.5)*.5,N.z+=.15+(Tt(O*17)-.5)*.4,W.x+=(Tt(O*23)-.5)*.9,W.y+=(Tt(O*29)-.4)*.7,W.z+=.2,!(N.distanceTo(W)<.15)&&a.bolt(N,W,{seed:O*97+C,jag:.28,width:.006,col:R,power:3.4*Math.min(1,A),depth:5,forks:1})}};s.comets||(f(l,Math.max(ft.rAura(e)-.15,e>11.88&&e<12.4?.9:0)*(n.split?.4:1),A_,1),f(o,Math.max(0,ft.kAura(e)-.75)*(n.split?.4:.9),ls,5));for(let[_,A,[R,I]]of Ga){let U=e-_;U>=0&&U<.42&&(U<.09||U>.12&&U<.3)&&a.bolt(Ke(R,95,I),Ke(R+(Tt(_)-.5)*40,2,I+6),{seed:_+(U>.12?1:0),jag:.2,width:.16+Math.abs(I)*.0016,col:[.62,.66,1],power:9*A*(1-U*1.8),depth:7,forks:5})}let d=(_,A=.16)=>{let R=rt((e-_)/A);return 1-Math.pow(1-R,3)},m=(_,A=.6)=>Ie(_,_+A,e);if([[30.56,[-2.4,1.75,-.9],3.1,.42],[31.02,[.4,2,-.2],3.6,-.5],[31.36,[3,2.5,0],4.6,1.35]].forEach(([_,A,R,I],U)=>r.setRift(U,e>=_&&e<31.42?{pos:A,len:R,rz:I,ry:-.95,open:d(_),k:1}:null)),e>=31.42&&e<33)[[31.45,[5.4,1.6,.9],2.5,.5],[31.62,[6.7,1.9,.7],2.7,-.7],[31.85,[6.1,1.2,1.1],2.9,-.12],[32.05,[6,3,-1.4],3.8,1.1],[32.2,[7.6,2.4,-1.2],3,.2]].forEach(([_,A,R,I],U)=>r.setRift(U,e>=_?{pos:A,len:R,rz:I,ry:-.35,open:d(_,.1),close:m(32.45+U*.05,.5),k:1}:null));else if(e>=34.6&&e<37.6)[[[-3.6,3,-4],3.2,.5],[[.5,4.2,-5],3.8,-.3],[[9.5,3.4,-4],3.2,.9]].forEach(([_,A,R],I)=>{let U=Ie(35+I*.35,36.7+I*.35,e);r.setRift(I,{pos:[Ue(_[0],s.orbP.x,U*U),Ue(_[1],s.orbP.y,U*U),Ue(_[2],s.orbP.z,U*U)],len:A*(1-U*.8),rz:R+U*4,open:1,close:U*.5,k:1-Ie(.85,1,U)})});else if(e>=43.8&&e<50.6)[[[-9.5,7.5,-13],6.5,.9],[[-5,11,-18],7,-.4]].forEach(([_,A,R],I)=>r.setRift(I,{pos:_,len:A,rz:R,open:d(43.9+I*.35,.5),k:1}));else if(e>=33)for(let _=0;_<6;_++)r.setRift(_,null);if(e>=33&&e<34.6)for(let _=0;_<6;_++)r.setRift(_,null);if(e>=43.8)for(let _=2;_<6;_++)r.setRift(_,null);[[18.14,18.5,[0,1.3,.2],9,.2,.55],[30.56,31.42,[-6.2,1.5,0],30,.45,1.5],[31.02,31.42,[-5.8,1.6,0],34,-.5,1.7],[31.36,31.7,[-5.2,1.7,0],36,1.4,2.1],[31.46,31.75,[-1,1.6,.3],34,.6,1.5],[31.62,32,[-2,1.4,-.2],34,-.6,1.6],[31.85,32.25,[-3,1.5,.2],34,1.2,1.7]].forEach(([_,A,R,I,U,F],k)=>{let C=Tn(e)-Tn(_),O=R[0]+C*I;r.setWave(k,e>=_&&e<A&&O<6.6?{pos:Ke(O,R[1],R[2]),dir:Ke(1,0,0),roll:U,s:F,k:1.1*Math.min(1,C*12)}:null)});let x=Ie(34.7,36.8,e)*(1-Ie(38.25,38.6,e)),M=Ie(43.6,45.2,e)*(e<51.2?1:0);if(e<40?r.setLevitate(t,e<38.6?Ke(3,s.orbP.y,-1.5):Ke(),x,Ie(37,38.2,e)*.8,1,s.eye):r.setLevitate(t,Ke(0,1.4,-1),M,0,1+Ie(47.6,50.6,e)*3,s.eye),s.orbK>.05)for(let _=0;_<26;_++){let A=(t*(.7+Tt(_)*.8)+Tt(_*3))%1,R=Tt(_*7)*6.28,I=(Tt(_*11)-.35)*9,U=[];for(let F=0;F<9;F++){let k=rt(A+F*.022),C=Ue(8.5,s.orbR*1.02,k*k),O=R+k*k*4.5;U.push(Ke(s.orbP.x+Math.cos(O)*C,s.orbP.y+I*(1-k*k),s.orbP.z+Math.sin(O)*C*.8))}a.add(U,F=>.028*Math.sin(F*3.1),_%4?Gi:[.6,.3,1],1.8*s.orbK*A)}if(v(e)){let _=[];for(let A=0;A<12;A++)_.push(s.orbP.clone().add(Ke(A*.45,0,0)));a.add(_,A=>s.orbR*.9*(1-A),Gi,A=>.9*(1-A))}if(s.comets){for(let[_,A]of[[1,ls],[-1,Gi]]){let R=[];for(let I=0;I<60;I++){let U=e-I*.009;if(U<Vn[0][0])break;R.push(Ic(U,_,Ke()))}R.length>2&&(a.add(R,I=>.5*(1-I)**1.4,A,I=>3.4*(1-I)),a.add(R,I=>1.25*(1-I),A,I=>.35*(1-I),0))}for(let[_,A]of Vn.slice(1,7)){let R=e-_;if(R>=0&&R<.4){let I=Math.exp(-R*11),U=Ke(...A),F=_>40.6?2.2:1;for(let k=0;k<12;k++){let C=Tt(k+_)*6.28,O=(1.5+Tt(k*3+_)*4)*F*(.4+R*5);a.add([U.clone().add(Ke(Math.cos(C)*O*.25,Math.sin(C)*O*.25,0)),U.clone().add(Ke(Math.cos(C)*O,Math.sin(C)*O,0))],N=>.1*(1-N)*F,k%2?ls:Gi,7*I)}this.starburst(U,2.6*F*(.6+R*2),I*3)}}}for(let[_,A,R]of[[15.14,[-.02,1.38,.1],1.5],[17.62,[.42,1.3,.25],.7],[18.12,[.8,1.35,.25],.7],[18.64,[1.5,1.35,.25],.9],[23.69,[5.3,1.75,.15],1.6],[24.84,[4.45,1.35,.25],1.2],[41.14,[.05,1.3,.25],.9],[41.6,[-.4,1.35,.25],1],[42,[0,1.35,.25],1.5]]){let I=Tn(e)-Tn(_);if(e>=_&&I<.2){let U=Math.exp(-Math.max(I*20,(e-_)*7));U>.03&&this.starburst(Ke(...A),R*(.7+I*5)*(.35+.65*U),U*2.2)}}let S=e>=47.63&&e<50.6,y=S?Ke(...s.kw).lerp(Ke(...s.rw),.5).add(Ke(0,.12,.06)):Ke(0,1.35,.05),E=Ie(47.63,50.5,e);r.setDome(S?y:Ke(0,0,0),S?.24+E*E*.75+.02*Math.sin(t*60):3+62*(1-Math.pow(1-rt((e-51.2)/3),3)),S?.42:e>=51.2&&e<54.2?1*(1-Ie(53.7,54.2,e)):0,S?0:Ie(52.2,55,e),S?.12:.55*(1-Ie(51.4,52.6,e))),r.setPillar(Ke(0,0,0),S?.04+Ie(49.6,50.5,e)*.16:2.2*(1-Ie(51.3,53.6,e))+.35,260,S?Ie(49.5,50.3,e)*.55:e>=51.2&&e<54?1.6*(1-Ie(52.6,53.9,e)):0),[[15.15,[0,0,0],[.9,.5,1],5,.8],[21.05,[4.6,0,0],[.12,.5,1],9,1.4],[23.7,[5.5,0,0],[1,.25,.35],7,1.1],[28.7,[-7.5,0,0],[1,.1,.15],7,1],[38.36,[-6.2,0,0],[.12,.5,1],8,1.4],[47.66,[0,0,0],[.9,.5,1],9,1.4],[48.6,[0,0,0],[1,.15,.2],10,1.2],[49.5,[0,0,0],[.12,.45,1],11,1.3]].reduce((_,[A,R,I,U,F])=>{let k=Tn(e)-Tn(A);return e<A||k>.7||_>2?_:(r.setRing(_,R,.4+U*(1-Math.exp(-k*4)),F*(.4+k),1.5*(1-k/.7),I),_+1)},0);let b=0;for(let _ of[15.15,21.05,23.7,28.7,38.36,47.66,48.6,49.5])e>=_&&Tn(e)-Tn(_)<=.7&&b++;for(let _=Math.min(3,b);_<3;_++)r.setRing(_,[0,0,0],1,1,0);if(r.setRing(3,[0,0,0],e>51.2?4+(e-51.2)*26:1,9,e>51.2&&e<54?.7*(1-Ie(52.6,54,e)):0,[.95,.55,1]),S){let _=Math.floor(e*20);for(let A=0;A<9;A++){let R=Tt(_+A*5),I=R*6.28,U=2.5+Tt(R*31)*5.5*(.4+E);a.bolt(y.clone(),Ke(Math.cos(I)*U,Tt(R*7)<.6?.02:1+Tt(R*9)*4*(.5+E),Math.sin(I)*U),{seed:R*91+A,jag:.22,width:.012+E*.012,col:Math.cos(I)<0?ls:Gi,power:4.2,depth:5,forks:2})}for(let A=0;A<16;A++){let R=[],I=Tt(A)*6.28,U=(Tt(A*3)-.5)*2.6,F=(.9+Tt(A*7)*2.2)*(.6+E);for(let k=0;k<12;k++){let C=I+t*(5+Tt(A*9)*4)-k*.09,O=Math.cos(C)*F,N=Math.sin(C)*F;R.push(Ke(y.x+O,y.y+N*Math.sin(U),y.z+N*Math.cos(U)))}a.add(R,k=>.024*(1-k),A%2?ls:Gi,k=>3*(1-k))}this.starburst(y,.8+E*1.3+.12*Math.sin(e*60),.6)}if(e>=50.6&&e<51.2){let _=Ie(50.6,50.72,e);a.add([Ke(-9*_,1.75-.5*_,.35),Ke(0,1.42,.35),Ke(9*_,1.1+.5*_,.35)],A=>.045*Math.sin(A*3.14)+.004,[1,1,1],9)}if(e>44.2&&e<46.6)for(let[_,A]of[[s.kc,ls],[s.rc,Gi]]){let R=Ie(44.2,45.2,e);for(let I=0;I<9;I++){let U=Tt(I)*6.28+t,F=(t*(2+Tt(I*3))+Tt(I*5))%1*9;a.add([Ke(_[0]+Math.cos(U)*.9,F,_[2]+Math.sin(U)*.9),Ke(_[0]+Math.cos(U)*.9,F+1.8,_[2]+Math.sin(U)*.9)],k=>.03*Math.sin(k*3.14),A,3*R*(1-F/9))}}a.end();function v(_){return _>37.72&&_<38.36}}starburst(e,t,n){let{rib:s,cam:r}=this,a=Ke(1,0,0).applyQuaternion(r.quaternion),o=Ke(0,1,0).applyQuaternion(r.quaternion),l=Math.floor(Lt.uT.value*24);for(let h=0;h<4;h++){let c=[.35,1.92,1.1,2.75][h]+(Tt(l)-.5)*.25,u=t*[1.5,1,.55,.5][h],f=a.clone().multiplyScalar(Math.cos(c)*u).addScaledVector(o,Math.sin(c)*u);s.add([e.clone().sub(f),e.clone(),e.clone().add(f)],d=>.042*t*Math.pow(Math.sin(d*Math.PI),3),[1,.85,.95],n*2.2)}}lens(e,t,n){let s=this.post.p,r=this.cam,a=Pd(e),o=f=>{let d=Ke(...f).project(r);return new ce(d.x*.5+.5,d.y*.5+.5)};s.impact.value=a?1:0,a&&(s.impA.value.setRGB(...a[2]),s.impB.value.setRGB(...a[3]),s.impT.value=a[4]),s.lines.value=ft.lines(e),s.lineCol.value.setRGB(...t.split?[1,1,1]:e>47&&e<47.6?[1,1,1]:[.75,.8,1]),s.radial.value=ft.radial(e),s.ca.value=ft.ca(e),s.flash.value=ft.flash(e),s.flashCol.value.setRGB(...e>28&&e<32?[1,.55,.55]:e>20&&e<22||e>38&&e<38.6?[.7,.88,1]:[1,.98,1]),s.fade.value=ft.fade(e),s.exposure.value=ft.exposure(e),s.desat.value=ft.desat(e),s.split.value=t.split?1:0,s.drops.value=e<6.4||e>54.2?1:0;let l=[.5,.5],h=[[13.6,14.45,n.kc],[14.45,14.9,n.rc],[14.9,17,[0,1.3,0]],[20.9,22.2,[4.6,.6,0]],[23,23.66,n.kc],[23.66,24.4,[5.2,1.5,0]],[24.4,25.2,[4.4,1.3,0]],[28,30.2,n.kc],[31.4,33,n.rc],[34.6,37.4,[n.rc[0],3.2,0]],[37.4,38.6,n.kc],[47.5,50.6,[0,1.3,0]]].find(f=>e>=f[0]&&e<f[1]);if(h&&!t.split){let f=o(h[2]);l=[rt(f.x,.1,.9),rt(f.y,.2,.8)]}s.focus.value.set(...l),s.waves.value.forEach(f=>f.set(0,0,0,0));let c=0;for(let[f,d,m,g]of Id){let p=Tn(e)-Tn(f);if(e<f||p>1.1||c>2)continue;let x=o(d);s.waves.value[c++].set(x.x,x.y,.04+p*g*1.4,m*(1-p/1.1))}let u=s.lens.value;if(this.en.orb.visible){let f=o(this.en.orbU.uPos.value.toArray()),d=r.position.distanceTo(this.en.orbU.uPos.value);u.set(f.x,f.y,.3*this.en.orbU.uK.value,this.en.orbU.uR.value/d/Math.tan(r.fov*Math.PI/360)*.5*1.35)}else u.z=0;t.split&&s.waves.value.forEach(f=>f.set(0,0,0,0))}render(e=null){let{r:t,post:n,scene:s,cam:r,cam2:a,shot:o}=this,l=n.w,h=n.h;if(t.autoClear=!0,o.split||this.ground.reflect(t,s,r,[this.weather.rain,this.weather.splash]),t.setRenderTarget(n.main),o.split){let c=n.p.bars.value,u=Math.round(h*(.5-c)),f=Math.round(h*c),d=n.main;t.setClearColor(0,1),t.clear();for(let[m,g]of[[r,f+u],[a,f]])d.viewport.set(0,g,l,u),d.scissor.set(0,g,l,u),d.scissorTest=!0,t.setRenderTarget(d),Lt.uRes.value.set(l,u),t.render(s,m);d.viewport.set(0,0,l,h),d.scissor.set(0,0,l,h),d.scissorTest=!1,Lt.uRes.value.set(l,h)}else t.render(s,r);n.render(r,e,{cut:this.cut,dtScale:rt(1/60/this.dt*1.1,.2,2.5)})}};var vn=i=>document.getElementById(i),Dc=class{constructor({duration:e,sound:t}){this.D=e,this.sound=t,this.cards=Ld.map(([n,s,r,a,o])=>{let l=document.createElement("div");l.className="card "+r,l.style.display="none";let h=document.createElement("b"),c=document.createElement("i");return[...a].forEach(u=>{let f=document.createElement("span");f.textContent=u,h.append(f)}),c.textContent=o,l.append(h,c),vn("titles").append(l),{a:n,b:s,d:l,j:h,e:c,kind:r}}),this.bar=vn("bar"),this.idle=0}on(e){this.h=e,vn("toggle").onclick=e.toggle,vn("film").onclick=()=>{vn("intro").hidden&&e.toggle()},vn("again").onclick=()=>{e.seek(0),e.play()},this.bar.oninput=()=>e.seek(this.bar.value/1e3*this.D),vn("mute").onclick=()=>this.mute(),vn("full").onclick=()=>this.full(),addEventListener("keydown",t=>{if(!vn("intro").hidden){(t.key===" "||t.key==="Enter")&&(t.preventDefault(),this.begin());return}let n=t.key.toLowerCase(),s={" ":e.toggle,k:e.toggle,arrowleft:()=>e.seek(e.get()-2),arrowright:()=>e.seek(e.get()+2),",":()=>e.step(-1/60),".":()=>e.step(1/60),"[":()=>e.shot(-1),"]":()=>e.shot(1),r:()=>{e.seek(0),e.play()},m:()=>this.mute(),f:()=>this.full()}[n];s&&(t.preventDefault(),s(),this.wake())});for(let t of["pointermove","pointerdown","focusin"])addEventListener(t,()=>this.wake());this.wake()}mute(){let e=this.sound.toggleMute();vn("mute").textContent=e?"Sound off":"Sound on"}full(){let e=document;(e.fullscreenElement?e.exitFullscreen():e.documentElement.requestFullscreen?.())?.catch?.(()=>{})}wake(){document.body.classList.remove("idle"),clearTimeout(this.idle),this.idle=setTimeout(()=>{this.isPlaying&&document.body.classList.add("idle")},1800)}intro(e){this.cb=e,vn("intro").hidden=!1,vn("intro").onclick=()=>this.begin()}async begin(){if(!this.cb)return;let e=this.cb;this.cb=null,vn("go").textContent="Loading",await Promise.all([this.sound.prepare(),this.warm?.()]),vn("intro").hidden=!0,e()}playing(e){this.isPlaying=e,vn("toggle").textContent=e?"Pause":"Play",this.wake()}ended(){document.body.classList.remove("idle")}time(e,t,n){this.bar.value=e/this.D*1e3,vn("clock").textContent=`${String(Math.floor(e)).padStart(2,"0")}.${Math.floor(e%1*10)} / 60`,n!==this.name&&(vn("shot").textContent=this.name=n);for(let s of this.cards){let r=e>=s.a&&e<s.b;if(s.d.style.display=r?"":"none",!r)continue;let a=e-s.a,o=s.b-e,l=s.kind==="end"?1:Ie(0,.35,o);[...s.j.children].forEach((c,u)=>{let f=Ie(0,.22,a-u*.1),d=1-(1-f)**3;c.style.opacity=f*l,c.style.transform=`scale(${1+(1-d)*1.6})`,c.style.filter=f<1?`blur(${(1-f)*.5}em)`:""});let h=Ie(.18,.6,a);s.e.style.opacity=h*l,s.e.style.letterSpacing=.55+(1-h)*.5+a*.03+"em",s.d.style.setProperty("--w",Ie(.05,.5,a)*l)}}};var ks=44100,cs=60,Nc=i=>440*2**((i-69)/12);async function Uc(){let i=new OfflineAudioContext(2,ks*cs,ks),e=on(4242),t=i.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,t.attack.value=.004,t.release.value=.2;let n=i.createGain();n.gain.value=.5,t.connect(n).connect(i.destination);let s=(P,z)=>{let Z=i.createGain();return Z.gain.value=P,Z.connect(z),Z},r=i.createBuffer(2,ks*2.6,ks);for(let P=0;P<2;P++){let z=r.getChannelData(P);for(let Z=0;Z<z.length;Z++)z[Z]=(e()*2-1)*Math.pow(1-Z/z.length,3.2)}let a=i.createConvolver();a.buffer=r,a.connect(s(.42,t));let o=s(1,a),l=i.createBiquadFilter();l.type="lowpass",l.Q.value=.5;let h=new Float32Array(cs*40);for(let P=0;P<h.length;P++){let z=os(P/40);h[P]=450+17e3*rt((z-.12)/.6)**1.5}l.frequency.setValueCurveAtTime(h,0,cs-.05),l.connect(t);let c=s(.5,l),u=s(.8,l),f=s(.95,t);u.connect(s(.35,o));let d=(P,z)=>{let Z=i.createBuffer(1,Math.floor(ks*P),ks),de=Z.getChannelData(0);return z(de),Z},m=d(4,P=>{for(let z=0;z<P.length;z++)P[z]=e()*2-1}),g=d(6,P=>{let z=0;for(let Z=0;Z<P.length;Z++)z=(z+.02*(e()*2-1))/1.02,P[Z]=z*3.5}),p={},x=P=>p[P]??=d(2.6,z=>{let Z=Math.round(ks/Nc(P)),de=new Float32Array(Z);for(let De=0;De<Z;De++)de[De]=(e()*2-1)*(De<Z*.5?1:.4);let oe=0,_e=0;for(let De=0;De<z.length;De++){let J=de[oe];_e=.5*(J+de[(oe+1)%Z])*.9965,z[De]=J,de[oe]=_e,oe=(oe+1)%Z}}),M=(P,z,Z)=>{P.gain.cancelScheduledValues(0),P.gain.setValueAtTime(1e-4,Math.max(0,z));for(let[de,oe]of Z)P.gain.exponentialRampToValueAtTime(Math.max(1e-4,oe),Math.max(0,z)+de)},S=(P,z)=>{let Z=i.createStereoPanner();return Z.pan.value=rt(P,-1,1),Z.connect(z),Z},y=(P,z,{f0:Z=1e3,f1:de=Z,q:oe=1,type:_e="bandpass",v:De=.5,a:J=.01,buf:ae=m,to:re=f,x:ye=0,send:pe=.25,curveAt:Ne=.5}={})=>{if(P>=cs)return;P=Math.max(0,P);let ve=i.createBufferSource();ve.buffer=ae,ve.loop=!0;let Ve=i.createBiquadFilter();Ve.type=_e,Ve.Q.value=oe,Ve.frequency.setValueAtTime(Z,P),Ve.frequency.exponentialRampToValueAtTime(de,P+z*Ne);let Je=i.createGain();M(Je,P,[[J,De],[z,1e-4]]),ve.connect(Ve).connect(Je);let at=S(ye,re);Je.connect(at),pe&&at.connect(s(pe,o)),ve.start(P,e()*3),ve.stop(P+z+.05)},E=(P,z,Z,de,{type:oe="sine",v:_e=.4,a:De=.005,to:J=f,x:ae=0,send:re=.15,lp:ye=0,det:pe=0}={})=>{if(P>=cs)return;let Ne=i.createOscillator();Ne.type=oe,Ne.detune.value=pe,Ne.frequency.setValueAtTime(Z,P),Ne.frequency.exponentialRampToValueAtTime(Math.max(1,de),P+z);let ve=i.createGain();M(ve,P,[[De,_e],[z,1e-4]]);let Ve=Ne;if(ye){let at=i.createBiquadFilter();at.type="lowpass",at.frequency.value=ye,Ne.connect(at),Ve=at}Ve.connect(ve);let Je=S(ae,J);ve.connect(Je),re&&Je.connect(s(re,o)),Ne.start(P),Ne.stop(P+z+.05)},b=(P,z=1,Z=0)=>{E(P,1.1*(.6+z*.5),130,30,{v:.95*z,send:.2}),E(P,.18,320,60,{type:"triangle",v:.6*z}),y(P,.9*(.6+z*.6),{type:"lowpass",f0:2600,f1:120,v:.8*z,a:.003,send:.5,x:Z}),y(P,.09,{type:"highpass",f0:2400,v:.45*z,a:.001})},v=(P,z=1,Z=0,de=620)=>{[1,1.51,2.76,3.9,5.4,6.8,8.93].forEach((oe,_e)=>E(P,(1.7-_e*.18)*(.5+z*.5),de*oe*1.01,de*oe,{v:.15*z/(1+_e*.35),a:.001,x:Z,send:.5,det:(e()-.5)*16})),y(P,.12,{type:"highpass",f0:4200,v:.55*z,a:.001,x:Z})},_=(P,z,Z=1,de=0,oe=900)=>{y(P,z,{f0:oe*.35,f1:oe*2.4,q:1.3,v:.75*Z,a:z*.45,x:de,curveAt:.55}),E(P,z,170,95,{type:"sawtooth",v:.12*Z,a:z*.4,lp:900,x:de})},A=(P,z,Z=1,de=0)=>{let oe=Math.floor(z*34);for(let _e=0;_e<oe;_e++)y(P+e()*z,.02+e()*.04,{f0:2200+e()*5200,q:3,v:(.12+e()*.3)*Z,a:.001,x:de+(e()-.5)*.7,send:.2})},R=(P,z=1,Z=0)=>{y(P,.32,{f0:1700,f1:700,q:.7,v:.4*z,a:.004,x:Z}),y(P+.03,.5,{type:"highpass",f0:3500,v:.14*z,a:.02,x:Z})},I=(P,z,Z=1,de=80,oe=900)=>{let _e=[[de,oe,"sawtooth",.1],[de*1.505,oe*1.5,"sawtooth",.07],[de*2.01,oe*2,"triangle",.09]];for(let[re,ye,pe,Ne]of _e){let ve=i.createOscillator(),Ve=i.createGain(),Je=i.createBiquadFilter();ve.type=pe,ve.frequency.setValueAtTime(re,P),ve.frequency.exponentialRampToValueAtTime(ye,P+z),Je.type="lowpass",Je.frequency.setValueAtTime(300,P),Je.frequency.exponentialRampToValueAtTime(6e3,P+z),Ve.gain.setValueAtTime(1e-4,P),Ve.gain.exponentialRampToValueAtTime(Ne*Z,P+z*.97),Ve.gain.linearRampToValueAtTime(0,P+z),ve.connect(Je).connect(Ve).connect(f),Ve.connect(o),ve.start(P),ve.stop(P+z+.02)}let De=i.createBufferSource(),J=i.createBiquadFilter(),ae=i.createGain();De.buffer=m,De.loop=!0,J.type="bandpass",J.Q.value=2,J.frequency.setValueAtTime(300,P),J.frequency.exponentialRampToValueAtTime(7e3,P+z),ae.gain.setValueAtTime(1e-4,P),ae.gain.exponentialRampToValueAtTime(.35*Z,P+z*.97),ae.gain.linearRampToValueAtTime(0,P+z),De.connect(J).connect(ae).connect(f),De.start(P),De.stop(P+z+.02)},U=(P,z,Z,de,oe,_e=c,De=1)=>{let J=i.createBufferSource();J.buffer=P,J.loop=!0,J.playbackRate.value=De;let ae=i.createBiquadFilter();ae.type=z,ae.frequency.value=Z,ae.Q.value=de;let re=i.createGain();re.gain.setValueAtTime(oe[0][1],0);for(let[ye,pe]of oe)re.gain.linearRampToValueAtTime(pe,ye);return J.connect(ae).connect(re).connect(_e),J.start(0,e()),J.stop(cs),{b:ae,g:re}},F=P=>[[0,0],[.8,.3*P],[13,.3*P],[14,.17*P],[33.6,.17*P],[34.8,.03*P],[38.2,.03*P],[38.7,.16*P],[50.5,.12*P],[50.62,0],[54.2,0],[55.6,.24*P],[59.5,.32*P],[60,0]];U(m,"bandpass",2600,.35,F(.8)),U(m,"highpass",6500,.4,F(.28),c,.8),U(g,"lowpass",420,.4,F(1.3));let k=U(g,"bandpass",380,2.2,[[0,0],[1,.55],[12,.45],[14,.25],[50.5,.25],[50.62,0],[54,.1],[55.5,.6],[60,.2]],c,1.4);for(let P=0;P<cs;P+=1.6)k.b.frequency.linearRampToValueAtTime(240+e()*420,P+1.6);for(let P=.6;P<13;P+=.12+e()*.22)E(P,.07,1500+e()*2200,900+e()*600,{v:.018+e()*.02,to:c,x:e()*2-1,send:.6});for(let P=55;P<59.5;P+=.16+e()*.3)E(P,.07,1500+e()*2200,900,{v:.03,to:c,x:e()*2-1,send:.6});for(let[P,z]of Ga){let Z=P<20||P>50?.22:.05;y(P+Z*.4,.25,{type:"highpass",f0:1800,v:.14*z,a:.004,send:.6}),y(P+Z,2.8,{type:"lowpass",f0:520,f1:70,buf:g,v:1.1*z,a:.04,send:.7,curveAt:.9})}{let P=i.createOscillator(),z=i.createBiquadFilter(),Z=i.createGain();P.type="sawtooth",P.frequency.value=100,z.type="bandpass",z.frequency.value=1900,z.Q.value=2,Z.gain.setValueAtTime(0,0),Z.gain.linearRampToValueAtTime(.02,3);for(let de=3;de<13;de+=.09)Z.gain.setValueAtTime(e()<.8?.018:.002,de);Z.gain.linearRampToValueAtTime(0,13.4),P.connect(z).connect(Z).connect(c),P.start(0),P.stop(14)}for(let[P,z]of[[92,.055],[92.7,.055],[184.5,.022]]){let Z=i.createOscillator(),de=i.createBiquadFilter(),oe=i.createGain();Z.type="sawtooth",Z.frequency.value=P,de.type="lowpass",de.frequency.value=520;for(let[_e,De]of[[0,0],[10.78,0],[11,1.6],[12,1],[13.6,.8],[50.55,.9],[50.62,0],[54.4,0],[55,.8],[56.8,.7],[57.3,0]])oe.gain.linearRampToValueAtTime(z*De,Math.max(_e,.001));Z.connect(de).connect(oe).connect(f),Z.start(0),Z.stop(58)}y(7.36,1,{f0:300,f1:2400,q:1,v:.25,a:.25}),E(7.42,1.4,55,46,{v:.7,a:.05}),E(9.5,1.4,49,41,{v:.7,a:.05}),A(9.5,.6,.5,.3),E(10.78,.34,120,760,{type:"sawtooth",v:.34,a:.02,lp:3800,send:.4}),y(10.78,.55,{f0:600,f1:5200,q:1.2,v:.6,a:.05,send:.4}),b(10.8,.35),A(10.8,.4,.4,-.2),y(11.86,.08,{f0:900,q:1,v:.7,a:.002}),b(11.88,.45),A(11.88,.55,1,.3),I(12.4,1.2,.8),E(12.4,.5,70,50,{v:.6}),E(13,.5,70,50,{v:.7}),b(13.62,.4,-.5);for(let P=0;P<7;P++)R(13.8+P*.17,.55,-.6+P*.1);_(13.7,.8,.8,-.4,700),_(14.45,.6,1,.5,600);for(let P=0;P<4;P++)R(14.6+P*.13,.6,.4);_(14.93,.22,1,0,1300),b(15.14,1),v(15.14,1.25),v(15.17,.6,.2,930);for(let P=0;P<16;P++)y(15.5+P*.065,.07,{f0:3e3+e()*2500,q:5,v:.1+e()*.1,a:.002});I(16.1,.6,.45,60,400);let C=(P,z=.7,Z=0,de=680)=>{_(P-.13,.2,z,Z,1300),v(P,z*.85,Z,de),b(P,z*.42,Z)};C(17.62,.75,.1),C(18.12,.8,.15,760),_(18.3,.35,.9,0,800),C(18.64,1,.2,560),R(18.72,.8),_(18.92,.2,1,.1,500),R(19.08,.9),E(19.42,.9,420,130,{type:"sawtooth",v:.22,a:.2,lp:1400,send:.5}),y(19.45,.95,{f0:2600,f1:500,q:2.5,v:.5,a:.3,send:.5,x:-.2}),_(20.45,.5,.8,.3,500),b(21.04,1.25,.2),y(21.05,1.6,{type:"lowpass",f0:900,f1:90,buf:g,v:1.2,a:.01,send:.4}),A(21.05,.5,.8,.2),R(21.08,1.3),_(21.1,.7,.8,-.1,700);for(let P=0;P<14;P++)y(21.5+e()*.9,.08,{f0:300+e()*900,q:2,v:.22*e(),a:.002,x:e()-.3});I(22.62,1,1,90,1300),_(23.2,.5,1.2,0,900),b(23.69,1.35),v(23.69,1.2,0,540),v(23.72,.7,.2,810),y(23.75,1.4,{type:"lowpass",f0:1200,f1:80,buf:g,v:1.1,a:.01}),_(24.62,.22,1,.3,600),b(24.84,1.05,-.1),y(24.84,.14,{f0:800,v:.8,a:.001}),_(24.95,.7,.8,-.4,500),y(25.7,.85,{f0:5200,f1:2100,q:3.5,v:.55,a:.02,x:-.3,curveAt:1}),y(25.7,.9,{f0:900,f1:300,q:.8,v:.5,a:.02,x:-.3,curveAt:1});for(let P=0;P<22;P++)y(25.7+P*.036,.03,{f0:4200+e()*3e3,q:8,v:.25*(1-P/24),a:.001,x:-.4});I(27.7,.98,.9,60,700),b(28.68,1.1,-.2),E(28.68,1.7,58,44,{type:"sawtooth",v:.42,a:.02,lp:420}),y(28.7,1.6,{f0:420,f1:1500,q:.8,v:.6,a:.12,x:-.2});let O=(P,z,Z)=>{_(P-.14,.18,z,Z,1500),b(P,z),y(P,.75,{f0:6e3,f1:380,q:3.2,v:.85*z,a:.003,x:Z,send:.6}),E(P,.7,980,60,{type:"sawtooth",v:.26*z,lp:4200,x:Z,send:.5}),E(P,.7,1040,57,{type:"square",v:.1*z,lp:3e3,x:Z,send:.5})};O(30.56,.95,-.2),O(31.02,.9,.1),O(31.36,1.15,.2),[31.46,31.63,31.87,32.07,32.22].forEach((P,z)=>{b(P,.75,.3),v(P,.35,.3,500+z*70)}),y(32.3,1.6,{type:"lowpass",f0:800,f1:90,buf:g,v:.9,a:.1}),E(33.05,.9,62,40,{v:.6});for(let P of[33.45,33.95])b(P,.35,.2),R(P,.7,.2);E(34.7,3,28,74,{type:"sawtooth",v:.5,a:1.6,lp:300}),E(34.7,3,1800,240,{v:.07,a:1.2,send:.8}),E(34.7,3,1210,180,{v:.07,a:1.4,send:.8}),y(34.7,2.9,{f0:200,f1:2600,q:1.4,v:.5,a:2.4,curveAt:1}),A(35,2.5,.5,.3),b(35,.8,.2);for(let P=0;P<12;P++)y(35+P*.2,.2,{f0:160+e()*300,q:1,v:.35*e(),a:.03,x:e()*2-1});b(37.7,1.1,.3),y(37.7,.7,{f0:3400,f1:300,q:1.2,v:.9,a:.01,x:.1}),_(37.62,.5,.8,-.4,700),b(38.36,1.3,-.4),y(38.38,1.1,{type:"lowpass",f0:1200,f1:80,buf:g,v:1.1,a:.01}),Vn.slice(1,7).forEach(([P,z],Z)=>{let de=rt(z[0]/9,-.8,.8),oe=Z===5?1.35:.8;_(P-.22,.25,.7,de,1e3+Z*160),b(P,oe,de),v(P,oe*.8,de,560+Z*90)}),_(41,.16,1,-.2,1400),v(41.14,.9,0),b(41.14,.6),_(41.45,.15,1,.2,700),b(41.59,.95,-.1),_(41.85,.17,1.1,0,1200),b(42.01,1.2),v(42.01,1.1),y(42.7,.6,{f0:3800,f1:1400,q:2,v:.5,a:.03,x:-.5}),y(42.7,.6,{f0:1100,f1:300,q:1,v:.6,a:.03,x:.5}),I(43.4,4.1,1.25,45,1500),E(43.3,4.2,36,58,{type:"sawtooth",v:.5,a:2,lp:260}),A(44,2.6,.7,.4),y(45.55,1,{f0:700,f1:1500,q:2.2,v:.4,a:.2,send:.6}),_(46.65,.95,1.4,0,900);for(let P=0;P<8;P++)b(46.7+P*.11,.25,P%2?.6:-.6);b(47.64,1.6),v(47.64,1.4,0,500),v(47.68,.9,.2,742),y(47.66,2.95,{f0:500,f1:3600,q:.7,v:.75,a:.3,curveAt:1}),A(47.8,2.75,1.1),E(47.7,2.9,40,96,{type:"sawtooth",v:.55,a:.2,lp:420}),E(47.7,2.9,220,880,{type:"sawtooth",v:.14,a:2,lp:3e3,send:.5}),[48.6,49.5].forEach(P=>b(P,.9)),I(49.2,1.38,1.3,120,2600),E(50.62,.6,5200,5180,{v:.045,a:.03,send:.8}),E(50.72,.22,58,44,{v:.5}),E(50.92,.22,54,40,{v:.4}),y(50.98,.2,{type:"highpass",f0:5e3,v:.12,a:.15}),b(51.2,1.8),b(51.26,1.4),y(51.2,3.4,{type:"lowpass",f0:5200,f1:60,buf:g,v:2,a:.01,send:.8,curveAt:.9}),y(51.2,2.2,{type:"lowpass",f0:9e3,f1:160,v:.8,a:.01,send:.8}),E(51.2,3,62,22,{v:1,a:.01});for(let P=0;P<40;P++)y(51.9+e()*e()*2.6,.05+e()*.1,{f0:1500+e()*5e3,q:4,v:.16*e(),a:.001,x:e()*2-1,send:.5});A(56.85,.5,.45,.3),E(56.85,.5,400,70,{type:"sawtooth",v:.16,lp:1500,send:.5}),A(57.45,.5,.5,-.3),E(57.5,.5,700,50,{v:.14,send:.5}),R(58.55,.5,.3),R(58.85,.5,-.3),b(59.62,.9);let N=.2947,W=(P,z=1,Z=0,de=92)=>{P<0||P>cs||(E(P,.5,de*1.7,de*.62,{v:.62*z,a:.002,to:u,x:Z,send:0}),y(P,.07,{f0:700,q:.8,v:.32*z,a:.001,to:u,x:Z,send:0}))},G=(P,z=1,Z=.3)=>y(P,.045,{type:"highpass",f0:5200,v:.16*z,a:.001,to:u,x:Z,send:0}),q=(P,z,Z=1,de=0)=>{let oe=i.createBufferSource(),_e=i.createGain();oe.buffer=x(z),_e.gain.value=.5*Z,oe.connect(_e),_e.connect(S(de,u)),_e.connect(s(.5,o)),oe.start(P)},Q=(P,z,Z,de=.1,{lp0:oe=500,lp1:_e=1600,a:De=.4,trem:J=0,r:ae=.4}={})=>{let re=i.createBiquadFilter(),ye=i.createGain();if(re.type="lowpass",re.Q.value=.8,re.frequency.setValueAtTime(oe,P),re.frequency.linearRampToValueAtTime(_e,P+z),ye.gain.setValueAtTime(0,P),ye.gain.linearRampToValueAtTime(de,P+De),ye.gain.setValueAtTime(de,Math.max(P+De,P+z-ae)),ye.gain.linearRampToValueAtTime(0,P+z),re.connect(ye).connect(u),J){let pe=i.createOscillator(),Ne=i.createGain();pe.frequency.value=J,Ne.gain.value=de*.45,pe.connect(Ne).connect(ye.gain),pe.start(P),pe.stop(P+z)}for(let pe of Z)for(let Ne of[-9,0,8]){let ve=i.createOscillator();ve.type="sawtooth",ve.frequency.value=Nc(pe),ve.detune.value=Ne+(e()-.5)*4,ve.connect(re),ve.start(P),ve.stop(P+z+.02)}},se=(P,z,Z,de=.12,oe=.5)=>{let _e=i.createGain();_e.gain.setValueAtTime(0,P),_e.gain.linearRampToValueAtTime(de,P+oe),_e.gain.setValueAtTime(de,P+z-.3),_e.gain.linearRampToValueAtTime(0,P+z),_e.connect(u),_e.connect(s(.6,o));for(let[De,J,ae]of[[720,7,1],[1150,9,.7],[2700,10,.25]]){let re=i.createBiquadFilter();re.type="bandpass",re.frequency.value=De,re.Q.value=J,re.connect(s(ae*2.4,_e));for(let ye of Z)for(let pe of[-11,7]){let Ne=i.createOscillator();Ne.type="sawtooth",Ne.frequency.value=Nc(ye),Ne.detune.value=pe;let ve=i.createOscillator(),Ve=i.createGain();ve.frequency.value=5+e(),Ve.gain.value=9,ve.connect(Ve).connect(Ne.detune),ve.start(P),ve.stop(P+z),Ne.connect(re),Ne.start(P),Ne.stop(P+z+.02)}}},me=(P,z,Z,de=.2)=>{let oe=i.createBiquadFilter(),_e=i.createGain();oe.type="lowpass",oe.Q.value=1.4,oe.frequency.setValueAtTime(260,P),oe.frequency.linearRampToValueAtTime(2400,P+.07),oe.frequency.exponentialRampToValueAtTime(500,P+z),M(_e,P,[[.03,de],[z,1e-4]]),oe.connect(_e).connect(u),_e.connect(s(.4,o));for(let De of Z)for(let J of[-7,6]){let ae=i.createOscillator();ae.type="sawtooth",ae.frequency.value=Nc(De),ae.detune.value=J,ae.connect(oe),ae.start(P),ae.stop(P+z+.02)}};Q(.2,7.4,[26,38,45],.055,{a:3,lp0:160,lp1:420}),Q(7.2,3.6,[26,38,46],.065,{a:1,lp0:220,lp1:600}),Q(10.7,2.95,[26,38,44,50],.075,{a:.6,lp0:300,lp1:1900,trem:11}),se(1.4,3.4,[50,57,62],.07,1.2),[[1.5,62],[1.5,50],[2.1,69],[2.55,70],[3.3,65],[4.4,62],[5,64],[5.45,57],[6.4,50],[7.45,74],[7.45,62],[8.2,70],[8.6,69],[9.55,58],[9.55,46],[10.2,57],[10.8,62],[11.3,63],[11.9,50],[11.9,38]].forEach(([P,z],Z)=>q(P,z,.75,(Z%3-1)*.35)),[1.5,4.4,6.4,7.45,9.5,10.8,11.88].forEach((P,z)=>W(P,.5+z*.05,0,70));for(let P=0;P<10;P++)W(12.4+1.2*(1-(1-P/10)**.6),.25+P*.05,0,100);let $=[38,38,50,38,41,38,46,45],le=(P,z,Z,de,oe=0)=>{for(let _e=z;_e<Z;_e++){let De=P+_e*N,J=(_e%8+8)%8;if(os(De)<.3)continue;W(De,de*[1,.35,.55,.8,.4,.6,.9,.5][J],[-.2,.3][_e&1],[84,120,104,84,120,104,84,130][J]),G(De,de*.8),G(De+N/2,de*.55,-.3),(J===3||J===6)&&W(De+N/2,de*.45,.4,140);let re=$[J]+oe;Q(De,N*.95,[re,re+12],.13*de,{a:.012,r:.08,lp0:1900,lp1:500})}};le(15.14,-5,0,.75),le(15.14,6,14,1),me(15.14,1.4,[26,38,45,50],.3),se(15.3,1.4,[50,53,57],.1,.4),me(16.9,.5,[38,45,53],.18),me(18.64,.7,[36,43,51],.22),se(19.45,.95,[57,62,65],.13,.3),le(15.14,18,20,1),me(21.04,1.4,[22,34,41,46],.32),le(15.14,21,26,.9,-4),Q(22.6,1.08,[50,57,62,65],.1,{a:.7,lp0:500,lp1:4200,trem:14}),me(23.69,1.1,[26,38,45,50,53],.34),me(24.84,.9,[25,37,44,49],.3),le(15.14,33,38,.7),Q(26.4,1.3,[38,45,53],.07,{a:.2,lp1:900}),q(26.75,69,.8),q(26.9,74,.8,.3),Q(27.4,3.1,[26,38,45,50],.1,{a:1,lp0:250,lp1:2600}),se(28.68,1.85,[50,57,62,65],.2,.25),me(28.68,1.8,[26,38,45,50],.3),[28.68,29.27,29.56,29.86,30.1,30.3,30.45].forEach((P,z)=>W(P,.7+z*.06,0,80)),[30.56,31.02,31.36].forEach((P,z)=>me(P,.5,[[26,38,45],[27,39,46],[29,41,48,53]][z],.3)),le(31.36,0,5,.9),Q(33,1.9,[34,41,46],.09,{a:.8,lp0:200,lp1:900}),se(34.8,2.95,[46,53,58,61,65],.21,.9),Q(34.8,2.9,[22,34,41,46,49],.13,{a:1.2,lp0:300,lp1:3e3}),[34.8,35.39,35.98,36.57,36.87,37.16,37.3,37.45,37.6].forEach((P,z)=>W(P,.7+z*.05,0,72)),me(37.7,.9,[22,34,41,46],.32);let xe=.1475;for(let P=0;P<28;P++){let z=38.62+P*xe,Z=P%8;if(z>42.9)break;W(z,[1,.4,.6,.85,.45,.7,.9,.6][Z],Z%2?.3:-.3,[84,130,110,90,130,110,84,140][Z]),G(z,.9);let de=[50,50,53,50,57,50,58,57][Z]+(P>=16?3:0);Q(z,xe*.95,[de,de-12],.13,{a:.01,r:.05,lp0:3e3,lp1:900})}[38.62,39.4,40.15].forEach((P,z)=>me(P,.6,[[38,45,50],[36,43,48],[41,48,53]][z],.24)),se(38.62,2,[62,65,69],.13,.2),me(40.62,.6,[26,38,50,57],.34),me(42.01,1.1,[26,38,45,50,56],.34),Q(43.2,4.4,[26,38,45,50,53,57],.12,{a:2.5,lp0:300,lp1:5200,trem:9}),se(43.4,4.2,[50,57,62,65],.22,2.2);{let P=43.25,z=.59;for(;P<47.5;)W(P,.5+.6*(P-43.2)/4.4,0,78),P+=z,z=Math.max(.075,z*.9)}me(47.64,2.6,[26,38,45,50,57,62],.36),se(47.66,2.92,[50,57,62,65,69,74],.28,.1),Q(47.66,2.92,[26,38,50,57,62,65],.15,{a:.05,r:.03,lp0:1600,lp1:7e3,trem:13});for(let P=48.3,z=0;P<50.55;P+=N/2,z++)W(P,.5+z*.03,z%2?.3:-.3,z%4?110:78);return se(52,3.6,[50,57,62],.1,1.6),Q(54,5.6,[26,38,45],.06,{a:2,lp0:160,lp1:420}),[[55,62],[55,50],[55.75,69],[56.2,70],[56.9,65],[57.6,64],[58.35,57],[58.9,63],[58.9,51]].forEach(([P,z],Z)=>q(P,z,.9,(Z%3-1)*.35)),se(58.8,1.15,[51,57,62],.1,.5),W(59.62,1.2,0,60),i.startRendering()}var Fc=class{constructor(){this.muted=!1,this.src=null}warm(){return this.job??=this.load().then(e=>this.buf=e).catch(e=>(console.warn("sound unavailable",e),null))}async load(){let e=globalThis.ZERO_HOUR_SCORE;if(!e)return Uc();try{return await new OfflineAudioContext(2,44100,44100).decodeAudioData(Uint8Array.from(atob(e),t=>t.charCodeAt(0)).buffer)}catch{return Uc()}}async prepare(){try{this.ctx??=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"playback"}),this.ctx.resume?.(),this.g??=this.ctx.createGain(),this.g.connect(this.ctx.destination)}catch{this.ctx=null}await this.warm()}play(e){if(this.stop(),!this.ctx||!this.buf||this.ctx.state!=="running"){this.ctx?.resume?.();return}let t=this.src=this.ctx.createBufferSource();t.buffer=this.buf,t.connect(this.g),this.t0=this.ctx.currentTime+.03-e,t.start(this.ctx.currentTime+.03,e)}stop(){try{this.src?.stop()}catch{}this.src=null}now(){return!this.src||this.ctx.state!=="running"?null:Math.max(0,this.ctx.currentTime-this.t0-(this.ctx.outputLatency||0))}toggleMute(){return this.muted=!this.muted,this.g&&(this.g.gain.value=this.muted?0:1),this.muted}async wav(e){let t=e?await Uc():await this.warm(),n=t.length,s=new Int16Array(n*2),r=t.getChannelData(0),a=t.getChannelData(1),o=0;for(let c=0;c<n;c++)o=Math.max(o,Math.abs(r[c]),Math.abs(a[c])),s[c*2]=Math.max(-1,Math.min(1,r[c]))*32767,s[c*2+1]=Math.max(-1,Math.min(1,a[c]))*32767;let l=new Uint8Array(s.buffer),h="";for(let c=0;c<l.length;c+=32768)h+=String.fromCharCode(...l.subarray(c,c+32768));return{pcm:btoa(h),rate:t.sampleRate,peak:o}}};var Hs=new URLSearchParams(location.search),Cu=document.getElementById("film"),Vs;try{Vs=new Ql({canvas:Cu,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:Hs.has("capture")})}catch{throw document.getElementById("nogl").hidden=!1,new Error("WebGL2 is not available")}Vs.outputColorSpace=_s;Vs.toneMapping=Yn;var Wi=new Lc(Vs,{samples:4}),Gs=new Fc,hs=new Dc({duration:wi,sound:Gs}),Bc=Hs.get("scale")?+Hs.get("scale"):Math.min(devicePixelRatio||1,1.5),fn=+(Hs.get("t")||0),Pr=!1,Cr=!1,Pu=0;function Lu(){let i=innerWidth,e=innerHeight,t=Math.min(i,e*16/9),n=t*9/16,s=document.getElementById("stage");s.style.width=t+"px",s.style.height=n+"px",s.style.fontSize=t/100+"px";let r=Bc;t*r>2560&&(r=2560/t),Vs.setPixelRatio(1),Vs.setSize(Math.max(2,Math.round(t*r/2)*2),Math.max(2,Math.round(n*r/2)*2),!1),Wi.resize(Cu.width,Cu.height)}var kc=()=>{Wi.update(fn),Wi.render(),hs.time(fn,Pr,Wi.shotName)};Lu();addEventListener("resize",()=>{Lu(),Cr&&kc()});var Au=0;var Oc=16;function R_(i){Oc+=(i-Oc)*.08,Oc>24?++Au>25&&Bc>.5&&(Bc=Math.max(.5,Bc*.86),Au=0,Oc=16,Lu()):Au=0}function Nd(i){requestAnimationFrame(Nd);let e=Math.min(.1,(i-Pu)/1e3);Pu=i,Pr?(fn=Gs.now()??fn+e,fn>=wi&&(fn=wi-.001,zc(),hs.ended()),R_(e*1e3),kc()):Cr||(fn=i/1e3*.35%1+4.6,Wi.update(4.6+Math.sin(i/9e3)*.35+.4),Wi.render())}function Iu(){fn>=wi-.01&&(fn=0),Cr||(Cr=!0,fn=+(Hs.get("t")||0)),Pr=!0,Pu=performance.now(),Gs.play(fn),hs.playing(!0)}function zc(){Pr=!1,Gs.stop(),hs.playing(!1)}function Ru(i){fn=Math.max(0,Math.min(wi-.001,i)),Cr=!0,Pr&&Gs.play(fn),kc()}hs.warm=async()=>{for(let i of[5,10.9,15.2,21.2,28.9,31.4,36,39.5,45.8,48.5,50.7,52.4,57])Wi.update(i),Wi.render(),await new Promise(e=>setTimeout(e))};hs.on({play:Iu,stop:zc,seek:Ru,toggle:()=>Pr?zc():Iu(),step:i=>{zc(),Ru(fn+i)},shot:i=>{let e=Va(fn);Ru(i>0?e.b+.001:fn-e.a>.6?e.a:Va(Math.max(0,e.a-.01)).a)},get:()=>fn});window.__film={DURATION:wi,frame:i=>{Cr=!0,fn=i,kc(),Vs.getContext().finish()},sound:Gs,film:Wi};Hs.has("capture")?document.body.classList.add("capture"):(setTimeout(()=>Gs.warm(),400),hs.intro(()=>Iu()),requestAnimationFrame(Nd),Hs.has("autoplay")&&hs.begin());document.body.dataset.ready="1";})();
