/* three.js (MIT), meshoptimizer (MIT): licences.txt */
var oh=0,Nc=1,ch=2;var dr=1,lh=2,Es=3,Ci=0,gn=1,Mt=2,Xi=0,Ts=1,Fc=2,Uc=3,Oc=4,Fn=5;var Ki=100,hh=101,uh=102,dh=103,fh=104,ph=200,Un=201,mh=202,gh=203,fr=204,fi=205,vh=206,xh=207,bh=208,_h=209,yh=210,Mh=211,Sh=212,wh=213,Eh=214,ga=0,va=1,xa=2,an=3,ba=4,_a=5,ya=6,Ma=7,Bc=0,Th=1,Ah=2,ei=0,kc=1,zc=2,Hc=3,Gc=4,Vc=5,Wc=6,qc=7;var Xc=300,pi=301,Pi=302,pr=303,mr=304,Ft=1e3,Pn=1001,Sa=1002,vt=1003,qa=1004;var Kc=1005;var ft=1006,Rh=1007;var $t=1008;var Gt=1009,jc=1010,Yc=1011,As=1012,Xa=1013,En=1014,en=1015,Zt=1016,Ka=1017,ja=1018,ji=1020,Jc=35902,$c=35899,Zc=1021,Qc=1022,Tn=1023,Jn=1026,ti=1027,mi=1028,Ya=1029,bn=1030,Ja=1031;var $a=1033,gr=33776,vr=33777,xr=33778,br=33779,Za=35840,Qa=35841,eo=35842,to=35843,no=36196,io=37492,so=37496,ro=37488,ao=37489,_r=37490,oo=37491,co=37808,lo=37809,ho=37810,uo=37811,fo=37812,po=37813,mo=37814,go=37815,vo=37816,xo=37817,bo=37818,_o=37819,yo=37820,Mo=37821,So=36492,wo=36494,Eo=36495,To=36283,Ao=36284,yr=36285,Ro=36286;var js=2300,wa=2301,pa=2302,Rc=2303,Cc=2400,Pc=2401,Ic=2402;var Ch=3200;var el=0,Ph=1,gi="",Sn="srgb",Gi="srgb-linear",Ys="linear",gt="srgb";var ma=7680;var Ih=519,Lh=512,Dh=513,Nh=514,tl=515,Fh=516,Uh=517,nl=518,il=519,Oh=35044,Wn=35048;var st="300 es",In=2e3,Js=2001;function md(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var gd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gd.Float16Array=Float16Array);function vd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bh(){let i=$s("canvas");return i.style.display="block",i}var Ol={},xs=null;function sl(...i){let e="THREE."+i.shift();xs?xs("log",e,...i):console.log(e,...i)}function kh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=kh(i);let e="THREE."+i.shift();if(xs)xs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function qe(...i){i=kh(i);let e="THREE."+i.shift();if(xs)xs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Yn(...i){let e=i.join(" ");e in Ol||(Ol[e]=!0,Xe(...i))}function zh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Hh={[ga]:ga,[xa]:ya,[ba]:ba,[an]:_a,[va]:va,[ya]:xa,[Ma]:Ma,[_a]:an},$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rc=Math.PI/180,Ea=180/Math.PI;function Mr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function xd(i,e){return(i%e+e)%e}function ac(i,e,t){return(1-t)*i+t*e}function Co(i){return Math.pow(2,Math.floor(Math.log2(i)))}function rl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function _d(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var We=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,c){let o=n[s+0],l=n[s+1],u=n[s+2],p=n[s+3],d=r[a+0],v=r[a+1],b=r[a+2],R=r[a+3];if(p!==R||o!==d||l!==v||u!==b){let g=o*d+l*v+u*b+p*R;g<0&&(d=-d,v=-v,b=-b,R=-R,g=-g);let m=1-c;if(g<.9995){let _=Math.acos(g),y=Math.sin(_);m=Math.sin(m*_)/y,c=Math.sin(c*_)/y,o=o*m+d*c,l=l*m+v*c,u=u*m+b*c,p=p*m+R*c}else{o=o*m+d*c,l=l*m+v*c,u=u*m+b*c,p=p*m+R*c;let _=1/Math.sqrt(o*o+l*l+u*u+p*p);o*=_,l*=_,u*=_,p*=_}}e[t]=o,e[t+1]=l,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let c=n[s],o=n[s+1],l=n[s+2],u=n[s+3],p=r[a],d=r[a+1],v=r[a+2],b=r[a+3];return e[t]=c*b+u*p+o*v-l*d,e[t+1]=o*b+u*d+l*p-c*v,e[t+2]=l*b+u*v+c*d-o*p,e[t+3]=u*b-c*p-o*d-l*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,c=Math.cos,o=Math.sin,l=c(n/2),u=c(s/2),p=c(r/2),d=o(n/2),v=o(s/2),b=o(r/2);switch(a){case"XYZ":this._x=d*u*p+l*v*b,this._y=l*v*p-d*u*b,this._z=l*u*b+d*v*p,this._w=l*u*p-d*v*b;break;case"YXZ":this._x=d*u*p+l*v*b,this._y=l*v*p-d*u*b,this._z=l*u*b-d*v*p,this._w=l*u*p+d*v*b;break;case"ZXY":this._x=d*u*p-l*v*b,this._y=l*v*p+d*u*b,this._z=l*u*b+d*v*p,this._w=l*u*p-d*v*b;break;case"ZYX":this._x=d*u*p-l*v*b,this._y=l*v*p+d*u*b,this._z=l*u*b-d*v*p,this._w=l*u*p+d*v*b;break;case"YZX":this._x=d*u*p+l*v*b,this._y=l*v*p+d*u*b,this._z=l*u*b-d*v*p,this._w=l*u*p-d*v*b;break;case"XZY":this._x=d*u*p-l*v*b,this._y=l*v*p-d*u*b,this._z=l*u*b+d*v*p,this._w=l*u*p+d*v*b;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],c=t[5],o=t[9],l=t[2],u=t[6],p=t[10],d=n+c+p;if(d>0){let v=.5/Math.sqrt(d+1);this._w=.25/v,this._x=(u-o)*v,this._y=(r-l)*v,this._z=(a-s)*v}else if(n>c&&n>p){let v=2*Math.sqrt(1+n-c-p);this._w=(u-o)/v,this._x=.25*v,this._y=(s+a)/v,this._z=(r+l)/v}else if(c>p){let v=2*Math.sqrt(1+c-n-p);this._w=(r-l)/v,this._x=(s+a)/v,this._y=.25*v,this._z=(o+u)/v}else{let v=2*Math.sqrt(1+p-n-c);this._w=(a-s)/v,this._x=(r+l)/v,this._y=(o+u)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=t._x,o=t._y,l=t._z,u=t._w;return this._x=n*u+a*c+s*l-r*o,this._y=s*u+a*o+r*c-n*l,this._z=r*u+a*l+n*o-s*c,this._w=a*u-n*c-s*o-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=this.dot(e);c<0&&(n=-n,s=-s,r=-r,a=-a,c=-c);let o=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);o=Math.sin(o*l)/u,t=Math.sin(t*l)/u,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,c=e.z,o=e.w,l=2*(a*s-c*n),u=2*(c*t-r*s),p=2*(r*n-a*t);return this.x=t+o*l+a*p-c*u,this.y=n+o*u+c*l-r*p,this.z=s+o*p+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,c=t.y,o=t.z;return this.x=s*o-r*c,this.y=r*a-n*o,this.z=n*c-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new z,Bl=new fn,Ye=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,c,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,o,l)}set(e,t,n,s,r,a,c,o,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=c,u[3]=t,u[4]=r,u[5]=o,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[3],o=n[6],l=n[1],u=n[4],p=n[7],d=n[2],v=n[5],b=n[8],R=s[0],g=s[3],m=s[6],_=s[1],y=s[4],x=s[7],w=s[2],M=s[5],f=s[8];return r[0]=a*R+c*_+o*w,r[3]=a*g+c*y+o*M,r[6]=a*m+c*x+o*f,r[1]=l*R+u*_+p*w,r[4]=l*g+u*y+p*M,r[7]=l*m+u*x+p*f,r[2]=d*R+v*_+b*w,r[5]=d*g+v*y+b*M,r[8]=d*m+v*x+b*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8];return t*a*u-t*c*l-n*r*u+n*c*o+s*r*l-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8],p=u*a-c*l,d=c*o-u*r,v=l*r-a*o,b=t*p+n*d+s*v;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/b;return e[0]=p*R,e[1]=(s*l-u*n)*R,e[2]=(c*n-s*a)*R,e[3]=d*R,e[4]=(u*t-s*o)*R,e[5]=(s*r-c*t)*R,e[6]=v*R,e[7]=(n*o-l*t)*R,e[8]=(a*t-n*r)*R,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,c){let o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*a+l*c)+a+e,-s*l,s*o,-s*(-l*a+o*c)+c+t,0,0,1),this}scale(e,t){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cc.makeScale(e,t)),this}rotate(e){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cc.makeRotation(-e)),this}translate(e,t){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cc=new Ye,kl=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zl=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yd(){let i={enabled:!0,workingColorSpace:Gi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?Ys:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gi]:{primaries:e,whitePoint:n,transfer:Ys,toXYZ:kl,fromXYZ:zl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:kl,fromXYZ:zl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),i}var at=yd();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ss,Ta=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ss===void 0&&(ss=$s("canvas")),ss.width=e.width,ss.height=e.height;let s=ss.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$s("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(di(t[n]/255)*255):t[n]=di(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Md=0,bs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(lc(s[a].image)):r.push(lc(s[a]))}else r=lc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var Sd=0,hc=new z,Qt=class i extends $n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Pn,s=Pn,r=ft,a=$t,c=Tn,o=Gt,l=i.DEFAULT_ANISOTROPY,u=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Mr(),this.name="",this.source=new bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=o,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ft:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ft:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Xc;Qt.DEFAULT_ANISOTROPY=1;var ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,l=o[0],u=o[4],p=o[8],d=o[1],v=o[5],b=o[9],R=o[2],g=o[6],m=o[10];if(Math.abs(u-d)<.01&&Math.abs(p-R)<.01&&Math.abs(b-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(p+R)<.1&&Math.abs(b+g)<.1&&Math.abs(l+v+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(v+1)/2,w=(m+1)/2,M=(u+d)/4,f=(p+R)/4,S=(b+g)/4;return y>x&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=f/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=f/r,s=S/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-b)*(g-b)+(p-R)*(p-R)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(g-b)/_,this.y=(p-R)/_,this.z=(d-u)/_,this.w=Math.acos((l+v+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Aa=class extends $n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let c=this.textures[r],o=c.images?c.images[0]:c.image;o.width=e,o.height=t,o.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new bs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ut=class extends Aa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zs=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vi=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Qs=class extends Ut{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Vi(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},dt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,c,o,l,u,p,d,v,b,R,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,o,l,u,p,d,v,b,R,g)}set(e,t,n,s,r,a,c,o,l,u,p,d,v,b,R,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=c,m[13]=o,m[2]=l,m[6]=u,m[10]=p,m[14]=d,m[3]=v,m[7]=b,m[11]=R,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/rs.setFromMatrixColumn(e,0).length(),r=1/rs.setFromMatrixColumn(e,1).length(),a=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),c=Math.sin(n),o=Math.cos(s),l=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*u,v=a*p,b=c*u,R=c*p;t[0]=o*u,t[4]=-o*p,t[8]=l,t[1]=v+b*l,t[5]=d-R*l,t[9]=-c*o,t[2]=R-d*l,t[6]=b+v*l,t[10]=a*o}else if(e.order==="YXZ"){let d=o*u,v=o*p,b=l*u,R=l*p;t[0]=d+R*c,t[4]=b*c-v,t[8]=a*l,t[1]=a*p,t[5]=a*u,t[9]=-c,t[2]=v*c-b,t[6]=R+d*c,t[10]=a*o}else if(e.order==="ZXY"){let d=o*u,v=o*p,b=l*u,R=l*p;t[0]=d-R*c,t[4]=-a*p,t[8]=b+v*c,t[1]=v+b*c,t[5]=a*u,t[9]=R-d*c,t[2]=-a*l,t[6]=c,t[10]=a*o}else if(e.order==="ZYX"){let d=a*u,v=a*p,b=c*u,R=c*p;t[0]=o*u,t[4]=b*l-v,t[8]=d*l+R,t[1]=o*p,t[5]=R*l+d,t[9]=v*l-b,t[2]=-l,t[6]=c*o,t[10]=a*o}else if(e.order==="YZX"){let d=a*o,v=a*l,b=c*o,R=c*l;t[0]=o*u,t[4]=R-d*p,t[8]=b*p+v,t[1]=p,t[5]=a*u,t[9]=-c*u,t[2]=-l*u,t[6]=v*p+b,t[10]=d-R*p}else if(e.order==="XZY"){let d=a*o,v=a*l,b=c*o,R=c*l;t[0]=o*u,t[4]=-p,t[8]=l*u,t[1]=d*p+R,t[5]=a*u,t[9]=v*p-b,t[2]=b*p-v,t[6]=c*u,t[10]=R*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wd,e,Ed)}lookAt(e,t,n){let s=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),yi.crossVectors(n,yn),yi.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),yi.crossVectors(n,yn)),yi.normalize(),Vr.crossVectors(yn,yi),s[0]=yi.x,s[4]=Vr.x,s[8]=yn.x,s[1]=yi.y,s[5]=Vr.y,s[9]=yn.y,s[2]=yi.z,s[6]=Vr.z,s[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[4],o=n[8],l=n[12],u=n[1],p=n[5],d=n[9],v=n[13],b=n[2],R=n[6],g=n[10],m=n[14],_=n[3],y=n[7],x=n[11],w=n[15],M=s[0],f=s[4],S=s[8],C=s[12],A=s[1],P=s[5],I=s[9],D=s[13],B=s[2],U=s[6],G=s[10],k=s[14],X=s[3],K=s[7],ne=s[11],ve=s[15];return r[0]=a*M+c*A+o*B+l*X,r[4]=a*f+c*P+o*U+l*K,r[8]=a*S+c*I+o*G+l*ne,r[12]=a*C+c*D+o*k+l*ve,r[1]=u*M+p*A+d*B+v*X,r[5]=u*f+p*P+d*U+v*K,r[9]=u*S+p*I+d*G+v*ne,r[13]=u*C+p*D+d*k+v*ve,r[2]=b*M+R*A+g*B+m*X,r[6]=b*f+R*P+g*U+m*K,r[10]=b*S+R*I+g*G+m*ne,r[14]=b*C+R*D+g*k+m*ve,r[3]=_*M+y*A+x*B+w*X,r[7]=_*f+y*P+x*U+w*K,r[11]=_*S+y*I+x*G+w*ne,r[15]=_*C+y*D+x*k+w*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],c=e[5],o=e[9],l=e[13],u=e[2],p=e[6],d=e[10],v=e[14],b=e[3],R=e[7],g=e[11],m=e[15],_=o*v-l*d,y=c*v-l*p,x=c*d-o*p,w=a*v-l*u,M=a*d-o*u,f=a*p-c*u;return t*(R*_-g*y+m*x)-n*(b*_-g*w+m*M)+s*(b*y-R*w+m*f)-r*(b*x-R*M+g*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],c=e[9],o=e[2],l=e[6],u=e[10];return t*(a*u-c*l)-n*(r*u-c*o)+s*(r*l-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8],p=e[9],d=e[10],v=e[11],b=e[12],R=e[13],g=e[14],m=e[15],_=t*c-n*a,y=t*o-s*a,x=t*l-r*a,w=n*o-s*c,M=n*l-r*c,f=s*l-r*o,S=u*R-p*b,C=u*g-d*b,A=u*m-v*b,P=p*g-d*R,I=p*m-v*R,D=d*m-v*g,B=_*D-y*I+x*P+w*A-M*C+f*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/B;return e[0]=(c*D-o*I+l*P)*U,e[1]=(s*I-n*D-r*P)*U,e[2]=(R*f-g*M+m*w)*U,e[3]=(d*M-p*f-v*w)*U,e[4]=(o*A-a*D-l*C)*U,e[5]=(t*D-s*A+r*C)*U,e[6]=(g*x-b*f-m*y)*U,e[7]=(u*f-d*x+v*y)*U,e[8]=(a*I-c*A+l*S)*U,e[9]=(n*A-t*I-r*S)*U,e[10]=(b*M-R*x+m*_)*U,e[11]=(p*x-u*M-v*_)*U,e[12]=(c*C-a*P-o*S)*U,e[13]=(t*P-n*C+s*S)*U,e[14]=(R*y-b*w-g*_)*U,e[15]=(u*w-p*y+d*_)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,c=e.y,o=e.z,l=r*a,u=r*c;return this.set(l*a+n,l*c-s*o,l*o+s*c,0,l*c+s*o,u*c+n,u*o-s*a,0,l*o-s*c,u*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,c=t._z,o=t._w,l=r+r,u=a+a,p=c+c,d=r*l,v=r*u,b=r*p,R=a*u,g=a*p,m=c*p,_=o*l,y=o*u,x=o*p,w=n.x,M=n.y,f=n.z;return s[0]=(1-(R+m))*w,s[1]=(v+x)*w,s[2]=(b-y)*w,s[3]=0,s[4]=(v-x)*M,s[5]=(1-(d+m))*M,s[6]=(g+_)*M,s[7]=0,s[8]=(b+y)*f,s[9]=(g-_)*f,s[10]=(1-(d+R))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=rs.set(s[0],s[1],s[2]).length(),c=rs.set(s[4],s[5],s[6]).length(),o=rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);let l=1/a,u=1/c,p=1/o;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=u,kn.elements[5]*=u,kn.elements[6]*=u,kn.elements[8]*=p,kn.elements[9]*=p,kn.elements[10]*=p,t.setFromRotationMatrix(kn),n.x=a,n.y=c,n.z=o,this}makePerspective(e,t,n,s,r,a,c=In,o=!1){let l=this.elements,u=2*r/(t-e),p=2*r/(n-s),d=(t+e)/(t-e),v=(n+s)/(n-s),b,R;if(o)b=r/(a-r),R=a*r/(a-r);else if(c===In)b=-(a+r)/(a-r),R=-2*a*r/(a-r);else if(c===Js)b=-a/(a-r),R=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=p,l[9]=v,l[13]=0,l[2]=0,l[6]=0,l[10]=b,l[14]=R,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,c=In,o=!1){let l=this.elements,u=2/(t-e),p=2/(n-s),d=-(t+e)/(t-e),v=-(n+s)/(n-s),b,R;if(o)b=1/(a-r),R=a/(a-r);else if(c===In)b=-2/(a-r),R=-(a+r)/(a-r);else if(c===Js)b=-1/(a-r),R=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=p,l[9]=0,l[13]=v,l[2]=0,l[6]=0,l[10]=b,l[14]=R,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rs=new z,kn=new dt,wd=new z(0,0,0),Ed=new z(1,1,1),yi=new z,Vr=new z,yn=new z,Hl=new dt,Gl=new fn,Ln=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],c=s[8],o=s[1],l=s[5],u=s[9],p=s[2],d=s[6],v=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,v),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,v),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,v),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ct(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,v),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(c,v));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-u,v),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gl.setFromEuler(this),this.setFromQuaternion(Gl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Td=0,Vl=new z,as=new fn,ai=new dt,Wr=new z,Ws=new z,Ad=new z,Rd=new fn,Wl=new z(1,0,0),ql=new z(0,1,0),Xl=new z(0,0,1),Kl={type:"added"},Cd={type:"removed"},os={type:"childadded",child:null},uc={type:"childremoved",child:null},dc=!0,fc=!0,Zn=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Ln,n=new fn,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new Ye}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=dc,this.matrixWorldAutoUpdate=fc,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(Wl,e)}rotateY(e){return this.rotateOnAxis(ql,e)}rotateZ(e){return this.rotateOnAxis(Xl,e)}translateOnAxis(e,t){return Vl.copy(e).applyQuaternion(this.quaternion),this.position.add(Vl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wl,e)}translateY(e){return this.translateOnAxis(ql,e)}translateZ(e){return this.translateOnAxis(Xl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wr.copy(e):Wr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Ws,Wr,this.up):ai.lookAt(Wr,Ws,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),as.setFromRotationMatrix(ai),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kl),os.child=e,this.dispatchEvent(os),os.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cd),uc.child=e,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kl),os.child=e,this.dispatchEvent(os),os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,e,Ad),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,Rd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,o){return c[o.uuid]===void 0&&(c[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let o=c.shapes;if(Array.isArray(o))for(let l=0,u=o.length;l<u;l++){let p=o[l];r(e.shapes,p)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let o=0,l=this.material.length;o<l;o++)c.push(r(e.materials,this.material[o]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let o=this.animations[c];s.animations.push(r(e.animations,o))}}if(t){let c=a(e.geometries),o=a(e.materials),l=a(e.textures),u=a(e.images),p=a(e.shapes),d=a(e.skeletons),v=a(e.animations),b=a(e.nodes);c.length>0&&(n.geometries=c),o.length>0&&(n.materials=o),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),v.length>0&&(n.animations=v),b.length>0&&(n.nodes=b)}return n.object=s,n;function a(c){let o=[];for(let l in c){let u=c[l];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fc=e}};Zn.DEFAULT_UP=new z(0,1,0);var Lt=class extends Zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pd={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,c=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let R of e.hand.values()){let g=t.getJointPose(R,n),m=this._getHandJoint(l,R);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],d=u.position.distanceTo(p.position),v=.02,b=.005;l.inputState.pinching&&d>v+b?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=v-b&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Pd)))}return c!==null&&(c.visible=s!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Oi={h:0,s:0,l:0};function pc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var lt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=xd(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=pc(a,r,e+1/3),this.g=pc(a,r,e),this.b=pc(a,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){let n=Gh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return at.workingToColorSpace(rn.copy(this),e),Math.round(ct(rn.r*255,0,255))*65536+Math.round(ct(rn.g*255,0,255))*256+Math.round(ct(rn.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),c=Math.min(n,s,r),o,l,u=(c+a)/2;if(c===a)o=0,l=0;else{let p=a-c;switch(l=u<=.5?p/(a+c):p/(2-a-c),a){case n:o=(s-r)/p+(s<r?6:0);break;case s:o=(r-n)/p+2;break;case r:o=(n-s)/p+4;break}o/=6}return e.h=o,e.s=l,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Sn){at.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(Oi),zn.s===0&&(zn.h=Oi.h),Oi.s===0&&(Oi.h=zn.h);let n=ac(zn.h,Oi.h,t),s=ac(zn.s,Oi.s,t),r=ac(zn.l,Oi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new lt;lt.NAMES=Gh;var pn=class extends Zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new z,oi=new z,mc=new z,ci=new z,cs=new z,ls=new z,jl=new z,gc=new z,vc=new z,xc=new z,bc=new ht,_c=new ht,yc=new ht,tr=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),oi.subVectors(n,t),mc.subVectors(e,t);let a=Hn.dot(Hn),c=Hn.dot(oi),o=Hn.dot(mc),l=oi.dot(oi),u=oi.dot(mc),p=a*l-c*c;if(p===0)return r.set(0,0,0),null;let d=1/p,v=(l*o-c*u)*d,b=(a*u-c*o)*d;return r.set(1-v-b,b,v)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,s,r,a,c,o){return this.getBarycoord(e,t,n,s,ci)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,ci.x),o.addScaledVector(a,ci.y),o.addScaledVector(c,ci.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return bc.setScalar(0),_c.setScalar(0),yc.setScalar(0),bc.fromBufferAttribute(e,t),_c.fromBufferAttribute(e,n),yc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(bc,r.x),a.addScaledVector(_c,r.y),a.addScaledVector(yc,r.z),a}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),oi.subVectors(e,t),Hn.cross(oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Hn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,c;cs.subVectors(s,n),ls.subVectors(r,n),gc.subVectors(e,n);let o=cs.dot(gc),l=ls.dot(gc);if(o<=0&&l<=0)return t.copy(n);vc.subVectors(e,s);let u=cs.dot(vc),p=ls.dot(vc);if(u>=0&&p<=u)return t.copy(s);let d=o*p-u*l;if(d<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(n).addScaledVector(cs,a);xc.subVectors(e,r);let v=cs.dot(xc),b=ls.dot(xc);if(b>=0&&v<=b)return t.copy(r);let R=v*l-o*b;if(R<=0&&l>=0&&b<=0)return c=l/(l-b),t.copy(n).addScaledVector(ls,c);let g=u*b-v*p;if(g<=0&&p-u>=0&&v-b>=0)return jl.subVectors(r,s),c=(p-u)/(p-u+(v-b)),t.copy(s).addScaledVector(jl,c);let m=1/(g+R+d);return a=R*m,c=d*m,t.copy(n).addScaledVector(cs,a).addScaledVector(ls,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ei=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qr.copy(n.boundingBox)),qr.applyMatrix4(e.matrixWorld),this.union(qr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qs),Xr.subVectors(this.max,qs),hs.subVectors(e.a,qs),us.subVectors(e.b,qs),ds.subVectors(e.c,qs),!Mc(Id,hs,us,ds,Xr)))return!1;Mi.subVectors(us,hs),Si.subVectors(ds,us),Bi.subVectors(hs,ds);let t=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Bi.z,Bi.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Bi.z,0,-Bi.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Bi.y,Bi.x,0];return Mc(t,hs,us,ds,Xr)?(Kr.crossVectors(Mi,Si),t=[Kr.x,Kr.y,Kr.z],Mc(t,hs,us,ds,Xr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},li=[new z,new z,new z,new z,new z,new z,new z,new z],Gn=new z,qr=new Ei,hs=new z,us=new z,ds=new z,Mi=new z,Si=new z,Bi=new z,qs=new z,Xr=new z,Kr=new z,ki=new z,Id=[1,0,0,0,1,0,0,0,1];function Mc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ki.fromArray(i,r);let c=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),o=e.dot(ki),l=t.dot(ki),u=n.dot(ki);if(Math.max(-Math.max(o,l,u),Math.min(o,l,u))>c)return!1}return!0}var qt=new z,jr=new We,Ld=0,Ze=class extends $n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ld++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Oh,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=e!==void 0?rl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix3(e),this.setXY(t,jr.x,jr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_d(e,this.array)}};var nr=class extends Ze{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ir=class extends Ze{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dn=class extends Ze{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dd=new Ei,Xs=new z,Sc=new z,ys=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xs.subVectors(e,this.center);let t=Xs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xs.copy(e.center).add(Sc)),this.expandByPoint(Xs.copy(e.center).sub(Sc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Nd=0,Cn=new dt,wc=new Zn,fs=new z,Mn=new Ei,Ks=new Ei,Kn=new z,Yr=new z,Jr=new z,Nt=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(md(e)?ir:nr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yr.addVectors(this.boundingBox.min,Mn.min),Jr.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Yr),this.boundingBox.expandByPoint(Jr)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let c=t[r];Ks.setFromBufferAttribute(c),this.morphTargetsRelative?(Yr.addVectors(Mn.min,Ks.min),Jr.addVectors(Mn.max,Ks.max),Mn.expandByPoint(Yr),Mn.expandByPoint(Jr)):(Mn.expandByPoint(Ks.min),Mn.expandByPoint(Ks.max))}Mn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Kn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kn));if(t)for(let r=0,a=t.length;r<a;r++){let c=t[r],o=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)Kn.fromBufferAttribute(c,l),o&&(fs.fromBufferAttribute(e,l),Kn.add(fs)),s=Math.max(s,n.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let c=[],o=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)c[C]=new z,o[C]=new z;let u=new z,p=new z,d=new z,v=new We,b=new We,R=new We,g=new z,m=new z;function _(C,A,P){l[C]=l[A]=l[P]=1,u.fromBufferAttribute(n,C),p.fromBufferAttribute(n,A),d.fromBufferAttribute(n,P),v.fromBufferAttribute(r,C),b.fromBufferAttribute(r,A),R.fromBufferAttribute(r,P),p.sub(u),d.sub(u),b.sub(v),R.sub(v);let I=1/(b.x*R.y-R.x*b.y);isFinite(I)&&(g.copy(p).multiplyScalar(R.y).addScaledVector(d,-b.y).multiplyScalar(I),m.copy(d).multiplyScalar(b.x).addScaledVector(p,-R.x).multiplyScalar(I),c[C].add(g),c[A].add(g),c[P].add(g),o[C].add(m),o[A].add(m),o[P].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,A=y.length;C<A;++C){let P=y[C],I=P.start,D=P.count;for(let B=I,U=Math.min(e.count,I+D);B<U;B+=3)_(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let x=new z,w=new z,M=new z,f=new z;function S(C){M.fromBufferAttribute(s,C),f.copy(M);let A=c[C];x.copy(A),x.sub(M.multiplyScalar(M.dot(A))).normalize(),x.lengthSq()===0&&(Math.abs(f.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(f,x).normalize()),w.crossVectors(f,A);let I=w.dot(o[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,I)}for(let C=0,A=n.count;C<A;++C)l[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ze(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,v=n.count;d<v;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,c=new z,o=new z,l=new z,u=new z,p=new z;if(e)for(let d=0,v=e.count;d<v;d+=3){let b=e.getX(d+0),R=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,R),a.fromBufferAttribute(t,g),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),c.fromBufferAttribute(n,b),o.fromBufferAttribute(n,R),l.fromBufferAttribute(n,g),c.add(u),o.add(u),l.add(u),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(R,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,v=t.count;d<v;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kn.fromBufferAttribute(e,t),Kn.normalize(),e.setXYZ(t,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function e(c,o){let l=c.array,u=c.itemSize,p=c.normalized,d=new l.constructor(o.length*u),v=0,b=0;for(let R=0,g=o.length;R<g;R++){c.isInterleavedBufferAttribute?v=o[R]*c.data.stride+c.offset:v=o[R]*u;for(let m=0;m<u;m++)d[b++]=l[v++]}return new Ze(d,u,p)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let c in s){let o=s[c],l=e(o,n);t.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let o=[],l=r[c];for(let u=0,p=l.length;u<p;u++){let d=l[u],v=e(d,n);o.push(v)}t.morphAttributes[c]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,o=a.length;c<o;c++){let l=a[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(e[l]=o[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],u=[];for(let p=0,d=l.length;p<d;p++){let v=l[p];u.push(v.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],p=r[l];for(let d=0,v=p.length;d<v;d++)u.push(p[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ec=new z,Fd=new z,Ud=new Ye,Vn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ec.subVectors(n,t).cross(Fd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ec),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ud.getNormalMatrix(e),s=this.coplanarPoint(Ec).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Od=0,Wi=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=Ts,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fr,this.blendDst=fi,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=an,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ma,this.stencilZFail=ma,this.stencilZPass=ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let c in r){let o=r[c];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Vn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new We().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var hi=new z,Tc=new z,$r=new z,Zr=new z,Ra=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Tc.copy(e).add(t).multiplyScalar(.5),$r.copy(t).sub(e).normalize(),Zr.copy(this.origin).sub(Tc);let r=e.distanceTo(t)*.5,a=-this.direction.dot($r),c=Zr.dot(this.direction),o=-Zr.dot($r),l=Zr.lengthSq(),u=Math.abs(1-a*a),p,d,v,b;if(u>0)if(p=a*o-c,d=a*c-o,b=r*u,p>=0)if(d>=-b)if(d<=b){let R=1/u;p*=R,d*=R,v=p*(p+a*d+2*c)+d*(a*p+d+2*o)+l}else d=r,p=Math.max(0,-(a*d+c)),v=-p*p+d*(d+2*o)+l;else d=-r,p=Math.max(0,-(a*d+c)),v=-p*p+d*(d+2*o)+l;else d<=-b?(p=Math.max(0,-(-a*r+c)),d=p>0?-r:Math.min(Math.max(-r,-o),r),v=-p*p+d*(d+2*o)+l):d<=b?(p=0,d=Math.min(Math.max(-r,-o),r),v=d*(d+2*o)+l):(p=Math.max(0,-(a*r+c)),d=p>0?r:Math.min(Math.max(-r,-o),r),v=-p*p+d*(d+2*o)+l);else d=a>0?-r:r,p=Math.max(0,-(a*d+c)),v=-p*p+d*(d+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Tc).addScaledVector($r,d),v}intersectSphere(e,t){if(e.radius<0)return null;hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),c=n-a,o=n+a;return o<0?null:c<0?this.at(o,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,c,o,l=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(c=(e.min.z-d.z)*p,o=(e.max.z-d.z)*p):(c=(e.max.z-d.z)*p,o=(e.min.z-d.z)*p),n>o||c>s)||((c>n||n!==n)&&(n=c),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,c=this.direction,o=c.x,l=c.y,u=c.z,p=e.x-a.x,d=e.y-a.y,v=e.z-a.z,b=t.x-a.x,R=t.y-a.y,g=t.z-a.z,m=n.x-a.x,_=n.y-a.y,y=n.z-a.z,x=Math.abs(o),w=Math.abs(l),M=Math.abs(u),f,S,C,A,P,I,D,B,U,G,k,X;if(x>=w&&x>=M?(C=o,I=p,U=b,X=m,o>=0?(f=l,S=u,A=d,P=v,D=R,B=g,G=_,k=y):(f=u,S=l,A=v,P=d,D=g,B=R,G=y,k=_)):w>=M?(C=l,I=d,U=R,X=_,l>=0?(f=u,S=o,A=v,P=p,D=g,B=b,G=y,k=m):(f=o,S=u,A=p,P=v,D=b,B=g,G=m,k=y)):(C=u,I=v,U=g,X=y,u>=0?(f=o,S=l,A=p,P=d,D=b,B=R,G=m,k=_):(f=l,S=o,A=d,P=p,D=R,B=b,G=_,k=m)),C===0)return null;let K=f/C,ne=S/C,ve=1/C,se=A-K*I,W=P-ne*I,$=D-K*U,oe=B-ne*U,ie=G-K*X,de=k-ne*X,re=ie*oe-de*$,Re=se*de-W*ie,Ve=$*W-oe*se;if(s){if(re<0||Re<0||Ve<0)return null}else if((re<0||Re<0||Ve<0)&&(re>0||Re>0||Ve>0))return null;let pe=re+Re+Ve;if(pe===0)return null;let Ie=ve*(re*I+Re*U+Ve*X);return(pe>0?Ie<0:Ie>0)?null:this.at(Ie/pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ca=class extends Wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yl=new dt,zi=new Ra,Qr=new ys,Jl=new z,ea=new z,ta=new z,na=new z,$l=new z,Zl=new z,Ql=new z,ia=new We,sa=new We,ra=new We,Ac=new ht,aa=new ht,eh=new z,oa=new z,Je=class extends Zn{constructor(e=new Nt,t=new Ca){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],c=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){aa.setScalar(0);for(let l=0,u=a.length;l<u;l++){let p=o[l];p!==0&&(Ac.fromBufferAttribute(a[l],t),c?aa.addScaledVector(Ac,p):aa.addScaledVector(Ac.sub(n),p))}n.add(aa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(r),zi.copy(e.ray).recast(e.near),!(Qr.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Qr,Jl)===null||zi.origin.distanceToSquared(Jl)>(e.far-e.near)**2))&&(Yl.copy(r).invert(),zi.copy(e.ray).applyMatrix4(Yl),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,c=r.index,o=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,d=r.groups,v=r.drawRange;if(c!==null)if(Array.isArray(a))for(let b=0,R=d.length;b<R;b++){let g=d[b],m=a[g.materialIndex],_=Math.max(g.start,v.start),y=Math.min(c.count,Math.min(g.start+g.count,v.start+v.count));for(let x=_,w=y;x<w;x+=3){let M=c.getX(x),f=c.getX(x+1),S=c.getX(x+2);s=ca(this,m,e,n,l,u,p,M,f,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let b=Math.max(0,v.start),R=Math.min(c.count,v.start+v.count);for(let g=b,m=R;g<m;g+=3){let _=c.getX(g),y=c.getX(g+1),x=c.getX(g+2);s=ca(this,a,e,n,l,u,p,_,y,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let b=0,R=d.length;b<R;b++){let g=d[b],m=a[g.materialIndex],_=Math.max(g.start,v.start),y=Math.min(o.count,Math.min(g.start+g.count,v.start+v.count));for(let x=_,w=y;x<w;x+=3){let M=x,f=x+1,S=x+2;s=ca(this,m,e,n,l,u,p,M,f,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let b=Math.max(0,v.start),R=Math.min(o.count,v.start+v.count);for(let g=b,m=R;g<m;g+=3){let _=g,y=g+1,x=g+2;s=ca(this,a,e,n,l,u,p,_,y,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Bd(i,e,t,n,s,r,a,c){let o;if(e.side===gn?o=n.intersectTriangle(a,r,s,!0,c):o=n.intersectTriangle(s,r,a,e.side===Ci,c),o===null)return null;oa.copy(c),oa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(oa);return l<t.near||l>t.far?null:{distance:l,point:oa.clone(),object:i}}function ca(i,e,t,n,s,r,a,c,o,l){i.getVertexAttribute("position",c,ea),i.getVertexAttribute("position",o,ta),i.getVertexAttribute("position",l,na);let u=Bd(i,e,t,n,ea,ta,na,eh);if(u){let p=new z;tr.getBarycoord(eh,ea,ta,na,p),s&&(i.getVertexAttribute("uv",c,ia),i.getVertexAttribute("uv",o,sa),i.getVertexAttribute("uv",l,ra),u.uv=new We().addScaledVector(ia,p.x).addScaledVector(sa,p.y).addScaledVector(ra,p.z)),r&&(i.getVertexAttribute("uv1",c,ia),i.getVertexAttribute("uv1",o,sa),i.getVertexAttribute("uv1",l,ra),u.uv1=new We().addScaledVector(ia,p.x).addScaledVector(sa,p.y).addScaledVector(ra,p.z)),a&&(i.getVertexAttribute("normal",c,$l),i.getVertexAttribute("normal",o,Zl),i.getVertexAttribute("normal",l,Ql),u.normal=new z().addScaledVector($l,p.x).addScaledVector(Zl,p.y).addScaledVector(Ql,p.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:c,b:o,c:l,normal:new z,materialIndex:0};tr.getNormal(ea,ta,na,d.normal),u.face=d,u.barycoord=p}return u}var Dn=class extends Qt{constructor(e=null,t=1,n=1,s,r,a,c,o,l=vt,u=vt,p,d){super(null,a,c,o,l,u,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ht=class extends Ze{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Hi=new ys,kd=new We(.5,.5),la=new z,qi=class{constructor(e=new Vn,t=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){let s=this.planes,r=e.elements,a=r[0],c=r[1],o=r[2],l=r[3],u=r[4],p=r[5],d=r[6],v=r[7],b=r[8],R=r[9],g=r[10],m=r[11],_=r[12],y=r[13],x=r[14],w=r[15];if(s[0].setComponents(l-a,v-u,m-b,w-_).normalize(),s[1].setComponents(l+a,v+u,m+b,w+_).normalize(),s[2].setComponents(l+c,v+p,m+R,w+y).normalize(),s[3].setComponents(l-c,v-p,m-R,w-y).normalize(),n)s[4].setComponents(o,d,g,x).normalize(),s[5].setComponents(l-o,v-d,m-g,w-x).normalize();else if(s[4].setComponents(l-o,v-d,m-g,w-x).normalize(),t===In)s[5].setComponents(l+o,v+d,m+g,w+x).normalize();else if(t===Js)s[5].setComponents(o,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){Hi.center.set(0,0,0);let t=kd.distanceTo(e.center);return Hi.radius=.7071067811865476+t,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(la.x=s.normal.x>0?e.max.x:e.min.x,la.y=s.normal.y>0?e.max.y:e.min.y,la.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},th=new dt,Pa=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];th.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qi),n[s].setFromProjectionMatrix(th,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var sr=class extends Qt{constructor(e=[],t=pi,n,s,r,a,c,o,l,u){super(e,t,n,s,r,a,c,o,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rr=class extends Qt{constructor(e,t,n,s,r,a,c,o,l){super(e,t,n,s,r,a,c,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Nn=class extends Qt{constructor(e,t,n=En,s,r,a,c=vt,o=vt,l,u=Jn,p=1){if(u!==Jn&&u!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,a,c,o,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ar=class extends Nn{constructor(e,t=En,n=pi,s,r,a=vt,c=vt,o,l=Jn){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,c,o,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},or=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ms=class i extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],l=[],u=[],p=[],d=0,v=0;b("z","y","x",-1,-1,n,t,e,a,r,0),b("z","y","x",1,-1,n,t,-e,a,r,1),b("x","z","y",1,1,e,n,t,s,a,2),b("x","z","y",1,-1,e,n,-t,s,a,3),b("x","y","z",1,-1,e,t,n,s,r,4),b("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new dn(l,3)),this.setAttribute("normal",new dn(u,3)),this.setAttribute("uv",new dn(p,2));function b(R,g,m,_,y,x,w,M,f,S,C){let A=x/f,P=w/S,I=x/2,D=w/2,B=M/2,U=f+1,G=S+1,k=0,X=0,K=new z;for(let ne=0;ne<G;ne++){let ve=ne*P-D;for(let se=0;se<U;se++){let W=se*A-I;K[R]=W*_,K[g]=ve*y,K[m]=B,l.push(K.x,K.y,K.z),K[R]=0,K[g]=0,K[m]=M>0?1:-1,u.push(K.x,K.y,K.z),p.push(se/f),p.push(1-ne/S),k+=1}}for(let ne=0;ne<S;ne++)for(let ve=0;ve<f;ve++){let se=d+ve+U*ne,W=d+ve+U*(ne+1),$=d+(ve+1)+U*(ne+1),oe=d+(ve+1)+U*ne;o.push(se,W,oe),o.push(W,$,oe),X+=6}c.addGroup(v,X,C),v+=X,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ia=class i extends Nt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];c(s),l(n),u(),this.setAttribute("position",new dn(r,3)),this.setAttribute("normal",new dn(r.slice(),3)),this.setAttribute("uv",new dn(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(_){let y=new z,x=new z,w=new z;for(let M=0;M<t.length;M+=3)v(t[M+0],y),v(t[M+1],x),v(t[M+2],w),o(y,x,w,_)}function o(_,y,x,w){let M=w+1,f=[];for(let S=0;S<=M;S++){f[S]=[];let C=_.clone().lerp(x,S/M),A=y.clone().lerp(x,S/M),P=M-S;for(let I=0;I<=P;I++)I===0&&S===M?f[S][I]=C:f[S][I]=C.clone().lerp(A,I/P)}for(let S=0;S<M;S++)for(let C=0;C<2*(M-S)-1;C++){let A=Math.floor(C/2);C%2===0?(d(f[S][A+1]),d(f[S+1][A]),d(f[S][A])):(d(f[S][A+1]),d(f[S+1][A+1]),d(f[S+1][A]))}}function l(_){let y=new z;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(_),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function u(){let _=new z;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let x=g(_)/2/Math.PI+.5,w=m(_)/Math.PI+.5;a.push(x,1-w)}b(),p()}function p(){for(let _=0;_<a.length;_+=6){let y=a[_+0],x=a[_+2],w=a[_+4],M=Math.max(y,x,w),f=Math.min(y,x,w);M>.9&&f<.1&&(y<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function v(_,y){let x=_*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function b(){let _=new z,y=new z,x=new z,w=new z,M=new We,f=new We,S=new We;for(let C=0,A=0;C<r.length;C+=9,A+=6){_.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),x.set(r[C+6],r[C+7],r[C+8]),M.set(a[A+0],a[A+1]),f.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),w.copy(_).add(y).add(x).divideScalar(3);let P=g(w);R(M,A+0,_,P),R(f,A+2,y,P),R(S,A+4,x,P)}}function R(_,y,x,w){w<0&&_.x===1&&(a[y]=_.x-1),x.x===0&&x.z===0&&(a[y]=w/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var cr=class i extends Ia{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var lr=class i extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,c=Math.floor(n),o=Math.floor(s),l=c+1,u=o+1,p=e/c,d=t/o,v=[],b=[],R=[],g=[];for(let m=0;m<u;m++){let _=m*d-a;for(let y=0;y<l;y++){let x=y*p-r;b.push(x,-_,0),R.push(0,0,1),g.push(y/c),g.push(1-m/o)}}for(let m=0;m<o;m++)for(let _=0;_<c;_++){let y=_+l*m,x=_+l*(m+1),w=_+1+l*(m+1),M=_+1+l*m;v.push(y,x,M),v.push(x,w,M)}this.setIndex(v),this.setAttribute("position",new dn(b,3)),this.setAttribute("normal",new dn(R,3)),this.setAttribute("uv",new dn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Yi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(nh(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(nh(s[0])){let r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=Yi(i[t]);for(let s in n)e[s]=n[s]}return e}function nh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function al(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Vh={clone:Yi,merge:on},Hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends Wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hd,this.fragmentShader=Gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=zd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new We().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new dt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nt=class extends Qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var La=class extends Wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ch,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Da=class extends Wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ps(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ti=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let c=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(n=2,r=c);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let c=n+a>>>1;e<t[c]?a=c:n=c+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Na=class extends Ti{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cc,endingEnd:Cc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,c=s[r],o=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case Pc:r=e,c=2*t-n;break;case Ic:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Pc:a=e,o=2*n-t;break;case Ic:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(o-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,v=this._weightNext,b=(n-t)/(s-t),R=b*b,g=R*b,m=-d*g+2*d*R-d*b,_=(1+d)*g+(-1.5-2*d)*R+(-.5+d)*b+1,y=(-1-v)*g+(1.5+v)*R+.5*b,x=v*g-v*R;for(let w=0;w!==c;++w)r[w]=m*a[u+w]+_*a[l+w]+y*a[o+w]+x*a[p+w];return r}},Fa=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=(n-t)/(s-t),p=1-u;for(let d=0;d!==c;++d)r[d]=a[l+d]*p+a[o+d]*u;return r}},Ua=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Oa=class extends Ti{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=this.inTangents,p=this.outTangents;if(!u||!p){let b=(n-t)/(s-t),R=1-b;for(let g=0;g!==c;++g)r[g]=a[l+g]*R+a[o+g]*b;return r}let d=c*2,v=e-1;for(let b=0;b!==c;++b){let R=a[l+b],g=a[o+b],m=v*d+b*2,_=p[m],y=p[m+1],x=e*d+b*2,w=u[x],M=u[x+1],f=Wd(n,t,_,w,s);r[b]=Wh(f,R,y,M,g)}return r}};function Wh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Vd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Wd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let c=Wh(r,e,t,n,s)-i;if(Math.abs(c)<1e-10)break;let o=Vd(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-c/o))}return r}var wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ps(t,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ps(e.times,Array),values:ps(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ha(e.settings)&&(n.settings={inTangents:ps(e.settings.inTangents,Array),outTangents:ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Oa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case js:t=this.InterpolantFactoryMethodDiscrete;break;case wa:t=this.InterpolantFactoryMethodLinear;break;case pa:t=this.InterpolantFactoryMethodSmooth;break;case Rc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return wa;case this.InterpolantFactoryMethodSmooth:return pa;case this.InterpolantFactoryMethodBezier:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ha(this.settings)&&(ih(this.settings.inTangents,e),ih(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ha(this.settings)&&(sh(this.settings.inTangents,e),sh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==r;c++){let o=n[c];if(typeof o=="number"&&isNaN(o)){qe("KeyframeTrack: Time is not a valid number.",this,c,o),e=!1;break}if(a!==null&&a>o){qe("KeyframeTrack: Out of order keys.",this,c,o,a),e=!1;break}a=o}if(s!==void 0&&vd(s))for(let c=0,o=s.length;c!==o;++c){let l=s[c];if(isNaN(l)){qe("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pa,r=e.length-1,a=1;for(let c=1;c<r;++c){let o=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(s)o=!0;else{let p=c*n,d=p-n,v=p+n;for(let b=0;b!==n;++b){let R=t[p+b];if(R!==t[d+b]||R!==t[v+b]){o=!0;break}}}if(o){if(c!==a){e[a]=e[c];let p=c*n,d=a*n;for(let v=0;v!==n;++v)t[d+v]=t[p+v]}++a}}if(r>0){e[a]=e[r];for(let c=r*n,o=a*n,l=0;l!==n;++l)t[o+l]=t[c+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ih(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function sh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=wa;var Ai=class extends wn{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=js;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Ba.prototype.ValueTypeName="color";var ka=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};ka.prototype.ValueTypeName="number";var za=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=(n-t)/(s-t),l=e*c;for(let u=l+c;l!==u;l+=4)fn.slerpFlat(r,0,a,l-c,a,l,o);return r}},hr=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new za(this.times,this.values,this.getValueSize(),e)}};hr.prototype.ValueTypeName="quaternion";hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends wn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=js;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="vector";var Ga=class{constructor(e,t,n){let s=this,r=!1,a=0,c=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,c),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,c),a===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,p){return l.push(u,p),this},this.removeHandler=function(u){let p=l.indexOf(u);return p!==-1&&l.splice(p,2),this},this.getHandler=function(u){for(let p=0,d=l.length;p<d;p+=2){let v=l[p],b=l[p+1];if(v.global&&(v.lastIndex=0),v.test(u))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qh=new Ga,Va=class{constructor(e){this.manager=e!==void 0?e:qh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Va.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=new z,da=new fn,jn=new z,mn=class extends Zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ua,da,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ua,da,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},wi=new z,rh=new We,ah=new We,un=class extends mn{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ea*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(rc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,rh,ah),t.subVectors(ah,rh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/l,s*=a.width/o,n*=a.height/l}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ss=class extends mn{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,c=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,c-=u*this.view.offsetY,o=c-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Kt=class extends Nt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ms=-90,gs=1,ws=class extends Zn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(ms,gs,e,t);s.layers=this.layers,this.add(s);let r=new un(ms,gs,e,t);r.layers=this.layers,this.add(r);let a=new un(ms,gs,e,t);a.layers=this.layers,this.add(a);let c=new un(ms,gs,e,t);c.layers=this.layers,this.add(c);let o=new un(ms,gs,e,t);o.layers=this.layers,this.add(o);let l=new un(ms,gs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,c,o]=t;for(let l of t)this.remove(l);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,o,l,u]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let R=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=R,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,d,v),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},Wa=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ol="\\[\\]\\.:\\/",qd=new RegExp("["+ol+"]","g"),cl="[^"+ol+"]",Xd="[^"+ol.replace("\\.","")+"]",Kd=/((?:WC+[\/:])*)/.source.replace("WC",cl),jd=/(WCOD+)?/.source.replace("WCOD",Xd),Yd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cl),Jd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cl),$d=new RegExp("^"+Kd+jd+Yd+Jd+"$"),Zd=["material","materials","bones","map"],fa=["__proto__","constructor","prototype"],Lc=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qd,"")}static parseTrackName(e){let t=$d.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===t||c.uuid===t)return c;let o=n(c.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(fa.includes(n)||fa.includes(t.objectIndex)||fa.includes(s)||fa.includes(r)){qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Lc;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mv=new Float32Array(1);var Dc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var ui=Qd();function Qd(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let l=o-127;l<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):l<-14?(n[o]=1024>>-l-14,n[o|256]=1024>>-l-14|32768,s[o]=-l-1,s[o|256]=-l-1):l<=15?(n[o]=l+15<<10,n[o|256]=l+15<<10|32768,s[o]=13,s[o|256]=13):l<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),c=new Uint32Array(64);for(let o=1;o<1024;++o){let l=o<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[o]=l|u}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(c[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:c}}function ef(i){Math.abs(i)>65504&&Xe("DataUtils.toHalfFloat(): Value out of range."),i=ct(i,-65504,65504),ui.floatView[0]=i;let e=ui.uint32View[0],t=e>>23&511;return ui.baseTable[t]+((e&8388607)>>ui.shiftTable[t])}function tf(i){let e=i>>10;return ui.uint32View[0]=ui.mantissaTable[ui.offsetTable[e]+(i&1023)]+ui.exponentTable[e],ui.floatView[0]}var ur=class{static toHalfFloat(e){return ef(e)}static fromHalfFloat(e){return tf(e)}};function ll(i,e,t,n){let s=nf(n);switch(t){case Zc:return i*e;case mi:return i*e/s.components*s.byteLength;case Ya:return i*e/s.components*s.byteLength;case bn:return i*e*2/s.components*s.byteLength;case Ja:return i*e*2/s.components*s.byteLength;case Qc:return i*e*3/s.components*s.byteLength;case Tn:return i*e*4/s.components*s.byteLength;case $a:return i*e*4/s.components*s.byteLength;case gr:case vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xr:case br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qa:case to:return Math.max(i,16)*Math.max(e,8)/4;case Za:case eo:return Math.max(i,8)*Math.max(e,8)/2;case no:case io:case ro:case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case so:case _r:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case po:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _o:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case So:case wo:case Eo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case To:case Ao:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yr:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nf(i){switch(i){case Gt:case jc:return{byteLength:1,components:1};case As:case Yc:case Zt:return{byteLength:2,components:1};case Ka:case ja:return{byteLength:2,components:4};case En:case Xa:case en:return{byteLength:4,components:1};case Jc:case $c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function fu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function rf(i){let e=new WeakMap;function t(o,l){let u=o.array,p=o.usage,d=u.byteLength,v=i.createBuffer();i.bindBuffer(l,v),i.bufferData(l,u,p),o.onUploadCallback();let b;if(u instanceof Float32Array)b=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)b=i.HALF_FLOAT;else if(u instanceof Uint16Array)b=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)b=i.SHORT;else if(u instanceof Uint32Array)b=i.UNSIGNED_INT;else if(u instanceof Int32Array)b=i.INT;else if(u instanceof Int8Array)b=i.BYTE;else if(u instanceof Uint8Array)b=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)b=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:v,type:b,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,u){let p=l.array,d=l.updateRanges;if(i.bindBuffer(u,o),d.length===0)i.bufferSubData(u,0,p);else{d.sort(s);let v=0;for(let b=1;b<d.length;b++){let R=d[v],g=d[b];g.start<=R.start+R.count+1?R.count=Math.max(R.count,g.start+g.count-R.start):(++v,d[v]=g)}d.length=v+1;for(let b=0,R=d.length;b<R;b++){let g=d[b];i.bufferSubData(u,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o,l){return o.start-l.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function c(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let p=e.get(o);(!p||p.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:r,remove:a,update:c}}var af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,of=`#ifdef USE_ALPHAHASH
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
#endif`,cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,df=`#ifdef USE_AOMAP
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
#endif`,ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pf=`#ifdef USE_BATCHING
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
#endif`,mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bf=`#ifdef USE_IRIDESCENCE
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
#endif`,_f=`#ifdef USE_BUMPMAP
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
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cf=`#define PI 3.141592653589793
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
} // validated`,Pf=`vec3 transformedNormal = objectNormal;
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
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ff="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Of=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xf=`#ifdef USE_GRADIENTMAP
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
}`,Kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$f=`#ifdef USE_ANISOTROPY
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
#endif`,Zf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,np=`PhysicalMaterial material;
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
#endif`,ip=`uniform sampler2D dfgLUT;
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
}`,sp=`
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
#endif`,rp=`#if defined( RE_IndirectDiffuse )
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
#endif`,ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,op=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mp=`#if defined( USE_POINTS_UV )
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
#endif`,gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bp=`#if defined( USE_MORPHCOLORS )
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
#endif`,_p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`#ifdef USE_MORPHTARGETS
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
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rp=`#ifdef USE_NORMALMAP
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
#endif`,Cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wp=`float getShadowMask() {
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
}`,qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,Kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,Yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qp=`#ifdef USE_TRANSMISSION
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
#endif`,e0=`#ifdef USE_TRANSMISSION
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a0=`uniform sampler2D t2D;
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c0=`uniform float backgroundBlurriness;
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`#include <common>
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
}`,d0=`#if DEPTH_PACKING == 3200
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
}`,f0=`#define DISTANCE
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
}`,p0=`#define DISTANCE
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`uniform float scale;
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
}`,x0=`uniform vec3 diffuse;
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
}`,b0=`#include <common>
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
}`,_0=`uniform vec3 diffuse;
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
}`,y0=`#define LAMBERT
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
}`,M0=`#define LAMBERT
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
}`,S0=`#define MATCAP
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
}`,w0=`#define MATCAP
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
}`,E0=`#define NORMAL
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
}`,T0=`#define NORMAL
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
}`,A0=`#define PHONG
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
}`,R0=`#define PHONG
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
}`,C0=`#define STANDARD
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
}`,P0=`#define STANDARD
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
}`,I0=`#define TOON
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
}`,L0=`#define TOON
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
}`,D0=`uniform float size;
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
}`,N0=`uniform vec3 diffuse;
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
}`,F0=`#include <common>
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
}`,U0=`uniform vec3 color;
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
}`,O0=`uniform float rotation;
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
}`,B0=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:af,alphahash_pars_fragment:of,alphamap_fragment:cf,alphamap_pars_fragment:lf,alphatest_fragment:hf,alphatest_pars_fragment:uf,aomap_fragment:df,aomap_pars_fragment:ff,batching_pars_vertex:pf,batching_vertex:mf,begin_vertex:gf,beginnormal_vertex:vf,bsdfs:xf,iridescence_fragment:bf,bumpmap_pars_fragment:_f,clipping_planes_fragment:yf,clipping_planes_pars_fragment:Mf,clipping_planes_pars_vertex:Sf,clipping_planes_vertex:wf,color_fragment:Ef,color_pars_fragment:Tf,color_pars_vertex:Af,color_vertex:Rf,common:Cf,defaultnormal_vertex:Pf,displacementmap_pars_vertex:If,displacementmap_vertex:Lf,emissivemap_fragment:Df,emissivemap_pars_fragment:Nf,colorspace_fragment:Ff,colorspace_pars_fragment:Uf,envmap_fragment:Of,envmap_common_pars_fragment:Bf,envmap_pars_fragment:kf,envmap_pars_vertex:zf,envmap_physical_pars_fragment:$f,envmap_vertex:Hf,fog_vertex:Gf,fog_pars_vertex:Vf,fog_fragment:Wf,fog_pars_fragment:qf,gradientmap_pars_fragment:Xf,lightmap_pars_fragment:Kf,lights_lambert_fragment:jf,lights_lambert_pars_fragment:Yf,lights_pars_begin:Jf,lights_toon_fragment:Zf,lights_toon_pars_fragment:Qf,lights_phong_fragment:ep,lights_phong_pars_fragment:tp,lights_physical_fragment:np,lights_physical_pars_fragment:ip,lights_fragment_begin:sp,lights_fragment_maps:rp,lights_fragment_end:ap,lightprobes_pars_fragment:op,logdepthbuf_fragment:cp,logdepthbuf_pars_fragment:lp,logdepthbuf_pars_vertex:hp,logdepthbuf_vertex:up,map_fragment:dp,map_pars_fragment:fp,map_particle_fragment:pp,map_particle_pars_fragment:mp,metalnessmap_fragment:gp,metalnessmap_pars_fragment:vp,morphinstance_vertex:xp,morphcolor_vertex:bp,morphnormal_vertex:_p,morphtarget_pars_vertex:yp,morphtarget_vertex:Mp,normal_fragment_begin:Sp,normal_fragment_maps:wp,normal_pars_fragment:Ep,normal_pars_vertex:Tp,normal_vertex:Ap,normalmap_pars_fragment:Rp,clearcoat_normal_fragment_begin:Cp,clearcoat_normal_fragment_maps:Pp,clearcoat_pars_fragment:Ip,iridescence_pars_fragment:Lp,opaque_fragment:Dp,packing:Np,premultiplied_alpha_fragment:Fp,project_vertex:Up,dithering_fragment:Op,dithering_pars_fragment:Bp,roughnessmap_fragment:kp,roughnessmap_pars_fragment:zp,shadowmap_pars_fragment:Hp,shadowmap_pars_vertex:Gp,shadowmap_vertex:Vp,shadowmask_pars_fragment:Wp,skinbase_vertex:qp,skinning_pars_vertex:Xp,skinning_vertex:Kp,skinnormal_vertex:jp,specularmap_fragment:Yp,specularmap_pars_fragment:Jp,tonemapping_fragment:$p,tonemapping_pars_fragment:Zp,transmission_fragment:Qp,transmission_pars_fragment:e0,uv_pars_fragment:t0,uv_pars_vertex:n0,uv_vertex:i0,worldpos_vertex:s0,background_vert:r0,background_frag:a0,backgroundCube_vert:o0,backgroundCube_frag:c0,cube_vert:l0,cube_frag:h0,depth_vert:u0,depth_frag:d0,distance_vert:f0,distance_frag:p0,equirect_vert:m0,equirect_frag:g0,linedashed_vert:v0,linedashed_frag:x0,meshbasic_vert:b0,meshbasic_frag:_0,meshlambert_vert:y0,meshlambert_frag:M0,meshmatcap_vert:S0,meshmatcap_frag:w0,meshnormal_vert:E0,meshnormal_frag:T0,meshphong_vert:A0,meshphong_frag:R0,meshphysical_vert:C0,meshphysical_frag:P0,meshtoon_vert:I0,meshtoon_frag:L0,points_vert:D0,points_frag:N0,shadow_vert:F0,shadow_frag:U0,sprite_vert:O0,sprite_frag:B0},Er=class extends Ut{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new sr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ms(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Xi});r.uniforms.tEquirect.value=t;let a=new Je(s,r),c=t.minFilter;return t.minFilter===$t&&(t.minFilter=ft),new ws(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Lo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ws(1,10,null),this._boxMesh=new Je(new Ms(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===pi||e.mapping===Pi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Do(i,e,t){return new Er(i,{minFilter:$t,generateMipmaps:e,type:Zt,colorSpace:Gi,depthBuffer:t})}function Cs(i,e,t){return new Qn({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:gn,blending:Xi,depthTest:!1,depthWrite:!1})}function Xh(i){return Cs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kh(i){return Cs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var k0=256,jh=256,z0=512,dl=class{constructor(e){this._cubeMapGenerator=new Lo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Co(6/r),16),k0),c=Math.min(2*a,jh),o=2/c,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-o*o/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Do(a,!1,!1),n.texture.minFilter=ft);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=H0());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(p.width/c),d.sourceSize.value=c,d.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===pi||e.mapping===Pi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Co(s),jh),z0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Do(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function H0(){return Cs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},ii={basic:{uniforms:on([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:on([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:on([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:on([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:on([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new lt(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:on([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:on([Ae.points,Ae.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:on([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:on([Ae.common,Ae.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:on([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:on([Ae.sprite,Ae.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:on([Ae.common,Ae.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:on([Ae.lights,Ae.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};ii.physical={uniforms:on([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Po={r:0,b:0,g:0},G0=new dt,pu=new Ye;pu.set(-1,0,0,0,1,0,0,0,1);function V0(i,e,t,n,s,r){let a=new lt(0),c=s===!0?0:1,o,l,u=null,p=0,d=null,v=new WeakMap,b=null;function R(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let f=M.mapping;(f===pi||f===Pi||f===pr||f===mr)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(w):M=e.get(M)}return M}function g(w){let M=w.background,f=v.get(w);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},v.set(w,f));let S=w.backgroundBlurriness;if(f.texture!==M||f.version!==M.pmremVersion||f.blurriness!==S){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;b===null&&(b=new dl(i)),f.renderTarget=b.fromTexture(M,S,f.renderTarget),f.texture!==M&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),M.addEventListener("dispose",f.onTextureDispose),f.texture=M),f.version=M.pmremVersion,f.blurriness=S}return f.renderTarget.texture}function m(w){let M=!1,f=R(w);f===null?y(a,c):f&&f.isColor&&(y(f,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(w,M){let f=R(M);f&&f.isCubeTexture?(l===void 0&&(l=new Je(new Ms(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Yi(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=f,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(G0.makeRotationFromEuler(M.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(pu),l.material.toneMapped=at.getTransfer(f.colorSpace)!==gt,(u!==f||p!==f.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=f,p=f.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new Je(new lr(2,2),new Qn({name:"BackgroundMaterial",uniforms:Yi(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,o.material.toneMapped=at.getTransfer(f.colorSpace)!==gt,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||p!==f.version||d!==i.toneMapping)&&(o.material.needsUpdate=!0,u=f,p=f.version,d=i.toneMapping),o.layers.enableAll(),w.unshift(o,o.geometry,o.material,0,0,null))}function y(w,M){w.getRGB(Po,al(i)),t.buffers.color.setClear(Po.r,Po.g,Po.b,M,r)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),v=new WeakMap,b!==null&&(b.dispose(),b=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),c=M,y(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,y(a,c)},render:m,addToRenderList:_,dispose:x}}function W0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function c(P,I,D,B,U){let G=!1,k=p(P,B,D,I);r!==k&&(r=k,l(r.object)),G=v(P,B,D,U),G&&b(P,B,D,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,x(P,I,D,B),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function o(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function p(P,I,D,B){let U=B.wireframe===!0,G=n[I.id];G===void 0&&(G={},n[I.id]=G);let k=P.isInstancedMesh===!0?P.id:0,X=G[k];X===void 0&&(X={},G[k]=X);let K=X[D.id];K===void 0&&(K={},X[D.id]=K);let ne=K[U];return ne===void 0&&(ne=d(o()),K[U]=ne),ne}function d(P){let I=[],D=[],B=[];for(let U=0;U<t;U++)I[U]=0,D[U]=0,B[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:B,object:P,attributes:{},index:null}}function v(P,I,D,B){let U=r.attributes,G=I.attributes,k=0,X=D.getAttributes();for(let K in X)if(X[K].location>=0){let ve=U[K],se=G[K];if(se===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(se=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(se=P.instanceColor)),ve===void 0||ve.attribute!==se||se&&ve.data!==se.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function b(P,I,D,B){let U={},G=I.attributes,k=0,X=D.getAttributes();for(let K in X)if(X[K].location>=0){let ve=G[K];ve===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(ve=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(ve=P.instanceColor));let se={};se.attribute=ve,ve&&ve.data&&(se.data=ve.data),U[K]=se,k++}r.attributes=U,r.attributesNum=k,r.index=B}function R(){let P=r.newAttributes;for(let I=0,D=P.length;I<D;I++)P[I]=0}function g(P){m(P,0)}function m(P,I){let D=r.newAttributes,B=r.enabledAttributes,U=r.attributeDivisors;D[P]=1,B[P]===0&&(i.enableVertexAttribArray(P),B[P]=1),U[P]!==I&&(i.vertexAttribDivisor(P,I),U[P]=I)}function _(){let P=r.newAttributes,I=r.enabledAttributes;for(let D=0,B=I.length;D<B;D++)I[D]!==P[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function y(P,I,D,B,U,G,k){k===!0?i.vertexAttribIPointer(P,I,D,U,G):i.vertexAttribPointer(P,I,D,B,U,G)}function x(P,I,D,B){R();let U=B.attributes,G=D.getAttributes(),k=I.defaultAttributeValues;for(let X in G){let K=G[X];if(K.location>=0){let ne=U[X];if(ne===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ne=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ne=P.instanceColor)),ne!==void 0){let ve=ne.normalized,se=ne.itemSize,W=e.get(ne);if(W===void 0)continue;let $=W.buffer,oe=W.type,ie=W.bytesPerElement,de=oe===i.INT||oe===i.UNSIGNED_INT||ne.gpuType===Xa;if(ne.isInterleavedBufferAttribute){let re=ne.data,Re=re.isInterleavedBuffer===!0?re.stride:re.itemSize,Ve=ne.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let pe=0;pe<K.locationSize;pe++)m(K.location+pe,re.meshPerAttribute);P.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let pe=0;pe<K.locationSize;pe++)g(K.location+pe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let pe=0;pe<K.locationSize;pe++)y(K.location+pe,se/K.locationSize,oe,ve,Re*ie,(Ve+se/K.locationSize*pe)*ie,de)}else{if(ne.isInstancedBufferAttribute){for(let re=0;re<K.locationSize;re++)m(K.location+re,ne.meshPerAttribute);P.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let re=0;re<K.locationSize;re++)g(K.location+re);i.bindBuffer(i.ARRAY_BUFFER,$);for(let re=0;re<K.locationSize;re++)y(K.location+re,se/K.locationSize,oe,ve,se*ie,se/K.locationSize*re*ie,de)}}else if(k!==void 0){let ve=k[X];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(K.location,ve);break;case 3:i.vertexAttrib3fv(K.location,ve);break;case 4:i.vertexAttrib4fv(K.location,ve);break;default:i.vertexAttrib1fv(K.location,ve)}}}}_()}function w(){C();for(let P in n){let I=n[P];for(let D in I){let B=I[D];for(let U in B){let G=B[U];for(let k in G)u(G[k].object),delete G[k];delete B[U]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let I=n[P.id];for(let D in I){let B=I[D];for(let U in B){let G=B[U];for(let k in G)u(G[k].object),delete G[k];delete B[U]}}delete n[P.id]}function f(P){for(let I in n){let D=n[I];for(let B in D){let U=D[B];if(U[P.id]===void 0)continue;let G=U[P.id];for(let k in G)u(G[k].object),delete G[k];delete U[P.id]}}}function S(P){for(let I in n){let D=n[I],B=P.isInstancedMesh===!0?P.id:0,U=D[B];if(U!==void 0){for(let G in U){let k=U[G];for(let X in k)u(k[X].object),delete k[X];delete U[G]}delete D[B],Object.keys(D).length===0&&delete n[I]}}}function C(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:C,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:f,initAttributes:R,enableAttribute:g,disableUnusedAttributes:_}}function q0(i,e,t){let n;function s(o){n=o}function r(o,l){i.drawArrays(n,o,l),t.update(l,n,1)}function a(o,l,u){u!==0&&(i.drawArraysInstanced(n,o,l,u),t.update(l,n,u))}function c(o,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,l,0,u);let d=0;for(let v=0;v<u;v++)d+=l[v];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function X0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Tn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(f){let S=f===Zt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Gt&&f!==en&&!S&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=o(l);u!==l&&(Xe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:v,maxVertexTextures:b,maxTextureSize:R,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,maxSamples:w,samples:M}}function K0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Vn,c=new Ye,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let v=p.length!==0||d||n!==0||s;return s=d,n=p.length,v},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=u(p,d,0)},this.setState=function(p,d,v){let b=p.clippingPlanes,R=p.clipIntersection,g=p.clipShadows,m=i.get(p);if(!s||b===null||b.length===0||r&&!g)r?u(null):l();else{let _=r?0:n,y=_*4,x=m.clippingState||null;o.value=x,x=u(b,d,y,v);for(let w=0;w!==y;++w)x[w]=t[w];m.clippingState=x,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=_}};function l(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(p,d,v,b){let R=p!==null?p.length:0,g=null;if(R!==0){if(g=o.value,b!==!0||g===null){let m=v+R*4,_=d.matrixWorldInverse;c.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,x=v;y!==R;++y,x+=4)a.copy(p[y]).applyMatrix4(_,c),a.normal.toArray(g,x),g[x+3]=a.constant}o.value=g,o.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,g}}var Yh=256,j0=3,Y0=20,mu=256,gu=16,J0=3,$0=new z,Z0=new lt,No=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:c=$0}=r,o=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let p=o.autoClear,d=o.autoClearColor,v=o.autoClearDepth,b=o.autoClearStencil,R=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,R===null&&(e.background=o.getClearColor(Z0));let g=new ws(n,s,u);return g.position.copy(c),g.update(o,e),o.autoClear=p,o.autoClearColor=d,o.autoClearDepth=v,o.autoClearStencil=b,e.background=R,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yh,Co(e))}_fromTexture(e,t){e.mapping===pi||e.mapping===Pi?this._setSize(e.image.length===0?Yh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Do(e,!1,!1),n=Math.log2(e)-j0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Do(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Q0(),this._integrationMaterial=em());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/gu);for(let a=0;a<=n;a++){let c=i.lodToRoughness(a,n);if(a>n-J0)r.roughness.value=c,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=c>0?Math.log2(t)+.5*Math.log2(6/(mu*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=tm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Q0(){return Cs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mu}u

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
	`)}function em(){return Cs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gu}},`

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
	`)}function tm(){return Cs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Y0}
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
	`)}function nm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,v=!1){return d==null?null:v?a(d):r(d)}function r(d){if(d&&d.isTexture){let v=d.mapping;if(v===pr||v===mr)if(e.has(d)){let b=e.get(d).texture;return c(b,d.mapping)}else{let b=d.image;if(b&&b.height>0){let R=new Er(b.height);return R.fromEquirectangularTexture(i,d),e.set(d,R),d.addEventListener("dispose",l),c(R.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let v=d.mapping,b=v===pr||v===mr,R=v===pi||v===Pi;if(b||R){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new No(i)),g=b?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return b&&_&&_.height>0||R&&_&&o(_)?(n===null&&(n=new No(i)),g=b?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function c(d,v){return v===pr?d.mapping=pi:v===mr&&(d.mapping=Pi),d}function o(d){let v=0,b=6;for(let R=0;R<b;R++)d[R]!==void 0&&v++;return v===b}function l(d){let v=d.target;v.removeEventListener("dispose",l);let b=e.get(v);b!==void 0&&(e.delete(v),b.dispose())}function u(d){let v=d.target;v.removeEventListener("dispose",u);let b=t.get(v);b!==void 0&&(t.delete(v),b.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function im(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Yn("WebGLRenderer: "+n+" extension not supported."),s}}}function sm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(b=>delete s[b]);function c(b){o(b.target)}function o(b){b.index!==null&&e.remove(b.index);for(let g in b.attributes)e.remove(b.attributes[g]);b.removeEventListener("dispose",c),delete s[b.id],a.unregister(b);let R=r.get(b);R&&(e.remove(R),r.delete(b)),n.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,t.memory.geometries--}function l(b,R){return s[R.id]!==void 0||(R.addEventListener("dispose",c),s[R.id]=new WeakRef(R),a.register(R,R.id,R),t.memory.geometries++),R}function u(b){let R=b.attributes;for(let g in R)e.update(R[g],i.ARRAY_BUFFER)}function p(b){let R=b.index,g=b.attributes.position,m=0;if(g===void 0)return;let _=R!==null?R.count:g.count-1,y=g.count>=65535?ir:nr,x=new y(Math.ceil(_/3)*6,1),w=x.array;if(R!==null){let f=R.array;m=R.version;for(let S=0,C=0;S<_;S+=3){let A=f[S+0],P=f[S+1],I=f[S+2];w[C++]=A,w[C++]=P,w[C++]=P,w[C++]=I,w[C++]=I,w[C++]=A}}else{m=g.version;for(let f=0,S=0;f<_;f+=3){let C=f+0,A=f+1,P=f+2;w[S++]=C,w[S++]=A,w[S++]=A,w[S++]=P,w[S++]=P,w[S++]=C}}x.version=m;let M=r.get(b);M&&e.remove(M),r.set(b,x)}function d(b){let R=r.get(b);if(R){let g=b.index;g!==null&&R.version<g.version&&p(b)}else p(b);return r.get(b)}function v(){for(let b in s){let R=s[b].deref();R!==void 0&&o(R)}}return{get:l,update:u,getWireframeAttribute:d,dispose:v}}function rm(i,e,t){let n;function s(p){n=p}let r,a;function c(p){r=p.type,a=p.bytesPerElement}function o(p,d){i.drawElements(n,d,r,p*a),t.update(d,n,1)}function l(p,d,v){v!==0&&(i.drawElementsInstanced(n,d,r,p*a,v),t.update(d,n,v))}function u(p,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,v);let R=0;for(let g=0;g<v;g++)R+=d[g];t.update(R,n,1)}this.setMode=s,this.setIndex=c,this.render=o,this.renderInstances=l,this.renderMultiDraw=u}function am(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=c*(r/3);break;case i.LINES:t.lines+=c*(r/2);break;case i.LINE_STRIP:t.lines+=c*(r-1);break;case i.LINE_LOOP:t.lines+=c*r;break;case i.POINTS:t.points+=c*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function om(i,e,t){let n=new WeakMap,s=new ht;function r(a,c,o){let l=a.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=u!==void 0?u.length:0,d=n.get(c);if(d===void 0||d.count!==p){let C=function(){f.dispose(),n.delete(c),c.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let v=c.morphAttributes.position!==void 0,b=c.morphAttributes.normal!==void 0,R=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],m=c.morphAttributes.normal||[],_=c.morphAttributes.color||[],y=0;v===!0&&(y=1),b===!0&&(y=2),R===!0&&(y=3);let x=c.attributes.position.count*y,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*w*4*p),f=new Zs(M,x,w,p);f.type=en,f.needsUpdate=!0;let S=y*4;for(let A=0;A<p;A++){let P=g[A],I=m[A],D=_[A],B=x*w*4*A;for(let U=0;U<P.count;U++){let G=U*S;v===!0&&(s.fromBufferAttribute(P,U),M[B+G+0]=s.x,M[B+G+1]=s.y,M[B+G+2]=s.z,M[B+G+3]=0),b===!0&&(s.fromBufferAttribute(I,U),M[B+G+4]=s.x,M[B+G+5]=s.y,M[B+G+6]=s.z,M[B+G+7]=0),R===!0&&(s.fromBufferAttribute(D,U),M[B+G+8]=s.x,M[B+G+9]=s.y,M[B+G+10]=s.z,M[B+G+11]=D.itemSize===4?s.w:1)}}d={count:p,texture:f,size:new We(x,w)},n.set(c,d),c.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let v=0;for(let R=0;R<l.length;R++)v+=l[R];let b=c.morphTargetsRelative?1:1-v;o.getUniforms().setValue(i,"morphTargetBaseInfluence",b),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function cm(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,p=l.geometry,d=e.get(l,p);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let v=l.skeleton;r.get(v)!==u&&(v.update(),r.set(v,u))}return d}function c(){r=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:c}}var lm={[kc]:"LINEAR_TONE_MAPPING",[zc]:"REINHARD_TONE_MAPPING",[Hc]:"CINEON_TONE_MAPPING",[Gc]:"ACES_FILMIC_TONE_MAPPING",[Wc]:"AGX_TONE_MAPPING",[qc]:"NEUTRAL_TONE_MAPPING",[Vc]:"CUSTOM_TONE_MAPPING"};function hm(i,e,t,n,s,r){let a=new Ut(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,o=null,l=null,u=new Nt;u.setAttribute("position",new dn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new dn([0,2,0,0,2,0],2));let p=new nt({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Je(u,p),v=new Ss(-1,1,1,-1,0,1),b=null,R=null,g=!1,m,_=null,y=[],x=!1,w=performance.now();this.setSize=function(M,f){a.setSize(M,f),c!==null&&c.setSize(M,f),o!==null&&o.setSize(M,f);for(let S=0;S<y.length;S++){let C=y[S];C.setSize&&C.setSize(M,f)}},this.setEffects=function(M){y=M,x=y.length>0&&y[0].isRenderPass===!0;let f=a.width,S=a.height;y.length>0&&c===null&&(c=new Ut(f,S,{type:Zt,depthBuffer:!1,stencilBuffer:!1}),o=new Ut(f,S,{type:Zt,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&y.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new Nn(f,S),r===!0&&(l.format=ti,l.type=ji)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<y.length;A++){let P=y[A];P.setSize&&P.setSize(f,S),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(M,f){if(g||M.toneMapping===ei&&y.length===0)return!1;if(_=f,f!==null){let S=f.width,C=f.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return x===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=ei,!0},this.hasRenderPass=function(){return x},this.end=function(M){M.toneMapping=m,g=!0;let f=performance.now(),S=(f-w)/1e3;w=f;let C=a,A=c;for(let P=0;P<y.length;P++){let I=y[P];I.enabled!==!1&&(I.render(M,A,C,S),I.needsSwap!==!1&&(C=A,A=A===c?o:c))}if(b!==M.outputColorSpace||R!==M.toneMapping){b=M.outputColorSpace,R=M.toneMapping,p.defines={},at.getTransfer(b)===gt&&(p.defines.SRGB_TRANSFER="");let P=lm[R];P&&(p.defines[P]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(_),M.render(d,v),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var vu=new Qt,xu=new Nn(1,1),bu=new ar(1),_u=new Zs,yu=new Vi,Mu=new sr,Jh=[],$h=[],Zh=new Float32Array(16),Qh=new Float32Array(9),eu=new Float32Array(4);function Ps(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Jh[s];if(r===void 0&&(r=new Float32Array(s),Jh[s]=r),e!==0){n.toArray(r,0);for(let a=1,c=0;a!==e;++a)c+=t,i[a].toArray(r,c)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Uo(i,e){let t=$h[e];t===void 0&&(t=new Int32Array(e),$h[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function um(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function mm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;eu.set(n),i.uniformMatrix2fv(this.addr,!1,eu),Yt(t,n)}}function gm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;Qh.set(n),i.uniformMatrix3fv(this.addr,!1,Qh),Yt(t,n)}}function vm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;Zh.set(n),i.uniformMatrix4fv(this.addr,!1,Zh),Yt(t,n)}}function xm(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function _m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function Mm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function Oo(i){return i.version===0&&(i.compareFunction=il,i.needsUpdate=!0),i}function Tm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Oo(xu):r=vu,t.setTexture2D(e||r,s)}function Am(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||yu,s)}function Rm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Oo(bu):r=Mu,t.setTextureCube(e||r,s)}function Cm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_u,s)}function Pm(i){switch(i){case 5126:return um;case 35664:return dm;case 35665:return fm;case 35666:return pm;case 35674:return mm;case 35675:return gm;case 35676:return vm;case 5124:case 35670:return xm;case 35667:case 35671:return bm;case 35668:case 35672:return _m;case 35669:case 35673:return ym;case 5125:return Mm;case 36294:return Sm;case 36295:return wm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return Am;case 35680:case 36300:case 36308:case 36293:return Rm;case 36289:case 36303:case 36311:case 36292:return Cm}}function Im(i,e){i.uniform1fv(this.addr,e)}function Lm(i,e){let t=Ps(e,this.size,2);i.uniform2fv(this.addr,t)}function Dm(i,e){let t=Ps(e,this.size,3);i.uniform3fv(this.addr,t)}function Nm(i,e){let t=Ps(e,this.size,4);i.uniform4fv(this.addr,t)}function Fm(i,e){let t=Ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Um(i,e){let t=Ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Om(i,e){let t=Ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bm(i,e){i.uniform1iv(this.addr,e)}function km(i,e){i.uniform2iv(this.addr,e)}function zm(i,e){i.uniform3iv(this.addr,e)}function Hm(i,e){i.uniform4iv(this.addr,e)}function Gm(i,e){i.uniform1uiv(this.addr,e)}function Vm(i,e){i.uniform2uiv(this.addr,e)}function Wm(i,e){i.uniform3uiv(this.addr,e)}function qm(i,e){i.uniform4uiv(this.addr,e)}function Xm(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Oo(xu):a=vu;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||a,r[c])}function Km(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||yu,r[a])}function jm(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Oo(bu):a=Mu;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||a,r[c])}function Ym(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||_u,r[a])}function Jm(i){switch(i){case 5126:return Im;case 35664:return Lm;case 35665:return Dm;case 35666:return Nm;case 35674:return Fm;case 35675:return Um;case 35676:return Om;case 5124:case 35670:return Bm;case 35667:case 35671:return km;case 35668:case 35672:return zm;case 35669:case 35673:return Hm;case 5125:return Gm;case 36294:return Vm;case 36295:return Wm;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return Ym}}var fl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pm(t.type)}},pl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jm(t.type)}},ml=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let c=s[r];c.setValue(e,t[c.id],n)}}},hl=/(\w+)(\])?(\[|\.)?/g;function tu(i,e){i.seq.push(e),i.map[e.id]=e}function $m(i,e,t){let n=i.name,s=n.length;for(hl.lastIndex=0;;){let r=hl.exec(n),a=hl.lastIndex,c=r[1],o=r[2]==="]",l=r[3];if(o&&(c=c|0),l===void 0||l==="["&&a+2===s){tu(t,l===void 0?new fl(c,i,e):new pl(c,i,e));break}else{let p=t.map[c];p===void 0&&(p=new ml(c),tu(t,p)),t=p}}}var Rs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let c=e.getActiveUniform(t,a),o=e.getUniformLocation(t,c.name);$m(c,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let c=t[r],o=n[c.id];o.needsUpdate!==!1&&c.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function nu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Zm=37297,Qm=0;function eg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let c=a+1;n.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return n.join(`
`)}var iu=new Ye;function tg(i){at._getMatrix(iu,at.workingColorSpace,i);let e=`mat3( ${iu.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Ys:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function su(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+eg(i.getShaderSource(e),c)}else return r}function ng(i,e){let t=tg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ig={[kc]:"Linear",[zc]:"Reinhard",[Hc]:"Cineon",[Gc]:"ACESFilmic",[Wc]:"AgX",[qc]:"Neutral",[Vc]:"Custom"};function sg(i,e){let t=ig[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Io=new z;function rg(){at.getLuminanceCoefficients(Io);let i=Io.x.toFixed(4),e=Io.y.toFixed(4),t=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ag(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function og(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:c}}return t}function wr(i){return i!==""}function ru(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function au(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(i){return i.replace(lg,hg)}function hg(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gl(t)}var ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ou(i){return i.replace(ug,dg)}function dg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var fg={[dr]:"SHADOWMAP_TYPE_PCF",[Es]:"SHADOWMAP_TYPE_VSM"};function pg(i){return fg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mg={[Pi]:"ENVMAP_MODE_REFRACTION"};function gg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vg={[Bc]:"ENVMAP_BLENDING_MULTIPLY",[Th]:"ENVMAP_BLENDING_MIX",[Ah]:"ENVMAP_BLENDING_ADD"};function xg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vg[i.combine]||"ENVMAP_BLENDING_NONE"}function bg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,c=t.fragmentShader,o=pg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=gg(t),p=xg(t),d=ag(t),v=og(r),b=s.createProgram(),R,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(R=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(wr).join(`
`),R.length>0&&(R+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(wr).join(`
`),g.length>0&&(g+=`
`)):(R=[cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),g=[cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?rt.tonemapping_pars_fragment:"",t.toneMapping!==ei?sg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,ng("linearToOutputTexel",t.outputColorSpace),rg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wr).join(`
`)),a=gl(a),a=ru(a,t),a=au(a,t),c=gl(c),c=ru(c,t),c=au(c,t),a=ou(a),c=ou(c),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,R=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,g=["#define varying in",t.glslVersion===st?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===st?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+R+a,y=m+g+c,x=nu(s,s.VERTEX_SHADER,_),w=nu(s,s.FRAGMENT_SHADER,y);s.attachShader(b,x),s.attachShader(b,w),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function M(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(b)||"",I=s.getShaderInfoLog(x)||"",D=s.getShaderInfoLog(w)||"",B=P.trim(),U=I.trim(),G=D.trim(),k=!0,X=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,x,w);else{let K=su(s,x,"vertex"),ne=su(s,w,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+K+`
`+ne)}else B!==""?Xe("WebGLProgram: Program Info Log:",B):(U===""||G==="")&&(X=!1);X&&(A.diagnostics={runnable:k,programLog:B,vertexShader:{log:U,prefix:R},fragmentShader:{log:G,prefix:g}})}s.deleteShader(x),s.deleteShader(w),f=new Rs(s,b),S=cg(s,b)}let f;this.getUniforms=function(){return f===void 0&&M(this),f};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(b,Zm)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qm++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=x,this.fragmentShader=w,this}var _g=0,vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xl(e),t.set(e,n)),n}},xl=class{constructor(e){this.id=_g++,this.code=e,this.usedTimes=0}};function yg(i){return i===bn||i===_r||i===yr}function Mg(i,e,t,n,s,r){let a=new er,c=new vl,o=new Set,l=[],u=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return o.add(f),f===0?"uv":`uv${f}`}function b(f,S,C,A,P,I){let D=A.fog,B=P.geometry,U=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?A.environment:null,G=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,k=e.get(f.envMap||U,G),X=d[f.type],K=n.precision;f.precision!==null&&(K=n.getMaxPrecision(f.precision),K!==f.precision&&Xe("WebGLProgram.getParameters:",f.precision,"not supported, using",K,"instead."));let ne=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ve=ne!==void 0?ne.length:0,se=0;B.morphAttributes.position!==void 0&&(se=1),B.morphAttributes.normal!==void 0&&(se=2),B.morphAttributes.color!==void 0&&(se=3);let W,$,oe,ie;if(X){let Ee=ii[X];W=Ee.vertexShader,$=Ee.fragmentShader}else{W=f.vertexShader,$=f.fragmentShader;let Ee=c.getVertexShaderStage(f),Ge=c.getFragmentShaderStage(f);c.update(f,Ee,Ge),oe=Ee.id,ie=Ge.id}let de=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),Re=P.isInstancedMesh===!0,Ve=P.isBatchedMesh===!0,pe=!!f.map,Ie=!!f.matcap,ze=!!k,je=ze&&k.isPMREMTexture===!0,Wt=!!f.aoMap,Tt=!!f.lightMap,ln=!!f.bumpMap&&f.wireframe===!1,bt=!!f.normalMap,vn=!!f.displacementMap,Bt=!!f.emissiveMap,tn=!!f.metalnessMap,At=!!f.roughnessMap,hn=f.anisotropy>0,O=f.clearcoat>0,nn=f.diffuseRoughness>0,wt=f.dispersion>0,Et=f.retroreflectivity>0,xe=f.iridescence>0,Dt=f.sheen>0,He=f.transmission>0,Ke=hn&&!!f.anisotropyMap,h=O&&!!f.clearcoatMap,T=O&&!!f.clearcoatNormalMap,H=O&&!!f.clearcoatRoughnessMap,j=nn&&!!f.diffuseRoughnessMap,Q=xe&&!!f.iridescenceMap,be=xe&&!!f.iridescenceThicknessMap,Se=Dt&&!!f.sheenColorMap,ee=Dt&&!!f.sheenRoughnessMap,te=!!f.specularMap,_e=!!f.specularColorMap,Pe=!!f.specularIntensityMap,L=He&&!!f.transmissionMap,Z=He&&!!f.thicknessMap,ae=!!f.gradientMap,fe=!!f.alphaMap,we=f.alphaTest>0,le=!!f.alphaHash,Oe=!!f.extensions,he=ei;f.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(he=i.toneMapping);let Qe=je?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Fe={shaderID:X,shaderType:f.type,shaderName:f.name,vertexShader:W,fragmentShader:$,defines:f.defines,customVertexShaderID:oe,customFragmentShaderID:ie,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:K,batching:Ve,batchingColor:Ve&&P._colorsTexture!==null,instancing:Re,instancingColor:Re&&P.instanceColor!==null,instancingMorph:Re&&P.morphTexture!==null,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:pe,matcap:Ie,envMap:ze,envMapMode:ze&&k.mapping,envMapPMREM:je,envMapMaxLod:je?Qe.length-1:null,envMapSize:je?Qe[0].width:null,aoMap:Wt,lightMap:Tt,bumpMap:ln,normalMap:bt,displacementMap:vn,emissiveMap:Bt,normalMapObjectSpace:bt&&f.normalMapType===Ph,normalMapTangentSpace:bt&&f.normalMapType===el,packedNormalMap:bt&&f.normalMapType===el&&yg(f.normalMap.format),metalnessMap:tn,roughnessMap:At,anisotropy:hn,anisotropyMap:Ke,clearcoat:O,clearcoatMap:h,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:nn,diffuseRoughnessMap:j,dispersion:wt,retroreflection:Et,iridescence:xe,iridescenceMap:Q,iridescenceThicknessMap:be,sheen:Dt,sheenColorMap:Se,sheenRoughnessMap:ee,specularMap:te,specularColorMap:_e,specularIntensityMap:Pe,transmission:He,transmissionMap:L,thicknessMap:Z,gradientMap:ae,opaque:f.transparent===!1&&f.blending===Ts&&f.alphaToCoverage===!1,alphaMap:fe,alphaTest:we,alphaHash:le,combine:f.combine,mapUv:pe&&v(f.map.channel),aoMapUv:Wt&&v(f.aoMap.channel),lightMapUv:Tt&&v(f.lightMap.channel),bumpMapUv:ln&&v(f.bumpMap.channel),normalMapUv:bt&&v(f.normalMap.channel),displacementMapUv:vn&&v(f.displacementMap.channel),emissiveMapUv:Bt&&v(f.emissiveMap.channel),metalnessMapUv:tn&&v(f.metalnessMap.channel),roughnessMapUv:At&&v(f.roughnessMap.channel),anisotropyMapUv:Ke&&v(f.anisotropyMap.channel),clearcoatMapUv:h&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:T&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&v(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&v(f.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:be&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:ee&&v(f.sheenRoughnessMap.channel),specularMapUv:te&&v(f.specularMap.channel),specularColorMapUv:_e&&v(f.specularColorMap.channel),specularIntensityMapUv:Pe&&v(f.specularIntensityMap.channel),transmissionMapUv:L&&v(f.transmissionMap.channel),thicknessMapUv:Z&&v(f.thicknessMap.channel),alphaMapUv:fe&&v(f.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(bt||hn),vertexNormals:!!B.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!B.attributes.uv&&(pe||fe),fog:!!D,useFog:f.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||B.attributes.normal===void 0&&bt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:re,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:se,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:pe&&f.map.isVideoTexture===!0&&at.getTransfer(f.map.colorSpace)===gt,decodeVideoTextureEmissive:Bt&&f.emissiveMap.isVideoTexture===!0&&at.getTransfer(f.emissiveMap.colorSpace)===gt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Mt,flipSided:f.side===gn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Oe&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&f.extensions.multiDraw===!0||Ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Fe.vertexUv1s=o.has(1),Fe.vertexUv2s=o.has(2),Fe.vertexUv3s=o.has(3),o.clear(),Fe}function R(f){let S=[];if(f.shaderID?S.push(f.shaderID):(S.push(f.customVertexShaderID),S.push(f.customFragmentShaderID)),f.defines!==void 0)for(let C in f.defines)S.push(C),S.push(f.defines[C]);return f.isRawShaderMaterial===!1&&(g(S,f),m(S,f)),S.push(f.customProgramCacheKey),S.join()}function g(f,S){f.push(S.precision),f.push(S.outputColorSpace),f.push(S.envMapMode),f.push(S.envMapPMREM),f.push(S.envMapMaxLod),f.push(S.envMapSize),f.push(S.mapUv),f.push(S.alphaMapUv),f.push(S.lightMapUv),f.push(S.aoMapUv),f.push(S.bumpMapUv),f.push(S.normalMapUv),f.push(S.displacementMapUv),f.push(S.emissiveMapUv),f.push(S.metalnessMapUv),f.push(S.roughnessMapUv),f.push(S.anisotropyMapUv),f.push(S.clearcoatMapUv),f.push(S.clearcoatNormalMapUv),f.push(S.clearcoatRoughnessMapUv),f.push(S.diffuseRoughnessMapUv),f.push(S.iridescenceMapUv),f.push(S.iridescenceThicknessMapUv),f.push(S.sheenColorMapUv),f.push(S.sheenRoughnessMapUv),f.push(S.specularMapUv),f.push(S.specularColorMapUv),f.push(S.specularIntensityMapUv),f.push(S.transmissionMapUv),f.push(S.thicknessMapUv),f.push(S.combine),f.push(S.fogExp2),f.push(S.sizeAttenuation),f.push(S.morphTargetsCount),f.push(S.numSunLights),f.push(S.numDirLights),f.push(S.numPointLights),f.push(S.numSpotLights),f.push(S.numSpotLightMaps),f.push(S.numHemiLights),f.push(S.numRectAreaLights),f.push(S.numSunLightShadows),f.push(S.numDirLightShadows),f.push(S.numPointLightShadows),f.push(S.numSpotLightShadows),f.push(S.numSpotLightShadowsWithMaps),f.push(S.numLightProbeGrids),f.push(S.shadowMapType),f.push(S.toneMapping),f.push(S.numClippingPlanes),f.push(S.numClipIntersection),f.push(S.depthPacking)}function m(f,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function _(f){let S=d[f.type],C;if(S){let A=ii[S];C=Vh.clone(A.uniforms)}else C=f.uniforms;return C}function y(f,S){let C=u.get(S);return C!==void 0?++C.usedTimes:(C=new bg(i,S,f,s),l.push(C),u.set(S,C)),C}function x(f){if(--f.usedTimes===0){let S=l.indexOf(f);l[S]=l[l.length-1],l.pop(),u.delete(f.cacheKey),f.destroy()}}function w(f){c.remove(f)}function M(){c.dispose()}return{getParameters:b,getProgramCacheKey:R,getUniforms:_,acquireProgram:y,releaseProgram:x,releaseShaderCache:w,programs:l,dispose:M}}function Sg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function s(a,c,o){i.get(a)[c]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function wg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function lu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let v=0;return d.isInstancedMesh&&(v+=2),d.isSkinnedMesh&&(v+=1),v}function c(d,v,b,R,g,m){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:v,material:b,materialVariant:a(d),groupOrder:R,renderOrder:d.renderOrder,z:g,group:m},i[e]=_):(_.id=d.id,_.object=d,_.geometry=v,_.material=b,_.materialVariant=a(d),_.groupOrder=R,_.renderOrder=d.renderOrder,_.z=g,_.group=m),e++,_}function o(d,v,b,R,g,m,_){_.reversedDepth===!0&&(g=-g);let y=c(d,v,b,R,g,m);b.transmission>0?n.push(y):b.transparent===!0?s.push(y):t.push(y)}function l(d,v,b,R,g,m){let _=c(d,v,b,R,g,m);b.transmission>0?n.unshift(_):b.transparent===!0?s.unshift(_):t.unshift(_)}function u(d,v){t.length>1&&t.sort(d||wg),n.length>1&&n.sort(v||lu),s.length>1&&s.sort(v||lu)}function p(){for(let d=e,v=i.length;d<v;d++){let b=i[d];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:p,sort:u}}function Eg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new hu,i.set(n,[a])):s>=r.length?(a=new hu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Tg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new lt};break;case"SpotLight":t={position:new z,direction:new z,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Ag(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Rg=0;function Cg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Pg(i){let e=new Tg,t=Ag(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new dt,a=new dt;function c(l){let u=0,p=0,d=0,v=0,b=0,R=0,g=0,m=0,_=0,y=0,x=0,w=0,M=0,f=0,S=0,C=0;l.sort(Cg);for(let P=0,I=l.length;P<I;P++){let D=l[P],B=D.color,U=D.intensity,G=D.distance,k=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===bn?k=D.shadow.map.texture:k=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=B.r*U,p+=B.g*U,d+=B.b*U;else if(D.isSunLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,ne=t.get(D);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[b]=ne,n.sunShadowMap[b]=k;let ve=K.getViewportCount();for(let se=0;se<ve;se++)n.sunShadowMatrix[R+se]=K.getMatrix(se),n.sunShadowCascade[R+se]=K._cascadeData[se];R+=ve,b++}n.sun[v]=X,v++}else if(D.isDirectionalLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,ne=t.get(D);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize=K.mapSize,n.directionalShadow[g]=ne,n.directionalShadowMap[g]=k,n.directionalShadowMatrix[g]=D.shadow.matrix,w++}n.directional[g]=X,g++}else if(D.isSpotLight){let X=e.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(B).multiplyScalar(U),X.distance=G,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[_]=X;let K=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,K.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[_]=K.matrix,D.castShadow){let ne=t.get(D);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize=K.mapSize,n.spotShadow[_]=ne,n.spotShadowMap[_]=k,f++}_++}else if(D.isRectAreaLight){let X=e.get(D);X.color.copy(B).multiplyScalar(U),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=X,y++}else if(D.isPointLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let K=D.shadow,ne=t.get(D);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize=K.mapSize,ne.shadowCameraNear=K.camera.near,ne.shadowCameraFar=K.camera.far,n.pointShadow[m]=ne,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=D.shadow.matrix,M++}n.point[m]=X,m++}else if(D.isHemisphereLight){let X=e.get(D);X.skyColor.copy(D.color).multiplyScalar(U),X.groundColor.copy(D.groundColor).multiplyScalar(U),n.hemi[x]=X,x++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=d;let A=n.hash;(A.sunLength!==v||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==y||A.hemiLength!==x||A.numSunShadows!==b||A.numDirectionalShadows!==w||A.numPointShadows!==M||A.numSpotShadows!==f||A.numSpotMaps!==S)&&(n.sun.length=v,n.directional.length=g,n.spot.length=_,n.rectArea.length=y,n.point.length=m,n.hemi.length=x,n.sunShadow.length=b,n.sunShadowMap.length=b,n.sunShadowMatrix.length=R,n.sunShadowCascade.length=R,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,A.sunLength=v,A.directionalLength=g,A.pointLength=m,A.spotLength=_,A.rectAreaLength=y,A.hemiLength=x,A.numSunShadows=b,A.numDirectionalShadows=w,A.numPointShadows=M,A.numSpotShadows=f,A.numSpotMaps=S,n.version=Rg++)}function o(l,u){let p=0,d=0,v=0,b=0,R=0,g=0,m=u.matrixWorldInverse;for(let _=0,y=l.length;_<y;_++){let x=l[_];if(x.isSunLight){let w=n.sun[p];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),p++}else if(x.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(x.isSpotLight){let w=n.spot[b];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),b++}else if(x.isRectAreaLight){let w=n.rectArea[R];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),R++}else if(x.isPointLight){let w=n.point[v];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),v++}else if(x.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:c,setupView:o,state:n}}function uu(i){let e=new Pg(i),t=[],n=[],s=[];function r(p){u.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function c(p){n.push(p)}function o(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function l(p){e.setupView(t,p)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:c}}function Ig(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),c;return a===void 0?(c=new uu(i),e.set(s,[c])):r>=a.length?(c=new uu(i),a.push(c)):c=a[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var Lg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dg=`uniform sampler2D shadow_pass;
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
}`,Ng=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Fg=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],du=new dt,Sr=new z,ul=new z;function Ug(i,e,t){let n=new qi,s=new We,r=new We,a=new ht,c=new La,o=new Da,l={},u=t.maxTextureSize,p={[Ci]:gn,[gn]:Ci,[Mt]:Mt},d=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:Lg,fragmentShader:Dg}),v=d.clone();v.defines.HORIZONTAL_PASS=1;let b=new Nt;b.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new Je(b,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dr;let m=this.type;this.render=function(M,f,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===lh&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dr);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Xi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=m!==this.type;D&&f.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(U=>U.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,U=M.length;B<U;B++){let G=M[B],k=G.shadow;if(k===void 0){Xe("WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let X=k.getFrameExtents();s.multiply(X),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,k.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=K,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Es){if(G.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ut(s.x,s.y,{format:bn,type:Zt,minFilter:ft,magFilter:ft,generateMipmaps:!1}),k.map.texture.name=G.name+".shadowMap",k.map.depthTexture=new Nn(s.x,s.y,en),k.map.depthTexture.name=G.name+".shadowMapDepth",k.map.depthTexture.format=Jn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=vt,k.map.depthTexture.magFilter=vt}else G.isPointLight?(k.map=new Er(s.x),k.map.depthTexture=new ar(s.x,En)):(k.map=new Ut(s.x,s.y),k.map.depthTexture=new Nn(s.x,s.y,En)),k.map.depthTexture.name=G.name+".shadowMap",k.map.depthTexture.format=Jn,this.type===dr?(k.map.depthTexture.compareFunction=K?nl:tl,k.map.depthTexture.minFilter=ft,k.map.depthTexture.magFilter=ft):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=vt,k.map.depthTexture.magFilter=vt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let ne=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();G.isPointLight!==!0&&k.updateMatrices(G,S);let ve=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let se=0;se<ne;se++){let W=k.getCamera(se);if(G.isPointLight){let $=k.camera,oe=k.matrix,ie=G.distance||$.far;ie!==$.far&&($.far=ie,$.updateProjectionMatrix()),Sr.setFromMatrixPosition(G.matrixWorld),$.position.copy(Sr),ul.copy($.position),ul.add(Ng[se]),$.up.copy(Fg[se]),$.lookAt(ul),$.updateMatrixWorld(),oe.makeTranslation(-Sr.x,-Sr.y,-Sr.z),du.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),k._frustum.setFromProjectionMatrix(du,$.coordinateSystem,$.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,se),i.clear();else{se===0&&(i.setRenderTarget(k.map),i.clear());let $=k.getViewport(se);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),I.viewport(a)}n=k.getFrustum(se),x(f,S,W,G,ve,this.type)}k.isPointLightShadow!==!0&&this.type===Es&&_(k,S),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,A,P)};function _(M,f){let S=e.update(R);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,v.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,v.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ut(s.x,s.y,{format:bn,type:Zt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(f,null,S,d,R,null),v.uniforms.shadow_pass.value=M.mapPass.texture,v.uniforms.resolution.value.set(M.map.width,M.map.height),v.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(f,null,S,v,R,null)}function y(M,f,S,C){let A=null,P=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)A=P;else if(A=S.isPointLight===!0?o:c,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let I=A.uuid,D=f.uuid,B=l[I];B===void 0&&(B={},l[I]=B);let U=B[D];U===void 0&&(U=A.clone(),B[D]=U,f.addEventListener("dispose",w)),A=U}if(A.visible=f.visible,A.wireframe=f.wireframe,C===Es?A.side=f.shadowSide!==null?f.shadowSide:f.side:A.side=f.shadowSide!==null?f.shadowSide:p[f.side],A.alphaMap=f.alphaMap,A.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,A.map=f.map,A.clipShadows=f.clipShadows,A.clippingPlanes=f.clippingPlanes,A.clipIntersection=f.clipIntersection,A.displacementMap=f.displacementMap,A.displacementScale=f.displacementScale,A.displacementBias=f.displacementBias,A.wireframeLinewidth=f.wireframeLinewidth,A.linewidth=f.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=i.properties.get(A);I.light=S}return A}function x(M,f,S,C,A,P){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===Es)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let B=e.update(M),U=M.material;if(Array.isArray(U)){let G=B.groups;for(let k=0,X=G.length;k<X;k++){let K=G[k],ne=U[K.materialIndex];if(ne&&ne.visible){let ve=y(M,ne,C,P);M.onBeforeShadow(i,M,f,S,B,ve,K),i.renderBufferDirect(S,null,B,ve,M,K),M.onAfterShadow(i,M,f,S,B,ve,K)}}}else if(U.visible){let G=y(M,U,C,P);M.onBeforeShadow(i,M,f,S,B,G,null),i.renderBufferDirect(S,null,B,G,M,null),M.onAfterShadow(i,M,f,S,B,G,null)}}let D=M.children;for(let B=0,U=D.length;B<U;B++)x(D[B],f,S,C,A,P)}function w(M){M.target.removeEventListener("dispose",w);for(let S in l){let C=l[S],A=M.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Og(i,e){function t(){let L=!1,Z=new ht,ae=null,fe=new ht(0,0,0,0);return{setMask:function(we){ae!==we&&!L&&(i.colorMask(we,we,we,we),ae=we)},setLocked:function(we){L=we},setClear:function(we,le,Oe,he,Qe){Qe===!0&&(we*=he,le*=he,Oe*=he),Z.set(we,le,Oe,he),fe.equals(Z)===!1&&(i.clearColor(we,le,Oe,he),fe.copy(Z))},reset:function(){L=!1,ae=null,fe.set(-1,0,0,0)}}}function n(){let L=!1,Z=!1,ae=null,fe=null,we=null;return{setReversed:function(le){if(Z!==le){let Oe=e.get("EXT_clip_control");le?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),Z=le;let he=we;we=null,this.setClear(he)}},getReversed:function(){return Z},setTest:function(le){le?re(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(le){ae!==le&&!L&&(i.depthMask(le),ae=le)},setFunc:function(le){if(Z&&(le=Hh[le]),fe!==le){switch(le){case ga:i.depthFunc(i.NEVER);break;case va:i.depthFunc(i.ALWAYS);break;case xa:i.depthFunc(i.LESS);break;case an:i.depthFunc(i.LEQUAL);break;case ba:i.depthFunc(i.EQUAL);break;case _a:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=le}},setLocked:function(le){L=le},setClear:function(le){we!==le&&(we=le,Z&&(le=1-le),i.clearDepth(le))},reset:function(){L=!1,ae=null,fe=null,we=null,Z=!1}}}function s(){let L=!1,Z=null,ae=null,fe=null,we=null,le=null,Oe=null,he=null,Qe=null;return{setTest:function(Fe){L||(Fe?re(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(Fe){Z!==Fe&&!L&&(i.stencilMask(Fe),Z=Fe)},setFunc:function(Fe,Ee,Ge){(ae!==Fe||fe!==Ee||we!==Ge)&&(i.stencilFunc(Fe,Ee,Ge),ae=Fe,fe=Ee,we=Ge)},setOp:function(Fe,Ee,Ge){(le!==Fe||Oe!==Ee||he!==Ge)&&(i.stencilOp(Fe,Ee,Ge),le=Fe,Oe=Ee,he=Ge)},setLocked:function(Fe){L=Fe},setClear:function(Fe){Qe!==Fe&&(i.clearStencil(Fe),Qe=Fe)},reset:function(){L=!1,Z=null,ae=null,fe=null,we=null,le=null,Oe=null,he=null,Qe=null}}}let r=new t,a=new n,c=new s,o={},l=new WeakMap,u={},p={},d={},v=new WeakMap,b=[],R=null,g=!1,m=null,_=null,y=null,x=null,w=null,M=null,f=null,S=new lt(0,0,0),C=0,A=!1,P=null,I=null,D=null,B=null,U=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,X=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(K)[1]),k=X>=1):K.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),k=X>=2);let ne=null,ve={},se=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),$=new ht().fromArray(se),oe=new ht().fromArray(W);function ie(L,Z,ae,fe){let we=new Uint8Array(4),le=i.createTexture();i.bindTexture(L,le),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<ae;Oe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(Z+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return le}let de={};de[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),re(i.DEPTH_TEST),a.setFunc(an),bt(!1),vn(Nc),re(i.CULL_FACE),Tt(Xi);function re(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Re(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Ve(L,Z){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Z&&d[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),d[i.DRAW_FRAMEBUFFER]=Z,d[i.READ_FRAMEBUFFER]=Z,!0):d[L]===Z?!1:(i.bindFramebuffer(L,Z),d[L]=Z,!0)}function pe(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function Ie(L,Z){let ae=b,fe=!1;if(L){ae=v.get(Z),ae===void 0&&(ae=[],v.set(Z,ae));let we=L.textures;if(ae.length!==we.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Oe=we.length;le<Oe;le++)ae[le]=i.COLOR_ATTACHMENT0+le;ae.length=we.length,fe=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,fe=!0);fe&&i.drawBuffers(ae)}function ze(L){return R!==L?(i.useProgram(L),R=L,!0):!1}let je={[Ki]:i.FUNC_ADD,[hh]:i.FUNC_SUBTRACT,[uh]:i.FUNC_REVERSE_SUBTRACT};je[dh]=i.MIN,je[fh]=i.MAX;let Wt={[ph]:i.ZERO,[Un]:i.ONE,[mh]:i.SRC_COLOR,[fr]:i.SRC_ALPHA,[yh]:i.SRC_ALPHA_SATURATE,[bh]:i.DST_COLOR,[vh]:i.DST_ALPHA,[gh]:i.ONE_MINUS_SRC_COLOR,[fi]:i.ONE_MINUS_SRC_ALPHA,[_h]:i.ONE_MINUS_DST_COLOR,[xh]:i.ONE_MINUS_DST_ALPHA,[Mh]:i.CONSTANT_COLOR,[Sh]:i.ONE_MINUS_CONSTANT_COLOR,[wh]:i.CONSTANT_ALPHA,[Eh]:i.ONE_MINUS_CONSTANT_ALPHA};function Tt(L,Z,ae,fe,we,le,Oe,he,Qe,Fe){if(L===Xi){g===!0&&(Re(i.BLEND),g=!1);return}if(g===!1&&(re(i.BLEND),g=!0),L!==Fn){if(L!==m||Fe!==A){if((_!==Ki||w!==Ki)&&(i.blendEquation(i.FUNC_ADD),_=Ki,w=Ki),Fe)switch(L){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fc:i.blendFunc(i.ONE,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qe("WebGLState: Invalid blending: ",L);break}else switch(L){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uc:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oc:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",L);break}y=null,x=null,M=null,f=null,S.set(0,0,0),C=0,m=L,A=Fe}return}we=we||Z,le=le||ae,Oe=Oe||fe,(Z!==_||we!==w)&&(i.blendEquationSeparate(je[Z],je[we]),_=Z,w=we),(ae!==y||fe!==x||le!==M||Oe!==f)&&(i.blendFuncSeparate(Wt[ae],Wt[fe],Wt[le],Wt[Oe]),y=ae,x=fe,M=le,f=Oe),(he.equals(S)===!1||Qe!==C)&&(i.blendColor(he.r,he.g,he.b,Qe),S.copy(he),C=Qe),m=L,A=!1}function ln(L,Z){L.side===Mt?Re(i.CULL_FACE):re(i.CULL_FACE);let ae=L.side===gn;Z&&(ae=!ae),bt(ae),L.blending===Ts&&L.transparent===!1?Tt(Xi):Tt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let fe=L.stencilWrite;c.setTest(fe),fe&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),tn(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(L){P!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),P=L)}function vn(L){L!==oh?(re(i.CULL_FACE),L!==I&&(L===Nc?i.cullFace(i.BACK):L===ch?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),I=L}function Bt(L){L!==D&&(k&&i.lineWidth(L),D=L)}function tn(L,Z,ae){L?(re(i.POLYGON_OFFSET_FILL),(B!==Z||U!==ae)&&(B=Z,U=ae,a.getReversed()&&(Z=-Z,ae=-ae),i.polygonOffset(Z,ae))):Re(i.POLYGON_OFFSET_FILL)}function At(L){L?re(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function hn(L){L===void 0&&(L=i.TEXTURE0+G-1),ne!==L&&(i.activeTexture(L),ne=L)}function O(L,Z,ae){ae===void 0&&(ne===null?ae=i.TEXTURE0+G-1:ae=ne);let fe=ve[ae];fe===void 0&&(fe={type:void 0,texture:void 0},ve[ae]=fe),(fe.type!==L||fe.texture!==Z)&&(ne!==ae&&(i.activeTexture(ae),ne=ae),i.bindTexture(L,Z||de[L]),fe.type=L,fe.texture=Z)}function nn(){let L=ve[ne];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function wt(){try{i.compressedTexImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function Et(){try{i.compressedTexImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function xe(){try{i.texSubImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function Dt(){try{i.texSubImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function Ke(){try{i.compressedTexSubImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function h(){try{i.texStorage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function T(){try{i.texStorage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function H(){try{i.texImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function j(){try{i.texImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function Q(L){return p[L]!==void 0?p[L]:i.getParameter(L)}function be(L,Z){p[L]!==Z&&(i.pixelStorei(L,Z),p[L]=Z)}function Se(L){$.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function ee(L){oe.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),oe.copy(L))}function te(L,Z){let ae=l.get(Z);ae===void 0&&(ae=new WeakMap,l.set(Z,ae));let fe=ae.get(L);fe===void 0&&(fe=i.getUniformBlockIndex(Z,L.name),i.uniformBlockBinding(Z,fe,fe),ae.set(L,fe))}function _e(L,Z,ae){let we=l.get(Z).get(L);o[we]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,ae),o[we]=ae)}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},ne=null,ve={},d={},o={},v=new WeakMap,b=[],R=null,g=!1,m=null,_=null,y=null,x=null,w=null,M=null,f=null,S=new lt(0,0,0),C=0,A=!1,P=null,I=null,D=null,B=null,U=null,$.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:re,disable:Re,bindFramebuffer:Ve,getBoundFramebuffer:pe,drawBuffers:Ie,useProgram:ze,setBlending:Tt,setMaterial:ln,setFlipSided:bt,setCullFace:vn,setLineWidth:Bt,setPolygonOffset:tn,setScissorTest:At,activeTexture:hn,bindTexture:O,unbindTexture:nn,compressedTexImage2D:wt,compressedTexImage3D:Et,texImage2D:H,texImage3D:j,pixelStorei:be,getParameter:Q,updateUBOMapping:te,uniformBlockBinding:_e,texStorage2D:h,texStorage3D:T,texSubImage2D:xe,texSubImage3D:Dt,compressedTexSubImage2D:He,compressedTexSubImage3D:Ke,scissor:Se,viewport:ee,reset:Pe}}function Bg(i,e,t,n,s,r,a){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new We,u=new WeakMap,p=new Set,d,v=new WeakMap,b=new Set,R=new FinalizationRegistry(h=>b.delete(h)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(h,T){return g?new OffscreenCanvas(h,T):$s("canvas")}function _(h,T,H){let j=1,Q=Ke(h);if((Q.width>H||Q.height>H)&&(j=H/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&h instanceof ImageBitmap||typeof VideoFrame<"u"&&h instanceof VideoFrame){let be=Math.floor(j*Q.width),Se=Math.floor(j*Q.height);d===void 0&&(d=m(be,Se));let ee=T?m(be,Se):d;return ee.width=be,ee.height=Se,ee.getContext("2d").drawImage(h,0,0,be,Se),Xe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+be+"x"+Se+")."),ee}else return"data"in h&&Xe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),h;return h}function y(h){return h.type===en&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:h.generateMipmaps}function x(h){i.generateMipmap(h)}function w(h){return h.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:h.isWebGL3DRenderTarget?i.TEXTURE_3D:h.isWebGLArrayRenderTarget||h.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(h,T,H,j,Q,be=!1){if(h!==null){if(i[h]!==void 0)return i[h];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+h+"'")}let Se;j&&(Se=e.get("EXT_texture_norm16"),Se||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=T;if(T===i.RED&&(H===i.FLOAT&&(ee=i.R32F),H===i.HALF_FLOAT&&(ee=i.R16F),H===i.UNSIGNED_BYTE&&(ee=i.R8),H===i.UNSIGNED_SHORT&&Se&&(ee=Se.R16_EXT),H===i.SHORT&&Se&&(ee=Se.R16_SNORM_EXT)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.R8UI),H===i.UNSIGNED_SHORT&&(ee=i.R16UI),H===i.UNSIGNED_INT&&(ee=i.R32UI),H===i.BYTE&&(ee=i.R8I),H===i.SHORT&&(ee=i.R16I),H===i.INT&&(ee=i.R32I)),T===i.RG&&(H===i.FLOAT&&(ee=i.RG32F),H===i.HALF_FLOAT&&(ee=i.RG16F),H===i.UNSIGNED_BYTE&&(ee=i.RG8),H===i.UNSIGNED_SHORT&&Se&&(ee=Se.RG16_EXT),H===i.SHORT&&Se&&(ee=Se.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RG8UI),H===i.UNSIGNED_SHORT&&(ee=i.RG16UI),H===i.UNSIGNED_INT&&(ee=i.RG32UI),H===i.BYTE&&(ee=i.RG8I),H===i.SHORT&&(ee=i.RG16I),H===i.INT&&(ee=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),H===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),H===i.UNSIGNED_INT&&(ee=i.RGB32UI),H===i.BYTE&&(ee=i.RGB8I),H===i.SHORT&&(ee=i.RGB16I),H===i.INT&&(ee=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),H===i.UNSIGNED_INT&&(ee=i.RGBA32UI),H===i.BYTE&&(ee=i.RGBA8I),H===i.SHORT&&(ee=i.RGBA16I),H===i.INT&&(ee=i.RGBA32I)),T===i.RGB&&(H===i.UNSIGNED_SHORT&&Se&&(ee=Se.RGB16_EXT),H===i.SHORT&&Se&&(ee=Se.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),T===i.RGBA){let te=be?Ys:at.getTransfer(Q);H===i.FLOAT&&(ee=i.RGBA32F),H===i.HALF_FLOAT&&(ee=i.RGBA16F),H===i.UNSIGNED_BYTE&&(ee=te===gt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&Se&&(ee=Se.RGBA16_EXT),H===i.SHORT&&Se&&(ee=Se.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function f(h,T){let H;return h?T===null||T===En||T===ji?H=i.DEPTH24_STENCIL8:T===en?H=i.DEPTH32F_STENCIL8:T===As&&(H=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===En||T===ji?H=i.DEPTH_COMPONENT24:T===en?H=i.DEPTH_COMPONENT32F:T===As&&(H=i.DEPTH_COMPONENT16),H}function S(h,T){return y(h)===!0||h.isFramebufferTexture&&h.minFilter!==vt&&h.minFilter!==ft?Math.log2(Math.max(T.width,T.height))+1:h.mipmaps.length>0?h.mipmaps.length:h.isCompressedTexture&&Array.isArray(h.image)?T.mipmaps.length:1}function C(h){let T=new WeakRef(h);n.get(h).__ref=T,b.add(T),R.register(h,T,T)}function A(h){let T=n.get(h).__ref;T!==void 0&&(b.delete(T),R.unregister(T))}function P(h){D(h.target)}function I(h){B(h.target)}function D(h){h.removeEventListener("dispose",P),A(h),G(h),h.isVideoTexture&&u.delete(h),h.isHTMLTexture&&p.delete(h)}function B(h){h.removeEventListener("dispose",I),A(h),X(h)}function U(){for(let h of b){let T=h.deref();T!==void 0&&(T.isRenderTarget===!0?B(T):D(T))}b.clear(),p.clear()}function G(h){let T=n.get(h);if(T.__webglInit===void 0)return;let H=h.source,j=v.get(H);if(j){let Q=j[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(h),Object.keys(j).length===0&&v.delete(H)}n.remove(h)}function k(h){let T=n.get(h);i.deleteTexture(T.__webglTexture);let H=h.source,j=v.get(H);delete j[T.__cacheKey],a.memory.textures--}function X(h){let T=n.get(h);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=h.depthTexture;if(H&&H.renderTarget===h&&D(H),h.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let be=0;be<T.__webglFramebuffer[Q].length;be++)i.deleteFramebuffer(T.__webglFramebuffer[Q][be]);else i.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[Q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let j=h.textures;for(let Q=0,be=j.length;Q<be;Q++){let Se=n.get(j[Q]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),a.memory.textures--),n.remove(j[Q])}n.remove(h)}let K=0;function ne(){K=0}function ve(){return K}function se(h){K=h}function W(){let h=K;return h>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(h+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,h}function $(h){let T=[];return T.push(h.wrapS),T.push(h.wrapT),T.push(h.wrapR||0),T.push(h.magFilter),T.push(h.minFilter),T.push(h.anisotropy),T.push(h.internalFormat),T.push(h.format),T.push(h.type),T.push(h.generateMipmaps),T.push(h.mipmapsAutoUpdate),T.push(h.premultiplyAlpha),T.push(h.flipY),T.push(h.unpackAlignment),T.push(h.colorSpace),T.join()}function oe(h,T){let H=n.get(h);if(h.isVideoTexture&&Dt(h),h.isRenderTargetTexture===!1&&h.isExternalTexture!==!0&&h.version>0&&H.__version!==h.version){let j=h.image;if(j===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(H,h,T);return}}else h.isExternalTexture&&(H.__webglTexture=h.sourceTexture?h.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function ie(h,T){let H=n.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&H.__version!==h.version){Tt(H,h,T);return}else h.isExternalTexture&&(H.__webglTexture=h.sourceTexture?h.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function de(h,T){let H=n.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&H.__version!==h.version){Tt(H,h,T);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function re(h,T){let H=n.get(h);if(h.version>0&&H.__version!==h.version){ln(H,h,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}let Re={[Ft]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[Sa]:i.MIRRORED_REPEAT},Ve={[vt]:i.NEAREST,[qa]:i.NEAREST_MIPMAP_NEAREST,[Kc]:i.NEAREST_MIPMAP_LINEAR,[ft]:i.LINEAR,[Rh]:i.LINEAR_MIPMAP_NEAREST,[$t]:i.LINEAR_MIPMAP_LINEAR},pe={[Lh]:i.NEVER,[il]:i.ALWAYS,[Dh]:i.LESS,[tl]:i.LEQUAL,[Nh]:i.EQUAL,[nl]:i.GEQUAL,[Fh]:i.GREATER,[Uh]:i.NOTEQUAL};function Ie(h,T){let H=T.magFilter,j=T.minFilter;if(T.type===en&&T.format!==Jn&&T.format!==ti&&e.has("OES_texture_float_linear")===!1&&((H!==vt||j!==vt&&j!==qa)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=vt,j=j!==vt&&j!==ft&&T.mipmaps.length>0?qa:vt),i.texParameteri(h,i.TEXTURE_WRAP_S,Re[T.wrapS]),i.texParameteri(h,i.TEXTURE_WRAP_T,Re[T.wrapT]),(h===i.TEXTURE_3D||h===i.TEXTURE_2D_ARRAY)&&i.texParameteri(h,i.TEXTURE_WRAP_R,Re[T.wrapR]),i.texParameteri(h,i.TEXTURE_MAG_FILTER,Ve[H]),i.texParameteri(h,i.TEXTURE_MIN_FILTER,Ve[j]),T.compareFunction&&(i.texParameteri(h,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(h,i.TEXTURE_COMPARE_FUNC,pe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vt||T.minFilter!==Kc&&T.minFilter!==$t||T.type===en&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(h,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ze(h,T){let H=!1;h.__webglInit===void 0&&(h.__webglInit=!0,T.addEventListener("dispose",P),C(T));let j=T.source,Q=v.get(j);Q===void 0&&(Q={},v.set(j,Q));let be=$(T);if(be!==h.__cacheKey){Q[be]===void 0&&(Q[be]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[be].usedTimes++;let Se=Q[h.__cacheKey];Se!==void 0&&(Q[h.__cacheKey].usedTimes--,Se.usedTimes===0&&k(T)),h.__cacheKey=be,h.__webglTexture=Q[be].texture}return H}function je(h,T,H){return Math.floor(Math.floor(h/H)/T)}function Wt(h,T,H,j){let be=h.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,H,j,T.data);else{be.sort((Pe,L)=>Pe.start-L.start);let Se=0;for(let Pe=1;Pe<be.length;Pe++){let L=be[Se],Z=be[Pe],ae=L.start+L.count,fe=je(Z.start,T.width,4),we=je(L.start,T.width,4);Z.start<=ae+1&&fe===we&&je(Z.start+Z.count-1,T.width,4)===fe?L.count=Math.max(L.count,Z.start+Z.count-L.start):(++Se,be[Se]=Z)}be.length=Se+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),_e=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Pe=0,L=be.length;Pe<L;Pe++){let Z=be[Pe],ae=Math.floor(Z.start/4),fe=Math.ceil(Z.count/4),we=ae%T.width,le=Math.floor(ae/T.width),Oe=fe,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,le),t.texSubImage2D(i.TEXTURE_2D,0,we,le,Oe,he,H,j,T.data)}h.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function Tt(h,T,H){let j=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(j=i.TEXTURE_3D);let Q=ze(h,T),be=T.source;t.bindTexture(j,h.__webglTexture,i.TEXTURE0+H);let Se=n.get(be);if(be.version!==Se.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let he=at.getPrimaries(at.workingColorSpace),Qe=T.colorSpace===gi?null:at.getPrimaries(T.colorSpace),Fe=T.colorSpace===gi||he===Qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let te=_(T.image,!1,s.maxTextureSize);te=He(T,te);let _e=r.convert(T.format,T.colorSpace),Pe=r.convert(T.type),L=M(T.internalFormat,_e,Pe,T.normalized,T.colorSpace,T.isVideoTexture);Ie(j,T);let Z,ae=T.mipmaps,fe=T.isVideoTexture!==!0,we=Se.__version===void 0||Q===!0,le=be.dataReady,Oe=S(T,te);if(T.isDepthTexture)L=f(T.format===ti,T.type),we&&(fe?t.texStorage2D(i.TEXTURE_2D,1,L,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,L,te.width,te.height,0,_e,Pe,null));else if(T.isDataTexture)if(ae.length>0){fe&&we&&t.texStorage2D(i.TEXTURE_2D,Oe,L,ae[0].width,ae[0].height);for(let he=0,Qe=ae.length;he<Qe;he++)Z=ae[he],fe?le&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Z.width,Z.height,_e,Pe,Z.data):t.texImage2D(i.TEXTURE_2D,he,L,Z.width,Z.height,0,_e,Pe,Z.data);T.generateMipmaps=!1}else fe?(we&&t.texStorage2D(i.TEXTURE_2D,Oe,L,te.width,te.height),le&&Wt(T,te,_e,Pe)):t.texImage2D(i.TEXTURE_2D,0,L,te.width,te.height,0,_e,Pe,te.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){fe&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,L,ae[0].width,ae[0].height,te.depth);for(let he=0,Qe=ae.length;he<Qe;he++)if(Z=ae[he],T.format!==Tn)if(_e!==null)if(fe){if(le)if(T.layerUpdates.size>0){let Fe=ll(Z.width,Z.height,T.format,T.type);for(let Ee of T.layerUpdates){let Ge=Z.data.subarray(Ee*Fe/Z.data.BYTES_PER_ELEMENT,(Ee+1)*Fe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Ee,Z.width,Z.height,1,_e,Ge)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Z.width,Z.height,te.depth,_e,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,L,Z.width,Z.height,te.depth,0,Z.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Z.width,Z.height,te.depth,_e,Pe,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,L,Z.width,Z.height,te.depth,0,_e,Pe,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{fe&&we&&t.texStorage2D(i.TEXTURE_2D,Oe,L,ae[0].width,ae[0].height);for(let he=0,Qe=ae.length;he<Qe;he++)Z=ae[he],T.format!==Tn?_e!==null?fe?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,Z.width,Z.height,_e,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,he,L,Z.width,Z.height,0,Z.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?le&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Z.width,Z.height,_e,Pe,Z.data):t.texImage2D(i.TEXTURE_2D,he,L,Z.width,Z.height,0,_e,Pe,Z.data)}else if(T.isDataArrayTexture)if(fe){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,L,te.width,te.height,te.depth),le)if(T.layerUpdates.size>0){let he=ll(te.width,te.height,T.format,T.type);for(let Qe of T.layerUpdates){let Fe=te.data.subarray(Qe*he/te.data.BYTES_PER_ELEMENT,(Qe+1)*he/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qe,te.width,te.height,1,_e,Pe,Fe)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,_e,Pe,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,te.width,te.height,te.depth,0,_e,Pe,te.data);else if(T.isData3DTexture)fe?(we&&t.texStorage3D(i.TEXTURE_3D,Oe,L,te.width,te.height,te.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,_e,Pe,te.data)):t.texImage3D(i.TEXTURE_3D,0,L,te.width,te.height,te.depth,0,_e,Pe,te.data);else if(T.isFramebufferTexture){if(we)if(fe)t.texStorage2D(i.TEXTURE_2D,Oe,L,te.width,te.height);else{let he=te.width,Qe=te.height;for(let Fe=0;Fe<Oe;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,L,he,Qe,0,_e,Pe,null),he>>=1,Qe>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let he=i.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==he){he.appendChild(te),p.add(T),he.onpaint=Ge=>{let kt=Ge.changedElements;for(let xn of p)kt.includes(xn.image)&&(xn.needsUpdate=!0)},he.requestPaint();return}let Qe;try{Qe=he.getElementImageDefaultSize(te)}catch(Ge){if(Ge.name!=="InvalidStateError")throw Ge;he.requestPaint();return}let Fe=Math.ceil(Qe.width),Ee=Math.ceil(Qe.height);if(Fe===0||Ee===0)return;(we||h.__width!==Fe||h.__height!==Ee)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Fe,Ee,0,i.RGBA,i.UNSIGNED_BYTE,null),h.__width=Fe,h.__height=Ee),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,te,{width:Fe,height:Ee}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(fe&&we){let he=Ke(ae[0]);t.texStorage2D(i.TEXTURE_2D,Oe,L,he.width,he.height)}for(let he=0,Qe=ae.length;he<Qe;he++)Z=ae[he],fe?le&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,_e,Pe,Z):t.texImage2D(i.TEXTURE_2D,he,L,_e,Pe,Z);T.generateMipmaps=!1}else if(fe){if(we){let he=Ke(te);t.texStorage2D(i.TEXTURE_2D,Oe,L,he.width,he.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Pe,te)}else t.texImage2D(i.TEXTURE_2D,0,L,_e,Pe,te);y(T)&&T.mipmapsAutoUpdate===!0&&x(j),Se.__version=be.version,T.onUpdate&&T.onUpdate(T)}h.__version=T.version}function ln(h,T,H){if(T.image.length!==6)return;let j=ze(h,T),Q=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,h.__webglTexture,i.TEXTURE0+H);let be=n.get(Q);if(Q.version!==be.__version||j===!0){t.activeTexture(i.TEXTURE0+H);let Se=at.getPrimaries(at.workingColorSpace),ee=T.colorSpace===gi?null:at.getPrimaries(T.colorSpace),te=T.colorSpace===gi||Se===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let _e=T.isCompressedTexture||T.image[0].isCompressedTexture,Pe=T.image[0]&&T.image[0].isDataTexture,L=[];for(let Ee=0;Ee<6;Ee++)!_e&&!Pe?L[Ee]=_(T.image[Ee],!0,s.maxCubemapSize):L[Ee]=Pe?T.image[Ee].image:T.image[Ee],L[Ee]=He(T,L[Ee]);let Z=L[0],ae=r.convert(T.format,T.colorSpace),fe=r.convert(T.type),we=M(T.internalFormat,ae,fe,T.normalized,T.colorSpace),le=T.isVideoTexture!==!0,Oe=be.__version===void 0||j===!0,he=Q.dataReady,Qe=S(T,Z);Ie(i.TEXTURE_CUBE_MAP,T);let Fe;if(T.isDepthTexture){if(we=f(T.format===ti,T.type),Oe)if(le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,Z.width,Z.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,we,Z.width,Z.height,0,ae,fe,null)}else if(_e){le&&Oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,we,Z.width,Z.height);for(let Ee=0;Ee<6;Ee++){Fe=L[Ee].mipmaps;for(let Ge=0;Ge<Fe.length;Ge++){let kt=Fe[Ge];T.format!==Tn?ae!==null?le?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ge,0,0,kt.width,kt.height,ae,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ge,we,kt.width,kt.height,0,kt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ge,0,0,kt.width,kt.height,ae,fe,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ge,we,kt.width,kt.height,0,ae,fe,kt.data)}}}else{if(Fe=T.mipmaps,le&&Oe){Fe.length>0&&Qe++;let Ee=Ke(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,we,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Pe){le?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,L[Ee].width,L[Ee].height,ae,fe,L[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,we,L[Ee].width,L[Ee].height,0,ae,fe,L[Ee].data);for(let Ge=0;Ge<Fe.length;Ge++){let xn=Fe[Ge].image[Ee].image;le?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ge+1,0,0,xn.width,xn.height,ae,fe,xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ge+1,we,xn.width,xn.height,0,ae,fe,xn.data)}}else{le?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ae,fe,L[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,we,ae,fe,L[Ee]);for(let Ge=0;Ge<Fe.length;Ge++){let kt=Fe[Ge];le?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ge+1,0,0,ae,fe,kt.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ge+1,we,ae,fe,kt.image[Ee])}}}y(T)&&T.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),be.__version=Q.version,T.onUpdate&&T.onUpdate(T)}h.__version=T.version}function bt(h,T,H,j,Q,be){let Se=r.convert(H.format,H.colorSpace),ee=r.convert(H.type),te=M(H.internalFormat,Se,ee,H.normalized,H.colorSpace),_e=n.get(T),Pe=n.get(H);if(Pe.__renderTarget=T,!_e.__hasExternalTextures){let L=Math.max(1,T.width>>be),Z=Math.max(1,T.height>>be);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,be,te,L,Z,T.depth,0,Se,ee,null):t.texImage2D(Q,be,te,L,Z,0,Se,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,h),xe(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Q,Pe.__webglTexture,0,Et(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,Q,Pe.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function vn(h,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,h),T.depthBuffer){let j=T.depthTexture,Q=j&&j.isDepthTexture?j.type:null,be=f(T.stencilBuffer,Q),Se=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(T)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(T),be,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(T),be,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,be,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,h)}else{let j=T.textures;for(let Q=0;Q<j.length;Q++){let be=j[Q],Se=r.convert(be.format,be.colorSpace),ee=r.convert(be.type),te=M(be.internalFormat,Se,ee,be.normalized,be.colorSpace);xe(T)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(T),te,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(T),te,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,te,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(h,T,H){let j=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,h),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(T.depthTexture);Q.__renderTarget=T;let be=j?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||be.width!==T.width||be.height!==T.height)&&(be.width=T.width,be.height=T.height,T.depthTexture.needsUpdate=!0),j?re(T.depthTexture,0):oe(T.depthTexture,0);let Se=Q.__webglTexture,ee=Et(T),te=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,_e=T.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Jn)xe(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,te,Se,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,_e,te,Se,0);else if(T.depthTexture.format===ti)xe(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,te,Se,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,_e,te,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tn(h){let T=n.get(h),H=h.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==h.depthTexture){let j=h.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),j){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=j}if(h.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let j=0;j<6;j++)Bt(T.__webglFramebuffer[j],h,j);else h.texture.mipmaps.length>0?Bt(T.__webglFramebuffer[0],h,0):Bt(T.__webglFramebuffer,h,0);else if(H){T.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[j]),T.__webglDepthbuffer[j]===void 0)T.__webglDepthbuffer[j]=i.createRenderbuffer(),vn(T.__webglDepthbuffer[j],h,!1);else{let Q=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=T.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,be)}}else if(h.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),vn(T.__webglDepthbuffer,h,!1);else{let Q=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function At(h,T,H){let j=n.get(h);T!==void 0&&bt(j.__webglFramebuffer,h,h.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&tn(h)}function hn(h){let T=h.texture,H=n.get(h),j=n.get(T);h.addEventListener("dispose",I),C(h);let Q=h.textures,be=h.isWebGLCubeRenderTarget===!0,Se=Q.length>1;if(Se||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=T.version,a.memory.textures++),be){H.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0){H.__webglFramebuffer[ee]=[];for(let te=0;te<T.mipmaps.length;te++)H.__webglFramebuffer[ee][te]=i.createFramebuffer()}else H.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let ee=0;ee<T.mipmaps.length;ee++)H.__webglFramebuffer[ee]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Se)for(let ee=0,te=Q.length;ee<te;ee++){let _e=n.get(Q[ee]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),a.memory.textures++)}if(h.samples>0&&xe(h)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ee=0;ee<Q.length;ee++){let te=Q[ee];H.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ee]);let _e=r.convert(te.format,te.colorSpace),Pe=r.convert(te.type),L=M(te.internalFormat,_e,Pe,te.normalized,te.colorSpace,h.isXRRenderTarget===!0),Z=Et(h);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,L,h.width,h.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,H.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),h.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),vn(H.__webglDepthRenderbuffer,h,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,T);for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)bt(H.__webglFramebuffer[ee][te],h,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else bt(H.__webglFramebuffer[ee],h,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);y(T)?x(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let ee=0,te=Q.length;ee<te;ee++){let _e=Q[ee],Pe=n.get(_e),L=i.TEXTURE_2D;(h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(L=h.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Pe.__webglTexture),Ie(L,_e),bt(H.__webglFramebuffer,h,_e,i.COLOR_ATTACHMENT0+ee,L,0),y(_e)&&x(L)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(ee=h.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,j.__webglTexture),Ie(ee,T),T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)bt(H.__webglFramebuffer[te],h,T,i.COLOR_ATTACHMENT0,ee,te);else bt(H.__webglFramebuffer,h,T,i.COLOR_ATTACHMENT0,ee,0);y(T)?x(ee):T.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}h.depthBuffer&&tn(h)}function O(h){let T=h.textures;for(let H=0,j=T.length;H<j;H++){let Q=T[H];if(y(Q)&&Q.mipmapsAutoUpdate===!0){let be=w(h),Se=n.get(Q).__webglTexture;t.bindTexture(be,Se),x(be),t.unbindTexture()}}}let nn=[];function wt(h){if(h.samples>0){if(xe(h)===!1){let T=h.textures,H=h.width,j=h.height,Q=i.COLOR_BUFFER_BIT,be=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(h),ee=T.length>1;if(ee)for(let _e=0;_e<T.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),h.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let _e=0;_e<T.length;_e++){if(h.resolveDepthBuffer&&(h.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),h.stencilBuffer&&h.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[_e]);let Pe=n.get(T[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,H,j,0,0,H,j,Q,i.NEAREST),o===!0&&(nn.length=0,nn.push(i.COLOR_ATTACHMENT0+_e),h.depthBuffer&&h.storeMultisampledDepthBuffer===!1&&nn.push(be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let _e=0;_e<T.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,Se.__webglColorRenderbuffer[_e]);let Pe=n.get(T[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(h.depthBuffer&&h.storeMultisampledDepthBuffer===!1&&o){let T=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Et(h){return Math.min(s.maxSamples,h.samples)}function xe(h){let T=n.get(h);return h.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Dt(h){let T=a.render.frame;u.get(h)!==T&&(u.set(h,T),h.update())}function He(h,T){let H=h.colorSpace,j=h.format,Q=h.type;return h.isCompressedTexture===!0||h.isVideoTexture===!0||H!==Gi&&H!==gi&&(at.getTransfer(H)===gt?(j!==Tn||Q!==Gt)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",H)),T}function Ke(h){return typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement?(l.width=h.naturalWidth||h.width,l.height=h.naturalHeight||h.height):typeof VideoFrame<"u"&&h instanceof VideoFrame?(l.width=h.displayWidth,l.height=h.displayHeight):(l.width=h.width,l.height=h.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=ne,this.getTextureUnits=ve,this.setTextureUnits=se,this.setTexture2D=oe,this.setTexture2DArray=ie,this.setTexture3D=de,this.setTextureCube=re,this.rebindTextures=At,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=tn,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=xe,this.dispose=U}function kg(i,e){function t(n,s=gi){let r,a=at.getTransfer(s);if(n===Gt)return i.UNSIGNED_BYTE;if(n===Ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$c)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jc)return i.BYTE;if(n===Yc)return i.SHORT;if(n===As)return i.UNSIGNED_SHORT;if(n===Xa)return i.INT;if(n===En)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===Zt)return i.HALF_FLOAT;if(n===Zc)return i.ALPHA;if(n===Qc)return i.RGB;if(n===Tn)return i.RGBA;if(n===Jn)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===mi)return i.RED;if(n===Ya)return i.RED_INTEGER;if(n===bn)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===$a)return i.RGBA_INTEGER;if(n===gr||n===vr||n===xr||n===br)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Za||n===Qa||n===eo||n===to)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===no||n===io||n===so||n===ro||n===ao||n===_r||n===oo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===no||n===io)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===so)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ro)return r.COMPRESSED_R11_EAC;if(n===ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_r)return r.COMPRESSED_RG11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===co||n===lo||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===vo||n===xo||n===bo||n===_o||n===yo||n===Mo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===co)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ho)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===po)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===go)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_o)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===So||n===wo||n===Eo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===So)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Eo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===To||n===Ao||n===yr||n===Ro)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===To)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hg=`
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

}`,bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new or(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qn({vertexShader:zg,fragmentShader:Hg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new lr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_l=class extends $n{constructor(e,t){super();let n=this,s=null,r=1,a=null,c="local-floor",o=1,l=null,u=null,p=null,d=null,v=null,b=null,R=typeof XRWebGLBinding<"u",g=new bl,m={},_=t.getContextAttributes(),y=null,x=null,w=[],M=[],f=new We,S=null,C=null,A=new un;A.viewport=new ht;let P=new un;P.viewport=new ht;let I=[A,P],D=new Wa,B=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let oe=w[$];return oe===void 0&&(oe=new _s,w[$]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function($){let oe=w[$];return oe===void 0&&(oe=new _s,w[$]=oe),oe.getGripSpace()},this.getHand=function($){let oe=w[$];return oe===void 0&&(oe=new _s,w[$]=oe),oe.getHandSpace()};function G($){let oe=M.indexOf($.inputSource);if(oe===-1)return;let ie=w[oe];ie!==void 0&&(ie.update($.inputSource,$.frame,l||a),ie.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",X);for(let $=0;$<w.length;$++){let oe=M[$];oe!==null&&(M[$]=null,w[$].disconnect(oe))}B=null,U=null,g.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(y),v=null,d=null,p=null,s=null,x=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(f.width,f.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){c=$,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:v},this.getBinding=function(){return p===null&&R&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",k),s.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(f),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,de=null,re=null;_.depth&&(re=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=_.stencil?ti:Jn,de=_.stencil?ji:En);let Re={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Re),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Ut(d.textureWidth,d.textureHeight,{format:Tn,type:Gt,depthTexture:new Nn(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ie={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),x=new Ut(v.framebufferWidth,v.framebufferHeight,{format:Tn,type:Gt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await s.requestReferenceSpace(c),W.setContext(s),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X($){for(let oe=0;oe<$.removed.length;oe++){let ie=$.removed[oe],de=M.indexOf(ie);de>=0&&(M[de]=null,w[de].disconnect(ie))}for(let oe=0;oe<$.added.length;oe++){let ie=$.added[oe],de=M.indexOf(ie);if(de===-1){for(let Re=0;Re<w.length;Re++)if(Re>=M.length){M.push(ie),de=Re;break}else if(M[Re]===null){M[Re]=ie,de=Re;break}if(de===-1)break}let re=w[de];re&&re.connect(ie)}}function K($,oe){oe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(oe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let oe=$.near,ie=$.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(ie=g.depthFar)),D.near=P.near=A.near=oe,D.far=P.far=A.far=ie,(B!==D.near||U!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,U=D.far),D.layers.mask=$.layers.mask|6,A.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let de=$.parent,re=D.cameras;K(D,de);for(let Re=0;Re<re.length;Re++)K(re[Re],de);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),ne($,D,de)};function ne($,oe,ie){ie===null?$.matrix.copy(oe.matrixWorld):($.matrix.copy(ie.matrixWorld),$.matrix.invert(),$.matrix.multiply(oe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(oe.projectionMatrix),$.projectionMatrixInverse.copy(oe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ea*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&v===null))return o},this.setFoveation=function($){o=$,d!==null&&(d.fixedFoveation=$),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function($){return m[$]};let ve=null;function se($,oe){if(u=oe.getViewerPose(l||a),b=oe,u!==null){let ie=u.views;v!==null&&(e.setRenderTargetFramebuffer(x,v.framebuffer),e.setRenderTarget(x));let de=!1;ie.length!==D.cameras.length&&(D.cameras.length=0,de=!0);for(let pe=0;pe<ie.length;pe++){let Ie=ie[pe],ze=null;if(v!==null)ze=v.getViewport(Ie);else{let Wt=p.getViewSubImage(d,Ie);ze=Wt.viewport,pe===0&&(e.setRenderTargetTextures(x,Wt.colorTexture,Wt.depthStencilTexture),e.setRenderTarget(x))}let je=I[pe];je===void 0&&(je=new un,je.layers.enable(pe),je.viewport=new ht,I[pe]=je),je.matrix.fromArray(Ie.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(Ie.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(ze.x,ze.y,ze.width,ze.height),pe===0&&(D.matrix.copy(je.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),de===!0&&D.cameras.push(je)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&R){p=n.getBinding();let pe=p.getDepthInformation(ie[0]);pe&&pe.isValid&&pe.texture&&g.init(pe,s.renderState)}if(re&&re.includes("camera-access")&&R){e.state.unbindTexture(),p=n.getBinding();for(let pe=0;pe<ie.length;pe++){let Ie=ie[pe].camera;if(Ie){let ze=m[Ie];ze||(ze=new or,m[Ie]=ze);let je=p.getCameraImage(Ie);ze.sourceTexture=je}}}}for(let ie=0;ie<w.length;ie++){let de=M[ie],re=w[ie];de!==null&&re!==void 0&&re.update(de,oe,l||a)}ve&&ve($,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),b=null}let W=new fu;W.setAnimationLoop(se),this.setAnimationLoop=function($){ve=$},this.dispose=function(){}}},Gg=new dt,Su=new Ye;Su.set(-1,0,0,0,1,0,0,0,1);function Vg(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,al(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,y,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),p(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&v(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),b(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),R(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&c(g,m)):m.isPointsMaterial?o(g,m,_,y):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===gn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===gn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),y=_.envMap,x=_.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Su),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function c(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function o(g,m,_,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function p(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function v(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function b(g,m){m.matcap&&(g.matcap.value=m.matcap)}function R(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wg(i,e,t,n){let s={},r={};function a(_,y){let x=y.program;n.uniformBlockBinding(_,x,s[_.id])}function c(_,y){let x=s[_.id];x===void 0&&(b(_),x=o(_),s[_.id]=x,_.addEventListener("dispose",g));let w=y.program;n.updateUBOMapping(_,w);let M=e.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function o(_){let y=i.createBuffer(),x=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,x,w),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(_){let y=s[_.id],x=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,f=x.length;M<f;M++){let S=x[M];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)u(S[C],M,C,w);else u(S,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,y,x,w){if(d(_,y,x,w)===!0){let M=_.__offset,f=_.value;if(Array.isArray(f)){let S=0;for(let C=0;C<f.length;C++){let A=f[C],P=R(A,!0);p(A,_.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else p(f,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function p(_,y,x){typeof _=="number"||typeof _=="boolean"?y[x]=_:_.isMatrix3?(y[x]=_.elements[0],y[x+1]=_.elements[1],y[x+2]=_.elements[2],y[x+3]=0,y[x+4]=_.elements[3],y[x+5]=_.elements[4],y[x+6]=_.elements[5],y[x+7]=0,y[x+8]=_.elements[6],y[x+9]=_.elements[7],y[x+10]=_.elements[8],y[x+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-x),x):_.toArray(y,x)}function d(_,y,x,w){let M=_.value,f=y+"_"+x;if(Array.isArray(M)){w[f]===void 0&&(w[f]=[]);let S=w[f],C=!1;for(let A=0;A<M.length;A++)v(M[A],S,A)===!0&&(C=!0);return C}return v(M,w,f)}function v(_,y,x){if(y[x]===void 0)return typeof _=="number"||typeof _=="boolean"?y[x]=_:ArrayBuffer.isView(_)?y[x]=_.slice():y[x]=_.clone(),!0;{let w=y[x];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return y[x]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function b(_){let y=_.uniforms,x=0,w=16;for(let f=0,S=y.length;f<S;f++){let C=Array.isArray(y[f])?y[f]:[y[f]];for(let A=0,P=C.length;A<P;A++){let I=C[A],D=Array.isArray(I.value)?I.value:[I.value],B=Array.isArray(y[f])||Array.isArray(I.value),U=x;for(let k=0,X=D.length;k<X;k++){let K=D[k],ne=R(K,B),ve=x%w,se=ve%ne.boundary,W=ve+se;x+=se,W!==0&&w-W<ne.storage&&(x+=w-W),k===0&&(U=x),x+=ne.storage}let G=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new G((x-U)/Float32Array.BYTES_PER_ELEMENT),I.__offset=U}}let M=x%w;return M>0&&(x+=w-M),_.__size=x,_.__cache={},this}function R(_,y){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=16,x.storage=48):_.isMatrix4?(x.boundary=16,x.storage=64):_.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(x.boundary=16,x.storage=_.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(_){let y=_.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:c,dispose:m}}var qg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function Xg(){return ni===null&&(ni=new Dn(qg,16,16,bn,Zt),ni.name="DFG_LUT",ni.minFilter=ft,ni.magFilter=ft,ni.wrapS=Pn,ni.wrapT=Pn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var Fo=class{constructor(e={}){let{canvas:t=Bh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:v=Gt}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=n.getContextAttributes().alpha}else b=a;let R=v,g=new Set([$a,Ja,Ya]),m=new Set([Gt,En,As,ji,Ka,ja]),_=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,f=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,I=null,D=null,B=null,U=null;this._outputColorSpace=Sn;let G=0,k=0,X=null,K=-1,ne=null,ve=new ht,se=new ht,W=null,$=new lt(0),oe=0,ie=t.width,de=t.height,re=1,Re=null,Ve=null,pe=new ht(0,0,ie,de),Ie=new ht(0,0,ie,de),ze=!1,je=new qi,Wt=new Pa,Tt=!1,ln=!1,bt=new dt,vn=new z,Bt=new ht,tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function hn(){return X===null?re:1}let O=n;function nn(E,F){return t.getContext(E,F)}let wt,Et,xe,Dt,He,Ke,h,T,H,j,Q,be,Se,ee,te,_e,Pe,L,Z,ae,fe,we,le;try{let E={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),O===null){let F="webgl2";if(O=nn(F,E),O===null)throw nn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(E){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),qe("WebGLRenderer: "+E.message),E}function Oe(){wt=new im(O),wt.init(),fe=new kg(O,wt),Et=new X0(O,wt,e,fe),xe=new Og(O,wt),Et.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),D=O.createFramebuffer(),B=O.createFramebuffer(),U=O.createFramebuffer(),Dt=new am(O),He=new Sg,Ke=new Bg(O,wt,xe,He,Et,fe,Dt),h=new nm(A),T=new rf(O),we=new W0(O,T),H=new sm(O,T,Dt,we),j=new cm(O,H,T,we,Dt),L=new om(O,Et,Ke),te=new K0(He),Q=new Mg(A,h,wt,Et,we,te),be=new Vg(A,He),Se=new Eg,ee=new Ig(wt),Pe=new V0(A,h,xe,j,b,o),_e=new Ug(A,j,Et),le=new Wg(O,Dt,Et,xe),Z=new q0(O,wt,Dt),ae=new rm(O,wt,Dt),Dt.programs=Q.programs,A.capabilities=Et,A.extensions=wt,A.properties=He,A.renderLists=Se,A.shadowMap=_e,A.state=xe,A.info=Dt}R!==Gt&&(C=new hm(R,t.width,t.height,c,s,r));let he=new _l(A,O);this.xr=he,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=wt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=wt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(E){E===void 0||E===re||(re=E,this.setSize(ie,de,!1))},this.getSize=function(E){return E.set(ie,de)},this.setSize=function(E,F,Y=!0){if(he.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=E,de=F,t.width=Math.floor(E*re),t.height=Math.floor(F*re),Y===!0&&(t.style.width=E+"px",t.style.height=F+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(ie*re,de*re).floor()},this.setDrawingBufferSize=function(E,F,Y){ie=E,de=F,re=Y,t.width=Math.floor(E*Y),t.height=Math.floor(F*Y),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(R===Gt){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ve)},this.getViewport=function(E){return E.copy(pe)},this.setViewport=function(E,F,Y,V){E.isVector4?pe.set(E.x,E.y,E.z,E.w):pe.set(E,F,Y,V),xe.viewport(ve.copy(pe).multiplyScalar(hn()).round())},this.getScissor=function(E){return E.copy(Ie)},this.setScissor=function(E,F,Y,V){E.isVector4?Ie.set(E.x,E.y,E.z,E.w):Ie.set(E,F,Y,V),xe.scissor(se.copy(Ie).multiplyScalar(hn()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(E){xe.setScissorTest(ze=E)},this.setOpaqueSort=function(E){Re=E},this.setTransparentSort=function(E){Ve=E},this.getClearColor=function(E){return E.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,Y=!0){let V=0;if(E){let q=!1;if(X!==null){let ye=X.texture.format;q=g.has(ye)}if(q){let ye=X.texture.type,Le=m.has(ye),Me=Pe.getClearColor(),Te=Pe.getClearAlpha(),Be=Me.r,ke=Me.g,it=Me.b;Le?(_[0]=Be,_[1]=ke,_[2]=it,_[3]=Te,O.clearBufferuiv(O.COLOR,0,_)):(y[0]=Be,y[1]=ke,y[2]=it,y[3]=Te,O.clearBufferiv(O.COLOR,0,y))}else V|=O.COLOR_BUFFER_BIT}F&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),C!==null&&C.dispose(),Pe.dispose(),Se.dispose(),ee.dispose(),Ke.dispose(),He.dispose(),h.dispose(),j.dispose(),H.dispose(),we.dispose(),le.dispose(),Q.dispose(),he.dispose(),he.removeEventListener("sessionstart",es),he.removeEventListener("sessionend",Or),On.stop()};function Qe(E){E.preventDefault(),sl("WebGLRenderer: Context Lost."),P=!0}function Fe(){sl("WebGLRenderer: Context Restored."),P=!1;let E=Dt.autoReset,F=_e.enabled,Y=_e.autoUpdate,V=_e.needsUpdate,q=_e.type;Oe(),Dt.autoReset=E,_e.enabled=F,_e.autoUpdate=Y,_e.needsUpdate=V,_e.type=q}function Ee(E){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ge(E){let F=E.target;F.removeEventListener("dispose",Ge),kt(F)}function kt(E){xn(E),He.remove(E)}function xn(E){let F=He.get(E).programs;F!==void 0&&(F.forEach(function(Y){Q.releaseProgram(Y)}),(E.isShaderMaterial||E.isNodeMaterial)&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,Y,V,q,ye){F===null&&(F=tn);let Le=q.isMesh&&q.matrixWorld.determinantAffine()<0,Me=$o(E,F,Y,V,q);xe.setMaterial(V,Le);let Te=Y.index,Be=1;if(V.wireframe===!0){if(Te=H.getWireframeAttribute(Y),Te===void 0)return;Be=2}let ke=Y.drawRange,it=Y.attributes.position,Ne=ke.start*Be,tt=(ke.start+ke.count)*Be;ye!==null&&(Ne=Math.max(Ne,ye.start*Be),tt=Math.min(tt,(ye.start+ye.count)*Be)),Te!==null?(Ne=Math.max(Ne,0),tt=Math.min(tt,Te.count)):it!=null&&(Ne=Math.max(Ne,0),tt=Math.min(tt,it.count));let Rt=tt-Ne;if(Rt<0||Rt===1/0)return;we.setup(q,V,Me,Y,Te);let _t,mt=Z;if(Te!==null&&(_t=T.get(Te),mt=ae,mt.setIndex(_t)),q.isMesh)V.wireframe===!0?(xe.setLineWidth(V.wireframeLinewidth*hn()),mt.setMode(O.LINES)):mt.setMode(O.TRIANGLES);else if(q.isLine){let zt=V.linewidth;zt===void 0&&(zt=1),xe.setLineWidth(zt*hn()),q.isLineSegments?mt.setMode(O.LINES):q.isLineLoop?mt.setMode(O.LINE_LOOP):mt.setMode(O.LINE_STRIP)}else q.isPoints?mt.setMode(O.POINTS):q.isSprite&&mt.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))mt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let zt=q._multiDrawStarts,De=q._multiDrawCounts,N=q._multiDrawCount,J=Te?T.get(Te).bytesPerElement:1,ce=He.get(V).currentProgram.getUniforms();for(let ue=0;ue<N;ue++)ce.setValue(O,"_gl_DrawID",ue),mt.render(zt[ue]/J,De[ue])}else if(q.isInstancedMesh)mt.renderInstances(Ne,Rt,q.count);else if(Y.isInstancedBufferGeometry){let zt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,De=Math.min(Y.instanceCount,zt);mt.renderInstances(Ne,Rt,De)}else mt.render(Ne,Rt)};function Fi(E,F,Y,V){I!==null&&E.isNodeMaterial&&I.setObject(V,E),Tt===!0&&te.setState(E,Y,!1),E.transparent===!0&&E.side===Mt&&E.forceSinglePass===!1?(E.side=gn,E.needsUpdate=!0,Ui(E,F,V),E.side=Ci,E.needsUpdate=!0,Ui(E,F,V),E.side=Mt):Ui(E,F,V)}this.compile=function(E,F,Y=null){Y===null&&(Y=E),I!==null&&I.renderStart(E,F,Y),M=ee.get(Y),M.init(F),S.push(M),Y.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),E!==Y&&E.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),ln=this.localClippingEnabled,Tt=te.init(this.clippingPlanes,ln),Tt===!0&&te.setGlobalState(this.clippingPlanes,F),I!==null&&_e.render(M.state.shadowsArray,Y,F);let V=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ye=q.material;if(ye)if(Array.isArray(ye))for(let Le=0;Le<ye.length;Le++){let Me=ye[Le];Fi(Me,Y,F,q),V.add(Me)}else Fi(ye,Y,F,q),V.add(ye)}),M=S.pop(),I!==null&&I.renderEnd(),V},this.compileAsync=function(E,F,Y=null){let V=this.compile(E,F,Y);return new Promise(q=>{function ye(){if(V.forEach(function(Le){let Te=He.get(Le).currentProgram;(Te===void 0||Te.isReady())&&V.delete(Le)}),V.size===0){q(E);return}setTimeout(ye,10)}wt.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Us=null;function Jo(E){Us&&Us(E)}function es(){On.stop()}function Or(){On.start()}let On=new fu;On.setAnimationLoop(Jo),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(E){Us=E,he.setAnimationLoop(E),E===null?On.stop():On.start()},he.addEventListener("sessionstart",es),he.addEventListener("sessionend",Or),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(E,F);let Y=he.enabled===!0&&he.isPresenting===!0,V=C!==null&&(X===null||Y)&&C.begin(A,X);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(F),F=he.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,F,X),M=ee.get(E,S.length),M.init(F),M.state.textureUnits=Ke.getTextureUnits(),S.push(M),bt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Wt.setFromArrayCamera(F):je.setFromProjectionMatrix(bt,In,F.reversedDepth),ln=this.localClippingEnabled,Tt=te.init(this.clippingPlanes,ln),w=Se.get(E,f.length),w.init(),f.push(w),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Le=A.xr.getDepthSensingMesh();Le!==null&&Os(Le,F,-1/0,A.sortObjects)}Os(E,F,0,A.sortObjects),w.finish(),I!==null&&I.updateLights(M.state.lightsArray),A.sortObjects===!0&&w.sort(Re,Ve),At=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,At&&Pe.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&te.beginShadows();let q=M.state.shadowsArray;if(_e.render(q,E,F),Tt===!0&&te.endShadows(),(V&&C.hasRenderPass())===!1){let Le=w.opaque,Me=w.transmissive;if(M.setupLights(),F.isArrayCamera){let Te=F.cameras;if(Me.length>0)for(let Be=0,ke=Te.length;Be<ke;Be++){let it=Te[Be];Br(Le,Me,E,it)}At&&Pe.render(E);for(let Be=0,ke=Te.length;Be<ke;Be++){let it=Te[Be];bi(w,E,it,it.viewport)}}else Me.length>0&&Br(Le,Me,E,F),At&&Pe.render(E),bi(w,E,F)}X!==null&&k===0&&(Ke.updateMultisampleRenderTarget(X),Ke.updateRenderTargetMipmap(X)),V&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,F),we.resetDefaultState(),K=-1,ne=null,S.pop(),S.length>0?(M=S[S.length-1],Ke.setTextureUnits(M.state.textureUnits),Tt===!0&&te.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,f.pop(),f.length>0?w=f[f.length-1]:w=null,I!==null&&I.renderEnd()};function Os(E,F,Y,V){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Le=F.isArrayCamera?Wt:je;if(!E.frustumCulled||E.intersectsFrustum(Le)){V&&Bt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(bt);let Me=j.update(E),Te=E.material;Te.visible&&w.push(E,Me,Te,Y,Bt.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let Le=F.isArrayCamera?Wt:je;if(!E.frustumCulled||E.intersectsFrustum(Le)){let Me=j.update(E),Te=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Bt.copy(E.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Bt.copy(Me.boundingSphere.center)),Bt.applyMatrix4(E.matrixWorld).applyMatrix4(bt)),Array.isArray(Te)){let Be=Me.groups;for(let ke=0,it=Be.length;ke<it;ke++){let Ne=Be[ke],tt=Te[Ne.materialIndex];tt&&tt.visible&&w.push(E,Me,tt,Y,Bt.z,Ne,F)}}else Te.visible&&w.push(E,Me,Te,Y,Bt.z,null,F)}}}let ye=E.children;for(let Le=0,Me=ye.length;Le<Me;Le++)Os(ye[Le],F,Y,V)}function bi(E,F,Y,V){let{opaque:q,transmissive:ye,transparent:Le}=E;M.setupLightsView(Y),Tt===!0&&te.setGlobalState(A.clippingPlanes,Y),V&&xe.viewport(ve.copy(V)),q.length>0&&_i(q,F,Y),ye.length>0&&_i(ye,F,Y),Le.length>0&&_i(Le,F,Y),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Br(E,F,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let Ne=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new Ut(1,1,{generateMipmaps:!0,type:Ne?Zt:Gt,minFilter:$t,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let ye=M.state.transmissionRenderTarget[V.id],Le=V.viewport||ve;ye.setSize(Le.z*A.transmissionResolutionScale,Le.w*A.transmissionResolutionScale);let Me=A.getRenderTarget(),Te=A.getActiveCubeFace(),Be=A.getActiveMipmapLevel();A.setRenderTarget(ye),A.getClearColor($),oe=A.getClearAlpha(),oe<1&&A.setClearColor(16777215,.5),A.clear(),At&&Pe.render(Y);let ke=A.toneMapping;A.toneMapping=ei;let it=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),Tt===!0&&te.setGlobalState(A.clippingPlanes,V),_i(E,Y,V),Ke.updateMultisampleRenderTarget(ye),Ke.updateRenderTargetMipmap(ye),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let tt=0,Rt=F.length;tt<Rt;tt++){let _t=F[tt],{object:mt,geometry:zt,material:De,group:N}=_t;if(De.side===Mt&&mt.layers.test(V.layers)){let J=De.side;De.side=gn,De.needsUpdate=!0,Bs(mt,Y,V,zt,De,N),De.side=J,De.needsUpdate=!0,Ne=!0}}Ne===!0&&(Ke.updateMultisampleRenderTarget(ye),Ke.updateRenderTargetMipmap(ye))}A.setRenderTarget(Me,Te,Be),A.setClearColor($,oe),it!==void 0&&(V.viewport=it),A.toneMapping=ke}function _i(E,F,Y){let V=F.isScene===!0?F.overrideMaterial:null;for(let q=0,ye=E.length;q<ye;q++){let Le=E[q],{object:Me,geometry:Te,group:Be}=Le,ke=Le.material;ke.allowOverride===!0&&V!==null&&(ke=V),Me.layers.test(Y.layers)&&Bs(Me,F,Y,Te,ke,Be)}}function Bs(E,F,Y,V,q,ye){I!==null&&q.isNodeMaterial&&I.setObject(E,q),E.onBeforeRender(A,F,Y,V,q,ye),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(A,F,Y,V,E,ye),q.transparent===!0&&q.side===Mt&&q.forceSinglePass===!1?(q.side=gn,q.needsUpdate=!0,A.renderBufferDirect(Y,F,V,q,E,ye),q.side=Ci,q.needsUpdate=!0,A.renderBufferDirect(Y,F,V,q,E,ye),q.side=Mt):A.renderBufferDirect(Y,F,V,q,E,ye),E.onAfterRender(A,F,Y,V,q,ye)}function ks(E){let F=0;for(let Y of E)Y.texture!==null&&F++;return F}function Ui(E,F,Y){F.isScene!==!0&&(F=tn);let V=He.get(E),q=M.state.lights,ye=M.state.shadowsArray,Le=q.state.version,Me=Q.getParameters(E,q.state,ye,F,Y,M.state.lightProbeGridArray),Te=Q.getProgramCacheKey(Me),Be=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let ke=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=h.get(E.envMap||V.environment,ke),V.envMapRotation=V.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Be===void 0&&(E.addEventListener("dispose",Ge),Be=new Map,V.programs=Be,V.programVariants=new Map);let it=Be.get(Te);if(it!==void 0){if(V.currentProgram===it&&V.lightsStateVersion===Le)return zs(E,Me),it}else Me.uniforms=Q.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,Y,Me),E.onBeforeCompile(Me,A),it=Q.acquireProgram(Me,Te),Be.set(Te,it),V.uniforms=Me.uniforms;let Ne=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ne.clippingPlanes=te.uniform),zs(E,Me),V.needsLights=qn(E),V.lightsStateVersion=Le,V.needsLights&&(Ne.ambientLightColor.value=q.state.ambient,Ne.sunLights.value=q.state.sun,Ne.sunLightShadows.value=q.state.sunShadow,Ne.directionalLights.value=q.state.directional,Ne.directionalLightShadows.value=q.state.directionalShadow,Ne.spotLights.value=q.state.spot,Ne.spotLightShadows.value=q.state.spotShadow,Ne.rectAreaLights.value=q.state.rectArea,Ne.ltc_1.value=q.state.rectAreaLTC1,Ne.ltc_2.value=q.state.rectAreaLTC2,Ne.pointLights.value=q.state.point,Ne.pointLightShadows.value=q.state.pointShadow,Ne.hemisphereLights.value=q.state.hemi,Ne.sunShadowMatrix.value=q.state.sunShadowMatrix,Ne.sunShadowCascade.value=q.state.sunShadowCascade,Ne.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ne.spotLightMatrix.value=q.state.spotLightMatrix,Ne.spotLightMap.value=q.state.spotLightMap,Ne.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=ks(M.state.lightProbeGridArray),V.currentProgram=it,V.uniformsList=null,it}function kr(E,F,Y,V,q){let ye=He.get(E),Le=ye.currentProgram.id+","+V+","+q,Me=ye.programVariants.get(Le);return Me===void 0?(Me=Ui(E,F,Y),ye.programVariants.set(Le,Me)):(ye.currentProgram=Me,ye.uniformsList=null,ye.outputColorSpace=V,ye.toneMapping=q),Me}function ts(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Rs.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function zs(E,F){let Y=He.get(E);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function $o(E,F,Y,V,q){F.isScene!==!0&&(F=tn),Ke.resetTextureUnits();let ye=F.fog,Le=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,Me=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:at.workingColorSpace,Te=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Be=h.get(V.envMap||Le,Te),ke=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,it=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ne=!!Y.morphAttributes.position,tt=!!Y.morphAttributes.normal,Rt=!!Y.morphAttributes.color,_t=ei;V.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(_t=A.toneMapping);let mt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,zt=mt!==void 0?mt.length:0,De=He.get(V),N=M.state.lights;if(Tt===!0&&(ln===!0||E!==ne)){let $e=E===ne&&V.id===K;te.setState(V,E,$e)}let J=!1,ce=!1;V.version===De.__version?De.needsLights&&De.lightsStateVersion!==N.state.version||q.isBatchedMesh&&De.batching===!1||!q.isBatchedMesh&&De.batching===!0||q.isBatchedMesh&&De.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&De.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&De.instancing===!1||!q.isInstancedMesh&&De.instancing===!0||q.isSkinnedMesh&&De.skinning===!1||!q.isSkinnedMesh&&De.skinning===!0||q.isInstancedMesh&&De.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&De.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&De.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&De.instancingMorph===!1&&q.morphTexture!==null||De.envMap!==Be||V.fog===!0&&De.fog!==ye||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==te.numPlanes||De.numIntersection!==te.numIntersection)||De.vertexAlphas!==ke||De.vertexTangents!==it||De.morphTargets!==Ne||De.morphNormals!==tt||De.morphColors!==Rt||De.morphTargetsCount!==zt||De.numLightProbeGrids!==ks(M.state.lightProbeGridArray)?J=!0:(De.outputColorSpace!==Me||De.toneMapping!==_t)&&(ce=!0):(J=!0,De.__version=V.version);let ue=De.currentProgram;(J===!0||ce===!0)&&(ue=ce===!0?kr(V,F,q,Me,_t):Ui(V,F,q),I&&V.isNodeMaterial&&I.onUpdateProgram(V,ue,De));let ge=!1,me=!1,Ce=!1,Ue=ue.getUniforms(),ot=De.uniforms;if(xe.useProgram(ue.program)&&(ge=!0,me=!0,Ce=!0),V.id!==K&&(K=V.id,me=!0),ge||ne!==E){xe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ue.setValue(O,"projectionMatrix",E.projectionMatrix),Ue.setValue(O,"viewMatrix",E.matrixWorldInverse);let yt=Ue.map.cameraPosition;yt!==void 0&&yt.setValue(O,vn.setFromMatrixPosition(E.matrixWorld)),Et.logarithmicDepthBuffer&&Ue.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ue.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),ne!==E&&(ne=E,me=!0,Ce=!0)}if(De.needsLights&&(N.state.sunShadowMap.length>0&&Ue.setValue(O,"sunShadowMap",N.state.sunShadowMap,Ke),N.state.directionalShadowMap.length>0&&Ue.setValue(O,"directionalShadowMap",N.state.directionalShadowMap,Ke),N.state.spotShadowMap.length>0&&Ue.setValue(O,"spotShadowMap",N.state.spotShadowMap,Ke),N.state.pointShadowMap.length>0&&Ue.setValue(O,"pointShadowMap",N.state.pointShadowMap,Ke)),q.isSkinnedMesh){Ue.setOptional(O,q,"bindMatrix"),Ue.setOptional(O,q,"bindMatrixInverse");let $e=q.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Ue.setValue(O,"boneTexture",$e.boneTexture,Ke))}q.isBatchedMesh&&(Ue.setOptional(O,q,"batchingTexture"),Ue.setValue(O,"batchingTexture",q._matricesTexture,Ke),Ue.setOptional(O,q,"batchingIdTexture"),Ue.setValue(O,"batchingIdTexture",q._indirectTexture,Ke),Ue.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&Ue.setValue(O,"batchingColorTexture",q._colorsTexture,Ke));let ut=Y.morphAttributes;if((ut.position!==void 0||ut.normal!==void 0||ut.color!==void 0)&&L.update(q,Y,ue),(me||De.receiveShadow!==q.receiveShadow)&&(De.receiveShadow=q.receiveShadow,Ue.setValue(O,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(ot.envMapIntensity.value=F.environmentIntensity),ot.dfgLUT!==void 0&&(ot.dfgLUT.value=Xg()),me){if(Ue.setValue(O,"toneMappingExposure",A.toneMappingExposure),De.needsLights&&si(ot,Ce),ye&&V.fog===!0&&be.refreshFogUniforms(ot,ye),be.refreshMaterialUniforms(ot,V,re,de,M.state.transmissionRenderTarget[E.id]),De.needsLights&&De.numLightProbeGrids>0){let $e=x,yt=0;for(let St of M.state.lightProbeGridArray)St.texture!==null&&($e.textures[yt]=St.texture,$e.min[yt]=St.boundingBox.min,$e.max[yt]=St.boundingBox.max,$e.resolution[yt]=St.resolution,$e.intensity[yt]=St.intensity,yt++);for(let St in $e)$e[St].length=yt;ot.probesSH.value=$e.textures,ot.probesMin.value=$e.min,ot.probesMax.value=$e.max,ot.probesResolution.value=$e.resolution,ot.probesIntensity.value=$e.intensity}Rs.upload(O,ts(De),ot,Ke)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Rs.upload(O,ts(De),ot,Ke),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ue.setValue(O,"center",q.center),Ue.setValue(O,"modelViewMatrix",q.modelViewMatrix),Ue.setValue(O,"normalMatrix",q.normalMatrix),Ue.setValue(O,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let $e=V.uniformsGroups;for(let yt=0,St=$e.length;yt<St;yt++){let Bn=$e[yt];le.update(Bn,ue),le.bind(Bn,ue)}}return ue}function si(E,F){E.ambientLightColor.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function qn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(E,F,Y){let V=He.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),He.get(E.texture).__webglTexture=F,He.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let Y=He.get(E);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,Y=0){X=E,G=F,k=Y;let V=null,q=!1,ye=!1;if(E){let Me=He.get(E);if(Me.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(O.FRAMEBUFFER,Me.__webglFramebuffer),ve.copy(E.viewport),se.copy(E.scissor),W=E.scissorTest,xe.viewport(ve),xe.scissor(se),xe.setScissorTest(W),K=-1;return}else if(Me.__webglFramebuffer===void 0)Ke.setupRenderTarget(E);else if(Me.__hasExternalTextures)Ke.rebindTextures(E,He.get(E.texture).__webglTexture,He.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ke=E.depthTexture;if(Me.__boundDepthTexture!==ke){if(ke!==null&&He.has(ke)&&(E.width!==ke.image.width||E.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(E)}}let Te=E.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ye=!0);let Be=He.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Be[F])?V=Be[F][Y]:V=Be[F],q=!0):E.samples>0&&Ke.useMultisampledRTT(E)===!1?V=He.get(E).__webglMultisampledFramebuffer:Array.isArray(Be)?V=Be[Y]:V=Be,ve.copy(E.viewport),se.copy(E.scissor),W=E.scissorTest}else ve.copy(pe).multiplyScalar(re).round(),se.copy(Ie).multiplyScalar(re).round(),W=ze;if(Y!==0&&(V=D),xe.bindFramebuffer(O.FRAMEBUFFER,V)&&xe.drawBuffers(E,V),xe.viewport(ve),xe.scissor(se),xe.setScissorTest(W),q){let Me=He.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,Me.__webglTexture,Y)}else if(ye){let Me=F;for(let Te=0;Te<E.textures.length;Te++){let Be=He.get(E.textures[Te]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Te,Be.__webglTexture,Y,Me)}}else if(E!==null&&Y!==0){let Me=He.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Me.__webglTexture,Y)}K=-1};function Zo(E){let F=He.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=Et.textureFormatReadable(E.format),F.__typeReadable=Et.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,Y,V,q,ye,Le,Me=0){if(!(E&&E.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=He.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Le!==void 0&&(Te=Te[Le]),Array.isArray(Te)&&(Te=Te[0]),Te){let Be=xe.getBoundFramebuffer(O.READ_FRAMEBUFFER);xe.bindFramebuffer(O.READ_FRAMEBUFFER,Te);try{let ke=E.textures[Me],it=ke.format,Ne=ke.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Me);let tt=Zo(ke);if(tt.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-V&&Y>=0&&Y<=E.height-q&&O.readPixels(F,Y,V,q,fe.convert(it),fe.convert(Ne),ye)}finally{xe.bindFramebuffer(O.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(E,F,Y,V,q,ye,Le,Me=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=He.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Le!==void 0&&(Te=Te[Le]),Array.isArray(Te)&&(Te=Te[0]),Te)if(F>=0&&F<=E.width-V&&Y>=0&&Y<=E.height-q){let Be=xe.getBoundFramebuffer(O.READ_FRAMEBUFFER);xe.bindFramebuffer(O.READ_FRAMEBUFFER,Te);let ke=E.textures[Me],it=ke.format,Ne=ke.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Me);let tt=Zo(ke);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Rt),O.bufferData(O.PIXEL_PACK_BUFFER,ye.byteLength,O.STREAM_READ),O.readPixels(F,Y,V,q,fe.convert(it),fe.convert(Ne),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(O.READ_FRAMEBUFFER,Be);let _t=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await zh(O,_t,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Rt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ye),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Rt),O.deleteSync(_t),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,Y=0){let V=Math.pow(2,-Y),q=Math.floor(E.image.width*V),ye=Math.floor(E.image.height*V),Le=F!==null?F.x:0,Me=F!==null?F.y:0;Ke.setTexture2D(E,0),xe.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Le,Me,q,ye),xe.unbindTexture()},this.copyTextureToTexture=function(E,F,Y=null,V=null,q=0,ye=0){let Le,Me,Te,Be,ke,it,Ne,tt,Rt,_t=E.isCompressedTexture?E.mipmaps[ye]:E.image;if(Y!==null)Le=Y.max.x-Y.min.x,Me=Y.max.y-Y.min.y,Te=Y.isBox3?Y.max.z-Y.min.z:1,Be=Y.min.x,ke=Y.min.y,it=Y.isBox3?Y.min.z:0;else{let Ue=Math.pow(2,-q);Le=Math.floor(E.width*Ue),Me=Math.floor(E.height*Ue),E.isDataArrayTexture?Te=_t.depth:E.isData3DTexture?Te=Math.floor(_t.depth*Ue):Te=1,Be=0,ke=0,it=0}V!==null?(Ne=V.x,tt=V.y,Rt=V.z):(Ne=0,tt=0,Rt=0);let mt=fe.convert(F.format),zt=fe.convert(F.type),De;F.isData3DTexture?(Ke.setTexture3D(F,0),De=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ke.setTexture2DArray(F,0),De=O.TEXTURE_2D_ARRAY):(Ke.setTexture2D(F,0),De=O.TEXTURE_2D),xe.activeTexture(O.TEXTURE0),xe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),xe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),xe.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let N=xe.getParameter(O.UNPACK_ROW_LENGTH),J=xe.getParameter(O.UNPACK_IMAGE_HEIGHT),ce=xe.getParameter(O.UNPACK_SKIP_PIXELS),ue=xe.getParameter(O.UNPACK_SKIP_ROWS),ge=xe.getParameter(O.UNPACK_SKIP_IMAGES);xe.pixelStorei(O.UNPACK_ROW_LENGTH,_t.width),xe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_t.height),xe.pixelStorei(O.UNPACK_SKIP_PIXELS,Be),xe.pixelStorei(O.UNPACK_SKIP_ROWS,ke),xe.pixelStorei(O.UNPACK_SKIP_IMAGES,it);let me=E.isDataArrayTexture||E.isData3DTexture,Ce=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let Ue=He.get(E),ot=He.get(F),ut=He.get(Ue.__renderTarget),$e=He.get(ot.__renderTarget);xe.bindFramebuffer(O.READ_FRAMEBUFFER,ut.__webglFramebuffer),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let yt=0;yt<Te;yt++)me&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,He.get(E).__webglTexture,q,it+yt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,He.get(F).__webglTexture,ye,Rt+yt)),O.blitFramebuffer(Be,ke,Be+Le,ke+Me,Ne,tt,Ne+Le,tt+Me,O.DEPTH_BUFFER_BIT,O.NEAREST);xe.bindFramebuffer(O.READ_FRAMEBUFFER,null),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||He.has(E)){let Ue=He.get(E),ot=He.get(F);xe.bindFramebuffer(O.READ_FRAMEBUFFER,B),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,U);for(let ut=0;ut<Te;ut++)me?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.__webglTexture,q,it+ut):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ue.__webglTexture,q),Ce?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ot.__webglTexture,ye,Rt+ut):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ot.__webglTexture,ye),q!==0?O.blitFramebuffer(Be,ke,Be+Le,ke+Me,Ne,tt,Ne+Le,tt+Me,O.COLOR_BUFFER_BIT,O.NEAREST):Ce?O.copyTexSubImage3D(De,ye,Ne,tt,Rt+ut,Be,ke,Le,Me):O.copyTexSubImage2D(De,ye,Ne,tt,Be,ke,Le,Me);xe.bindFramebuffer(O.READ_FRAMEBUFFER,null),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ce?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(De,ye,Ne,tt,Rt,Le,Me,Te,mt,zt,_t.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(De,ye,Ne,tt,Rt,_t.width,_t.height,Te,mt,_t.data):O.texSubImage3D(De,ye,Ne,tt,Rt,Le,Me,Te,mt,zt,_t):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ye,Ne,tt,Le,Me,mt,zt,_t.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ye,Ne,tt,_t.width,_t.height,mt,_t.data):O.texSubImage2D(O.TEXTURE_2D,ye,Ne,tt,Le,Me,mt,zt,_t);xe.pixelStorei(O.UNPACK_ROW_LENGTH,N),xe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,J),xe.pixelStorei(O.UNPACK_SKIP_PIXELS,ce),xe.pixelStorei(O.UNPACK_SKIP_ROWS,ue),xe.pixelStorei(O.UNPACK_SKIP_IMAGES,ge),ye===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(De),xe.unbindTexture()},this.initRenderTarget=function(E){He.get(E).__webglFramebuffer===void 0&&Ke.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ke.setTextureCube(E,0):E.isData3DTexture?Ke.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ke.setTexture2DArray(E,0):Ke.setTexture2D(E,0),xe.unbindTexture()},this.resetState=function(){G=0,k=0,X=null,xe.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var Bo=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?c(e):c(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function c(m){for(var _=new Uint8Array(m.length),y=0;y<m.length;++y){var x=m.charCodeAt(y);_[y]=x>96?x-97:x>64?x-39:x+4}for(var w=0,y=0;y<m.length;++y)_[w++]=_[y]<60?n[_[y]]:(_[y]-60)*64+_[++y];return _.buffer.slice(0,w)}function o(m,_,y,x,w,M,f){var S=m.exports.sbrk,C=x+3&-4,A=S(C*w),P=S(M.length),I=new Uint8Array(m.exports.memory.buffer);I.set(M,P);var D=_(A,x,w,P,M.length);if(D==0&&f&&f(A,C,w),y.set(I.subarray(A,A+x*w)),S(A-S(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},p=[],d=0;function v(m){var _={object:new Worker(m),pending:0,requests:{}};return _.object.onmessage=function(y){var x=y.data;_.pending-=x.count,_.requests[x.id][x.action](x.value),delete _.requests[x.id]},_}function b(m){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+o.toString()+g.toString(),y=new Blob([_],{type:"text/javascript"}),x=URL.createObjectURL(y),w=p.length;w<m;++w)p[w]=v(x);for(var w=m;w<p.length;++w)p[w].object.postMessage({});p.length=m,URL.revokeObjectURL(x)}function R(m,_,y,x,w){for(var M=p[0],f=1;f<p.length;++f)p[f].pending<M.pending&&(M=p[f]);return new Promise(function(S,C){var A=new Uint8Array(y),P=++d;M.pending+=m,M.requests[P]={resolve:S,reject:C},M.object.postMessage({id:P,count:m,size:_,source:A,mode:x,filter:w},[A.buffer])})}function g(m){var _=m.data;self.ready.then(function(y){if(!_.id)return self.close();try{var x=new Uint8Array(_.count*_.size);o(y,y.exports[_.mode],x,_.count,_.size,_.source,y.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:x},[x.buffer])}catch(w){self.postMessage({id:_.id,count:_.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(m){b(m)},decodeVertexBuffer:function(m,_,y,x,w){o(r,r.exports.meshopt_decodeVertexBuffer,m,_,y,x,r.exports[l[w]])},decodeIndexBuffer:function(m,_,y,x){o(r,r.exports.meshopt_decodeIndexBuffer,m,_,y,x)},decodeIndexSequence:function(m,_,y,x){o(r,r.exports.meshopt_decodeIndexSequence,m,_,y,x)},decodeGltfBuffer:function(m,_,y,x,w,M){o(r,r.exports[u[w]],m,_,y,x,r.exports[l[M]])},decodeGltfBufferAsync:function(m,_,y,x,w){return p.length>0?R(m,_,y,u[x],l[w]):a.then(function(){var M=new Uint8Array(m*_);return o(r,r.exports[u[x]],M,m,_,y,r.exports[l[w]]),M})}}})();var et=`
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
`,Xt="in vec3 position; out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.999999, 1.0); }",An=`in vec2 vUv; uniform mat4 uIVP, uVP; layout(location = 0) out vec4 o;
vec3 ray() { vec4 b = uIVP * vec4(vUv * 2.0 - 1.0, 1.0, 1.0); return normalize(b.xyz / b.w - uCam); }
float depthOf(vec3 P) { vec4 c = uVP * vec4(P, 1.0); return clamp(c.z / c.w * 0.5 + 0.5, 0.0, 0.9999999); }
`,Rn=`uniform sampler2D uShT; uniform mat4 uShM; uniform float uShOn;
float shadowAt(vec3 P, vec3 N, float r) {
  vec4 q = uShM * vec4(P + N * 0.03, 1.0); vec3 c = q.xyz * 0.5 + 0.5; if (uShOn < 0.5 || any(greaterThan(abs(c - 0.5), vec3(0.497)))) return 1.0;
  float a = ign(gl_FragCoord.xy) * 6.283, s = 0.0; mat2 m = mat2(cos(a), sin(a), -sin(a), cos(a));
  for (int i = 0; i < 8; i++) { float f = (float(i) + 0.5) / 8.0; vec2 d = m * vec2(cos(float(i) * 2.4), sin(float(i) * 2.4)) * sqrt(f) * r; s += step(c.z - 0.0016 - r * 0.3, texture(uShT, c.xy + d).r); } return s / 8.0; }
`;function wu(i,e,t,n){let s=new Ut(n,n,{generateMipmaps:!0,minFilter:$t,magFilter:ft,wrapS:Ft,wrapT:Ft,anisotropy:8,depthBuffer:!1}),r=new nt({glslVersion:st,vertexShader:Xt,depthTest:!1,depthWrite:!1,uniforms:{a:{value:e},n:{value:t}},fragmentShader:"precision highp float; precision highp sampler2D; in vec2 vUv; uniform sampler2D a; uniform float n; out vec4 o; float g(float k) { return textureLod(a, vec2(vUv.x, (k + vUv.y) / n), 0.0).r; } void main() { o = vec4(g(0.0), g(1.0), g(2.0), n > 3.5 ? g(3.0) : 1.0); }"}),a=new Nt;a.setAttribute("position",new Ze(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let c=new pn,o=new Je(a,r);return o.frustumCulled=!1,c.add(o),i.setRenderTarget(s),i.render(c,new mn),i.setRenderTarget(null),e.dispose(),s.texture}var cy=new z(1,1,1);async function Tu(i){let[e]=await Promise.all([new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),Bo.ready]),t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s=([o,l])=>new Uint8Array(e,4+t+o,l),r=s(n.m),a=r.length/2,c=n.D=new Int16Array(a);for(let o=0;o<a;o++)c[o]=r[o]|r[o+a]<<8;for(let o=0;o<a;o+=n.total)for(let l=1;l<n.total;l++)c[o+l]+=c[o+l-1];return n.at=s,n.mesh=o=>{let l=n.parts.find(M=>M.name===o),u=new Uint8Array(l.verts*24),p=new Uint8Array(l.idx*4);Bo.decodeVertexBuffer(u,l.verts,24,s(l.v)),Bo.decodeIndexBuffer(p,l.idx,4,s(l.i));let d=new Kt,v=l.verts,b=new Int16Array(v*3),R=new Uint8Array(v*4),g=new Int8Array(v*4),m=new Uint8Array(v*4),_=new Uint8Array(v*4),y=new Int16Array(u.buffer),x=new Int8Array(u.buffer);for(let M=0;M<v;M++){let f=M*12,S=M*24;for(let C=0;C<3;C++)b[M*3+C]=y[f+C],g[M*4+C]=x[S+8+C];R.set([u[S+6],u[S+7],u[S+12],u[S+13]],M*4);for(let C=0;C<4;C++)m[M*4+C]=u[S+16+C],_[M*4+C]=u[S+20+C]}let w=(M,f,S,C)=>d.setAttribute(M,new Ze(f,S,C));return w("aPos",b,3,!0),w("aNrm",g,4,!0),w("aX",R,4,!1),w("aJ",m,4,!1),w("aW",_,4,!0),d.setIndex(new Ze(new Uint32Array(p.buffer),1)),d},n}var ko={SitUp:[1,1],Groom:[2/3,7/6],Nibble:[8/15,14/15]},zo=new dt,Kg=new fn,jg=new Ln,Yg=new z,Jg=[2,2,2,1,1,1,1,2,2,2],Ho=class{constructor(e){this.M=e;let t=this.n=e.names.length;this.id=Object.fromEntries(e.names.map((n,s)=>[n,s])),this.clip=Object.fromEntries(e.clips.map(([n,s,r,a])=>[n,{d:s,f:r,o:a}])),this.T=Array.from({length:t},()=>new z),this.Q=Array.from({length:t},()=>new fn),this.Z=Array.from({length:t},()=>new z),this.g=Array.from({length:t},()=>new dt),this.inv=e.names.map((n,s)=>new dt().fromArray(e.ibm,s*16)),this.data=new Float32Array(t*16),this.tex=new Dn(this.data,4,t,Tn,en),this.act=[],this.world=new dt,this.look={x:0,y:0,z:0},this.sleep=0,this.ears=0,this.shut=0,this.t=0,this.next=2,this.bl=9,this.tail=0,this.twitch=[0,0],this.sp=e.names.map((n,s)=>({x:null,v:new z,at:new z(0,n==="body"?.35:n==="tail"?.12:.18,n==="head"?.15:n==="tail"?-.14:0)})),this.gz={x:0,y:0,z:0,tx:0,ty:0,tz:0,vx:0,vy:0,bx:0,n:1.4,home:1}}play(e,t=.5,n={}){let s=this.act[this.act.length-1];if(s&&s.name===e&&!n.again)return n.rate&&(s.rate=n.rate),s;let r=ko[e],a={name:e,t:n.at??(r&&s&&ko[s.name]&&s.t>=ko[s.name][0]?r[0]:0),w:this.act.length?0:1,fade:t,rate:n.rate||1,once:!!n.once};return this.act.push(a),this.act.length>5&&this.act.splice(1,1),a}get now(){return this.act[this.act.length-1]}update(e){let{M:t,n,T:s,Q:r,Z:a}=this,c=this.act;if(!c.length)return;this.t+=e;let o=1;for(let d=c.length-1;d>=0;d--){let v=c[d],b=this.clip[v.name];v.t+=e*v.rate;let R=ko[v.name];v.once?v.t=Math.min(v.t,b.d):R?v.t>R[1]&&(v.t=R[1]>R[0]?R[0]+(v.t-R[0])%(R[1]-R[0]):R[0]):v.t=(v.t%b.d+b.d)%b.d,d===c.length-1&&(v.w=Math.min(1,v.w+e/Math.max(v.fade,.001)));let g=v.w*v.w*(3-2*v.w);v.k=d?o*g:o,o-=v.k}for(;c.length>1&&c[1].w>=1;)c.shift();c.length>1&&c[c.length-1].w>=1&&c.splice(0,c.length-1);for(let d=0;d<n;d++)s[d].set(0,0,0),r[d].set(0,0,0,0),a[d].set(0,0,0);let l=t.D,u=t.total,p=this.r||(this.r=new Float32Array(10));for(let d of c){if(d.k<1e-4)continue;let v=this.clip[d.name],b=Math.min(d.t*t.fps,v.f-1.001),R=v.o+Math.floor(b),g=b-Math.floor(b);for(let m=0;m<n;m++){for(let x=0;x<10;x++){let w=(m*10+x)*u+R;p[x]=(l[w]+(l[w+1]-l[w])*g)/32767*Jg[x]*d.k}let _=r[m],y=_.x*p[3]+_.y*p[4]+_.z*p[5]+_.w*p[6]<0?-1:1;s[m].x+=p[0],s[m].y+=p[1],s[m].z+=p[2],_.x+=p[3]*y,_.y+=p[4]*y,_.z+=p[5]*y,_.w+=p[6]*y,a[m].x+=p[7],a[m].y+=p[8],a[m].z+=p[9]}}for(let d of r)d.normalize();this.life(e);for(let d=0;d<n;d++){let v=t.parent[d];zo.compose(s[d],r[d],a[d]),v<0?this.g[d].copy(zo):this.g[d].multiplyMatrices(this.g[v],zo);let b=zo.multiplyMatrices(this.g[d],this.inv[d]).elements,R=d*16;for(let g=0;g<3;g++)this.data[R+g*4]=b[g],this.data[R+g*4+1]=b[4+g],this.data[R+g*4+2]=b[8+g],this.data[R+g*4+3]=b[12+g]}this.springs(e),this.tex.needsUpdate=!0}springs(e){let t=Math.max(1,Math.ceil(e/.01)),n=e/t,s=Math.hypot(...this.world.elements.slice(0,3));this.sp.forEach((r,a)=>{let c=Yg.copy(r.at).applyMatrix4(this.g[a]).applyMatrix4(this.world),o=a*16+12;(!r.x||r.x.distanceToSquared(c)>s*s*.16)&&((r.x||(r.x=new z)).copy(c),r.v.set(0,0,0));for(let l=0;l<t;l++)r.v.x+=((c.x-r.x.x)*95-r.v.x*9.5)*n,r.v.y+=((c.y-r.x.y)*95-r.v.y*9.5)*n,r.v.z+=((c.z-r.x.z)*95-r.v.z*9.5)*n,r.x.addScaledVector(r.v,n);this.data[o]=r.x.x-c.x,this.data[o+1]=r.x.y-c.y,this.data[o+2]=r.x.z-c.z})}wander(e,t,n={}){let s=this.gz;if(s.n-=e,n.snap&&(s.x=s.bx=t.x,s.y=t.y,s.vx=s.vy=0),n.stay||n.snap)s.home=1,s.tz=0,s.n=Math.max(s.n,.9);else if(s.n<0){let p=Math.random(),d=s.tx;if(s.home=0,p<(n.home??.36))s.home=1,s.tx=0,s.ty=0,s.tz=Math.random()<.4?Math.random()<.5?-.24:.24:0,s.n=2.2+Math.random()*3.4;else{let v=Math.random()<.72?-Math.sign(d||t.x||Math.random()-.5):Math.sign(d||1);s.tx=v*(.25+.8*Math.random()),s.ty=p<.55?.14+.24*Math.random():p<.78?-.2-.3*Math.random():-.06,s.tz=s.tx*-.1+(Math.random()-.5)*.12,s.n=1.3+Math.random()*2.9}Math.abs(s.tx-d)>.45&&Math.random()<.7&&(this.bl=0),Math.random()<.35&&(this.sniff=.9)}let r=s.home?t.x:s.tx,a=s.home?t.y:s.ty,c=n.quick||34,o=2*Math.sqrt(c)*.92,l=Math.max(1,Math.ceil(e/.012)),u=e/l;for(let p=0;p<l;p++)s.vx+=((r-s.x)*c-s.vx*o)*u,s.x+=s.vx*u,s.vy+=((a-s.y)*c-s.vy*o)*u,s.y+=s.vy*u;s.z+=(s.tz-s.z)*(1-Math.exp(-e*3.4)),s.bx+=(s.x-s.bx)*(1-Math.exp(-e*1.5)),this.sniff=Math.max(0,(this.sniff||0)-e),this.look.x=s.x,this.look.y=s.y+Math.sin(this.t*34)*.012*Math.min(1,this.sniff*4),this.look.z=s.z,this.lean=s.bx}turn(e,t,n,s){this.Q[e].premultiply(Kg.setFromEuler(jg.set(t,n,s,"YXZ")))}life(e){let{T:t,Z:n,id:s,look:r}=this,a=this.sleep,c=1-a,o=this.t,l=Math.sin(o*(1.5+2*c));this.next-=e,this.next<0&&(this.next=2.2+Math.random()*4.5,this.bl=0,Math.random()<.5&&(this.twitch[Math.random()*2|0]=1)),this.bl+=e;let u=Math.exp(-(((this.bl-.09)/.055)**2));this.twitch[0]*=Math.exp(-e*7),this.twitch[1]*=Math.exp(-e*7);let p=s.body,d=s.head;n[p].x*=1+l*(.01+.012*a)+.04*a,n[p].y*=1+l*(.012+.022*a)-.05*a,t[p].y-=.055*a,this.turn(p,.05*a,(this.lean||0)*.2*c,(this.lean||0)*-.035*c+Math.sin(o*.53)*.012*c),t[d].y-=.125*a,t[d].z-=.03*a,this.turn(d,r.y*.55*c+.4*a,r.x*.75*c+.16*a,(r.z||0)*c+.1*a);let v=this.ears*c+.34*a;["ear.L","ear.R"].forEach((R,g)=>{let m=g?-1:1;this.turn(s[R],-v*.75-this.twitch[g]*.35*Math.sin(o*40),r.x*.12*c,m*v*.28-r.x*.06)});let b=Math.max(a,this.shut,u);for(let R of["eye.L","eye.R"])n[s[R]].y*=1-.93*b,n[s[R]].z*=1-.1*b,t[s[R]].y-=.018*b;this.turn(s.tail,-.15*c*Math.sin(o*1.1)*.4,.95*a+.12*Math.sin(o*.8)*c+this.tail,0);for(let R of["foot.F.L","foot.F.R"])t[s[R]].z-=.1*a,t[s[R]].y+=.03*a}skin(e,t){let n=this.id[e];return t.applyMatrix4(this.inv[n]).applyMatrix4(this.g[n]).applyMatrix4(this.world)}joint(e,t){return t.setFromMatrixPosition(this.g[this.id[e]]).applyMatrix4(this.world)}},yl=`uniform mat4 projectionMatrix, viewMatrix, uWorld, uShM; uniform sampler2D uBones; uniform float uShadow, uMirror, uMirX;
#ifndef HAIR
in vec3 aPos; in vec4 aNrm, aX, aJ, aW;
#else
in vec4 aJ, aW;
#endif
void bend(vec3 p, vec3 n, vec3 c, out vec3 P, out vec3 N, out vec3 C) { vec4 q = vec4(p, 1.0); P = N = C = vec3(0.0); for (int i = 0; i < 4; i++) { float w = aW[i]; if (w <= 0.0) continue; int j = int(aJ[i] + 0.5); vec4 a = texelFetch(uBones, ivec2(0, j), 0), b = texelFetch(uBones, ivec2(1, j), 0), d = texelFetch(uBones, ivec2(2, j), 0); P += w * vec3(dot(a, q), dot(b, q), dot(d, q)); N += w * vec3(dot(a.xyz, n), dot(b.xyz, n), dot(d.xyz, n)); C += w * vec3(dot(a.xyz, c), dot(b.xyz, c), dot(d.xyz, c)); } P = (uWorld * vec4(P, 1.0)).xyz; N = normalize(mat3(uWorld) * N); C = normalize(mat3(uWorld) * C); }
uniform float uGnd; float ground(vec3 P) { float sc = length(uWorld[1].xyz); return mix(1.0, mix(0.30, 1.0, smoothstep(-0.02, 0.40, dot(P - uWorld[3].xyz, uWorld[1].xyz) / (sc * sc))), uGnd); }
vec4 put(vec3 P) { vec3 e = P; if (uMirror > -900.0) e.y = 2.0 * uMirror - e.y; if (uMirX > -900.0) e.x = 2.0 * uMirX - e.x; return uShadow > 0.5 ? uShM * vec4(P, 1.0) : projectionMatrix * viewMatrix * vec4(e, 1.0); }
`,$g=(i,e)=>`${et}${yl} uniform float uLayers, uCut, uEar; uniform vec3 uWind; out vec3 vP, vN, vB, vT; out vec4 vK; out float vG; flat out float vH;
void main() { vec3 p = aPos * ${i.toFixed(3)}, P, N, C; vec3 cb = vec3(0.0, -0.40, -1.0); if (aX.x > 0.5) cb = vec3(0.0, 1.0, 0.0); bend(p, aNrm.xyz, cb, P, N, C); float h = uLayers < 1.5 ? 0.55 : float(gl_InstanceID) / (uLayers - 1.0), l = aX.y / 255.0 * ${e.toFixed(3)} * length(uWorld[0].xyz) * uCut * (aX.x > 0.5 ? 0.22 : 1.0); vec3 t = C - N * dot(C, N), w = uWind - N * dot(uWind, N); vec3 b = t * 0.62 + w + vec3(0, -0.10, 0); float sw = sin(uT * 1.7 + dot(P, vec3(0.9, 0.5, 0.7))) * 0.05; b += t.yzx * sw; float hh = h * h; vec3 d = N * h * (1.0 - 0.18 * hh) + b * hh * 0.62; vT = normalize(N + b * h * 1.24); if (aX.x > 0.5) P -= N * uEar * length(uWorld[0].xyz); vP = P + d * l; vG = ground(vP); vN = N; vB = p; vK = vec4(aX.x, aX.z / 255.0, aX.w / 255.0, l); vH = h; gl_Position = put(vP); }`,Eu=`${et}${Rn} uniform vec3 uFill; uniform highp sampler3D uStrand; uniform sampler3D uNoise; uniform float uShadow, uSide, uMirror, uMirX, uDen, uWet; in vec3 vP, vN, vB, vT; in vec4 vK; in float vG; flat in float vH; layout(location = 0) out vec4 o;
void main() { if (uSide * (vP.z - uGate.z) < 0.0 && uSide != 0.0) discard; if ((uMirror > -900.0 && vP.y < uMirror) || (uMirX > -900.0 && vP.x > uMirX)) discard; float h = vH; vec2 n1 = texture(uNoise, vB * 2.3).rg - 0.5, n2 = texture(uNoise, vB * 5.1 + 0.37).rg - 0.5; vec3 q = vB + (vec3(n1.x, n1.y, n1.x - n1.y) * 0.050 + vec3(n2.y, n2.x, n2.y + n2.x) * 0.026) * h * h; q *= uDen; vec2 s = texture(uStrand, q).rg; vec3 qx = dFdx(q), qy = dFdy(q); float lod = sat(log2(max(length(qx), length(qy)) * 64.0) * 0.30);
  float len = mix(mix(0.66, 1.0, s.g), 0.85, lod), k = h / len, a = 1.0; if (h > 0.001) { float t = mix(0.16, 0.90, k * k * (0.55 + 0.45 * k)), w = mix(0.20, 0.55, lod); a = smoothstep(t - w * 0.35, t + w * 0.65, s.r) * smoothstep(1.06, 0.90, k); } if (uShadow > 0.5) { if (a < 0.4) discard; o = vec4(1.0); return; } if (a < 0.06) discard;
  vec3 V = normalize(uCam - vP), N = normalize(vN), T = normalize(vT), L = uSunD; float veil = vK.y, wh = vK.z, id = mix(s.g, 0.5, lod); bool ear = vK.x > 0.5; float g = mix(sat(k), h, 0.3);
  vec3 c = mix(vec3(0.090, 0.098, 0.118), vec3(0.305, 0.332, 0.385), smoothstep(0.12, 0.74, g)); c *= 1.0 - 0.30 * sat(veil * smoothstep(0.62, 0.96, g) * (0.65 + 0.7 * id)); c = mix(c, vec3(0.80, 0.79, 0.77) * (0.45 + 0.55 * smoothstep(0.0, 0.5, g)), wh); c *= 0.86 + 0.28 * id; c *= 1.0 + 0.35 * n1.x; if (ear) c = mix(vec3(0.27, 0.27, 0.30), vec3(0.34, 0.35, 0.39), h);
  float ao = ear ? 0.9 : mix(0.20, 1.0, pow(h, 0.85)); float nl = dot(normalize(N + (T - N) * 0.7), L), nv = max(dot(N, V), 0.0), sh = shadowAt(vP, N, 0.006), wr = sat((nl + 0.38) / 1.38); wr *= wr; vec3 H = normalize(L + V); float th = dot(T, H), sp = pow(max(1.0 - th * th, 0.0), 26.0) * sat(nl + 0.3); float rim = pow(1.0 - nv, 2.6), bk = pow(sat(dot(-V, L) * 0.5 + 0.5), 3.0);
  vec3 col = uSunC * (c * wr * 0.92 * mix(0.25, 1.0, sh) + (c * 0.10 + 0.012) * sp * sh) * ao; col += uSunC * mix(c, vec3(0.75, 0.72, 0.70), 0.45) * rim * bk * h * (ear ? 0.2 : 0.95) * mix(0.55, 1.0, sh); col += c * (envc(N) * 1.25 + envc(normalize(N + vec3(0, 0.6, 0))) * 0.35) * ao; col += (c * 0.35 + 0.03) * envc(-V) * rim * h; if (ear) col += uSunC * vec3(0.75, 0.26, 0.17) * sat(-nl) * 0.28;
  vec3 e = uFireP - vP; float d2 = dot(e, e); vec3 l = e / sqrt(d2); col += c * EMBER * uFire * (sat(dot(N, l) * 0.6 + 0.4) * ao + 0.5 * h * rim) * 11.0 / (d2 + 1.6); col += c * uFill * (0.30 + 0.70 * nv) * ao; col = haze(col * vG, vP); if (!(col.r + col.g + col.b < 900.0)) col = vec3(0.0); o = vec4(col, a); }`,Zg=i=>`${et}${yl} out vec3 vP, vN, vB; out vec4 vK; void main() { vec3 p = aPos * ${i.toFixed(3)}, C; bend(p, aNrm.xyz, vec3(0, 0, 1), vP, vN, C); vB = p; vK = vec4(aX.x, aX.z / 255.0, 0, 0); gl_Position = put(vP); if (uShadow > 0.5 && aX.x > 4.5) gl_Position = vec4(2, 2, 2, 1); }`,Qg=`${et}${Rn} uniform vec3 uFill; uniform sampler3D uNoise; uniform float uShadow, uSide, uMirror, uMirX; in vec3 vP, vN, vB; in vec4 vK; layout(location = 0) out vec4 o;
void main() { if (uSide * (vP.z - uGate.z) < 0.0 && uSide != 0.0) discard; if ((uMirror > -900.0 && vP.y < uMirror) || (uMirX > -900.0 && vP.x > uMirX)) discard; if (uShadow > 0.5) { o = vec4(1.0); return; } vec3 V = normalize(uCam - vP), N = normalize(vN), L = uSunD; float r = vK.x, nl = dot(N, L), nv = max(dot(N, V), 0.0), sh = shadowAt(vP, N, 0.004); vec3 c; vec3 e = uFireP - vP; float d2 = dot(e, e); vec3 l = e / sqrt(d2), F = EMBER * uFire * 11.0 / (d2 + 1.6);
  if (r < 2.5) { float n = texture(uNoise, vB * 5.0).g, u = vK.y; vec3 a = mix(vec3(0.52, 0.350, 0.325), vec3(0.62, 0.520, 0.500), u) * (0.92 + 0.16 * n); a *= mix(0.50, 1.0, smoothstep(0.0, 0.40, u)); c = a * (uSunC * sat(nl * 0.7 + 0.3) * mix(0.3, 1.0, sh) * 0.62 + envc(N) * 1.2 + F * sat(dot(N, l) * 0.6 + 0.4)); c += uSunC * vec3(0.85, 0.27, 0.17) * sat(-nl + 0.1) * 0.42 * (0.35 + 0.65 * u); c += uSunC * pow(1.0 - nv, 3.0) * 0.10 * pow(sat(dot(-V, L) * 0.5 + 0.5), 3.0); }
  else if (r < 3.5) { vec3 a = vec3(0.30, 0.155, 0.150); vec3 H = normalize(L + V); c = a * (uSunC * sat(nl * 0.8 + 0.2) * 0.6 + envc(N) * 1.2 + F) + (uSunC * sat(nl) * 0.25 + uUp) * pow(max(dot(N, H), 0.0), 30.0) * 0.35; }
  else if (r < 4.5) { vec3 R = reflect(-V, N), H = normalize(L + V); float f = 0.045 + 0.95 * pow(1.0 - nv, 5.0); c = vec3(0.010, 0.006, 0.005) * (envc(N) + uSunC * sat(nl)) + envc(R) * f * 1.6; c += uSunC * pow(max(dot(N, H), 0.0), 420.0) * 2.2 * mix(0.3, 1.0, sh); vec3 k = normalize(V + vec3(0.0, 1.15, 0.0) + cross(V, vec3(0, 1, 0)) * 0.55); c += (uUp * 1.2 + uSunC * 0.10 + envc(vec3(0, 1, 0)) * 0.8 + 0.05) * smoothstep(0.9915, 0.9945, dot(N, normalize(k + V * 0.6))) * 2.4; c += F * 0.05 * pow(max(dot(R, l), 0.0), 20.0) * 8.0; }
  else { float t = vK.y; vec3 a = mix(vec3(0.05), vec3(0.62, 0.60, 0.58), smoothstep(0.0, 0.4, t)); c = a * (uSunC * (0.32 + 0.55 * pow(sat(dot(-V, L) * 0.5 + 0.5), 4.0)) * mix(0.4, 1.0, sh) + envc(N) * 1.1 + F * 0.5); }
  if (r < 3.5 || r > 4.5) c += uFill * (r < 2.5 ? vec3(0.42, 0.26, 0.24) : r < 3.5 ? vec3(0.3, 0.15, 0.14) : vec3(0.3)) * (0.3 + 0.7 * nv) * 0.6; c = haze(c, vP); if (!(c.r + c.g + c.b < 900.0)) c = vec3(0.0); o = vec4(c, 1.0); }`;function ev(i,e=64){let t=new Qs(e,e,e,{depthBuffer:!1,format:bn,type:Gt,minFilter:$t,magFilter:ft,generateMipmaps:!0});t.texture.wrapS=t.texture.wrapT=t.texture.wrapR=Ft;let n={z:{value:0}},s=new nt({glslVersion:st,vertexShader:Xt,depthTest:!1,depthWrite:!1,uniforms:n,fragmentShader:"precision highp float; in vec2 vUv; uniform float z; out vec4 o; vec3 h(vec3 p) { p = mod(p, 16.0); p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); } void main() { vec3 p = vec3(vUv, z) * 16.0, i = floor(p), f = p - i; float d = 9.0, k = 0.0; for (int a = 0; a < 27; a++) { vec3 g = vec3(a % 3, (a / 3) % 3, a / 9) - 1.0, c = h(i + g); float e = length(g + 0.15 + c * 0.7 - f); if (e < d) { d = e; k = fract(c.x * 7.3 + c.y * 3.1); } } o = vec4(clamp(1.0 - d * 1.08, 0.0, 1.0), k, 0.0, 1.0); }"}),r=new Nt;r.setAttribute("position",new Ze(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let a=new pn,c=new Je(r,s),o=new mn;c.frustumCulled=!1,a.add(c),t.texture.generateMipmaps=!1;for(let l=0;l<e;l++)l===e-1&&(t.texture.generateMipmaps=!0),n.z.value=(l+.5)/e,i.setRenderTarget(t,l),i.render(a,o);return i.setRenderTarget(null),r.dispose(),s.dispose(),t.texture}var tv=(i,e,t)=>`#define HAIR
${et}vec2 gSeed;
${Rn.replace("gl_FragCoord.xy","gSeed")}${yl.replace(", uShM;",";")} uniform vec3 uWind, uFill; uniform float uThick, uSide, uLock; in vec3 aV, iR, iM, iT, iN; in vec4 iC; out vec4 vC; out float vZ, vE;
void main() { float t = aV.y, id = float(gl_InstanceID) * 7.0 + aV.x; vec4 k = vec4(h22(vec2(id * 0.137, 1.7)), h22(vec2(id * 0.219, 9.1))); vec3 r = iR * ${i.toFixed(3)}, T = iT * ${e.s2.toFixed(3)}, m = iM * ${e.s1.toFixed(3)}, n = normalize(iN), a = normalize(cross(n, abs(n.y) < 0.9 ? vec3(0, 1, 0) : vec3(1, 0, 0))), b = cross(n, a); float len = length(T), ph = k.x * 6.283, rad = sqrt(k.y) * uLock * (aV.x > 0.5 ? 1.0 : 0.25), free = iC.w;
  vec3 off = (a * cos(ph) + b * sin(ph)) * rad, q = T * mix(0.70, 1.16, k.z) + (a * (k.w - 0.5) + b * (fract(k.w * 7.3) - 0.5)) * len * 0.34 + n * len * 0.10 * k.w; vec3 wv = (a * sin(t * 5.0 + ph) + b * cos(t * 4.2 + ph * 1.7)) * len * 0.045; vec3 p = r + off * (1.0 - 0.45 * t) + q * t + m * 4.0 * t * (1.0 - t) + wv * t, d = q + m * 4.0 * (1.0 - 2.0 * t) + wv;
  vec3 P, N, D; bend(p, n, d, P, N, D); float sc = length(uWorld[0].xyz), L = len * sc; vec3 lag = vec3(0.0); for (int i = 0; i < 4; i++) if (aW[i] > 0.0) lag += aW[i] * texelFetch(uBones, ivec2(3, int(aJ[i] + 0.5)), 0).xyz; float gust = 0.55 + 0.45 * sin(uT * 0.9 + r.x * 2.0) * sin(uT * 0.37 + 1.3), rip = 0.5 + 0.5 * sin(uT * 3.1 + dot(r, vec3(9.0, 6.0, 7.0))); vec3 w = uWind * L * 1.1 + normalize(vec3(0.9, -0.1, 0.4)) * L * 0.16 * gust * (0.35 + 0.65 * rip) + lag * 0.9; float wl = length(w), cap = 0.55 * L; w *= cap / max(wl, cap); w -= N * min(dot(w, N), 0.0) * 0.7; P += w * t * t * free; D = normalize(D * L + w * 2.0 * t * free);
  vec3 e = P; if (uMirror > -900.0) e.y = 2.0 * uMirror - e.y; if (uMirX > -900.0) e.x = 2.0 * uMirX - e.x; vec3 V = normalize(uCam - P); vec4 c = projectionMatrix * viewMatrix * vec4(e, 1.0); float px = c.w * 2.0 / (projectionMatrix[1][1] * uRes.y), hw = uThick * sc * 0.5 * (1.0 - 0.88 * t * t) * mix(0.75, 1.25, k.w), mn = 0.55 * px, cov = clamp(hw / mn, 0.0, 1.0); hw = max(hw, mn); vec3 sd = normalize(cross(D, V)); P += sd * aV.z * hw; gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.0); vZ = P.z; vE = aV.z;
  gSeed = k.xy * 97.0; vec3 Lt = uSunD, base = iC.rgb * iC.rgb; float white = smoothstep(0.45, 0.80, base.g); base *= mix(0.78, 0.86, white); vec3 co = base * mix(mix(0.30, 0.62, white), 1.0, smoothstep(0.02, 0.62, t)); co *= mix(1.0, mix(0.62, 1.05, fract(k.z * 5.3)), (1.0 - white) * smoothstep(0.72, 1.0, t)); co *= 0.80 + 0.40 * k.y;
  vec3 Nn = normalize(N + D * 0.55); float nl = dot(Nn, Lt), nv = max(dot(normalize(N), V), 0.0), sh = shadowAt(P + N * 0.02 * sc, N, 0.006), wr = sat((nl + 0.42) / 1.42); wr *= wr; float ao = mix(0.30, 1.0, pow(t, 0.75)) * mix(0.84, 1.0, sat(N.y * 0.6 + 0.75)); vec3 H = normalize(Lt + V); float th = dot(normalize(D + N * (k.x - 0.5) * 0.35), H), sn = sqrt(max(1.0 - th * th, 0.0)), sp = pow(sn, 70.0) * 0.6 + pow(sn, 16.0) * 0.22; sp *= sat(nl * 1.6 + 0.35); float rim = pow(1.0 - nv, 2.4), bk = pow(sat(dot(-V, Lt) * 0.5 + 0.5), 3.0);
  vec3 col = uSunC * co * wr * 0.86 * mix(0.25, 1.0, sh) * ao + uSunC * (co * 0.16 + 0.010) * sp * sh * t; col += uSunC * mix(co, vec3(0.78, 0.76, 0.74), 0.40) * (0.35 * rim + 0.30 * t) * bk * t * mix(0.45, 1.0, sh); col += co * (envc(normalize(Nn)) * 1.15 + envc(normalize(N + vec3(0, 0.6, 0))) * 0.30) * ao; col += (co * 0.30 + 0.02) * envc(-V) * rim * t;
  vec3 f = uFireP - P; float d2 = dot(f, f); vec3 l = f / sqrt(d2); col += co * EMBER * uFire * (sat(dot(N, l) * 0.6 + 0.4) * ao + 0.4 * t * rim) * 11.0 / (d2 + 1.6); col += co * uFill * (0.30 + 0.70 * nv) * ao; col = haze(col * ground(P), P); if (!(col.r + col.g + col.b < 900.0)) col = vec3(0.0); vC = vec4(col, cov * mix(1.0, 0.55, t * t)); }`,nv="precision highp float; uniform float uSide, uSoft; uniform vec3 uGate; in vec4 vC; in float vZ, vE; layout(location = 0) out vec4 o; void main() { if (uSide * (vZ - uGate.z) < 0.0 && uSide != 0.0) discard; if (uSoft < 0.5 && vC.a < 0.4) discard; o = vC; }";function iv(i,e,t,n,s){let r=i.hair,a=r.n,c=i.at(r.at),o=i.mesh("fur0").attributes,l=new Kt,u=C=>{let A=new Uint8Array(a),P=0;for(let I=0;I<a;I++)A[I]=P=P+c[C*a+I]&255;return A},p=Array.from({length:15},(C,A)=>u(A)),d=C=>C>127?C-256:C,v=new Uint32Array(a).map((C,A)=>A),b=7;for(let C=a-1;C>0;C--){b=b*16807%2147483647;let A=b%(C+1),P=v[C];v[C]=v[A],v[A]=P}let R=new Float32Array(t*3),g=new Int8Array(t*4),m=new Int8Array(t*4),_=new Uint8Array(t*4),y=new Int8Array(t*4),x=new Uint8Array(t*4),w=new Uint8Array(t*4);for(let C=0;C<t;C++){let A=v[C],P=p[0][A]|p[1][A]<<8;for(let I=0;I<3;I++)R[C*3+I]=o.aPos.array[P*3+I]/32767+d(p[2+I][A])/127*r.s1/i.range,g[C*4+I]=d(p[5+I][A]),m[C*4+I]=d(p[8+I][A]),_[C*4+I]=p[11+I][A],y[C*4+I]=o.aNrm.array[P*4+I];_[C*4+3]=p[14][A];for(let I=0;I<4;I++)x[C*4+I]=o.aJ.array[P*4+I],w[C*4+I]=o.aW.array[P*4+I]}let M=(C,A,P,I)=>l.setAttribute(C,new Ht(A,P,I));M("iR",R,3),M("iT",g,4,!0),M("iM",m,4,!0),M("iC",_,4,!0),M("iN",y,4,!0),M("aJ",x,4),M("aW",w,4,!0);let f=[],S=[];for(let C=0;C<n;C++)for(let A=0;A<=s;A++){let P=f.length/3;f.push(C,A/s,-1,C,A/s,1),A&&S.push(P-2,P-1,P,P-1,P+1,P)}return l.setAttribute("aV",new Ze(new Float32Array(f),3)),l.setIndex(S),l.instanceCount=t,l}function Au(i,e,t,n,s={}){let r={...t,uBones:{value:e.tex},uWorld:{value:e.world},uStrand:{value:ev(n)},uWind:{value:new z},uDen:{value:s.den||7.6},uFill:{value:new z(.1,.1,.11)},uGnd:{value:s.ground??1},uEar:{value:s.lod?.016:0}},a=new Lt,c=s.lod||0,o=s.layers||44,l=s.few||9,u=o>40?16:o>22?13:10,[p,d,v,b]=o>40?[1,3,4,.0056]:o>22?[.8,2,4,.007]:[.74,1,3,.0098],R=(P,I,D,B={})=>new nt({glslVersion:st,vertexShader:P,fragmentShader:I,uniforms:D,...B}),g=(P,I,D)=>{let B=new Je(P,I);return B.frustumCulled=!1,B.renderOrder=D,B},m={transparent:!0,depthWrite:!0,blending:Fn,blendSrc:fr,blendDst:fi},_=i.mesh("fur"+c),y=i.mesh("fur1"),x=i.mesh("skin");_.instanceCount=u,y.instanceCount=l,x.instanceCount=1;let w=$g(i.range,i.long),M=g(_,R(w,Eu,{...r,uLayers:{value:u},uCut:{value:.62}},m),6.5),f=g(y,R(w,Eu,{...r,uLayers:{value:l},uCut:{value:1.05}},{...m,side:Mt}),6.5),S={...r,uThick:{value:b},uLock:{value:.0105},uSoft:{value:1}},C=g(iv(i,r,Math.round(i.hair.n*p),d,v),R(tv(i.range,i.hair,v),nv,S,{side:Mt,alphaToCoverage:!0}),5.5),A=g(x,R(Zg(i.range),Qg,r,{side:Mt}),6);return a.add(M,f,A,C),C.onBeforeRender=P=>{let I=P.getRenderTarget();S.uSoft.value=I&&I.samples>0?1:0},f.visible=!1,a.thin=P=>{M.visible=C.visible=!P,f.visible=P},a.hu=S,a.own=r,a.fur=M,a}var Ru=(i=0,e=0,t=0)=>new z(i,e,t),Tr=(i,e)=>i+Math.random()*(e-i),Ml=[[0,-.55,0,1.3],[1.3,-.42,.3,.88],[-1.28,-.38,.15,.92],[.4,-.4,1.22,.86],[-.55,-.44,-1.15,.86],[2.05,-.6,-.25,.56],[-2.05,-.56,.45,.6],[1,-.48,-1.05,.74],[-1,-.34,1.12,.66],[1.25,-.24,1.05,.52]],sv=`uniform vec4 uPuff; uniform vec3 uTrail; uniform float uHeart;
float field(vec3 p) { float f = -1.0; ${Ml.map(([i,e,t,n])=>`{ vec3 q = (p - vec3(${i.toFixed(2)}, ${e.toFixed(2)}, ${t.toFixed(2)})) * vec3(1.0, 1.28, 1.0); f = max(f, 1.0 - length(q) * ${(1/n).toFixed(4)}); }`).join(" ")} return f; }
`,rv=i=>`${et}${An}${sv} uniform sampler2D uDep; uniform sampler3D uNoise; uniform float uSide, uThick;
float dens(vec3 p, bool fine) { vec3 w = p; float tail = max(p.z - 0.6, 0.0); w.xy -= uTrail.xy * tail * tail * 0.10; w.z -= uTrail.z * tail * 0.45; float f = field(w); if (f < -0.42) return 0.0; f = max(f, 1.0 - length((p - vec3(0.0, -0.36, 0.0)) * vec3(0.80, 1.25, 0.80)) * 0.9); vec3 q = p * 0.15 + vec3(uT * 0.006, -uT * 0.010, -uT * (0.010 + 0.05 * uTrail.z)); vec2 a = texture(uNoise, q).rg; float n = a.x * 0.62 + a.y * 0.16; if (fine) { n += texture(uNoise, q * 3.1 + 0.4).g * 0.22 + (texture(uNoise, q * 8.3).g - 0.5) * 0.13; } else n += 0.11; return sat((f * 1.25 + (n - 0.50) * 1.7 + 0.02) * 4.2) * smoothstep(-0.42, -0.12, f) * smoothstep(1.0, 0.72, length(p * vec3(0.285, 0.50, 0.285))); }
void main() { vec3 rd = ray(), ro = uCam; float z = texture(uDep, vUv).r; vec4 e = uIVP * vec4(vUv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0); float far = z >= 1.0 ? 5000.0 : length(e.xyz / e.w - ro), S = uPuff.w; if (uSide != 0.0) { float g = (uGate.z - ro.z) / rd.z; if (g > 0.0) { if (uSide > 0.0) far = min(far, g); } }
  vec3 o1 = (ro - uPuff.xyz) / S, k = vec3(0.285, 0.50, 0.285), a = o1 * k, d = rd * k; float A = dot(d, d), H = dot(a, d), C = dot(a, a) - 1.0, D = H * H - A * C; o = vec4(0, 0, 0, 1); if (D <= 0.0) return; D = sqrt(D); float t0 = max((-H - D) / A, 0.0), t1 = min((-H + D) / A, far / S); if (t1 <= t0) return; float dt = max((t1 - t0) / ${i.toFixed(1)}, 0.05), t = t0 + dt * ign(gl_FragCoord.xy + fract(uT) * 61.0), T = 1.0; vec3 c = vec3(0.0); float mu = dot(rd, uSunD), g2 = 0.55, ph = mix((1.0 - g2 * g2) / pow(1.0 + g2 * g2 - 2.0 * g2 * mu, 1.5) * 0.26, 0.55, 0.42); vec3 L = normalize(uSunD + vec3(0, 0.12, 0));
  for (int i = 0; i < ${i}; i++) { if (t > t1 || T < 0.02) break; vec3 p = o1 + rd * t; float m = dens(p, true); if (uSide < 0.0 && ro.z + rd.z * t * S > uGate.z) m = 0.0; if (m > 0.003) { float l = dens(p + L * 0.32, true) * 0.8 + dens(p + L * 0.85, false) * 1.4 + max(field(p + L * 1.5) + 0.15, 0.0) * 2.4; float be = exp(-l * 1.5) + 0.20 * exp(-l * 0.35); float hh = sat(p.y * 0.42 + 0.62); vec3 s = uSunC * be * ph * 0.40 * (1.0 - 0.45 * exp(-m * 5.0)) + mix(uDn, uUp, hh) * (0.85 + 0.75 * hh); vec3 q = p - vec3(0.0, -0.55, 0.15); float dd = dot(q, q); s += mix(EMBER, vec3(1.0, 0.62, 0.30), exp(-dd * 2.0)) * uHeart * (0.55 / (dd + 0.16)) * exp(-sqrt(dd) * 0.95); float al = 1.0 - exp(-m * dt * uThick); c += T * al * s; T *= 1.0 - al; } t += dt; }
  c = haze(c / max(1.0 - T, 1e-3), uPuff.xyz) * (1.0 - T); o = vec4(any(isnan(c)) ? vec3(0.0) : c, T); }`;function Cu(i,e,t,n,s){let r={...i,uDep:t,uPuff:{value:new ht(0,0,0,1.5)},uTrail:{value:Ru()},uHeart:{value:.3},uThick:{value:5}},a=new nt({glslVersion:st,vertexShader:Xt,fragmentShader:rv(n),uniforms:r,depthTest:!1,depthWrite:!1}),c=new Lt,o=new Kt,l=new cr(1,4);o.setAttribute("position",l.attributes.position),o.setAttribute("iB",new Ht(new Float32Array(Ml.flat()),4)),o.instanceCount=Ml.length;let u=new Je(o,new nt({glslVersion:st,uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`${et} uniform mat4 projectionMatrix, viewMatrix; uniform vec4 uPuff; uniform float uMirror, uMirX; in vec3 position; in vec4 iB; out vec3 vP, vN; void main() { vP = (iB.xyz + position * iB.w * vec3(0.92, 0.74, 0.92)) * uPuff.w + uPuff.xyz; vN = position; vec3 e = vP; if (uMirror > -900.0) e.y = 2.0 * uMirror - e.y; if (uMirX > -900.0) e.x = 2.0 * uMirX - e.x; gl_Position = projectionMatrix * viewMatrix * vec4(e, 1.0); }`,fragmentShader:`${et} uniform vec4 uPuff; uniform float uHeart, uMirror, uMirX; in vec3 vP, vN; layout(location = 0) out vec4 o; void main() { if ((uMirror > -900.0 && vP.y < uMirror) || (uMirX > -900.0 && vP.x > uMirX)) discard; vec3 N = normalize(vN), q = (vP - uPuff.xyz) / uPuff.w; vec3 c = uSunC * (0.10 + 0.30 * sat(dot(N, uSunD) * 0.6 + 0.4)) + mix(uDn, uUp, N.y * 0.5 + 0.5) * 1.1 + EMBER * uHeart * 0.45 / (dot(q, q) + 0.5); vec3 V = normalize(uCam - vP); o = vec4(haze(c, vP), smoothstep(0.05, 0.85, abs(dot(N, V))) * 0.55); }`}));u.frustumCulled=!1,u.visible=!1,c.add(u);let p=new Float32Array(s*4),d=new Kt;d.setAttribute("position",new Ze(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),d.setIndex([0,1,2,0,2,3]);let v=new Ht(p,4);v.setUsage(Wn),d.setAttribute("iP",v),d.instanceCount=0;let b=new Float32Array(s),R=new Float32Array(s*2),g=0,m=0,_=new Je(d,new nt({glslVersion:st,uniforms:r,transparent:!0,depthWrite:!1,blending:Fn,blendSrc:Un,blendDst:fi,vertexShader:`${et} uniform mat4 projectionMatrix, viewMatrix; uniform float uMirror, uMirX, uSide; in vec3 position; in vec4 iP; out vec2 vQ; out vec3 vP; void main() { vec3 p = iP.xyz; p.y += position.y * iP.w * 0.5; vP = p; if (uMirror > -900.0) p.y = 2.0 * uMirror - p.y; if (uMirX > -900.0) p.x = 2.0 * uMirX - p.x; vec4 c = viewMatrix * vec4(p, 1.0); c.x += position.x * max(0.011, -c.z * 0.0011); vQ = position.xy; gl_Position = uSide != 0.0 && (iP.z - uGate.z) * uSide < 0.0 ? vec4(2, 2, 2, 1) : projectionMatrix * c; }`,fragmentShader:`${et} uniform vec4 uPuff; uniform float uHeart; in vec2 vQ; in vec3 vP; layout(location = 0) out vec4 o; void main() { float a = (1.0 - vQ.x * vQ.x) * smoothstep(1.0, 0.2, abs(vQ.y)); vec3 V = normalize(vP - uCam), q = vP - uPuff.xyz; vec3 c = uUp * 1.5 + uDn * 0.5 + uSunC * (0.06 + 0.55 * pow(max(dot(V, uSunD), 0.0), 6.0)) + EMBER * uHeart * (0.10 + 9.0 / (dot(q, q) + 3.0)); o = vec4(c * a * 0.75, a * 0.22); }`}));_.frustumCulled=!1,_.renderOrder=9,c.add(_);let y=Ru(),x=[];return{root:c,own:r,mat:a,twin:u,rain:_,get count(){return g},pos:r.uPuff.value,step(w,M,f,S){x.length=0,m+=M*w*s*1.5;let C=r.uPuff.value;for(;m>=1;){if(m-=1,g>=s)continue;let A=Math.random()*6.283,P=Math.sqrt(Math.random())*1.7*C.w;p.set([C.x+Math.cos(A)*P*1.15,C.y-.75*C.w+Tr(-.3,.2),C.z+Math.sin(A)*P*.8,Tr(.35,.7)],g*4),b[g]=Tr(-1.2,-.2),R[g*2]=Tr(-.12,.12),R[g*2+1]=Tr(-.12,.12),g++}for(let A=0;A<g;){let P=A*4;if(b[A]-=w*7.5,p[P]+=R[A*2]*w,p[P+1]+=b[A]*w,p[P+2]+=(R[A*2+1]+S)*w,p[P+1]<f||p[P+1]<C.y-34){p[P+1]<f&&x.length<24&&x.push([p[P],p[P+2]]),g--;let I=g*4;for(let D=0;D<4;D++)p[P+D]=p[I+D];b[A]=b[g],R[A*2]=R[g*2],R[A*2+1]=R[g*2+1]}else A++}return d.instanceCount=g,_.visible=g>0,v.needsUpdate=g>0,x},clear(){g=0,d.instanceCount=0},p:y}}var Go=class{constructor(e,t){let n=this.S={n:t,i:0,P:new Float32Array(t*3),V:new Float32Array(t*3),D:new Float32Array(t*4),life:new Float32Array(t).fill(-1)},s=new Kt;s.setAttribute("position",new Ze(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),s.setIndex([0,1,2,0,2,3]),n.at=[["iP",n.P,3],["iV",n.V,3],["iD",n.D,4]].map(([r,a,c])=>{let o=new Ht(a,c);return o.setUsage(Wn),s.setAttribute(r,o),o}),s.instanceCount=t,this.so=new Je(s,new nt({glslVersion:st,uniforms:e,transparent:!0,depthWrite:!1,blending:Fn,blendSrc:Un,blendDst:Un,vertexShader:`${et}
uniform mat4 projectionMatrix, viewMatrix; uniform float uMirror, uMirX, uSide; in vec3 position, iP, iV; in vec4 iD; out vec2 vQ; out vec4 vC; void main() { vec3 p = iP; vec3 v = iV; if (uMirror > -900.0) { p.y = 2.0 * uMirror - p.y; v.y = -v.y; } if (uMirX > -900.0) { p.x = 2.0 * uMirX - p.x; v.x = -v.x; } vec4 c = viewMatrix * vec4(p, 1.0); vec2 d = (mat3(viewMatrix) * v).xy; float l = length(d); d = l > 1e-3 ? d / l : vec2(0, 1); float w = clamp(iD.y, -c.z * 0.0011, -c.z * 0.0034); float k = iD.y / w; vQ = position.xy; vC = vec4(iD.x, iD.z, k * k, iD.w); c.xy += (d * position.y * (1.0 + min(l * 0.03 / w, 7.0)) + vec2(d.y, -d.x) * position.x) * w; gl_Position = iD.x <= 0.0 || (uSide != 0.0 && (iP.z - uGate.z) * uSide < 0.0) ? vec4(2, 2, 2, 1) : projectionMatrix * c; }`,fragmentShader:`${et}
in vec2 vQ; in vec4 vC; layout(location = 0) out vec4 o; void main() { float r = dot(vQ, vQ); if (r > 1.0) discard; float a = vC.x; vec3 c = mix(vec3(1.0, 0.16, 0.02), vec3(1.0, 0.62, 0.25), a); o = vec4(c * (1.0 - r) * vC.z * a * 9.0 * (0.6 + 0.4 * sin(uT * 3.0 + vC.y * 60.0)) * vC.w, 0.0); }`})),this.so.frustumCulled=!1,this.so.renderOrder=9}spark(e,t,n,s,r=1){let a=this.S,c=a.i;a.i=(c+1)%a.n,a.P.set([e.x,e.y,e.z],c*3),a.V.set([t.x,t.y,t.z],c*3),a.life[c]=n,a.D.set([1,s,Math.random(),r],c*4),a.L=a.L||new Float32Array(a.n),a.L[c]=n}clear(){this.S.life.fill(-1),this.S.D.fill(0),this.S.at.forEach(e=>{e.needsUpdate=!0})}update(e,t,n){let s=this.S,r=s.L;if(r){for(let a=0;a<s.n;a++){if(s.life[a]<=0){s.D[a*4]=0;continue}s.life[a]-=e;let c=a*3,o=Math.exp(-e*1.1);s.V[c]=s.V[c]*o+t.x*e*.8+Math.sin(n*3+a)*e*1.6,s.V[c+1]=s.V[c+1]*o+e*(.7+Math.cos(n*2.3+a*1.7)*1.5),s.V[c+2]=s.V[c+2]*o+Math.sin(n*2.7+a*2.1)*e*1.6,s.P[c]+=s.V[c]*e,s.P[c+1]+=s.V[c+1]*e,s.P[c+2]+=(s.V[c+2]+t.z*.55)*e,s.D[a*4]=Math.max(0,Math.min(1,s.life[a]/r[a]*1.4))}s.at.forEach(a=>{a.needsUpdate=!0})}}};var Pu=(i,e,t,n=14)=>{let s=[];for(let[r,a,c]of[[i/2-t,e/2-t,0],[-i/2+t,e/2-t,1],[-i/2+t,-e/2+t,2],[i/2-t,-e/2+t,3]])for(let o=0;o<=n;o++){let l=(c+o/n)*Math.PI/2;s.push([r+Math.cos(l)*t,a+Math.sin(l)*t])}return s};function av(i,e,t,n,s){let r=[],a=[],c=[],o=[],l=(_,y,x,w,M)=>{let f=Pu(i-_*2,e-_*2,Math.max(n-_,.01)),S=r.length/3,C=f.length;return f.forEach(([A,P],I)=>{let D=(Math.floor(I/15)+I%15/14)*Math.PI/2;r.push(A,P,y),a.push(Math.cos(D)*x,Math.sin(D)*x,w),c.push(M)}),[S,C]},u=([_,y],[x])=>{for(let w=0;w<y;w++){let M=(w+1)%y;o.push(_+w,_+M,x+w,x+w,_+M,x+M)}},p=t*.22,d=[l(p,-t/2,.5,-.86,0),l(p*.3,-t/2+p*.3,.8,-.6,0),l(0,-t/2+p,1,0,0),l(0,t/2-p,1,0,0),l(p*.3,t/2-p*.3,.8,.6,0),l(p,t/2,.45,.9,0)];for(let _=0;_<d.length-1;_++)u(d[_],d[_+1]);u(l(p,t/2,0,1,1),l(s,t/2,0,1,1)),u(l(s,t/2,-.7,.7,2),l(s+.02*i,t/2-t*.1,-.7,.7,2)),u(l(s,t/2-t*.1,-1,0,1),l(s,-t/2,-1,0,1)),u(l(s,-t/2,0,-1,1),l(p,-t/2,0,-1,1));for(let[_,y]of[[e*.2,e*.1],[e*.05,e*.055]]){let x=r.length/3,w=i/2+t*.1,M=t*.16;for(let[f,S,C]of[[0,-1,-1],[0,1,-1],[0,1,1],[0,-1,1]])r.push(w,_+S*y/2,C*M),a.push(1,S*.3,C*.3),c.push(0),r.push(i/2-.01,_+S*y/2*1.02,C*M*1.1),a.push(.4,S,C),c.push(0);o.push(x,x+2,x+4,x,x+4,x+6);for(let f=0;f<4;f++){let S=x+f*2,C=x+(f+1)%4*2;o.push(S,S+1,C,C,S+1,C+1)}}let v=new Nt;v.setAttribute("position",new Ze(new Float32Array(r),3)),v.setAttribute("normal",new Ze(new Float32Array(a),3)),v.setAttribute("kind",new Ze(new Float32Array(c),1)),v.setIndex(o);let b=Pu(i-s*2,e-s*2,Math.max(n-s,.01)),R=[0,0,0],g=[];b.forEach(([_,y])=>R.push(_,y,0));for(let _=0;_<b.length;_++)g.push(0,_+1,(_+1)%b.length+1);let m=new Nt;return m.setAttribute("position",new Ze(new Float32Array(R),3)),m.setIndex(g),{g:v,s:m}}var Iu="uniform mat4 projectionMatrix, viewMatrix, modelMatrix; in vec3 position, normal; in float kind; out vec3 vP, vN, vL; out float vK; void main() { vL = position; vP = (modelMatrix * vec4(position, 1.0)).xyz; vN = mat3(modelMatrix) * normal; vK = kind; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",ov=`${et} in vec3 vP, vN, vL; in float vK; uniform vec3 uTint; uniform float uGlow; layout(location = 0) out vec4 o;
void main() { vec3 N = normalize(vN), V = normalize(uCam - vP); if (dot(N, V) < 0.0) N = -N; float gl = step(0.5, vK) * step(vK, 1.5), r = mix(0.30, 0.05, gl); vec3 alb = mix(vec3(0.075, 0.078, 0.085), vec3(0.004), gl), F0 = mix(vec3(0.42, 0.43, 0.46), vec3(0.045), gl); float nv = max(dot(N, V), 0.02), fr = pow(1.0 - nv, 5.0); vec3 R = reflect(-V, N), H = normalize(V + uSunD); float a = r * r, nh = max(dot(N, H), 0.0), D = a * a / (PI * pow(nh * nh * (a * a - 1.0) + 1.0, 2.0)), nl = max(dot(N, uSunD), 0.0);
  float br = 0.93 + 0.07 * vn(vec2(vL.y * 40.0, vL.x + vL.z * 9.0)); vec3 c = alb * (envc(N) + uSunC * nl * 0.4) + envc(R) * (F0 + (1.0 - F0) * fr) * mix(br, 1.0, gl) * 1.35 + uSunC * nl * min(D, 20.0) * F0 * 0.22; c += uTint * uGlow * (vK > 1.5 ? 1.6 : 0.10 * (1.0 - gl) + 0.02); c += fireLight(vP, N, F0 * 0.6); o = vec4(haze(c, vP), 1.0); }`,cv=`${et} in vec3 vP, vN, vL; uniform sampler2D uApp, uNext; uniform vec2 uSz; uniform vec3 uTint; uniform float uOpen, uLit, uHas; layout(location = 0) out vec4 o;
void main() { vec2 p = vL.xy / uSz + 0.5; vec3 V = normalize(uCam - vP), N = normalize(vN); float asp = uSz.x / uSz.y; vec2 q = (p - 0.5) * vec2(asp, 1.0) / max(asp, 1.0); float rd = length(q);
  float n = fbm(p * vec2(asp, 1.0) * 5.0 + vec2(0.0, -uT * 0.35)), e = uOpen * 1.32 - rd - (n - 0.5) * 0.42 - 0.12; float in1 = smoothstep(0.0, 0.05, e), rim = exp(-abs(e - 0.012) * 38.0) * step(0.002, uOpen) * step(uOpen, 0.995); vec2 bend = normalize(q + 1e-4) * exp(-max(e, 0.0) * 16.0) * 0.045 * step(uOpen, 0.995);
  vec2 rip = bend * 0.5; vec3 app = lin(texture(uApp, vec2(p.x, 1.0 - p.y) + rip).rgb) * uLit; float fr = 0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.0), 5.0); app += envc(reflect(-V, N)) * fr * 0.55; app = haze(app, vP);
  vec3 nx = uHas > 0.5 ? texture(uNext, gl_FragCoord.xy / uRes + bend).rgb : vec3(0.0); vec3 c = mix(app, nx, in1) + uTint * rim * 5.0; o = vec4(c, 1.0); }`;function Lu(i,e){let t=Math.min(e.w,e.h)*.11,n=Math.min(e.w,e.h)*.04,{g:s,s:r}=av(e.w,e.h,t,Math.min(e.w,e.h)*.145,n),a=new z(...e.tint),c=new Lt,o={...i,uTint:{value:a},uGlow:{value:1}},l={...i,uApp:{value:e.app},uNext:{value:null},uSz:{value:new We(e.w-n*2,e.h-n*2)},uTint:{value:a},uOpen:{value:0},uLit:{value:1.5},uHas:{value:0}},u=new Je(s,new nt({glslVersion:st,vertexShader:Iu,fragmentShader:ov,uniforms:o,side:Mt})),p=new Je(r,new nt({glslVersion:st,vertexShader:Iu.replace("in vec3 position, normal; in float kind;","in vec3 position; const vec3 normal = vec3(0, 0, 1); const float kind = 1.0;"),fragmentShader:cv,uniforms:l,side:Mt}));return u.frustumCulled=p.frustumCulled=!1,c.add(u,p),c.visible=!1,{root:c,body:u,glass:p,bu:o,su:l,w:e.w,h:e.h,z:t/2}}var Is=(i,e,t={})=>new nt({glslVersion:st,vertexShader:Xt,fragmentShader:e,uniforms:i,depthTest:!1,depthWrite:!1,...t}),Ls=`in vec2 vUv; layout(location = 0) out vec4 o;
`,Du=i=>Is(i,`precision highp float; precision highp sampler2D; ${Ls} uniform sampler2D uDep; uniform vec2 uNF; void main() { float z = texelFetch(uDep, ivec2(gl_FragCoord.xy), 0).r * 2.0 - 1.0; o = vec4(2.0 * uNF.x * uNF.y / (uNF.y + uNF.x - z * (uNF.y - uNF.x)), 0.0, 0.0, 1.0); }`),Nu=i=>Is(i,`precision highp float; precision highp sampler2D; ${Ls} uniform sampler2D uMain, uVol, uDepL, uCl; uniform vec2 uVolS; uniform float uHasV, uHasC;
vec3 ok(vec3 c) { return any(isnan(c)) || any(isinf(c)) ? vec3(0.0) : clamp(c, 0.0, 200.0); }
vec4 up(sampler2D t, float d) { vec2 p = vUv * uVolS - 0.5, b = floor(p); vec4 s = vec4(0.0); float w = 0.0; vec2 f = p - b; for (int j = -1; j <= 2; j++) for (int i = -1; i <= 2; i++) { vec2 q = (b + vec2(i, j) + 0.5) / uVolS; float e = texture(uDepL, q).r; vec2 k = vec2(i, j) - f; float g = exp(-dot(k, k) * 0.75) / (0.0004 + abs(min(e, 3000.0) - min(d, 3000.0)) / min(d, 3000.0)); s += texture(t, q) * g; w += g; } return s / w; }
void main() {
  vec3 m = ok(texelFetch(uMain, ivec2(gl_FragCoord.xy), 0).rgb); float d = uHasV + uHasC > 0.5 ? texelFetch(uDepL, ivec2(gl_FragCoord.xy), 0).r : 1.0; vec4 s; if (uHasV > 0.5) { s = up(uVol, d); m = m * s.a + s.rgb; } if (uHasC > 0.5) { s = up(uCl, d); m = m * s.a + s.rgb; } o = vec4(ok(m), 1.0); }`),Fu=i=>Is(i,`precision highp float; ${Ls} uniform sampler2D uSrc; void main() { o = vec4(texture(uSrc, vUv).rgb, 1.0); }`),Uu=i=>Is(i,`precision highp float; ${Ls} uniform sampler2D uSrc; uniform vec2 uPx; uniform float uFirst;
vec3 t(float x, float y) { vec3 c = min(texture(uSrc, vUv + vec2(x, y) * uPx).rgb, vec3(60.0)); return uFirst > 0.5 ? c / (1.0 + max(c.r, max(c.g, c.b)) * 0.10) : c; }
void main() { vec3 a = t(-2., 2.) + t(2., 2.) + t(-2., -2.) + t(2., -2.), b = t(0., 2.) + t(-2., 0.) + t(2., 0.) + t(0., -2.), c = t(-1., 1.) + t(1., 1.) + t(-1., -1.) + t(1., -1.); o = vec4(a * 0.03125 + b * 0.0625 + c * 0.125 + t(0., 0.) * 0.125, 1.0); }`),Ou=i=>Is(i,`precision highp float; ${Ls} uniform sampler2D uSrc; uniform vec2 uPx; uniform float uAmt; vec3 t(float x, float y) { return texture(uSrc, vUv + vec2(x, y) * uPx).rgb; }
void main() { vec3 c = t(0., 0.) * 4.0 + (t(-1., 0.) + t(1., 0.) + t(0., 1.) + t(0., -1.)) * 2.0 + t(-1., -1.) + t(1., -1.) + t(-1., 1.) + t(1., 1.); o = vec4(c / 16.0 * uAmt, 1.0); }`,{transparent:!0,blending:Fn,blendSrc:Un,blendDst:Un}),Bu=i=>Is(i,`${et}${Ls} uniform sampler2D uSrc, uBloom; uniform float uFadeIn, uAsp, uExpo, uBloomK, uRush, uLow, uWipe, uFx; uniform vec2 uCap, uRushC; uniform vec3 uGrade;
vec3 hill(vec3 c) { c = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777) * c; vec3 a = c * (c + 0.0245786) - 0.000090537, b = c * (0.983729 * c + 0.4329510) + 0.238081; return clamp(mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602) * (a / b), 0.0, 1.0); }
vec3 enc(vec3 x) { return mix(x * 12.92, 1.055 * pow(max(x, 1e-5), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, x)); }
float L(vec2 q) { return dot(texture(uSrc, q).rgb, vec3(0.3, 0.6, 0.1)); }
vec3 aa(vec2 uv) { vec2 px = 1.0 / uRes; vec3 m = texture(uSrc, uv).rgb; if (uFx < 0.5) return m; float n = L(uv + vec2(0, px.y)), s = L(uv - vec2(0, px.y)), e = L(uv + vec2(px.x, 0)), w = L(uv - vec2(px.x, 0)), c = dot(m, vec3(0.3, 0.6, 0.1)); float hi = max(max(n, s), max(e, max(w, c))), lo = min(min(n, s), min(e, min(w, c))); if (hi - lo < max(0.03, hi * 0.14)) return m; vec2 d = vec2(n - s, w - e); d = vec2(-(n - s), e - w) * 1.0; d = vec2(s - n, e - w); d = normalize(vec2(d.x, d.y) + 1e-6) * px; return 0.25 * (texture(uSrc, uv + d * 0.6).rgb + texture(uSrc, uv - d * 0.6).rgb + texture(uSrc, uv + d * 1.4).rgb + texture(uSrc, uv - d * 1.4).rgb) * 0.7 + m * 0.3; }
void main() {
  vec2 uv = vUv, c = uv - 0.5; float ca = 0.0008 + dot(c, c) * 0.0032; vec3 s;
  if (uRush > 0.01) { vec2 r = uv - uRushC; vec3 w = vec3(0.0); s = vec3(0.0); for (int i = 0; i < 11; i++) { float k = (float(i) + ign(gl_FragCoord.xy)) / 11.0; vec3 g = vec3(1.2 - k, 1.0 - abs(k - 0.5), 0.2 + k); s += texture(uSrc, uv - r * k * 0.16 * uRush).rgb * g; w += g; } s /= w; }
  else { s = aa(uv); s.r = mix(s.r, texture(uSrc, uv + c * ca).r, 0.8); s.b = mix(s.b, texture(uSrc, uv - c * ca).b, 0.8); }
  vec3 b = texture(uBloom, uv).rgb; s = mix(s, b, uBloomK) + b * uBloomK * 0.5;
  if (uWipe > 0.001) { vec2 q = vec2(c.x * uAsp, c.y) * 1.3; float a = fbm(q * 1.5 + vec2(uT * 0.10, -uT * 0.16) + fbm(q * 2.3 - uT * 0.12) * 1.1), k = uWipe * 2.0 - 0.95 * (1.0 - a) - 0.30 * length(q); float in_ = smoothstep(0.0, 0.55, k); vec3 w = mix(vec3(0.46, 0.33, 0.27), vec3(1.05, 0.80, 0.60), sat(a * 1.5 - 0.25)) * 0.95; s = mix(s, w, in_); }
  s *= uGrade; s *= 1.0 - 0.36 * smoothstep(0.30, 1.05, length(c * vec2(min(uAsp, 2.1) / 1.6, 1.0)) * 1.5);
  s *= 1.0 - uLow * smoothstep(0.46, 0.02, vUv.y); { float ye = smoothstep(0.50, 0.04, abs(vUv.y - 0.5)); s *= 1.0 - ye * (uCap.x * smoothstep(0.54, 0.16, vUv.x) + uCap.y * smoothstep(0.46, 0.84, vUv.x)); }
  s = enc(hill(s * uExpo)); s = mix(vec3(dot(s, vec3(0.2126, 0.7152, 0.0722))), s, 1.07); float g = h21(gl_FragCoord.xy + fract(uT * 7.13) * 311.0) + h21(gl_FragCoord.yx + fract(uT * 5.71) * 177.0) - 1.0; s += g * 0.018 * (1.0 - 0.6 * s); s *= uFadeIn; o = vec4(s, 1.0);
}`);var Sl=2400,ku=Sl/20.48,zu=-222,wl=`uniform float uDay;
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
`,Hu=`uniform highp sampler2D uH; uniform sampler2D uHN; const float TILE = ${Sl}.0, KM = ${ku.toFixed(4)}, BASE = ${zu}.0; uniform vec2 uOff;
vec2 tuv(vec2 p) { return (p - vec2(0.0, uFlow) + uOff) / TILE; } vec2 dec(vec2 e) { e = e * 2.0 - 1.0; return sign(e) * e * e * 3.0; }
uniform float uPath; float hgt(vec2 p) { vec2 a = textureLod(uH, tuv(p), 0.0).rg; float h = (a.x + a.y) * KM + BASE, k = smoothstep(uPath, uPath + 120.0, uFlow - p.y) * smoothstep(230.0, 80.0, abs(p.x)); return mix(h, min(h, -62.0 + (h + 222.0) * 0.10), k); }
`,hv=`${et}${Hu} uniform mat4 projectionMatrix, viewMatrix; in vec3 position; in vec4 iC; out vec3 vP; void main() { vec2 s = vec2(iC.x); vec2 c = vec2(uCam.x + uOff.x, uCam.z - uFlow + uOff.y), o = floor(c / (s * 2.0)) * s * 2.0 - c + uCam.xz; vec2 p = position.xz * iC.x + o; vP = vec3(p.x, hgt(p) - position.y * iC.x * 3.0, p.y); float nr = length(p - vec2(0.0, uFlow)); vP.y -= 9.0 * smoothstep(34.0, 20.0, nr); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,uv=`${et}${Hu}${wl} in vec3 vP; layout(location = 0) out vec4 o; uniform sampler3D uNoise;
void main() {
  float t = length(vP - uCam); vec2 uv = tuv(vP.xz); vec4 m = texture(uHN, uv); vec2 g = dec(m.xy); float hk = (vP.y - BASE) / KM; vec3 q = vec3(vP.xz - vec2(0, uFlow) + uOff, vP.y).xzy;
  vec3 w = abs(normalize(vec3(-g.x, 1.0, -g.y))); vec3 d1 = texture(uNoise, q * 0.045).rgr * 0.55 + texture(uNoise, q * 0.19).grg * 0.45 * smoothstep(300.0, 60.0, t) + 0.22 * smoothstep(300.0, 60.0, t) * 0.0; float n1 = d1.x; vec2 fg = vec2(texture(uNoise, q * 0.045 + vec3(0.02, 0, 0)).r - texture(uNoise, q * 0.045 - vec3(0.02, 0, 0)).r, texture(uNoise, q * 0.045 + vec3(0, 0, 0.02)).r - texture(uNoise, q * 0.045 - vec3(0, 0, 0.02)).r);
  if (t < 260.0) fg += 0.9 * smoothstep(260.0, 60.0, t) * vec2(texture(uNoise, q * 0.21 + vec3(0.02, 0, 0)).r - texture(uNoise, q * 0.21 - vec3(0.02, 0, 0)).r, texture(uNoise, q * 0.21 + vec3(0, 0, 0.02)).r - texture(uNoise, q * 0.21 - vec3(0, 0, 0.02)).r);
  vec3 N = normalize(vec3(-g.x - fg.x * 2.2, 1.0, -g.y - fg.y * 2.2)); float strat = texture(uNoise, vec3(q.xz * 0.006, vP.y * 0.030).xzy).g;
  vec3 rock = mix(vec3(0.052, 0.050, 0.054), vec3(0.165, 0.142, 0.125), sat(strat * 1.5 - 0.35)) * (0.55 + 0.9 * n1); float sn = smoothstep(1.35, 1.75, hk + 0.5 * (n1 - 0.5)) * smoothstep(0.50, 0.70, N.y + 0.25 * (n1 - 0.5)); vec3 alb = mix(rock, vec3(0.74, 0.79, 0.87), sn);
  float lo = (m.w * 2.0 - 1.0) * 0.8, sh = smoothstep(0.03, -0.05, lo * mix(1.0, 0.75, uDay)); float nl = max(dot(N, normalize(uSunD + vec3(0, 0.12, 0))), 0.0); vec3 amb = mix(uDn, uUp, N.y * 0.5 + 0.5) * mix(0.35, 1.0, m.z) * 1.35 + uSunC * vec3(0.030, 0.026, 0.028) * uDay * (1.0 - 0.5 * N.y); vec3 c = alb * (uSunC * nl * sh * 0.62 + amb * 1.5); vec3 V = normalize(uCam - vP); c += alb * uSunC * sn * pow(max(dot(-V, uSunD), 0.0), 3.0) * 0.12 * sh;
  c += fireLight(vP, N, alb); vec3 v = -V; float f = 1.0 - exp(-t * 0.00052 - max(-vP.y - 10.0, 0.0) * 0.012); c = mix(c, skyP(normalize(vec3(v.x, 0.035, v.z)), 0.0) * mix(0.75, 0.92, uDay), f); o = vec4(c, 1.0);
}`,dv=`${et}${wl}${An} void main() { o = vec4(skyP(ray(), 1.0), 1.0); }`,Gu=i=>`${et}${wl}${An} uniform sampler2D uDep; uniform sampler3D uNoise; uniform highp sampler2D uH; uniform vec2 uOff; uniform float uSea;
const float LO = -92.0, HI = -20.0;
float dens(vec3 p, int o) { float y = (p.y - LO) / (HI - LO); if (y < 0.0 || y > 1.0) return 0.0; vec3 q = vec3(p.x, p.y, p.z - uFlow); q.x += uT * 1.2; float big = texture(uNoise, vec3(q.xz * (1.0 / 1200.0), 0.35)).r * 0.65 + texture(uNoise, vec3(q.xz * (1.0 / 480.0), 0.75)).r * 0.35; float top = 0.10 + 1.22 * big; float prof = smoothstep(0.0, 0.10, y) * smoothstep(top + 0.20, top - 0.20, y); vec2 a = texture(uNoise, q * vec3(1.0 / 150.0, 1.0 / 110.0, 1.0 / 150.0)).rg; float b = a.x * 0.55 + a.y * 0.10; b += texture(uNoise, q * (1.0 / 48.0)).g * 0.25; if (o > 1) b += (texture(uNoise, q * (1.0 / 15.0) + vec3(0, uT * 0.008, 0)).g - 0.5) * 0.17; return sat((b - 0.43 - 0.46 * (1.0 - prof) + 0.17 * (1.0 - y)) * 6.5) * step(0.001, prof); }
void main() {
  vec3 rd = ray(), ro = uCam; float z = texture(uDep, vUv).r; vec4 e = uIVP * vec4(vUv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0); float far = z >= 1.0 ? 5000.0 : length(e.xyz / e.w - ro); float a = 0.0, b = far; float t0 = (LO - ro.y) / rd.y, t1 = (HI - ro.y) / rd.y; if (abs(rd.y) < 1e-4) { t0 = -1e6; t1 = 1e6; if (ro.y > HI || ro.y < LO) t1 = -1.0; } a = max(min(t0, t1), 0.0); b = min(max(t0, t1), min(far, 3800.0)); float T = 1.0; vec3 c = vec3(0.0);
  if (b > a) { float mu = dot(rd, uSunD), g = 0.68, ph = mix((1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * mu, 1.5) * 0.16, 0.42, 0.35); float t = a + (a * 0.010 + 0.9) * ign(gl_FragCoord.xy); vec3 L = normalize(uSunD + vec3(0, 0.16, 0));
    for (int i = 0; i < ${i}; i++) { if (t > b || T < 0.015) break; float dt = max(0.9, t * 0.0105); vec3 p = ro + rd * t; float d = dens(p, t < 420.0 ? 2 : 1); if (d > 0.004) { float l = dens(p + L * 7.0, 1) + dens(p + L * 19.0, 1) * 1.6 + dens(p + L * 44.0, 1) * 2.2; float be = exp(-l * 1.25) + 0.20 * exp(-l * 0.30); float hh = sat((p.y - LO) / (HI - LO)); vec3 s = uSunC * be * ph * 0.80 * (1.0 - 0.6 * exp(-d * 6.0)) + uUp * (0.10 + 1.05 * hh * hh) + uDn * 0.10; vec3 fl = uFireP + uFireD * 4.0 - p; s += EMBER * uFire * 30.0 / (dot(fl, fl) + 30.0); float f = 1.0 - exp(-t * 0.00060); s = mix(s, skyP(normalize(vec3(rd.x, 0.035, rd.z)), 0.0) * mix(0.75, 0.92, uDay), f); float al = 1.0 - exp(-d * dt * 0.17); c += T * al * s; T *= 1.0 - al; } t += dt; }
    if (b >= 3700.0 && rd.y < 0.0) { vec3 s = skyP(normalize(vec3(rd.x, 0.02, rd.z)), 0.0) * 0.9; c += T * s; T = 0.0; } }
  o = vec4(c, T * uSea + (1.0 - uSea)); o.rgb *= uSea;
}`;async function Vu(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d",{willReadFrequently:!0});t.drawImage(i,0,0);let n=t.getImageData(0,0,512,512).data,s=new Float32Array(512*512),r=new Uint16Array(512*512*2),a=ur.toHalfFloat;for(let o=0;o<s.length;o++){let l=s[o]=(n[o*4]+n[o*4+1]*256)/65535*4,u=Math.floor(l*64)/64;r[o*2]=a(u),r[o*2+1]=a(l-u)}let c=new Dn(r,512,512,bn,Zt);return c.wrapS=c.wrapT=Ft,c.minFilter=c.magFilter=ft,c.needsUpdate=!0,{t:c,H:s}}function Wu(i,e,t,n){let s={...i,uH:{value:e.t},uHN:{value:t},uOff:{value:new We(0,0)},uDay:{value:0},uPath:{value:48}},r=new Lt,a=new Nt;a.setAttribute("position",new Ze(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let c=new Je(a,new nt({glslVersion:st,vertexShader:Xt,fragmentShader:dv,uniforms:s,depthWrite:!1,depthFunc:an}));c.frustumCulled=!1,c.renderOrder=5,r.add(c);let o=n?144:96,l=o/2,u=m=>{let _=[],y=[],x=(w,M)=>M*(o+3)+w;for(let w=-1;w<=o+1;w++)for(let M=-1;M<=o+1;M++){let f=M<0||w<0||M>o||w>o;_.push(Math.min(o,Math.max(0,M))-l,f?1:0,Math.min(o,Math.max(0,w))-l)}for(let w=0;w<o+2;w++)for(let M=0;M<o+2;M++){if(m&&M>o/4+1&&M<o*3/4-1&&w>o/4+1&&w<o*3/4-1)continue;let f=x(M,w),S=x(M+1,w),C=x(M,w+1),A=x(M+1,w+1);y.push(f,C,S,S,C,A)}return[_,y]},p=new nt({glslVersion:st,vertexShader:hv,fragmentShader:uv,uniforms:s,side:Mt}),d=6,v=n?2.4:3.6;for(let m=0;m<d;m++){let[_,y]=u(m>0),x=new Nt;x.setAttribute("position",new Ze(new Float32Array(_),3)),x.setAttribute("iC",new Ze(new Float32Array(_.length/3*4).fill(v*2**m),4)),x.setIndex(y);let w=new Je(x,p);w.frustumCulled=!1,w.renderOrder=-2+m*.01,r.add(w)}let b=(m,_,y)=>{let x=Sl,w=(m+s.uOff.value.x)/x*512-.5,M=(_-y+s.uOff.value.y)/x*512-.5,f=Math.floor(w),S=Math.floor(M),C=w-f,A=M-S,P=(I,D)=>e.H[(D%512+512)%512*512+(I%512+512)%512];return((P(f,S)*(1-C)+P(f+1,S)*C)*(1-A)+(P(f,S+1)*(1-C)+P(f+1,S+1)*C)*A)*ku+zu},R=(m,_,y)=>{let x=Math.min(1,Math.max(0,(y-m)/(_-m)));return x*x*(3-2*x)};return{root:r,own:s,at:(m,_,y)=>{let x=b(m,_,y),w=R(s.uPath.value,s.uPath.value+120,y-_)*(1-R(80,230,Math.abs(m)));return x+(Math.min(x,-62+(x+222)*.1)-x)*w},sun:new z(-.6186,.1048,-.7782).normalize()}}var fv=(i=0,e=0,t=0)=>new z(i,e,t);function pv({renderer:i,fsq:e},t){let n=new Ut(t,t,{depthBuffer:!1,generateMipmaps:!0,minFilter:$t,magFilter:ft,wrapS:Ft,wrapT:Ft,anisotropy:8}),s=new nt({glslVersion:st,depthTest:!1,depthWrite:!1,vertexShader:"in vec3 position; out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; in vec2 vUv; out vec4 o;
vec2 h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
float vn(vec2 p, float k) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0); return mix(mix(h2(mod(i, k)).x, h2(mod(i + vec2(1, 0), k)).x, f.x), mix(h2(mod(i + vec2(0, 1), k)).x, h2(mod(i + vec2(1, 1), k)).x, f.x), f.y); }
float cr(vec2 p, float k) { vec2 i = floor(p), f = p - i; float a = 9.0, b = 9.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y), r = g + h2(mod(i + g, k) + 11.0) - f; float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return sqrt(b) - sqrt(a); }
float H(vec2 u) { vec2 w = vec2(vn(u * 6.0, 6.0), vn(u * 6.0 + 3.0, 6.0)) - 0.5; vec2 q = u + w * 0.10 + (vec2(vn(u * 21.0, 21.0), vn(u * 21.0 + 5.0, 21.0)) - 0.5) * 0.022; float r = 0.0, a = 0.5, k = 4.0, p = 1.0; for (int i = 0; i < 7; i++) { float n = 1.0 - abs(vn(q * k + float(i) * 7.0, k) * 2.0 - 1.0); n *= n; r += n * a * mix(1.0, p, 0.6); p = n; a *= 0.52; k *= 2.0; } float c = smoothstep(0.10, 0.0, cr(q * 5.0, 5.0)) * 0.55 + smoothstep(0.12, 0.0, cr(q * 13.0, 13.0)) * 0.22 * smoothstep(0.35, 0.7, w.x + 0.5); return clamp(r * 0.95 - c * 0.42 + 0.10, 0.0, 1.0); }
void main() { float e = 1.0 / ${t}.0, h = H(vUv), x = H(vUv + vec2(e, 0)) - H(vUv - vec2(e, 0)), y = H(vUv + vec2(0, e)) - H(vUv - vec2(0, e)); float av = 0.0; for (int i = 0; i < 12; i++) { float t = float(i) * 2.399, r = 0.006 + 0.0025 * float(i); av += H(vUv + vec2(cos(t), sin(t)) * r); } av /= 12.0; o = vec4(clamp(vec2(-x, -y) * ${(t/26).toFixed(1)} * 0.5 + 0.5, 0.0, 1.0), h, clamp(0.62 + (h - av) * 2.6, 0.0, 1.0)); }`}),r=new pn,a=new Je(e,s);a.frustumCulled=!1,r.add(a);let c=i.getRenderTarget();return i.setRenderTarget(n),i.render(r,new mn),i.setRenderTarget(c),s.dispose(),n.texture}function qu(i){let{U:e,peaks:t,tier:n}=i,s=new Lt,r=t.at(0,0,0)+.9,a=7,c=()=>{a=a+1831565813|0;let y=Math.imul(a^a>>>15,1|a);return y=y+Math.imul(y^y>>>7,61|y)^y,((y^y>>>14)>>>0)/4294967296},o=(y,x)=>{let w=Math.sin(y*127.1+x*311.7)*43758.5453;return w-Math.floor(w)},l=(y,x)=>{let w=Math.floor(y),M=Math.floor(x),f=y-w,S=x-M,C=f*f*(3-2*f),A=S*S*(3-2*S);return(o(w,M)*(1-C)+o(w+1,M)*C)*(1-A)+(o(w,M+1)*(1-C)+o(w+1,M+1)*C)*A},u=(y,x)=>{let w=0,M=.5,f=1;for(let S=0;S<6;S++){let C=1-Math.abs(l(y,x)*2-1);C*=C,w+=C*M*f,f=Math.min(1,C*1.6);let A=y*1.62-x*1.17;x=y*1.17+x*1.62,y=A+3.7,M*=.5}return w},p=(y,x)=>{let w=Math.hypot(y,x),M=Math.min(1,Math.max(0,(w-4)/15)),f=M*M*(3-2*M),S=l(y*.33+7,x*.33)*6+w*.35,C=(Math.floor(S)+Math.min(1,Math.max(0,(S-Math.floor(S)-.35)/.18)))*.42-(l(y*.33+7,x*.33)*6+w*.35)*.42,A=Math.exp(-((w-5.2)**2)/3.2)*(.5+1.2*l(Math.atan2(x,y)*2.2+9,1));return(r+C*Math.min(1,Math.max(0,(w-1.8)/2))*1.15+A*.9+(u(y*.21+4,x*.21)-.45)*(.35+2.6*f)+(u(y*.7,x*.7+8)-.4)*(.16+.6*f)*1.3)*(1-f)+(t.at(y,x,0)-.4+(u(y*.21+4,x*.21)-.5)*2.4*(1-f))*f},d=n?300:180,v=n?170:100,b=[],R=[];for(let y=0;y<=v;y++)for(let x=0;x<=d;x++){let w=.05+34*Math.pow(y/v,1.9),M=x/d*Math.PI*2,f=Math.cos(M)*w,S=Math.sin(M)*w;if(b.push(f,p(f,S)-Math.max(0,w-26)*.6,S),y<v&&x<d){let C=y*(d+1)+x;R.push(C,C+1,C+d+1,C+d+1,C+1,C+d+2)}}let g=new Nt;g.setAttribute("position",new Ze(new Float32Array(b),3)),g.setIndex(R),g.computeVertexNormals();let m={...t.own,uRock:{value:pv(i,n?1024:512)},uCrack:{value:0},uBurst:{value:0},uEgg:{value:fv(0,r+1.45,0)},uGlow:{value:1}},_=new Je(g,new nt({glslVersion:st,uniforms:m,side:Mt,vertexShader:"uniform mat4 projectionMatrix, viewMatrix, modelMatrix; in vec3 position, normal; out vec3 vP, vN, vL; void main() { vL = position; vP = (modelMatrix * vec4(position, 1.0)).xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",fragmentShader:`${et}${Rn} in vec3 vP, vN, vL; uniform sampler3D uNoise; uniform vec3 uEgg; uniform float uGlow, uDay; layout(location = 0) out vec4 o;
uniform sampler2D uRock;
void main() { vec3 N0 = normalize(vN), V = normalize(uCam - vP), q = vL; float ds = length(uCam - vP); vec3 tw = pow(abs(N0), vec3(5.0)); tw /= tw.x + tw.y + tw.z; vec3 ro = vec3(0.0); float ht = 0.0, cv = 0.0; for (int i = 0; i < 2; i++) { float s = i == 0 ? 0.135 : 0.61, k = i == 0 ? 1.0 : 0.75; vec4 a = texture(uRock, q.zy * s + 0.3), b = texture(uRock, q.xz * s), c = texture(uRock, q.xy * s + 0.7); vec2 na = a.xy * 2.0 - 1.0, nb = b.xy * 2.0 - 1.0, nc = c.xy * 2.0 - 1.0; ro += k * (vec3(0.0, na.y, na.x) * tw.x + vec3(nb.x, 0.0, nb.y) * tw.y + vec3(nc.x, nc.y, 0.0) * tw.z); ht += k * (a.z * tw.x + b.z * tw.y + c.z * tw.z); cv += k * (a.w * tw.x + b.w * tw.y + c.w * tw.z); } ht /= 1.75; cv /= 1.75; vec3 N = normalize(N0 + (ro - N0 * dot(ro, N0)) * 1.05); float n1 = texture(uNoise, q * 0.17).g, n2 = texture(uNoise, q * 0.05).r;
  vec3 alb = mix(vec3(0.026, 0.024, 0.026), vec3(0.150, 0.122, 0.104), sat(ht * 1.25 - 0.12 + (n1 - 0.5) * 0.5)); alb = mix(alb, vec3(0.115, 0.070, 0.050), smoothstep(0.52, 0.72, n2) * 0.5) * (0.35 + 0.65 * cv); float r = length(vL.xz), sn = smoothstep(0.52, 0.80, N0.y * 0.75 + N.y * 0.25 + 0.55 * (ht - 0.5) + 0.35 * (n1 - 0.5)) * smoothstep(4.2, 8.5, r + 3.0 * (n1 - 0.5)); alb = mix(alb, vec3(0.62, 0.69, 0.80), sn); N = normalize(mix(N, N0, sn * 0.65)); alb *= mix(0.42, 1.0, smoothstep(1.0, 4.2, r)); float cav = cv;
  vec3 L = normalize(uSunD + vec3(0, 0.08, 0)); float nl = max(dot(N, L), 0.0); vec3 H = normalize(L + V); vec3 c = alb * (uSunC * nl * 0.60 * shadowAt(vP, N, 0.003) + mix(uDn, uUp, N.y * 0.5 + 0.5) * 1.7 * (0.4 + 0.6 * cav)) + uSunC * pow(max(dot(N, H), 0.0), 40.0) * 0.03 * (1.0 - sn);
  vec3 E = uEgg - vL; float d2 = dot(E, E), ld = sqrt(d2); vec3 l = E / ld; float w = sat(dot(N, l) * 0.8 + 0.2); vec3 h = normalize(l + V); c += (alb * w + 0.04 * pow(max(dot(N, h), 0.0), 50.0)) * EMBER * uGlow * 9.0 / (d2 + 0.6) * (0.35 + 0.65 * cav); c += fireLight(vP, N, alb + 0.01); o = vec4(haze(c, vP), 1.0); }`}));return _.frustumCulled=!1,s.add(_),{root:s,y:r-.02,rock:_,show(y){s.visible=y},update(){}}}var Vo=[["\u661F","hoshi","star","Japanese"],["\u5922","yume","dream","Japanese"],["\u6D77","umi","sea","Japanese"],["\u5FC3","kokoro","heart","Japanese"],["\u4F60\u597D","n\u01D0 h\u01CEo","hello","Chinese"],["\u6708\u4EAE","yu\xE8liang","moon","Chinese"],["\u670B\u53CB","p\xE9ngyou","friend","Chinese"],["\u5149","gu\u0101ng","light","Chinese"],["\uC548\uB155","annyeong","hello","Korean"],["\uC0AC\uB791","sarang","love","Korean"],["\uD558\uB298","haneul","sky","Korean"],["\uBC14\uB78C","baram","wind","Korean"],["\u0633\u0644\u0627\u0645","sal\u0101m","peace","Arabic"],["\u0634\u0643\u0631\u0627","shukran","thank you","Arabic"],["\u0646\u0648\u0631","n\u016Br","light","Arabic"],["\u0642\u0645\u0631","qamar","moon","Arabic"],["\u0928\u092E\u0938\u094D\u0924\u0947","namaste","hello","Hindi"],["\u0938\u092A\u0928\u093E","sapn\u0101","dream","Hindi"],["\u0918\u0930","ghar","home","Hindi"],["\u0E2A\u0E27\u0E31\u0E2A\u0E14\u0E35","sawatdi","hello","Thai"],["\u0E14\u0E32\u0E27","dao","star","Thai"],["\u0E02\u0E2D\u0E1A\u0E04\u0E38\u0E13","khop khun","thank you","Thai"],["\u043C\u0435\u0447\u0442\u0430","mechta","dream","Russian"],["\u043F\u0440\u0438\u0432\u0435\u0442","privet","hello","Russian"],["\u043D\u0435\u0431\u043E","nebo","sky","Russian"],["\u043E\u0433\u043E\u043D\u044C","ogon\u2019","fire","Russian"],["\u03B8\u03AC\u03BB\u03B1\u03C3\u03C3\u03B1","th\xE1lassa","sea","Greek"],["\u03C6\u03C9\u03C2","fos","light","Greek"],["\u03C6\u03AF\u03BB\u03BF\u03C2","f\xEDlos","friend","Greek"],["\u05E9\u05DC\u05D5\u05DD","shalom","peace","Hebrew"],["\u05D7\u05DC\u05D5\u05DD","chalom","dream","Hebrew"],["\u05D0\u05D5\u05E8","or","light","Hebrew"],["\u09AD\u09BE\u09B2\u09CB\u09AC\u09BE\u09B8\u09BE","bhalobasha","love","Bengali"],["\u0986\u0995\u09BE\u09B6","akash","sky","Bengali"],["\u0BB5\u0BA3\u0B95\u0BCD\u0B95\u0BAE\u0BCD","vanakkam","hello","Tamil"],["\u0BA8\u0BBF\u0BB2\u0BBE","nil\u0101","moon","Tamil"],["\u10D2\u10D0\u10DB\u10D0\u10E0\u10EF\u10DD\u10D1\u10D0","gamarjoba","hello","Georgian"],["\u10DB\u10D6\u10D4","mze","sun","Georgian"],["\u0C26\u0C40\u0C2A\u0C02","d\u012Bpa\u1E41","lamp","Telugu"],["\u0AAA\u0ACD\u0AB0\u0AC7\u0AAE","prem","love","Gujarati"],["\u0CAC\u0CC6\u0CB3\u0C95\u0CC1","be\u1E37aku","light","Kannada"],["\u0434\u0456\u043C","dim","home","Ukrainian"],["\u062F\u0648\u0633\u062A","d\u016Bst","friend","Persian"],["xin ch\xE0o","sin chow","hello","Vietnamese"],["merhaba","mer-ha-ba","hello","Turkish"],["terima kasih","tuh-ree-ma ka-seh","thank you","Malay"],["lumi\xE8re","loo-myair","light","French"],["estrella","es-tray-ya","star","Spanish"]];var Ds=(i=0,e=0,t=0)=>new z(i,e,t),Ii=-5.4,Ar=240,Rr=212;async function Xu(i){let{U:e,tier:t,pal:n}=i,s=await i.pic(i.base+"words.webp");s.anisotropy=4;let r=new Lt,a={...e,uWords:{value:s},uMirT:{value:null},uWave:{value:2.5},uPick:{value:new ht(-1,-9,0,0)},uWarm:{value:1}},c=new Je(i.fsq,new nt({glslVersion:st,uniforms:a,vertexShader:Xt,fragmentShader:`${et}${An} uniform sampler2D uMirT; uniform float uMirror; uniform vec3 uDrag; uniform sampler3D uNoise;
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
  float t = (uCam.y - (${Ii.toFixed(1)})) / -d.y; vec3 P = uCam + d * t; vec2 w = vec2(P.x, P.z - uFlow); float e = 0.05 + t * 0.004, h0 = wave(w); vec2 g = vec2(wave(w + vec2(e, 0)) - h0, wave(w + vec2(0, e)) - h0) / e; g *= 1.15 / (1.0 + t * 0.012); vec2 dd = P.xz - uDrag.xz; float r = length(dd), dn = clamp(uDrag.y - (${Ii.toFixed(1)}), 0.5, 9.0); g += dd / (r + 0.01) * sin(r * 3.4 - uT * 8.5) * exp(-r * 0.20) * smoothstep(0.0, 1.5, r) * 0.55 / dn;
  vec3 N = normalize(vec3(-g.x, 1.0, -g.y)); float nv = max(dot(N, -d), 0.0), fr = 0.02 + 0.98 * pow(1.0 - nv, 5.0); fr = mix(fr, 1.0, 0.16); vec2 uv = gl_FragCoord.xy / uRes, off = vec2(N.x * 0.22, abs(N.z) * 0.32 + N.z * 0.10) * min(1.0, 9.0 / (4.0 + t * 0.35)); vec3 c = vec3(0.0); float rough = 0.010 + 0.05 * min(1.0, t / 120.0), j = ign(gl_FragCoord.xy) - 0.5, W = 0.0;
  for (int i = 0; i < 6; i++) { float f = (float(i) + 0.5 + j * 0.8) / 6.0 * 2.0 - 1.0, k = 1.0 - 0.6 * abs(f); vec2 s = uv + off + vec2(f * f * f * rough * 0.12, f * rough); s.y = s.y > 0.998 ? 1.996 - s.y : s.y; c += min(textureLod(uMirT, s, 0.0).rgb, 9.0) * k; W += k; } c /= W;
  c = c * fr * 1.10 + vec3(0.0035, 0.0100, 0.0135) * (1.0 - fr); vec3 H = normalize(uSunD - d); float nh = max(dot(N, H), 0.0); c += uSunC * pow(nh, 340.0) * 9.0 * fr + uSunC * pow(nh, 60.0) * 0.22 * fr; float mist = texture(uNoise, vec3(w * 0.010, uT * 0.012)).r * 0.6 + texture(uNoise, vec3(w * 0.031 + 0.4, uT * 0.02)).g * 0.4; float hz = 1.0 - exp(-t * 0.0065); c = mix(c, vec3(0.078, 0.047, 0.037), sat(hz * hz * 0.75 + hz * 0.35 * smoothstep(0.5, 0.8, mist)));
  o = vec4(c, 1.0); gl_FragDepth = depthOf(P); }`}));c.frustumCulled=!1,c.renderOrder=-5,c.material.depthFunc=an,r.add(c);let o=t===2?1100:t===1?620:380,l=t?24:16,u=t?10:7,p=[],d=[];for(let C=0;C<=u;C++)for(let A=0;A<=l;A++)p.push(A/l,C/u,0);for(let C=0;C<u;C++)for(let A=0;A<l;A++){let P=C*(l+1)+A;d.push(P,P+1,P+l+1,P+l+1,P+1,P+l+2)}let v=11,b=()=>{v=v+1831565813|0;let C=Math.imul(v^v>>>15,1|v);return C=C+Math.imul(C^C>>>7,61|C)^C,((C^C>>>14)>>>0)/4294967296},R=new Float32Array(o*4),g=new Float32Array(o*4);for(let C=0;C<o;C++){let A=C<o*.24,P=b()<.5?-1:1,I=A?P*(3.4+8*b()):P*(6+74*Math.pow(b(),1.25)),D=b()<.22,B=D?Ii+.02:A?-3.6+9.5*b():Ii+1.4+36*Math.pow(b(),1.7);R.set([I,B,(C+b())/o*Ar*7%Ar,.6+.42*b()],C*4),g.set([C%Vo.length,b(),D?1:0,C],C*4)}let m=new Kt;m.setAttribute("position",new Ze(new Float32Array(p),3)),m.setIndex(d),m.setAttribute("iA",new Ht(R,4)),m.setAttribute("iC",new Ht(g,4)),m.instanceCount=o;let _=new Je(m,new nt({glslVersion:st,uniforms:a,side:Mt,vertexShader:`${et}
uniform mat4 projectionMatrix, viewMatrix; uniform float uMirror, uWave; uniform vec4 uPick; uniform vec3 uDrag; in vec3 position; in vec4 iA, iC; out vec3 vP, vL, vN; flat out vec4 vC; out vec2 vD;
vec3 shape(vec2 u) { float a = u.x * 6.2831853, c = cos(a), s = sin(a); float n = 4.6; float k = pow(pow(abs(c), n) + pow(abs(s), n), -1.0 / n); float y = u.y, r = mix(0.50, 0.72, smoothstep(0.0, 0.75, y)) * sqrt(max(1.0 - pow(max(y - 0.72, 0.0) / 0.28, 2.6), 0.0)); return vec3(c * k * r, y * 1.9 - 0.85, s * k * r); }
void main() { vec3 p = shape(position.xy), pa = shape(position.xy + vec2(0.004, 0)), pb = shape(vec2(position.x, min(position.y + 0.01, 0.985))), pc = shape(vec2(position.x, min(position.y, 0.975))); vec3 n = normalize(cross(pb - pc, shape(vec2(position.x + 0.004, min(position.y, 0.975))) - pc)); vL = p; float t = uT + iC.y * 60.0; if (iC.z > 0.5) p.y *= 0.62;
  vec3 c = iA.xyz; c.z = mod(iA.z + uFlow, ${Ar.toFixed(1)}) - ${Rr.toFixed(1)}; if (iC.z < 0.5) { c.x += sin(t * 0.21) * 1.1; c.y += sin(t * 0.33 + 2.0) * 0.7; } else c.y += 0.52 * iA.w + sin(t * 0.9) * 0.05; vec3 d = c - uDrag; d.z *= 0.55; float r = length(d.xy), push = 3.1 * exp(-dot(d, d) * 0.045); c.xy += d.xy / max(r, 0.3) * push; vec3 ca = uDrag - uCam; float cq = clamp(dot(c - uCam, ca) / dot(ca, ca), -0.4, 0.92); vec3 cd = c - (uCam + ca * cq); float cr = length(cd); c += cd / max(cr, 0.2) * 5.2 * exp(-cr * cr * 0.040) * (1.0 - 0.6 * smoothstep(0.5, 0.92, cq)); if (iC.z > 0.5) c.y = ${Ii.toFixed(1)} + 0.52 * iA.w;
  vec2 to = uCam.xz - c.xz; float yaw = atan(to.x, to.y) + sin(t * 0.27) * 0.38 + sin(t * 0.11) * 0.3, tl = sin(t * 0.6) * 0.07 + push * 0.10; if (iC.z > 0.5) tl *= 0.4; float cy = cos(yaw), sy = sin(yaw), ct = cos(tl), st = sin(tl); mat3 R = mat3(cy, 0, -sy, 0, 1, 0, sy, 0, cy) * mat3(ct, st, 0, -st, ct, 0, 0, 0, 1); if (dot(n.xz, p.xz) + (n.y > 0.8 && position.y > 0.8 ? 1.0 : 0.0) < 0.0) n = -n; vN = R * n; vP = c + R * p * iA.w * smoothstep(-${Rr.toFixed(1)}, -${(Rr-26).toFixed(1)}, c.z); vC = iC; float pk = iC.w == uPick.x ? smoothstep(0.0, 0.6, uT - uPick.y) : 0.0; vD = vec2(max(smoothstep(-uWave - 5.0, -uWave + 1.0, c.z - iC.y * 3.0), pk), length(c - uCam));
  vec3 e = vP; if (uMirror > -900.0) e.y = 2.0 * uMirror - e.y; gl_Position = projectionMatrix * viewMatrix * vec4(e, 1.0); }`,fragmentShader:`${et}
uniform sampler2D uWords; uniform float uMirror, uSide; in vec3 vP, vL, vN; flat in vec4 vC; in vec2 vD; layout(location = 0) out vec4 o;
void main() { if (uSide < 0.0 && vP.z > uGate.z) discard; if (vP.y < ${Ii.toFixed(1)}) discard; vec3 V = normalize(uCam - vP); vec3 ey = uCam; if (uMirror > -900.0) ey.y = 2.0 * uMirror - ey.y; bool ins = dot(vN, ey - vP) < 0.0; float fl = 0.86 + 0.14 * sin(uT * (5.0 + 4.0 * vC.y) + vC.w) * sin(uT * 3.1 + vC.w * 2.0); vec3 f = vL - vec3(0.0, -0.52, 0.0); float d2 = dot(f, f), y = (vL.y + 0.85) / 1.9;
  float I = 1.0 / (0.34 + d2 * 1.55); vec3 c = mix(vec3(1.0, 0.24, 0.035), vec3(1.0, 0.58, 0.19), sat(I * 0.62)) * I * 1.12 * fl; bool xf = abs(vL.x) > abs(vL.z); float h = xf ? vL.z * -sign(vL.x) : vL.x * sign(vL.z), rib = smoothstep(0.045, 0.0, abs(abs(h) - 0.60)) * smoothstep(0.98, 0.7, y); c *= 1.0 - 0.42 * rib; float fib = vn(vec2(h * 40.0 + vC.y * 90.0, y * 9.0)) * 0.6 + vn(vec2(h * 7.0, y * 60.0 + vC.y * 30.0)) * 0.4; c *= 0.80 + 0.40 * fib; float rim = smoothstep(0.055, 0.0, y) ; c = mix(c, vec3(0.10, 0.035, 0.012), rim * 0.7);
  if (ins) { c = c * 1.6 + vec3(1.0, 0.62, 0.24) * 7.0 * exp(-d2 * 16.0); } else { vec2 q = vec2(h / 1.12 + 0.5, (y - 0.16) / 0.60); if (!xf && q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0) { float id = vC.x; vec2 cl = vec2(mod(id, 8.0), floor(id / 8.0)); vec2 uv = (cl + vec2(q.x, 1.0 - q.y)) / vec2(8.0, 12.0); vec2 gx = dFdx(q) / vec2(8.0, -12.0), gy = dFdy(q) / vec2(8.0, -12.0); float a = textureGrad(uWords, uv, gx, gy).g, b = textureGrad(uWords, uv + vec2(0.0, 0.5), gx, gy).g; float n = vn(q * 7.0 + vC.y * 40.0) * 0.6 + q.x * 0.4, k = vD.x * 1.5 - 0.25, e = smoothstep(k - 0.16, k + 0.02, n), hot = exp(-pow((n - k) * 9.0, 2.0)) * step(0.01, vD.x) * step(vD.x, 0.99); float ink = mix(smoothstep(0.30, 0.62, b), smoothstep(0.30, 0.62, a), e); c *= 1.0 - 0.94 * ink; c += vec3(1.0, 0.42, 0.10) * (hot * 2.6 + ink * hot * 6.0); } }
  vec3 N = normalize(ins ? -vN : vN); c += vec3(0.05, 0.03, 0.02) * (uSunC * sat(dot(N, uSunD)) + uUp) + fireLight(vP, N, vec3(0.5, 0.35, 0.2)) * 0.6; vec3 v = vP - uCam; float t = length(v); c = mix(c, vec3(0.30, 0.115, 0.035), 1.0 - exp(-pow(t * 0.0055, 1.6))); o = vec4(c, 1.0); }`}));_.frustumCulled=!1,r.add(_);let y={root:r,flow:0,mirror:Ii,lift:.3,rate:.62,pal:n({sunD:Ds(.34,.3,-.89).normalize(),sunC:Ds(.62,.74,1).multiplyScalar(1.7),up:Ds(.06,.085,.15),dn:Ds(.5,.215,.075),fogC:Ds(.1,.065,.05),fogK:.005,expo:1.22,bloom:.085}),mirrors:a.uMirT,low:()=>Ii+.8},x=document.querySelector("#word"),w=new Float32Array(o).fill(-999),M=0,f=2.5,S=C=>{let[A,P,I,D]=Vo[C%Vo.length];if(x){x.textContent="";let B=document.createElement("span");B.textContent=A,B.lang="";let U=document.createElement("i");U.textContent=`  ${P}  `,x.append(B,U,I),x.title=D}y.word=[A,P,I,D]};return y.update=(C,A)=>{A.rain>.4?f=Math.min(190,f+C*120):f=Math.max(2.5,f-C*16),a.uWave.value=f;for(let P=0;P<o*.24;P++){let I=(R[P*4+2]+y.flow)%Ar-Rr;w[P]<-4&&I>=-4&&I<20&&A.t>M&&A.w===1&&(M=A.t+1.25,S(P),i.sound.word?.(P)),w[P]=I}},y.tap=C=>{let A=-1,P=1.5,I=Ds();for(let D=0;D<o;D++){I.set(R[D*4],R[D*4+1]+(g[D*4+2]?.5:0),(R[D*4+2]+y.flow)%Ar-Rr).sub(C.o);let B=I.dot(C.d);if(B<1)continue;let U=I.addScaledVector(C.d,-B).length()-B*.006;U<P&&(P=U,A=D)}return A<0?!1:(a.uPick.value.set(A,e.uT.value,0,0),S(A),M=i.S.t+2.4,i.sound.word?.(A),!0)},y}var Cr=(i=0,e=0,t=0)=>new z(i,e,t),Li=1.6,El=1.5*Li,Ku=Math.sqrt(3)*Li,Ns=64,Wo=128;function ju(i){let{U:e,tier:t,pal:n,renderer:s}=i,r=new Lt,a=new Uint8Array(Ns*Wo),c=new Dn(a,Ns,Wo,mi,Gt);c.minFilter=c.magFilter=ft,c.wrapT=Ft,c.unpackAlignment=1,c.needsUpdate=!0;let o=new Ut(256,128,{type:Zt,generateMipmaps:!0,minFilter:$t,magFilter:ft,depthBuffer:!1});o.texture.wrapS=Ft;let l={...e,uMusT:{value:c},uHead:{value:0},uEnv:{value:o.texture},uBeat:{value:0},uRing:{value:[0,1,2,3].map(()=>new ht(0,0,-99,0))}},u=`uniform sampler3D uNoise; uniform sampler2D uMusT; uniform float uHead, uBeat;
float bandAt(float f, float dl) { return textureLod(uMusT, vec2(f, uHead - dl), 0.0).r; }
vec3 aurora(vec3 d, float j, int n) { vec3 c = vec3(0.0); if (d.y < 0.015) return c; float av = 0.0; for (int i = 0; i < n; i++) { float f = (float(i) + j) / float(n), h = 0.85 + pow(f, 1.35) * 2.3; vec2 p = d.xz / (d.y + 0.16) * h; vec2 w = p * 0.105 + vec2(uT * 0.0045, 0.0); w += (vec2(texture(uNoise, vec3(w * 0.7, uT * 0.004)).r, texture(uNoise, vec3(w.yx * 0.7 + 0.4, uT * 0.005)).g) - 0.5) * 0.85; float s = texture(uNoise, vec3(w * vec2(1.0, 0.42), 0.27 + uT * 0.0025)).r; float l = pow(sat(1.0 - abs(s - 0.52) * 7.5), 2.2); float ray_ = 0.45 + 0.9 * texture(uNoise, vec3(w * 7.0, 0.6 + uT * 0.02)).g; float e = l * ray_ * smoothstep(0.0, 0.10, f) * exp(-f * 2.1); av = mix(av, e, 0.55); float m = bandAt(sat(0.08 + 0.5 * abs(sin(p.x * 0.55))), 0.02 + f * 0.05); vec3 col = mix(vec3(0.05, 1.0, 0.46), vec3(0.42, 0.16, 1.0), smoothstep(0.10, 0.62, f)); col = mix(col, vec3(1.0, 0.18, 0.42), smoothstep(0.58, 1.0, f) * 0.7); c += col * av * (0.55 + 1.5 * m + 0.7 * uBeat); } return c * 7.0 / float(n) * smoothstep(0.015, 0.16, d.y); }`,p="vec3 skyAt(vec3 d, float j, int n) { float y = max(d.y, 0.0); vec3 c = mix(vec3(0.010, 0.040, 0.048), vec3(0.003, 0.007, 0.022), smoothstep(0.0, 0.5, y)); return c + aurora(d, j, n); }",d=new nt({glslVersion:st,uniforms:l,vertexShader:Xt,fragmentShader:`${et}${u}${p} in vec2 vUv; layout(location = 0) out vec4 o; void main() { float a = (vUv.x - 0.5) * 6.2831853, e = (vUv.y - 0.5) * PI; vec3 d = vec3(sin(a) * cos(e), abs(sin(e)), -cos(a) * cos(e)); o = vec4(skyAt(d, 0.5, 14) * (e < 0.0 ? 0.25 : 1.0), 1.0); }`,depthTest:!1,depthWrite:!1}),v=new pn,b=new mn,R=new Je(i.fsq,d);R.frustumCulled=!1,v.add(R);let g=new Je(i.fsq,new nt({glslVersion:st,uniforms:l,vertexShader:Xt,fragmentShader:`${et}${An}${u}${p} void main() { vec3 d = ray(); vec3 c = skyAt(d, ign(gl_FragCoord.xy), ${t===2?34:26}); vec3 s = d * 240.0, si = floor(s), h = h33(si); c += step(0.9962, h.x) * smoothstep(0.5, 0.0, length(fract(s) - 0.3 - 0.4 * h)) * mix(vec3(0.6, 0.8, 1.2), vec3(1.2, 0.95, 0.7), h.y) * (0.4 + 2.0 * h.z * h.z) * smoothstep(0.03, 0.25, d.y); o = vec4(c, 1.0); gl_FragDepth = 0.9999999; }`}));g.frustumCulled=!1,g.renderOrder=-5,g.material.depthFunc=an,r.add(g);let m=[],_=[],y=(se,W)=>[Math.sin(se*Math.PI/3)*W,Math.cos(se*Math.PI/3)*W],x=(se,W,$,oe)=>{m.push(...se,...W,...$),_.push(...oe,...oe,...oe)};for(let se=0;se<6;se++){let[W,$]=y(se,.9*Li),[oe,ie]=y(se+1,.9*Li),[de,re]=y(se,.978*Li),[Re,Ve]=y(se+1,.978*Li),pe=y(se+.5,1);x([0,0,0],[W,0,$],[oe,0,ie],[0,1,0]);let Ie=[pe[0]*.72,.69,pe[1]*.72];x([W,0,$],[de,-.13,re],[Re,-.13,Ve],Ie),x([W,0,$],[Re,-.13,Ve],[oe,0,ie],Ie);let ze=[pe[0],0,pe[1]];x([de,-.13,re],[de,-34,re],[Re,-34,Ve],ze),x([de,-.13,re],[Re,-34,Ve],[Re,-.13,Ve],ze)}let w=t===2?62:t?48:36,M=t===2?104:t?80:62,f=new Float32Array(w*M*2);for(let se=0;se<M;se++)for(let W=0;W<w;W++)f.set([W-w/2+(se&1)*.5+.25,se],(se*w+W)*2);let S=new Kt;S.setAttribute("position",new Ze(new Float32Array(m),3)),S.setAttribute("normal",new Ze(new Float32Array(_),3)),S.setAttribute("iC",new Ht(f,2)),S.instanceCount=w*M;let C=M*El,A=new Je(S,new nt({glslVersion:st,uniforms:l,side:Mt,vertexShader:`${et}
uniform mat4 projectionMatrix, viewMatrix; uniform sampler2D uMusT; uniform float uHead; uniform vec3 uDrag; uniform vec4 uRing[4]; in vec3 position, normal; in vec2 iC; out vec3 vP, vN, vL; flat out vec4 vE; 
void main() { float z = mod(iC.y * ${El.toFixed(3)} + uFlow, ${C.toFixed(3)}) - ${(C-30).toFixed(3)}, x = iC.x * ${Ku.toFixed(5)}; float row = floor((z - uFlow) / ${El.toFixed(3)} + 0.5); row = mod(row, 2000.0); vec2 id = vec2(iC.x, row); float h1 = h21(id), ax = abs(x + sin(row * 0.0251327) * 4.0); float wall = smoothstep(11.0, 58.0, ax); float r = length(vec2(x, z) - uDrag.xz); float f = sat(0.02 + ax / ${(w*Ku*.5).toFixed(1)}); float e = textureLod(uMusT, vec2(f, uHead - min(r / 170.0, 0.93)), 0.0).r; e *= smoothstep(190.0, 60.0, r);
  float ring = 0.0; for (int i = 0; i < 4; i++) { float t = uT - uRing[i].z; if (t < 0.0 || t > 4.0) continue; float q = length(vec2(x, z) - vec2(uRing[i].x, uRing[i].y + (uFlow - uRing[i].w))) - t * 42.0; ring += exp(-q * q * 0.035) * exp(-t * 0.85); }
  float n = fbm(id * 0.31) - 0.48; float y = -7.4 + wall * wall * 40.0 + n * (3.0 + wall * 26.0) + (h1 - 0.5) * (1.3 + wall * 3.0) + e * (2.6 + 11.0 * wall) * (0.55 + 0.9 * h1) + ring * (2.6 + 6.0 * wall); vE = vec4(sat(e + ring * 0.9), f, h1, y); vec3 p = position; float yaw = 0.0; vL = p; vP = vec3(x + p.x, y + p.y, z + p.z); vec2 tl = (vec2(h21(id + 3.1), h21(id + 7.7)) - 0.5) * 0.10; vP.y += dot(p.xz, tl) * step(-0.5, p.y); vN = normalize(normal + vec3(-tl.x, 0.0, -tl.y) * step(0.3, normal.y)); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,fragmentShader:`${et}${Rn}
uniform sampler3D uNoise; uniform sampler2D uEnv; uniform float uSide, uBeat; in vec3 vP, vN, vL; flat in vec4 vE; layout(location = 0) out vec4 o;
vec3 envA(vec3 d, float l) { return textureLod(uEnv, vec2(atan(d.x, -d.z) / 6.2831853 + 0.5, asin(clamp(d.y, -1.0, 1.0)) / PI + 0.5), l).rgb; }
void main() { if (uSide < 0.0 && vP.z > uGate.z) discard; vec3 V = normalize(uCam - vP), N = normalize(vN); vec3 q = vec3(vP.x, vP.y - vE.w, vP.z - uFlow); float n1 = texture(uNoise, q * 0.31 + vE.z).r, n2 = texture(uNoise, q * 1.10).g, n3 = texture(uNoise, q * 3.3).r; vec3 gr = vec3(n2 - 0.5, n1 - 0.5, n3 - 0.5); bool top = N.y > 0.5; float pud = smoothstep(0.42, 0.66, n1) * step(0.5, N.y); N = normalize(N + (gr - N * dot(gr, N)) * mix(0.34, 0.03, pud)); float dep = -vL.y;
  float rough = mix(0.30 + 0.28 * n2, 0.05, pud); vec3 R = reflect(-V, N); float nv = max(dot(N, V), 0.02), F = 0.045 + 0.955 * pow(1.0 - nv, 5.0) * (1.0 - rough * 0.7); vec3 alb = vec3(0.030, 0.033, 0.038) * (0.5 + 0.9 * n2) * (1.0 - 0.45 * pud); float ao = top ? 1.0 : exp(-dep * 0.16) * 0.75; vec3 c = alb * envA(vec3(0.0, 1.0, 0.0), 5.0) * (N.y * 0.5 + 0.5) * 5.5 * ao + envA(R, 1.0 + rough * 5.0) * F * (R.y > 0.0 ? 1.0 : 0.3) * ao * 2.1 * (top ? shadowAt(vP, N, 0.004) * 0.7 + 0.3 : 1.0);
  vec3 hue = mix(vec3(0.02, 1.0, 0.52), vec3(0.30, 0.20, 1.0), smoothstep(0.12, 0.50, vE.y)); hue = mix(hue, vec3(1.0, 0.14, 0.40), smoothstep(0.50, 0.92, vE.y)); float E = vE.x; E = E * E * (0.35 + E); if (!top) { float vn_ = 0.55 + 0.9 * smoothstep(0.35, 0.75, n1); c += hue * E * vn_ * (3.2 * exp(-dep * 0.55) + 0.7 * exp(-dep * 0.13)); } else { float ed = max(abs(dot(vL.xz, vec2(0.0, 1.0))), max(abs(dot(vL.xz, vec2(0.8660254, 0.5))), abs(dot(vL.xz, vec2(0.8660254, -0.5))))) ; c += hue * E * (0.10 + 3.0 * smoothstep(${(Li*.55).toFixed(2)}, ${(Li*.87).toFixed(2)}, ed)) * 0.55; }
  c += fireLight(vP, N, vec3(0.10) + 0.25 * pud); float fl = exp(-max(vP.y + 8.5, 0.0) * 0.55), mist = texture(uNoise, vec3(vP.x * 0.013, (vP.z - uFlow) * 0.013, uT * 0.02)).r; c = mix(c, vec3(0.020, 0.085, 0.085) * (0.6 + 0.9 * uBeat), sat(fl * smoothstep(0.35, 0.7, mist) * 0.55)); vec3 v = vP - uCam; float t = length(v); c = mix(c, vec3(0.012, 0.062, 0.066) + envA(normalize(vec3(v.x, 0.28 * t, v.z)), 4.0) * 0.30, 1.0 - exp(-pow(t * 0.0072, 1.9))); o = vec4(c, 1.0); }`}));A.frustumCulled=!1,r.add(A);let P={root:r,flow:0,lift:.4,rate:.9,pal:n({sunD:Cr(-.35,.82,-.45).normalize(),sunC:Cr(.24,.95,.62).multiplyScalar(.9),up:Cr(.05,.2,.17),dn:Cr(.05,.03,.095),fogC:Cr(.012,.07,.07),fogK:.005,expo:1.2,bloom:.085}),low:se=>{let W=Math.abs(se.x),$=Math.min(1,Math.max(0,(W-11)/47)),oe=$*$*(3-2*$);return-3.2+oe*oe*40+oe*10}},I=0,D=0,B=0,U=!1,G=0,k=new Float32Array(Ns),X=[3,5,8,10,12,10,8,5,3,7,10,14,12,8,7,5],K=se=>{let W=se*118/60,$=W%1,oe=W%4,ie=Math.floor(W*2),de=W*2%1,re=Math.exp(-$*7),Re=oe%2>=1?Math.exp(-(oe%1)*8):0,Ve=14+X[ie%16]*1.6,pe=26+X[(ie*3+5)%16]*1.4;for(let Ie=0;Ie<Ns;Ie++)k[Ie]=Math.min(1,.95*re*Math.exp(-Ie*Ie/40)+Re*.75*Math.exp(-((Ie-24)**2)/60)+Math.exp(-de*5)*.55*Math.exp(-((Ie-50)**2)/70)+.85*Math.exp(-((Ie-Ve)**2)/5)*Math.exp(-de*2)+.6*Math.exp(-((Ie-pe)**2)/6)*Math.exp(-de*2.5)+.06)};P.ring=(se,W)=>{l.uRing.value[B++%4].set(se,W,e.uT.value,P.flow)},P.update=(se,W)=>{i.sound.spectrum?.(k)||K(W.t);let $=0;for(let oe=0;oe<6;oe++)$+=k[oe]/6;for(G=Math.max(G*Math.exp(-se*6),$),l.uBeat.value=G,D+=se*60;D>=1;){D-=1,I=(I+1)%Wo;for(let oe=0;oe<Ns;oe++)a[I*Ns+oe]=255*Math.min(1,k[oe]);c.needsUpdate=!0}l.uHead.value=(I+.5)/Wo,ne+=se};let ne=0;P.floor=-5,P.drop=(se,W)=>{ne<.32||(ne=0,P.ring(se,W),i.sound.drip?.())};let ve=-1;return P.before=()=>{if(ve===e.uT.value)return;ve=e.uT.value;let se=s.getRenderTarget();s.setRenderTarget(o),s.render(v,b),s.setRenderTarget(se)},P.tap=se=>{let W=(-5-se.o.y)/se.d.y;return W<0||W>160?!1:(P.ring(se.o.x+se.d.x*W,se.o.z+se.d.z*W),i.sound.drip?.(1),!0)},P}var Pr=(i=0,e=0,t=0)=>new z(i,e,t),$i=4800/3584,Fs=$i/(Math.sqrt(3)/2),Ji=128,Ir=256,Lr=-4.3;async function Yu(i){let{U:e,tier:t,pal:n,touch:s}=i,r=new Lt,a=await i.pic(i.base+"sky.webp");a.wrapS=Ft,a.anisotropy=4;let c=new Uint8Array(Ji*Ir),o=new Dn(c,Ji,Ir,mi,Gt);o.minFilter=o.magFilter=vt,o.wrapS=o.wrapT=Ft,o.unpackAlignment=1,o.needsUpdate=!0;let l={...e,uPano:{value:a},uSt:{value:o},uUpT:{value:1}},u=new Je(i.fsq,new nt({glslVersion:st,uniforms:l,vertexShader:Xt,fragmentShader:`${et}${An}${Rn} uniform sampler2D uPano, uSt; uniform sampler3D uNoise; uniform vec3 uDrag; uniform float uSide;
const float AA = ${Fs.toFixed(6)}, RR = ${$i.toFixed(6)}, WY = ${Lr.toFixed(2)};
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
  col += fireLight(P, N, vec3(0.30, 0.34, 0.34)); float hz = 1.0 - exp(-pow(th * 0.0032, 1.5)); col = mix(col, vec3(0.66, 0.86, 1.02), hz); o = vec4(col, 1.0); gl_FragDepth = depthOf(P); }`}));u.frustumCulled=!1,u.renderOrder=-5,u.material.depthFunc=an,r.add(u);let p=t?420:160,d=new Float32Array(p*3),v=new Float32Array(p*3),b=new Float32Array(p),R=new Kt;R.setAttribute("position",new Ze(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),R.setIndex([0,1,2,0,2,3]);let g=new Ht(d,3),m=new Ht(b,1);g.setUsage(Wn),m.setUsage(Wn),R.setAttribute("iP",g),R.setAttribute("iL",m),R.instanceCount=p;let _=new Je(R,new nt({glslVersion:st,uniforms:l,transparent:!0,depthWrite:!1,vertexShader:"uniform mat4 projectionMatrix, viewMatrix; in vec3 position, iP; in float iL; out vec2 vQ; out float vA; void main() { vQ = position.xy; vA = iL; vec4 c = viewMatrix * vec4(iP, 1.0); c.xy += position.xy * (0.030 + 0.03 * fract(iP.x * 7.0)) * step(0.001, iL); gl_Position = projectionMatrix * c; }",fragmentShader:`${et} in vec2 vQ; in float vA; layout(location = 0) out vec4 o; void main() { float r = length(vQ); if (r > 1.0) discard; float k = smoothstep(1.0, 0.7, r); vec3 n = vec3(vQ, sqrt(1.0 - r * r)); o = vec4((vec3(0.35, 0.55, 0.65) + uSunC * pow(max(dot(n, normalize(vec3(0.5, 0.6, 0.6))), 0.0), 30.0)) * k, k * (0.35 + 0.4 * r)) * sat(vA * 3.0); }`,blending:Fn,blendSrc:Un,blendDst:fi}));_.frustumCulled=!1,r.add(_);let y=0,x={root:r,flow:0,lift:-.7,rate:.62,keepTap:!0,pops:0,pal:n({sunD:Pr(.72,.44,.34).normalize(),sunC:Pr(3.5,3.05,2.45),up:Pr(.4,.62,.95),dn:Pr(.1,.4,.46),fogC:Pr(.62,.8,.95),fogK:.0022,expo:.86,bloom:.045}),low:()=>Lr+.75},w=new Map,M=null,f=document.querySelector("#pops"),S=P=>(P%Ir+Ir)%Ir,C=0,A=(P,I,D)=>{let B=I-x.flow,U=null,G=9;for(let X of[Math.floor(B/$i),Math.floor(B/$i)+1]){let K=(X%2+2)%2*.5,ne=Math.round(P/Fs-K),ve=P-(ne+K)*Fs,se=B-X*$i,W=ve*ve+se*se;W<G&&(G=W,U=[ne,X,(ne+K)*Fs,X*$i+x.flow])}if(!U||Math.abs(U[0])>62||G>.62*Fs*.62*Fs)return!1;let k=S(U[1])*Ji+U[0]+64;if(c[k])return!1;c[k]=1,w.set(k,0),x.pops++,i.sound.pop?.(U[2],U[3],D);for(let X=0;X<(D?3:8);X++){let K=y++%p,ne=Math.random()*6.28,ve=1.2+Math.random()*2.4;d.set([U[2]+Math.cos(ne)*.4,Lr+.25,U[3]+Math.sin(ne)*.4],K*3),v.set([Math.cos(ne)*ve,2.2+Math.random()*3.4,Math.sin(ne)*ve],K*3),b[K]=.5+Math.random()*.4}return!0};return x.popAt=A,x.floor=Lr+.2,x.drop=(P,I)=>A(P,I,!0),x.update=(P,I)=>{let D=Math.floor((46-x.flow)/$i);(M===null||Math.abs(M-D)>200)&&(c.fill(0),w.clear(),M=D);let B=w.size>0;for(;M>D;){let G=S(M);c.fill(0,G*Ji,G*Ji+Ji);for(let k of w.keys())(k/Ji|0)===G&&w.delete(k);M--,B=!0}if(I.w===3){let G=I.pos.y;if(G<.9)for(let k=0;k<3;k++)Math.random()<P*24*(1.1-G*.5)&&A(I.pos.x+(Math.random()-.5)*3.6,I.pos.z+(Math.random()-.4)*2.2,!0);I.rub&&I.nx!==void 0&&x.tap(i.rayAt(I.nx,I.ny),I)}for(let[G,k]of w){let X=k+P*7;X>=1?(c[G]=255,w.delete(G)):(c[G]=Math.max(1,X*255|0),w.set(G,X))}(B||w.size)&&(o.needsUpdate=!0);let U=x.flow-(x.pf??x.flow);x.pf=x.flow;for(let G=0;G<p;G++)if(b[G]>0){b[G]-=P,v[G*3+1]-=11*P;for(let k=0;k<3;k++)d[G*3+k]+=v[G*3+k]*P;d[G*3+2]+=Math.max(0,Math.min(4,U)),b[G]<0&&(b[G]=0)}g.needsUpdate=m.needsUpdate=!0,f&&x.pops!==C&&(C=x.pops,f.textContent=`${x.pops.toLocaleString("en")} popped`)},x.tap=P=>{if(P.d.y>-.01)return!1;let I=(Lr+.2-P.o.y)/P.d.y;return I<0||I>90?!1:(A(P.o.x+P.d.x*I,P.o.z+P.d.z*I),!0)},x}var vi=(i=0,e=0,t=0)=>new z(i,e,t),cn=4800/9184,mv=1.5*cn,Tl=3.55,Nr=-.62,Zi=.62,Vt=Nr+Tl-.06,gv=[0,2,4,5,7,9,11],qo={0:-.09,1:.09,3:-.12,4:0,5:.12},Dr=i=>(i%7+7)%7;function Ju(i,e,t,n,s,r=0){let a=[],c=[],o=[],l=[-1,1],u=[[0,1,2],[1,2,0],[2,0,1]],p=[i/2,e/2,t/2],d=[];for(let g=0;g<=s;g++)d.push(-1,0);let v=[];for(let g=0;g<=s;g++)v.push([-1,-Math.cos(g/s*Math.PI/2*0+(1-g/s)*Math.PI/4*1),g/s]);let b=g=>{let m=[];for(let _=0;_<=s;_++)m.push(-g+n*(1-Math.tan((1-_/s)*Math.PI/4)));for(let _=0;_<=s;_++)m.push(g-n*(1-Math.tan(_/s*Math.PI/4)));return m};for(let[g,m,_]of u)for(let y of l){let x=b(p[g]),w=b(p[m]),M=a.length/3;for(let S of w)for(let C of x){let A=[0,0,0];A[g]=C,A[m]=S,A[_]=y*p[_];let P=A.map((k,X)=>Math.max(-p[X]+n,Math.min(p[X]-n,k))),I=A.map((k,X)=>k-P[X]),D=Math.hypot(...I)||1,B=I.map(k=>k/D),U=P.map((k,X)=>k+B[X]*n),G=1-r*(U[1]+e/2)/e;a.push(U[0]*G+(1-G)*i*.12,U[1]-e/2,U[2]*(1-(1-G)*2)),c.push(B[0],B[1]+(Math.abs(B[1])<.9?r*1.2:0),B[2])}let f=x.length;for(let S=0;S<w.length-1;S++)for(let C=0;C<f-1;C++){let A=M+S*f+C;y>0?o.push(A,A+1,A+f,A+f,A+1,A+f+1):o.push(A,A+f,A+1,A+1,A+f,A+f+1)}}let R=new Kt;return R.setAttribute("position",new Ze(new Float32Array(a),3)),R.setAttribute("normal",new Ze(new Float32Array(c),3)),R.setIndex(o),R}function $u(i){let{U:e,tier:t,pal:n}=i,s=new Lt,r={...e,uMirT:{value:null},uName:{value:null},uPool:{value:vi()},uWallH:{value:2.35}},a=`uniform sampler3D uNoise; uniform vec3 uPool;
vec3 hall(vec3 d) { float a = atan(d.x, -d.z), y = d.y; vec3 c = mix(vec3(0.016, 0.010, 0.012), vec3(0.004, 0.005, 0.010), smoothstep(-0.05, 0.6, y)); c += vec3(0.058, 0.024, 0.012) * exp(-pow((y - 0.05) * 5.0, 2.0)); c += vec3(0.020, 0.030, 0.060) * exp(-pow((y - 0.34) * 4.0, 2.0)) * (0.6 + 0.4 * sin(a * 3.0)); return c; }
vec3 bokeh(vec3 d) { vec3 c = vec3(0.0); float a = atan(d.x, -d.z), y = d.y; for (int i = 0; i < 4; i++) { float f = float(i), nc = 34.0 + f * 17.0, sc = nc / 6.2831853; vec2 p = vec2((a / 6.2831853 + 0.5) * nc, y * sc * 1.05 + f * 1.7 + sin(uT * 0.05 + f) * 0.1), ip = floor(p); ip.x = mod(ip.x, nc); vec2 h = h22(ip + f * 17.0); float r = 0.16 + 0.17 * h.x, l = length(fract(p) - 0.5 - (h - 0.5) * 0.30), k = step(0.80, h21(ip + 3.3 + f)) * smoothstep(0.62, 0.05, y) * smoothstep(-0.18, 0.02, y); float disc = smoothstep(r, r - 0.030, l) * (0.55 + 0.75 * smoothstep(r - 0.10, r - 0.02, l)); vec3 t = h.y < 0.62 ? vec3(1.0, 0.50, 0.16) : h.y < 0.85 ? vec3(1.0, 0.76, 0.46) : vec3(0.32, 0.50, 1.0); c += t * disc * k * (0.10 + 0.17 * h.x) * (0.85 + 0.15 * sin(uT * (0.6 + h.x) + h.y * 40.0)); } return c; }
vec3 soft(vec3 d) { vec2 q = d.y > 0.02 ? d.xz / d.y : vec2(99.0); vec2 b = abs(q - vec2(-0.45, 0.10)) - vec2(0.42, 1.6); float s = smoothstep(0.16, -0.10, max(b.x, b.y)); vec2 e = abs(q - vec2(1.35, -0.4)) - vec2(0.10, 2.6); s += 0.35 * smoothstep(0.10, -0.06, max(e.x, e.y)); return vec3(1.0, 0.86, 0.68) * s * 2.6 + hall(d) + bokeh(d) * 0.8; }
float pool(vec3 P) { float r = length((P.xz - uPool.xz) * vec2(1.0, 0.72)); return 0.035 + 0.965 * smoothstep(7.8, 1.6, r); }`,c=new Je(i.fsq,new nt({glslVersion:st,uniforms:r,vertexShader:Xt,fragmentShader:`${et}${An}${a} uniform float uMirX; void main() { vec3 d = ray(); if (uMirX > -900.0) d.x = -abs(d.x); vec3 c = hall(d) + bokeh(d); vec3 ax = normalize(vec3(-0.38, 0.86, 0.34)); vec3 s = uPool; vec3 w = uCam - s; float b = dot(d, ax), q = 1.0 - b * b, t = max((dot(w, d) * -1.0 + dot(w, ax) * b) / max(q, 0.02), 0.0); vec3 pt = uCam + d * t; float h = max(dot(pt - s, ax), 0.0), dist = length((pt - s) - ax * h), rr = 3.4 * max(1.0 - h / 26.0, 0.1); float cone = exp(-pow(dist / rr, 2.0) * 1.7) * exp(-h * 0.03) * smoothstep(-0.5, 1.5, h); float du = 0.65 + 0.7 * texture(uNoise, vec3(pt * 0.045 + vec3(0, -uT * 0.006, 0))).r; c += vec3(1.0, 0.76, 0.50) * cone * du * 0.060; o = vec4(c, 1.0); gl_FragDepth = 0.9999999; }`}));c.frustumCulled=!1,c.renderOrder=-5,c.material.depthFunc=an,s.add(c);let o=ie=>`uniform mat4 projectionMatrix, viewMatrix; uniform float uMirX; in vec3 position, normal; in vec3 iK; out vec3 vP, vN, vL; flat out float vI; void main() { vec3 p = position; vL = p; float a = iK.y * ${ie?"0.072":"0.070"}; float px = ${(Vt+.5).toFixed(3)}; p.x += ${(ie?Zi+(Vt-Zi)/2:Nr+Tl/2).toFixed(4)}; p.y += ${ie?"0.285":"0.0"}; float dx = px - p.x; p.y -= sin(a) * dx; vN = normalize(normal + vec3(-sin(a), 0.0, 0.0) * step(0.5, normal.y)); p.z += iK.x; vP = p; vI = iK.z; vec3 e = p; if (uMirX > -900.0) e.x = 2.0 * uMirX - e.x; gl_Position = projectionMatrix * viewMatrix * vec4(e, 1.0); }`,l=ie=>`${et}${Rn}${a} uniform float uSide, uMirX; uniform vec3 uDrag; in vec3 vP, vN, vL; flat in float vI; layout(location = 0) out vec4 o;
void main() { if (uSide < 0.0 && vP.z > uGate.z) discard; vec3 N = normalize(vN), V = normalize(uCam - vP); if (uMirX > -900.0) { vec3 cm = uCam; cm.x = 2.0 * uMirX - cm.x; V = normalize(cm - vP); } float n = vn(vec2(vL.x * 3.0, vL.z * 40.0) + vI * 13.0), n2 = vn(vP.xz * vec2(2.3, 5.0)); N = normalize(N + vec3(n2 - 0.5, 0.0, n - 0.5) * ${ie?"0.030":"0.012"}); vec3 alb = ${ie?"vec3(0.010)":"mix(vec3(0.78, 0.735, 0.655), vec3(0.83, 0.80, 0.74), h11(vI)) * (0.965 + 0.05 * n)"}; float r = ${ie?"0.30":"0.16"}, pl = pool(vP), sh = shadowAt(vP, N, 0.010); vec3 L = uSunD, H = normalize(L + V); float nl = max(dot(N, L), 0.0), nh = max(dot(N, H), 0.0), nv = max(dot(N, V), 0.02), F = 0.04 + 0.96 * pow(1.0 - nv, 5.0), a = r * r, D = a * a / (PI * pow(nh * nh * (a * a - 1.0) + 1.0, 2.0));
  float side = smoothstep(0.0, -0.28, vL.y), gap = N.y < 0.5 && abs(N.z) > 0.5 ? exp(vL.y * 9.0) : 1.0; vec2 q = vP.xz - uDrag.xz; float occ = 1.0 - 0.45 * exp(-dot(q * vec2(1.0, 0.62), q * vec2(1.0, 0.62)) * 0.55) * exp(-max(uDrag.y, 0.0) * 1.4); ${ie?"float ao = mix(1.0, 0.45, side) * gap;":`float bk = smoothstep(${(Zi-.1).toFixed(2)}, ${(Zi+.35).toFixed(2)}, vP.x); float ao = (1.0 - 0.55 * bk) * gap * mix(1.0, 0.55, smoothstep(${(Vt-.7).toFixed(2)}, ${Vt.toFixed(2)}, vP.x));`}
  vec3 c = alb * (uSunC * nl * sh * 0.40 * pl + (mix(uDn, uUp, N.y * 0.5 + 0.5) + vec3(1.0, 0.8, 0.6) * 0.10 * pl) * ao * occ * (0.25 + 0.75 * pl)); ${ie?"":"c += vec3(0.9, 0.55, 0.30) * 0.030 * pl * (1.0 - nl * sh) * ao;"} vec3 R = reflect(-V, N); c += soft(R) * F * ${ie?"0.9":"0.75"} * ao * occ * (0.15 + 0.85 * pl) + uSunC * nl * sh * min(D, 14.0) * 0.012 * pl; c += fireLight(vP, N, alb * 0.75 + 0.02); vec3 v = vP - uCam; c = mix(c, hall(normalize(v)) , 1.0 - exp(-pow(length(v) * 0.030, 2.0))); o = vec4(c, 1.0); }`,u=t?168:120,p=Ju(Tl,.62,cn-.016,.02,2),d=Ju(Vt-Zi,.4,cn*.56,.045,3,.17),v=new Float32Array(u*3),b=new Float32Array(u*3),R=new Ht(v,3),g=new Ht(b,3);R.setUsage(Wn),g.setUsage(Wn),p.setAttribute("iK",R),d.setAttribute("iK",g),p.instanceCount=u;let m=(ie,de)=>{let re=new Je(ie,new nt({glslVersion:st,uniforms:r,vertexShader:o(de),fragmentShader:l(de),side:Mt}));return re.frustumCulled=!1,s.add(re),re};m(p,!1),m(d,!0);let _=document.createElement("canvas");_.width=1024,_.height=128;let y=_.getContext("2d");y.fillStyle="#000",y.fillRect(0,0,1024,128),y.fillStyle="#fff",y.font="500 74px Inter, system-ui, sans-serif",y.textAlign="center",y.textBaseline="middle";try{y.letterSpacing="14px"}catch{}y.fillText("CLOUD CINDER",512,66);let x=new rr(_);x.flipY=!1,x.anisotropy=8,r.uName.value=x;let w=[],M=[],f=[],S=(ie,de,re,Re,Ve)=>{let pe=w.length/3;w.push(...ie,...de,...re,...Re);for(let Ie=0;Ie<4;Ie++)M.push(...Ve);f.push(pe,pe+1,pe+2,pe,pe+2,pe+3)},C=-62,A=34,P=2.35;S([Vt,-.5,C],[Vt,-.5,A],[Vt,P,A],[Vt,P,C],[-1,0,0]),S([Vt,P,C],[Vt,P,A],[Vt+.1,P+.06,A],[Vt+.1,P+.06,C],[-.55,.83,0]),S([Vt+.1,P+.06,C],[Vt+.1,P+.06,A],[Vt+3,P+.06,A],[Vt+3,P+.06,C],[0,1,0]);let I=Nr-.05;S([I,-.3,C],[I,-.3,A],[I-.07,-.36,A],[I-.07,-.36,C],[-.5,.86,0]),S([I-.07,-.36,C],[I-.07,-.36,A],[I-.07,-2.6,A],[I-.07,-2.6,C],[-1,0,0]),S([I-.07,-2.6,C],[I-.07,-2.6,A],[I+.8,-2.7,A],[I+.8,-2.7,C],[0,-1,0]);let D=new Nt;D.setAttribute("position",new Ze(new Float32Array(w),3)),D.setAttribute("normal",new Ze(new Float32Array(M),3)),D.setIndex(f);let B=new Je(D,new nt({glslVersion:st,uniforms:r,side:Mt,vertexShader:"uniform mat4 projectionMatrix, viewMatrix; in vec3 position, normal; out vec3 vP, vN; void main() { vP = position; vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:`${et}${Rn}${a} uniform sampler2D uMirT, uName; uniform float uSide; in vec3 vP, vN; layout(location = 0) out vec4 o;
void main() { if (uSide < 0.0 && vP.z > uGate.z) discard; vec3 N = normalize(vN), V = normalize(uCam - vP); float w = texture(uNoise, vec3(vP.yz * 0.05, 0.3)).r - 0.5, w2 = texture(uNoise, vec3(vP.yz * 0.021, 0.7)).g - 0.5; vec3 Nb = normalize(N + vec3(0.0, w2 * 0.010, w * 0.010)); float nv = max(dot(Nb, V), 0.02), F = 0.05 + 0.95 * pow(1.0 - nv, 5.0); vec3 R = reflect(-V, Nb); float pl = pool(vP); vec3 c = vec3(0.0025, 0.002, 0.002) * (1.0 + 3.0 * pl); bool face = vN.x < -0.9 && vP.x > 0.0;
  if (face) { vec2 uv = gl_FragCoord.xy / uRes + vec2(w * 0.006, w2 * 0.010); vec3 m = texture(uMirT, uv).rgb * 0.5 + texture(uMirT, uv + vec2(0.0012, 0.001)).rgb * 0.25 + texture(uMirT, uv - vec2(0.0012, 0.001)).rgb * 0.25; c += m * mix(F, 1.0, 0.30); float felt = smoothstep(0.10, 0.06, vP.y) ; vec3 fc = vec3(0.16, 0.008, 0.010) * (0.6 + 0.7 * vn(vP.zy * 60.0)) * (0.05 + pl); c = mix(c, fc, felt); float z = vP.z - uFlow, s = mod(z + 12.0, 24.0) - 12.0; vec2 q = vec2(s / 3.4 + 0.5, (1.52 - vP.y) / 0.425 + 0.5); if (q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0) { float t = texture(uName, q).r; vec3 g = vec3(1.0, 0.66, 0.28) * (0.10 + 0.9 * pl) * (0.30 + 1.2 * pow(sat(0.5 + 0.5 * sin(vP.z * 1.3 + V.z * 5.0)), 4.0)) * 0.55; c = mix(c, g, t); } }
  else c += soft(R) * F * (0.2 + 0.8 * pl) + uSunC * pow(max(dot(N, normalize(uSunD + V)), 0.0), 200.0) * 0.25 * pl; c += fireLight(vP, N, vec3(0.02)); vec3 v = vP - uCam; c = mix(c, hall(normalize(v)), 1.0 - exp(-pow(length(v) * 0.030, 2.0))); o = vec4(c, 1.0); }`}));B.frustumCulled=!1,s.add(B);let U={root:s,flow:0,mirrorX:Vt,mirrors:r.uMirT,solo:ie=>{B.visible=!ie},floor:0,lift:3.4,pace:mv/.6*.5,walk:.5,keepTap:!0,pal:n({sunD:vi(-.38,.86,.34).normalize(),sunC:vi(3.4,2.75,2.05),up:vi(.115,.105,.12),dn:vi(.11,.08,.06),fogC:vi(.012,.008,.009),fogK:.02,expo:1.12,bloom:.07})},G=new Map,k=new Map,X=["foot.F.L","foot.F.R","foot.B.L","foot.B.R"],K=[[.13,.04,.5],[-.13,.04,.5],[.25,.035,0],[-.25,.035,0]],ne=vi(),ve={};U.midi=(ie,de)=>{let re=Math.round(-U.flow/cn/7)*7,Re=ie-re,Ve=Math.floor(Re/7);return 72+12*Math.max(-3,Math.min(1,Ve))+gv[Dr(ie)]+(de?1:0)};let se=(ie,de,re,Re)=>{if((k.get(ie)||0)<=0){i.sound.key?.(U.midi(re,Re),de);let Ve=re*cn+(Re?cn/2:0)+U.flow;for(let pe=0;pe<2;pe++)i.fire.spark(vi(Zi+.2+Math.random()*.8,Re?.35:.08,Ve),vi((Math.random()-.5)*.3,.9+Math.random()*.8,(Math.random()-.5)*.3),1.6+Math.random()*1.6,.007+Math.random()*.008,.9)}k.set(ie,.12)};U.update=(ie,de)=>{r.uPool.value.set(0,0,de.pos.z);let re=de.w===4&&de.ground;X.forEach((pe,Ie)=>{i.chin.skin(pe,ne.set(...K[Ie]));let ze=ve[pe]||(ve[pe]={id:null}),je=Ie<2;!re||ne.y>(je?.215:.165)?ze.id=null:(ne.y<(je?.165:.115)||ze.id)&&(ze.id||(ze.id="w"+Math.round((ne.z-U.flow)/cn)),se(ze.id,je?.6:.4,+ze.id.slice(1),!1))}),U.hit&&(se(U.hit.id,.8,U.hit.k,U.hit.b),de.rub||(U.hit=null));for(let[pe,Ie]of k){let ze=Ie-ie;ze<=0?k.delete(pe):k.set(pe,ze)}for(let pe of new Set([...G.keys(),...k.keys()])){let Ie=G.get(pe)||0,ze=k.has(pe)?1:0,je=Ie+(ze-Ie)*(1-Math.exp(-ie*(ze?34:15)));je<.004&&!ze?G.delete(pe):G.set(pe,je)}let Re=Math.floor((-52-U.flow)/cn),Ve=0;for(let pe=0;pe<u;pe++){let Ie=Re+pe;v.set([Ie*cn+U.flow,G.get("w"+Ie)||0,Dr(Ie)+1],pe*3);let ze=Dr(Ie);ze in qo&&b.set([(Ie+.5+qo[ze])*cn+U.flow,G.get("b"+Ie)||0,ze+1],Ve++*3)}d.instanceCount=Ve,R.needsUpdate=g.needsUpdate=!0,de.rub&&de.nx!==void 0&&de.w===4&&U.tap(i.rayAt(de.nx,de.ny),de)};let W=0;U.drop=(ie,de)=>{let re=i.S.t;if(re<W||ie<Nr||ie>Vt)return;let Re=Math.round((de-U.flow)/cn),Ve=Dr(Re);Ve===3||Ve===6||(W=re+.13+Math.random()*.16,se("w"+Re,.2+Math.random()*.16,Re,!1))},U.tap=ie=>{let de=(.285-ie.o.y)/ie.d.y;if(de>0){let re=ie.o.x+ie.d.x*de,Re=ie.o.z+ie.d.z*de-U.flow;if(re>Zi&&re<Vt){let Ve=Math.round(Re/cn-.5);for(let pe of[Ve,Ve-1,Ve+1]){let Ie=Dr(pe);if(Ie in qo&&Math.abs(Re-(pe+.5+qo[Ie])*cn)<cn*.29)return U.hit={id:"b"+pe,k:pe,b:!0},!0}}}if(de=-ie.o.y/ie.d.y,de>0){let re=ie.o.x+ie.d.x*de,Re=ie.o.z+ie.d.z*de-U.flow;if(re>Nr-.1&&re<Vt&&Math.abs(Re+U.flow)<30){let Ve=Math.round(Re/cn);return U.hit={id:"w"+Ve,k:Ve,b:!1},!0}}return!1};let $={KeyA:0,KeyS:1,KeyD:2,KeyF:3,KeyG:4,KeyH:5,KeyJ:6,KeyK:7,KeyL:8},oe={KeyW:0,KeyE:1,KeyT:3,KeyY:4,KeyU:5};return U.key=(ie,de)=>{if(ie.ctrlKey||ie.metaKey||ie.altKey)return!1;let re=Math.round(-U.flow/cn/7)*7;return ie.code in $?(U.hit={id:"w"+(re+$[ie.code]),k:re+$[ie.code],b:!1},!0):ie.code in oe?(U.hit={id:"b"+(re+oe[ie.code]),k:re+oe[ie.code],b:!0},!0):!1},U}var Fr=(i=0,e=0,t=0)=>new z(i,e,t),vv=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Zu=(i,e,t)=>{let n=vv((t-i)/(e-i));return n*n*(3-2*n)},Al=(i,e,t)=>i+(e-i)*t,Rl=i=>({sunD:Fr(0,1,0),sunC:Fr(1,1,1),up:Fr(.1,.1,.1),dn:Fr(.05,.05,.05),fogC:Fr(),fogK:1e-4,fogS:0,...i});function Qu(i,e,t){let n=i.peaks,s=(r,a)=>r.map((c,o)=>Al(c,a[o],t));e.sunD.set(n.sun.x,Al(.02,.15,t),n.sun.z).normalize(),e.sunC.set(...s([.3,.085,.03],[6.2,2.95,1.25])),e.up.set(...s([.018,.03,.072],[.155,.195,.345])),e.dn.set(...s([.01,.012,.024],[.23,.15,.135])),e.fogC.set(...s([.03,.035,.06],[.45,.3,.24])),e.fogK=35e-5,e.expo=Al(2.1,1.02,t),e.bloom=.06,n.own.uDay.value=t}async function ed(i){let{peaks:e}=i;e.own.uOff.value.set(431/1024*2400+1.2,720/1024*2400+1.2);let n=qu(i);e.root.add(n.root);let s=n.y,r={root:e.root,pal:Rl(),flow:0,nest:s,vol:1,fall:p=>s*(1-Zu(.118,.175,p)),before(p){e.own.uPath.value=this.gone?-1e6:48,Qu(i,this.pal,this.day||0),n.root.position.z=this.flow,n.root.updateMatrixWorld(!0),n.show(!this.gone&&this.flow<900)},update(p,d){this.day=Zu(.055,.205,d.sp)*.92,n.update(p,d)},low(p){return this===i.first?e.at(p.x,p.z,this.flow)+1.2:void 0}};i.first=r;let a={root:e.root,pal:Rl(),flow:1400,vol:1,lift:.6,heading:0,before(){e.own.uPath.value=-1e6,Qu(i,this.pal,1),this.pal.up.multiplyScalar(1.7),this.pal.dn.multiplyScalar(1.9),n.show(!1)},update(){}};i.pal=Rl;let c=await Xu(i);i.tick(1);let o=ju(i),l=await Yu(i);i.tick(1);let u=$u(i);return[r,c,o,l,u,a]}var Cl={rain:[.12,6],wind:[6.24,6],purr:[12.36,4],breath:[16.48,3.2204],door:[19.8204,3.4255],drip0:[23.3659,2.1299],drip1:[25.6158,1.9559],drip2:[27.6916,2.1177],pop0:[29.9293,.1197],pop1:[30.169,.1192],pop2:[30.4082,.1174],pop3:[30.6456,.1253],pop4:[30.8909,.1254],pop5:[31.1363,.1218]},Pl={36:[.12,3.3294],42:[3.5694,3.318],48:[7.0074,3.2894],54:[10.4168,3.2614],60:[13.7982,3.2876],66:[17.2058,3.2516],72:[20.5773,3.2456],78:[23.943,3.2361],84:[27.2991,3.187]};var Ur=(i,e)=>i+Math.random()*(e-i),Xo=(i,e=0,t=1)=>Math.min(t,Math.max(e,i));var Qi=["wake","lantern","drift","pop",null,"dawn"],xv=[.58,.6,.56,.55,0,.62],bv=[.03,.03,.03,9,0,.03],Ko=class{constructor(){this.on=!1,this.want=[],this.t=0,this.bufs={},this.src={},this.seen={}}get live(){return!!this.c&&this.on&&this.c.state==="running"}enable(e){this.on=e,e&&!this.c&&this.make(),this.c&&(e&&this.c.resume().then(()=>this.told?.()).catch(()=>{}),this.out.gain.cancelScheduledValues(0),this.out.gain.setTargetAtTime(e?.9:0,this.c.currentTime,e?.05:.08),this.told?.())}rest(e){this.c&&this.on&&(e?this.c.suspend().catch(()=>{}):this.c.resume().catch(()=>{}))}make(){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.c=new e({latencyHint:"interactive"}),n=(o,l)=>{let u=t.createGain();return u.gain.value=o,u.connect(l),u};t.onstatechange=()=>this.told?.();let s=t.createDynamicsCompressor();s.threshold.value=-9,s.ratio.value=8,s.attack.value=.004,s.release.value=.18,s.connect(t.destination),this.out=n(0,s),this.duck=n(1,this.out),this.music=t.createBiquadFilter(),this.music.type="lowpass",this.music.frequency.value=18e3,this.music.connect(this.duck),this.an=t.createAnalyser(),this.an.fftSize=2048,this.an.smoothingTimeConstant=.55,this.an.minDecibels=-84,this.an.maxDecibels=-22,this.music.connect(this.an),this.fd=new Uint8Array(1024),this.sfx=n(1,this.out);let r=Math.floor(t.sampleRate*2.6),a=t.createBuffer(2,r,t.sampleRate);for(let o=0;o<2;o++){let l=a.getChannelData(o),u=0;for(let p=0;p<r;p++){let d=p/t.sampleRate;u+=(Ur(-1,1)-u)*(.55*Math.exp(-d*1.6)+.06),l[p]=u*Math.exp(-d*2.3)*Math.min(1,d*90)}}this.rev=t.createConvolver(),this.rev.buffer=a,this.rev.connect(this.out),this.toRev=n(.55,this.rev);let c=(o,l)=>fetch(l).then(u=>{if(!u.ok)throw 0;return u.arrayBuffer()}).then(u=>t.decodeAudioData(u)).then(u=>{this.bufs[o]=u}).catch(()=>{});this.load=o=>{!o||this.seen[o]||(this.seen[o]=1,c(o,`a/${o}.mp3`))},c("fx","a/fx.mp3").then(()=>this.loops()),c("piano","a/piano.mp3"),this.load(Qi[this.w??0])}play(e,t=1,n=1,s=0,r=0,a=0){let c=this.bufs.fx;if(!this.live||!c)return null;let o=this.c,[l,u]=Cl[e],p=o.createBufferSource(),d=o.createGain();p.buffer=c,p.playbackRate.value=n,d.gain.value=t,p.connect(d);let v=d;if(s&&o.createStereoPanner){let b=o.createStereoPanner();b.pan.value=Xo(s,-1,1),d.connect(b),v=b}if(v.connect(this.sfx),r){let b=o.createGain();b.gain.value=r,v.connect(b),b.connect(this.toRev)}return p.start(o.currentTime+a,l,u),p}loops(){let e=this.c,t=this.bufs.fx;if(!t)return;let n=(s,r)=>{let[a,c]=Cl[s],o=e.createBufferSource(),l=e.createGain(),u=e.createBiquadFilter();return o.buffer=t,o.loop=!0,o.loopStart=a+.03,o.loopEnd=a+c+.03,u.type="lowpass",u.frequency.value=r,l.gain.value=0,o.connect(u),u.connect(l),l.connect(this.sfx),o.start(0,a+.03),{g:l,l:u,s:o}};this.rain=n("rain",5e3),this.mur=n("purr",900),this.air=n("wind",700)}tune(e,t){let n=this.c,s=n.currentTime;[...new Set(Qi)].forEach(r=>{if(!r)return;let a=this.bufs[r],c=this.src[r],o=Qi[e]===r?xv[e]:0;if(o&&a&&!c){let l=n.createBufferSource(),u=n.createGain();l.buffer=a,l.loop=!0,l.loopStart=.03,l.loopEnd=a.duration-.05,u.gain.value=0,l.connect(u),u.connect(this.music),l.start(0,bv[e]),c=this.src[r]={n:l,g:u,v:0}}if(c&&(c.v!==o&&(c.v=o,c.off=o?0:s+3,c.g.gain.cancelScheduledValues(s),c.g.gain.setTargetAtTime(o,s,o?.28:.6)),!o&&s>c.off)){try{c.n.stop()}catch{}c.g.disconnect(),delete this.src[r],Qi.slice(Math.max(0,e-1),e+2).includes(r)||(delete this.bufs[r],this.seen[r]=0)}}),this.music.frequency.setTargetAtTime(t?700:18e3,s,.12)}update(e,t){if(this.t+=e,this.w=t.w,!this.c)return;let n=this.c.currentTime;if(this.live&&(this.load(Qi[t.w]),this.t%1<e&&this.load(Qi[t.w+(t.w===3?2:1)]),this.tune(t.w,t.gd!==null&&t.gd<26&&t.gd>2)),this.rain){this.rain.g.gain.setTargetAtTime(t.rain*.36,n,.2),this.rain.l.frequency.setTargetAtTime(t.w===0?2600:5200,n,.3),this.mur.g.gain.setTargetAtTime(Math.min(1,t.stroke)*.5,n,.15);let s=.05+t.air*(.05+.1*Xo(Math.abs(t.vel)*6)+.06*t.rush);this.air.g.gain.setTargetAtTime(t.w===4?s*.3:s,n,.25),this.air.l.frequency.setTargetAtTime(420+500*Xo(Math.abs(t.vel)*6)+400*t.rush,n,.2)}t.sp<.05&&t.w===0&&(this.br=(this.br??.5)-e,this.br<0&&(this.br=4.19,this.play("breath",.2,Ur(.94,1.04),0,.05)))}spectrum(e){if(!this.live||!this.src[Qi[2]])return this.lo=null,!1;this.an.getByteFrequencyData(this.fd);let t=e.length,n=0;for(let s=0;s<t;s++){let r=1.5*Math.pow(300,s/t),a=Math.max(r+1,1.5*Math.pow(300,(s+1)/t)),c=0;for(let l=Math.floor(r);l<a;l++)c=Math.max(c,this.fd[Math.min(1023,l)]);let o=c/255*(.82+.45*s/t);this.lo||(this.lo=new Float32Array(t).fill(-1)),this.lo[s]<0&&(this.lo[s]=o*.8),this.lo[s]+=(o-this.lo[s])*(o<this.lo[s]?.02:.006),e[s]=Xo((o-this.lo[s]*.9)*2.1+o*o*.22)*(.6+.4*Math.min(1,s/14)),n+=e[s]}return n>.4}door(){this.play("door",.42,Ur(.97,1.03),0,.25)}drip(e){this.play("drip"+(Math.random()*3|0),e?.42:.24,[.75,1,1.5][Math.random()*3|0],Ur(-.4,.4),.3)}wake(){[4,6].forEach((e,t)=>setTimeout(()=>this.word(e),180+t*260))}purr(){this.pet=1}pop(e,t,n){let s=performance.now();if(n&&s-(this.lp||0)<45)return;this.lp=s;let r=Math.hypot(e,t);this.play("pop"+(Math.random()*6|0),(n?.2:.62)/(1+r*.03),Ur(.82,1.28),e*.07,.04)}word(e){if(!this.live)return;let t=this.c,n=t.currentTime,s=523.25*2**([0,2,5,7,9,12,14,17][e%8]/12);[[1,.075,1.5],[2.01,.028,.9],[3.9,.012,.35]].forEach(([r,a,c])=>{let o=t.createOscillator(),l=t.createGain();o.frequency.value=s*r,l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(a,n+.006),l.gain.exponentialRampToValueAtTime(1e-4,n+c),o.connect(l),l.connect(this.sfx),l.connect(this.toRev),o.start(n),o.stop(n+c+.05)})}key(e,t=.6){let n=this.bufs.piano;if(!this.live||!n)return;let s=Object.keys(Pl).reduce((b,R)=>Math.abs(R-e)<Math.abs(b-e)?R:b),[r,a]=Pl[s],c=this.c,o=c.createBufferSource(),l=c.createGain(),u=c.createBiquadFilter(),p=c.currentTime,d=2**((e-s)/12);o.buffer=n,o.playbackRate.value=d,u.type="lowpass",u.frequency.value=1800+7e3*t,l.gain.setValueAtTime(t*.8,p),l.gain.setTargetAtTime(0,p+1.5,.45),o.connect(u),u.connect(l),l.connect(this.sfx);let v=c.createGain();v.gain.value=.42,l.connect(v),v.connect(this.toRev),o.start(p,r,a)}};var Di=i=>document.querySelector(i),Ll=document.documentElement,Il=new URLSearchParams(location.search),xt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),pt=(i,e,t)=>{let n=xt((t-i)/(e-i));return n*n*(3-2*n)},Jt=(i,e,t)=>i+(e-i)*t,Ot=(i=0,e=0,t=0)=>new z(i,e,t),jo=matchMedia("(pointer: coarse)").matches,td=matchMedia("(prefers-reduced-motion: reduce)").matches,nd=0,xi=(i=1)=>{nd+=i;let e=Di("#load i");e&&(e.style.transform=`scaleX(${Math.min(1,nd/22)})`)},rd=()=>{Ll.classList.add("flat","ready")},Yo=[.262,.392,.532,.668],Ni=[[0,24,7,8.6,0,.1,34,0,0],[.045,30,5,6.4,0,0,34,0,0],[.068,62,7,10,0,.6,38,0,0],[.092,128,3,9.5,0,.8,40,0,.28],[.112,142,2,12,0,1.6,44,0,.1],[.135,74,-4,15,0,.6,46,0,0],[.165,34,7,14,0,0,46,0,.3],[.195,-52,9,11.5,0,0,44,0,-.3],[.222,-8,7,13,0,.5,46,0,0],[.25,0,5,11,0,.6,50,0,0],[.272,0,5,9.5,0,.4,54,0,0],[.3,30,4,9.6,0,.5,44,0,.36],[.33,66,2,8.6,0,.3,42,0,.34],[.356,-22,18,11.5,0,-.5,48,0,0],[.38,0,6,11,0,.6,50,0,0],[.402,0,5,9.5,0,.4,54,0,0],[.43,-28,7,14,0,1.6,50,0,-.34],[.465,-64,3,12,0,1.4,46,0,-.32],[.495,18,24,17,0,-.5,50,0,0],[.52,0,6,11,0,.6,50,0,0],[.542,0,5,9.5,0,.4,54,0,0],[.57,32,15,14,0,-.4,44,0,.34],[.605,74,7,12,0,0,40,0,.32],[.632,-14,26,16,0,-.5,48,0,0],[.656,0,7,11,0,.6,50,0,0],[.68,-10,8,10.5,0,.4,52,0,0],[.708,-58,9,8.6,0,.1,40,0,-.32],[.745,-106,7,8.2,0,.1,38,0,-.32],[.775,-152,6,8.8,0,.7,40,0,0],[.803,-174,3,7.4,0,1,44,0,0],[.815,-176,3,6.6,0,1,44,0,0],[.835,18,8,17,0,0,46,0,0],[.87,-36,5,14,0,0,44,0,0],[.905,6,6,13,0,.5,46,0,0],[.945,0,3.5,14.5,0,-1,40,0,0],[1,0,3,14.5,0,-1.1,40,0,0]],id=Ni.map((i,e)=>{let t=Ni[Math.max(0,e-1)],n=Ni[Math.min(Ni.length-1,e+1)];return i.map((s,r)=>r?(n[r]-t[r])/(n[0]-t[0]):0)});function _v(i){let e=0;for(;e<Ni.length-2&&Ni[e+1][0]<=i;)e++;let t=Ni[e],n=Ni[e+1],s=n[0]-t[0],r=xt((i-t[0])/s),a=r*r,c=a*r;return t.map((o,l)=>(2*c-3*a+1)*o+(c-2*a+r)*s*id[e][l]*.8+(3*a-2*c)*n[l]+(c-a)*s*id[e+1][l]*.8)}var sd=(i,e)=>{let t=i-e;if(t<-.056||t>.022)return null;let n=[[-.056,330],[-.04,78],[-.026,50],[-.014,38],[-.004,9],[0,0],[.008,-13],[.022,-46]],s=0;for(;s<n.length-2&&n[s+1][0]<=t;)s++;let r=n[s],a=n[s+1],c=(t-r[0])/(a[0]-r[0]);return Jt(r[1],a[1],s===0?1-(1-c)**3:c)};async function yv(){let i=Di("#c"),e=new Fo({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,depth:!1}),t=e.getContext();if(!t.getExtension("EXT_color_buffer_float")&&!t.getExtension("EXT_color_buffer_half_float"))throw 0;e.autoClear=!1,e.outputColorSpace=Gi,at.enabled=!1,t.getExtension("OES_texture_float_linear");let n=t.getExtension("WEBGL_debug_renderer_info"),s=n?String(t.getParameter(n.UNMASKED_RENDERER_WEBGL)):"";if(/swiftshader|llvmpipe|basic render/i.test(s)&&!Il.has("soft"))throw 0;let r=Il.has("tier")?+Il.get("tier"):jo?0:/intel|uhd|iris|radeon\(tm\) graphics|vega/i.test(s)?1:2,a=[{px:1e6,msaa:2,fur:20,lodF:1,puff:22,drops:160,sparks:300,steps:44,vol:.4,sh:512,lod:1},{px:15e5,msaa:4,fur:28,lodF:1,puff:28,drops:260,sparks:500,steps:56,vol:.4,sh:1024,lod:1},{px:38e5,msaa:4,fur:46,lodF:0,puff:44,drops:420,sparks:900,steps:84,vol:.5,sh:2048,lod:0}][r],c="a/",o=(N,J={})=>new Promise((ce,ue)=>{let ge=new Image;ge.onload=()=>{if(J.raw)return xi(),ce(ge);let me=new Qt(ge);me.flipY=!1,me.premultiplyAlpha=!1,me.generateMipmaps=J.mip!==!1,me.minFilter=me.generateMipmaps?$t:ft,me.magFilter=ft,me.wrapS=me.wrapT=J.wrap?Ft:Pn,me.anisotropy=8,me.needsUpdate=!0,xi(),ce(me)},ge.onerror=ue,ge.src=N}),l=N=>fetch(c+N).then(J=>{if(!J.ok)throw 0;return J.arrayBuffer()}).then(J=>(xi(3),J)),[u,p,d,v,b,R,g,m]=await Promise.all([l("chin.bin?v=2"),o(c+"peaks_h.webp",{raw:1}),o(c+"peaks_n.webp",{mip:!1}),o("../a/n.webp",{raw:1}),...["tp","mp","ft","pl"].map(N=>o(c+N+".webp")),document.fonts?.ready]),_=(()=>{let N=document.createElement("canvas");N.width=v.width,N.height=v.height;let J=N.getContext("2d",{willReadFrequently:!0});J.drawImage(v,0,0);let ce=J.getImageData(0,0,N.width,N.height).data,ue=new Uint8Array(64**3*2);for(let me=0;me<64;me++)for(let Ce=0;Ce<64;Ce++)for(let Ue=0;Ue<64;Ue++){let ot=(me*64+Ce)*64+Ue;for(let ut=0;ut<2;ut++)ue[ot*2+ut]=ce[((ut*512+(me>>3)*64+Ce)*N.width+(me&7)*64+Ue)*4]}let ge=new Vi(ue,64,64,64);return ge.format=bn,ge.type=Gt,ge.minFilter=$t,ge.generateMipmaps=!0,ge.magFilter=ft,ge.wrapS=ge.wrapT=ge.wrapR=Ft,ge.unpackAlignment=1,ge.needsUpdate=!0,ge})(),y=N=>({value:N}),x={uT:y(0),uFlow:y(0),uFire:y(0),uHeat:y(0),uCam:y(Ot()),uSunD:y(Ot(0,1,0)),uSunC:y(Ot()),uUp:y(Ot()),uDn:y(Ot()),uFogC:y(Ot()),uFogK:y(new ht),uFireP:y(Ot()),uFireD:y(Ot(0,0,-1)),uGate:y(Ot(0,0,-1e5)),uRes:y(new We),uSide:y(0),uMirror:y(-999),uMirX:y(-999),uShadow:y(0),uShM:y(new dt),uShT:y(null),uShOn:y(1),uNoise:y(_),uIVP:y(new dt),uVP:y(new dt),uDrag:y(Ot()),uTouch:y(new ht(0,0,0,-1)),uMus:y(null)},w=await Tu(u),M=new Ho(w);M.play("Idle"),xi();let f=wu(e,d,4,1024),S=await Vu(p),C=Au(w,M,x,e,{lod:a.lodF,layers:a.fur,few:r?10:7,ground:.6});xi();let A={uMain:y(null),uVol:y(null),uDepL:y(null),uDep:y(null),uNF:y(new We(.25,6e3)),uVolS:y(new We),uHasV:y(0),uCl:y(null),uHasC:y(0)},P=Cu(x,_,A.uDep,a.puff,a.drops),I=new pn;I.matrixAutoUpdate=!1;let D=Wu(x,S,f,r);I.add(D.root,C,P.root);let B=new Go(x,a.sparks);I.add(B.so);let U=new un(45,1,.25,6e3),G=new Ko,k={U:x,tier:r,touch:jo,renderer:e,scene:I,cam:U,pic:o,base:c,tick:xi,noise:_,H:S,hn:f,sound:G,fire:B,chin:M,puff:P,V:Ot,peaks:D,fsq:D.root.children[0].geometry},X=await ed(k);X.forEach(N=>{N.root&&!N.root.parent&&I.add(N.root)});let K=[[b,11.2,25.1,[.35,.55,1.6]],[R,11.2,24.9,[.25,1.1,.75]],[g,11.4,24.8,[.3,1.2,1.25]],[m,30,13.6,[1.6,.85,.22]]].map(([N,J,ce,ue])=>{let ge=Lu(x,{w:J,h:ce,app:N,tint:ue});return I.add(ge.root),ge}),ne=Zt,ve={minFilter:ft,magFilter:ft,type:ne,depthBuffer:!1,generateMipmaps:!1},se=(N,J,ce={})=>new Ut(Math.max(2,N|0),Math.max(2,J|0),{...ve,...ce}),W=null,$=0,oe=0,ie=1,de=new Ut(a.sh,a.sh,{minFilter:vt,magFilter:vt,depthTexture:new Nn(a.sh,a.sh,En)});x.uShT.value=de.depthTexture;let re=new Ss(-7,7,7,-7,.1,40),Re=k.fsq,Ve=new pn,pe=new Je(Re);pe.frustumCulled=!1,Ve.add(pe);let Ie=new mn,ze=(N,J)=>{pe.material=N,e.setRenderTarget(J),e.render(Ve,Ie)},je=Du(A),Wt=Nu(A),Tt={uSrc:y(null)},ln=Fu(Tt),bt={uSrc:y(null),uPx:y(new We),uFirst:y(0)},vn=Uu(bt),Bt={uSrc:y(null),uPx:y(new We),uAmt:y(1)},tn=Ou(Bt),At={...x,uSrc:y(null),uBloom:y(null),uFadeIn:y(0),uAsp:y(1),uExpo:y(1),uBloomK:y(.09),uRush:y(0),uRushC:y(new We(.5,.5)),uLow:y(0),uWipe:y(0),uFx:y(r?1:0),uCap:y(new We),uGrade:y(Ot(1,1,1))},hn=Bu(At),O=new nt({glslVersion:st,vertexShader:Xt,fragmentShader:Gu(a.steps),uniforms:{...D.own,uDep:A.uDep,uSea:y(1)},depthTest:!1,depthWrite:!1});function nn(N){let J=innerWidth,ce=innerHeight,ue=Math.min(devicePixelRatio||1,2),ge=ue*Math.min(1,Math.sqrt(a.px/(J*ce*ue*ue)))*ie,me=Math.round(J*ge),Ce=Math.round(ce*ge);if(W&&W.w===me&&W.h===Ce&&!N)return;$=J,oe=ce,W&&W.all.forEach($e=>{$e.depthTexture?.dispose(),$e.dispose()}),e.setPixelRatio(1),e.setSize(me,Ce,!1);let Ue=$e=>se(me,Ce,{samples:$e,depthBuffer:!0,depthTexture:new Nn(me,Ce,en)});W={w:me,h:Ce,main:Ue(a.msaa),next:Ue(r>1?2:0),lin:se(me,Ce,{format:mi,type:t.getExtension("EXT_color_buffer_float")?en:Zt,minFilter:vt,magFilter:vt}),vol:se(me*a.vol,Ce*a.vol),cl:se(me*a.vol,Ce*a.vol),hdr:se(me,Ce),hdrN:se(me,Ce),mir:se(me*.5,Ce*.5,{depthBuffer:!0}),bl:[]};let ot=me,ut=Ce;for(let $e=0;$e<6;$e++)ot>>=1,ut>>=1,W.bl.push([se(ot,ut),se(ot,ut)]);W.all=[W.main,W.next,W.lin,W.vol,W.cl,W.hdr,W.hdrN,W.mir,...W.bl.flat()],U.aspect=J/ce,At.uAsp.value=J/ce,X.forEach($e=>$e.size?.(W))}let wt=N=>{let J=N.pal;x.uSunD.value.copy(J.sunD),x.uSunC.value.copy(J.sunC),x.uUp.value.copy(J.up),x.uDn.value.copy(J.dn),x.uFogC.value.copy(J.fogC),x.uFogK.value.set(J.fogK,J.fogS||0,0,0),x.uFlow.value=N.flow},Et=N=>{X.forEach(J=>{J.root.visible=J.root===N.root})},xe=new lt(0);function Dt(N,J,ce,ue,ge){N.before?.(h),wt(N),Et(N);let me=ue===0||h.cross;if(C.visible=P.root.visible=me,x.uSide.value=ue,x.uRes.value.set(W.w,W.h),N.mirrors){let Ue=N.mirrorX!==void 0?x.uMirX:x.uMirror;Ue.value=N.mirrorX??N.mirror,N.solo?.(!0),C.thin(!0),P.twin.visible=!0;let ot=[0,K.map(ut=>ut.root.visible)];K.forEach(ut=>{ut.root.visible=!1}),x.uRes.value.set(W.mir.width,W.mir.height),e.setRenderTarget(W.mir),e.setClearColor(xe,0),e.clear(),e.render(I,U),Ue.value=-999,x.uRes.value.set(W.w,W.h),N.solo?.(!1),C.thin(!1),P.twin.visible=!1,K.forEach((ut,$e)=>{ut.root.visible=ot[1][$e]}),N.mirrors.value=W.mir.texture}ge?(J.scissorTest=!0,J.scissor.set(...ge),J.viewport.set(0,0,W.w,W.h)):J.scissorTest=!1,e.setRenderTarget(J),e.setClearColor(xe,1),e.clear(),e.render(I,U),J.scissorTest=!1,A.uMain.value=J.texture,A.uDep.value=J.depthTexture,A.uHasV.value=N.vol?1:0;let Ce=me&&h.puff>.01?Ke():null;if(A.uHasC.value=Ce?1:0,(N.vol||Ce)&&(ze(je,W.lin),A.uDepL.value=W.lin.texture,A.uVolS.value.set(W.vol.width,W.vol.height)),N.vol){if(x.uRes.value.set(W.vol.width,W.vol.height),O.uniforms.uSea.value=N.vol,ge){let Ue=W.vol.width/W.w;W.vol.scissorTest=!0,W.vol.scissor.set(ge[0]*Ue,ge[1]*Ue,ge[2]*Ue+2,ge[3]*Ue+2)}ze(O,W.vol),W.vol.scissorTest=!1,x.uRes.value.set(W.w,W.h),A.uVol.value=W.vol.texture}Ce&&(e.setRenderTarget(W.cl),e.setClearColor(xe,1),e.clear(),W.cl.scissorTest=!0,W.cl.scissor.set(...Ce),ze(P.mat,W.cl),W.cl.scissorTest=!1,A.uCl.value=W.cl.texture),ze(Wt,ce),C.visible=P.root.visible=!0}let He=Ot(),Ke=()=>{let N=P.pos,J=3.5*N.w;He.set(N.x,N.y,N.z).applyMatrix4(U.matrixWorldInverse);let ce=-He.z,ue=W.cl.width,ge=W.cl.height;if(ce<-J)return null;if(ce<J*1.05)return[0,0,ue,ge];let me=J/Math.sqrt(ce*ce-J*J)*1.08,Ce=U.projectionMatrix.elements,Ue=Ce[0]*He.x/ce-Ce[8],ot=Ce[5]*He.y/ce-Ce[9],ut=Ce[0]*me,$e=Ce[5]*me*.72,yt=xt((Ue-ut)*.5+.5),St=xt((Ue+ut)*.5+.5),Bn=xt((ot-$e)*.5+.5),ri=xt((ot+$e)*.5+.5);return St<=yt||ri<=Bn?null:[yt*ue|0,Bn*ge|0,Math.ceil((St-yt)*ue)+1,Math.ceil((ri-Bn)*ge)+1]},h={p:0,sp:0,t:0,px:0,py:0,mx:0,my:0,tx:0,ty:0,hold:0,rain:0,glow:0,vel:0,bank:0,pos:Ot(),yaw:0,pitch:0,air:0,w:0,cross:!1,kind:"",gd:null,gi:-1,wipe:0,rush:0,turn:-1.8,cp:Ot(),puff:1,stroke:0,wind:Ot(),scale:2.5};k.S=h;let T=N=>{if(N>.812)return 5;for(let J=Yo.length-1;J>=0;J--)if(N>Yo[J]-.03){let ce=sd(N,Yo[J]);return ce===null||ce<1.6-h.camz?J+1:J}return 0},H=N=>Math.atan2(Math.sin(N),Math.cos(N));h.camz=10;let j=Ot(),Q=Ot(),be=Ot(),Se=new dt,ee=new Ln,te=new fn,_e=new dt().makeRotationY(Math.PI),Pe=Ot(1,1,1),L=.058,Z=.114,ae=1,fe=.5,we=1.2,le="",Oe=0;function he(N){let J=h.sp,ce=h.w,ue;if(Oe+=N,J<L?ue="sleep":J<Z?ue="wake":ce===4?ue=J>.783?"gaze":h.gd!==null&&h.gd>-h.camz-1?"ride":"walk":ue="ride",ce===5&&J>.915&&(ue="hover"),ue!==le){let ge=le;le=h.kind=ue,Oe=0,ue==="sleep"&&M.play("Idle",.8,{rate:.4}),ue==="wake"&&(M.play("Idle",.6,{rate:1}),ge&&G.wake?.()),ue!=="sleep"&&ue!=="wake"&&M.play("Idle",.8,{rate:1})}if(ue==="walk"){let ge=h.air<.02?"Walk":"Idle";ge!==M.now.name&&M.play(ge,.7,{rate:ge==="Walk"?X[4].walk:1})}h.ground=ue==="sleep"||ue==="wake"||ue==="walk"||ue==="gaze",ce===4&&h.ground?h.air=Math.min(h.air,1-pt(.1,2.3,Oe)):h.air+=((h.ground?0:1)-h.air)*(1-Math.exp(-N*(ce===4||h.gi===3?6:1.7))),h.step=ue==="walk"&&M.now.name==="Walk"?pt(0,1,M.now.w):0}function Qe(N){h.t+=N,x.uT.value=h.t%3600;let J=h.sp;h.sp+=(h.p-h.sp)*(1-Math.exp(-N*4.5)),Math.abs(h.p-h.sp)<1e-5&&(h.sp=h.p),h.vel+=((h.sp-J)/Math.max(N,.001)-h.vel)*(1-Math.exp(-N*6));let ce=h.sp;h.gd=null,h.gi=-1,Yo.forEach((Ct,Pt)=>{let Vs=sd(ce,Ct);Vs!==null&&(h.gd=Vs,h.gi=Pt)}),h.w=T(ce);let ue=X[h.w];he(N),h.lift=h.w===3&&h.gi===3?Jt(ue.lift,X[4].lift,pt(170,34,h.gd)):ue.lift||0,h.mx+=(h.tx-h.mx)*(1-Math.exp(-N*2.6)),h.my+=(h.ty-h.my)*(1-Math.exp(-N*2.6)),h.hold+=((h.down?1:0)-h.hold)*(1-Math.exp(-N*5)),h.rain+=((h.hold>.35&&ce>L?1:0)-h.rain)*(1-Math.exp(-N*3.5)),h.glow+=((h.down?1:0)-h.glow)*(1-Math.exp(-N*2.2)),h.stroke=Math.max(0,h.petting?Math.min(1.3,h.stroke+N*5):h.stroke-N*.9);let ge=innerWidth>innerHeight,me=h.gd!==null?pt(60,14,Math.abs(h.gd)):0,Ce=h.air,Ue=ge?1:1-pt(.89,.93,ce),ot=h.mx*(ge?3.6:1.9)*Ce*(1-me)*Ue,ut=h.my*1.6*Ce*(1-me),$e=Math.sin(h.t*.31)*.8*Ce*(1-me)*Ue,yt=Math.sin(h.t*.62+1)*.42*Ce,St=_v(ce);ge||(h.small=1-.22*pt(.89,.93,ce),St[5]-=2.9*pt(.9,.945,ce),St[2]+=7*(1-pt(.1,.13,ce)));let Bn=h.pos.x,ri=h.pos.y,Hs=be.set(ot+$e,St[7]+ut+yt+(h.w===4?ue.floor*(1-Ce):0)+h.lift*Ce,0);h.w===0&&h.ground?Hs.set(0,ue.nest,0):h.w===0&&(Hs.y+=ue.fall(ce)),h.jump!==h.w&&(h.pos.y=Hs.y,h.jump=h.w),h.pos.x+=(Hs.x-h.pos.x)*(1-Math.exp(-N*2)),h.pos.y+=(Hs.y-h.pos.y)*(1-Math.exp(-N*(h.ground?12:h.gi===3?5:2))),h.w===4&&(h.pos.y=Math.max(h.pos.y,ue.floor+(h.ground?1.1:h.lift-.25)*Ce));let zr=(h.pos.x-Bn)/Math.max(N,.001),Dl=(h.pos.y-ri)/Math.max(N,.001);h.bank+=(xt(-zr*.05,-.28,.28)*Ce-h.bank)*(1-Math.exp(-N*3)),h.yaw+=(xt(-zr*.05,-.4,.4)-h.yaw)*(1-Math.exp(-N*3)),h.pitch+=(xt(Dl*.03,-.2,.2)*Ce-h.pitch)*(1-Math.exp(-N*3));let Xn=St[1]*Math.PI/180,ns=H(Xn+Math.PI),Qo=h.side??1,ec=le==="sleep"?.55:.62;Math.abs(H(ns+Qo*ec))>Math.abs(H(ns-Qo*ec))+.5&&(h.side=-Qo);let is=H(ns+(h.side??1)*ec);le==="walk"?is=0:le==="gaze"||le==="hover"?is=H(ns+(le==="hover"?.42*Math.sin(h.t*.12):.12)):le==="ride"&&(is=xt(is,-2.3,2.3)*(1-pt(70,34,h.gd===null?999:Math.abs(h.gd))*.9)),h.snap&&(h.turn=is),h.turn=H(h.turn+H(is-h.turn)*(1-Math.exp(-N*(le==="sleep"?.4:1.5)))),te.setFromEuler(ee.set(h.pitch,h.yaw*Ce,h.bank,"YXZ")),M.world.compose(h.pos,te,Pe.setScalar(h.scale*(h.small||1))).multiply(Se.makeRotationY(h.turn)).multiply(_e),Pe.set(1,1,1);let Nl=(ae*(h.small||1)+.05*Math.sin(h.t*1.24+.6))*Ce;M.world.elements[13]-=Nl,M.sleep+=((le==="sleep"?1:0)-M.sleep)*(h.snap?1:1-Math.exp(-N*(le==="sleep"?1.2:1.7))),M.shut=Math.min(1,h.stroke*1.3);let ad=xt(H(ns-h.turn),-1.15,1.15)*(le==="walk"?.55:.88),od=ad+h.mx*-.35*Math.cos(H(ns-h.turn)),cd=-h.my*.35-.12+(le==="gaze"?-.05:0)-.2*Math.min(1,h.stroke);M.wander(N,{x:xt(od,-1.15,1.15),y:xt(cd,-.6,.45)},{snap:h.snap,stay:h.stroke>.15||h.down,home:h.t-(h.seen??-9)<1.6?.75:me>.5?.6:.34}),M.ears+=(xt(Math.abs(h.vel)*5+h.rush*.8+Math.min(1,h.stroke)*.8)-M.ears)*(1-Math.exp(-N*4)),M.tail=h.yaw*.8,M.update(N);let Gs=le==="hover"?6:h.w===4?h.ground?ue.pace*h.step+6*Ce*Ce:6:h.ground?0:(15+(h.w===0&&le==="ride"?30*pt(9,3,Oe):0))*pt(.3,2.6,le==="ride"&&h.w===0?Oe:9),Hr=h.gd!==null&&h.gd>-12?Jt(1,.45,me):1;X.forEach((Ct,Pt)=>{(Pt===h.w||Pt===h.w+1)&&(Ct.flow=((Ct.flow||0)+Gs*Hr*N*(Ct.rate||1)+Math.max(0,ce-J)*(Pt===h.w&&!(h.w===0&&h.ground)&&h.w!==4?1300:0))%(Pt?4800:1e9)),Pt||(Ct.flow>4800&&(Ct.flow-=2400,Ct.gone=!0),ce<Z&&(Ct.gone=!1))}),h.wind.set(0,0,Gs*.22),(ce<L+.03||h.w===0&&h.ground)&&(X[0].flow=0);let tc=pt(.004,.056,ce),Gr=pt(.094,Z,ce),Fl=h.pos.y-Nl;if(le==="sleep"||le==="wake"){{let Ct=Jt(44,5.6,tc),Pt=Jt(-7,2.9,tc);j.set(-Math.sin(Xn)*Ct+Math.cos(Xn)*Pt,Jt(8.5,2.9,tc)+Math.sin(h.t*.7)*.25,-Math.cos(Xn)*Ct-Math.sin(Xn)*Pt)}j.x=Jt(j.x,0,Gr),j.y=Jt(j.y,-fe-.3,Math.sqrt(Gr))-1.6*Math.sin(Math.PI*Gr),j.z=Jt(j.z,0,Gr),j.y+=Fl}else if(le==="walk"||le==="gaze"){let Ct=pt(.783,.806,ce),Pt=le==="walk"?pt(0,3.4,Oe):1;if(j.set(-Math.sin(Xn)*3.6+Math.cos(Xn)*2.6,4+Math.sin(h.t*.7)*.2,-Math.cos(Xn)*3.6-Math.sin(Xn)*2.6),le==="gaze"&&j.lerp(Q.copy(U.position).sub(h.pos).multiplyScalar(.62),Ct),j.add(h.pos),Pt<1){let Vs=h.lift-ae-fe;Q.set(Jt(h.pos.x,.3,Pt),Jt(Vs,Vs+.5,Pt),Jt(0,-5,Pt)),j.y=Jt(Q.y,j.y,Pt),j.x=Jt(Q.x,j.x,Pt*Pt),j.z=Jt(Q.z,j.z,Pt)}}else if(j.set(h.pos.x,Fl-fe*(h.small||1),h.pos.z),h.w===4||h.gi===3&&h.gd<26){let Ct=1-pt(.45,.97,Ce);j.z-=4.5*Ct,j.y=Math.max(j.y,X[4].floor+1.35+.8*Ct)}let ld=h.snap?1:1-Math.exp(-N*(le==="ride"||le==="hover"?4+60*Ce*Ce:le==="walk"&&Oe<3.4?9:2.2));h.cp.lerp(j,ld),h.w!==h.cw&&(Math.abs(h.cp.y-j.y)>8&&h.cp.copy(j),h.cw=h.w),P.pos.set(h.cp.x,h.cp.y,h.cp.z,we*(h.small||1)),P.own.uTrail.value.set(xt(zr*.05,-.5,.5),xt(Dl*.05,-.4,.4),Gs*Hr*.02+xt(Math.abs(h.vel)*6)*.5),P.own.uHeart.value=.55+.1*Math.sin(h.t*1.3)+1.5*h.glow,x.uFire.value=.1+.015*Math.sin(h.t*1.3)+.22*h.glow,x.uFireP.value.set(h.cp.x,h.cp.y-.4,h.cp.z),x.uFireD.value.set(0,0,0),x.uDrag.value.copy(h.pos),x.uHeat.value=0;{let Ct=h.w===0&&ce<Z+.03?1-pt(.09,Z+.03,ce):0;C.own.uFill.value.set(.08+.3*Ct,.08+.2*Ct,.09+.18*Ct)}C.own.uWind.value.set(xt(-zr*.05,-.4,.4),.05,xt(Gs*Hr*.018+Math.abs(h.vel)*5,0,.75)*Ce);let hd=h.w?ue.floor??-30:-1e4;for(let[Ct,Pt]of P.step(N,h.rain,hd,Gs*Hr*(ue.rate||1)*.55))ue.drop?.(Ct,Pt);Math.random()<N*(2.2+9*h.glow)&&(j.set(h.cp.x+(Math.random()-.5)*4.2,h.cp.y+(Math.random()-.7)*1.6,h.cp.z+(Math.random()-.5)*3.2),B.spark(j,Ot((Math.random()-.5)*.5,.3+Math.random()*.5,.4),2.5+Math.random()*3.5,.012+Math.random()*.014,.8)),B.update(N,h.wind,h.t);let ud=(ge?1:Jt(1.32,1.2,pt(.9,1,ce)))*Jt(.94,ce>.9?Jt(.9,1,pt(.9,.945,ce)):.9,pt(Z,.15,ce)),Ul=Xn-h.mx*.1,nc=St[2]*Math.PI/180+h.my*.05,ic=Math.max(St[3]*ud,ge||h.ground?0:10.5);j.set(h.pos.x*.72+St[4],h.pos.y+St[5]*.6+(h.ground?Jt(.62,1.3,pt(.04,.09,ce)):0)-(h.w===5?0:.35*Ce),h.pos.z),(h.cy===void 0||h.snap)&&(h.cy=j.y,h.cx=j.x),h.cy+=(j.y-h.cy)*(1-Math.exp(-N*5)),h.cx+=(j.x-h.cx)*(1-Math.exp(-N*4)),h.cy=xt(h.cy,j.y-1.3,j.y+1.3),h.cx=xt(h.cx,j.x-1.6,j.x+1.6),j.y=h.cy,j.x=h.cx,Q.set(j.x+Math.sin(Ul)*Math.cos(nc)*ic,j.y+Math.sin(nc)*ic,j.z+Math.cos(Ul)*Math.cos(nc)*ic);let sc=ue.low?.(Q);sc!==void 0&&Q.y<sc&&(Q.y=sc),U.position.copy(Q),U.up.set(Math.sin(h.bank*.12),1,0),U.lookAt(j),U.fov=St[6]*(ge?1:1.18)+h.rush*5,U.updateProjectionMatrix();let dd=St[8]*(ge?xt(($/oe-1)/.6):0),fd=ge?0:.16;U.projectionMatrix.elements[8]=-dd,U.projectionMatrix.elements[9]=-fd,U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.updateMatrixWorld(),h.camz=Q.z,x.uCam.value.copy(U.position),x.uVP.value.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),x.uIVP.value.copy(x.uVP.value).invert();let pd=h.gd!==null?pt(30,6,h.gd)*pt(-24,-8,h.gd):0;h.rush+=(pd*xt(.1+Math.abs(h.vel)*3,0,.4)-h.rush)*(1-Math.exp(-N*5)),h.gi!==h.said&&h.gd!==null&&h.gd<9&&h.gd>-4&&(h.said=h.gi,G.door?.()),h.wipe=pt(.793,.811,ce)*(1-pt(.813,.834,ce)),X.forEach((Ct,Pt)=>{(Pt===h.w||Pt===h.w+1||Pt===5&&ce>.78)&&Ct.update?.(N,h)}),h.cross=h.gd!==null&&h.gd<9,G.update?.(N,h)}let Fe=N=>{j.set(h.pos.x,h.pos.y-ae*h.air+1.35,h.pos.z).sub(N.o);let J=j.dot(N.d);return J<0||le==="sleep"&&h.sp<.02||j.addScaledVector(N.d,-J).length()>1.55?!1:(G.purr?.(),!0)};function Ee(){let N=X[h.w].pal.sunD;j.copy(h.pos),j.y+=.4,re.position.copy(j).addScaledVector(N,20),re.up.set(0,1,.01),re.lookAt(j),re.updateMatrixWorld(),x.uShM.value.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse);let J=I.children.map(ce=>ce.visible);I.children.forEach(ce=>{ce.visible=ce===C}),x.uShadow.value=1,x.uSide.value=0,C.thin(!0),e.setRenderTarget(de),e.clear(),e.render(I,re),x.uShadow.value=0,C.thin(!1),I.children.forEach((ce,ue)=>{ce.visible=J[ue]})}let Ge=Ot();function kt(N){let J=1,ce=1,ue=-1,ge=-1,me=!1;for(let[Ce,Ue]of[[-1,-1],[1,-1],[1,1],[-1,1]])Ge.set(Ce*N.w/2,Ue*N.h/2,0).applyMatrix4(N.root.matrixWorld),Ge.z>h.camz-.4&&(me=!0),Ge.applyMatrix4(x.uVP.value),J=Math.min(J,Ge.x),ce=Math.min(ce,Ge.y),ue=Math.max(ue,Ge.x),ge=Math.max(ge,Ge.y);return me?[0,0,W.w,W.h]:(J=xt((J*.5+.5)*W.w-2,0,W.w)|0,ce=xt((ce*.5+.5)*W.h-2,0,W.h)|0,[J,ce,Math.ceil(xt((ue*.5+.5)*W.w+2,0,W.w))-J,Math.ceil(xt((ge*.5+.5)*W.h+2,0,W.h))-ce])}function xn(){K.forEach((ge,me)=>{if(ge.root.visible=!1,me===h.gi&&h.gd>-h.camz-2){ge.root.visible=!0;let Ce=pt(20,120,h.gd);ge.root.position.set(0,h.lift+(me===3?.9:.6)+Ce*3,-h.gd),ge.root.rotation.set(Math.sin(h.t*.4)*.02*Ce,Math.sin(h.t*.31+me)*.05*Ce+Ce*(me%2?-.5:.5),Math.sin(h.t*.27)*.015*Ce),ge.root.updateMatrixWorld(),ge.su.uOpen.value=pt(40,10,h.gd),ge.root.scale.setScalar(1)}}),Or(),x.uGate.value.set(0,0,h.gd===null?-1e5:-h.gd),Ee();let N=K[h.gi],J=N&&N.root.visible&&N.su.uOpen.value>.001&&h.w===h.gi;if(J){let ge=kt(N);N.su.uHas.value=1,N.root.visible=!1,Dt(X[h.w+1],W.next,W.hdrN,-1,ge[2]>1&&ge[3]>1?ge:[0,0,2,2]),N.root.visible=!0,N.su.uNext.value=W.hdrN.texture}Dt(X[h.w],W.main,W.hdr,J&&h.cross?1:0);let ce=W.hdr.texture;e.setClearColor(xe,1),W.bl.forEach(([ge],me)=>{bt.uSrc.value=ce,bt.uPx.value.set(1/(me?W.bl[me-1][0].width:W.w),1/(me?W.bl[me-1][0].height:W.h)),bt.uFirst.value=me?0:1,ze(vn,ge),ce=ge.texture});for(let ge=W.bl.length-1;ge>=0;ge--)Tt.uSrc.value=W.bl[ge][0].texture,ze(ln,W.bl[ge][1]),ge<W.bl.length-1&&(Bt.uSrc.value=W.bl[ge+1][1].texture,Bt.uPx.value.set(1/W.bl[ge+1][1].width,1/W.bl[ge+1][1].height),Bt.uAmt.value=.85,ze(tn,W.bl[ge][1]));let ue=X[h.w].pal;At.uSrc.value=W.hdr.texture,At.uBloom.value=W.bl[0][1].texture,At.uBloomK.value=ue.bloom??.055,At.uExpo.value=ue.expo??1.25,At.uGrade.value.copy(ue.grade||Pe),At.uRush.value=td?0:Math.max(1e-5,h.rush),At.uWipe.value=h.wipe,x.uRes.value.set(W.w,W.h),Br(),ze(hn,null)}let Fi=[...document.querySelectorAll("#dock > *")],Us=[[-14,.5,-14,.3,.47],[-8.3,.2,-17,.14,.49],[8.2,.2,-17,-.14,.49],[13.6,1.2,-14,-.3,.235]],Jo=[[-3,-4,-6,.1,.2],[0,-4,-6,0,.2],[3,-4,-6,-.1,.2],[0,-8.75,-6,0,.168]],es=!1;function Or(){let N=h.sp,J=h.w===5&&N>.88,ce=pt(.93,.955,N);if(J){let ue=innerWidth>innerHeight,ge=ue?Math.min(1,$/oe/1.72):1;K.forEach((me,Ce)=>{let Ue=pt(.885+Ce*.008,.932+Ce*.008,N),ot=(ue?Us:Jo)[Ce],ut=h.over===Ce?1:0;if(me.hv=(me.hv||0)+(ut-(me.hv||0))*.14,me.root.visible=!0,me.su.uOpen.value=0,me.su.uHas.value=0,me.root.scale.setScalar(ot[4]*(ue?ge:1)*(1+me.hv*.05)),me.root.position.set(ot[0]*ge,ot[1]-(1-Ue)*34+Math.sin(h.t*.7+Ce*1.7)*.22,ot[2]+me.hv*1.2),me.root.rotation.set(h.my*.05,ot[3]-h.mx*.1+Math.sin(h.t*.4+Ce)*.02,Math.sin(h.t*.5+Ce*2)*.012),me.root.updateMatrixWorld(),Fi[Ce]){Ge.set(0,-me.h/2,0).applyMatrix4(me.root.matrixWorld).applyMatrix4(x.uVP.value);let $e=(Ge.x*.5+.5)*innerWidth,yt=(.5-Ge.y*.5)*innerHeight;Ge.set(me.w/2,me.h/2,0).applyMatrix4(me.root.matrixWorld).applyMatrix4(x.uVP.value);let St=Math.abs((Ge.x*.5+.5)*innerWidth-$e),Bn=Math.abs(yt-(.5-Ge.y*.5)*innerHeight),ri=Fi[Ce].style;ri.width=St*2+"px",ri.paddingTop=Bn+"px",ri.transform=`translate3d(${$e-St}px,${yt-Bn}px,0)`,ri.opacity=ce}})}es!==(J&&ce>.02)&&(es=J&&ce>.02,Di("#dock").classList.toggle("on",es))}Fi.forEach((N,J)=>{N.addEventListener("pointerenter",()=>{h.over=J}),N.addEventListener("pointerleave",()=>{h.over=-1})});let On=[...document.querySelectorAll(".cap")].map(N=>({e:N,a:+N.dataset.a,b:+N.dataset.b,s:N.classList.contains("l")?0:N.classList.contains("r")?1:2})),Os=Di("#rail i"),bi=0;function Br(){let N=h.sp,J=[0,0,0];for(let ue of On){let me=(ue.a<=0?1:pt(ue.a,ue.a+.012,N))*(ue.b>=1?1:1-pt(ue.b-.012,ue.b,N));J[ue.s]=Math.max(J[ue.s],me),me!==ue.k&&(ue.k=me,ue.e.classList.toggle("on",me>.01),ue.e.style.opacity=me,ue.e.style.transform=`translate3d(0,${(1-me)*(N<(ue.a+ue.b)/2?26:-26)}px,0)`)}let ce=innerWidth>innerHeight;At.uCap.value.set(Math.max(1e-4,ce?J[0]*.7:0),Math.max(1e-4,ce?J[1]*.7:0)),At.uLow.value=Math.max(1e-4,J[2]*.62,ce?0:Math.max(...J)*.82),Os.style.transform=`scaleY(${N})`,X[h.w].caps?.(h)}let _i=()=>{h.p=xt(scrollY/Math.max(1,Ll.scrollHeight-innerHeight))};addEventListener("scroll",_i,{passive:!0});let Bs=N=>[N.clientX/innerWidth*2-1,1-N.clientY/innerHeight*2],ks=(N,J)=>{let ce=Ot(N,J,1).applyMatrix4(x.uIVP.value);return{o:U.position.clone(),d:ce.sub(U.position).normalize()}};k.rayAt=ks,addEventListener("pointermove",N=>{let[J,ce]=Bs(N);h.seen=h.t,h.nx=J,h.ny=ce,(N.pointerType==="mouse"||h.down)&&(h.tx=J,h.ty=ce)},{passive:!0});let Ui=0,kr=0,ts=0,zs=N=>N.target.closest?.("a, button, input");Di("#again")?.addEventListener("click",N=>{N.preventDefault(),scrollTo({top:0,behavior:"instant"})}),addEventListener("pointerdown",N=>{if(zs(N)||N.button)return;let[J,ce]=Bs(N);h.nx=J,h.ny=ce,Ui=performance.now(),kr=scrollY,clearTimeout(ts);let ue=ks(J,ce);Fe(ue)?(h.toy=1,h.petting=!0):X[h.w].tap?.(ue,h)&&(h.toy=1),h.petting||(h.toy&&X[h.w].keepTap?h.rub=!0:N.pointerType==="mouse"?h.down=!0:(h.tx=J*.8,ts=setTimeout(()=>{Math.abs(scrollY-kr)<6&&(h.down=!0)},170)))},{passive:!0});let $o=()=>{clearTimeout(ts),h.down=!1,h.toy=0,h.rub=!1,h.petting=!1,jo&&(h.tx=0,h.ty=0)};["pointerup","pointercancel","blur"].forEach(N=>addEventListener(N,$o)),addEventListener("contextmenu",N=>{zs(N)||N.preventDefault()}),addEventListener("keydown",N=>{N.repeat||X[h.w].key?.(N,h)||N.code==="KeyF"&&(h.down=!0)}),addEventListener("keyup",N=>{N.code==="KeyF"&&(h.down=!1)});let si=t.getExtension("EXT_disjoint_timer_query_webgl2"),qn=null,Zo=0,E=0,F=0,Y=0,V=0,q=60,ye=r?11.5:13;function Le(N){if(qn&&t.getQueryParameter(qn,t.QUERY_RESULT_AVAILABLE)){let ue=t.getQueryParameter(qn,t.QUERY_RESULT)/1e6;t.deleteQuery(qn),qn=null,ue>.2&&ue<300&&(E=E?E*.85+ue*.15:ue,F++)}else si||(E=E?E*.93+N*1e3*.07:N*1e3,F++);q--;let J=si?ye:21,ce=si?ye*.62:0;F>12&&q<0&&(E>J&&ie>.5||E<ce&&ie<1)&&(ie=xt(ie*xt(Math.sqrt((si?ye*.85:17)/E),.8,1.12),.5,1),q=45,F=0,E=0,nn())}function Me(N){V=requestAnimationFrame(Me);let J=Math.min(.05,Y?(N-Y)/1e3:1/60);Y=N,Le(J);let ce=!1;si&&!qn&&(qn=t.createQuery(),t.beginQuery(si.TIME_ELAPSED_EXT,qn),ce=!0),Qe(td?J*.6:J),bi=Math.min(1,bi+J/1.1),At.uFadeIn.value=bi*bi*(3-2*bi),xn(),ce&&t.endQuery(si.TIME_ELAPSED_EXT)}let Te=Di("#snd"),Be=N=>{try{localStorage.setItem("sound",N)}catch{}},ke=!0,it="",Ne=null;try{ke=localStorage.getItem("sound")!=="off"}catch{}let tt=()=>{let N=ke?G.live?"live":"ask":"off";N!==it&&(it=N,Te.className=N,Te.setAttribute("aria-pressed",N==="live"),Te.lastElementChild.textContent=N==="live"?"Sound on":N==="off"?"Sound off":jo?"Tap for sound":"Click for sound")},Rt=N=>{N&&(N.type==="pointerdown"||N.type==="keydown")&&(Ne=Te.contains(N.target)?it:null),ke&&!G.live&&G.enable(!0)};["pointerdown","pointerup","keydown","touchend"].forEach(N=>addEventListener(N,Rt,{capture:!0,passive:!0})),Te.addEventListener("click",()=>{ke=(Ne||it)!=="live",Ne=null,Be(ke?"on":"off"),G.enable(ke),tt()}),G.told=tt,tt(),document.addEventListener("visibilitychange",()=>{Y=0,G.rest(document.hidden)});let _t=0;addEventListener("resize",()=>{clearTimeout(_t),_t=setTimeout(()=>{nn(),_i()},120)}),i.addEventListener("webglcontextlost",N=>{N.preventDefault(),cancelAnimationFrame(V),rd()}),nn(),_i(),h.sp=h.p,Qe(1/60);let mt=new pn;C.thin(!1),C.children.forEach(N=>{N.visible=!0}),P.twin.visible=P.rain.visible=!0,[je,Wt,ln,vn,tn,hn,O,P.mat,...X.map(N=>N.vol)].forEach(N=>{N?.isMaterial&&mt.add(new Je(Re,N))});let zt=N=>new Promise(J=>setTimeout(J,N));e.setRenderTarget(W.main),await Promise.race([Promise.all([e.compileAsync(I,U),e.compileAsync(mt,Ie)]).catch(()=>{}),zt(9e3)]),C.thin(!1),P.twin.visible=!1;let De=new Uint8Array(4);xi(2);for(let N=0;N<X.length;N++)K.forEach(J=>{J.root.visible=!0}),P.rain.visible=!0,Ee(),Dt(X[N],W.next,W.hdrN,0,[0,0,2,2]),Dt(X[N],W.main,W.hdr,0,[0,0,2,2]),e.setRenderTarget(null),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,De),xi(1.2),await zt(0);On.forEach(N=>{N.e.classList.add("on"),N.e.style.opacity=.012}),Di("#dock").classList.add("on"),Fi.forEach(N=>{N.style.opacity=.012}),await zt(60);for(let N=0;N<4;N++)await Promise.race([new Promise(J=>requestAnimationFrame(J)),zt(200)]);Di("#dock").classList.remove("on"),On.forEach(N=>{N.k=-1}),xn(),xi(9),Ll.classList.add("ready"),setTimeout(Rt,300),V=requestAnimationFrame(Me)}yv().catch(i=>{rd()});export{Yo as GATES};
