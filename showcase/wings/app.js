/* three.js (MIT), meshoptimizer (MIT): licences.txt */
var Zl=0,Sc=1,Ql=2;var hr=1,eh=2,Es=3,Ai=0,fn=1,yt=2,Wi=0,Ts=1,wc=2,Ec=3,Tc=4,di=5;var qi=100,th=101,nh=102,ih=103,sh=104,rh=200,zn=201,ah=202,oh=203,Ac=204,Xi=205,ch=206,lh=207,hh=208,uh=209,dh=210,fh=211,ph=212,mh=213,gh=214,ha=0,ua=1,da=2,nn=3,fa=4,pa=5,ma=6,ga=7,Rc=0,vh=1,xh=2,$n=0,Cc=1,Pc=2,Ic=3,Lc=4,Dc=5,Nc=6,Fc=7;var Uc=300,fi=301,Ri=302,ur=303,dr=304,Dt=1e3,Rn=1001,va=1002,mt=1003,ka=1004;var Oc=1005;var gt=1006,bh=1007;var sn=1008;var kt=1009,Bc=1010,kc=1011,As=1012,za=1013,wn=1014,Yt=1015,Wt=1016,Ha=1017,Ga=1018,Ki=1020,zc=35902,Hc=35899,Gc=1021,Vc=1022,En=1023,Kn=1026,Zn=1027,pi=1028,Va=1029,Dn=1030,Wa=1031;var qa=1033,fr=33776,pr=33777,mr=33778,gr=33779,Xa=35840,Ka=35841,ja=35842,Ya=35843,Ja=36196,$a=37492,Za=37496,Qa=37488,eo=37489,vr=37490,to=37491,no=37808,io=37809,so=37810,ro=37811,ao=37812,oo=37813,co=37814,lo=37815,ho=37816,uo=37817,fo=37818,po=37819,mo=37820,go=37821,vo=36492,xo=36494,bo=36495,_o=36283,yo=36284,xr=36285,Mo=36286;var Ks=2300,xa=2301,ca=2302,vc=2303,xc=2400,bc=2401,_c=2402;var _h=3200;var Wc=0,yh=1,mi="",_n="srgb",Hi="srgb-linear",js="linear",pt="srgb";var la=7680;var Mh=519,Sh=512,wh=513,Eh=514,qc=515,Th=516,Ah=517,Xc=518,Kc=519,Rh=35044,Qn=35048;var ct="300 es",Cn=2e3,Ys=2001;function nd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var id={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(id.Float16Array=Float16Array);function sd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ch(){let i=Js("canvas");return i.style.display="block",i}var Rl={},vs=null;function jc(...i){let e="THREE."+i.shift();vs?vs("log",e,...i):console.log(e,...i)}function Ph(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ve(...i){i=Ph(i);let e="THREE."+i.shift();if(vs)vs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ge(...i){i=Ph(i);let e="THREE."+i.shift();if(vs)vs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Xn(...i){let e=i.join(" ");e in Rl||(Rl[e]=!0,Ve(...i))}function Ih(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Lh={[ha]:ha,[da]:ma,[fa]:fa,[nn]:pa,[ua]:ua,[ma]:da,[ga]:ga,[pa]:nn},jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jo=Math.PI/180,ba=180/Math.PI;function br(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function rd(i,e){return(i%e+e)%e}function Yo(i,e,t){return(1-t)*i+t*e}function So(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Yc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ad(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function od(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var He=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,c){let o=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],g=r[a+1],x=r[a+2],R=r[a+3];if(d!==R||o!==f||l!==g||h!==x){let m=o*f+l*g+h*x+d*R;m<0&&(f=-f,g=-g,x=-x,R=-R,m=-m);let p=1-c;if(m<.9995){let b=Math.acos(m),A=Math.sin(b);p=Math.sin(p*b)/A,c=Math.sin(c*b)/A,o=o*p+f*c,l=l*p+g*c,h=h*p+x*c,d=d*p+R*c}else{o=o*p+f*c,l=l*p+g*c,h=h*p+x*c,d=d*p+R*c;let b=1/Math.sqrt(o*o+l*l+h*h+d*d);o*=b,l*=b,h*=b,d*=b}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let c=n[s],o=n[s+1],l=n[s+2],h=n[s+3],d=r[a],f=r[a+1],g=r[a+2],x=r[a+3];return e[t]=c*x+h*d+o*g-l*f,e[t+1]=o*x+h*f+l*d-c*g,e[t+2]=l*x+h*g+c*f-o*d,e[t+3]=h*x-c*d-o*f-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,c=Math.cos,o=Math.sin,l=c(n/2),h=c(s/2),d=c(r/2),f=o(n/2),g=o(s/2),x=o(r/2);switch(a){case"XYZ":this._x=f*h*d+l*g*x,this._y=l*g*d-f*h*x,this._z=l*h*x+f*g*d,this._w=l*h*d-f*g*x;break;case"YXZ":this._x=f*h*d+l*g*x,this._y=l*g*d-f*h*x,this._z=l*h*x-f*g*d,this._w=l*h*d+f*g*x;break;case"ZXY":this._x=f*h*d-l*g*x,this._y=l*g*d+f*h*x,this._z=l*h*x+f*g*d,this._w=l*h*d-f*g*x;break;case"ZYX":this._x=f*h*d-l*g*x,this._y=l*g*d+f*h*x,this._z=l*h*x-f*g*d,this._w=l*h*d+f*g*x;break;case"YZX":this._x=f*h*d+l*g*x,this._y=l*g*d+f*h*x,this._z=l*h*x-f*g*d,this._w=l*h*d-f*g*x;break;case"XZY":this._x=f*h*d-l*g*x,this._y=l*g*d-f*h*x,this._z=l*h*x+f*g*d,this._w=l*h*d+f*g*x;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],c=t[5],o=t[9],l=t[2],h=t[6],d=t[10],f=n+c+d;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(h-o)*g,this._y=(r-l)*g,this._z=(a-s)*g}else if(n>c&&n>d){let g=2*Math.sqrt(1+n-c-d);this._w=(h-o)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+l)/g}else if(c>d){let g=2*Math.sqrt(1+c-n-d);this._w=(r-l)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(o+h)/g}else{let g=2*Math.sqrt(1+d-n-c);this._w=(a-s)/g,this._x=(r+l)/g,this._y=(o+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=t._x,o=t._y,l=t._z,h=t._w;return this._x=n*h+a*c+s*l-r*o,this._y=s*h+a*o+r*c-n*l,this._z=r*h+a*l+n*o-s*c,this._w=a*h-n*c-s*o-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=this.dot(e);c<0&&(n=-n,s=-s,r=-r,a=-a,c=-c);let o=1-t;if(c<.9995){let l=Math.acos(c),h=Math.sin(l);o=Math.sin(o*l)/h,t=Math.sin(t*l)/h,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,c=e.z,o=e.w,l=2*(a*s-c*n),h=2*(c*t-r*s),d=2*(r*n-a*t);return this.x=t+o*l+a*d-c*h,this.y=n+o*h+c*l-r*d,this.z=s+o*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,c=t.y,o=t.z;return this.x=s*o-r*c,this.y=r*a-n*o,this.z=n*c-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jo.copy(this).projectOnVector(e),this.sub(Jo)}reflect(e){return this.sub(Jo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jo=new X,Cl=new dn,qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,c,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,o,l)}set(e,t,n,s,r,a,c,o,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=c,h[3]=t,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[3],o=n[6],l=n[1],h=n[4],d=n[7],f=n[2],g=n[5],x=n[8],R=s[0],m=s[3],p=s[6],b=s[1],A=s[4],y=s[7],T=s[2],M=s[5],u=s[8];return r[0]=a*R+c*b+o*T,r[3]=a*m+c*A+o*M,r[6]=a*p+c*y+o*u,r[1]=l*R+h*b+d*T,r[4]=l*m+h*A+d*M,r[7]=l*p+h*y+d*u,r[2]=f*R+g*b+x*T,r[5]=f*m+g*A+x*M,r[8]=f*p+g*y+x*u,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],h=e[8];return t*a*h-t*c*l-n*r*h+n*c*o+s*r*l-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],h=e[8],d=h*a-c*l,f=c*o-h*r,g=l*r-a*o,x=t*d+n*f+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/x;return e[0]=d*R,e[1]=(s*l-h*n)*R,e[2]=(c*n-s*a)*R,e[3]=f*R,e[4]=(h*t-s*o)*R,e[5]=(s*r-c*t)*R,e[6]=g*R,e[7]=(n*o-l*t)*R,e[8]=(a*t-n*r)*R,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,c){let o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*a+l*c)+a+e,-s*l,s*o,-s*(-l*a+o*c)+c+t,0,0,1),this}scale(e,t){return Xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($o.makeScale(e,t)),this}rotate(e){return Xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($o.makeRotation(-e)),this}translate(e,t){return Xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($o.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$o=new qe,Pl=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Il=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cd(){let i={enabled:!0,workingColorSpace:Hi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hi]:{primaries:e,whitePoint:n,transfer:js,toXYZ:Pl,fromXYZ:Il,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Pl,fromXYZ:Il,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}var it=cd();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var is,_a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{is===void 0&&(is=Js("canvas")),is.width=e.width,is.height=e.height;let s=is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ld=0,xs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(Zo(s[a].image)):r.push(Zo(s[a]))}else r=Zo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Zo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var hd=0,Qo=new X,Kt=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Rn,s=Rn,r=gt,a=sn,c=En,o=kt,l=i.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=br(),this.name="",this.source=new xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=o,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qo).x}get height(){return this.source.getSize(Qo).y}get depth(){return this.source.getSize(Qo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dt:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dt:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Uc;Kt.DEFAULT_ANISOTROPY=1;var dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ot(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,l=o[0],h=o[4],d=o[8],f=o[1],g=o[5],x=o[9],R=o[2],m=o[6],p=o[10];if(Math.abs(h-f)<.01&&Math.abs(d-R)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+R)<.1&&Math.abs(x+m)<.1&&Math.abs(l+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,y=(g+1)/2,T=(p+1)/2,M=(h+f)/4,u=(d+R)/4,_=(x+m)/4;return A>y&&A>T?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=M/n,r=u/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=_/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=u/r,s=_/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-x)*(m-x)+(d-R)*(d-R)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-x)/b,this.y=(d-R)/b,this.z=(f-h)/b,this.w=Math.acos((l+g+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ya=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let c=this.textures[r],o=c.images?c.images[0]:c.image;o.width=e,o.height=t,o.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lt=class extends ya{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$s=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bs=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ht=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,c,o,l,h,d,f,g,x,R,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,o,l,h,d,f,g,x,R,m)}set(e,t,n,s,r,a,c,o,l,h,d,f,g,x,R,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=c,p[13]=o,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=g,p[7]=x,p[11]=R,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ss.setFromMatrixColumn(e,0).length(),r=1/ss.setFromMatrixColumn(e,1).length(),a=1/ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),c=Math.sin(n),o=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*h,g=a*d,x=c*h,R=c*d;t[0]=o*h,t[4]=-o*d,t[8]=l,t[1]=g+x*l,t[5]=f-R*l,t[9]=-c*o,t[2]=R-f*l,t[6]=x+g*l,t[10]=a*o}else if(e.order==="YXZ"){let f=o*h,g=o*d,x=l*h,R=l*d;t[0]=f+R*c,t[4]=x*c-g,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-c,t[2]=g*c-x,t[6]=R+f*c,t[10]=a*o}else if(e.order==="ZXY"){let f=o*h,g=o*d,x=l*h,R=l*d;t[0]=f-R*c,t[4]=-a*d,t[8]=x+g*c,t[1]=g+x*c,t[5]=a*h,t[9]=R-f*c,t[2]=-a*l,t[6]=c,t[10]=a*o}else if(e.order==="ZYX"){let f=a*h,g=a*d,x=c*h,R=c*d;t[0]=o*h,t[4]=x*l-g,t[8]=f*l+R,t[1]=o*d,t[5]=R*l+f,t[9]=g*l-x,t[2]=-l,t[6]=c*o,t[10]=a*o}else if(e.order==="YZX"){let f=a*o,g=a*l,x=c*o,R=c*l;t[0]=o*h,t[4]=R-f*d,t[8]=x*d+g,t[1]=d,t[5]=a*h,t[9]=-c*h,t[2]=-l*h,t[6]=g*d+x,t[10]=f-R*d}else if(e.order==="XZY"){let f=a*o,g=a*l,x=c*o,R=c*l;t[0]=o*h,t[4]=-d,t[8]=l*h,t[1]=f*d+R,t[5]=a*h,t[9]=g*d-x,t[2]=x*d-g,t[6]=c*h,t[10]=R*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ud,e,dd)}lookAt(e,t,n){let s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),bi.crossVectors(n,xn),bi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),bi.crossVectors(n,xn)),bi.normalize(),Or.crossVectors(xn,bi),s[0]=bi.x,s[4]=Or.x,s[8]=xn.x,s[1]=bi.y,s[5]=Or.y,s[9]=xn.y,s[2]=bi.z,s[6]=Or.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[4],o=n[8],l=n[12],h=n[1],d=n[5],f=n[9],g=n[13],x=n[2],R=n[6],m=n[10],p=n[14],b=n[3],A=n[7],y=n[11],T=n[15],M=s[0],u=s[4],_=s[8],P=s[12],E=s[1],D=s[5],U=s[9],L=s[13],z=s[2],I=s[6],V=s[10],F=s[14],k=s[3],W=s[7],J=s[11],K=s[15];return r[0]=a*M+c*E+o*z+l*k,r[4]=a*u+c*D+o*I+l*W,r[8]=a*_+c*U+o*V+l*J,r[12]=a*P+c*L+o*F+l*K,r[1]=h*M+d*E+f*z+g*k,r[5]=h*u+d*D+f*I+g*W,r[9]=h*_+d*U+f*V+g*J,r[13]=h*P+d*L+f*F+g*K,r[2]=x*M+R*E+m*z+p*k,r[6]=x*u+R*D+m*I+p*W,r[10]=x*_+R*U+m*V+p*J,r[14]=x*P+R*L+m*F+p*K,r[3]=b*M+A*E+y*z+T*k,r[7]=b*u+A*D+y*I+T*W,r[11]=b*_+A*U+y*V+T*J,r[15]=b*P+A*L+y*F+T*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],c=e[5],o=e[9],l=e[13],h=e[2],d=e[6],f=e[10],g=e[14],x=e[3],R=e[7],m=e[11],p=e[15],b=o*g-l*f,A=c*g-l*d,y=c*f-o*d,T=a*g-l*h,M=a*f-o*h,u=a*d-c*h;return t*(R*b-m*A+p*y)-n*(x*b-m*T+p*M)+s*(x*A-R*T+p*u)-r*(x*y-R*M+m*u)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],c=e[9],o=e[2],l=e[6],h=e[10];return t*(a*h-c*l)-n*(r*h-c*o)+s*(r*l-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],h=e[8],d=e[9],f=e[10],g=e[11],x=e[12],R=e[13],m=e[14],p=e[15],b=t*c-n*a,A=t*o-s*a,y=t*l-r*a,T=n*o-s*c,M=n*l-r*c,u=s*l-r*o,_=h*R-d*x,P=h*m-f*x,E=h*p-g*x,D=d*m-f*R,U=d*p-g*R,L=f*p-g*m,z=b*L-A*U+y*D+T*E-M*P+u*_;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/z;return e[0]=(c*L-o*U+l*D)*I,e[1]=(s*U-n*L-r*D)*I,e[2]=(R*u-m*M+p*T)*I,e[3]=(f*M-d*u-g*T)*I,e[4]=(o*E-a*L-l*P)*I,e[5]=(t*L-s*E+r*P)*I,e[6]=(m*y-x*u-p*A)*I,e[7]=(h*u-f*y+g*A)*I,e[8]=(a*U-c*E+l*_)*I,e[9]=(n*E-t*U-r*_)*I,e[10]=(x*M-R*y+p*b)*I,e[11]=(d*y-h*M-g*b)*I,e[12]=(c*P-a*D-o*_)*I,e[13]=(t*D-n*P+s*_)*I,e[14]=(R*A-x*T-m*b)*I,e[15]=(h*T-d*A+f*b)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,c=e.y,o=e.z,l=r*a,h=r*c;return this.set(l*a+n,l*c-s*o,l*o+s*c,0,l*c+s*o,h*c+n,h*o-s*a,0,l*o-s*c,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,c=t._z,o=t._w,l=r+r,h=a+a,d=c+c,f=r*l,g=r*h,x=r*d,R=a*h,m=a*d,p=c*d,b=o*l,A=o*h,y=o*d,T=n.x,M=n.y,u=n.z;return s[0]=(1-(R+p))*T,s[1]=(g+y)*T,s[2]=(x-A)*T,s[3]=0,s[4]=(g-y)*M,s[5]=(1-(f+p))*M,s[6]=(m+b)*M,s[7]=0,s[8]=(x+A)*u,s[9]=(m-b)*u,s[10]=(1-(f+R))*u,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ss.set(s[0],s[1],s[2]).length(),c=ss.set(s[4],s[5],s[6]).length(),o=ss.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fn.copy(this);let l=1/a,h=1/c,d=1/o;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=d,Fn.elements[9]*=d,Fn.elements[10]*=d,t.setFromRotationMatrix(Fn),n.x=a,n.y=c,n.z=o,this}makePerspective(e,t,n,s,r,a,c=Cn,o=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),g=(n+s)/(n-s),x,R;if(o)x=r/(a-r),R=a*r/(a-r);else if(c===Cn)x=-(a+r)/(a-r),R=-2*a*r/(a-r);else if(c===Ys)x=-a/(a-r),R=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=R,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,c=Cn,o=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),g=-(n+s)/(n-s),x,R;if(o)x=1/(a-r),R=a/(a-r);else if(c===Cn)x=-2/(a-r),R=-(a+r)/(a-r);else if(c===Ys)x=-1/(a-r),R=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=x,l[14]=R,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ss=new X,Fn=new ht,ud=new X(0,0,0),dd=new X(1,1,1),bi=new X,Or=new X,xn=new X,Ll=new ht,Dl=new dn,Pn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],c=s[8],o=s[1],l=s[5],h=s[9],d=s[2],f=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ll.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ll,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dl.setFromEuler(this),this.setFromQuaternion(Dl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var Zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fd=0,Nl=new X,rs=new dn,ri=new ht,Br=new X,Vs=new X,pd=new X,md=new dn,Fl=new X(1,0,0),Ul=new X(0,1,0),Ol=new X(0,0,1),Bl={type:"added"},gd={type:"removed"},as={type:"childadded",child:null},ec={type:"childremoved",child:null},tc=!0,nc=!0,Yn=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new Pn,n=new dn,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new qe}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=tc,this.matrixWorldAutoUpdate=nc,this.matrixWorldNeedsUpdate=!1,this.layers=new Zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(Fl,e)}rotateY(e){return this.rotateOnAxis(Ul,e)}rotateZ(e){return this.rotateOnAxis(Ol,e)}translateOnAxis(e,t){return Nl.copy(e).applyQuaternion(this.quaternion),this.position.add(Nl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fl,e)}translateY(e){return this.translateOnAxis(Ul,e)}translateZ(e){return this.translateOnAxis(Ol,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Br.copy(e):Br.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Vs,Br,this.up):ri.lookAt(Br,Vs,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(ri),this.quaternion.premultiply(rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bl),as.child=e,this.dispatchEvent(as),as.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gd),ec.child=e,this.dispatchEvent(ec),ec.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bl),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,e,pd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,md,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,o){return c[o.uuid]===void 0&&(c[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let o=c.shapes;if(Array.isArray(o))for(let l=0,h=o.length;l<h;l++){let d=o[l];r(e.shapes,d)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let o=0,l=this.material.length;o<l;o++)c.push(r(e.materials,this.material[o]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let o=this.animations[c];s.animations.push(r(e.animations,o))}}if(t){let c=a(e.geometries),o=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),g=a(e.animations),x=a(e.nodes);c.length>0&&(n.geometries=c),o.length>0&&(n.materials=o),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(c){let o=[];for(let l in c){let h=c[l];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nc=e}};Yn.DEFAULT_UP=new X(0,1,0);var Pt=class extends Yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},vd={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,c=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let R of e.hand.values()){let m=t.getJointPose(R,n),p=this._getHandJoint(l,R);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),g=.02,x=.005;l.inputState.pinching&&f>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(vd)))}return c!==null&&(c.visible=s!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Ui={h:0,s:0,l:0};function ic(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var lt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=rd(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ic(a,r,e+1/3),this.g=ic(a,r,e),this.b=ic(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=_n){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){let n=Dh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return it.workingToColorSpace(tn.copy(this),e),Math.round(ot(tn.r*255,0,255))*65536+Math.round(ot(tn.g*255,0,255))*256+Math.round(ot(tn.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(tn.copy(this),t);let n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),c=Math.min(n,s,r),o,l,h=(c+a)/2;if(c===a)o=0,l=0;else{let d=a-c;switch(l=h<=.5?d/(a+c):d/(2-a-c),a){case n:o=(s-r)/d+(s<r?6:0);break;case s:o=(r-n)/d+2;break;case r:o=(n-s)/d+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=_n){it.workingToColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,s=tn.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+t,Un.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Un),e.getHSL(Ui),Un.s===0&&(Un.h=Ui.h),Ui.s===0&&(Ui.h=Un.h);let n=Yo(Un.h,Ui.h,t),s=Yo(Un.s,Ui.s,t),r=Yo(Un.l,Ui.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new lt;lt.NAMES=Dh;var yn=class extends Yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new X,ai=new X,sc=new X,oi=new X,os=new X,cs=new X,kl=new X,rc=new X,ac=new X,oc=new X,cc=new dt,lc=new dt,hc=new dt,Qs=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){On.subVectors(s,t),ai.subVectors(n,t),sc.subVectors(e,t);let a=On.dot(On),c=On.dot(ai),o=On.dot(sc),l=ai.dot(ai),h=ai.dot(sc),d=a*l-c*c;if(d===0)return r.set(0,0,0),null;let f=1/d,g=(l*o-c*h)*f,x=(a*h-c*o)*f;return r.set(1-g-x,x,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,s,r,a,c,o){return this.getBarycoord(e,t,n,s,oi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,oi.x),o.addScaledVector(a,oi.y),o.addScaledVector(c,oi.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return cc.setScalar(0),lc.setScalar(0),hc.setScalar(0),cc.fromBufferAttribute(e,t),lc.fromBufferAttribute(e,n),hc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(cc,r.x),a.addScaledVector(lc,r.y),a.addScaledVector(hc,r.z),a}static isFrontFacing(e,t,n,s){return On.subVectors(n,t),ai.subVectors(e,t),On.cross(ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),On.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,c;os.subVectors(s,n),cs.subVectors(r,n),rc.subVectors(e,n);let o=os.dot(rc),l=cs.dot(rc);if(o<=0&&l<=0)return t.copy(n);ac.subVectors(e,s);let h=os.dot(ac),d=cs.dot(ac);if(h>=0&&d<=h)return t.copy(s);let f=o*d-h*l;if(f<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),t.copy(n).addScaledVector(os,a);oc.subVectors(e,r);let g=os.dot(oc),x=cs.dot(oc);if(x>=0&&g<=x)return t.copy(r);let R=g*l-o*x;if(R<=0&&l>=0&&x<=0)return c=l/(l-x),t.copy(n).addScaledVector(cs,c);let m=h*x-g*d;if(m<=0&&d-h>=0&&g-x>=0)return kl.subVectors(r,s),c=(d-h)/(d-h+(g-x)),t.copy(s).addScaledVector(kl,c);let p=1/(m+R+f);return a=R*p,c=f*p,t.copy(n).addScaledVector(os,a).addScaledVector(cs,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Si=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kr.copy(n.boundingBox)),kr.applyMatrix4(e.matrixWorld),this.union(kr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ws),zr.subVectors(this.max,Ws),ls.subVectors(e.a,Ws),hs.subVectors(e.b,Ws),us.subVectors(e.c,Ws),!uc(xd,ls,hs,us,zr)))return!1;_i.subVectors(hs,ls),yi.subVectors(us,hs),Oi.subVectors(ls,us);let t=[0,-_i.z,_i.y,0,-yi.z,yi.y,0,-Oi.z,Oi.y,_i.z,0,-_i.x,yi.z,0,-yi.x,Oi.z,0,-Oi.x,-_i.y,_i.x,0,-yi.y,yi.x,0,-Oi.y,Oi.x,0];return uc(t,ls,hs,us,zr)?(Hr.crossVectors(_i,yi),t=[Hr.x,Hr.y,Hr.z],uc(t,ls,hs,us,zr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ci=[new X,new X,new X,new X,new X,new X,new X,new X],Bn=new X,kr=new Si,ls=new X,hs=new X,us=new X,_i=new X,yi=new X,Oi=new X,Ws=new X,zr=new X,Hr=new X,Bi=new X,xd=[1,0,0,0,1,0,0,0,1];function uc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bi.fromArray(i,r);let c=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),o=e.dot(Bi),l=t.dot(Bi),h=n.dot(Bi);if(Math.max(-Math.max(o,l,h),Math.min(o,l,h))>c)return!1}return!0}var Ut=new X,Gr=new He,bd=0,Xe=class extends jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rh,this.updateRanges=[],this.gpuType=Yt,this.version=0,this._normalizationScale=e!==void 0?Yc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gr.fromBufferAttribute(this,t),Gr.applyMatrix3(e),this.setXY(t,Gr.x,Gr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ad(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):od(e,this.array)}};var er=class extends Xe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var tr=class extends Xe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var un=class extends Xe{constructor(e,t,n){super(new Float32Array(e),t,n)}},_d=new Si,qs=new X,dc=new X,ys=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_d.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qs.subVectors(e,this.center);let t=qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qs.copy(e.center).add(dc)),this.expandByPoint(qs.copy(e.center).sub(dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yd=0,An=new ht,fc=new Yn,ds=new X,bn=new Si,Xs=new Si,Wn=new X,Vr=new X,Wr=new X,Et=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nd(e)?tr:er)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return fc.lookAt(e),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new un(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vr.addVectors(this.boundingBox.min,bn.min),Wr.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Vr),this.boundingBox.expandByPoint(Wr)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let c=t[r];Xs.setFromBufferAttribute(c),this.morphTargetsRelative?(Vr.addVectors(bn.min,Xs.min),Wr.addVectors(bn.max,Xs.max),bn.expandByPoint(Vr),bn.expandByPoint(Wr)):(bn.expandByPoint(Xs.min),bn.expandByPoint(Xs.max))}bn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Wn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wn));if(t)for(let r=0,a=t.length;r<a;r++){let c=t[r],o=this.morphTargetsRelative;for(let l=0,h=c.count;l<h;l++)Wn.fromBufferAttribute(c,l),o&&(ds.fromBufferAttribute(e,l),Wn.add(ds)),s=Math.max(s,n.distanceToSquared(Wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let c=[],o=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)c[P]=new X,o[P]=new X;let h=new X,d=new X,f=new X,g=new He,x=new He,R=new He,m=new X,p=new X;function b(P,E,D){l[P]=l[E]=l[D]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,E),f.fromBufferAttribute(n,D),g.fromBufferAttribute(r,P),x.fromBufferAttribute(r,E),R.fromBufferAttribute(r,D),d.sub(h),f.sub(h),x.sub(g),R.sub(g);let U=1/(x.x*R.y-R.x*x.y);isFinite(U)&&(m.copy(d).multiplyScalar(R.y).addScaledVector(f,-x.y).multiplyScalar(U),p.copy(f).multiplyScalar(x.x).addScaledVector(d,-R.x).multiplyScalar(U),c[P].add(m),c[E].add(m),c[D].add(m),o[P].add(p),o[E].add(p),o[D].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let P=0,E=A.length;P<E;++P){let D=A[P],U=D.start,L=D.count;for(let z=U,I=Math.min(e.count,U+L);z<I;z+=3)b(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let y=new X,T=new X,M=new X,u=new X;function _(P){M.fromBufferAttribute(s,P),u.copy(M);let E=c[P];y.copy(E),y.sub(M.multiplyScalar(M.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(u.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(u,y).normalize()),T.crossVectors(u,E);let U=T.dot(o[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,U)}for(let P=0,E=n.count;P<E;++P)l[P]&&_(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Xe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new X,r=new X,a=new X,c=new X,o=new X,l=new X,h=new X,d=new X;if(e)for(let f=0,g=e.count;f<g;f+=3){let x=e.getX(f+0),R=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,R),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),c.fromBufferAttribute(n,x),o.fromBufferAttribute(n,R),l.fromBufferAttribute(n,m),c.add(h),o.add(h),l.add(h),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(R,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,g=t.count;f<g;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wn.fromBufferAttribute(e,t),Wn.normalize(),e.setXYZ(t,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function e(c,o){let l=c.array,h=c.itemSize,d=c.normalized,f=new l.constructor(o.length*h),g=0,x=0;for(let R=0,m=o.length;R<m;R++){c.isInterleavedBufferAttribute?g=o[R]*c.data.stride+c.offset:g=o[R]*h;for(let p=0;p<h;p++)f[x++]=l[g++]}return new Xe(f,h,d)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let c in s){let o=s[c],l=e(o,n);t.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let o=[],l=r[c];for(let h=0,d=l.length;h<d;h++){let f=l[h],g=e(f,n);o.push(g)}t.morphAttributes[c]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,o=a.length;c<o;c++){let l=a[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(e[l]=o[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],h=[];for(let d=0,f=l.length;d<f;d++){let g=l[d];h.push(g.toJSON(e.data))}h.length>0&&(s[o]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,g=d.length;f<g;f++)h.push(d[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pc=new X,Md=new X,Sd=new qe,kn=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=pc.subVectors(n,t).cross(Md.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(pc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sd.getNormalMatrix(e),s=this.coplanarPoint(pc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wd=0,Gi=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=br(),this.name="",this.type="Material",this.blending=Ts,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Xi,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=nn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=la,this.stencilZFail=la,this.stencilZPass=la,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let c in r){let o=r[c];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new He().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var li=new X,mc=new X,qr=new X,Xr=new X,Ma=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){mc.copy(e).add(t).multiplyScalar(.5),qr.copy(t).sub(e).normalize(),Xr.copy(this.origin).sub(mc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qr),c=Xr.dot(this.direction),o=-Xr.dot(qr),l=Xr.lengthSq(),h=Math.abs(1-a*a),d,f,g,x;if(h>0)if(d=a*o-c,f=a*c-o,x=r*h,d>=0)if(f>=-x)if(f<=x){let R=1/h;d*=R,f*=R,g=d*(d+a*f+2*c)+f*(a*d+f+2*o)+l}else f=r,d=Math.max(0,-(a*f+c)),g=-d*d+f*(f+2*o)+l;else f=-r,d=Math.max(0,-(a*f+c)),g=-d*d+f*(f+2*o)+l;else f<=-x?(d=Math.max(0,-(-a*r+c)),f=d>0?-r:Math.min(Math.max(-r,-o),r),g=-d*d+f*(f+2*o)+l):f<=x?(d=0,f=Math.min(Math.max(-r,-o),r),g=f*(f+2*o)+l):(d=Math.max(0,-(a*r+c)),f=d>0?r:Math.min(Math.max(-r,-o),r),g=-d*d+f*(f+2*o)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+c)),g=-d*d+f*(f+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(mc).addScaledVector(qr,f),g}intersectSphere(e,t){if(e.radius<0)return null;li.subVectors(e.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),c=n-a,o=n+a;return o<0?null:c<0?this.at(o,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,c,o,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(c=(e.min.z-f.z)*d,o=(e.max.z-f.z)*d):(c=(e.max.z-f.z)*d,o=(e.min.z-f.z)*d),n>o||c>s)||((c>n||n!==n)&&(n=c),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,c=this.direction,o=c.x,l=c.y,h=c.z,d=e.x-a.x,f=e.y-a.y,g=e.z-a.z,x=t.x-a.x,R=t.y-a.y,m=t.z-a.z,p=n.x-a.x,b=n.y-a.y,A=n.z-a.z,y=Math.abs(o),T=Math.abs(l),M=Math.abs(h),u,_,P,E,D,U,L,z,I,V,F,k;if(y>=T&&y>=M?(P=o,U=d,I=x,k=p,o>=0?(u=l,_=h,E=f,D=g,L=R,z=m,V=b,F=A):(u=h,_=l,E=g,D=f,L=m,z=R,V=A,F=b)):T>=M?(P=l,U=f,I=R,k=b,l>=0?(u=h,_=o,E=g,D=d,L=m,z=x,V=A,F=p):(u=o,_=h,E=d,D=g,L=x,z=m,V=p,F=A)):(P=h,U=g,I=m,k=A,h>=0?(u=o,_=l,E=d,D=f,L=x,z=R,V=p,F=b):(u=l,_=o,E=f,D=d,L=R,z=x,V=b,F=p)),P===0)return null;let W=u/P,J=_/P,K=1/P,se=E-W*U,De=D-J*U,G=L-W*I,ne=z-J*I,q=V-W*k,we=F-J*k,he=q*ne-we*G,fe=se*we-De*q,Be=G*De-ne*se;if(s){if(he<0||fe<0||Be<0)return null}else if((he<0||fe<0||Be<0)&&(he>0||fe>0||Be>0))return null;let ye=he+fe+Be;if(ye===0)return null;let nt=K*(he*U+fe*I+Be*k);return(ye>0?nt<0:nt>0)?null:this.at(nt/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sa=class extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zl=new ht,ki=new Ma,Kr=new ys,Hl=new X,jr=new X,Yr=new X,Jr=new X,Gl=new X,Vl=new X,Wl=new X,$r=new He,Zr=new He,Qr=new He,gc=new dt,ea=new dt,ql=new X,ta=new X,Ye=class extends Yn{constructor(e=new Et,t=new Sa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],c=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){ea.setScalar(0);for(let l=0,h=a.length;l<h;l++){let d=o[l];d!==0&&(gc.fromBufferAttribute(a[l],t),c?ea.addScaledVector(gc,d):ea.addScaledVector(gc.sub(n),d))}n.add(ea)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(r),ki.copy(e.ray).recast(e.near),!(Kr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Kr,Hl)===null||ki.origin.distanceToSquared(Hl)>(e.far-e.near)**2))&&(zl.copy(r).invert(),ki.copy(e.ray).applyMatrix4(zl),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,c=r.index,o=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,g=r.drawRange;if(c!==null)if(Array.isArray(a))for(let x=0,R=f.length;x<R;x++){let m=f[x],p=a[m.materialIndex],b=Math.max(m.start,g.start),A=Math.min(c.count,Math.min(m.start+m.count,g.start+g.count));for(let y=b,T=A;y<T;y+=3){let M=c.getX(y),u=c.getX(y+1),_=c.getX(y+2);s=na(this,p,e,n,l,h,d,M,u,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),R=Math.min(c.count,g.start+g.count);for(let m=x,p=R;m<p;m+=3){let b=c.getX(m),A=c.getX(m+1),y=c.getX(m+2);s=na(this,a,e,n,l,h,d,b,A,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let x=0,R=f.length;x<R;x++){let m=f[x],p=a[m.materialIndex],b=Math.max(m.start,g.start),A=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let y=b,T=A;y<T;y+=3){let M=y,u=y+1,_=y+2;s=na(this,p,e,n,l,h,d,M,u,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),R=Math.min(o.count,g.start+g.count);for(let m=x,p=R;m<p;m+=3){let b=m,A=m+1,y=m+2;s=na(this,a,e,n,l,h,d,b,A,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ed(i,e,t,n,s,r,a,c){let o;if(e.side===fn?o=n.intersectTriangle(a,r,s,!0,c):o=n.intersectTriangle(s,r,a,e.side===Ai,c),o===null)return null;ta.copy(c),ta.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ta);return l<t.near||l>t.far?null:{distance:l,point:ta.clone(),object:i}}function na(i,e,t,n,s,r,a,c,o,l){i.getVertexAttribute("position",c,jr),i.getVertexAttribute("position",o,Yr),i.getVertexAttribute("position",l,Jr);let h=Ed(i,e,t,n,jr,Yr,Jr,ql);if(h){let d=new X;Qs.getBarycoord(ql,jr,Yr,Jr,d),s&&(i.getVertexAttribute("uv",c,$r),i.getVertexAttribute("uv",o,Zr),i.getVertexAttribute("uv",l,Qr),h.uv=new He().addScaledVector($r,d.x).addScaledVector(Zr,d.y).addScaledVector(Qr,d.z)),r&&(i.getVertexAttribute("uv1",c,$r),i.getVertexAttribute("uv1",o,Zr),i.getVertexAttribute("uv1",l,Qr),h.uv1=new He().addScaledVector($r,d.x).addScaledVector(Zr,d.y).addScaledVector(Qr,d.z)),a&&(i.getVertexAttribute("normal",c,Gl),i.getVertexAttribute("normal",o,Vl),i.getVertexAttribute("normal",l,Wl),h.normal=new X().addScaledVector(Gl,d.x).addScaledVector(Vl,d.y).addScaledVector(Wl,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:c,b:o,c:l,normal:new X,materialIndex:0};Qs.getNormal(jr,Yr,Jr,f.normal),h.face=f,h.barycoord=d}return h}var In=class extends Kt{constructor(e=null,t=1,n=1,s,r,a,c,o,l=mt,h=mt,d,f){super(null,a,c,o,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jt=class extends Xe{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var zi=new ys,Td=new He(.5,.5),ia=new X,Vi=class{constructor(e=new kn,t=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){let s=this.planes,r=e.elements,a=r[0],c=r[1],o=r[2],l=r[3],h=r[4],d=r[5],f=r[6],g=r[7],x=r[8],R=r[9],m=r[10],p=r[11],b=r[12],A=r[13],y=r[14],T=r[15];if(s[0].setComponents(l-a,g-h,p-x,T-b).normalize(),s[1].setComponents(l+a,g+h,p+x,T+b).normalize(),s[2].setComponents(l+c,g+d,p+R,T+A).normalize(),s[3].setComponents(l-c,g-d,p-R,T-A).normalize(),n)s[4].setComponents(o,f,m,y).normalize(),s[5].setComponents(l-o,g-f,p-m,T-y).normalize();else if(s[4].setComponents(l-o,g-f,p-m,T-y).normalize(),t===Cn)s[5].setComponents(l+o,g+f,p+m,T+y).normalize();else if(t===Ys)s[5].setComponents(o,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);let t=Td.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ia.x=s.normal.x>0?e.max.x:e.min.x,ia.y=s.normal.y>0?e.max.y:e.min.y,ia.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xl=new ht,wa=class i{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Xl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vi),n[s].setFromProjectionMatrix(Xl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var nr=class extends Kt{constructor(e=[],t=fi,n,s,r,a,c,o,l,h){super(e,t,n,s,r,a,c,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ir=class extends Kt{constructor(e,t,n,s,r,a,c,o,l){super(e,t,n,s,r,a,c,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ln=class extends Kt{constructor(e,t,n=wn,s,r,a,c=mt,o=mt,l,h=Kn,d=1){if(h!==Kn&&h!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,c,o,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sr=class extends Ln{constructor(e,t=wn,n=fi,s,r,a=mt,c=mt,o,l=Kn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,c,o,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},rr=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ms=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],l=[],h=[],d=[],f=0,g=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new un(l,3)),this.setAttribute("normal",new un(h,3)),this.setAttribute("uv",new un(d,2));function x(R,m,p,b,A,y,T,M,u,_,P){let E=y/u,D=T/_,U=y/2,L=T/2,z=M/2,I=u+1,V=_+1,F=0,k=0,W=new X;for(let J=0;J<V;J++){let K=J*D-L;for(let se=0;se<I;se++){let De=se*E-U;W[R]=De*b,W[m]=K*A,W[p]=z,l.push(W.x,W.y,W.z),W[R]=0,W[m]=0,W[p]=M>0?1:-1,h.push(W.x,W.y,W.z),d.push(se/u),d.push(1-J/_),F+=1}}for(let J=0;J<_;J++)for(let K=0;K<u;K++){let se=f+K+I*J,De=f+K+I*(J+1),G=f+(K+1)+I*(J+1),ne=f+(K+1)+I*J;o.push(se,De,ne),o.push(De,G,ne),k+=6}c.addGroup(g,k,P),g+=k,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ea=class i extends Et{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];c(s),l(n),h(),this.setAttribute("position",new un(r,3)),this.setAttribute("normal",new un(r.slice(),3)),this.setAttribute("uv",new un(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(b){let A=new X,y=new X,T=new X;for(let M=0;M<t.length;M+=3)g(t[M+0],A),g(t[M+1],y),g(t[M+2],T),o(A,y,T,b)}function o(b,A,y,T){let M=T+1,u=[];for(let _=0;_<=M;_++){u[_]=[];let P=b.clone().lerp(y,_/M),E=A.clone().lerp(y,_/M),D=M-_;for(let U=0;U<=D;U++)U===0&&_===M?u[_][U]=P:u[_][U]=P.clone().lerp(E,U/D)}for(let _=0;_<M;_++)for(let P=0;P<2*(M-_)-1;P++){let E=Math.floor(P/2);P%2===0?(f(u[_][E+1]),f(u[_+1][E]),f(u[_][E])):(f(u[_][E+1]),f(u[_+1][E+1]),f(u[_+1][E]))}}function l(b){let A=new X;for(let y=0;y<r.length;y+=3)A.x=r[y+0],A.y=r[y+1],A.z=r[y+2],A.normalize().multiplyScalar(b),r[y+0]=A.x,r[y+1]=A.y,r[y+2]=A.z}function h(){let b=new X;for(let A=0;A<r.length;A+=3){b.x=r[A+0],b.y=r[A+1],b.z=r[A+2];let y=m(b)/2/Math.PI+.5,T=p(b)/Math.PI+.5;a.push(y,1-T)}x(),d()}function d(){for(let b=0;b<a.length;b+=6){let A=a[b+0],y=a[b+2],T=a[b+4],M=Math.max(A,y,T),u=Math.min(A,y,T);M>.9&&u<.1&&(A<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),T<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function g(b,A){let y=b*3;A.x=e[y+0],A.y=e[y+1],A.z=e[y+2]}function x(){let b=new X,A=new X,y=new X,T=new X,M=new He,u=new He,_=new He;for(let P=0,E=0;P<r.length;P+=9,E+=6){b.set(r[P+0],r[P+1],r[P+2]),A.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),M.set(a[E+0],a[E+1]),u.set(a[E+2],a[E+3]),_.set(a[E+4],a[E+5]),T.copy(b).add(A).add(y).divideScalar(3);let D=m(T);R(M,E+0,b,D),R(u,E+2,A,D),R(_,E+4,y,D)}}function R(b,A,y,T){T<0&&b.x===1&&(a[A]=b.x-1),y.x===0&&y.z===0&&(a[A]=T/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ar=class i extends Ea{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var or=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,c=Math.floor(n),o=Math.floor(s),l=c+1,h=o+1,d=e/c,f=t/o,g=[],x=[],R=[],m=[];for(let p=0;p<h;p++){let b=p*f-a;for(let A=0;A<l;A++){let y=A*d-r;x.push(y,-b,0),R.push(0,0,1),m.push(A/c),m.push(1-p/o)}}for(let p=0;p<o;p++)for(let b=0;b<c;b++){let A=b+l*p,y=b+l*(p+1),T=b+1+l*(p+1),M=b+1+l*p;g.push(A,y,M),g.push(y,T,M)}this.setIndex(g),this.setAttribute("position",new un(x,3)),this.setAttribute("normal",new un(R,3)),this.setAttribute("uv",new un(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function ji(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Kl(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Kl(s[0])){let r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=ji(i[t]);for(let s in n)e[s]=n[s]}return e}function Kl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ad(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Nh={clone:ji,merge:rn},Rd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rd,this.fragmentShader=Cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=Ad(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new He().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},st=class extends Jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ta=class extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_h,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Aa=class extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function sa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var wi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let c=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(n=2,r=c);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let c=n+a>>>1;e<t[c]?a=c:n=c+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ra=class extends wi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xc,endingEnd:xc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,c=s[r],o=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case bc:r=e,c=2*t-n;break;case _c:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=n}if(o===void 0)switch(this.getSettings_().endingEnd){case bc:a=e,o=2*n-t;break;case _c:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,g=this._weightNext,x=(n-t)/(s-t),R=x*x,m=R*x,p=-f*m+2*f*R-f*x,b=(1+f)*m+(-1.5-2*f)*R+(-.5+f)*x+1,A=(-1-g)*m+(1.5+g)*R+.5*x,y=g*m-g*R;for(let T=0;T!==c;++T)r[T]=p*a[h+T]+b*a[l+T]+A*a[o+T]+y*a[d+T];return r}},Ca=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==c;++f)r[f]=a[l+f]*d+a[o+f]*h;return r}},Pa=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ia=class extends wi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-t)/(s-t),R=1-x;for(let m=0;m!==c;++m)r[m]=a[l+m]*R+a[o+m]*x;return r}let f=c*2,g=e-1;for(let x=0;x!==c;++x){let R=a[l+x],m=a[o+x],p=g*f+x*2,b=d[p],A=d[p+1],y=e*f+x*2,T=h[y],M=h[y+1],u=Id(n,t,b,T,s);r[x]=Fh(u,R,A,M,m)}return r}};function Fh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Pd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Id(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let c=Fh(r,e,t,n,s)-i;if(Math.abs(c)<1e-10)break;let o=Pd(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-c/o))}return r}var Mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fs(t,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fs(e.times,Array),values:fs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),sa(e.settings)&&(n.settings={inTangents:fs(e.settings.inTangents,Array),outTangents:fs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ia(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ks:t=this.InterpolantFactoryMethodDiscrete;break;case xa:t=this.InterpolantFactoryMethodLinear;break;case ca:t=this.InterpolantFactoryMethodSmooth;break;case vc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return xa;case this.InterpolantFactoryMethodSmooth:return ca;case this.InterpolantFactoryMethodBezier:return vc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;sa(this.settings)&&(jl(this.settings.inTangents,e),jl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;sa(this.settings)&&(Yl(this.settings.inTangents,e),Yl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==r;c++){let o=n[c];if(typeof o=="number"&&isNaN(o)){Ge("KeyframeTrack: Time is not a valid number.",this,c,o),e=!1;break}if(a!==null&&a>o){Ge("KeyframeTrack: Out of order keys.",this,c,o,a),e=!1;break}a=o}if(s!==void 0&&sd(s))for(let c=0,o=s.length;c!==o;++c){let l=s[c];if(isNaN(l)){Ge("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ca,r=e.length-1,a=1;for(let c=1;c<r;++c){let o=!1,l=e[c],h=e[c+1];if(l!==h&&(c!==1||l!==e[0]))if(s)o=!0;else{let d=c*n,f=d-n,g=d+n;for(let x=0;x!==n;++x){let R=t[d+x];if(R!==t[f+x]||R!==t[g+x]){o=!0;break}}}if(o){if(c!==a){e[a]=e[c];let d=c*n,f=a*n;for(let g=0;g!==n;++g)t[f+g]=t[d+g]}++a}}if(r>0){e[a]=e[r];for(let c=r*n,o=a*n,l=0;l!==n;++l)t[o+l]=t[c+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jl(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Yl(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=xa;var Ei=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Ks;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};La.prototype.ValueTypeName="color";var Da=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Da.prototype.ValueTypeName="number";var Na=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=(n-t)/(s-t),l=e*c;for(let h=l+c;l!==h;l+=4)dn.slerpFlat(r,0,a,l-c,a,l,o);return r}},cr=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}};cr.prototype.ValueTypeName="quaternion";cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Ks;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Fa.prototype.ValueTypeName="vector";var Ua=class{constructor(e,t,n){let s=this,r=!1,a=0,c=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){c++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,c),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,c),a===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let g=l[d],x=l[d+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Uh=new Ua,Oa=class{constructor(e){this.manager=e!==void 0?e:Uh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Oa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ra=new X,aa=new dn,qn=new X,Sn=class extends Yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ra,aa,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,aa,qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ra,aa,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,aa,qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Mi=new X,Jl=new He,$l=new He,hn=class extends Sn{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ba*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ba*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z)}getViewSize(e,t){return this.getViewBounds(e,Jl,$l),t.subVectors($l,Jl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/l,s*=a.width/o,n*=a.height/l}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ss=class extends Sn{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,c=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,c-=h*this.view.offsetY,o=c-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var gn=class extends Et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ps=-90,ms=1,ws=class extends Yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(ps,ms,e,t);s.layers=this.layers,this.add(s);let r=new hn(ps,ms,e,t);r.layers=this.layers,this.add(r);let a=new hn(ps,ms,e,t);a.layers=this.layers,this.add(a);let c=new hn(ps,ms,e,t);c.layers=this.layers,this.add(c);let o=new hn(ps,ms,e,t);o.layers=this.layers,this.add(o);let l=new hn(ps,ms,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,c,o]=t;for(let l of t)this.remove(l);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,o,l,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let R=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=R,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,g),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ba=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var $c="\\[\\]\\.:\\/",Ld=new RegExp("["+$c+"]","g"),Zc="[^"+$c+"]",Dd="[^"+$c.replace("\\.","")+"]",Nd=/((?:WC+[\/:])*)/.source.replace("WC",Zc),Fd=/(WCOD+)?/.source.replace("WCOD",Dd),Ud=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zc),Od=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zc),Bd=new RegExp("^"+Nd+Fd+Ud+Od+"$"),kd=["material","materials","bones","map"],oa=["__proto__","constructor","prototype"],yc=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ld,"")}static parseTrackName(e){let t=Bd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===t||c.uuid===t)return c;let o=n(c.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(oa.includes(n)||oa.includes(t.objectIndex)||oa.includes(s)||oa.includes(r)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=yc;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $g=new Float32Array(1);var Mc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var hi=zd();function zd(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let l=o-127;l<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):l<-14?(n[o]=1024>>-l-14,n[o|256]=1024>>-l-14|32768,s[o]=-l-1,s[o|256]=-l-1):l<=15?(n[o]=l+15<<10,n[o|256]=l+15<<10|32768,s[o]=13,s[o|256]=13):l<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),c=new Uint32Array(64);for(let o=1;o<1024;++o){let l=o<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[o]=l|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(c[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:c}}function Hd(i){Math.abs(i)>65504&&Ve("DataUtils.toHalfFloat(): Value out of range."),i=ot(i,-65504,65504),hi.floatView[0]=i;let e=hi.uint32View[0],t=e>>23&511;return hi.baseTable[t]+((e&8388607)>>hi.shiftTable[t])}function Gd(i){let e=i>>10;return hi.uint32View[0]=hi.mantissaTable[hi.offsetTable[e]+(i&1023)]+hi.exponentTable[e],hi.floatView[0]}var lr=class{static toHalfFloat(e){return Hd(e)}static fromHalfFloat(e){return Gd(e)}};function Qc(i,e,t,n){let s=Vd(n);switch(t){case Gc:return i*e;case pi:return i*e/s.components*s.byteLength;case Va:return i*e/s.components*s.byteLength;case Dn:return i*e*2/s.components*s.byteLength;case Wa:return i*e*2/s.components*s.byteLength;case Vc:return i*e*3/s.components*s.byteLength;case En:return i*e*4/s.components*s.byteLength;case qa:return i*e*4/s.components*s.byteLength;case fr:case pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:case Ya:return Math.max(i,16)*Math.max(e,8)/4;case Xa:case ja:return Math.max(i,8)*Math.max(e,8)/2;case Ja:case $a:case Qa:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Za:case vr:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case io:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case so:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ro:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ao:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case oo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case co:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case lo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ho:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case go:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vo:case xo:case bo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _o:case yo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xr:case Mo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vd(i){switch(i){case kt:case Bc:return{byteLength:1,components:1};case As:case kc:case Wt:return{byteLength:2,components:1};case Ha:case Ga:return{byteLength:2,components:4};case wn:case za:case Yt:return{byteLength:4,components:1};case zc:case Hc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function su(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function qd(i){let e=new WeakMap;function t(o,l){let h=o.array,d=o.usage,f=h.byteLength,g=i.createBuffer();i.bindBuffer(l,g),i.bufferData(l,h,d),o.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,h){let d=l.array,f=l.updateRanges;if(i.bindBuffer(h,o),f.length===0)i.bufferSubData(h,0,d);else{f.sort(s);let g=0;for(let x=1;x<f.length;x++){let R=f[g],m=f[x];m.start<=R.start+R.count+1?R.count=Math.max(R.count,m.start+m.count-R.start):(++g,f[g]=m)}f.length=g+1;for(let x=0,R=f.length;x<R;x++){let m=f[x];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o,l){return o.start-l.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function c(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:r,remove:a,update:c}}var Xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kd=`#ifdef USE_ALPHAHASH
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
#endif`,jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zd=`#ifdef USE_AOMAP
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
#endif`,Qd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ef=`#ifdef USE_BATCHING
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
#endif`,tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,af=`#ifdef USE_IRIDESCENCE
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
#endif`,of=`#ifdef USE_BUMPMAP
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
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gf=`#define PI 3.141592653589793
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
} // validated`,vf=`vec3 transformedNormal = objectNormal;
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
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,If=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Df=`#ifdef USE_GRADIENTMAP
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
}`,Nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Of=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bf=`#ifdef USE_ANISOTROPY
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
#endif`,kf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vf=`PhysicalMaterial material;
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
#endif`,Wf=`uniform sampler2D dfgLUT;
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
}`,qf=`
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
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,np=`#if defined( USE_POINTS_UV )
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
#endif`,ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ap=`#if defined( USE_MORPHCOLORS )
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
#endif`,op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cp=`#ifdef USE_MORPHTARGETS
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
#endif`,lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mp=`#ifdef USE_NORMALMAP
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
#endif`,gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ep=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ap=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ip=`float getShadowMask() {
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
}`,Lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fp=`#ifdef USE_SKINNING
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
#endif`,Up=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zp=`#ifdef USE_TRANSMISSION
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
#endif`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kp=`uniform sampler2D t2D;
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`uniform float backgroundBlurriness;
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`#include <common>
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
}`,Qp=`#if DEPTH_PACKING == 3200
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
}`,e0=`#define DISTANCE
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
}`,t0=`#define DISTANCE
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`uniform float scale;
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#include <common>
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
}`,o0=`uniform vec3 diffuse;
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
}`,c0=`#define LAMBERT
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
}`,l0=`#define LAMBERT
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
}`,h0=`#define MATCAP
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
}`,u0=`#define MATCAP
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
}`,d0=`#define NORMAL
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
}`,f0=`#define NORMAL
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
}`,p0=`#define PHONG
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
}`,m0=`#define PHONG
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
}`,g0=`#define STANDARD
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
}`,v0=`#define STANDARD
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
}`,x0=`#define TOON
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
}`,b0=`#define TOON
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
}`,_0=`uniform float size;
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
}`,y0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,S0=`uniform vec3 color;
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
}`,w0=`uniform float rotation;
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
}`,E0=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Xd,alphahash_pars_fragment:Kd,alphamap_fragment:jd,alphamap_pars_fragment:Yd,alphatest_fragment:Jd,alphatest_pars_fragment:$d,aomap_fragment:Zd,aomap_pars_fragment:Qd,batching_pars_vertex:ef,batching_vertex:tf,begin_vertex:nf,beginnormal_vertex:sf,bsdfs:rf,iridescence_fragment:af,bumpmap_pars_fragment:of,clipping_planes_fragment:cf,clipping_planes_pars_fragment:lf,clipping_planes_pars_vertex:hf,clipping_planes_vertex:uf,color_fragment:df,color_pars_fragment:ff,color_pars_vertex:pf,color_vertex:mf,common:gf,defaultnormal_vertex:vf,displacementmap_pars_vertex:xf,displacementmap_vertex:bf,emissivemap_fragment:_f,emissivemap_pars_fragment:yf,colorspace_fragment:Mf,colorspace_pars_fragment:Sf,envmap_fragment:wf,envmap_common_pars_fragment:Ef,envmap_pars_fragment:Tf,envmap_pars_vertex:Af,envmap_physical_pars_fragment:Bf,envmap_vertex:Rf,fog_vertex:Cf,fog_pars_vertex:Pf,fog_fragment:If,fog_pars_fragment:Lf,gradientmap_pars_fragment:Df,lightmap_pars_fragment:Nf,lights_lambert_fragment:Ff,lights_lambert_pars_fragment:Uf,lights_pars_begin:Of,lights_toon_fragment:kf,lights_toon_pars_fragment:zf,lights_phong_fragment:Hf,lights_phong_pars_fragment:Gf,lights_physical_fragment:Vf,lights_physical_pars_fragment:Wf,lights_fragment_begin:qf,lights_fragment_maps:Xf,lights_fragment_end:Kf,lightprobes_pars_fragment:jf,logdepthbuf_fragment:Yf,logdepthbuf_pars_fragment:Jf,logdepthbuf_pars_vertex:$f,logdepthbuf_vertex:Zf,map_fragment:Qf,map_pars_fragment:ep,map_particle_fragment:tp,map_particle_pars_fragment:np,metalnessmap_fragment:ip,metalnessmap_pars_fragment:sp,morphinstance_vertex:rp,morphcolor_vertex:ap,morphnormal_vertex:op,morphtarget_pars_vertex:cp,morphtarget_vertex:lp,normal_fragment_begin:hp,normal_fragment_maps:up,normal_pars_fragment:dp,normal_pars_vertex:fp,normal_vertex:pp,normalmap_pars_fragment:mp,clearcoat_normal_fragment_begin:gp,clearcoat_normal_fragment_maps:vp,clearcoat_pars_fragment:xp,iridescence_pars_fragment:bp,opaque_fragment:_p,packing:yp,premultiplied_alpha_fragment:Mp,project_vertex:Sp,dithering_fragment:wp,dithering_pars_fragment:Ep,roughnessmap_fragment:Tp,roughnessmap_pars_fragment:Ap,shadowmap_pars_fragment:Rp,shadowmap_pars_vertex:Cp,shadowmap_vertex:Pp,shadowmask_pars_fragment:Ip,skinbase_vertex:Lp,skinning_pars_vertex:Dp,skinning_vertex:Np,skinnormal_vertex:Fp,specularmap_fragment:Up,specularmap_pars_fragment:Op,tonemapping_fragment:Bp,tonemapping_pars_fragment:kp,transmission_fragment:zp,transmission_pars_fragment:Hp,uv_pars_fragment:Gp,uv_pars_vertex:Vp,uv_vertex:Wp,worldpos_vertex:qp,background_vert:Xp,background_frag:Kp,backgroundCube_vert:jp,backgroundCube_frag:Yp,cube_vert:Jp,cube_frag:$p,depth_vert:Zp,depth_frag:Qp,distance_vert:e0,distance_frag:t0,equirect_vert:n0,equirect_frag:i0,linedashed_vert:s0,linedashed_frag:r0,meshbasic_vert:a0,meshbasic_frag:o0,meshlambert_vert:c0,meshlambert_frag:l0,meshmatcap_vert:h0,meshmatcap_frag:u0,meshnormal_vert:d0,meshnormal_frag:f0,meshphong_vert:p0,meshphong_frag:m0,meshphysical_vert:g0,meshphysical_frag:v0,meshtoon_vert:x0,meshtoon_frag:b0,points_vert:_0,points_frag:y0,shadow_vert:M0,shadow_frag:S0,sprite_vert:w0,sprite_frag:E0},Mr=class extends Lt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new nr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ms(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Wi});r.uniforms.tEquirect.value=t;let a=new Ye(s,r),c=t.minFilter;return t.minFilter===sn&&(t.minFilter=gt),new ws(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},To=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ws(1,10,null),this._boxMesh=new Ye(new Ms(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===fi||e.mapping===Ri?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Oh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ao(i,e,t){return new Mr(i,{minFilter:sn,generateMipmaps:e,type:Wt,colorSpace:Hi,depthBuffer:t})}function Cs(i,e,t){return new Jn({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:fn,blending:Wi,depthTest:!1,depthWrite:!1})}function Oh(i){return Cs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bh(i){return Cs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var T0=256,kh=256,A0=512,nl=class{constructor(e){this._cubeMapGenerator=new To(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(So(6/r),16),T0),c=Math.min(2*a,kh),o=2/c,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-o*o/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ao(a,!1,!1),n.texture.minFilter=gt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=R0());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/c),f.sourceSize.value=c,f.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===fi||e.mapping===Ri?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(So(s),kh),A0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ao(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function R0(){return Cs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},ti={basic:{uniforms:rn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:rn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:rn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:rn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:rn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new lt(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:rn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:rn([Ae.points,Ae.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:rn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:rn([Ae.common,Ae.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:rn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:rn([Ae.sprite,Ae.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:rn([Ae.common,Ae.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:rn([Ae.lights,Ae.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};ti.physical={uniforms:rn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var wo={r:0,b:0,g:0},C0=new ht,ru=new qe;ru.set(-1,0,0,0,1,0,0,0,1);function P0(i,e,t,n,s,r){let a=new lt(0),c=s===!0?0:1,o,l,h=null,d=0,f=null,g=new WeakMap,x=null;function R(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let u=M.mapping;(u===fi||u===Ri||u===ur||u===dr)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(T):M=e.get(M)}return M}function m(T){let M=T.background,u=g.get(T);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},g.set(T,u));let _=T.backgroundBlurriness;if(u.texture!==M||u.version!==M.pmremVersion||u.blurriness!==_){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;x===null&&(x=new nl(i)),u.renderTarget=x.fromTexture(M,_,u.renderTarget),u.texture!==M&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),M.addEventListener("dispose",u.onTextureDispose),u.texture=M),u.version=M.pmremVersion,u.blurriness=_}return u.renderTarget.texture}function p(T){let M=!1,u=R(T);u===null?A(a,c):u&&u.isColor&&(A(u,1),M=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(T,M){let u=R(M);u&&u.isCubeTexture?(l===void 0&&(l=new Ye(new Ms(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:ji(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,P,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=u,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(C0.makeRotationFromEuler(M.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ru),l.material.toneMapped=it.getTransfer(u.colorSpace)!==pt,(h!==u||d!==u.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=u,d=u.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):u&&u.isTexture&&(o===void 0&&(o=new Ye(new or(2,2),new Jn({name:"BackgroundMaterial",uniforms:ji(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=u,o.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,o.material.toneMapped=it.getTransfer(u.colorSpace)!==pt,u.matrixAutoUpdate===!0&&u.updateMatrix(),o.material.uniforms.uvTransform.value.copy(u.matrix),(h!==u||d!==u.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,h=u,d=u.version,f=i.toneMapping),o.layers.enableAll(),T.unshift(o,o.geometry,o.material,0,0,null))}function A(T,M){T.getRGB(wo,Jc(i)),t.buffers.color.setClear(wo.r,wo.g,wo.b,M,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),c=M,A(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,A(a,c)},render:p,addToRenderList:b,dispose:y}}function I0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function c(D,U,L,z,I){let V=!1,F=d(D,z,L,U);r!==F&&(r=F,l(r.object)),V=g(D,z,L,I),V&&x(D,z,L,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(D,U,L,z),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function o(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function d(D,U,L,z){let I=z.wireframe===!0,V=n[U.id];V===void 0&&(V={},n[U.id]=V);let F=D.isInstancedMesh===!0?D.id:0,k=V[F];k===void 0&&(k={},V[F]=k);let W=k[L.id];W===void 0&&(W={},k[L.id]=W);let J=W[I];return J===void 0&&(J=f(o()),W[I]=J),J}function f(D){let U=[],L=[],z=[];for(let I=0;I<t;I++)U[I]=0,L[I]=0,z[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:z,object:D,attributes:{},index:null}}function g(D,U,L,z){let I=r.attributes,V=U.attributes,F=0,k=L.getAttributes();for(let W in k)if(k[W].location>=0){let K=I[W],se=V[W];if(se===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(se=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(se=D.instanceColor)),K===void 0||K.attribute!==se||se&&K.data!==se.data)return!0;F++}return r.attributesNum!==F||r.index!==z}function x(D,U,L,z){let I={},V=U.attributes,F=0,k=L.getAttributes();for(let W in k)if(k[W].location>=0){let K=V[W];K===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(K=D.instanceColor));let se={};se.attribute=K,K&&K.data&&(se.data=K.data),I[W]=se,F++}r.attributes=I,r.attributesNum=F,r.index=z}function R(){let D=r.newAttributes;for(let U=0,L=D.length;U<L;U++)D[U]=0}function m(D){p(D,0)}function p(D,U){let L=r.newAttributes,z=r.enabledAttributes,I=r.attributeDivisors;L[D]=1,z[D]===0&&(i.enableVertexAttribArray(D),z[D]=1),I[D]!==U&&(i.vertexAttribDivisor(D,U),I[D]=U)}function b(){let D=r.newAttributes,U=r.enabledAttributes;for(let L=0,z=U.length;L<z;L++)U[L]!==D[L]&&(i.disableVertexAttribArray(L),U[L]=0)}function A(D,U,L,z,I,V,F){F===!0?i.vertexAttribIPointer(D,U,L,I,V):i.vertexAttribPointer(D,U,L,z,I,V)}function y(D,U,L,z){R();let I=z.attributes,V=L.getAttributes(),F=U.defaultAttributeValues;for(let k in V){let W=V[k];if(W.location>=0){let J=I[k];if(J===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),J!==void 0){let K=J.normalized,se=J.itemSize,De=e.get(J);if(De===void 0)continue;let G=De.buffer,ne=De.type,q=De.bytesPerElement,we=ne===i.INT||ne===i.UNSIGNED_INT||J.gpuType===za;if(J.isInterleavedBufferAttribute){let he=J.data,fe=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Be=J.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let ye=0;ye<W.locationSize;ye++)p(W.location+ye,he.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ye=0;ye<W.locationSize;ye++)m(W.location+ye);i.bindBuffer(i.ARRAY_BUFFER,G);for(let ye=0;ye<W.locationSize;ye++)A(W.location+ye,se/W.locationSize,ne,K,fe*q,(Be+se/W.locationSize*ye)*q,we)}else{if(J.isInstancedBufferAttribute){for(let he=0;he<W.locationSize;he++)p(W.location+he,J.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let he=0;he<W.locationSize;he++)m(W.location+he);i.bindBuffer(i.ARRAY_BUFFER,G);for(let he=0;he<W.locationSize;he++)A(W.location+he,se/W.locationSize,ne,K,se*q,se/W.locationSize*he*q,we)}}else if(F!==void 0){let K=F[k];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(W.location,K);break;case 3:i.vertexAttrib3fv(W.location,K);break;case 4:i.vertexAttrib4fv(W.location,K);break;default:i.vertexAttrib1fv(W.location,K)}}}}b()}function T(){P();for(let D in n){let U=n[D];for(let L in U){let z=U[L];for(let I in z){let V=z[I];for(let F in V)h(V[F].object),delete V[F];delete z[I]}}delete n[D]}}function M(D){if(n[D.id]===void 0)return;let U=n[D.id];for(let L in U){let z=U[L];for(let I in z){let V=z[I];for(let F in V)h(V[F].object),delete V[F];delete z[I]}}delete n[D.id]}function u(D){for(let U in n){let L=n[U];for(let z in L){let I=L[z];if(I[D.id]===void 0)continue;let V=I[D.id];for(let F in V)h(V[F].object),delete V[F];delete I[D.id]}}}function _(D){for(let U in n){let L=n[U],z=D.isInstancedMesh===!0?D.id:0,I=L[z];if(I!==void 0){for(let V in I){let F=I[V];for(let k in F)h(F[k].object),delete F[k];delete I[V]}delete L[z],Object.keys(L).length===0&&delete n[U]}}}function P(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:P,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:_,releaseStatesOfProgram:u,initAttributes:R,enableAttribute:m,disableUnusedAttributes:b}}function L0(i,e,t){let n;function s(o){n=o}function r(o,l){i.drawArrays(n,o,l),t.update(l,n,1)}function a(o,l,h){h!==0&&(i.drawArraysInstanced(n,o,l,h),t.update(l,n,h))}function c(o,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,l,0,h);let f=0;for(let g=0;g<h;g++)f+=l[g];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function D0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(u){return!(u!==En&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(u){let _=u===Wt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==kt&&u!==Yt&&!_&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=o(l);h!==l&&(Ve("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:x,maxTextureSize:R,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:y,maxSamples:T,samples:M}}function N0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new kn,c=new qe,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let g=d.length!==0||f||n!==0||s;return s=f,n=d.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,g){let x=d.clippingPlanes,R=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,A=b*4,y=p.clippingState||null;o.value=y,y=h(x,f,A,g);for(let T=0;T!==A;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=b}};function l(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,g,x){let R=d!==null?d.length:0,m=null;if(R!==0){if(m=o.value,x!==!0||m===null){let p=g+R*4,b=f.matrixWorldInverse;c.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,y=g;A!==R;++A,y+=4)a.copy(d[A]).applyMatrix4(b,c),a.normal.toArray(m,y),m[y+3]=a.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,m}}var zh=256,F0=3,U0=20,au=256,ou=16,O0=3,B0=new X,k0=new lt,Ro=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new To(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:c=B0}=r,o=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,f=o.autoClearColor,g=o.autoClearDepth,x=o.autoClearStencil,R=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,R===null&&(e.background=o.getClearColor(k0));let m=new ws(n,s,h);return m.position.copy(c),m.update(o,e),o.autoClear=d,o.autoClearColor=f,o.autoClearDepth=g,o.autoClearStencil=x,e.background=R,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zh,So(e))}_fromTexture(e,t){e.mapping===fi||e.mapping===Ri?this._setSize(e.image.length===0?zh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ao(e,!1,!1),n=Math.log2(e)-F0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ao(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=z0(),this._integrationMaterial=H0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ou);for(let a=0;a<=n;a++){let c=i.lodToRoughness(a,n);if(a>n-O0)r.roughness.value=c,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=c>0?Math.log2(t)+.5*Math.log2(6/(au*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=G0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function z0(){return Cs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${au}u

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
	`)}function H0(){return Cs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ou}},`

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
	`)}function G0(){return Cs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U0}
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
	`)}function V0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,g=!1){return f==null?null:g?a(f):r(f)}function r(f){if(f&&f.isTexture){let g=f.mapping;if(g===ur||g===dr)if(e.has(f)){let x=e.get(f).texture;return c(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let R=new Mr(x.height);return R.fromEquirectangularTexture(i,f),e.set(f,R),f.addEventListener("dispose",l),c(R.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,x=g===ur||g===dr,R=g===fi||g===Ri;if(x||R){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Ro(i)),m=x?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let b=f.image;return x&&b&&b.height>0||R&&b&&o(b)?(n===null&&(n=new Ro(i)),m=x?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function c(f,g){return g===ur?f.mapping=fi:g===dr&&(f.mapping=Ri),f}function o(f){let g=0,x=6;for(let R=0;R<x;R++)f[R]!==void 0&&g++;return g===x}function l(f){let g=f.target;g.removeEventListener("dispose",l);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function h(f){let g=f.target;g.removeEventListener("dispose",h);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function W0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Xn("WebGLRenderer: "+n+" extension not supported."),s}}}function q0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function c(x){o(x.target)}function o(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",c),delete s[x.id],a.unregister(x);let R=r.get(x);R&&(e.remove(R),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,R){return s[R.id]!==void 0||(R.addEventListener("dispose",c),s[R.id]=new WeakRef(R),a.register(R,R.id,R),t.memory.geometries++),R}function h(x){let R=x.attributes;for(let m in R)e.update(R[m],i.ARRAY_BUFFER)}function d(x){let R=x.index,m=x.attributes.position,p=0;if(m===void 0)return;let b=R!==null?R.count:m.count-1,A=m.count>=65535?tr:er,y=new A(Math.ceil(b/3)*6,1),T=y.array;if(R!==null){let u=R.array;p=R.version;for(let _=0,P=0;_<b;_+=3){let E=u[_+0],D=u[_+1],U=u[_+2];T[P++]=E,T[P++]=D,T[P++]=D,T[P++]=U,T[P++]=U,T[P++]=E}}else{p=m.version;for(let u=0,_=0;u<b;u+=3){let P=u+0,E=u+1,D=u+2;T[_++]=P,T[_++]=E,T[_++]=E,T[_++]=D,T[_++]=D,T[_++]=P}}y.version=p;let M=r.get(x);M&&e.remove(M),r.set(x,y)}function f(x){let R=r.get(x);if(R){let m=x.index;m!==null&&R.version<m.version&&d(x)}else d(x);return r.get(x)}function g(){for(let x in s){let R=s[x].deref();R!==void 0&&o(R)}}return{get:l,update:h,getWireframeAttribute:f,dispose:g}}function X0(i,e,t){let n;function s(d){n=d}let r,a;function c(d){r=d.type,a=d.bytesPerElement}function o(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let R=0;for(let m=0;m<g;m++)R+=f[m];t.update(R,n,1)}this.setMode=s,this.setIndex=c,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function K0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=c*(r/3);break;case i.LINES:t.lines+=c*(r/2);break;case i.LINE_STRIP:t.lines+=c*(r-1);break;case i.LINE_LOOP:t.lines+=c*r;break;case i.POINTS:t.points+=c*r;break;default:Ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function j0(i,e,t){let n=new WeakMap,s=new dt;function r(a,c,o){let l=a.morphTargetInfluences,h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(c);if(f===void 0||f.count!==d){let P=function(){u.dispose(),n.delete(c),c.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let g=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,R=c.morphAttributes.color!==void 0,m=c.morphAttributes.position||[],p=c.morphAttributes.normal||[],b=c.morphAttributes.color||[],A=0;g===!0&&(A=1),x===!0&&(A=2),R===!0&&(A=3);let y=c.attributes.position.count*A,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*T*4*d),u=new $s(M,y,T,d);u.type=Yt,u.needsUpdate=!0;let _=A*4;for(let E=0;E<d;E++){let D=m[E],U=p[E],L=b[E],z=y*T*4*E;for(let I=0;I<D.count;I++){let V=I*_;g===!0&&(s.fromBufferAttribute(D,I),M[z+V+0]=s.x,M[z+V+1]=s.y,M[z+V+2]=s.z,M[z+V+3]=0),x===!0&&(s.fromBufferAttribute(U,I),M[z+V+4]=s.x,M[z+V+5]=s.y,M[z+V+6]=s.z,M[z+V+7]=0),R===!0&&(s.fromBufferAttribute(L,I),M[z+V+8]=s.x,M[z+V+9]=s.y,M[z+V+10]=s.z,M[z+V+11]=L.itemSize===4?s.w:1)}}f={count:d,texture:u,size:new He(y,T)},n.set(c,f),c.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let R=0;R<l.length;R++)g+=l[R];let x=c.morphTargetsRelative?1:1-g;o.getUniforms().setValue(i,"morphTargetBaseInfluence",x),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Y0(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,f=e.get(l,d);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let g=l.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return f}function c(){r=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:c}}var J0={[Cc]:"LINEAR_TONE_MAPPING",[Pc]:"REINHARD_TONE_MAPPING",[Ic]:"CINEON_TONE_MAPPING",[Lc]:"ACES_FILMIC_TONE_MAPPING",[Nc]:"AGX_TONE_MAPPING",[Fc]:"NEUTRAL_TONE_MAPPING",[Dc]:"CUSTOM_TONE_MAPPING"};function $0(i,e,t,n,s,r){let a=new Lt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,o=null,l=null,h=new Et;h.setAttribute("position",new un([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new un([0,2,0,0,2,0],2));let d=new st({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ye(h,d),g=new Ss(-1,1,1,-1,0,1),x=null,R=null,m=!1,p,b=null,A=[],y=!1,T=performance.now();this.setSize=function(M,u){a.setSize(M,u),c!==null&&c.setSize(M,u),o!==null&&o.setSize(M,u);for(let _=0;_<A.length;_++){let P=A[_];P.setSize&&P.setSize(M,u)}},this.setEffects=function(M){A=M,y=A.length>0&&A[0].isRenderPass===!0;let u=a.width,_=a.height;A.length>0&&c===null&&(c=new Lt(u,_,{type:Wt,depthBuffer:!1,stencilBuffer:!1}),o=new Lt(u,_,{type:Wt,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&A.some(E=>E.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&l===null&&(l=new Ln(u,_),r===!0&&(l.format=Zn,l.type=Ki)),a.dispose(),a.depthTexture=P?l:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let E=0;E<A.length;E++){let D=A[E];D.setSize&&D.setSize(u,_),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(M,u){if(m||M.toneMapping===$n&&A.length===0)return!1;if(b=u,u!==null){let _=u.width,P=u.height;(a.width!==_||a.height!==P)&&this.setSize(_,P)}return y===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=$n,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=p,m=!0;let u=performance.now(),_=(u-T)/1e3;T=u;let P=a,E=c;for(let D=0;D<A.length;D++){let U=A[D];U.enabled!==!1&&(U.render(M,E,P,_),U.needsSwap!==!1&&(P=E,E=E===c?o:c))}if(x!==M.outputColorSpace||R!==M.toneMapping){x=M.outputColorSpace,R=M.toneMapping,d.defines={},it.getTransfer(x)===pt&&(d.defines.SRGB_TRANSFER="");let D=J0[R];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(b),M.render(f,g),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var cu=new Kt,lu=new Ln(1,1),hu=new sr(1),uu=new $s,du=new bs,fu=new nr,Hh=[],Gh=[],Vh=new Float32Array(16),Wh=new Float32Array(9),qh=new Float32Array(4);function Ps(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hh[s];if(r===void 0&&(r=new Float32Array(s),Hh[s]=r),e!==0){n.toArray(r,0);for(let a=1,c=0;a!==e;++a)c+=t,i[a].toArray(r,c)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Po(i,e){let t=Gh[e];t===void 0&&(t=new Int32Array(e),Gh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Z0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function nm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;qh.set(n),i.uniformMatrix2fv(this.addr,!1,qh),Ht(t,n)}}function im(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;Wh.set(n),i.uniformMatrix3fv(this.addr,!1,Wh),Ht(t,n)}}function sm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;Vh.set(n),i.uniformMatrix4fv(this.addr,!1,Vh),Ht(t,n)}}function rm(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function lm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function Io(i){return i.version===0&&(i.compareFunction=Kc,i.needsUpdate=!0),i}function fm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Io(lu):r=cu,t.setTexture2D(e||r,s)}function pm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||du,s)}function mm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Io(hu):r=fu,t.setTextureCube(e||r,s)}function gm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||uu,s)}function vm(i){switch(i){case 5126:return Z0;case 35664:return Q0;case 35665:return em;case 35666:return tm;case 35674:return nm;case 35675:return im;case 35676:return sm;case 5124:case 35670:return rm;case 35667:case 35671:return am;case 35668:case 35672:return om;case 35669:case 35673:return cm;case 5125:return lm;case 36294:return hm;case 36295:return um;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return gm}}function xm(i,e){i.uniform1fv(this.addr,e)}function bm(i,e){let t=Ps(e,this.size,2);i.uniform2fv(this.addr,t)}function _m(i,e){let t=Ps(e,this.size,3);i.uniform3fv(this.addr,t)}function ym(i,e){let t=Ps(e,this.size,4);i.uniform4fv(this.addr,t)}function Mm(i,e){let t=Ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Sm(i,e){let t=Ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wm(i,e){let t=Ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Em(i,e){i.uniform1iv(this.addr,e)}function Tm(i,e){i.uniform2iv(this.addr,e)}function Am(i,e){i.uniform3iv(this.addr,e)}function Rm(i,e){i.uniform4iv(this.addr,e)}function Cm(i,e){i.uniform1uiv(this.addr,e)}function Pm(i,e){i.uniform2uiv(this.addr,e)}function Im(i,e){i.uniform3uiv(this.addr,e)}function Lm(i,e){i.uniform4uiv(this.addr,e)}function Dm(i,e,t){let n=this.cache,s=e.length,r=Po(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Io(lu):a=cu;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||a,r[c])}function Nm(i,e,t){let n=this.cache,s=e.length,r=Po(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||du,r[a])}function Fm(i,e,t){let n=this.cache,s=e.length,r=Po(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Io(hu):a=fu;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||a,r[c])}function Um(i,e,t){let n=this.cache,s=e.length,r=Po(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||uu,r[a])}function Om(i){switch(i){case 5126:return xm;case 35664:return bm;case 35665:return _m;case 35666:return ym;case 35674:return Mm;case 35675:return Sm;case 35676:return wm;case 5124:case 35670:return Em;case 35667:case 35671:return Tm;case 35668:case 35672:return Am;case 35669:case 35673:return Rm;case 5125:return Cm;case 36294:return Pm;case 36295:return Im;case 36296:return Lm;case 35678:case 36198:case 36298:case 36306:case 35682:return Dm;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return Um}}var il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vm(t.type)}},sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Om(t.type)}},rl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let c=s[r];c.setValue(e,t[c.id],n)}}},el=/(\w+)(\])?(\[|\.)?/g;function Xh(i,e){i.seq.push(e),i.map[e.id]=e}function Bm(i,e,t){let n=i.name,s=n.length;for(el.lastIndex=0;;){let r=el.exec(n),a=el.lastIndex,c=r[1],o=r[2]==="]",l=r[3];if(o&&(c=c|0),l===void 0||l==="["&&a+2===s){Xh(t,l===void 0?new il(c,i,e):new sl(c,i,e));break}else{let d=t.map[c];d===void 0&&(d=new rl(c),Xh(t,d)),t=d}}}var Rs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let c=e.getActiveUniform(t,a),o=e.getUniformLocation(t,c.name);Bm(c,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let c=t[r],o=n[c.id];o.needsUpdate!==!1&&c.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Kh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var km=37297,zm=0;function Hm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let c=a+1;n.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return n.join(`
`)}var jh=new qe;function Gm(i){it._getMatrix(jh,it.workingColorSpace,i);let e=`mat3( ${jh.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case js:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Yh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Hm(i.getShaderSource(e),c)}else return r}function Vm(i,e){let t=Gm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wm={[Cc]:"Linear",[Pc]:"Reinhard",[Ic]:"Cineon",[Lc]:"ACESFilmic",[Nc]:"AgX",[Fc]:"Neutral",[Dc]:"Custom"};function qm(i,e){let t=Wm[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Eo=new X;function Xm(){it.getLuminanceCoefficients(Eo);let i=Eo.x.toFixed(4),e=Eo.y.toFixed(4),t=Eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Km(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function jm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ym(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:c}}return t}function yr(i){return i!==""}function Jh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $h(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jm=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(i){return i.replace(Jm,$m)}function $m(i,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return al(t)}var Zm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zh(i){return i.replace(Zm,Qm)}function Qm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var eg={[hr]:"SHADOWMAP_TYPE_PCF",[Es]:"SHADOWMAP_TYPE_VSM"};function tg(i){return eg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ng={[Ri]:"ENVMAP_MODE_REFRACTION"};function ig(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ng[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sg={[Rc]:"ENVMAP_BLENDING_MULTIPLY",[vh]:"ENVMAP_BLENDING_MIX",[xh]:"ENVMAP_BLENDING_ADD"};function rg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":sg[i.combine]||"ENVMAP_BLENDING_NONE"}function ag(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,c=t.fragmentShader,o=tg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ig(t),d=rg(t),f=Km(t),g=jm(r),x=s.createProgram(),R,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(R=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(yr).join(`
`),R.length>0&&(R+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(yr).join(`
`),m.length>0&&(m+=`
`)):(R=[Qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),m=[Qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?tt.tonemapping_pars_fragment:"",t.toneMapping!==$n?qm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Vm("linearToOutputTexel",t.outputColorSpace),Xm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yr).join(`
`)),a=al(a),a=Jh(a,t),a=$h(a,t),c=al(c),c=Jh(c,t),c=$h(c,t),a=Zh(a),c=Zh(c),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,R=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,m=["#define varying in",t.glslVersion===ct?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ct?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=p+R+a,A=p+m+c,y=Kh(s,s.VERTEX_SHADER,b),T=Kh(s,s.FRAGMENT_SHADER,A);s.attachShader(x,y),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(E){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(T)||"",z=D.trim(),I=U.trim(),V=L.trim(),F=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,y,T);else{let W=Yh(s,y,"vertex"),J=Yh(s,T,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+z+`
`+W+`
`+J)}else z!==""?Ve("WebGLProgram: Program Info Log:",z):(I===""||V==="")&&(k=!1);k&&(E.diagnostics={runnable:F,programLog:z,vertexShader:{log:I,prefix:R},fragmentShader:{log:V,prefix:m}})}s.deleteShader(y),s.deleteShader(T),u=new Rs(s,x),_=Ym(s,x)}let u;this.getUniforms=function(){return u===void 0&&M(this),u};let _;this.getAttributes=function(){return _===void 0&&M(this),_};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(x,km)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zm++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=T,this}var og=0,ol=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cl(e),t.set(e,n)),n}},cl=class{constructor(e){this.id=og++,this.code=e,this.usedTimes=0}};function cg(i){return i===Dn||i===vr||i===xr}function lg(i,e,t,n,s,r){let a=new Zs,c=new ol,o=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(u){return o.add(u),u===0?"uv":`uv${u}`}function x(u,_,P,E,D,U){let L=E.fog,z=D.geometry,I=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?E.environment:null,V=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,F=e.get(u.envMap||I,V),k=f[u.type],W=n.precision;u.precision!==null&&(W=n.getMaxPrecision(u.precision),W!==u.precision&&Ve("WebGLProgram.getParameters:",u.precision,"not supported, using",W,"instead."));let J=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,K=J!==void 0?J.length:0,se=0;z.morphAttributes.position!==void 0&&(se=1),z.morphAttributes.normal!==void 0&&(se=2),z.morphAttributes.color!==void 0&&(se=3);let De,G,ne,q;if(k){let ge=ti[k];De=ge.vertexShader,G=ge.fragmentShader}else{De=u.vertexShader,G=u.fragmentShader;let ge=c.getVertexShaderStage(u),Je=c.getFragmentShaderStage(u);c.update(u,ge,Je),ne=ge.id,q=Je.id}let we=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),fe=D.isInstancedMesh===!0,Be=D.isBatchedMesh===!0,ye=!!u.map,nt=!!u.matcap,xt=!!F,Ze=xt&&F.isPMREMTexture===!0,Nt=!!u.aoMap,ft=!!u.lightMap,It=!!u.bumpMap&&u.wireframe===!1,bt=!!u.normalMap,mn=!!u.displacementMap,Ft=!!u.emissiveMap,$t=!!u.metalnessMap,Xt=!!u.roughnessMap,an=u.anisotropy>0,H=u.clearcoat>0,on=u.diffuseRoughness>0,at=u.dispersion>0,_t=u.retroreflectivity>0,be=u.iridescence>0,Rt=u.sheen>0,ze=u.transmission>0,We=an&&!!u.anisotropyMap,C=H&&!!u.clearcoatMap,S=H&&!!u.clearcoatNormalMap,v=H&&!!u.clearcoatRoughnessMap,ae=on&&!!u.diffuseRoughnessMap,$=be&&!!u.iridescenceMap,pe=be&&!!u.iridescenceThicknessMap,Se=Rt&&!!u.sheenColorMap,te=Rt&&!!u.sheenRoughnessMap,ie=!!u.specularMap,xe=!!u.specularColorMap,Re=!!u.specularIntensityMap,N=ze&&!!u.transmissionMap,Q=ze&&!!u.thicknessMap,re=!!u.gradientMap,me=!!u.alphaMap,ue=u.alphaTest>0,_e=!!u.alphaHash,Ue=!!u.extensions,oe=$n;u.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(oe=i.toneMapping);let Ke=Ze?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Le={shaderID:k,shaderType:u.type,shaderName:u.name,vertexShader:De,fragmentShader:G,defines:u.defines,customVertexShaderID:ne,customFragmentShaderID:q,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:W,batching:Be,batchingColor:Be&&D._colorsTexture!==null,instancing:fe,instancingColor:fe&&D.instanceColor!==null,instancingMorph:fe&&D.morphTexture!==null,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:ye,matcap:nt,envMap:xt,envMapMode:xt&&F.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?Ke.length-1:null,envMapSize:Ze?Ke[0].width:null,aoMap:Nt,lightMap:ft,bumpMap:It,normalMap:bt,displacementMap:mn,emissiveMap:Ft,normalMapObjectSpace:bt&&u.normalMapType===yh,normalMapTangentSpace:bt&&u.normalMapType===Wc,packedNormalMap:bt&&u.normalMapType===Wc&&cg(u.normalMap.format),metalnessMap:$t,roughnessMap:Xt,anisotropy:an,anisotropyMap:We,clearcoat:H,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:v,diffuseRoughness:on,diffuseRoughnessMap:ae,dispersion:at,retroreflection:_t,iridescence:be,iridescenceMap:$,iridescenceThicknessMap:pe,sheen:Rt,sheenColorMap:Se,sheenRoughnessMap:te,specularMap:ie,specularColorMap:xe,specularIntensityMap:Re,transmission:ze,transmissionMap:N,thicknessMap:Q,gradientMap:re,opaque:u.transparent===!1&&u.blending===Ts&&u.alphaToCoverage===!1,alphaMap:me,alphaTest:ue,alphaHash:_e,combine:u.combine,mapUv:ye&&g(u.map.channel),aoMapUv:Nt&&g(u.aoMap.channel),lightMapUv:ft&&g(u.lightMap.channel),bumpMapUv:It&&g(u.bumpMap.channel),normalMapUv:bt&&g(u.normalMap.channel),displacementMapUv:mn&&g(u.displacementMap.channel),emissiveMapUv:Ft&&g(u.emissiveMap.channel),metalnessMapUv:$t&&g(u.metalnessMap.channel),roughnessMapUv:Xt&&g(u.roughnessMap.channel),anisotropyMapUv:We&&g(u.anisotropyMap.channel),clearcoatMapUv:C&&g(u.clearcoatMap.channel),clearcoatNormalMapUv:S&&g(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:v&&g(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&g(u.diffuseRoughnessMap.channel),iridescenceMapUv:$&&g(u.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&g(u.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&g(u.sheenColorMap.channel),sheenRoughnessMapUv:te&&g(u.sheenRoughnessMap.channel),specularMapUv:ie&&g(u.specularMap.channel),specularColorMapUv:xe&&g(u.specularColorMap.channel),specularIntensityMapUv:Re&&g(u.specularIntensityMap.channel),transmissionMapUv:N&&g(u.transmissionMap.channel),thicknessMapUv:Q&&g(u.thicknessMap.channel),alphaMapUv:me&&g(u.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(bt||an),vertexNormals:!!z.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(ye||me),fog:!!L,useFog:u.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||z.attributes.normal===void 0&&bt===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:he,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:se,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:ye&&u.map.isVideoTexture===!0&&it.getTransfer(u.map.colorSpace)===pt,decodeVideoTextureEmissive:Ft&&u.emissiveMap.isVideoTexture===!0&&it.getTransfer(u.emissiveMap.colorSpace)===pt,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===yt,flipSided:u.side===fn,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:Ue&&u.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&u.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Le.vertexUv1s=o.has(1),Le.vertexUv2s=o.has(2),Le.vertexUv3s=o.has(3),o.clear(),Le}function R(u){let _=[];if(u.shaderID?_.push(u.shaderID):(_.push(u.customVertexShaderID),_.push(u.customFragmentShaderID)),u.defines!==void 0)for(let P in u.defines)_.push(P),_.push(u.defines[P]);return u.isRawShaderMaterial===!1&&(m(_,u),p(_,u)),_.push(u.customProgramCacheKey),_.join()}function m(u,_){u.push(_.precision),u.push(_.outputColorSpace),u.push(_.envMapMode),u.push(_.envMapPMREM),u.push(_.envMapMaxLod),u.push(_.envMapSize),u.push(_.mapUv),u.push(_.alphaMapUv),u.push(_.lightMapUv),u.push(_.aoMapUv),u.push(_.bumpMapUv),u.push(_.normalMapUv),u.push(_.displacementMapUv),u.push(_.emissiveMapUv),u.push(_.metalnessMapUv),u.push(_.roughnessMapUv),u.push(_.anisotropyMapUv),u.push(_.clearcoatMapUv),u.push(_.clearcoatNormalMapUv),u.push(_.clearcoatRoughnessMapUv),u.push(_.diffuseRoughnessMapUv),u.push(_.iridescenceMapUv),u.push(_.iridescenceThicknessMapUv),u.push(_.sheenColorMapUv),u.push(_.sheenRoughnessMapUv),u.push(_.specularMapUv),u.push(_.specularColorMapUv),u.push(_.specularIntensityMapUv),u.push(_.transmissionMapUv),u.push(_.thicknessMapUv),u.push(_.combine),u.push(_.fogExp2),u.push(_.sizeAttenuation),u.push(_.morphTargetsCount),u.push(_.numSunLights),u.push(_.numDirLights),u.push(_.numPointLights),u.push(_.numSpotLights),u.push(_.numSpotLightMaps),u.push(_.numHemiLights),u.push(_.numRectAreaLights),u.push(_.numSunLightShadows),u.push(_.numDirLightShadows),u.push(_.numPointLightShadows),u.push(_.numSpotLightShadows),u.push(_.numSpotLightShadowsWithMaps),u.push(_.numLightProbeGrids),u.push(_.shadowMapType),u.push(_.toneMapping),u.push(_.numClippingPlanes),u.push(_.numClipIntersection),u.push(_.depthPacking)}function p(u,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),u.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),u.push(a.mask)}function b(u){let _=f[u.type],P;if(_){let E=ti[_];P=Nh.clone(E.uniforms)}else P=u.uniforms;return P}function A(u,_){let P=h.get(_);return P!==void 0?++P.usedTimes:(P=new ag(i,_,u,s),l.push(P),h.set(_,P)),P}function y(u){if(--u.usedTimes===0){let _=l.indexOf(u);l[_]=l[l.length-1],l.pop(),h.delete(u.cacheKey),u.destroy()}}function T(u){c.remove(u)}function M(){c.dispose()}return{getParameters:x,getProgramCacheKey:R,getUniforms:b,acquireProgram:A,releaseProgram:y,releaseShaderCache:T,programs:l,dispose:M}}function hg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function s(a,c,o){i.get(a)[c]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ug(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function eu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function c(f,g,x,R,m,p){let b=i[e];return b===void 0?(b={id:f.id,object:f,geometry:g,material:x,materialVariant:a(f),groupOrder:R,renderOrder:f.renderOrder,z:m,group:p},i[e]=b):(b.id=f.id,b.object=f,b.geometry=g,b.material=x,b.materialVariant=a(f),b.groupOrder=R,b.renderOrder=f.renderOrder,b.z=m,b.group=p),e++,b}function o(f,g,x,R,m,p,b){b.reversedDepth===!0&&(m=-m);let A=c(f,g,x,R,m,p);x.transmission>0?n.push(A):x.transparent===!0?s.push(A):t.push(A)}function l(f,g,x,R,m,p){let b=c(f,g,x,R,m,p);x.transmission>0?n.unshift(b):x.transparent===!0?s.unshift(b):t.unshift(b)}function h(f,g){t.length>1&&t.sort(f||ug),n.length>1&&n.sort(g||eu),s.length>1&&s.sort(g||eu)}function d(){for(let f=e,g=i.length;f<g;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:d,sort:h}}function dg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new tu,i.set(n,[a])):s>=r.length?(a=new tu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function fg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new lt};break;case"SpotLight":t={position:new X,direction:new X,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function pg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var mg=0;function gg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function vg(i){let e=new fg,t=pg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new ht,a=new ht;function c(l){let h=0,d=0,f=0,g=0,x=0,R=0,m=0,p=0,b=0,A=0,y=0,T=0,M=0,u=0,_=0,P=0;l.sort(gg);for(let D=0,U=l.length;D<U;D++){let L=l[D],z=L.color,I=L.intensity,V=L.distance,F=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Dn?F=L.shadow.map.texture:F=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*I,d+=z.g*I,f+=z.b*I;else if(L.isSunLight){let k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,J=t.get(L);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[x]=J,n.sunShadowMap[x]=F;let K=W.getViewportCount();for(let se=0;se<K;se++)n.sunShadowMatrix[R+se]=W.getMatrix(se),n.sunShadowCascade[R+se]=W._cascadeData[se];R+=K,x++}n.sun[g]=k,g++}else if(L.isDirectionalLight){let k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,J=t.get(L);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=L.shadow.matrix,T++}n.directional[m]=k,m++}else if(L.isSpotLight){let k=e.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(z).multiplyScalar(I),k.distance=V,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,n.spot[b]=k;let W=L.shadow;if(L.map&&(n.spotLightMap[_]=L.map,_++,W.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[b]=W.matrix,L.castShadow){let J=t.get(L);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,n.spotShadow[b]=J,n.spotShadowMap[b]=F,u++}b++}else if(L.isRectAreaLight){let k=e.get(L);k.color.copy(z).multiplyScalar(I),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),n.rectArea[A]=k,A++}else if(L.isPointLight){let k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){let W=L.shadow,J=t.get(L);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,J.shadowCameraNear=W.camera.near,J.shadowCameraFar=W.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=F,n.pointShadowMatrix[p]=L.shadow.matrix,M++}n.point[p]=k,p++}else if(L.isHemisphereLight){let k=e.get(L);k.skyColor.copy(L.color).multiplyScalar(I),k.groundColor.copy(L.groundColor).multiplyScalar(I),n.hemi[y]=k,y++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let E=n.hash;(E.sunLength!==g||E.directionalLength!==m||E.pointLength!==p||E.spotLength!==b||E.rectAreaLength!==A||E.hemiLength!==y||E.numSunShadows!==x||E.numDirectionalShadows!==T||E.numPointShadows!==M||E.numSpotShadows!==u||E.numSpotMaps!==_)&&(n.sun.length=g,n.directional.length=m,n.spot.length=b,n.rectArea.length=A,n.point.length=p,n.hemi.length=y,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=R,n.sunShadowCascade.length=R,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+_-P,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=P,E.sunLength=g,E.directionalLength=m,E.pointLength=p,E.spotLength=b,E.rectAreaLength=A,E.hemiLength=y,E.numSunShadows=x,E.numDirectionalShadows=T,E.numPointShadows=M,E.numSpotShadows=u,E.numSpotMaps=_,n.version=mg++)}function o(l,h){let d=0,f=0,g=0,x=0,R=0,m=0,p=h.matrixWorldInverse;for(let b=0,A=l.length;b<A;b++){let y=l[b];if(y.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(p),d++}else if(y.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),f++}else if(y.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),x++}else if(y.isRectAreaLight){let T=n.rectArea[R];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),R++}else if(y.isPointLight){let T=n.point[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),g++}else if(y.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:c,setupView:o,state:n}}function nu(i){let e=new vg(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function c(d){n.push(d)}function o(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:c}}function xg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),c;return a===void 0?(c=new nu(i),e.set(s,[c])):r>=a.length?(c=new nu(i),a.push(c)):c=a[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_g=`uniform sampler2D shadow_pass;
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
}`,yg=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],Mg=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],iu=new ht,_r=new X,tl=new X;function Sg(i,e,t){let n=new Vi,s=new He,r=new He,a=new dt,c=new Ta,o=new Aa,l={},h=t.maxTextureSize,d={[Ai]:fn,[fn]:Ai,[yt]:yt},f=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:bg,fragmentShader:_g}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let x=new Et;x.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new Ye(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hr;let p=this.type;this.render=function(M,u,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===eh&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hr);let P=i.getRenderTarget(),E=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Wi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=p!==this.type;L&&u.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(I=>I.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,I=M.length;z<I;z++){let V=M[z],F=V.shadow;if(F===void 0){Ve("WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let k=F.getFrameExtents();s.multiply(k),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,F.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=W,F.map===null||L===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Es){if(V.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Lt(s.x,s.y,{format:Dn,type:Wt,minFilter:gt,magFilter:gt,generateMipmaps:!1}),F.map.texture.name=V.name+".shadowMap",F.map.depthTexture=new Ln(s.x,s.y,Yt),F.map.depthTexture.name=V.name+".shadowMapDepth",F.map.depthTexture.format=Kn,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=mt,F.map.depthTexture.magFilter=mt}else V.isPointLight?(F.map=new Mr(s.x),F.map.depthTexture=new sr(s.x,wn)):(F.map=new Lt(s.x,s.y),F.map.depthTexture=new Ln(s.x,s.y,wn)),F.map.depthTexture.name=V.name+".shadowMap",F.map.depthTexture.format=Kn,this.type===hr?(F.map.depthTexture.compareFunction=W?Xc:qc,F.map.depthTexture.minFilter=gt,F.map.depthTexture.magFilter=gt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=mt,F.map.depthTexture.magFilter=mt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let J=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();V.isPointLight!==!0&&F.updateMatrices(V,_);let K=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:_.layers;for(let se=0;se<J;se++){let De=F.getCamera(se);if(V.isPointLight){let G=F.camera,ne=F.matrix,q=V.distance||G.far;q!==G.far&&(G.far=q,G.updateProjectionMatrix()),_r.setFromMatrixPosition(V.matrixWorld),G.position.copy(_r),tl.copy(G.position),tl.add(yg[se]),G.up.copy(Mg[se]),G.lookAt(tl),G.updateMatrixWorld(),ne.makeTranslation(-_r.x,-_r.y,-_r.z),iu.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),F._frustum.setFromProjectionMatrix(iu,G.coordinateSystem,G.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,se),i.clear();else{se===0&&(i.setRenderTarget(F.map),i.clear());let G=F.getViewport(se);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),U.viewport(a)}n=F.getFrustum(se),y(u,_,De,V,K,this.type)}F.isPointLightShadow!==!0&&this.type===Es&&b(F,_),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(P,E,D)};function b(M,u){let _=e.update(R);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,g.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),M.mapPass===null?M.mapPass=new Lt(s.x,s.y,{format:Dn,type:Wt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(u,null,_,f,R,null),g.uniforms.shadow_pass.value=M.mapPass.texture,g.uniforms.resolution.value.set(M.map.width,M.map.height),g.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(u,null,_,g,R,null)}function A(M,u,_,P){let E=null,D=_.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)E=D;else if(E=_.isPointLight===!0?o:c,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let U=E.uuid,L=u.uuid,z=l[U];z===void 0&&(z={},l[U]=z);let I=z[L];I===void 0&&(I=E.clone(),z[L]=I,u.addEventListener("dispose",T)),E=I}if(E.visible=u.visible,E.wireframe=u.wireframe,P===Es?E.side=u.shadowSide!==null?u.shadowSide:u.side:E.side=u.shadowSide!==null?u.shadowSide:d[u.side],E.alphaMap=u.alphaMap,E.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,E.map=u.map,E.clipShadows=u.clipShadows,E.clippingPlanes=u.clippingPlanes,E.clipIntersection=u.clipIntersection,E.displacementMap=u.displacementMap,E.displacementScale=u.displacementScale,E.displacementBias=u.displacementBias,E.wireframeLinewidth=u.wireframeLinewidth,E.linewidth=u.linewidth,_.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=i.properties.get(E);U.light=_}return E}function y(M,u,_,P,E,D){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===Es)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,M.matrixWorld);let z=e.update(M),I=M.material;if(Array.isArray(I)){let V=z.groups;for(let F=0,k=V.length;F<k;F++){let W=V[F],J=I[W.materialIndex];if(J&&J.visible){let K=A(M,J,P,D);M.onBeforeShadow(i,M,u,_,z,K,W),i.renderBufferDirect(_,null,z,K,M,W),M.onAfterShadow(i,M,u,_,z,K,W)}}}else if(I.visible){let V=A(M,I,P,D);M.onBeforeShadow(i,M,u,_,z,V,null),i.renderBufferDirect(_,null,z,V,M,null),M.onAfterShadow(i,M,u,_,z,V,null)}}let L=M.children;for(let z=0,I=L.length;z<I;z++)y(L[z],u,_,P,E,D)}function T(M){M.target.removeEventListener("dispose",T);for(let _ in l){let P=l[_],E=M.target.uuid;E in P&&(P[E].dispose(),delete P[E])}}}function wg(i,e){function t(){let N=!1,Q=new dt,re=null,me=new dt(0,0,0,0);return{setMask:function(ue){re!==ue&&!N&&(i.colorMask(ue,ue,ue,ue),re=ue)},setLocked:function(ue){N=ue},setClear:function(ue,_e,Ue,oe,Ke){Ke===!0&&(ue*=oe,_e*=oe,Ue*=oe),Q.set(ue,_e,Ue,oe),me.equals(Q)===!1&&(i.clearColor(ue,_e,Ue,oe),me.copy(Q))},reset:function(){N=!1,re=null,me.set(-1,0,0,0)}}}function n(){let N=!1,Q=!1,re=null,me=null,ue=null;return{setReversed:function(_e){if(Q!==_e){let Ue=e.get("EXT_clip_control");_e?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),Q=_e;let oe=ue;ue=null,this.setClear(oe)}},getReversed:function(){return Q},setTest:function(_e){_e?he(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(_e){re!==_e&&!N&&(i.depthMask(_e),re=_e)},setFunc:function(_e){if(Q&&(_e=Lh[_e]),me!==_e){switch(_e){case ha:i.depthFunc(i.NEVER);break;case ua:i.depthFunc(i.ALWAYS);break;case da:i.depthFunc(i.LESS);break;case nn:i.depthFunc(i.LEQUAL);break;case fa:i.depthFunc(i.EQUAL);break;case pa:i.depthFunc(i.GEQUAL);break;case ma:i.depthFunc(i.GREATER);break;case ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=_e}},setLocked:function(_e){N=_e},setClear:function(_e){ue!==_e&&(ue=_e,Q&&(_e=1-_e),i.clearDepth(_e))},reset:function(){N=!1,re=null,me=null,ue=null,Q=!1}}}function s(){let N=!1,Q=null,re=null,me=null,ue=null,_e=null,Ue=null,oe=null,Ke=null;return{setTest:function(Le){N||(Le?he(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(Le){Q!==Le&&!N&&(i.stencilMask(Le),Q=Le)},setFunc:function(Le,ge,Je){(re!==Le||me!==ge||ue!==Je)&&(i.stencilFunc(Le,ge,Je),re=Le,me=ge,ue=Je)},setOp:function(Le,ge,Je){(_e!==Le||Ue!==ge||oe!==Je)&&(i.stencilOp(Le,ge,Je),_e=Le,Ue=ge,oe=Je)},setLocked:function(Le){N=Le},setClear:function(Le){Ke!==Le&&(i.clearStencil(Le),Ke=Le)},reset:function(){N=!1,Q=null,re=null,me=null,ue=null,_e=null,Ue=null,oe=null,Ke=null}}}let r=new t,a=new n,c=new s,o={},l=new WeakMap,h={},d={},f={},g=new WeakMap,x=[],R=null,m=!1,p=null,b=null,A=null,y=null,T=null,M=null,u=null,_=new lt(0,0,0),P=0,E=!1,D=null,U=null,L=null,z=null,I=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,k=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=k>=1):W.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=k>=2);let J=null,K={},se=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),G=new dt().fromArray(se),ne=new dt().fromArray(De);function q(N,Q,re,me){let ue=new Uint8Array(4),_e=i.createTexture();i.bindTexture(N,_e),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<re;Ue++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(Q+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return _e}let we={};we[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),he(i.DEPTH_TEST),a.setFunc(nn),bt(!1),mn(Sc),he(i.CULL_FACE),ft(Wi);function he(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function fe(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Be(N,Q){return N===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Q&&f[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),f[i.DRAW_FRAMEBUFFER]=Q,f[i.READ_FRAMEBUFFER]=Q,!0):f[N]===Q?!1:(i.bindFramebuffer(N,Q),f[N]=Q,!0)}function ye(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),f[N]||null}function nt(N,Q){let re=x,me=!1;if(N){re=g.get(Q),re===void 0&&(re=[],g.set(Q,re));let ue=N.textures;if(re.length!==ue.length||re[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Ue=ue.length;_e<Ue;_e++)re[_e]=i.COLOR_ATTACHMENT0+_e;re.length=ue.length,me=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,me=!0);me&&i.drawBuffers(re)}function xt(N){return R!==N?(i.useProgram(N),R=N,!0):!1}let Ze={[qi]:i.FUNC_ADD,[th]:i.FUNC_SUBTRACT,[nh]:i.FUNC_REVERSE_SUBTRACT};Ze[ih]=i.MIN,Ze[sh]=i.MAX;let Nt={[rh]:i.ZERO,[zn]:i.ONE,[ah]:i.SRC_COLOR,[Ac]:i.SRC_ALPHA,[dh]:i.SRC_ALPHA_SATURATE,[hh]:i.DST_COLOR,[ch]:i.DST_ALPHA,[oh]:i.ONE_MINUS_SRC_COLOR,[Xi]:i.ONE_MINUS_SRC_ALPHA,[uh]:i.ONE_MINUS_DST_COLOR,[lh]:i.ONE_MINUS_DST_ALPHA,[fh]:i.CONSTANT_COLOR,[ph]:i.ONE_MINUS_CONSTANT_COLOR,[mh]:i.CONSTANT_ALPHA,[gh]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(N,Q,re,me,ue,_e,Ue,oe,Ke,Le){if(N===Wi){m===!0&&(fe(i.BLEND),m=!1);return}if(m===!1&&(he(i.BLEND),m=!0),N!==di){if(N!==p||Le!==E){if((b!==qi||T!==qi)&&(i.blendEquation(i.FUNC_ADD),b=qi,T=qi),Le)switch(N){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wc:i.blendFunc(i.ONE,i.ONE);break;case Ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ge("WebGLState: Invalid blending: ",N);break}else switch(N){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ec:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tc:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",N);break}A=null,y=null,M=null,u=null,_.set(0,0,0),P=0,p=N,E=Le}return}ue=ue||Q,_e=_e||re,Ue=Ue||me,(Q!==b||ue!==T)&&(i.blendEquationSeparate(Ze[Q],Ze[ue]),b=Q,T=ue),(re!==A||me!==y||_e!==M||Ue!==u)&&(i.blendFuncSeparate(Nt[re],Nt[me],Nt[_e],Nt[Ue]),A=re,y=me,M=_e,u=Ue),(oe.equals(_)===!1||Ke!==P)&&(i.blendColor(oe.r,oe.g,oe.b,Ke),_.copy(oe),P=Ke),p=N,E=!1}function It(N,Q){N.side===yt?fe(i.CULL_FACE):he(i.CULL_FACE);let re=N.side===fn;Q&&(re=!re),bt(re),N.blending===Ts&&N.transparent===!1?ft(Wi):ft(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let me=N.stencilWrite;c.setTest(me),me&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),$t(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(N){D!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),D=N)}function mn(N){N!==Zl?(he(i.CULL_FACE),N!==U&&(N===Sc?i.cullFace(i.BACK):N===Ql?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),U=N}function Ft(N){N!==L&&(F&&i.lineWidth(N),L=N)}function $t(N,Q,re){N?(he(i.POLYGON_OFFSET_FILL),(z!==Q||I!==re)&&(z=Q,I=re,a.getReversed()&&(Q=-Q,re=-re),i.polygonOffset(Q,re))):fe(i.POLYGON_OFFSET_FILL)}function Xt(N){N?he(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function an(N){N===void 0&&(N=i.TEXTURE0+V-1),J!==N&&(i.activeTexture(N),J=N)}function H(N,Q,re){re===void 0&&(J===null?re=i.TEXTURE0+V-1:re=J);let me=K[re];me===void 0&&(me={type:void 0,texture:void 0},K[re]=me),(me.type!==N||me.texture!==Q)&&(J!==re&&(i.activeTexture(re),J=re),i.bindTexture(N,Q||we[N]),me.type=N,me.texture=Q)}function on(){let N=K[J];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function at(){try{i.compressedTexImage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function _t(){try{i.compressedTexImage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function be(){try{i.texSubImage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function Rt(){try{i.texSubImage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function ze(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function C(){try{i.texStorage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function S(){try{i.texStorage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function v(){try{i.texImage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function ae(){try{i.texImage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function $(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function pe(N,Q){d[N]!==Q&&(i.pixelStorei(N,Q),d[N]=Q)}function Se(N){G.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),G.copy(N))}function te(N){ne.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ne.copy(N))}function ie(N,Q){let re=l.get(Q);re===void 0&&(re=new WeakMap,l.set(Q,re));let me=re.get(N);me===void 0&&(me=i.getUniformBlockIndex(Q,N.name),i.uniformBlockBinding(Q,me,me),re.set(N,me))}function xe(N,Q,re){let ue=l.get(Q).get(N);o[ue]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,ue,re),o[ue]=re)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},J=null,K={},f={},o={},g=new WeakMap,x=[],R=null,m=!1,p=null,b=null,A=null,y=null,T=null,M=null,u=null,_=new lt(0,0,0),P=0,E=!1,D=null,U=null,L=null,z=null,I=null,G.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:he,disable:fe,bindFramebuffer:Be,getBoundFramebuffer:ye,drawBuffers:nt,useProgram:xt,setBlending:ft,setMaterial:It,setFlipSided:bt,setCullFace:mn,setLineWidth:Ft,setPolygonOffset:$t,setScissorTest:Xt,activeTexture:an,bindTexture:H,unbindTexture:on,compressedTexImage2D:at,compressedTexImage3D:_t,texImage2D:v,texImage3D:ae,pixelStorei:pe,getParameter:$,updateUBOMapping:ie,uniformBlockBinding:xe,texStorage2D:C,texStorage3D:S,texSubImage2D:be,texSubImage3D:Rt,compressedTexSubImage2D:ze,compressedTexSubImage3D:We,scissor:Se,viewport:te,reset:Re}}function Eg(i,e,t,n,s,r,a){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new He,h=new WeakMap,d=new Set,f,g=new WeakMap,x=new Set,R=new FinalizationRegistry(C=>x.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,S){return m?new OffscreenCanvas(C,S):Js("canvas")}function b(C,S,v){let ae=1,$=We(C);if(($.width>v||$.height>v)&&(ae=v/Math.max($.width,$.height)),ae<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let pe=Math.floor(ae*$.width),Se=Math.floor(ae*$.height);f===void 0&&(f=p(pe,Se));let te=S?p(pe,Se):f;return te.width=pe,te.height=Se,te.getContext("2d").drawImage(C,0,0,pe,Se),Ve("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+pe+"x"+Se+")."),te}else return"data"in C&&Ve("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),C;return C}function A(C){return C.type===Yt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,S,v,ae,$,pe=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Se;ae&&(Se=e.get("EXT_texture_norm16"),Se||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=S;if(S===i.RED&&(v===i.FLOAT&&(te=i.R32F),v===i.HALF_FLOAT&&(te=i.R16F),v===i.UNSIGNED_BYTE&&(te=i.R8),v===i.UNSIGNED_SHORT&&Se&&(te=Se.R16_EXT),v===i.SHORT&&Se&&(te=Se.R16_SNORM_EXT)),S===i.RED_INTEGER&&(v===i.UNSIGNED_BYTE&&(te=i.R8UI),v===i.UNSIGNED_SHORT&&(te=i.R16UI),v===i.UNSIGNED_INT&&(te=i.R32UI),v===i.BYTE&&(te=i.R8I),v===i.SHORT&&(te=i.R16I),v===i.INT&&(te=i.R32I)),S===i.RG&&(v===i.FLOAT&&(te=i.RG32F),v===i.HALF_FLOAT&&(te=i.RG16F),v===i.UNSIGNED_BYTE&&(te=i.RG8),v===i.UNSIGNED_SHORT&&Se&&(te=Se.RG16_EXT),v===i.SHORT&&Se&&(te=Se.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(v===i.UNSIGNED_BYTE&&(te=i.RG8UI),v===i.UNSIGNED_SHORT&&(te=i.RG16UI),v===i.UNSIGNED_INT&&(te=i.RG32UI),v===i.BYTE&&(te=i.RG8I),v===i.SHORT&&(te=i.RG16I),v===i.INT&&(te=i.RG32I)),S===i.RGB_INTEGER&&(v===i.UNSIGNED_BYTE&&(te=i.RGB8UI),v===i.UNSIGNED_SHORT&&(te=i.RGB16UI),v===i.UNSIGNED_INT&&(te=i.RGB32UI),v===i.BYTE&&(te=i.RGB8I),v===i.SHORT&&(te=i.RGB16I),v===i.INT&&(te=i.RGB32I)),S===i.RGBA_INTEGER&&(v===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),v===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),v===i.UNSIGNED_INT&&(te=i.RGBA32UI),v===i.BYTE&&(te=i.RGBA8I),v===i.SHORT&&(te=i.RGBA16I),v===i.INT&&(te=i.RGBA32I)),S===i.RGB&&(v===i.UNSIGNED_SHORT&&Se&&(te=Se.RGB16_EXT),v===i.SHORT&&Se&&(te=Se.RGB16_SNORM_EXT),v===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),v===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),S===i.RGBA){let ie=pe?js:it.getTransfer($);v===i.FLOAT&&(te=i.RGBA32F),v===i.HALF_FLOAT&&(te=i.RGBA16F),v===i.UNSIGNED_BYTE&&(te=ie===pt?i.SRGB8_ALPHA8:i.RGBA8),v===i.UNSIGNED_SHORT&&Se&&(te=Se.RGBA16_EXT),v===i.SHORT&&Se&&(te=Se.RGBA16_SNORM_EXT),v===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),v===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function u(C,S){let v;return C?S===null||S===wn||S===Ki?v=i.DEPTH24_STENCIL8:S===Yt?v=i.DEPTH32F_STENCIL8:S===As&&(v=i.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===wn||S===Ki?v=i.DEPTH_COMPONENT24:S===Yt?v=i.DEPTH_COMPONENT32F:S===As&&(v=i.DEPTH_COMPONENT16),v}function _(C,S){return A(C)===!0||C.isFramebufferTexture&&C.minFilter!==mt&&C.minFilter!==gt?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function P(C){let S=new WeakRef(C);n.get(C).__ref=S,x.add(S),R.register(C,S,S)}function E(C){let S=n.get(C).__ref;S!==void 0&&(x.delete(S),R.unregister(S))}function D(C){L(C.target)}function U(C){z(C.target)}function L(C){C.removeEventListener("dispose",D),E(C),V(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function z(C){C.removeEventListener("dispose",U),E(C),k(C)}function I(){for(let C of x){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?z(S):L(S))}x.clear(),d.clear()}function V(C){let S=n.get(C);if(S.__webglInit===void 0)return;let v=C.source,ae=g.get(v);if(ae){let $=ae[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&F(C),Object.keys(ae).length===0&&g.delete(v)}n.remove(C)}function F(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let v=C.source,ae=g.get(v);delete ae[S.__cacheKey],a.memory.textures--}function k(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let v=C.depthTexture;if(v&&v.renderTarget===C&&L(v),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let pe=0;pe<S.__webglFramebuffer[$].length;pe++)i.deleteFramebuffer(S.__webglFramebuffer[$][pe]);else i.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)i.deleteFramebuffer(S.__webglFramebuffer[$]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ae=C.textures;for(let $=0,pe=ae.length;$<pe;$++){let Se=n.get(ae[$]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),a.memory.textures--),n.remove(ae[$])}n.remove(C)}let W=0;function J(){W=0}function K(){return W}function se(C){W=C}function De(){let C=W;return C>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function G(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function ne(C,S){let v=n.get(C);if(C.isVideoTexture&&Rt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&v.__version!==C.version){let ae=C.image;if(ae===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(v,C,S);return}}else C.isExternalTexture&&(v.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,v.__webglTexture,i.TEXTURE0+S)}function q(C,S){let v=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&v.__version!==C.version){ft(v,C,S);return}else C.isExternalTexture&&(v.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,v.__webglTexture,i.TEXTURE0+S)}function we(C,S){let v=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&v.__version!==C.version){ft(v,C,S);return}t.bindTexture(i.TEXTURE_3D,v.__webglTexture,i.TEXTURE0+S)}function he(C,S){let v=n.get(C);if(C.version>0&&v.__version!==C.version){It(v,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+S)}let fe={[Dt]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[va]:i.MIRRORED_REPEAT},Be={[mt]:i.NEAREST,[ka]:i.NEAREST_MIPMAP_NEAREST,[Oc]:i.NEAREST_MIPMAP_LINEAR,[gt]:i.LINEAR,[bh]:i.LINEAR_MIPMAP_NEAREST,[sn]:i.LINEAR_MIPMAP_LINEAR},ye={[Sh]:i.NEVER,[Kc]:i.ALWAYS,[wh]:i.LESS,[qc]:i.LEQUAL,[Eh]:i.EQUAL,[Xc]:i.GEQUAL,[Th]:i.GREATER,[Ah]:i.NOTEQUAL};function nt(C,S){let v=S.magFilter,ae=S.minFilter;if(S.type===Yt&&S.format!==Kn&&S.format!==Zn&&e.has("OES_texture_float_linear")===!1&&((v!==mt||ae!==mt&&ae!==ka)&&Xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),v=mt,ae=ae!==mt&&ae!==gt&&S.mipmaps.length>0?ka:mt),i.texParameteri(C,i.TEXTURE_WRAP_S,fe[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,fe[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,fe[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Be[v]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Be[ae]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ye[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===mt||S.minFilter!==Oc&&S.minFilter!==sn||S.type===Yt&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function xt(C,S){let v=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",D),P(S));let ae=S.source,$=g.get(ae);$===void 0&&($={},g.set(ae,$));let pe=G(S);if(pe!==C.__cacheKey){$[pe]===void 0&&($[pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,v=!0),$[pe].usedTimes++;let Se=$[C.__cacheKey];Se!==void 0&&($[C.__cacheKey].usedTimes--,Se.usedTimes===0&&F(S)),C.__cacheKey=pe,C.__webglTexture=$[pe].texture}return v}function Ze(C,S,v){return Math.floor(Math.floor(C/v)/S)}function Nt(C,S,v,ae){let pe=C.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,v,ae,S.data);else{pe.sort((Re,N)=>Re.start-N.start);let Se=0;for(let Re=1;Re<pe.length;Re++){let N=pe[Se],Q=pe[Re],re=N.start+N.count,me=Ze(Q.start,S.width,4),ue=Ze(N.start,S.width,4);Q.start<=re+1&&me===ue&&Ze(Q.start+Q.count-1,S.width,4)===me?N.count=Math.max(N.count,Q.start+Q.count-N.start):(++Se,pe[Se]=Q)}pe.length=Se+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Re=0,N=pe.length;Re<N;Re++){let Q=pe[Re],re=Math.floor(Q.start/4),me=Math.ceil(Q.count/4),ue=re%S.width,_e=Math.floor(re/S.width),Ue=me,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(i.TEXTURE_2D,0,ue,_e,Ue,oe,v,ae,S.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function ft(C,S,v){let ae=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ae=i.TEXTURE_3D);let $=xt(C,S),pe=S.source;t.bindTexture(ae,C.__webglTexture,i.TEXTURE0+v);let Se=n.get(pe);if(pe.version!==Se.__version||$===!0){if(t.activeTexture(i.TEXTURE0+v),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let oe=it.getPrimaries(it.workingColorSpace),Ke=S.colorSpace===mi?null:it.getPrimaries(S.colorSpace),Le=S.colorSpace===mi||oe===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ie=b(S.image,!1,s.maxTextureSize);ie=ze(S,ie);let xe=r.convert(S.format,S.colorSpace),Re=r.convert(S.type),N=M(S.internalFormat,xe,Re,S.normalized,S.colorSpace,S.isVideoTexture);nt(ae,S);let Q,re=S.mipmaps,me=S.isVideoTexture!==!0,ue=Se.__version===void 0||$===!0,_e=pe.dataReady,Ue=_(S,ie);if(S.isDepthTexture)N=u(S.format===Zn,S.type),ue&&(me?t.texStorage2D(i.TEXTURE_2D,1,N,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,N,ie.width,ie.height,0,xe,Re,null));else if(S.isDataTexture)if(re.length>0){me&&ue&&t.texStorage2D(i.TEXTURE_2D,Ue,N,re[0].width,re[0].height);for(let oe=0,Ke=re.length;oe<Ke;oe++)Q=re[oe],me?_e&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Q.width,Q.height,xe,Re,Q.data):t.texImage2D(i.TEXTURE_2D,oe,N,Q.width,Q.height,0,xe,Re,Q.data);S.generateMipmaps=!1}else me?(ue&&t.texStorage2D(i.TEXTURE_2D,Ue,N,ie.width,ie.height),_e&&Nt(S,ie,xe,Re)):t.texImage2D(i.TEXTURE_2D,0,N,ie.width,ie.height,0,xe,Re,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){me&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,N,re[0].width,re[0].height,ie.depth);for(let oe=0,Ke=re.length;oe<Ke;oe++)if(Q=re[oe],S.format!==En)if(xe!==null)if(me){if(_e)if(S.layerUpdates.size>0){let Le=Qc(Q.width,Q.height,S.format,S.type);for(let ge of S.layerUpdates){let Je=Q.data.subarray(ge*Le/Q.data.BYTES_PER_ELEMENT,(ge+1)*Le/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,ge,Q.width,Q.height,1,xe,Je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,ie.depth,xe,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,N,Q.width,Q.height,ie.depth,0,Q.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,ie.depth,xe,Re,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,N,Q.width,Q.height,ie.depth,0,xe,Re,Q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{me&&ue&&t.texStorage2D(i.TEXTURE_2D,Ue,N,re[0].width,re[0].height);for(let oe=0,Ke=re.length;oe<Ke;oe++)Q=re[oe],S.format!==En?xe!==null?me?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Q.width,Q.height,xe,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,N,Q.width,Q.height,0,Q.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?_e&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Q.width,Q.height,xe,Re,Q.data):t.texImage2D(i.TEXTURE_2D,oe,N,Q.width,Q.height,0,xe,Re,Q.data)}else if(S.isDataArrayTexture)if(me){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,N,ie.width,ie.height,ie.depth),_e)if(S.layerUpdates.size>0){let oe=Qc(ie.width,ie.height,S.format,S.type);for(let Ke of S.layerUpdates){let Le=ie.data.subarray(Ke*oe/ie.data.BYTES_PER_ELEMENT,(Ke+1)*oe/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,ie.width,ie.height,1,xe,Re,Le)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,xe,Re,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,ie.width,ie.height,ie.depth,0,xe,Re,ie.data);else if(S.isData3DTexture)me?(ue&&t.texStorage3D(i.TEXTURE_3D,Ue,N,ie.width,ie.height,ie.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,xe,Re,ie.data)):t.texImage3D(i.TEXTURE_3D,0,N,ie.width,ie.height,ie.depth,0,xe,Re,ie.data);else if(S.isFramebufferTexture){if(ue)if(me)t.texStorage2D(i.TEXTURE_2D,Ue,N,ie.width,ie.height);else{let oe=ie.width,Ke=ie.height;for(let Le=0;Le<Ue;Le++)t.texImage2D(i.TEXTURE_2D,Le,N,oe,Ke,0,xe,Re,null),oe>>=1,Ke>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let oe=i.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==oe){oe.appendChild(ie),d.add(S),oe.onpaint=Je=>{let Ct=Je.changedElements;for(let Zt of d)Ct.includes(Zt.image)&&(Zt.needsUpdate=!0)},oe.requestPaint();return}let Ke;try{Ke=oe.getElementImageDefaultSize(ie)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;oe.requestPaint();return}let Le=Math.ceil(Ke.width),ge=Math.ceil(Ke.height);if(Le===0||ge===0)return;(ue||C.__width!==Le||C.__height!==ge)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Le,ge,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Le,C.__height=ge),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ie,{width:Le,height:ge}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(me&&ue){let oe=We(re[0]);t.texStorage2D(i.TEXTURE_2D,Ue,N,oe.width,oe.height)}for(let oe=0,Ke=re.length;oe<Ke;oe++)Q=re[oe],me?_e&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,xe,Re,Q):t.texImage2D(i.TEXTURE_2D,oe,N,xe,Re,Q);S.generateMipmaps=!1}else if(me){if(ue){let oe=We(ie);t.texStorage2D(i.TEXTURE_2D,Ue,N,oe.width,oe.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,Re,ie)}else t.texImage2D(i.TEXTURE_2D,0,N,xe,Re,ie);A(S)&&S.mipmapsAutoUpdate===!0&&y(ae),Se.__version=pe.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function It(C,S,v){if(S.image.length!==6)return;let ae=xt(C,S),$=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+v);let pe=n.get($);if($.version!==pe.__version||ae===!0){t.activeTexture(i.TEXTURE0+v);let Se=it.getPrimaries(it.workingColorSpace),te=S.colorSpace===mi?null:it.getPrimaries(S.colorSpace),ie=S.colorSpace===mi||Se===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let xe=S.isCompressedTexture||S.image[0].isCompressedTexture,Re=S.image[0]&&S.image[0].isDataTexture,N=[];for(let ge=0;ge<6;ge++)!xe&&!Re?N[ge]=b(S.image[ge],!0,s.maxCubemapSize):N[ge]=Re?S.image[ge].image:S.image[ge],N[ge]=ze(S,N[ge]);let Q=N[0],re=r.convert(S.format,S.colorSpace),me=r.convert(S.type),ue=M(S.internalFormat,re,me,S.normalized,S.colorSpace),_e=S.isVideoTexture!==!0,Ue=pe.__version===void 0||ae===!0,oe=$.dataReady,Ke=_(S,Q);nt(i.TEXTURE_CUBE_MAP,S);let Le;if(S.isDepthTexture){if(ue=u(S.format===Zn,S.type),Ue)if(_e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,Q.width,Q.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ue,Q.width,Q.height,0,re,me,null)}else if(xe){_e&&Ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,ue,Q.width,Q.height);for(let ge=0;ge<6;ge++){Le=N[ge].mipmaps;for(let Je=0;Je<Le.length;Je++){let Ct=Le[Je];S.format!==En?re!==null?_e?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je,0,0,Ct.width,Ct.height,re,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je,ue,Ct.width,Ct.height,0,Ct.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je,0,0,Ct.width,Ct.height,re,me,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je,ue,Ct.width,Ct.height,0,re,me,Ct.data)}}}else{if(Le=S.mipmaps,_e&&Ue){Le.length>0&&Ke++;let ge=We(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,ue,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Re){_e?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,N[ge].width,N[ge].height,re,me,N[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ue,N[ge].width,N[ge].height,0,re,me,N[ge].data);for(let Je=0;Je<Le.length;Je++){let Zt=Le[Je].image[ge].image;_e?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je+1,0,0,Zt.width,Zt.height,re,me,Zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je+1,ue,Zt.width,Zt.height,0,re,me,Zt.data)}}else{_e?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,re,me,N[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ue,re,me,N[ge]);for(let Je=0;Je<Le.length;Je++){let Ct=Le[Je];_e?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je+1,0,0,re,me,Ct.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je+1,ue,re,me,Ct.image[ge])}}}A(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),pe.__version=$.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function bt(C,S,v,ae,$,pe){let Se=r.convert(v.format,v.colorSpace),te=r.convert(v.type),ie=M(v.internalFormat,Se,te,v.normalized,v.colorSpace),xe=n.get(S),Re=n.get(v);if(Re.__renderTarget=S,!xe.__hasExternalTextures){let N=Math.max(1,S.width>>pe),Q=Math.max(1,S.height>>pe);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,pe,ie,N,Q,S.depth,0,Se,te,null):t.texImage2D($,pe,ie,N,Q,0,Se,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),be(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,$,Re.__webglTexture,0,_t(S)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,$,Re.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function mn(C,S,v){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let ae=S.depthTexture,$=ae&&ae.isDepthTexture?ae.type:null,pe=u(S.stencilBuffer,$),Se=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(S),pe,S.width,S.height):v?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(S),pe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,pe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,C)}else{let ae=S.textures;for(let $=0;$<ae.length;$++){let pe=ae[$],Se=r.convert(pe.format,pe.colorSpace),te=r.convert(pe.type),ie=M(pe.internalFormat,Se,te,pe.normalized,pe.colorSpace);be(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(S),ie,S.width,S.height):v?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(S),ie,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ie,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(C,S,v){let ae=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(S.depthTexture);$.__renderTarget=S;let pe=ae?S.depthTexture.image[0]:S.depthTexture.image;(!$.__webglTexture||pe.width!==S.width||pe.height!==S.height)&&(pe.width=S.width,pe.height=S.height,S.depthTexture.needsUpdate=!0),ae?he(S.depthTexture,0):ne(S.depthTexture,0);let Se=$.__webglTexture,te=_t(S),ie=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+v:i.TEXTURE_2D,xe=S.depthTexture.format===Zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Kn)be(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ie,Se,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,xe,ie,Se,0);else if(S.depthTexture.format===Zn)be(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ie,Se,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,xe,ie,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(C){let S=n.get(C),v=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let ae=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ae){let $=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ae.removeEventListener("dispose",$)};ae.addEventListener("dispose",$),S.__depthDisposeCallback=$}S.__boundDepthTexture=ae}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(v)for(let ae=0;ae<6;ae++)Ft(S.__webglFramebuffer[ae],C,ae);else C.texture.mipmaps.length>0?Ft(S.__webglFramebuffer[0],C,0):Ft(S.__webglFramebuffer,C,0);else if(v){S.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ae]),S.__webglDepthbuffer[ae]===void 0)S.__webglDepthbuffer[ae]=i.createRenderbuffer(),mn(S.__webglDepthbuffer[ae],C,!1);else{let $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=S.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,pe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),mn(S.__webglDepthbuffer,C,!1);else{let $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(C,S,v){let ae=n.get(C);S!==void 0&&bt(ae.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),v!==void 0&&$t(C)}function an(C){let S=C.texture,v=n.get(C),ae=n.get(S);C.addEventListener("dispose",U),P(C);let $=C.textures,pe=C.isWebGLCubeRenderTarget===!0,Se=$.length>1;if(Se||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=S.version,a.memory.textures++),pe){v.__webglFramebuffer=[];for(let te=0;te<6;te++)if(S.mipmaps.length>0){v.__webglFramebuffer[te]=[];for(let ie=0;ie<S.mipmaps.length;ie++)v.__webglFramebuffer[te][ie]=i.createFramebuffer()}else v.__webglFramebuffer[te]=i.createFramebuffer()}else{if(S.mipmaps.length>0){v.__webglFramebuffer=[];for(let te=0;te<S.mipmaps.length;te++)v.__webglFramebuffer[te]=i.createFramebuffer()}else v.__webglFramebuffer=i.createFramebuffer();if(Se)for(let te=0,ie=$.length;te<ie;te++){let xe=n.get($[te]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&be(C)===!1){v.__webglMultisampledFramebuffer=i.createFramebuffer(),v.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,v.__webglMultisampledFramebuffer);for(let te=0;te<$.length;te++){let ie=$[te];v.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,v.__webglColorRenderbuffer[te]);let xe=r.convert(ie.format,ie.colorSpace),Re=r.convert(ie.type),N=M(ie.internalFormat,xe,Re,ie.normalized,ie.colorSpace,C.isXRRenderTarget===!0),Q=_t(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,N,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,v.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(v.__webglDepthRenderbuffer=i.createRenderbuffer(),mn(v.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),nt(i.TEXTURE_CUBE_MAP,S);for(let te=0;te<6;te++)if(S.mipmaps.length>0)for(let ie=0;ie<S.mipmaps.length;ie++)bt(v.__webglFramebuffer[te][ie],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ie);else bt(v.__webglFramebuffer[te],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);A(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let te=0,ie=$.length;te<ie;te++){let xe=$[te],Re=n.get(xe),N=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,Re.__webglTexture),nt(N,xe),bt(v.__webglFramebuffer,C,xe,i.COLOR_ATTACHMENT0+te,N,0),A(xe)&&y(N)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,ae.__webglTexture),nt(te,S),S.mipmaps.length>0)for(let ie=0;ie<S.mipmaps.length;ie++)bt(v.__webglFramebuffer[ie],C,S,i.COLOR_ATTACHMENT0,te,ie);else bt(v.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,te,0);A(S)?y(te):S.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&$t(C)}function H(C){let S=C.textures;for(let v=0,ae=S.length;v<ae;v++){let $=S[v];if(A($)&&$.mipmapsAutoUpdate===!0){let pe=T(C),Se=n.get($).__webglTexture;t.bindTexture(pe,Se),y(pe),t.unbindTexture()}}}let on=[];function at(C){if(C.samples>0){if(be(C)===!1){let S=C.textures,v=C.width,ae=C.height,$=i.COLOR_BUFFER_BIT,pe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(C),te=S.length>1;if(te)for(let xe=0;xe<S.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let xe=0;xe<S.length;xe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[xe]);let Re=n.get(S[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,v,ae,0,0,v,ae,$,i.NEAREST),o===!0&&(on.length=0,on.push(i.COLOR_ATTACHMENT0+xe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&on.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,on))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let xe=0;xe<S.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,Se.__webglColorRenderbuffer[xe]);let Re=n.get(S[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&o){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function _t(C){return Math.min(s.maxSamples,C.samples)}function be(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Rt(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function ze(C,S){let v=C.colorSpace,ae=C.format,$=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||v!==Hi&&v!==mi&&(it.getTransfer(v)===pt?(ae!==En||$!==kt)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",v)),S}function We(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=De,this.resetTextureUnits=J,this.getTextureUnits=K,this.setTextureUnits=se,this.setTexture2D=ne,this.setTexture2DArray=q,this.setTexture3D=we,this.setTextureCube=he,this.rebindTextures=Xt,this.setupRenderTarget=an,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=be,this.dispose=I}function Tg(i,e){function t(n,s=mi){let r,a=it.getTransfer(s);if(n===kt)return i.UNSIGNED_BYTE;if(n===Ha)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bc)return i.BYTE;if(n===kc)return i.SHORT;if(n===As)return i.UNSIGNED_SHORT;if(n===za)return i.INT;if(n===wn)return i.UNSIGNED_INT;if(n===Yt)return i.FLOAT;if(n===Wt)return i.HALF_FLOAT;if(n===Gc)return i.ALPHA;if(n===Vc)return i.RGB;if(n===En)return i.RGBA;if(n===Kn)return i.DEPTH_COMPONENT;if(n===Zn)return i.DEPTH_STENCIL;if(n===pi)return i.RED;if(n===Va)return i.RED_INTEGER;if(n===Dn)return i.RG;if(n===Wa)return i.RG_INTEGER;if(n===qa)return i.RGBA_INTEGER;if(n===fr||n===pr||n===mr||n===gr)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xa||n===Ka||n===ja||n===Ya)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===$a||n===Za||n===Qa||n===eo||n===vr||n===to)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ja||n===$a)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Za)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qa)return r.COMPRESSED_R11_EAC;if(n===eo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===vr)return r.COMPRESSED_RG11_EAC;if(n===to)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===no||n===io||n===so||n===ro||n===ao||n===oo||n===co||n===lo||n===ho||n===uo||n===fo||n===po||n===mo||n===go)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===no)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===io)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===so)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ro)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ao)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===co)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ho)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===po)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===go)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vo||n===xo||n===bo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vo)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_o||n===yo||n===xr||n===Mo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rg=`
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

}`,ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new rr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jn({vertexShader:Ag,fragmentShader:Rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new or(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hl=class extends jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,c="local-floor",o=1,l=null,h=null,d=null,f=null,g=null,x=null,R=typeof XRWebGLBinding<"u",m=new ll,p={},b=t.getContextAttributes(),A=null,y=null,T=[],M=[],u=new He,_=null,P=null,E=new hn;E.viewport=new dt;let D=new hn;D.viewport=new dt;let U=[E,D],L=new Ba,z=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ne=T[G];return ne===void 0&&(ne=new _s,T[G]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(G){let ne=T[G];return ne===void 0&&(ne=new _s,T[G]=ne),ne.getGripSpace()},this.getHand=function(G){let ne=T[G];return ne===void 0&&(ne=new _s,T[G]=ne),ne.getHandSpace()};function V(G){let ne=M.indexOf(G.inputSource);if(ne===-1)return;let q=T[ne];q!==void 0&&(q.update(G.inputSource,G.frame,l||a),q.dispatchEvent({type:G.type,data:G.inputSource}))}function F(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",k);for(let G=0;G<T.length;G++){let ne=M[G];ne!==null&&(M[G]=null,T[G].disconnect(ne))}z=null,I=null,m.reset();for(let G in p)delete p[G];if(e.setRenderTarget(A),g=null,f=null,d=null,s=null,y=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(u.width,u.height,!1),P!==null){let G=P.camera;G.fov=P.fov,G.zoom=P.zoom,G.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){c=G,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return d===null&&R&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",F),s.addEventListener("inputsourceschange",k),b.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(u),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,we=null,he=null;b.depth&&(he=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=b.stencil?Zn:Kn,we=b.stencil?Ki:wn);let fe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(fe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Lt(f.textureWidth,f.textureHeight,{format:En,type:kt,depthTexture:new Ln(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let q={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,q),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),y=new Lt(g.framebufferWidth,g.framebufferHeight,{format:En,type:kt,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await s.requestReferenceSpace(c),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(G){for(let ne=0;ne<G.removed.length;ne++){let q=G.removed[ne],we=M.indexOf(q);we>=0&&(M[we]=null,T[we].disconnect(q))}for(let ne=0;ne<G.added.length;ne++){let q=G.added[ne],we=M.indexOf(q);if(we===-1){for(let fe=0;fe<T.length;fe++)if(fe>=M.length){M.push(q),we=fe;break}else if(M[fe]===null){M[fe]=q,we=fe;break}if(we===-1)break}let he=T[we];he&&he.connect(q)}}function W(G,ne){ne===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ne.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let ne=G.near,q=G.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(q=m.depthFar)),L.near=D.near=E.near=ne,L.far=D.far=E.far=q,(z!==L.near||I!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,I=L.far),L.layers.mask=G.layers.mask|6,E.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let we=G.parent,he=L.cameras;W(L,we);for(let fe=0;fe<he.length;fe++)W(he[fe],we);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),P===null&&G.isPerspectiveCamera&&(P={camera:G,fov:G.fov,zoom:G.zoom}),J(G,L,we)};function J(G,ne,q){q===null?G.matrix.copy(ne.matrixWorld):(G.matrix.copy(q.matrixWorld),G.matrix.invert(),G.matrix.multiply(ne.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ne.projectionMatrix),G.projectionMatrixInverse.copy(ne.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ba*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&g===null))return o},this.setFoveation=function(G){o=G,f!==null&&(f.fixedFoveation=G),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(G){return p[G]};let K=null;function se(G,ne){if(h=ne.getViewerPose(l||a),x=ne,h!==null){let q=h.views;g!==null&&(e.setRenderTargetFramebuffer(y,g.framebuffer),e.setRenderTarget(y));let we=!1;q.length!==L.cameras.length&&(L.cameras.length=0,we=!0);for(let ye=0;ye<q.length;ye++){let nt=q[ye],xt=null;if(g!==null)xt=g.getViewport(nt);else{let Nt=d.getViewSubImage(f,nt);xt=Nt.viewport,ye===0&&(e.setRenderTargetTextures(y,Nt.colorTexture,Nt.depthStencilTexture),e.setRenderTarget(y))}let Ze=U[ye];Ze===void 0&&(Ze=new hn,Ze.layers.enable(ye),Ze.viewport=new dt,U[ye]=Ze),Ze.matrix.fromArray(nt.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(nt.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(xt.x,xt.y,xt.width,xt.height),ye===0&&(L.matrix.copy(Ze.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),we===!0&&L.cameras.push(Ze)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&R){d=n.getBinding();let ye=d.getDepthInformation(q[0]);ye&&ye.isValid&&ye.texture&&m.init(ye,s.renderState)}if(he&&he.includes("camera-access")&&R){e.state.unbindTexture(),d=n.getBinding();for(let ye=0;ye<q.length;ye++){let nt=q[ye].camera;if(nt){let xt=p[nt];xt||(xt=new rr,p[nt]=xt);let Ze=d.getCameraImage(nt);xt.sourceTexture=Ze}}}}for(let q=0;q<T.length;q++){let we=M[q],he=T[q];we!==null&&he!==void 0&&he.update(we,ne,l||a)}K&&K(G,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),x=null}let De=new su;De.setAnimationLoop(se),this.setAnimationLoop=function(G){K=G},this.dispose=function(){}}},Cg=new ht,pu=new qe;pu.set(-1,0,0,0,1,0,0,0,1);function Pg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Jc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,A,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&g(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),R(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&c(m,p)):p.isPointsMaterial?o(m,p,b,A):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===fn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===fn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),A=b.envMap,y=b.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(y)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(pu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function c(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function o(m,p,b,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=A*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function g(m,p,b){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function R(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ig(i,e,t,n){let s={},r={};function a(b,A){let y=A.program;n.uniformBlockBinding(b,y,s[b.id])}function c(b,A){let y=s[b.id];y===void 0&&(x(b),y=o(b),s[b.id]=y,b.addEventListener("dispose",m));let T=A.program;n.updateUBOMapping(b,T);let M=e.render.frame;r[b.id]!==M&&(l(b),r[b.id]=M)}function o(b){let A=i.createBuffer(),y=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function l(b){let A=s[b.id],y=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let M=0,u=y.length;M<u;M++){let _=y[M];if(Array.isArray(_))for(let P=0,E=_.length;P<E;P++)h(_[P],M,P,T);else h(_,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,A,y,T){if(f(b,A,y,T)===!0){let M=b.__offset,u=b.value;if(Array.isArray(u)){let _=0;for(let P=0;P<u.length;P++){let E=u[P],D=R(E,!0);d(E,b.__data,_),_+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(u,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,b.__data)}}function d(b,A,y){typeof b=="number"||typeof b=="boolean"?A[y]=b:b.isMatrix3?(A[y]=b.elements[0],A[y+1]=b.elements[1],A[y+2]=b.elements[2],A[y+3]=0,A[y+4]=b.elements[3],A[y+5]=b.elements[4],A[y+6]=b.elements[5],A[y+7]=0,A[y+8]=b.elements[6],A[y+9]=b.elements[7],A[y+10]=b.elements[8],A[y+11]=0):ArrayBuffer.isView(b)?A.set(b.subarray(0,A.length-y),y):b.toArray(A,y)}function f(b,A,y,T){let M=b.value,u=A+"_"+y;if(Array.isArray(M)){T[u]===void 0&&(T[u]=[]);let _=T[u],P=!1;for(let E=0;E<M.length;E++)g(M[E],_,E)===!0&&(P=!0);return P}return g(M,T,u)}function g(b,A,y){if(A[y]===void 0)return typeof b=="number"||typeof b=="boolean"?A[y]=b:ArrayBuffer.isView(b)?A[y]=b.slice():A[y]=b.clone(),!0;{let T=A[y];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return A[y]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function x(b){let A=b.uniforms,y=0,T=16;for(let u=0,_=A.length;u<_;u++){let P=Array.isArray(A[u])?A[u]:[A[u]];for(let E=0,D=P.length;E<D;E++){let U=P[E],L=Array.isArray(U.value)?U.value:[U.value],z=Array.isArray(A[u])||Array.isArray(U.value),I=y;for(let F=0,k=L.length;F<k;F++){let W=L[F],J=R(W,z),K=y%T,se=K%J.boundary,De=K+se;y+=se,De!==0&&T-De<J.storage&&(y+=T-De),F===0&&(I=y),y+=J.storage}let V=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new V((y-I)/Float32Array.BYTES_PER_ELEMENT),U.__offset=I}}let M=y%T;return M>0&&(y+=T-M),b.__size=y,b.__cache={},this}function R(b,A){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=16,y.storage=48):b.isMatrix4?(y.boundary=16,y.storage=64):b.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",b),A===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(b){let A=b.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:c,dispose:p}}var Lg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ei=null;function Dg(){return ei===null&&(ei=new In(Lg,16,16,Dn,Wt),ei.name="DFG_LUT",ei.minFilter=gt,ei.magFilter=gt,ei.wrapS=Rn,ei.wrapT=Rn,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}var Co=class{constructor(e={}){let{canvas:t=Ch(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:g=kt}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let R=g,m=new Set([qa,Wa,Va]),p=new Set([kt,wn,As,Ki,Ha,Ga]),b=new Uint32Array(4),A=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,u=[],_=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,D=!1,U=null,L=null,z=null,I=null;this._outputColorSpace=_n;let V=0,F=0,k=null,W=-1,J=null,K=new dt,se=new dt,De=null,G=new lt(0),ne=0,q=t.width,we=t.height,he=1,fe=null,Be=null,ye=new dt(0,0,q,we),nt=new dt(0,0,q,we),xt=!1,Ze=new Vi,Nt=new wa,ft=!1,It=!1,bt=new ht,mn=new X,Ft=new dt,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function an(){return k===null?he:1}let H=n;function on(w,B){return t.getContext(w,B)}let at,_t,be,Rt,ze,We,C,S,v,ae,$,pe,Se,te,ie,xe,Re,N,Q,re,me,ue,_e;try{let w={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ge,!1),H===null){let B="webgl2";if(H=on(B,w),H===null)throw on(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ue()}catch(w){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Ge("WebGLRenderer: "+w.message),w}function Ue(){at=new W0(H),at.init(),me=new Tg(H,at),_t=new D0(H,at,e,me),be=new wg(H,at),_t.reversedDepthBuffer&&f&&be.buffers.depth.setReversed(!0),L=H.createFramebuffer(),z=H.createFramebuffer(),I=H.createFramebuffer(),Rt=new K0(H),ze=new hg,We=new Eg(H,at,be,ze,_t,me,Rt),C=new V0(E),S=new qd(H),ue=new I0(H,S),v=new q0(H,S,Rt,ue),ae=new Y0(H,v,S,ue,Rt),N=new j0(H,_t,We),ie=new N0(ze),$=new lg(E,C,at,_t,ue,ie),pe=new Pg(E,ze),Se=new dg,te=new xg(at),Re=new P0(E,C,be,ae,x,o),xe=new Sg(E,ae,_t),_e=new Ig(H,Rt,_t,be),Q=new L0(H,at,Rt),re=new X0(H,at,Rt),Rt.programs=$.programs,E.capabilities=_t,E.extensions=at,E.properties=ze,E.renderLists=Se,E.shadowMap=xe,E.state=be,E.info=Rt}R!==kt&&(P=new $0(R,t.width,t.height,c,s,r));let oe=new hl(E,H);this.xr=oe,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let w=at.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=at.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(w){w===void 0||w===he||(he=w,this.setSize(q,we,!1))},this.getSize=function(w){return w.set(q,we)},this.setSize=function(w,B,Z=!0){if(oe.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,we=B,t.width=Math.floor(w*he),t.height=Math.floor(B*he),Z===!0&&(t.style.width=w+"px",t.style.height=B+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(q*he,we*he).floor()},this.setDrawingBufferSize=function(w,B,Z){q=w,we=B,he=Z,t.width=Math.floor(w*Z),t.height=Math.floor(B*Z),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(R===kt){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(K)},this.getViewport=function(w){return w.copy(ye)},this.setViewport=function(w,B,Z,j){w.isVector4?ye.set(w.x,w.y,w.z,w.w):ye.set(w,B,Z,j),be.viewport(K.copy(ye).multiplyScalar(an()).round())},this.getScissor=function(w){return w.copy(nt)},this.setScissor=function(w,B,Z,j){w.isVector4?nt.set(w.x,w.y,w.z,w.w):nt.set(w,B,Z,j),be.scissor(se.copy(nt).multiplyScalar(an()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(w){be.setScissorTest(xt=w)},this.setOpaqueSort=function(w){fe=w},this.setTransparentSort=function(w){Be=w},this.getClearColor=function(w){return w.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,Z=!0){let j=0;if(w){let Y=!1;if(k!==null){let Me=k.texture.format;Y=m.has(Me)}if(Y){let Me=k.texture.type,Ce=p.has(Me),ve=Re.getClearColor(),Te=Re.getClearAlpha(),Ne=ve.r,ke=ve.g,Qe=ve.b;Ce?(b[0]=Ne,b[1]=ke,b[2]=Qe,b[3]=Te,H.clearBufferuiv(H.COLOR,0,b)):(A[0]=Ne,A[1]=ke,A[2]=Qe,A[3]=Te,H.clearBufferiv(H.COLOR,0,A))}else j|=H.COLOR_BUFFER_BIT}B&&(j|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(j|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&H.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),P!==null&&P.dispose(),Re.dispose(),Se.dispose(),te.dispose(),We.dispose(),ze.dispose(),C.dispose(),ae.dispose(),v.dispose(),ue.dispose(),_e.dispose(),$.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Dr),oe.removeEventListener("sessionend",es),ni.stop()};function Ke(w){w.preventDefault(),jc("WebGLRenderer: Context Lost."),D=!0}function Le(){jc("WebGLRenderer: Context Restored."),D=!1;let w=Rt.autoReset,B=xe.enabled,Z=xe.autoUpdate,j=xe.needsUpdate,Y=xe.type;Ue(),Rt.autoReset=w,xe.enabled=B,xe.autoUpdate=Z,xe.needsUpdate=j,xe.type=Y}function ge(w){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Je(w){let B=w.target;B.removeEventListener("dispose",Je),Ct(B)}function Ct(w){Zt(w),ze.remove(w)}function Zt(w){let B=ze.get(w).programs;B!==void 0&&(B.forEach(function(Z){$.releaseProgram(Z)}),(w.isShaderMaterial||w.isNodeMaterial)&&$.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,Z,j,Y,Me){B===null&&(B=$t);let Ce=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ve=si(w,B,Z,j,Y);be.setMaterial(j,Ce);let Te=Z.index,Ne=1;if(j.wireframe===!0){if(Te=v.getWireframeAttribute(Z),Te===void 0)return;Ne=2}let ke=Z.drawRange,Qe=Z.attributes.position,Ie=ke.start*Ne,$e=(ke.start+ke.count)*Ne;Me!==null&&(Ie=Math.max(Ie,Me.start*Ne),$e=Math.min($e,(Me.start+Me.count)*Ne)),Te!==null?(Ie=Math.max(Ie,0),$e=Math.min($e,Te.count)):Qe!=null&&(Ie=Math.max(Ie,0),$e=Math.min($e,Qe.count));let Mt=$e-Ie;if(Mt<0||Mt===1/0)return;ue.setup(Y,j,ve,Z,Te);let vt,ut=Q;if(Te!==null&&(vt=S.get(Te),ut=re,ut.setIndex(vt)),Y.isMesh)j.wireframe===!0?(be.setLineWidth(j.wireframeLinewidth*an()),ut.setMode(H.LINES)):ut.setMode(H.TRIANGLES);else if(Y.isLine){let Vt=j.linewidth;Vt===void 0&&(Vt=1),be.setLineWidth(Vt*an()),Y.isLineSegments?ut.setMode(H.LINES):Y.isLineLoop?ut.setMode(H.LINE_LOOP):ut.setMode(H.LINE_STRIP)}else Y.isPoints?ut.setMode(H.POINTS):Y.isSprite&&ut.setMode(H.TRIANGLES);if(Y.isBatchedMesh)if(at.get("WEBGL_multi_draw"))ut.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Vt=Y._multiDrawStarts,Pe=Y._multiDrawCounts,O=Y._multiDrawCount,ee=Te?S.get(Te).bytesPerElement:1,de=ze.get(j).currentProgram.getUniforms();for(let ce=0;ce<O;ce++)de.setValue(H,"_gl_DrawID",ce),ut.render(Vt[ce]/ee,Pe[ce])}else if(Y.isInstancedMesh)ut.renderInstances(Ie,Mt,Y.count);else if(Z.isInstancedBufferGeometry){let Vt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Pe=Math.min(Z.instanceCount,Vt);ut.renderInstances(Ie,Mt,Pe)}else ut.render(Ie,Mt)};function Lr(w,B,Z,j){U!==null&&w.isNodeMaterial&&U.setObject(j,w),ft===!0&&ie.setState(w,Z,!1),w.transparent===!0&&w.side===yt&&w.forceSinglePass===!1?(w.side=fn,w.needsUpdate=!0,xi(w,B,j),w.side=Ai,w.needsUpdate=!0,xi(w,B,j),w.side=yt):xi(w,B,j)}this.compile=function(w,B,Z=null){Z===null&&(Z=w),U!==null&&U.renderStart(w,B,Z),M=te.get(Z),M.init(B),_.push(M),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),w!==Z&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),It=this.localClippingEnabled,ft=ie.init(this.clippingPlanes,It),ft===!0&&ie.setGlobalState(this.clippingPlanes,B),U!==null&&xe.render(M.state.shadowsArray,Z,B);let j=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Me=Y.material;if(Me)if(Array.isArray(Me))for(let Ce=0;Ce<Me.length;Ce++){let ve=Me[Ce];Lr(ve,Z,B,Y),j.add(ve)}else Lr(Me,Z,B,Y),j.add(Me)}),M=_.pop(),U!==null&&U.renderEnd(),j},this.compileAsync=function(w,B,Z=null){let j=this.compile(w,B,Z);return new Promise(Y=>{function Me(){if(j.forEach(function(Ce){let Te=ze.get(Ce).currentProgram;(Te===void 0||Te.isReady())&&j.delete(Ce)}),j.size===0){Y(w);return}setTimeout(Me,10)}at.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Bs=null;function ks(w){Bs&&Bs(w)}function Dr(){ni.stop()}function es(){ni.start()}let ni=new su;ni.setAnimationLoop(ks),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(w){Bs=w,oe.setAnimationLoop(w),w===null?ni.stop():ni.start()},oe.addEventListener("sessionstart",Dr),oe.addEventListener("sessionend",es),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(w,B);let Z=oe.enabled===!0&&oe.isPresenting===!0,j=P!==null&&(k===null||Z)&&P.begin(E,k);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(B),B=oe.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,B,k),M=te.get(w,_.length),M.init(B),M.state.textureUnits=We.getTextureUnits(),_.push(M),bt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Nt.setFromArrayCamera(B):Ze.setFromProjectionMatrix(bt,Cn,B.reversedDepth),It=this.localClippingEnabled,ft=ie.init(this.clippingPlanes,It),T=Se.get(w,u.length),T.init(),u.push(T),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ce=E.xr.getDepthSensingMesh();Ce!==null&&ii(Ce,B,-1/0,E.sortObjects)}ii(w,B,0,E.sortObjects),T.finish(),U!==null&&U.updateLights(M.state.lightsArray),E.sortObjects===!0&&T.sort(fe,Be),Xt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Xt&&Re.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),ft===!0&&ie.beginShadows();let Y=M.state.shadowsArray;if(xe.render(Y,w,B),ft===!0&&ie.endShadows(),(j&&P.hasRenderPass())===!1){let Ce=T.opaque,ve=T.transmissive;if(M.setupLights(),B.isArrayCamera){let Te=B.cameras;if(ve.length>0)for(let Ne=0,ke=Te.length;Ne<ke;Ne++){let Qe=Te[Ne];ts(Ce,ve,w,Qe)}Xt&&Re.render(w);for(let Ne=0,ke=Te.length;Ne<ke;Ne++){let Qe=Te[Ne];Nr(T,w,Qe,Qe.viewport)}}else ve.length>0&&ts(Ce,ve,w,B),Xt&&Re.render(w),Nr(T,w,B)}k!==null&&F===0&&(We.updateMultisampleRenderTarget(k),We.updateRenderTargetMipmap(k)),j&&P.end(E),w.isScene===!0&&w.onAfterRender(E,w,B),ue.resetDefaultState(),W=-1,J=null,_.pop(),_.length>0?(M=_[_.length-1],We.setTextureUnits(M.state.textureUnits),ft===!0&&ie.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,u.pop(),u.length>0?T=u[u.length-1]:T=null,U!==null&&U.renderEnd()};function ii(w,B,Z,j){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let Ce=B.isArrayCamera?Nt:Ze;if(!w.frustumCulled||w.intersectsFrustum(Ce)){j&&Ft.setFromMatrixPosition(w.matrixWorld).applyMatrix4(bt);let ve=ae.update(w),Te=w.material;Te.visible&&T.push(w,ve,Te,Z,Ft.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let Ce=B.isArrayCamera?Nt:Ze;if(!w.frustumCulled||w.intersectsFrustum(Ce)){let ve=ae.update(w),Te=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ft.copy(w.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ft.copy(ve.boundingSphere.center)),Ft.applyMatrix4(w.matrixWorld).applyMatrix4(bt)),Array.isArray(Te)){let Ne=ve.groups;for(let ke=0,Qe=Ne.length;ke<Qe;ke++){let Ie=Ne[ke],$e=Te[Ie.materialIndex];$e&&$e.visible&&T.push(w,ve,$e,Z,Ft.z,Ie,B)}}else Te.visible&&T.push(w,ve,Te,Z,Ft.z,null,B)}}}let Me=w.children;for(let Ce=0,ve=Me.length;Ce<ve;Ce++)ii(Me[Ce],B,Z,j)}function Nr(w,B,Z,j){let{opaque:Y,transmissive:Me,transparent:Ce}=w;M.setupLightsView(Z),ft===!0&&ie.setGlobalState(E.clippingPlanes,Z),j&&be.viewport(K.copy(j)),Y.length>0&&Ni(Y,B,Z),Me.length>0&&Ni(Me,B,Z),Ce.length>0&&Ni(Ce,B,Z),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function ts(w,B,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[j.id]===void 0){let Ie=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[j.id]=new Lt(1,1,{generateMipmaps:!0,type:Ie?Wt:kt,minFilter:sn,samples:Math.max(4,_t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let Me=M.state.transmissionRenderTarget[j.id],Ce=j.viewport||K;Me.setSize(Ce.z*E.transmissionResolutionScale,Ce.w*E.transmissionResolutionScale);let ve=E.getRenderTarget(),Te=E.getActiveCubeFace(),Ne=E.getActiveMipmapLevel();E.setRenderTarget(Me),E.getClearColor(G),ne=E.getClearAlpha(),ne<1&&E.setClearColor(16777215,.5),E.clear(),Xt&&Re.render(Z);let ke=E.toneMapping;E.toneMapping=$n;let Qe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),M.setupLightsView(j),ft===!0&&ie.setGlobalState(E.clippingPlanes,j),Ni(w,Z,j),We.updateMultisampleRenderTarget(Me),We.updateRenderTargetMipmap(Me),at.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let $e=0,Mt=B.length;$e<Mt;$e++){let vt=B[$e],{object:ut,geometry:Vt,material:Pe,group:O}=vt;if(Pe.side===yt&&ut.layers.test(j.layers)){let ee=Pe.side;Pe.side=fn,Pe.needsUpdate=!0,ns(ut,Z,j,Vt,Pe,O),Pe.side=ee,Pe.needsUpdate=!0,Ie=!0}}Ie===!0&&(We.updateMultisampleRenderTarget(Me),We.updateRenderTargetMipmap(Me))}E.setRenderTarget(ve,Te,Ne),E.setClearColor(G,ne),Qe!==void 0&&(j.viewport=Qe),E.toneMapping=ke}function Ni(w,B,Z){let j=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,Me=w.length;Y<Me;Y++){let Ce=w[Y],{object:ve,geometry:Te,group:Ne}=Ce,ke=Ce.material;ke.allowOverride===!0&&j!==null&&(ke=j),ve.layers.test(Z.layers)&&ns(ve,B,Z,Te,ke,Ne)}}function ns(w,B,Z,j,Y,Me){U!==null&&Y.isNodeMaterial&&U.setObject(w,Y),w.onBeforeRender(E,B,Z,j,Y,Me),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(E,B,Z,j,w,Me),Y.transparent===!0&&Y.side===yt&&Y.forceSinglePass===!1?(Y.side=fn,Y.needsUpdate=!0,E.renderBufferDirect(Z,B,j,Y,w,Me),Y.side=Ai,Y.needsUpdate=!0,E.renderBufferDirect(Z,B,j,Y,w,Me),Y.side=yt):E.renderBufferDirect(Z,B,j,Y,w,Me),w.onAfterRender(E,B,Z,j,Y,Me)}function Fr(w){let B=0;for(let Z of w)Z.texture!==null&&B++;return B}function xi(w,B,Z){B.isScene!==!0&&(B=$t);let j=ze.get(w),Y=M.state.lights,Me=M.state.shadowsArray,Ce=Y.state.version,ve=$.getParameters(w,Y.state,Me,B,Z,M.state.lightProbeGridArray),Te=$.getProgramCacheKey(ve),Ne=j.programs;j.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,j.fog=B.fog;let ke=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;j.envMap=C.get(w.envMap||j.environment,ke),j.envMapRotation=j.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Ne===void 0&&(w.addEventListener("dispose",Je),Ne=new Map,j.programs=Ne,j.programVariants=new Map);let Qe=Ne.get(Te);if(Qe!==void 0){if(j.currentProgram===Qe&&j.lightsStateVersion===Ce)return Ur(w,ve),Qe}else ve.uniforms=$.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,Z,ve),w.onBeforeCompile(ve,E),Qe=$.acquireProgram(ve,Te),Ne.set(Te,Qe),j.uniforms=ve.uniforms;let Ie=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=ie.uniform),Ur(w,ve),j.needsLights=yl(w),j.lightsStateVersion=Ce,j.needsLights&&(Ie.ambientLightColor.value=Y.state.ambient,Ie.sunLights.value=Y.state.sun,Ie.sunLightShadows.value=Y.state.sunShadow,Ie.directionalLights.value=Y.state.directional,Ie.directionalLightShadows.value=Y.state.directionalShadow,Ie.spotLights.value=Y.state.spot,Ie.spotLightShadows.value=Y.state.spotShadow,Ie.rectAreaLights.value=Y.state.rectArea,Ie.ltc_1.value=Y.state.rectAreaLTC1,Ie.ltc_2.value=Y.state.rectAreaLTC2,Ie.pointLights.value=Y.state.point,Ie.pointLightShadows.value=Y.state.pointShadow,Ie.hemisphereLights.value=Y.state.hemi,Ie.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ie.sunShadowCascade.value=Y.state.sunShadowCascade,Ie.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ie.spotLightMatrix.value=Y.state.spotLightMatrix,Ie.spotLightMap.value=Y.state.spotLightMap,Ie.pointShadowMatrix.value=Y.state.pointShadowMatrix),j.numLightProbeGrids=Fr(M.state.lightProbeGridArray),j.currentProgram=Qe,j.uniformsList=null,Qe}function zs(w,B,Z,j,Y){let Me=ze.get(w),Ce=Me.currentProgram.id+","+j+","+Y,ve=Me.programVariants.get(Ce);return ve===void 0?(ve=xi(w,B,Z),Me.programVariants.set(Ce,ve)):(Me.currentProgram=ve,Me.uniformsList=null,Me.outputColorSpace=j,Me.toneMapping=Y),ve}function Hs(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Rs.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Ur(w,B){let Z=ze.get(w);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function si(w,B,Z,j,Y){B.isScene!==!0&&(B=$t),We.resetTextureUnits();let Me=B.fog,Ce=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?B.environment:null,ve=k===null?E.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:it.workingColorSpace,Te=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Ne=C.get(j.envMap||Ce,Te),ke=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Qe=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ie=!!Z.morphAttributes.position,$e=!!Z.morphAttributes.normal,Mt=!!Z.morphAttributes.color,vt=$n;j.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(vt=E.toneMapping);let ut=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Vt=ut!==void 0?ut.length:0,Pe=ze.get(j),O=M.state.lights;if(ft===!0&&(It===!0||w!==J)){let et=w===J&&j.id===W;ie.setState(j,w,et)}let ee=!1,de=!1;j.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==O.state.version||Y.isBatchedMesh&&Pe.batching===!1||!Y.isBatchedMesh&&Pe.batching===!0||Y.isBatchedMesh&&Pe.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Pe.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Pe.instancing===!1||!Y.isInstancedMesh&&Pe.instancing===!0||Y.isSkinnedMesh&&Pe.skinning===!1||!Y.isSkinnedMesh&&Pe.skinning===!0||Y.isInstancedMesh&&Pe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Pe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Pe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Pe.instancingMorph===!1&&Y.morphTexture!==null||Pe.envMap!==Ne||j.fog===!0&&Pe.fog!==Me||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ie.numPlanes||Pe.numIntersection!==ie.numIntersection)||Pe.vertexAlphas!==ke||Pe.vertexTangents!==Qe||Pe.morphTargets!==Ie||Pe.morphNormals!==$e||Pe.morphColors!==Mt||Pe.morphTargetsCount!==Vt||Pe.numLightProbeGrids!==Fr(M.state.lightProbeGridArray)?ee=!0:(Pe.outputColorSpace!==ve||Pe.toneMapping!==vt)&&(de=!0):(ee=!0,Pe.__version=j.version);let ce=Pe.currentProgram;(ee===!0||de===!0)&&(ce=de===!0?zs(j,B,Y,ve,vt):xi(j,B,Y),U&&j.isNodeMaterial&&U.onUpdateProgram(j,ce,Pe));let Ee=!1,le=!1,Oe=!1,Fe=ce.getUniforms(),je=Pe.uniforms;if(be.useProgram(ce.program)&&(Ee=!0,le=!0,Oe=!0),j.id!==W&&(W=j.id,le=!0),Ee||J!==w){be.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Fe.setValue(H,"projectionMatrix",w.projectionMatrix),Fe.setValue(H,"viewMatrix",w.matrixWorldInverse);let At=Fe.map.cameraPosition;At!==void 0&&At.setValue(H,mn.setFromMatrixPosition(w.matrixWorld)),_t.logarithmicDepthBuffer&&Fe.setValue(H,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Fe.setValue(H,"isOrthographic",w.isOrthographicCamera===!0),J!==w&&(J=w,le=!0,Oe=!0)}if(Pe.needsLights&&(O.state.sunShadowMap.length>0&&Fe.setValue(H,"sunShadowMap",O.state.sunShadowMap,We),O.state.directionalShadowMap.length>0&&Fe.setValue(H,"directionalShadowMap",O.state.directionalShadowMap,We),O.state.spotShadowMap.length>0&&Fe.setValue(H,"spotShadowMap",O.state.spotShadowMap,We),O.state.pointShadowMap.length>0&&Fe.setValue(H,"pointShadowMap",O.state.pointShadowMap,We)),Y.isSkinnedMesh){Fe.setOptional(H,Y,"bindMatrix"),Fe.setOptional(H,Y,"bindMatrixInverse");let et=Y.skeleton;et&&(et.boneTexture===null&&et.computeBoneTexture(),Fe.setValue(H,"boneTexture",et.boneTexture,We))}Y.isBatchedMesh&&(Fe.setOptional(H,Y,"batchingTexture"),Fe.setValue(H,"batchingTexture",Y._matricesTexture,We),Fe.setOptional(H,Y,"batchingIdTexture"),Fe.setValue(H,"batchingIdTexture",Y._indirectTexture,We),Fe.setOptional(H,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Fe.setValue(H,"batchingColorTexture",Y._colorsTexture,We));let St=Z.morphAttributes;if((St.position!==void 0||St.normal!==void 0||St.color!==void 0)&&N.update(Y,Z,ce),(le||Pe.receiveShadow!==Y.receiveShadow)&&(Pe.receiveShadow=Y.receiveShadow,Fe.setValue(H,"receiveShadow",Y.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&B.environment!==null&&(je.envMapIntensity.value=B.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=Dg()),le){if(Fe.setValue(H,"toneMappingExposure",E.toneMappingExposure),Pe.needsLights&&Vn(je,Oe),Me&&j.fog===!0&&pe.refreshFogUniforms(je,Me),pe.refreshMaterialUniforms(je,j,he,we,M.state.transmissionRenderTarget[w.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let et=y,At=0;for(let cn of M.state.lightProbeGridArray)cn.texture!==null&&(et.textures[At]=cn.texture,et.min[At]=cn.boundingBox.min,et.max[At]=cn.boundingBox.max,et.resolution[At]=cn.resolution,et.intensity[At]=cn.intensity,At++);for(let cn in et)et[cn].length=At;je.probesSH.value=et.textures,je.probesMin.value=et.min,je.probesMax.value=et.max,je.probesResolution.value=et.resolution,je.probesIntensity.value=et.intensity}Rs.upload(H,Hs(Pe),je,We)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Rs.upload(H,Hs(Pe),je,We),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Fe.setValue(H,"center",Y.center),Fe.setValue(H,"modelViewMatrix",Y.modelViewMatrix),Fe.setValue(H,"normalMatrix",Y.normalMatrix),Fe.setValue(H,"modelMatrix",Y.matrixWorld),j.uniformsGroups!==void 0){let et=j.uniformsGroups;for(let At=0,cn=et.length;At<cn;At++){let Fi=et[At];_e.update(Fi,ce),_e.bind(Fi,ce)}}return ce}function Vn(w,B){w.ambientLightColor.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function yl(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(w,B,Z){let j=ze.get(w);j.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ze.get(w.texture).__webglTexture=B,ze.get(w.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Z,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let Z=ze.get(w);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,Z=0){k=w,V=B,F=Z;let j=null,Y=!1,Me=!1;if(w){let ve=ze.get(w);if(ve.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(H.FRAMEBUFFER,ve.__webglFramebuffer),K.copy(w.viewport),se.copy(w.scissor),De=w.scissorTest,be.viewport(K),be.scissor(se),be.setScissorTest(De),W=-1;return}else if(ve.__webglFramebuffer===void 0)We.setupRenderTarget(w);else if(ve.__hasExternalTextures)We.rebindTextures(w,ze.get(w.texture).__webglTexture,ze.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ke=w.depthTexture;if(ve.__boundDepthTexture!==ke){if(ke!==null&&ze.has(ke)&&(w.width!==ke.image.width||w.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(w)}}let Te=w.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(Me=!0);let Ne=ze.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ne[B])?j=Ne[B][Z]:j=Ne[B],Y=!0):w.samples>0&&We.useMultisampledRTT(w)===!1?j=ze.get(w).__webglMultisampledFramebuffer:Array.isArray(Ne)?j=Ne[Z]:j=Ne,K.copy(w.viewport),se.copy(w.scissor),De=w.scissorTest}else K.copy(ye).multiplyScalar(he).round(),se.copy(nt).multiplyScalar(he).round(),De=xt;if(Z!==0&&(j=L),be.bindFramebuffer(H.FRAMEBUFFER,j)&&be.drawBuffers(w,j),be.viewport(K),be.scissor(se),be.setScissorTest(De),Y){let ve=ze.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,ve.__webglTexture,Z)}else if(Me){let ve=B;for(let Te=0;Te<w.textures.length;Te++){let Ne=ze.get(w.textures[Te]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Te,Ne.__webglTexture,Z,ve)}}else if(w!==null&&Z!==0){let ve=ze.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ve.__webglTexture,Z)}W=-1};function vn(w){let B=ze.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=_t.textureFormatReadable(w.format),B.__typeReadable=_t.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,Z,j,Y,Me,Ce,ve=0){if(!(w&&w.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=ze.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(Te=Te[Ce]),Array.isArray(Te)&&(Te=Te[0]),Te){let Ne=be.getBoundFramebuffer(H.READ_FRAMEBUFFER);be.bindFramebuffer(H.READ_FRAMEBUFFER,Te);try{let ke=w.textures[ve],Qe=ke.format,Ie=ke.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ve);let $e=vn(ke);if($e.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-j&&Z>=0&&Z<=w.height-Y&&H.readPixels(B,Z,j,Y,me.convert(Qe),me.convert(Ie),Me)}finally{be.bindFramebuffer(H.READ_FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(w,B,Z,j,Y,Me,Ce,ve=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=ze.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(Te=Te[Ce]),Array.isArray(Te)&&(Te=Te[0]),Te)if(B>=0&&B<=w.width-j&&Z>=0&&Z<=w.height-Y){let Ne=be.getBoundFramebuffer(H.READ_FRAMEBUFFER);be.bindFramebuffer(H.READ_FRAMEBUFFER,Te);let ke=w.textures[ve],Qe=ke.format,Ie=ke.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ve);let $e=vn(ke);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Mt),H.bufferData(H.PIXEL_PACK_BUFFER,Me.byteLength,H.STREAM_READ),H.readPixels(B,Z,j,Y,me.convert(Qe),me.convert(Ie),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(H.READ_FRAMEBUFFER,Ne);let vt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Ih(H,vt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Mt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Me),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Mt),H.deleteSync(vt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,Z=0){let j=Math.pow(2,-Z),Y=Math.floor(w.image.width*j),Me=Math.floor(w.image.height*j),Ce=B!==null?B.x:0,ve=B!==null?B.y:0;We.setTexture2D(w,0),be.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,Z,0,0,Ce,ve,Y,Me),be.unbindTexture()},this.copyTextureToTexture=function(w,B,Z=null,j=null,Y=0,Me=0){let Ce,ve,Te,Ne,ke,Qe,Ie,$e,Mt,vt=w.isCompressedTexture?w.mipmaps[Me]:w.image;if(Z!==null)Ce=Z.max.x-Z.min.x,ve=Z.max.y-Z.min.y,Te=Z.isBox3?Z.max.z-Z.min.z:1,Ne=Z.min.x,ke=Z.min.y,Qe=Z.isBox3?Z.min.z:0;else{let Fe=Math.pow(2,-Y);Ce=Math.floor(w.width*Fe),ve=Math.floor(w.height*Fe),w.isDataArrayTexture?Te=vt.depth:w.isData3DTexture?Te=Math.floor(vt.depth*Fe):Te=1,Ne=0,ke=0,Qe=0}j!==null?(Ie=j.x,$e=j.y,Mt=j.z):(Ie=0,$e=0,Mt=0);let ut=me.convert(B.format),Vt=me.convert(B.type),Pe;B.isData3DTexture?(We.setTexture3D(B,0),Pe=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(We.setTexture2DArray(B,0),Pe=H.TEXTURE_2D_ARRAY):(We.setTexture2D(B,0),Pe=H.TEXTURE_2D),be.activeTexture(H.TEXTURE0),be.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),be.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),be.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let O=be.getParameter(H.UNPACK_ROW_LENGTH),ee=be.getParameter(H.UNPACK_IMAGE_HEIGHT),de=be.getParameter(H.UNPACK_SKIP_PIXELS),ce=be.getParameter(H.UNPACK_SKIP_ROWS),Ee=be.getParameter(H.UNPACK_SKIP_IMAGES);be.pixelStorei(H.UNPACK_ROW_LENGTH,vt.width),be.pixelStorei(H.UNPACK_IMAGE_HEIGHT,vt.height),be.pixelStorei(H.UNPACK_SKIP_PIXELS,Ne),be.pixelStorei(H.UNPACK_SKIP_ROWS,ke),be.pixelStorei(H.UNPACK_SKIP_IMAGES,Qe);let le=w.isDataArrayTexture||w.isData3DTexture,Oe=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let Fe=ze.get(w),je=ze.get(B),St=ze.get(Fe.__renderTarget),et=ze.get(je.__renderTarget);be.bindFramebuffer(H.READ_FRAMEBUFFER,St.__webglFramebuffer),be.bindFramebuffer(H.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let At=0;At<Te;At++)le&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ze.get(w).__webglTexture,Y,Qe+At),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ze.get(B).__webglTexture,Me,Mt+At)),H.blitFramebuffer(Ne,ke,Ne+Ce,ke+ve,Ie,$e,Ie+Ce,$e+ve,H.DEPTH_BUFFER_BIT,H.NEAREST);be.bindFramebuffer(H.READ_FRAMEBUFFER,null),be.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||ze.has(w)){let Fe=ze.get(w),je=ze.get(B);be.bindFramebuffer(H.READ_FRAMEBUFFER,z),be.bindFramebuffer(H.DRAW_FRAMEBUFFER,I);for(let St=0;St<Te;St++)le?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Fe.__webglTexture,Y,Qe+St):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Fe.__webglTexture,Y),Oe?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,je.__webglTexture,Me,Mt+St):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,je.__webglTexture,Me),Y!==0?H.blitFramebuffer(Ne,ke,Ne+Ce,ke+ve,Ie,$e,Ie+Ce,$e+ve,H.COLOR_BUFFER_BIT,H.NEAREST):Oe?H.copyTexSubImage3D(Pe,Me,Ie,$e,Mt+St,Ne,ke,Ce,ve):H.copyTexSubImage2D(Pe,Me,Ie,$e,Ne,ke,Ce,ve);be.bindFramebuffer(H.READ_FRAMEBUFFER,null),be.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Oe?w.isDataTexture||w.isData3DTexture?H.texSubImage3D(Pe,Me,Ie,$e,Mt,Ce,ve,Te,ut,Vt,vt.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(Pe,Me,Ie,$e,Mt,vt.width,vt.height,Te,ut,vt.data):H.texSubImage3D(Pe,Me,Ie,$e,Mt,Ce,ve,Te,ut,Vt,vt):w.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Me,Ie,$e,Ce,ve,ut,Vt,vt.data):w.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Me,Ie,$e,vt.width,vt.height,ut,vt.data):H.texSubImage2D(H.TEXTURE_2D,Me,Ie,$e,Ce,ve,ut,Vt,vt);be.pixelStorei(H.UNPACK_ROW_LENGTH,O),be.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ee),be.pixelStorei(H.UNPACK_SKIP_PIXELS,de),be.pixelStorei(H.UNPACK_SKIP_ROWS,ce),be.pixelStorei(H.UNPACK_SKIP_IMAGES,Ee),Me===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(Pe),be.unbindTexture()},this.initRenderTarget=function(w){ze.get(w).__webglFramebuffer===void 0&&We.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?We.setTextureCube(w,0):w.isData3DTexture?We.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?We.setTexture2DArray(w,0):We.setTexture2D(w,0),be.unbindTexture()},this.resetState=function(){V=0,F=0,k=null,be.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var Lo=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?c(e):c(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function c(p){for(var b=new Uint8Array(p.length),A=0;A<p.length;++A){var y=p.charCodeAt(A);b[A]=y>96?y-97:y>64?y-39:y+4}for(var T=0,A=0;A<p.length;++A)b[T++]=b[A]<60?n[b[A]]:(b[A]-60)*64+b[++A];return b.buffer.slice(0,T)}function o(p,b,A,y,T,M,u){var _=p.exports.sbrk,P=y+3&-4,E=_(P*T),D=_(M.length),U=new Uint8Array(p.exports.memory.buffer);U.set(M,D);var L=b(E,y,T,D,M.length);if(L==0&&u&&u(E,P,T),A.set(U.subarray(E,E+y*T)),_(E-_(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],f=0;function g(p){var b={object:new Worker(p),pending:0,requests:{}};return b.object.onmessage=function(A){var y=A.data;b.pending-=y.count,b.requests[y.id][y.action](y.value),delete b.requests[y.id]},b}function x(p){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+o.toString()+m.toString(),A=new Blob([b],{type:"text/javascript"}),y=URL.createObjectURL(A),T=d.length;T<p;++T)d[T]=g(y);for(var T=p;T<d.length;++T)d[T].object.postMessage({});d.length=p,URL.revokeObjectURL(y)}function R(p,b,A,y,T){for(var M=d[0],u=1;u<d.length;++u)d[u].pending<M.pending&&(M=d[u]);return new Promise(function(_,P){var E=new Uint8Array(A),D=++f;M.pending+=p,M.requests[D]={resolve:_,reject:P},M.object.postMessage({id:D,count:p,size:b,source:E,mode:y,filter:T},[E.buffer])})}function m(p){var b=p.data;self.ready.then(function(A){if(!b.id)return self.close();try{var y=new Uint8Array(b.count*b.size);o(A,A.exports[b.mode],y,b.count,b.size,b.source,A.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:y},[y.buffer])}catch(T){self.postMessage({id:b.id,count:b.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(p){x(p)},decodeVertexBuffer:function(p,b,A,y,T){o(r,r.exports.meshopt_decodeVertexBuffer,p,b,A,y,r.exports[l[T]])},decodeIndexBuffer:function(p,b,A,y){o(r,r.exports.meshopt_decodeIndexBuffer,p,b,A,y)},decodeIndexSequence:function(p,b,A,y){o(r,r.exports.meshopt_decodeIndexSequence,p,b,A,y)},decodeGltfBuffer:function(p,b,A,y,T,M){o(r,r.exports[h[T]],p,b,A,y,r.exports[l[M]])},decodeGltfBufferAsync:function(p,b,A,y,T){return d.length>0?R(p,b,A,h[y],l[T]):a.then(function(){var M=new Uint8Array(p*b);return o(r,r.exports[h[y]],M,p,b,A,r.exports[l[T]]),M})}}})();async function mu(i){let[e]=await Promise.all([new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),Lo.ready]),t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s=([a,c])=>new Uint8Array(e,4+t+a,c),r=(a,c)=>{let o=a.length/2,l=new Int16Array(o),h=o/c;for(let d=0;d<o;d++)l[d]=a[d]|a[d+o]<<8;for(let d=0;d<c;d++)for(let f=1;f<h;f++)l[d*h+f]+=l[d*h+f-1];return l};return n.Q=r(s(n.q),n.names.length*4),n.M=r(s(n.m),3),n.mesh=a=>{let c=n.parts.find(T=>T.name===a),o=new Uint8Array(c.verts*24),l=new Uint8Array(c.idx*4);Lo.decodeVertexBuffer(o,c.verts,24,s(c.v)),Lo.decodeIndexBuffer(l,c.idx,4,s(c.i));let h=new Et,d=c.verts,f=new Int16Array(d*3),g=new Int8Array(d*4),x=new Uint16Array(d*2),R=new Uint8Array(d*4),m=new Uint8Array(d*4),p=new Int16Array(o.buffer),b=new Uint16Array(o.buffer),A=new Int8Array(o.buffer);for(let T=0;T<d;T++){let M=T*12,u=T*24;for(let _=0;_<3;_++)f[T*3+_]=p[M+_],g[T*4+_]=A[u+8+_];x[T*2]=b[M+6],x[T*2+1]=b[M+7];for(let _=0;_<4;_++)R[T*4+_]=o[u+16+_],m[T*4+_]=o[u+20+_]}let y=(T,M,u,_)=>h.setAttribute(T,new Xe(M,u,_));return y("aPos",f,3,!0),y("aNrm",g,4,!0),y("aUv",x,2,!0),y("aJ",R,4,!1),y("aW",m,4,!0),h.setIndex(new Xe(new Uint32Array(l.buffer),1)),h},n}var U_=new dn,Ng=new Pn,Yi=new X,Fg=new X(1,1,1),Ci=new ht,Do=class{constructor(e){this.M=e;let t=this.n=e.names.length;this.id=Object.fromEntries(e.names.map((n,s)=>[n,s])),this.clip=Object.fromEntries(e.clips.map(([n,s,r,a])=>[n,{d:s,f:r,o:a}])),this.q=Array.from({length:t},()=>new dn),this.g=Array.from({length:t},()=>new ht),this.pos=new X,this.inv=e.names.map((n,s)=>new ht().fromArray(e.ibm,s*16)),this.data=new Float32Array(t*12),this.tex=new In(this.data,3,t,En,Yt),this.act=[],this.world=new ht,this.look={x:0,y:0},this.jaw=0,this.tail={x:0,y:0},this.fold=0}play(e,t=.5,n={}){let s=this.act[this.act.length-1];if(s&&s.name===e&&!n.again)return Object.assign(s,n.rate?{rate:n.rate}:{}),s;let r={name:e,t:n.at||0,w:this.act.length?0:1,fade:t,rate:n.rate||1,once:!!n.once};return this.act.push(r),this.act.length>5&&this.act.splice(1,1),r}get now(){return this.act[this.act.length-1]}update(e){let{M:t,n}=this,s=this.act;if(!s.length)return;let r=1;for(let l=s.length-1;l>=0;l--){let h=s[l],d=this.clip[h.name];h.t+=e*h.rate,h.once?h.t=Math.min(h.t,d.d):h.t=(h.t%d.d+d.d)%d.d,l===s.length-1&&(h.w=Math.min(1,h.w+e/Math.max(h.fade,.001)));let f=h.w*h.w*(3-2*h.w);h.k=l?r*f:r,r-=h.k}for(;s.length>1&&s[1].w>=1;)s.shift();s.length>1&&s[s.length-1].w>=1&&s.splice(0,s.length-1);let a=t.total,c=t.Q,o=this.q;for(let l of o)l.set(0,0,0,0);this.pos.set(0,0,0);for(let l of s){if(l.k<1e-4)continue;let h=this.clip[l.name],d=Math.min(l.t*t.fps,h.f-1.001),f=h.o+Math.floor(d),g=d-Math.floor(d),x=l.k/32767;for(let m=0;m<n;m++){let p=m*4*a,b=c[p+f]+(c[p+f+1]-c[p+f])*g,A=c[p+a+f]+(c[p+a+f+1]-c[p+a+f])*g,y=c[p+2*a+f]+(c[p+2*a+f+1]-c[p+2*a+f])*g,T=c[p+3*a+f]+(c[p+3*a+f+1]-c[p+3*a+f])*g,M=o[m],u=M.x*b+M.y*A+M.z*y+M.w*T<0?-x:x;M.x+=b*u,M.y+=A*u,M.z+=y*u,M.w+=T*u}let R=l.k*8/32767;this.pos.x+=(t.M[f]+(t.M[f+1]-t.M[f])*g)*R,this.pos.y+=(t.M[a+f]+(t.M[a+f+1]-t.M[a+f])*g)*R,this.pos.z+=(t.M[2*a+f]+(t.M[2*a+f+1]-t.M[2*a+f])*g)*R}for(let l of o)l.normalize();for(let l=0;l<n;l++){let h=t.parent[l],d=t.rest[l];l?Yi.set(d[0],d[1],d[2]):Yi.copy(this.pos),Ci.compose(Yi,o[l],Fg),h<0?this.g[l].copy(Ci):this.g[l].multiplyMatrices(this.g[h],Ci),this.extra(l)}for(let l=0;l<n;l++){let h=Ci.multiplyMatrices(this.g[l],this.inv[l]).elements,d=l*12;for(let f=0;f<3;f++)this.data[d+f*4]=h[f],this.data[d+f*4+1]=h[4+f],this.data[d+f*4+2]=h[8+f],this.data[d+f*4+3]=h[12+f]}this.tex.needsUpdate=!0}turn(e,t,n,s){let r=this.g[e].elements,a=r[12],c=r[13],o=r[14];r[12]=r[13]=r[14]=0,Ci.makeRotationFromEuler(Ng.set(t,n,s,"YXZ")),this.g[e].premultiply(Ci),r[12]=a,r[13]=c,r[14]=o}extra(e){let t=this.M.names[e];if(t.startsWith("neck")||t==="head"){let n=t==="head"?.28:.15;this.turn(e,this.look.y*n,this.look.x*n,0)}else if(t==="jaw"&&this.jaw>0){let n=this.g[this.id.head].elements;Yi.set(n[0],n[1],n[2]).normalize();let s=this.g[e].elements,r=s[12],a=s[13],c=s[14];s[12]=s[13]=s[14]=0,Ci.makeRotationAxis(Yi,this.jaw*.62),this.g[e].premultiply(Ci),s[12]=r,s[13]=a,s[14]=c}else t.startsWith("tail")&&this.turn(e,this.tail.y*.1,this.tail.x*.1,0)}skin(e,t){let n=this.id[e];return t.applyMatrix4(this.inv[n]).applyMatrix4(this.g[n]).applyMatrix4(this.world)}joint(e,t,n){return t.setFromMatrixPosition(this.g[this.id[e]]),n&&(Yi.copy(n).transformDirection(this.g[this.id[e]]),t.addScaledVector(Yi,n.length())),t.applyMatrix4(this.world)}};var rt=`
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler3D;
uniform float uT, uFlow, uFire, uHeat; uniform vec3 uCam, uSunD, uSunC, uUp, uDn, uFogC, uFireP, uFireD, uGate; uniform vec4 uFogK; uniform vec2 uRes;
#define PI 3.14159265
#define sat(x) clamp(x, 0.0, 1.0)
const vec3 EMBER = vec3(1.0, 0.36, 0.085);
float h11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float h21(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 h22(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
vec3 h33(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float a = 0.5, r = 0.0; for (int i = 0; i < 5; i++) { r += a * vn(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.1; a *= 0.5; } return r; }
vec3 lin(vec3 c) { return c * c * (c * 0.305306 + 0.682171) + c * 0.0125; }
vec3 envc(vec3 d) { float s = max(dot(d, uSunD), 0.0); return mix(uDn, uUp, smoothstep(-0.35, 0.45, d.y)) + uSunC * (0.05 * pow(s, 4.0) + 0.25 * pow(s, 40.0)); }
vec3 haze(vec3 c, vec3 P) { vec3 v = P - uCam; float t = length(v); float f = 1.0 - exp(-pow(t * uFogK.x, 1.5)); float s = max(dot(v / t, uSunD), 0.0); return mix(c, uFogC + uSunC * uFogK.y * pow(s, 6.0), f); }
vec3 fireLight(vec3 P, vec3 N, vec3 alb) { vec3 r = vec3(0.0); for (int i = 0; i < 3; i++) { vec3 l = uFireP + uFireD * (0.8 + float(i) * 2.6) - P; float d = dot(l, l); r += alb * sat(dot(N, l / sqrt(d)) * 0.7 + 0.3) / (d + 1.2); } return r * EMBER * uFire * 9.0; }
`,Jt="in vec3 position; out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.999999, 1.0); }",Hn=`in vec2 vUv; uniform mat4 uIVP, uVP; layout(location = 0) out vec4 o;
vec3 ray() { vec4 b = uIVP * vec4(vUv * 2.0 - 1.0, 1.0, 1.0); return normalize(b.xyz / b.w - uCam); }
float depthOf(vec3 P) { vec4 c = uVP * vec4(P, 1.0); return clamp(c.z / c.w * 0.5 + 0.5, 0.0, 0.9999999); }
`,Gn=`uniform sampler2D uShT; uniform mat4 uShM; uniform float uShOn;
float shadowAt(vec3 P, vec3 N, float r) {
  vec4 q = uShM * vec4(P + N * 0.03, 1.0); vec3 c = q.xyz * 0.5 + 0.5; if (uShOn < 0.5 || any(greaterThan(abs(c - 0.5), vec3(0.497)))) return 1.0;
  float a = ign(gl_FragCoord.xy) * 6.283, s = 0.0; mat2 m = mat2(cos(a), sin(a), -sin(a), cos(a));
  for (int i = 0; i < 8; i++) { float f = (float(i) + 0.5) / 8.0; vec2 d = m * vec2(cos(float(i) * 2.4), sin(float(i) * 2.4)) * sqrt(f) * r; s += step(c.z - 0.0016 - r * 0.3, texture(uShT, c.xy + d).r); } return s / 8.0; }
`;var Ug=`${rt}
uniform mat4 projectionMatrix, viewMatrix, uWorld, uShM; uniform sampler2D uBones; uniform float uShadow, uMirror, uMirX;
in vec3 aPos; in vec4 aNrm, aJ, aW; in vec2 aUv; out vec3 vP, vN, vB; out vec2 vU;
void main() {
  vec3 p = aPos * 4.2; vec4 q = vec4(p, 1.0); vec3 P = vec3(0.0), N = vec3(0.0);
  for (int i = 0; i < 4; i++) { float w = aW[i]; if (w <= 0.0) continue; int j = int(aJ[i] + 0.5); vec4 a = texelFetch(uBones, ivec2(0, j), 0), b = texelFetch(uBones, ivec2(1, j), 0), c = texelFetch(uBones, ivec2(2, j), 0); P += w * vec3(dot(a, q), dot(b, q), dot(c, q)); N += w * vec3(dot(a.xyz, aNrm.xyz), dot(b.xyz, aNrm.xyz), dot(c.xyz, aNrm.xyz)); }
  vP = (uWorld * vec4(P, 1.0)).xyz; vN = mat3(uWorld) * N; vB = p; vU = aUv; vec3 e = vP; if (uMirror > -900.0) e.y = 2.0 * uMirror - e.y; if (uMirX > -900.0) e.x = 2.0 * uMirX - e.x;
  gl_Position = uShadow > 0.5 ? uShM * vec4(vP, 1.0) : projectionMatrix * viewMatrix * vec4(e, 1.0);
}`,Og=`${rt}${Gn}
in vec3 vP, vN, vB; in vec2 vU; uniform sampler2D uCol, uNrm; uniform float uShadow, uSide, uMirror, uMirX, uBirth; layout(location = 0) out vec4 o;
vec2 cell(vec3 p) { vec3 i = floor(p), f = p - i; float a = 9.0, b = 9.0; for (int k = 0; k < 27; k++) { vec3 g = vec3(k % 3, (k / 3) % 3, k / 9) - 1.0; vec3 r = g + h33(i + g) * 0.9 - f; float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return sqrt(vec2(a, b)); }
void main() {
  if (uSide * (vP.z - uGate.z) < 0.0 && uSide != 0.0) discard; if ((uMirror > -900.0 && vP.y < uMirror) || (uMirX > -900.0 && vP.x > uMirX)) discard;
  vec4 tc = texture(uCol, vU);
  #ifdef WING
  if (tc.a < 0.42) discard;
  #endif
  if (uShadow > 0.5) { o = vec4(1.0); return; }
  vec4 tn = texture(uNrm, vU); vec3 V = normalize(uCam - vP), N = normalize(vN); if (!gl_FrontFacing) N = -N;
  vec3 dx = dFdx(vP), dy = dFdy(vP); vec2 ux = dFdx(vU), uy = dFdy(vU); vec3 a = cross(dy, N), b = cross(N, dx), T = a * ux.x + b * uy.x, B = a * ux.y + b * uy.y; float im = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-20)); vec2 nm = (tn.xy * 2.0 - 1.0);
  N = normalize(N + (T * nm.x - B * nm.y) * im * 1.15);
  vec3 alb = lin(tc.rgb); float lum = dot(alb, vec3(0.3, 0.5, 0.2)), em = tn.z * tn.z, rough, thick = 1.0, ao = 1.0; vec3 F0, glow = vec3(0.0);
  float pulse = 0.72 + 0.28 * sin(uT * 2.1 - vB.z * 1.3);
  #ifdef WING
  alb = mix(vec3(lum), alb, 0.35) * vec3(1.05, 0.86, 0.78) * 1.35; rough = 0.52; F0 = vec3(0.04); thick = sat(1.0 - lum * 5.0); em = smoothstep(0.16, 0.95, tn.z); em *= em;
  glow = mix(vec3(1.0, 0.18, 0.02), vec3(1.0, 0.52, 0.16), em) * em * (0.9 + 2.6 * uHeat + 1.2 * uBirth) * pulse * 1.55;
  #else
  float bel = smoothstep(0.10, 0.34, lum); alb = mix(vec3(lum), alb, 0.5) * vec3(1.10, 0.96, 0.90) * 1.25 + 0.004; rough = clamp(mix(0.30, 0.62, tn.w), 0.24, 0.7); F0 = vec3(0.055); ao = mix(0.45, 1.0, smoothstep(0.02, 0.16, lum));
  vec3 q = vB * vec3(30.0, 24.0, 24.0); vec2 c = cell(q); float crack = mix(smoothstep(0.13, 0.0, c.y - c.x), 0.13, smoothstep(0.35, 1.1, length(fwidth(q)))); float chest = exp(-dot((vB - vec3(0.0, 1.42, 0.62)) * vec3(1.6, 1.0, 1.0), (vB - vec3(0.0, 1.42, 0.62)) * vec3(1.6, 1.0, 1.0)) * 7.0), neck = smoothstep(0.35, 0.05, length(vB.xy - vec2(0.0, 1.95))) * smoothstep(0.55, 1.0, vB.z) * smoothstep(1.9, 1.5, vB.z);
  float hz = sat(chest * 1.1 + neck * smoothstep(0.35, 1.0, uHeat + 0.25 * sin(vB.z * 6.0 - uT * 9.0) * uHeat)); float ht = max(uHeat, uBirth); glow = mix(vec3(1.0, 0.14, 0.01), vec3(1.0, 0.55, 0.18), crack) * (crack * (0.22 + 5.5 * ht) + 0.42 * ht * hz) * hz;
  glow += EMBER * crack * uBirth * uBirth * 0.8; float eye = smoothstep(0.35, 0.8, tn.z); glow += mix(vec3(1.0, 0.30, 0.03), vec3(1.0, 0.72, 0.32), eye) * eye * 5.0;
  #endif
  vec3 dn = fwidth(N); rough = sqrt(sqrt(min(pow(rough, 4.0) + min(dot(dn, dn) * 0.25, 0.25), 1.0)));
  vec3 L = uSunD, H = normalize(L + V); float nl = dot(N, L), nv = max(dot(N, V), 0.03), sh = shadowAt(vP, normalize(vN) * sign(dot(normalize(vN), L)), 0.0035), a2 = rough * rough; a2 *= a2; float nh = max(dot(N, H), 0.0), D = a2 / (PI * pow(nh * nh * (a2 - 1.0) + 1.0, 2.0)); vec3 F = F0 + (1.0 - F0) * pow(1.0 - max(dot(H, V), 0.0), 5.0);
  vec3 col = uSunC * sh * max(nl, 0.0) * (alb / PI * 1.7 + F * min(D, 12.0) * 0.27 / max(max(nl, 0.0) + nv, 0.15));
  #ifdef WING
  float back = max(-nl, 0.0), fw = pow(max(dot(-V, L), 0.0), 3.0); col += uSunC * mix(vec3(0.60, 0.105, 0.022), vec3(0.95, 0.30, 0.07), 1.0 - thick) * (back * 0.42 + 0.35 * fw) * mix(1.0, 0.24, thick * thick) * mix(0.5, 1.0, sh) * (0.35 + 9.0 * lum);
  col += envc(-N) * alb * 0.6;
  #endif
  vec3 R = reflect(-V, N); float fr = pow(1.0 - nv, 5.0); col += (alb * envc(N) * 1.1 + envc(R) * (F0 + (1.0 - rough) * fr * 0.75) * 0.9) * ao;
  col += fireLight(vP, N, alb + 0.05) * ao; col += glow; col = haze(col, vP); if (!(col.r + col.g + col.b < 900.0)) col = vec3(0.0); o = vec4(col, 1.0);
}`;function No(i,e,t,n){let s=new Lt(n,n,{generateMipmaps:!0,minFilter:sn,magFilter:gt,wrapS:Dt,wrapT:Dt,anisotropy:8,depthBuffer:!1}),r=new st({glslVersion:ct,vertexShader:Jt,depthTest:!1,depthWrite:!1,uniforms:{a:{value:e},n:{value:t}},fragmentShader:"precision highp float; precision highp sampler2D; in vec2 vUv; uniform sampler2D a; uniform float n; out vec4 o; float g(float k) { return textureLod(a, vec2(vUv.x, (k + vUv.y) / n), 0.0).r; } void main() { o = vec4(g(0.0), g(1.0), g(2.0), n > 3.5 ? g(3.0) : 1.0); }"}),a=new Et;a.setAttribute("position",new Xe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let c=new yn,o=new Ye(a,r);return o.frustumCulled=!1,c.add(o),i.setRenderTarget(s),i.render(c,new Sn),i.setRenderTarget(null),e.dispose(),s.texture}function gu(i,e,t,n,s){let r={...t,uBones:{value:e.tex},uWorld:{value:e.world},uBirth:{value:0}},a=(o,l,h,d)=>{let f=new st({glslVersion:ct,vertexShader:Ug,fragmentShader:Og,side:yt,defines:d,uniforms:{...r,uCol:{value:l},uNrm:{value:h}}}),g=new Ye(o,f);return g.frustumCulled=!1,g},c=new Pt;return c.add(a(i.mesh("body"+s),n.body,n.bodyN,{}),a(i.mesh("wing0"),n.wing,n.wingN,{WING:1})),c.birth=r.uBirth,c}var Is=(i=0,e=0,t=0)=>new X(i,e,t),Ot=(i=1,e)=>e===void 0?Math.random()*i:i+Math.random()*(e-i),Fo=class{constructor(e,t,n){this.n=t,this.i=0,this.acc=0,this.p=Array.from({length:t},()=>({p:Is(),v:Is(),a:9,l:1,s:0,r:0,k:1})),this.A=new Float32Array(t*4),this.B=new Float32Array(t*4),this.C=new Float32Array(t*4);let s=new gn;s.setAttribute("position",new Xe(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),s.setIndex([0,1,2,0,2,3]),this.at=[["iA",this.A],["iB",this.B],["iC",this.C]].map(([o,l])=>{let h=new jt(l,4);return h.setUsage(Qn),s.setAttribute(o,h),h}),this.g=s,s.instanceCount=0;let r=new st({glslVersion:ct,uniforms:e,transparent:!0,depthWrite:!1,blending:di,blendSrc:zn,blendDst:Xi,vertexShader:`${rt}
uniform mat4 projectionMatrix, viewMatrix; uniform float uMirror, uMirX, uSide; in vec3 position; in vec4 iA, iB, iC; out vec2 vQ; out vec3 vI; out float vZ;
void main() { vec4 c = viewMatrix * vec4(uMirX > -900.0 ? 2.0 * uMirX - iA.x : iA.x, uMirror > -900.0 ? 2.0 * uMirror - iA.y : iA.y, iA.z, 1.0); vec3 v = mat3(viewMatrix) * (iB.xyz * vec3(uMirX > -900.0 ? -1.0 : 1.0, 1.0, 1.0)); if (uMirror > -900.0) v = mat3(viewMatrix) * (iB.xyz * vec3(1, -1, 1)); vec2 d = v.xy; float l = length(d); d = l > 1e-3 ? d / l : vec2(0, 1); float st = 1.0 + min(l * 0.045, 1.1); vec2 q = position.xy; vQ = q; vI = vec3(iB.w, iC.x, iC.y); c.xy += (d * q.y * st + vec2(d.y, -d.x) * q.x) * iA.w; vZ = (iA.z - uGate.z) * uSide; gl_Position = projectionMatrix * c; }`,fragmentShader:`${rt}
in vec2 vQ; in vec3 vI; in float vZ; uniform float uSide; layout(location = 0) out vec4 o;
void main() { if (uSide != 0.0 && vZ < 0.0) discard; float a = vI.x, s = vI.y; float r = length(vQ); if (r > 1.0) discard; vec2 q = vQ * 1.25 + s * 37.0; q.y -= uT * 0.7; float n = fbm(q * 1.6 + fbm(q * 2.3) * 1.3), n2 = vn(q * 7.0 + 3.0); float d = (1.0 - r * r) * 1.35 - a * 1.0 - (1.0 - n) * 1.25 - n2 * 0.22 + 0.30; d = sat(d * 1.7); if (d <= 0.0) discard;
  float T = sat(1.05 - a * 1.35) * (0.30 + 0.85 * d); vec3 c = vec3(1.0, 0.20 + 0.52 * T * T, 0.030 + 0.30 * T * T * T) * (0.16 + 3.4 * T * T * T); float smoke = smoothstep(0.55, 1.0, a); c = mix(c, vec3(0.012, 0.010, 0.010) + uSunC * 0.010, smoke); float al = d * mix(0.24, 0.10, smoke) * smoothstep(1.0, 0.75, a) * vI.z; o = vec4(c * al, al * mix(0.30, 0.9, smoke)); }`});this.o=new Ye(s,r),this.o.frustumCulled=!1,this.o.renderOrder=8;let a=this.S={n,i:0,P:new Float32Array(n*3),V:new Float32Array(n*3),D:new Float32Array(n*4),life:new Float32Array(n).fill(-1)},c=new gn;c.setAttribute("position",new Xe(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),c.setIndex([0,1,2,0,2,3]),a.at=[["iP",a.P,3],["iV",a.V,3],["iD",a.D,4]].map(([o,l,h])=>{let d=new jt(l,h);return d.setUsage(Qn),c.setAttribute(o,d),d}),c.instanceCount=n,this.so=new Ye(c,new st({glslVersion:ct,uniforms:e,transparent:!0,depthWrite:!1,blending:di,blendSrc:zn,blendDst:zn,vertexShader:`${rt}
uniform mat4 projectionMatrix, viewMatrix; uniform float uMirror, uMirX, uSide; in vec3 position, iP, iV; in vec4 iD; out vec2 vQ; out vec4 vC; void main() { vec3 p = iP; vec3 v = iV; if (uMirror > -900.0) { p.y = 2.0 * uMirror - p.y; v.y = -v.y; } if (uMirX > -900.0) { p.x = 2.0 * uMirX - p.x; v.x = -v.x; } vec4 c = viewMatrix * vec4(p, 1.0); vec2 d = (mat3(viewMatrix) * v).xy; float l = length(d); d = l > 1e-3 ? d / l : vec2(0, 1); float w = clamp(iD.y, -c.z * 0.0011, -c.z * 0.0034); float k = iD.y / w; vQ = position.xy; vC = vec4(iD.x, iD.z, k * k, iD.w); c.xy += (d * position.y * (1.0 + min(l * 0.03 / w, 7.0)) + vec2(d.y, -d.x) * position.x) * w; gl_Position = iD.x <= 0.0 || (uSide != 0.0 && (iP.z - uGate.z) * uSide < 0.0) ? vec4(2, 2, 2, 1) : projectionMatrix * c; }`,fragmentShader:`${rt}
in vec2 vQ; in vec4 vC; layout(location = 0) out vec4 o; void main() { float r = dot(vQ, vQ); if (r > 1.0) discard; float a = vC.x; vec3 c = mix(vec3(1.0, 0.16, 0.02), vec3(1.0, 0.62, 0.25), a); o = vec4(c * (1.0 - r) * vC.z * a * 9.0 * (0.6 + 0.4 * sin(uT * 23.0 + vC.y * 60.0)) * vC.w, 0.0); }`})),this.so.frustumCulled=!1,this.so.renderOrder=9}spark(e,t,n,s,r=1){let a=this.S,c=a.i;a.i=(c+1)%a.n,a.P.set([e.x,e.y,e.z],c*3),a.V.set([t.x,t.y,t.z],c*3),a.life[c]=n,a.D.set([1,s,Math.random(),r],c*4),a.L=a.L||new Float32Array(a.n),a.L[c]=n}burst(e,t,n,s=.03,r=2){for(let a=0;a<t;a++){let c=Is(Ot(-1,1),Ot(-.6,1.3),Ot(-1,1)).normalize().multiplyScalar(n*Ot(.15,1));this.spark(e,c,r*Ot(.4,1.2),s*Ot(.5,1.6))}}clear(){this.p.forEach(e=>{e.a=9,e.l=1}),this.g.instanceCount=0,this.S.life.fill(-1),this.S.D.fill(0),this.S.at.forEach(e=>{e.needsUpdate=!0})}update(e,t,n,s,r,a,c=0){for(this.acc+=t*e*this.n*1.15;this.acc>=1;){this.acc-=1;let d=this.p[this.i];this.i=(this.i+1)%this.n;let f=Ot();d.p.copy(n).addScaledVector(s,Ot(.35)),d.v.copy(s).multiplyScalar(Ot(17,25)*(1+.5*c)).add(Is(Ot(-1,1),Ot(-1,1),Ot(-1,1)).multiplyScalar(1.9)),d.a=0,d.l=Ot(.55,.95)*(1+.25*c),d.s=f,d.r=Ot(.12,.2),d.k=.6+.4*t,Math.random()<.35&&this.spark(d.p,Is().copy(d.v).multiplyScalar(Ot(.5,1.1)).add(Is(Ot(-3,3),Ot(-2,4),Ot(-3,3))),Ot(.6,1.8),Ot(.012,.035))}let o=0;for(let d of this.p){if(d.a>=d.l)continue;d.a+=e;let f=d.a/d.l;d.v.multiplyScalar(Math.exp(-e*2.3)),d.v.y+=e*5.5*f,d.p.addScaledVector(d.v,e).addScaledVector(r,e*f);let g=d.r+1.75*Math.pow(f,.95);this.A.set([d.p.x,d.p.y,d.p.z,g],o*4),this.B.set([d.v.x,d.v.y,d.v.z,Math.min(f,1)],o*4),this.C.set([d.s,d.k,0,0],o*4),o++}this.g.instanceCount=o,o&&this.at.forEach(d=>{d.clearUpdateRanges(),d.addUpdateRange(0,o*4),d.needsUpdate=!0});let l=this.S,h=l.L;if(h){for(let d=0;d<l.n;d++){if(l.life[d]<=0){l.D[d*4]=0;continue}l.life[d]-=e;let f=d*3,g=Math.exp(-e*1.1);l.V[f]=l.V[f]*g+r.x*e*.8+Math.sin(a*3+d)*e*1.6,l.V[f+1]=l.V[f+1]*g+e*(.7+Math.cos(a*2.3+d*1.7)*1.5),l.V[f+2]=l.V[f+2]*g+Math.sin(a*2.7+d*2.1)*e*1.6,l.P[f]+=l.V[f]*e,l.P[f+1]+=l.V[f+1]*e,l.P[f+2]+=(l.V[f+2]+r.z*.55)*e,l.D[d*4]=Math.max(0,Math.min(1,l.life[d]/h[d]*1.4))}l.at.forEach(d=>{d.needsUpdate=!0})}}};var vu=(i,e,t,n=14)=>{let s=[];for(let[r,a,c]of[[i/2-t,e/2-t,0],[-i/2+t,e/2-t,1],[-i/2+t,-e/2+t,2],[i/2-t,-e/2+t,3]])for(let o=0;o<=n;o++){let l=(c+o/n)*Math.PI/2;s.push([r+Math.cos(l)*t,a+Math.sin(l)*t])}return s};function Bg(i,e,t,n,s){let r=[],a=[],c=[],o=[],l=(b,A,y,T,M)=>{let u=vu(i-b*2,e-b*2,Math.max(n-b,.01)),_=r.length/3,P=u.length;return u.forEach(([E,D],U)=>{let L=(Math.floor(U/15)+U%15/14)*Math.PI/2;r.push(E,D,A),a.push(Math.cos(L)*y,Math.sin(L)*y,T),c.push(M)}),[_,P]},h=([b,A],[y])=>{for(let T=0;T<A;T++){let M=(T+1)%A;o.push(b+T,b+M,y+T,y+T,b+M,y+M)}},d=t*.22,f=[l(d,-t/2,.5,-.86,0),l(d*.3,-t/2+d*.3,.8,-.6,0),l(0,-t/2+d,1,0,0),l(0,t/2-d,1,0,0),l(d*.3,t/2-d*.3,.8,.6,0),l(d,t/2,.45,.9,0)];for(let b=0;b<f.length-1;b++)h(f[b],f[b+1]);h(l(d,t/2,0,1,1),l(s,t/2,0,1,1)),h(l(s,t/2,-.7,.7,2),l(s+.02*i,t/2-t*.1,-.7,.7,2)),h(l(s,t/2-t*.1,-1,0,1),l(s,-t/2,-1,0,1)),h(l(s,-t/2,0,-1,1),l(d,-t/2,0,-1,1));for(let[b,A]of[[e*.2,e*.1],[e*.05,e*.055]]){let y=r.length/3,T=i/2+t*.1,M=t*.16;for(let[u,_,P]of[[0,-1,-1],[0,1,-1],[0,1,1],[0,-1,1]])r.push(T,b+_*A/2,P*M),a.push(1,_*.3,P*.3),c.push(0),r.push(i/2-.01,b+_*A/2*1.02,P*M*1.1),a.push(.4,_,P),c.push(0);o.push(y,y+2,y+4,y,y+4,y+6);for(let u=0;u<4;u++){let _=y+u*2,P=y+(u+1)%4*2;o.push(_,_+1,P,P,_+1,P+1)}}let g=new Et;g.setAttribute("position",new Xe(new Float32Array(r),3)),g.setAttribute("normal",new Xe(new Float32Array(a),3)),g.setAttribute("kind",new Xe(new Float32Array(c),1)),g.setIndex(o);let x=vu(i-s*2,e-s*2,Math.max(n-s,.01)),R=[0,0,0],m=[];x.forEach(([b,A])=>R.push(b,A,0));for(let b=0;b<x.length;b++)m.push(0,b+1,(b+1)%x.length+1);let p=new Et;return p.setAttribute("position",new Xe(new Float32Array(R),3)),p.setIndex(m),{g,s:p}}var xu="uniform mat4 projectionMatrix, viewMatrix, modelMatrix; in vec3 position, normal; in float kind; out vec3 vP, vN, vL; out float vK; void main() { vL = position; vP = (modelMatrix * vec4(position, 1.0)).xyz; vN = mat3(modelMatrix) * normal; vK = kind; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",kg=`${rt} in vec3 vP, vN, vL; in float vK; uniform vec3 uTint; uniform float uGlow; layout(location = 0) out vec4 o;
void main() { vec3 N = normalize(vN), V = normalize(uCam - vP); if (dot(N, V) < 0.0) N = -N; float gl = step(0.5, vK) * step(vK, 1.5), r = mix(0.30, 0.05, gl); vec3 alb = mix(vec3(0.075, 0.078, 0.085), vec3(0.004), gl), F0 = mix(vec3(0.42, 0.43, 0.46), vec3(0.045), gl); float nv = max(dot(N, V), 0.02), fr = pow(1.0 - nv, 5.0); vec3 R = reflect(-V, N), H = normalize(V + uSunD); float a = r * r, nh = max(dot(N, H), 0.0), D = a * a / (PI * pow(nh * nh * (a * a - 1.0) + 1.0, 2.0)), nl = max(dot(N, uSunD), 0.0);
  float br = 0.93 + 0.07 * vn(vec2(vL.y * 40.0, vL.x + vL.z * 9.0)); vec3 c = alb * (envc(N) + uSunC * nl * 0.4) + envc(R) * (F0 + (1.0 - F0) * fr) * mix(br, 1.0, gl) * 1.35 + uSunC * nl * min(D, 20.0) * F0 * 0.22; c += uTint * uGlow * (vK > 1.5 ? 1.6 : 0.10 * (1.0 - gl) + 0.02); c += fireLight(vP, N, F0 * 0.6); o = vec4(haze(c, vP), 1.0); }`,zg=`${rt} in vec3 vP, vN, vL; uniform sampler2D uApp, uNext; uniform vec2 uSz; uniform vec3 uTint; uniform float uOpen, uLit, uHas; layout(location = 0) out vec4 o;
void main() { vec2 p = vL.xy / uSz + 0.5; vec3 V = normalize(uCam - vP), N = normalize(vN); float asp = uSz.x / uSz.y; vec2 q = (p - 0.5) * vec2(asp, 1.0) / max(asp, 1.0); float rd = length(q);
  float n = fbm(p * vec2(asp, 1.0) * 5.0 + vec2(0.0, -uT * 0.35)), e = uOpen * 1.32 - rd - (n - 0.5) * 0.42 - 0.12; float in1 = smoothstep(0.0, 0.05, e), rim = exp(-abs(e - 0.012) * 38.0) * step(0.002, uOpen) * step(uOpen, 0.995); vec2 bend = normalize(q + 1e-4) * exp(-max(e, 0.0) * 16.0) * 0.045 * step(uOpen, 0.995);
  vec2 rip = bend * 0.5; vec3 app = lin(texture(uApp, vec2(p.x, 1.0 - p.y) + rip).rgb) * uLit; float fr = 0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.0), 5.0); app += envc(reflect(-V, N)) * fr * 0.55; app = haze(app, vP);
  vec3 nx = uHas > 0.5 ? texture(uNext, gl_FragCoord.xy / uRes + bend).rgb : vec3(0.0); vec3 c = mix(app, nx, in1) + uTint * rim * 5.0; o = vec4(c, 1.0); }`;function bu(i,e){let t=Math.min(e.w,e.h)*.11,n=Math.min(e.w,e.h)*.04,{g:s,s:r}=Bg(e.w,e.h,t,Math.min(e.w,e.h)*.145,n),a=new X(...e.tint),c=new Pt,o={...i,uTint:{value:a},uGlow:{value:1}},l={...i,uApp:{value:e.app},uNext:{value:null},uSz:{value:new He(e.w-n*2,e.h-n*2)},uTint:{value:a},uOpen:{value:0},uLit:{value:1.5},uHas:{value:0}},h=new Ye(s,new st({glslVersion:ct,vertexShader:xu,fragmentShader:kg,uniforms:o,side:yt})),d=new Ye(r,new st({glslVersion:ct,vertexShader:xu.replace("in vec3 position, normal; in float kind;","in vec3 position; const vec3 normal = vec3(0, 0, 1); const float kind = 1.0;"),fragmentShader:zg,uniforms:l,side:yt}));return h.frustumCulled=d.frustumCulled=!1,c.add(h,d),c.visible=!1,{root:c,body:h,glass:d,bu:o,su:l,w:e.w,h:e.h,z:t/2}}var Ls=(i,e,t={})=>new st({glslVersion:ct,vertexShader:Jt,fragmentShader:e,uniforms:i,depthTest:!1,depthWrite:!1,...t}),Ds=`in vec2 vUv; layout(location = 0) out vec4 o;
`,_u=i=>Ls(i,`precision highp float; precision highp sampler2D; ${Ds} uniform sampler2D uDep; uniform vec2 uNF; void main() { float z = texelFetch(uDep, ivec2(gl_FragCoord.xy), 0).r * 2.0 - 1.0; o = vec4(2.0 * uNF.x * uNF.y / (uNF.y + uNF.x - z * (uNF.y - uNF.x)), 0.0, 0.0, 1.0); }`),yu=i=>Ls(i,`precision highp float; precision highp sampler2D; ${Ds} uniform sampler2D uMain, uVol, uDepL; uniform vec2 uVolS; uniform float uHasV;
vec3 ok(vec3 c) { return any(isnan(c)) || any(isinf(c)) ? vec3(0.0) : clamp(c, 0.0, 200.0); }
void main() {
  vec3 m = ok(texelFetch(uMain, ivec2(gl_FragCoord.xy), 0).rgb); if (uHasV < 0.5) { o = vec4(m, 1.0); return; } float d = texelFetch(uDepL, ivec2(gl_FragCoord.xy), 0).r;
  vec2 p = vUv * uVolS - 0.5, b = floor(p); vec4 s = vec4(0.0); float w = 0.0; vec2 f = p - b;
  for (int j = -1; j <= 2; j++) for (int i = -1; i <= 2; i++) { vec2 q = (b + vec2(i, j) + 0.5) / uVolS; float e = texture(uDepL, q).r; vec2 k = vec2(i, j) - f; float g = exp(-dot(k, k) * 0.75) / (0.0004 + abs(min(e, 3000.0) - min(d, 3000.0)) / min(d, 3000.0)); s += texture(uVol, q) * g; w += g; }
  s /= w; o = vec4(ok(m * s.a + s.rgb), 1.0); }`),Mu=i=>Ls(i,`precision highp float; ${Ds} uniform sampler2D uSrc; void main() { o = vec4(texture(uSrc, vUv).rgb, 1.0); }`),Su=i=>Ls(i,`precision highp float; ${Ds} uniform sampler2D uSrc; uniform vec2 uPx; uniform float uFirst;
vec3 t(float x, float y) { vec3 c = min(texture(uSrc, vUv + vec2(x, y) * uPx).rgb, vec3(60.0)); return uFirst > 0.5 ? c / (1.0 + max(c.r, max(c.g, c.b)) * 0.10) : c; }
void main() { vec3 a = t(-2., 2.) + t(2., 2.) + t(-2., -2.) + t(2., -2.), b = t(0., 2.) + t(-2., 0.) + t(2., 0.) + t(0., -2.), c = t(-1., 1.) + t(1., 1.) + t(-1., -1.) + t(1., -1.); o = vec4(a * 0.03125 + b * 0.0625 + c * 0.125 + t(0., 0.) * 0.125, 1.0); }`),wu=i=>Ls(i,`precision highp float; ${Ds} uniform sampler2D uSrc; uniform vec2 uPx; uniform float uAmt; vec3 t(float x, float y) { return texture(uSrc, vUv + vec2(x, y) * uPx).rgb; }
void main() { vec3 c = t(0., 0.) * 4.0 + (t(-1., 0.) + t(1., 0.) + t(0., 1.) + t(0., -1.)) * 2.0 + t(-1., -1.) + t(1., -1.) + t(-1., 1.) + t(1., 1.); o = vec4(c / 16.0 * uAmt, 1.0); }`,{transparent:!0,blending:di,blendSrc:zn,blendDst:zn}),Eu=i=>Ls(i,`${rt}${Ds} uniform sampler2D uSrc, uBloom; uniform float uFadeIn, uAsp, uExpo, uBloomK, uRush, uLow, uWipe, uFx; uniform vec2 uCap, uRushC; uniform vec3 uGrade;
vec3 hill(vec3 c) { c = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777) * c; vec3 a = c * (c + 0.0245786) - 0.000090537, b = c * (0.983729 * c + 0.4329510) + 0.238081; return clamp(mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602) * (a / b), 0.0, 1.0); }
vec3 enc(vec3 x) { return mix(x * 12.92, 1.055 * pow(max(x, 1e-5), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, x)); }
float L(vec2 q) { return dot(texture(uSrc, q).rgb, vec3(0.3, 0.6, 0.1)); }
vec3 aa(vec2 uv) { vec2 px = 1.0 / uRes; vec3 m = texture(uSrc, uv).rgb; if (uFx < 0.5) return m; float n = L(uv + vec2(0, px.y)), s = L(uv - vec2(0, px.y)), e = L(uv + vec2(px.x, 0)), w = L(uv - vec2(px.x, 0)), c = dot(m, vec3(0.3, 0.6, 0.1)); float hi = max(max(n, s), max(e, max(w, c))), lo = min(min(n, s), min(e, min(w, c))); if (hi - lo < max(0.03, hi * 0.14)) return m; vec2 d = vec2(n - s, w - e); d = vec2(-(n - s), e - w) * 1.0; d = vec2(s - n, e - w); d = normalize(vec2(d.x, d.y) + 1e-6) * px; return 0.25 * (texture(uSrc, uv + d * 0.6).rgb + texture(uSrc, uv - d * 0.6).rgb + texture(uSrc, uv + d * 1.4).rgb + texture(uSrc, uv - d * 1.4).rgb) * 0.7 + m * 0.3; }
void main() {
  vec2 uv = vUv, c = uv - 0.5; float ca = 0.0008 + dot(c, c) * 0.0032; vec3 s;
  if (uRush > 0.01) { vec2 r = uv - uRushC; vec3 w = vec3(0.0); s = vec3(0.0); for (int i = 0; i < 11; i++) { float k = (float(i) + ign(gl_FragCoord.xy)) / 11.0; vec3 g = vec3(1.2 - k, 1.0 - abs(k - 0.5), 0.2 + k); s += texture(uSrc, uv - r * k * 0.16 * uRush).rgb * g; w += g; } s /= w; }
  else { s = aa(uv); s.r = mix(s.r, texture(uSrc, uv + c * ca).r, 0.8); s.b = mix(s.b, texture(uSrc, uv - c * ca).b, 0.8); }
  vec3 b = texture(uBloom, uv).rgb; s = mix(s, b, uBloomK) + b * uBloomK * 0.5;
  if (uWipe > 0.001) { vec2 q = vec2(c.x * uAsp, c.y) * 1.4; float a = fbm(q * 2.2 + vec2(0.0, -uT * 1.7) + fbm(q * 3.1 - uT * 0.6) * 1.2), k = uWipe * 1.75 - length(q) * 0.42 - (1.0 - a) * 0.95; float in_ = smoothstep(0.0, 0.16, k); float h = sat(k * 1.3); s = mix(s, vec3(1.0, 0.20 + 0.50 * h * h, 0.03 + 0.30 * h * h * h) * (0.6 + 6.5 * h * h * a), in_); }
  s *= uGrade; s *= 1.0 - 0.36 * smoothstep(0.30, 1.05, length(c * vec2(min(uAsp, 2.1) / 1.6, 1.0)) * 1.5);
  s *= 1.0 - uLow * smoothstep(0.46, 0.02, vUv.y); { float ye = smoothstep(0.50, 0.04, abs(vUv.y - 0.5)); s *= 1.0 - ye * (uCap.x * smoothstep(0.54, 0.16, vUv.x) + uCap.y * smoothstep(0.46, 0.84, vUv.x)); }
  s = enc(hill(s * uExpo)); s = mix(vec3(dot(s, vec3(0.2126, 0.7152, 0.0722))), s, 1.07); float g = h21(gl_FragCoord.xy + fract(uT * 7.13) * 311.0) + h21(gl_FragCoord.yx + fract(uT * 5.71) * 177.0) - 1.0; s += g * 0.018 * (1.0 - 0.6 * s); s *= uFadeIn; o = vec4(s, 1.0);
}`);var ul=2400,Tu=ul/20.48,Au=-222,dl=`uniform float uDay;
float stars(vec3 d, float k, float cut) { vec3 a = abs(d); vec2 q; float f; if (a.y > a.x && a.y > a.z) { q = d.xz / a.y; f = 1.0; } else if (a.x > a.z) { q = d.zy / a.x; f = 2.0; } else { q = d.xy / a.z; f = 3.0; } q = q * k + f * 71.0; vec2 c = floor(q); float h = h21(c + 0.5); if (h < cut) return 0.0; vec2 o = h22(c + 9.7) - 0.5; float r = length(fract(q) - 0.5 - o * 0.7); return (pow(h21(c + 3.3), 6.0) * 2.4 + 0.16) * smoothstep(0.12, 0.0, r) * (0.75 + 0.25 * sin(uT * (1.0 + 3.0 * h21(c + 5.0)) + h * 90.0)); }
vec3 skyP(vec3 d, float q) {
  float y = max(d.y, 0.0), s = max(dot(d, uSunD), 0.0), az = dot(normalize(d.xz + 1e-5), normalize(uSunD.xz)) * 0.5 + 0.5; float a4 = az * az * az, D = uDay;
  vec3 hz = mix(mix(vec3(0.020, 0.030, 0.062), vec3(0.62, 0.185, 0.050), a4 * a4), mix(vec3(0.17, 0.155, 0.25), vec3(1.25, 0.56, 0.20), a4), D);
  vec3 md = mix(mix(vec3(0.010, 0.019, 0.048), vec3(0.060, 0.050, 0.085), a4), mix(vec3(0.080, 0.115, 0.245), vec3(0.42, 0.255, 0.235), a4), D), up = mix(vec3(0.0022, 0.0052, 0.0165), vec3(0.026, 0.060, 0.170), D);
  float w = mix(0.085, 0.16, D); vec3 c = mix(hz, md, 1.0 - exp(-y / w)); c = mix(c, up, smoothstep(0.02, 0.62, y));
  c += vec3(1.0, 0.44, 0.13) * D * (0.35 * pow(s, 8.0) + 0.9 * pow(s, 90.0));
  if (q > 0.5) { c += vec3(1.0, 0.74, 0.42) * smoothstep(0.25, 0.6, D) * (4.0 * pow(s, 1600.0) + 60.0 * smoothstep(0.99975, 0.99988, s));
    float n = 1.0 - smoothstep(0.05, 0.5, D); if (n > 0.0 && y > 0.0) { float band = exp(-pow(dot(d, normalize(vec3(0.55, 0.45, 0.6))) * 3.0, 2.0)); c += n * smoothstep(0.03, 0.3, y) * (vec3(0.85, 0.92, 1.1) * (stars(d, 95.0, 0.95 - 0.04 * band) + 0.5 * stars(d, 210.0, 0.94 - 0.07 * band)) + vec3(0.020, 0.022, 0.034) * band * fbm(d.xy * 6.0 + d.z * 4.0)); }
    vec2 p = d.xz / (y + 0.09); float f = fbm(p * vec2(0.7, 1.9) + vec2(uT * 0.006, 2.0)); f *= fbm(p * vec2(2.4, 5.2) - 4.0) * 1.75; float k = smoothstep(0.26, 0.62, f) * smoothstep(0.02, 0.15, y); vec3 lit = mix(mix(vec3(0.030, 0.034, 0.062), vec3(0.55, 0.13, 0.045), a4 * a4), mix(vec3(0.30, 0.215, 0.29), vec3(2.0, 0.86, 0.38), pow(s, 2.0)), D); c = mix(c, lit * (0.5 + f), k * 0.72); }
  return c;
}
`,Ru=`uniform highp sampler2D uH; uniform sampler2D uHN; const float TILE = ${ul}.0, KM = ${Tu.toFixed(4)}, BASE = ${Au}.0; uniform vec2 uOff;
vec2 tuv(vec2 p) { return (p - vec2(0.0, uFlow) + uOff) / TILE; } vec2 dec(vec2 e) { e = e * 2.0 - 1.0; return sign(e) * e * e * 3.0; }
uniform float uPath; float hgt(vec2 p) { vec2 a = textureLod(uH, tuv(p), 0.0).rg; float h = (a.x + a.y) * KM + BASE, k = smoothstep(uPath, uPath + 120.0, uFlow - p.y) * smoothstep(230.0, 80.0, abs(p.x)); return mix(h, min(h, -62.0 + (h + 222.0) * 0.10), k); }
`,Gg=`${rt}${Ru} uniform mat4 projectionMatrix, viewMatrix; in vec3 position; in vec4 iC; out vec3 vP; void main() { vec2 s = vec2(iC.x); vec2 c = vec2(uCam.x + uOff.x, uCam.z - uFlow + uOff.y), o = floor(c / (s * 2.0)) * s * 2.0 - c + uCam.xz; vec2 p = position.xz * iC.x + o; vP = vec3(p.x, hgt(p) - position.y * iC.x * 3.0, p.y); float nr = length(p - vec2(0.0, uFlow)); vP.y -= 9.0 * smoothstep(34.0, 20.0, nr); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,Vg=`${rt}${Ru}${dl} in vec3 vP; layout(location = 0) out vec4 o; uniform sampler3D uNoise;
void main() {
  float t = length(vP - uCam); vec2 uv = tuv(vP.xz); vec4 m = texture(uHN, uv); vec2 g = dec(m.xy); float hk = (vP.y - BASE) / KM; vec3 q = vec3(vP.xz - vec2(0, uFlow) + uOff, vP.y).xzy;
  vec3 w = abs(normalize(vec3(-g.x, 1.0, -g.y))); vec3 d1 = texture(uNoise, q * 0.045).rgr * 0.55 + texture(uNoise, q * 0.19).grg * 0.45 * smoothstep(300.0, 60.0, t) + 0.22 * smoothstep(300.0, 60.0, t) * 0.0; float n1 = d1.x; vec2 fg = vec2(texture(uNoise, q * 0.045 + vec3(0.02, 0, 0)).r - texture(uNoise, q * 0.045 - vec3(0.02, 0, 0)).r, texture(uNoise, q * 0.045 + vec3(0, 0, 0.02)).r - texture(uNoise, q * 0.045 - vec3(0, 0, 0.02)).r);
  if (t < 260.0) fg += 0.9 * smoothstep(260.0, 60.0, t) * vec2(texture(uNoise, q * 0.21 + vec3(0.02, 0, 0)).r - texture(uNoise, q * 0.21 - vec3(0.02, 0, 0)).r, texture(uNoise, q * 0.21 + vec3(0, 0, 0.02)).r - texture(uNoise, q * 0.21 - vec3(0, 0, 0.02)).r);
  vec3 N = normalize(vec3(-g.x - fg.x * 2.2, 1.0, -g.y - fg.y * 2.2)); float strat = texture(uNoise, vec3(q.xz * 0.006, vP.y * 0.030).xzy).g;
  vec3 rock = mix(vec3(0.052, 0.050, 0.054), vec3(0.165, 0.142, 0.125), sat(strat * 1.5 - 0.35)) * (0.55 + 0.9 * n1); float sn = smoothstep(1.35, 1.75, hk + 0.5 * (n1 - 0.5)) * smoothstep(0.50, 0.70, N.y + 0.25 * (n1 - 0.5)); vec3 alb = mix(rock, vec3(0.74, 0.79, 0.87), sn);
  float lo = (m.w * 2.0 - 1.0) * 0.8, sh = smoothstep(0.03, -0.05, lo * mix(1.0, 0.75, uDay)); float nl = max(dot(N, normalize(uSunD + vec3(0, 0.12, 0))), 0.0); vec3 amb = mix(uDn, uUp, N.y * 0.5 + 0.5) * mix(0.35, 1.0, m.z) * 1.35 + uSunC * vec3(0.030, 0.026, 0.028) * uDay * (1.0 - 0.5 * N.y); vec3 c = alb * (uSunC * nl * sh * 0.62 + amb * 1.5); vec3 V = normalize(uCam - vP); c += alb * uSunC * sn * pow(max(dot(-V, uSunD), 0.0), 3.0) * 0.12 * sh;
  c += fireLight(vP, N, alb); vec3 v = -V; float f = 1.0 - exp(-t * 0.00052 - max(-vP.y - 10.0, 0.0) * 0.012); c = mix(c, skyP(normalize(vec3(v.x, 0.035, v.z)), 0.0) * mix(0.75, 0.92, uDay), f); o = vec4(c, 1.0);
}`,Wg=`${rt}${dl}${Hn} void main() { o = vec4(skyP(ray(), 1.0), 1.0); }`,Cu=i=>`${rt}${dl}${Hn} uniform sampler2D uDep; uniform sampler3D uNoise; uniform highp sampler2D uH; uniform vec2 uOff; uniform float uSea;
const float LO = -92.0, HI = -20.0;
float dens(vec3 p, int o) { float y = (p.y - LO) / (HI - LO); if (y < 0.0 || y > 1.0) return 0.0; vec3 q = vec3(p.x, p.y, p.z - uFlow); q.x += uT * 1.2; float big = texture(uNoise, vec3(q.xz * (1.0 / 1200.0), 0.35)).r * 0.65 + texture(uNoise, vec3(q.xz * (1.0 / 480.0), 0.75)).r * 0.35; float top = 0.10 + 1.22 * big; float prof = smoothstep(0.0, 0.10, y) * smoothstep(top + 0.20, top - 0.20, y); vec2 a = texture(uNoise, q * vec3(1.0 / 150.0, 1.0 / 110.0, 1.0 / 150.0)).rg; float b = a.x * 0.55 + a.y * 0.10; b += texture(uNoise, q * (1.0 / 48.0)).g * 0.25; if (o > 1) b += (texture(uNoise, q * (1.0 / 15.0) + vec3(0, uT * 0.008, 0)).g - 0.5) * 0.17; return sat((b - 0.43 - 0.46 * (1.0 - prof) + 0.17 * (1.0 - y)) * 6.5) * step(0.001, prof); }
void main() {
  vec3 rd = ray(), ro = uCam; float z = texture(uDep, vUv).r; vec4 e = uIVP * vec4(vUv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0); float far = z >= 1.0 ? 5000.0 : length(e.xyz / e.w - ro); float a = 0.0, b = far; float t0 = (LO - ro.y) / rd.y, t1 = (HI - ro.y) / rd.y; if (abs(rd.y) < 1e-4) { t0 = -1e6; t1 = 1e6; if (ro.y > HI || ro.y < LO) t1 = -1.0; } a = max(min(t0, t1), 0.0); b = min(max(t0, t1), min(far, 3800.0)); float T = 1.0; vec3 c = vec3(0.0);
  if (b > a) { float mu = dot(rd, uSunD), g = 0.68, ph = mix((1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * mu, 1.5) * 0.16, 0.42, 0.35); float t = a + (a * 0.010 + 0.9) * ign(gl_FragCoord.xy); vec3 L = normalize(uSunD + vec3(0, 0.16, 0));
    for (int i = 0; i < ${i}; i++) { if (t > b || T < 0.015) break; float dt = max(0.9, t * 0.0105); vec3 p = ro + rd * t; float d = dens(p, t < 420.0 ? 2 : 1); if (d > 0.004) { float l = dens(p + L * 7.0, 1) + dens(p + L * 19.0, 1) * 1.6 + dens(p + L * 44.0, 1) * 2.2; float be = exp(-l * 1.25) + 0.20 * exp(-l * 0.30); float hh = sat((p.y - LO) / (HI - LO)); vec3 s = uSunC * be * ph * 0.80 * (1.0 - 0.6 * exp(-d * 6.0)) + uUp * (0.10 + 1.05 * hh * hh) + uDn * 0.10; vec3 fl = uFireP + uFireD * 4.0 - p; s += EMBER * uFire * 30.0 / (dot(fl, fl) + 30.0); float f = 1.0 - exp(-t * 0.00060); s = mix(s, skyP(normalize(vec3(rd.x, 0.035, rd.z)), 0.0) * mix(0.75, 0.92, uDay), f); float al = 1.0 - exp(-d * dt * 0.17); c += T * al * s; T *= 1.0 - al; } t += dt; }
    if (b >= 3700.0 && rd.y < 0.0) { vec3 s = skyP(normalize(vec3(rd.x, 0.02, rd.z)), 0.0) * 0.9; c += T * s; T = 0.0; } }
  o = vec4(c, T * uSea + (1.0 - uSea)); o.rgb *= uSea;
}`;async function Pu(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d",{willReadFrequently:!0});t.drawImage(i,0,0);let n=t.getImageData(0,0,512,512).data,s=new Float32Array(512*512),r=new Uint16Array(512*512*2),a=lr.toHalfFloat;for(let o=0;o<s.length;o++){let l=s[o]=(n[o*4]+n[o*4+1]*256)/65535*4,h=Math.floor(l*64)/64;r[o*2]=a(h),r[o*2+1]=a(l-h)}let c=new In(r,512,512,Dn,Wt);return c.wrapS=c.wrapT=Dt,c.minFilter=c.magFilter=gt,c.needsUpdate=!0,{t:c,H:s}}function Iu(i,e,t,n){let s={...i,uH:{value:e.t},uHN:{value:t},uOff:{value:new He(0,0)},uDay:{value:0},uPath:{value:48}},r=new Pt,a=new Et;a.setAttribute("position",new Xe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let c=new Ye(a,new st({glslVersion:ct,vertexShader:Jt,fragmentShader:Wg,uniforms:s,depthWrite:!1,depthFunc:nn}));c.frustumCulled=!1,c.renderOrder=5,r.add(c);let o=n?144:96,l=o/2,h=p=>{let b=[],A=[],y=(T,M)=>M*(o+3)+T;for(let T=-1;T<=o+1;T++)for(let M=-1;M<=o+1;M++){let u=M<0||T<0||M>o||T>o;b.push(Math.min(o,Math.max(0,M))-l,u?1:0,Math.min(o,Math.max(0,T))-l)}for(let T=0;T<o+2;T++)for(let M=0;M<o+2;M++){if(p&&M>o/4+1&&M<o*3/4-1&&T>o/4+1&&T<o*3/4-1)continue;let u=y(M,T),_=y(M+1,T),P=y(M,T+1),E=y(M+1,T+1);A.push(u,P,_,_,P,E)}return[b,A]},d=new st({glslVersion:ct,vertexShader:Gg,fragmentShader:Vg,uniforms:s,side:yt}),f=6,g=n?2.4:3.6;for(let p=0;p<f;p++){let[b,A]=h(p>0),y=new Et;y.setAttribute("position",new Xe(new Float32Array(b),3)),y.setAttribute("iC",new Xe(new Float32Array(b.length/3*4).fill(g*2**p),4)),y.setIndex(A);let T=new Ye(y,d);T.frustumCulled=!1,T.renderOrder=-2+p*.01,r.add(T)}let x=(p,b,A)=>{let y=ul,T=(p+s.uOff.value.x)/y*512-.5,M=(b-A+s.uOff.value.y)/y*512-.5,u=Math.floor(T),_=Math.floor(M),P=T-u,E=M-_,D=(U,L)=>e.H[(L%512+512)%512*512+(U%512+512)%512];return((D(u,_)*(1-P)+D(u+1,_)*P)*(1-E)+(D(u,_+1)*(1-P)+D(u+1,_+1)*P)*E)*Tu+Au},R=(p,b,A)=>{let y=Math.min(1,Math.max(0,(A-p)/(b-p)));return y*y*(3-2*y)};return{root:r,own:s,at:(p,b,A)=>{let y=x(p,b,A),T=R(s.uPath.value,s.uPath.value+120,A-b)*(1-R(80,230,Math.abs(p)));return y+(Math.min(y,-62+(y+222)*.1)-y)*T},sun:new X(-.6186,.1048,-.7782).normalize()}}var Ji=(i=0,e=0,t=0)=>new X(i,e,t);function qg({renderer:i,fsq:e},t){let n=new Lt(t,t,{depthBuffer:!1,generateMipmaps:!0,minFilter:sn,magFilter:gt,wrapS:Dt,wrapT:Dt,anisotropy:8}),s=new st({glslVersion:ct,depthTest:!1,depthWrite:!1,vertexShader:"in vec3 position; out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; in vec2 vUv; out vec4 o;
vec2 h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
float vn(vec2 p, float k) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0); return mix(mix(h2(mod(i, k)).x, h2(mod(i + vec2(1, 0), k)).x, f.x), mix(h2(mod(i + vec2(0, 1), k)).x, h2(mod(i + vec2(1, 1), k)).x, f.x), f.y); }
float cr(vec2 p, float k) { vec2 i = floor(p), f = p - i; float a = 9.0, b = 9.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y), r = g + h2(mod(i + g, k) + 11.0) - f; float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return sqrt(b) - sqrt(a); }
float H(vec2 u) { vec2 w = vec2(vn(u * 6.0, 6.0), vn(u * 6.0 + 3.0, 6.0)) - 0.5; vec2 q = u + w * 0.10 + (vec2(vn(u * 21.0, 21.0), vn(u * 21.0 + 5.0, 21.0)) - 0.5) * 0.022; float r = 0.0, a = 0.5, k = 4.0, p = 1.0; for (int i = 0; i < 7; i++) { float n = 1.0 - abs(vn(q * k + float(i) * 7.0, k) * 2.0 - 1.0); n *= n; r += n * a * mix(1.0, p, 0.6); p = n; a *= 0.52; k *= 2.0; } float c = smoothstep(0.10, 0.0, cr(q * 5.0, 5.0)) * 0.55 + smoothstep(0.12, 0.0, cr(q * 13.0, 13.0)) * 0.22 * smoothstep(0.35, 0.7, w.x + 0.5); return clamp(r * 0.95 - c * 0.42 + 0.10, 0.0, 1.0); }
void main() { float e = 1.0 / ${t}.0, h = H(vUv), x = H(vUv + vec2(e, 0)) - H(vUv - vec2(e, 0)), y = H(vUv + vec2(0, e)) - H(vUv - vec2(0, e)); float av = 0.0; for (int i = 0; i < 12; i++) { float t = float(i) * 2.399, r = 0.006 + 0.0025 * float(i); av += H(vUv + vec2(cos(t), sin(t)) * r); } av /= 12.0; o = vec4(clamp(vec2(-x, -y) * ${(t/26).toFixed(1)} * 0.5 + 0.5, 0.0, 1.0), h, clamp(0.62 + (h - av) * 2.6, 0.0, 1.0)); }`}),r=new yn,a=new Ye(e,s);a.frustumCulled=!1,r.add(a);let c=i.getRenderTarget();return i.setRenderTarget(n),i.render(r,new Sn),i.setRenderTarget(c),s.dispose(),n.texture}function Lu(i){let{U:e,peaks:t,tier:n}=i,s=new Pt,r=t.at(0,0,0)+.9,a=7,c=()=>{a=a+1831565813|0;let I=Math.imul(a^a>>>15,1|a);return I=I+Math.imul(I^I>>>7,61|I)^I,((I^I>>>14)>>>0)/4294967296},o=(I,V)=>{let F=Math.sin(I*127.1+V*311.7)*43758.5453;return F-Math.floor(F)},l=(I,V)=>{let F=Math.floor(I),k=Math.floor(V),W=I-F,J=V-k,K=W*W*(3-2*W),se=J*J*(3-2*J);return(o(F,k)*(1-K)+o(F+1,k)*K)*(1-se)+(o(F,k+1)*(1-K)+o(F+1,k+1)*K)*se},h=(I,V)=>{let F=0,k=.5,W=1;for(let J=0;J<6;J++){let K=1-Math.abs(l(I,V)*2-1);K*=K,F+=K*k*W,W=Math.min(1,K*1.6);let se=I*1.62-V*1.17;V=I*1.17+V*1.62,I=se+3.7,k*=.5}return F},d=(I,V)=>{let F=Math.hypot(I,V),k=Math.min(1,Math.max(0,(F-4)/15)),W=k*k*(3-2*k),J=l(I*.33+7,V*.33)*6+F*.35,K=(Math.floor(J)+Math.min(1,Math.max(0,(J-Math.floor(J)-.35)/.18)))*.42-(l(I*.33+7,V*.33)*6+F*.35)*.42,se=Math.exp(-((F-5.2)**2)/3.2)*(.5+1.2*l(Math.atan2(V,I)*2.2+9,1));return(r+K*Math.min(1,Math.max(0,(F-1.8)/2))*1.15+se*.9+(h(I*.21+4,V*.21)-.45)*(.35+2.6*W)+(h(I*.7,V*.7+8)-.4)*(.16+.6*W)*1.3)*(1-W)+(t.at(I,V,0)-.4+(h(I*.21+4,V*.21)-.5)*2.4*(1-W))*W},f=n?300:180,g=n?170:100,x=[],R=[];for(let I=0;I<=g;I++)for(let V=0;V<=f;V++){let F=.05+34*Math.pow(I/g,1.9),k=V/f*Math.PI*2,W=Math.cos(k)*F,J=Math.sin(k)*F;if(x.push(W,d(W,J)-Math.max(0,F-26)*.6,J),I<g&&V<f){let K=I*(f+1)+V;R.push(K,K+1,K+f+1,K+f+1,K+1,K+f+2)}}let m=new Et;m.setAttribute("position",new Xe(new Float32Array(x),3)),m.setIndex(R),m.computeVertexNormals();let p={...t.own,uRock:{value:qg(i,n?1024:512)},uCrack:{value:0},uBurst:{value:0},uEgg:{value:Ji(0,r+1.45,0)},uGlow:{value:1}},b=new Ye(m,new st({glslVersion:ct,uniforms:p,side:yt,vertexShader:"uniform mat4 projectionMatrix, viewMatrix, modelMatrix; in vec3 position, normal; out vec3 vP, vN, vL; void main() { vL = position; vP = (modelMatrix * vec4(position, 1.0)).xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",fragmentShader:`${rt}${Gn} in vec3 vP, vN, vL; uniform sampler3D uNoise; uniform vec3 uEgg; uniform float uGlow, uDay; layout(location = 0) out vec4 o;
uniform sampler2D uRock;
void main() { vec3 N0 = normalize(vN), V = normalize(uCam - vP), q = vL; float ds = length(uCam - vP); vec3 tw = pow(abs(N0), vec3(5.0)); tw /= tw.x + tw.y + tw.z; vec3 ro = vec3(0.0); float ht = 0.0, cv = 0.0; for (int i = 0; i < 2; i++) { float s = i == 0 ? 0.135 : 0.61, k = i == 0 ? 1.0 : 0.75; vec4 a = texture(uRock, q.zy * s + 0.3), b = texture(uRock, q.xz * s), c = texture(uRock, q.xy * s + 0.7); vec2 na = a.xy * 2.0 - 1.0, nb = b.xy * 2.0 - 1.0, nc = c.xy * 2.0 - 1.0; ro += k * (vec3(0.0, na.y, na.x) * tw.x + vec3(nb.x, 0.0, nb.y) * tw.y + vec3(nc.x, nc.y, 0.0) * tw.z); ht += k * (a.z * tw.x + b.z * tw.y + c.z * tw.z); cv += k * (a.w * tw.x + b.w * tw.y + c.w * tw.z); } ht /= 1.75; cv /= 1.75; vec3 N = normalize(N0 + (ro - N0 * dot(ro, N0)) * 1.05); float n1 = texture(uNoise, q * 0.17).g, n2 = texture(uNoise, q * 0.05).r;
  vec3 alb = mix(vec3(0.026, 0.024, 0.026), vec3(0.150, 0.122, 0.104), sat(ht * 1.25 - 0.12 + (n1 - 0.5) * 0.5)); alb = mix(alb, vec3(0.115, 0.070, 0.050), smoothstep(0.52, 0.72, n2) * 0.5) * (0.35 + 0.65 * cv); float r = length(vL.xz), sn = smoothstep(0.52, 0.80, N0.y * 0.75 + N.y * 0.25 + 0.55 * (ht - 0.5) + 0.35 * (n1 - 0.5)) * smoothstep(4.2, 8.5, r + 3.0 * (n1 - 0.5)); alb = mix(alb, vec3(0.62, 0.69, 0.80), sn); N = normalize(mix(N, N0, sn * 0.65)); alb *= mix(0.42, 1.0, smoothstep(1.0, 4.2, r)); float cav = cv;
  vec3 L = normalize(uSunD + vec3(0, 0.08, 0)); float nl = max(dot(N, L), 0.0); vec3 H = normalize(L + V); vec3 c = alb * (uSunC * nl * 0.60 * shadowAt(vP, N, 0.003) + mix(uDn, uUp, N.y * 0.5 + 0.5) * 1.7 * (0.4 + 0.6 * cav)) + uSunC * pow(max(dot(N, H), 0.0), 40.0) * 0.03 * (1.0 - sn);
  vec3 E = uEgg - vL; float d2 = dot(E, E), ld = sqrt(d2); vec3 l = E / ld; float w = sat(dot(N, l) * 0.8 + 0.2); vec3 h = normalize(l + V); c += (alb * w + 0.04 * pow(max(dot(N, h), 0.0), 50.0)) * EMBER * uGlow * 9.0 / (d2 + 0.6) * (0.35 + 0.65 * cav); c += fireLight(vP, N, alb + 0.01); o = vec4(haze(c, vP), 1.0); }`}));b.frustumCulled=!1,s.add(b);let A=new ar(1,n?48:30),y=A.attributes.position.array,T=y.length/3,M=[];for(let I=0;I<74;I++){let V=1-(I+.5)/74*2,F=Math.sqrt(1-V*V),k=I*2.39996+c()*.9;M.push(Ji(Math.cos(k)*F,V+(c()-.5)*.1,Math.sin(k)*F).normalize())}let u=new Float32Array(T*3),_=new Float32Array(T*3),P=Ji();for(let I=0;I<T;I+=3){P.set(y[I*3]+y[I*3+3]+y[I*3+6],y[I*3+1]+y[I*3+4]+y[I*3+7],y[I*3+2]+y[I*3+5]+y[I*3+8]).normalize(),P.x+=(l(P.y*9+3,P.z*9)-.5)*.16,P.y+=(l(P.x*9,P.z*9+5)-.5)*.16;let V=0,F=9;M.forEach((k,W)=>{let J=k.distanceToSquared(P);J<F&&(F=J,V=W)});for(let k=0;k<3;k++)u.set([M[V].x,M[V].y,M[V].z],(I+k)*3),_.set([o(V,1),o(V,2),o(V,3)],(I+k)*3)}let E=new Et;E.setAttribute("position",new Xe(y,3)),E.setAttribute("aC",new Xe(u,3)),E.setAttribute("aR",new Xe(_,3));let D="vec3 egg(vec3 d) { float y = d.y; return vec3(d.x, y * 1.34 + 0.02, d.z) * (1.0 - 0.13 * y - 0.05 * y * y) * 1.12; } mat3 rot(vec3 a, float t) { float c = cos(t), s = sin(t); a = normalize(a); return mat3(c) + (1.0 - c) * outerProduct(a, a) + s * mat3(0, a.z, -a.y, -a.z, 0, a.x, a.y, -a.x, 0); }",U=new Ye(E,new st({glslVersion:ct,uniforms:p,side:yt,vertexShader:`${rt}${D} uniform mat4 projectionMatrix, viewMatrix, modelMatrix; uniform vec3 uEgg; uniform float uBurst, uCrack; in vec3 position, aC, aR; out vec3 vP, vN, vD, vC; void main() { vec3 d = normalize(position), p = egg(d), c = egg(aC); float e = 0.01; vec3 a = normalize(abs(d.y) < 0.9 ? cross(d, vec3(0, 1, 0)) : cross(d, vec3(1, 0, 0))), b = cross(d, a); vec3 n = normalize(cross(egg(normalize(d + a * e)) - p, egg(normalize(d + b * e)) - p)); if (dot(n, d) < 0.0) n = -n;
    float t = uBurst; mat3 r = rot(aR * 2.0 - 1.0, t * (3.0 + 9.0 * aR.x)); float up = max(aC.y, 0.0); vec3 v = normalize(aC + vec3(0, 0.45, 0)) * (3.0 + 9.0 * aR.y); vec3 q = r * (p - c) * (1.0 - 0.3 * smoothstep(0.8, 1.4, t)) + c + v * (1.0 - exp(-t * 1.5)) * 1.1 + vec3(0, -4.6 * t * t, 0); q += aC * uCrack * uCrack * 0.045 * (1.0 - step(0.001, t)); vP = (modelMatrix * vec4(q + uEgg, 1.0)).xyz; vN = r * n; vD = d; vC = aC; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); if (t > 2.2) gl_Position = vec4(2, 2, 2, 1); }`,fragmentShader:`${rt}
in vec3 vP, vN, vD, vC; uniform float uCrack, uBurst, uGlow; uniform sampler3D uNoise; layout(location = 0) out vec4 o;
float shingle(vec3 d, out float id) { float v = acos(clamp(d.y, -1.0, 1.0)) / PI, rows = 19.0, best = 0.0; id = 0.0; for (int k = 1; k >= 0; k--) { float r = floor(v * rows) - float(k), vc = (r + 0.5) / rows; if (vc < 0.0) continue; float m = max(3.0, floor(sin(vc * PI) * 25.0)), u = atan(d.z, d.x) / 6.28318 * m + mod(r, 2.0) * 0.5, c = floor(u); vec2 q = vec2((fract(u) - 0.5) * 1.15, v * rows - r); float e = 1.0 - max(abs(q.x) * 1.7 + q.y * 0.62 - 0.50, q.y * 0.80 - 0.55) ; float in_ = step(abs(q.x) * 1.55 + pow(max(q.y - 0.7, 0.0), 1.2) * 0.95, 0.86); if (in_ > 0.5 && q.y < 1.75) { best = 0.35 + 0.65 * sat(1.0 - q.y * 0.52) + 0.22 * sat(1.0 - abs(q.x) * 5.0); id = h21(vec2(c, r)); best = 1.0 - best * 0.75 + 0.55 * sat(q.y * 0.55); } } return best; }
void main() { vec3 N = normalize(vN), V = normalize(uCam - vP); bool in_ = dot(N, V) < 0.0; float id; float h = shingle(vD, id); vec3 dx = dFdx(vP), dy = dFdy(vP), r1 = cross(dy, N), r2 = cross(N, dx); float det = dot(dx, r1); vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2); if (in_) N = -N; else { vec3 bn = abs(det) * N - g * 0.10; N = normalize(bn); }
  float n = texture(uNoise, vD * 0.9).r, n2 = texture(uNoise, vD * 3.1).g; vec3 alb = mix(vec3(0.018, 0.016, 0.018), vec3(0.075, 0.058, 0.052), n2 * 0.7 + id * 0.4) * (0.35 + 0.9 * h); float r = mix(0.24, 0.42, n); vec3 R = reflect(-V, N), H = normalize(uSunD + V); float nv = max(dot(N, V), 0.02), fr = pow(1.0 - nv, 5.0), nl = max(dot(N, uSunD), 0.0), nh = max(dot(N, H), 0.0), a = r * r, D = a * a / (PI * pow(nh * nh * (a * a - 1.0) + 1.0, 2.0)); vec3 c = alb * (uSunC * nl * 0.6 + envc(N) * 1.5) + envc(R) * (0.055 + fr * 0.7) * (0.3 + 0.7 * h) + uSunC * nl * min(D, 10.0) * 0.02;
  float ed = 9.0; { vec3 q = vD * 5.2; vec3 i = floor(q), f = q - i; float d1 = 9.0, d2 = 9.0; for (int k = 0; k < 27; k++) { vec3 gg = vec3(k % 3, (k / 3) % 3, k / 9) - 1.0; vec3 rr = gg + h33(i + gg) - f + (n - 0.5) * 0.5; float d = dot(rr, rr); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; } ed = sqrt(d2) - sqrt(d1); } float open = sat(uCrack * 1.25 + 0.10 - 0.62 * abs(vD.y - 0.15) - 0.5 * n), cr = smoothstep(0.02 + 0.075 * open, 0.0, ed) * smoothstep(0.02, 0.25, open), halo = exp(-ed * 9.0) * open; float beat = 0.75 + 0.25 * pow(0.5 + 0.5 * sin(uT * 2.6), 6.0);
  c += (mix(vec3(1.0, 0.18, 0.02), vec3(1.0, 0.60, 0.22), cr) * cr * 11.0 + vec3(1.0, 0.13, 0.01) * halo * 0.9) * beat; float seam = pow(1.0 - h, 3.0) * smoothstep(0.03, 0.30, nv); c += vec3(1.0, 0.14, 0.012) * seam * (0.10 + 0.85 * sat(uGlow - 0.6)) * beat * smoothstep(-0.9, 0.3, vD.y) * 0.8; if (in_) c = mix(vec3(1.0, 0.24, 0.04), vec3(1.0, 0.6, 0.2), n2) * 3.0 * exp(-uBurst * 1.6) + c * 0.4; o = vec4(haze(c, vP), 1.0); }`}));U.frustumCulled=!1,s.add(U);let L=0,z={b:0};return{root:s,y:r-.02,rock:b,egg:U,show(I){s.visible=I},update(I,V){let F=V.sp,k=F>.058;z.b+=k?I*1.15:-I*2.6*Math.max(.3,z.b),z.b=Math.min(3,Math.max(0,z.b)),p.uBurst.value=z.b;let W=Math.min(1,Math.max(0,(F-.006)/.05));if(p.uCrack.value=W+V.hold*.25,p.uGlow.value=(.55+1.9*W*W+.5*V.hold+.3*Math.sin(V.t*2.6))*Math.exp(-z.b*.8)+7*Math.exp(-((z.b-.1)**2)*60)*(k?1:0),U.visible=z.b<2.4,i.dragon.visible=!0,i.dragon.scale.setScalar(1),V.hide=z.b<.02,k&&L<.02&&z.b>=.02){let J=p.uEgg.value;for(let K=0;K<(n?520:200);K++){let se=Ji(Math.random()*2-1,Math.random()*1.7-.6,Math.random()*2-1).normalize();i.fire.spark(Ji(J.x,J.y,J.z).addScaledVector(se,.9+Math.random()*.5),se.multiplyScalar(1.5+12*Math.random()**2),.8+Math.random()*2.2,.01+Math.random()*.028)}V.shake=1,i.sound.crack?.()}if(L=z.b,!k&&Math.random()<I*(3+40*W)){let J=Math.random()*6.28;i.fire.spark(Ji(Math.cos(J)*.8,r+.6+Math.random()*2,Math.sin(J)*.8),Ji(Math.cos(J)*.4,.9,Math.sin(J)*.4),1.5+Math.random()*2,.012+Math.random()*.016)}}}}var Uo=[["\u661F","hoshi","star","Japanese"],["\u5922","yume","dream","Japanese"],["\u6D77","umi","sea","Japanese"],["\u5FC3","kokoro","heart","Japanese"],["\u4F60\u597D","n\u01D0 h\u01CEo","hello","Chinese"],["\u6708\u4EAE","yu\xE8liang","moon","Chinese"],["\u670B\u53CB","p\xE9ngyou","friend","Chinese"],["\u5149","gu\u0101ng","light","Chinese"],["\uC548\uB155","annyeong","hello","Korean"],["\uC0AC\uB791","sarang","love","Korean"],["\uD558\uB298","haneul","sky","Korean"],["\uBC14\uB78C","baram","wind","Korean"],["\u0633\u0644\u0627\u0645","sal\u0101m","peace","Arabic"],["\u0634\u0643\u0631\u0627","shukran","thank you","Arabic"],["\u0646\u0648\u0631","n\u016Br","light","Arabic"],["\u0642\u0645\u0631","qamar","moon","Arabic"],["\u0928\u092E\u0938\u094D\u0924\u0947","namaste","hello","Hindi"],["\u0938\u092A\u0928\u093E","sapn\u0101","dream","Hindi"],["\u0918\u0930","ghar","home","Hindi"],["\u0E2A\u0E27\u0E31\u0E2A\u0E14\u0E35","sawatdi","hello","Thai"],["\u0E14\u0E32\u0E27","dao","star","Thai"],["\u0E02\u0E2D\u0E1A\u0E04\u0E38\u0E13","khop khun","thank you","Thai"],["\u043C\u0435\u0447\u0442\u0430","mechta","dream","Russian"],["\u043F\u0440\u0438\u0432\u0435\u0442","privet","hello","Russian"],["\u043D\u0435\u0431\u043E","nebo","sky","Russian"],["\u043E\u0433\u043E\u043D\u044C","ogon\u2019","fire","Russian"],["\u03B8\u03AC\u03BB\u03B1\u03C3\u03C3\u03B1","th\xE1lassa","sea","Greek"],["\u03C6\u03C9\u03C2","fos","light","Greek"],["\u03C6\u03AF\u03BB\u03BF\u03C2","f\xEDlos","friend","Greek"],["\u05E9\u05DC\u05D5\u05DD","shalom","peace","Hebrew"],["\u05D7\u05DC\u05D5\u05DD","chalom","dream","Hebrew"],["\u05D0\u05D5\u05E8","or","light","Hebrew"],["\u09AD\u09BE\u09B2\u09CB\u09AC\u09BE\u09B8\u09BE","bhalobasha","love","Bengali"],["\u0986\u0995\u09BE\u09B6","akash","sky","Bengali"],["\u0BB5\u0BA3\u0B95\u0BCD\u0B95\u0BAE\u0BCD","vanakkam","hello","Tamil"],["\u0BA8\u0BBF\u0BB2\u0BBE","nil\u0101","moon","Tamil"],["\u10D2\u10D0\u10DB\u10D0\u10E0\u10EF\u10DD\u10D1\u10D0","gamarjoba","hello","Georgian"],["\u10DB\u10D6\u10D4","mze","sun","Georgian"],["\u0C26\u0C40\u0C2A\u0C02","d\u012Bpa\u1E41","lamp","Telugu"],["\u0AAA\u0ACD\u0AB0\u0AC7\u0AAE","prem","love","Gujarati"],["\u0CAC\u0CC6\u0CB3\u0C95\u0CC1","be\u1E37aku","light","Kannada"],["\u0434\u0456\u043C","dim","home","Ukrainian"],["\u062F\u0648\u0633\u062A","d\u016Bst","friend","Persian"],["xin ch\xE0o","sin chow","hello","Vietnamese"],["merhaba","mer-ha-ba","hello","Turkish"],["terima kasih","tuh-ree-ma ka-seh","thank you","Malay"],["lumi\xE8re","loo-myair","light","French"],["estrella","es-tray-ya","star","Spanish"]];var Ns=(i=0,e=0,t=0)=>new X(i,e,t),Pi=-5.4,Sr=240,wr=212;async function Du(i){let{U:e,tier:t,pal:n}=i,s=await i.pic(i.base+"words.webp");s.anisotropy=4;let r=new Pt,a={...e,uWords:{value:s},uMirT:{value:null},uWave:{value:2.5},uPick:{value:new dt(-1,-9,0,0)},uWarm:{value:1}},c=new Ye(i.fsq,new st({glslVersion:ct,uniforms:a,vertexShader:Jt,fragmentShader:`${rt}${Hn} uniform sampler2D uMirT; uniform float uMirror; uniform vec3 uDrag; uniform sampler3D uNoise;
float ridge(float a, float f, float s) { float r = 0.0, k = 0.5, x = a * f + s; for (int i = 0; i < 5; i++) { r += k * vn(vec2(x, s)); x = x * 2.03 + 7.1; k *= 0.5; } return r; }
float dots(vec2 p, float sz, float den) { vec2 i = floor(p), f = fract(p); vec2 h = h22(i); vec2 c = 0.2 + 0.6 * h; float k = step(1.0 - den, h21(i + 7.7)); vec2 d = (f - c) * vec2(1.0, 0.72); return k * smoothstep(sz, sz * 0.25, length(d)) * (0.5 + 0.5 * h.x); }
vec3 sky(vec3 d) { float y = max(d.y, 0.0), a = atan(d.x, -d.z); vec3 c = mix(vec3(0.040, 0.066, 0.125), vec3(0.0055, 0.010, 0.030), smoothstep(0.0, 0.60, y)); vec3 q = d * 2.2; float mw = texture(uNoise, q * 0.21 + 0.3).r * 0.6 + texture(uNoise, q * 0.63).g * 0.4, band = exp(-pow(dot(d, normalize(vec3(0.62, 0.42, 0.66))) * 3.0, 2.0)); c += vec3(0.055, 0.065, 0.110) * band * smoothstep(0.35, 0.85, mw) * smoothstep(0.03, 0.3, y);
  vec3 s = d * 260.0, si = floor(s); vec3 h = h33(si); float st = step(0.9965 - 0.004 * band, h.x) * smoothstep(0.55, 0.0, length(fract(s) - 0.3 - 0.4 * h)); c += st * mix(vec3(0.6, 0.75, 1.2), vec3(1.3, 0.95, 0.65), h.y) * (0.5 + 2.2 * h.z * h.z) * smoothstep(0.04, 0.22, y);
  float m = dot(d, uSunD), ma = acos(clamp(m, -1.0, 1.0)); vec3 mx = normalize(cross(uSunD, vec3(0, 1, 0))), my = cross(mx, uSunD); vec2 mp = vec2(dot(d, mx), dot(d, my)) / 0.078; float mr = length(mp), disc = smoothstep(1.0, 0.985, mr); float maria = fbm(mp * 1.7 + 4.0), cr = fbm(mp * 7.0); vec3 moon = vec3(1.0, 0.93, 0.80) * (0.50 + 0.65 * smoothstep(0.30, 0.68, maria)) * (0.86 + 0.28 * cr) * (0.55 + 0.45 * sqrt(max(1.0 - mr * mr, 0.0))) * 1.9; c = mix(c, moon, disc); c += vec3(0.30, 0.40, 0.62) * (0.50 * exp(-ma * 13.0) + 0.16 * exp(-ma * 3.6)) * (1.0 - disc);
  float cl = texture(uNoise, vec3(a * 0.55 + uT * 0.0012, y * 3.2 / (0.25 + y), 0.4)).r * 0.6 + texture(uNoise, vec3(a * 1.9, y * 8.0 / (0.25 + y), 0.1 + uT * 0.002)).g * 0.4; cl = smoothstep(0.52, 0.80, cl) * smoothstep(0.02, 0.10, y) * smoothstep(0.42, 0.12, y); c = mix(c, vec3(0.045, 0.060, 0.100) + vec3(0.40, 0.46, 0.58) * exp(-ma * 4.0) * 0.55, cl * 0.75);
  c += vec3(0.42, 0.150, 0.040) * exp(-y * 8.5) * (0.55 + 0.45 * vn(vec2(a * 2.0, 1.0)));
  for (int i = 0; i < 3; i++) { float fi = float(i), hh = 0.085 - fi * 0.022 + (ridge(a, 2.0 + fi * 1.7, 3.0 + fi * 11.0) - 0.45) * (0.20 - fi * 0.045); float e = smoothstep(0.0025, -0.0005, d.y - hh); vec3 hc = mix(vec3(0.016, 0.026, 0.050), vec3(0.085, 0.048, 0.032), exp(-max(d.y, 0.0) * 26.0) * (0.95 - 0.2 * fi)) * (1.0 - 0.22 * fi); c = mix(c, hc, e); }
  for (int i = 0; i < 3; i++) { float fi = float(i), sc = 26.0 + fi * 17.0; vec2 p = vec2(a * sc, (d.y - uT * 0.0008 * (1.0 + fi)) * sc + fi * 3.7); float den = 0.34 * smoothstep(0.42, 0.02, y) * smoothstep(0.0, 0.012, d.y); c += vec3(1.0, 0.46, 0.13) * dots(p, 0.105 - fi * 0.010, den) * (2.0 - fi * 0.4) * (0.75 + 0.25 * sin(uT * 2.0 + p.x)); }
  return c; }
float wave(vec2 p) { return texture(uNoise, vec3(p * 0.021, uT * 0.030)).r * 0.55 + texture(uNoise, vec3(p.yx * 0.063 + 0.3, uT * 0.055)).g * 0.27 + texture(uNoise, vec3(p * 0.19, uT * 0.09)).r * 0.10; }
void main() { vec3 d = ray(); if (uMirror > -900.0) { d.y = abs(d.y); o = vec4(sky(normalize(d)), 1.0); gl_FragDepth = 0.9999999; return; }
  if (d.y > -0.0006) { o = vec4(sky(d), 1.0); gl_FragDepth = 0.9999999; return; }
  float t = (uCam.y - (${Pi.toFixed(1)})) / -d.y; vec3 P = uCam + d * t; vec2 w = vec2(P.x, P.z - uFlow); float e = 0.05 + t * 0.004, h0 = wave(w); vec2 g = vec2(wave(w + vec2(e, 0)) - h0, wave(w + vec2(0, e)) - h0) / e; g *= 1.15 / (1.0 + t * 0.012); vec2 dd = P.xz - uDrag.xz; float r = length(dd), dn = clamp(uDrag.y - (${Pi.toFixed(1)}), 0.5, 9.0); g += dd / (r + 0.01) * sin(r * 3.4 - uT * 8.5) * exp(-r * 0.20) * smoothstep(0.0, 1.5, r) * 0.55 / dn;
  vec3 N = normalize(vec3(-g.x, 1.0, -g.y)); float nv = max(dot(N, -d), 0.0), fr = 0.02 + 0.98 * pow(1.0 - nv, 5.0); fr = mix(fr, 1.0, 0.16); vec2 uv = gl_FragCoord.xy / uRes, off = vec2(N.x * 0.22, abs(N.z) * 0.32 + N.z * 0.10) * min(1.0, 9.0 / (4.0 + t * 0.35)); vec3 c = vec3(0.0); float rough = 0.010 + 0.05 * min(1.0, t / 120.0), j = ign(gl_FragCoord.xy) - 0.5, W = 0.0;
  for (int i = 0; i < 6; i++) { float f = (float(i) + 0.5 + j * 0.8) / 6.0 * 2.0 - 1.0, k = 1.0 - 0.6 * abs(f); vec2 s = uv + off + vec2(f * f * f * rough * 0.12, f * rough); s.y = s.y > 0.998 ? 1.996 - s.y : s.y; c += min(textureLod(uMirT, s, 0.0).rgb, 9.0) * k; W += k; } c /= W;
  c = c * fr * 1.10 + vec3(0.0035, 0.0100, 0.0135) * (1.0 - fr); vec3 H = normalize(uSunD - d); float nh = max(dot(N, H), 0.0); c += uSunC * pow(nh, 340.0) * 9.0 * fr + uSunC * pow(nh, 60.0) * 0.22 * fr; float mist = texture(uNoise, vec3(w * 0.010, uT * 0.012)).r * 0.6 + texture(uNoise, vec3(w * 0.031 + 0.4, uT * 0.02)).g * 0.4; float hz = 1.0 - exp(-t * 0.0065); c = mix(c, vec3(0.078, 0.047, 0.037), sat(hz * hz * 0.75 + hz * 0.35 * smoothstep(0.5, 0.8, mist)));
  o = vec4(c, 1.0); gl_FragDepth = depthOf(P); }`}));c.frustumCulled=!1,c.renderOrder=-5,c.material.depthFunc=nn,r.add(c);let o=t===2?1100:t===1?620:380,l=t?24:16,h=t?10:7,d=[],f=[];for(let P=0;P<=h;P++)for(let E=0;E<=l;E++)d.push(E/l,P/h,0);for(let P=0;P<h;P++)for(let E=0;E<l;E++){let D=P*(l+1)+E;f.push(D,D+1,D+l+1,D+l+1,D+1,D+l+2)}let g=11,x=()=>{g=g+1831565813|0;let P=Math.imul(g^g>>>15,1|g);return P=P+Math.imul(P^P>>>7,61|P)^P,((P^P>>>14)>>>0)/4294967296},R=new Float32Array(o*4),m=new Float32Array(o*4);for(let P=0;P<o;P++){let E=P<o*.24,D=x()<.5?-1:1,U=E?D*(3.4+8*x()):D*(6+74*Math.pow(x(),1.25)),L=x()<.22,z=L?Pi+.02:E?-3.6+9.5*x():Pi+1.4+36*Math.pow(x(),1.7);R.set([U,z,(P+x())/o*Sr*7%Sr,.6+.42*x()],P*4),m.set([P%Uo.length,x(),L?1:0,P],P*4)}let p=new gn;p.setAttribute("position",new Xe(new Float32Array(d),3)),p.setIndex(f),p.setAttribute("iA",new jt(R,4)),p.setAttribute("iC",new jt(m,4)),p.instanceCount=o;let b=new Ye(p,new st({glslVersion:ct,uniforms:a,side:yt,vertexShader:`${rt}
uniform mat4 projectionMatrix, viewMatrix; uniform float uMirror, uWave; uniform vec4 uPick; uniform vec3 uDrag; in vec3 position; in vec4 iA, iC; out vec3 vP, vL, vN; flat out vec4 vC; out vec2 vD;
vec3 shape(vec2 u) { float a = u.x * 6.2831853, c = cos(a), s = sin(a); float n = 4.6; float k = pow(pow(abs(c), n) + pow(abs(s), n), -1.0 / n); float y = u.y, r = mix(0.50, 0.72, smoothstep(0.0, 0.75, y)) * sqrt(max(1.0 - pow(max(y - 0.72, 0.0) / 0.28, 2.6), 0.0)); return vec3(c * k * r, y * 1.9 - 0.85, s * k * r); }
void main() { vec3 p = shape(position.xy), pa = shape(position.xy + vec2(0.004, 0)), pb = shape(vec2(position.x, min(position.y + 0.01, 0.985))), pc = shape(vec2(position.x, min(position.y, 0.975))); vec3 n = normalize(cross(pb - pc, shape(vec2(position.x + 0.004, min(position.y, 0.975))) - pc)); vL = p; float t = uT + iC.y * 60.0; if (iC.z > 0.5) p.y *= 0.62;
  vec3 c = iA.xyz; c.z = mod(iA.z + uFlow, ${Sr.toFixed(1)}) - ${wr.toFixed(1)}; if (iC.z < 0.5) { c.x += sin(t * 0.21) * 1.1; c.y += sin(t * 0.33 + 2.0) * 0.7; } else c.y += 0.52 * iA.w + sin(t * 0.9) * 0.05; vec3 d = c - uDrag; d.z *= 0.55; float r = length(d.xy), push = 3.1 * exp(-dot(d, d) * 0.045); c.xy += d.xy / max(r, 0.3) * push; vec3 ca = uDrag - uCam; float cq = clamp(dot(c - uCam, ca) / dot(ca, ca), -0.4, 0.92); vec3 cd = c - (uCam + ca * cq); float cr = length(cd); c += cd / max(cr, 0.2) * 5.2 * exp(-cr * cr * 0.040) * (1.0 - 0.6 * smoothstep(0.5, 0.92, cq)); if (iC.z > 0.5) c.y = ${Pi.toFixed(1)} + 0.52 * iA.w;
  vec2 to = uCam.xz - c.xz; float yaw = atan(to.x, to.y) + sin(t * 0.27) * 0.38 + sin(t * 0.11) * 0.3, tl = sin(t * 0.6) * 0.07 + push * 0.10; if (iC.z > 0.5) tl *= 0.4; float cy = cos(yaw), sy = sin(yaw), ct = cos(tl), st = sin(tl); mat3 R = mat3(cy, 0, -sy, 0, 1, 0, sy, 0, cy) * mat3(ct, st, 0, -st, ct, 0, 0, 0, 1); if (dot(n.xz, p.xz) + (n.y > 0.8 && position.y > 0.8 ? 1.0 : 0.0) < 0.0) n = -n; vN = R * n; vP = c + R * p * iA.w * smoothstep(-${wr.toFixed(1)}, -${(wr-26).toFixed(1)}, c.z); vC = iC; float pk = iC.w == uPick.x ? smoothstep(0.0, 0.6, uT - uPick.y) : 0.0; vD = vec2(max(smoothstep(-uWave - 5.0, -uWave + 1.0, c.z - iC.y * 3.0), pk), length(c - uCam));
  vec3 e = vP; if (uMirror > -900.0) e.y = 2.0 * uMirror - e.y; gl_Position = projectionMatrix * viewMatrix * vec4(e, 1.0); }`,fragmentShader:`${rt}
uniform sampler2D uWords; uniform float uMirror, uSide; in vec3 vP, vL, vN; flat in vec4 vC; in vec2 vD; layout(location = 0) out vec4 o;
void main() { if (uSide < 0.0 && vP.z > uGate.z) discard; if (vP.y < ${Pi.toFixed(1)}) discard; vec3 V = normalize(uCam - vP); vec3 ey = uCam; if (uMirror > -900.0) ey.y = 2.0 * uMirror - ey.y; bool ins = dot(vN, ey - vP) < 0.0; float fl = 0.86 + 0.14 * sin(uT * (5.0 + 4.0 * vC.y) + vC.w) * sin(uT * 3.1 + vC.w * 2.0); vec3 f = vL - vec3(0.0, -0.52, 0.0); float d2 = dot(f, f), y = (vL.y + 0.85) / 1.9;
  float I = 1.0 / (0.34 + d2 * 1.55); vec3 c = mix(vec3(1.0, 0.24, 0.035), vec3(1.0, 0.58, 0.19), sat(I * 0.62)) * I * 1.12 * fl; bool xf = abs(vL.x) > abs(vL.z); float h = xf ? vL.z * -sign(vL.x) : vL.x * sign(vL.z), rib = smoothstep(0.045, 0.0, abs(abs(h) - 0.60)) * smoothstep(0.98, 0.7, y); c *= 1.0 - 0.42 * rib; float fib = vn(vec2(h * 40.0 + vC.y * 90.0, y * 9.0)) * 0.6 + vn(vec2(h * 7.0, y * 60.0 + vC.y * 30.0)) * 0.4; c *= 0.80 + 0.40 * fib; float rim = smoothstep(0.055, 0.0, y) ; c = mix(c, vec3(0.10, 0.035, 0.012), rim * 0.7);
  if (ins) { c = c * 1.6 + vec3(1.0, 0.62, 0.24) * 7.0 * exp(-d2 * 16.0); } else { vec2 q = vec2(h / 1.12 + 0.5, (y - 0.16) / 0.60); if (!xf && q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0) { float id = vC.x; vec2 cl = vec2(mod(id, 8.0), floor(id / 8.0)); vec2 uv = (cl + vec2(q.x, 1.0 - q.y)) / vec2(8.0, 12.0); vec2 gx = dFdx(q) / vec2(8.0, -12.0), gy = dFdy(q) / vec2(8.0, -12.0); float a = textureGrad(uWords, uv, gx, gy).g, b = textureGrad(uWords, uv + vec2(0.0, 0.5), gx, gy).g; float n = vn(q * 7.0 + vC.y * 40.0) * 0.6 + q.x * 0.4, k = vD.x * 1.5 - 0.25, e = smoothstep(k - 0.16, k + 0.02, n), hot = exp(-pow((n - k) * 9.0, 2.0)) * step(0.01, vD.x) * step(vD.x, 0.99); float ink = mix(smoothstep(0.30, 0.62, b), smoothstep(0.30, 0.62, a), e); c *= 1.0 - 0.94 * ink; c += vec3(1.0, 0.42, 0.10) * (hot * 2.6 + ink * hot * 6.0); } }
  vec3 N = normalize(ins ? -vN : vN); c += vec3(0.05, 0.03, 0.02) * (uSunC * sat(dot(N, uSunD)) + uUp) + fireLight(vP, N, vec3(0.5, 0.35, 0.2)) * 0.6; vec3 v = vP - uCam; float t = length(v); c = mix(c, vec3(0.30, 0.115, 0.035), 1.0 - exp(-pow(t * 0.0055, 1.6))); o = vec4(c, 1.0); }`}));b.frustumCulled=!1,r.add(b);let A={root:r,flow:0,mirror:Pi,lift:.3,rate:.62,pal:n({sunD:Ns(.34,.3,-.89).normalize(),sunC:Ns(.62,.74,1).multiplyScalar(1.7),up:Ns(.06,.085,.15),dn:Ns(.5,.215,.075),fogC:Ns(.1,.065,.05),fogK:.005,expo:1.22,bloom:.085}),mirrors:a.uMirT,low:()=>Pi+.8},y=document.querySelector("#word"),T=new Float32Array(o).fill(-999),M=0,u=2.5,_=P=>{let[E,D,U,L]=Uo[P%Uo.length];if(y){y.textContent="";let z=document.createElement("span");z.textContent=E,z.lang="";let I=document.createElement("i");I.textContent=`  ${D}  `,y.append(z,I,U),y.title=L}A.word=[E,D,U,L]};return A.update=(P,E)=>{E.fire>.5?u=Math.min(190,u+P*120):u=Math.max(2.5,u-P*16),a.uWave.value=u;for(let D=0;D<o*.24;D++){let U=(R[D*4+2]+A.flow)%Sr-wr;T[D]<-4&&U>=-4&&U<20&&E.t>M&&E.w===1&&(M=E.t+1.25,_(D),i.sound.word?.(D)),T[D]=U}},A.tap=P=>{let E=-1,D=1.5,U=Ns();for(let L=0;L<o;L++){U.set(R[L*4],R[L*4+1]+(m[L*4+2]?.5:0),(R[L*4+2]+A.flow)%Sr-wr).sub(P.o);let z=U.dot(P.d);if(z<1)continue;let I=U.addScaledVector(P.d,-z).length()-z*.006;I<D&&(D=I,E=L)}return E<0?!1:(a.uPick.value.set(E,e.uT.value,0,0),_(E),M=i.S.t+2.4,i.sound.word?.(E),!0)},A}var Er=(i=0,e=0,t=0)=>new X(i,e,t),Ii=1.6,fl=1.5*Ii,Nu=Math.sqrt(3)*Ii,Fs=64,Oo=128;function Fu(i){let{U:e,tier:t,pal:n,renderer:s}=i,r=new Pt,a=new Uint8Array(Fs*Oo),c=new In(a,Fs,Oo,pi,kt);c.minFilter=c.magFilter=gt,c.wrapT=Dt,c.unpackAlignment=1,c.needsUpdate=!0;let o=new Lt(256,128,{type:Wt,generateMipmaps:!0,minFilter:sn,magFilter:gt,depthBuffer:!1});o.texture.wrapS=Dt;let l={...e,uMusT:{value:c},uHead:{value:0},uEnv:{value:o.texture},uBeat:{value:0},uRing:{value:[0,1,2,3].map(()=>new dt(0,0,-99,0))}},h=`uniform sampler3D uNoise; uniform sampler2D uMusT; uniform float uHead, uBeat;
float bandAt(float f, float dl) { return textureLod(uMusT, vec2(f, uHead - dl), 0.0).r; }
vec3 aurora(vec3 d, float j, int n) { vec3 c = vec3(0.0); if (d.y < 0.015) return c; float av = 0.0; for (int i = 0; i < n; i++) { float f = (float(i) + j) / float(n), h = 0.85 + pow(f, 1.35) * 2.3; vec2 p = d.xz / (d.y + 0.16) * h; vec2 w = p * 0.105 + vec2(uT * 0.0045, 0.0); w += (vec2(texture(uNoise, vec3(w * 0.7, uT * 0.004)).r, texture(uNoise, vec3(w.yx * 0.7 + 0.4, uT * 0.005)).g) - 0.5) * 0.85; float s = texture(uNoise, vec3(w * vec2(1.0, 0.42), 0.27 + uT * 0.0025)).r; float l = pow(sat(1.0 - abs(s - 0.52) * 7.5), 2.2); float ray_ = 0.45 + 0.9 * texture(uNoise, vec3(w * 7.0, 0.6 + uT * 0.02)).g; float e = l * ray_ * smoothstep(0.0, 0.10, f) * exp(-f * 2.1); av = mix(av, e, 0.55); float m = bandAt(sat(0.08 + 0.5 * abs(sin(p.x * 0.55))), 0.02 + f * 0.05); vec3 col = mix(vec3(0.05, 1.0, 0.46), vec3(0.42, 0.16, 1.0), smoothstep(0.10, 0.62, f)); col = mix(col, vec3(1.0, 0.18, 0.42), smoothstep(0.58, 1.0, f) * 0.7); c += col * av * (0.55 + 1.5 * m + 0.7 * uBeat); } return c * 7.0 / float(n) * smoothstep(0.015, 0.16, d.y); }`,d="vec3 skyAt(vec3 d, float j, int n) { float y = max(d.y, 0.0); vec3 c = mix(vec3(0.010, 0.040, 0.048), vec3(0.003, 0.007, 0.022), smoothstep(0.0, 0.5, y)); return c + aurora(d, j, n); }",f=new st({glslVersion:ct,uniforms:l,vertexShader:Jt,fragmentShader:`${rt}${h}${d} in vec2 vUv; layout(location = 0) out vec4 o; void main() { float a = (vUv.x - 0.5) * 6.2831853, e = (vUv.y - 0.5) * PI; vec3 d = vec3(sin(a) * cos(e), abs(sin(e)), -cos(a) * cos(e)); o = vec4(skyAt(d, 0.5, 14) * (e < 0.0 ? 0.25 : 1.0), 1.0); }`,depthTest:!1,depthWrite:!1}),g=new yn,x=new Sn,R=new Ye(i.fsq,f);R.frustumCulled=!1,g.add(R);let m=new Ye(i.fsq,new st({glslVersion:ct,uniforms:l,vertexShader:Jt,fragmentShader:`${rt}${Hn}${h}${d} void main() { vec3 d = ray(); vec3 c = skyAt(d, ign(gl_FragCoord.xy), ${t===2?34:26}); vec3 s = d * 240.0, si = floor(s), h = h33(si); c += step(0.9962, h.x) * smoothstep(0.5, 0.0, length(fract(s) - 0.3 - 0.4 * h)) * mix(vec3(0.6, 0.8, 1.2), vec3(1.2, 0.95, 0.7), h.y) * (0.4 + 2.0 * h.z * h.z) * smoothstep(0.03, 0.25, d.y); o = vec4(c, 1.0); gl_FragDepth = 0.9999999; }`}));m.frustumCulled=!1,m.renderOrder=-5,m.material.depthFunc=nn,r.add(m);let p=[],b=[],A=(K,se)=>[Math.sin(K*Math.PI/3)*se,Math.cos(K*Math.PI/3)*se],y=(K,se,De,G)=>{p.push(...K,...se,...De),b.push(...G,...G,...G)};for(let K=0;K<6;K++){let[se,De]=A(K,.9*Ii),[G,ne]=A(K+1,.9*Ii),[q,we]=A(K,.978*Ii),[he,fe]=A(K+1,.978*Ii),Be=A(K+.5,1);y([0,0,0],[se,0,De],[G,0,ne],[0,1,0]);let ye=[Be[0]*.72,.69,Be[1]*.72];y([se,0,De],[q,-.13,we],[he,-.13,fe],ye),y([se,0,De],[he,-.13,fe],[G,0,ne],ye);let nt=[Be[0],0,Be[1]];y([q,-.13,we],[q,-34,we],[he,-34,fe],nt),y([q,-.13,we],[he,-34,fe],[he,-.13,fe],nt)}let T=t===2?62:t?48:36,M=t===2?104:t?80:62,u=new Float32Array(T*M*2);for(let K=0;K<M;K++)for(let se=0;se<T;se++)u.set([se-T/2+(K&1)*.5+.25,K],(K*T+se)*2);let _=new gn;_.setAttribute("position",new Xe(new Float32Array(p),3)),_.setAttribute("normal",new Xe(new Float32Array(b),3)),_.setAttribute("iC",new jt(u,2)),_.instanceCount=T*M;let P=M*fl,E=new Ye(_,new st({glslVersion:ct,uniforms:l,side:yt,vertexShader:`${rt}
uniform mat4 projectionMatrix, viewMatrix; uniform sampler2D uMusT; uniform float uHead; uniform vec3 uDrag; uniform vec4 uRing[4]; in vec3 position, normal; in vec2 iC; out vec3 vP, vN, vL; flat out vec4 vE; 
void main() { float z = mod(iC.y * ${fl.toFixed(3)} + uFlow, ${P.toFixed(3)}) - ${(P-30).toFixed(3)}, x = iC.x * ${Nu.toFixed(5)}; float row = floor((z - uFlow) / ${fl.toFixed(3)} + 0.5); row = mod(row, 2000.0); vec2 id = vec2(iC.x, row); float h1 = h21(id), ax = abs(x + sin(row * 0.0251327) * 4.0); float wall = smoothstep(11.0, 58.0, ax); float r = length(vec2(x, z) - uDrag.xz); float f = sat(0.02 + ax / ${(T*Nu*.5).toFixed(1)}); float e = textureLod(uMusT, vec2(f, uHead - min(r / 170.0, 0.93)), 0.0).r; e *= smoothstep(190.0, 60.0, r);
  float ring = 0.0; for (int i = 0; i < 4; i++) { float t = uT - uRing[i].z; if (t < 0.0 || t > 4.0) continue; float q = length(vec2(x, z) - vec2(uRing[i].x, uRing[i].y + (uFlow - uRing[i].w))) - t * 42.0; ring += exp(-q * q * 0.035) * exp(-t * 0.85); }
  float n = fbm(id * 0.31) - 0.48; float y = -7.4 + wall * wall * 40.0 + n * (3.0 + wall * 26.0) + (h1 - 0.5) * (1.3 + wall * 3.0) + e * (2.6 + 11.0 * wall) * (0.55 + 0.9 * h1) + ring * (2.6 + 6.0 * wall); vE = vec4(sat(e + ring * 0.9), f, h1, y); vec3 p = position; float yaw = 0.0; vL = p; vP = vec3(x + p.x, y + p.y, z + p.z); vec2 tl = (vec2(h21(id + 3.1), h21(id + 7.7)) - 0.5) * 0.10; vP.y += dot(p.xz, tl) * step(-0.5, p.y); vN = normalize(normal + vec3(-tl.x, 0.0, -tl.y) * step(0.3, normal.y)); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,fragmentShader:`${rt}${Gn}
uniform sampler3D uNoise; uniform sampler2D uEnv; uniform float uSide, uBeat; in vec3 vP, vN, vL; flat in vec4 vE; layout(location = 0) out vec4 o;
vec3 envA(vec3 d, float l) { return textureLod(uEnv, vec2(atan(d.x, -d.z) / 6.2831853 + 0.5, asin(clamp(d.y, -1.0, 1.0)) / PI + 0.5), l).rgb; }
void main() { if (uSide < 0.0 && vP.z > uGate.z) discard; vec3 V = normalize(uCam - vP), N = normalize(vN); vec3 q = vec3(vP.x, vP.y - vE.w, vP.z - uFlow); float n1 = texture(uNoise, q * 0.31 + vE.z).r, n2 = texture(uNoise, q * 1.10).g, n3 = texture(uNoise, q * 3.3).r; vec3 gr = vec3(n2 - 0.5, n1 - 0.5, n3 - 0.5); bool top = N.y > 0.5; float pud = smoothstep(0.42, 0.66, n1) * step(0.5, N.y); N = normalize(N + (gr - N * dot(gr, N)) * mix(0.34, 0.03, pud)); float dep = -vL.y;
  float rough = mix(0.30 + 0.28 * n2, 0.05, pud); vec3 R = reflect(-V, N); float nv = max(dot(N, V), 0.02), F = 0.045 + 0.955 * pow(1.0 - nv, 5.0) * (1.0 - rough * 0.7); vec3 alb = vec3(0.030, 0.033, 0.038) * (0.5 + 0.9 * n2) * (1.0 - 0.45 * pud); float ao = top ? 1.0 : exp(-dep * 0.16) * 0.75; vec3 c = alb * envA(vec3(0.0, 1.0, 0.0), 5.0) * (N.y * 0.5 + 0.5) * 5.5 * ao + envA(R, 1.0 + rough * 5.0) * F * (R.y > 0.0 ? 1.0 : 0.3) * ao * 2.1 * (top ? shadowAt(vP, N, 0.004) * 0.7 + 0.3 : 1.0);
  vec3 hue = mix(vec3(0.02, 1.0, 0.52), vec3(0.30, 0.20, 1.0), smoothstep(0.12, 0.50, vE.y)); hue = mix(hue, vec3(1.0, 0.14, 0.40), smoothstep(0.50, 0.92, vE.y)); float E = vE.x; E = E * E * (0.35 + E); if (!top) { float vn_ = 0.55 + 0.9 * smoothstep(0.35, 0.75, n1); c += hue * E * vn_ * (3.2 * exp(-dep * 0.55) + 0.7 * exp(-dep * 0.13)); } else { float ed = max(abs(dot(vL.xz, vec2(0.0, 1.0))), max(abs(dot(vL.xz, vec2(0.8660254, 0.5))), abs(dot(vL.xz, vec2(0.8660254, -0.5))))) ; c += hue * E * (0.10 + 3.0 * smoothstep(${(Ii*.55).toFixed(2)}, ${(Ii*.87).toFixed(2)}, ed)) * 0.55; }
  c += fireLight(vP, N, vec3(0.10) + 0.25 * pud); float fl = exp(-max(vP.y + 8.5, 0.0) * 0.55), mist = texture(uNoise, vec3(vP.x * 0.013, (vP.z - uFlow) * 0.013, uT * 0.02)).r; c = mix(c, vec3(0.020, 0.085, 0.085) * (0.6 + 0.9 * uBeat), sat(fl * smoothstep(0.35, 0.7, mist) * 0.55)); vec3 v = vP - uCam; float t = length(v); c = mix(c, vec3(0.012, 0.062, 0.066) + envA(normalize(vec3(v.x, 0.28 * t, v.z)), 4.0) * 0.30, 1.0 - exp(-pow(t * 0.0072, 1.9))); o = vec4(c, 1.0); }`}));E.frustumCulled=!1,r.add(E);let D={root:r,flow:0,lift:.4,rate:.9,pal:n({sunD:Er(-.35,.82,-.45).normalize(),sunC:Er(.24,.95,.62).multiplyScalar(.9),up:Er(.05,.2,.17),dn:Er(.05,.03,.095),fogC:Er(.012,.07,.07),fogK:.005,expo:1.2,bloom:.085}),low:K=>{let se=Math.abs(K.x),De=Math.min(1,Math.max(0,(se-11)/47)),G=De*De*(3-2*De);return-3.2+G*G*40+G*10}},U=0,L=0,z=0,I=!1,V=0,F=new Float32Array(Fs),k=[3,5,8,10,12,10,8,5,3,7,10,14,12,8,7,5],W=K=>{let se=K*118/60,De=se%1,G=se%4,ne=Math.floor(se*2),q=se*2%1,we=Math.exp(-De*7),he=G%2>=1?Math.exp(-(G%1)*8):0,fe=14+k[ne%16]*1.6,Be=26+k[(ne*3+5)%16]*1.4;for(let ye=0;ye<Fs;ye++)F[ye]=Math.min(1,.95*we*Math.exp(-ye*ye/40)+he*.75*Math.exp(-((ye-24)**2)/60)+Math.exp(-q*5)*.55*Math.exp(-((ye-50)**2)/70)+.85*Math.exp(-((ye-fe)**2)/5)*Math.exp(-q*2)+.6*Math.exp(-((ye-Be)**2)/6)*Math.exp(-q*2.5)+.06)};D.ring=(K,se)=>{l.uRing.value[z++%4].set(K,se,e.uT.value,D.flow)},D.update=(K,se)=>{i.sound.spectrum?.(F)||W(se.t);let De=0;for(let ne=0;ne<6;ne++)De+=F[ne]/6;for(V=Math.max(V*Math.exp(-K*6),De),l.uBeat.value=V,L+=K*60;L>=1;){L-=1,U=(U+1)%Oo;for(let ne=0;ne<Fs;ne++)a[U*Fs+ne]=255*Math.min(1,F[ne]);c.needsUpdate=!0}l.uHead.value=(U+.5)/Oo;let G=se.fire>.5;G&&!I&&D.ring(se.pos.x,se.pos.z-6),I=G};let J=-1;return D.before=()=>{if(J===e.uT.value)return;J=e.uT.value;let K=s.getRenderTarget();s.setRenderTarget(o),s.render(g,x),s.setRenderTarget(K)},D.tap=K=>{let se=(-5-K.o.y)/K.d.y;return se<0||se>160?!1:(D.ring(K.o.x+K.d.x*se,K.o.z+K.d.z*se),i.sound.hit?.(),!0)},D}var Tr=(i=0,e=0,t=0)=>new X(i,e,t),Zi=4800/3584,Us=Zi/(Math.sqrt(3)/2),$i=128,Ar=256,Bo=-4.3;async function Uu(i){let{U:e,tier:t,pal:n,touch:s}=i,r=new Pt,a=await i.pic(i.base+"sky.webp");a.wrapS=Dt,a.anisotropy=4;let c=new Uint8Array($i*Ar),o=new In(c,$i,Ar,pi,kt);o.minFilter=o.magFilter=mt,o.wrapS=o.wrapT=Dt,o.unpackAlignment=1,o.needsUpdate=!0;let l={...e,uPano:{value:a},uSt:{value:o},uUpT:{value:1}},h=new Ye(i.fsq,new st({glslVersion:ct,uniforms:l,vertexShader:Jt,fragmentShader:`${rt}${Hn}${Gn} uniform sampler2D uPano, uSt; uniform sampler3D uNoise; uniform vec3 uDrag; uniform float uSide;
const float AA = ${Us.toFixed(6)}, RR = ${Zi.toFixed(6)}, WY = ${Bo.toFixed(2)};
vec3 pan(vec3 d, float l) { float e = asin(clamp(abs(d.y), 0.0, 1.0)) / (PI * 0.5); vec3 c = textureLod(uPano, vec2(atan(d.x, -d.z) / 6.2831853 + 0.5, 1.0 - clamp(sqrt(e), 0.004, 0.996)), l).rgb; return pow(c, vec3(2.2)) * 3.0; }
vec3 skyS(vec3 d) { float az = atan(d.x, -d.z) / 6.2831853 + 0.5, e = asin(clamp(d.y, 0.0, 1.0)) / (PI * 0.5); vec2 uv = vec2(az, 1.0 - clamp(sqrt(e), 0.004, 0.996)); vec3 q = d * 9.0; vec2 w = (vec2(texture(uNoise, q).r, texture(uNoise, q + 0.37).g) - 0.5) * vec2(0.0016, 0.0050); vec3 c = pow(textureLod(uPano, uv + w, 0.0).rgb, vec3(2.2)) * 3.0; float s = max(dot(d, uSunD), 0.0); c = mix(c, vec3(0.74, 0.90, 1.06), exp(-d.y * 42.0) * 0.85); return c + vec3(1.0, 0.9, 0.7) * (smoothstep(0.99960, 0.99985, s) * 30.0 + 0.5 * pow(s, 260.0)); }
vec3 sunRef(vec3 R, float w) { return uSunC * pow(max(dot(R, uSunD), 0.0), w); }
vec2 cell(vec2 p, out vec2 id) { float z = p.y - uFlow, r = floor(z / RR); vec2 b = vec2(0.0); float bd = 1e9; for (int k = 0; k < 2; k++) { float rr = r + float(k), o = mod(rr, 2.0) * 0.5, c = floor(p.x / AA - o + 0.5); vec2 q = vec2((c + o) * AA, rr * RR); vec2 e = vec2(p.x, z) - q; float d = dot(e, e); if (d < bd) { bd = d; b = q; id = vec2(c, rr); } } return b + vec2(0.0, uFlow); }
float state(vec2 id) { if (abs(id.x) > 62.0) return 0.0; return texelFetch(uSt, ivec2(int(id.x) + 64, int(mod(id.y, 256.0))), 0).r; }
vec3 lagoon(vec2 p) { vec2 q = vec2(p.x, p.y - uFlow); float n = texture(uNoise, vec3(q * 0.0095, 0.2)).r * 0.62 + texture(uNoise, vec3(q * 0.031, 0.6)).g * 0.38; float ca = texture(uNoise, vec3(q * 0.060, uT * 0.05)).g, cb = texture(uNoise, vec3(q.yx * 0.071 + 0.3, uT * 0.043)).r; float caus = pow(1.0 - abs(ca - cb) * 2.4, 9.0); vec3 c = mix(vec3(0.004, 0.105, 0.215), vec3(0.010, 0.40, 0.46), smoothstep(0.34, 0.56, n)); c = mix(c, vec3(0.34, 0.66, 0.56), smoothstep(0.57, 0.74, n)); return c * (0.85 + 0.75 * caus * smoothstep(0.35, 0.6, n)); }
void main() { vec3 d = ray(); if (d.y > -0.0004) { o = vec4(skyS(normalize(vec3(d.x, max(d.y, 0.0), d.z))), 1.0); gl_FragDepth = 0.9999999; return; }
  const float H = 0.40; float rb = 0.455 * AA, Rs = (rb * rb + H * H) / (2.0 * H), t = (uCam.y - WY - H) / -d.y, tb = (uCam.y - WY) / -d.y, hx = length(d.xz), px = t * 1.2 / uRes.y / max(-d.y, 0.02); vec3 N = vec3(0, 1, 0); vec2 id, c = vec2(0.0); float s0 = 0.0, hit = 0.0, th = tb; bool dome = false;
  if (t < 150.0) { float st_ = AA * 0.36 / hx, tt = t; for (int i = 0; i < ${t?22:14}; i++) { vec2 p = uCam.xz + d.xz * tt; vec2 ii; vec2 cc = cell(p, ii); float s = state(ii); float hh = H * mix(1.0, 0.16, smoothstep(0.0, 1.0, s)) * (1.0 + 0.35 * sin(min(s, 1.0) * PI)), R = (rb * rb + hh * hh) / (2.0 * hh); vec3 o_ = uCam - vec3(cc.x, WY + hh - R, cc.y); float b = dot(o_, d), q = b * b - dot(o_, o_) + R * R; if (q > 0.0) { float x = -b - sqrt(q); vec3 P = uCam + d * x; if (P.y >= WY - 0.001 && x < tb + 0.01) { th = x; dome = true; N = normalize(P - vec3(cc.x, WY + hh - R, cc.y)); id = ii; c = cc; s0 = s; break; } } tt += st_; if (tt > tb + st_) break; } }
  vec3 P = uCam + d * th; if (!dome) c = cell(P.xz, id); vec2 lp = P.xz - c; float lr = length(lp) / rb, hsh = h21(id + 0.5); float far_ = max(smoothstep(0.10, 0.55, px / AA * 1.4), smoothstep(4.0, 7.5, H * hx / -d.y / AA));
  if (!dome) { float a = texture(uNoise, vec3(P.x * 0.05, (P.z - uFlow) * 0.05, 0.4)).r, b = texture(uNoise, vec3(P.x * 0.17, (P.z - uFlow) * 0.17, 0.1)).g; N = normalize(vec3((a - 0.5) * 0.10 + (b - 0.5) * 0.10, 1.0, (b - 0.5) * 0.12)); float g = smoothstep(1.22, 1.0, lr); N = normalize(N + vec3(lp.x, 0.0, lp.y) / rb * -0.5 * g); }
  else if (s0 > 0.02) { vec2 q = lp * 2.2 + hsh * 60.0; float e = 0.05, n0 = fbm(q * 1.4), nx = fbm((q + vec2(e, 0)) * 1.4), ny = fbm((q + vec2(0, e)) * 1.4); N = normalize(N + vec3(-(nx - n0), 0.0, -(ny - n0)) / e * 0.75 * s0 * smoothstep(1.05, 0.7, lr)); } else N = normalize(N + (vec3(texture(uNoise, vec3(lp * 0.35 + hsh * 9.0, hsh)).r, 0.5, texture(uNoise, vec3(lp.yx * 0.35 + hsh * 5.0, hsh)).g) - 0.5) * 0.10);
  if (far_ > 0.0) { vec2 g = h22(floor(vec2(P.x, P.z - uFlow) / AA)) - 0.5; float sm = smoothstep(1.4, 0.35, px / AA); N = normalize(mix(N, normalize(vec3(g.x * 0.42 * sm, 1.0, g.y * 0.42 * sm)), far_)); }
  float nv = max(dot(N, -d), 0.02), F = 0.045 + 0.955 * pow(1.0 - nv, 5.0); F = mix(F, 0.10 + 0.22 * pow(1.0 - nv, 5.0), far_); vec3 R = reflect(d, N); R.y = abs(R.y) + 0.01; R = normalize(R); vec3 T = refract(d, N, 1.0 / 1.22); if (dot(T, T) < 0.1) T = d; float tz = (P.y - WY + 0.55) / max(-T.y, 0.12); vec2 bp = P.xz + T.xz * min(tz, 5.0) * (1.0 - far_); float sh = shadowAt(P, vec3(0, 1, 0), 0.006), shc = shadowAt(vec3(bp.x, WY, bp.y), vec3(0, 1, 0), 0.012);
  vec3 base = lagoon(bp); vec2 sd = normalize(-uSunD.xz) * rb; float cs = exp(-dot(bp - c - sd * 0.42, bp - c - sd * 0.42) / (rb * rb) * 7.0) * (1.0 - s0); vec3 col = base * (uSunC * (0.20 * shc + 0.42 * cs * shc) + uUp * 0.72); float rim = smoothstep(0.80, 0.99, lr) * smoothstep(1.14, 1.0, lr); col *= 1.0 - 0.38 * rim * (1.0 - far_); if (dome && s0 > 0.0) { float fr = fbm(lp * 5.0 + hsh * 30.0); col = mix(col, vec3(0.55, 0.68, 0.72) * (uSunC * 0.22 * sh + uUp * 0.8), s0 * (0.16 + 0.30 * smoothstep(0.45, 0.7, fr))); }
  float lod = 1.0 + 3.5 * far_; vec3 rf = pan(R, dome ? lod : 1.5) ; col = col * (1.0 - F * 0.8) + rf * F * (0.35 + 0.65 * sh); float w = mix(1500.0, 60.0, far_); col += sunRef(R, w) * sh * mix(9.0, 0.42, far_) * (dome ? 1.0 : 0.4); if (dome && s0 < 0.5) { vec3 bk = normalize(vec3(-N.x, N.y, -N.z)); vec3 R2 = reflect(d, bk); col += sunRef(normalize(vec3(R2.x, abs(R2.y), R2.z)), 420.0) * 1.1 * sh * (1.0 - far_); col += vec3(0.75, 0.9, 1.0) * pow(1.0 - nv, 2.5) * 0.16 * (1.0 - far_); }
  col += fireLight(P, N, vec3(0.30, 0.34, 0.34)); float hz = 1.0 - exp(-pow(th * 0.0032, 1.5)); col = mix(col, vec3(0.66, 0.86, 1.02), hz); o = vec4(col, 1.0); gl_FragDepth = depthOf(P); }`}));h.frustumCulled=!1,h.renderOrder=-5,h.material.depthFunc=nn,r.add(h);let d=t?420:160,f=new Float32Array(d*3),g=new Float32Array(d*3),x=new Float32Array(d),R=new gn;R.setAttribute("position",new Xe(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),R.setIndex([0,1,2,0,2,3]);let m=new jt(f,3),p=new jt(x,1);m.setUsage(Qn),p.setUsage(Qn),R.setAttribute("iP",m),R.setAttribute("iL",p),R.instanceCount=d;let b=new Ye(R,new st({glslVersion:ct,uniforms:l,transparent:!0,depthWrite:!1,vertexShader:"uniform mat4 projectionMatrix, viewMatrix; in vec3 position, iP; in float iL; out vec2 vQ; out float vA; void main() { vQ = position.xy; vA = iL; vec4 c = viewMatrix * vec4(iP, 1.0); c.xy += position.xy * (0.030 + 0.03 * fract(iP.x * 7.0)) * step(0.001, iL); gl_Position = projectionMatrix * c; }",fragmentShader:`${rt} in vec2 vQ; in float vA; layout(location = 0) out vec4 o; void main() { float r = length(vQ); if (r > 1.0) discard; float k = smoothstep(1.0, 0.7, r); vec3 n = vec3(vQ, sqrt(1.0 - r * r)); o = vec4((vec3(0.35, 0.55, 0.65) + uSunC * pow(max(dot(n, normalize(vec3(0.5, 0.6, 0.6))), 0.0), 30.0)) * k, k * (0.35 + 0.4 * r)) * sat(vA * 3.0); }`,blending:di,blendSrc:zn,blendDst:Xi}));b.frustumCulled=!1,r.add(b);let A=0,y={root:r,flow:0,lift:-.7,rate:.62,keepTap:!0,pops:0,pal:n({sunD:Tr(.72,.44,.34).normalize(),sunC:Tr(3.5,3.05,2.45),up:Tr(.4,.62,.95),dn:Tr(.1,.4,.46),fogC:Tr(.62,.8,.95),fogK:.0022,expo:.86,bloom:.045}),low:()=>Bo+.75},T=new Map,M=null,u=document.querySelector("#pops"),_=U=>(U%Ar+Ar)%Ar,P=0,E=(U,L,z)=>{let I=L-y.flow,V=null,F=9;for(let W of[Math.floor(I/Zi),Math.floor(I/Zi)+1]){let J=(W%2+2)%2*.5,K=Math.round(U/Us-J),se=U-(K+J)*Us,De=I-W*Zi,G=se*se+De*De;G<F&&(F=G,V=[K,W,(K+J)*Us,W*Zi+y.flow])}if(!V||Math.abs(V[0])>62||F>.62*Us*.62*Us)return!1;let k=_(V[1])*$i+V[0]+64;if(c[k])return!1;c[k]=1,T.set(k,0),y.pops++,i.sound.pop?.(V[2],V[3],z);for(let W=0;W<(z?3:8);W++){let J=A++%d,K=Math.random()*6.28,se=1.2+Math.random()*2.4;f.set([V[2]+Math.cos(K)*.4,Bo+.25,V[3]+Math.sin(K)*.4],J*3),g.set([Math.cos(K)*se,2.2+Math.random()*3.4,Math.sin(K)*se],J*3),x[J]=.5+Math.random()*.4}return!0};y.popAt=E;let D=0;return y.update=(U,L)=>{let z=Math.floor((46-y.flow)/Zi);(M===null||Math.abs(M-z)>200)&&(c.fill(0),T.clear(),M=z);let I=T.size>0;for(;M>z;){let F=_(M);c.fill(0,F*$i,F*$i+$i);for(let k of T.keys())(k/$i|0)===F&&T.delete(k);M--,I=!0}if(L.w===3){let F=L.pos.y;if(F<.9)for(let k=0;k<3;k++)Math.random()<U*24*(1.1-F*.5)&&E(L.pos.x+(Math.random()-.5)*3.6,L.pos.z+(Math.random()-.4)*2.2,!0);if(L.fire>.5){D=Math.min(70,D+U*80);for(let k=0;k<9;k++){let W=4+Math.random()*D;E(L.mouth.x+L.dir.x*W+(Math.random()-.5)*(2+W*.22),L.mouth.z+L.dir.z*W,!0)}}else D=0;L.rub&&L.nx!==void 0&&y.tap(i.rayAt(L.nx,L.ny),L)}for(let[F,k]of T){let W=k+U*7;W>=1?(c[F]=255,T.delete(F)):(c[F]=Math.max(1,W*255|0),T.set(F,W))}(I||T.size)&&(o.needsUpdate=!0);let V=y.flow-(y.pf??y.flow);y.pf=y.flow;for(let F=0;F<d;F++)if(x[F]>0){x[F]-=U,g[F*3+1]-=11*U;for(let k=0;k<3;k++)f[F*3+k]+=g[F*3+k]*U;f[F*3+2]+=Math.max(0,Math.min(4,V)),x[F]<0&&(x[F]=0)}m.needsUpdate=p.needsUpdate=!0,u&&y.pops!==P&&(P=y.pops,u.textContent=`${y.pops.toLocaleString("en")} popped`)},y.tap=U=>{if(U.d.y>-.01)return!1;let L=(Bo+.2-U.o.y)/U.d.y;return L<0||L>90?!1:(E(U.o.x+U.d.x*L,U.o.z+U.d.z*L),!0)},y}var gi=(i=0,e=0,t=0)=>new X(i,e,t),pn=4800/9184,pl=3.55,zo=-.62,Qi=.62,Bt=zo+pl-.06,Ou=[0,2,4,5,7,9,11],ko={0:-.09,1:.09,3:-.12,4:0,5:.12},Rr=i=>(i%7+7)%7;function Bu(i,e,t,n,s,r=0){let a=[],c=[],o=[],l=[-1,1],h=[[0,1,2],[1,2,0],[2,0,1]],d=[i/2,e/2,t/2],f=[];for(let m=0;m<=s;m++)f.push(-1,0);let g=[];for(let m=0;m<=s;m++)g.push([-1,-Math.cos(m/s*Math.PI/2*0+(1-m/s)*Math.PI/4*1),m/s]);let x=m=>{let p=[];for(let b=0;b<=s;b++)p.push(-m+n*(1-Math.tan((1-b/s)*Math.PI/4)));for(let b=0;b<=s;b++)p.push(m-n*(1-Math.tan(b/s*Math.PI/4)));return p};for(let[m,p,b]of h)for(let A of l){let y=x(d[m]),T=x(d[p]),M=a.length/3;for(let _ of T)for(let P of y){let E=[0,0,0];E[m]=P,E[p]=_,E[b]=A*d[b];let D=E.map((F,k)=>Math.max(-d[k]+n,Math.min(d[k]-n,F))),U=E.map((F,k)=>F-D[k]),L=Math.hypot(...U)||1,z=U.map(F=>F/L),I=D.map((F,k)=>F+z[k]*n),V=1-r*(I[1]+e/2)/e;a.push(I[0]*V+(1-V)*i*.12,I[1]-e/2,I[2]*(1-(1-V)*2)),c.push(z[0],z[1]+(Math.abs(z[1])<.9?r*1.2:0),z[2])}let u=y.length;for(let _=0;_<T.length-1;_++)for(let P=0;P<u-1;P++){let E=M+_*u+P;A>0?o.push(E,E+1,E+u,E+u,E+1,E+u+1):o.push(E,E+u,E+1,E+1,E+u,E+u+1)}}let R=new gn;return R.setAttribute("position",new Xe(new Float32Array(a),3)),R.setAttribute("normal",new Xe(new Float32Array(c),3)),R.setIndex(o),R}function ku(i){let{U:e,tier:t,pal:n}=i,s=new Pt,r={...e,uMirT:{value:null},uName:{value:null},uPool:{value:gi()},uWallH:{value:2.35}},a=`uniform sampler3D uNoise; uniform vec3 uPool;
vec3 hall(vec3 d) { float a = atan(d.x, -d.z), y = d.y; vec3 c = mix(vec3(0.016, 0.010, 0.012), vec3(0.004, 0.005, 0.010), smoothstep(-0.05, 0.6, y)); c += vec3(0.058, 0.024, 0.012) * exp(-pow((y - 0.05) * 5.0, 2.0)); c += vec3(0.020, 0.030, 0.060) * exp(-pow((y - 0.34) * 4.0, 2.0)) * (0.6 + 0.4 * sin(a * 3.0)); return c; }
vec3 bokeh(vec3 d) { vec3 c = vec3(0.0); float a = atan(d.x, -d.z), y = d.y; for (int i = 0; i < 4; i++) { float f = float(i), nc = 34.0 + f * 17.0, sc = nc / 6.2831853; vec2 p = vec2((a / 6.2831853 + 0.5) * nc, y * sc * 1.05 + f * 1.7 + sin(uT * 0.05 + f) * 0.1), ip = floor(p); ip.x = mod(ip.x, nc); vec2 h = h22(ip + f * 17.0); float r = 0.16 + 0.17 * h.x, l = length(fract(p) - 0.5 - (h - 0.5) * 0.30), k = step(0.80, h21(ip + 3.3 + f)) * smoothstep(0.62, 0.05, y) * smoothstep(-0.18, 0.02, y); float disc = smoothstep(r, r - 0.030, l) * (0.55 + 0.75 * smoothstep(r - 0.10, r - 0.02, l)); vec3 t = h.y < 0.62 ? vec3(1.0, 0.50, 0.16) : h.y < 0.85 ? vec3(1.0, 0.76, 0.46) : vec3(0.32, 0.50, 1.0); c += t * disc * k * (0.10 + 0.17 * h.x) * (0.85 + 0.15 * sin(uT * (0.6 + h.x) + h.y * 40.0)); } return c; }
vec3 soft(vec3 d) { vec2 q = d.y > 0.02 ? d.xz / d.y : vec2(99.0); vec2 b = abs(q - vec2(-0.45, 0.10)) - vec2(0.42, 1.6); float s = smoothstep(0.16, -0.10, max(b.x, b.y)); vec2 e = abs(q - vec2(1.35, -0.4)) - vec2(0.10, 2.6); s += 0.35 * smoothstep(0.10, -0.06, max(e.x, e.y)); return vec3(1.0, 0.86, 0.68) * s * 2.6 + hall(d) + bokeh(d) * 0.8; }
float pool(vec3 P) { float r = length((P.xz - uPool.xz) * vec2(1.0, 0.72)); return 0.035 + 0.965 * smoothstep(7.8, 1.6, r); }`,c=new Ye(i.fsq,new st({glslVersion:ct,uniforms:r,vertexShader:Jt,fragmentShader:`${rt}${Hn}${a} uniform float uMirX; void main() { vec3 d = ray(); if (uMirX > -900.0) d.x = -abs(d.x); vec3 c = hall(d) + bokeh(d); vec3 ax = normalize(vec3(-0.38, 0.86, 0.34)); vec3 s = uPool; vec3 w = uCam - s; float b = dot(d, ax), q = 1.0 - b * b, t = max((dot(w, d) * -1.0 + dot(w, ax) * b) / max(q, 0.02), 0.0); vec3 pt = uCam + d * t; float h = max(dot(pt - s, ax), 0.0), dist = length((pt - s) - ax * h), rr = 3.4 * max(1.0 - h / 26.0, 0.1); float cone = exp(-pow(dist / rr, 2.0) * 1.7) * exp(-h * 0.03) * smoothstep(-0.5, 1.5, h); float du = 0.65 + 0.7 * texture(uNoise, vec3(pt * 0.045 + vec3(0, -uT * 0.006, 0))).r; c += vec3(1.0, 0.76, 0.50) * cone * du * 0.060; o = vec4(c, 1.0); gl_FragDepth = 0.9999999; }`}));c.frustumCulled=!1,c.renderOrder=-5,c.material.depthFunc=nn,s.add(c);let o=G=>`uniform mat4 projectionMatrix, viewMatrix; uniform float uMirX; in vec3 position, normal; in vec3 iK; out vec3 vP, vN, vL; flat out float vI; void main() { vec3 p = position; vL = p; float a = iK.y * ${G?"0.072":"0.070"}; float px = ${(Bt+.5).toFixed(3)}; p.x += ${(G?Qi+(Bt-Qi)/2:zo+pl/2).toFixed(4)}; p.y += ${G?"0.285":"0.0"}; float dx = px - p.x; p.y -= sin(a) * dx; vN = normalize(normal + vec3(-sin(a), 0.0, 0.0) * step(0.5, normal.y)); p.z += iK.x; vP = p; vI = iK.z; vec3 e = p; if (uMirX > -900.0) e.x = 2.0 * uMirX - e.x; gl_Position = projectionMatrix * viewMatrix * vec4(e, 1.0); }`,l=G=>`${rt}${Gn}${a} uniform float uSide, uMirX; uniform vec3 uDrag; in vec3 vP, vN, vL; flat in float vI; layout(location = 0) out vec4 o;
void main() { if (uSide < 0.0 && vP.z > uGate.z) discard; vec3 N = normalize(vN), V = normalize(uCam - vP); if (uMirX > -900.0) { vec3 cm = uCam; cm.x = 2.0 * uMirX - cm.x; V = normalize(cm - vP); } float n = vn(vec2(vL.x * 3.0, vL.z * 40.0) + vI * 13.0), n2 = vn(vP.xz * vec2(2.3, 5.0)); N = normalize(N + vec3(n2 - 0.5, 0.0, n - 0.5) * ${G?"0.030":"0.012"}); vec3 alb = ${G?"vec3(0.010)":"mix(vec3(0.78, 0.735, 0.655), vec3(0.83, 0.80, 0.74), h11(vI)) * (0.965 + 0.05 * n)"}; float r = ${G?"0.30":"0.16"}, pl = pool(vP), sh = shadowAt(vP, N, 0.010); vec3 L = uSunD, H = normalize(L + V); float nl = max(dot(N, L), 0.0), nh = max(dot(N, H), 0.0), nv = max(dot(N, V), 0.02), F = 0.04 + 0.96 * pow(1.0 - nv, 5.0), a = r * r, D = a * a / (PI * pow(nh * nh * (a * a - 1.0) + 1.0, 2.0));
  float side = smoothstep(0.0, -0.28, vL.y), gap = N.y < 0.5 && abs(N.z) > 0.5 ? exp(vL.y * 9.0) : 1.0; vec2 q = vP.xz - uDrag.xz; float occ = 1.0 - 0.45 * exp(-dot(q * vec2(1.0, 0.62), q * vec2(1.0, 0.62)) * 0.55) * exp(-max(uDrag.y, 0.0) * 1.4); ${G?"float ao = mix(1.0, 0.45, side) * gap;":`float bk = smoothstep(${(Qi-.1).toFixed(2)}, ${(Qi+.35).toFixed(2)}, vP.x); float ao = (1.0 - 0.55 * bk) * gap * mix(1.0, 0.55, smoothstep(${(Bt-.7).toFixed(2)}, ${Bt.toFixed(2)}, vP.x));`}
  vec3 c = alb * (uSunC * nl * sh * 0.40 * pl + (mix(uDn, uUp, N.y * 0.5 + 0.5) + vec3(1.0, 0.8, 0.6) * 0.10 * pl) * ao * occ * (0.25 + 0.75 * pl)); ${G?"":"c += vec3(0.9, 0.55, 0.30) * 0.030 * pl * (1.0 - nl * sh) * ao;"} vec3 R = reflect(-V, N); c += soft(R) * F * ${G?"0.9":"0.75"} * ao * occ * (0.15 + 0.85 * pl) + uSunC * nl * sh * min(D, 14.0) * 0.012 * pl; c += fireLight(vP, N, alb * 0.75 + 0.02); vec3 v = vP - uCam; c = mix(c, hall(normalize(v)) , 1.0 - exp(-pow(length(v) * 0.030, 2.0))); o = vec4(c, 1.0); }`,h=t?168:120,d=Bu(pl,.62,pn-.016,.02,2),f=Bu(Bt-Qi,.4,pn*.56,.045,3,.17),g=new Float32Array(h*3),x=new Float32Array(h*3),R=new jt(g,3),m=new jt(x,3);R.setUsage(Qn),m.setUsage(Qn),d.setAttribute("iK",R),f.setAttribute("iK",m),d.instanceCount=h;let p=(G,ne)=>{let q=new Ye(G,new st({glslVersion:ct,uniforms:r,vertexShader:o(ne),fragmentShader:l(ne),side:yt}));return q.frustumCulled=!1,s.add(q),q};p(d,!1),p(f,!0);let b=document.createElement("canvas");b.width=1024,b.height=128;let A=b.getContext("2d");A.fillStyle="#000",A.fillRect(0,0,1024,128),A.fillStyle="#fff",A.font="500 74px Inter, system-ui, sans-serif",A.textAlign="center",A.textBaseline="middle";try{A.letterSpacing="14px"}catch{}A.fillText("CLOUD CINDER",512,66);let y=new ir(b);y.flipY=!1,y.anisotropy=8,r.uName.value=y;let T=[],M=[],u=[],_=(G,ne,q,we,he)=>{let fe=T.length/3;T.push(...G,...ne,...q,...we);for(let Be=0;Be<4;Be++)M.push(...he);u.push(fe,fe+1,fe+2,fe,fe+2,fe+3)},P=-62,E=34,D=2.35;_([Bt,-.5,P],[Bt,-.5,E],[Bt,D,E],[Bt,D,P],[-1,0,0]),_([Bt,D,P],[Bt,D,E],[Bt+.1,D+.06,E],[Bt+.1,D+.06,P],[-.55,.83,0]),_([Bt+.1,D+.06,P],[Bt+.1,D+.06,E],[Bt+3,D+.06,E],[Bt+3,D+.06,P],[0,1,0]);let U=zo-.05;_([U,-.3,P],[U,-.3,E],[U-.07,-.36,E],[U-.07,-.36,P],[-.5,.86,0]),_([U-.07,-.36,P],[U-.07,-.36,E],[U-.07,-2.6,E],[U-.07,-2.6,P],[-1,0,0]),_([U-.07,-2.6,P],[U-.07,-2.6,E],[U+.8,-2.7,E],[U+.8,-2.7,P],[0,-1,0]);let L=new Et;L.setAttribute("position",new Xe(new Float32Array(T),3)),L.setAttribute("normal",new Xe(new Float32Array(M),3)),L.setIndex(u);let z=new Ye(L,new st({glslVersion:ct,uniforms:r,side:yt,vertexShader:"uniform mat4 projectionMatrix, viewMatrix; in vec3 position, normal; out vec3 vP, vN; void main() { vP = position; vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:`${rt}${Gn}${a} uniform sampler2D uMirT, uName; uniform float uSide; in vec3 vP, vN; layout(location = 0) out vec4 o;
void main() { if (uSide < 0.0 && vP.z > uGate.z) discard; vec3 N = normalize(vN), V = normalize(uCam - vP); float w = texture(uNoise, vec3(vP.yz * 0.05, 0.3)).r - 0.5, w2 = texture(uNoise, vec3(vP.yz * 0.021, 0.7)).g - 0.5; vec3 Nb = normalize(N + vec3(0.0, w2 * 0.010, w * 0.010)); float nv = max(dot(Nb, V), 0.02), F = 0.05 + 0.95 * pow(1.0 - nv, 5.0); vec3 R = reflect(-V, Nb); float pl = pool(vP); vec3 c = vec3(0.0025, 0.002, 0.002) * (1.0 + 3.0 * pl); bool face = vN.x < -0.9 && vP.x > 0.0;
  if (face) { vec2 uv = gl_FragCoord.xy / uRes + vec2(w * 0.006, w2 * 0.010); vec3 m = texture(uMirT, uv).rgb * 0.5 + texture(uMirT, uv + vec2(0.0012, 0.001)).rgb * 0.25 + texture(uMirT, uv - vec2(0.0012, 0.001)).rgb * 0.25; c += m * mix(F, 1.0, 0.30); float felt = smoothstep(0.10, 0.06, vP.y) ; vec3 fc = vec3(0.16, 0.008, 0.010) * (0.6 + 0.7 * vn(vP.zy * 60.0)) * (0.05 + pl); c = mix(c, fc, felt); float z = vP.z - uFlow, s = mod(z + 12.0, 24.0) - 12.0; vec2 q = vec2(s / 3.4 + 0.5, (1.52 - vP.y) / 0.425 + 0.5); if (q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0) { float t = texture(uName, q).r; vec3 g = vec3(1.0, 0.66, 0.28) * (0.10 + 0.9 * pl) * (0.30 + 1.2 * pow(sat(0.5 + 0.5 * sin(vP.z * 1.3 + V.z * 5.0)), 4.0)) * 0.55; c = mix(c, g, t); } }
  else c += soft(R) * F * (0.2 + 0.8 * pl) + uSunC * pow(max(dot(N, normalize(uSunD + V)), 0.0), 200.0) * 0.25 * pl; c += fireLight(vP, N, vec3(0.02)); vec3 v = vP - uCam; c = mix(c, hall(normalize(v)), 1.0 - exp(-pow(length(v) * 0.030, 2.0))); o = vec4(c, 1.0); }`}));z.frustumCulled=!1,s.add(z);let I={root:s,flow:0,mirrorX:Bt,mirrors:r.uMirT,solo:G=>{z.visible=!G},floor:0,lift:2.3,pace:2*pn/1.2,walk:2,keepTap:!0,pal:n({sunD:gi(-.38,.86,.34).normalize(),sunC:gi(3.4,2.75,2.05),up:gi(.115,.105,.12),dn:gi(.11,.08,.06),fogC:gi(.012,.008,.009),fogK:.02,expo:1.12,bloom:.07})},V=new Map,F=new Map,k=["toe.L","toe.R","hand.L","hand.R"],W=gi(),J={};I.midi=(G,ne)=>{let q=Math.round(-I.flow/pn/7)*7,we=G-q,he=Math.floor(we/7);return 60+12*Math.max(-2,Math.min(2,he))+Ou[Rr(G)]+(ne?1:0)};let K=(G,ne,q,we,he)=>{if((F.get(G)||0)<=0){i.sound.key?.(he?60+12*Math.floor((q%14+14)%14/7)+Ou[Rr(q)]:I.midi(q,we),ne);let fe=q*pn+(we?pn/2:0)+I.flow;for(let Be=0;Be<2;Be++)i.fire.spark(gi(Qi+.2+Math.random()*.8,we?.35:.08,fe),gi((Math.random()-.5)*.3,.9+Math.random()*.8,(Math.random()-.5)*.3),1.6+Math.random()*1.6,.007+Math.random()*.008,.9)}F.set(G,.12)};I.update=(G,ne)=>{r.uPool.value.set(0,0,ne.pos.z);let q=ne.w===4&&ne.ground;for(let fe of k){i.rig.joint(fe,W);let Be=W.y<I.floor+(fe[0]==="t"?.105:.2);if(q&&Be&&ne.air<.12){J[fe]||(J[fe]="w"+Math.round((W.z-I.flow)/pn));let ye=J[fe];K(ye,.55,+ye.slice(1),!1,!0)}else J[fe]=null}I.hit&&(K(I.hit.id,.8,I.hit.k,I.hit.b),ne.rub||(I.hit=null));for(let[fe,Be]of F){let ye=Be-G;ye<=0?F.delete(fe):F.set(fe,ye)}for(let fe of new Set([...V.keys(),...F.keys()])){let Be=V.get(fe)||0,ye=F.has(fe)?1:0,nt=Be+(ye-Be)*(1-Math.exp(-G*(ye?34:15)));nt<.004&&!ye?V.delete(fe):V.set(fe,nt)}let we=Math.floor((-52-I.flow)/pn),he=0;for(let fe=0;fe<h;fe++){let Be=we+fe;g.set([Be*pn+I.flow,V.get("w"+Be)||0,Rr(Be)+1],fe*3);let ye=Rr(Be);ye in ko&&x.set([(Be+.5+ko[ye])*pn+I.flow,V.get("b"+Be)||0,ye+1],he++*3)}f.instanceCount=he,R.needsUpdate=m.needsUpdate=!0,ne.rub&&ne.nx!==void 0&&ne.w===4&&I.tap(i.rayAt(ne.nx,ne.ny),ne)},I.tap=G=>{let ne=(.285-G.o.y)/G.d.y;if(ne>0){let q=G.o.x+G.d.x*ne,we=G.o.z+G.d.z*ne-I.flow;if(q>Qi&&q<Bt){let he=Math.round(we/pn-.5);for(let fe of[he,he-1,he+1]){let Be=Rr(fe);if(Be in ko&&Math.abs(we-(fe+.5+ko[Be])*pn)<pn*.29)return I.hit={id:"b"+fe,k:fe,b:!0},!0}}}if(ne=-G.o.y/G.d.y,ne>0){let q=G.o.x+G.d.x*ne,we=G.o.z+G.d.z*ne-I.flow;if(q>zo-.1&&q<Bt&&Math.abs(we+I.flow)<30){let he=Math.round(we/pn);return I.hit={id:"w"+he,k:he,b:!1},!0}}return!1};let se={KeyA:0,KeyS:1,KeyD:2,KeyF:3,KeyG:4,KeyH:5,KeyJ:6,KeyK:7,KeyL:8},De={KeyW:0,KeyE:1,KeyT:3,KeyY:4,KeyU:5};return I.key=(G,ne)=>{if(G.ctrlKey||G.metaKey||G.altKey)return!1;let q=Math.round(-I.flow/pn/7)*7;return G.code in se?(I.hit={id:"w"+(q+se[G.code]),k:q+se[G.code],b:!1},!0):G.code in De?(I.hit={id:"b"+(q+De[G.code]),k:q+De[G.code],b:!0},!0):!1},I}var Cr=(i=0,e=0,t=0)=>new X(i,e,t),Xg=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),zu=(i,e,t)=>{let n=Xg((t-i)/(e-i));return n*n*(3-2*n)},ml=(i,e,t)=>i+(e-i)*t,gl=i=>({sunD:Cr(0,1,0),sunC:Cr(1,1,1),up:Cr(.1,.1,.1),dn:Cr(.05,.05,.05),fogC:Cr(),fogK:1e-4,fogS:0,...i});function Hu(i,e,t){let n=i.peaks,s=(r,a)=>r.map((c,o)=>ml(c,a[o],t));e.sunD.set(n.sun.x,ml(.02,.15,t),n.sun.z).normalize(),e.sunC.set(...s([.3,.085,.03],[6.2,2.95,1.25])),e.up.set(...s([.018,.03,.072],[.155,.195,.345])),e.dn.set(...s([.01,.012,.024],[.23,.15,.135])),e.fogC.set(...s([.03,.035,.06],[.45,.3,.24])),e.fogK=35e-5,e.expo=ml(2.1,1.02,t),e.bloom=.06,n.own.uDay.value=t}async function Gu(i){let{peaks:e}=i;e.own.uOff.value.set(431/1024*2400+1.2,720/1024*2400+1.2);let n=Lu(i);e.root.add(n.root);let s=n.y,r={root:e.root,pal:gl(),flow:0,nest:s,vol:1,fall:d=>s*(1-zu(.118,.175,d)),before(d){e.own.uPath.value=this.gone?-1e6:48,Hu(i,this.pal,this.day||0),n.root.position.z=this.flow,n.root.updateMatrixWorld(!0),n.show(!this.gone&&this.flow<900)},update(d,f){this.day=zu(.055,.205,f.sp)*.92,n.update(d,f)},low(d){return this===i.first?e.at(d.x,d.z,this.flow)+1.2:void 0}};i.first=r;let a={root:e.root,pal:gl(),flow:1400,vol:1,lift:.6,heading:0,before(){e.own.uPath.value=-1e6,Hu(i,this.pal,1),this.pal.up.multiplyScalar(1.7),this.pal.dn.multiplyScalar(1.9),n.show(!1)},update(){}};i.pal=gl;let c=await Du(i);i.tick(1);let o=Fu(i),l=await Uu(i);i.tick(1);let h=ku(i);return[r,c,o,l,h,a]}var vl={roar:[.12,4.4715],roar2:[4.7115,3.6781],crack:[8.5097,2.4529],wing0:[11.0825,.5655],wing1:[11.768,.5652],wing2:[12.4532,.5652],fire:[13.1384,4],wind:[17.2584,6],beat:[23.3784,.726],rush:[24.2244,2.1517],boom:[26.4961,2.2423],pop0:[28.8584,.1196],pop1:[29.098,.1194],pop2:[29.3374,.1238],pop3:[29.5812,.1228],pop4:[29.8241,.1248],pop5:[30.0689,.1217]},xl={36:[.12,3.3294],42:[3.5694,3.318],48:[7.0074,3.2894],54:[10.4168,3.2614],60:[13.7982,3.2876],66:[17.2058,3.2516],72:[20.5773,3.2456],78:[23.943,3.2361],84:[27.2991,3.187]};var Os=(i,e)=>i+Math.random()*(e-i),Pr=(i,e=0,t=1)=>Math.min(t,Math.max(e,i));var Ho=["hatch","lantern","pulse","pop",null,"dawn"],Kg=[.62,.62,.7,.55,0,.66],jg=[.03,.03,.03,9,0,20.6],Go=class{constructor(){this.on=!1,this.want=[],this.t=0,this.bufs={},this.src={},this.seen={}}get live(){return!!this.c&&this.on&&this.c.state==="running"}enable(e){this.on=e,e&&!this.c&&this.make(),this.c&&(e&&this.c.resume().then(()=>this.told?.()).catch(()=>{}),this.out.gain.cancelScheduledValues(0),this.out.gain.setTargetAtTime(e?.9:0,this.c.currentTime,e?.05:.08),this.told?.())}rest(e){this.c&&this.on&&(e?this.c.suspend().catch(()=>{}):this.c.resume().catch(()=>{}))}make(){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.c=new e({latencyHint:"interactive"}),n=(o,l)=>{let h=t.createGain();return h.gain.value=o,h.connect(l),h};t.onstatechange=()=>this.told?.();let s=t.createDynamicsCompressor();s.threshold.value=-9,s.ratio.value=8,s.attack.value=.004,s.release.value=.18,s.connect(t.destination),this.out=n(0,s),this.duck=n(1,this.out),this.music=t.createBiquadFilter(),this.music.type="lowpass",this.music.frequency.value=18e3,this.music.connect(this.duck),this.an=t.createAnalyser(),this.an.fftSize=2048,this.an.smoothingTimeConstant=.55,this.an.minDecibels=-84,this.an.maxDecibels=-22,this.music.connect(this.an),this.fd=new Uint8Array(1024),this.sfx=n(1,this.out);let r=Math.floor(t.sampleRate*2.6),a=t.createBuffer(2,r,t.sampleRate);for(let o=0;o<2;o++){let l=a.getChannelData(o),h=0;for(let d=0;d<r;d++){let f=d/t.sampleRate;h+=(Os(-1,1)-h)*(.55*Math.exp(-f*1.6)+.06),l[d]=h*Math.exp(-f*2.3)*Math.min(1,f*90)}}this.rev=t.createConvolver(),this.rev.buffer=a,this.rev.connect(this.out),this.toRev=n(.55,this.rev);let c=(o,l)=>fetch(l).then(h=>{if(!h.ok)throw 0;return h.arrayBuffer()}).then(h=>t.decodeAudioData(h)).then(h=>{this.bufs[o]=h}).catch(()=>{});this.load=o=>{!o||this.seen[o]||(this.seen[o]=1,c(o,`a/${o}.mp3`))},c("fx","a/fx.mp3").then(()=>this.loops()),c("piano","a/piano.mp3"),this.load(Ho[this.w??0])}play(e,t=1,n=1,s=0,r=0,a=0){let c=this.bufs.fx;if(!this.live||!c)return null;let o=this.c,[l,h]=vl[e],d=o.createBufferSource(),f=o.createGain();d.buffer=c,d.playbackRate.value=n,f.gain.value=t,d.connect(f);let g=f;if(s&&o.createStereoPanner){let x=o.createStereoPanner();x.pan.value=Pr(s,-1,1),f.connect(x),g=x}if(g.connect(this.sfx),r){let x=o.createGain();x.gain.value=r,g.connect(x),x.connect(this.toRev)}return d.start(o.currentTime+a,l,h),d}loops(){let e=this.c,t=this.bufs.fx;if(!t)return;let n=(s,r)=>{let[a,c]=vl[s],o=e.createBufferSource(),l=e.createGain(),h=e.createBiquadFilter();return o.buffer=t,o.loop=!0,o.loopStart=a+.03,o.loopEnd=a+c+.03,h.type="lowpass",h.frequency.value=r,l.gain.value=0,o.connect(h),h.connect(l),l.connect(this.sfx),o.start(0,a+.03),{g:l,l:h,s:o}};this.fire=n("fire",5e3),this.air=n("wind",700)}tune(e,t){let n=this.c,s=n.currentTime;Ho.forEach((r,a)=>{if(!r)return;let c=this.bufs[r],o=this.src[r],l=a===e?Kg[a]*(a===0&&this.egg?1.45:1):0;if(l&&c&&!o){let h=n.createBufferSource(),d=n.createGain();h.buffer=c,h.loop=!0,h.loopStart=.03,h.loopEnd=c.duration-.05,d.gain.value=0,h.connect(d),d.connect(this.music),h.start(0,jg[a]),o=this.src[r]={n:h,g:d,v:0}}if(o&&(o.v!==l&&(o.v=l,o.off=l?0:s+3,o.g.gain.cancelScheduledValues(s),o.g.gain.setTargetAtTime(l,s,l?.28:.6)),!l&&s>o.off)){try{o.n.stop()}catch{}o.g.disconnect(),delete this.src[r],Math.abs(a-e)>1&&(delete this.bufs[r],this.seen[r]=0)}}),this.music.frequency.setTargetAtTime(t?700:18e3,s,.12)}update(e,t){if(this.t+=e,this.w=t.w,this.egg=t.sp<.05,!this.c)return;let n=this.c.currentTime;if(this.live&&(this.load(Ho[t.w]),this.t%1<e&&this.load(Ho[t.w+(t.w===3?2:1)]),this.tune(t.w,t.gd!==null&&t.gd<26&&t.gd>2)),this.fire){let s=t.fire>.1?t.fire:0;this.fire.g.gain.setTargetAtTime(s*.62,n,s?.05:.14),this.fire.l.frequency.setTargetAtTime(900+5200*s,n,.08);let r=t.air*(.1+.16*Pr(Math.abs(t.vel)*6)+.12*t.rush);this.air.g.gain.setTargetAtTime(t.w===4?r*.3:r,n,.25),this.air.l.frequency.setTargetAtTime(420+900*Pr(Math.abs(t.vel)*6)+900*t.rush,n,.2)}if(t.tip!==void 0){let s=(t.tip-(this.tip??t.tip))/Math.max(e,.001);this.tip=t.tip,s<-5.5&&!this.dn&&t.air>.25&&(this.dn=!0,this.play("wing"+(Math.random()*3|0),.34*Pr(-s/14,.35,1),Os(.88,1.1),0,.05)),s>0&&(this.dn=!1)}if(t.sp<.058&&t.w===0){let s=Math.sin(t.t*2.6)>.95;s&&!this.b&&this.play("beat",.35+6*t.sp,1+t.sp*2,0,.1),this.b=s}}spectrum(e){if(!this.live||!this.src.pulse)return this.lo=null,!1;this.an.getByteFrequencyData(this.fd);let t=e.length,n=0;for(let s=0;s<t;s++){let r=1.5*Math.pow(300,s/t),a=Math.max(r+1,1.5*Math.pow(300,(s+1)/t)),c=0;for(let l=Math.floor(r);l<a;l++)c=Math.max(c,this.fd[Math.min(1023,l)]);let o=c/255*(.82+.45*s/t);this.lo||(this.lo=new Float32Array(t).fill(-1)),this.lo[s]<0&&(this.lo[s]=o*.8),this.lo[s]+=(o-this.lo[s])*(o<this.lo[s]?.02:.006),e[s]=Pr((o-this.lo[s]*.9)*2.1+o*o*.22)*(.6+.4*Math.min(1,s/14)),n+=e[s]}return n>.4}roar(e){if(this.play(e?"roar":"roar2",e?.95:.6,Os(.95,1.04),0,.25)){let n=this.duck.gain,s=this.c.currentTime;n.cancelScheduledValues(s),n.setTargetAtTime(.38,s,.08),n.setTargetAtTime(1,s+2,.6)}}crack(){this.play("crack",1,1,0,.3)}rush(){this.play("rush",.7,Os(.95,1.08),0,.2)}hit(){this.play("boom",.75,Os(.95,1.1),0,.1)}pop(e,t,n){let s=performance.now();if(n&&s-(this.lp||0)<45)return;this.lp=s;let r=Math.hypot(e,t);this.play("pop"+(Math.random()*6|0),(n?.2:.62)/(1+r*.03),Os(.82,1.28),e*.07,.04)}word(e){if(!this.live)return;let t=this.c,n=t.currentTime,s=523.25*2**([0,2,5,7,9,12,14,17][e%8]/12);[[1,.075,1.5],[2.01,.028,.9],[3.9,.012,.35]].forEach(([r,a,c])=>{let o=t.createOscillator(),l=t.createGain();o.frequency.value=s*r,l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(a,n+.006),l.gain.exponentialRampToValueAtTime(1e-4,n+c),o.connect(l),l.connect(this.sfx),l.connect(this.toRev),o.start(n),o.stop(n+c+.05)})}key(e,t=.6){let n=this.bufs.piano;if(!this.live||!n)return;let s=Object.keys(xl).reduce((x,R)=>Math.abs(R-e)<Math.abs(x-e)?R:x),[r,a]=xl[s],c=this.c,o=c.createBufferSource(),l=c.createGain(),h=c.createBiquadFilter(),d=c.currentTime,f=2**((e-s)/12);o.buffer=n,o.playbackRate.value=f,h.type="lowpass",h.frequency.value=1800+7e3*t,l.gain.setValueAtTime(t*.8,d),l.gain.setTargetAtTime(0,d+1.5,.45),o.connect(h),h.connect(l),l.connect(this.sfx);let g=c.createGain();g.gain.value=.42,l.connect(g),g.connect(this.toRev),o.start(d,r,a)}};var Li=i=>document.querySelector(i),_l=document.documentElement,bl=new URLSearchParams(location.search),qt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Gt=(i,e,t)=>{let n=qt((t-i)/(e-i));return n*n*(3-2*n)},Ir=(i,e,t)=>i+(e-i)*t,Tt=(i=0,e=0,t=0)=>new X(i,e,t),Vo=matchMedia("(pointer: coarse)").matches,Vu=matchMedia("(prefers-reduced-motion: reduce)").matches,Wu=0,vi=(i=1)=>{Wu+=i;let e=Li("#load i");e&&(e.style.transform=`scaleX(${Math.min(1,Wu/22)})`)},Ku=()=>{_l.classList.add("flat","ready")},Wo=[.262,.392,.532,.668],Di=[[0,24,7,8.6,0,.1,34,0,0],[.045,30,5,6.4,0,0,34,0,0],[.068,62,7,10,0,.6,38,0,0],[.092,128,3,9.5,0,.8,40,0,.28],[.112,142,2,12,0,1.6,44,0,.1],[.135,74,-4,15,0,.6,46,0,0],[.165,34,7,14,0,0,46,0,.3],[.195,-52,9,11.5,0,0,44,0,-.3],[.222,-8,7,13,0,.5,46,0,0],[.25,0,5,11,0,.6,50,0,0],[.272,0,5,9.5,0,.4,54,0,0],[.3,30,4,9.6,0,.5,44,0,.36],[.33,66,2,8.6,0,.3,42,0,.34],[.356,-22,18,11.5,0,-.5,48,0,0],[.38,0,6,11,0,.6,50,0,0],[.402,0,5,9.5,0,.4,54,0,0],[.43,-28,7,14,0,1.6,50,0,-.34],[.465,-64,3,12,0,1.4,46,0,-.32],[.495,18,24,17,0,-.5,50,0,0],[.52,0,6,11,0,.6,50,0,0],[.542,0,5,9.5,0,.4,54,0,0],[.57,32,15,14,0,-.4,44,0,.34],[.605,74,7,12,0,0,40,0,.32],[.632,-14,26,16,0,-.5,48,0,0],[.656,0,7,11,0,.6,50,0,0],[.68,-10,8,10.5,0,.4,52,0,0],[.708,-58,9,8.6,0,.1,40,0,-.32],[.745,-106,7,8.2,0,.1,38,0,-.32],[.775,-152,6,8.8,0,.7,40,0,0],[.803,-174,3,7.4,0,1,44,0,0],[.815,-176,3,6.6,0,1,44,0,0],[.835,18,8,17,0,0,46,0,0],[.87,-36,5,14,0,0,44,0,0],[.905,6,6,13,0,.5,46,0,0],[.945,0,3.5,14.5,0,-1,40,0,0],[1,0,3,14.5,0,-1.1,40,0,0]],qu=Di.map((i,e)=>{let t=Di[Math.max(0,e-1)],n=Di[Math.min(Di.length-1,e+1)];return i.map((s,r)=>r?(n[r]-t[r])/(n[0]-t[0]):0)});function Yg(i){let e=0;for(;e<Di.length-2&&Di[e+1][0]<=i;)e++;let t=Di[e],n=Di[e+1],s=n[0]-t[0],r=qt((i-t[0])/s),a=r*r,c=a*r;return t.map((o,l)=>(2*c-3*a+1)*o+(c-2*a+r)*s*qu[e][l]*.8+(3*a-2*c)*n[l]+(c-a)*s*qu[e+1][l]*.8)}var Xu=(i,e)=>{let t=i-e;if(t<-.056||t>.022)return null;let n=[[-.056,330],[-.04,78],[-.026,50],[-.014,38],[-.004,9],[0,0],[.008,-13],[.022,-46]],s=0;for(;s<n.length-2&&n[s+1][0]<=t;)s++;let r=n[s],a=n[s+1],c=(t-r[0])/(a[0]-r[0]);return Ir(r[1],a[1],s===0?1-(1-c)**3:c)};async function Jg(){let i=Li("#c"),e=new Co({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,depth:!1}),t=e.getContext();if(!t.getExtension("EXT_color_buffer_float")&&!t.getExtension("EXT_color_buffer_half_float"))throw 0;e.autoClear=!1,e.outputColorSpace=Hi,it.enabled=!1,t.getExtension("OES_texture_float_linear");let n=t.getExtension("WEBGL_debug_renderer_info"),s=n?String(t.getParameter(n.UNMASKED_RENDERER_WEBGL)):"";if(/swiftshader|llvmpipe|basic render/i.test(s)&&!bl.has("soft"))throw 0;let r=bl.has("tier")?+bl.get("tier"):Vo?0:/intel|uhd|iris|radeon\(tm\) graphics|vega/i.test(s)?1:2,a=[{px:1e6,msaa:2,fire:150,sparks:500,steps:44,vol:.4,sh:512,lod:1},{px:15e5,msaa:4,fire:200,sparks:900,steps:56,vol:.4,sh:1024,lod:1},{px:38e5,msaa:4,fire:340,sparks:1800,steps:84,vol:.5,sh:2048,lod:0}][r],c="a/",o=(O,ee={})=>new Promise((de,ce)=>{let Ee=new Image;Ee.onload=()=>{if(ee.raw)return vi(),de(Ee);let le=new Kt(Ee);le.flipY=!1,le.premultiplyAlpha=!1,le.generateMipmaps=ee.mip!==!1,le.minFilter=le.generateMipmaps?sn:gt,le.magFilter=gt,le.wrapS=le.wrapT=ee.wrap?Dt:Rn,le.anisotropy=8,le.needsUpdate=!0,vi(),de(le)},Ee.onerror=ce,Ee.src=O}),l=O=>fetch(c+O).then(ee=>{if(!ee.ok)throw 0;return ee.arrayBuffer()}).then(ee=>(vi(3),ee)),[h,d,f,g,x,R,m,p,b,A,y,T]=await Promise.all([l("dragon.bin"),o(c+"body.webp"),o(c+"body_n.webp",{mip:!1}),o(c+"wing.webp"),o(c+"wing_n.webp",{mip:!1}),o(c+"peaks_h.webp",{raw:1}),o(c+"peaks_n.webp",{mip:!1}),o("../a/n.webp",{raw:1}),...["tp","mp","ft","pl"].map(O=>o(c+O+".webp")),document.fonts?.ready]),M=(()=>{let O=document.createElement("canvas");O.width=p.width,O.height=p.height;let ee=O.getContext("2d",{willReadFrequently:!0});ee.drawImage(p,0,0);let de=ee.getImageData(0,0,O.width,O.height).data,ce=new Uint8Array(64**3*2);for(let le=0;le<64;le++)for(let Oe=0;Oe<64;Oe++)for(let Fe=0;Fe<64;Fe++){let je=(le*64+Oe)*64+Fe;for(let St=0;St<2;St++)ce[je*2+St]=de[((St*512+(le>>3)*64+Oe)*O.width+(le&7)*64+Fe)*4]}let Ee=new bs(ce,64,64,64);return Ee.format=Dn,Ee.type=kt,Ee.minFilter=sn,Ee.generateMipmaps=!0,Ee.magFilter=gt,Ee.wrapS=Ee.wrapT=Ee.wrapR=Dt,Ee.unpackAlignment=1,Ee.needsUpdate=!0,Ee})(),u=O=>({value:O}),_={uT:u(0),uFlow:u(0),uFire:u(0),uHeat:u(0),uCam:u(Tt()),uSunD:u(Tt(0,1,0)),uSunC:u(Tt()),uUp:u(Tt()),uDn:u(Tt()),uFogC:u(Tt()),uFogK:u(new dt),uFireP:u(Tt()),uFireD:u(Tt(0,0,-1)),uGate:u(Tt(0,0,-1e5)),uRes:u(new He),uSide:u(0),uMirror:u(-999),uMirX:u(-999),uShadow:u(0),uShM:u(new ht),uShT:u(null),uShOn:u(1),uNoise:u(M),uIVP:u(new ht),uVP:u(new ht),uDrag:u(Tt()),uTouch:u(new dt(0,0,0,-1)),uMus:u(null)},P=await mu(h),E=new Do(P);vi();let D={body:d,wing:g,bodyN:No(e,f,4,r?2048:1024),wingN:No(e,x,3,1024)},U=No(e,m,4,1024),L=await Pu(R),z=gu(P,E,_,D,a.lod);vi();let I=new yn;I.matrixAutoUpdate=!1;let V=Iu(_,L,U,r);I.add(V.root,z);let F=new Fo(_,a.fire,a.sparks);I.add(F.o,F.so);let k=new hn(45,1,.25,6e3),W=new Go,J={U:_,tier:r,touch:Vo,renderer:e,scene:I,cam:k,pic:o,base:c,tick:vi,noise:M,H:L,hn:U,sound:W,fire:F,rig:E,dragon:z,V:Tt,peaks:V,fsq:V.root.children[0].geometry},K=await Gu(J);K.forEach(O=>{O.root&&!O.root.parent&&I.add(O.root)});let se=[[b,11.2,25.1,[.35,.55,1.6]],[A,11.2,24.9,[.25,1.1,.75]],[y,11.4,24.8,[.3,1.2,1.25]],[T,30,13.6,[1.6,.85,.22]]].map(([O,ee,de,ce])=>{let Ee=bu(_,{w:ee,h:de,app:O,tint:ce});return I.add(Ee.root),Ee}),De=Wt,G={minFilter:gt,magFilter:gt,type:De,depthBuffer:!1,generateMipmaps:!1},ne=(O,ee,de={})=>new Lt(Math.max(2,O|0),Math.max(2,ee|0),{...G,...de}),q=null,we=0,he=0,fe=1,Be=new Lt(a.sh,a.sh,{minFilter:mt,magFilter:mt,depthTexture:new Ln(a.sh,a.sh,wn)});_.uShT.value=Be.depthTexture;let ye=new Ss(-7,7,7,-7,.1,40),nt=J.fsq,xt=new yn,Ze=new Ye(nt);Ze.frustumCulled=!1,xt.add(Ze);let Nt=new Sn,ft=(O,ee)=>{Ze.material=O,e.setRenderTarget(ee),e.render(xt,Nt)},It={uMain:u(null),uVol:u(null),uDepL:u(null),uDep:u(null),uNF:u(new He(k.near,k.far)),uVolS:u(new He),uHasV:u(0)},bt=_u(It),mn=yu(It),Ft={uSrc:u(null)},$t=Mu(Ft),Xt={uSrc:u(null),uPx:u(new He),uFirst:u(0)},an=Su(Xt),H={uSrc:u(null),uPx:u(new He),uAmt:u(1)},on=wu(H),at={..._,uSrc:u(null),uBloom:u(null),uFadeIn:u(0),uAsp:u(1),uExpo:u(1),uBloomK:u(.09),uRush:u(0),uRushC:u(new He(.5,.5)),uLow:u(0),uWipe:u(0),uFx:u(r?1:0),uCap:u(new He),uGrade:u(Tt(1,1,1))},_t=Eu(at),be=new st({glslVersion:ct,vertexShader:Jt,fragmentShader:Cu(a.steps),uniforms:{...V.own,uDep:It.uDep,uSea:u(1)},depthTest:!1,depthWrite:!1});function Rt(O){let ee=innerWidth,de=innerHeight,ce=Math.min(devicePixelRatio||1,2),Ee=ce*Math.min(1,Math.sqrt(a.px/(ee*de*ce*ce)))*fe,le=Math.round(ee*Ee),Oe=Math.round(de*Ee);if(q&&q.w===le&&q.h===Oe&&!O)return;we=ee,he=de,q&&q.all.forEach(et=>{et.depthTexture?.dispose(),et.dispose()}),e.setPixelRatio(1),e.setSize(le,Oe,!1);let Fe=et=>ne(le,Oe,{samples:et,depthBuffer:!0,depthTexture:new Ln(le,Oe,Yt)});q={w:le,h:Oe,main:Fe(a.msaa),next:Fe(r>1?2:0),lin:ne(le,Oe,{format:pi,type:t.getExtension("EXT_color_buffer_float")?Yt:Wt,minFilter:mt,magFilter:mt}),vol:ne(le*a.vol,Oe*a.vol),hdr:ne(le,Oe),hdrN:ne(le,Oe),mir:ne(le*.5,Oe*.5,{depthBuffer:!0}),bl:[]};let je=le,St=Oe;for(let et=0;et<6;et++)je>>=1,St>>=1,q.bl.push([ne(je,St),ne(je,St)]);q.all=[q.main,q.next,q.lin,q.vol,q.hdr,q.hdrN,q.mir,...q.bl.flat()],k.aspect=ee/de,at.uAsp.value=ee/de,K.forEach(et=>et.size?.(q))}let ze=O=>{let ee=O.pal;_.uSunD.value.copy(ee.sunD),_.uSunC.value.copy(ee.sunC),_.uUp.value.copy(ee.up),_.uDn.value.copy(ee.dn),_.uFogC.value.copy(ee.fogC),_.uFogK.value.set(ee.fogK,ee.fogS||0,0,0),_.uFlow.value=O.flow},We=O=>{K.forEach(ee=>{ee.root.visible=ee.root===O.root})},C=new lt(0);function S(O,ee,de,ce,Ee){if(O.before?.(v),ze(O),We(O),z.visible=(ce===0||v.cross)&&!v.hide,_.uSide.value=ce,_.uRes.value.set(q.w,q.h),O.mirrors){let le=O.mirrorX!==void 0?_.uMirX:_.uMirror;le.value=O.mirrorX??O.mirror,O.solo?.(!0);let Oe=[F.o.visible,se.map(Fe=>Fe.root.visible)];se.forEach(Fe=>{Fe.root.visible=!1}),_.uRes.value.set(q.mir.width,q.mir.height),e.setRenderTarget(q.mir),e.setClearColor(C,0),e.clear(),e.render(I,k),le.value=-999,_.uRes.value.set(q.w,q.h),O.solo?.(!1),se.forEach((Fe,je)=>{Fe.root.visible=Oe[1][je]}),O.mirrors.value=q.mir.texture}if(Ee?(ee.scissorTest=!0,ee.scissor.set(...Ee),ee.viewport.set(0,0,q.w,q.h)):ee.scissorTest=!1,e.setRenderTarget(ee),e.setClearColor(C,1),e.clear(),e.render(I,k),ee.scissorTest=!1,It.uMain.value=ee.texture,It.uDep.value=ee.depthTexture,It.uHasV.value=O.vol?1:0,O.vol){if(ft(bt,q.lin),It.uDepL.value=q.lin.texture,_.uRes.value.set(q.vol.width,q.vol.height),be.uniforms.uSea.value=O.vol,Ee){let le=q.vol.width/q.w;q.vol.scissorTest=!0,q.vol.scissor.set(Ee[0]*le,Ee[1]*le,Ee[2]*le+2,Ee[3]*le+2)}ft(be,q.vol),q.vol.scissorTest=!1,_.uRes.value.set(q.w,q.h),It.uVol.value=q.vol.texture,It.uVolS.value.set(q.vol.width,q.vol.height)}ft(mn,de),z.visible=!0}let v={p:0,sp:0,t:0,px:0,py:0,mx:0,my:0,tx:0,ty:0,hold:0,heat:0,fire:0,vel:0,bank:0,pos:Tt(),yaw:0,pitch:0,air:0,birth:0,w:0,cross:!1,roll:0,act:"",dist:0,day:0,gd:null,gi:-1,wipe:0,rush:0,mouth:Tt(),dir:Tt(0,0,-1),scale:1,shift:0,wind:Tt()};J.S=v;let ae=O=>{if(O>.812)return 5;for(let ee=Wo.length-1;ee>=0;ee--)if(O>Wo[ee]-.03){let de=Xu(O,Wo[ee]);return de===null||de<-v.camz?ee+1:ee}return 0};v.camz=10;let $=Tt(),pe=Tt(),Se=Tt(),te=new ht,ie=new Pn,xe=new dn,Re=new ht().makeRotationY(Math.PI),N=Tt(1,1,1),Q=.058,re=.114,me=0,ue="",_e=0,Ue=0;function oe(O){let ee=v.sp,de=v.w,ce;if(_e+=O,ee<Q?ce="egg":ee<re?ce="stand":de===0?ce=_e<3.2&&ue==="lift"||ue==="stand"?"lift":"fly":de===4?ce=ee>.783?"roar":v.gd!==null&&v.gd>-v.camz-1?"fly":"walk":ce="fly",de===5&&ee>.915&&(ce="hover"),v.gd!==null&&v.gd<7&&v.gd>-9&&v.gi<3&&(ce="roll"),ce!==ue){let le=ue;ue=ce,_e=0,ce==="egg"&&E.play("Idle",.3),ce==="stand"&&(E.play("Roar",.35,{once:!0}),v.cry=.75),ce==="lift"&&E.play("TakeOff",.35,{once:!0}),ce==="fly"&&(Ue=0,E.play(le==="roll"?"Glide":le==="walk"?"TakeOff":"Fly",le==="roll"?.6:.5,le==="walk"?{once:!0}:{})),ce==="roll"&&(E.play("BarrelRoll",.25,{again:!0,once:!0,rate:1.25}),W.rush?.()),ce==="hover"&&E.play("Hover",.9),ce==="walk"&&E.play("Walk",.7,{rate:K[4].walk}),ce==="roar"&&E.play("Roar",.4,{once:!0}),v.cry=.75}if(ce==="stand"&&E.now.name==="Roar"&&E.now.t>=3.3&&E.play("Idle",.7),ce==="roar"&&E.now.name==="Roar"&&E.now.t>=3.3&&E.play("Idle",.8),ce==="hover"&&(v.hold>.4&&E.now.name==="Hover"?(E.play("HoverRoar",.3,{once:!0}),v.cry=.25):E.now.name==="HoverRoar"&&E.now.t>E.clip.HoverRoar.d-.1&&v.hold<.2&&E.play("Hover",.5)),ce==="fly"){Ue+=O;let le=E.now;if(le.once&&le.t>=E.clip[le.name].d-.05)E.play("Fly",.4),Ue=0;else if(!le.once){let Oe=Math.abs(v.vel)>.055,Fe=Oe?"FlyFast":Ue%19<7?"Fly":Ue%19<12?"Glide":"Soar";Fe!==le.name&&(le.name!=="Fly"||le.t<.12)&&E.play(Fe,.7)}}v.cry>0&&(v.cry-=O,v.cry<=0&&W.roar(ee<.2||de===4||de===5));let Ee=ce==="egg"||ce==="stand"||ce==="walk"||ce==="roar";v.ground=Ee,v.air+=((Ee?0:1)-v.air)*(1-Math.exp(-O*1.7))}function Ke(O){v.t+=O,_.uT.value=v.t%3600;let ee=v.sp;v.sp+=(v.p-v.sp)*(1-Math.exp(-O*5.5)),Math.abs(v.p-v.sp)<1e-5&&(v.sp=v.p),v.vel+=((v.sp-ee)/Math.max(O,.001)-v.vel)*(1-Math.exp(-O*6));let de=v.sp;v.gd=null,v.gi=-1,Wo.forEach((Qt,Nn)=>{let Al=Xu(de,Qt);Al!==null&&(v.gd=Al,v.gi=Nn)}),v.w=ae(de);let ce=K[v.w];K[5].heading=2.72*Gt(.905,.94,de);let Ee=Math.cos(ce.heading||0);v.w&&(v.hide=!1),oe(O),v.mx+=(v.tx-v.mx)*(1-Math.exp(-O*3.2)),v.my+=(v.ty-v.my)*(1-Math.exp(-O*3.2)),v.hold+=((v.down?1:0)-v.hold)*(1-Math.exp(-O*7));let le=de>Q+.01&&(v.hold>.35||ue==="roar"&&_e>.9&&_e<3.1||ue==="stand"&&_e>1.2&&_e<2.6);v.heat+=((le?1:v.hold*.8)-v.heat)*(1-Math.exp(-O*(le?6:2.2))),v.fire+=((le?1:0)-v.fire)*(1-Math.exp(-O*(le?7:6))),v.birth+=((de>Q?1:0)-v.birth)*(1-Math.exp(-O*(de>Q?2.4:4))),z.birth.value=Math.max(0,1-v.birth)*1.4+0,v.scale=Ir(.62,1,Gt(.1,1,v.birth)*.6+.4*Gt(Q,re,de));let Oe=innerWidth>innerHeight,Fe=v.gd!==null?Gt(60,14,Math.abs(v.gd)):0,je=v.air,St=Oe?1:1-Gt(.89,.93,de),et=v.mx*(Oe?4.2:2.2)*je*(1-Fe)*St,At=v.my*2*je*(1-Fe),cn=Math.sin(v.t*.37)*1.1*je*(1-Fe)*St,Fi=Math.sin(v.t*.53+1)*.5*je*(1-Fe),ln=Yg(de);Oe||(ln[5]-=2.2*Gt(.9,.945,de),ln[2]+=7*(1-Gt(.1,.13,de)));let ju=v.pos.x,Yu=v.pos.y,Gs=Tt(et+cn,ln[7]+At+Fi+(v.w===4?ce.floor*(1-je):0)+(ce.lift||0)*je,0);v.w===0&&v.ground?Gs.set(0,ce.nest,0):v.w===0&&(Gs.y+=ce.fall(de)),v.jump!==v.w&&(v.pos.y=Gs.y,v.jump=v.w),v.pos.x+=(Gs.x-v.pos.x)*(1-Math.exp(-O*2.6)),v.pos.y+=(Gs.y-v.pos.y)*(1-Math.exp(-O*(v.ground?12:2.6)));let Ml=(v.pos.x-ju)/Math.max(O,.001),Ju=(v.pos.y-Yu)/Math.max(O,.001);v.bank+=(qt(-Ml*.11,-.75,.75)*je-v.bank)*(1-Math.exp(-O*4)),v.yaw+=(qt(-Ml*.045,-.4,.4)-v.yaw)*(1-Math.exp(-O*4)),v.pitch+=(qt(Ju*.045,-.5,.4)*je-v.pitch)*(1-Math.exp(-O*3)),xe.setFromEuler(ie.set(v.pitch,v.yaw+(ce.heading||0),v.bank,"YXZ")),E.world.compose(v.pos,xe,N.set(v.scale,v.scale,v.scale)).multiply(Re).multiply(te.makeTranslation(0,-2.2*je,0)),N.set(1,1,1);let Sl=Ir(1,.35,je);E.look.x=qt(-v.mx*.9*Sl*Ee-v.yaw*.7+(Ee<0?.25:0),-1,1)*(v.look??1),E.look.y=qt(-v.my*.55*Sl,-.6,.6),E.jaw=Math.max(v.heat*.9,E.jaw*Math.exp(-O*6)),E.tail.x=v.yaw*1.4+Math.sin(v.t*.9)*.12,E.tail.y=-v.pitch*.8,E.update(O),v.dist+=O;let wl=ue==="hover"?9:v.w===4?v.ground&&ue==="walk"?ce.pace:v.ground?0:10:ue==="egg"||ue==="stand"?0:26*Gt(.4,2.6,ue==="lift"?_e:9),$u=v.gd!==null&&v.gd>-12?Ir(1,.45,Fe):1;if(K.forEach((Qt,Nn)=>{(Nn===v.w||Nn===v.w+1)&&(Qt.flow=((Qt.flow||0)+wl*$u*O*(Qt.rate||1)+Math.max(0,de-ee)*(Nn===v.w&&!(v.w===0&&v.ground)&&v.w!==4?1500:0))%(Nn?4800:1e9)),Nn||(Qt.flow>4800&&(Qt.flow-=2400,Qt.gone=!0),de<re&&(Qt.gone=!1))}),v.wind.set(0,0,wl*.32),(de<Q+.03||v.w===0&&v.ground)&&(K[0].flow=0),E.skin("head",v.mouth.set(0,1.79,1.84)),E.skin("head",$.set(0,1.95,1.5)),v.dir.subVectors(v.mouth,$).normalize(),v.hold>.05&&v.nx!==void 0&&ue!=="roar"){let Qt=ns(v.nx,v.ny);$.copy(Qt.o).addScaledVector(Qt.d,Ee<0?v.camz*.45:v.camz+24).sub(v.mouth).normalize(),$.dot(v.dir)>-.1&&v.dir.lerp($,.55*Math.min(1,v.hold*1.5)).normalize()}if(F.update(O,v.fire>.5?v.fire:0,v.mouth,v.dir,v.wind,v.t,je),_.uFire.value=v.fire*(.85+.15*Math.sin(v.t*31)*Math.sin(v.t*17)),_.uHeat.value=v.heat,_.uFireP.value.copy(v.mouth),_.uFireD.value.copy(v.dir),_.uDrag.value.copy(v.pos),Math.random()<O*(v.air>.5?26:5)*(r?1:.5)&&de>Q){let Qt=["hand.L","hand.R","fing1.2.L","fing1.2.R","tail.9","fing3.2.L","fing3.2.R"][Math.random()*7|0];E.joint(Qt,$),F.spark($,Tt(Math.random()-.5,Math.random()*.6,2),1+Math.random()*2,.012+Math.random()*.02,.8)}E.joint("fing1.2.L",$),v.tip=$.y-v.pos.y;let Zu=Oe?1:Ir(1.45,1.2,Gt(.9,1,de)),El=ln[1]*Math.PI/180-v.mx*.1,qo=ln[2]*Math.PI/180+v.my*.05,Xo=ln[3]*Zu;$.set(v.pos.x*.72+ln[4],v.pos.y+ln[5]+(v.ground?1.35*v.scale:0)+(ue==="lift"?.6:0),v.pos.z),(v.cy===void 0||v.snap)&&(v.cy=$.y,v.cx=$.x),v.cy+=($.y-v.cy)*(1-Math.exp(-O*7)),v.cx+=($.x-v.cx)*(1-Math.exp(-O*5)),v.cy=qt(v.cy,$.y-1.3,$.y+1.3),v.cx=qt(v.cx,$.x-1.6,$.x+1.6),$.y=v.cy,$.x=v.cx,pe.set($.x+Math.sin(El)*Math.cos(qo)*Xo,$.y+Math.sin(qo)*Xo,$.z+Math.cos(El)*Math.cos(qo)*Xo);let Ko=ce.low?.(pe);Ko!==void 0&&pe.y<Ko&&(pe.y=Ko),k.position.copy(pe);let Tl=v.fire*.012+v.shake*.05;k.position.x+=Math.sin(v.t*37)*Tl,k.position.y+=Math.sin(v.t*43+1)*Tl,k.up.set(Math.sin(v.bank*.1),1,0),k.lookAt($),k.fov=ln[6]*(Oe?1:1.18)+v.rush*9,k.updateProjectionMatrix(),v.shift=ln[8]*(Oe?qt((we/he-1)/.6):0);let Qu=-v.shift,ed=Oe?0:.16;k.projectionMatrix.elements[8]=-Qu*-1,k.projectionMatrix.elements[9]=-ed,k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.updateMatrixWorld(),v.shake=Math.max(0,(v.shake||0)-O*1.6),v.camz=pe.z,_.uCam.value.copy(k.position),_.uVP.value.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),_.uIVP.value.copy(_.uVP.value).invert();let td=v.gd!==null?Gt(30,6,v.gd)*Gt(-24,-8,v.gd):0;v.rush+=(td*qt(.35+Math.abs(v.vel)*7,0,1)-v.rush)*(1-Math.exp(-O*6)),v.wipe=Gt(.798,.811,de)*(1-Gt(.813,.828,de)),K.forEach((Qt,Nn)=>{(Nn===v.w||Nn===v.w+1||Nn===5&&de>.78)&&Qt.update?.(O,v)}),v.cross=v.gd!==null&&v.gd<9&&v.gd>-9,W.update?.(O,v)}function Le(){let O=K[v.w].pal.sunD;$.copy(v.pos),v.ground&&($.y+=1.5),ye.position.copy($).addScaledVector(O,20),ye.up.set(0,1,.01),ye.lookAt($),ye.updateMatrixWorld(),_.uShM.value.multiplyMatrices(ye.projectionMatrix,ye.matrixWorldInverse);let ee=I.children.map(de=>de.visible);I.children.forEach(de=>{de.visible=de===z&&!v.hide}),_.uShadow.value=1,_.uSide.value=0,e.setRenderTarget(Be),e.clear(),e.render(I,ye),_.uShadow.value=0,I.children.forEach((de,ce)=>{de.visible=ee[ce]})}let ge=Tt();function Je(O){let ee=1,de=1,ce=-1,Ee=-1,le=!1;for(let[Oe,Fe]of[[-1,-1],[1,-1],[1,1],[-1,1]])ge.set(Oe*O.w/2,Fe*O.h/2,0).applyMatrix4(O.root.matrixWorld),ge.z>v.camz-.4&&(le=!0),ge.applyMatrix4(_.uVP.value),ee=Math.min(ee,ge.x),de=Math.min(de,ge.y),ce=Math.max(ce,ge.x),Ee=Math.max(Ee,ge.y);return le?[0,0,q.w,q.h]:(ee=qt((ee*.5+.5)*q.w-2,0,q.w)|0,de=qt((de*.5+.5)*q.h-2,0,q.h)|0,[ee,de,Math.ceil(qt((ce*.5+.5)*q.w+2,0,q.w))-ee,Math.ceil(qt((Ee*.5+.5)*q.h+2,0,q.h))-de])}function Ct(){se.forEach((Ee,le)=>{if(Ee.root.visible=!1,le===v.gi&&v.gd>-v.camz-2){Ee.root.visible=!0;let Oe=Gt(20,120,v.gd);Ee.root.position.set(0,(K[v.w].lift||0)*1+(le===3?1.5:.6)+Oe*3,-v.gd),Ee.root.rotation.set(Math.sin(v.t*.4)*.02*Oe,Math.sin(v.t*.31+le)*.05*Oe+Oe*(le%2?-.5:.5),Math.sin(v.t*.27)*.015*Oe),Ee.root.updateMatrixWorld(),Ee.su.uOpen.value=Gt(40,10,v.gd),Ee.root.scale.setScalar(1)}}),Dr(),_.uGate.value.set(0,0,v.gd===null?-1e5:-v.gd),Le();let O=se[v.gi],ee=O&&O.root.visible&&O.su.uOpen.value>.001&&v.w===v.gi;if(ee){let Ee=Je(O);O.su.uHas.value=1,O.root.visible=!1,S(K[v.w+1],q.next,q.hdrN,-1,Ee[2]>1&&Ee[3]>1?Ee:[0,0,2,2]),O.root.visible=!0,O.su.uNext.value=q.hdrN.texture}S(K[v.w],q.main,q.hdr,ee&&v.cross?1:0);let de=q.hdr.texture;e.setClearColor(C,1),q.bl.forEach(([Ee],le)=>{Xt.uSrc.value=de,Xt.uPx.value.set(1/(le?q.bl[le-1][0].width:q.w),1/(le?q.bl[le-1][0].height:q.h)),Xt.uFirst.value=le?0:1,ft(an,Ee),de=Ee.texture});for(let Ee=q.bl.length-1;Ee>=0;Ee--)Ft.uSrc.value=q.bl[Ee][0].texture,ft($t,q.bl[Ee][1]),Ee<q.bl.length-1&&(H.uSrc.value=q.bl[Ee+1][1].texture,H.uPx.value.set(1/q.bl[Ee+1][1].width,1/q.bl[Ee+1][1].height),H.uAmt.value=.85,ft(on,q.bl[Ee][1]));let ce=K[v.w].pal;at.uSrc.value=q.hdr.texture,at.uBloom.value=q.bl[0][1].texture,at.uBloomK.value=ce.bloom??.055,at.uExpo.value=ce.expo??1.25,at.uGrade.value.copy(ce.grade||N),at.uRush.value=Vu?0:Math.max(1e-5,v.rush),at.uWipe.value=v.wipe,_.uRes.value.set(q.w,q.h),Nr(),ft(_t,null)}let Zt=[...document.querySelectorAll("#dock > *")],Lr=[[-14,.5,-14,.3,.47],[-8.3,.2,-17,.14,.49],[8.2,.2,-17,-.14,.49],[14.3,1.2,-14,-.3,.26]],Bs=[[-3,-4,-6,.1,.2],[0,-4,-6,0,.2],[3,-4,-6,-.1,.2],[0,-9.1,-6,0,.168]],ks=!1;function Dr(){let O=v.sp,ee=v.w===5&&O>.88,de=Gt(.93,.955,O);if(ee){let ce=innerWidth>innerHeight,Ee=ce?Math.min(1,we/he/1.72):1;se.forEach((le,Oe)=>{let Fe=Gt(.885+Oe*.008,.932+Oe*.008,O),je=(ce?Lr:Bs)[Oe],St=v.over===Oe?1:0;if(le.hv=(le.hv||0)+(St-(le.hv||0))*.14,le.root.visible=!0,le.su.uOpen.value=0,le.su.uHas.value=0,le.root.scale.setScalar(je[4]*(ce?Ee:1)*(1+le.hv*.05)),le.root.position.set(je[0]*Ee,je[1]-(1-Fe)*34+Math.sin(v.t*.7+Oe*1.7)*.22,je[2]+le.hv*1.2),le.root.rotation.set(v.my*.05,je[3]-v.mx*.1+Math.sin(v.t*.4+Oe)*.02,Math.sin(v.t*.5+Oe*2)*.012),le.root.updateMatrixWorld(),Zt[Oe]){ge.set(0,-le.h/2,0).applyMatrix4(le.root.matrixWorld).applyMatrix4(_.uVP.value);let et=(ge.x*.5+.5)*innerWidth,At=(.5-ge.y*.5)*innerHeight;ge.set(le.w/2,le.h/2,0).applyMatrix4(le.root.matrixWorld).applyMatrix4(_.uVP.value);let cn=Math.abs((ge.x*.5+.5)*innerWidth-et),Fi=Math.abs(At-(.5-ge.y*.5)*innerHeight),ln=Zt[Oe].style;ln.width=cn*2+"px",ln.paddingTop=Fi+"px",ln.transform=`translate3d(${et-cn}px,${At-Fi}px,0)`,ln.opacity=de}})}ks!==(ee&&de>.02)&&(ks=ee&&de>.02,Li("#dock").classList.toggle("on",ks))}Zt.forEach((O,ee)=>{O.addEventListener("pointerenter",()=>{v.over=ee}),O.addEventListener("pointerleave",()=>{v.over=-1})});let es=[...document.querySelectorAll(".cap")].map(O=>({e:O,a:+O.dataset.a,b:+O.dataset.b,s:O.classList.contains("l")?0:O.classList.contains("r")?1:2})),ni=Li("#rail i"),ii=0;function Nr(){let O=v.sp,ee=[0,0,0];for(let ce of es){let le=(ce.a<=0?1:Gt(ce.a,ce.a+.012,O))*(ce.b>=1?1:1-Gt(ce.b-.012,ce.b,O));ee[ce.s]=Math.max(ee[ce.s],le),le!==ce.k&&(ce.k=le,ce.e.classList.toggle("on",le>.01),ce.e.style.opacity=le,ce.e.style.transform=`translate3d(0,${(1-le)*(O<(ce.a+ce.b)/2?26:-26)}px,0)`)}let de=innerWidth>innerHeight;at.uCap.value.set(Math.max(1e-4,de?ee[0]*.7:0),Math.max(1e-4,de?ee[1]*.7:0)),at.uLow.value=Math.max(1e-4,ee[2]*.62,de?0:Math.max(...ee)*.82),ni.style.transform=`scaleY(${O})`,K[v.w].caps?.(v)}let ts=()=>{v.p=qt(scrollY/Math.max(1,_l.scrollHeight-innerHeight))};addEventListener("scroll",ts,{passive:!0});let Ni=O=>[O.clientX/innerWidth*2-1,1-O.clientY/innerHeight*2],ns=(O,ee)=>{let de=Tt(O,ee,1).applyMatrix4(_.uIVP.value);return{o:k.position.clone(),d:de.sub(k.position).normalize()}};J.rayAt=ns,addEventListener("pointermove",O=>{let[ee,de]=Ni(O);v.nx=ee,v.ny=de,(O.pointerType==="mouse"||v.down)&&(v.tx=ee,v.ty=de)},{passive:!0});let Fr=0,xi=0,zs=0,Hs=O=>O.target.closest?.("a, button, input");Li("#again")?.addEventListener("click",O=>{O.preventDefault(),scrollTo({top:0,behavior:"instant"})}),addEventListener("pointerdown",O=>{if(Hs(O)||O.button)return;let[ee,de]=Ni(O);v.nx=ee,v.ny=de,Fr=performance.now(),xi=scrollY,clearTimeout(zs);let ce=ns(ee,de);K[v.w].tap?.(ce,v)&&(v.toy=1),v.toy&&K[v.w].keepTap?v.rub=!0:O.pointerType==="mouse"?v.down=!0:(v.tx=ee*.8,zs=setTimeout(()=>{Math.abs(scrollY-xi)<6&&(v.down=!0)},170))},{passive:!0});let Ur=()=>{clearTimeout(zs),v.down=!1,v.toy=0,v.rub=!1,Vo&&(v.tx=0,v.ty=0)};["pointerup","pointercancel","blur"].forEach(O=>addEventListener(O,Ur)),addEventListener("contextmenu",O=>{Hs(O)||O.preventDefault()}),addEventListener("keydown",O=>{O.repeat||K[v.w].key?.(O,v)||O.code==="KeyF"&&(v.down=!0)}),addEventListener("keyup",O=>{O.code==="KeyF"&&(v.down=!1)});let si=t.getExtension("EXT_disjoint_timer_query_webgl2"),Vn=null,yl=0,vn=0,w=0,B=0,Z=0,j=60,Y=r?11.5:13;function Me(O){if(Vn&&t.getQueryParameter(Vn,t.QUERY_RESULT_AVAILABLE)){let ce=t.getQueryParameter(Vn,t.QUERY_RESULT)/1e6;t.deleteQuery(Vn),Vn=null,ce>.2&&ce<300&&(vn=vn?vn*.85+ce*.15:ce,w++)}else si||(vn=vn?vn*.93+O*1e3*.07:O*1e3,w++);j--;let ee=si?Y:21,de=si?Y*.62:0;w>12&&j<0&&(vn>ee&&fe>.5||vn<de&&fe<1)&&(fe=qt(fe*qt(Math.sqrt((si?Y*.85:17)/vn),.8,1.12),.5,1),j=45,w=0,vn=0,Rt())}function Ce(O){Z=requestAnimationFrame(Ce);let ee=Math.min(.05,B?(O-B)/1e3:1/60);B=O,Me(ee);let de=!1;si&&!Vn&&(Vn=t.createQuery(),t.beginQuery(si.TIME_ELAPSED_EXT,Vn),de=!0),Ke(Vu?ee*.6:ee),ii=Math.min(1,ii+ee/1.1),at.uFadeIn.value=ii*ii*(3-2*ii),Ct(),de&&t.endQuery(si.TIME_ELAPSED_EXT)}let ve=Li("#snd"),Te=O=>{try{localStorage.setItem("sound",O)}catch{}},Ne=!0,ke="",Qe=null;try{Ne=localStorage.getItem("sound")!=="off"}catch{}let Ie=()=>{let O=Ne?W.live?"live":"ask":"off";O!==ke&&(ke=O,ve.className=O,ve.setAttribute("aria-pressed",O==="live"),ve.lastElementChild.textContent=O==="live"?"Sound on":O==="off"?"Sound off":Vo?"Tap for sound":"Click for sound")},$e=O=>{O&&(O.type==="pointerdown"||O.type==="keydown")&&(Qe=ve.contains(O.target)?ke:null),Ne&&!W.live&&W.enable(!0)};["pointerdown","pointerup","keydown","touchend"].forEach(O=>addEventListener(O,$e,{capture:!0,passive:!0})),ve.addEventListener("click",()=>{Ne=(Qe||ke)!=="live",Qe=null,Te(Ne?"on":"off"),W.enable(Ne),Ie()}),W.told=Ie,Ie(),document.addEventListener("visibilitychange",()=>{B=0,W.rest(document.hidden)});let Mt=0;addEventListener("resize",()=>{clearTimeout(Mt),Mt=setTimeout(()=>{Rt(),ts()},120)}),i.addEventListener("webglcontextlost",O=>{O.preventDefault(),cancelAnimationFrame(Z),Ku()}),Rt(),ts(),v.sp=v.p,v.p>Q&&(v.birth=1),Ke(1/60);let vt=new yn;[bt,mn,$t,an,on,_t,be,...K.map(O=>O.vol)].forEach(O=>{O?.isMaterial&&vt.add(new Ye(nt,O))});let ut=O=>new Promise(ee=>setTimeout(ee,O));e.setRenderTarget(q.main),await Promise.race([Promise.all([e.compileAsync(I,k),e.compileAsync(vt,Nt)]).catch(()=>{}),ut(9e3)]);let Vt=new Uint8Array(4),Pe=v.hide;$.set(0,0,-7).applyMatrix4(k.matrixWorld);for(let O=0;O<24;O++)F.update(1/60,1,$,Tt(1,0,0),v.wind,0,0);_.uFire.value=1,S(K[0],q.main,q.hdr,0),F.clear(),_.uFire.value=0,vi(2);for(let O=0;O<K.length;O++)v.hide=!1,F.o.visible=!0,F.g.instanceCount=1,se.forEach(ee=>{ee.root.visible=!0}),Le(),S(K[O],q.next,q.hdrN,0,[0,0,2,2]),S(K[O],q.main,q.hdr,0,[0,0,2,2]),e.setRenderTarget(null),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,Vt),v.hide=Pe,vi(1.2),await ut(0);es.forEach(O=>{O.e.classList.add("on"),O.e.style.opacity=.012}),Li("#dock").classList.add("on"),Zt.forEach(O=>{O.style.opacity=.012}),await ut(60);for(let O=0;O<4;O++)await Promise.race([new Promise(ee=>requestAnimationFrame(ee)),ut(200)]);Li("#dock").classList.remove("on"),es.forEach(O=>{O.k=-1}),Ct(),vi(9),_l.classList.add("ready"),setTimeout($e,300),Z=requestAnimationFrame(Ce)}Jg().catch(i=>{Ku()});export{Wo as GATES};
