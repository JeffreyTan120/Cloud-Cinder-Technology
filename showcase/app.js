/* three.js, MIT, (c) 2010-2026 three.js authors: licences.txt */
var Oc=0,vl=1,Bc=2;var xr=1,zc=2,Us=3,ai=0,mn=1,sn=2,Ei=0,Fs=1,xl=2,_l=3,yl=4,oi=5;var ts=100,kc=101,Hc=102,Vc=103,Gc=104,Wc=200,xn=201,Xc=202,qc=203,Ml=204,ns=205,Yc=206,Zc=207,$c=208,Jc=209,Kc=210,Qc=211,jc=212,eu=213,tu=214,pa=0,ma=1,ga=2,Ui=3,va=4,xa=5,_a=6,ya=7,Sl=0,nu=1,iu=2,Fn=0,bl=1,Tl=2,El=3,wl=4,Al=5,Rl=6,Cl=7;var Pl=300,wi=301,Vi=302,_r=303,yr=304,Ti=1e3,In=1001,Ma=1002,ft=1003,Ha=1004;var Il=1005;var kt=1006,su=1007;var Yn=1008;var Yt=1009,Ll=1010,Dl=1011,Os=1012,Va=1013,An=1014,Gt=1015,gn=1016,Ga=1017,Wa=1018,is=1020,Nl=35902,Ul=35899,Fl=1021,Ol=1022,Wt=1023,ti=1026,li=1027,Ai=1028,Xa=1029,ci=1030,qa=1031;var Ya=1033,Mr=33776,Sr=33777,br=33778,Tr=33779,Za=35840,$a=35841,Ja=35842,Ka=35843,Qa=36196,ja=37492,eo=37496,to=37488,no=37489,Er=37490,io=37491,so=37808,ro=37809,ao=37810,oo=37811,lo=37812,co=37813,uo=37814,ho=37815,fo=37816,po=37817,mo=37818,go=37819,vo=37820,xo=37821,_o=36492,yo=36494,Mo=36495,So=36283,bo=36284,wr=36285,To=36286;var er=2300,Sa=2301,da=2302,ul=2303,hl=2400,dl=2401,fl=2402;var ru=3200;var Bl=0,au=1,Zn="",En="srgb",Ki="srgb-linear",tr="linear",dt="srgb";var fa=7680;var ou=519,lu=512,cu=513,uu=514,zl=515,hu=516,du=517,kl=518,Hl=519,fu=35044;var At="300 es",Ln=2e3,nr=2001;function Dh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Nh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Nh.Float16Array=Float16Array);function Uh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pu(){let i=ir("canvas");return i.style.display="block",i}var uc={},Rs=null;function Vl(...i){let e="THREE."+i.shift();Rs?Rs("log",e,...i):console.log(e,...i)}function mu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=mu(i);let e="THREE."+i.shift();if(Rs)Rs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=mu(i);let e="THREE."+i.shift();if(Rs)Rs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ei(...i){let e=i.join(" ");e in uc||(uc[e]=!0,ke(...i))}function gu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vu={[pa]:pa,[ga]:_a,[va]:va,[Ui]:xa,[ma]:ma,[_a]:ga,[ya]:ya,[xa]:Ui},ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hc=1234567,Qs=Math.PI/180,Cs=180/Math.PI;function Bs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function Gl(i,e){return(i%e+e)%e}function Fh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Oh(i,e,t){return i!==e?(t-i)/(e-i):0}function js(i,e,t){return(1-t)*i+t*e}function Bh(i,e,t,n){return js(i,e,1-Math.exp(-t*n))}function zh(i,e=1){return e-Math.abs(Gl(i,e*2)-e)}function kh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Vh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Gh(i,e){return i+Math.random()*(e-i)}function Wh(i){return i*(.5-Math.random())}function Xh(i){i!==void 0&&(hc=i);let e=hc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qh(i){return i*Qs}function Yh(i){return i*Cs}function Zh(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function $h(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ar(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Jh(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),d=a((e-n)/2),g=r((n-e)/2),v=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*v,l*g,o*c);break;case"YXY":i.set(l*g,o*h,l*v,o*c);break;case"ZYZ":i.set(l*v,l*g,o*h,o*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function _u(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var zs={DEG2RAD:Qs,RAD2DEG:Cs,generateUUID:Bs,clamp:et,euclideanModulo:Gl,mapLinear:Fh,inverseLerp:Oh,lerp:js,damp:Bh,pingpong:zh,smoothstep:kh,smootherstep:Hh,randInt:Vh,randFloat:Gh,randFloatSpread:Wh,seededRandom:Xh,degToRad:qh,radToDeg:Yh,isPowerOfTwo:Zh,ceilPowerOfTwo:$h,floorPowerOfTwo:Ar,setQuaternionFromProperEuler:Jh,normalize:_u,denormalize:xu},Ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],g=r[a+1],v=r[a+2],M=r[a+3];if(f!==M||l!==d||c!==g||h!==v){let p=l*d+c*g+h*v+f*M;p<0&&(d=-d,g=-g,v=-v,M=-M,p=-p);let m=1-o;if(p<.9995){let E=Math.acos(p),R=Math.sin(E);m=Math.sin(m*E)/R,o=Math.sin(o*E)/R,l=l*m+d*o,c=c*m+g*o,h=h*m+v*o,f=f*m+M*o}else{l=l*m+d*o,c=c*m+g*o,h=h*m+v*o,f=f*m+M*o;let E=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=E,c*=E,h*=E,f*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],g=r[a+2],v=r[a+3];return e[t]=o*v+h*f+l*g-c*d,e[t+1]=l*v+h*d+c*f-o*g,e[t+2]=c*v+h*g+o*d-l*f,e[t+3]=h*v-o*f-l*d-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),g=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*g*v,this._y=c*g*f-d*h*v,this._z=c*h*v+d*g*f,this._w=c*h*f-d*g*v;break;case"YXZ":this._x=d*h*f+c*g*v,this._y=c*g*f-d*h*v,this._z=c*h*v-d*g*f,this._w=c*h*f+d*g*v;break;case"ZXY":this._x=d*h*f-c*g*v,this._y=c*g*f+d*h*v,this._z=c*h*v+d*g*f,this._w=c*h*f-d*g*v;break;case"ZYX":this._x=d*h*f-c*g*v,this._y=c*g*f+d*h*v,this._z=c*h*v-d*g*f,this._w=c*h*f+d*g*v;break;case"YZX":this._x=d*h*f+c*g*v,this._y=c*g*f+d*h*v,this._z=c*h*v-d*g*f,this._w=c*h*f-d*g*v;break;case"XZY":this._x=d*h*f-c*g*v,this._y=c*g*f-d*h*v,this._z=c*h*v+d*g*f,this._w=c*h*f+d*g*v;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>f){let g=2*Math.sqrt(1+n-o-f);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>f){let g=2*Math.sqrt(1+o-n-f);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+f-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Go.copy(this).projectOnVector(e),this.sub(Go)}reflect(e){return this.sub(Go.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Go=new z,dc=new Nn,He=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],g=n[5],v=n[8],M=s[0],p=s[3],m=s[6],E=s[1],R=s[4],y=s[7],w=s[2],T=s[5],u=s[8];return r[0]=a*M+o*E+l*w,r[3]=a*p+o*R+l*T,r[6]=a*m+o*y+l*u,r[1]=c*M+h*E+f*w,r[4]=c*p+h*R+f*T,r[7]=c*m+h*y+f*u,r[2]=d*M+g*E+v*w,r[5]=d*p+g*R+v*T,r[8]=d*m+g*y+v*u,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,d=o*l-h*r,g=c*r-a*l,v=t*f+n*d+s*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/v;return e[0]=f*M,e[1]=(s*c-h*n)*M,e[2]=(o*n-s*a)*M,e[3]=d*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=g*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wo.makeScale(e,t)),this}rotate(e){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wo.makeRotation(-e)),this}translate(e,t){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wo=new He,fc=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pc=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kh(){let i={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zn?tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ki]:{primaries:e,whitePoint:n,transfer:tr,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),i}var nt=Kh();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ps,ba=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ps===void 0&&(ps=ir("canvas")),ps.width=e.width,ps.height=e.height;let s=ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qh=0,Ps=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=Bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xo(s[a].image)):r.push(Xo(s[a]))}else r=Xo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var jh=0,qo=new z,pn=class i extends ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=In,s=In,r=kt,a=Yn,o=Wt,l=Yt,c=i.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=Bs(),this.name="",this.source=new Ps(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qo).x}get height(){return this.source.getSize(qo).y}get depth(){return this.source.getSize(qo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ti:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case Ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ti:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case Ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Pl;pn.DEFAULT_ANISOTROPY=1;var pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],g=l[5],v=l[9],M=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-M)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+M)<.1&&Math.abs(v+p)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,y=(g+1)/2,w=(m+1)/2,T=(h+d)/4,u=(f+M)/4,b=(v+p)/4;return R>y&&R>w?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=T/n,r=u/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=u/r,s=b/r),this.set(n,s,r,t),this}let E=Math.sqrt((p-v)*(p-v)+(f-M)*(f-M)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(p-v)/E,this.y=(f-M)/E,this.z=(d-h)/E,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ps(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Ta{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sr=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ft,this.minFilter=ft,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Is=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ft,this.minFilter=ft,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var st=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,f,d,g,v,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,d,g,v,M,p)}set(e,t,n,s,r,a,o,l,c,h,f,d,g,v,M,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=g,m[7]=v,m[11]=M,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ms.setFromMatrixColumn(e,0).length(),r=1/ms.setFromMatrixColumn(e,1).length(),a=1/ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,g=a*f,v=o*h,M=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=g+v*c,t[5]=d-M*c,t[9]=-o*l,t[2]=M-d*c,t[6]=v+g*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,g=l*f,v=c*h,M=c*f;t[0]=d+M*o,t[4]=v*o-g,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=g*o-v,t[6]=M+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,g=l*f,v=c*h,M=c*f;t[0]=d-M*o,t[4]=-a*f,t[8]=v+g*o,t[1]=g+v*o,t[5]=a*h,t[9]=M-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,g=a*f,v=o*h,M=o*f;t[0]=l*h,t[4]=v*c-g,t[8]=d*c+M,t[1]=l*f,t[5]=M*c+d,t[9]=g*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,g=a*c,v=o*l,M=o*c;t[0]=l*h,t[4]=M-d*f,t[8]=v*f+g,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=g*f+v,t[10]=d-M*f}else if(e.order==="XZY"){let d=a*l,g=a*c,v=o*l,M=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+M,t[5]=a*h,t[9]=g*f-v,t[2]=v*f-g,t[6]=o*h,t[10]=M*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ed,e,td)}lookAt(e,t,n){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ii.crossVectors(n,bn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ii.crossVectors(n,bn)),Ii.normalize(),zr.crossVectors(bn,Ii),s[0]=Ii.x,s[4]=zr.x,s[8]=bn.x,s[1]=Ii.y,s[5]=zr.y,s[9]=bn.y,s[2]=Ii.z,s[6]=zr.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],g=n[13],v=n[2],M=n[6],p=n[10],m=n[14],E=n[3],R=n[7],y=n[11],w=n[15],T=s[0],u=s[4],b=s[8],D=s[12],C=s[1],N=s[5],V=s[9],I=s[13],k=s[2],G=s[6],Z=s[10],H=s[14],j=s[3],Y=s[7],ee=s[11],se=s[15];return r[0]=a*T+o*C+l*k+c*j,r[4]=a*u+o*N+l*G+c*Y,r[8]=a*b+o*V+l*Z+c*ee,r[12]=a*D+o*I+l*H+c*se,r[1]=h*T+f*C+d*k+g*j,r[5]=h*u+f*N+d*G+g*Y,r[9]=h*b+f*V+d*Z+g*ee,r[13]=h*D+f*I+d*H+g*se,r[2]=v*T+M*C+p*k+m*j,r[6]=v*u+M*N+p*G+m*Y,r[10]=v*b+M*V+p*Z+m*ee,r[14]=v*D+M*I+p*H+m*se,r[3]=E*T+R*C+y*k+w*j,r[7]=E*u+R*N+y*G+w*Y,r[11]=E*b+R*V+y*Z+w*ee,r[15]=E*D+R*I+y*H+w*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],g=e[14],v=e[3],M=e[7],p=e[11],m=e[15],E=l*g-c*d,R=o*g-c*f,y=o*d-l*f,w=a*g-c*h,T=a*d-l*h,u=a*f-o*h;return t*(M*E-p*R+m*y)-n*(v*E-p*w+m*T)+s*(v*R-M*w+m*u)-r*(v*y-M*T+p*u)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],g=e[11],v=e[12],M=e[13],p=e[14],m=e[15],E=t*o-n*a,R=t*l-s*a,y=t*c-r*a,w=n*l-s*o,T=n*c-r*o,u=s*c-r*l,b=h*M-f*v,D=h*p-d*v,C=h*m-g*v,N=f*p-d*M,V=f*m-g*M,I=d*m-g*p,k=E*I-R*V+y*N+w*C-T*D+u*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/k;return e[0]=(o*I-l*V+c*N)*G,e[1]=(s*V-n*I-r*N)*G,e[2]=(M*u-p*T+m*w)*G,e[3]=(d*T-f*u-g*w)*G,e[4]=(l*C-a*I-c*D)*G,e[5]=(t*I-s*C+r*D)*G,e[6]=(p*y-v*u-m*R)*G,e[7]=(h*u-d*y+g*R)*G,e[8]=(a*V-o*C+c*b)*G,e[9]=(n*C-t*V-r*b)*G,e[10]=(v*T-M*y+m*E)*G,e[11]=(f*y-h*T-g*E)*G,e[12]=(o*D-a*N-l*b)*G,e[13]=(t*N-n*D+s*b)*G,e[14]=(M*R-v*w-p*E)*G,e[15]=(h*w-f*R+d*E)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,d=r*c,g=r*h,v=r*f,M=a*h,p=a*f,m=o*f,E=l*c,R=l*h,y=l*f,w=n.x,T=n.y,u=n.z;return s[0]=(1-(M+m))*w,s[1]=(g+y)*w,s[2]=(v-R)*w,s[3]=0,s[4]=(g-y)*T,s[5]=(1-(d+m))*T,s[6]=(p+E)*T,s[7]=0,s[8]=(v+R)*u,s[9]=(p-E)*u,s[10]=(1-(d+M))*u,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ms.set(s[0],s[1],s[2]).length(),o=ms.set(s[4],s[5],s[6]).length(),l=ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zn.copy(this);let c=1/a,h=1/o,f=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=f,zn.elements[9]*=f,zn.elements[10]*=f,t.setFromRotationMatrix(zn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Ln,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),g=(n+s)/(n-s),v,M;if(l)v=r/(a-r),M=a*r/(a-r);else if(o===Ln)v=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===nr)v=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Ln,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),g=-(n+s)/(n-s),v,M;if(l)v=1/(a-r),M=a/(a-r);else if(o===Ln)v=-2/(a-r),M=-(a+r)/(a-r);else if(o===nr)v=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ms=new z,zn=new st,ed=new z(0,0,0),td=new z(1,1,1),Ii=new z,zr=new z,bn=new z,mc=new st,gc=new Nn,ii=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gc.setFromEuler(this),this.setFromQuaternion(gc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},nd=0,vc=new z,gs=new Nn,vi=new st,kr=new z,Zs=new z,id=new z,sd=new Nn,xc=new z(1,0,0),_c=new z(0,1,0),yc=new z(0,0,1),Mc={type:"added"},rd={type:"removed"},vs={type:"childadded",child:null},Yo={type:"childremoved",child:null},Zo=!0,$o=!0,Wn=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new ii,n=new Nn,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new He}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=Zo,this.matrixWorldAutoUpdate=$o,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis(xc,e)}rotateY(e){return this.rotateOnAxis(_c,e)}rotateZ(e){return this.rotateOnAxis(yc,e)}translateOnAxis(e,t){return vc.copy(e).applyQuaternion(this.quaternion),this.position.add(vc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xc,e)}translateY(e){return this.translateOnAxis(_c,e)}translateZ(e){return this.translateOnAxis(yc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?kr.copy(e):kr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Zs,kr,this.up):vi.lookAt(kr,Zs,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(vi),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mc),vs.child=e,this.dispatchEvent(vs),vs.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rd),Yo.child=e,this.dispatchEvent(Yo),Yo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mc),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,e,id),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,sd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),g=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$o}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$o=e}};Wn.DEFAULT_UP=new z(0,1,0);var Si=class extends Wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ad={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let p=t.getJointPose(M,n),m=this._getHandJoint(c,M);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),g=.02,v=.005;c.inputState.pinching&&d>g+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=g-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ad)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},qi={h:0,s:0,l:0};function Jo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var at=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=Gl(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Jo(a,r,e+1/3),this.g=Jo(a,r,e),this.b=Jo(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=En){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){let n=yu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return nt.workingToColorSpace(un.copy(this),e),Math.round(et(un.r*255,0,255))*65536+Math.round(et(un.g*255,0,255))*256+Math.round(et(un.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(un.copy(this),t);let n=un.r,s=un.g,r=un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=En){nt.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==En?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(qi),kn.s===0&&(kn.h=qi.h),qi.s===0&&(qi.h=kn.h);let n=js(kn.h,qi.h,t),s=js(kn.s,qi.s,t),r=js(kn.l,qi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new at;at.NAMES=yu;var Xn=class extends Wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new z,xi=new z,Ko=new z,_i=new z,xs=new z,_s=new z,Sc=new z,Qo=new z,jo=new z,el=new z,tl=new pt,nl=new pt,il=new pt,ar=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),xi.subVectors(n,t),Ko.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(xi),l=Hn.dot(Ko),c=xi.dot(xi),h=xi.dot(Ko),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,g=(c*l-o*h)*d,v=(a*h-o*l)*d;return r.set(1-g-v,v,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(a,_i.y),l.addScaledVector(o,_i.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return tl.setScalar(0),nl.setScalar(0),il.setScalar(0),tl.fromBufferAttribute(e,t),nl.fromBufferAttribute(e,n),il.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(tl,r.x),a.addScaledVector(nl,r.y),a.addScaledVector(il,r.z),a}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),xi.subVectors(e,t),Hn.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Hn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;xs.subVectors(s,n),_s.subVectors(r,n),Qo.subVectors(e,n);let l=xs.dot(Qo),c=_s.dot(Qo);if(l<=0&&c<=0)return t.copy(n);jo.subVectors(e,s);let h=xs.dot(jo),f=_s.dot(jo);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(xs,a);el.subVectors(e,r);let g=xs.dot(el),v=_s.dot(el);if(v>=0&&g<=v)return t.copy(r);let M=g*c-l*v;if(M<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(_s,o);let p=h*v-g*f;if(p<=0&&f-h>=0&&g-v>=0)return Sc.subVectors(r,s),o=(f-h)/(f-h+(g-v)),t.copy(s).addScaledVector(Sc,o);let m=1/(p+M+d);return a=M*m,o=d*m,t.copy(n).addScaledVector(xs,a).addScaledVector(_s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fi=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hr.copy(n.boundingBox)),Hr.applyMatrix4(e.matrixWorld),this.union(Hr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter($s),Vr.subVectors(this.max,$s),ys.subVectors(e.a,$s),Ms.subVectors(e.b,$s),Ss.subVectors(e.c,$s),!sl(od,ys,Ms,Ss,Vr)))return!1;Li.subVectors(Ms,ys),Di.subVectors(Ss,Ms),Yi.subVectors(ys,Ss);let t=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-Yi.z,Yi.y,Li.z,0,-Li.x,Di.z,0,-Di.x,Yi.z,0,-Yi.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-Yi.y,Yi.x,0];return sl(t,ys,Ms,Ss,Vr)?(Gr.crossVectors(Li,Di),t=[Gr.x,Gr.y,Gr.z],sl(t,ys,Ms,Ss,Vr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yi=[new z,new z,new z,new z,new z,new z,new z,new z],Vn=new z,Hr=new Fi,ys=new z,Ms=new z,Ss=new z,Li=new z,Di=new z,Yi=new z,$s=new z,Vr=new z,Gr=new z,Zi=new z,od=[1,0,0,0,1,0,0,0,1];function sl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zi.fromArray(i,r);let o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=e.dot(Zi),c=t.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Vt=new z,Wr=new Ye,ld=0,Pt=class extends ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ld++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fu,this.updateRanges=[],this.gpuType=Gt,this.version=0,this._normalizationScale=e!==void 0?Wl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wr.fromBufferAttribute(this,t),Wr.applyMatrix3(e),this.setXY(t,Wr.x,Wr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_u(e,this.array)}};var or=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lr=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Dn=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},cd=new Fi,Js=new z,rl=new z,Qi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):cd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Js.subVectors(e,this.center);let t=Js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Js.copy(e.center).add(rl)),this.expandByPoint(Js.copy(e.center).sub(rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ud=0,Pn=new st,al=new Wn,bs=new z,Tn=new Fi,Ks=new Fi,Qn=new z,Xr=new z,qr=new z,It=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dh(e)?lr:or)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return al.lookAt(e),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Dn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xr.addVectors(this.boundingBox.min,Tn.min),qr.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Xr),this.boundingBox.expandByPoint(qr)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Xr.addVectors(Tn.min,Ks.min),qr.addVectors(Tn.max,Ks.max),Tn.expandByPoint(Xr),Tn.expandByPoint(qr)):(Tn.expandByPoint(Ks.min),Tn.expandByPoint(Ks.max))}Tn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Qn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qn.fromBufferAttribute(o,c),l&&(bs.fromBufferAttribute(e,c),Qn.add(bs)),s=Math.max(s,n.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new z,l[D]=new z;let h=new z,f=new z,d=new z,g=new Ye,v=new Ye,M=new Ye,p=new z,m=new z;function E(D,C,N){c[D]=c[C]=c[N]=1,h.fromBufferAttribute(n,D),f.fromBufferAttribute(n,C),d.fromBufferAttribute(n,N),g.fromBufferAttribute(r,D),v.fromBufferAttribute(r,C),M.fromBufferAttribute(r,N),f.sub(h),d.sub(h),v.sub(g),M.sub(g);let V=1/(v.x*M.y-M.x*v.y);isFinite(V)&&(p.copy(f).multiplyScalar(M.y).addScaledVector(d,-v.y).multiplyScalar(V),m.copy(d).multiplyScalar(v.x).addScaledVector(f,-M.x).multiplyScalar(V),o[D].add(p),o[C].add(p),o[N].add(p),l[D].add(m),l[C].add(m),l[N].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let D=0,C=R.length;D<C;++D){let N=R[D],V=N.start,I=N.count;for(let k=V,G=Math.min(e.count,V+I);k<G;k+=3)E(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let y=new z,w=new z,T=new z,u=new z;function b(D){T.fromBufferAttribute(s,D),u.copy(T);let C=o[D];y.copy(C),y.sub(T.multiplyScalar(T.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(u.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(u,y).normalize()),w.crossVectors(u,C);let V=w.dot(l[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,V)}for(let D=0,C=n.count;D<C;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,f=new z;if(e)for(let d=0,g=e.count;d<g;d+=3){let v=e.getX(d+0),M=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,g=t.count;d<g;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qn.fromBufferAttribute(e,t),Qn.normalize(),e.setXYZ(t,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),g=0,v=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?g=l[M]*o.data.stride+o.offset:g=l[M]*h;for(let m=0;m<h;m++)d[v++]=c[g++]}return new Pt(d,h,f)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],g=e(d,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let g=c[f];h.push(g.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,g=f.length;d<g;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ol=new z,hd=new z,dd=new He,Gn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ol.subVectors(n,t).cross(hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ol),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||dd.getNormalMatrix(e),s=this.coplanarPoint(ol).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fd=0,Oi=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=Fs,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ml,this.blendDst=ns,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=Ui,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new at().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Gn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Mi=new z,ll=new z,Yr=new z,Zr=new z,cr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ll.copy(e).add(t).multiplyScalar(.5),Yr.copy(t).sub(e).normalize(),Zr.copy(this.origin).sub(ll);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Yr),o=Zr.dot(this.direction),l=-Zr.dot(Yr),c=Zr.lengthSq(),h=Math.abs(1-a*a),f,d,g,v;if(h>0)if(f=a*l-o,d=a*o-l,v=r*h,f>=0)if(d>=-v)if(d<=v){let M=1/h;f*=M,d*=M,g=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*l)+c;else d<=-v?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),g=-f*f+d*(d+2*l)+c):d<=v?(f=0,d=Math.min(Math.max(-r,-l),r),g=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),g=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ll).addScaledVector(Yr,d),g}intersectSphere(e,t){if(e.radius<0)return null;Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,d=e.y-a.y,g=e.z-a.z,v=t.x-a.x,M=t.y-a.y,p=t.z-a.z,m=n.x-a.x,E=n.y-a.y,R=n.z-a.z,y=Math.abs(l),w=Math.abs(c),T=Math.abs(h),u,b,D,C,N,V,I,k,G,Z,H,j;if(y>=w&&y>=T?(D=l,V=f,G=v,j=m,l>=0?(u=c,b=h,C=d,N=g,I=M,k=p,Z=E,H=R):(u=h,b=c,C=g,N=d,I=p,k=M,Z=R,H=E)):w>=T?(D=c,V=d,G=M,j=E,c>=0?(u=h,b=l,C=g,N=f,I=p,k=v,Z=R,H=m):(u=l,b=h,C=f,N=g,I=v,k=p,Z=m,H=R)):(D=h,V=g,G=p,j=R,h>=0?(u=l,b=c,C=f,N=d,I=v,k=M,Z=m,H=E):(u=c,b=l,C=d,N=f,I=M,k=v,Z=E,H=m)),D===0)return null;let Y=u/D,ee=b/D,se=1/D,Ee=C-Y*V,Ve=N-ee*V,Q=I-Y*G,ye=k-ee*G,we=Z-Y*j,Ce=H-ee*j,Me=we*ye-Ce*Q,Ge=Ee*Ce-Ve*we,it=Q*Ve-ye*Ee;if(s){if(Me<0||Ge<0||it<0)return null}else if((Me<0||Ge<0||it<0)&&(Me>0||Ge>0||it>0))return null;let Ue=Me+Ge+it;if(Ue===0)return null;let ct=se*(Me*V+Ge*G+it*j);return(Ue>0?ct<0:ct>0)?null:this.at(ct/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ea=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bc=new st,$i=new cr,$r=new Qi,Tc=new z,Jr=new z,Kr=new z,Qr=new z,Ec=new z,wc=new z,Ac=new z,jr=new Ye,ea=new Ye,ta=new Ye,cl=new pt,na=new pt,Rc=new z,ia=new z,Ht=class extends Wn{constructor(e=new It,t=new Ea){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){na.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(cl.fromBufferAttribute(a[c],t),o?na.addScaledVector(cl,f):na.addScaledVector(cl.sub(n),f))}n.add(na)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),$i.copy(e.ray).recast(e.near),!($r.containsPoint($i.origin)===!1&&($i.intersectSphere($r,Tc)===null||$i.origin.distanceToSquared(Tc)>(e.far-e.near)**2))&&(bc.copy(r).invert(),$i.copy(e.ray).applyMatrix4(bc),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,M=d.length;v<M;v++){let p=d[v],m=a[p.materialIndex],E=Math.max(p.start,g.start),R=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let y=E,w=R;y<w;y+=3){let T=o.getX(y),u=o.getX(y+1),b=o.getX(y+2);s=sa(this,m,e,n,c,h,f,T,u,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,g.start),M=Math.min(o.count,g.start+g.count);for(let p=v,m=M;p<m;p+=3){let E=o.getX(p),R=o.getX(p+1),y=o.getX(p+2);s=sa(this,a,e,n,c,h,f,E,R,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,M=d.length;v<M;v++){let p=d[v],m=a[p.materialIndex],E=Math.max(p.start,g.start),R=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let y=E,w=R;y<w;y+=3){let T=y,u=y+1,b=y+2;s=sa(this,m,e,n,c,h,f,T,u,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,g.start),M=Math.min(l.count,g.start+g.count);for(let p=v,m=M;p<m;p+=3){let E=p,R=p+1,y=p+2;s=sa(this,a,e,n,c,h,f,E,R,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function pd(i,e,t,n,s,r,a,o){let l;if(e.side===mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ai,o),l===null)return null;ia.copy(o),ia.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ia);return c<t.near||c>t.far?null:{distance:c,point:ia.clone(),object:i}}function sa(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Jr),i.getVertexAttribute("position",l,Kr),i.getVertexAttribute("position",c,Qr);let h=pd(i,e,t,n,Jr,Kr,Qr,Rc);if(h){let f=new z;ar.getBarycoord(Rc,Jr,Kr,Qr,f),s&&(i.getVertexAttribute("uv",o,jr),i.getVertexAttribute("uv",l,ea),i.getVertexAttribute("uv",c,ta),h.uv=new Ye().addScaledVector(jr,f.x).addScaledVector(ea,f.y).addScaledVector(ta,f.z)),r&&(i.getVertexAttribute("uv1",o,jr),i.getVertexAttribute("uv1",l,ea),i.getVertexAttribute("uv1",c,ta),h.uv1=new Ye().addScaledVector(jr,f.x).addScaledVector(ea,f.y).addScaledVector(ta,f.z)),a&&(i.getVertexAttribute("normal",o,Ec),i.getVertexAttribute("normal",l,wc),i.getVertexAttribute("normal",c,Ac),h.normal=new z().addScaledVector(Ec,f.x).addScaledVector(wc,f.y).addScaledVector(Ac,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new z,materialIndex:0};ar.getNormal(Jr,Kr,Qr,d.normal),h.face=d,h.barycoord=f}return h}var Un=class extends pn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=ft,h=ft,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ds=class extends Pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Ji=new Qi,md=new Ye(.5,.5),ra=new z,ji=class{constructor(e=new Gn,t=new Gn,n=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],g=r[7],v=r[8],M=r[9],p=r[10],m=r[11],E=r[12],R=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,g-h,m-v,w-E).normalize(),s[1].setComponents(c+a,g+h,m+v,w+E).normalize(),s[2].setComponents(c+o,g+f,m+M,w+R).normalize(),s[3].setComponents(c-o,g-f,m-M,w-R).normalize(),n)s[4].setComponents(l,d,p,y).normalize(),s[5].setComponents(c-l,g-d,m-p,w-y).normalize();else if(s[4].setComponents(c-l,g-d,m-p,w-y).normalize(),t===Ln)s[5].setComponents(c+l,g+d,m+p,w+y).normalize();else if(t===nr)s[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);let t=md.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ra.x=s.normal.x>0?e.max.x:e.min.x,ra.y=s.normal.y>0?e.max.y:e.min.y,ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cc=new st,wa=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Cc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ji),n[s].setFromProjectionMatrix(Cc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ji),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Aa=class extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pc=new st,pl=new cr,aa=new Qi,oa=new z,si=class extends Wn{constructor(e=new It,t=new Aa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,e.ray.intersectsSphere(aa)===!1)return;Pc.copy(s).invert(),pl.copy(e.ray).applyMatrix4(Pc);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let v=d,M=g;v<M;v++){let p=c.getX(v);oa.fromBufferAttribute(f,p),Ic(oa,p,l,s,e,t,this)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,M=g;v<M;v++)oa.fromBufferAttribute(f,v),Ic(oa,v,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ic(i,e,t,n,s,r,a){let o=pl.distanceSqToPoint(i);if(o<t){let l=new z;pl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ur=class extends pn{constructor(e=[],t=wi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hr=class extends pn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qn=class extends pn{constructor(e,t,n=An,s,r,a,o=ft,l=ft,c,h=ti,f=1){if(h!==ti&&h!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ps(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},dr=class extends qn{constructor(e,t=An,n=wi,s,r,a=ft,o=ft,l,c=ti){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fr=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bi=class i extends It{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,g=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Dn(c,3)),this.setAttribute("normal",new Dn(h,3)),this.setAttribute("uv",new Dn(f,2));function v(M,p,m,E,R,y,w,T,u,b,D){let C=y/u,N=w/b,V=y/2,I=w/2,k=T/2,G=u+1,Z=b+1,H=0,j=0,Y=new z;for(let ee=0;ee<Z;ee++){let se=ee*N-I;for(let Ee=0;Ee<G;Ee++){let Ve=Ee*C-V;Y[M]=Ve*E,Y[p]=se*R,Y[m]=k,c.push(Y.x,Y.y,Y.z),Y[M]=0,Y[p]=0,Y[m]=T>0?1:-1,h.push(Y.x,Y.y,Y.z),f.push(Ee/u),f.push(1-ee/b),H+=1}}for(let ee=0;ee<b;ee++)for(let se=0;se<u;se++){let Ee=d+se+G*ee,Ve=d+se+G*(ee+1),Q=d+(se+1)+G*(ee+1),ye=d+(se+1)+G*ee;l.push(Ee,Ve,ye),l.push(Ve,Q,ye),j+=6}o.addGroup(g,j,D),g+=j,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var pr=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,d=t/l,g=[],v=[],M=[],p=[];for(let m=0;m<h;m++){let E=m*d-a;for(let R=0;R<c;R++){let y=R*f-r;v.push(y,-E,0),M.push(0,0,1),p.push(R/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<o;E++){let R=E+c*m,y=E+c*(m+1),w=E+1+c*(m+1),T=E+1+c*m;g.push(R,y,T),g.push(y,w,T)}this.setIndex(g),this.setAttribute("position",new Dn(v,3)),this.setAttribute("normal",new Dn(M,3)),this.setAttribute("uv",new Dn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function ss(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Lc(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Lc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=ss(i[t]);for(let s in n)e[s]=n[s]}return e}function Lc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Mu={clone:ss,merge:hn},vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vd,this.fragmentShader=xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=gd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new at().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new He().fromArray(s.value);break;case"m4":this.uniforms[n].value=new st().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wt=class extends ri{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ra=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ca=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ts(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function la(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pa=class extends zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hl,endingEnd:hl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dl:r=e,o=2*t-n;break;case fl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dl:a=e,l=2*n-t;break;case fl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,g=this._weightNext,v=(n-t)/(s-t),M=v*v,p=M*v,m=-d*p+2*d*M-d*v,E=(1+d)*p+(-1.5-2*d)*M+(-.5+d)*v+1,R=(-1-g)*p+(1.5+g)*M+.5*v,y=g*p-g*M;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+E*a[c+w]+R*a[l+w]+y*a[f+w];return r}},Ia=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},La=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Da=class extends zi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let v=(n-t)/(s-t),M=1-v;for(let p=0;p!==o;++p)r[p]=a[c+p]*M+a[l+p]*v;return r}let d=o*2,g=e-1;for(let v=0;v!==o;++v){let M=a[c+v],p=a[l+v],m=g*d+v*2,E=f[m],R=f[m+1],y=e*d+v*2,w=h[y],T=h[y+1],u=yd(n,t,E,w,s);r[v]=Su(u,M,R,T,p)}return r}};function Su(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function _d(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function yd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Su(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=_d(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ts(t,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ts(e.times,Array),values:Ts(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),la(e.settings)&&(n.settings={inTangents:Ts(e.settings.inTangents,Array),outTangents:Ts(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Da(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case er:t=this.InterpolantFactoryMethodDiscrete;break;case Sa:t=this.InterpolantFactoryMethodLinear;break;case da:t=this.InterpolantFactoryMethodSmooth;break;case ul:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return da;case this.InterpolantFactoryMethodBezier:return ul}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;la(this.settings)&&(Dc(this.settings.inTangents,e),Dc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;la(this.settings)&&(Nc(this.settings.inTangents,e),Nc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Uh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===da,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,d=f-n,g=f+n;for(let v=0;v!==n;++v){let M=t[f+v];if(M!==t[d+v]||M!==t[g+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let g=0;g!==n;++g)t[d+g]=t[f+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,la(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Dc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Nc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Sa;var ki=class extends wn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=er;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Na.prototype.ValueTypeName="color";var Ua=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="number";var Fa=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},mr=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}};mr.prototype.ValueTypeName="quaternion";mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends wn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=er;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Oa.prototype.ValueTypeName="vector";var Ba=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let g=c[f],v=c[f+1];if(g.global&&(g.lastIndex=0),g.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bu=new Ba,za=class{constructor(e){this.manager=e!==void 0?e:bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};za.DEFAULT_MATERIAL_NAME="__DEFAULT";var ca=new z,ua=new Nn,jn=new z,gr=class extends Wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ca,ua,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ua,jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ca,ua,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ua,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ni=new z,Uc=new Ye,Fc=new Ye,fn=class extends gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,Uc,Fc),t.subVectors(Fc,Uc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var es=class extends gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var vr=class extends It{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Es=-90,ws=1,Ns=class extends Wn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Es,ws,e,t);s.layers=this.layers,this.add(s);let r=new fn(Es,ws,e,t);r.layers=this.layers,this.add(r);let a=new fn(Es,ws,e,t);a.layers=this.layers,this.add(a);let o=new fn(Es,ws,e,t);o.layers=this.layers,this.add(o);let l=new fn(Es,ws,e,t);l.layers=this.layers,this.add(l);let c=new fn(Es,ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,g),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},ka=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ql="\\[\\]\\.:\\/",Md=new RegExp("["+ql+"]","g"),Yl="[^"+ql+"]",Sd="[^"+ql.replace("\\.","")+"]",bd=/((?:WC+[\/:])*)/.source.replace("WC",Yl),Td=/(WCOD+)?/.source.replace("WCOD",Sd),Ed=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yl),wd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yl),Ad=new RegExp("^"+bd+Td+Ed+wd+"$"),Rd=["material","materials","bones","map"],ha=["__proto__","constructor","prototype"],ml=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Md,"")}static parseTrackName(e){let t=Ad.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(ha.includes(n)||ha.includes(t.objectIndex)||ha.includes(s)||ha.includes(r)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=ml;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ag=new Float32Array(1);var gl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Zl(i,e,t,n){let s=Cd(n);switch(t){case Fl:return i*e;case Ai:return i*e/s.components*s.byteLength;case Xa:return i*e/s.components*s.byteLength;case ci:return i*e*2/s.components*s.byteLength;case qa:return i*e*2/s.components*s.byteLength;case Ol:return i*e*3/s.components*s.byteLength;case Wt:return i*e*4/s.components*s.byteLength;case Ya:return i*e*4/s.components*s.byteLength;case Mr:case Sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case br:case Tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $a:case Ka:return Math.max(i,16)*Math.max(e,8)/4;case Za:case Ja:return Math.max(i,8)*Math.max(e,8)/2;case Qa:case ja:case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case eo:case Er:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ro:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ao:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case oo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case co:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ho:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case mo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case go:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _o:case yo:case Mo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case So:case bo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wr:case To:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cd(i){switch(i){case Yt:case Ll:return{byteLength:1,components:1};case Os:case Dl:case gn:return{byteLength:2,components:1};case Ga:case Wa:return{byteLength:2,components:4};case An:case Va:case Gt:return{byteLength:4,components:1};case Nl:case Ul:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Xu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ld(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,d=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,f),l.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=i.HALF_FLOAT;else if(h instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let g=0;for(let v=1;v<d.length;v++){let M=d[g],p=d[v];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++g,d[g]=p)}d.length=g+1;for(let v=0,M=d.length;v<M;v++){let p=d[v];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nd=`#ifdef USE_ALPHAHASH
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
#endif`,Ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Od=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zd=`#ifdef USE_AOMAP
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
#endif`,kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hd=`#ifdef USE_BATCHING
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
#endif`,Vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qd=`#ifdef USE_IRIDESCENCE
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
#endif`,Yd=`#ifdef USE_BUMPMAP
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nf=`#define PI 3.141592653589793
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
} // validated`,sf=`vec3 transformedNormal = objectNormal;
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
#endif`,rf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,of=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cf="gl_FragColor = linearToOutputTexel( gl_FragColor );",uf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ff=`#ifdef USE_ENVMAP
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
#endif`,pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_f=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yf=`#ifdef USE_GRADIENTMAP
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
}`,Mf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ef=`#ifdef USE_ANISOTROPY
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
#endif`,wf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pf=`PhysicalMaterial material;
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
#endif`,If=`uniform sampler2D dfgLUT;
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
}`,Lf=`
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
#endif`,Df=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ff=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Of=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gf=`#if defined( USE_POINTS_UV )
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
#endif`,Wf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$f=`#ifdef USE_MORPHTARGETS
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
#endif`,Jf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,np=`#ifdef USE_NORMALMAP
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
#endif`,ip=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xp=`float getShadowMask() {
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
}`,_p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,Mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sp=`#ifdef USE_SKINNING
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
#endif`,bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ap=`#ifdef USE_TRANSMISSION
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
#endif`,Rp=`#ifdef USE_TRANSMISSION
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Np=`uniform sampler2D t2D;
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`uniform float backgroundBlurriness;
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`#include <common>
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
}`,kp=`#if DEPTH_PACKING == 3200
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
}`,Hp=`#define DISTANCE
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
}`,Vp=`#define DISTANCE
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`uniform float scale;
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
}`,qp=`uniform vec3 diffuse;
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
}`,Yp=`#include <common>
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
}`,Zp=`uniform vec3 diffuse;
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
}`,$p=`#define LAMBERT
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
}`,Jp=`#define LAMBERT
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
}`,Kp=`#define MATCAP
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
}`,Qp=`#define MATCAP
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
}`,jp=`#define NORMAL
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
}`,em=`#define NORMAL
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
}`,tm=`#define PHONG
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
}`,nm=`#define PHONG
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
}`,im=`#define STANDARD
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
}`,sm=`#define STANDARD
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
}`,rm=`#define TOON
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
}`,am=`#define TOON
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
}`,om=`uniform float size;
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#include <common>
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
}`,um=`uniform vec3 color;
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
}`,hm=`uniform float rotation;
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
}`,dm=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Dd,alphahash_pars_fragment:Nd,alphamap_fragment:Ud,alphamap_pars_fragment:Fd,alphatest_fragment:Od,alphatest_pars_fragment:Bd,aomap_fragment:zd,aomap_pars_fragment:kd,batching_pars_vertex:Hd,batching_vertex:Vd,begin_vertex:Gd,beginnormal_vertex:Wd,bsdfs:Xd,iridescence_fragment:qd,bumpmap_pars_fragment:Yd,clipping_planes_fragment:Zd,clipping_planes_pars_fragment:$d,clipping_planes_pars_vertex:Jd,clipping_planes_vertex:Kd,color_fragment:Qd,color_pars_fragment:jd,color_pars_vertex:ef,color_vertex:tf,common:nf,defaultnormal_vertex:sf,displacementmap_pars_vertex:rf,displacementmap_vertex:af,emissivemap_fragment:of,emissivemap_pars_fragment:lf,colorspace_fragment:cf,colorspace_pars_fragment:uf,envmap_fragment:hf,envmap_common_pars_fragment:df,envmap_pars_fragment:ff,envmap_pars_vertex:pf,envmap_physical_pars_fragment:Ef,envmap_vertex:mf,fog_vertex:gf,fog_pars_vertex:vf,fog_fragment:xf,fog_pars_fragment:_f,gradientmap_pars_fragment:yf,lightmap_pars_fragment:Mf,lights_lambert_fragment:Sf,lights_lambert_pars_fragment:bf,lights_pars_begin:Tf,lights_toon_fragment:wf,lights_toon_pars_fragment:Af,lights_phong_fragment:Rf,lights_phong_pars_fragment:Cf,lights_physical_fragment:Pf,lights_physical_pars_fragment:If,lights_fragment_begin:Lf,lights_fragment_maps:Df,lights_fragment_end:Nf,lightprobes_pars_fragment:Uf,logdepthbuf_fragment:Ff,logdepthbuf_pars_fragment:Of,logdepthbuf_pars_vertex:Bf,logdepthbuf_vertex:zf,map_fragment:kf,map_pars_fragment:Hf,map_particle_fragment:Vf,map_particle_pars_fragment:Gf,metalnessmap_fragment:Wf,metalnessmap_pars_fragment:Xf,morphinstance_vertex:qf,morphcolor_vertex:Yf,morphnormal_vertex:Zf,morphtarget_pars_vertex:$f,morphtarget_vertex:Jf,normal_fragment_begin:Kf,normal_fragment_maps:Qf,normal_pars_fragment:jf,normal_pars_vertex:ep,normal_vertex:tp,normalmap_pars_fragment:np,clearcoat_normal_fragment_begin:ip,clearcoat_normal_fragment_maps:sp,clearcoat_pars_fragment:rp,iridescence_pars_fragment:ap,opaque_fragment:op,packing:lp,premultiplied_alpha_fragment:cp,project_vertex:up,dithering_fragment:hp,dithering_pars_fragment:dp,roughnessmap_fragment:fp,roughnessmap_pars_fragment:pp,shadowmap_pars_fragment:mp,shadowmap_pars_vertex:gp,shadowmap_vertex:vp,shadowmask_pars_fragment:xp,skinbase_vertex:_p,skinning_pars_vertex:yp,skinning_vertex:Mp,skinnormal_vertex:Sp,specularmap_fragment:bp,specularmap_pars_fragment:Tp,tonemapping_fragment:Ep,tonemapping_pars_fragment:wp,transmission_fragment:Ap,transmission_pars_fragment:Rp,uv_pars_fragment:Cp,uv_pars_vertex:Pp,uv_vertex:Ip,worldpos_vertex:Lp,background_vert:Dp,background_frag:Np,backgroundCube_vert:Up,backgroundCube_frag:Fp,cube_vert:Op,cube_frag:Bp,depth_vert:zp,depth_frag:kp,distance_vert:Hp,distance_frag:Vp,equirect_vert:Gp,equirect_frag:Wp,linedashed_vert:Xp,linedashed_frag:qp,meshbasic_vert:Yp,meshbasic_frag:Zp,meshlambert_vert:$p,meshlambert_frag:Jp,meshmatcap_vert:Kp,meshmatcap_frag:Qp,meshnormal_vert:jp,meshnormal_frag:em,meshphong_vert:tm,meshphong_frag:nm,meshphysical_vert:im,meshphysical_frag:sm,meshtoon_vert:rm,meshtoon_frag:am,points_vert:om,points_frag:lm,shadow_vert:cm,shadow_frag:um,sprite_vert:hm,sprite_frag:dm},Pr=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ur(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bi(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Ei});r.uniforms.tEquirect.value=t;let a=new Ht(s,r),o=t.minFilter;return t.minFilter===Yn&&(t.minFilter=kt),new Ns(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ao=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ns(1,10,null),this._boxMesh=new Ht(new Bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===wi||e.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ro(i,e,t){return new Pr(i,{minFilter:Yn,generateMipmaps:e,type:gn,colorSpace:Ki,depthBuffer:t})}function Hs(i,e,t){return new ri({name:i,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:mn,blending:Ei,depthTest:!1,depthWrite:!1})}function Tu(i){return Hs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Eu(i){return Hs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fm=256,wu=256,pm=512,Kl=class{constructor(e){this._cubeMapGenerator=new Ao(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ar(6/r),16),fm),o=Math.min(2*a,wu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ro(a,!1,!1),n.texture.minFilter=kt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=mm());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===wi||e.mapping===Vi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ar(s),wu),pm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ro(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function mm(){return Hs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},hi={basic:{uniforms:hn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:hn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:hn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:hn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:hn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new at(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:hn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:hn([Se.points,Se.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:hn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:hn([Se.common,Se.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:hn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:hn([Se.sprite,Se.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:hn([Se.common,Se.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:hn([Se.lights,Se.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};hi.physical={uniforms:hn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Eo={r:0,b:0,g:0},gm=new st,qu=new He;qu.set(-1,0,0,0,1,0,0,0,1);function vm(i,e,t,n,s,r){let a=new at(0),o=s===!0?0:1,l,c,h=null,f=0,d=null,g=new WeakMap,v=null;function M(w){let T=w.isScene===!0?w.background:null;if(T&&T.isTexture){let u=T.mapping;(u===wi||u===Vi||u===_r||u===yr)&&w.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(w):T=e.get(T)}return T}function p(w){let T=w.background,u=g.get(w);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},g.set(w,u));let b=w.backgroundBlurriness;if(u.texture!==T||u.version!==T.pmremVersion||u.blurriness!==b){let D=T.image;if(!(D&&(T.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;v===null&&(v=new Kl(i)),u.renderTarget=v.fromTexture(T,b,u.renderTarget),u.texture!==T&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),T.addEventListener("dispose",u.onTextureDispose),u.texture=T),u.version=T.pmremVersion,u.blurriness=b}return u.renderTarget.texture}function m(w){let T=!1,u=M(w);u===null?R(a,o):u&&u.isColor&&(R(u,1),T=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(w,T){let u=M(T);u&&u.isCubeTexture?(c===void 0&&(c=new Ht(new Bi(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:ss(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=u,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gm.makeRotationFromEuler(T.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qu),c.material.toneMapped=nt.getTransfer(u.colorSpace)!==dt,(h!==u||f!==u.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=u,f=u.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):u&&u.isTexture&&(l===void 0&&(l=new Ht(new pr(2,2),new ri({name:"BackgroundMaterial",uniforms:ss(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=u,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=nt.getTransfer(u.colorSpace)!==dt,u.matrixAutoUpdate===!0&&u.updateMatrix(),l.material.uniforms.uvTransform.value.copy(u.matrix),(h!==u||f!==u.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=u,f=u.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function R(w,T){w.getRGB(Eo,Xl(i)),t.buffers.color.setClear(Eo.r,Eo.g,Eo.b,T,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(w,T=1){a.set(w),o=T,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,R(a,o)},render:m,addToRenderList:E,dispose:y}}function xm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(N,V,I,k,G){let Z=!1,H=f(N,k,I,V);r!==H&&(r=H,c(r.object)),Z=g(N,k,I,G),Z&&v(N,k,I,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,y(N,V,I,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,V,I,k){let G=k.wireframe===!0,Z=n[V.id];Z===void 0&&(Z={},n[V.id]=Z);let H=N.isInstancedMesh===!0?N.id:0,j=Z[H];j===void 0&&(j={},Z[H]=j);let Y=j[I.id];Y===void 0&&(Y={},j[I.id]=Y);let ee=Y[G];return ee===void 0&&(ee=d(l()),Y[G]=ee),ee}function d(N){let V=[],I=[],k=[];for(let G=0;G<t;G++)V[G]=0,I[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:I,attributeDivisors:k,object:N,attributes:{},index:null}}function g(N,V,I,k){let G=r.attributes,Z=V.attributes,H=0,j=I.getAttributes();for(let Y in j)if(j[Y].location>=0){let se=G[Y],Ee=Z[Y];if(Ee===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(Ee=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(Ee=N.instanceColor)),se===void 0||se.attribute!==Ee||Ee&&se.data!==Ee.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function v(N,V,I,k){let G={},Z=V.attributes,H=0,j=I.getAttributes();for(let Y in j)if(j[Y].location>=0){let se=Z[Y];se===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(se=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(se=N.instanceColor));let Ee={};Ee.attribute=se,se&&se.data&&(Ee.data=se.data),G[Y]=Ee,H++}r.attributes=G,r.attributesNum=H,r.index=k}function M(){let N=r.newAttributes;for(let V=0,I=N.length;V<I;V++)N[V]=0}function p(N){m(N,0)}function m(N,V){let I=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;I[N]=1,k[N]===0&&(i.enableVertexAttribArray(N),k[N]=1),G[N]!==V&&(i.vertexAttribDivisor(N,V),G[N]=V)}function E(){let N=r.newAttributes,V=r.enabledAttributes;for(let I=0,k=V.length;I<k;I++)V[I]!==N[I]&&(i.disableVertexAttribArray(I),V[I]=0)}function R(N,V,I,k,G,Z,H){H===!0?i.vertexAttribIPointer(N,V,I,G,Z):i.vertexAttribPointer(N,V,I,k,G,Z)}function y(N,V,I,k){M();let G=k.attributes,Z=I.getAttributes(),H=V.defaultAttributeValues;for(let j in Z){let Y=Z[j];if(Y.location>=0){let ee=G[j];if(ee===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(ee=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(ee=N.instanceColor)),ee!==void 0){let se=ee.normalized,Ee=ee.itemSize,Ve=e.get(ee);if(Ve===void 0)continue;let Q=Ve.buffer,ye=Ve.type,we=Ve.bytesPerElement,Ce=ye===i.INT||ye===i.UNSIGNED_INT||ee.gpuType===Va;if(ee.isInterleavedBufferAttribute){let Me=ee.data,Ge=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,it=ee.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Ue=0;Ue<Y.locationSize;Ue++)m(Y.location+Ue,Me.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Ue=0;Ue<Y.locationSize;Ue++)p(Y.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Ue=0;Ue<Y.locationSize;Ue++)R(Y.location+Ue,Ee/Y.locationSize,ye,se,Ge*we,(it+Ee/Y.locationSize*Ue)*we,Ce)}else{if(ee.isInstancedBufferAttribute){for(let Me=0;Me<Y.locationSize;Me++)m(Y.location+Me,ee.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Me=0;Me<Y.locationSize;Me++)p(Y.location+Me);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Me=0;Me<Y.locationSize;Me++)R(Y.location+Me,Ee/Y.locationSize,ye,se,Ee*we,Ee/Y.locationSize*Me*we,Ce)}}else if(H!==void 0){let se=H[j];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(Y.location,se);break;case 3:i.vertexAttrib3fv(Y.location,se);break;case 4:i.vertexAttrib4fv(Y.location,se);break;default:i.vertexAttrib1fv(Y.location,se)}}}}E()}function w(){D();for(let N in n){let V=n[N];for(let I in V){let k=V[I];for(let G in k){let Z=k[G];for(let H in Z)h(Z[H].object),delete Z[H];delete k[G]}}delete n[N]}}function T(N){if(n[N.id]===void 0)return;let V=n[N.id];for(let I in V){let k=V[I];for(let G in k){let Z=k[G];for(let H in Z)h(Z[H].object),delete Z[H];delete k[G]}}delete n[N.id]}function u(N){for(let V in n){let I=n[V];for(let k in I){let G=I[k];if(G[N.id]===void 0)continue;let Z=G[N.id];for(let H in Z)h(Z[H].object),delete Z[H];delete G[N.id]}}}function b(N){for(let V in n){let I=n[V],k=N.isInstancedMesh===!0?N.id:0,G=I[k];if(G!==void 0){for(let Z in G){let H=G[Z];for(let j in H)h(H[j].object),delete H[j];delete G[Z]}delete I[k],Object.keys(I).length===0&&delete n[V]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:u,initAttributes:M,enableAttribute:p,disableUnusedAttributes:E}}function _m(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let g=0;g<h;g++)d+=c[g];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ym(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(u){return!(u!==Wt&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(u){let b=u===gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Yt&&u!==Gt&&!b&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:E,maxVaryings:R,maxFragmentUniforms:y,maxSamples:w,samples:T}}function Mm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Gn,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let g=f.length!==0||d||n!==0||s;return s=d,n=f.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,g){let v=f.clippingPlanes,M=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||v===null||v.length===0||r&&!p)r?h(null):c();else{let E=r?0:n,R=E*4,y=m.clippingState||null;l.value=y,y=h(v,d,R,g);for(let w=0;w!==R;++w)y[w]=t[w];m.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,g,v){let M=f!==null?f.length:0,p=null;if(M!==0){if(p=l.value,v!==!0||p===null){let m=g+M*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(p===null||p.length<m)&&(p=new Float32Array(m));for(let R=0,y=g;R!==M;++R,y+=4)a.copy(f[R]).applyMatrix4(E,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}var Au=256,Sm=3,bm=20,Yu=256,Zu=16,Tm=3,Em=new z,wm=new at,Co=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ao(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Em}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,g=l.autoClearDepth,v=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(wm));let p=new Ns(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=g,l.autoClearStencil=v,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Au,Ar(e))}_fromTexture(e,t){e.mapping===wi||e.mapping===Vi?this._setSize(e.image.length===0?Au:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ro(e,!1,!1),n=Math.log2(e)-Sm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ro(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Am(),this._integrationMaterial=Rm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Zu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Tm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Yu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Am(){return Hs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yu}u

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
	`)}function Rm(){return Hs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zu}},`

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
	`)}function Cm(){return Hs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bm}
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
	`)}function Pm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,g=!1){return d==null?null:g?a(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===_r||g===yr)if(e.has(d)){let v=e.get(d).texture;return o(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let M=new Pr(v.height);return M.fromEquirectangularTexture(i,d),e.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,v=g===_r||g===yr,M=g===wi||g===Vi;if(v||M){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Co(i)),p=v?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let E=d.image;return v&&E&&E.height>0||M&&E&&l(E)?(n===null&&(n=new Co(i)),p=v?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,g){return g===_r?d.mapping=wi:g===yr&&(d.mapping=Vi),d}function l(d){let g=0,v=6;for(let M=0;M<v;M++)d[M]!==void 0&&g++;return g===v}function c(d){let g=d.target;g.removeEventListener("dispose",c);let v=e.get(g);v!==void 0&&(e.delete(g),v.dispose())}function h(d){let g=d.target;g.removeEventListener("dispose",h);let v=t.get(g);v!==void 0&&(t.delete(g),v.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Im(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ei("WebGLRenderer: "+n+" extension not supported."),s}}}function Lm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let p in v.attributes)e.remove(v.attributes[p]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let M=r.get(v);M&&(e.remove(M),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function h(v){let M=v.attributes;for(let p in M)e.update(M[p],i.ARRAY_BUFFER)}function f(v){let M=v.index,p=v.attributes.position,m=0;if(p===void 0)return;let E=M!==null?M.count:p.count-1,R=p.count>=65535?lr:or,y=new R(Math.ceil(E/3)*6,1),w=y.array;if(M!==null){let u=M.array;m=M.version;for(let b=0,D=0;b<E;b+=3){let C=u[b+0],N=u[b+1],V=u[b+2];w[D++]=C,w[D++]=N,w[D++]=N,w[D++]=V,w[D++]=V,w[D++]=C}}else{m=p.version;for(let u=0,b=0;u<E;u+=3){let D=u+0,C=u+1,N=u+2;w[b++]=D,w[b++]=C,w[b++]=C,w[b++]=N,w[b++]=N,w[b++]=D}}y.version=m;let T=r.get(v);T&&e.remove(T),r.set(v,y)}function d(v){let M=r.get(v);if(M){let p=v.index;p!==null&&M.version<p.version&&f(v)}else f(v);return r.get(v)}function g(){for(let v in s){let M=s[v].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:d,dispose:g}}function Dm(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let M=0;for(let p=0;p<g;p++)M+=d[p];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Nm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Um(i,e,t){let n=new WeakMap,s=new pt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let D=function(){u.dispose(),n.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],R=0;g===!0&&(R=1),v===!0&&(R=2),M===!0&&(R=3);let y=o.attributes.position.count*R,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*w*4*f),u=new sr(T,y,w,f);u.type=Gt,u.needsUpdate=!0;let b=R*4;for(let C=0;C<f;C++){let N=p[C],V=m[C],I=E[C],k=y*w*4*C;for(let G=0;G<N.count;G++){let Z=G*b;g===!0&&(s.fromBufferAttribute(N,G),T[k+Z+0]=s.x,T[k+Z+1]=s.y,T[k+Z+2]=s.z,T[k+Z+3]=0),v===!0&&(s.fromBufferAttribute(V,G),T[k+Z+4]=s.x,T[k+Z+5]=s.y,T[k+Z+6]=s.z,T[k+Z+7]=0),M===!0&&(s.fromBufferAttribute(I,G),T[k+Z+8]=s.x,T[k+Z+9]=s.y,T[k+Z+10]=s.z,T[k+Z+11]=I.itemSize===4?s.w:1)}}d={count:f,texture:u,size:new Ye(y,w)},n.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let M=0;M<c.length;M++)g+=c[M];let v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Fm(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Om={[bl]:"LINEAR_TONE_MAPPING",[Tl]:"REINHARD_TONE_MAPPING",[El]:"CINEON_TONE_MAPPING",[wl]:"ACES_FILMIC_TONE_MAPPING",[Rl]:"AGX_TONE_MAPPING",[Cl]:"NEUTRAL_TONE_MAPPING",[Al]:"CUSTOM_TONE_MAPPING"};function Bm(i,e,t,n,s,r){let a=new nn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new It;h.setAttribute("position",new Dn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Dn([0,2,0,0,2,0],2));let f=new wt({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ht(h,f),g=new es(-1,1,1,-1,0,1),v=null,M=null,p=!1,m,E=null,R=[],y=!1,w=performance.now();this.setSize=function(T,u){a.setSize(T,u),o!==null&&o.setSize(T,u),l!==null&&l.setSize(T,u);for(let b=0;b<R.length;b++){let D=R[b];D.setSize&&D.setSize(T,u)}},this.setEffects=function(T){R=T,y=R.length>0&&R[0].isRenderPass===!0;let u=a.width,b=a.height;R.length>0&&o===null&&(o=new nn(u,b,{type:gn,depthBuffer:!1,stencilBuffer:!1}),l=new nn(u,b,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&R.some(C=>C.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new qn(u,b),r===!0&&(c.format=li,c.type=is)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let C=0;C<R.length;C++){let N=R[C];N.setSize&&N.setSize(u,b),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(T,u){if(p||T.toneMapping===Fn&&R.length===0)return!1;if(E=u,u!==null){let b=u.width,D=u.height;(a.width!==b||a.height!==D)&&this.setSize(b,D)}return y===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Fn,!0},this.hasRenderPass=function(){return y},this.end=function(T){T.toneMapping=m,p=!0;let u=performance.now(),b=(u-w)/1e3;w=u;let D=a,C=o;for(let N=0;N<R.length;N++){let V=R[N];V.enabled!==!1&&(V.render(T,C,D,b),V.needsSwap!==!1&&(D=C,C=C===o?l:o))}if(v!==T.outputColorSpace||M!==T.toneMapping){v=T.outputColorSpace,M=T.toneMapping,f.defines={},nt.getTransfer(v)===dt&&(f.defines.SRGB_TRANSFER="");let N=Om[M];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,T.setRenderTarget(E),T.render(d,g),E=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var $u=new pn,Ju=new qn(1,1),Ku=new dr(1),Qu=new sr,ju=new Is,eh=new ur,Ru=[],Cu=[],Pu=new Float32Array(16),Iu=new Float32Array(9),Lu=new Float32Array(4);function Vs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ru[s];if(r===void 0&&(r=new Float32Array(s),Ru[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Io(i,e){let t=Cu[e];t===void 0&&(t=new Int32Array(e),Cu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function Hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function Vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function Gm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,n))return;Lu.set(n),i.uniformMatrix2fv(this.addr,!1,Lu),$t(t,n)}}function Wm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,n))return;Iu.set(n),i.uniformMatrix3fv(this.addr,!1,Iu),$t(t,n)}}function Xm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,n))return;Pu.set(n),i.uniformMatrix4fv(this.addr,!1,Pu),$t(t,n)}}function qm(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function Zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function Jm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function Lo(i){return i.version===0&&(i.compareFunction=Hl,i.needsUpdate=!0),i}function e0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Lo(Ju):r=$u,t.setTexture2D(e||r,s)}function t0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ju,s)}function n0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Lo(Ku):r=eh,t.setTextureCube(e||r,s)}function i0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qu,s)}function s0(i){switch(i){case 5126:return zm;case 35664:return km;case 35665:return Hm;case 35666:return Vm;case 35674:return Gm;case 35675:return Wm;case 35676:return Xm;case 5124:case 35670:return qm;case 35667:case 35671:return Ym;case 35668:case 35672:return Zm;case 35669:case 35673:return $m;case 5125:return Jm;case 36294:return Km;case 36295:return Qm;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return i0}}function r0(i,e){i.uniform1fv(this.addr,e)}function a0(i,e){let t=Vs(e,this.size,2);i.uniform2fv(this.addr,t)}function o0(i,e){let t=Vs(e,this.size,3);i.uniform3fv(this.addr,t)}function l0(i,e){let t=Vs(e,this.size,4);i.uniform4fv(this.addr,t)}function c0(i,e){let t=Vs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function u0(i,e){let t=Vs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function h0(i,e){let t=Vs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function d0(i,e){i.uniform1iv(this.addr,e)}function f0(i,e){i.uniform2iv(this.addr,e)}function p0(i,e){i.uniform3iv(this.addr,e)}function m0(i,e){i.uniform4iv(this.addr,e)}function g0(i,e){i.uniform1uiv(this.addr,e)}function v0(i,e){i.uniform2uiv(this.addr,e)}function x0(i,e){i.uniform3uiv(this.addr,e)}function _0(i,e){i.uniform4uiv(this.addr,e)}function y0(i,e,t){let n=this.cache,s=e.length,r=Io(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Lo(Ju):a=$u;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function M0(i,e,t){let n=this.cache,s=e.length,r=Io(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ju,r[a])}function S0(i,e,t){let n=this.cache,s=e.length,r=Io(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Lo(Ku):a=eh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function b0(i,e,t){let n=this.cache,s=e.length,r=Io(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Qu,r[a])}function T0(i){switch(i){case 5126:return r0;case 35664:return a0;case 35665:return o0;case 35666:return l0;case 35674:return c0;case 35675:return u0;case 35676:return h0;case 5124:case 35670:return d0;case 35667:case 35671:return f0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return g0;case 36294:return v0;case 36295:return x0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return M0;case 35680:case 36300:case 36308:case 36293:return S0;case 36289:case 36303:case 36311:case 36292:return b0}}var Ql=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=s0(t.type)}},jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T0(t.type)}},ec=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},$l=/(\w+)(\])?(\[|\.)?/g;function Du(i,e){i.seq.push(e),i.map[e.id]=e}function E0(i,e,t){let n=i.name,s=n.length;for($l.lastIndex=0;;){let r=$l.exec(n),a=$l.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Du(t,c===void 0?new Ql(o,i,e):new jl(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new ec(o),Du(t,f)),t=f}}}var ks=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);E0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Nu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var w0=37297,A0=0;function R0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Uu=new He;function C0(i){nt._getMatrix(Uu,nt.workingColorSpace,i);let e=`mat3( ${Uu.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case tr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+R0(i.getShaderSource(e),o)}else return r}function P0(i,e){let t=C0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var I0={[bl]:"Linear",[Tl]:"Reinhard",[El]:"Cineon",[wl]:"ACESFilmic",[Rl]:"AgX",[Cl]:"Neutral",[Al]:"Custom"};function L0(i,e){let t=I0[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wo=new z;function D0(){nt.getLuminanceCoefficients(wo);let i=wo.x.toFixed(4),e=wo.y.toFixed(4),t=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function U0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function F0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Cr(i){return i!==""}function Ou(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Bu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var O0=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(i){return i.replace(O0,B0)}function B0(i,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return tc(t)}var z0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zu(i){return i.replace(z0,k0)}function k0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ku(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var H0={[xr]:"SHADOWMAP_TYPE_PCF",[Us]:"SHADOWMAP_TYPE_VSM"};function V0(i){return H0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var G0={[Vi]:"ENVMAP_MODE_REFRACTION"};function W0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":G0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var X0={[Sl]:"ENVMAP_BLENDING_MULTIPLY",[nu]:"ENVMAP_BLENDING_MIX",[iu]:"ENVMAP_BLENDING_ADD"};function q0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":X0[i.combine]||"ENVMAP_BLENDING_NONE"}function Y0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=V0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=W0(t),f=q0(t),d=N0(t),g=U0(r),v=s.createProgram(),M,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Cr).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Cr).join(`
`),p.length>0&&(p+=`
`)):(M=[ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),p=[ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Fn?L0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,P0("linearToOutputTexel",t.outputColorSpace),D0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cr).join(`
`)),a=tc(a),a=Ou(a,t),a=Bu(a,t),o=tc(o),o=Ou(o,t),o=Bu(o,t),a=zu(a),o=zu(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",t.glslVersion===At?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===At?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=m+M+a,R=m+p+o,y=Nu(s,s.VERTEX_SHADER,E),w=Nu(s,s.FRAGMENT_SHADER,R);s.attachShader(v,y),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(v)||"",V=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(w)||"",k=N.trim(),G=V.trim(),Z=I.trim(),H=!0,j=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,y,w);else{let Y=Fu(s,y,"vertex"),ee=Fu(s,w,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+Y+`
`+ee)}else k!==""?ke("WebGLProgram: Program Info Log:",k):(G===""||Z==="")&&(j=!1);j&&(C.diagnostics={runnable:H,programLog:k,vertexShader:{log:G,prefix:M},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(y),s.deleteShader(w),u=new ks(s,v),b=F0(s,v)}let u;this.getUniforms=function(){return u===void 0&&T(this),u};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(v,w0)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=w,this}var Z0=0,nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ic(e),t.set(e,n)),n}},ic=class{constructor(e){this.id=Z0++,this.code=e,this.usedTimes=0}};function $0(i){return i===ci||i===Er||i===wr}function J0(i,e,t,n,s,r){let a=new rr,o=new nc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(u){return l.add(u),u===0?"uv":`uv${u}`}function v(u,b,D,C,N,V){let I=C.fog,k=N.geometry,G=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?C.environment:null,Z=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,H=e.get(u.envMap||G,Z),j=d[u.type],Y=n.precision;u.precision!==null&&(Y=n.getMaxPrecision(u.precision),Y!==u.precision&&ke("WebGLProgram.getParameters:",u.precision,"not supported, using",Y,"instead."));let ee=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,se=ee!==void 0?ee.length:0,Ee=0;k.morphAttributes.position!==void 0&&(Ee=1),k.morphAttributes.normal!==void 0&&(Ee=2),k.morphAttributes.color!==void 0&&(Ee=3);let Ve,Q,ye,we;if(j){let xe=hi[j];Ve=xe.vertexShader,Q=xe.fragmentShader}else{Ve=u.vertexShader,Q=u.fragmentShader;let xe=o.getVertexShaderStage(u),Xe=o.getFragmentShaderStage(u);o.update(u,xe,Xe),ye=xe.id,we=Xe.id}let Ce=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Ge=N.isInstancedMesh===!0,it=N.isBatchedMesh===!0,Ue=!!u.map,ct=!!u.matcap,yt=!!H,Ze=yt&&H.isPMREMTexture===!0,Dt=!!u.aoMap,Mt=!!u.lightMap,Ie=!!u.bumpMap&&u.wireframe===!1,lt=!!u.normalMap,qt=!!u.displacementMap,St=!!u.emissiveMap,Jt=!!u.metalnessMap,bt=!!u.roughnessMap,an=u.anisotropy>0,L=u.clearcoat>0,on=u.diffuseRoughness>0,ut=u.dispersion>0,tt=u.retroreflectivity>0,he=u.iridescence>0,Ut=u.sheen>0,Oe=u.transmission>0,Be=an&&!!u.anisotropyMap,S=L&&!!u.clearcoatMap,x=L&&!!u.clearcoatNormalMap,F=L&&!!u.clearcoatRoughnessMap,ne=on&&!!u.diffuseRoughnessMap,K=he&&!!u.iridescenceMap,ue=he&&!!u.iridescenceThicknessMap,de=Ut&&!!u.sheenColorMap,J=Ut&&!!u.sheenRoughnessMap,q=!!u.specularMap,ae=!!u.specularColorMap,pe=!!u.specularIntensityMap,A=Oe&&!!u.transmissionMap,$=Oe&&!!u.thicknessMap,te=!!u.gradientMap,le=!!u.alphaMap,me=u.alphaTest>0,_e=!!u.alphaHash,Ne=!!u.extensions,ie=Fn;u.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ie=i.toneMapping);let We=Ze?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Pe={shaderID:j,shaderType:u.type,shaderName:u.name,vertexShader:Ve,fragmentShader:Q,defines:u.defines,customVertexShaderID:ye,customFragmentShaderID:we,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:Y,batching:it,batchingColor:it&&N._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&N.instanceColor!==null,instancingMorph:Ge&&N.morphTexture!==null,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:Ue,matcap:ct,envMap:yt,envMapMode:yt&&H.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?We.length-1:null,envMapSize:Ze?We[0].width:null,aoMap:Dt,lightMap:Mt,bumpMap:Ie,normalMap:lt,displacementMap:qt,emissiveMap:St,normalMapObjectSpace:lt&&u.normalMapType===au,normalMapTangentSpace:lt&&u.normalMapType===Bl,packedNormalMap:lt&&u.normalMapType===Bl&&$0(u.normalMap.format),metalnessMap:Jt,roughnessMap:bt,anisotropy:an,anisotropyMap:Be,clearcoat:L,clearcoatMap:S,clearcoatNormalMap:x,clearcoatRoughnessMap:F,diffuseRoughness:on,diffuseRoughnessMap:ne,dispersion:ut,retroreflection:tt,iridescence:he,iridescenceMap:K,iridescenceThicknessMap:ue,sheen:Ut,sheenColorMap:de,sheenRoughnessMap:J,specularMap:q,specularColorMap:ae,specularIntensityMap:pe,transmission:Oe,transmissionMap:A,thicknessMap:$,gradientMap:te,opaque:u.transparent===!1&&u.blending===Fs&&u.alphaToCoverage===!1,alphaMap:le,alphaTest:me,alphaHash:_e,combine:u.combine,mapUv:Ue&&g(u.map.channel),aoMapUv:Dt&&g(u.aoMap.channel),lightMapUv:Mt&&g(u.lightMap.channel),bumpMapUv:Ie&&g(u.bumpMap.channel),normalMapUv:lt&&g(u.normalMap.channel),displacementMapUv:qt&&g(u.displacementMap.channel),emissiveMapUv:St&&g(u.emissiveMap.channel),metalnessMapUv:Jt&&g(u.metalnessMap.channel),roughnessMapUv:bt&&g(u.roughnessMap.channel),anisotropyMapUv:Be&&g(u.anisotropyMap.channel),clearcoatMapUv:S&&g(u.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&g(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&g(u.diffuseRoughnessMap.channel),iridescenceMapUv:K&&g(u.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&g(u.iridescenceThicknessMap.channel),sheenColorMapUv:de&&g(u.sheenColorMap.channel),sheenRoughnessMapUv:J&&g(u.sheenRoughnessMap.channel),specularMapUv:q&&g(u.specularMap.channel),specularColorMapUv:ae&&g(u.specularColorMap.channel),specularIntensityMapUv:pe&&g(u.specularIntensityMap.channel),transmissionMapUv:A&&g(u.transmissionMap.channel),thicknessMapUv:$&&g(u.thicknessMap.channel),alphaMapUv:le&&g(u.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(lt||an),vertexNormals:!!k.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(Ue||le),fog:!!I,useFog:u.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||k.attributes.normal===void 0&&lt===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Me,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Ee,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ue&&u.map.isVideoTexture===!0&&nt.getTransfer(u.map.colorSpace)===dt,decodeVideoTextureEmissive:St&&u.emissiveMap.isVideoTexture===!0&&nt.getTransfer(u.emissiveMap.colorSpace)===dt,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===sn,flipSided:u.side===mn,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:Ne&&u.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&u.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function M(u){let b=[];if(u.shaderID?b.push(u.shaderID):(b.push(u.customVertexShaderID),b.push(u.customFragmentShaderID)),u.defines!==void 0)for(let D in u.defines)b.push(D),b.push(u.defines[D]);return u.isRawShaderMaterial===!1&&(p(b,u),m(b,u)),b.push(u.customProgramCacheKey),b.join()}function p(u,b){u.push(b.precision),u.push(b.outputColorSpace),u.push(b.envMapMode),u.push(b.envMapPMREM),u.push(b.envMapMaxLod),u.push(b.envMapSize),u.push(b.mapUv),u.push(b.alphaMapUv),u.push(b.lightMapUv),u.push(b.aoMapUv),u.push(b.bumpMapUv),u.push(b.normalMapUv),u.push(b.displacementMapUv),u.push(b.emissiveMapUv),u.push(b.metalnessMapUv),u.push(b.roughnessMapUv),u.push(b.anisotropyMapUv),u.push(b.clearcoatMapUv),u.push(b.clearcoatNormalMapUv),u.push(b.clearcoatRoughnessMapUv),u.push(b.diffuseRoughnessMapUv),u.push(b.iridescenceMapUv),u.push(b.iridescenceThicknessMapUv),u.push(b.sheenColorMapUv),u.push(b.sheenRoughnessMapUv),u.push(b.specularMapUv),u.push(b.specularColorMapUv),u.push(b.specularIntensityMapUv),u.push(b.transmissionMapUv),u.push(b.thicknessMapUv),u.push(b.combine),u.push(b.fogExp2),u.push(b.sizeAttenuation),u.push(b.morphTargetsCount),u.push(b.numSunLights),u.push(b.numDirLights),u.push(b.numPointLights),u.push(b.numSpotLights),u.push(b.numSpotLightMaps),u.push(b.numHemiLights),u.push(b.numRectAreaLights),u.push(b.numSunLightShadows),u.push(b.numDirLightShadows),u.push(b.numPointLightShadows),u.push(b.numSpotLightShadows),u.push(b.numSpotLightShadowsWithMaps),u.push(b.numLightProbeGrids),u.push(b.shadowMapType),u.push(b.toneMapping),u.push(b.numClippingPlanes),u.push(b.numClipIntersection),u.push(b.depthPacking)}function m(u,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),u.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),u.push(a.mask)}function E(u){let b=d[u.type],D;if(b){let C=hi[b];D=Mu.clone(C.uniforms)}else D=u.uniforms;return D}function R(u,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new Y0(i,b,u,s),c.push(D),h.set(b,D)),D}function y(u){if(--u.usedTimes===0){let b=c.indexOf(u);c[b]=c[c.length-1],c.pop(),h.delete(u.cacheKey),u.destroy()}}function w(u){o.remove(u)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:M,getUniforms:E,acquireProgram:R,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:T}}function K0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Q0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Hu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function o(d,g,v,M,p,m){let E=i[e];return E===void 0?(E={id:d.id,object:d,geometry:g,material:v,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:p,group:m},i[e]=E):(E.id=d.id,E.object=d,E.geometry=g,E.material=v,E.materialVariant=a(d),E.groupOrder=M,E.renderOrder=d.renderOrder,E.z=p,E.group=m),e++,E}function l(d,g,v,M,p,m,E){E.reversedDepth===!0&&(p=-p);let R=o(d,g,v,M,p,m);v.transmission>0?n.push(R):v.transparent===!0?s.push(R):t.push(R)}function c(d,g,v,M,p,m){let E=o(d,g,v,M,p,m);v.transmission>0?n.unshift(E):v.transparent===!0?s.unshift(E):t.unshift(E)}function h(d,g){t.length>1&&t.sort(d||Q0),n.length>1&&n.sort(g||Hu),s.length>1&&s.sort(g||Hu)}function f(){for(let d=e,g=i.length;d<g;d++){let v=i[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function j0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Vu,i.set(n,[a])):s>=r.length?(a=new Vu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function eg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new at};break;case"SpotLight":t={position:new z,direction:new z,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function tg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ng=0;function ig(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sg(i){let e=new eg,t=tg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new st,a=new st;function o(c){let h=0,f=0,d=0,g=0,v=0,M=0,p=0,m=0,E=0,R=0,y=0,w=0,T=0,u=0,b=0,D=0;c.sort(ig);for(let N=0,V=c.length;N<V;N++){let I=c[N],k=I.color,G=I.intensity,Z=I.distance,H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ci?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=k.r*G,f+=k.g*G,d+=k.b*G;else if(I.isSunLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,ee=t.get(I);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[v]=ee,n.sunShadowMap[v]=H;let se=Y.getViewportCount();for(let Ee=0;Ee<se;Ee++)n.sunShadowMatrix[M+Ee]=Y.getMatrix(Ee),n.sunShadowCascade[M+Ee]=Y._cascadeData[Ee];M+=se,v++}n.sun[g]=j,g++}else if(I.isDirectionalLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,ee=t.get(I);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,n.directionalShadow[p]=ee,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=I.shadow.matrix,w++}n.directional[p]=j,p++}else if(I.isSpotLight){let j=e.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(k).multiplyScalar(G),j.distance=Z,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,n.spot[E]=j;let Y=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,Y.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[E]=Y.matrix,I.castShadow){let ee=t.get(I);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,n.spotShadow[E]=ee,n.spotShadowMap[E]=H,u++}E++}else if(I.isRectAreaLight){let j=e.get(I);j.color.copy(k).multiplyScalar(G),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),n.rectArea[R]=j,R++}else if(I.isPointLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let Y=I.shadow,ee=t.get(I);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,ee.shadowCameraNear=Y.camera.near,ee.shadowCameraFar=Y.camera.far,n.pointShadow[m]=ee,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=I.shadow.matrix,T++}n.point[m]=j,m++}else if(I.isHemisphereLight){let j=e.get(I);j.skyColor.copy(I.color).multiplyScalar(G),j.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[y]=j,y++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let C=n.hash;(C.sunLength!==g||C.directionalLength!==p||C.pointLength!==m||C.spotLength!==E||C.rectAreaLength!==R||C.hemiLength!==y||C.numSunShadows!==v||C.numDirectionalShadows!==w||C.numPointShadows!==T||C.numSpotShadows!==u||C.numSpotMaps!==b)&&(n.sun.length=g,n.directional.length=p,n.spot.length=E,n.rectArea.length=R,n.point.length=m,n.hemi.length=y,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+b-D,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=D,C.sunLength=g,C.directionalLength=p,C.pointLength=m,C.spotLength=E,C.rectAreaLength=R,C.hemiLength=y,C.numSunShadows=v,C.numDirectionalShadows=w,C.numPointShadows=T,C.numSpotShadows=u,C.numSpotMaps=b,n.version=ng++)}function l(c,h){let f=0,d=0,g=0,v=0,M=0,p=0,m=h.matrixWorldInverse;for(let E=0,R=c.length;E<R;E++){let y=c[E];if(y.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(y.isSpotLight){let w=n.spot[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),v++}else if(y.isRectAreaLight){let w=n.rectArea[M];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),M++}else if(y.isPointLight){let w=n.point[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),g++}else if(y.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Gu(i){let e=new sg(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function rg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Gu(i),e.set(s,[o])):r>=a.length?(o=new Gu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,og=`uniform sampler2D shadow_pass;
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
}`,lg=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],cg=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Wu=new st,Rr=new z,Jl=new z;function ug(i,e,t){let n=new ji,s=new Ye,r=new Ye,a=new pt,o=new Ra,l=new Ca,c={},h=t.maxTextureSize,f={[ai]:mn,[mn]:ai,[sn]:sn},d=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:ag,fragmentShader:og}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let v=new It;v.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ht(v,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let m=this.type;this.render=function(T,u,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===zc&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xr);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Ei),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let I=m!==this.type;I&&u.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=T.length;k<G;k++){let Z=T[k],H=Z.shadow;if(H===void 0){ke("WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let j=H.getFrameExtents();s.multiply(j),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,H.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Us){if(Z.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new nn(s.x,s.y,{format:ci,type:gn,minFilter:kt,magFilter:kt,generateMipmaps:!1}),H.map.texture.name=Z.name+".shadowMap",H.map.depthTexture=new qn(s.x,s.y,Gt),H.map.depthTexture.name=Z.name+".shadowMapDepth",H.map.depthTexture.format=ti,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ft,H.map.depthTexture.magFilter=ft}else Z.isPointLight?(H.map=new Pr(s.x),H.map.depthTexture=new dr(s.x,An)):(H.map=new nn(s.x,s.y),H.map.depthTexture=new qn(s.x,s.y,An)),H.map.depthTexture.name=Z.name+".shadowMap",H.map.depthTexture.format=ti,this.type===xr?(H.map.depthTexture.compareFunction=Y?kl:zl,H.map.depthTexture.minFilter=kt,H.map.depthTexture.magFilter=kt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ft,H.map.depthTexture.magFilter=ft);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let ee=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Z.isPointLight!==!0&&H.updateMatrices(Z,b);let se=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let Ee=0;Ee<ee;Ee++){let Ve=H.getCamera(Ee);if(Z.isPointLight){let Q=H.camera,ye=H.matrix,we=Z.distance||Q.far;we!==Q.far&&(Q.far=we,Q.updateProjectionMatrix()),Rr.setFromMatrixPosition(Z.matrixWorld),Q.position.copy(Rr),Jl.copy(Q.position),Jl.add(lg[Ee]),Q.up.copy(cg[Ee]),Q.lookAt(Jl),Q.updateMatrixWorld(),ye.makeTranslation(-Rr.x,-Rr.y,-Rr.z),Wu.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Wu,Q.coordinateSystem,Q.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(H.map),i.clear());let Q=H.getViewport(Ee);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),V.viewport(a)}n=H.getFrustum(Ee),y(u,b,Ve,Z,se,this.type)}H.isPointLightShadow!==!0&&this.type===Us&&E(H,b),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(D,C,N)};function E(T,u){let b=e.update(M);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null?T.mapPass=new nn(s.x,s.y,{format:ci,type:gn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(u,null,b,d,M,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value.set(T.map.width,T.map.height),g.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(u,null,b,g,M,null)}function R(T,u,b,D){let C=null,N=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)C=N;else if(C=b.isPointLight===!0?l:o,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let V=C.uuid,I=u.uuid,k=c[V];k===void 0&&(k={},c[V]=k);let G=k[I];G===void 0&&(G=C.clone(),k[I]=G,u.addEventListener("dispose",w)),C=G}if(C.visible=u.visible,C.wireframe=u.wireframe,D===Us?C.side=u.shadowSide!==null?u.shadowSide:u.side:C.side=u.shadowSide!==null?u.shadowSide:f[u.side],C.alphaMap=u.alphaMap,C.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,C.map=u.map,C.clipShadows=u.clipShadows,C.clippingPlanes=u.clippingPlanes,C.clipIntersection=u.clipIntersection,C.displacementMap=u.displacementMap,C.displacementScale=u.displacementScale,C.displacementBias=u.displacementBias,C.wireframeLinewidth=u.wireframeLinewidth,C.linewidth=u.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let V=i.properties.get(C);V.light=b}return C}function y(T,u,b,D,C,N){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===Us)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let k=e.update(T),G=T.material;if(Array.isArray(G)){let Z=k.groups;for(let H=0,j=Z.length;H<j;H++){let Y=Z[H],ee=G[Y.materialIndex];if(ee&&ee.visible){let se=R(T,ee,D,N);T.onBeforeShadow(i,T,u,b,k,se,Y),i.renderBufferDirect(b,null,k,se,T,Y),T.onAfterShadow(i,T,u,b,k,se,Y)}}}else if(G.visible){let Z=R(T,G,D,N);T.onBeforeShadow(i,T,u,b,k,Z,null),i.renderBufferDirect(b,null,k,Z,T,null),T.onAfterShadow(i,T,u,b,k,Z,null)}}let I=T.children;for(let k=0,G=I.length;k<G;k++)y(I[k],u,b,D,C,N)}function w(T){T.target.removeEventListener("dispose",w);for(let b in c){let D=c[b],C=T.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function hg(i,e){function t(){let A=!1,$=new pt,te=null,le=new pt(0,0,0,0);return{setMask:function(me){te!==me&&!A&&(i.colorMask(me,me,me,me),te=me)},setLocked:function(me){A=me},setClear:function(me,_e,Ne,ie,We){We===!0&&(me*=ie,_e*=ie,Ne*=ie),$.set(me,_e,Ne,ie),le.equals($)===!1&&(i.clearColor(me,_e,Ne,ie),le.copy($))},reset:function(){A=!1,te=null,le.set(-1,0,0,0)}}}function n(){let A=!1,$=!1,te=null,le=null,me=null;return{setReversed:function(_e){if($!==_e){let Ne=e.get("EXT_clip_control");_e?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),$=_e;let ie=me;me=null,this.setClear(ie)}},getReversed:function(){return $},setTest:function(_e){_e?Me(i.DEPTH_TEST):Ge(i.DEPTH_TEST)},setMask:function(_e){te!==_e&&!A&&(i.depthMask(_e),te=_e)},setFunc:function(_e){if($&&(_e=vu[_e]),le!==_e){switch(_e){case pa:i.depthFunc(i.NEVER);break;case ma:i.depthFunc(i.ALWAYS);break;case ga:i.depthFunc(i.LESS);break;case Ui:i.depthFunc(i.LEQUAL);break;case va:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case _a:i.depthFunc(i.GREATER);break;case ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=_e}},setLocked:function(_e){A=_e},setClear:function(_e){me!==_e&&(me=_e,$&&(_e=1-_e),i.clearDepth(_e))},reset:function(){A=!1,te=null,le=null,me=null,$=!1}}}function s(){let A=!1,$=null,te=null,le=null,me=null,_e=null,Ne=null,ie=null,We=null;return{setTest:function(Pe){A||(Pe?Me(i.STENCIL_TEST):Ge(i.STENCIL_TEST))},setMask:function(Pe){$!==Pe&&!A&&(i.stencilMask(Pe),$=Pe)},setFunc:function(Pe,xe,Xe){(te!==Pe||le!==xe||me!==Xe)&&(i.stencilFunc(Pe,xe,Xe),te=Pe,le=xe,me=Xe)},setOp:function(Pe,xe,Xe){(_e!==Pe||Ne!==xe||ie!==Xe)&&(i.stencilOp(Pe,xe,Xe),_e=Pe,Ne=xe,ie=Xe)},setLocked:function(Pe){A=Pe},setClear:function(Pe){We!==Pe&&(i.clearStencil(Pe),We=Pe)},reset:function(){A=!1,$=null,te=null,le=null,me=null,_e=null,Ne=null,ie=null,We=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},g=new WeakMap,v=[],M=null,p=!1,m=null,E=null,R=null,y=null,w=null,T=null,u=null,b=new at(0,0,0),D=0,C=!1,N=null,V=null,I=null,k=null,G=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=j>=1):Y.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=j>=2);let ee=null,se={},Ee=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),Q=new pt().fromArray(Ee),ye=new pt().fromArray(Ve);function we(A,$,te,le){let me=new Uint8Array(4),_e=i.createTexture();i.bindTexture(A,_e),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<te;Ne++)A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D($+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return _e}let Ce={};Ce[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(i.DEPTH_TEST),a.setFunc(Ui),lt(!1),qt(vl),Me(i.CULL_FACE),Mt(Ei);function Me(A){h[A]!==!0&&(i.enable(A),h[A]=!0)}function Ge(A){h[A]!==!1&&(i.disable(A),h[A]=!1)}function it(A,$){return A===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===$&&d[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),d[i.DRAW_FRAMEBUFFER]=$,d[i.READ_FRAMEBUFFER]=$,!0):d[A]===$?!1:(i.bindFramebuffer(A,$),d[A]=$,!0)}function Ue(A){return A===i.FRAMEBUFFER&&(A=i.DRAW_FRAMEBUFFER),d[A]||null}function ct(A,$){let te=v,le=!1;if(A){te=g.get($),te===void 0&&(te=[],g.set($,te));let me=A.textures;if(te.length!==me.length||te[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Ne=me.length;_e<Ne;_e++)te[_e]=i.COLOR_ATTACHMENT0+_e;te.length=me.length,le=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,le=!0);le&&i.drawBuffers(te)}function yt(A){return M!==A?(i.useProgram(A),M=A,!0):!1}let Ze={[ts]:i.FUNC_ADD,[kc]:i.FUNC_SUBTRACT,[Hc]:i.FUNC_REVERSE_SUBTRACT};Ze[Vc]=i.MIN,Ze[Gc]=i.MAX;let Dt={[Wc]:i.ZERO,[xn]:i.ONE,[Xc]:i.SRC_COLOR,[Ml]:i.SRC_ALPHA,[Kc]:i.SRC_ALPHA_SATURATE,[$c]:i.DST_COLOR,[Yc]:i.DST_ALPHA,[qc]:i.ONE_MINUS_SRC_COLOR,[ns]:i.ONE_MINUS_SRC_ALPHA,[Jc]:i.ONE_MINUS_DST_COLOR,[Zc]:i.ONE_MINUS_DST_ALPHA,[Qc]:i.CONSTANT_COLOR,[jc]:i.ONE_MINUS_CONSTANT_COLOR,[eu]:i.CONSTANT_ALPHA,[tu]:i.ONE_MINUS_CONSTANT_ALPHA};function Mt(A,$,te,le,me,_e,Ne,ie,We,Pe){if(A===Ei){p===!0&&(Ge(i.BLEND),p=!1);return}if(p===!1&&(Me(i.BLEND),p=!0),A!==oi){if(A!==m||Pe!==C){if((E!==ts||w!==ts)&&(i.blendEquation(i.FUNC_ADD),E=ts,w=ts),Pe)switch(A){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xl:i.blendFunc(i.ONE,i.ONE);break;case _l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",A);break}else switch(A){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _l:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yl:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",A);break}R=null,y=null,T=null,u=null,b.set(0,0,0),D=0,m=A,C=Pe}return}me=me||$,_e=_e||te,Ne=Ne||le,($!==E||me!==w)&&(i.blendEquationSeparate(Ze[$],Ze[me]),E=$,w=me),(te!==R||le!==y||_e!==T||Ne!==u)&&(i.blendFuncSeparate(Dt[te],Dt[le],Dt[_e],Dt[Ne]),R=te,y=le,T=_e,u=Ne),(ie.equals(b)===!1||We!==D)&&(i.blendColor(ie.r,ie.g,ie.b,We),b.copy(ie),D=We),m=A,C=!1}function Ie(A,$){A.side===sn?Ge(i.CULL_FACE):Me(i.CULL_FACE);let te=A.side===mn;$&&(te=!te),lt(te),A.blending===Fs&&A.transparent===!1?Mt(Ei):Mt(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);let le=A.stencilWrite;o.setTest(le),le&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),Jt(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):Ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(A){N!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),N=A)}function qt(A){A!==Oc?(Me(i.CULL_FACE),A!==V&&(A===vl?i.cullFace(i.BACK):A===Bc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ge(i.CULL_FACE),V=A}function St(A){A!==I&&(H&&i.lineWidth(A),I=A)}function Jt(A,$,te){A?(Me(i.POLYGON_OFFSET_FILL),(k!==$||G!==te)&&(k=$,G=te,a.getReversed()&&($=-$,te=-te),i.polygonOffset($,te))):Ge(i.POLYGON_OFFSET_FILL)}function bt(A){A?Me(i.SCISSOR_TEST):Ge(i.SCISSOR_TEST)}function an(A){A===void 0&&(A=i.TEXTURE0+Z-1),ee!==A&&(i.activeTexture(A),ee=A)}function L(A,$,te){te===void 0&&(ee===null?te=i.TEXTURE0+Z-1:te=ee);let le=se[te];le===void 0&&(le={type:void 0,texture:void 0},se[te]=le),(le.type!==A||le.texture!==$)&&(ee!==te&&(i.activeTexture(te),ee=te),i.bindTexture(A,$||Ce[A]),le.type=A,le.texture=$)}function on(){let A=se[ee];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function ut(){try{i.compressedTexImage2D(...arguments)}catch(A){ze("WebGLState:",A)}}function tt(){try{i.compressedTexImage3D(...arguments)}catch(A){ze("WebGLState:",A)}}function he(){try{i.texSubImage2D(...arguments)}catch(A){ze("WebGLState:",A)}}function Ut(){try{i.texSubImage3D(...arguments)}catch(A){ze("WebGLState:",A)}}function Oe(){try{i.compressedTexSubImage2D(...arguments)}catch(A){ze("WebGLState:",A)}}function Be(){try{i.compressedTexSubImage3D(...arguments)}catch(A){ze("WebGLState:",A)}}function S(){try{i.texStorage2D(...arguments)}catch(A){ze("WebGLState:",A)}}function x(){try{i.texStorage3D(...arguments)}catch(A){ze("WebGLState:",A)}}function F(){try{i.texImage2D(...arguments)}catch(A){ze("WebGLState:",A)}}function ne(){try{i.texImage3D(...arguments)}catch(A){ze("WebGLState:",A)}}function K(A){return f[A]!==void 0?f[A]:i.getParameter(A)}function ue(A,$){f[A]!==$&&(i.pixelStorei(A,$),f[A]=$)}function de(A){Q.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),Q.copy(A))}function J(A){ye.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),ye.copy(A))}function q(A,$){let te=c.get($);te===void 0&&(te=new WeakMap,c.set($,te));let le=te.get(A);le===void 0&&(le=i.getUniformBlockIndex($,A.name),i.uniformBlockBinding($,le,le),te.set(A,le))}function ae(A,$,te){let me=c.get($).get(A);l[me]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,te),l[me]=te)}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ee=null,se={},d={},l={},g=new WeakMap,v=[],M=null,p=!1,m=null,E=null,R=null,y=null,w=null,T=null,u=null,b=new at(0,0,0),D=0,C=!1,N=null,V=null,I=null,k=null,G=null,Q.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:Ge,bindFramebuffer:it,getBoundFramebuffer:Ue,drawBuffers:ct,useProgram:yt,setBlending:Mt,setMaterial:Ie,setFlipSided:lt,setCullFace:qt,setLineWidth:St,setPolygonOffset:Jt,setScissorTest:bt,activeTexture:an,bindTexture:L,unbindTexture:on,compressedTexImage2D:ut,compressedTexImage3D:tt,texImage2D:F,texImage3D:ne,pixelStorei:ue,getParameter:K,updateUBOMapping:q,uniformBlockBinding:ae,texStorage2D:S,texStorage3D:x,texSubImage2D:he,texSubImage3D:Ut,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Be,scissor:de,viewport:J,reset:pe}}function dg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,h=new WeakMap,f=new Set,d,g=new WeakMap,v=new Set,M=new FinalizationRegistry(S=>v.delete(S)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,x){return p?new OffscreenCanvas(S,x):ir("canvas")}function E(S,x,F){let ne=1,K=Be(S);if((K.width>F||K.height>F)&&(ne=F/Math.max(K.width,K.height)),ne<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let ue=Math.floor(ne*K.width),de=Math.floor(ne*K.height);d===void 0&&(d=m(ue,de));let J=x?m(ue,de):d;return J.width=ue,J.height=de,J.getContext("2d").drawImage(S,0,0,ue,de),ke("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ue+"x"+de+")."),J}else return"data"in S&&ke("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),S;return S}function R(S){return S.type===Gt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function y(S){i.generateMipmap(S)}function w(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(S,x,F,ne,K,ue=!1){if(S!==null){if(i[S]!==void 0)return i[S];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let de;ne&&(de=e.get("EXT_texture_norm16"),de||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=x;if(x===i.RED&&(F===i.FLOAT&&(J=i.R32F),F===i.HALF_FLOAT&&(J=i.R16F),F===i.UNSIGNED_BYTE&&(J=i.R8),F===i.UNSIGNED_SHORT&&de&&(J=de.R16_EXT),F===i.SHORT&&de&&(J=de.R16_SNORM_EXT)),x===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.R8UI),F===i.UNSIGNED_SHORT&&(J=i.R16UI),F===i.UNSIGNED_INT&&(J=i.R32UI),F===i.BYTE&&(J=i.R8I),F===i.SHORT&&(J=i.R16I),F===i.INT&&(J=i.R32I)),x===i.RG&&(F===i.FLOAT&&(J=i.RG32F),F===i.HALF_FLOAT&&(J=i.RG16F),F===i.UNSIGNED_BYTE&&(J=i.RG8),F===i.UNSIGNED_SHORT&&de&&(J=de.RG16_EXT),F===i.SHORT&&de&&(J=de.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RG8UI),F===i.UNSIGNED_SHORT&&(J=i.RG16UI),F===i.UNSIGNED_INT&&(J=i.RG32UI),F===i.BYTE&&(J=i.RG8I),F===i.SHORT&&(J=i.RG16I),F===i.INT&&(J=i.RG32I)),x===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RGB8UI),F===i.UNSIGNED_SHORT&&(J=i.RGB16UI),F===i.UNSIGNED_INT&&(J=i.RGB32UI),F===i.BYTE&&(J=i.RGB8I),F===i.SHORT&&(J=i.RGB16I),F===i.INT&&(J=i.RGB32I)),x===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),F===i.UNSIGNED_INT&&(J=i.RGBA32UI),F===i.BYTE&&(J=i.RGBA8I),F===i.SHORT&&(J=i.RGBA16I),F===i.INT&&(J=i.RGBA32I)),x===i.RGB&&(F===i.UNSIGNED_SHORT&&de&&(J=de.RGB16_EXT),F===i.SHORT&&de&&(J=de.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),x===i.RGBA){let q=ue?tr:nt.getTransfer(K);F===i.FLOAT&&(J=i.RGBA32F),F===i.HALF_FLOAT&&(J=i.RGBA16F),F===i.UNSIGNED_BYTE&&(J=q===dt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&de&&(J=de.RGBA16_EXT),F===i.SHORT&&de&&(J=de.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function u(S,x){let F;return S?x===null||x===An||x===is?F=i.DEPTH24_STENCIL8:x===Gt?F=i.DEPTH32F_STENCIL8:x===Os&&(F=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===An||x===is?F=i.DEPTH_COMPONENT24:x===Gt?F=i.DEPTH_COMPONENT32F:x===Os&&(F=i.DEPTH_COMPONENT16),F}function b(S,x){return R(S)===!0||S.isFramebufferTexture&&S.minFilter!==ft&&S.minFilter!==kt?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function D(S){let x=new WeakRef(S);n.get(S).__ref=x,v.add(x),M.register(S,x,x)}function C(S){let x=n.get(S).__ref;x!==void 0&&(v.delete(x),M.unregister(x))}function N(S){I(S.target)}function V(S){k(S.target)}function I(S){S.removeEventListener("dispose",N),C(S),Z(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&f.delete(S)}function k(S){S.removeEventListener("dispose",V),C(S),j(S)}function G(){for(let S of v){let x=S.deref();x!==void 0&&(x.isRenderTarget===!0?k(x):I(x))}v.clear(),f.clear()}function Z(S){let x=n.get(S);if(x.__webglInit===void 0)return;let F=S.source,ne=g.get(F);if(ne){let K=ne[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&H(S),Object.keys(ne).length===0&&g.delete(F)}n.remove(S)}function H(S){let x=n.get(S);i.deleteTexture(x.__webglTexture);let F=S.source,ne=g.get(F);delete ne[x.__cacheKey],a.memory.textures--}function j(S){let x=n.get(S);x.__depthDisposeCallback&&x.__depthDisposeCallback();let F=S.depthTexture;if(F&&F.renderTarget===S&&I(F),S.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let ue=0;ue<x.__webglFramebuffer[K].length;ue++)i.deleteFramebuffer(x.__webglFramebuffer[K][ue]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ne=S.textures;for(let K=0,ue=ne.length;K<ue;K++){let de=n.get(ne[K]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),a.memory.textures--),n.remove(ne[K])}n.remove(S)}let Y=0;function ee(){Y=0}function se(){return Y}function Ee(S){Y=S}function Ve(){let S=Y;return S>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,S}function Q(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.mipmapsAutoUpdate),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function ye(S,x){let F=n.get(S);if(S.isVideoTexture&&Ut(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&F.__version!==S.version){let ne=S.image;if(ne===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(F,S,x);return}}else S.isExternalTexture&&(F.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+x)}function we(S,x){let F=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&F.__version!==S.version){Mt(F,S,x);return}else S.isExternalTexture&&(F.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+x)}function Ce(S,x){let F=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&F.__version!==S.version){Mt(F,S,x);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+x)}function Me(S,x){let F=n.get(S);if(S.version>0&&F.__version!==S.version){Ie(F,S,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+x)}let Ge={[Ti]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[Ma]:i.MIRRORED_REPEAT},it={[ft]:i.NEAREST,[Ha]:i.NEAREST_MIPMAP_NEAREST,[Il]:i.NEAREST_MIPMAP_LINEAR,[kt]:i.LINEAR,[su]:i.LINEAR_MIPMAP_NEAREST,[Yn]:i.LINEAR_MIPMAP_LINEAR},Ue={[lu]:i.NEVER,[Hl]:i.ALWAYS,[cu]:i.LESS,[zl]:i.LEQUAL,[uu]:i.EQUAL,[kl]:i.GEQUAL,[hu]:i.GREATER,[du]:i.NOTEQUAL};function ct(S,x){let F=x.magFilter,ne=x.minFilter;if(x.type===Gt&&x.format!==ti&&x.format!==li&&e.has("OES_texture_float_linear")===!1&&((F!==ft||ne!==ft&&ne!==Ha)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=ft,ne=ne!==ft&&ne!==kt&&x.mipmaps.length>0?Ha:ft),i.texParameteri(S,i.TEXTURE_WRAP_S,Ge[x.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,Ge[x.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,Ge[x.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,it[F]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,it[ne]),x.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,Ue[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ft||x.minFilter!==Il&&x.minFilter!==Yn||x.type===Gt&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function yt(S,x){let F=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",N),D(x));let ne=x.source,K=g.get(ne);K===void 0&&(K={},g.set(ne,K));let ue=Q(x);if(ue!==S.__cacheKey){K[ue]===void 0&&(K[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),K[ue].usedTimes++;let de=K[S.__cacheKey];de!==void 0&&(K[S.__cacheKey].usedTimes--,de.usedTimes===0&&H(x)),S.__cacheKey=ue,S.__webglTexture=K[ue].texture}return F}function Ze(S,x,F){return Math.floor(Math.floor(S/F)/x)}function Dt(S,x,F,ne){let ue=S.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,F,ne,x.data);else{ue.sort((pe,A)=>pe.start-A.start);let de=0;for(let pe=1;pe<ue.length;pe++){let A=ue[de],$=ue[pe],te=A.start+A.count,le=Ze($.start,x.width,4),me=Ze(A.start,x.width,4);$.start<=te+1&&le===me&&Ze($.start+$.count-1,x.width,4)===le?A.count=Math.max(A.count,$.start+$.count-A.start):(++de,ue[de]=$)}ue.length=de+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),q=t.getParameter(i.UNPACK_SKIP_PIXELS),ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let pe=0,A=ue.length;pe<A;pe++){let $=ue[pe],te=Math.floor($.start/4),le=Math.ceil($.count/4),me=te%x.width,_e=Math.floor(te/x.width),Ne=le,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(i.TEXTURE_2D,0,me,_e,Ne,ie,F,ne,x.data)}S.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,q),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function Mt(S,x,F){let ne=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ne=i.TEXTURE_3D);let K=yt(S,x),ue=x.source;t.bindTexture(ne,S.__webglTexture,i.TEXTURE0+F);let de=n.get(ue);if(ue.version!==de.__version||K===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ie=nt.getPrimaries(nt.workingColorSpace),We=x.colorSpace===Zn?null:nt.getPrimaries(x.colorSpace),Pe=x.colorSpace===Zn||ie===We?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let q=E(x.image,!1,s.maxTextureSize);q=Oe(x,q);let ae=r.convert(x.format,x.colorSpace),pe=r.convert(x.type),A=T(x.internalFormat,ae,pe,x.normalized,x.colorSpace,x.isVideoTexture);ct(ne,x);let $,te=x.mipmaps,le=x.isVideoTexture!==!0,me=de.__version===void 0||K===!0,_e=ue.dataReady,Ne=b(x,q);if(x.isDepthTexture)A=u(x.format===li,x.type),me&&(le?t.texStorage2D(i.TEXTURE_2D,1,A,q.width,q.height):t.texImage2D(i.TEXTURE_2D,0,A,q.width,q.height,0,ae,pe,null));else if(x.isDataTexture)if(te.length>0){le&&me&&t.texStorage2D(i.TEXTURE_2D,Ne,A,te[0].width,te[0].height);for(let ie=0,We=te.length;ie<We;ie++)$=te[ie],le?_e&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,$.width,$.height,ae,pe,$.data):t.texImage2D(i.TEXTURE_2D,ie,A,$.width,$.height,0,ae,pe,$.data);x.generateMipmaps=!1}else le?(me&&t.texStorage2D(i.TEXTURE_2D,Ne,A,q.width,q.height),_e&&Dt(x,q,ae,pe)):t.texImage2D(i.TEXTURE_2D,0,A,q.width,q.height,0,ae,pe,q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){le&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,A,te[0].width,te[0].height,q.depth);for(let ie=0,We=te.length;ie<We;ie++)if($=te[ie],x.format!==Wt)if(ae!==null)if(le){if(_e)if(x.layerUpdates.size>0){let Pe=Zl($.width,$.height,x.format,x.type);for(let xe of x.layerUpdates){let Xe=$.data.subarray(xe*Pe/$.data.BYTES_PER_ELEMENT,(xe+1)*Pe/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,xe,$.width,$.height,1,ae,Xe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,$.width,$.height,q.depth,ae,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,A,$.width,$.height,q.depth,0,$.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,$.width,$.height,q.depth,ae,pe,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,A,$.width,$.height,q.depth,0,ae,pe,$.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{le&&me&&t.texStorage2D(i.TEXTURE_2D,Ne,A,te[0].width,te[0].height);for(let ie=0,We=te.length;ie<We;ie++)$=te[ie],x.format!==Wt?ae!==null?le?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,$.width,$.height,ae,$.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,A,$.width,$.height,0,$.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?_e&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,$.width,$.height,ae,pe,$.data):t.texImage2D(i.TEXTURE_2D,ie,A,$.width,$.height,0,ae,pe,$.data)}else if(x.isDataArrayTexture)if(le){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,A,q.width,q.height,q.depth),_e)if(x.layerUpdates.size>0){let ie=Zl(q.width,q.height,x.format,x.type);for(let We of x.layerUpdates){let Pe=q.data.subarray(We*ie/q.data.BYTES_PER_ELEMENT,(We+1)*ie/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,We,q.width,q.height,1,ae,pe,Pe)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,ae,pe,q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,A,q.width,q.height,q.depth,0,ae,pe,q.data);else if(x.isData3DTexture)le?(me&&t.texStorage3D(i.TEXTURE_3D,Ne,A,q.width,q.height,q.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,ae,pe,q.data)):t.texImage3D(i.TEXTURE_3D,0,A,q.width,q.height,q.depth,0,ae,pe,q.data);else if(x.isFramebufferTexture){if(me)if(le)t.texStorage2D(i.TEXTURE_2D,Ne,A,q.width,q.height);else{let ie=q.width,We=q.height;for(let Pe=0;Pe<Ne;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,A,ie,We,0,ae,pe,null),ie>>=1,We>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==ie){ie.appendChild(q),f.add(x),ie.onpaint=Xe=>{let ht=Xe.changedElements;for(let gt of f)ht.includes(gt.image)&&(gt.needsUpdate=!0)},ie.requestPaint();return}let We;try{We=ie.getElementImageDefaultSize(q)}catch(Xe){if(Xe.name!=="InvalidStateError")throw Xe;ie.requestPaint();return}let Pe=Math.ceil(We.width),xe=Math.ceil(We.height);if(Pe===0||xe===0)return;(me||S.__width!==Pe||S.__height!==xe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pe,xe,0,i.RGBA,i.UNSIGNED_BYTE,null),S.__width=Pe,S.__height=xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,q,{width:Pe,height:xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(te.length>0){if(le&&me){let ie=Be(te[0]);t.texStorage2D(i.TEXTURE_2D,Ne,A,ie.width,ie.height)}for(let ie=0,We=te.length;ie<We;ie++)$=te[ie],le?_e&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ae,pe,$):t.texImage2D(i.TEXTURE_2D,ie,A,ae,pe,$);x.generateMipmaps=!1}else if(le){if(me){let ie=Be(q);t.texStorage2D(i.TEXTURE_2D,Ne,A,ie.width,ie.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,pe,q)}else t.texImage2D(i.TEXTURE_2D,0,A,ae,pe,q);R(x)&&x.mipmapsAutoUpdate===!0&&y(ne),de.__version=ue.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function Ie(S,x,F){if(x.image.length!==6)return;let ne=yt(S,x),K=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+F);let ue=n.get(K);if(K.version!==ue.__version||ne===!0){t.activeTexture(i.TEXTURE0+F);let de=nt.getPrimaries(nt.workingColorSpace),J=x.colorSpace===Zn?null:nt.getPrimaries(x.colorSpace),q=x.colorSpace===Zn||de===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let ae=x.isCompressedTexture||x.image[0].isCompressedTexture,pe=x.image[0]&&x.image[0].isDataTexture,A=[];for(let xe=0;xe<6;xe++)!ae&&!pe?A[xe]=E(x.image[xe],!0,s.maxCubemapSize):A[xe]=pe?x.image[xe].image:x.image[xe],A[xe]=Oe(x,A[xe]);let $=A[0],te=r.convert(x.format,x.colorSpace),le=r.convert(x.type),me=T(x.internalFormat,te,le,x.normalized,x.colorSpace),_e=x.isVideoTexture!==!0,Ne=ue.__version===void 0||ne===!0,ie=K.dataReady,We=b(x,$);ct(i.TEXTURE_CUBE_MAP,x);let Pe;if(x.isDepthTexture){if(me=u(x.format===li,x.type),Ne)if(_e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,$.width,$.height);else for(let xe=0;xe<6;xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,$.width,$.height,0,te,le,null)}else if(ae){_e&&Ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,me,$.width,$.height);for(let xe=0;xe<6;xe++){Pe=A[xe].mipmaps;for(let Xe=0;Xe<Pe.length;Xe++){let ht=Pe[Xe];x.format!==Wt?te!==null?_e?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe,0,0,ht.width,ht.height,te,ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe,me,ht.width,ht.height,0,ht.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe,0,0,ht.width,ht.height,te,le,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe,me,ht.width,ht.height,0,te,le,ht.data)}}}else{if(Pe=x.mipmaps,_e&&Ne){Pe.length>0&&We++;let xe=Be(A[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,We,me,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(pe){_e?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,A[xe].width,A[xe].height,te,le,A[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,A[xe].width,A[xe].height,0,te,le,A[xe].data);for(let Xe=0;Xe<Pe.length;Xe++){let gt=Pe[Xe].image[xe].image;_e?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe+1,0,0,gt.width,gt.height,te,le,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe+1,me,gt.width,gt.height,0,te,le,gt.data)}}else{_e?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,te,le,A[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,te,le,A[xe]);for(let Xe=0;Xe<Pe.length;Xe++){let ht=Pe[Xe];_e?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe+1,0,0,te,le,ht.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe+1,me,te,le,ht.image[xe])}}}R(x)&&x.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ue.__version=K.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function lt(S,x,F,ne,K,ue){let de=r.convert(F.format,F.colorSpace),J=r.convert(F.type),q=T(F.internalFormat,de,J,F.normalized,F.colorSpace),ae=n.get(x),pe=n.get(F);if(pe.__renderTarget=x,!ae.__hasExternalTextures){let A=Math.max(1,x.width>>ue),$=Math.max(1,x.height>>ue);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,ue,q,A,$,x.depth,0,de,J,null):t.texImage2D(K,ue,q,A,$,0,de,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),he(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,K,pe.__webglTexture,0,tt(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,K,pe.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(S,x,F){if(i.bindRenderbuffer(i.RENDERBUFFER,S),x.depthBuffer){let ne=x.depthTexture,K=ne&&ne.isDepthTexture?ne.type:null,ue=u(x.stencilBuffer,K),de=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(x),ue,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(x),ue,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ue,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,S)}else{let ne=x.textures;for(let K=0;K<ne.length;K++){let ue=ne[K],de=r.convert(ue.format,ue.colorSpace),J=r.convert(ue.type),q=T(ue.internalFormat,de,J,ue.normalized,ue.colorSpace);he(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(x),q,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(x),q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,q,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(S,x,F){let ne=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(x.depthTexture);K.__renderTarget=x;let ue=ne?x.depthTexture.image[0]:x.depthTexture.image;(!K.__webglTexture||ue.width!==x.width||ue.height!==x.height)&&(ue.width=x.width,ue.height=x.height,x.depthTexture.needsUpdate=!0),ne?Me(x.depthTexture,0):ye(x.depthTexture,0);let de=K.__webglTexture,J=tt(x),q=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,ae=x.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===ti)he(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,q,de,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ae,q,de,0);else if(x.depthTexture.format===li)he(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,q,de,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ae,q,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(S){let x=n.get(S),F=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){let ne=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ne){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ne.removeEventListener("dispose",K)};ne.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=ne}if(S.depthTexture&&!x.__autoAllocateDepthBuffer)if(F)for(let ne=0;ne<6;ne++)St(x.__webglFramebuffer[ne],S,ne);else S.texture.mipmaps.length>0?St(x.__webglFramebuffer[0],S,0):St(x.__webglFramebuffer,S,0);else if(F){x.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ne]),x.__webglDepthbuffer[ne]===void 0)x.__webglDepthbuffer[ne]=i.createRenderbuffer(),qt(x.__webglDepthbuffer[ne],S,!1);else{let K=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=x.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ue)}}else if(S.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),qt(x.__webglDepthbuffer,S,!1);else{let K=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(S,x,F){let ne=n.get(S);x!==void 0&&lt(ne.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Jt(S)}function an(S){let x=S.texture,F=n.get(S),ne=n.get(x);S.addEventListener("dispose",V),D(S);let K=S.textures,ue=S.isWebGLCubeRenderTarget===!0,de=K.length>1;if(de||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=x.version,a.memory.textures++),ue){F.__webglFramebuffer=[];for(let J=0;J<6;J++)if(x.mipmaps.length>0){F.__webglFramebuffer[J]=[];for(let q=0;q<x.mipmaps.length;q++)F.__webglFramebuffer[J][q]=i.createFramebuffer()}else F.__webglFramebuffer[J]=i.createFramebuffer()}else{if(x.mipmaps.length>0){F.__webglFramebuffer=[];for(let J=0;J<x.mipmaps.length;J++)F.__webglFramebuffer[J]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(de)for(let J=0,q=K.length;J<q;J++){let ae=n.get(K[J]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&he(S)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let J=0;J<K.length;J++){let q=K[J];F.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[J]);let ae=r.convert(q.format,q.colorSpace),pe=r.convert(q.type),A=T(q.internalFormat,ae,pe,q.normalized,q.colorSpace,S.isXRRenderTarget===!0),$=tt(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,A,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,F.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),qt(F.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),ct(i.TEXTURE_CUBE_MAP,x);for(let J=0;J<6;J++)if(x.mipmaps.length>0)for(let q=0;q<x.mipmaps.length;q++)lt(F.__webglFramebuffer[J][q],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,q);else lt(F.__webglFramebuffer[J],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);R(x)?y(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(de){for(let J=0,q=K.length;J<q;J++){let ae=K[J],pe=n.get(ae),A=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(A=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(A,pe.__webglTexture),ct(A,ae),lt(F.__webglFramebuffer,S,ae,i.COLOR_ATTACHMENT0+J,A,0),R(ae)&&y(A)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(J=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,ne.__webglTexture),ct(J,x),x.mipmaps.length>0)for(let q=0;q<x.mipmaps.length;q++)lt(F.__webglFramebuffer[q],S,x,i.COLOR_ATTACHMENT0,J,q);else lt(F.__webglFramebuffer,S,x,i.COLOR_ATTACHMENT0,J,0);R(x)?y(J):x.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}S.depthBuffer&&Jt(S)}function L(S){let x=S.textures;for(let F=0,ne=x.length;F<ne;F++){let K=x[F];if(R(K)&&K.mipmapsAutoUpdate===!0){let ue=w(S),de=n.get(K).__webglTexture;t.bindTexture(ue,de),y(ue),t.unbindTexture()}}}let on=[];function ut(S){if(S.samples>0){if(he(S)===!1){let x=S.textures,F=S.width,ne=S.height,K=i.COLOR_BUFFER_BIT,ue=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(S),J=x.length>1;if(J)for(let ae=0;ae<x.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ae=0;ae<x.length;ae++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[ae]);let pe=n.get(x[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,F,ne,0,0,F,ne,K,i.NEAREST),l===!0&&(on.length=0,on.push(i.COLOR_ATTACHMENT0+ae),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&on.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,on))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ae=0;ae<x.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,de.__webglColorRenderbuffer[ae]);let pe=n.get(x[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&l){let x=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function tt(S){return Math.min(s.maxSamples,S.samples)}function he(S){let x=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ut(S){let x=a.render.frame;h.get(S)!==x&&(h.set(S,x),S.update())}function Oe(S,x){let F=S.colorSpace,ne=S.format,K=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||F!==Ki&&F!==Zn&&(nt.getTransfer(F)===dt?(ne!==Wt||K!==Yt)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",F)),x}function Be(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=ee,this.getTextureUnits=se,this.setTextureUnits=Ee,this.setTexture2D=ye,this.setTexture2DArray=we,this.setTexture3D=Ce,this.setTextureCube=Me,this.rebindTextures=bt,this.setupRenderTarget=an,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=he,this.dispose=G}function fg(i,e){function t(n,s=Zn){let r,a=nt.getTransfer(s);if(n===Yt)return i.UNSIGNED_BYTE;if(n===Ga)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ul)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ll)return i.BYTE;if(n===Dl)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===Va)return i.INT;if(n===An)return i.UNSIGNED_INT;if(n===Gt)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===Fl)return i.ALPHA;if(n===Ol)return i.RGB;if(n===Wt)return i.RGBA;if(n===ti)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===Ai)return i.RED;if(n===Xa)return i.RED_INTEGER;if(n===ci)return i.RG;if(n===qa)return i.RG_INTEGER;if(n===Ya)return i.RGBA_INTEGER;if(n===Mr||n===Sr||n===br||n===Tr)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Za||n===$a||n===Ja||n===Ka)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qa||n===ja||n===eo||n===to||n===no||n===Er||n===io)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qa||n===ja)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===eo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===to)return r.COMPRESSED_R11_EAC;if(n===no)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Er)return r.COMPRESSED_RG11_EAC;if(n===io)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===uo||n===ho||n===fo||n===po||n===mo||n===go||n===vo||n===xo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===so)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ro)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ao)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===co)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ho)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===po)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===go)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_o||n===yo||n===Mo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_o)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===So||n===bo||n===wr||n===To)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===So)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===To)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mg=`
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

}`,sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ri({vertexShader:pg,fragmentShader:mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new pr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rc=class extends ni{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,g=null,v=null,M=typeof XRWebGLBinding<"u",p=new sc,m={},E=t.getContextAttributes(),R=null,y=null,w=[],T=[],u=new Ye,b=null,D=null,C=new fn;C.viewport=new pt;let N=new fn;N.viewport=new pt;let V=[C,N],I=new ka,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ye=w[Q];return ye===void 0&&(ye=new Ls,w[Q]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(Q){let ye=w[Q];return ye===void 0&&(ye=new Ls,w[Q]=ye),ye.getGripSpace()},this.getHand=function(Q){let ye=w[Q];return ye===void 0&&(ye=new Ls,w[Q]=ye),ye.getHandSpace()};function Z(Q){let ye=T.indexOf(Q.inputSource);if(ye===-1)return;let we=w[ye];we!==void 0&&(we.update(Q.inputSource,Q.frame,c||a),we.dispatchEvent({type:Q.type,data:Q.inputSource}))}function H(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",j);for(let Q=0;Q<w.length;Q++){let ye=T[Q];ye!==null&&(T[Q]=null,w[Q].disconnect(ye))}k=null,G=null,p.reset();for(let Q in m)delete m[Q];if(e.setRenderTarget(R),g=null,d=null,f=null,s=null,y=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(u.width,u.height,!1),D!==null){let Q=D.camera;Q.fov=D.fov,Q.zoom=D.zoom,Q.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",j),E.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(u),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ce=null,Me=null;E.depth&&(Me=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=E.stencil?li:ti,Ce=E.stencil?is:An);let Ge={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new nn(d.textureWidth,d.textureHeight,{format:Wt,type:Yt,depthTexture:new qn(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let we={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),y=new nn(g.framebufferWidth,g.framebufferHeight,{format:Wt,type:Yt,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(Q){for(let ye=0;ye<Q.removed.length;ye++){let we=Q.removed[ye],Ce=T.indexOf(we);Ce>=0&&(T[Ce]=null,w[Ce].disconnect(we))}for(let ye=0;ye<Q.added.length;ye++){let we=Q.added[ye],Ce=T.indexOf(we);if(Ce===-1){for(let Ge=0;Ge<w.length;Ge++)if(Ge>=T.length){T.push(we),Ce=Ge;break}else if(T[Ge]===null){T[Ge]=we,Ce=Ge;break}if(Ce===-1)break}let Me=w[Ce];Me&&Me.connect(we)}}function Y(Q,ye){ye===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ye.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ye=Q.near,we=Q.far;p.texture!==null&&(p.depthNear>0&&(ye=p.depthNear),p.depthFar>0&&(we=p.depthFar)),I.near=N.near=C.near=ye,I.far=N.far=C.far=we,(k!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),k=I.near,G=I.far),I.layers.mask=Q.layers.mask|6,C.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let Ce=Q.parent,Me=I.cameras;Y(I,Ce);for(let Ge=0;Ge<Me.length;Ge++)Y(Me[Ge],Ce);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&Q.isPerspectiveCamera&&(D={camera:Q,fov:Q.fov,zoom:Q.zoom}),ee(Q,I,Ce)};function ee(Q,ye,we){we===null?Q.matrix.copy(ye.matrixWorld):(Q.matrix.copy(we.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ye.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ye.projectionMatrix),Q.projectionMatrixInverse.copy(ye.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Cs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(Q){return m[Q]};let se=null;function Ee(Q,ye){if(h=ye.getViewerPose(c||a),v=ye,h!==null){let we=h.views;g!==null&&(e.setRenderTargetFramebuffer(y,g.framebuffer),e.setRenderTarget(y));let Ce=!1;we.length!==I.cameras.length&&(I.cameras.length=0,Ce=!0);for(let Ue=0;Ue<we.length;Ue++){let ct=we[Ue],yt=null;if(g!==null)yt=g.getViewport(ct);else{let Dt=f.getViewSubImage(d,ct);yt=Dt.viewport,Ue===0&&(e.setRenderTargetTextures(y,Dt.colorTexture,Dt.depthStencilTexture),e.setRenderTarget(y))}let Ze=V[Ue];Ze===void 0&&(Ze=new fn,Ze.layers.enable(Ue),Ze.viewport=new pt,V[Ue]=Ze),Ze.matrix.fromArray(ct.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(ct.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(yt.x,yt.y,yt.width,yt.height),Ue===0&&(I.matrix.copy(Ze.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ce===!0&&I.cameras.push(Ze)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let Ue=f.getDepthInformation(we[0]);Ue&&Ue.isValid&&Ue.texture&&p.init(Ue,s.renderState)}if(Me&&Me.includes("camera-access")&&M){e.state.unbindTexture(),f=n.getBinding();for(let Ue=0;Ue<we.length;Ue++){let ct=we[Ue].camera;if(ct){let yt=m[ct];yt||(yt=new fr,m[ct]=yt);let Ze=f.getCameraImage(ct);yt.sourceTexture=Ze}}}}for(let we=0;we<w.length;we++){let Ce=T[we],Me=w[we];Ce!==null&&Me!==void 0&&Me.update(Ce,ye,c||a)}se&&se(Q,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),v=null}let Ve=new Xu;Ve.setAnimationLoop(Ee),this.setAnimationLoop=function(Q){se=Q},this.dispose=function(){}}},gg=new st,th=new He;th.set(-1,0,0,0,1,0,0,0,1);function vg(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Xl(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,E,R,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&g(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),v(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),M(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,E,R):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===mn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===mn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let E=e.get(m),R=E.envMap,y=E.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(gg.makeRotationFromEuler(y)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(th),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,E,R){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*E,p.scale.value=R*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function g(p,m,E){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function M(p,m){let E=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xg(i,e,t,n){let s={},r={};function a(E,R){let y=R.program;n.uniformBlockBinding(E,y,s[E.id])}function o(E,R){let y=s[E.id];y===void 0&&(v(E),y=l(E),s[E.id]=y,E.addEventListener("dispose",p));let w=R.program;n.updateUBOMapping(E,w);let T=e.render.frame;r[E.id]!==T&&(c(E),r[E.id]=T)}function l(E){let R=i.createBuffer(),y=E.__size,w=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(E){let R=s[E.id],y=E.uniforms,w=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let T=0,u=y.length;T<u;T++){let b=y[T];if(Array.isArray(b))for(let D=0,C=b.length;D<C;D++)h(b[D],T,D,w);else h(b,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,R,y,w){if(d(E,R,y,w)===!0){let T=E.__offset,u=E.value;if(Array.isArray(u)){let b=0;for(let D=0;D<u.length;D++){let C=u[D],N=M(C,!0);f(C,E.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(u,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,E.__data)}}function f(E,R,y){typeof E=="number"||typeof E=="boolean"?R[y]=E:E.isMatrix3?(R[y]=E.elements[0],R[y+1]=E.elements[1],R[y+2]=E.elements[2],R[y+3]=0,R[y+4]=E.elements[3],R[y+5]=E.elements[4],R[y+6]=E.elements[5],R[y+7]=0,R[y+8]=E.elements[6],R[y+9]=E.elements[7],R[y+10]=E.elements[8],R[y+11]=0):ArrayBuffer.isView(E)?R.set(E.subarray(0,R.length-y),y):E.toArray(R,y)}function d(E,R,y,w){let T=E.value,u=R+"_"+y;if(Array.isArray(T)){w[u]===void 0&&(w[u]=[]);let b=w[u],D=!1;for(let C=0;C<T.length;C++)g(T[C],b,C)===!0&&(D=!0);return D}return g(T,w,u)}function g(E,R,y){if(R[y]===void 0)return typeof E=="number"||typeof E=="boolean"?R[y]=E:ArrayBuffer.isView(E)?R[y]=E.slice():R[y]=E.clone(),!0;{let w=R[y];if(typeof E=="number"||typeof E=="boolean"){if(w!==E)return R[y]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(w.equals(E)===!1)return w.copy(E),!0}}return!1}function v(E){let R=E.uniforms,y=0,w=16;for(let u=0,b=R.length;u<b;u++){let D=Array.isArray(R[u])?R[u]:[R[u]];for(let C=0,N=D.length;C<N;C++){let V=D[C],I=Array.isArray(V.value)?V.value:[V.value],k=Array.isArray(R[u])||Array.isArray(V.value),G=y;for(let H=0,j=I.length;H<j;H++){let Y=I[H],ee=M(Y,k),se=y%w,Ee=se%ee.boundary,Ve=se+Ee;y+=Ee,Ve!==0&&w-Ve<ee.storage&&(y+=w-Ve),H===0&&(G=y),y+=ee.storage}let Z=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new Z((y-G)/Float32Array.BYTES_PER_ELEMENT),V.__offset=G}}let T=y%w;return T>0&&(y+=w-T),E.__size=y,E.__cache={},this}function M(E,R){let y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=16,y.storage=48):E.isMatrix4?(y.boundary=16,y.storage=64):E.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(y.boundary=16,y.storage=E.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",E),R===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(E){let R=E.target;R.removeEventListener("dispose",p),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:m}}var _g=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function yg(){return ui===null&&(ui=new Un(_g,16,16,ci,gn),ui.name="DFG_LUT",ui.minFilter=kt,ui.magFilter=kt,ui.wrapS=In,ui.wrapT=In,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var Po=class{constructor(e={}){let{canvas:t=pu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:g=Yt}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let M=g,p=new Set([Ya,qa,Xa]),m=new Set([Yt,An,Os,is,Ga,Wa]),E=new Uint32Array(4),R=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,T=null,u=[],b=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,V=null,I=null,k=null,G=null;this._outputColorSpace=En;let Z=0,H=0,j=null,Y=-1,ee=null,se=new pt,Ee=new pt,Ve=null,Q=new at(0),ye=0,we=t.width,Ce=t.height,Me=1,Ge=null,it=null,Ue=new pt(0,0,we,Ce),ct=new pt(0,0,we,Ce),yt=!1,Ze=new ji,Dt=new wa,Mt=!1,Ie=!1,lt=new st,qt=new z,St=new pt,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bt=!1;function an(){return j===null?Me:1}let L=n;function on(_,P){return t.getContext(_,P)}let ut,tt,he,Ut,Oe,Be,S,x,F,ne,K,ue,de,J,q,ae,pe,A,$,te,le,me,_e;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",xe,!1),L===null){let P="webgl2";if(L=on(P,_),L===null)throw on(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(_){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ze("WebGLRenderer: "+_.message),_}function Ne(){ut=new Im(L),ut.init(),le=new fg(L,ut),tt=new ym(L,ut,e,le),he=new hg(L,ut),tt.reversedDepthBuffer&&d&&he.buffers.depth.setReversed(!0),I=L.createFramebuffer(),k=L.createFramebuffer(),G=L.createFramebuffer(),Ut=new Nm(L),Oe=new K0,Be=new dg(L,ut,he,Oe,tt,le,Ut),S=new Pm(C),x=new Ld(L),me=new xm(L,x),F=new Lm(L,x,Ut,me),ne=new Fm(L,F,x,me,Ut),A=new Um(L,tt,Be),q=new Mm(Oe),K=new J0(C,S,ut,tt,me,q),ue=new vg(C,Oe),de=new j0,J=new rg(ut),pe=new vm(C,S,he,ne,v,l),ae=new ug(C,ne,tt),_e=new xg(L,Ut,tt,he),$=new _m(L,ut,Ut),te=new Dm(L,ut,Ut),Ut.programs=K.programs,C.capabilities=tt,C.extensions=ut,C.properties=Oe,C.renderLists=de,C.shadowMap=ae,C.state=he,C.info=Ut}M!==Yt&&(D=new Bm(M,t.width,t.height,o,s,r));let ie=new rc(C,L);this.xr=ie,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let _=ut.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=ut.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(_){_===void 0||_===Me||(Me=_,this.setSize(we,Ce,!1))},this.getSize=function(_){return _.set(we,Ce)},this.setSize=function(_,P,W=!0){if(ie.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}we=_,Ce=P,t.width=Math.floor(_*Me),t.height=Math.floor(P*Me),W===!0&&(t.style.width=_+"px",t.style.height=P+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,_,P)},this.getDrawingBufferSize=function(_){return _.set(we*Me,Ce*Me).floor()},this.setDrawingBufferSize=function(_,P,W){we=_,Ce=P,Me=W,t.width=Math.floor(_*W),t.height=Math.floor(P*W),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,_,P)},this.setEffects=function(_){if(M===Yt){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let P=0;P<_.length;P++)if(_[P].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(se)},this.getViewport=function(_){return _.copy(Ue)},this.setViewport=function(_,P,W,O){_.isVector4?Ue.set(_.x,_.y,_.z,_.w):Ue.set(_,P,W,O),he.viewport(se.copy(Ue).multiplyScalar(an()).round())},this.getScissor=function(_){return _.copy(ct)},this.setScissor=function(_,P,W,O){_.isVector4?ct.set(_.x,_.y,_.z,_.w):ct.set(_,P,W,O),he.scissor(Ee.copy(ct).multiplyScalar(an()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(_){he.setScissorTest(yt=_)},this.setOpaqueSort=function(_){Ge=_},this.setTransparentSort=function(_){it=_},this.getClearColor=function(_){return _.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor(...arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha(...arguments)},this.clear=function(_=!0,P=!0,W=!0){let O=0;if(_){let B=!1;if(j!==null){let ge=j.texture.format;B=p.has(ge)}if(B){let ge=j.texture.type,Te=m.has(ge),fe=pe.getClearColor(),ve=pe.getClearAlpha(),Le=fe.r,Fe=fe.g,Je=fe.b;Te?(E[0]=Le,E[1]=Fe,E[2]=Je,E[3]=ve,L.clearBufferuiv(L.COLOR,0,E)):(R[0]=Le,R[1]=Fe,R[2]=Je,R[3]=ve,L.clearBufferiv(L.COLOR,0,R))}else O|=L.COLOR_BUFFER_BIT}P&&(O|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(O|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&L.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),V=_},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),D!==null&&D.dispose(),pe.dispose(),de.dispose(),J.dispose(),Be.dispose(),Oe.dispose(),S.dispose(),ne.dispose(),F.dispose(),me.dispose(),_e.dispose(),K.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",De),ie.removeEventListener("sessionend",Ws),Ft.stop()};function We(_){_.preventDefault(),Vl("WebGLRenderer: Context Lost."),N=!0}function Pe(){Vl("WebGLRenderer: Context Restored."),N=!1;let _=Ut.autoReset,P=ae.enabled,W=ae.autoUpdate,O=ae.needsUpdate,B=ae.type;Ne(),Ut.autoReset=_,ae.enabled=P,ae.autoUpdate=W,ae.needsUpdate=O,ae.type=B}function xe(_){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Xe(_){let P=_.target;P.removeEventListener("dispose",Xe),ht(P)}function ht(_){gt(_),Oe.remove(_)}function gt(_){let P=Oe.get(_).programs;P!==void 0&&(P.forEach(function(W){K.releaseProgram(W)}),(_.isShaderMaterial||_.isNodeMaterial)&&K.releaseShaderCache(_))}this.renderBufferDirect=function(_,P,W,O,B,ge){P===null&&(P=Jt);let Te=B.isMesh&&B.matrixWorld.determinantAffine()<0,fe=zo(_,P,W,O,B);he.setMaterial(O,Te);let ve=W.index,Le=1;if(O.wireframe===!0){if(ve=F.getWireframeAttribute(W),ve===void 0)return;Le=2}let Fe=W.drawRange,Je=W.attributes.position,Re=Fe.start*Le,qe=(Fe.start+Fe.count)*Le;ge!==null&&(Re=Math.max(Re,ge.start*Le),qe=Math.min(qe,(ge.start+ge.count)*Le)),ve!==null?(Re=Math.max(Re,0),qe=Math.min(qe,ve.count)):Je!=null&&(Re=Math.max(Re,0),qe=Math.min(qe,Je.count));let Tt=qe-Re;if(Tt<0||Tt===1/0)return;me.setup(B,O,fe,W,ve);let mt,vt=$;if(ve!==null&&(mt=x.get(ve),vt=te,vt.setIndex(mt)),B.isMesh)O.wireframe===!0?(he.setLineWidth(O.wireframeLinewidth*an()),vt.setMode(L.LINES)):vt.setMode(L.TRIANGLES);else if(B.isLine){let Kt=O.linewidth;Kt===void 0&&(Kt=1),he.setLineWidth(Kt*an()),B.isLineSegments?vt.setMode(L.LINES):B.isLineLoop?vt.setMode(L.LINE_LOOP):vt.setMode(L.LINE_STRIP)}else B.isPoints?vt.setMode(L.POINTS):B.isSprite&&vt.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))vt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Kt=B._multiDrawStarts,Ae=B._multiDrawCounts,Qt=B._multiDrawCount,rt=ve?x.get(ve).bytesPerElement:1,$n=Oe.get(O).currentProgram.getUniforms();for(let jt=0;jt<Qt;jt++)$n.setValue(L,"_gl_DrawID",jt),vt.render(Kt[jt]/rt,Ae[jt])}else if(B.isInstancedMesh)vt.renderInstances(Re,Tt,B.count);else if(W.isInstancedBufferGeometry){let Kt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ae=Math.min(W.instanceCount,Kt);vt.renderInstances(Re,Tt,Ae)}else vt.render(Re,Tt)};function Dr(_,P,W,O){V!==null&&_.isNodeMaterial&&V.setObject(O,_),Mt===!0&&q.setState(_,W,!1),_.transparent===!0&&_.side===sn&&_.forceSinglePass===!1?(_.side=mn,_.needsUpdate=!0,fi(_,P,O),_.side=ai,_.needsUpdate=!0,fi(_,P,O),_.side=sn):fi(_,P,O)}this.compile=function(_,P,W=null){W===null&&(W=_),V!==null&&V.renderStart(_,P,W),T=J.get(W),T.init(P),b.push(T),W.traverseVisible(function(B){B.isLight&&B.layers.test(P.layers)&&(T.pushLight(B),B.castShadow&&T.pushShadow(B))}),_!==W&&_.traverseVisible(function(B){B.isLight&&B.layers.test(P.layers)&&(T.pushLight(B),B.castShadow&&T.pushShadow(B))}),T.setupLights(),V!==null&&V.updateLights(T.state.lightsArray),Ie=this.localClippingEnabled,Mt=q.init(this.clippingPlanes,Ie),Mt===!0&&q.setGlobalState(this.clippingPlanes,P),V!==null&&ae.render(T.state.shadowsArray,W,P);let O=new Set;return _.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ge=B.material;if(ge)if(Array.isArray(ge))for(let Te=0;Te<ge.length;Te++){let fe=ge[Te];Dr(fe,W,P,B),O.add(fe)}else Dr(ge,W,P,B),O.add(ge)}),T=b.pop(),V!==null&&V.renderEnd(),O},this.compileAsync=function(_,P,W=null){let O=this.compile(_,P,W);return new Promise(B=>{function ge(){if(O.forEach(function(Te){let ve=Oe.get(Te).currentProgram;(ve===void 0||ve.isReady())&&O.delete(Te)}),O.size===0){B(_);return}setTimeout(ge,10)}ut.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Gi=null;function Ri(_){Gi&&Gi(_)}function De(){Ft.stop()}function Ws(){Ft.start()}let Ft=new Xu;Ft.setAnimationLoop(Ri),typeof self<"u"&&Ft.setContext(self),this.setAnimationLoop=function(_){Gi=_,ie.setAnimationLoop(_),_===null?Ft.stop():Ft.start()},ie.addEventListener("sessionstart",De),ie.addEventListener("sessionend",Ws),this.render=function(_,P){if(P!==void 0&&P.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;V!==null&&V.renderStart(_,P);let W=ie.enabled===!0&&ie.isPresenting===!0,O=D!==null&&(j===null||W)&&D.begin(C,j);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(P),P=ie.getCamera()),_.isScene===!0&&_.onBeforeRender(C,_,P,j),T=J.get(_,b.length),T.init(P),T.state.textureUnits=Be.getTextureUnits(),b.push(T),lt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Dt.setFromArrayCamera(P):Ze.setFromProjectionMatrix(lt,Ln,P.reversedDepth),Ie=this.localClippingEnabled,Mt=q.init(this.clippingPlanes,Ie),w=de.get(_,u.length),w.init(),u.push(w),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Te=C.xr.getDepthSensingMesh();Te!==null&&Wi(Te,P,-1/0,C.sortObjects)}Wi(_,P,0,C.sortObjects),w.finish(),V!==null&&V.updateLights(T.state.lightsArray),C.sortObjects===!0&&w.sort(Ge,it),bt=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,bt&&pe.addToRenderList(w,_),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&q.beginShadows();let B=T.state.shadowsArray;if(ae.render(B,_,P),Mt===!0&&q.endShadows(),(O&&D.hasRenderPass())===!1){let Te=w.opaque,fe=w.transmissive;if(T.setupLights(),P.isArrayCamera){let ve=P.cameras;if(fe.length>0)for(let Le=0,Fe=ve.length;Le<Fe;Le++){let Je=ve[Le];Nr(Te,fe,_,Je)}bt&&pe.render(_);for(let Le=0,Fe=ve.length;Le<Fe;Le++){let Je=ve[Le];Ci(w,_,Je,Je.viewport)}}else fe.length>0&&Nr(Te,fe,_,P),bt&&pe.render(_),Ci(w,_,P)}j!==null&&H===0&&(Be.updateMultisampleRenderTarget(j),Be.updateRenderTargetMipmap(j)),O&&D.end(C),_.isScene===!0&&_.onAfterRender(C,_,P),me.resetDefaultState(),Y=-1,ee=null,b.pop(),b.length>0?(T=b[b.length-1],Be.setTextureUnits(T.state.textureUnits),Mt===!0&&q.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,u.pop(),u.length>0?w=u[u.length-1]:w=null,V!==null&&V.renderEnd()};function Wi(_,P,W,O){if(_.visible===!1)return;if(_.layers.test(P.layers)){if(_.isGroup)W=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(P);else if(_.isLight)T.pushLight(_),_.castShadow&&T.pushShadow(_);else if(_.isSprite){let Te=P.isArrayCamera?Dt:Ze;if(!_.frustumCulled||_.intersectsFrustum(Te)){O&&St.setFromMatrixPosition(_.matrixWorld).applyMatrix4(lt);let fe=ne.update(_),ve=_.material;ve.visible&&w.push(_,fe,ve,W,St.z,null,P)}}else if(_.isMesh||_.isLine||_.isPoints){let Te=P.isArrayCamera?Dt:Ze;if(!_.frustumCulled||_.intersectsFrustum(Te)){let fe=ne.update(_),ve=_.material;if(O&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),St.copy(_.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),St.copy(fe.boundingSphere.center)),St.applyMatrix4(_.matrixWorld).applyMatrix4(lt)),Array.isArray(ve)){let Le=fe.groups;for(let Fe=0,Je=Le.length;Fe<Je;Fe++){let Re=Le[Fe],qe=ve[Re.materialIndex];qe&&qe.visible&&w.push(_,fe,qe,W,St.z,Re,P)}}else ve.visible&&w.push(_,fe,ve,W,St.z,null,P)}}}let ge=_.children;for(let Te=0,fe=ge.length;Te<fe;Te++)Wi(ge[Te],P,W,O)}function Ci(_,P,W,O){let{opaque:B,transmissive:ge,transparent:Te}=_;T.setupLightsView(W),Mt===!0&&q.setGlobalState(C.clippingPlanes,W),O&&he.viewport(se.copy(O)),B.length>0&&On(B,P,W),ge.length>0&&On(ge,P,W),Te.length>0&&On(Te,P,W),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Nr(_,P,W,O){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[O.id]===void 0){let Re=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[O.id]=new nn(1,1,{generateMipmaps:!0,type:Re?gn:Yt,minFilter:Yn,samples:Math.max(4,tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let ge=T.state.transmissionRenderTarget[O.id],Te=O.viewport||se;ge.setSize(Te.z*C.transmissionResolutionScale,Te.w*C.transmissionResolutionScale);let fe=C.getRenderTarget(),ve=C.getActiveCubeFace(),Le=C.getActiveMipmapLevel();C.setRenderTarget(ge),C.getClearColor(Q),ye=C.getClearAlpha(),ye<1&&C.setClearColor(16777215,.5),C.clear(),bt&&pe.render(W);let Fe=C.toneMapping;C.toneMapping=Fn;let Je=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),T.setupLightsView(O),Mt===!0&&q.setGlobalState(C.clippingPlanes,O),On(_,W,O),Be.updateMultisampleRenderTarget(ge),Be.updateRenderTargetMipmap(ge),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let qe=0,Tt=P.length;qe<Tt;qe++){let mt=P[qe],{object:vt,geometry:Kt,material:Ae,group:Qt}=mt;if(Ae.side===sn&&vt.layers.test(O.layers)){let rt=Ae.side;Ae.side=mn,Ae.needsUpdate=!0,Xi(vt,W,O,Kt,Ae,Qt),Ae.side=rt,Ae.needsUpdate=!0,Re=!0}}Re===!0&&(Be.updateMultisampleRenderTarget(ge),Be.updateRenderTargetMipmap(ge))}C.setRenderTarget(fe,ve,Le),C.setClearColor(Q,ye),Je!==void 0&&(O.viewport=Je),C.toneMapping=Fe}function On(_,P,W){let O=P.isScene===!0?P.overrideMaterial:null;for(let B=0,ge=_.length;B<ge;B++){let Te=_[B],{object:fe,geometry:ve,group:Le}=Te,Fe=Te.material;Fe.allowOverride===!0&&O!==null&&(Fe=O),fe.layers.test(W.layers)&&Xi(fe,P,W,ve,Fe,Le)}}function Xi(_,P,W,O,B,ge){V!==null&&B.isNodeMaterial&&V.setObject(_,B),_.onBeforeRender(C,P,W,O,B,ge),_.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),B.onBeforeRender(C,P,W,O,_,ge),B.transparent===!0&&B.side===sn&&B.forceSinglePass===!1?(B.side=mn,B.needsUpdate=!0,C.renderBufferDirect(W,P,O,B,_,ge),B.side=ai,B.needsUpdate=!0,C.renderBufferDirect(W,P,O,B,_,ge),B.side=sn):C.renderBufferDirect(W,P,O,B,_,ge),_.onAfterRender(C,P,W,O,B,ge)}function hs(_){let P=0;for(let W of _)W.texture!==null&&P++;return P}function fi(_,P,W){P.isScene!==!0&&(P=Jt);let O=Oe.get(_),B=T.state.lights,ge=T.state.shadowsArray,Te=B.state.version,fe=K.getParameters(_,B.state,ge,P,W,T.state.lightProbeGridArray),ve=K.getProgramCacheKey(fe),Le=O.programs;O.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,O.fog=P.fog;let Fe=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;O.envMap=S.get(_.envMap||O.environment,Fe),O.envMapRotation=O.environment!==null&&_.envMap===null?P.environmentRotation:_.envMapRotation,Le===void 0&&(_.addEventListener("dispose",Xe),Le=new Map,O.programs=Le,O.programVariants=new Map);let Je=Le.get(ve);if(Je!==void 0){if(O.currentProgram===Je&&O.lightsStateVersion===Te)return pi(_,fe),Je}else fe.uniforms=K.getUniforms(_),V!==null&&_.isNodeMaterial&&V.build(_,W,fe),_.onBeforeCompile(fe,C),Je=K.acquireProgram(fe,ve),Le.set(ve,Je),O.uniforms=fe.uniforms;let Re=O.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Re.clippingPlanes=q.uniform),pi(_,fe),O.needsLights=Fr(_),O.lightsStateVersion=Te,O.needsLights&&(Re.ambientLightColor.value=B.state.ambient,Re.sunLights.value=B.state.sun,Re.sunLightShadows.value=B.state.sunShadow,Re.directionalLights.value=B.state.directional,Re.directionalLightShadows.value=B.state.directionalShadow,Re.spotLights.value=B.state.spot,Re.spotLightShadows.value=B.state.spotShadow,Re.rectAreaLights.value=B.state.rectArea,Re.ltc_1.value=B.state.rectAreaLTC1,Re.ltc_2.value=B.state.rectAreaLTC2,Re.pointLights.value=B.state.point,Re.pointLightShadows.value=B.state.pointShadow,Re.hemisphereLights.value=B.state.hemi,Re.sunShadowMatrix.value=B.state.sunShadowMatrix,Re.sunShadowCascade.value=B.state.sunShadowCascade,Re.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Re.spotLightMatrix.value=B.state.spotLightMatrix,Re.spotLightMap.value=B.state.spotLightMap,Re.pointShadowMatrix.value=B.state.pointShadowMatrix),O.numLightProbeGrids=hs(T.state.lightProbeGridArray),O.currentProgram=Je,O.uniformsList=null,Je}function Ur(_,P,W,O,B){let ge=Oe.get(_),Te=ge.currentProgram.id+","+O+","+B,fe=ge.programVariants.get(Te);return fe===void 0?(fe=fi(_,P,W),ge.programVariants.set(Te,fe)):(ge.currentProgram=fe,ge.uniformsList=null,ge.outputColorSpace=O,ge.toneMapping=B),fe}function Xs(_){if(_.uniformsList===null){let P=_.currentProgram.getUniforms();_.uniformsList=ks.seqWithValue(P.seq,_.uniforms)}return _.uniformsList}function pi(_,P){let W=Oe.get(_);W.outputColorSpace=P.outputColorSpace,W.batching=P.batching,W.batchingColor=P.batchingColor,W.instancing=P.instancing,W.instancingColor=P.instancingColor,W.instancingMorph=P.instancingMorph,W.skinning=P.skinning,W.morphTargets=P.morphTargets,W.morphNormals=P.morphNormals,W.morphColors=P.morphColors,W.morphTargetsCount=P.morphTargetsCount,W.numClippingPlanes=P.numClippingPlanes,W.numIntersection=P.numClipIntersection,W.vertexAlphas=P.vertexAlphas,W.vertexTangents=P.vertexTangents,W.toneMapping=P.toneMapping}function zo(_,P,W,O,B){P.isScene!==!0&&(P=Jt),Be.resetTextureUnits();let ge=P.fog,Te=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?P.environment:null,fe=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:nt.workingColorSpace,ve=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Le=S.get(O.envMap||Te,ve),Fe=O.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Je=!!W.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Re=!!W.morphAttributes.position,qe=!!W.morphAttributes.normal,Tt=!!W.morphAttributes.color,mt=Fn;O.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(mt=C.toneMapping);let vt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Kt=vt!==void 0?vt.length:0,Ae=Oe.get(O),Qt=T.state.lights;if(Mt===!0&&(Ie===!0||_!==ee)){let xt=_===ee&&O.id===Y;q.setState(O,_,xt)}let rt=!1,$n=!1;O.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Qt.state.version||B.isBatchedMesh&&Ae.batching===!1||!B.isBatchedMesh&&Ae.batching===!0||B.isBatchedMesh&&Ae.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Ae.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Ae.instancing===!1||!B.isInstancedMesh&&Ae.instancing===!0||B.isSkinnedMesh&&Ae.skinning===!1||!B.isSkinnedMesh&&Ae.skinning===!0||B.isInstancedMesh&&Ae.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ae.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ae.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ae.instancingMorph===!1&&B.morphTexture!==null||Ae.envMap!==Le||O.fog===!0&&Ae.fog!==ge||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==q.numPlanes||Ae.numIntersection!==q.numIntersection)||Ae.vertexAlphas!==Fe||Ae.vertexTangents!==Je||Ae.morphTargets!==Re||Ae.morphNormals!==qe||Ae.morphColors!==Tt||Ae.morphTargetsCount!==Kt||Ae.numLightProbeGrids!==hs(T.state.lightProbeGridArray)?rt=!0:(Ae.outputColorSpace!==fe||Ae.toneMapping!==mt)&&($n=!0):(rt=!0,Ae.__version=O.version);let jt=Ae.currentProgram;(rt===!0||$n===!0)&&(jt=$n===!0?Ur(O,P,B,fe,mt):fi(O,P,B),V&&O.isNodeMaterial&&V.onUpdateProgram(O,jt,Ae));let ds=!1,Jn=!1,gi=!1,je=jt.getUniforms(),Rt=Ae.uniforms;if(he.useProgram(jt.program)&&(ds=!0,Jn=!0,gi=!0),O.id!==Y&&(Y=O.id,Jn=!0),ds||ee!==_){he.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),je.setValue(L,"projectionMatrix",_.projectionMatrix),je.setValue(L,"viewMatrix",_.matrixWorldInverse);let Ot=je.map.cameraPosition;Ot!==void 0&&Ot.setValue(L,qt.setFromMatrixPosition(_.matrixWorld)),tt.logarithmicDepthBuffer&&je.setValue(L,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&je.setValue(L,"isOrthographic",_.isOrthographicCamera===!0),ee!==_&&(ee=_,Jn=!0,gi=!0)}if(Ae.needsLights&&(Qt.state.sunShadowMap.length>0&&je.setValue(L,"sunShadowMap",Qt.state.sunShadowMap,Be),Qt.state.directionalShadowMap.length>0&&je.setValue(L,"directionalShadowMap",Qt.state.directionalShadowMap,Be),Qt.state.spotShadowMap.length>0&&je.setValue(L,"spotShadowMap",Qt.state.spotShadowMap,Be),Qt.state.pointShadowMap.length>0&&je.setValue(L,"pointShadowMap",Qt.state.pointShadowMap,Be)),B.isSkinnedMesh){je.setOptional(L,B,"bindMatrix"),je.setOptional(L,B,"bindMatrixInverse");let xt=B.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),je.setValue(L,"boneTexture",xt.boneTexture,Be))}B.isBatchedMesh&&(je.setOptional(L,B,"batchingTexture"),je.setValue(L,"batchingTexture",B._matricesTexture,Be),je.setOptional(L,B,"batchingIdTexture"),je.setValue(L,"batchingIdTexture",B._indirectTexture,Be),je.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&je.setValue(L,"batchingColorTexture",B._colorsTexture,Be));let ln=W.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&A.update(B,W,jt),(Jn||Ae.receiveShadow!==B.receiveShadow)&&(Ae.receiveShadow=B.receiveShadow,je.setValue(L,"receiveShadow",B.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&P.environment!==null&&(Rt.envMapIntensity.value=P.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=yg()),Jn){if(je.setValue(L,"toneMappingExposure",C.toneMappingExposure),Ae.needsLights&&qs(Rt,gi),ge&&O.fog===!0&&ue.refreshFogUniforms(Rt,ge),ue.refreshMaterialUniforms(Rt,O,Me,Ce,T.state.transmissionRenderTarget[_.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let xt=y,Ot=0;for(let Cn of T.state.lightProbeGridArray)Cn.texture!==null&&(xt.textures[Ot]=Cn.texture,xt.min[Ot]=Cn.boundingBox.min,xt.max[Ot]=Cn.boundingBox.max,xt.resolution[Ot]=Cn.resolution,xt.intensity[Ot]=Cn.intensity,Ot++);for(let Cn in xt)xt[Cn].length=Ot;Rt.probesSH.value=xt.textures,Rt.probesMin.value=xt.min,Rt.probesMax.value=xt.max,Rt.probesResolution.value=xt.resolution,Rt.probesIntensity.value=xt.intensity}ks.upload(L,Xs(Ae),Rt,Be)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(ks.upload(L,Xs(Ae),Rt,Be),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&je.setValue(L,"center",B.center),je.setValue(L,"modelViewMatrix",B.modelViewMatrix),je.setValue(L,"normalMatrix",B.normalMatrix),je.setValue(L,"modelMatrix",B.matrixWorld),O.uniformsGroups!==void 0){let xt=O.uniformsGroups;for(let Ot=0,Cn=xt.length;Ot<Cn;Ot++){let Ys=xt[Ot];_e.update(Ys,jt),_e.bind(Ys,jt)}}return jt}function qs(_,P){_.ambientLightColor.needsUpdate=P,_.sunLights.needsUpdate=P,_.sunLightShadows.needsUpdate=P,_.directionalLights.needsUpdate=P,_.directionalLightShadows.needsUpdate=P,_.pointLights.needsUpdate=P,_.pointLightShadows.needsUpdate=P,_.spotLights.needsUpdate=P,_.spotLightShadows.needsUpdate=P,_.rectAreaLights.needsUpdate=P,_.hemisphereLights.needsUpdate=P}function Fr(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(_,P,W){let O=Oe.get(_);O.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Oe.get(_.texture).__webglTexture=P,Oe.get(_.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:W,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,P){let W=Oe.get(_);W.__webglFramebuffer=P,W.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(_,P=0,W=0){j=_,Z=P,H=W;let O=null,B=!1,ge=!1;if(_){let fe=Oe.get(_);if(fe.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(L.FRAMEBUFFER,fe.__webglFramebuffer),se.copy(_.viewport),Ee.copy(_.scissor),Ve=_.scissorTest,he.viewport(se),he.scissor(Ee),he.setScissorTest(Ve),Y=-1;return}else if(fe.__webglFramebuffer===void 0)Be.setupRenderTarget(_);else if(fe.__hasExternalTextures)Be.rebindTextures(_,Oe.get(_.texture).__webglTexture,Oe.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Fe=_.depthTexture;if(fe.__boundDepthTexture!==Fe){if(Fe!==null&&Oe.has(Fe)&&(_.width!==Fe.image.width||_.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(_)}}let ve=_.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(ge=!0);let Le=Oe.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Le[P])?O=Le[P][W]:O=Le[P],B=!0):_.samples>0&&Be.useMultisampledRTT(_)===!1?O=Oe.get(_).__webglMultisampledFramebuffer:Array.isArray(Le)?O=Le[W]:O=Le,se.copy(_.viewport),Ee.copy(_.scissor),Ve=_.scissorTest}else se.copy(Ue).multiplyScalar(Me).round(),Ee.copy(ct).multiplyScalar(Me).round(),Ve=yt;if(W!==0&&(O=I),he.bindFramebuffer(L.FRAMEBUFFER,O)&&he.drawBuffers(_,O),he.viewport(se),he.scissor(Ee),he.setScissorTest(Ve),B){let fe=Oe.get(_.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+P,fe.__webglTexture,W)}else if(ge){let fe=P;for(let ve=0;ve<_.textures.length;ve++){let Le=Oe.get(_.textures[ve]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+ve,Le.__webglTexture,W,fe)}}else if(_!==null&&W!==0){let fe=Oe.get(_.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,fe.__webglTexture,W)}Y=-1};function mi(_){let P=Oe.get(_);return(P.__readFormat!==_.format||P.__readType!==_.type)&&(P.__readFormat=_.format,P.__readType=_.type,P.__formatReadable=tt.textureFormatReadable(_.format),P.__typeReadable=tt.textureTypeReadable(_.type)),P}this.readRenderTargetPixels=function(_,P,W,O,B,ge,Te,fe=0){if(!(_&&_.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Oe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Te!==void 0&&(ve=ve[Te]),Array.isArray(ve)&&(ve=ve[0]),ve){let Le=he.getBoundFramebuffer(L.READ_FRAMEBUFFER);he.bindFramebuffer(L.READ_FRAMEBUFFER,ve);try{let Fe=_.textures[fe],Je=Fe.format,Re=Fe.type;_.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+fe);let qe=mi(Fe);if(qe.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=_.width-O&&W>=0&&W<=_.height-B&&L.readPixels(P,W,O,B,le.convert(Je),le.convert(Re),ge)}finally{he.bindFramebuffer(L.READ_FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(_,P,W,O,B,ge,Te,fe=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Oe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Te!==void 0&&(ve=ve[Te]),Array.isArray(ve)&&(ve=ve[0]),ve)if(P>=0&&P<=_.width-O&&W>=0&&W<=_.height-B){let Le=he.getBoundFramebuffer(L.READ_FRAMEBUFFER);he.bindFramebuffer(L.READ_FRAMEBUFFER,ve);let Fe=_.textures[fe],Je=Fe.format,Re=Fe.type;_.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+fe);let qe=mi(Fe);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Tt),L.bufferData(L.PIXEL_PACK_BUFFER,ge.byteLength,L.STREAM_READ),L.readPixels(P,W,O,B,le.convert(Je),le.convert(Re),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(L.READ_FRAMEBUFFER,Le);let mt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await gu(L,mt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Tt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ge),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Tt),L.deleteSync(mt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,P=null,W=0){let O=Math.pow(2,-W),B=Math.floor(_.image.width*O),ge=Math.floor(_.image.height*O),Te=P!==null?P.x:0,fe=P!==null?P.y:0;Be.setTexture2D(_,0),he.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,Te,fe,B,ge),he.unbindTexture()},this.copyTextureToTexture=function(_,P,W=null,O=null,B=0,ge=0){let Te,fe,ve,Le,Fe,Je,Re,qe,Tt,mt=_.isCompressedTexture?_.mipmaps[ge]:_.image;if(W!==null)Te=W.max.x-W.min.x,fe=W.max.y-W.min.y,ve=W.isBox3?W.max.z-W.min.z:1,Le=W.min.x,Fe=W.min.y,Je=W.isBox3?W.min.z:0;else{let je=Math.pow(2,-B);Te=Math.floor(_.width*je),fe=Math.floor(_.height*je),_.isDataArrayTexture?ve=mt.depth:_.isData3DTexture?ve=Math.floor(mt.depth*je):ve=1,Le=0,Fe=0,Je=0}O!==null?(Re=O.x,qe=O.y,Tt=O.z):(Re=0,qe=0,Tt=0);let vt=le.convert(P.format),Kt=le.convert(P.type),Ae;P.isData3DTexture?(Be.setTexture3D(P,0),Ae=L.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Be.setTexture2DArray(P,0),Ae=L.TEXTURE_2D_ARRAY):(Be.setTexture2D(P,0),Ae=L.TEXTURE_2D),he.activeTexture(L.TEXTURE0),he.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,P.flipY),he.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),he.pixelStorei(L.UNPACK_ALIGNMENT,P.unpackAlignment);let Qt=he.getParameter(L.UNPACK_ROW_LENGTH),rt=he.getParameter(L.UNPACK_IMAGE_HEIGHT),$n=he.getParameter(L.UNPACK_SKIP_PIXELS),jt=he.getParameter(L.UNPACK_SKIP_ROWS),ds=he.getParameter(L.UNPACK_SKIP_IMAGES);he.pixelStorei(L.UNPACK_ROW_LENGTH,mt.width),he.pixelStorei(L.UNPACK_IMAGE_HEIGHT,mt.height),he.pixelStorei(L.UNPACK_SKIP_PIXELS,Le),he.pixelStorei(L.UNPACK_SKIP_ROWS,Fe),he.pixelStorei(L.UNPACK_SKIP_IMAGES,Je);let Jn=_.isDataArrayTexture||_.isData3DTexture,gi=P.isDataArrayTexture||P.isData3DTexture;if(_.isDepthTexture){let je=Oe.get(_),Rt=Oe.get(P),ln=Oe.get(je.__renderTarget),xt=Oe.get(Rt.__renderTarget);he.bindFramebuffer(L.READ_FRAMEBUFFER,ln.__webglFramebuffer),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Ot=0;Ot<ve;Ot++)Jn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Oe.get(_).__webglTexture,B,Je+Ot),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Oe.get(P).__webglTexture,ge,Tt+Ot)),L.blitFramebuffer(Le,Fe,Le+Te,Fe+fe,Re,qe,Re+Te,qe+fe,L.DEPTH_BUFFER_BIT,L.NEAREST);he.bindFramebuffer(L.READ_FRAMEBUFFER,null),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||_.isRenderTargetTexture||Oe.has(_)){let je=Oe.get(_),Rt=Oe.get(P);he.bindFramebuffer(L.READ_FRAMEBUFFER,k),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,G);for(let ln=0;ln<ve;ln++)Jn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,je.__webglTexture,B,Je+ln):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,je.__webglTexture,B),gi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Rt.__webglTexture,ge,Tt+ln):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Rt.__webglTexture,ge),B!==0?L.blitFramebuffer(Le,Fe,Le+Te,Fe+fe,Re,qe,Re+Te,qe+fe,L.COLOR_BUFFER_BIT,L.NEAREST):gi?L.copyTexSubImage3D(Ae,ge,Re,qe,Tt+ln,Le,Fe,Te,fe):L.copyTexSubImage2D(Ae,ge,Re,qe,Le,Fe,Te,fe);he.bindFramebuffer(L.READ_FRAMEBUFFER,null),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else gi?_.isDataTexture||_.isData3DTexture?L.texSubImage3D(Ae,ge,Re,qe,Tt,Te,fe,ve,vt,Kt,mt.data):P.isCompressedArrayTexture?L.compressedTexSubImage3D(Ae,ge,Re,qe,Tt,mt.width,mt.height,ve,vt,mt.data):L.texSubImage3D(Ae,ge,Re,qe,Tt,Te,fe,ve,vt,Kt,mt):_.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ge,Re,qe,Te,fe,vt,Kt,mt.data):_.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ge,Re,qe,mt.width,mt.height,vt,mt.data):L.texSubImage2D(L.TEXTURE_2D,ge,Re,qe,Te,fe,vt,Kt,mt);he.pixelStorei(L.UNPACK_ROW_LENGTH,Qt),he.pixelStorei(L.UNPACK_IMAGE_HEIGHT,rt),he.pixelStorei(L.UNPACK_SKIP_PIXELS,$n),he.pixelStorei(L.UNPACK_SKIP_ROWS,jt),he.pixelStorei(L.UNPACK_SKIP_IMAGES,ds),ge===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&L.generateMipmap(Ae),he.unbindTexture()},this.initRenderTarget=function(_){Oe.get(_).__webglFramebuffer===void 0&&Be.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Be.setTextureCube(_,0):_.isData3DTexture?Be.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Be.setTexture2DArray(_,0):Be.setTexture2D(_,0),he.unbindTexture()},this.resetState=function(){Z=0,H=0,j=null,he.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var Lt=`
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler3D;
uniform float uT, uDawn, uUnder, uCinI, uFlash;
uniform vec3 uMoon, uSun, uKeyDir, uKeyCol, uCin, uCam, uFlashP;
uniform vec2 uRes;
#define PI 3.14159265
#define sat(x) clamp(x, 0.0, 1.0)
const vec3 EMBER = vec3(1.0, 0.42, 0.115);
uint pcg(uint v) { uint s = v * 747796405u + 2891336453u; uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u; return (w >> 22u) ^ w; }
float hu(uint v) { return float(pcg(v)) * (1.0 / 4294967295.0); }
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 h22(vec2 p) { float n = h21(p); return vec2(n, h21(p + n * 17.3)); }
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float a = 0.5, r = 0.0; for (int i = 0; i < 5; i++) { r += a * vn(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.1; a *= 0.5; } return r; }
`,as=`
#define HAS_SKY
float starLayer(vec3 d, float k, float cut) {
  vec3 a = abs(d); vec2 q; float f;
  if (a.y > a.x && a.y > a.z) { q = d.xz / a.y; f = 1.0; } else if (a.x > a.z) { q = d.zy / a.x; f = 2.0; } else { q = d.xy / a.z; f = 3.0; }
  q = q * k + f * 71.0; vec2 c = floor(q); float h = h21(c + 0.5);
  if (h < cut) return 0.0;
  vec2 o = h22(c + 9.7) - 0.5; float r = length(fract(q) - 0.5 - o * 0.7);
  float b = pow(h21(c + 3.3), 6.0) * 2.2 + 0.18;
  return b * smoothstep(0.11, 0.0, r) * (0.75 + 0.25 * sin(uT * (1.0 + 3.0 * h21(c + 5.0)) + h * 90.0));
}
vec3 skyN(vec3 d, float q) {
  float y = max(d.y, 0.0);
  vec3 c = mix(vec3(0.0125, 0.0215, 0.0345), vec3(0.0014, 0.0028, 0.0070), pow(sat(y * 1.5), 0.45));
  float m = max(dot(d, uMoon), 0.0);
  c += vec3(0.55, 0.70, 1.0) * (0.022 * pow(m, 5.0) + 0.10 * pow(m, 70.0) + 0.9 * pow(m, 1500.0));
  if (q > -0.5) c += vec3(1.0, 1.05, 1.15) * 9.0 * smoothstep(0.99972, 0.99984, m); else c -= vec3(0.55, 0.70, 1.0) * 0.85 * pow(m, 1500.0);
  if (q > 0.5) {
    float band = exp(-pow((dot(d, normalize(vec3(0.5, 0.55, 0.65)))) * 3.2, 2.0));
    float mw = band * fbm(d.xy * 5.0 + d.z * 3.0);
    c += vec3(0.020, 0.024, 0.036) * mw * smoothstep(0.02, 0.4, y);
    c += vec3(0.80, 0.90, 1.1) * (starLayer(d, 90.0, 0.955 - 0.03 * band) + 0.45 * starLayer(d, 190.0, 0.95 - 0.06 * band)) * smoothstep(0.02, 0.22, y);
    float az = atan(d.x, -d.z);
    float bank = fbm(vec2(az * 5.0 + uT * 0.004, y * 26.0)) * fbm(vec2(az * 11.0 - 4.0, y * 40.0 + 7.0));
    float w = smoothstep(0.17, 0.42, bank) * smoothstep(0.20, 0.02, y);
    c = mix(c, vec3(0.018, 0.027, 0.041) * (0.5 + 1.3 * bank) + vec3(0.03, 0.04, 0.06) * pow(sat(dot(normalize(d.xz + 1e-5), normalize(uMoon.xz)) * 0.5 + 0.5), 3.0), w * 0.75);
  }
  return c;
}
vec3 skyD(vec3 d, float q) {
  float y = max(d.y, 0.0);
  float s = max(dot(d, uSun), 0.0), az = pow(dot(normalize(d.xz + 1e-5), normalize(uSun.xz)) * 0.5 + 0.5, 4.0);
  vec3 hz = mix(vec3(0.135, 0.125, 0.195), vec3(0.98, 0.38, 0.105), az);
  vec3 md = mix(vec3(0.072, 0.090, 0.185), vec3(0.40, 0.205, 0.185), az);
  vec3 c = mix(hz, md, smoothstep(0.0, 0.17, y)); c = mix(c, vec3(0.022, 0.044, 0.125), smoothstep(0.06, 0.55, y));
  c += vec3(1.0, 0.46, 0.15) * (0.32 * pow(s, 9.0) + 0.8 * pow(s, 80.0));
  if (q > -0.5) c += vec3(1.0, 0.70, 0.38) * 3.0 * pow(s, 1400.0) + vec3(1.0, 0.78, 0.50) * 42.0 * smoothstep(0.99982, 0.99990, s);
  if (q > 0.5) {
    vec2 p = d.xz / (y + 0.10); float f = fbm(p * vec2(0.9, 2.1) + vec2(uT * 0.006, 2.0)); f *= fbm(p * vec2(2.6, 5.0) - 4.0) * 1.7;
    float w = smoothstep(0.26, 0.62, f) * smoothstep(0.03, 0.16, y);
    c = mix(c, mix(vec3(0.24, 0.17, 0.24), vec3(1.7, 0.72, 0.32), pow(s, 2.2)) * (0.55 + f), w * 0.72);
    float a2 = atan(d.x, -d.z), b = fbm(vec2(a2 * 7.0, y * 34.0 + 3.0)); w = smoothstep(0.5, 0.68, b) * smoothstep(0.13, 0.03, y);
    c = mix(c, mix(vec3(0.13, 0.11, 0.17), vec3(0.75, 0.27, 0.12), az), w * 0.65);
  }
  return c;
}
vec3 sky(vec3 d, float q) {
  vec3 a = vec3(0.0), b = vec3(0.0);
  if (uDawn < 0.998) a = skyN(d, q);
  if (uDawn > 0.002) b = skyD(d, q);
  return mix(a, b, uDawn < 0.002 ? 0.0 : uDawn > 0.998 ? 1.0 : uDawn);
}
`,vn=`
uniform float uSwell; uniform sampler2D uRip, uCaus;
const vec3 RIPC = vec3(0.0, 20.0, 72.0);
vec3 waveH(vec2 x, int n) {
  vec2 g = vec2(0.0); float h = 0.0, k = 0.16, a = 0.115, th = 0.6;
  for (int i = 0; i < n; i++) {
    vec2 d = vec2(cos(th), sin(th)); float ph = dot(d, x) * k + uT * sqrt(9.8 * k) * 0.62 + float(i) * 1.7;
    float s = exp(sin(ph) - 1.0), c = s * cos(ph);
    h += a * (s - 0.45); g += d * (a * c * k); x -= d * c * a * 0.9;
    th += 2.399; k *= 1.31; a *= 0.745;
  }
  return vec3(g, h) * uSwell;
}
vec2 ripUV(vec2 x) { return (x - RIPC.xy) / RIPC.z + 0.5; }
float ripW(vec2 u) { vec2 e = smoothstep(vec2(0.5), vec2(0.42), abs(u - 0.5)); return e.x * e.y; }
const vec3 ABSORB = vec3(0.056, 0.030, 0.026);
vec3 waterIn(vec3 d, float depth) {
  vec3 top = mix(vec3(0.022, 0.150, 0.215), vec3(0.050, 0.33, 0.39), uDawn);
  float up = d.y * 0.5 + 0.5;
  vec3 c = top * exp(-max(depth, 0.0) * mix(vec3(0.16, 0.070, 0.055), vec3(0.10, 0.055, 0.050), uDawn)) * (0.12 + 0.88 * pow(up, 2.4));
  c += top * 1.4 * exp(-max(depth, 0.0) * 0.06) * pow(max(dot(d, normalize(uKeyDir + vec3(0, 0.9, 0))), 0.0), 7.0);
  return c * 0.62 + vec3(0.0010, 0.0062, 0.0118) * (0.5 + 0.8 * up);
}
vec3 cinderGlow(vec3 ro, vec3 rd, float t, float k) {
  vec3 q = ro - uCin; float b = dot(rd, q), c = dot(q, q), s = 1.0 / sqrt(max(c - b * b, 0.02));
  float l = s * (atan((t + b) * s) - atan(b * s)); return EMBER * uCinI * l * k * exp(-uUnder * 0.42 / s);
}
vec3 medium(vec3 col, vec3 P) {
  vec3 v = P - uCam; float t = length(v); v /= t;
  if (uUnder > 0.5) {
    vec3 T = exp(-ABSORB * t); col = col * T + waterIn(v, -uCam.y - v.y * min(t, 22.0) * 0.5) * (1.0 - exp(-t * 0.050));
    return col;
  }
  #ifdef HAS_SKY
  float f = 1.0 - exp(-t * t * 0.0000022); col = mix(col, sky(normalize(vec3(v.x, 0.012, v.z)), 0.0), f);
  #endif
  return col;
}
float caustic(vec3 P) {
  vec2 q = P.xz + uKeyDir.xz / max(uKeyDir.y + 0.75, 0.3) * P.y; return texture(uCaus, q * 0.062).r;
}
`,os=`
uniform sampler2D uTrail; uniform float uLen, uScale;
void pathAt(float s, out vec3 P, out vec3 T, out vec3 U) {
  float f = clamp(s * uScale / uLen, 0.0, 1.0) * 126.999; int i = int(f); f -= float(i);
  P = mix(texelFetch(uTrail, ivec2(i, 0), 0).xyz, texelFetch(uTrail, ivec2(i + 1, 0), 0).xyz, f);
  T = normalize(mix(texelFetch(uTrail, ivec2(i, 1), 0).xyz, texelFetch(uTrail, ivec2(i + 1, 1), 0).xyz, f));
  U = mix(texelFetch(uTrail, ivec2(i, 2), 0).xyz, texelFetch(uTrail, ivec2(i + 1, 2), 0).xyz, f); U = normalize(U - T * dot(T, U));
}
vec3 body(float s, vec3 off, out vec3 T, out vec3 U) {
  vec3 P; pathAt(s, P, T, U); return P + (cross(T, U) * off.x + U * off.y - T * off.z) * uScale;
}
vec3 legSwing(vec3 off, float w, float id) {
  float a = w * (0.42 + 0.20 * sin(uT * 1.6 + id * 1.9)); float c = cos(a), s = sin(a);
  vec2 h = vec2(-0.05, 0.0), q = off.yz - h; return vec3(off.x, h + vec2(c * q.x + s * q.y, -s * q.x + c * q.y));
}
`,di="in vec3 position; out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }";var en=(i=0,e=0,t=0)=>new z(i,e,t),rn=128,Do=class{constructor(e,t){this.scale=t,this.len=e*t,this.data=new Float32Array(rn*4*3),this.tex=new Un(this.data,rn,3,Wt,Gt),this.tex.needsUpdate=!0,this.p=en(),this.dir=en(0,0,1),this.up=en(0,1,0),this.speed=4,this.pts=[],this.t=0,this.P=[],this.T=[],this.U=[];for(let n=0;n<rn;n++)this.P.push(en()),this.T.push(en()),this.U.push(en())}reset(e,t){this.p.copy(e),this.dir.copy(t).normalize(),this.pts.length=0;for(let n=0;n<300;n++)this.pts.push({p:e.clone().addScaledVector(this.dir,-n*.14),u:en(0,1,0)})}step(e,t,n){let s=en().subVectors(e,this.p),r=s.length();this.t+=t;let a=Math.min(n.max,Math.max(n.min,r*n.gain));if(this.speed+=(a-this.speed)*(1-Math.exp(-t*2.2)),r>.001){s.multiplyScalar(1/r);let o=zs.clamp(this.dir.dot(s),-1,1),l=Math.acos(o),c=(n.turn+this.speed*.045)*t;if(l>1e-4){let g=en().crossVectors(this.dir,s);g.lengthSq()<1e-8&&g.set(0,1,0),this.dir.applyAxisAngle(g.normalize(),Math.min(l,c)*(l>.35?1:l/.35)).normalize()}let h=en().crossVectors(this.dir,en(0,1,0)),f=h.length(),d=this.up.addScaledVector(this.dir,-this.up.dot(this.dir)).normalize();if(f>.05){let g=en().crossVectors(h,this.dir).normalize(),v=en().crossVectors(this.dir,s).dot(g);g.addScaledVector(h.normalize(),zs.clamp(-v*1.1,-.75,.75)).normalize(),d.lerp(g,(1-Math.exp(-t*2.4))*Math.min(1,f*1.6)).normalize()}}if(this.p.addScaledVector(this.dir,this.speed*t),!this.pts.length||this.pts[0].p.distanceToSquared(this.p)>.0196){let o=this.pts.length>420?this.pts.pop():{p:en(),u:en()};o.p.copy(this.p),o.u.copy(this.up),this.pts.unshift(o)}}write(e){let t=this.len/(rn-1),n=en(),s=en(),r=0,a=0,o=this.p,l=this.up,c=o.distanceTo(this.pts[0].p);for(let f=0;f<rn;f++){let d=f*t;for(;a+c<d&&r<this.pts.length-1;)a+=c,o=this.pts[r].p,l=this.pts[r].u,r++,c=o.distanceTo(this.pts[r].p);let g=c>1e-6?Math.min(1,(d-a)/c):0;this.P[f].lerpVectors(o,this.pts[r].p,g),this.U[f].lerpVectors(l,this.pts[r].u,g).normalize()}for(let f=0;f<3;f++)for(let d=1;d<rn-1;d++)n.copy(this.P[d-1]).add(this.P[d+1]).multiplyScalar(.5),this.P[d].lerp(n,.5);for(let f=0;f<rn;f++)this.T[f].subVectors(this.P[Math.min(f+1,rn-1)],this.P[Math.max(f-1,0)]).normalize();for(let f=0;f<rn;f++){let d=f/(rn-1),g=e*Math.min(1,d*3.2)*(.35+.65*d),v=d*13.5-this.t*2.5;n.crossVectors(this.T[f],this.U[f]).normalize(),s.copy(this.P[f]).addScaledVector(n,Math.sin(v)*g).addScaledVector(this.U[f],Math.cos(v*.83+1)*g*.65),this.P[f].copy(s)}for(let f=0;f<rn;f++)this.T[f].subVectors(this.P[Math.min(f+1,rn-1)],this.P[Math.max(f-1,0)]).normalize();let h=this.data;for(let f=0;f<rn;f++){let d=this.U[f].addScaledVector(this.T[f],-this.U[f].dot(this.T[f])).normalize();h.set([this.P[f].x,this.P[f].y,this.P[f].z,0],f*4),h.set([this.T[f].x,this.T[f].y,this.T[f].z,0],(rn+f)*4),h.set([d.x,d.y,d.z,0],(2*rn+f)*4)}this.tex.needsUpdate=!0}local(e,t,n){let s=Math.min(rn-1.001,e*this.scale/this.len*(rn-1)),r=Math.floor(s),a=s-r,o=this.P[r],l=this.T[r],c=this.U[r],h=en().crossVectors(l,c);return n.copy(o).lerp(this.P[r+1],a).addScaledVector(h,t.x*this.scale).addScaledVector(c,t.y*this.scale).addScaledVector(l,-t.z*this.scale)}};async function nh(i){let e=await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),t=new Uint32Array(e,0,1)[0],n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s=4+t,r={int16:Int16Array,int8:Int8Array,uint16:Uint16Array,uint8:Uint8Array,uint32:Uint32Array},a={};for(let o in n){let[l,c,h]=n[o];a[o]=new r[c](e,s+l,h)}return a}var Mg=`${Lt}${os}
uniform mat4 projectionMatrix, viewMatrix; uniform float uMirror, uShadow; uniform mat4 uShM;
in vec4 aPos, aNrm, aLeg;
#ifdef HAIR
in vec2 aUv;
#else
in vec4 aCol;
#endif
out vec3 vP, vN, vOff, vT; out float vS, vLeg, vHead; out vec4 vCol; out vec2 vU;
void main() {
  float s = (aPos.x * 0.5 + 0.5) * 16.0; vec3 off = aPos.yzw * 3.0; vec3 nr = aNrm.xyz; float w = aLeg.x, id = floor(aLeg.y * 255.0 / 60.0 + 0.5);
  vOff = off; vS = s; vLeg = w; vHead = aNrm.w;
  if (w > 0.01) { off = legSwing(off, w, id); nr = legSwing(nr, w, id); }
  #ifdef HAIR
  float r = aLeg.w * 1.3, fl = smoothstep(0.16, 0.9, r) * (1.0 - w);
  float ph = uT * 3.1 - s * 2.2 + off.x * 3.0;
  off += vec3(sin(ph), 0.6 * cos(ph * 0.8 + 1.3), 0.4 * sin(ph * 0.6)) * fl * 0.16;
  vU = aUv; vCol = vec4(1.0);
  #else
  vCol = aCol; vU = vec2(0.0);
  #endif
  vec3 T, U; vec3 p = body(s, off, T, U); vec3 R = cross(T, U);
  vP = p; vN = normalize(R * nr.x + U * nr.y - T * nr.z); vT = T;
  if (uMirror > 0.5) p.y = -p.y;
  gl_Position = uShadow > 0.5 ? uShM * vec4(p, 1.0) : projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,Sg=`${Lt}${as}${vn}
in vec3 vP, vN, vOff, vT; in float vS, vLeg, vHead; in vec4 vCol; in vec2 vU;
uniform float uMirror, uShadow, uSolid, uSpirit, uScale; uniform mat4 uShM; uniform sampler2D uShT; uniform sampler3D uNoise;
layout(location = 0) out vec4 o;
vec3 lin(vec3 c) { return c * c * (c * 0.305306 + 0.682171) + c * 0.0125; }
float shadowAt(vec3 P, vec3 N) {
  vec4 q = uShM * vec4(P + N * 0.06, 1.0); vec3 c = q.xyz * 0.5 + 0.5; if (any(greaterThan(abs(c - 0.5), vec3(0.498)))) return 1.0;
  float a = ign(gl_FragCoord.xy) * 6.283, r = 0.0; mat2 m = mat2(cos(a), sin(a), -sin(a), cos(a));
  for (int i = 0; i < 6; i++) { float f = (float(i) + 0.5) / 6.0; vec2 d = m * vec2(cos(float(i) * 2.4), sin(float(i) * 2.4)) * sqrt(f) * 0.0022; r += step(c.z - 0.0022, texture(uShT, c.xy + d).r); }
  return r / 6.0;
}
vec2 cell3(vec3 p) {
  vec3 i = floor(p), f = p - i; float a = 9.0, b = 9.0;
  for (int k = 0; k < 27; k++) { vec3 g = vec3(k % 3, (k / 3) % 3, k / 9) - 1.0; vec3 c = i + g; float h = h21(c.xy + c.z * 37.1);
    vec3 r = g + vec3(h, fract(h * 57.3), fract(h * 113.7)) * 0.85 - f; float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; }
  return sqrt(vec2(a, b));
}
void main() {
  if (uMirror > 0.5 && vP.y < 0.0) discard;
  float diss = texture(uNoise, vec3(vOff.xy * 0.35, vS * 0.11)).r * 0.75 + texture(uNoise, vec3(vOff * 1.1 + vS)).g * 0.25;
  float gone = 1.0 - uSolid; float edge = diss - gone * 1.08 + 0.04;
  #ifdef HAIR
  float u = vU.x * 34.0, si = floor(u), hs = h21(vec2(si, 3.0)), hl = h21(vec2(si, 9.0));
  float v = vU.y, wd = mix(0.95, 0.10, smoothstep(0.05, 1.0, v / mix(0.62, 1.0, hl)));
  float a = smoothstep(0.0, max(fwidth(u) * 0.9, 0.02), wd * 0.5 - abs(fract(u) - 0.5 + (hs - 0.5) * 0.3 * v)); a *= step(v, mix(0.62, 1.0, hl));
  a = mix(a, wd * 0.8, sat(fwidth(u) - 0.55));
  if (a < 0.3) discard;
  #else
  float a = 1.0;
  #endif
  if (uSpirit < 0.02 && edge < 0.0) discard;
  if (uShadow > 0.5) { o = vec4(1.0); return; }
  vec3 V = normalize(uCam - vP), N = normalize(vN); if (dot(N, V) < 0.0) N = -N;
  vec3 alb; float rough, spec = 0.05, met = 0.0, ao = 1.0; vec3 em = vec3(0.0);
  #ifdef HAIR
  alb = mix(vec3(0.115, 0.135, 0.165), vec3(0.60, 0.63, 0.67), smoothstep(0.0, 0.95, v)) * (0.62 + 0.6 * hs); rough = 0.5; ao = mix(0.35, 1.0, smoothstep(0.0, 0.5, v));
  #else
  alb = lin(vCol.rgb); float warm = sat((alb.r - alb.b) / (alb.r + 0.02) * 1.8), dist = length(uCam - vP);
  float rad = length(vOff.xy), fade = smoothstep(46.0, 10.0, dist), h = 0.0, hi = 0.0;
  if (vLeg < 0.35 && vHead < 0.55 && vS > 0.02 && rad < 0.36) {
    float ph = atan(vOff.x, vOff.y);
    if (abs(ph) > 2.25) { float k = vS / 0.105; float f = fract(k); h = smoothstep(0.0, 0.22, f) * (1.0 - 0.55 * f); hi = 1.0; }
    else { float k = 15.0; vec2 q = vec2(ph * k / 3.14159, vS / 0.098); float row = floor(q.y); q.x += mod(row, 2.0) * 0.5; vec2 f = vec2(fract(q.x) - 0.5, fract(q.y));
      vec2 g = f; float d1 = length(vec2(g.x * 1.15, (g.y - 0.15) * 0.92)); vec2 g2 = vec2(fract(q.x + 0.5) - 0.5, f.y + 1.0); float d2 = length(vec2(g2.x * 1.15, (g2.y - 0.15) * 0.92));
      h = d1 < 0.72 ? 1.0 - 0.75 * d1 : 0.42 - 0.3 * (d2 - 0.72); hi = h21(vec2(floor(q.x), row)); }
    alb *= 0.45 + 0.85 * h; alb *= 0.82 + 0.36 * hi; ao = 0.35 + 0.65 * h;
  } else { vec2 c = cell3(vec3(vOff.xy, vOff.z - vS) * (vHead > 0.55 ? 19.0 : 13.0)); h = smoothstep(0.0, 0.42, c.y - c.x) * 0.55; float g = mix(1.0, 0.35, warm); alb *= mix(1.0, 0.45 + 1.0 * h, g); h *= g * 0.8; ao = mix(1.0, 0.5 + 0.9 * h, g); }
  vec3 dx = dFdx(vP), dy = dFdy(vP), r1 = cross(dy, N), r2 = cross(N, dx); float det = dot(dx, r1);
  vec3 gr = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2); float am = clamp(fade, 0.0, 1.0) * (1.0 - sat(fwidth(h) * 1.1));
  vec3 bn = abs(det) * N - gr * 0.030 * uScale * am; float bl = dot(bn, bn); if (bl > 1e-22) N = bn / sqrt(bl);
  rough = mix(0.36, 0.26, warm); spec = mix(0.05, 0.16, warm); met = warm * 0.75;
  vec3 dN = fwidth(N); rough = sqrt(sqrt(min(pow(rough, 4.0) + min(dot(dN, dN) * 0.35, 0.30), 1.0)));
  float e = vCol.a; em = lin(vCol.rgb) * e * e * 7.0 * (1.0 + uCinI * 0.05);
  #endif
  vec3 key = uKeyCol; float sh = uUnder > 0.5 ? 1.0 : shadowAt(vP, N);
  if (uUnder > 0.5) { float d = max(-vP.y, 0.0); key *= exp(-d * 0.075) * (0.25 + 2.4 * caustic(vP)); }
  vec3 L = uKeyDir, H = normalize(L + V); float nl = max(dot(N, L), 0.0), nv = max(dot(N, V), 0.02);
  vec3 F0 = mix(vec3(spec), alb, met); float a2 = rough * rough; a2 *= a2;
  vec3 df = alb * (1.0 - met), c;
  #ifdef HAIR
  vec3 Td = normalize(vT + N * 0.12 * (hs - 0.5)); float th = dot(Td, H), hsp = pow(sqrt(max(1.0 - th * th, 0.0)), 42.0) * 0.5;
  float sl = sqrt(max(1.0 - pow(dot(Td, L), 2.0), 0.0)); c = key * sh * (df * sl * 0.42 + hsp * 0.35);
  c += key * sh * alb * pow(max(dot(-V, L), 0.0), 3.0) * 0.55;
  #else
  float nh = max(dot(N, H), 0.0), D = a2 / (PI * pow(nh * nh * (a2 - 1.0) + 1.0, 2.0)); vec3 F = F0 + (1.0 - F0) * pow(1.0 - max(dot(H, V), 0.0), 5.0);
  c = key * sh * nl * (df / PI * 1.6 + F * min(D, 14.0) * 0.28 / max(nl + nv, 0.12));
  #endif
  vec3 up = uUnder > 0.5 ? waterIn(vec3(0, 1, 0), -vP.y) * 1.6 : mix(vec3(0.030, 0.046, 0.075), vec3(0.24, 0.27, 0.42), uDawn);
  vec3 dn = uUnder > 0.5 ? waterIn(vec3(0, -1, 0), -vP.y) : mix(vec3(0.006, 0.010, 0.016), vec3(0.30, 0.17, 0.13), uDawn);
  c += (df + F0 * 0.5) * mix(dn, up, N.y * 0.5 + 0.5) * ao * 1.5;
  float fr = pow(1.0 - nv, 4.0); vec3 R = reflect(-V, N);
  vec3 env = uUnder > 0.5 ? waterIn(R, -vP.y) : sky(vec3(R.x, abs(R.y) + 0.03, R.z), -1.0); c += env * (F0 + fr * 0.55) * ao;
  vec3 lc = uCin - vP; float d2 = dot(lc, lc); vec3 lcn = lc / sqrt(d2); float wr = sat(dot(N, lcn) * 0.72 + 0.28);
  vec3 cl = EMBER * uCinI * 1.5 / (d2 + 0.45); if (uUnder > 0.5) cl *= exp(-ABSORB * sqrt(d2));
  float cs = pow(max(dot(N, normalize(lcn + V)), 0.0), 60.0);
  c += cl * (df * wr + F0 * cs * 4.0) * mix(0.55, 1.0, ao);
  vec3 fl = uFlashP - vP; c += vec3(0.6, 0.75, 1.0) * uFlash * (df * sat(dot(N, normalize(fl)) * 0.6 + 0.4)) * 60.0 / (dot(fl, fl) + 30.0);
  c += em;
  if (uSpirit > 0.0) {
    vec3 g = mix(vec3(0.05, 0.30, 0.52), vec3(0.35, 0.75, 1.0), fr); vec3 sp = g * (0.020 + 0.95 * fr * fr) + em * 0.6 + cl * 0.02;
    #ifdef HAIR
    sp *= 0.35;
    #endif
    c = mix(edge < 0.0 ? sp : c, sp, uSpirit * step(edge, 0.0));
  }
  float eg = smoothstep(0.075, 0.0, edge) * step(0.0, edge) * step(0.004, gone); vec3 egc = uUnder > 0.5 ? vec3(0.2, 0.75, 1.3) : EMBER * 2.5; c += egc * eg * 2.4;
  c = medium(c, vP); if (!(c.r + c.g + c.b < 400.0)) c = vec3(0.0);
  o = vec4(c, a);
}`;function ih(i,e,t){let n=(s,r)=>{let a=new It,o=(h,f,d)=>a.setAttribute(h,new Pt(f,d,!0));o("aPos",i[s+"_pos"],4),o("aNrm",i[s+"_nrm"],4),o("aLeg",i[s+"_leg"],4),r?o("aUv",i[s+"_uv"],2):o("aCol",i[s+"_col"],4),a.setIndex(new Pt(i[s+"_idx"],1));let l=new wt({glslVersion:At,vertexShader:Mg,fragmentShader:Sg,uniforms:e,side:sn,defines:r?{HAIR:1}:{}});r&&(l.alphaToCoverage=t.msaa>0);let c=new Ht(a,l);return c.frustumCulled=!1,c};return{skin:n("body",!1),hair:n("hair",!0)}}function sh(i,e){let t=e*e,n=new Float32Array(t*4),s=new Uint8Array(t*4),r=["body","hair"],a=[],o=[],l=0;r.forEach((p,m)=>{let E=i[p+"_pos"],R=i[p+"_idx"],y=1/32767;for(let w=0;w<R.length;w+=3){let T=R[w]*4,u=R[w+1]*4,b=R[w+2]*4,D=(G,Z)=>E[G+Z]*y*(Z?3:8),C=[0,1,2,3].map(G=>D(u,G)-D(T,G)),N=[0,1,2,3].map(G=>D(b,G)-D(T,G));C[3]-=C[0],N[3]-=N[0];let V=C[2]*N[3]-C[3]*N[2],I=C[3]*N[1]-C[1]*N[3],k=C[1]*N[2]-C[2]*N[1];l+=Math.sqrt(V*V+I*I+k*k)*(m?.22:1),a.push(l),o.push(m*16777216+w)}});let c=1234567,h=()=>{c=c+1831565813|0;let p=Math.imul(c^c>>>15,1|c);return p=p+Math.imul(p^p>>>7,61|p)^p,((p^p>>>14)>>>0)/4294967296},f=0,d=l/t,g=a.length,v=new Uint32Array(t);for(let p=0;p<t;p++)v[p]=p;for(let p=t-1;p>0;p--){let m=Math.floor(h()*(p+1)),E=v[p];v[p]=v[m],v[m]=E}for(let p=0;p<t;p++){let m=(p+h())*d;for(;f<g-1&&a[f]<m;)f++;let E=o[f]>=16777216,R=E?o[f]-16777216:o[f],y=E?"hair":"body",w=i[y+"_pos"],T=i[y+"_nrm"],u=i[y+"_leg"],b=i[y+"_idx"],D=b[R],C=b[R+1],N=b[R+2],V=h(),I=h();V+I>1&&(V=1-V,I=1-I);let k=1-V-I,G=v[p]*4;for(let Z=0;Z<4;Z++){let H=(w[D*4+Z]*k+w[C*4+Z]*V+w[N*4+Z]*I)/32767;n[G+Z]=Z?H*3:(H*.5+.5)*16}for(let Z=0;Z<3;Z++)s[G+Z]=Math.round(T[D*4+Z]*k+T[C*4+Z]*V+T[N*4+Z]*I+128);s[G+3]=Math.round(u[D*4]*.4)+(E?128:0)}let M=(p,m)=>{let E=new Un(p,e,e,Wt,m);return E.needsUpdate=!0,E};return{a:M(n,Gt),b:M(s,Yt)}}var Uo={c:new z(0,16.2,0),h:new z(25.263,18.474,18.868).multiplyScalar(.75)};async function bg(i){let e=new Image;e.src=i,await e.decode();let t=document.createElement("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d",{willReadFrequently:!0});return n.drawImage(e,0,0),{d:n.getImageData(0,0,e.width,e.height).data,w:e.width}}function Ir(i,e,t,n,s,r,a=0){for(let o=0;o<n;o++){let l=o%s*e,c=a+Math.floor(o/s)*t;for(let h=0;h<t;h++){let f=((c+h)*i.w+l)*4,d=(o*t+h)*e;for(let g=0;g<e;g++,f+=4,d++)r(d,i.d[f])}}}function No(i,e,t,n,s,r){let a=new Is(i,e,t,n);return a.format=s,a.type=Yt,a.minFilter=a.magFilter=kt,a.unpackAlignment=1,a.wrapS=a.wrapT=a.wrapR=r?Ti:In,a.needsUpdate=!0,a}async function rh(i,e){let t=["cloud_d","cloud_m","cloud_s","cloud_a","cloud_e","cloud_f","n"],n=await Promise.all(t.map(l=>bg(i+l+".webp").then(c=>(e(),c)))),s=new Uint8Array(27648*144);Ir(n[0],192,144,144,12,(l,c)=>{s[l]=c});let r=new Uint8Array(6912*72*4);for(let l=0;l<4;l++)Ir(n[1+l],96,72,72,12,(c,h)=>{r[c*4+l]=h});let a=new Uint8Array(6912*72);Ir(n[5],96,72,72,12,(l,c)=>{a[l]=c});let o=new Uint8Array(4096*64*2);return Ir(n[6],64,64,64,8,(l,c)=>{o[l*2]=c}),Ir(n[6],64,64,64,8,(l,c)=>{o[l*2+1]=c},512),{den:No(s,192,144,144,Ai),lit:No(r,96,72,72,Wt),dis:No(a,96,72,72,Ai),noi:No(o,64,64,64,ci,!0)}}var ah=`
in vec2 vUv; uniform sampler2D uDep; uniform mat4 uInvVP; uniform float uMirror; layout(location = 0) out vec4 o;
void ray(out vec3 ro, out vec3 rd, out float far) {
  float z = texture(uDep, vUv).r; vec4 a = uInvVP * vec4(vUv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0), b = uInvVP * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  ro = uCam; vec3 e = a.xyz / a.w, f = b.xyz / b.w; rd = normalize(f - ro); far = z >= 1.0 ? 900.0 : length(e - ro);
}`,ac=(i,e)=>new wt({glslVersion:At,vertexShader:di,uniforms:i,depthTest:!1,depthWrite:!1,defines:{STEPS:e},fragmentShader:`${Lt}${as}${vn}${ah}
uniform sampler3D uDen, uLit, uDis, uNoise; uniform vec3 uCC, uCH; uniform float uHome, uFade;
float hg(float c, float g) { float k = 1.0 + g * g - 2.0 * g * c; return (1.0 - g * g) / (k * sqrt(k)) * 0.25; }
void main() {
  vec3 ro, rd; float far; ray(ro, rd, far);
  if (uMirror > 0.5) { ro.y = -ro.y; rd.y = -rd.y; }
  vec3 inv = 1.0 / rd, t0 = (uCC - uCH - ro) * inv, t1 = (uCC + uCH - ro) * inv, mn = min(t0, t1), mx = max(t0, t1);
  float a = max(max(mn.x, mn.y), max(mn.z, 0.0)), b = min(min(mx.x, mx.y), min(mx.z, far)); 
  vec3 sum = vec3(0.0); float T = 1.0; float tw = 0.0, w = 0.0;
  if (b > a && uFade > 0.0) {
    float mu = dot(rd, uKeyDir), ph = mix(1.0, 0.72 + 1.3 * hg(mu, 0.62) + 0.35 * hg(mu, -0.25), mix(0.45, 1.0, uDawn));
    float t = a + ign(gl_FragCoord.xy) * 0.5, base = 0.26 + 0.0011 * a;
    vec3 amb = mix(vec3(0.021, 0.034, 0.060), vec3(0.115, 0.115, 0.215), uDawn), key = uKeyCol * ph * 0.62;
    for (int i = 0; i < STEPS; i++) {
      if (t > b || T < 0.012) break;
      vec3 p = ro + rd * t, q = (p - uCC) / uCH; vec3 wob = vec3(sin(p.y * 0.21 + uT * 0.23), sin(p.x * 0.17 + uT * 0.19), sin(p.x * 0.15 + p.y * 0.12 - uT * 0.21)) * 0.012;
      vec3 c = (q + wob) * 0.5 + 0.5;
      float sd = texture(uDis, c).r * 18.0;
      if (sd > 1.1) { t += sd * 0.72; continue; }
      float d = pow(texture(uDen, c).r, 1.43);
      float dt = base;
      if (d > 0.004) {
        vec2 n = texture(uNoise, p * 0.062 + vec3(0.0, -uT * 0.004, 0.0)).rg; float n2 = texture(uNoise, p * 0.21 + vec3(uT * 0.006)).g;
        float er = (1.0 - n.r) * 0.55 + (1.0 - n2) * 0.30; d = sat((d - er * 0.62 * (1.0 - d * 0.75)) * 1.9);
        if (d > 0.003) {
          vec4 L = texture(uLit, c); L *= L; float sg = d * 3.4 * uFade, st = exp(-sg * dt);
          float lk = mix(pow(L.r, 1.25), L.g, uDawn); float edge = 1.0 - exp(-d * 5.0 - 0.35);
          vec3 S = key * lk * mix(1.0, edge, 0.35) + amb * L.b + vec3(0.42, 0.27, 0.36) * uDawn * L.r * 0.95;
          vec3 v = uCin - p; float r2 = dot(v, v);
          S += EMBER * uCinI * (L.a * 0.62 * uHome + (1.0 - uHome * 0.75) * L.b * 1.5 / (r2 + 3.0));
          v = uFlashP - p; S += vec3(0.62, 0.74, 1.0) * uFlash * 34.0 * exp(-0.13 * length(v)) / (dot(v, v) + 16.0) * (0.35 + L.b);
          sum += T * S * (1.0 - st); w += T * (1.0 - st); tw += t * T * (1.0 - st); T *= st;
        }
      }
      t += dt * (d > 0.003 ? 1.0 : 1.35);
    }
  }
  if (w > 1e-3) { vec3 m = medium(sum / w, uCam + (uMirror > 0.5 ? vec3(rd.x, -rd.y, rd.z) : rd) * (tw / w)) ; sum = m * w; }
  if (uMirror < 0.5) sum += cinderGlow(ro, rd, min(far, 400.0), 0.0085 * (1.0 - uDawn * 0.6)) * mix(T, 1.0, 0.12);
  o = vec4(sum, T);
}`}),oh=(i,e)=>new wt({glslVersion:At,vertexShader:di,uniforms:i,depthTest:!1,depthWrite:!1,defines:{STEPS:e},fragmentShader:`${Lt}${vn}${ah}
void main() {
  vec3 ro, rd; float far; ray(ro, rd, far); far = min(far, 46.0);
  if (rd.y > 0.0) far = min(far, -ro.y / rd.y);
  float dt = far / float(STEPS), t = dt * ign(gl_FragCoord.xy + 3.0), s = 0.0; float mu = max(dot(rd, normalize(uKeyDir + vec3(0, 0.75, 0))), 0.0);
  for (int i = 0; i < STEPS; i++) { vec3 p = ro + rd * t; float c = caustic(p) * 0.9; s += (0.03 + c * c * c * 9.0) * exp(p.y * 0.060 - t * 0.040) * dt; t += dt; }
  vec3 col = uKeyCol * mix(vec3(0.16, 0.62, 0.78), vec3(0.80, 0.72, 0.42), uDawn) * s * 0.022 * (0.45 + 2.6 * pow(mu, 2.0));
  vec3 g = cinderGlow(ro, rd, far, 0.030); col += g * vec3(1.0, 0.95, 1.1);
  o = vec4(col, 1.0);
}`}),lh=i=>new wt({glslVersion:At,vertexShader:di,uniforms:i,depthTest:!1,depthWrite:!1,fragmentShader:`${Lt}
in vec2 vUv; layout(location = 0) out vec4 o;
void main() {
  vec3 H = vec3(0.0); vec2 k[14] = vec2[14](vec2(1,2), vec2(-2,1), vec2(3,1), vec2(-1,3), vec2(2,-3), vec2(4,2), vec2(-3,-4), vec2(5,-1), vec2(-4,4), vec2(1,-6), vec2(6,3), vec2(-7,2), vec2(3,7), vec2(-5,-7));
  for (int i = 0; i < 14; i++) { float l = length(k[i]), a = 0.030 / pow(l, 1.12); float p = dot(k[i], vUv) * 6.28318 + uT * sqrt(l) * 0.75 + float(i) * 2.1; float s = -sin(p) * a * 39.5; H += s * vec3(k[i].x * k[i].x, k[i].y * k[i].y, k[i].x * k[i].y); }
  float D = 0.40, j = abs((1.0 + D * H.x) * (1.0 + D * H.y) - D * D * H.z * H.z);
  o = vec4(vec3(clamp(0.16 / (j + 0.085), 0.0, 2.2) * 0.62), 1.0);
}`});function ch(i){let n=new Float32Array(99660),s=[];for(let l=0;l<=150;l++){let c=.05+Math.pow(l/150,3.1)*1500;for(let h=0;h<220;h++){let f=(h+(l&1)*.5)/220*Math.PI*2,d=(l*220+h)*3;n[d]=Math.cos(f)*c,n[d+1]=0,n[d+2]=Math.sin(f)*c}}for(let l=0;l<150;l++)for(let c=0;c<220;c++){let h=l*220+c,f=l*220+(c+1)%220,d=h+220,g=f+220;s.push(h,d,f,f,d,g)}let r=new It;r.setAttribute("position",new Pt(n,3)),r.setIndex(s);let a=new wt({glslVersion:At,side:sn,uniforms:i,vertexShader:`${Lt}${vn}
uniform mat4 projectionMatrix, viewMatrix; in vec3 position; out vec3 vP; out vec2 vX;
void main() {
  vec3 p = position; p.xz += uCam.xz; float d = length(position.xz); vX = p.xz;
  float k = smoothstep(260.0, 30.0, d); p.y = waveH(p.xz, 7).z * k; vec2 u = ripUV(p.xz); p.y += textureLod(uRip, u, 0.0).r * ripW(u) * smoothstep(80.0, 40.0, d);
  vP = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,fragmentShader:`${Lt}${as}${vn}
in vec3 vP; in vec2 vX; uniform sampler2D uReflD, uReflC; layout(location = 0) out vec4 o;
void main() {
  vec3 V = normalize(vP - uCam); float dist = length(vP - uCam);
  int n = dist < 40.0 ? 22 : dist < 160.0 ? 17 : 11; vec3 w = waveH(vX, n);
  vec2 ru = ripUV(vX); float rw = ripW(ru); vec2 e = vec2(1.0 / 512.0, 0.0);
  float h0 = texture(uRip, ru).r; vec2 rg = vec2(texture(uRip, ru + e).r - texture(uRip, ru - e).r, texture(uRip, ru + e.yx).r - texture(uRip, ru - e.yx).r) * 512.0 / (2.0 * RIPC.z) * rw;
  float calmP = smoothstep(0.30, 0.72, fbm(vX * vec2(0.022, 0.045) + vec2(uT * 0.02, 0.0))); vec2 gr = w.xy * mix(1.0, 0.45, smoothstep(30.0, 400.0, dist)) * mix(0.45, 1.5, calmP) + rg;
  if (uUnder > 0.5) {
    vec3 N = normalize(vec3(gr.x * 1.6, -1.0, gr.y * 1.6)); vec3 rf = refract(V, N, 1.33); float f = 1.0; vec3 c;
    vec3 R = reflect(V, N); vec3 deep = waterIn(R, -uCam.y * 0.6);
    if (dot(rf, rf) > 0.1) { float cs = abs(dot(rf, N)); f = 0.02 + 0.98 * pow(1.0 - cs, 5.0); vec3 s = sky(normalize(rf), 0.0) * mix(7.0, 1.25, uDawn); c = mix(s, deep, f); } else c = deep;
    c += uKeyCol * vec3(0.4, 0.75, 0.85) * 0.05 * smoothstep(0.02, 0.35, length(gr)) * (0.3 + pow(max(dot(V, normalize(uKeyDir + vec3(0, .6, 0))), 0.0), 3.0));
    vec3 lc = uCin - vP; c += EMBER * uCinI * 0.22 / (dot(lc, lc) + 2.0) * (0.4 + 6.0 * pow(sat(dot(N, normalize(normalize(lc) - V))), 24.0));
    o = vec4(medium(c, vP), 1.0); return;
  }
  vec3 N = normalize(vec3(-gr.x, 1.0, -gr.y)); float nv = max(dot(N, -V), 0.012); float F = 0.02 + 0.98 * pow(1.0 - nv, 5.0);
  vec3 R = reflect(V, N); R.y = abs(R.y) + 0.002; vec3 s = vec3(0.0);
  float rough = smoothstep(20.0, 500.0, dist);
  for (int i = 0; i < 3; i++) { vec3 r = R; r.y += (float(i) - 0.6) * 0.055 * rough; r.y = abs(r.y); s += sky(normalize(r), -1.0); } s /= 3.0;
  vec2 uv = gl_FragCoord.xy / uRes; vec2 off = vec2(-gr.x * 0.55, -abs(gr.y) * 1.0 - gr.y * 0.6) * (0.35 + 14.0 / (dist + 26.0)) * 0.5;
  float jt = ign(gl_FragCoord.xy); vec4 dr = vec4(0.0), cl = vec4(0.0); float sp = 0.004 + 0.020 * smoothstep(8.0, 220.0, dist);
  for (int i = 0; i < 6; i++) { float k = (float(i) + jt) / 6.0 - 0.5; vec2 q = uv + off + vec2(k * sp * 0.22, k * sp * 2.0 - sp * 0.4); q = clamp(q, 0.001, 0.999); dr += texture(uReflD, q); cl += texture(uReflC, q); }
  dr /= 6.0; cl /= 6.0; s = s * (1.0 - dr.a) + dr.rgb; s = s * cl.a + cl.rgb;
  vec3 deep = mix(vec3(0.0018, 0.0062, 0.0090), vec3(0.020, 0.040, 0.052), uDawn);
  vec3 lc = uCin - vP; float d2 = dot(lc, lc); vec3 ln = lc / sqrt(d2); vec3 R2 = reflect(V, N);
  deep += EMBER * vec3(1.0, 1.1, 1.0) * uCinI * 0.050 / (d2 + 6.0) * max(ln.y, 0.0);
  deep += uKeyCol * vec3(0.05, 0.16, 0.17) * sat(w.z * 1.6 + 0.12 + h0 * rw) * mix(0.10, 0.30, uDawn);
  vec3 c = mix(deep, s, F);
  c += EMBER * uCinI * (0.55 * pow(max(dot(R2, ln), 0.0), 420.0) + 0.030 * pow(max(dot(R2, ln), 0.0), 26.0)) / (d2 * 0.16 + 3.0) * (0.2 + F) * 6.0;
  float sdt = max(dot(R2, uKeyDir), 0.0); float gl = pow(sdt, mix(1400.0, 420.0, rough)) + 0.045 * pow(sdt, 60.0); c += min(uKeyCol * gl * mix(1.5, 3.4, uDawn) * (0.25 + F), vec3(14.0));
  c += vec3(0.6, 0.75, 1.0) * uFlash * 0.010 * F * 2.0;
  o = vec4(medium(c, vP), 1.0);
}`}),o=new Ht(r,a);return o.frustumCulled=!1,o}function uh(i){let e=new It;e.setAttribute("position",new Pt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let t=new wt({glslVersion:At,uniforms:i,depthWrite:!1,depthTest:!0,depthFunc:Ui,vertexShader:"uniform mat4 uInvVP; in vec3 position; out vec3 vD; void main() { vec4 a = uInvVP * vec4(position.xy, 1.0, 1.0), b = uInvVP * vec4(position.xy, -1.0, 1.0); vD = a.xyz / a.w - b.xyz / b.w; gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:`${Lt}${as}${vn} in vec3 vD; layout(location = 0) out vec4 o; void main() { vec3 d = normalize(vD); o = vec4(uUnder > 0.5 ? waterIn(d, -uCam.y - d.y * 11.0) : sky(d, 1.0), 1.0); }`}),n=new Ht(e,t);return n.frustumCulled=!1,n.renderOrder=5,n}var hh=i=>new wt({glslVersion:At,vertexShader:di,uniforms:i,depthTest:!1,depthWrite:!1,fragmentShader:`precision highp float; in vec2 vUv; uniform sampler2D uPrev; uniform vec4 uHit[24]; uniform int uHits; layout(location = 0) out vec4 o;
void main() {
  vec2 e = vec2(1.0 / 512.0, 0.0); vec4 c = texture(uPrev, vUv);
  float s = texture(uPrev, vUv + e).r + texture(uPrev, vUv - e).r + texture(uPrev, vUv + e.yx).r + texture(uPrev, vUv - e.yx).r;
  float v = c.g + (s * 0.25 - c.r) * 0.62; v *= 0.9915; float h = (c.r + v) * 0.9985;
  for (int i = 0; i < uHits; i++) { float d = length(vUv - uHit[i].xy) / uHit[i].z; h += uHit[i].w * exp(-d * d) * (1.0 - d * d); }
  o = vec4(clamp(h, -1.2, 1.2), clamp(v, -1.0, 1.0), 0.0, 1.0);
}`});function dh(i){let s=new It,r=new Float32Array(7200*2);for(let l=0;l<7200;l++)r[l*2]=Math.floor(l/150),r[l*2+1]=l;s.setAttribute("aId",new Pt(r,2)),s.setDrawRange(0,7200);let a=new wt({glslVersion:At,uniforms:i,transparent:!0,depthWrite:!1,depthTest:!1,blending:oi,blendSrc:xn,blendDst:xn,vertexShader:`${Lt}
uniform mat4 projectionMatrix, viewMatrix; uniform vec4 uEv[48], uEvV[48]; in vec2 aId; out vec4 vC; out float vZ;
void main() {
  vec4 e = uEv[int(aId.x)], ev = uEvV[int(aId.x)]; uint s = uint(aId.y) * 7u; float r1 = hu(s), r2 = hu(s + 1u), r3 = hu(s + 2u), r4 = hu(s + 3u);
  float t = uT - e.w - r4 * 0.10, life = 0.6 + r3 * 1.3; float a = r1 * 6.283; vec3 p; float al;
  if (uUnder > 0.5) {
    life = 1.2 + r3 * 2.4; vec3 v = vec3(cos(a) * r2 * 1.4, -1.0 - 5.5 * r3, sin(a) * r2 * 1.4) + ev.xyz * 0.30;
    p = e.xyz + v * (1.0 - exp(-t * 2.2)) / 2.2 + vec3(0.18 * sin(t * 5.0 + r1 * 20.0), t * (0.5 + r2), 0.18 * cos(t * 4.3 + r2 * 20.0)); al = 0.55;
  } else {
    float cone = 0.7 + 2.6 * r2 * r2; vec3 v = vec3(cos(a) * cone, 2.4 + 7.0 * r3 * (1.0 - r2 * 0.5), sin(a) * cone) * (0.35 + 0.65 * ev.w) + ev.xyz * vec3(0.24, 0.10, 0.24);
    p = e.xyz + v * t - vec3(0, 4.9 * t * t, 0); al = p.y < 0.0 ? 0.0 : 0.75;
  }
  float f = t / life; al *= t > 0.0 && f < 1.0 ? smoothstep(0.0, 0.05, f) * (1.0 - f) : 0.0;
  vec4 c = viewMatrix * vec4(p, 1.0); gl_Position = al > 0.0 && c.z < -0.3 ? projectionMatrix * c : vec4(2.0, 2.0, 2.0, 1.0); vZ = -c.z;
  float px = uRes.y * projectionMatrix[1][1] * 0.5 * (uUnder > 0.5 ? 0.030 + 0.05 * r4 * r4 : 0.020 + 0.035 * r4 * r4) / max(vZ, 0.1); gl_PointSize = clamp(px * 2.0, 1.5, 60.0); al *= min(1.0, px * px * 2.0);
  vec3 lc = uCin - p; vec3 li = uUnder > 0.5 ? uKeyCol * vec3(0.10, 0.25, 0.30) * exp(p.y * 0.07) : uKeyCol * 0.20 + mix(vec3(0.02), vec3(0.16, 0.13, 0.14), uDawn);
  vC = vec4((li + EMBER * uCinI * 0.7 / (dot(lc, lc) + 1.0)) * al, 1.0);
}`,fragmentShader:`precision highp float; in vec4 vC; in float vZ; uniform sampler2D uDepL; uniform vec2 uRes; uniform float uUnder; layout(location = 0) out vec4 o;
void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float r = dot(q, q); if (r > 1.0) discard; float d = texture(uDepL, gl_FragCoord.xy / uRes).r; if (d < vZ) discard;
  float k = uUnder > 0.5 ? 0.25 + 1.5 * smoothstep(0.5, 1.0, r) * smoothstep(1.0, 0.86, r) + 2.0 * smoothstep(0.16, 0.0, length(q - vec2(-0.35, -0.35))) : exp(-r * 2.6) * 1.8; o = vec4(vC.rgb * k, 0.0); }`}),o=new si(s,a);return o.frustumCulled=!1,{obj:o,EV:48}}var _n=new z(2.75,3.55,.36),oc={transparent:!0,depthWrite:!1,depthTest:!1,blending:oi,blendSrc:xn,blendDst:ns};function fh(i){let e=new Bi(_n.x*2.02,_n.y*2.02,_n.z*2.3),t=[];for(let n=0;n<4;n++){let s=new wt({glslVersion:At,depthTest:!1,depthWrite:!1,side:ai,transparent:!0,blending:Ei,defines:{KIND:n},uniforms:Object.assign({},i,{uM:{value:new st},uMi:{value:new st},uPtr:{value:new z(0,0,0)},uOn:{value:0}}),vertexShader:"uniform mat4 projectionMatrix, viewMatrix, uM; in vec3 position; out vec3 vL; void main() { vL = position; gl_Position = projectionMatrix * viewMatrix * uM * vec4(position, 1.0); }",fragmentShader:`${Lt}${vn}
in vec3 vL; layout(location = 0) out vec4 o; uniform mat4 uM, uMi, uVP; uniform sampler2D uGrab, uDepL, uCells, uHist, uWA, uWB; uniform vec3 uPtr; uniform float uOn, uWM;
const vec3 H = vec3(${_n.x.toFixed(3)}, ${_n.y.toFixed(3)}, ${_n.z.toFixed(3)}); const float RR = 0.17;
float sd(vec3 p) { vec3 q = abs(p) - H + RR; return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - RR; }
vec3 nr(vec3 p) { vec2 e = vec2(0.004, 0.0); return normalize(vec3(sd(p + e.xyy) - sd(p - e.xyy), sd(p + e.yxy) - sd(p - e.yxy), sd(p + e.yyx) - sd(p - e.yyx))); }
vec3 back(vec3 p, vec3 d, float lod) {
  vec3 P = (uM * vec4(p, 1.0)).xyz, D = normalize(mat3(uM) * d); vec3 Q = P + D * 6.5; vec4 c = uVP * vec4(Q, 1.0); vec2 u = c.xy / c.w * 0.5 + 0.5;
  vec3 w = waterIn(D, -P.y); float in_ = c.w > 0.0 ? 1.0 : 0.0; vec2 e = smoothstep(vec2(0.0), vec2(0.06), u) * smoothstep(vec2(1.0), vec2(0.94), u); return mix(w, textureLod(uGrab, clamp(u, 0.0, 1.0), lod).rgb, in_ * e.x * e.y);
}
vec3 env(vec3 d, float y) { vec3 c = waterIn(d, y) * 1.3; float s = smoothstep(0.55, 0.80, d.y) * smoothstep(0.55, 0.15, abs(d.x + 0.2)); c += uKeyCol * vec3(0.10, 0.22, 0.26) * s * exp(-y * 0.018) * 1.4; c += vec3(0.10, 0.20, 0.25) * smoothstep(0.90, 0.985, abs(d.x)) * 0.8; return c; }
#if KIND == 2
const float CS = 0.66;
vec2 cellOf(vec2 p, out vec2 f) { float ry = p.y / (CS * 0.866), r = floor(ry + 0.5); float ox = mod(r, 2.0) * 0.5; float cx = floor(p.x / CS - ox + 0.5); f = vec2(p.x - (cx + ox) * CS, p.y - r * CS * 0.866); return vec2(cx, r); }
float popped(vec2 c) { if (abs(c.x) > 7.0 || abs(c.y) > 7.0) return 1.0; return texelFetch(uCells, ivec2(c + 8.0), 0).r; }
bool inside(vec2 c) { float ox = mod(c.y, 2.0) * 0.5; return abs((c.x + ox) * CS) < H.x - 0.42 && abs(c.y * CS * 0.866) < H.y - 0.42; }
#endif
#if KIND == 3
const float KW = 0.62;
#endif
float uPxW = 0.02;
vec3 inner(vec2 p, inout float dark) {
  vec3 c = vec3(0.0);
#if KIND == 0
  vec2 u = p / vec2(2.45, 1.225) * 0.5 + 0.5; if (all(lessThan(abs(u - 0.5), vec2(0.5)))) {
    float m = uWM, a = texture(uWA, u).r, b = texture(uWB, u).r, f = a * pow(1.0 - m, 0.55) + b * pow(m, 0.55); float t = smoothstep(0.44, 0.56, f), hal = f * f; c += vec3(1.0, 0.80, 0.56) * t * 1.9 + EMBER * hal * 0.65; dark = max(dark, t * 0.7); }
  float r = length(p); for (int i = 0; i < 3; i++) { float R = 1.9 + float(i) * 0.26, w = abs(r - R - 0.02 * sin(atan(p.y, p.x) * 6.0 + uT * (0.6 + float(i) * 0.3))); float a = atan(p.y, p.x) + uT * (0.12 + 0.07 * float(i)) * (i == 1 ? -1.0 : 1.0); c += vec3(0.55, 0.80, 0.95) * smoothstep(0.012, 0.0, w) * (0.10 + 0.55 * pow(0.5 + 0.5 * sin(a * 2.0), 6.0)); }
#endif
#if KIND == 1
  float best = -9.0; float W = H.x - 0.42;
  if (abs(p.x) < W) { float x = p.x / W, en = exp(-x * x * 3.2), px = uPxW; int i0 = int(clamp(ceil((p.y - 1.56 * en - 0.05 + 2.75) / 4.7 * 29.0), 0.0, 30.0)); for (int i = i0; i < min(i0 + 13, 30); i++) { float k = float(i) / 29.0, y0 = -2.75 + k * 4.7; float h = textureLod(uHist, vec2(x * 0.5 + 0.5, (float(i) + 0.5) / 32.0), 0.0).r; float y = y0 + h * en * 1.55; 
      if (p.y < y) { float d = y - p.y; c = mix(vec3(1.0, 0.62, 0.28), vec3(0.50, 0.80, 1.0), k) * (smoothstep(px, 0.0, d) * (0.55 + 2.6 * h * en) + 0.05 * exp(-d * 6.0) * h) * smoothstep(1.0, 0.86, abs(x)); dark = 0.55 * smoothstep(1.0, 0.8, abs(x)); break; }
      float up = p.y - y; if (up < px * 1.0) { c = mix(vec3(1.0, 0.62, 0.28), vec3(0.50, 0.80, 1.0), k) * (1.0 - up / px) * (0.55 + 2.6 * h * en) * smoothstep(1.0, 0.86, abs(x)); break; } } }
#endif
#if KIND == 2
  vec2 f, id = cellOf(p, f); if (inside(id)) { float q = popped(id); float r = length(f) / (CS * 0.43); float fl = smoothstep(0.85, 1.0, q); c += EMBER * 2.6 * fl * exp(-r * r * 2.0); c += vec3(0.35, 0.62, 0.72) * 0.05 * (1.0 - q) * smoothstep(1.0, 0.2, r); }
#endif
#if KIND == 3
  float n = floor(p.x / KW + 4.0), fx = fract(p.x / KW + 4.0) - 0.5; if (n >= 0.0 && n < 8.0 && p.y > -H.y + 0.35 && p.y < H.y - 0.35) { float v = texelFetch(uCells, ivec2(int(n), 0), 0).g; float y = (p.y + H.y) / (2.0 * H.y);
    float rise = 1.0 - v, beam = exp(-abs(y - rise * 1.1 - 0.05) * 9.0); c += mix(EMBER * 2.0, vec3(1.0, 0.7, 0.38) * 2.0, y) * v * v * (exp(-y * 2.2) * 1.3 + beam * 1.5) * smoothstep(0.5, 0.30, abs(fx)); }
#endif
  return c;
}
void main() {
  vec3 ro = (uMi * vec4(uCam, 1.0)).xyz, rd = normalize(vL - ro); float t = max(length(vL - ro) - 0.35, 0.0); bool hit = false;
  for (int i = 0; i < 40; i++) { float d = sd(ro + rd * t); if (d < 0.0012) { hit = true; break; } t += d; if (t > 200.0) break; }
  vec3 p = ro + rd * t; if (!hit) discard; float Z = dot((uM * vec4(p, 1.0)).xyz - uCam, vec3(uFwd)); 
  if (texelFetch(uDepL, ivec2(gl_FragCoord.xy), 0).r < Z) discard;
  uPxW = 0.011 + t * 1.3 / (uRes.y * 1.45); vec3 n = nr(p); vec3 N = n; float gloss = 1.0, lod = 0.6; float cut = 0.0;
  if (abs(n.z) > 0.96) {
#if KIND == 2
    vec2 f, id = cellOf(p.xy, f); if (inside(id)) { float q = popped(id), r = length(f) / (CS * 0.43); if (r < 1.0) { float sgn = sign(n.z); float k = mix(1.25, 0.10, q); vec2 w = q > 0.1 ? 0.30 * q * vec2(vn(f * 11.0 + id * 7.0) - 0.5, vn(f * 11.0 + id * 3.0 + 9.0) - 0.5) : vec2(0.0); N = normalize(vec3(f / (CS * 0.43) * k * smoothstep(0.0, 1.0, r) + w, sgn)); } else { float e = smoothstep(1.16, 1.0, r); N = normalize(vec3(-f / (CS * 0.43) * e * 0.5, n.z)); } }
#endif
#if KIND == 3
    float n0 = floor(p.x / KW + 4.0), fx = fract(p.x / KW + 4.0) - 0.5; if (n0 >= 0.0 && n0 < 8.0 && abs(p.y) < H.y - 0.28) { float e = smoothstep(0.38, 0.49, abs(fx)); float v = texelFetch(uCells, ivec2(int(n0), 0), 0).g; N = normalize(vec3(sign(fx) * e * 0.95, -0.06 * v, n.z)); cut = smoothstep(0.476, 0.492, abs(fx));
      bool bk = n0 != 2.0 && n0 != 6.0 && n0 != 7.0; float bx = p.x / KW + 4.0 - (floor(p.x / KW + 4.5)); float nb = floor(p.x / KW + 4.5); bk = nb == 1.0 || nb == 2.0 || nb == 4.0 || nb == 5.0 || nb == 6.0; if (bk && p.y > -0.55 && abs(bx) < 0.27) { float ee = max(smoothstep(0.19, 0.27, abs(bx)), smoothstep(-0.42, -0.55, p.y)); N = normalize(vec3(sign(bx) * smoothstep(0.17, 0.27, abs(bx)) * 1.1, -smoothstep(-0.40, -0.55, p.y), n.z)); lod = 3.6; cut = 0.55; } }
#endif
#if KIND == 0
    lod = 1.4;
#endif
  }
  float nv = max(dot(N, -rd), 0.02), F = 0.04 + 0.96 * pow(1.0 - nv, 5.0); float y = -(uM * vec4(p, 1.0)).y; mat3 W = mat3(uM); vec3 rf = reflect(rd, N);
  vec3 wR = normalize(W * rf), wN = normalize(W * N), wV = normalize(W * rd); vec3 refl = env(wR, y);
  vec3 c = vec3(0.0), em = vec3(0.0); float dk = 0.0;
  for (int k = 0; k < 3; k++) {
    float ior = 1.40 + float(k) * 0.055; vec3 d = refract(rd, N, 1.0 / ior); vec3 q = p + d * 0.02; float tt = 0.0;
    if (k == 1 && d.z != 0.0) { float tz = -p.z / d.z; if (tz > 0.0) { vec2 hp = (p + d * tz).xy; em = inner(hp, dk); } }
    for (int i = 0; i < 26; i++) { float s = -sd(q); if (s < 0.002) break; q += d * s; tt += s; }
    vec3 n2 = nr(q); vec3 e = refract(d, -n2, ior); vec3 b;
    if (dot(e, e) < 0.1) { vec3 r = reflect(d, -n2); for (int i = 0; i < 18; i++) { q += r * 0.01; float s = -sd(q); if (s < 0.002) break; q += r * s; tt += s; } vec3 n3 = nr(q), e2 = refract(r, -n3, ior); b = dot(e2, e2) < 0.1 ? env(normalize(W * r), y) * 0.7 : back(q, e2, lod + 1.0); }
    else b = back(q, e, lod);
    c[k] = (b * exp(-vec3(0.10, 0.030, 0.045) * tt))[k];
  }
  c *= 1.0 - 0.75 * dk; c *= 1.0 - cut * 0.55; c = mix(c, refl, F); c += em;
  vec3 wp = (uM * vec4(p, 1.0)).xyz, lc = uCin - wp; float d2 = dot(lc, lc); vec3 ln = lc / sqrt(d2);
  c += EMBER * uCinI * (1.6 * pow(max(dot(wR, ln), 0.0), 160.0) + 0.10 * pow(max(dot(wR, ln), 0.0), 12.0) + 0.05 * sat(dot(wN, ln)) * (1.0 - abs(n.z))) / (d2 * 0.25 + 1.5);
  float ed = 1.0 - smoothstep(0.55, 0.999, abs(n.z)); c += vec3(0.16, 0.34, 0.40) * ed * (0.10 + 0.55 * sat(wN.y * 0.5 + 0.35)) * exp(-y * 0.012);
  float hv = exp(-dot(p.xy - uPtr.xy, p.xy - uPtr.xy) * 1.8) * uPtr.z; c += vec3(1.0, 0.75, 0.5) * 0.030 * hv * uOn;
  o = vec4(medium(c, wp), 1.0);
}`.replace("uniform vec3 uPtr;","uniform vec3 uPtr, uFwd;")}),r=new Ht(e,s);r.frustumCulled=!1,t.push(r)}return t}function ph(i,e){let t=[],n=[],a=(M,p,m,E)=>(t.push(M,p,m,E),t.length/4-1);for(let M=0;M<=14;M++)for(let p=0;p<=30;p++)a(p/30,M/14,0,0);for(let M=0;M<14;M++)for(let p=0;p<30;p++){let m=M*31+p;n.push(m,m+1,m+30+1,m+1,m+30+2,m+30+1)}let o=(M,p,m,E)=>{let y=t.length/4;for(let w=0;w<=26;w++)a(p,w/26,-m,E),a(p,w/26,m,E);for(let w=0;w<26;w++){let T=y+w*2;n.push(T,T+1,T+2,T+1,T+3,T+2)}};for(let M=0;M<18;M++)o(M,M/18,1,1);for(let M=0;M<5;M++)o(M,M/5,1,2);let l=new vr;l.setAttribute("aP",new Pt(new Float32Array(t),4)),l.setIndex(n),l.instanceCount=e;let c=new Float32Array(e*4),h=new Float32Array(e*2),f=17,d=()=>(f=f*16807%2147483647)/2147483647;for(let M=0;M<e;M++){let p=M*2.399+d(),m=8.5+15*Math.sqrt(d());c.set([Math.cos(p)*m,-7-56*((M+d()*.8)/e),20+Math.sin(p)*m-4,.55+1.15*d()*d()],M*4),h.set([d()*10,d()],M*2)}l.setAttribute("aI",new Ds(c,4)),l.setAttribute("aJ",new Ds(h,2));let g=new wt({glslVersion:At,uniforms:i,side:sn,...oc,vertexShader:`${Lt}
uniform mat4 projectionMatrix, viewMatrix; in vec4 aP, aI; in vec2 aJ; out vec3 vP, vN; out vec4 vK; out float vZ;
float beat(float x) { x = fract(x); return smoothstep(0.0, 0.28, x) * smoothstep(1.0, 0.34, x); }
vec3 bell(float u, float v, float ph) { float a = u * 6.28318; float pu = beat(ph - v * 0.16); float r = sin(min(v, 0.80) / 0.80 * 1.60) * (1.0 + 0.16 * (1.0 - pu) * v) * mix(1.0, 0.82, pu * v); r *= 1.0 - 0.10 * smoothstep(0.8, 1.0, v); float sc = 1.0 + 0.035 * sin(a * 16.0) * smoothstep(0.65, 1.0, v); float y = cos(v * 1.75) * 0.72 * mix(0.92, 1.12, pu) - 0.12 * smoothstep(0.8, 1.0, v); return vec3(cos(a) * r * sc, y, sin(a) * r * sc); }
void main() {
  float ph = uT * (0.24 + 0.10 * aJ.y) + aJ.x, lift = beat(ph) * 0.35; vec3 p, n = vec3(0, 1, 0);
  if (aP.w < 0.5) { p = bell(aP.x, aP.y, ph); vec3 a = bell(aP.x + 0.01, max(aP.y, 0.03), ph) - bell(aP.x - 0.01, max(aP.y, 0.03), ph), b = bell(aP.x, aP.y + 0.02, ph) - bell(aP.x, max(aP.y - 0.02, 0.0), ph); n = normalize(cross(b, a) + 1e-6); }
  else { float v = aP.y, k = aP.w; float a = aP.x * 6.28318 + 0.2; vec3 r = k < 1.5 ? bell(aP.x, 0.97, ph) : vec3(cos(a) * 0.20, 0.10, sin(a) * 0.20); float len = k < 1.5 ? 2.6 + 1.9 * fract(aP.x * 7.3) : 2.1; float dl = ph * 6.28 - v * 4.5; p = r; p.y -= v * len * mix(1.0, 0.86, beat(ph - v * 0.4));
    vec2 sw = vec2(sin(dl + aP.x * 9.0), cos(dl * 0.8 + aP.x * 5.0)) * v * (k < 1.5 ? 0.26 : 0.15); p.xz += sw - r.xz * v * (k < 1.5 ? 0.35 : -0.2); vec3 t = vec3(-sin(a), 0.0, cos(a)); float w = k < 1.5 ? 0.013 * (1.0 - v * 0.7) : 0.12 * (1.0 - v) * (1.0 + 0.6 * sin(v * 38.0 + aP.x * 20.0 - uT * 1.4)); p += t * w * aP.z; if (k > 1.5) p.xz += normalize(r.xz) * 0.05 * sin(v * 45.0) * aP.z; n = normalize(vec3(r.x, 0.0, r.z)); }
  float tl = 0.35 * sin(aJ.x * 3.0 + uT * 0.11); float c = cos(tl), s = sin(tl); p.xy = mat2(c, s, -s, c) * p.xy; n.xy = mat2(c, s, -s, c) * n.xy;
  vec3 w = aI.xyz + p * aI.w; w.y += lift + 0.7 * sin(uT * 0.17 + aJ.x); w.x += 0.8 * sin(uT * 0.09 + aJ.x * 2.0);
  vP = w; vN = n; vK = vec4(aP.x, aP.y, aP.w, aJ.y); vec4 q = viewMatrix * vec4(w, 1.0); vZ = -q.z; gl_Position = projectionMatrix * q;
}`,fragmentShader:`${Lt}${vn}
in vec3 vP, vN; in vec4 vK; in float vZ; uniform sampler2D uDepL; layout(location = 0) out vec4 o;
void main() {
  if (texelFetch(uDepL, ivec2(gl_FragCoord.xy), 0).r < vZ) discard; vec3 V = normalize(uCam - vP), N = normalize(vN); float nv = abs(dot(N, V)), fr = pow(1.0 - nv, 2.4); float a = vK.x * 6.28318, v = vK.y; vec3 tint = mix(vec3(0.10, 0.44, 0.62), vec3(0.34, 0.30, 0.66), vK.w); vec3 c; float al;
  float lit = exp(vP.y * 0.040); vec3 lc = uCin - vP; vec3 em = EMBER * uCinI * 0.55 / (dot(lc, lc) + 2.5);
  if (vK.z < 0.5) { float st = pow(0.5 + 0.5 * cos(a * 16.0), 10.0) * smoothstep(0.15, 0.6, v); float org = smoothstep(0.10, 0.0, abs(length(vec2(cos(a * 2.0) * 0.5 + 0.5, 1.0)) * v - 0.42)); c = tint * (0.07 + 1.05 * fr + 0.30 * st + 0.38 * org * smoothstep(0.6, 0.3, v)) + vec3(0.5, 0.8, 0.9) * 0.55 * smoothstep(0.955, 1.0, v); al = 0.10 + 0.40 * fr; }
  else if (vK.z < 1.5) { c = tint * 0.85 * (1.0 - v) * (0.7 + 0.5 * sin(v * 60.0)); al = 0.25 * (1.0 - v); } else { c = mix(tint, vec3(0.75, 0.80, 0.95), 0.4) * 0.30 * (1.0 - v) * (0.4 + fr); al = 0.18 * (1.0 - v); }
  c = c * (0.30 + 0.9 * lit) + em * (al + 0.15); float t = length(vP - uCam); vec3 T = exp(-ABSORB * t * 1.25); float nf = smoothstep(1.2, 4.0, vZ); o = vec4(c * T, al * 0.8) * nf;
}`}),v=new Ht(l,g);return v.frustumCulled=!1,v}function mh(i,e){let t=new It;t.setDrawRange(0,e);let n=new wt({glslVersion:At,uniforms:i,...oc,blendDst:xn,vertexShader:`${Lt}${vn}${os}
uniform mat4 projectionMatrix, viewMatrix; out vec3 vC; out float vZ, vB;
void main() {
  uint n = uint(gl_VertexID) * 5u; vec3 r = vec3(hu(n), hu(n + 1u), hu(n + 2u)); float k = hu(n + 3u), k2 = hu(n + 4u); const float B = 34.0;
  vec3 p = r * B + vec3(sin(uT * 0.13 + k * 40.0), -uT * (0.05 + 0.10 * k), cos(uT * 0.11 + k2 * 40.0)) * vec3(0.9, 1.0, 0.9); p = uCam + mod(p - uCam + B * 0.5, B) - B * 0.5;
  float g = 0.0; for (int i = 0; i < 9; i++) { vec3 q = texelFetch(uTrail, ivec2(i * 15, 0), 0).xyz - p; g += exp(-dot(q, q) * 0.30); }
  vec4 c = viewMatrix * vec4(p, 1.0); vZ = -c.z; float sz = 0.006 + 0.018 * k * k * k, s = uRes.y * projectionMatrix[1][1] * sz / max(vZ, 0.1); float coc = 0.004 * uRes.y * smoothstep(7.0, 0.8, vZ) * (0.4 + k2); float mn = uRes.y / 1080.0; float z = max(s + coc, mn); vB = smoothstep(2.0, 8.0, coc);
  float a = s * s / (z * z) * exp(-vZ * 0.05) * smoothstep(17.0, 13.0, length(p - uCam)) * smoothstep(0.0, -0.6, p.y) * smoothstep(0.4, 1.2, vZ);
  vec3 lc = uCin - p; vec3 li = uKeyCol * vec3(0.10, 0.26, 0.32) * (0.15 + caustic(p)) * exp(p.y * 0.05) + vec3(0.004, 0.012, 0.016) + EMBER * uCinI * 0.8 / (dot(lc, lc) + 1.0) + vec3(0.10, 0.85, 1.05) * g * (0.25 + 2.6 * step(0.6, k2));
  vC = li * a * 2.4; gl_PointSize = clamp(z * 2.0, 1.0, 70.0); gl_Position = a > 0.002 && c.z < -0.2 ? projectionMatrix * c : vec4(2.0, 2.0, 2.0, 1.0);
}`,fragmentShader:"precision highp float; in vec3 vC; in float vZ, vB; uniform sampler2D uDepL; layout(location = 0) out vec4 o; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float r = dot(q, q); if (r > 1.0) discard; if (texelFetch(uDepL, ivec2(gl_FragCoord.xy), 0).r < vZ) discard; o = vec4(vC * mix(exp(-r * 3.0) * 1.6, 0.6 + 0.5 * smoothstep(0.5, 0.95, r), vB) * smoothstep(1.0, 0.82, r), 0.0); }"}),s=new si(t,n);return s.frustumCulled=!1,s}function gh(i){let e=new It;e.setAttribute("position",new Pt(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),e.setIndex([0,1,2,2,1,3]);let t=new wt({glslVersion:At,uniforms:i,...oc,blendDst:xn,side:sn,vertexShader:"uniform mat4 projectionMatrix, viewMatrix; uniform vec3 uCin; uniform float uMirror, uCinR; in vec3 position; out vec2 vQ; out float vZ; void main() { vQ = position.xy; vec3 c = uCin; if (uMirror > 0.5) c.y = -c.y; vec4 q = viewMatrix * vec4(c, 1.0); vZ = -q.z; q.xy += position.xy * uCinR * 9.0; gl_Position = projectionMatrix * q; }",fragmentShader:`${Lt} in vec2 vQ; in float vZ; uniform sampler2D uDepL; uniform float uMirror, uCinR; layout(location = 0) out vec4 o;
void main() { float r = length(vQ) * 9.0; if (r > 9.0) discard; float s = 1.0; if (uMirror < 0.5) s = clamp((texelFetch(uDepL, ivec2(gl_FragCoord.xy), 0).r - vZ + 1.6 * uCinR) / (1.6 * uCinR), 0.0, 1.0);
  float a = atan(vQ.y, vQ.x); float f = fbm(vec2(a * 1.6 + 7.0, r * 0.8 - uT * 1.6)) ; float core = smoothstep(1.08, 0.80, r) * (0.75 + 0.5 * fbm(vQ * 26.0 + vec2(0.0, -uT * 0.6))); float cor = exp(-max(r - 0.85, 0.0) * mix(3.2, 1.1, f)) * step(0.7, r);
  vec3 c = vec3(1.0, 0.70, 0.36) * core * 5.0 + EMBER * cor * 1.7 + EMBER * 0.10 * exp(-r * 0.62) * smoothstep(9.0, 5.0, r); o = vec4(c * s * min(uCinI, 3.0) * 0.55, 0.0); }`}),n=new Ht(e,t);return n.frustumCulled=!1,n}var vh=`
uniform sampler2D uSA, uSB;
void surf(ivec2 id, out vec3 P, out vec3 N, out vec3 T, out float hair) {
  vec4 a = texelFetch(uSA, id, 0), b = texelFetch(uSB, id, 0); vec3 n = b.xyz * 2.0 - 1.004; float m = b.w * 255.0; hair = step(127.5, m); float leg = mod(m, 128.0) / 102.0;
  vec3 off = a.yzw; if (leg > 0.02) off = legSwing(off, leg, (off.x > 0.0 ? 0.0 : 1.0) + (a.x > 4.5 ? 2.0 : 0.0));
  if (hair > 0.5) { float r = length(off.xy), fl = smoothstep(0.16, 0.9, r) * (1.0 - leg), ph = uT * 3.1 - a.x * 2.2 + off.x * 3.0; off += vec3(sin(ph), 0.6 * cos(ph * 0.8 + 1.3), 0.4 * sin(ph * 0.6)) * fl * 0.16; }
  vec3 U; P = body(a.x, off, T, U); vec3 R = cross(T, U); N = normalize(R * n.x + U * n.y - T * n.z);
}`,Fo=class{constructor(e,t,n,s){this.size=n,this.U=t;let r=s?gn:Gt,a=()=>new nn(n,n,{count:2,type:r,minFilter:ft,magFilter:ft,depthBuffer:!1,generateMipmaps:!1});this.a=a(),this.b=a(),this.first=!0,Object.assign(t,{uP0:{value:null},uV0:{value:null},uDt:{value:0},uInit:{value:1},uShed:{value:.3},uSpeed:{value:4},uWord:{value:0},uWordT:{value:null},uWordM:{value:new st},uWordN:{value:1},uRayO:{value:new z},uRayD:{value:new z(0,0,-1)},uPush:{value:0},uStir:{value:new z},uGrain:{value:1},uSlab:{value:new st},uSlabH:{value:new z},uSide:{value:0},uLoose:{value:1},uBoost:{value:0}}),this.sim=new wt({glslVersion:At,vertexShader:di,uniforms:t,depthTest:!1,depthWrite:!1,fragmentShader:`${Lt}${os}${vh}
uniform sampler2D uP0, uV0, uWordT; uniform float uDt, uInit, uShed, uSpeed, uWord, uPush, uWordN, uLoose, uBoost; uniform mat4 uWordM; uniform vec3 uRayO, uRayD, uStir;
layout(location = 0) out vec4 oP; layout(location = 1) out vec4 oV;
vec3 flow(vec3 p, float t) {
  vec3 q = p * 0.42 + vec3(0.0, -t * 0.22, t * 0.1); vec3 v = vec3(sin(q.z + t * 0.3) + cos(q.y), sin(q.x) + cos(q.z - t * 0.2), sin(q.y + 1.3) + cos(q.x));
  q = q.yzx * 2.3 + v * 0.7 + 4.1; v += 0.6 * vec3(sin(q.z) + cos(q.y), sin(q.x) + cos(q.z), sin(q.y) + cos(q.x));
  q = q.zxy * 2.1 + v * 0.5 - 2.7; v += 0.35 * vec3(sin(q.z) + cos(q.y), sin(q.x) + cos(q.z), sin(q.y) + cos(q.x)); return v;
}
void main() {
  ivec2 id = ivec2(gl_FragCoord.xy); uint n = uint(id.x + id.y * 2048) * 9u; float r1 = hu(n), r2 = hu(n + 1u), r3 = hu(n + 2u), r4 = hu(n + 3u);
  vec4 P = texelFetch(uP0, id, 0), W = texelFetch(uV0, id, 0); vec3 v = W.xyz, S, N, T; float hair; surf(id, S, N, T, hair); vec3 bv = -T * uSpeed;
  if (uInit > 0.5) { oP = vec4(S, r2); oV = vec4(bv, 0.0); return; }
  float dt = uDt, age = P.w; vec3 p = P.xyz; bool wet = p.y < 0.0; float hold = W.w;
  bool shed = r1 < uShed; float wk = smoothstep(r3 * 0.55, r3 * 0.55 + 0.45, uWord);
  if (wk > 0.0) {
    int k = int(r4 * uWordN); vec4 t = texelFetch(uWordT, ivec2(k % 256, k / 256), 0); vec3 g = (uWordM * vec4(t.xy, (r2 - 0.5) * 0.045, 1.0)).xyz;
    float tm = uT * 0.8 + r1 * 30.0; g += vec3(sin(tm), cos(tm * 1.1), sin(tm * 0.7)) * 0.03 * uWordM[0][0] * 0.12; vec3 d = g - p; float l = length(d);
    vec3 want = d * 2.6; float mx = 9.0 + 22.0 * r2; if (length(want) > mx) want *= mx / length(want);
    want += flow(p * 0.7, uT) * 1.6 * smoothstep(0.4, 7.0, l); v += (want - v) * (1.0 - exp(-dt * 4.5)) * wk; age = 0.25 + 0.2 * r2; hold = 1.0;
  } else if (shed || hold > 0.5) {
    float lf = mix(1.2, 6.5, r2 * r2) * (wet ? 1.5 : 1.0); age += dt / lf;
    if (age >= 1.0) { p = S + N * 0.02; v = bv * mix(0.15, 0.75, r3) + N * (0.3 + 1.6 * r4 * r4) + (vec3(r2, r3, r4) - 0.5) * 0.8; age = 0.0; hold = 0.0; }
    vec3 f = flow(p, uT) * (wet ? 0.45 : 0.95) * (0.35 + r4); f.y += wet ? 0.55 * r3 : mix(-1.5, 0.75, r4) * (0.6 + age);
    v += (f - v) * (1.0 - exp(-dt * (wet ? 1.9 : 0.85 + r3)));
  } else {
    vec3 d = S + N * r4 * 0.03 - p; float k = mix(6.0, 26.0, r2) / uLoose; v += (bv + d * k - v) * (1.0 - exp(-dt * mix(9.0, 22.0, r3)));
    if (dot(d, d) > 60.0) { p = S; v = bv; } age = 0.3 * r3; hold = 0.0;
  }
  vec3 o = p - uRayO; float al = dot(o, uRayD); vec3 c = o - uRayD * al; float cd = length(c), rr = 0.35 + 0.030 * al; if (al > 0.0) { float k = exp(-cd * cd / (rr * rr)) * uPush; v += (c / (cd + 0.05) * 5.0 + uStir * 5.0 + cross(uRayD, c) * 4.0) * k * dt * 7.0; }
  v += N * uBoost * (shed ? 7.0 : 1.5) * dt * r3;
  p += v * dt; oP = vec4(p, age); oV = vec4(v, hold);
}`});let o=new It;o.setDrawRange(0,n*n);let l=c=>new wt({glslVersion:At,uniforms:t,transparent:!0,depthWrite:!1,depthTest:!1,blending:oi,blendSrc:xn,blendDst:ns,defines:{SIDE:c,SZ:n},vertexShader:`${Lt}${vn}${os}${vh}
uniform mat4 projectionMatrix, viewMatrix, uSlab; uniform vec3 uSlabH; uniform sampler2D uP0, uV0; uniform float uShed, uSpirit, uGrain, uMirror, uWord, uSide, uSolid; out vec3 vC; out float vZ; out float vB; out float vA;
void main() {
  ivec2 id = ivec2(gl_VertexID % SZ, gl_VertexID / SZ); uint n = uint(id.x + id.y * 2048) * 9u; float r1 = hu(n), r2 = hu(n + 1u), r3 = hu(n + 2u), r4 = hu(n + 3u);
  vec4 Q = texelFetch(uP0, id, 0), W = texelFetch(uV0, id, 0); vec3 p = Q.xyz; float age = Q.w; bool free = r1 < uShed || W.w > 0.5; vec3 v = p - uCam; float dist = length(v); v /= dist;
  bool cut = false;
  #if SIDE > 0
  if (uSide > 0.5) { vec3 a = (uSlab * vec4(uCam, 1.0)).xyz, b = (uSlab * vec4(p, 1.0)).xyz, d = b - a, i = 1.0 / d, m0 = min((-uSlabH - a) * i, (uSlabH - a) * i), m1 = max((-uSlabH - a) * i, (uSlabH - a) * i); float t0 = max(m0.x, max(m0.y, m0.z)), t1 = min(m1.x, min(m1.y, m1.z)); bool front = t1 > t0 && t0 > 0.98; cut = SIDE == 1 ? front : !front; } else cut = SIDE == 2;
  #endif
  float wet = smoothstep(0.25, -0.35, p.y); vec3 c; float px = r2 * r2; float a; vA = 0.0;
  if (W.w > 0.5) { a = 0.95 * (0.35 + 0.65 * r3) * smoothstep(0.0, 0.5, uWord + 0.1); c = mix(vec3(1.0, 0.30, 0.05) * 1.15, vec3(1.0, 0.72, 0.36) * 4.2, pow(fract(r4 * 977.0), 3.0)) * (0.70 + 0.45 * sin(uT * (2.0 + 5.0 * r2) + r1 * 60.0)); a *= step(r3 * r1 * 1.6, 0.62); vA = 0.22 * uDawn; if (age > 0.5) a *= 1.0 - age; }
  else if (free) {
    float h = 1.0 - age; vec3 hot = mix(vec3(0.75, 0.075, 0.010), vec3(1.0, 0.46, 0.13), h) * (0.5 + 3.6 * h * h * h); vec3 bio = mix(vec3(0.030, 0.22, 0.42), vec3(0.42, 0.95, 1.15), h * h) * (0.35 + 1.5 * h * h);
    c = mix(hot, bio, wet * step(0.10, r4)); a = smoothstep(0.0, mix(0.20, 0.05, wet), age) * h * (0.45 + 0.55 * sin(uT * (3.0 + 9.0 * r3) + r1 * 50.0) * 0.6 + 0.2);
  } else {
    vec3 S, N, T; float hair; surf(id, S, N, T, hair); float f = dot(N, -v), rim = pow(1.0 - abs(f), 2.2), face = smoothstep(-0.05, 0.35, f);
    vec3 lc = uCin - p; float cl = uCinI / (dot(lc, lc) * 1.5 + 0.8); vec3 cold = mix(vec3(0.030, 0.23, 0.44), vec3(0.45, 0.92, 1.12), rim) * (0.16 + 1.25 * rim);
    float pulse = 0.65 + 0.55 * pow(0.5 + 0.5 * sin(texelFetch(uSA, id, 0).x * 1.5 - uT * 2.1), 6.0) * 2.0;
    vec3 warm = mix(vec3(0.95, 0.27, 0.05), vec3(1.0, 0.62, 0.25), rim) * (0.18 + 1.1 * rim); c = mix(warm, cold * pulse, wet) + EMBER * cl * 0.55; a = mix(face, 1.0, 0.05) * mix(1.0, 0.35, hair) * mix(1.0, 0.22, smoothstep(12.6, 13.9, texelFetch(uSA, id, 0).x)) * uSpirit * (0.10 + 0.90 * r3 * r3) * mix(0.34, 0.17, wet);
  }
  if (uMirror > 0.5) { cut = p.y < 0.0; p.y = -p.y; a *= 1.0 - smoothstep(0.0, 0.4, uWord); }
  if (uUnder > 0.5) c *= exp(-ABSORB * dist * 0.8);
  vec4 q = viewMatrix * vec4(p, 1.0); vZ = -q.z; float fr = free || W.w > 0.5 ? 1.0 : 0.62; float wsz = (0.010 + 0.022 * px) * fr; if (free && W.w < 0.5) wsz *= 1.0 + 1.3 * step(0.985, r4);
  float s = uRes.y * projectionMatrix[1][1] * wsz / max(vZ, 0.05), mn = uRes.y / 1080.0 * 1.25; float coc = free ? 0.0045 * uRes.y * smoothstep(9.0, 1.2, vZ) * (0.4 + r3) : 0.0; float z = s + coc; vB = smoothstep(2.0, 9.0, coc);
  a *= s * s / (max(z, mn) * max(z, mn)) * smoothstep(0.35, 1.3, vZ);
  gl_PointSize = clamp(max(z, mn) * 2.0, 1.0, 90.0); vC = c * a * uGrain; vA *= a; if (cut || a < 0.0015 || q.z > -0.3) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); else gl_Position = projectionMatrix * q;
}`,fragmentShader:`precision highp float; in vec3 vC; in float vZ; in float vB; in float vA; uniform sampler2D uDepL; uniform vec2 uRes; uniform float uMirror; layout(location = 0) out vec4 o;
void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float r = dot(q, q); if (r > 1.0) discard; float s = 1.0; if (uMirror < 0.5) { float d = texture(uDepL, gl_FragCoord.xy / uRes).r; s = clamp((d - vZ) * 5.0 + 1.0, 0.0, 1.0); }
  float k = mix(exp(-r * 3.2) * 1.7, 0.55 + 0.6 * smoothstep(0.55, 0.95, r), vB) * smoothstep(1.0, 0.8, r); o = vec4(vC * k * s, min(vA * k * s, 1.0)); }`});this.back=new si(o,l(1)),this.front=new si(o,l(2)),this.back.frustumCulled=this.front.frustumCulled=!1}step(e,t){let n=this.U;n.uP0.value=this.a.textures[0],n.uV0.value=this.a.textures[1],n.uDt.value=t,n.uInit.value=this.first?1:0,this.first=!1,e(this.sim,this.b),[this.a,this.b]=[this.b,this.a],n.uP0.value=this.a.textures[0],n.uV0.value=this.a.textures[1]}};function xh(){let i=new Float32Array(262144),e=new Un(i,256,256,Wt,Gt);e.needsUpdate=!0;let t=document.createElement("canvas");t.width=1536,t.height=512;let n=t.getContext("2d",{willReadFrequently:!0});return e.write=s=>{n.clearRect(0,0,1536,512),n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle";let r=300;n.font=`300 ${r}px Inter, system-ui, sans-serif`;let a=n.measureText(s).width;a>1440&&(r*=1440/a,n.font=`300 ${r}px Inter, system-ui, sans-serif`),n.fillText(s,768,262);let o=n.getImageData(0,0,1536,512).data,l=[];for(let h=0;h<1536*512;h++)o[h*4+3]>120&&l.push(h);if(!l.length)return 0;let c=65536;for(let h=0;h<c;h++){let f=l[Math.floor((h+Math.random())/c*l.length)];i[h*4]=(f%1536+Math.random()-768)/768,i[h*4+1]=(256-Math.floor(f/1536)-Math.random())/768}return e.needsUpdate=!0,Math.min(1440,n.measureText(s).width)/1536},e}var ls=(i,e,t={})=>new wt({glslVersion:At,vertexShader:di,fragmentShader:e,uniforms:i,depthTest:!1,depthWrite:!1,...t}),cs=`in vec2 vUv; layout(location = 0) out vec4 o;
`,_h=i=>ls(i,`precision highp float; precision highp sampler2D; ${cs} uniform sampler2D uDep; uniform vec2 uNF; void main() { float z = texelFetch(uDep, ivec2(gl_FragCoord.xy), 0).r * 2.0 - 1.0; o = vec4(2.0 * uNF.x * uNF.y / (uNF.y + uNF.x - z * (uNF.y - uNF.x)), 0.0, 0.0, 1.0); }`),yh=i=>ls(i,`precision highp float; precision highp sampler2D; ${cs} uniform sampler2D uMain, uVol, uDepL; uniform vec2 uVolS; uniform float uDusk;
void main() {
  vec3 m = texelFetch(uMain, ivec2(gl_FragCoord.xy), 0).rgb; float d = texelFetch(uDepL, ivec2(gl_FragCoord.xy), 0).r;
  vec2 p = vUv * uVolS - 0.5, b = floor(p); vec4 s = vec4(0.0); float w = 0.0; vec2 f = p - b;
  for (int j = -1; j <= 2; j++) for (int i = -1; i <= 2; i++) { vec2 q = (b + vec2(i, j) + 0.5) / uVolS; float e = texture(uDepL, q).r; vec2 k = vec2(i, j) - f; float g = exp(-dot(k, k) * 0.75) / (0.0004 + abs(min(e, 400.0) - min(d, 400.0)) / min(d, 400.0)); s += texture(uVol, q) * g; w += g; }
  s /= w; vec3 c = m * s.a + s.rgb; o = vec4(c * mix(vec3(1.0), vec3(0.20, 0.23, 0.36) + 0.10 * clamp(dot(c, vec3(0.333)) - 1.4, 0.0, 3.0), uDusk), 1.0); }`),Mh=i=>ls(i,`precision highp float; ${cs} uniform sampler2D uSrc; void main() { o = vec4(texture(uSrc, vUv).rgb, 1.0); }`),Sh=i=>ls(i,`precision highp float; ${cs} uniform sampler2D uSrc; uniform vec2 uPx; uniform float uFirst;
vec3 t(float x, float y) { vec3 c = min(texture(uSrc, vUv + vec2(x, y) * uPx).rgb, vec3(60.0)); return uFirst > 0.5 ? c / (1.0 + max(c.r, max(c.g, c.b)) * 0.10) : c; }
void main() { vec3 a = t(-2., 2.) + t(2., 2.) + t(-2., -2.) + t(2., -2.), b = t(0., 2.) + t(-2., 0.) + t(2., 0.) + t(0., -2.), c = t(-1., 1.) + t(1., 1.) + t(-1., -1.) + t(1., -1.); o = vec4(a * 0.03125 + b * 0.0625 + c * 0.125 + t(0., 0.) * 0.125, 1.0); }`),bh=i=>ls(i,`precision highp float; ${cs} uniform sampler2D uSrc; uniform vec2 uPx; uniform float uAmt; vec3 t(float x, float y) { return texture(uSrc, vUv + vec2(x, y) * uPx).rgb; }
void main() { vec3 c = t(0., 0.) * 4.0 + (t(-1., 0.) + t(1., 0.) + t(0., 1.) + t(0., -1.)) * 2.0 + t(-1., -1.) + t(1., -1.) + t(-1., 1.) + t(1., 1.); o = vec4(c / 16.0 * uAmt, 1.0); }`,{transparent:!0,blending:oi,blendSrc:xn,blendDst:xn}),Th=i=>ls(i,`precision highp float; ${cs} uniform sampler2D uPrev; uniform vec4 uBrush; uniform vec2 uBrushV; uniform float uAsp, uDt;
void main() { vec2 v = texture(uPrev, vUv).rg; v = texture(uPrev, vUv - v * 0.010).rg * exp(-uDt * 2.6); vec2 d = (vUv - uBrush.xy) * vec2(uAsp, 1.0); v += uBrushV * exp(-dot(d, d) / 0.0042); o = vec4(clamp(v, -1.0, 1.0), 0.0, 1.0); }`),Eh=i=>ls(i,`${Lt}${cs} uniform sampler2D uSrc, uBloom, uFlow; uniform float uFadeIn, uWet, uAsp, uCross, uExpo, uBloomK, uRush, uLow; uniform vec2 uCap;
vec3 hill(vec3 c) { c = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777) * c; vec3 a = c * (c + 0.0245786) - 0.000090537, b = c * (0.983729 * c + 0.4329510) + 0.238081; return clamp(mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602) * (a / b), 0.0, 1.0); }
vec3 enc(vec3 x) { return mix(x * 12.92, 1.055 * pow(max(x, 1e-5), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, x)); }
vec2 drops(vec2 uv, out float m) {
  vec2 r = vec2(0.0); m = 0.0;
  for (int k = 0; k < 3; k++) { float s = 5.0 + 6.0 * float(k); vec2 g = vec2(uv.x * uAsp, uv.y) * vec2(s, s * 0.55); float col = floor(g.x), cr = h21(vec2(col, float(k) * 7.0 + 1.0)); g.y += uT * (0.10 + 0.55 * cr * cr) + cr * 9.0; vec2 c = floor(g), f = fract(g) - 0.5; float h = h21(c + float(k) * 31.0);
    if (h > uWet) continue; vec2 o2 = (h22(c + 3.0) - 0.5) * vec2(0.6, 0.5); vec2 d = (f - o2) * vec2(1.0, 1.75); float rd = 0.10 + 0.22 * fract(h * 61.0), l = length(d + vec2(0.05 * sin(f.y * 17.0 + h * 40.0), 0.0)); float w = smoothstep(rd, rd * 0.72, l); r -= d / rd * w * 0.050; m = max(m, w); }
  return r;
}
void main() {
  vec2 uv = vUv, c = uv - 0.5; vec2 fl = texture(uFlow, uv).rg; uv -= fl * 0.030; float dm = 0.0; if (uWet > 0.004) uv += drops(vUv, dm);
  if (uCross > 0.002) { float n = fbm(vec2(vUv.x * uAsp * 3.0, vUv.y * 3.0 - uT * 2.6)), n2 = fbm(vec2(vUv.x * uAsp * 7.0 + 4.0, vUv.y * 7.0 - uT * 4.2)); uv += (vec2(n, n2) - 0.5) * 0.16 * uCross; }
  float ca = 0.0011 + dot(c, c) * 0.0042 + length(fl) * 0.006 + uRush * dot(c, c) * 0.022; vec2 dir = c + fl * 0.6; vec3 s = vec3(0.0);
  if (uRush > 0.01) { vec3 w = vec3(0.0); for (int i = 0; i < 9; i++) { float k = (float(i) + ign(gl_FragCoord.xy)) / 9.0; vec2 q = uv - c * k * 0.13 * uRush; vec3 g = vec3(1.2 - k, 1.0 - abs(k - 0.5), 0.2 + k); s += texture(uSrc, q).rgb * g; w += g; } s /= w; }
  else s = vec3(texture(uSrc, uv + dir * ca).r, texture(uSrc, uv).g, texture(uSrc, uv - dir * ca).b);
  vec3 b = texture(uBloom, uv).rgb; s = mix(s, b, uBloomK) + b * uBloomK * 0.55;
  if (uCross > 0.002) { float n = fbm(vec2(vUv.x * uAsp * 5.0, vUv.y * 5.0 - uT * 3.4) + fl), f2 = fbm(vec2(vUv.x * uAsp * 16.0, vUv.y * 16.0 - uT * 7.0)); float fo = smoothstep(0.62 - 0.34 * uCross, 0.92 - 0.30 * uCross, n * 0.75 + f2 * 0.42); s = mix(s, uKeyCol * mix(vec3(0.16, 0.24, 0.26), vec3(0.24, 0.22, 0.18), uDawn) * (0.35 + 0.9 * f2), fo * uCross); }
  s *= 1.0 + dm * 0.10; s *= 1.0 - 0.42 * smoothstep(0.25, 1.05, length(c * vec2(min(uAsp, 2.1) / 1.6, 1.0)) * 1.5);
  s *= 1.0 - uLow * smoothstep(0.42, 0.02, vUv.y); { float ye = smoothstep(0.52, 0.10, abs(vUv.y - 0.5)); s *= 1.0 - ye * (uCap.x * smoothstep(0.50, 0.12, vUv.x) + uCap.y * smoothstep(0.50, 0.88, vUv.x)); }
  s = enc(hill(s * uExpo)); s = mix(vec3(dot(s, vec3(0.2126, 0.7152, 0.0722))), s, 1.06);
  float g = h21(gl_FragCoord.xy + fract(uT * 7.13) * 311.0) + h21(gl_FragCoord.yx + fract(uT * 5.71) * 177.0) - 1.0; s += g * 0.020 * (1.0 - 0.6 * s); s *= uFadeIn; o = vec4(s, 1.0);
}`);var Oo=class{constructor(e){this.url=e,this.on=!1,this.bins=new Uint8Array(512),this.under=0}get live(){return this.on&&!!this.c&&this.c.state==="running"&&this.heard}async enable(e){if(this.on=e,!this.c){if(!e)return;let s=this.c=new(window.AudioContext||window.webkitAudioContext);this.out=s.createGain(),this.out.gain.value=1;let r=s.createDynamicsCompressor();r.threshold.value=-10,this.out.connect(r),r.connect(s.destination),this.lp=s.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=19e3,this.lp.Q.value=.4,this.music=s.createGain(),this.music.gain.value=0,this.an=s.createAnalyser(),this.an.fftSize=1024,this.an.smoothingTimeConstant=.78,this.lp.connect(this.music),this.music.connect(this.out),this.rv=s.createConvolver();let a=s.sampleRate*2.6|0,o=s.createBuffer(2,a,s.sampleRate);for(let d=0;d<2;d++){let g=o.getChannelData(d);for(let v=0;v<a;v++)g[v]=(Math.random()*2-1)*Math.pow(1-v/a,2.8)}this.rv.buffer=o;let l=s.createGain();l.gain.value=.3,this.rv.connect(l),l.connect(this.out),this.fx=s.createGain(),this.fx.gain.value=.8,this.fx.connect(this.out),this.fx.connect(this.rv),this.noise=o;let c=this.el=new Audio(this.url);c.loop=!0,c.preload="auto";let h=s.createMediaElementSource(c);h.connect(this.lp),h.connect(this.an);let f=()=>this.told&&this.told();c.onplaying=()=>{this.heard=!0,f()},c.onpause=()=>{this.heard=!1,f()},s.onstatechange=f,c.currentTime=1.9}let t=this.music.gain,n=(s,r)=>{let a=this.c.currentTime;t.cancelScheduledValues(a),t.setTargetAtTime(s,a,r)};if(!e){n(0,.25),setTimeout(()=>{this.on||this.el.pause()},1200);return}this.c.resume().catch(()=>{});try{await this.el.play()}catch{return}this.on?n(.85,.15):this.el.pause()}rest(e){!this.c||!this.on||(e?(this.el.pause(),this.c.suspend()):this.enable(!0))}water(e){this.c&&Math.abs(e-this.under)>.01&&(this.under=e,this.lp.frequency.setTargetAtTime(19e3*Math.pow(620/19e3,e),this.c.currentTime,.12))}read(){return this.live?(this.an.getByteFrequencyData(this.bins),!0):!1}tone(e,t=2.2,n=.22){if(!this.live)return;let s=this.c,r=s.currentTime;[[1,1],[2.001,.42],[3.003,.16],[4.02,.07]].forEach(([a,o])=>{let l=s.createOscillator(),c=s.createGain();l.frequency.value=e*a,c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(n*o,r+.006),c.gain.exponentialRampToValueAtTime(1e-4,r+t/Math.sqrt(a)),l.connect(c),c.connect(this.fx),l.start(r),l.stop(r+t)})}pop(){if(!this.live)return;let e=this.c,t=e.currentTime,n=e.createOscillator(),s=e.createGain(),r=380+Math.random()*260;n.frequency.setValueAtTime(r,t),n.frequency.exponentialRampToValueAtTime(r*2.4,t+.035),s.gain.setValueAtTime(.32,t),s.gain.exponentialRampToValueAtTime(1e-4,t+.07),n.connect(s),s.connect(this.fx),n.start(t),n.stop(t+.08)}rush(e){if(!this.live)return;let t=this.c,n=t.currentTime,s=t.createBufferSource(),r=t.createBiquadFilter(),a=t.createGain();s.buffer=this.noise,r.type="bandpass",r.Q.value=.6,r.frequency.setValueAtTime(e?2600:300,n),r.frequency.exponentialRampToValueAtTime(e?180:3200,n+1.1),a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(.75,n+.06),a.gain.exponentialRampToValueAtTime(.001,n+2),s.connect(r),r.connect(a),a.connect(this.fx),s.start(n)}};var Gs=i=>document.querySelector(i),ot=(i,e,t)=>new z(i,e,t),{clamp:Rn,lerp:Xt}=zs,_t=(i,e,t)=>(t=Rn((t-i)/(e-i),0,1),t*t*(3-2*t)),Eg=new URLSearchParams(location.search),us=matchMedia("(prefers-reduced-motion: reduce)").matches,Lr=matchMedia("(pointer: coarse)").matches,lc=document.documentElement;function Bo(){lc.classList.add("flat","ready")}async function wg(){let i=Gs("#c"),e;try{e=new Po({canvas:i,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"})}catch{return Bo()}let t=e.getContext();if(!t.getExtension("EXT_color_buffer_float")&&!t.getExtension("EXT_color_buffer_half_float"))return Bo();let n=!!t.getExtension("EXT_color_buffer_float");t.getExtension("OES_texture_float_linear"),e.autoClear=!1,e.outputColorSpace=Ki,e.toneMapping=Fn,e.info.autoReset=!1;let s=t.getExtension("WEBGL_debug_renderer_info"),r=s?String(t.getParameter(s.UNMASKED_RENDERER_WEBGL)):"";if(/swiftshader|llvmpipe|basic render/i.test(r)&&!Eg.has("force"))return Bo();let o=Lr?0:/intel|uhd|iris/i.test(r)&&!/arc/i.test(r)?1:2,l=[{n:288,msaa:2,steps:46,shaft:12,vol:.4,px:125e4,jel:16,snow:7e3},{n:512,msaa:2,steps:64,shaft:18,vol:.42,px:2e6,jel:26,snow:14e3},{n:1024,msaa:4,steps:92,shaft:28,vol:.5,px:52e5,jel:34,snow:26e3}][o],c=0,h=10,f=Gs("#load i"),d=()=>{c++,f.style.transform=`scaleX(${c/h})`},g="a/",[v,M]=await Promise.all([rh(g,d),fetch(g+"dragon.bin").then(U=>{if(!U.ok)throw 0;return U.arrayBuffer()}).then(U=>(d(),U)),document.fonts?document.fonts.load("300 40px Inter").catch(()=>0):0]),p=await nh(M);d();let m=14.3586,E=1.55,R=new Do(m,E),y=U=>({value:U}),w=ot(-.64,.5,-.36).normalize(),T=ot(.36,.085,-.92).normalize(),u={uT:y(0),uDawn:y(0),uUnder:y(0),uCinI:y(1),uFlash:y(0),uFlashP:y(ot(0,24,0)),uMoon:y(w),uSun:y(T),uKeyDir:y(w.clone()),uKeyCol:y(ot(1,1,1)),uCin:y(ot(0,0,0)),uCam:y(ot(0,0,0)),uRes:y(new Ye(1,1)),uSwell:y(.5),uRip:y(null),uCaus:y(null),uTrail:y(R.tex),uLen:y(R.len),uScale:y(E),uMirror:y(0),uShadow:y(0),uShM:y(new st),uShT:y(null),uNoise:y(v.noi),uSolid:y(1),uSpirit:y(0),uDen:y(v.den),uLit:y(v.lit),uDis:y(v.dis),uCC:y(Uo.c),uCH:y(Uo.h),uHome:y(1),uFade:y(1),uDep:y(null),uInvVP:y(new st),uVP:y(new st),uFwd:y(ot(0,0,-1)),uNF:y(new Ye(.15,2200)),uReflD:y(null),uReflC:y(null),uPrev:y(null),uHit:y(Array.from({length:24},()=>new pt)),uHits:y(0),uEv:y(Array.from({length:48},()=>new pt(0,0,0,-99))),uEvV:y(Array.from({length:48},()=>new pt)),uDepL:y(null),uMain:y(null),uVol:y(null),uVolS:y(new Ye),uSrc:y(null),uPx:y(new Ye),uFirst:y(0),uAmt:y(1),uBloom:y(null),uFlow:y(null),uFadeIn:y(0),uWet:y(0),uAsp:y(1),uCross:y(0),uExpo:y(1),uBloomK:y(.12),uRush:y(0),uBrush:y(new pt(-1,-1,0,0)),uBrushV:y(new Ye),uGrab:y(null),uCells:y(null),uHist:y(null),uWA:y(null),uWB:y(null),uWM:y(0),uCinR:y(.16),uLow:y(.2),uCap:y(new Ye),uDusk:y(0)},b={main:new Xn,refl:new Xn,shad:new Xn,add:new Xn,glass:new Xn,front:new Xn},D=ih(p,u,l),C=new Si;C.add(D.skin,D.hair);let N=ch(u),V=uh(u),I=dh(u),k=gh(u),G=ph(u,l.jel),Z=mh(u,l.snow),H=fh(u),j=sh(p,l.n),Y=new Fo(e,u,l.n,!n);u.uSA=y(j.a),u.uSB=y(j.b),u.uGrain.value=Math.sqrt(1048576/(l.n*l.n))*.5;let ee=xh();u.uWordT.value=ee,b.main.add(C,N,V),G.renderOrder=1,Z.renderOrder=2,k.renderOrder=3,Y.back.renderOrder=4,I.obj.renderOrder=5,b.add.add(G,Z,k,Y.back,I.obj),H.forEach(U=>b.glass.add(U)),b.front.add(Y.front);let se=new fn(36,1,.15,2200),Ee=new es(-1,1,1,-1,0,1),Ve=new es(-15,15,15,-15,1,80),Q=new It;Q.setAttribute("position",new Pt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let ye=new Ht(Q,null),we=new Xn;ye.frustumCulled=!1,we.add(ye);let Ce=(U,X)=>{ye.material=U,e.setRenderTarget(X),X&&u.uRes.value.set(X.width,X.height),e.render(we,Ee)},Me=gn,Ge={type:Me,depthBuffer:!1,minFilter:kt,magFilter:kt,generateMipmaps:!1},it=(U,X,oe)=>new nn(Math.max(2,U|0),Math.max(2,X|0),{...Ge,...oe}),Ue=(U,X)=>{let oe=new qn(U,X,An);return oe.minFilter=oe.magFilter=ft,oe},yt=it(512,512,{...{wrapS:Ti,wrapT:Ti},generateMipmaps:!0,minFilter:Yn}),Ze=[it(512,512),it(512,512)],Dt=[it(160,90),it(160,90)],Mt=it(1536,1536,{type:Yt,depthBuffer:!0});Mt.depthTexture=Ue(1536,1536),u.uShT.value=Mt.depthTexture,u.uCaus.value=yt.texture;let Ie=null,lt=0,qt=0,St=1;function Jt(){lt=innerWidth,qt=innerHeight;let U=Math.min(devicePixelRatio||1,2),X=Math.sqrt(l.px/(lt*qt*U*U)),oe=U*Math.min(1,X)*St,ce=Math.round(lt*oe),re=Math.round(qt*oe);if(Ie&&Ie.w===ce&&Ie.h===re)return;Ie&&Object.values(Ie).flat().forEach(Bt=>Bt&&Bt.dispose&&Bt.dispose()),e.setPixelRatio(1),e.setSize(ce,re,!1),se.aspect=lt/qt,u.uAsp.value=lt/qt;let $e=it(ce,re,{samples:l.msaa,depthBuffer:!0});$e.depthTexture=Ue(ce,re);let Qe=it(ce/2,re/2,{depthBuffer:!0});Qe.depthTexture=Ue(Qe.width,Qe.height);let Ct=[],tn=ce,dn=re;for(let Bt=0;Bt<7;Bt++)tn/=2,dn/=2,Ct.push(it(tn,dn));Ie={w:ce,h:re,main:$e,refl:Qe,reflC:it(ce/4,re/4),lin:it(ce,re,{minFilter:ft,magFilter:ft,type:n?Gt:Me,format:Ai}),vol:it(ce*l.vol,re*l.vol),comp:it(ce,re),grab:it(ce/2,re/2,{generateMipmaps:!0,minFilter:Yn}),bl:Ct},u.uDepL.value=Ie.lin.texture,u.uReflD.value=Ie.refl.texture,u.uReflC.value=Ie.reflC.texture}let bt={lin:_h(u),join:yh(u),copy:Mh(u),down:Sh(u),up:bh(u),flow:Th(u),fin:Eh(u),cloud:ac(u,l.steps),cloudR:ac(u,o?40:24),shaft:oh(u,l.shaft),caus:lh(u),rip:hh(u)},an=new Uint8Array(256*4),L=new Un(an,16,16,Wt);L.needsUpdate=!0,u.uCells.value=L;let on=new Uint8Array(2048),ut=new Un(on,64,32,Ai);ut.minFilter=ut.magFilter=kt,ut.unpackAlignment=1,u.uHist.value=ut;let tt=new Float32Array(256),he=new Float32Array(8),Ut=[261.63,293.66,329.63,392,440,523.25,587.33,659.25],Be=["cloud","awan","\u96F2","nube","\uAD6C\uB984","nuage","\u0633\u062D\u0627\u0628\u0629","\u043E\u0431\u043B\u0430\u043A\u043E","\u0E40\u0E21\u0E06","Wolke","m\xE2y","\u092C\u093E\u0926\u0932"].map(U=>{let X=document.createElement("canvas");X.width=768,X.height=384;let oe=X.getContext("2d");oe.fillStyle="#000",oe.fillRect(0,0,768,384),oe.fillStyle="#fff",oe.textAlign="center",oe.textBaseline="middle";let ce=210,re=()=>{oe.font=`500 ${ce}px Inter, "Segoe UI", "Noto Sans", system-ui, sans-serif`};re();let $e=oe.measureText(U).width;$e>600&&(ce*=600/$e,re()),"filter"in oe&&(oe.filter="blur(7px)"),oe.fillText(U,384,200);let Qe=new hr(X);return Qe.colorSpace=Zn,Qe.generateMipmaps=!0,Qe.minFilter=Yn,Qe.anisotropy=4,Qe}),S=[-19,-31,-43,-55],x=[2.7,-2.7,2.7,-2.7],F=[[0,[0,2.7,76],[0,9.4,0],32,0],[.05,[-1,2.9,71],[0,10,0],32,0],[.12,[-9,3.4,54],[1,9.2,4],36,.1],[.2,[-10,3.8,50],[2,8,10],38,.16],[.27,[5,5,46],[0,7.6,25],38,-.28],[.33,[9,5.6,42],[0,7.4,26],36,-.36],[.39,[6,5,48],[0,5,26],38,0],[.432,[1.5,1.5,45],[0,-.6,26],42,0],[.452,[.5,-1.8,43],[0,-4,25],44,0],[.505,[-1,-13.5,37],[.5,-4.5,21.5],46,.12],[.57,[3.8,S[0]+.6,36],[x[0]*.25,S[0],20],38,0],[.612,[2.2,S[0]-.4,35.6],[x[0]*.25,S[0]-.4,20],38,0],[.65,[-3.8,S[1]+.6,36],[x[1]*.25,S[1],20],38,0],[.69,[-2.2,S[1]-.4,35.6],[x[1]*.25,S[1]-.4,20],38,0],[.728,[3.8,S[2]+.6,36],[x[2]*.25,S[2],20],38,0],[.768,[2.2,S[2]-.4,35.6],[x[2]*.25,S[2]-.4,20],38,0],[.806,[-3.8,S[3]+.6,36],[x[3]*.25,S[3],20],38,0],[.846,[-2.2,S[3]-.4,35.6],[x[3]*.25,S[3]-.4,20],38,0],[.872,[-.5,-34,37],[0,-22,20],46,0],[.897,[0,-4.5,42],[1,6,18],48,0],[.912,[0,2.4,47],[2,8.5,10],44,0],[.945,[0,2.8,58],[3.5,9.5,0],38,0],[1,[0,3,64],[4,10.4,0],36,0]],ne=(U,X)=>{let oe=0;for(;oe<F.length-2&&X>F[oe+1][0];)oe++;let ce=F[Math.max(oe-1,0)],re=F[oe],$e=F[oe+1],Qe=F[Math.min(oe+2,F.length-1)],Ct=$e[0]-re[0],tn=Rn((X-re[0])/Ct,0,1),dn=U(re),Bt=U($e),yn=oe?(Bt-U(ce))/($e[0]-ce[0])*Ct:0,Bn=oe<F.length-2?(U(Qe)-dn)/(Qe[0]-re[0])*Ct:0,Mn=Bt-dn;Mn*yn<=0?yn=0:yn=Math.sign(Mn)*Math.min(Math.abs(yn),3*Math.abs(Mn)),Mn*Bn<=0?Bn=0:Bn=Math.sign(Mn)*Math.min(Math.abs(Bn),3*Math.abs(Mn));let Sn=tn*tn,Nt=Sn*tn;return dn*(2*Nt-3*Sn+1)+yn*(Nt-2*Sn+tn)+Bt*(3*Sn-2*Nt)+Bn*(Nt-Sn)},K=(U,X)=>ot(ne(oe=>oe[U][0],X),ne(oe=>oe[U][1],X),ne(oe=>oe[U][2],X)),ue=ot(1.5,-4.6,3).multiplyScalar(1.5).add(Uo.c),de=[[0,U=>ot(ue.x+3.4*Math.cos(U*.8),ue.y+2.2+1.2*Math.sin(U*.63),ue.z-2.5+3*Math.sin(U*.8)),{min:2.2,max:7,gain:1.4,turn:1.7}],[.125,U=>{let X=U*.5;return ot(3+17*Math.cos(X),8.6+3.2*Math.sin(X*2+.6),11+17*Math.sin(X))},{min:5,max:24,gain:1.3,turn:1.3}],[.25,U=>{let X=U*.62;return ot(8.2*Math.sin(X),8.3+2.6*Math.sin(X*2+.5),26.5+3.6*Math.cos(X))},{min:4,max:24,gain:1.4,turn:1.7}],[.385,U=>{let X=U*.8;return ot(7.2*Math.cos(X),1.6+6.4*Math.sin(X),27+2.4*Math.sin(X*.5))},{min:5,max:26,gain:1.6,turn:1.7}],[.45,U=>{let X=U*.55;return ot(8.5*Math.cos(X),-5.4+1.2*Math.sin(X*2),22+6.5*Math.sin(X))},{min:4,max:24,gain:1.4,turn:1.6}],[.54,(U,X,oe)=>{let ce=U*.66,re=Rn((X-.54)/.078,0,3.999),$e=Math.floor(re),Qe=_t(.72,1,re-$e);return ot(Xt(x[$e],x[Math.min($e+1,3)],Qe)*1.05+4.9*Math.cos(ce),oe+2.7*Math.sin(ce*.5+.7),20+5.2*Math.sin(ce))},{min:4,max:30,gain:1.6,turn:1.9}],[.858,(U,X,oe)=>{let ce=U*.9;return ot(4.4*Math.cos(ce),oe+9,21+4*Math.sin(ce))},{min:7,max:60,gain:2.2,turn:2}],[.905,U=>{let X=U*.58;return ot(4+12*Math.sin(X),10.5+4.6*Math.sin(X*2+.4),17+7*Math.cos(X))},{min:5,max:34,gain:1.5,turn:1.6}]];function J(U,X,oe){let ce=0;for(;ce<de.length-1&&U>de[ce+1][0];)ce++;let re=de[ce],$e=de[ce+1];if(!$e)return[re[1](X,U,oe),re[2]];let Qe=_t($e[0]-.022,$e[0],U);return Qe>0?[re[1](X,U,oe).lerp($e[1](X,U,oe),Qe),Qe>.5?$e[2]:re[2]]:[re[1](X,U,oe),re[2]]}let q=0,ae=0,pe=40,A=0,$=1,te=0,le=0,me=0,_e=0,Ne=0,ie=0,We=3,Pe=1,xe=1,Xe=0,ht=0,gt=0,Dr="",Gi=0,Ri=0,De={x:0,y:0,px:0,py:0,sx:0,sy:0,vx:0,vy:0,on:!1,down:!1},Ws=ot(0,0,0),Ft=new Oo(g+"score.mp3"),Wi=()=>{let U=lc.scrollHeight-innerHeight;ae=U>0?Rn(scrollY/U,0,1):0};addEventListener("scroll",Wi,{passive:!0}),Wi(),q=ae,addEventListener("pointermove",U=>{De.x=U.clientX/lt*2-1,De.y=1-U.clientY/qt*2,De.on=!0},{passive:!0}),addEventListener("pointerdown",U=>{U.target.closest("a,button,input,form")||(De.x=U.clientX/lt*2-1,De.y=1-U.clientY/qt*2,De.on=De.down=!0,O(!0))},{passive:!0}),["pointerup","pointercancel","blur"].forEach(U=>addEventListener(U,()=>{De.down=!1,Lr&&(De.on=!1)},{passive:!0})),document.addEventListener("pointerleave",()=>{De.on=!1}),addEventListener("contextmenu",U=>{Lr&&!U.target.closest("a,input")&&U.preventDefault()});let Ci=Gs("#snd"),Nr=U=>{try{localStorage.setItem("sound",U)}catch{}},On=!0,Xi="",hs=null;try{On=localStorage.getItem("sound")!=="off"}catch{}let fi=()=>{let U=On?Ft.live?"live":"ask":"off";U!==Xi&&(Xi=U,Ci.className=U,Ci.setAttribute("aria-pressed",U==="live"),Ci.lastElementChild.textContent=U==="live"?"Sound on":U==="off"?"Sound off":Lr?"Tap for sound":"Click for sound")},Ur=U=>{U&&(U.type==="pointerdown"||U.type==="keydown")&&(hs=Ci.contains(U.target)?Xi:null),On&&!Ft.live&&Ft.enable(!0)};["pointerdown","pointerup","keydown","touchend"].forEach(U=>addEventListener(U,Ur,{capture:!0,passive:!0})),Ci.addEventListener("click",()=>{On=(hs||Xi)!=="live",hs=null,Nr(On?"on":"off"),On?Ft.enable(!0):Ft.enable(!1),fi()}),Ft.told=fi,fi(),document.addEventListener("visibilitychange",()=>{A=0,Ft.rest(document.hidden)});let Xs=0;addEventListener("resize",()=>{clearTimeout(Xs),Xs=setTimeout(()=>{Jt(),Wi()},120)});let pi=Gs("#say"),zo=Gs("#sayf");function qs(U){U=U.trim().slice(0,18),U&&(Dr=U,u.uWordN.value=65536,ee.write(U))}zo.addEventListener("submit",U=>{U.preventDefault(),pi.value.trim()&&(gt=Math.min(gt,.12),qs(pi.value),pi.blur())});let Fr=0;pi.addEventListener("input",()=>{clearTimeout(Fr),Fr=setTimeout(()=>{pi.value.trim()&&(gt=Math.min(gt,.35),qs(pi.value))},420)}),qs("Cloud Cinder");let mi=S.map(()=>new st),_=S.map(()=>ot(9,9,0)),P="",W=(U,X)=>{let oe=ot(De.sx,De.sy,.5).unproject(se);U.copy(se.position),X.copy(oe).sub(U).normalize()};function O(U){let X=ot(0,0,0),oe=ot(0,0,0);De.sx=U?De.x:De.sx,De.sy=U?De.y:De.sy,W(X,oe);let ce="";for(let re=0;re<4;re++){if(!H[re].visible)continue;let $e=mi[re].clone().invert(),Qe=X.clone().applyMatrix4($e),Ct=oe.clone().transformDirection($e),tn=(_n.z*Math.sign(Qe.z)-Qe.z)/Ct.z;if(tn<0)continue;let dn=Qe.x+Ct.x*tn,Bt=Qe.y+Ct.y*tn;if(_[re].set(dn,Bt,1),Math.abs(dn)>_n.x||Math.abs(Bt)>_n.y){_[re].z=0;continue}if(ce=re+":",re===2){let Bn=Math.floor(Bt/.5715600000000001+.5),Mn=(Bn%2+2)%2*.5,Sn=Math.floor(dn/.66-Mn+.5);if(Math.abs((Sn+Mn)*.66)<_n.x-.42&&Math.abs(Bn*.66*.866)<_n.y-.42){let Nt=(Bn+8)*16+Sn+8;ce+=Nt,(ce!==P||U)&&tt[Nt]<.3&&(tt[Nt]=1,Ft.pop(),B(mi[re],dn,Bt))}}if(re===3){let yn=Math.floor(dn/.62+4);yn>=0&&yn<8&&Math.abs(Bt)<_n.y-.3&&(ce+=yn,(ce!==P||U)&&(he[yn]=1,Ft.tone(Ut[yn])))}re===0&&U&&(ve=1)}P=ce,Lr||(i.style.cursor=ce?"pointer":"")}function B(){Te=Math.max(Te,.12)}let ge=0,Te=0,fe=0,ve=0,Le=1,Fe=0;function Je(U){for(let X=0;X<256;X++)tt[X]=tt[X]>.02?tt[X]-U*(tt[X]>.86?.5:.1):0,an[X*4]=Math.round(Rn(tt[X]>.25?.75+tt[X]*.25:tt[X]*3,0,1)*255);for(let X=0;X<8;X++)he[X]*=Math.exp(-U*1.5),an[X*4+1]=Math.round(he[X]*255);if(L.needsUpdate=!0,H[3].visible&&!P.startsWith("3:")){let X=Math.floor(pe*2.6);if(X!==Je.b){Je.b=X;let oe=[0,2,4,5,4,2,7,5,3,5,6,3,1,3,4,2],ce=oe[X%16];he[ce]=Math.max(he[ce],.62)}}if(H[2].visible&&!P.startsWith("2:")&&Math.random()<U*1.1){let X=Math.floor(Math.random()*11)-5,oe=Math.floor(Math.random()*7)-3,ce=(X+8)*16+oe+8;tt[ce]<=0&&(tt[ce]=1)}if(Le-=U,Le<0&&ve===0&&(ve=1e-4),ve>0&&(ve=Math.max(ve,1e-4)+U*1.15,ve>=1&&(ve=0,fe=(fe+1)%Be.length,Le=1.7)),u.uWA.value=Be[fe],u.uWB.value=Be[(fe+1)%Be.length],u.uWM.value=_t(0,1,ve),Fe+=U,Fe>.055){Fe=0,on.copyWithin(64,0,1984);let X=Ft.read();for(let oe=0;oe<64;oe++){let ce=Math.abs(oe-31.5)/32,re;if(X)re=Math.pow(Ft.bins[Math.floor(2+Math.pow(ce,1.7)*210+(oe>31?1:0))]/255,1.6)*1.15;else{let $e=pe*1.7;re=.5*Math.pow(Math.abs(Math.sin(oe*.37+$e)*Math.sin(oe*.81-$e*1.9)*Math.sin(oe*.13+$e*.6)),.8)+.5*Math.pow(Math.max(0,Math.sin($e*2.4)),8)*Math.exp(-ce*5)+.12*Math.random()}on[oe]=Rn(re,0,1)*255}ut.needsUpdate=!0}}function Re(U,X,oe,ce){let re=u.uHits.value;if(re>=24)return;let $e=(U-0)/72+.5,Qe=(X-20)/72+.5;$e<.02||$e>.98||Qe<.02||Qe>.98||(u.uHit.value[re].set($e,Qe,oe/72,ce),u.uHits.value=re+1)}let qe=new st,Tt=new ii,mt=new Nn,vt=ot(0,0,0),Kt=0,Ae=0;function Qt(U){pe+=U,u.uT.value=pe,q+=(ae-q)*(1-Math.exp(-U*(us?30:4.6))),Math.abs(ae-q)<1e-5&&(q=ae);let X=q,oe=Rn(1.25-se.aspect,0,.8);De.sx+=(De.x-De.sx)*(1-Math.exp(-U*9)),De.sy+=(De.y-De.sy)*(1-Math.exp(-U*9)),De.vx=(De.sx-De.px)/Math.max(U,.001),De.vy=(De.sy-De.py)/Math.max(U,.001),De.px=De.sx,De.py=De.sy;let ce=K(1,X),re=K(2,X),$e=ne(be=>be[3],X),Qe=ne(be=>be[4],X),Ct=_t(.53,.56,X)*(1-_t(.852,.868,X));if(oe>0){let be=ce.clone().sub(re);be.multiplyScalar(1+oe*Xt(1.05,.55,Ct));let zt=ce.y;ce.copy(re).add(be),ce.y=Xt(zt,ce.y,Ct),Math.sign(ce.y)!==Math.sign(zt)&&(ce.y=zt),$e*=1+oe*.22,Qe=0,re.x*=Xt(1,.2,Ct),re.y-=oe*Xt(3,1.9,Ct)*(1-_t(.86,.9,X)*.3)}if(Math.abs(ce.y)<.45&&(ce.y=.45*(ce.y<0?-1:1)+ce.y*0),!us){let be=Math.min(1,ce.distanceTo(re)/40);ce.x+=De.sx*1.5*be+Math.sin(pe*.21)*.25*be,ce.y+=(De.sy*.8+Math.sin(pe*.27+1)*.16)*be*(ce.y>2||ce.y<-3?1:.1)}let tn=K(2,X).y,[dn,Bt]=J(X,pe,tn),Bn=dn.distanceTo(R.p)>26?{...Bt,max:Math.max(Bt.max,48),turn:Bt.turn+1.2}:Bt,Mn=U;for(;Mn>1e-5;){let be=Math.min(Mn,.011111111111111112);R.step(dn,be,Bn),Mn-=be}R.write(.34);let Sn=_t(.262,.305,X)*(1-_t(.345,.385,X));if(Sn>0){let be=R.local(0,ot(0,0,.4),ot(0,0,0));re.lerp(be,Sn*.8),ce.lerp(ot(be.x*.6+4,be.y*.6+2.2,be.z+11.5),Sn*.42)}let Nt=ce.y<0;me!==0&&Nt!==me<0&&(ie=1,Nt||(Ne=.55),Ft.rush(Nt)),me=Nt?-1:1,ie*=Math.exp(-U*2.3),Ne=Nt?Ne*Math.exp(-U*9):Ne*Math.exp(-U*(.42+gt*3)),se.position.copy(ce),se.up.set(0,1,0),se.lookAt(re),se.fov=$e,se.updateProjectionMatrix(),se.projectionMatrix.elements[8]=-Qe,se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.updateMatrixWorld(!0),u.uCam.value.copy(ce),qe.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),u.uVP.value.copy(qe),u.uInvVP.value.copy(qe).invert(),se.getWorldDirection(u.uFwd.value),u.uUnder.value=Nt?1:0,Gi+=(Rn(Math.abs(ae-q)*26*_t(.38,.42,X)*(1-_t(.47,.5,X))+Math.abs(ae-q)*26*_t(.855,.87,X)*(1-_t(.91,.93,X)),0,.8)-Gi)*(1-Math.exp(-U*6)),u.uRush.value=us?0:Gi,ht=_t(.862,.9,X),u.uDawn.value=ht;let wh=ot(.56,.7,1).multiplyScalar(2.5),Ah=ot(1,.55,.26).multiplyScalar(5.4);u.uKeyCol.value.copy(wh).lerp(Ah,ht),u.uKeyDir.value.copy(w).lerp(T,ht).normalize(),u.uExpo.value=Xt(Xt(1.42,1.65,Nt?1:0),Nt?1.25:.96,ht),u.uBloomK.value=Nt?.13:Xt(.12,.085,ht),u.uLow.value+=((X>.375&&X<.44?.55:X>.9?.62:Math.max(.25,ge*.72))-u.uLow.value)*(1-Math.exp(-U*3)),u.uSwell.value=Xt(.3,.62,Math.max(_t(.3,.42,X),ht)),Pe=1-_t(.085,.135,X),u.uHome.value=Pe;let Rh=_t(.415,.445,X)*(1-_t(.882,.905,X));xe+=(1-Rh-xe)*(1-Math.exp(-U*1.9));let ko=_t(.958,.985,X);gt+=(ko-gt)*(1-Math.exp(-U*(ko>gt?.9:2.2))),ko===0&&gt<.01&&(gt=0);let Ch=Math.min(xe,1-_t(0,.55,gt));u.uSolid.value=Rn(Ch,0,1),Xe=Rn(1-xe,0,1),u.uSpirit.value=Xe*(1-gt),u.uWord.value=gt,u.uDusk.value=_t(.02,.75,gt),te+=((De.down&&!P?1:0)-te)*(1-Math.exp(-U*(De.down?2.2:3.5))),Te*=Math.exp(-U*3);let Ph=.86+.1*Math.sin(pe*7.1)*Math.sin(pe*3.3)+.08*Math.sin(pe*13.7+2),Ih=Xt(Xt(1,1.9,_t(.08,.14,X)),2.3,Xe)*Xt(1,.7,ht);$+=(Ih-$)*(1-Math.exp(-U*3)),u.uCinI.value=$*Ph*(1+te*1.7)*(1-gt*.8),R.local(0,ot(.003,-.424,.585),Ws),u.uCin.value.copy(Ws),u.uCinR.value=.165*(1+te*.5)*(1-_t(.1,.8,gt)),u.uShed.value=Xt(Xt(.012,.05,_t(.1,.16,X))*(1-.45*Sn),.06,Xe)+te*te*.26,u.uSpeed.value=R.speed,u.uLoose.value=Xt(1,1.6,te),u.uBoost.value=te*.9+Te,u.uPush.value=De.on&&!us?1:0;let fs=ot(De.vx,De.vy,0);u.uStir.value.set(se.matrixWorld.elements[0]*fs.x+se.matrixWorld.elements[4]*fs.y,se.matrixWorld.elements[1]*fs.x+se.matrixWorld.elements[5]*fs.y,se.matrixWorld.elements[2]*fs.x+se.matrixWorld.elements[6]*fs.y).clampLength(0,3),W(u.uRayO.value,u.uRayD.value);let Lh=K(1,1).z*(1+oe*1.05),Ho=(Lh-16)*Math.tan($e*Math.PI/360)*Math.min(se.aspect,1.78)*Xt(.86,.56,Rn((se.aspect-.6)/.9,0,1));u.uWordM.value.makeScale(Ho,Ho,Ho).setPosition(2.2*(se.aspect>1?1:.9),oe>0?11:10.4,16),We-=U,We<0&&!Nt&&ht<.1&&(We=Xt(5.5,1.6,_t(.05,.12,X))*(.6+Math.random()),u.uFlashP.value.set((Math.random()-.5)*20,15+Math.random()*6,(Math.random()-.5)*12),u.uFlash.value=Xt(.5,1.6,_t(.04,.12,X))*(1-_t(.3,.4,X)*.6)),u.uFlash.value*=Math.exp(-U*(Math.random()<.3?14:3.4)),u.uFlash.value<.002&&(u.uFlash.value=0),Ae+=U,Kt+=U,u.uHits.value=0;let Vo=[];for(let be=1;be<127;be++){let zt=R.P[be].y,Kn=R.P[be-1].y;if(zt*Kn<0){let Pi=zt/(zt-Kn);Vo.push([Xt(R.P[be].x,R.P[be-1].x,Pi),Xt(R.P[be].z,R.P[be-1].z,Pi),be,Math.sign(Kn-zt)])}}if(Ae>.045){Ae=0;for(let be of Vo){let zt=R.T[be[2]],Kn=R.speed,Pi=Math.min(1,Kn/9)*(be[2]<14?1:.35+.4*(1-be[2]/127));u.uEv.value[_e].set(be[0]+(Math.random()-.5)*.5,0,be[1]+(Math.random()-.5)*.5,pe),u.uEvV.value[_e].set(-zt.x*Kn,-zt.y*Kn,-zt.z*Kn,Pi),_e=(_e+1)%48}}if(!Nt||X>.4&&X<.52||X>.86){for(let be of Vo)Re(be[0],be[1],.62,.05*Math.min(1,R.speed/8)*(Math.sin(pe*9+be[2])*.6+.5));if(Math.random()<U*7){let be=R.P[Math.floor(Math.random()*127)];be.y>0&&Re(be.x+(Math.random()-.5)*3,be.z+(Math.random()-.5)*3,.28,-.028)}if(De.on&&u.uRayD.value.y<-.004&&!Nt){let be=-u.uRayO.value.y/u.uRayD.value.y,zt=Math.min(1,Math.hypot(De.vx,De.vy));be<90&&zt>.04&&Re(u.uRayO.value.x+u.uRayD.value.x*be,u.uRayO.value.z+u.uRayD.value.z*be,.5+be*.008,-.05*zt)}}for(let be=0;be<4;be++){let zt=Math.abs(tn-S[be])<13&&Ct>.01;if(H[be].visible=zt,!zt)continue;let Kn=x[be]<0?-1:1;Tt.set(.05*Math.sin(pe*.31+be)-De.sy*.05,Kn*-.3+.1*Math.sin(pe*.23+be*2)+De.sx*.1,.025*Math.sin(pe*.27+be)),mt.setFromEuler(Tt);let Pi=oe>0?.8:1;mi[be].compose(ot(x[be]*(oe>0?0:1),S[be]+.22*Math.sin(pe*.4+be*1.3)+(oe>0?.9:0),20),mt,ot(Pi,Pi,Pi));let Br=H[be].material.uniforms;Br.uM.value.copy(mi[be]),Br.uMi.value.copy(mi[be]).invert(),Br.uPtr.value.copy(_[be]),Br.uOn.value=De.on?1:0}let Or=-1,cc=1e9;for(let be=0;be<4;be++)if(H[be].visible){let zt=Math.abs(tn-S[be]);zt<cc&&(cc=zt,Or=be)}u.uSide.value=Or>=0?1:0,Or>=0?(u.uSlab.value.copy(mi[Or]).invert(),u.uSlabH.value.copy(_n),De.on&&O(!1),Je(U)):P&&(P="",i.style.cursor=""),u.uCross.value=us?0:ie,u.uWet.value=us?0:Ne,Ft.water(Nt?1:0),Ri=Math.min(1,Ri+U/1.6),u.uFadeIn.value=Ri*Ri*(3-2*Ri),gi(X)}function rt(U){{Y.step(Ce,Math.min(U,1/24));let X=Math.max(1,Math.min(3,Math.round(U*90)));for(let ce=0;ce<X;ce++)u.uPrev.value=Ze[0].texture,Ce(bt.rip,Ze[1]),Ze.reverse(),u.uHits.value=0;u.uPrev.value=Dt[0].texture,u.uDt.value=U;let oe=De.on&&!us?.05:0;u.uBrush.value.set(De.sx*.5+.5,De.sy*.5+.5,0,0),u.uBrushV.value.set(Rn(De.vx*oe,-.4,.4),Rn(De.vy*oe,-.4,.4)),Ce(bt.flow,Dt[1]),Dt.reverse()}}function $n(){let U=u.uUnder.value>.5,X=!U;e.info.reset(),u.uRip.value=Ze[0].texture,u.uFlow.value=Dt[0].texture,U&&Ce(bt.caus,yt);let oe=u.uSolid.value>.01||u.uSpirit.value>.01;if(C.visible=oe,X&&oe&&o>0){let re=R.P[50];Ve.position.copy(re).addScaledVector(u.uKeyDir.value,40),Ve.up.set(0,1,0),Ve.lookAt(re),Ve.updateMatrixWorld(!0),u.uShM.value.multiplyMatrices(Ve.projectionMatrix,Ve.matrixWorldInverse),u.uShadow.value=1,b.shad.add(C),e.setRenderTarget(Mt),e.setClearColor(0,1),e.clear(),u.uShT.value=null,e.render(b.shad,Ve),u.uShT.value=Mt.depthTexture,u.uShadow.value=0}if(X){u.uMirror.value=1,b.refl.add(C,k,Y.back),e.setRenderTarget(Ie.refl),u.uRes.value.set(Ie.refl.width,Ie.refl.height),e.setClearColor(0,0),e.clear();let re=u.uSide.value;u.uSide.value=0,e.render(b.refl,se),u.uSide.value=re,u.uDep.value=Ie.refl.depthTexture,Ce(bt.cloudR,Ie.reflC),u.uMirror.value=0,b.add.add(k,Y.back)}b.main.add(C),u.uRes.value.set(Ie.w,Ie.h),e.setRenderTarget(Ie.main),e.setClearColor(0,1),e.clear(),N.visible=!U||se.position.y>-26,e.render(b.main,se),u.uDep.value=Ie.main.depthTexture,Ce(bt.lin,Ie.lin),Ce(U?bt.shaft:bt.cloud,Ie.vol),u.uMain.value=Ie.main.texture,u.uVol.value=Ie.vol.texture,u.uVolS.value.set(Ie.vol.width,Ie.vol.height),Ce(bt.join,Ie.comp),G.visible=Z.visible=U,I.obj.visible=pe-jt()<5,e.setRenderTarget(Ie.comp),u.uRes.value.set(Ie.w,Ie.h),e.render(b.add,se),u.uSide.value>.5&&(u.uSrc.value=Ie.comp.texture,Ce(bt.copy,Ie.grab),u.uGrab.value=Ie.grab.texture,e.setRenderTarget(Ie.comp),u.uRes.value.set(Ie.w,Ie.h),e.render(b.glass,se),e.render(b.front,se));let ce=Ie.comp;for(let re=0;re<Ie.bl.length;re++)u.uSrc.value=ce.texture,u.uPx.value.set(1/ce.width,1/ce.height),u.uFirst.value=re?0:1,Ce(bt.down,Ie.bl[re]),ce=Ie.bl[re];for(let re=Ie.bl.length-1;re>0;re--)u.uSrc.value=Ie.bl[re].texture,u.uPx.value.set(1/Ie.bl[re].width,1/Ie.bl[re].height),u.uAmt.value=.92,Ce(bt.up,Ie.bl[re-1]);u.uBloom.value=Ie.bl[0].texture,u.uSrc.value=Ie.comp.texture,u.uRes.value.set(Ie.w,Ie.h),ye.material=bt.fin,e.setRenderTarget(null),e.render(we,Ee)}let jt=()=>u.uEv.value.reduce((U,X)=>Math.max(U,X.w),-99),ds=[...document.querySelectorAll("[data-a]")].map(U=>({el:U,a:+U.dataset.a,b:+U.dataset.b,on:null,side:U.classList.contains("l")?-1:U.classList.contains("r")?1:0})),Jn=Gs("#rail i");function gi(U){let X=0,oe=0;for(let re of ds){let Qe=Math.min(re.a<=0?1:_t(re.a,re.a+.012,U),re.b>=1?1:1-_t(re.b-.012,re.b,U)),Ct=Qe>.01;if(re.side<0?X=Math.max(X,Qe):re.side>0&&(oe=Math.max(oe,Qe)),Ct!==re.on&&(re.on=Ct,re.el.classList.toggle("on",Ct),re.el.inert=!Ct),Ct){re.el.style.opacity=Qe.toFixed(3);let tn=U<(re.a+re.b)/2?(1-Qe)*26:(Qe-1)*26;re.el.style.transform=`translate3d(0,${tn.toFixed(1)}px,0)`}}let ce=innerWidth<innerHeight||innerWidth<761;u.uCap.value.set(ce?0:X*.5,ce?0:oe*.5),ge=ce?Math.max(X,oe):0,Jn.style.transform=`scaleY(${U.toFixed(4)})`}Jt();{let U=J(q,pe,K(2,q).y)[0];R.reset(U,ot(.6,.1,.7)),me=K(1,q).y<0?-1:1,xe=q>.43&&q<.89?0:1;for(let X=0;X<480;X++){pe+=1/60;let[oe,ce]=J(q,pe,K(2,q).y);R.step(oe,1/60,ce)}R.write(.34),Y.first=!0}let je=0,Rt=0,ln=0,xt=0,Ot=!1;function Cn(U){if(je+=U,Rt++,Rt<45)return;let X=je/Rt*1e3;je=Rt=0,X>21&&St>.5?(St=Math.max(.5,St*(X>34?.78:.88)),ln=0,Jt()):X<17.2&&St<1?++ln>9&&(St=Math.min(1,St*1.1),ln=0,Jt()):ln=0}function Ys(U){if(xt=requestAnimationFrame(Ys),Ot)return;let X=A?Math.min((U-A)/1e3,.1):1/60;A=U,Qt(X),rt(X),$n(),U>6e3&&Cn(X)}Qt(1/60),rt(1/60),$n(),Ri=0,d(),lc.classList.add("ready"),setTimeout(Ur,300),xt=requestAnimationFrame(Ys)}wg().catch(i=>{Bo()});
