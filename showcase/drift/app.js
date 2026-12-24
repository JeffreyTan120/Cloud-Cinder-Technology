/* three.js (MIT), meshoptimizer (MIT): licences.txt */
var ah=0,Dc=1,oh=2;var fr=1,ch=2,Rs=3,Ii=0,gn=1,yt=2,Ki=0,Cs=1,Nc=2,Fc=3,Uc=4,Nn=5;var ji=100,lh=101,hh=102,uh=103,dh=104,fh=200,Fn=201,ph=202,mh=203,pr=204,fi=205,gh=206,vh=207,xh=208,bh=209,_h=210,yh=211,Mh=212,Sh=213,wh=214,ga=0,va=1,xa=2,an=3,ba=4,_a=5,ya=6,Ma=7,Oc=0,Eh=1,Th=2,Qn=0,Bc=1,kc=2,zc=3,Hc=4,Gc=5,Vc=6,Wc=7;var qc=300,pi=301,Li=302,mr=303,gr=304,Lt=1e3,Cn=1001,Sa=1002,vt=1003,qa=1004;var Xc=1005;var ft=1006,Ah=1007;var Yt=1008;var Ot=1009,Kc=1010,jc=1011,Ps=1012,Xa=1013,En=1014,Qt=1015,Jt=1016,Ka=1017,ja=1018,Yi=1020,Yc=35902,Jc=35899,$c=1021,Zc=1022,Tn=1023,Yn=1026,ei=1027,mi=1028,Ya=1029,xn=1030,Ja=1031;var $a=1033,vr=33776,xr=33777,br=33778,_r=33779,Za=35840,Qa=35841,eo=35842,to=35843,no=36196,io=37492,so=37496,ro=37488,ao=37489,yr=37490,oo=37491,co=37808,lo=37809,ho=37810,uo=37811,fo=37812,po=37813,mo=37814,go=37815,vo=37816,xo=37817,bo=37818,_o=37819,yo=37820,Mo=37821,So=36492,wo=36494,Eo=36495,To=36283,Ao=36284,Mr=36285,Ro=36286;var Ys=2300,wa=2301,pa=2302,Ac=2303,Rc=2400,Cc=2401,Pc=2402;var Rh=3200;var Qc=0,Ch=1,gi="",Sn="srgb",Vi="srgb-linear",Js="linear",gt="srgb";var ma=7680;var Ph=519,Ih=512,Lh=513,Dh=514,el=515,Nh=516,Fh=517,tl=518,nl=519,Uh=35044,Wn=35048;var st="300 es",Pn=2e3,$s=2001;function vd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var xd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(xd.Float16Array=Float16Array);function bd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Oh(){let i=Zs("canvas");return i.style.display="block",i}var Ul={},ys=null;function il(...i){let e="THREE."+i.shift();ys?ys("log",e,...i):console.log(e,...i)}function Bh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=Bh(i);let e="THREE."+i.shift();if(ys)ys("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=Bh(i);let e="THREE."+i.shift();if(ys)ys("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function jn(...i){let e=i.join(" ");e in Ul||(Ul[e]=!0,We(...i))}function kh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zh={[ga]:ga,[xa]:ya,[ba]:ba,[an]:_a,[va]:va,[ya]:xa,[Ma]:Ma,[_a]:an},Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sc=Math.PI/180,Ea=180/Math.PI;function Sr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function _d(i,e){return(i%e+e)%e}function rc(i,e,t){return(1-t)*i+t*e}function Co(i){return Math.pow(2,Math.floor(Math.log2(i)))}function sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Md(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ge=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,c){let o=n[s+0],l=n[s+1],u=n[s+2],m=n[s+3],d=r[a+0],v=r[a+1],b=r[a+2],A=r[a+3];if(m!==A||o!==d||l!==v||u!==b){let g=o*d+l*v+u*b+m*A;g<0&&(d=-d,v=-v,b=-b,A=-A,g=-g);let p=1-c;if(g<.9995){let _=Math.acos(g),y=Math.sin(_);p=Math.sin(p*_)/y,c=Math.sin(c*_)/y,o=o*p+d*c,l=l*p+v*c,u=u*p+b*c,m=m*p+A*c}else{o=o*p+d*c,l=l*p+v*c,u=u*p+b*c,m=m*p+A*c;let _=1/Math.sqrt(o*o+l*l+u*u+m*m);o*=_,l*=_,u*=_,m*=_}}e[t]=o,e[t+1]=l,e[t+2]=u,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let c=n[s],o=n[s+1],l=n[s+2],u=n[s+3],m=r[a],d=r[a+1],v=r[a+2],b=r[a+3];return e[t]=c*b+u*m+o*v-l*d,e[t+1]=o*b+u*d+l*m-c*v,e[t+2]=l*b+u*v+c*d-o*m,e[t+3]=u*b-c*m-o*d-l*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,c=Math.cos,o=Math.sin,l=c(n/2),u=c(s/2),m=c(r/2),d=o(n/2),v=o(s/2),b=o(r/2);switch(a){case"XYZ":this._x=d*u*m+l*v*b,this._y=l*v*m-d*u*b,this._z=l*u*b+d*v*m,this._w=l*u*m-d*v*b;break;case"YXZ":this._x=d*u*m+l*v*b,this._y=l*v*m-d*u*b,this._z=l*u*b-d*v*m,this._w=l*u*m+d*v*b;break;case"ZXY":this._x=d*u*m-l*v*b,this._y=l*v*m+d*u*b,this._z=l*u*b+d*v*m,this._w=l*u*m-d*v*b;break;case"ZYX":this._x=d*u*m-l*v*b,this._y=l*v*m+d*u*b,this._z=l*u*b-d*v*m,this._w=l*u*m+d*v*b;break;case"YZX":this._x=d*u*m+l*v*b,this._y=l*v*m+d*u*b,this._z=l*u*b-d*v*m,this._w=l*u*m-d*v*b;break;case"XZY":this._x=d*u*m-l*v*b,this._y=l*v*m-d*u*b,this._z=l*u*b+d*v*m,this._w=l*u*m+d*v*b;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],c=t[5],o=t[9],l=t[2],u=t[6],m=t[10],d=n+c+m;if(d>0){let v=.5/Math.sqrt(d+1);this._w=.25/v,this._x=(u-o)*v,this._y=(r-l)*v,this._z=(a-s)*v}else if(n>c&&n>m){let v=2*Math.sqrt(1+n-c-m);this._w=(u-o)/v,this._x=.25*v,this._y=(s+a)/v,this._z=(r+l)/v}else if(c>m){let v=2*Math.sqrt(1+c-n-m);this._w=(r-l)/v,this._x=(s+a)/v,this._y=.25*v,this._z=(o+u)/v}else{let v=2*Math.sqrt(1+m-n-c);this._w=(a-s)/v,this._x=(r+l)/v,this._y=(o+u)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=t._x,o=t._y,l=t._z,u=t._w;return this._x=n*u+a*c+s*l-r*o,this._y=s*u+a*o+r*c-n*l,this._z=r*u+a*l+n*o-s*c,this._w=a*u-n*c-s*o-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=this.dot(e);c<0&&(n=-n,s=-s,r=-r,a=-a,c=-c);let o=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);o=Math.sin(o*l)/u,t=Math.sin(t*l)/u,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ol.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ol.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,c=e.z,o=e.w,l=2*(a*s-c*n),u=2*(c*t-r*s),m=2*(r*n-a*t);return this.x=t+o*l+a*m-c*u,this.y=n+o*u+c*l-r*m,this.z=s+o*m+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,c=t.y,o=t.z;return this.x=s*o-r*c,this.y=r*a-n*o,this.z=n*c-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ac.copy(this).projectOnVector(e),this.sub(ac)}reflect(e){return this.sub(ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ac=new z,Ol=new fn,Ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,c,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,o,l)}set(e,t,n,s,r,a,c,o,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=c,u[3]=t,u[4]=r,u[5]=o,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[3],o=n[6],l=n[1],u=n[4],m=n[7],d=n[2],v=n[5],b=n[8],A=s[0],g=s[3],p=s[6],_=s[1],y=s[4],x=s[7],E=s[2],M=s[5],f=s[8];return r[0]=a*A+c*_+o*E,r[3]=a*g+c*y+o*M,r[6]=a*p+c*x+o*f,r[1]=l*A+u*_+m*E,r[4]=l*g+u*y+m*M,r[7]=l*p+u*x+m*f,r[2]=d*A+v*_+b*E,r[5]=d*g+v*y+b*M,r[8]=d*p+v*x+b*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8];return t*a*u-t*c*l-n*r*u+n*c*o+s*r*l-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8],m=u*a-c*l,d=c*o-u*r,v=l*r-a*o,b=t*m+n*d+s*v;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/b;return e[0]=m*A,e[1]=(s*l-u*n)*A,e[2]=(c*n-s*a)*A,e[3]=d*A,e[4]=(u*t-s*o)*A,e[5]=(s*r-c*t)*A,e[6]=v*A,e[7]=(n*o-l*t)*A,e[8]=(a*t-n*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,c){let o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*a+l*c)+a+e,-s*l,s*o,-s*(-l*a+o*c)+c+t,0,0,1),this}scale(e,t){return jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oc.makeScale(e,t)),this}rotate(e){return jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oc.makeRotation(-e)),this}translate(e,t){return jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},oc=new Ke,Bl=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kl=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sd(){let i={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?Js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vi]:{primaries:e,whitePoint:n,transfer:Js,toXYZ:Bl,fromXYZ:kl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Bl,fromXYZ:kl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),i}var ot=Sd();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var os,Ta=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{os===void 0&&(os=Zs("canvas")),os.width=e.width,os.height=e.height;let s=os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(di(t[n]/255)*255):t[n]=di(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wd=0,Ms=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(cc(s[a].image)):r.push(cc(s[a]))}else r=cc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var Ed=0,lc=new z,Zt=class i extends Jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=ft,a=Yt,c=Tn,o=Ot,l=i.DEFAULT_ANISOTROPY,u=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Sr(),this.name="",this.source=new Ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=o,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lt:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lt:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=qc;Zt.DEFAULT_ANISOTROPY=1;var ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,l=o[0],u=o[4],m=o[8],d=o[1],v=o[5],b=o[9],A=o[2],g=o[6],p=o[10];if(Math.abs(u-d)<.01&&Math.abs(m-A)<.01&&Math.abs(b-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(m+A)<.1&&Math.abs(b+g)<.1&&Math.abs(l+v+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(v+1)/2,E=(p+1)/2,M=(u+d)/4,f=(m+A)/4,S=(b+g)/4;return y>x&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=f/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=f/r,s=S/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-b)*(g-b)+(m-A)*(m-A)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(g-b)/_,this.y=(m-A)/_,this.z=(d-u)/_,this.w=Math.acos((l+v+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Aa=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let c=this.textures[r],o=c.images?c.images[0]:c.image;o.width=e,o.height=t,o.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ms(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dt=class extends Aa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qs=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wi=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},er=class extends Dt{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Wi(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},dt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,c,o,l,u,m,d,v,b,A,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,o,l,u,m,d,v,b,A,g)}set(e,t,n,s,r,a,c,o,l,u,m,d,v,b,A,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=c,p[13]=o,p[2]=l,p[6]=u,p[10]=m,p[14]=d,p[3]=v,p[7]=b,p[11]=A,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/cs.setFromMatrixColumn(e,0).length(),r=1/cs.setFromMatrixColumn(e,1).length(),a=1/cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),c=Math.sin(n),o=Math.cos(s),l=Math.sin(s),u=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let d=a*u,v=a*m,b=c*u,A=c*m;t[0]=o*u,t[4]=-o*m,t[8]=l,t[1]=v+b*l,t[5]=d-A*l,t[9]=-c*o,t[2]=A-d*l,t[6]=b+v*l,t[10]=a*o}else if(e.order==="YXZ"){let d=o*u,v=o*m,b=l*u,A=l*m;t[0]=d+A*c,t[4]=b*c-v,t[8]=a*l,t[1]=a*m,t[5]=a*u,t[9]=-c,t[2]=v*c-b,t[6]=A+d*c,t[10]=a*o}else if(e.order==="ZXY"){let d=o*u,v=o*m,b=l*u,A=l*m;t[0]=d-A*c,t[4]=-a*m,t[8]=b+v*c,t[1]=v+b*c,t[5]=a*u,t[9]=A-d*c,t[2]=-a*l,t[6]=c,t[10]=a*o}else if(e.order==="ZYX"){let d=a*u,v=a*m,b=c*u,A=c*m;t[0]=o*u,t[4]=b*l-v,t[8]=d*l+A,t[1]=o*m,t[5]=A*l+d,t[9]=v*l-b,t[2]=-l,t[6]=c*o,t[10]=a*o}else if(e.order==="YZX"){let d=a*o,v=a*l,b=c*o,A=c*l;t[0]=o*u,t[4]=A-d*m,t[8]=b*m+v,t[1]=m,t[5]=a*u,t[9]=-c*u,t[2]=-l*u,t[6]=v*m+b,t[10]=d-A*m}else if(e.order==="XZY"){let d=a*o,v=a*l,b=c*o,A=c*l;t[0]=o*u,t[4]=-m,t[8]=l*u,t[1]=d*m+A,t[5]=a*u,t[9]=v*m-b,t[2]=b*m-v,t[6]=c*u,t[10]=A*m+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Td,e,Ad)}lookAt(e,t,n){let s=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Si.crossVectors(n,yn),Si.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Si.crossVectors(n,yn)),Si.normalize(),Vr.crossVectors(yn,Si),s[0]=Si.x,s[4]=Vr.x,s[8]=yn.x,s[1]=Si.y,s[5]=Vr.y,s[9]=yn.y,s[2]=Si.z,s[6]=Vr.z,s[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[4],o=n[8],l=n[12],u=n[1],m=n[5],d=n[9],v=n[13],b=n[2],A=n[6],g=n[10],p=n[14],_=n[3],y=n[7],x=n[11],E=n[15],M=s[0],f=s[4],S=s[8],C=s[12],R=s[1],P=s[5],N=s[9],D=s[13],k=s[2],U=s[6],G=s[10],B=s[14],X=s[3],K=s[7],Z=s[11],xe=s[15];return r[0]=a*M+c*R+o*k+l*X,r[4]=a*f+c*P+o*U+l*K,r[8]=a*S+c*N+o*G+l*Z,r[12]=a*C+c*D+o*B+l*xe,r[1]=u*M+m*R+d*k+v*X,r[5]=u*f+m*P+d*U+v*K,r[9]=u*S+m*N+d*G+v*Z,r[13]=u*C+m*D+d*B+v*xe,r[2]=b*M+A*R+g*k+p*X,r[6]=b*f+A*P+g*U+p*K,r[10]=b*S+A*N+g*G+p*Z,r[14]=b*C+A*D+g*B+p*xe,r[3]=_*M+y*R+x*k+E*X,r[7]=_*f+y*P+x*U+E*K,r[11]=_*S+y*N+x*G+E*Z,r[15]=_*C+y*D+x*B+E*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],c=e[5],o=e[9],l=e[13],u=e[2],m=e[6],d=e[10],v=e[14],b=e[3],A=e[7],g=e[11],p=e[15],_=o*v-l*d,y=c*v-l*m,x=c*d-o*m,E=a*v-l*u,M=a*d-o*u,f=a*m-c*u;return t*(A*_-g*y+p*x)-n*(b*_-g*E+p*M)+s*(b*y-A*E+p*f)-r*(b*x-A*M+g*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],c=e[9],o=e[2],l=e[6],u=e[10];return t*(a*u-c*l)-n*(r*u-c*o)+s*(r*l-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8],m=e[9],d=e[10],v=e[11],b=e[12],A=e[13],g=e[14],p=e[15],_=t*c-n*a,y=t*o-s*a,x=t*l-r*a,E=n*o-s*c,M=n*l-r*c,f=s*l-r*o,S=u*A-m*b,C=u*g-d*b,R=u*p-v*b,P=m*g-d*A,N=m*p-v*A,D=d*p-v*g,k=_*D-y*N+x*P+E*R-M*C+f*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/k;return e[0]=(c*D-o*N+l*P)*U,e[1]=(s*N-n*D-r*P)*U,e[2]=(A*f-g*M+p*E)*U,e[3]=(d*M-m*f-v*E)*U,e[4]=(o*R-a*D-l*C)*U,e[5]=(t*D-s*R+r*C)*U,e[6]=(g*x-b*f-p*y)*U,e[7]=(u*f-d*x+v*y)*U,e[8]=(a*N-c*R+l*S)*U,e[9]=(n*R-t*N-r*S)*U,e[10]=(b*M-A*x+p*_)*U,e[11]=(m*x-u*M-v*_)*U,e[12]=(c*C-a*P-o*S)*U,e[13]=(t*P-n*C+s*S)*U,e[14]=(A*y-b*E-g*_)*U,e[15]=(u*E-m*y+d*_)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,c=e.y,o=e.z,l=r*a,u=r*c;return this.set(l*a+n,l*c-s*o,l*o+s*c,0,l*c+s*o,u*c+n,u*o-s*a,0,l*o-s*c,u*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,c=t._z,o=t._w,l=r+r,u=a+a,m=c+c,d=r*l,v=r*u,b=r*m,A=a*u,g=a*m,p=c*m,_=o*l,y=o*u,x=o*m,E=n.x,M=n.y,f=n.z;return s[0]=(1-(A+p))*E,s[1]=(v+x)*E,s[2]=(b-y)*E,s[3]=0,s[4]=(v-x)*M,s[5]=(1-(d+p))*M,s[6]=(g+_)*M,s[7]=0,s[8]=(b+y)*f,s[9]=(g-_)*f,s[10]=(1-(d+A))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=cs.set(s[0],s[1],s[2]).length(),c=cs.set(s[4],s[5],s[6]).length(),o=cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);let l=1/a,u=1/c,m=1/o;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=u,kn.elements[5]*=u,kn.elements[6]*=u,kn.elements[8]*=m,kn.elements[9]*=m,kn.elements[10]*=m,t.setFromRotationMatrix(kn),n.x=a,n.y=c,n.z=o,this}makePerspective(e,t,n,s,r,a,c=Pn,o=!1){let l=this.elements,u=2*r/(t-e),m=2*r/(n-s),d=(t+e)/(t-e),v=(n+s)/(n-s),b,A;if(o)b=r/(a-r),A=a*r/(a-r);else if(c===Pn)b=-(a+r)/(a-r),A=-2*a*r/(a-r);else if(c===$s)b=-a/(a-r),A=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=m,l[9]=v,l[13]=0,l[2]=0,l[6]=0,l[10]=b,l[14]=A,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,c=Pn,o=!1){let l=this.elements,u=2/(t-e),m=2/(n-s),d=-(t+e)/(t-e),v=-(n+s)/(n-s),b,A;if(o)b=1/(a-r),A=a/(a-r);else if(c===Pn)b=-2/(a-r),A=-(a+r)/(a-r);else if(c===$s)b=-1/(a-r),A=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=m,l[9]=0,l[13]=v,l[2]=0,l[6]=0,l[10]=b,l[14]=A,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cs=new z,kn=new dt,Td=new z(0,0,0),Ad=new z(1,1,1),Si=new z,Vr=new z,yn=new z,zl=new dt,Hl=new fn,In=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],c=s[8],o=s[1],l=s[5],u=s[9],m=s[2],d=s[6],v=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,v),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,v),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,v),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ct(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,v),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(c,v));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-u,v),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hl.setFromEuler(this),this.setFromQuaternion(Hl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rd=0,Gl=new z,ls=new fn,ai=new dt,Wr=new z,qs=new z,Cd=new z,Pd=new fn,Vl=new z(1,0,0),Wl=new z(0,1,0),ql=new z(0,0,1),Xl={type:"added"},Id={type:"removed"},hs={type:"childadded",child:null},hc={type:"childremoved",child:null},uc=!0,dc=!0,$n=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new In,n=new fn,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new Ke}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=uc,this.matrixWorldAutoUpdate=dc,this.matrixWorldNeedsUpdate=!1,this.layers=new tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(Vl,e)}rotateY(e){return this.rotateOnAxis(Wl,e)}rotateZ(e){return this.rotateOnAxis(ql,e)}translateOnAxis(e,t){return Gl.copy(e).applyQuaternion(this.quaternion),this.position.add(Gl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vl,e)}translateY(e){return this.translateOnAxis(Wl,e)}translateZ(e){return this.translateOnAxis(ql,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wr.copy(e):Wr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(qs,Wr,this.up):ai.lookAt(Wr,qs,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(ai),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xl),hs.child=e,this.dispatchEvent(hs),hs.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Id),hc.child=e,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xl),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,e,Cd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Pd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,o){return c[o.uuid]===void 0&&(c[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let o=c.shapes;if(Array.isArray(o))for(let l=0,u=o.length;l<u;l++){let m=o[l];r(e.shapes,m)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let o=0,l=this.material.length;o<l;o++)c.push(r(e.materials,this.material[o]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let o=this.animations[c];s.animations.push(r(e.animations,o))}}if(t){let c=a(e.geometries),o=a(e.materials),l=a(e.textures),u=a(e.images),m=a(e.shapes),d=a(e.skeletons),v=a(e.animations),b=a(e.nodes);c.length>0&&(n.geometries=c),o.length>0&&(n.materials=o),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),m.length>0&&(n.shapes=m),d.length>0&&(n.skeletons=d),v.length>0&&(n.animations=v),b.length>0&&(n.nodes=b)}return n.object=s,n;function a(c){let o=[];for(let l in c){let u=c[l];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dc=e}};$n.DEFAULT_UP=new z(0,1,0);var Ct=class extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ld={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,c=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let A of e.hand.values()){let g=t.getJointPose(A,n),p=this._getHandJoint(l,A);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],d=u.position.distanceTo(m.position),v=.02,b=.005;l.inputState.pinching&&d>v+b?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=v-b&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Ld)))}return c!==null&&(c.visible=s!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Bi={h:0,s:0,l:0};function fc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var lt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=_d(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=fc(a,r,e+1/3),this.g=fc(a,r,e),this.b=fc(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){let n=Hh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return ot.workingToColorSpace(rn.copy(this),e),Math.round(ct(rn.r*255,0,255))*65536+Math.round(ct(rn.g*255,0,255))*256+Math.round(ct(rn.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),c=Math.min(n,s,r),o,l,u=(c+a)/2;if(c===a)o=0,l=0;else{let m=a-c;switch(l=u<=.5?m/(a+c):m/(2-a-c),a){case n:o=(s-r)/m+(s<r?6:0);break;case s:o=(r-n)/m+2;break;case r:o=(n-s)/m+4;break}o/=6}return e.h=o,e.s=l,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Sn){ot.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(Bi),zn.s===0&&(zn.h=Bi.h),Bi.s===0&&(Bi.h=zn.h);let n=rc(zn.h,Bi.h,t),s=rc(zn.s,Bi.s,t),r=rc(zn.l,Bi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new lt;lt.NAMES=Hh;var pn=class extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new z,oi=new z,pc=new z,ci=new z,us=new z,ds=new z,Kl=new z,mc=new z,gc=new z,vc=new z,xc=new ut,bc=new ut,_c=new ut,nr=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),oi.subVectors(n,t),pc.subVectors(e,t);let a=Hn.dot(Hn),c=Hn.dot(oi),o=Hn.dot(pc),l=oi.dot(oi),u=oi.dot(pc),m=a*l-c*c;if(m===0)return r.set(0,0,0),null;let d=1/m,v=(l*o-c*u)*d,b=(a*u-c*o)*d;return r.set(1-v-b,b,v)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,s,r,a,c,o){return this.getBarycoord(e,t,n,s,ci)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,ci.x),o.addScaledVector(a,ci.y),o.addScaledVector(c,ci.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return xc.setScalar(0),bc.setScalar(0),_c.setScalar(0),xc.fromBufferAttribute(e,t),bc.fromBufferAttribute(e,n),_c.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(xc,r.x),a.addScaledVector(bc,r.y),a.addScaledVector(_c,r.z),a}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),oi.subVectors(e,t),Hn.cross(oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Hn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,c;us.subVectors(s,n),ds.subVectors(r,n),mc.subVectors(e,n);let o=us.dot(mc),l=ds.dot(mc);if(o<=0&&l<=0)return t.copy(n);gc.subVectors(e,s);let u=us.dot(gc),m=ds.dot(gc);if(u>=0&&m<=u)return t.copy(s);let d=o*m-u*l;if(d<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(n).addScaledVector(us,a);vc.subVectors(e,r);let v=us.dot(vc),b=ds.dot(vc);if(b>=0&&v<=b)return t.copy(r);let A=v*l-o*b;if(A<=0&&l>=0&&b<=0)return c=l/(l-b),t.copy(n).addScaledVector(ds,c);let g=u*b-v*m;if(g<=0&&m-u>=0&&v-b>=0)return Kl.subVectors(r,s),c=(m-u)/(m-u+(v-b)),t.copy(s).addScaledVector(Kl,c);let p=1/(g+A+d);return a=A*p,c=d*p,t.copy(n).addScaledVector(us,a).addScaledVector(ds,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ai=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qr.copy(n.boundingBox)),qr.applyMatrix4(e.matrixWorld),this.union(qr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Xs),Xr.subVectors(this.max,Xs),fs.subVectors(e.a,Xs),ps.subVectors(e.b,Xs),ms.subVectors(e.c,Xs),!yc(Dd,fs,ps,ms,Xr)))return!1;wi.subVectors(ps,fs),Ei.subVectors(ms,ps),ki.subVectors(fs,ms);let t=[0,-wi.z,wi.y,0,-Ei.z,Ei.y,0,-ki.z,ki.y,wi.z,0,-wi.x,Ei.z,0,-Ei.x,ki.z,0,-ki.x,-wi.y,wi.x,0,-Ei.y,Ei.x,0,-ki.y,ki.x,0];return yc(t,fs,ps,ms,Xr)?(Kr.crossVectors(wi,Ei),t=[Kr.x,Kr.y,Kr.z],yc(t,fs,ps,ms,Xr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},li=[new z,new z,new z,new z,new z,new z,new z,new z],Gn=new z,qr=new Ai,fs=new z,ps=new z,ms=new z,wi=new z,Ei=new z,ki=new z,Xs=new z,Xr=new z,Kr=new z,zi=new z,Dd=[1,0,0,0,1,0,0,0,1];function yc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zi.fromArray(i,r);let c=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),o=e.dot(zi),l=t.dot(zi),u=n.dot(zi);if(Math.max(-Math.max(o,l,u),Math.min(o,l,u))>c)return!1}return!0}var zt=new z,jr=new Ge,Nd=0,$e=class extends Jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uh,this.updateRanges=[],this.gpuType=Qt,this.version=0,this._normalizationScale=e!==void 0?sl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix3(e),this.setXY(t,jr.x,jr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Md(e,this.array)}};var ir=class extends $e{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var sr=class extends $e{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dn=class extends $e{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fd=new Ai,Ks=new z,Mc=new z,ws=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);let t=Ks.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ks,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(Mc)),this.expandByPoint(Ks.copy(e.center).sub(Mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ud=0,Rn=new dt,Sc=new $n,gs=new z,Mn=new Ai,js=new Ai,Xn=new z,Yr=new z,Jr=new z,It=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vd(e)?sr:ir)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Sc.lookAt(e),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yr.addVectors(this.boundingBox.min,Mn.min),Jr.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Yr),this.boundingBox.expandByPoint(Jr)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let c=t[r];js.setFromBufferAttribute(c),this.morphTargetsRelative?(Yr.addVectors(Mn.min,js.min),Jr.addVectors(Mn.max,js.max),Mn.expandByPoint(Yr),Mn.expandByPoint(Jr)):(Mn.expandByPoint(js.min),Mn.expandByPoint(js.max))}Mn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Xn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xn));if(t)for(let r=0,a=t.length;r<a;r++){let c=t[r],o=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)Xn.fromBufferAttribute(c,l),o&&(gs.fromBufferAttribute(e,l),Xn.add(gs)),s=Math.max(s,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new $e(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let c=[],o=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)c[C]=new z,o[C]=new z;let u=new z,m=new z,d=new z,v=new Ge,b=new Ge,A=new Ge,g=new z,p=new z;function _(C,R,P){l[C]=l[R]=l[P]=1,u.fromBufferAttribute(n,C),m.fromBufferAttribute(n,R),d.fromBufferAttribute(n,P),v.fromBufferAttribute(r,C),b.fromBufferAttribute(r,R),A.fromBufferAttribute(r,P),m.sub(u),d.sub(u),b.sub(v),A.sub(v);let N=1/(b.x*A.y-A.x*b.y);isFinite(N)&&(g.copy(m).multiplyScalar(A.y).addScaledVector(d,-b.y).multiplyScalar(N),p.copy(d).multiplyScalar(b.x).addScaledVector(m,-A.x).multiplyScalar(N),c[C].add(g),c[R].add(g),c[P].add(g),o[C].add(p),o[R].add(p),o[P].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,R=y.length;C<R;++C){let P=y[C],N=P.start,D=P.count;for(let k=N,U=Math.min(e.count,N+D);k<U;k+=3)_(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let x=new z,E=new z,M=new z,f=new z;function S(C){M.fromBufferAttribute(s,C),f.copy(M);let R=c[C];x.copy(R),x.sub(M.multiplyScalar(M.dot(R))).normalize(),x.lengthSq()===0&&(Math.abs(f.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(f,x).normalize()),E.crossVectors(f,R);let N=E.dot(o[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,N)}for(let C=0,R=n.count;C<R;++C)l[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $e(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,v=n.count;d<v;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,c=new z,o=new z,l=new z,u=new z,m=new z;if(e)for(let d=0,v=e.count;d<v;d+=3){let b=e.getX(d+0),A=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,A),a.fromBufferAttribute(t,g),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),c.fromBufferAttribute(n,b),o.fromBufferAttribute(n,A),l.fromBufferAttribute(n,g),c.add(u),o.add(u),l.add(u),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(A,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,v=t.count;d<v;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xn.fromBufferAttribute(e,t),Xn.normalize(),e.setXYZ(t,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function e(c,o){let l=c.array,u=c.itemSize,m=c.normalized,d=new l.constructor(o.length*u),v=0,b=0;for(let A=0,g=o.length;A<g;A++){c.isInterleavedBufferAttribute?v=o[A]*c.data.stride+c.offset:v=o[A]*u;for(let p=0;p<u;p++)d[b++]=l[v++]}return new $e(d,u,m)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let c in s){let o=s[c],l=e(o,n);t.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let o=[],l=r[c];for(let u=0,m=l.length;u<m;u++){let d=l[u],v=e(d,n);o.push(v)}t.morphAttributes[c]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,o=a.length;c<o;c++){let l=a[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(e[l]=o[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],u=[];for(let m=0,d=l.length;m<d;m++){let v=l[m];u.push(v.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],m=r[l];for(let d=0,v=m.length;d<v;d++)u.push(m[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let m=a[l];this.addGroup(m.start,m.count,m.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wc=new z,Od=new z,Bd=new Ke,Vn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=wc.subVectors(n,t).cross(Od.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(wc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bd.getNormalMatrix(e),s=this.coplanarPoint(wc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},kd=0,qi=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Sr(),this.name="",this.type="Material",this.blending=Cs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pr,this.blendDst=fi,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=an,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ma,this.stencilZFail=ma,this.stencilZPass=ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let c in r){let o=r[c];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Vn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var hi=new z,Ec=new z,$r=new z,Zr=new z,Ra=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ec.copy(e).add(t).multiplyScalar(.5),$r.copy(t).sub(e).normalize(),Zr.copy(this.origin).sub(Ec);let r=e.distanceTo(t)*.5,a=-this.direction.dot($r),c=Zr.dot(this.direction),o=-Zr.dot($r),l=Zr.lengthSq(),u=Math.abs(1-a*a),m,d,v,b;if(u>0)if(m=a*o-c,d=a*c-o,b=r*u,m>=0)if(d>=-b)if(d<=b){let A=1/u;m*=A,d*=A,v=m*(m+a*d+2*c)+d*(a*m+d+2*o)+l}else d=r,m=Math.max(0,-(a*d+c)),v=-m*m+d*(d+2*o)+l;else d=-r,m=Math.max(0,-(a*d+c)),v=-m*m+d*(d+2*o)+l;else d<=-b?(m=Math.max(0,-(-a*r+c)),d=m>0?-r:Math.min(Math.max(-r,-o),r),v=-m*m+d*(d+2*o)+l):d<=b?(m=0,d=Math.min(Math.max(-r,-o),r),v=d*(d+2*o)+l):(m=Math.max(0,-(a*r+c)),d=m>0?r:Math.min(Math.max(-r,-o),r),v=-m*m+d*(d+2*o)+l);else d=a>0?-r:r,m=Math.max(0,-(a*d+c)),v=-m*m+d*(d+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Ec).addScaledVector($r,d),v}intersectSphere(e,t){if(e.radius<0)return null;hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),c=n-a,o=n+a;return o<0?null:c<0?this.at(o,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,c,o,l=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(c=(e.min.z-d.z)*m,o=(e.max.z-d.z)*m):(c=(e.max.z-d.z)*m,o=(e.min.z-d.z)*m),n>o||c>s)||((c>n||n!==n)&&(n=c),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,c=this.direction,o=c.x,l=c.y,u=c.z,m=e.x-a.x,d=e.y-a.y,v=e.z-a.z,b=t.x-a.x,A=t.y-a.y,g=t.z-a.z,p=n.x-a.x,_=n.y-a.y,y=n.z-a.z,x=Math.abs(o),E=Math.abs(l),M=Math.abs(u),f,S,C,R,P,N,D,k,U,G,B,X;if(x>=E&&x>=M?(C=o,N=m,U=b,X=p,o>=0?(f=l,S=u,R=d,P=v,D=A,k=g,G=_,B=y):(f=u,S=l,R=v,P=d,D=g,k=A,G=y,B=_)):E>=M?(C=l,N=d,U=A,X=_,l>=0?(f=u,S=o,R=v,P=m,D=g,k=b,G=y,B=p):(f=o,S=u,R=m,P=v,D=b,k=g,G=p,B=y)):(C=u,N=v,U=g,X=y,u>=0?(f=o,S=l,R=m,P=d,D=b,k=A,G=p,B=_):(f=l,S=o,R=d,P=m,D=A,k=b,G=_,B=p)),C===0)return null;let K=f/C,Z=S/C,xe=1/C,se=R-K*N,W=P-Z*N,Y=D-K*U,ce=k-Z*U,Q=G-K*X,ue=B-Z*X,re=Q*ce-ue*Y,Ce=se*ue-W*Q,ze=Y*W-ce*se;if(s){if(re<0||Ce<0||ze<0)return null}else if((re<0||Ce<0||ze<0)&&(re>0||Ce>0||ze>0))return null;let ge=re+Ce+ze;if(ge===0)return null;let Pe=xe*(re*N+Ce*U+ze*X);return(ge>0?Pe<0:Pe>0)?null:this.at(Pe/ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ca=class extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jl=new dt,Hi=new Ra,Qr=new ws,Yl=new z,ea=new z,ta=new z,na=new z,Jl=new z,$l=new z,Zl=new z,ia=new Ge,sa=new Ge,ra=new Ge,Tc=new ut,aa=new ut,Ql=new z,oa=new z,je=class extends $n{constructor(e=new It,t=new Ca){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],c=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){aa.setScalar(0);for(let l=0,u=a.length;l<u;l++){let m=o[l];m!==0&&(Tc.fromBufferAttribute(a[l],t),c?aa.addScaledVector(Tc,m):aa.addScaledVector(Tc.sub(n),m))}n.add(aa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(r),Hi.copy(e.ray).recast(e.near),!(Qr.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Qr,Yl)===null||Hi.origin.distanceToSquared(Yl)>(e.far-e.near)**2))&&(jl.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(jl),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,c=r.index,o=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,m=r.attributes.normal,d=r.groups,v=r.drawRange;if(c!==null)if(Array.isArray(a))for(let b=0,A=d.length;b<A;b++){let g=d[b],p=a[g.materialIndex],_=Math.max(g.start,v.start),y=Math.min(c.count,Math.min(g.start+g.count,v.start+v.count));for(let x=_,E=y;x<E;x+=3){let M=c.getX(x),f=c.getX(x+1),S=c.getX(x+2);s=ca(this,p,e,n,l,u,m,M,f,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let b=Math.max(0,v.start),A=Math.min(c.count,v.start+v.count);for(let g=b,p=A;g<p;g+=3){let _=c.getX(g),y=c.getX(g+1),x=c.getX(g+2);s=ca(this,a,e,n,l,u,m,_,y,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let b=0,A=d.length;b<A;b++){let g=d[b],p=a[g.materialIndex],_=Math.max(g.start,v.start),y=Math.min(o.count,Math.min(g.start+g.count,v.start+v.count));for(let x=_,E=y;x<E;x+=3){let M=x,f=x+1,S=x+2;s=ca(this,p,e,n,l,u,m,M,f,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let b=Math.max(0,v.start),A=Math.min(o.count,v.start+v.count);for(let g=b,p=A;g<p;g+=3){let _=g,y=g+1,x=g+2;s=ca(this,a,e,n,l,u,m,_,y,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function zd(i,e,t,n,s,r,a,c){let o;if(e.side===gn?o=n.intersectTriangle(a,r,s,!0,c):o=n.intersectTriangle(s,r,a,e.side===Ii,c),o===null)return null;oa.copy(c),oa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(oa);return l<t.near||l>t.far?null:{distance:l,point:oa.clone(),object:i}}function ca(i,e,t,n,s,r,a,c,o,l){i.getVertexAttribute("position",c,ea),i.getVertexAttribute("position",o,ta),i.getVertexAttribute("position",l,na);let u=zd(i,e,t,n,ea,ta,na,Ql);if(u){let m=new z;nr.getBarycoord(Ql,ea,ta,na,m),s&&(i.getVertexAttribute("uv",c,ia),i.getVertexAttribute("uv",o,sa),i.getVertexAttribute("uv",l,ra),u.uv=new Ge().addScaledVector(ia,m.x).addScaledVector(sa,m.y).addScaledVector(ra,m.z)),r&&(i.getVertexAttribute("uv1",c,ia),i.getVertexAttribute("uv1",o,sa),i.getVertexAttribute("uv1",l,ra),u.uv1=new Ge().addScaledVector(ia,m.x).addScaledVector(sa,m.y).addScaledVector(ra,m.z)),a&&(i.getVertexAttribute("normal",c,Jl),i.getVertexAttribute("normal",o,$l),i.getVertexAttribute("normal",l,Zl),u.normal=new z().addScaledVector(Jl,m.x).addScaledVector($l,m.y).addScaledVector(Zl,m.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:c,b:o,c:l,normal:new z,materialIndex:0};nr.getNormal(ea,ta,na,d.normal),u.face=d,u.barycoord=m}return u}var Ln=class extends Zt{constructor(e=null,t=1,n=1,s,r,a,c,o,l=vt,u=vt,m,d){super(null,a,c,o,l,u,s,r,m,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qt=class extends $e{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Gi=new ws,Hd=new Ge(.5,.5),la=new z,Xi=class{constructor(e=new Vn,t=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){let s=this.planes,r=e.elements,a=r[0],c=r[1],o=r[2],l=r[3],u=r[4],m=r[5],d=r[6],v=r[7],b=r[8],A=r[9],g=r[10],p=r[11],_=r[12],y=r[13],x=r[14],E=r[15];if(s[0].setComponents(l-a,v-u,p-b,E-_).normalize(),s[1].setComponents(l+a,v+u,p+b,E+_).normalize(),s[2].setComponents(l+c,v+m,p+A,E+y).normalize(),s[3].setComponents(l-c,v-m,p-A,E-y).normalize(),n)s[4].setComponents(o,d,g,x).normalize(),s[5].setComponents(l-o,v-d,p-g,E-x).normalize();else if(s[4].setComponents(l-o,v-d,p-g,E-x).normalize(),t===Pn)s[5].setComponents(l+o,v+d,p+g,E+x).normalize();else if(t===$s)s[5].setComponents(o,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){Gi.center.set(0,0,0);let t=Hd.distanceTo(e.center);return Gi.radius=.7071067811865476+t,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(la.x=s.normal.x>0?e.max.x:e.min.x,la.y=s.normal.y>0?e.max.y:e.min.y,la.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},eh=new dt,Pa=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];eh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Xi),n[s].setFromProjectionMatrix(eh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Xi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var rr=class extends Zt{constructor(e=[],t=pi,n,s,r,a,c,o,l,u){super(e,t,n,s,r,a,c,o,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ar=class extends Zt{constructor(e,t,n,s,r,a,c,o,l){super(e,t,n,s,r,a,c,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Dn=class extends Zt{constructor(e,t,n=En,s,r,a,c=vt,o=vt,l,u=Yn,m=1){if(u!==Yn&&u!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:m};super(d,s,r,a,c,o,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},or=class extends Dn{constructor(e,t=En,n=pi,s,r,a=vt,c=vt,o,l=Yn){let u={width:e,height:e,depth:1},m=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,c,o,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},cr=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Es=class i extends It{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],l=[],u=[],m=[],d=0,v=0;b("z","y","x",-1,-1,n,t,e,a,r,0),b("z","y","x",1,-1,n,t,-e,a,r,1),b("x","z","y",1,1,e,n,t,s,a,2),b("x","z","y",1,-1,e,n,-t,s,a,3),b("x","y","z",1,-1,e,t,n,s,r,4),b("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new dn(l,3)),this.setAttribute("normal",new dn(u,3)),this.setAttribute("uv",new dn(m,2));function b(A,g,p,_,y,x,E,M,f,S,C){let R=x/f,P=E/S,N=x/2,D=E/2,k=M/2,U=f+1,G=S+1,B=0,X=0,K=new z;for(let Z=0;Z<G;Z++){let xe=Z*P-D;for(let se=0;se<U;se++){let W=se*R-N;K[A]=W*_,K[g]=xe*y,K[p]=k,l.push(K.x,K.y,K.z),K[A]=0,K[g]=0,K[p]=M>0?1:-1,u.push(K.x,K.y,K.z),m.push(se/f),m.push(1-Z/S),B+=1}}for(let Z=0;Z<S;Z++)for(let xe=0;xe<f;xe++){let se=d+xe+U*Z,W=d+xe+U*(Z+1),Y=d+(xe+1)+U*(Z+1),ce=d+(xe+1)+U*Z;o.push(se,W,ce),o.push(W,Y,ce),X+=6}c.addGroup(v,X,C),v+=X,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ia=class i extends It{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];c(s),l(n),u(),this.setAttribute("position",new dn(r,3)),this.setAttribute("normal",new dn(r.slice(),3)),this.setAttribute("uv",new dn(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(_){let y=new z,x=new z,E=new z;for(let M=0;M<t.length;M+=3)v(t[M+0],y),v(t[M+1],x),v(t[M+2],E),o(y,x,E,_)}function o(_,y,x,E){let M=E+1,f=[];for(let S=0;S<=M;S++){f[S]=[];let C=_.clone().lerp(x,S/M),R=y.clone().lerp(x,S/M),P=M-S;for(let N=0;N<=P;N++)N===0&&S===M?f[S][N]=C:f[S][N]=C.clone().lerp(R,N/P)}for(let S=0;S<M;S++)for(let C=0;C<2*(M-S)-1;C++){let R=Math.floor(C/2);C%2===0?(d(f[S][R+1]),d(f[S+1][R]),d(f[S][R])):(d(f[S][R+1]),d(f[S+1][R+1]),d(f[S+1][R]))}}function l(_){let y=new z;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(_),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function u(){let _=new z;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let x=g(_)/2/Math.PI+.5,E=p(_)/Math.PI+.5;a.push(x,1-E)}b(),m()}function m(){for(let _=0;_<a.length;_+=6){let y=a[_+0],x=a[_+2],E=a[_+4],M=Math.max(y,x,E),f=Math.min(y,x,E);M>.9&&f<.1&&(y<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function v(_,y){let x=_*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function b(){let _=new z,y=new z,x=new z,E=new z,M=new Ge,f=new Ge,S=new Ge;for(let C=0,R=0;C<r.length;C+=9,R+=6){_.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),x.set(r[C+6],r[C+7],r[C+8]),M.set(a[R+0],a[R+1]),f.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),E.copy(_).add(y).add(x).divideScalar(3);let P=g(E);A(M,R+0,_,P),A(f,R+2,y,P),A(S,R+4,x,P)}}function A(_,y,x,E){E<0&&_.x===1&&(a[y]=_.x-1),x.x===0&&x.z===0&&(a[y]=E/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var lr=class i extends Ia{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var hr=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,c=Math.floor(n),o=Math.floor(s),l=c+1,u=o+1,m=e/c,d=t/o,v=[],b=[],A=[],g=[];for(let p=0;p<u;p++){let _=p*d-a;for(let y=0;y<l;y++){let x=y*m-r;b.push(x,-_,0),A.push(0,0,1),g.push(y/c),g.push(1-p/o)}}for(let p=0;p<o;p++)for(let _=0;_<c;_++){let y=_+l*p,x=_+l*(p+1),E=_+1+l*(p+1),M=_+1+l*p;v.push(y,x,M),v.push(x,E,M)}this.setIndex(v),this.setAttribute("position",new dn(b,3)),this.setAttribute("normal",new dn(A,3)),this.setAttribute("uv",new dn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ji(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(th(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(th(s[0])){let r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=Ji(i[t]);for(let s in n)e[s]=n[s]}return e}function th(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function rl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Gh={clone:Ji,merge:on},Vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vd,this.fragmentShader=Wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ji(e.uniforms),this.uniformsGroups=Gd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new dt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nt=class extends Zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var La=class extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Da=class extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ri=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let c=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(n=2,r=c);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let c=n+a>>>1;e<t[c]?a=c:n=c+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Na=class extends Ri{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rc,endingEnd:Rc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,c=s[r],o=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case Cc:r=e,c=2*t-n;break;case Pc:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Cc:a=e,o=2*n-t;break;case Pc:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(o-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,v=this._weightNext,b=(n-t)/(s-t),A=b*b,g=A*b,p=-d*g+2*d*A-d*b,_=(1+d)*g+(-1.5-2*d)*A+(-.5+d)*b+1,y=(-1-v)*g+(1.5+v)*A+.5*b,x=v*g-v*A;for(let E=0;E!==c;++E)r[E]=p*a[u+E]+_*a[l+E]+y*a[o+E]+x*a[m+E];return r}},Fa=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=(n-t)/(s-t),m=1-u;for(let d=0;d!==c;++d)r[d]=a[l+d]*m+a[o+d]*u;return r}},Ua=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Oa=class extends Ri{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=this.inTangents,m=this.outTangents;if(!u||!m){let b=(n-t)/(s-t),A=1-b;for(let g=0;g!==c;++g)r[g]=a[l+g]*A+a[o+g]*b;return r}let d=c*2,v=e-1;for(let b=0;b!==c;++b){let A=a[l+b],g=a[o+b],p=v*d+b*2,_=m[p],y=m[p+1],x=e*d+b*2,E=u[x],M=u[x+1],f=Xd(n,t,_,E,s);r[b]=Vh(f,A,y,M,g)}return r}};function Vh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function qd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Xd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let c=Vh(r,e,t,n,s)-i;if(Math.abs(c)<1e-10)break;let o=qd(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-c/o))}return r}var wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vs(t,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vs(e.times,Array),values:vs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ha(e.settings)&&(n.settings={inTangents:vs(e.settings.inTangents,Array),outTangents:vs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Oa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ys:t=this.InterpolantFactoryMethodDiscrete;break;case wa:t=this.InterpolantFactoryMethodLinear;break;case pa:t=this.InterpolantFactoryMethodSmooth;break;case Ac:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return wa;case this.InterpolantFactoryMethodSmooth:return pa;case this.InterpolantFactoryMethodBezier:return Ac}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ha(this.settings)&&(nh(this.settings.inTangents,e),nh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ha(this.settings)&&(ih(this.settings.inTangents,e),ih(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==r;c++){let o=n[c];if(typeof o=="number"&&isNaN(o)){Ve("KeyframeTrack: Time is not a valid number.",this,c,o),e=!1;break}if(a!==null&&a>o){Ve("KeyframeTrack: Out of order keys.",this,c,o,a),e=!1;break}a=o}if(s!==void 0&&bd(s))for(let c=0,o=s.length;c!==o;++c){let l=s[c];if(isNaN(l)){Ve("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pa,r=e.length-1,a=1;for(let c=1;c<r;++c){let o=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(s)o=!0;else{let m=c*n,d=m-n,v=m+n;for(let b=0;b!==n;++b){let A=t[m+b];if(A!==t[d+b]||A!==t[v+b]){o=!0;break}}}if(o){if(c!==a){e[a]=e[c];let m=c*n,d=a*n;for(let v=0;v!==n;++v)t[d+v]=t[m+v]}++a}}if(r>0){e[a]=e[r];for(let c=r*n,o=a*n,l=0;l!==n;++l)t[o+l]=t[c+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ih(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=wa;var Ci=class extends wn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Ys;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Ba.prototype.ValueTypeName="color";var ka=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};ka.prototype.ValueTypeName="number";var za=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=(n-t)/(s-t),l=e*c;for(let u=l+c;l!==u;l+=4)fn.slerpFlat(r,0,a,l-c,a,l,o);return r}},ur=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new za(this.times,this.values,this.getValueSize(),e)}};ur.prototype.ValueTypeName="quaternion";ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends wn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Ys;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="vector";var Ga=class{constructor(e,t,n){let s=this,r=!1,a=0,c=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,c),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,c),a===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,m){return l.push(u,m),this},this.removeHandler=function(u){let m=l.indexOf(u);return m!==-1&&l.splice(m,2),this},this.getHandler=function(u){for(let m=0,d=l.length;m<d;m+=2){let v=l[m],b=l[m+1];if(v.global&&(v.lastIndex=0),v.test(u))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wh=new Ga,Va=class{constructor(e){this.manager=e!==void 0?e:Wh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Va.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=new z,da=new fn,Kn=new z,mn=class extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ua,da,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,Kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ua,da,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,Kn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ti=new z,sh=new Ge,rh=new Ge,un=class extends mn{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ea*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,sh,rh),t.subVectors(rh,sh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/l,s*=a.width/o,n*=a.height/l}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ts=class extends mn{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,c=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,c-=u*this.view.offsetY,o=c-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var jt=class extends It{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var xs=-90,bs=1,As=class extends $n{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(xs,bs,e,t);s.layers=this.layers,this.add(s);let r=new un(xs,bs,e,t);r.layers=this.layers,this.add(r);let a=new un(xs,bs,e,t);a.layers=this.layers,this.add(a);let c=new un(xs,bs,e,t);c.layers=this.layers,this.add(c);let o=new un(xs,bs,e,t);o.layers=this.layers,this.add(o);let l=new un(xs,bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,c,o]=t;for(let l of t)this.remove(l);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,o,l,u]=this.children,m=e.getRenderTarget(),d=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=A,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(m,d,v),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},Wa=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var al="\\[\\]\\.:\\/",Kd=new RegExp("["+al+"]","g"),ol="[^"+al+"]",jd="[^"+al.replace("\\.","")+"]",Yd=/((?:WC+[\/:])*)/.source.replace("WC",ol),Jd=/(WCOD+)?/.source.replace("WCOD",jd),$d=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ol),Zd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ol),Qd=new RegExp("^"+Yd+Jd+$d+Zd+"$"),ef=["material","materials","bones","map"],fa=["__proto__","constructor","prototype"],Ic=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kd,"")}static parseTrackName(e){let t=Qd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ef.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===t||c.uuid===t)return c;let o=n(c.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(fa.includes(n)||fa.includes(t.objectIndex)||fa.includes(s)||fa.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Ic;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xv=new Float32Array(1);var Lc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var ui=tf();function tf(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let l=o-127;l<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):l<-14?(n[o]=1024>>-l-14,n[o|256]=1024>>-l-14|32768,s[o]=-l-1,s[o|256]=-l-1):l<=15?(n[o]=l+15<<10,n[o|256]=l+15<<10|32768,s[o]=13,s[o|256]=13):l<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),c=new Uint32Array(64);for(let o=1;o<1024;++o){let l=o<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[o]=l|u}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(c[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:c}}function nf(i){Math.abs(i)>65504&&We("DataUtils.toHalfFloat(): Value out of range."),i=ct(i,-65504,65504),ui.floatView[0]=i;let e=ui.uint32View[0],t=e>>23&511;return ui.baseTable[t]+((e&8388607)>>ui.shiftTable[t])}function sf(i){let e=i>>10;return ui.uint32View[0]=ui.mantissaTable[ui.offsetTable[e]+(i&1023)]+ui.exponentTable[e],ui.floatView[0]}var dr=class{static toHalfFloat(e){return nf(e)}static fromHalfFloat(e){return sf(e)}};function cl(i,e,t,n){let s=rf(n);switch(t){case $c:return i*e;case mi:return i*e/s.components*s.byteLength;case Ya:return i*e/s.components*s.byteLength;case xn:return i*e*2/s.components*s.byteLength;case Ja:return i*e*2/s.components*s.byteLength;case Zc:return i*e*3/s.components*s.byteLength;case Tn:return i*e*4/s.components*s.byteLength;case $a:return i*e*4/s.components*s.byteLength;case vr:case xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case br:case _r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qa:case to:return Math.max(i,16)*Math.max(e,8)/4;case Za:case eo:return Math.max(i,8)*Math.max(e,8)/2;case no:case io:case ro:case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case so:case yr:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case po:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _o:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case So:case wo:case Eo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case To:case Ao:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Mr:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rf(i){switch(i){case Ot:case Kc:return{byteLength:1,components:1};case Ps:case jc:case Jt:return{byteLength:2,components:1};case Ka:case ja:return{byteLength:2,components:4};case En:case Xa:case Qt:return{byteLength:4,components:1};case Yc:case Jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function du(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function of(i){let e=new WeakMap;function t(o,l){let u=o.array,m=o.usage,d=u.byteLength,v=i.createBuffer();i.bindBuffer(l,v),i.bufferData(l,u,m),o.onUploadCallback();let b;if(u instanceof Float32Array)b=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)b=i.HALF_FLOAT;else if(u instanceof Uint16Array)b=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)b=i.SHORT;else if(u instanceof Uint32Array)b=i.UNSIGNED_INT;else if(u instanceof Int32Array)b=i.INT;else if(u instanceof Int8Array)b=i.BYTE;else if(u instanceof Uint8Array)b=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)b=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:v,type:b,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,u){let m=l.array,d=l.updateRanges;if(i.bindBuffer(u,o),d.length===0)i.bufferSubData(u,0,m);else{d.sort(s);let v=0;for(let b=1;b<d.length;b++){let A=d[v],g=d[b];g.start<=A.start+A.count+1?A.count=Math.max(A.count,g.start+g.count-A.start):(++v,d[v]=g)}d.length=v+1;for(let b=0,A=d.length;b<A;b++){let g=d[b];i.bufferSubData(u,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o,l){return o.start-l.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function c(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let m=e.get(o);(!m||m.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:r,remove:a,update:c}}var cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lf=`#ifdef USE_ALPHAHASH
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
#endif`,hf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pf=`#ifdef USE_AOMAP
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
#endif`,mf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gf=`#ifdef USE_BATCHING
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
#endif`,vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yf=`#ifdef USE_IRIDESCENCE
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
#endif`,Mf=`#ifdef USE_BUMPMAP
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
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,If=`#define PI 3.141592653589793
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
} // validated`,Lf=`vec3 transformedNormal = objectNormal;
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
#endif`,Df=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ff=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Of="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jf=`#ifdef USE_GRADIENTMAP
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
}`,Yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qf=`#ifdef USE_ANISOTROPY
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
#endif`,ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sp=`PhysicalMaterial material;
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
#endif`,rp=`uniform sampler2D dfgLUT;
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
}`,ap=`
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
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
#endif`,cp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vp=`#if defined( USE_POINTS_UV )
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
#endif`,xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sp=`#ifdef USE_MORPHTARGETS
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
#endif`,wp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pp=`#ifdef USE_NORMALMAP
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
#endif`,Ip=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xp=`float getShadowMask() {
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
}`,Kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,Yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,$p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t0=`#ifdef USE_TRANSMISSION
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
#endif`,n0=`#ifdef USE_TRANSMISSION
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c0=`uniform sampler2D t2D;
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`uniform float backgroundBlurriness;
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`#include <common>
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
}`,p0=`#if DEPTH_PACKING == 3200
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
}`,m0=`#define DISTANCE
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
}`,g0=`#define DISTANCE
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`uniform float scale;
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
}`,_0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,M0=`uniform vec3 diffuse;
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
}`,S0=`#define LAMBERT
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
}`,w0=`#define LAMBERT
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
}`,E0=`#define MATCAP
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
}`,T0=`#define MATCAP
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
}`,A0=`#define NORMAL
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
}`,R0=`#define NORMAL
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
}`,C0=`#define PHONG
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
}`,P0=`#define PHONG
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
}`,I0=`#define STANDARD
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
}`,L0=`#define STANDARD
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
}`,D0=`#define TOON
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
}`,N0=`#define TOON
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
}`,F0=`uniform float size;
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
}`,U0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,B0=`uniform vec3 color;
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
}`,k0=`uniform float rotation;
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
}`,z0=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:cf,alphahash_pars_fragment:lf,alphamap_fragment:hf,alphamap_pars_fragment:uf,alphatest_fragment:df,alphatest_pars_fragment:ff,aomap_fragment:pf,aomap_pars_fragment:mf,batching_pars_vertex:gf,batching_vertex:vf,begin_vertex:xf,beginnormal_vertex:bf,bsdfs:_f,iridescence_fragment:yf,bumpmap_pars_fragment:Mf,clipping_planes_fragment:Sf,clipping_planes_pars_fragment:wf,clipping_planes_pars_vertex:Ef,clipping_planes_vertex:Tf,color_fragment:Af,color_pars_fragment:Rf,color_pars_vertex:Cf,color_vertex:Pf,common:If,defaultnormal_vertex:Lf,displacementmap_pars_vertex:Df,displacementmap_vertex:Nf,emissivemap_fragment:Ff,emissivemap_pars_fragment:Uf,colorspace_fragment:Of,colorspace_pars_fragment:Bf,envmap_fragment:kf,envmap_common_pars_fragment:zf,envmap_pars_fragment:Hf,envmap_pars_vertex:Gf,envmap_physical_pars_fragment:Qf,envmap_vertex:Vf,fog_vertex:Wf,fog_pars_vertex:qf,fog_fragment:Xf,fog_pars_fragment:Kf,gradientmap_pars_fragment:jf,lightmap_pars_fragment:Yf,lights_lambert_fragment:Jf,lights_lambert_pars_fragment:$f,lights_pars_begin:Zf,lights_toon_fragment:ep,lights_toon_pars_fragment:tp,lights_phong_fragment:np,lights_phong_pars_fragment:ip,lights_physical_fragment:sp,lights_physical_pars_fragment:rp,lights_fragment_begin:ap,lights_fragment_maps:op,lights_fragment_end:cp,lightprobes_pars_fragment:lp,logdepthbuf_fragment:hp,logdepthbuf_pars_fragment:up,logdepthbuf_pars_vertex:dp,logdepthbuf_vertex:fp,map_fragment:pp,map_pars_fragment:mp,map_particle_fragment:gp,map_particle_pars_fragment:vp,metalnessmap_fragment:xp,metalnessmap_pars_fragment:bp,morphinstance_vertex:_p,morphcolor_vertex:yp,morphnormal_vertex:Mp,morphtarget_pars_vertex:Sp,morphtarget_vertex:wp,normal_fragment_begin:Ep,normal_fragment_maps:Tp,normal_pars_fragment:Ap,normal_pars_vertex:Rp,normal_vertex:Cp,normalmap_pars_fragment:Pp,clearcoat_normal_fragment_begin:Ip,clearcoat_normal_fragment_maps:Lp,clearcoat_pars_fragment:Dp,iridescence_pars_fragment:Np,opaque_fragment:Fp,packing:Up,premultiplied_alpha_fragment:Op,project_vertex:Bp,dithering_fragment:kp,dithering_pars_fragment:zp,roughnessmap_fragment:Hp,roughnessmap_pars_fragment:Gp,shadowmap_pars_fragment:Vp,shadowmap_pars_vertex:Wp,shadowmap_vertex:qp,shadowmask_pars_fragment:Xp,skinbase_vertex:Kp,skinning_pars_vertex:jp,skinning_vertex:Yp,skinnormal_vertex:Jp,specularmap_fragment:$p,specularmap_pars_fragment:Zp,tonemapping_fragment:Qp,tonemapping_pars_fragment:e0,transmission_fragment:t0,transmission_pars_fragment:n0,uv_pars_fragment:i0,uv_pars_vertex:s0,uv_vertex:r0,worldpos_vertex:a0,background_vert:o0,background_frag:c0,backgroundCube_vert:l0,backgroundCube_frag:h0,cube_vert:u0,cube_frag:d0,depth_vert:f0,depth_frag:p0,distance_vert:m0,distance_frag:g0,equirect_vert:v0,equirect_frag:x0,linedashed_vert:b0,linedashed_frag:_0,meshbasic_vert:y0,meshbasic_frag:M0,meshlambert_vert:S0,meshlambert_frag:w0,meshmatcap_vert:E0,meshmatcap_frag:T0,meshnormal_vert:A0,meshnormal_frag:R0,meshphong_vert:C0,meshphong_frag:P0,meshphysical_vert:I0,meshphysical_frag:L0,meshtoon_vert:D0,meshtoon_frag:N0,points_vert:F0,points_frag:U0,shadow_vert:O0,shadow_frag:B0,sprite_vert:k0,sprite_frag:z0},Tr=class extends Dt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new rr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Es(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Ki});r.uniforms.tEquirect.value=t;let a=new je(s,r),c=t.minFilter;return t.minFilter===Yt&&(t.minFilter=ft),new As(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Lo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new As(1,10,null),this._boxMesh=new je(new Es(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===pi||e.mapping===Li?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Do(i,e,t){return new Tr(i,{minFilter:Yt,generateMipmaps:e,type:Jt,colorSpace:Vi,depthBuffer:t})}function Ls(i,e,t){return new Zn({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:gn,blending:Ki,depthTest:!1,depthWrite:!1})}function qh(i){return Ls(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xh(i){return Ls(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var H0=256,Kh=256,G0=512,ul=class{constructor(e){this._cubeMapGenerator=new Lo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Co(6/r),16),H0),c=Math.min(2*a,Kh),o=2/c,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-o*o/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Do(a,!1,!1),n.texture.minFilter=ft);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=V0());let d=this._blurMaterial.uniforms;return d.envMap.value=m.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(m.width/c),d.sourceSize.value=c,d.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===pi||e.mapping===Li?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Co(s),Kh),G0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Do(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function V0(){return Ls("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Re={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},ni={basic:{uniforms:on([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:on([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:on([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:on([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:on([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new lt(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:on([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:on([Re.points,Re.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:on([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:on([Re.common,Re.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:on([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:on([Re.sprite,Re.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:on([Re.common,Re.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:on([Re.lights,Re.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};ni.physical={uniforms:on([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Po={r:0,b:0,g:0},W0=new dt,fu=new Ke;fu.set(-1,0,0,0,1,0,0,0,1);function q0(i,e,t,n,s,r){let a=new lt(0),c=s===!0?0:1,o,l,u=null,m=0,d=null,v=new WeakMap,b=null;function A(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let f=M.mapping;(f===pi||f===Li||f===mr||f===gr)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(E):M=e.get(M)}return M}function g(E){let M=E.background,f=v.get(E);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},v.set(E,f));let S=E.backgroundBlurriness;if(f.texture!==M||f.version!==M.pmremVersion||f.blurriness!==S){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;b===null&&(b=new ul(i)),f.renderTarget=b.fromTexture(M,S,f.renderTarget),f.texture!==M&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),M.addEventListener("dispose",f.onTextureDispose),f.texture=M),f.version=M.pmremVersion,f.blurriness=S}return f.renderTarget.texture}function p(E){let M=!1,f=A(E);f===null?y(a,c):f&&f.isColor&&(y(f,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,M){let f=A(M);f&&f.isCubeTexture?(l===void 0&&(l=new je(new Es(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Ji(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=f,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(W0.makeRotationFromEuler(M.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(fu),l.material.toneMapped=ot.getTransfer(f.colorSpace)!==gt,(u!==f||m!==f.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=f,m=f.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new je(new hr(2,2),new Zn({name:"BackgroundMaterial",uniforms:Ji(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,o.material.toneMapped=ot.getTransfer(f.colorSpace)!==gt,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||m!==f.version||d!==i.toneMapping)&&(o.material.needsUpdate=!0,u=f,m=f.version,d=i.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function y(E,M){E.getRGB(Po,rl(i)),t.buffers.color.setClear(Po.r,Po.g,Po.b,M,r)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),v=new WeakMap,b!==null&&(b.dispose(),b=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),c=M,y(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,y(a,c)},render:p,addToRenderList:_,dispose:x}}function X0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function c(P,N,D,k,U){let G=!1,B=m(P,k,D,N);r!==B&&(r=B,l(r.object)),G=v(P,k,D,U),G&&b(P,k,D,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,x(P,N,D,k),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function o(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function m(P,N,D,k){let U=k.wireframe===!0,G=n[N.id];G===void 0&&(G={},n[N.id]=G);let B=P.isInstancedMesh===!0?P.id:0,X=G[B];X===void 0&&(X={},G[B]=X);let K=X[D.id];K===void 0&&(K={},X[D.id]=K);let Z=K[U];return Z===void 0&&(Z=d(o()),K[U]=Z),Z}function d(P){let N=[],D=[],k=[];for(let U=0;U<t;U++)N[U]=0,D[U]=0,k[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:k,object:P,attributes:{},index:null}}function v(P,N,D,k){let U=r.attributes,G=N.attributes,B=0,X=D.getAttributes();for(let K in X)if(X[K].location>=0){let xe=U[K],se=G[K];if(se===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(se=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(se=P.instanceColor)),xe===void 0||xe.attribute!==se||se&&xe.data!==se.data)return!0;B++}return r.attributesNum!==B||r.index!==k}function b(P,N,D,k){let U={},G=N.attributes,B=0,X=D.getAttributes();for(let K in X)if(X[K].location>=0){let xe=G[K];xe===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(xe=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(xe=P.instanceColor));let se={};se.attribute=xe,xe&&xe.data&&(se.data=xe.data),U[K]=se,B++}r.attributes=U,r.attributesNum=B,r.index=k}function A(){let P=r.newAttributes;for(let N=0,D=P.length;N<D;N++)P[N]=0}function g(P){p(P,0)}function p(P,N){let D=r.newAttributes,k=r.enabledAttributes,U=r.attributeDivisors;D[P]=1,k[P]===0&&(i.enableVertexAttribArray(P),k[P]=1),U[P]!==N&&(i.vertexAttribDivisor(P,N),U[P]=N)}function _(){let P=r.newAttributes,N=r.enabledAttributes;for(let D=0,k=N.length;D<k;D++)N[D]!==P[D]&&(i.disableVertexAttribArray(D),N[D]=0)}function y(P,N,D,k,U,G,B){B===!0?i.vertexAttribIPointer(P,N,D,U,G):i.vertexAttribPointer(P,N,D,k,U,G)}function x(P,N,D,k){A();let U=k.attributes,G=D.getAttributes(),B=N.defaultAttributeValues;for(let X in G){let K=G[X];if(K.location>=0){let Z=U[X];if(Z===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor)),Z!==void 0){let xe=Z.normalized,se=Z.itemSize,W=e.get(Z);if(W===void 0)continue;let Y=W.buffer,ce=W.type,Q=W.bytesPerElement,ue=ce===i.INT||ce===i.UNSIGNED_INT||Z.gpuType===Xa;if(Z.isInterleavedBufferAttribute){let re=Z.data,Ce=re.isInterleavedBuffer===!0?re.stride:re.itemSize,ze=Z.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let ge=0;ge<K.locationSize;ge++)p(K.location+ge,re.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ge=0;ge<K.locationSize;ge++)g(K.location+ge);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ge=0;ge<K.locationSize;ge++)y(K.location+ge,se/K.locationSize,ce,xe,Ce*Q,(ze+se/K.locationSize*ge)*Q,ue)}else{if(Z.isInstancedBufferAttribute){for(let re=0;re<K.locationSize;re++)p(K.location+re,Z.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let re=0;re<K.locationSize;re++)g(K.location+re);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let re=0;re<K.locationSize;re++)y(K.location+re,se/K.locationSize,ce,xe,se*Q,se/K.locationSize*re*Q,ue)}}else if(B!==void 0){let xe=B[X];if(xe!==void 0)switch(xe.length){case 2:i.vertexAttrib2fv(K.location,xe);break;case 3:i.vertexAttrib3fv(K.location,xe);break;case 4:i.vertexAttrib4fv(K.location,xe);break;default:i.vertexAttrib1fv(K.location,xe)}}}}_()}function E(){C();for(let P in n){let N=n[P];for(let D in N){let k=N[D];for(let U in k){let G=k[U];for(let B in G)u(G[B].object),delete G[B];delete k[U]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let N=n[P.id];for(let D in N){let k=N[D];for(let U in k){let G=k[U];for(let B in G)u(G[B].object),delete G[B];delete k[U]}}delete n[P.id]}function f(P){for(let N in n){let D=n[N];for(let k in D){let U=D[k];if(U[P.id]===void 0)continue;let G=U[P.id];for(let B in G)u(G[B].object),delete G[B];delete U[P.id]}}}function S(P){for(let N in n){let D=n[N],k=P.isInstancedMesh===!0?P.id:0,U=D[k];if(U!==void 0){for(let G in U){let B=U[G];for(let X in B)u(B[X].object),delete B[X];delete U[G]}delete D[k],Object.keys(D).length===0&&delete n[N]}}}function C(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:C,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:f,initAttributes:A,enableAttribute:g,disableUnusedAttributes:_}}function K0(i,e,t){let n;function s(o){n=o}function r(o,l){i.drawArrays(n,o,l),t.update(l,n,1)}function a(o,l,u){u!==0&&(i.drawArraysInstanced(n,o,l,u),t.update(l,n,u))}function c(o,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,l,0,u);let d=0;for(let v=0;v<u;v++)d+=l[v];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function j0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Tn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(f){let S=f===Jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Ot&&f!==Qt&&!S&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=o(l);u!==l&&(We("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:v,maxVertexTextures:b,maxTextureSize:A,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,maxSamples:E,samples:M}}function Y0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Vn,c=new Ke,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let v=m.length!==0||d||n!==0||s;return s=d,n=m.length,v},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){t=u(m,d,0)},this.setState=function(m,d,v){let b=m.clippingPlanes,A=m.clipIntersection,g=m.clipShadows,p=i.get(m);if(!s||b===null||b.length===0||r&&!g)r?u(null):l();else{let _=r?0:n,y=_*4,x=p.clippingState||null;o.value=x,x=u(b,d,y,v);for(let E=0;E!==y;++E)x[E]=t[E];p.clippingState=x,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=_}};function l(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(m,d,v,b){let A=m!==null?m.length:0,g=null;if(A!==0){if(g=o.value,b!==!0||g===null){let p=v+A*4,_=d.matrixWorldInverse;c.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,x=v;y!==A;++y,x+=4)a.copy(m[y]).applyMatrix4(_,c),a.normal.toArray(g,x),g[x+3]=a.constant}o.value=g,o.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,g}}var jh=256,J0=3,$0=20,pu=256,mu=16,Z0=3,Q0=new z,em=new lt,No=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:c=Q0}=r,o=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let m=o.autoClear,d=o.autoClearColor,v=o.autoClearDepth,b=o.autoClearStencil,A=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,A===null&&(e.background=o.getClearColor(em));let g=new As(n,s,u);return g.position.copy(c),g.update(o,e),o.autoClear=m,o.autoClearColor=d,o.autoClearDepth=v,o.autoClearStencil=b,e.background=A,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jh,Co(e))}_fromTexture(e,t){e.mapping===pi||e.mapping===Li?this._setSize(e.image.length===0?jh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Do(e,!1,!1),n=Math.log2(e)-J0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Do(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tm(),this._integrationMaterial=nm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/mu);for(let a=0;a<=n;a++){let c=i.lodToRoughness(a,n);if(a>n-Z0)r.roughness.value=c,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=c>0?Math.log2(t)+.5*Math.log2(6/(pu*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=im());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function tm(){return Ls("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pu}u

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
	`)}function nm(){return Ls("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mu}},`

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
	`)}function im(){return Ls("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$0}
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
	`)}function sm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,v=!1){return d==null?null:v?a(d):r(d)}function r(d){if(d&&d.isTexture){let v=d.mapping;if(v===mr||v===gr)if(e.has(d)){let b=e.get(d).texture;return c(b,d.mapping)}else{let b=d.image;if(b&&b.height>0){let A=new Tr(b.height);return A.fromEquirectangularTexture(i,d),e.set(d,A),d.addEventListener("dispose",l),c(A.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let v=d.mapping,b=v===mr||v===gr,A=v===pi||v===Li;if(b||A){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new No(i)),g=b?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return b&&_&&_.height>0||A&&_&&o(_)?(n===null&&(n=new No(i)),g=b?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function c(d,v){return v===mr?d.mapping=pi:v===gr&&(d.mapping=Li),d}function o(d){let v=0,b=6;for(let A=0;A<b;A++)d[A]!==void 0&&v++;return v===b}function l(d){let v=d.target;v.removeEventListener("dispose",l);let b=e.get(v);b!==void 0&&(e.delete(v),b.dispose())}function u(d){let v=d.target;v.removeEventListener("dispose",u);let b=t.get(v);b!==void 0&&(t.delete(v),b.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function rm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&jn("WebGLRenderer: "+n+" extension not supported."),s}}}function am(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(b=>delete s[b]);function c(b){o(b.target)}function o(b){b.index!==null&&e.remove(b.index);for(let g in b.attributes)e.remove(b.attributes[g]);b.removeEventListener("dispose",c),delete s[b.id],a.unregister(b);let A=r.get(b);A&&(e.remove(A),r.delete(b)),n.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,t.memory.geometries--}function l(b,A){return s[A.id]!==void 0||(A.addEventListener("dispose",c),s[A.id]=new WeakRef(A),a.register(A,A.id,A),t.memory.geometries++),A}function u(b){let A=b.attributes;for(let g in A)e.update(A[g],i.ARRAY_BUFFER)}function m(b){let A=b.index,g=b.attributes.position,p=0;if(g===void 0)return;let _=A!==null?A.count:g.count-1,y=g.count>=65535?sr:ir,x=new y(Math.ceil(_/3)*6,1),E=x.array;if(A!==null){let f=A.array;p=A.version;for(let S=0,C=0;S<_;S+=3){let R=f[S+0],P=f[S+1],N=f[S+2];E[C++]=R,E[C++]=P,E[C++]=P,E[C++]=N,E[C++]=N,E[C++]=R}}else{p=g.version;for(let f=0,S=0;f<_;f+=3){let C=f+0,R=f+1,P=f+2;E[S++]=C,E[S++]=R,E[S++]=R,E[S++]=P,E[S++]=P,E[S++]=C}}x.version=p;let M=r.get(b);M&&e.remove(M),r.set(b,x)}function d(b){let A=r.get(b);if(A){let g=b.index;g!==null&&A.version<g.version&&m(b)}else m(b);return r.get(b)}function v(){for(let b in s){let A=s[b].deref();A!==void 0&&o(A)}}return{get:l,update:u,getWireframeAttribute:d,dispose:v}}function om(i,e,t){let n;function s(m){n=m}let r,a;function c(m){r=m.type,a=m.bytesPerElement}function o(m,d){i.drawElements(n,d,r,m*a),t.update(d,n,1)}function l(m,d,v){v!==0&&(i.drawElementsInstanced(n,d,r,m*a,v),t.update(d,n,v))}function u(m,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,v);let A=0;for(let g=0;g<v;g++)A+=d[g];t.update(A,n,1)}this.setMode=s,this.setIndex=c,this.render=o,this.renderInstances=l,this.renderMultiDraw=u}function cm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=c*(r/3);break;case i.LINES:t.lines+=c*(r/2);break;case i.LINE_STRIP:t.lines+=c*(r-1);break;case i.LINE_LOOP:t.lines+=c*r;break;case i.POINTS:t.points+=c*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function lm(i,e,t){let n=new WeakMap,s=new ut;function r(a,c,o){let l=a.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=u!==void 0?u.length:0,d=n.get(c);if(d===void 0||d.count!==m){let C=function(){f.dispose(),n.delete(c),c.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let v=c.morphAttributes.position!==void 0,b=c.morphAttributes.normal!==void 0,A=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],p=c.morphAttributes.normal||[],_=c.morphAttributes.color||[],y=0;v===!0&&(y=1),b===!0&&(y=2),A===!0&&(y=3);let x=c.attributes.position.count*y,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*E*4*m),f=new Qs(M,x,E,m);f.type=Qt,f.needsUpdate=!0;let S=y*4;for(let R=0;R<m;R++){let P=g[R],N=p[R],D=_[R],k=x*E*4*R;for(let U=0;U<P.count;U++){let G=U*S;v===!0&&(s.fromBufferAttribute(P,U),M[k+G+0]=s.x,M[k+G+1]=s.y,M[k+G+2]=s.z,M[k+G+3]=0),b===!0&&(s.fromBufferAttribute(N,U),M[k+G+4]=s.x,M[k+G+5]=s.y,M[k+G+6]=s.z,M[k+G+7]=0),A===!0&&(s.fromBufferAttribute(D,U),M[k+G+8]=s.x,M[k+G+9]=s.y,M[k+G+10]=s.z,M[k+G+11]=D.itemSize===4?s.w:1)}}d={count:m,texture:f,size:new Ge(x,E)},n.set(c,d),c.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let v=0;for(let A=0;A<l.length;A++)v+=l[A];let b=c.morphTargetsRelative?1:1-v;o.getUniforms().setValue(i,"morphTargetBaseInfluence",b),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function hm(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,m=l.geometry,d=e.get(l,m);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let v=l.skeleton;r.get(v)!==u&&(v.update(),r.set(v,u))}return d}function c(){r=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:c}}var um={[Bc]:"LINEAR_TONE_MAPPING",[kc]:"REINHARD_TONE_MAPPING",[zc]:"CINEON_TONE_MAPPING",[Hc]:"ACES_FILMIC_TONE_MAPPING",[Vc]:"AGX_TONE_MAPPING",[Wc]:"NEUTRAL_TONE_MAPPING",[Gc]:"CUSTOM_TONE_MAPPING"};function dm(i,e,t,n,s,r){let a=new Dt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,o=null,l=null,u=new It;u.setAttribute("position",new dn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new dn([0,2,0,0,2,0],2));let m=new nt({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new je(u,m),v=new Ts(-1,1,1,-1,0,1),b=null,A=null,g=!1,p,_=null,y=[],x=!1,E=performance.now();this.setSize=function(M,f){a.setSize(M,f),c!==null&&c.setSize(M,f),o!==null&&o.setSize(M,f);for(let S=0;S<y.length;S++){let C=y[S];C.setSize&&C.setSize(M,f)}},this.setEffects=function(M){y=M,x=y.length>0&&y[0].isRenderPass===!0;let f=a.width,S=a.height;y.length>0&&c===null&&(c=new Dt(f,S,{type:Jt,depthBuffer:!1,stencilBuffer:!1}),o=new Dt(f,S,{type:Jt,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&y.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new Dn(f,S),r===!0&&(l.format=ei,l.type=Yi)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<y.length;R++){let P=y[R];P.setSize&&P.setSize(f,S),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(M,f){if(g||M.toneMapping===Qn&&y.length===0)return!1;if(_=f,f!==null){let S=f.width,C=f.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return x===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=Qn,!0},this.hasRenderPass=function(){return x},this.end=function(M){M.toneMapping=p,g=!0;let f=performance.now(),S=(f-E)/1e3;E=f;let C=a,R=c;for(let P=0;P<y.length;P++){let N=y[P];N.enabled!==!1&&(N.render(M,R,C,S),N.needsSwap!==!1&&(C=R,R=R===c?o:c))}if(b!==M.outputColorSpace||A!==M.toneMapping){b=M.outputColorSpace,A=M.toneMapping,m.defines={},ot.getTransfer(b)===gt&&(m.defines.SRGB_TRANSFER="");let P=um[A];P&&(m.defines[P]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(_),M.render(d,v),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),m.dispose()}}var gu=new Zt,vu=new Dn(1,1),xu=new or(1),bu=new Qs,_u=new Wi,yu=new rr,Yh=[],Jh=[],$h=new Float32Array(16),Zh=new Float32Array(9),Qh=new Float32Array(4);function Ds(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Yh[s];if(r===void 0&&(r=new Float32Array(s),Yh[s]=r),e!==0){n.toArray(r,0);for(let a=1,c=0;a!==e;++a)c+=t,i[a].toArray(r,c)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Uo(i,e){let t=Jh[e];t===void 0&&(t=new Int32Array(e),Jh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function vm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Xt(t,n))return;Qh.set(n),i.uniformMatrix2fv(this.addr,!1,Qh),Kt(t,n)}}function xm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Xt(t,n))return;Zh.set(n),i.uniformMatrix3fv(this.addr,!1,Zh),Kt(t,n)}}function bm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Xt(t,n))return;$h.set(n),i.uniformMatrix4fv(this.addr,!1,$h),Kt(t,n)}}function _m(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function Mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function Sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function wm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function Am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function Oo(i){return i.version===0&&(i.compareFunction=nl,i.needsUpdate=!0),i}function Rm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Oo(vu):r=gu,t.setTexture2D(e||r,s)}function Cm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_u,s)}function Pm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Oo(xu):r=yu,t.setTextureCube(e||r,s)}function Im(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bu,s)}function Lm(i){switch(i){case 5126:return fm;case 35664:return pm;case 35665:return mm;case 35666:return gm;case 35674:return vm;case 35675:return xm;case 35676:return bm;case 5124:case 35670:return _m;case 35667:case 35671:return ym;case 35668:case 35672:return Mm;case 35669:case 35673:return Sm;case 5125:return wm;case 36294:return Em;case 36295:return Tm;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return Rm;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return Pm;case 36289:case 36303:case 36311:case 36292:return Im}}function Dm(i,e){i.uniform1fv(this.addr,e)}function Nm(i,e){let t=Ds(e,this.size,2);i.uniform2fv(this.addr,t)}function Fm(i,e){let t=Ds(e,this.size,3);i.uniform3fv(this.addr,t)}function Um(i,e){let t=Ds(e,this.size,4);i.uniform4fv(this.addr,t)}function Om(i,e){let t=Ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bm(i,e){let t=Ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function km(i,e){let t=Ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zm(i,e){i.uniform1iv(this.addr,e)}function Hm(i,e){i.uniform2iv(this.addr,e)}function Gm(i,e){i.uniform3iv(this.addr,e)}function Vm(i,e){i.uniform4iv(this.addr,e)}function Wm(i,e){i.uniform1uiv(this.addr,e)}function qm(i,e){i.uniform2uiv(this.addr,e)}function Xm(i,e){i.uniform3uiv(this.addr,e)}function Km(i,e){i.uniform4uiv(this.addr,e)}function jm(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Oo(vu):a=gu;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||a,r[c])}function Ym(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_u,r[a])}function Jm(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Oo(xu):a=yu;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||a,r[c])}function $m(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bu,r[a])}function Zm(i){switch(i){case 5126:return Dm;case 35664:return Nm;case 35665:return Fm;case 35666:return Um;case 35674:return Om;case 35675:return Bm;case 35676:return km;case 5124:case 35670:return zm;case 35667:case 35671:return Hm;case 35668:case 35672:return Gm;case 35669:case 35673:return Vm;case 5125:return Wm;case 36294:return qm;case 36295:return Xm;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return Ym;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return $m}}var dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lm(t.type)}},fl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zm(t.type)}},pl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let c=s[r];c.setValue(e,t[c.id],n)}}},ll=/(\w+)(\])?(\[|\.)?/g;function eu(i,e){i.seq.push(e),i.map[e.id]=e}function Qm(i,e,t){let n=i.name,s=n.length;for(ll.lastIndex=0;;){let r=ll.exec(n),a=ll.lastIndex,c=r[1],o=r[2]==="]",l=r[3];if(o&&(c=c|0),l===void 0||l==="["&&a+2===s){eu(t,l===void 0?new dl(c,i,e):new fl(c,i,e));break}else{let m=t.map[c];m===void 0&&(m=new pl(c),eu(t,m)),t=m}}}var Is=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let c=e.getActiveUniform(t,a),o=e.getUniformLocation(t,c.name);Qm(c,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let c=t[r],o=n[c.id];o.needsUpdate!==!1&&c.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function tu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var eg=37297,tg=0;function ng(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let c=a+1;n.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return n.join(`
`)}var nu=new Ke;function ig(i){ot._getMatrix(nu,ot.workingColorSpace,i);let e=`mat3( ${nu.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Js:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function iu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ng(i.getShaderSource(e),c)}else return r}function sg(i,e){let t=ig(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rg={[Bc]:"Linear",[kc]:"Reinhard",[zc]:"Cineon",[Hc]:"ACESFilmic",[Vc]:"AgX",[Wc]:"Neutral",[Gc]:"Custom"};function ag(i,e){let t=rg[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Io=new z;function og(){ot.getLuminanceCoefficients(Io);let i=Io.x.toFixed(4),e=Io.y.toFixed(4),t=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function lg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:c}}return t}function Er(i){return i!==""}function su(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ru(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function ml(i){return i.replace(ug,dg)}function dg(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ml(t)}var fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function au(i){return i.replace(fg,pg)}function pg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ou(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var mg={[fr]:"SHADOWMAP_TYPE_PCF",[Rs]:"SHADOWMAP_TYPE_VSM"};function gg(i){return mg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vg={[Li]:"ENVMAP_MODE_REFRACTION"};function xg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bg={[Oc]:"ENVMAP_BLENDING_MULTIPLY",[Eh]:"ENVMAP_BLENDING_MIX",[Th]:"ENVMAP_BLENDING_ADD"};function _g(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bg[i.combine]||"ENVMAP_BLENDING_NONE"}function yg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,c=t.fragmentShader,o=gg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=xg(t),m=_g(t),d=cg(t),v=lg(r),b=s.createProgram(),A,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Er).join(`
`),A.length>0&&(A+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Er).join(`
`),g.length>0&&(g+=`
`)):(A=[ou(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),g=[ou(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?rt.tonemapping_pars_fragment:"",t.toneMapping!==Qn?ag("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,sg("linearToOutputTexel",t.outputColorSpace),og(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Er).join(`
`)),a=ml(a),a=su(a,t),a=ru(a,t),c=ml(c),c=su(c,t),c=ru(c,t),a=au(a),c=au(c),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,A=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,g=["#define varying in",t.glslVersion===st?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===st?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=p+A+a,y=p+g+c,x=tu(s,s.VERTEX_SHADER,_),E=tu(s,s.FRAGMENT_SHADER,y);s.attachShader(b,x),s.attachShader(b,E),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function M(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(b)||"",N=s.getShaderInfoLog(x)||"",D=s.getShaderInfoLog(E)||"",k=P.trim(),U=N.trim(),G=D.trim(),B=!0,X=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,x,E);else{let K=iu(s,x,"vertex"),Z=iu(s,E,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+K+`
`+Z)}else k!==""?We("WebGLProgram: Program Info Log:",k):(U===""||G==="")&&(X=!1);X&&(R.diagnostics={runnable:B,programLog:k,vertexShader:{log:U,prefix:A},fragmentShader:{log:G,prefix:g}})}s.deleteShader(x),s.deleteShader(E),f=new Is(s,b),S=hg(s,b)}let f;this.getUniforms=function(){return f===void 0&&M(this),f};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(b,eg)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tg++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=x,this.fragmentShader=E,this}var Mg=0,gl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vl(e),t.set(e,n)),n}},vl=class{constructor(e){this.id=Mg++,this.code=e,this.usedTimes=0}};function Sg(i){return i===xn||i===yr||i===Mr}function wg(i,e,t,n,s,r){let a=new tr,c=new gl,o=new Set,l=[],u=new Map,m=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return o.add(f),f===0?"uv":`uv${f}`}function b(f,S,C,R,P,N){let D=R.fog,k=P.geometry,U=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?R.environment:null,G=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,B=e.get(f.envMap||U,G),X=d[f.type],K=n.precision;f.precision!==null&&(K=n.getMaxPrecision(f.precision),K!==f.precision&&We("WebGLProgram.getParameters:",f.precision,"not supported, using",K,"instead."));let Z=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,xe=Z!==void 0?Z.length:0,se=0;k.morphAttributes.position!==void 0&&(se=1),k.morphAttributes.normal!==void 0&&(se=2),k.morphAttributes.color!==void 0&&(se=3);let W,Y,ce,Q;if(X){let Te=ni[X];W=Te.vertexShader,Y=Te.fragmentShader}else{W=f.vertexShader,Y=f.fragmentShader;let Te=c.getVertexShaderStage(f),Qe=c.getFragmentShaderStage(f);c.update(f,Te,Qe),ce=Te.id,Q=Qe.id}let ue=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),Ce=P.isInstancedMesh===!0,ze=P.isBatchedMesh===!0,ge=!!f.map,Pe=!!f.matcap,Ue=!!B,Ye=Ue&&B.isPMREMTexture===!0,kt=!!f.aoMap,Tt=!!f.lightMap,ln=!!f.bumpMap&&f.wireframe===!1,bt=!!f.normalMap,vn=!!f.displacementMap,Ft=!!f.emissiveMap,en=!!f.metalnessMap,At=!!f.roughnessMap,hn=f.anisotropy>0,O=f.clearcoat>0,tn=f.diffuseRoughness>0,Mt=f.dispersion>0,St=f.retroreflectivity>0,be=f.iridescence>0,Pt=f.sheen>0,Be=f.transmission>0,qe=hn&&!!f.anisotropyMap,h=O&&!!f.clearcoatMap,w=O&&!!f.clearcoatNormalMap,H=O&&!!f.clearcoatRoughnessMap,J=tn&&!!f.diffuseRoughnessMap,ne=be&&!!f.iridescenceMap,_e=be&&!!f.iridescenceThicknessMap,Se=Pt&&!!f.sheenColorMap,ee=Pt&&!!f.sheenRoughnessMap,te=!!f.specularMap,ye=!!f.specularColorMap,Ie=!!f.specularIntensityMap,L=Be&&!!f.transmissionMap,$=Be&&!!f.thicknessMap,le=!!f.gradientMap,pe=!!f.alphaMap,Ee=f.alphaTest>0,he=!!f.alphaHash,ke=!!f.extensions,ae=Qn;f.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(ae=i.toneMapping);let Ze=Ye?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Fe={shaderID:X,shaderType:f.type,shaderName:f.name,vertexShader:W,fragmentShader:Y,defines:f.defines,customVertexShaderID:ce,customFragmentShaderID:Q,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:K,batching:ze,batchingColor:ze&&P._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&P.instanceColor!==null,instancingMorph:Ce&&P.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:ge,matcap:Pe,envMap:Ue,envMapMode:Ue&&B.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?Ze.length-1:null,envMapSize:Ye?Ze[0].width:null,aoMap:kt,lightMap:Tt,bumpMap:ln,normalMap:bt,displacementMap:vn,emissiveMap:Ft,normalMapObjectSpace:bt&&f.normalMapType===Ch,normalMapTangentSpace:bt&&f.normalMapType===Qc,packedNormalMap:bt&&f.normalMapType===Qc&&Sg(f.normalMap.format),metalnessMap:en,roughnessMap:At,anisotropy:hn,anisotropyMap:qe,clearcoat:O,clearcoatMap:h,clearcoatNormalMap:w,clearcoatRoughnessMap:H,diffuseRoughness:tn,diffuseRoughnessMap:J,dispersion:Mt,retroreflection:St,iridescence:be,iridescenceMap:ne,iridescenceThicknessMap:_e,sheen:Pt,sheenColorMap:Se,sheenRoughnessMap:ee,specularMap:te,specularColorMap:ye,specularIntensityMap:Ie,transmission:Be,transmissionMap:L,thicknessMap:$,gradientMap:le,opaque:f.transparent===!1&&f.blending===Cs&&f.alphaToCoverage===!1,alphaMap:pe,alphaTest:Ee,alphaHash:he,combine:f.combine,mapUv:ge&&v(f.map.channel),aoMapUv:kt&&v(f.aoMap.channel),lightMapUv:Tt&&v(f.lightMap.channel),bumpMapUv:ln&&v(f.bumpMap.channel),normalMapUv:bt&&v(f.normalMap.channel),displacementMapUv:vn&&v(f.displacementMap.channel),emissiveMapUv:Ft&&v(f.emissiveMap.channel),metalnessMapUv:en&&v(f.metalnessMap.channel),roughnessMapUv:At&&v(f.roughnessMap.channel),anisotropyMapUv:qe&&v(f.anisotropyMap.channel),clearcoatMapUv:h&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:w&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&v(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&v(f.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:ee&&v(f.sheenRoughnessMap.channel),specularMapUv:te&&v(f.specularMap.channel),specularColorMapUv:ye&&v(f.specularColorMap.channel),specularIntensityMapUv:Ie&&v(f.specularIntensityMap.channel),transmissionMapUv:L&&v(f.transmissionMap.channel),thicknessMapUv:$&&v(f.thicknessMap.channel),alphaMapUv:pe&&v(f.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(bt||hn),vertexNormals:!!k.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!k.attributes.uv&&(ge||pe),fog:!!D,useFog:f.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||k.attributes.normal===void 0&&bt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:re,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:se,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:ge&&f.map.isVideoTexture===!0&&ot.getTransfer(f.map.colorSpace)===gt,decodeVideoTextureEmissive:Ft&&f.emissiveMap.isVideoTexture===!0&&ot.getTransfer(f.emissiveMap.colorSpace)===gt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===yt,flipSided:f.side===gn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:ke&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&f.extensions.multiDraw===!0||ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Fe.vertexUv1s=o.has(1),Fe.vertexUv2s=o.has(2),Fe.vertexUv3s=o.has(3),o.clear(),Fe}function A(f){let S=[];if(f.shaderID?S.push(f.shaderID):(S.push(f.customVertexShaderID),S.push(f.customFragmentShaderID)),f.defines!==void 0)for(let C in f.defines)S.push(C),S.push(f.defines[C]);return f.isRawShaderMaterial===!1&&(g(S,f),p(S,f)),S.push(f.customProgramCacheKey),S.join()}function g(f,S){f.push(S.precision),f.push(S.outputColorSpace),f.push(S.envMapMode),f.push(S.envMapPMREM),f.push(S.envMapMaxLod),f.push(S.envMapSize),f.push(S.mapUv),f.push(S.alphaMapUv),f.push(S.lightMapUv),f.push(S.aoMapUv),f.push(S.bumpMapUv),f.push(S.normalMapUv),f.push(S.displacementMapUv),f.push(S.emissiveMapUv),f.push(S.metalnessMapUv),f.push(S.roughnessMapUv),f.push(S.anisotropyMapUv),f.push(S.clearcoatMapUv),f.push(S.clearcoatNormalMapUv),f.push(S.clearcoatRoughnessMapUv),f.push(S.diffuseRoughnessMapUv),f.push(S.iridescenceMapUv),f.push(S.iridescenceThicknessMapUv),f.push(S.sheenColorMapUv),f.push(S.sheenRoughnessMapUv),f.push(S.specularMapUv),f.push(S.specularColorMapUv),f.push(S.specularIntensityMapUv),f.push(S.transmissionMapUv),f.push(S.thicknessMapUv),f.push(S.combine),f.push(S.fogExp2),f.push(S.sizeAttenuation),f.push(S.morphTargetsCount),f.push(S.numSunLights),f.push(S.numDirLights),f.push(S.numPointLights),f.push(S.numSpotLights),f.push(S.numSpotLightMaps),f.push(S.numHemiLights),f.push(S.numRectAreaLights),f.push(S.numSunLightShadows),f.push(S.numDirLightShadows),f.push(S.numPointLightShadows),f.push(S.numSpotLightShadows),f.push(S.numSpotLightShadowsWithMaps),f.push(S.numLightProbeGrids),f.push(S.shadowMapType),f.push(S.toneMapping),f.push(S.numClippingPlanes),f.push(S.numClipIntersection),f.push(S.depthPacking)}function p(f,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function _(f){let S=d[f.type],C;if(S){let R=ni[S];C=Gh.clone(R.uniforms)}else C=f.uniforms;return C}function y(f,S){let C=u.get(S);return C!==void 0?++C.usedTimes:(C=new yg(i,S,f,s),l.push(C),u.set(S,C)),C}function x(f){if(--f.usedTimes===0){let S=l.indexOf(f);l[S]=l[l.length-1],l.pop(),u.delete(f.cacheKey),f.destroy()}}function E(f){c.remove(f)}function M(){c.dispose()}return{getParameters:b,getProgramCacheKey:A,getUniforms:_,acquireProgram:y,releaseProgram:x,releaseShaderCache:E,programs:l,dispose:M}}function Eg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function s(a,c,o){i.get(a)[c]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Tg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function cu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function lu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let v=0;return d.isInstancedMesh&&(v+=2),d.isSkinnedMesh&&(v+=1),v}function c(d,v,b,A,g,p){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:v,material:b,materialVariant:a(d),groupOrder:A,renderOrder:d.renderOrder,z:g,group:p},i[e]=_):(_.id=d.id,_.object=d,_.geometry=v,_.material=b,_.materialVariant=a(d),_.groupOrder=A,_.renderOrder=d.renderOrder,_.z=g,_.group=p),e++,_}function o(d,v,b,A,g,p,_){_.reversedDepth===!0&&(g=-g);let y=c(d,v,b,A,g,p);b.transmission>0?n.push(y):b.transparent===!0?s.push(y):t.push(y)}function l(d,v,b,A,g,p){let _=c(d,v,b,A,g,p);b.transmission>0?n.unshift(_):b.transparent===!0?s.unshift(_):t.unshift(_)}function u(d,v){t.length>1&&t.sort(d||Tg),n.length>1&&n.sort(v||cu),s.length>1&&s.sort(v||cu)}function m(){for(let d=e,v=i.length;d<v;d++){let b=i[d];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:m,sort:u}}function Ag(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new lu,i.set(n,[a])):s>=r.length?(a=new lu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new lt};break;case"SpotLight":t={position:new z,direction:new z,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Cg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Pg=0;function Ig(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Lg(i){let e=new Rg,t=Cg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new dt,a=new dt;function c(l){let u=0,m=0,d=0,v=0,b=0,A=0,g=0,p=0,_=0,y=0,x=0,E=0,M=0,f=0,S=0,C=0;l.sort(Ig);for(let P=0,N=l.length;P<N;P++){let D=l[P],k=D.color,U=D.intensity,G=D.distance,B=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===xn?B=D.shadow.map.texture:B=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=k.r*U,m+=k.g*U,d+=k.b*U;else if(D.isSunLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,Z=t.get(D);Z.shadowIntensity=K.intensity,Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[b]=Z,n.sunShadowMap[b]=B;let xe=K.getViewportCount();for(let se=0;se<xe;se++)n.sunShadowMatrix[A+se]=K.getMatrix(se),n.sunShadowCascade[A+se]=K._cascadeData[se];A+=xe,b++}n.sun[v]=X,v++}else if(D.isDirectionalLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,Z=t.get(D);Z.shadowIntensity=K.intensity,Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize=K.mapSize,n.directionalShadow[g]=Z,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=D.shadow.matrix,E++}n.directional[g]=X,g++}else if(D.isSpotLight){let X=e.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(k).multiplyScalar(U),X.distance=G,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[_]=X;let K=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,K.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[_]=K.matrix,D.castShadow){let Z=t.get(D);Z.shadowIntensity=K.intensity,Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize=K.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=B,f++}_++}else if(D.isRectAreaLight){let X=e.get(D);X.color.copy(k).multiplyScalar(U),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=X,y++}else if(D.isPointLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let K=D.shadow,Z=t.get(D);Z.shadowIntensity=K.intensity,Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize=K.mapSize,Z.shadowCameraNear=K.camera.near,Z.shadowCameraFar=K.camera.far,n.pointShadow[p]=Z,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=D.shadow.matrix,M++}n.point[p]=X,p++}else if(D.isHemisphereLight){let X=e.get(D);X.skyColor.copy(D.color).multiplyScalar(U),X.groundColor.copy(D.groundColor).multiplyScalar(U),n.hemi[x]=X,x++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=d;let R=n.hash;(R.sunLength!==v||R.directionalLength!==g||R.pointLength!==p||R.spotLength!==_||R.rectAreaLength!==y||R.hemiLength!==x||R.numSunShadows!==b||R.numDirectionalShadows!==E||R.numPointShadows!==M||R.numSpotShadows!==f||R.numSpotMaps!==S)&&(n.sun.length=v,n.directional.length=g,n.spot.length=_,n.rectArea.length=y,n.point.length=p,n.hemi.length=x,n.sunShadow.length=b,n.sunShadowMap.length=b,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,R.sunLength=v,R.directionalLength=g,R.pointLength=p,R.spotLength=_,R.rectAreaLength=y,R.hemiLength=x,R.numSunShadows=b,R.numDirectionalShadows=E,R.numPointShadows=M,R.numSpotShadows=f,R.numSpotMaps=S,n.version=Pg++)}function o(l,u){let m=0,d=0,v=0,b=0,A=0,g=0,p=u.matrixWorldInverse;for(let _=0,y=l.length;_<y;_++){let x=l[_];if(x.isSunLight){let E=n.sun[m];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(p),m++}else if(x.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),d++}else if(x.isSpotLight){let E=n.spot[b];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),b++}else if(x.isRectAreaLight){let E=n.rectArea[A];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),A++}else if(x.isPointLight){let E=n.point[v];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),v++}else if(x.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:c,setupView:o,state:n}}function hu(i){let e=new Lg(i),t=[],n=[],s=[];function r(m){u.camera=m,t.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function c(m){n.push(m)}function o(){e.setup(t),s.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function l(m){e.setupView(t,m)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:c}}function Dg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),c;return a===void 0?(c=new hu(i),e.set(s,[c])):r>=a.length?(c=new hu(i),a.push(c)):c=a[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fg=`uniform sampler2D shadow_pass;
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
}`,Ug=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Og=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],uu=new dt,wr=new z,hl=new z;function Bg(i,e,t){let n=new Xi,s=new Ge,r=new Ge,a=new ut,c=new La,o=new Da,l={},u=t.maxTextureSize,m={[Ii]:gn,[gn]:Ii,[yt]:yt},d=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:Ng,fragmentShader:Fg}),v=d.clone();v.defines.HORIZONTAL_PASS=1;let b=new It;b.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new je(b,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let p=this.type;this.render=function(M,f,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===ch&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fr);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ki),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=p!==this.type;D&&f.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(U=>U.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,U=M.length;k<U;k++){let G=M[k],B=G.shadow;if(B===void 0){We("WebGLShadowMap:",G,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let X=B.getFrameExtents();s.multiply(X),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,B.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=K,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Rs){if(G.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Dt(s.x,s.y,{format:xn,type:Jt,minFilter:ft,magFilter:ft,generateMipmaps:!1}),B.map.texture.name=G.name+".shadowMap",B.map.depthTexture=new Dn(s.x,s.y,Qt),B.map.depthTexture.name=G.name+".shadowMapDepth",B.map.depthTexture.format=Yn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=vt,B.map.depthTexture.magFilter=vt}else G.isPointLight?(B.map=new Tr(s.x),B.map.depthTexture=new or(s.x,En)):(B.map=new Dt(s.x,s.y),B.map.depthTexture=new Dn(s.x,s.y,En)),B.map.depthTexture.name=G.name+".shadowMap",B.map.depthTexture.format=Yn,this.type===fr?(B.map.depthTexture.compareFunction=K?tl:el,B.map.depthTexture.minFilter=ft,B.map.depthTexture.magFilter=ft):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=vt,B.map.depthTexture.magFilter=vt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();G.isPointLight!==!0&&B.updateMatrices(G,S);let xe=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let se=0;se<Z;se++){let W=B.getCamera(se);if(G.isPointLight){let Y=B.camera,ce=B.matrix,Q=G.distance||Y.far;Q!==Y.far&&(Y.far=Q,Y.updateProjectionMatrix()),wr.setFromMatrixPosition(G.matrixWorld),Y.position.copy(wr),hl.copy(Y.position),hl.add(Ug[se]),Y.up.copy(Og[se]),Y.lookAt(hl),Y.updateMatrixWorld(),ce.makeTranslation(-wr.x,-wr.y,-wr.z),uu.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(uu,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,se),i.clear();else{se===0&&(i.setRenderTarget(B.map),i.clear());let Y=B.getViewport(se);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),N.viewport(a)}n=B.getFrustum(se),x(f,S,W,G,xe,this.type)}B.isPointLightShadow!==!0&&this.type===Rs&&_(B,S),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(C,R,P)};function _(M,f){let S=e.update(A);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,v.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,v.needsUpdate=!0),M.mapPass===null?M.mapPass=new Dt(s.x,s.y,{format:xn,type:Jt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(f,null,S,d,A,null),v.uniforms.shadow_pass.value=M.mapPass.texture,v.uniforms.resolution.value.set(M.map.width,M.map.height),v.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(f,null,S,v,A,null)}function y(M,f,S,C){let R=null,P=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)R=P;else if(R=S.isPointLight===!0?o:c,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let N=R.uuid,D=f.uuid,k=l[N];k===void 0&&(k={},l[N]=k);let U=k[D];U===void 0&&(U=R.clone(),k[D]=U,f.addEventListener("dispose",E)),R=U}if(R.visible=f.visible,R.wireframe=f.wireframe,C===Rs?R.side=f.shadowSide!==null?f.shadowSide:f.side:R.side=f.shadowSide!==null?f.shadowSide:m[f.side],R.alphaMap=f.alphaMap,R.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,R.map=f.map,R.clipShadows=f.clipShadows,R.clippingPlanes=f.clippingPlanes,R.clipIntersection=f.clipIntersection,R.displacementMap=f.displacementMap,R.displacementScale=f.displacementScale,R.displacementBias=f.displacementBias,R.wireframeLinewidth=f.wireframeLinewidth,R.linewidth=f.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=i.properties.get(R);N.light=S}return R}function x(M,f,S,C,R,P){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===Rs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let k=e.update(M),U=M.material;if(Array.isArray(U)){let G=k.groups;for(let B=0,X=G.length;B<X;B++){let K=G[B],Z=U[K.materialIndex];if(Z&&Z.visible){let xe=y(M,Z,C,P);M.onBeforeShadow(i,M,f,S,k,xe,K),i.renderBufferDirect(S,null,k,xe,M,K),M.onAfterShadow(i,M,f,S,k,xe,K)}}}else if(U.visible){let G=y(M,U,C,P);M.onBeforeShadow(i,M,f,S,k,G,null),i.renderBufferDirect(S,null,k,G,M,null),M.onAfterShadow(i,M,f,S,k,G,null)}}let D=M.children;for(let k=0,U=D.length;k<U;k++)x(D[k],f,S,C,R,P)}function E(M){M.target.removeEventListener("dispose",E);for(let S in l){let C=l[S],R=M.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function kg(i,e){function t(){let L=!1,$=new ut,le=null,pe=new ut(0,0,0,0);return{setMask:function(Ee){le!==Ee&&!L&&(i.colorMask(Ee,Ee,Ee,Ee),le=Ee)},setLocked:function(Ee){L=Ee},setClear:function(Ee,he,ke,ae,Ze){Ze===!0&&(Ee*=ae,he*=ae,ke*=ae),$.set(Ee,he,ke,ae),pe.equals($)===!1&&(i.clearColor(Ee,he,ke,ae),pe.copy($))},reset:function(){L=!1,le=null,pe.set(-1,0,0,0)}}}function n(){let L=!1,$=!1,le=null,pe=null,Ee=null;return{setReversed:function(he){if($!==he){let ke=e.get("EXT_clip_control");he?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),$=he;let ae=Ee;Ee=null,this.setClear(ae)}},getReversed:function(){return $},setTest:function(he){he?re(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(he){le!==he&&!L&&(i.depthMask(he),le=he)},setFunc:function(he){if($&&(he=zh[he]),pe!==he){switch(he){case ga:i.depthFunc(i.NEVER);break;case va:i.depthFunc(i.ALWAYS);break;case xa:i.depthFunc(i.LESS);break;case an:i.depthFunc(i.LEQUAL);break;case ba:i.depthFunc(i.EQUAL);break;case _a:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=he}},setLocked:function(he){L=he},setClear:function(he){Ee!==he&&(Ee=he,$&&(he=1-he),i.clearDepth(he))},reset:function(){L=!1,le=null,pe=null,Ee=null,$=!1}}}function s(){let L=!1,$=null,le=null,pe=null,Ee=null,he=null,ke=null,ae=null,Ze=null;return{setTest:function(Fe){L||(Fe?re(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(Fe){$!==Fe&&!L&&(i.stencilMask(Fe),$=Fe)},setFunc:function(Fe,Te,Qe){(le!==Fe||pe!==Te||Ee!==Qe)&&(i.stencilFunc(Fe,Te,Qe),le=Fe,pe=Te,Ee=Qe)},setOp:function(Fe,Te,Qe){(he!==Fe||ke!==Te||ae!==Qe)&&(i.stencilOp(Fe,Te,Qe),he=Fe,ke=Te,ae=Qe)},setLocked:function(Fe){L=Fe},setClear:function(Fe){Ze!==Fe&&(i.clearStencil(Fe),Ze=Fe)},reset:function(){L=!1,$=null,le=null,pe=null,Ee=null,he=null,ke=null,ae=null,Ze=null}}}let r=new t,a=new n,c=new s,o={},l=new WeakMap,u={},m={},d={},v=new WeakMap,b=[],A=null,g=!1,p=null,_=null,y=null,x=null,E=null,M=null,f=null,S=new lt(0,0,0),C=0,R=!1,P=null,N=null,D=null,k=null,U=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,X=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(K)[1]),B=X>=1):K.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),B=X>=2);let Z=null,xe={},se=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),Y=new ut().fromArray(se),ce=new ut().fromArray(W);function Q(L,$,le,pe){let Ee=new Uint8Array(4),he=i.createTexture();i.bindTexture(L,he),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<le;ke++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D($+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return he}let ue={};ue[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),re(i.DEPTH_TEST),a.setFunc(an),bt(!1),vn(Dc),re(i.CULL_FACE),Tt(Ki);function re(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Ce(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function ze(L,$){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===$&&d[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),d[i.DRAW_FRAMEBUFFER]=$,d[i.READ_FRAMEBUFFER]=$,!0):d[L]===$?!1:(i.bindFramebuffer(L,$),d[L]=$,!0)}function ge(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function Pe(L,$){let le=b,pe=!1;if(L){le=v.get($),le===void 0&&(le=[],v.set($,le));let Ee=L.textures;if(le.length!==Ee.length||le[0]!==i.COLOR_ATTACHMENT0){for(let he=0,ke=Ee.length;he<ke;he++)le[he]=i.COLOR_ATTACHMENT0+he;le.length=Ee.length,pe=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,pe=!0);pe&&i.drawBuffers(le)}function Ue(L){return A!==L?(i.useProgram(L),A=L,!0):!1}let Ye={[ji]:i.FUNC_ADD,[lh]:i.FUNC_SUBTRACT,[hh]:i.FUNC_REVERSE_SUBTRACT};Ye[uh]=i.MIN,Ye[dh]=i.MAX;let kt={[fh]:i.ZERO,[Fn]:i.ONE,[ph]:i.SRC_COLOR,[pr]:i.SRC_ALPHA,[_h]:i.SRC_ALPHA_SATURATE,[xh]:i.DST_COLOR,[gh]:i.DST_ALPHA,[mh]:i.ONE_MINUS_SRC_COLOR,[fi]:i.ONE_MINUS_SRC_ALPHA,[bh]:i.ONE_MINUS_DST_COLOR,[vh]:i.ONE_MINUS_DST_ALPHA,[yh]:i.CONSTANT_COLOR,[Mh]:i.ONE_MINUS_CONSTANT_COLOR,[Sh]:i.CONSTANT_ALPHA,[wh]:i.ONE_MINUS_CONSTANT_ALPHA};function Tt(L,$,le,pe,Ee,he,ke,ae,Ze,Fe){if(L===Ki){g===!0&&(Ce(i.BLEND),g=!1);return}if(g===!1&&(re(i.BLEND),g=!0),L!==Nn){if(L!==p||Fe!==R){if((_!==ji||E!==ji)&&(i.blendEquation(i.FUNC_ADD),_=ji,E=ji),Fe)switch(L){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nc:i.blendFunc(i.ONE,i.ONE);break;case Fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",L);break}else switch(L){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fc:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uc:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",L);break}y=null,x=null,M=null,f=null,S.set(0,0,0),C=0,p=L,R=Fe}return}Ee=Ee||$,he=he||le,ke=ke||pe,($!==_||Ee!==E)&&(i.blendEquationSeparate(Ye[$],Ye[Ee]),_=$,E=Ee),(le!==y||pe!==x||he!==M||ke!==f)&&(i.blendFuncSeparate(kt[le],kt[pe],kt[he],kt[ke]),y=le,x=pe,M=he,f=ke),(ae.equals(S)===!1||Ze!==C)&&(i.blendColor(ae.r,ae.g,ae.b,Ze),S.copy(ae),C=Ze),p=L,R=!1}function ln(L,$){L.side===yt?Ce(i.CULL_FACE):re(i.CULL_FACE);let le=L.side===gn;$&&(le=!le),bt(le),L.blending===Cs&&L.transparent===!1?Tt(Ki):Tt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let pe=L.stencilWrite;c.setTest(pe),pe&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),en(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(L){P!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),P=L)}function vn(L){L!==ah?(re(i.CULL_FACE),L!==N&&(L===Dc?i.cullFace(i.BACK):L===oh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),N=L}function Ft(L){L!==D&&(B&&i.lineWidth(L),D=L)}function en(L,$,le){L?(re(i.POLYGON_OFFSET_FILL),(k!==$||U!==le)&&(k=$,U=le,a.getReversed()&&($=-$,le=-le),i.polygonOffset($,le))):Ce(i.POLYGON_OFFSET_FILL)}function At(L){L?re(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function hn(L){L===void 0&&(L=i.TEXTURE0+G-1),Z!==L&&(i.activeTexture(L),Z=L)}function O(L,$,le){le===void 0&&(Z===null?le=i.TEXTURE0+G-1:le=Z);let pe=xe[le];pe===void 0&&(pe={type:void 0,texture:void 0},xe[le]=pe),(pe.type!==L||pe.texture!==$)&&(Z!==le&&(i.activeTexture(le),Z=le),i.bindTexture(L,$||ue[L]),pe.type=L,pe.texture=$)}function tn(){let L=xe[Z];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Mt(){try{i.compressedTexImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function St(){try{i.compressedTexImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function be(){try{i.texSubImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function Pt(){try{i.texSubImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function Be(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function h(){try{i.texStorage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function w(){try{i.texStorage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function H(){try{i.texImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function J(){try{i.texImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function ne(L){return m[L]!==void 0?m[L]:i.getParameter(L)}function _e(L,$){m[L]!==$&&(i.pixelStorei(L,$),m[L]=$)}function Se(L){Y.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function ee(L){ce.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ce.copy(L))}function te(L,$){let le=l.get($);le===void 0&&(le=new WeakMap,l.set($,le));let pe=le.get(L);pe===void 0&&(pe=i.getUniformBlockIndex($,L.name),i.uniformBlockBinding($,pe,pe),le.set(L,pe))}function ye(L,$,le){let Ee=l.get($).get(L);o[Ee]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ee,le),o[Ee]=le)}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},m={},Z=null,xe={},d={},o={},v=new WeakMap,b=[],A=null,g=!1,p=null,_=null,y=null,x=null,E=null,M=null,f=null,S=new lt(0,0,0),C=0,R=!1,P=null,N=null,D=null,k=null,U=null,Y.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:re,disable:Ce,bindFramebuffer:ze,getBoundFramebuffer:ge,drawBuffers:Pe,useProgram:Ue,setBlending:Tt,setMaterial:ln,setFlipSided:bt,setCullFace:vn,setLineWidth:Ft,setPolygonOffset:en,setScissorTest:At,activeTexture:hn,bindTexture:O,unbindTexture:tn,compressedTexImage2D:Mt,compressedTexImage3D:St,texImage2D:H,texImage3D:J,pixelStorei:_e,getParameter:ne,updateUBOMapping:te,uniformBlockBinding:ye,texStorage2D:h,texStorage3D:w,texSubImage2D:be,texSubImage3D:Pt,compressedTexSubImage2D:Be,compressedTexSubImage3D:qe,scissor:Se,viewport:ee,reset:Ie}}function zg(i,e,t,n,s,r,a){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ge,u=new WeakMap,m=new Set,d,v=new WeakMap,b=new Set,A=new FinalizationRegistry(h=>b.delete(h)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(h,w){return g?new OffscreenCanvas(h,w):Zs("canvas")}function _(h,w,H){let J=1,ne=qe(h);if((ne.width>H||ne.height>H)&&(J=H/Math.max(ne.width,ne.height)),J<1)if(typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&h instanceof ImageBitmap||typeof VideoFrame<"u"&&h instanceof VideoFrame){let _e=Math.floor(J*ne.width),Se=Math.floor(J*ne.height);d===void 0&&(d=p(_e,Se));let ee=w?p(_e,Se):d;return ee.width=_e,ee.height=Se,ee.getContext("2d").drawImage(h,0,0,_e,Se),We("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+_e+"x"+Se+")."),ee}else return"data"in h&&We("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),h;return h}function y(h){return h.type===Qt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:h.generateMipmaps}function x(h){i.generateMipmap(h)}function E(h){return h.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:h.isWebGL3DRenderTarget?i.TEXTURE_3D:h.isWebGLArrayRenderTarget||h.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(h,w,H,J,ne,_e=!1){if(h!==null){if(i[h]!==void 0)return i[h];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+h+"'")}let Se;J&&(Se=e.get("EXT_texture_norm16"),Se||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=w;if(w===i.RED&&(H===i.FLOAT&&(ee=i.R32F),H===i.HALF_FLOAT&&(ee=i.R16F),H===i.UNSIGNED_BYTE&&(ee=i.R8),H===i.UNSIGNED_SHORT&&Se&&(ee=Se.R16_EXT),H===i.SHORT&&Se&&(ee=Se.R16_SNORM_EXT)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.R8UI),H===i.UNSIGNED_SHORT&&(ee=i.R16UI),H===i.UNSIGNED_INT&&(ee=i.R32UI),H===i.BYTE&&(ee=i.R8I),H===i.SHORT&&(ee=i.R16I),H===i.INT&&(ee=i.R32I)),w===i.RG&&(H===i.FLOAT&&(ee=i.RG32F),H===i.HALF_FLOAT&&(ee=i.RG16F),H===i.UNSIGNED_BYTE&&(ee=i.RG8),H===i.UNSIGNED_SHORT&&Se&&(ee=Se.RG16_EXT),H===i.SHORT&&Se&&(ee=Se.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RG8UI),H===i.UNSIGNED_SHORT&&(ee=i.RG16UI),H===i.UNSIGNED_INT&&(ee=i.RG32UI),H===i.BYTE&&(ee=i.RG8I),H===i.SHORT&&(ee=i.RG16I),H===i.INT&&(ee=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),H===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),H===i.UNSIGNED_INT&&(ee=i.RGB32UI),H===i.BYTE&&(ee=i.RGB8I),H===i.SHORT&&(ee=i.RGB16I),H===i.INT&&(ee=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),H===i.UNSIGNED_INT&&(ee=i.RGBA32UI),H===i.BYTE&&(ee=i.RGBA8I),H===i.SHORT&&(ee=i.RGBA16I),H===i.INT&&(ee=i.RGBA32I)),w===i.RGB&&(H===i.UNSIGNED_SHORT&&Se&&(ee=Se.RGB16_EXT),H===i.SHORT&&Se&&(ee=Se.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),w===i.RGBA){let te=_e?Js:ot.getTransfer(ne);H===i.FLOAT&&(ee=i.RGBA32F),H===i.HALF_FLOAT&&(ee=i.RGBA16F),H===i.UNSIGNED_BYTE&&(ee=te===gt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&Se&&(ee=Se.RGBA16_EXT),H===i.SHORT&&Se&&(ee=Se.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function f(h,w){let H;return h?w===null||w===En||w===Yi?H=i.DEPTH24_STENCIL8:w===Qt?H=i.DEPTH32F_STENCIL8:w===Ps&&(H=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===En||w===Yi?H=i.DEPTH_COMPONENT24:w===Qt?H=i.DEPTH_COMPONENT32F:w===Ps&&(H=i.DEPTH_COMPONENT16),H}function S(h,w){return y(h)===!0||h.isFramebufferTexture&&h.minFilter!==vt&&h.minFilter!==ft?Math.log2(Math.max(w.width,w.height))+1:h.mipmaps.length>0?h.mipmaps.length:h.isCompressedTexture&&Array.isArray(h.image)?w.mipmaps.length:1}function C(h){let w=new WeakRef(h);n.get(h).__ref=w,b.add(w),A.register(h,w,w)}function R(h){let w=n.get(h).__ref;w!==void 0&&(b.delete(w),A.unregister(w))}function P(h){D(h.target)}function N(h){k(h.target)}function D(h){h.removeEventListener("dispose",P),R(h),G(h),h.isVideoTexture&&u.delete(h),h.isHTMLTexture&&m.delete(h)}function k(h){h.removeEventListener("dispose",N),R(h),X(h)}function U(){for(let h of b){let w=h.deref();w!==void 0&&(w.isRenderTarget===!0?k(w):D(w))}b.clear(),m.clear()}function G(h){let w=n.get(h);if(w.__webglInit===void 0)return;let H=h.source,J=v.get(H);if(J){let ne=J[w.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&B(h),Object.keys(J).length===0&&v.delete(H)}n.remove(h)}function B(h){let w=n.get(h);i.deleteTexture(w.__webglTexture);let H=h.source,J=v.get(H);delete J[w.__cacheKey],a.memory.textures--}function X(h){let w=n.get(h);w.__depthDisposeCallback&&w.__depthDisposeCallback();let H=h.depthTexture;if(H&&H.renderTarget===h&&D(H),h.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(w.__webglFramebuffer[ne]))for(let _e=0;_e<w.__webglFramebuffer[ne].length;_e++)i.deleteFramebuffer(w.__webglFramebuffer[ne][_e]);else i.deleteFramebuffer(w.__webglFramebuffer[ne]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ne])}else{if(Array.isArray(w.__webglFramebuffer))for(let ne=0;ne<w.__webglFramebuffer.length;ne++)i.deleteFramebuffer(w.__webglFramebuffer[ne]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ne=0;ne<w.__webglColorRenderbuffer.length;ne++)w.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ne]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let J=h.textures;for(let ne=0,_e=J.length;ne<_e;ne++){let Se=n.get(J[ne]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),a.memory.textures--),n.remove(J[ne])}n.remove(h)}let K=0;function Z(){K=0}function xe(){return K}function se(h){K=h}function W(){let h=K;return h>=s.maxTextures&&We("WebGLTextures: Trying to use "+(h+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,h}function Y(h){let w=[];return w.push(h.wrapS),w.push(h.wrapT),w.push(h.wrapR||0),w.push(h.magFilter),w.push(h.minFilter),w.push(h.anisotropy),w.push(h.internalFormat),w.push(h.format),w.push(h.type),w.push(h.generateMipmaps),w.push(h.mipmapsAutoUpdate),w.push(h.premultiplyAlpha),w.push(h.flipY),w.push(h.unpackAlignment),w.push(h.colorSpace),w.join()}function ce(h,w){let H=n.get(h);if(h.isVideoTexture&&Pt(h),h.isRenderTargetTexture===!1&&h.isExternalTexture!==!0&&h.version>0&&H.__version!==h.version){let J=h.image;if(J===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(H,h,w);return}}else h.isExternalTexture&&(H.__webglTexture=h.sourceTexture?h.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function Q(h,w){let H=n.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&H.__version!==h.version){Tt(H,h,w);return}else h.isExternalTexture&&(H.__webglTexture=h.sourceTexture?h.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function ue(h,w){let H=n.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&H.__version!==h.version){Tt(H,h,w);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function re(h,w){let H=n.get(h);if(h.version>0&&H.__version!==h.version){ln(H,h,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}let Ce={[Lt]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[Sa]:i.MIRRORED_REPEAT},ze={[vt]:i.NEAREST,[qa]:i.NEAREST_MIPMAP_NEAREST,[Xc]:i.NEAREST_MIPMAP_LINEAR,[ft]:i.LINEAR,[Ah]:i.LINEAR_MIPMAP_NEAREST,[Yt]:i.LINEAR_MIPMAP_LINEAR},ge={[Ih]:i.NEVER,[nl]:i.ALWAYS,[Lh]:i.LESS,[el]:i.LEQUAL,[Dh]:i.EQUAL,[tl]:i.GEQUAL,[Nh]:i.GREATER,[Fh]:i.NOTEQUAL};function Pe(h,w){let H=w.magFilter,J=w.minFilter;if(w.type===Qt&&w.format!==Yn&&w.format!==ei&&e.has("OES_texture_float_linear")===!1&&((H!==vt||J!==vt&&J!==qa)&&jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=vt,J=J!==vt&&J!==ft&&w.mipmaps.length>0?qa:vt),i.texParameteri(h,i.TEXTURE_WRAP_S,Ce[w.wrapS]),i.texParameteri(h,i.TEXTURE_WRAP_T,Ce[w.wrapT]),(h===i.TEXTURE_3D||h===i.TEXTURE_2D_ARRAY)&&i.texParameteri(h,i.TEXTURE_WRAP_R,Ce[w.wrapR]),i.texParameteri(h,i.TEXTURE_MAG_FILTER,ze[H]),i.texParameteri(h,i.TEXTURE_MIN_FILTER,ze[J]),w.compareFunction&&(i.texParameteri(h,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(h,i.TEXTURE_COMPARE_FUNC,ge[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===vt||w.minFilter!==Xc&&w.minFilter!==Yt||w.type===Qt&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(h,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ue(h,w){let H=!1;h.__webglInit===void 0&&(h.__webglInit=!0,w.addEventListener("dispose",P),C(w));let J=w.source,ne=v.get(J);ne===void 0&&(ne={},v.set(J,ne));let _e=Y(w);if(_e!==h.__cacheKey){ne[_e]===void 0&&(ne[_e]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ne[_e].usedTimes++;let Se=ne[h.__cacheKey];Se!==void 0&&(ne[h.__cacheKey].usedTimes--,Se.usedTimes===0&&B(w)),h.__cacheKey=_e,h.__webglTexture=ne[_e].texture}return H}function Ye(h,w,H){return Math.floor(Math.floor(h/H)/w)}function kt(h,w,H,J){let _e=h.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,H,J,w.data);else{_e.sort((Ie,L)=>Ie.start-L.start);let Se=0;for(let Ie=1;Ie<_e.length;Ie++){let L=_e[Se],$=_e[Ie],le=L.start+L.count,pe=Ye($.start,w.width,4),Ee=Ye(L.start,w.width,4);$.start<=le+1&&pe===Ee&&Ye($.start+$.count-1,w.width,4)===pe?L.count=Math.max(L.count,$.start+$.count-L.start):(++Se,_e[Se]=$)}_e.length=Se+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ie=0,L=_e.length;Ie<L;Ie++){let $=_e[Ie],le=Math.floor($.start/4),pe=Math.ceil($.count/4),Ee=le%w.width,he=Math.floor(le/w.width),ke=pe,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,he),t.texSubImage2D(i.TEXTURE_2D,0,Ee,he,ke,ae,H,J,w.data)}h.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function Tt(h,w,H){let J=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=i.TEXTURE_3D);let ne=Ue(h,w),_e=w.source;t.bindTexture(J,h.__webglTexture,i.TEXTURE0+H);let Se=n.get(_e);if(_e.version!==Se.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ae=ot.getPrimaries(ot.workingColorSpace),Ze=w.colorSpace===gi?null:ot.getPrimaries(w.colorSpace),Fe=w.colorSpace===gi||ae===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let te=_(w.image,!1,s.maxTextureSize);te=Be(w,te);let ye=r.convert(w.format,w.colorSpace),Ie=r.convert(w.type),L=M(w.internalFormat,ye,Ie,w.normalized,w.colorSpace,w.isVideoTexture);Pe(J,w);let $,le=w.mipmaps,pe=w.isVideoTexture!==!0,Ee=Se.__version===void 0||ne===!0,he=_e.dataReady,ke=S(w,te);if(w.isDepthTexture)L=f(w.format===ei,w.type),Ee&&(pe?t.texStorage2D(i.TEXTURE_2D,1,L,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,L,te.width,te.height,0,ye,Ie,null));else if(w.isDataTexture)if(le.length>0){pe&&Ee&&t.texStorage2D(i.TEXTURE_2D,ke,L,le[0].width,le[0].height);for(let ae=0,Ze=le.length;ae<Ze;ae++)$=le[ae],pe?he&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,$.width,$.height,ye,Ie,$.data):t.texImage2D(i.TEXTURE_2D,ae,L,$.width,$.height,0,ye,Ie,$.data);w.generateMipmaps=!1}else pe?(Ee&&t.texStorage2D(i.TEXTURE_2D,ke,L,te.width,te.height),he&&kt(w,te,ye,Ie)):t.texImage2D(i.TEXTURE_2D,0,L,te.width,te.height,0,ye,Ie,te.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){pe&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,L,le[0].width,le[0].height,te.depth);for(let ae=0,Ze=le.length;ae<Ze;ae++)if($=le[ae],w.format!==Tn)if(ye!==null)if(pe){if(he)if(w.layerUpdates.size>0){let Fe=cl($.width,$.height,w.format,w.type);for(let Te of w.layerUpdates){let Qe=$.data.subarray(Te*Fe/$.data.BYTES_PER_ELEMENT,(Te+1)*Fe/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Te,$.width,$.height,1,ye,Qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,$.width,$.height,te.depth,ye,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,L,$.width,$.height,te.depth,0,$.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,$.width,$.height,te.depth,ye,Ie,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,L,$.width,$.height,te.depth,0,ye,Ie,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{pe&&Ee&&t.texStorage2D(i.TEXTURE_2D,ke,L,le[0].width,le[0].height);for(let ae=0,Ze=le.length;ae<Ze;ae++)$=le[ae],w.format!==Tn?ye!==null?pe?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,$.width,$.height,ye,$.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,L,$.width,$.height,0,$.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?he&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,$.width,$.height,ye,Ie,$.data):t.texImage2D(i.TEXTURE_2D,ae,L,$.width,$.height,0,ye,Ie,$.data)}else if(w.isDataArrayTexture)if(pe){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,L,te.width,te.height,te.depth),he)if(w.layerUpdates.size>0){let ae=cl(te.width,te.height,w.format,w.type);for(let Ze of w.layerUpdates){let Fe=te.data.subarray(Ze*ae/te.data.BYTES_PER_ELEMENT,(Ze+1)*ae/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,te.width,te.height,1,ye,Ie,Fe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ye,Ie,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,te.width,te.height,te.depth,0,ye,Ie,te.data);else if(w.isData3DTexture)pe?(Ee&&t.texStorage3D(i.TEXTURE_3D,ke,L,te.width,te.height,te.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ye,Ie,te.data)):t.texImage3D(i.TEXTURE_3D,0,L,te.width,te.height,te.depth,0,ye,Ie,te.data);else if(w.isFramebufferTexture){if(Ee)if(pe)t.texStorage2D(i.TEXTURE_2D,ke,L,te.width,te.height);else{let ae=te.width,Ze=te.height;for(let Fe=0;Fe<ke;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,L,ae,Ze,0,ye,Ie,null),ae>>=1,Ze>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ae=i.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==ae){ae.appendChild(te),m.add(w),ae.onpaint=Qe=>{let ht=Qe.changedElements;for(let _n of m)ht.includes(_n.image)&&(_n.needsUpdate=!0)},ae.requestPaint();return}let Ze;try{Ze=ae.getElementImageDefaultSize(te)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;ae.requestPaint();return}let Fe=Math.ceil(Ze.width),Te=Math.ceil(Ze.height);if(Fe===0||Te===0)return;(Ee||h.__width!==Fe||h.__height!==Te)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Fe,Te,0,i.RGBA,i.UNSIGNED_BYTE,null),h.__width=Fe,h.__height=Te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,te,{width:Fe,height:Te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(pe&&Ee){let ae=qe(le[0]);t.texStorage2D(i.TEXTURE_2D,ke,L,ae.width,ae.height)}for(let ae=0,Ze=le.length;ae<Ze;ae++)$=le[ae],pe?he&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ye,Ie,$):t.texImage2D(i.TEXTURE_2D,ae,L,ye,Ie,$);w.generateMipmaps=!1}else if(pe){if(Ee){let ae=qe(te);t.texStorage2D(i.TEXTURE_2D,ke,L,ae.width,ae.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Ie,te)}else t.texImage2D(i.TEXTURE_2D,0,L,ye,Ie,te);y(w)&&w.mipmapsAutoUpdate===!0&&x(J),Se.__version=_e.version,w.onUpdate&&w.onUpdate(w)}h.__version=w.version}function ln(h,w,H){if(w.image.length!==6)return;let J=Ue(h,w),ne=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,h.__webglTexture,i.TEXTURE0+H);let _e=n.get(ne);if(ne.version!==_e.__version||J===!0){t.activeTexture(i.TEXTURE0+H);let Se=ot.getPrimaries(ot.workingColorSpace),ee=w.colorSpace===gi?null:ot.getPrimaries(w.colorSpace),te=w.colorSpace===gi||Se===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ye=w.isCompressedTexture||w.image[0].isCompressedTexture,Ie=w.image[0]&&w.image[0].isDataTexture,L=[];for(let Te=0;Te<6;Te++)!ye&&!Ie?L[Te]=_(w.image[Te],!0,s.maxCubemapSize):L[Te]=Ie?w.image[Te].image:w.image[Te],L[Te]=Be(w,L[Te]);let $=L[0],le=r.convert(w.format,w.colorSpace),pe=r.convert(w.type),Ee=M(w.internalFormat,le,pe,w.normalized,w.colorSpace),he=w.isVideoTexture!==!0,ke=_e.__version===void 0||J===!0,ae=ne.dataReady,Ze=S(w,$);Pe(i.TEXTURE_CUBE_MAP,w);let Fe;if(w.isDepthTexture){if(Ee=f(w.format===ei,w.type),ke)if(he)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ee,$.width,$.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ee,$.width,$.height,0,le,pe,null)}else if(ye){he&&ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Ee,$.width,$.height);for(let Te=0;Te<6;Te++){Fe=L[Te].mipmaps;for(let Qe=0;Qe<Fe.length;Qe++){let ht=Fe[Qe];w.format!==Tn?le!==null?he?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe,0,0,ht.width,ht.height,le,ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe,Ee,ht.width,ht.height,0,ht.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe,0,0,ht.width,ht.height,le,pe,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe,Ee,ht.width,ht.height,0,le,pe,ht.data)}}}else{if(Fe=w.mipmaps,he&&ke){Fe.length>0&&Ze++;let Te=qe(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Ee,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Ie){he?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,L[Te].width,L[Te].height,le,pe,L[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ee,L[Te].width,L[Te].height,0,le,pe,L[Te].data);for(let Qe=0;Qe<Fe.length;Qe++){let _n=Fe[Qe].image[Te].image;he?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe+1,0,0,_n.width,_n.height,le,pe,_n.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe+1,Ee,_n.width,_n.height,0,le,pe,_n.data)}}else{he?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,le,pe,L[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ee,le,pe,L[Te]);for(let Qe=0;Qe<Fe.length;Qe++){let ht=Fe[Qe];he?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe+1,0,0,le,pe,ht.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe+1,Ee,le,pe,ht.image[Te])}}}y(w)&&w.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),_e.__version=ne.version,w.onUpdate&&w.onUpdate(w)}h.__version=w.version}function bt(h,w,H,J,ne,_e){let Se=r.convert(H.format,H.colorSpace),ee=r.convert(H.type),te=M(H.internalFormat,Se,ee,H.normalized,H.colorSpace),ye=n.get(w),Ie=n.get(H);if(Ie.__renderTarget=w,!ye.__hasExternalTextures){let L=Math.max(1,w.width>>_e),$=Math.max(1,w.height>>_e);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,_e,te,L,$,w.depth,0,Se,ee,null):t.texImage2D(ne,_e,te,L,$,0,Se,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,h),be(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ne,Ie.__webglTexture,0,St(w)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ne,Ie.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function vn(h,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,h),w.depthBuffer){let J=w.depthTexture,ne=J&&J.isDepthTexture?J.type:null,_e=f(w.stencilBuffer,ne),Se=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(w),_e,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(w),_e,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,_e,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,h)}else{let J=w.textures;for(let ne=0;ne<J.length;ne++){let _e=J[ne],Se=r.convert(_e.format,_e.colorSpace),ee=r.convert(_e.type),te=M(_e.internalFormat,Se,ee,_e.normalized,_e.colorSpace);be(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(w),te,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(w),te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,te,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(h,w,H){let J=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,h),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(w.depthTexture);ne.__renderTarget=w;let _e=J?w.depthTexture.image[0]:w.depthTexture.image;(!ne.__webglTexture||_e.width!==w.width||_e.height!==w.height)&&(_e.width=w.width,_e.height=w.height,w.depthTexture.needsUpdate=!0),J?re(w.depthTexture,0):ce(w.depthTexture,0);let Se=ne.__webglTexture,ee=St(w),te=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ye=w.depthTexture.format===ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Yn)be(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,te,Se,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ye,te,Se,0);else if(w.depthTexture.format===ei)be(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,te,Se,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ye,te,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function en(h){let w=n.get(h),H=h.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==h.depthTexture){let J=h.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){let ne=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",ne)};J.addEventListener("dispose",ne),w.__depthDisposeCallback=ne}w.__boundDepthTexture=J}if(h.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let J=0;J<6;J++)Ft(w.__webglFramebuffer[J],h,J);else h.texture.mipmaps.length>0?Ft(w.__webglFramebuffer[0],h,0):Ft(w.__webglFramebuffer,h,0);else if(H){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=i.createRenderbuffer(),vn(w.__webglDepthbuffer[J],h,!1);else{let ne=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=w.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,_e)}}else if(h.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),vn(w.__webglDepthbuffer,h,!1);else{let ne=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function At(h,w,H){let J=n.get(h);w!==void 0&&bt(J.__webglFramebuffer,h,h.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&en(h)}function hn(h){let w=h.texture,H=n.get(h),J=n.get(w);h.addEventListener("dispose",N),C(h);let ne=h.textures,_e=h.isWebGLCubeRenderTarget===!0,Se=ne.length>1;if(Se||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=w.version,a.memory.textures++),_e){H.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0){H.__webglFramebuffer[ee]=[];for(let te=0;te<w.mipmaps.length;te++)H.__webglFramebuffer[ee][te]=i.createFramebuffer()}else H.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(w.mipmaps.length>0){H.__webglFramebuffer=[];for(let ee=0;ee<w.mipmaps.length;ee++)H.__webglFramebuffer[ee]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Se)for(let ee=0,te=ne.length;ee<te;ee++){let ye=n.get(ne[ee]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(h.samples>0&&be(h)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ee=0;ee<ne.length;ee++){let te=ne[ee];H.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ee]);let ye=r.convert(te.format,te.colorSpace),Ie=r.convert(te.type),L=M(te.internalFormat,ye,Ie,te.normalized,te.colorSpace,h.isXRRenderTarget===!0),$=St(h);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,L,h.width,h.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,H.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),h.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),vn(H.__webglDepthRenderbuffer,h,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,w);for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)bt(H.__webglFramebuffer[ee][te],h,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else bt(H.__webglFramebuffer[ee],h,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);y(w)?x(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let ee=0,te=ne.length;ee<te;ee++){let ye=ne[ee],Ie=n.get(ye),L=i.TEXTURE_2D;(h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(L=h.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Ie.__webglTexture),Pe(L,ye),bt(H.__webglFramebuffer,h,ye,i.COLOR_ATTACHMENT0+ee,L,0),y(ye)&&x(L)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(ee=h.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,J.__webglTexture),Pe(ee,w),w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)bt(H.__webglFramebuffer[te],h,w,i.COLOR_ATTACHMENT0,ee,te);else bt(H.__webglFramebuffer,h,w,i.COLOR_ATTACHMENT0,ee,0);y(w)?x(ee):w.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}h.depthBuffer&&en(h)}function O(h){let w=h.textures;for(let H=0,J=w.length;H<J;H++){let ne=w[H];if(y(ne)&&ne.mipmapsAutoUpdate===!0){let _e=E(h),Se=n.get(ne).__webglTexture;t.bindTexture(_e,Se),x(_e),t.unbindTexture()}}}let tn=[];function Mt(h){if(h.samples>0){if(be(h)===!1){let w=h.textures,H=h.width,J=h.height,ne=i.COLOR_BUFFER_BIT,_e=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(h),ee=w.length>1;if(ee)for(let ye=0;ye<w.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),h.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ye=0;ye<w.length;ye++){if(h.resolveDepthBuffer&&(h.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),h.stencilBuffer&&h.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[ye]);let Ie=n.get(w[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,H,J,0,0,H,J,ne,i.NEAREST),o===!0&&(tn.length=0,tn.push(i.COLOR_ATTACHMENT0+ye),h.depthBuffer&&h.storeMultisampledDepthBuffer===!1&&tn.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let ye=0;ye<w.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Se.__webglColorRenderbuffer[ye]);let Ie=n.get(w[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(h.depthBuffer&&h.storeMultisampledDepthBuffer===!1&&o){let w=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function St(h){return Math.min(s.maxSamples,h.samples)}function be(h){let w=n.get(h);return h.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Pt(h){let w=a.render.frame;u.get(h)!==w&&(u.set(h,w),h.update())}function Be(h,w){let H=h.colorSpace,J=h.format,ne=h.type;return h.isCompressedTexture===!0||h.isVideoTexture===!0||H!==Vi&&H!==gi&&(ot.getTransfer(H)===gt?(J!==Tn||ne!==Ot)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",H)),w}function qe(h){return typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement?(l.width=h.naturalWidth||h.width,l.height=h.naturalHeight||h.height):typeof VideoFrame<"u"&&h instanceof VideoFrame?(l.width=h.displayWidth,l.height=h.displayHeight):(l.width=h.width,l.height=h.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=Z,this.getTextureUnits=xe,this.setTextureUnits=se,this.setTexture2D=ce,this.setTexture2DArray=Q,this.setTexture3D=ue,this.setTextureCube=re,this.rebindTextures=At,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=en,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=be,this.dispose=U}function Hg(i,e){function t(n,s=gi){let r,a=ot.getTransfer(s);if(n===Ot)return i.UNSIGNED_BYTE;if(n===Ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kc)return i.BYTE;if(n===jc)return i.SHORT;if(n===Ps)return i.UNSIGNED_SHORT;if(n===Xa)return i.INT;if(n===En)return i.UNSIGNED_INT;if(n===Qt)return i.FLOAT;if(n===Jt)return i.HALF_FLOAT;if(n===$c)return i.ALPHA;if(n===Zc)return i.RGB;if(n===Tn)return i.RGBA;if(n===Yn)return i.DEPTH_COMPONENT;if(n===ei)return i.DEPTH_STENCIL;if(n===mi)return i.RED;if(n===Ya)return i.RED_INTEGER;if(n===xn)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===$a)return i.RGBA_INTEGER;if(n===vr||n===xr||n===br||n===_r)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Za||n===Qa||n===eo||n===to)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===no||n===io||n===so||n===ro||n===ao||n===yr||n===oo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===no||n===io)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===so)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ro)return r.COMPRESSED_R11_EAC;if(n===ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===yr)return r.COMPRESSED_RG11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===co||n===lo||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===vo||n===xo||n===bo||n===_o||n===yo||n===Mo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===co)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ho)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===po)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===go)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_o)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===So||n===wo||n===Eo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===So)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Eo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===To||n===Ao||n===Mr||n===Ro)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===To)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Gg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vg=`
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

}`,xl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new cr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zn({vertexShader:Gg,fragmentShader:Vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new hr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bl=class extends Jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,c="local-floor",o=1,l=null,u=null,m=null,d=null,v=null,b=null,A=typeof XRWebGLBinding<"u",g=new xl,p={},_=t.getContextAttributes(),y=null,x=null,E=[],M=[],f=new Ge,S=null,C=null,R=new un;R.viewport=new ut;let P=new un;P.viewport=new ut;let N=[R,P],D=new Wa,k=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ce=E[Y];return ce===void 0&&(ce=new Ss,E[Y]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Y){let ce=E[Y];return ce===void 0&&(ce=new Ss,E[Y]=ce),ce.getGripSpace()},this.getHand=function(Y){let ce=E[Y];return ce===void 0&&(ce=new Ss,E[Y]=ce),ce.getHandSpace()};function G(Y){let ce=M.indexOf(Y.inputSource);if(ce===-1)return;let Q=E[ce];Q!==void 0&&(Q.update(Y.inputSource,Y.frame,l||a),Q.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",X);for(let Y=0;Y<E.length;Y++){let ce=M[Y];ce!==null&&(M[Y]=null,E[Y].disconnect(ce))}k=null,U=null,g.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(y),v=null,d=null,m=null,s=null,x=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(f.width,f.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){c=Y,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:v},this.getBinding=function(){return m===null&&A&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",B),s.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(f),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,ue=null,re=null;_.depth&&(re=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=_.stencil?ei:Yn,ue=_.stencil?Yi:En);let Ce={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};m=this.getBinding(),d=m.createProjectionLayer(Ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Dt(d.textureWidth,d.textureHeight,{format:Tn,type:Ot,depthTexture:new Dn(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Q={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),x=new Dt(v.framebufferWidth,v.framebufferHeight,{format:Tn,type:Ot,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await s.requestReferenceSpace(c),W.setContext(s),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(Y){for(let ce=0;ce<Y.removed.length;ce++){let Q=Y.removed[ce],ue=M.indexOf(Q);ue>=0&&(M[ue]=null,E[ue].disconnect(Q))}for(let ce=0;ce<Y.added.length;ce++){let Q=Y.added[ce],ue=M.indexOf(Q);if(ue===-1){for(let Ce=0;Ce<E.length;Ce++)if(Ce>=M.length){M.push(Q),ue=Ce;break}else if(M[Ce]===null){M[Ce]=Q,ue=Ce;break}if(ue===-1)break}let re=E[ue];re&&re.connect(Q)}}function K(Y,ce){ce===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ce.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ce=Y.near,Q=Y.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(Q=g.depthFar)),D.near=P.near=R.near=ce,D.far=P.far=R.far=Q,(k!==D.near||U!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,U=D.far),D.layers.mask=Y.layers.mask|6,R.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let ue=Y.parent,re=D.cameras;K(D,ue);for(let Ce=0;Ce<re.length;Ce++)K(re[Ce],ue);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),Z(Y,D,ue)};function Z(Y,ce,Q){Q===null?Y.matrix.copy(ce.matrixWorld):(Y.matrix.copy(Q.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ce.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ce.projectionMatrix),Y.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ea*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&v===null))return o},this.setFoveation=function(Y){o=Y,d!==null&&(d.fixedFoveation=Y),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Y){return p[Y]};let xe=null;function se(Y,ce){if(u=ce.getViewerPose(l||a),b=ce,u!==null){let Q=u.views;v!==null&&(e.setRenderTargetFramebuffer(x,v.framebuffer),e.setRenderTarget(x));let ue=!1;Q.length!==D.cameras.length&&(D.cameras.length=0,ue=!0);for(let ge=0;ge<Q.length;ge++){let Pe=Q[ge],Ue=null;if(v!==null)Ue=v.getViewport(Pe);else{let kt=m.getViewSubImage(d,Pe);Ue=kt.viewport,ge===0&&(e.setRenderTargetTextures(x,kt.colorTexture,kt.depthStencilTexture),e.setRenderTarget(x))}let Ye=N[ge];Ye===void 0&&(Ye=new un,Ye.layers.enable(ge),Ye.viewport=new ut,N[ge]=Ye),Ye.matrix.fromArray(Pe.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(Pe.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),ge===0&&(D.matrix.copy(Ye.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ue===!0&&D.cameras.push(Ye)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){m=n.getBinding();let ge=m.getDepthInformation(Q[0]);ge&&ge.isValid&&ge.texture&&g.init(ge,s.renderState)}if(re&&re.includes("camera-access")&&A){e.state.unbindTexture(),m=n.getBinding();for(let ge=0;ge<Q.length;ge++){let Pe=Q[ge].camera;if(Pe){let Ue=p[Pe];Ue||(Ue=new cr,p[Pe]=Ue);let Ye=m.getCameraImage(Pe);Ue.sourceTexture=Ye}}}}for(let Q=0;Q<E.length;Q++){let ue=M[Q],re=E[Q];ue!==null&&re!==void 0&&re.update(ue,ce,l||a)}xe&&xe(Y,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),b=null}let W=new du;W.setAnimationLoop(se),this.setAnimationLoop=function(Y){xe=Y},this.dispose=function(){}}},Wg=new dt,Mu=new Ke;Mu.set(-1,0,0,0,1,0,0,0,1);function qg(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,rl(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,y,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),m(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&v(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),b(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),A(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&c(g,p)):p.isPointsMaterial?o(g,p,_,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===gn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===gn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,x=_.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Mu),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function c(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function o(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function m(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function v(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function b(g,p){p.matcap&&(g.matcap.value=p.matcap)}function A(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xg(i,e,t,n){let s={},r={};function a(_,y){let x=y.program;n.uniformBlockBinding(_,x,s[_.id])}function c(_,y){let x=s[_.id];x===void 0&&(b(_),x=o(_),s[_.id]=x,_.addEventListener("dispose",g));let E=y.program;n.updateUBOMapping(_,E);let M=e.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function o(_){let y=i.createBuffer(),x=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,x,E),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(_){let y=s[_.id],x=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,f=x.length;M<f;M++){let S=x[M];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)u(S[C],M,C,E);else u(S,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,y,x,E){if(d(_,y,x,E)===!0){let M=_.__offset,f=_.value;if(Array.isArray(f)){let S=0;for(let C=0;C<f.length;C++){let R=f[C],P=A(R,!0);m(R,_.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else m(f,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function m(_,y,x){typeof _=="number"||typeof _=="boolean"?y[x]=_:_.isMatrix3?(y[x]=_.elements[0],y[x+1]=_.elements[1],y[x+2]=_.elements[2],y[x+3]=0,y[x+4]=_.elements[3],y[x+5]=_.elements[4],y[x+6]=_.elements[5],y[x+7]=0,y[x+8]=_.elements[6],y[x+9]=_.elements[7],y[x+10]=_.elements[8],y[x+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-x),x):_.toArray(y,x)}function d(_,y,x,E){let M=_.value,f=y+"_"+x;if(Array.isArray(M)){E[f]===void 0&&(E[f]=[]);let S=E[f],C=!1;for(let R=0;R<M.length;R++)v(M[R],S,R)===!0&&(C=!0);return C}return v(M,E,f)}function v(_,y,x){if(y[x]===void 0)return typeof _=="number"||typeof _=="boolean"?y[x]=_:ArrayBuffer.isView(_)?y[x]=_.slice():y[x]=_.clone(),!0;{let E=y[x];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return y[x]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function b(_){let y=_.uniforms,x=0,E=16;for(let f=0,S=y.length;f<S;f++){let C=Array.isArray(y[f])?y[f]:[y[f]];for(let R=0,P=C.length;R<P;R++){let N=C[R],D=Array.isArray(N.value)?N.value:[N.value],k=Array.isArray(y[f])||Array.isArray(N.value),U=x;for(let B=0,X=D.length;B<X;B++){let K=D[B],Z=A(K,k),xe=x%E,se=xe%Z.boundary,W=xe+se;x+=se,W!==0&&E-W<Z.storage&&(x+=E-W),B===0&&(U=x),x+=Z.storage}let G=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new G((x-U)/Float32Array.BYTES_PER_ELEMENT),N.__offset=U}}let M=x%E;return M>0&&(x+=E-M),_.__size=x,_.__cache={},this}function A(_,y){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=16,x.storage=48):_.isMatrix4?(x.boundary=16,x.storage=64):_.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(x.boundary=16,x.storage=_.byteLength):We("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(_){let y=_.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:c,dispose:p}}var Kg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function jg(){return ti===null&&(ti=new Ln(Kg,16,16,xn,Jt),ti.name="DFG_LUT",ti.minFilter=ft,ti.magFilter=ft,ti.wrapS=Cn,ti.wrapT=Cn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var Fo=class{constructor(e={}){let{canvas:t=Oh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:v=Ot}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=n.getContextAttributes().alpha}else b=a;let A=v,g=new Set([$a,Ja,Ya]),p=new Set([Ot,En,Ps,Yi,Ka,ja]),_=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,f=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,N=null,D=null,k=null,U=null;this._outputColorSpace=Sn;let G=0,B=0,X=null,K=-1,Z=null,xe=new ut,se=new ut,W=null,Y=new lt(0),ce=0,Q=t.width,ue=t.height,re=1,Ce=null,ze=null,ge=new ut(0,0,Q,ue),Pe=new ut(0,0,Q,ue),Ue=!1,Ye=new Xi,kt=new Pa,Tt=!1,ln=!1,bt=new dt,vn=new z,Ft=new ut,en={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function hn(){return X===null?re:1}let O=n;function tn(T,F){return t.getContext(T,F)}let Mt,St,be,Pt,Be,qe,h,w,H,J,ne,_e,Se,ee,te,ye,Ie,L,$,le,pe,Ee,he;try{let T={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",Te,!1),O===null){let F="webgl2";if(O=tn(F,T),O===null)throw tn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(T){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ve("WebGLRenderer: "+T.message),T}function ke(){Mt=new rm(O),Mt.init(),pe=new Hg(O,Mt),St=new j0(O,Mt,e,pe),be=new kg(O,Mt),St.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),D=O.createFramebuffer(),k=O.createFramebuffer(),U=O.createFramebuffer(),Pt=new cm(O),Be=new Eg,qe=new zg(O,Mt,be,Be,St,pe,Pt),h=new sm(R),w=new of(O),Ee=new X0(O,w),H=new am(O,w,Pt,Ee),J=new hm(O,H,w,Ee,Pt),L=new lm(O,St,qe),te=new Y0(Be),ne=new wg(R,h,Mt,St,Ee,te),_e=new qg(R,Be),Se=new Ag,ee=new Dg(Mt),Ie=new q0(R,h,be,J,b,o),ye=new Bg(R,J,St),he=new Xg(O,Pt,St,be),$=new K0(O,Mt,Pt),le=new om(O,Mt,Pt),Pt.programs=ne.programs,R.capabilities=St,R.extensions=Mt,R.properties=Be,R.renderLists=Se,R.shadowMap=ye,R.state=be,R.info=Pt}A!==Ot&&(C=new dm(A,t.width,t.height,c,s,r));let ae=new bl(R,O);this.xr=ae,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=Mt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Mt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(T){T===void 0||T===re||(re=T,this.setSize(Q,ue,!1))},this.getSize=function(T){return T.set(Q,ue)},this.setSize=function(T,F,j=!0){if(ae.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=T,ue=F,t.width=Math.floor(T*re),t.height=Math.floor(F*re),j===!0&&(t.style.width=T+"px",t.style.height=F+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(Q*re,ue*re).floor()},this.setDrawingBufferSize=function(T,F,j){Q=T,ue=F,re=j,t.width=Math.floor(T*j),t.height=Math.floor(F*j),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(A===Ot){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(xe)},this.getViewport=function(T){return T.copy(ge)},this.setViewport=function(T,F,j,V){T.isVector4?ge.set(T.x,T.y,T.z,T.w):ge.set(T,F,j,V),be.viewport(xe.copy(ge).multiplyScalar(hn()).round())},this.getScissor=function(T){return T.copy(Pe)},this.setScissor=function(T,F,j,V){T.isVector4?Pe.set(T.x,T.y,T.z,T.w):Pe.set(T,F,j,V),be.scissor(se.copy(Pe).multiplyScalar(hn()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(T){be.setScissorTest(Ue=T)},this.setOpaqueSort=function(T){Ce=T},this.setTransparentSort=function(T){ze=T},this.getClearColor=function(T){return T.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,j=!0){let V=0;if(T){let q=!1;if(X!==null){let Me=X.texture.format;q=g.has(Me)}if(q){let Me=X.texture.type,De=p.has(Me),we=Ie.getClearColor(),Ae=Ie.getClearAlpha(),Oe=we.r,He=we.g,et=we.b;De?(_[0]=Oe,_[1]=He,_[2]=et,_[3]=Ae,O.clearBufferuiv(O.COLOR,0,_)):(y[0]=Oe,y[1]=He,y[2]=et,y[3]=Ae,O.clearBufferiv(O.COLOR,0,y))}else V|=O.COLOR_BUFFER_BIT}F&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),C!==null&&C.dispose(),Ie.dispose(),Se.dispose(),ee.dispose(),qe.dispose(),Be.dispose(),h.dispose(),J.dispose(),H.dispose(),Ee.dispose(),he.dispose(),ne.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Or),ae.removeEventListener("sessionend",ts),ii.stop()};function Ze(T){T.preventDefault(),il("WebGLRenderer: Context Lost."),P=!0}function Fe(){il("WebGLRenderer: Context Restored."),P=!1;let T=Pt.autoReset,F=ye.enabled,j=ye.autoUpdate,V=ye.needsUpdate,q=ye.type;ke(),Pt.autoReset=T,ye.enabled=F,ye.autoUpdate=j,ye.needsUpdate=V,ye.type=q}function Te(T){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Qe(T){let F=T.target;F.removeEventListener("dispose",Qe),ht(F)}function ht(T){_n(T),Be.remove(T)}function _n(T){let F=Be.get(T).programs;F!==void 0&&(F.forEach(function(j){ne.releaseProgram(j)}),(T.isShaderMaterial||T.isNodeMaterial)&&ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,j,V,q,Me){F===null&&(F=en);let De=q.isMesh&&q.matrixWorld.determinantAffine()<0,we=kr(T,F,j,V,q);be.setMaterial(V,De);let Ae=j.index,Oe=1;if(V.wireframe===!0){if(Ae=H.getWireframeAttribute(j),Ae===void 0)return;Oe=2}let He=j.drawRange,et=j.attributes.position,Ne=He.start*Oe,tt=(He.start+He.count)*Oe;Me!==null&&(Ne=Math.max(Ne,Me.start*Oe),tt=Math.min(tt,(Me.start+Me.count)*Oe)),Ae!==null?(Ne=Math.max(Ne,0),tt=Math.min(tt,Ae.count)):et!=null&&(Ne=Math.max(Ne,0),tt=Math.min(tt,et.count));let wt=tt-Ne;if(wt<0||wt===1/0)return;Ee.setup(q,V,we,j,Ae);let _t,pt=$;if(Ae!==null&&(_t=w.get(Ae),pt=le,pt.setIndex(_t)),q.isMesh)V.wireframe===!0?(be.setLineWidth(V.wireframeLinewidth*hn()),pt.setMode(O.LINES)):pt.setMode(O.TRIANGLES);else if(q.isLine){let Gt=V.linewidth;Gt===void 0&&(Gt=1),be.setLineWidth(Gt*hn()),q.isLineSegments?pt.setMode(O.LINES):q.isLineLoop?pt.setMode(O.LINE_LOOP):pt.setMode(O.LINE_STRIP)}else q.isPoints?pt.setMode(O.POINTS):q.isSprite&&pt.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))pt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Gt=q._multiDrawStarts,Le=q._multiDrawCounts,$t=q._multiDrawCount,I=Ae?w.get(Ae).bytesPerElement:1,ie=Be.get(V).currentProgram.getUniforms();for(let oe=0;oe<$t;oe++)ie.setValue(O,"_gl_DrawID",oe),pt.render(Gt[oe]/I,Le[oe])}else if(q.isInstancedMesh)pt.renderInstances(Ne,wt,q.count);else if(j.isInstancedBufferGeometry){let Gt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Le=Math.min(j.instanceCount,Gt);pt.renderInstances(Ne,wt,Le)}else pt.render(Ne,wt)};function zs(T,F,j,V){N!==null&&T.isNodeMaterial&&N.setObject(V,T),Tt===!0&&te.setState(T,j,!1),T.transparent===!0&&T.side===yt&&T.forceSinglePass===!1?(T.side=gn,T.needsUpdate=!0,yi(T,F,V),T.side=Ii,T.needsUpdate=!0,yi(T,F,V),T.side=yt):yi(T,F,V)}this.compile=function(T,F,j=null){j===null&&(j=T),N!==null&&N.renderStart(T,F,j),M=ee.get(j),M.init(F),S.push(M),j.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),T!==j&&T.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),ln=this.localClippingEnabled,Tt=te.init(this.clippingPlanes,ln),Tt===!0&&te.setGlobalState(this.clippingPlanes,F),N!==null&&ye.render(M.state.shadowsArray,j,F);let V=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Me=q.material;if(Me)if(Array.isArray(Me))for(let De=0;De<Me.length;De++){let we=Me[De];zs(we,j,F,q),V.add(we)}else zs(Me,j,F,q),V.add(Me)}),M=S.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(T,F,j=null){let V=this.compile(T,F,j);return new Promise(q=>{function Me(){if(V.forEach(function(De){let Ae=Be.get(De).currentProgram;(Ae===void 0||Ae.isReady())&&V.delete(De)}),V.size===0){q(T);return}setTimeout(Me,10)}Mt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let bi=null;function Yo(T){bi&&bi(T)}function Or(){ii.stop()}function ts(){ii.start()}let ii=new du;ii.setAnimationLoop(Yo),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(T){bi=T,ae.setAnimationLoop(T),T===null?ii.stop():ii.start()},ae.addEventListener("sessionstart",Or),ae.addEventListener("sessionend",ts),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(T,F);let j=ae.enabled===!0&&ae.isPresenting===!0,V=C!==null&&(X===null||j)&&C.begin(R,X);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(F),F=ae.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,F,X),M=ee.get(T,S.length),M.init(F),M.state.textureUnits=qe.getTextureUnits(),S.push(M),bt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?kt.setFromArrayCamera(F):Ye.setFromProjectionMatrix(bt,Pn,F.reversedDepth),ln=this.localClippingEnabled,Tt=te.init(this.clippingPlanes,ln),E=Se.get(T,f.length),E.init(),f.push(E),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let De=R.xr.getDepthSensingMesh();De!==null&&Oi(De,F,-1/0,R.sortObjects)}Oi(T,F,0,R.sortObjects),E.finish(),N!==null&&N.updateLights(M.state.lightsArray),R.sortObjects===!0&&E.sort(Ce,ze),At=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,At&&Ie.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&te.beginShadows();let q=M.state.shadowsArray;if(ye.render(q,T,F),Tt===!0&&te.endShadows(),(V&&C.hasRenderPass())===!1){let De=E.opaque,we=E.transmissive;if(M.setupLights(),F.isArrayCamera){let Ae=F.cameras;if(we.length>0)for(let Oe=0,He=Ae.length;Oe<He;Oe++){let et=Ae[Oe];_i(De,we,T,et)}At&&Ie.render(T);for(let Oe=0,He=Ae.length;Oe<He;Oe++){let et=Ae[Oe];Br(E,T,et,et.viewport)}}else we.length>0&&_i(De,we,T,F),At&&Ie.render(T),Br(E,T,F)}X!==null&&B===0&&(qe.updateMultisampleRenderTarget(X),qe.updateRenderTargetMipmap(X)),V&&C.end(R),T.isScene===!0&&T.onAfterRender(R,T,F),Ee.resetDefaultState(),K=-1,Z=null,S.pop(),S.length>0?(M=S[S.length-1],qe.setTextureUnits(M.state.textureUnits),Tt===!0&&te.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,f.pop(),f.length>0?E=f[f.length-1]:E=null,N!==null&&N.renderEnd()};function Oi(T,F,j,V){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let De=F.isArrayCamera?kt:Ye;if(!T.frustumCulled||T.intersectsFrustum(De)){V&&Ft.setFromMatrixPosition(T.matrixWorld).applyMatrix4(bt);let we=J.update(T),Ae=T.material;Ae.visible&&E.push(T,we,Ae,j,Ft.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let De=F.isArrayCamera?kt:Ye;if(!T.frustumCulled||T.intersectsFrustum(De)){let we=J.update(T),Ae=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ft.copy(T.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ft.copy(we.boundingSphere.center)),Ft.applyMatrix4(T.matrixWorld).applyMatrix4(bt)),Array.isArray(Ae)){let Oe=we.groups;for(let He=0,et=Oe.length;He<et;He++){let Ne=Oe[He],tt=Ae[Ne.materialIndex];tt&&tt.visible&&E.push(T,we,tt,j,Ft.z,Ne,F)}}else Ae.visible&&E.push(T,we,Ae,j,Ft.z,null,F)}}}let Me=T.children;for(let De=0,we=Me.length;De<we;De++)Oi(Me[De],F,j,V)}function Br(T,F,j,V){let{opaque:q,transmissive:Me,transparent:De}=T;M.setupLightsView(j),Tt===!0&&te.setGlobalState(R.clippingPlanes,j),V&&be.viewport(xe.copy(V)),q.length>0&&ns(q,F,j),Me.length>0&&ns(Me,F,j),De.length>0&&ns(De,F,j),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function _i(T,F,j,V){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let Ne=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new Dt(1,1,{generateMipmaps:!0,type:Ne?Jt:Ot,minFilter:Yt,samples:Math.max(4,St.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let Me=M.state.transmissionRenderTarget[V.id],De=V.viewport||xe;Me.setSize(De.z*R.transmissionResolutionScale,De.w*R.transmissionResolutionScale);let we=R.getRenderTarget(),Ae=R.getActiveCubeFace(),Oe=R.getActiveMipmapLevel();R.setRenderTarget(Me),R.getClearColor(Y),ce=R.getClearAlpha(),ce<1&&R.setClearColor(16777215,.5),R.clear(),At&&Ie.render(j);let He=R.toneMapping;R.toneMapping=Qn;let et=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),Tt===!0&&te.setGlobalState(R.clippingPlanes,V),ns(T,j,V),qe.updateMultisampleRenderTarget(Me),qe.updateRenderTargetMipmap(Me),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let tt=0,wt=F.length;tt<wt;tt++){let _t=F[tt],{object:pt,geometry:Gt,material:Le,group:$t}=_t;if(Le.side===yt&&pt.layers.test(V.layers)){let I=Le.side;Le.side=gn,Le.needsUpdate=!0,is(pt,j,V,Gt,Le,$t),Le.side=I,Le.needsUpdate=!0,Ne=!0}}Ne===!0&&(qe.updateMultisampleRenderTarget(Me),qe.updateRenderTargetMipmap(Me))}R.setRenderTarget(we,Ae,Oe),R.setClearColor(Y,ce),et!==void 0&&(V.viewport=et),R.toneMapping=He}function ns(T,F,j){let V=F.isScene===!0?F.overrideMaterial:null;for(let q=0,Me=T.length;q<Me;q++){let De=T[q],{object:we,geometry:Ae,group:Oe}=De,He=De.material;He.allowOverride===!0&&V!==null&&(He=V),we.layers.test(j.layers)&&is(we,F,j,Ae,He,Oe)}}function is(T,F,j,V,q,Me){N!==null&&q.isNodeMaterial&&N.setObject(T,q),T.onBeforeRender(R,F,j,V,q,Me),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(R,F,j,V,T,Me),q.transparent===!0&&q.side===yt&&q.forceSinglePass===!1?(q.side=gn,q.needsUpdate=!0,R.renderBufferDirect(j,F,V,q,T,Me),q.side=Ii,q.needsUpdate=!0,R.renderBufferDirect(j,F,V,q,T,Me),q.side=yt):R.renderBufferDirect(j,F,V,q,T,Me),T.onAfterRender(R,F,j,V,q,Me)}function Hs(T){let F=0;for(let j of T)j.texture!==null&&F++;return F}function yi(T,F,j){F.isScene!==!0&&(F=en);let V=Be.get(T),q=M.state.lights,Me=M.state.shadowsArray,De=q.state.version,we=ne.getParameters(T,q.state,Me,F,j,M.state.lightProbeGridArray),Ae=ne.getProgramCacheKey(we),Oe=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let He=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=h.get(T.envMap||V.environment,He),V.envMapRotation=V.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Oe===void 0&&(T.addEventListener("dispose",Qe),Oe=new Map,V.programs=Oe,V.programVariants=new Map);let et=Oe.get(Ae);if(et!==void 0){if(V.currentProgram===et&&V.lightsStateVersion===De)return ss(T,we),et}else we.uniforms=ne.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,j,we),T.onBeforeCompile(we,R),et=ne.acquireProgram(we,Ae),Oe.set(Ae,et),V.uniforms=we.uniforms;let Ne=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ne.clippingPlanes=te.uniform),ss(T,we),V.needsLights=si(T),V.lightsStateVersion=De,V.needsLights&&(Ne.ambientLightColor.value=q.state.ambient,Ne.sunLights.value=q.state.sun,Ne.sunLightShadows.value=q.state.sunShadow,Ne.directionalLights.value=q.state.directional,Ne.directionalLightShadows.value=q.state.directionalShadow,Ne.spotLights.value=q.state.spot,Ne.spotLightShadows.value=q.state.spotShadow,Ne.rectAreaLights.value=q.state.rectArea,Ne.ltc_1.value=q.state.rectAreaLTC1,Ne.ltc_2.value=q.state.rectAreaLTC2,Ne.pointLights.value=q.state.point,Ne.pointLightShadows.value=q.state.pointShadow,Ne.hemisphereLights.value=q.state.hemi,Ne.sunShadowMatrix.value=q.state.sunShadowMatrix,Ne.sunShadowCascade.value=q.state.sunShadowCascade,Ne.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ne.spotLightMatrix.value=q.state.spotLightMatrix,Ne.spotLightMap.value=q.state.spotLightMap,Ne.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=Hs(M.state.lightProbeGridArray),V.currentProgram=et,V.uniformsList=null,et}function Jo(T,F,j,V,q){let Me=Be.get(T),De=Me.currentProgram.id+","+V+","+q,we=Me.programVariants.get(De);return we===void 0?(we=yi(T,F,j),Me.programVariants.set(De,we)):(Me.currentProgram=we,Me.uniformsList=null,Me.outputColorSpace=V,Me.toneMapping=q),we}function Gs(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Is.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function ss(T,F){let j=Be.get(T);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function kr(T,F,j,V,q){F.isScene!==!0&&(F=en),qe.resetTextureUnits();let Me=F.fog,De=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,we=X===null?R.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ot.workingColorSpace,Ae=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Oe=h.get(V.envMap||De,Ae),He=V.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,et=!!j.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ne=!!j.morphAttributes.position,tt=!!j.morphAttributes.normal,wt=!!j.morphAttributes.color,_t=Qn;V.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(_t=R.toneMapping);let pt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Gt=pt!==void 0?pt.length:0,Le=Be.get(V),$t=M.state.lights;if(Tt===!0&&(ln===!0||T!==Z)){let Xe=T===Z&&V.id===K;te.setState(V,T,Xe)}let I=!1,ie=!1;V.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==$t.state.version||q.isBatchedMesh&&Le.batching===!1||!q.isBatchedMesh&&Le.batching===!0||q.isBatchedMesh&&Le.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Le.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Le.instancing===!1||!q.isInstancedMesh&&Le.instancing===!0||q.isSkinnedMesh&&Le.skinning===!1||!q.isSkinnedMesh&&Le.skinning===!0||q.isInstancedMesh&&Le.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Le.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Le.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Le.instancingMorph===!1&&q.morphTexture!==null||Le.envMap!==Oe||V.fog===!0&&Le.fog!==Me||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==te.numPlanes||Le.numIntersection!==te.numIntersection)||Le.vertexAlphas!==He||Le.vertexTangents!==et||Le.morphTargets!==Ne||Le.morphNormals!==tt||Le.morphColors!==wt||Le.morphTargetsCount!==Gt||Le.numLightProbeGrids!==Hs(M.state.lightProbeGridArray)?I=!0:(Le.outputColorSpace!==we||Le.toneMapping!==_t)&&(ie=!0):(I=!0,Le.__version=V.version);let oe=Le.currentProgram;(I===!0||ie===!0)&&(oe=ie===!0?Jo(V,F,q,we,_t):yi(V,F,q),N&&V.isNodeMaterial&&N.onUpdateProgram(V,oe,Le));let fe=!1,ve=!1,me=!1,de=oe.getUniforms(),Je=Le.uniforms;if(be.useProgram(oe.program)&&(fe=!0,ve=!0,me=!0),V.id!==K&&(K=V.id,ve=!0),fe||Z!==T){be.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),de.setValue(O,"projectionMatrix",T.projectionMatrix),de.setValue(O,"viewMatrix",T.matrixWorldInverse);let at=de.map.cameraPosition;at!==void 0&&at.setValue(O,vn.setFromMatrixPosition(T.matrixWorld)),St.logarithmicDepthBuffer&&de.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&de.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),Z!==T&&(Z=T,ve=!0,me=!0)}if(Le.needsLights&&($t.state.sunShadowMap.length>0&&de.setValue(O,"sunShadowMap",$t.state.sunShadowMap,qe),$t.state.directionalShadowMap.length>0&&de.setValue(O,"directionalShadowMap",$t.state.directionalShadowMap,qe),$t.state.spotShadowMap.length>0&&de.setValue(O,"spotShadowMap",$t.state.spotShadowMap,qe),$t.state.pointShadowMap.length>0&&de.setValue(O,"pointShadowMap",$t.state.pointShadowMap,qe)),q.isSkinnedMesh){de.setOptional(O,q,"bindMatrix"),de.setOptional(O,q,"bindMatrixInverse");let Xe=q.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),de.setValue(O,"boneTexture",Xe.boneTexture,qe))}q.isBatchedMesh&&(de.setOptional(O,q,"batchingTexture"),de.setValue(O,"batchingTexture",q._matricesTexture,qe),de.setOptional(O,q,"batchingIdTexture"),de.setValue(O,"batchingIdTexture",q._indirectTexture,qe),de.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&de.setValue(O,"batchingColorTexture",q._colorsTexture,qe));let mt=j.morphAttributes;if((mt.position!==void 0||mt.normal!==void 0||mt.color!==void 0)&&L.update(q,j,oe),(ve||Le.receiveShadow!==q.receiveShadow)&&(Le.receiveShadow=q.receiveShadow,de.setValue(O,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(Je.envMapIntensity.value=F.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=jg()),ve){if(de.setValue(O,"toneMappingExposure",R.toneMappingExposure),Le.needsLights&&$o(Je,me),Me&&V.fog===!0&&_e.refreshFogUniforms(Je,Me),_e.refreshMaterialUniforms(Je,V,re,ue,M.state.transmissionRenderTarget[T.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Xe=x,at=0;for(let Vt of M.state.lightProbeGridArray)Vt.texture!==null&&(Xe.textures[at]=Vt.texture,Xe.min[at]=Vt.boundingBox.min,Xe.max[at]=Vt.boundingBox.max,Xe.resolution[at]=Vt.resolution,Xe.intensity[at]=Vt.intensity,at++);for(let Vt in Xe)Xe[Vt].length=at;Je.probesSH.value=Xe.textures,Je.probesMin.value=Xe.min,Je.probesMax.value=Xe.max,Je.probesResolution.value=Xe.resolution,Je.probesIntensity.value=Xe.intensity}Is.upload(O,Gs(Le),Je,qe)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Is.upload(O,Gs(Le),Je,qe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&de.setValue(O,"center",q.center),de.setValue(O,"modelViewMatrix",q.modelViewMatrix),de.setValue(O,"normalMatrix",q.normalMatrix),de.setValue(O,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let Xe=V.uniformsGroups;for(let at=0,Vt=Xe.length;at<Vt;at++){let Wt=Xe[at];he.update(Wt,oe),he.bind(Wt,oe)}}return oe}function $o(T,F){T.ambientLightColor.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function si(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(T,F,j){let V=Be.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Be.get(T.texture).__webglTexture=F,Be.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:j,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let j=Be.get(T);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,j=0){X=T,G=F,B=j;let V=null,q=!1,Me=!1;if(T){let we=Be.get(T);if(we.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(O.FRAMEBUFFER,we.__webglFramebuffer),xe.copy(T.viewport),se.copy(T.scissor),W=T.scissorTest,be.viewport(xe),be.scissor(se),be.setScissorTest(W),K=-1;return}else if(we.__webglFramebuffer===void 0)qe.setupRenderTarget(T);else if(we.__hasExternalTextures)qe.rebindTextures(T,Be.get(T.texture).__webglTexture,Be.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let He=T.depthTexture;if(we.__boundDepthTexture!==He){if(He!==null&&Be.has(He)&&(T.width!==He.image.width||T.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(T)}}let Ae=T.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Me=!0);let Oe=Be.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Oe[F])?V=Oe[F][j]:V=Oe[F],q=!0):T.samples>0&&qe.useMultisampledRTT(T)===!1?V=Be.get(T).__webglMultisampledFramebuffer:Array.isArray(Oe)?V=Oe[j]:V=Oe,xe.copy(T.viewport),se.copy(T.scissor),W=T.scissorTest}else xe.copy(ge).multiplyScalar(re).round(),se.copy(Pe).multiplyScalar(re).round(),W=Ue;if(j!==0&&(V=D),be.bindFramebuffer(O.FRAMEBUFFER,V)&&be.drawBuffers(T,V),be.viewport(xe),be.scissor(se),be.setScissorTest(W),q){let we=Be.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,we.__webglTexture,j)}else if(Me){let we=F;for(let Ae=0;Ae<T.textures.length;Ae++){let Oe=Be.get(T.textures[Ae]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ae,Oe.__webglTexture,j,we)}}else if(T!==null&&j!==0){let we=Be.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,we.__webglTexture,j)}K=-1};function Bn(T){let F=Be.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=St.textureFormatReadable(T.format),F.__typeReadable=St.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,j,V,q,Me,De,we=0){if(!(T&&T.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Oe=be.getBoundFramebuffer(O.READ_FRAMEBUFFER);be.bindFramebuffer(O.READ_FRAMEBUFFER,Ae);try{let He=T.textures[we],et=He.format,Ne=He.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+we);let tt=Bn(He);if(tt.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-V&&j>=0&&j<=T.height-q&&O.readPixels(F,j,V,q,pe.convert(et),pe.convert(Ne),Me)}finally{be.bindFramebuffer(O.READ_FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(T,F,j,V,q,Me,De,we=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(F>=0&&F<=T.width-V&&j>=0&&j<=T.height-q){let Oe=be.getBoundFramebuffer(O.READ_FRAMEBUFFER);be.bindFramebuffer(O.READ_FRAMEBUFFER,Ae);let He=T.textures[we],et=He.format,Ne=He.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+we);let tt=Bn(He);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,wt),O.bufferData(O.PIXEL_PACK_BUFFER,Me.byteLength,O.STREAM_READ),O.readPixels(F,j,V,q,pe.convert(et),pe.convert(Ne),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(O.READ_FRAMEBUFFER,Oe);let _t=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await kh(O,_t,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,wt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Me),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(wt),O.deleteSync(_t),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,j=0){let V=Math.pow(2,-j),q=Math.floor(T.image.width*V),Me=Math.floor(T.image.height*V),De=F!==null?F.x:0,we=F!==null?F.y:0;qe.setTexture2D(T,0),be.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,De,we,q,Me),be.unbindTexture()},this.copyTextureToTexture=function(T,F,j=null,V=null,q=0,Me=0){let De,we,Ae,Oe,He,et,Ne,tt,wt,_t=T.isCompressedTexture?T.mipmaps[Me]:T.image;if(j!==null)De=j.max.x-j.min.x,we=j.max.y-j.min.y,Ae=j.isBox3?j.max.z-j.min.z:1,Oe=j.min.x,He=j.min.y,et=j.isBox3?j.min.z:0;else{let de=Math.pow(2,-q);De=Math.floor(T.width*de),we=Math.floor(T.height*de),T.isDataArrayTexture?Ae=_t.depth:T.isData3DTexture?Ae=Math.floor(_t.depth*de):Ae=1,Oe=0,He=0,et=0}V!==null?(Ne=V.x,tt=V.y,wt=V.z):(Ne=0,tt=0,wt=0);let pt=pe.convert(F.format),Gt=pe.convert(F.type),Le;F.isData3DTexture?(qe.setTexture3D(F,0),Le=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(qe.setTexture2DArray(F,0),Le=O.TEXTURE_2D_ARRAY):(qe.setTexture2D(F,0),Le=O.TEXTURE_2D),be.activeTexture(O.TEXTURE0),be.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),be.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),be.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let $t=be.getParameter(O.UNPACK_ROW_LENGTH),I=be.getParameter(O.UNPACK_IMAGE_HEIGHT),ie=be.getParameter(O.UNPACK_SKIP_PIXELS),oe=be.getParameter(O.UNPACK_SKIP_ROWS),fe=be.getParameter(O.UNPACK_SKIP_IMAGES);be.pixelStorei(O.UNPACK_ROW_LENGTH,_t.width),be.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_t.height),be.pixelStorei(O.UNPACK_SKIP_PIXELS,Oe),be.pixelStorei(O.UNPACK_SKIP_ROWS,He),be.pixelStorei(O.UNPACK_SKIP_IMAGES,et);let ve=T.isDataArrayTexture||T.isData3DTexture,me=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let de=Be.get(T),Je=Be.get(F),mt=Be.get(de.__renderTarget),Xe=Be.get(Je.__renderTarget);be.bindFramebuffer(O.READ_FRAMEBUFFER,mt.__webglFramebuffer),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let at=0;at<Ae;at++)ve&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Be.get(T).__webglTexture,q,et+at),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Be.get(F).__webglTexture,Me,wt+at)),O.blitFramebuffer(Oe,He,Oe+De,He+we,Ne,tt,Ne+De,tt+we,O.DEPTH_BUFFER_BIT,O.NEAREST);be.bindFramebuffer(O.READ_FRAMEBUFFER,null),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||Be.has(T)){let de=Be.get(T),Je=Be.get(F);be.bindFramebuffer(O.READ_FRAMEBUFFER,k),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,U);for(let mt=0;mt<Ae;mt++)ve?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,de.__webglTexture,q,et+mt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,de.__webglTexture,q),me?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Je.__webglTexture,Me,wt+mt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Je.__webglTexture,Me),q!==0?O.blitFramebuffer(Oe,He,Oe+De,He+we,Ne,tt,Ne+De,tt+we,O.COLOR_BUFFER_BIT,O.NEAREST):me?O.copyTexSubImage3D(Le,Me,Ne,tt,wt+mt,Oe,He,De,we):O.copyTexSubImage2D(Le,Me,Ne,tt,Oe,He,De,we);be.bindFramebuffer(O.READ_FRAMEBUFFER,null),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else me?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Le,Me,Ne,tt,wt,De,we,Ae,pt,Gt,_t.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Le,Me,Ne,tt,wt,_t.width,_t.height,Ae,pt,_t.data):O.texSubImage3D(Le,Me,Ne,tt,wt,De,we,Ae,pt,Gt,_t):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Me,Ne,tt,De,we,pt,Gt,_t.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Me,Ne,tt,_t.width,_t.height,pt,_t.data):O.texSubImage2D(O.TEXTURE_2D,Me,Ne,tt,De,we,pt,Gt,_t);be.pixelStorei(O.UNPACK_ROW_LENGTH,$t),be.pixelStorei(O.UNPACK_IMAGE_HEIGHT,I),be.pixelStorei(O.UNPACK_SKIP_PIXELS,ie),be.pixelStorei(O.UNPACK_SKIP_ROWS,oe),be.pixelStorei(O.UNPACK_SKIP_IMAGES,fe),Me===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Le),be.unbindTexture()},this.initRenderTarget=function(T){Be.get(T).__webglFramebuffer===void 0&&qe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?qe.setTextureCube(T,0):T.isData3DTexture?qe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?qe.setTexture2DArray(T,0):qe.setTexture2D(T,0),be.unbindTexture()},this.resetState=function(){G=0,B=0,X=null,be.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Bo=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?c(e):c(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function c(p){for(var _=new Uint8Array(p.length),y=0;y<p.length;++y){var x=p.charCodeAt(y);_[y]=x>96?x-97:x>64?x-39:x+4}for(var E=0,y=0;y<p.length;++y)_[E++]=_[y]<60?n[_[y]]:(_[y]-60)*64+_[++y];return _.buffer.slice(0,E)}function o(p,_,y,x,E,M,f){var S=p.exports.sbrk,C=x+3&-4,R=S(C*E),P=S(M.length),N=new Uint8Array(p.exports.memory.buffer);N.set(M,P);var D=_(R,x,E,P,M.length);if(D==0&&f&&f(R,C,E),y.set(N.subarray(R,R+x*E)),S(R-S(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},m=[],d=0;function v(p){var _={object:new Worker(p),pending:0,requests:{}};return _.object.onmessage=function(y){var x=y.data;_.pending-=x.count,_.requests[x.id][x.action](x.value),delete _.requests[x.id]},_}function b(p){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+o.toString()+g.toString(),y=new Blob([_],{type:"text/javascript"}),x=URL.createObjectURL(y),E=m.length;E<p;++E)m[E]=v(x);for(var E=p;E<m.length;++E)m[E].object.postMessage({});m.length=p,URL.revokeObjectURL(x)}function A(p,_,y,x,E){for(var M=m[0],f=1;f<m.length;++f)m[f].pending<M.pending&&(M=m[f]);return new Promise(function(S,C){var R=new Uint8Array(y),P=++d;M.pending+=p,M.requests[P]={resolve:S,reject:C},M.object.postMessage({id:P,count:p,size:_,source:R,mode:x,filter:E},[R.buffer])})}function g(p){var _=p.data;self.ready.then(function(y){if(!_.id)return self.close();try{var x=new Uint8Array(_.count*_.size);o(y,y.exports[_.mode],x,_.count,_.size,_.source,y.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:x},[x.buffer])}catch(E){self.postMessage({id:_.id,count:_.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(p){b(p)},decodeVertexBuffer:function(p,_,y,x,E){o(r,r.exports.meshopt_decodeVertexBuffer,p,_,y,x,r.exports[l[E]])},decodeIndexBuffer:function(p,_,y,x){o(r,r.exports.meshopt_decodeIndexBuffer,p,_,y,x)},decodeIndexSequence:function(p,_,y,x){o(r,r.exports.meshopt_decodeIndexSequence,p,_,y,x)},decodeGltfBuffer:function(p,_,y,x,E,M){o(r,r.exports[u[E]],p,_,y,x,r.exports[l[M]])},decodeGltfBufferAsync:function(p,_,y,x,E){return m.length>0?A(p,_,y,u[x],l[E]):a.then(function(){var M=new Uint8Array(p*_);return o(r,r.exports[u[x]],M,p,_,y,r.exports[l[E]]),M})}}})();var it=`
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
`,Ht="in vec3 position; out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.999999, 1.0); }",An=`in vec2 vUv; uniform mat4 uIVP, uVP; layout(location = 0) out vec4 o;
vec3 ray() { vec4 b = uIVP * vec4(vUv * 2.0 - 1.0, 1.0, 1.0); return normalize(b.xyz / b.w - uCam); }
float depthOf(vec3 P) { vec4 c = uVP * vec4(P, 1.0); return clamp(c.z / c.w * 0.5 + 0.5, 0.0, 0.9999999); }
`,Un=`uniform sampler2D uShT; uniform mat4 uShM; uniform float uShOn;
float shadowAt(vec3 P, vec3 N, float r) {
  vec4 q = uShM * vec4(P + N * 0.03, 1.0); vec3 c = q.xyz * 0.5 + 0.5; if (uShOn < 0.5 || any(greaterThan(abs(c - 0.5), vec3(0.497)))) return 1.0;
  float a = ign(gl_FragCoord.xy) * 6.283, s = 0.0; mat2 m = mat2(cos(a), sin(a), -sin(a), cos(a));
  for (int i = 0; i < 8; i++) { float f = (float(i) + 0.5) / 8.0; vec2 d = m * vec2(cos(float(i) * 2.4), sin(float(i) * 2.4)) * sqrt(f) * r; s += step(c.z - 0.0016 - r * 0.3, texture(uShT, c.xy + d).r); } return s / 8.0; }
`;function Su(i,e,t,n){let s=new Dt(n,n,{generateMipmaps:!0,minFilter:Yt,magFilter:ft,wrapS:Lt,wrapT:Lt,anisotropy:8,depthBuffer:!1}),r=new nt({glslVersion:st,vertexShader:Ht,depthTest:!1,depthWrite:!1,uniforms:{a:{value:e},n:{value:t}},fragmentShader:"precision highp float; precision highp sampler2D; in vec2 vUv; uniform sampler2D a; uniform float n; out vec4 o; float g(float k) { return textureLod(a, vec2(vUv.x, (k + vUv.y) / n), 0.0).r; } void main() { o = vec4(g(0.0), g(1.0), g(2.0), n > 3.5 ? g(3.0) : 1.0); }"}),a=new It;a.setAttribute("position",new $e(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let c=new pn,o=new je(a,r);return o.frustumCulled=!1,c.add(o),i.setRenderTarget(s),i.render(c,new mn),i.setRenderTarget(null),e.dispose(),s.texture}var sy=new z(1,1,1);async function Eu(i){let[e]=await Promise.all([new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),Bo.ready]),t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s=([o,l])=>new Uint8Array(e,4+t+o,l),r=s(n.m),a=r.length/2,c=n.D=new Int16Array(a);for(let o=0;o<a;o++)c[o]=r[o]|r[o+a]<<8;for(let o=0;o<a;o+=n.total)for(let l=1;l<n.total;l++)c[o+l]+=c[o+l-1];return n.mesh=o=>{let l=n.parts.find(M=>M.name===o),u=new Uint8Array(l.verts*24),m=new Uint8Array(l.idx*4);Bo.decodeVertexBuffer(u,l.verts,24,s(l.v)),Bo.decodeIndexBuffer(m,l.idx,4,s(l.i));let d=new jt,v=l.verts,b=new Int16Array(v*3),A=new Uint8Array(v*4),g=new Int8Array(v*4),p=new Uint8Array(v*4),_=new Uint8Array(v*4),y=new Int16Array(u.buffer),x=new Int8Array(u.buffer);for(let M=0;M<v;M++){let f=M*12,S=M*24;for(let C=0;C<3;C++)b[M*3+C]=y[f+C],g[M*4+C]=x[S+8+C];A.set([u[S+6],u[S+7],u[S+12],u[S+13]],M*4);for(let C=0;C<4;C++)p[M*4+C]=u[S+16+C],_[M*4+C]=u[S+20+C]}let E=(M,f,S,C)=>d.setAttribute(M,new $e(f,S,C));return E("aPos",b,3,!0),E("aNrm",g,4,!0),E("aX",A,4,!1),E("aJ",p,4,!1),E("aW",_,4,!0),d.setIndex(new $e(new Uint32Array(m.buffer),1)),d},n}var ko=new dt,Yg=new fn,Jg=new In,ry=new z,$g=[2,2,2,1,1,1,1,2,2,2],zo=class{constructor(e){this.M=e;let t=this.n=e.names.length;this.id=Object.fromEntries(e.names.map((n,s)=>[n,s])),this.clip=Object.fromEntries(e.clips.map(([n,s,r,a])=>[n,{d:s,f:r,o:a}])),this.T=Array.from({length:t},()=>new z),this.Q=Array.from({length:t},()=>new fn),this.Z=Array.from({length:t},()=>new z),this.g=Array.from({length:t},()=>new dt),this.inv=e.names.map((n,s)=>new dt().fromArray(e.ibm,s*16)),this.data=new Float32Array(t*12),this.tex=new Ln(this.data,3,t,Tn,Qt),this.act=[],this.world=new dt,this.look={x:0,y:0,z:0},this.sleep=0,this.ears=0,this.shut=0,this.t=0,this.next=2,this.bl=9,this.tail=0,this.twitch=[0,0]}play(e,t=.5,n={}){let s=this.act[this.act.length-1];if(s&&s.name===e&&!n.again)return n.rate&&(s.rate=n.rate),s;let r={name:e,t:n.at||0,w:this.act.length?0:1,fade:t,rate:n.rate||1,once:!!n.once};return this.act.push(r),this.act.length>5&&this.act.splice(1,1),r}get now(){return this.act[this.act.length-1]}update(e){let{M:t,n,T:s,Q:r,Z:a}=this,c=this.act;if(!c.length)return;this.t+=e;let o=1;for(let d=c.length-1;d>=0;d--){let v=c[d],b=this.clip[v.name];v.t+=e*v.rate,v.once?v.t=Math.min(v.t,b.d):v.t=(v.t%b.d+b.d)%b.d,d===c.length-1&&(v.w=Math.min(1,v.w+e/Math.max(v.fade,.001)));let A=v.w*v.w*(3-2*v.w);v.k=d?o*A:o,o-=v.k}for(;c.length>1&&c[1].w>=1;)c.shift();c.length>1&&c[c.length-1].w>=1&&c.splice(0,c.length-1);for(let d=0;d<n;d++)s[d].set(0,0,0),r[d].set(0,0,0,0),a[d].set(0,0,0);let l=t.D,u=t.total,m=this.r||(this.r=new Float32Array(10));for(let d of c){if(d.k<1e-4)continue;let v=this.clip[d.name],b=Math.min(d.t*t.fps,v.f-1.001),A=v.o+Math.floor(b),g=b-Math.floor(b);for(let p=0;p<n;p++){for(let x=0;x<10;x++){let E=(p*10+x)*u+A;m[x]=(l[E]+(l[E+1]-l[E])*g)/32767*$g[x]*d.k}let _=r[p],y=_.x*m[3]+_.y*m[4]+_.z*m[5]+_.w*m[6]<0?-1:1;s[p].x+=m[0],s[p].y+=m[1],s[p].z+=m[2],_.x+=m[3]*y,_.y+=m[4]*y,_.z+=m[5]*y,_.w+=m[6]*y,a[p].x+=m[7],a[p].y+=m[8],a[p].z+=m[9]}}for(let d of r)d.normalize();this.life(e);for(let d=0;d<n;d++){let v=t.parent[d];ko.compose(s[d],r[d],a[d]),v<0?this.g[d].copy(ko):this.g[d].multiplyMatrices(this.g[v],ko);let b=ko.multiplyMatrices(this.g[d],this.inv[d]).elements,A=d*12;for(let g=0;g<3;g++)this.data[A+g*4]=b[g],this.data[A+g*4+1]=b[4+g],this.data[A+g*4+2]=b[8+g],this.data[A+g*4+3]=b[12+g]}this.tex.needsUpdate=!0}turn(e,t,n,s){this.Q[e].premultiply(Yg.setFromEuler(Jg.set(t,n,s,"YXZ")))}life(e){let{T:t,Z:n,id:s,look:r}=this,a=this.sleep,c=1-a,o=this.t,l=Math.sin(o*(1.5+2*c));this.next-=e,this.next<0&&(this.next=2.2+Math.random()*4.5,this.bl=0,Math.random()<.5&&(this.twitch[Math.random()*2|0]=1)),this.bl+=e;let u=Math.exp(-(((this.bl-.09)/.055)**2));this.twitch[0]*=Math.exp(-e*7),this.twitch[1]*=Math.exp(-e*7);let m=s.body,d=s.head;n[m].x*=1+l*(.01+.012*a)+.04*a,n[m].y*=1+l*(.012+.022*a)-.05*a,t[m].y-=.055*a,this.turn(m,.05*a,0,0),t[d].y-=.125*a,t[d].z-=.03*a,this.turn(d,r.y*.55*c+.4*a,r.x*.75*c+.16*a,(r.z||0)*c+.1*a);let v=this.ears*c+.34*a;["ear.L","ear.R"].forEach((A,g)=>{let p=g?-1:1;this.turn(s[A],-v*.75-this.twitch[g]*.35*Math.sin(o*40),r.x*.12*c,p*v*.28-r.x*.06)});let b=Math.max(a,this.shut,u);for(let A of["eye.L","eye.R"])n[s[A]].y*=1-.93*b,n[s[A]].z*=1-.1*b,t[s[A]].y-=.018*b;this.turn(s.tail,-.15*c*Math.sin(o*1.1)*.4,.95*a+.12*Math.sin(o*.8)*c+this.tail,0);for(let A of["foot.F.L","foot.F.R"])t[s[A]].z-=.1*a,t[s[A]].y+=.03*a}skin(e,t){let n=this.id[e];return t.applyMatrix4(this.inv[n]).applyMatrix4(this.g[n]).applyMatrix4(this.world)}joint(e,t){return t.setFromMatrixPosition(this.g[this.id[e]]).applyMatrix4(this.world)}},Tu=`uniform mat4 projectionMatrix, viewMatrix, uWorld, uShM; uniform sampler2D uBones; uniform float uShadow, uMirror, uMirX; in vec3 aPos; in vec4 aNrm, aX, aJ, aW;
void bend(vec3 p, vec3 n, vec3 c, out vec3 P, out vec3 N, out vec3 C) { vec4 q = vec4(p, 1.0); P = N = C = vec3(0.0); for (int i = 0; i < 4; i++) { float w = aW[i]; if (w <= 0.0) continue; int j = int(aJ[i] + 0.5); vec4 a = texelFetch(uBones, ivec2(0, j), 0), b = texelFetch(uBones, ivec2(1, j), 0), d = texelFetch(uBones, ivec2(2, j), 0); P += w * vec3(dot(a, q), dot(b, q), dot(d, q)); N += w * vec3(dot(a.xyz, n), dot(b.xyz, n), dot(d.xyz, n)); C += w * vec3(dot(a.xyz, c), dot(b.xyz, c), dot(d.xyz, c)); } P = (uWorld * vec4(P, 1.0)).xyz; N = normalize(mat3(uWorld) * N); C = normalize(mat3(uWorld) * C); }
vec4 put(vec3 P) { vec3 e = P; if (uMirror > -900.0) e.y = 2.0 * uMirror - e.y; if (uMirX > -900.0) e.x = 2.0 * uMirX - e.x; return uShadow > 0.5 ? uShM * vec4(P, 1.0) : projectionMatrix * viewMatrix * vec4(e, 1.0); }
`,Zg=(i,e)=>`${it}${Tu} uniform float uLayers; uniform vec3 uWind; out vec3 vP, vN, vB, vT; out vec4 vK; flat out float vH;
void main() { vec3 p = aPos * ${i.toFixed(3)}, P, N, C; vec3 cb = vec3(0.0, -0.40, -1.0); if (aX.x > 0.5) cb = vec3(0.0, 1.0, 0.0); bend(p, aNrm.xyz, cb, P, N, C); float h = uLayers < 1.5 ? 0.55 : float(gl_InstanceID) / (uLayers - 1.0), l = aX.y / 255.0 * ${e.toFixed(3)} * length(uWorld[0].xyz); vec3 t = C - N * dot(C, N), w = uWind - N * dot(uWind, N); vec3 b = t * 0.62 + w + vec3(0, -0.10, 0); float sw = sin(uT * 1.7 + dot(P, vec3(0.9, 0.5, 0.7))) * 0.05; b += t.yzx * sw; float hh = h * h; vec3 d = N * h * (1.0 - 0.18 * hh) + b * hh * 0.62; vT = normalize(N + b * h * 1.24); vP = P + d * l; vN = N; vB = p; vK = vec4(aX.x, aX.z / 255.0, aX.w / 255.0, l); vH = h; gl_Position = put(vP); }`,wu=`${it}${Un} uniform vec3 uFill; uniform highp sampler3D uStrand; uniform sampler3D uNoise; uniform float uShadow, uSide, uMirror, uMirX, uDen, uWet; in vec3 vP, vN, vB, vT; in vec4 vK; flat in float vH; layout(location = 0) out vec4 o;
void main() { if (uSide * (vP.z - uGate.z) < 0.0 && uSide != 0.0) discard; if ((uMirror > -900.0 && vP.y < uMirror) || (uMirX > -900.0 && vP.x > uMirX)) discard; float h = vH; vec2 n1 = texture(uNoise, vB * 2.3).rg - 0.5, n2 = texture(uNoise, vB * 5.1 + 0.37).rg - 0.5; vec3 q = vB + (vec3(n1.x, n1.y, n1.x - n1.y) * 0.050 + vec3(n2.y, n2.x, n2.y + n2.x) * 0.026) * h * h; q *= uDen; vec2 s = texture(uStrand, q).rg; vec3 qx = dFdx(q), qy = dFdy(q); float lod = sat(log2(max(length(qx), length(qy)) * 64.0) * 0.30);
  float len = mix(mix(0.66, 1.0, s.g), 0.85, lod), k = h / len, a = 1.0; if (h > 0.001) { float t = mix(0.16, 0.90, k * k * (0.55 + 0.45 * k)), w = mix(0.20, 0.55, lod); a = smoothstep(t - w * 0.35, t + w * 0.65, s.r) * smoothstep(1.06, 0.90, k); } if (uShadow > 0.5) { if (a < 0.4) discard; o = vec4(1.0); return; } if (a < 0.06) discard;
  vec3 V = normalize(uCam - vP), N = normalize(vN), T = normalize(vT), L = uSunD; float veil = vK.y, wh = vK.z, id = mix(s.g, 0.5, lod); bool ear = vK.x > 0.5; float g = mix(sat(k), h, 0.3);
  vec3 c = mix(vec3(0.050, 0.054, 0.070), vec3(0.27, 0.285, 0.335), smoothstep(0.22, 0.74, g)); c = mix(c, vec3(0.070, 0.076, 0.100), sat(veil * smoothstep(0.62, 0.96, g) * (0.65 + 0.7 * id))); c = mix(c, vec3(0.74, 0.715, 0.695) * (0.30 + 0.70 * smoothstep(0.0, 0.5, g)), wh); c *= 0.86 + 0.28 * id; c *= 1.0 + 0.35 * n1.x; if (ear) c = mix(vec3(0.20, 0.165, 0.17), vec3(0.34, 0.32, 0.34), h);
  float ao = ear ? 0.9 : mix(0.20, 1.0, pow(h, 0.85)); float nl = dot(normalize(N + (T - N) * 0.7), L), nv = max(dot(N, V), 0.0), sh = shadowAt(vP, N, 0.006), wr = sat((nl + 0.38) / 1.38); wr *= wr; vec3 H = normalize(L + V); float th = dot(T, H), sp = pow(max(1.0 - th * th, 0.0), 26.0) * sat(nl + 0.3); float rim = pow(1.0 - nv, 2.6), bk = pow(sat(dot(-V, L) * 0.5 + 0.5), 3.0);
  vec3 col = uSunC * (c * wr * 0.92 * mix(0.25, 1.0, sh) + (c * 0.10 + 0.012) * sp * sh) * ao; col += uSunC * mix(c, vec3(0.75, 0.72, 0.70), 0.45) * rim * bk * h * (ear ? 0.2 : 0.95) * mix(0.55, 1.0, sh); col += c * (envc(N) * 1.25 + envc(normalize(N + vec3(0, 0.6, 0))) * 0.35) * ao; col += (c * 0.35 + 0.03) * envc(-V) * rim * h; if (ear) col += uSunC * vec3(0.75, 0.26, 0.17) * sat(-nl) * 0.28;
  vec3 e = uFireP - vP; float d2 = dot(e, e); vec3 l = e / sqrt(d2); col += c * EMBER * uFire * (sat(dot(N, l) * 0.6 + 0.4) * ao + 0.5 * h * rim) * 11.0 / (d2 + 1.6); col += c * uFill * (0.30 + 0.70 * nv) * ao; col = haze(col, vP); if (!(col.r + col.g + col.b < 900.0)) col = vec3(0.0); o = vec4(col, a); }`,Qg=i=>`${it}${Tu} out vec3 vP, vN, vB; out vec4 vK; void main() { vec3 p = aPos * ${i.toFixed(3)}, C; bend(p, aNrm.xyz, vec3(0, 0, 1), vP, vN, C); vB = p; vK = vec4(aX.x, aX.z / 255.0, 0, 0); gl_Position = put(vP); if (uShadow > 0.5 && aX.x > 4.5) gl_Position = vec4(2, 2, 2, 1); }`,ev=`${it}${Un} uniform vec3 uFill; uniform sampler3D uNoise; uniform float uShadow, uSide, uMirror, uMirX; in vec3 vP, vN, vB; in vec4 vK; layout(location = 0) out vec4 o;
void main() { if (uSide * (vP.z - uGate.z) < 0.0 && uSide != 0.0) discard; if ((uMirror > -900.0 && vP.y < uMirror) || (uMirX > -900.0 && vP.x > uMirX)) discard; if (uShadow > 0.5) { o = vec4(1.0); return; } vec3 V = normalize(uCam - vP), N = normalize(vN), L = uSunD; float r = vK.x, nl = dot(N, L), nv = max(dot(N, V), 0.0), sh = shadowAt(vP, N, 0.004); vec3 c; vec3 e = uFireP - vP; float d2 = dot(e, e); vec3 l = e / sqrt(d2), F = EMBER * uFire * 11.0 / (d2 + 1.6);
  if (r < 2.5) { float n = texture(uNoise, vB * 9.0).g, u = vK.y; vec3 a = mix(vec3(0.40, 0.235, 0.215), vec3(0.50, 0.40, 0.385), u) * (0.75 + 0.5 * n); a *= mix(0.35, 1.0, smoothstep(0.0, 0.45, u)); c = a * (uSunC * sat(nl * 0.7 + 0.3) * mix(0.3, 1.0, sh) * 0.62 + envc(N) * 1.2 + F * sat(dot(N, l) * 0.6 + 0.4)); c += uSunC * vec3(0.85, 0.27, 0.17) * sat(-nl + 0.1) * 0.42 * (0.35 + 0.65 * u); c += uSunC * pow(1.0 - nv, 3.0) * 0.10 * pow(sat(dot(-V, L) * 0.5 + 0.5), 3.0); }
  else if (r < 3.5) { vec3 a = vec3(0.30, 0.155, 0.150); vec3 H = normalize(L + V); c = a * (uSunC * sat(nl * 0.8 + 0.2) * 0.6 + envc(N) * 1.2 + F) + (uSunC * sat(nl) * 0.25 + uUp) * pow(max(dot(N, H), 0.0), 30.0) * 0.35; }
  else if (r < 4.5) { vec3 R = reflect(-V, N), H = normalize(L + V); float f = 0.045 + 0.95 * pow(1.0 - nv, 5.0); c = vec3(0.010, 0.006, 0.005) * (envc(N) + uSunC * sat(nl)) + envc(R) * f * 1.6; c += uSunC * pow(max(dot(N, H), 0.0), 420.0) * 2.2 * mix(0.3, 1.0, sh); vec3 k = normalize(V + vec3(0.0, 1.15, 0.0) + cross(V, vec3(0, 1, 0)) * 0.55); c += (uUp * 1.2 + uSunC * 0.10 + envc(vec3(0, 1, 0)) * 0.8 + 0.05) * smoothstep(0.9915, 0.9945, dot(N, normalize(k + V * 0.6))) * 2.4; c += F * 0.05 * pow(max(dot(R, l), 0.0), 20.0) * 8.0; }
  else { float t = vK.y; vec3 a = mix(vec3(0.05), vec3(0.62, 0.60, 0.58), smoothstep(0.0, 0.4, t)); c = a * (uSunC * (0.32 + 0.55 * pow(sat(dot(-V, L) * 0.5 + 0.5), 4.0)) * mix(0.4, 1.0, sh) + envc(N) * 1.1 + F * 0.5); }
  if (r < 3.5 || r > 4.5) c += uFill * (r < 2.5 ? vec3(0.42, 0.26, 0.24) : r < 3.5 ? vec3(0.3, 0.15, 0.14) : vec3(0.3)) * (0.3 + 0.7 * nv) * 0.6; c = haze(c, vP); if (!(c.r + c.g + c.b < 900.0)) c = vec3(0.0); o = vec4(c, 1.0); }`;function tv(i,e=64){let t=new er(e,e,e,{depthBuffer:!1,format:xn,type:Ot,minFilter:Yt,magFilter:ft,generateMipmaps:!0});t.texture.wrapS=t.texture.wrapT=t.texture.wrapR=Lt;let n={z:{value:0}},s=new nt({glslVersion:st,vertexShader:Ht,depthTest:!1,depthWrite:!1,uniforms:n,fragmentShader:"precision highp float; in vec2 vUv; uniform float z; out vec4 o; vec3 h(vec3 p) { p = mod(p, 16.0); p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); } void main() { vec3 p = vec3(vUv, z) * 16.0, i = floor(p), f = p - i; float d = 9.0, k = 0.0; for (int a = 0; a < 27; a++) { vec3 g = vec3(a % 3, (a / 3) % 3, a / 9) - 1.0, c = h(i + g); float e = length(g + 0.15 + c * 0.7 - f); if (e < d) { d = e; k = fract(c.x * 7.3 + c.y * 3.1); } } o = vec4(clamp(1.0 - d * 1.08, 0.0, 1.0), k, 0.0, 1.0); }"}),r=new It;r.setAttribute("position",new $e(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let a=new pn,c=new je(r,s),o=new mn;c.frustumCulled=!1,a.add(c),t.texture.generateMipmaps=!1;for(let l=0;l<e;l++)l===e-1&&(t.texture.generateMipmaps=!0),n.z.value=(l+.5)/e,i.setRenderTarget(t,l),i.render(a,o);return i.setRenderTarget(null),r.dispose(),s.dispose(),t.texture}function Au(i,e,t,n,s={}){let r={...t,uBones:{value:e.tex},uWorld:{value:e.world},uStrand:{value:tv(n)},uWind:{value:new z},uDen:{value:s.den||7.6},uFill:{value:new z(.1,.1,.11)}},a=new Ct,c=s.lod||0,o=s.layers||44,l=s.few||9,u=(x,E,M,f={})=>new nt({glslVersion:st,vertexShader:x,fragmentShader:E,uniforms:M,...f}),m=(x,E,M)=>{let f=new je(x,E);return f.frustumCulled=!1,f.renderOrder=M,f},d={transparent:!0,depthWrite:!0,blending:Nn,blendSrc:pr,blendDst:fi},v=i.mesh("fur"+c),b=i.mesh("fur1"),A=i.mesh("skin");v.instanceCount=o,b.instanceCount=l,A.instanceCount=1;let g=Zg(i.range,i.long),p=m(v,u(g,wu,{...r,uLayers:{value:o}},d),6.5),_=m(b,u(g,wu,{...r,uLayers:{value:l}},{...d,side:yt}),6.5),y=m(A,u(Qg(i.range),ev,r,{side:yt}),6);return a.add(p,_,y),_.visible=!1,a.thin=x=>{p.visible=!x,_.visible=x},a.own=r,a.fur=p,a}var Ru=(i=0,e=0,t=0)=>new z(i,e,t),Ar=(i,e)=>i+Math.random()*(e-i),_l=[[0,-.55,0,1.3],[1.3,-.42,.3,.88],[-1.28,-.38,.15,.92],[.4,-.4,1.22,.86],[-.55,-.44,-1.15,.86],[2.05,-.6,-.25,.56],[-2.05,-.56,.45,.6],[1,-.48,-1.05,.74],[-1,-.34,1.12,.66],[1.25,-.24,1.05,.52]],nv=`uniform vec4 uPuff; uniform vec3 uTrail; uniform float uHeart;
float field(vec3 p) { float f = -1.0; ${_l.map(([i,e,t,n])=>`{ vec3 q = (p - vec3(${i.toFixed(2)}, ${e.toFixed(2)}, ${t.toFixed(2)})) * vec3(1.0, 1.28, 1.0); f = max(f, 1.0 - length(q) * ${(1/n).toFixed(4)}); }`).join(" ")} return f; }
`,iv=i=>`${it}${An}${nv} uniform sampler2D uDep; uniform sampler3D uNoise; uniform float uSide, uThick;
float dens(vec3 p, bool fine) { vec3 w = p; float tail = max(p.z - 0.6, 0.0); w.xy -= uTrail.xy * tail * tail * 0.10; w.z -= uTrail.z * tail * 0.45; float f = field(w); if (f < -0.42) return 0.0; f = max(f, 1.0 - length((p - vec3(0.0, -0.36, 0.0)) * vec3(0.80, 1.25, 0.80)) * 0.9); vec3 q = p * 0.15 + vec3(uT * 0.006, -uT * 0.010, -uT * (0.010 + 0.05 * uTrail.z)); vec2 a = texture(uNoise, q).rg; float n = a.x * 0.62 + a.y * 0.16; if (fine) { n += texture(uNoise, q * 3.1 + 0.4).g * 0.22 + (texture(uNoise, q * 8.3).g - 0.5) * 0.13; } else n += 0.11; return sat((f * 1.25 + (n - 0.50) * 1.7 + 0.02) * 4.2) * smoothstep(-0.42, -0.12, f) * smoothstep(1.0, 0.72, length(p * vec3(0.285, 0.50, 0.285))); }
void main() { vec3 rd = ray(), ro = uCam; float z = texture(uDep, vUv).r; vec4 e = uIVP * vec4(vUv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0); float far = z >= 1.0 ? 5000.0 : length(e.xyz / e.w - ro), S = uPuff.w; if (uSide != 0.0) { float g = (uGate.z - ro.z) / rd.z; if (g > 0.0) { if (uSide > 0.0) far = min(far, g); } }
  vec3 o1 = (ro - uPuff.xyz) / S, k = vec3(0.285, 0.50, 0.285), a = o1 * k, d = rd * k; float A = dot(d, d), H = dot(a, d), C = dot(a, a) - 1.0, D = H * H - A * C; o = vec4(0, 0, 0, 1); if (D <= 0.0) return; D = sqrt(D); float t0 = max((-H - D) / A, 0.0), t1 = min((-H + D) / A, far / S); if (t1 <= t0) return; float dt = max((t1 - t0) / ${i.toFixed(1)}, 0.05), t = t0 + dt * ign(gl_FragCoord.xy + fract(uT) * 61.0), T = 1.0; vec3 c = vec3(0.0); float mu = dot(rd, uSunD), g2 = 0.55, ph = mix((1.0 - g2 * g2) / pow(1.0 + g2 * g2 - 2.0 * g2 * mu, 1.5) * 0.26, 0.55, 0.42); vec3 L = normalize(uSunD + vec3(0, 0.12, 0));
  for (int i = 0; i < ${i}; i++) { if (t > t1 || T < 0.02) break; vec3 p = o1 + rd * t; float m = dens(p, true); if (uSide < 0.0 && ro.z + rd.z * t * S > uGate.z) m = 0.0; if (m > 0.003) { float l = dens(p + L * 0.32, true) * 0.8 + dens(p + L * 0.85, false) * 1.4 + max(field(p + L * 1.5) + 0.15, 0.0) * 2.4; float be = exp(-l * 1.5) + 0.20 * exp(-l * 0.35); float hh = sat(p.y * 0.42 + 0.62); vec3 s = uSunC * be * ph * 0.40 * (1.0 - 0.45 * exp(-m * 5.0)) + mix(uDn, uUp, hh) * (0.85 + 0.75 * hh); vec3 q = p - vec3(0.0, -0.55, 0.15); float dd = dot(q, q); s += mix(EMBER, vec3(1.0, 0.62, 0.30), exp(-dd * 2.0)) * uHeart * (0.55 / (dd + 0.16)) * exp(-sqrt(dd) * 0.95); float al = 1.0 - exp(-m * dt * uThick); c += T * al * s; T *= 1.0 - al; } t += dt; }
  c = haze(c / max(1.0 - T, 1e-3), uPuff.xyz) * (1.0 - T); o = vec4(any(isnan(c)) ? vec3(0.0) : c, T); }`;function Cu(i,e,t,n,s){let r={...i,uDep:t,uPuff:{value:new ut(0,0,0,1.5)},uTrail:{value:Ru()},uHeart:{value:.3},uThick:{value:5}},a=new nt({glslVersion:st,vertexShader:Ht,fragmentShader:iv(n),uniforms:r,depthTest:!1,depthWrite:!1}),c=new Ct,o=new jt,l=new lr(1,4);o.setAttribute("position",l.attributes.position),o.setAttribute("iB",new qt(new Float32Array(_l.flat()),4)),o.instanceCount=_l.length;let u=new je(o,new nt({glslVersion:st,uniforms:r,side:yt,vertexShader:`${it} uniform mat4 projectionMatrix, viewMatrix; uniform vec4 uPuff; uniform float uMirror, uMirX; in vec3 position; in vec4 iB; out vec3 vP, vN; void main() { vP = (iB.xyz + position * iB.w * vec3(0.92, 0.74, 0.92)) * uPuff.w + uPuff.xyz; vN = position; vec3 e = vP; if (uMirror > -900.0) e.y = 2.0 * uMirror - e.y; if (uMirX > -900.0) e.x = 2.0 * uMirX - e.x; gl_Position = projectionMatrix * viewMatrix * vec4(e, 1.0); }`,fragmentShader:`${it} uniform vec4 uPuff; uniform float uHeart, uMirror, uMirX; in vec3 vP, vN; layout(location = 0) out vec4 o; void main() { if ((uMirror > -900.0 && vP.y < uMirror) || (uMirX > -900.0 && vP.x > uMirX)) discard; vec3 N = normalize(vN), q = (vP - uPuff.xyz) / uPuff.w; vec3 c = uSunC * (0.10 + 0.30 * sat(dot(N, uSunD) * 0.6 + 0.4)) + mix(uDn, uUp, N.y * 0.5 + 0.5) * 1.1 + EMBER * uHeart * 0.45 / (dot(q, q) + 0.5); o = vec4(haze(c, vP), 1.0); }`}));u.frustumCulled=!1,u.visible=!1,c.add(u);let m=new Float32Array(s*4),d=new jt;d.setAttribute("position",new $e(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),d.setIndex([0,1,2,0,2,3]);let v=new qt(m,4);v.setUsage(Wn),d.setAttribute("iP",v),d.instanceCount=0;let b=new Float32Array(s),A=new Float32Array(s*2),g=0,p=0,_=new je(d,new nt({glslVersion:st,uniforms:r,transparent:!0,depthWrite:!1,blending:Nn,blendSrc:Fn,blendDst:fi,vertexShader:`${it} uniform mat4 projectionMatrix, viewMatrix; uniform float uMirror, uMirX, uSide; in vec3 position; in vec4 iP; out vec2 vQ; out vec3 vP; void main() { vec3 p = iP.xyz; p.y += position.y * iP.w * 0.5; vP = p; if (uMirror > -900.0) p.y = 2.0 * uMirror - p.y; if (uMirX > -900.0) p.x = 2.0 * uMirX - p.x; vec4 c = viewMatrix * vec4(p, 1.0); c.x += position.x * max(0.011, -c.z * 0.0011); vQ = position.xy; gl_Position = uSide != 0.0 && (iP.z - uGate.z) * uSide < 0.0 ? vec4(2, 2, 2, 1) : projectionMatrix * c; }`,fragmentShader:`${it} uniform vec4 uPuff; uniform float uHeart; in vec2 vQ; in vec3 vP; layout(location = 0) out vec4 o; void main() { float a = (1.0 - vQ.x * vQ.x) * smoothstep(1.0, 0.2, abs(vQ.y)); vec3 V = normalize(vP - uCam), q = vP - uPuff.xyz; vec3 c = uUp * 1.5 + uDn * 0.5 + uSunC * (0.06 + 0.55 * pow(max(dot(V, uSunD), 0.0), 6.0)) + EMBER * uHeart * (0.10 + 9.0 / (dot(q, q) + 3.0)); o = vec4(c * a * 0.75, a * 0.22); }`}));_.frustumCulled=!1,_.renderOrder=9,c.add(_);let y=Ru(),x=[];return{root:c,own:r,mat:a,twin:u,rain:_,get count(){return g},pos:r.uPuff.value,step(E,M,f,S){x.length=0,p+=M*E*s*1.5;let C=r.uPuff.value;for(;p>=1;){if(p-=1,g>=s)continue;let R=Math.random()*6.283,P=Math.sqrt(Math.random())*1.7*C.w;m.set([C.x+Math.cos(R)*P*1.15,C.y-.75*C.w+Ar(-.3,.2),C.z+Math.sin(R)*P*.8,Ar(.35,.7)],g*4),b[g]=Ar(-1.2,-.2),A[g*2]=Ar(-.12,.12),A[g*2+1]=Ar(-.12,.12),g++}for(let R=0;R<g;){let P=R*4;if(b[R]-=E*7.5,m[P]+=A[R*2]*E,m[P+1]+=b[R]*E,m[P+2]+=(A[R*2+1]+S)*E,m[P+1]<f||m[P+1]<C.y-34){m[P+1]<f&&x.length<24&&x.push([m[P],m[P+2]]),g--;let N=g*4;for(let D=0;D<4;D++)m[P+D]=m[N+D];b[R]=b[g],A[R*2]=A[g*2],A[R*2+1]=A[g*2+1]}else R++}return d.instanceCount=g,_.visible=g>0,v.needsUpdate=g>0,x},clear(){g=0,d.instanceCount=0},p:y}}var Ho=class{constructor(e,t){let n=this.S={n:t,i:0,P:new Float32Array(t*3),V:new Float32Array(t*3),D:new Float32Array(t*4),life:new Float32Array(t).fill(-1)},s=new jt;s.setAttribute("position",new $e(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),s.setIndex([0,1,2,0,2,3]),n.at=[["iP",n.P,3],["iV",n.V,3],["iD",n.D,4]].map(([r,a,c])=>{let o=new qt(a,c);return o.setUsage(Wn),s.setAttribute(r,o),o}),s.instanceCount=t,this.so=new je(s,new nt({glslVersion:st,uniforms:e,transparent:!0,depthWrite:!1,blending:Nn,blendSrc:Fn,blendDst:Fn,vertexShader:`${it}
uniform mat4 projectionMatrix, viewMatrix; uniform float uMirror, uMirX, uSide; in vec3 position, iP, iV; in vec4 iD; out vec2 vQ; out vec4 vC; void main() { vec3 p = iP; vec3 v = iV; if (uMirror > -900.0) { p.y = 2.0 * uMirror - p.y; v.y = -v.y; } if (uMirX > -900.0) { p.x = 2.0 * uMirX - p.x; v.x = -v.x; } vec4 c = viewMatrix * vec4(p, 1.0); vec2 d = (mat3(viewMatrix) * v).xy; float l = length(d); d = l > 1e-3 ? d / l : vec2(0, 1); float w = clamp(iD.y, -c.z * 0.0011, -c.z * 0.0034); float k = iD.y / w; vQ = position.xy; vC = vec4(iD.x, iD.z, k * k, iD.w); c.xy += (d * position.y * (1.0 + min(l * 0.03 / w, 7.0)) + vec2(d.y, -d.x) * position.x) * w; gl_Position = iD.x <= 0.0 || (uSide != 0.0 && (iP.z - uGate.z) * uSide < 0.0) ? vec4(2, 2, 2, 1) : projectionMatrix * c; }`,fragmentShader:`${it}
in vec2 vQ; in vec4 vC; layout(location = 0) out vec4 o; void main() { float r = dot(vQ, vQ); if (r > 1.0) discard; float a = vC.x; vec3 c = mix(vec3(1.0, 0.16, 0.02), vec3(1.0, 0.62, 0.25), a); o = vec4(c * (1.0 - r) * vC.z * a * 9.0 * (0.6 + 0.4 * sin(uT * 3.0 + vC.y * 60.0)) * vC.w, 0.0); }`})),this.so.frustumCulled=!1,this.so.renderOrder=9}spark(e,t,n,s,r=1){let a=this.S,c=a.i;a.i=(c+1)%a.n,a.P.set([e.x,e.y,e.z],c*3),a.V.set([t.x,t.y,t.z],c*3),a.life[c]=n,a.D.set([1,s,Math.random(),r],c*4),a.L=a.L||new Float32Array(a.n),a.L[c]=n}clear(){this.S.life.fill(-1),this.S.D.fill(0),this.S.at.forEach(e=>{e.needsUpdate=!0})}update(e,t,n){let s=this.S,r=s.L;if(r){for(let a=0;a<s.n;a++){if(s.life[a]<=0){s.D[a*4]=0;continue}s.life[a]-=e;let c=a*3,o=Math.exp(-e*1.1);s.V[c]=s.V[c]*o+t.x*e*.8+Math.sin(n*3+a)*e*1.6,s.V[c+1]=s.V[c+1]*o+e*(.7+Math.cos(n*2.3+a*1.7)*1.5),s.V[c+2]=s.V[c+2]*o+Math.sin(n*2.7+a*2.1)*e*1.6,s.P[c]+=s.V[c]*e,s.P[c+1]+=s.V[c+1]*e,s.P[c+2]+=(s.V[c+2]+t.z*.55)*e,s.D[a*4]=Math.max(0,Math.min(1,s.life[a]/r[a]*1.4))}s.at.forEach(a=>{a.needsUpdate=!0})}}};var Pu=(i,e,t,n=14)=>{let s=[];for(let[r,a,c]of[[i/2-t,e/2-t,0],[-i/2+t,e/2-t,1],[-i/2+t,-e/2+t,2],[i/2-t,-e/2+t,3]])for(let o=0;o<=n;o++){let l=(c+o/n)*Math.PI/2;s.push([r+Math.cos(l)*t,a+Math.sin(l)*t])}return s};function sv(i,e,t,n,s){let r=[],a=[],c=[],o=[],l=(_,y,x,E,M)=>{let f=Pu(i-_*2,e-_*2,Math.max(n-_,.01)),S=r.length/3,C=f.length;return f.forEach(([R,P],N)=>{let D=(Math.floor(N/15)+N%15/14)*Math.PI/2;r.push(R,P,y),a.push(Math.cos(D)*x,Math.sin(D)*x,E),c.push(M)}),[S,C]},u=([_,y],[x])=>{for(let E=0;E<y;E++){let M=(E+1)%y;o.push(_+E,_+M,x+E,x+E,_+M,x+M)}},m=t*.22,d=[l(m,-t/2,.5,-.86,0),l(m*.3,-t/2+m*.3,.8,-.6,0),l(0,-t/2+m,1,0,0),l(0,t/2-m,1,0,0),l(m*.3,t/2-m*.3,.8,.6,0),l(m,t/2,.45,.9,0)];for(let _=0;_<d.length-1;_++)u(d[_],d[_+1]);u(l(m,t/2,0,1,1),l(s,t/2,0,1,1)),u(l(s,t/2,-.7,.7,2),l(s+.02*i,t/2-t*.1,-.7,.7,2)),u(l(s,t/2-t*.1,-1,0,1),l(s,-t/2,-1,0,1)),u(l(s,-t/2,0,-1,1),l(m,-t/2,0,-1,1));for(let[_,y]of[[e*.2,e*.1],[e*.05,e*.055]]){let x=r.length/3,E=i/2+t*.1,M=t*.16;for(let[f,S,C]of[[0,-1,-1],[0,1,-1],[0,1,1],[0,-1,1]])r.push(E,_+S*y/2,C*M),a.push(1,S*.3,C*.3),c.push(0),r.push(i/2-.01,_+S*y/2*1.02,C*M*1.1),a.push(.4,S,C),c.push(0);o.push(x,x+2,x+4,x,x+4,x+6);for(let f=0;f<4;f++){let S=x+f*2,C=x+(f+1)%4*2;o.push(S,S+1,C,C,S+1,C+1)}}let v=new It;v.setAttribute("position",new $e(new Float32Array(r),3)),v.setAttribute("normal",new $e(new Float32Array(a),3)),v.setAttribute("kind",new $e(new Float32Array(c),1)),v.setIndex(o);let b=Pu(i-s*2,e-s*2,Math.max(n-s,.01)),A=[0,0,0],g=[];b.forEach(([_,y])=>A.push(_,y,0));for(let _=0;_<b.length;_++)g.push(0,_+1,(_+1)%b.length+1);let p=new It;return p.setAttribute("position",new $e(new Float32Array(A),3)),p.setIndex(g),{g:v,s:p}}var Iu="uniform mat4 projectionMatrix, viewMatrix, modelMatrix; in vec3 position, normal; in float kind; out vec3 vP, vN, vL; out float vK; void main() { vL = position; vP = (modelMatrix * vec4(position, 1.0)).xyz; vN = mat3(modelMatrix) * normal; vK = kind; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",rv=`${it} in vec3 vP, vN, vL; in float vK; uniform vec3 uTint; uniform float uGlow; layout(location = 0) out vec4 o;
void main() { vec3 N = normalize(vN), V = normalize(uCam - vP); if (dot(N, V) < 0.0) N = -N; float gl = step(0.5, vK) * step(vK, 1.5), r = mix(0.30, 0.05, gl); vec3 alb = mix(vec3(0.075, 0.078, 0.085), vec3(0.004), gl), F0 = mix(vec3(0.42, 0.43, 0.46), vec3(0.045), gl); float nv = max(dot(N, V), 0.02), fr = pow(1.0 - nv, 5.0); vec3 R = reflect(-V, N), H = normalize(V + uSunD); float a = r * r, nh = max(dot(N, H), 0.0), D = a * a / (PI * pow(nh * nh * (a * a - 1.0) + 1.0, 2.0)), nl = max(dot(N, uSunD), 0.0);
  float br = 0.93 + 0.07 * vn(vec2(vL.y * 40.0, vL.x + vL.z * 9.0)); vec3 c = alb * (envc(N) + uSunC * nl * 0.4) + envc(R) * (F0 + (1.0 - F0) * fr) * mix(br, 1.0, gl) * 1.35 + uSunC * nl * min(D, 20.0) * F0 * 0.22; c += uTint * uGlow * (vK > 1.5 ? 1.6 : 0.10 * (1.0 - gl) + 0.02); c += fireLight(vP, N, F0 * 0.6); o = vec4(haze(c, vP), 1.0); }`,av=`${it} in vec3 vP, vN, vL; uniform sampler2D uApp, uNext; uniform vec2 uSz; uniform vec3 uTint; uniform float uOpen, uLit, uHas; layout(location = 0) out vec4 o;
void main() { vec2 p = vL.xy / uSz + 0.5; vec3 V = normalize(uCam - vP), N = normalize(vN); float asp = uSz.x / uSz.y; vec2 q = (p - 0.5) * vec2(asp, 1.0) / max(asp, 1.0); float rd = length(q);
  float n = fbm(p * vec2(asp, 1.0) * 5.0 + vec2(0.0, -uT * 0.35)), e = uOpen * 1.32 - rd - (n - 0.5) * 0.42 - 0.12; float in1 = smoothstep(0.0, 0.05, e), rim = exp(-abs(e - 0.012) * 38.0) * step(0.002, uOpen) * step(uOpen, 0.995); vec2 bend = normalize(q + 1e-4) * exp(-max(e, 0.0) * 16.0) * 0.045 * step(uOpen, 0.995);
  vec2 rip = bend * 0.5; vec3 app = lin(texture(uApp, vec2(p.x, 1.0 - p.y) + rip).rgb) * uLit; float fr = 0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.0), 5.0); app += envc(reflect(-V, N)) * fr * 0.55; app = haze(app, vP);
  vec3 nx = uHas > 0.5 ? texture(uNext, gl_FragCoord.xy / uRes + bend).rgb : vec3(0.0); vec3 c = mix(app, nx, in1) + uTint * rim * 5.0; o = vec4(c, 1.0); }`;function Lu(i,e){let t=Math.min(e.w,e.h)*.11,n=Math.min(e.w,e.h)*.04,{g:s,s:r}=sv(e.w,e.h,t,Math.min(e.w,e.h)*.145,n),a=new z(...e.tint),c=new Ct,o={...i,uTint:{value:a},uGlow:{value:1}},l={...i,uApp:{value:e.app},uNext:{value:null},uSz:{value:new Ge(e.w-n*2,e.h-n*2)},uTint:{value:a},uOpen:{value:0},uLit:{value:1.5},uHas:{value:0}},u=new je(s,new nt({glslVersion:st,vertexShader:Iu,fragmentShader:rv,uniforms:o,side:yt})),m=new je(r,new nt({glslVersion:st,vertexShader:Iu.replace("in vec3 position, normal; in float kind;","in vec3 position; const vec3 normal = vec3(0, 0, 1); const float kind = 1.0;"),fragmentShader:av,uniforms:l,side:yt}));return u.frustumCulled=m.frustumCulled=!1,c.add(u,m),c.visible=!1,{root:c,body:u,glass:m,bu:o,su:l,w:e.w,h:e.h,z:t/2}}var Ns=(i,e,t={})=>new nt({glslVersion:st,vertexShader:Ht,fragmentShader:e,uniforms:i,depthTest:!1,depthWrite:!1,...t}),Fs=`in vec2 vUv; layout(location = 0) out vec4 o;
`,Du=i=>Ns(i,`precision highp float; precision highp sampler2D; ${Fs} uniform sampler2D uDep; uniform vec2 uNF; void main() { float z = texelFetch(uDep, ivec2(gl_FragCoord.xy), 0).r * 2.0 - 1.0; o = vec4(2.0 * uNF.x * uNF.y / (uNF.y + uNF.x - z * (uNF.y - uNF.x)), 0.0, 0.0, 1.0); }`),Nu=i=>Ns(i,`precision highp float; precision highp sampler2D; ${Fs} uniform sampler2D uMain, uVol, uDepL, uCl; uniform vec2 uVolS; uniform float uHasV, uHasC;
vec3 ok(vec3 c) { return any(isnan(c)) || any(isinf(c)) ? vec3(0.0) : clamp(c, 0.0, 200.0); }
vec4 up(sampler2D t, float d) { vec2 p = vUv * uVolS - 0.5, b = floor(p); vec4 s = vec4(0.0); float w = 0.0; vec2 f = p - b; for (int j = -1; j <= 2; j++) for (int i = -1; i <= 2; i++) { vec2 q = (b + vec2(i, j) + 0.5) / uVolS; float e = texture(uDepL, q).r; vec2 k = vec2(i, j) - f; float g = exp(-dot(k, k) * 0.75) / (0.0004 + abs(min(e, 3000.0) - min(d, 3000.0)) / min(d, 3000.0)); s += texture(t, q) * g; w += g; } return s / w; }
void main() {
  vec3 m = ok(texelFetch(uMain, ivec2(gl_FragCoord.xy), 0).rgb); float d = uHasV + uHasC > 0.5 ? texelFetch(uDepL, ivec2(gl_FragCoord.xy), 0).r : 1.0; vec4 s; if (uHasV > 0.5) { s = up(uVol, d); m = m * s.a + s.rgb; } if (uHasC > 0.5) { s = up(uCl, d); m = m * s.a + s.rgb; } o = vec4(ok(m), 1.0); }`),Fu=i=>Ns(i,`precision highp float; ${Fs} uniform sampler2D uSrc; void main() { o = vec4(texture(uSrc, vUv).rgb, 1.0); }`),Uu=i=>Ns(i,`precision highp float; ${Fs} uniform sampler2D uSrc; uniform vec2 uPx; uniform float uFirst;
vec3 t(float x, float y) { vec3 c = min(texture(uSrc, vUv + vec2(x, y) * uPx).rgb, vec3(60.0)); return uFirst > 0.5 ? c / (1.0 + max(c.r, max(c.g, c.b)) * 0.10) : c; }
void main() { vec3 a = t(-2., 2.) + t(2., 2.) + t(-2., -2.) + t(2., -2.), b = t(0., 2.) + t(-2., 0.) + t(2., 0.) + t(0., -2.), c = t(-1., 1.) + t(1., 1.) + t(-1., -1.) + t(1., -1.); o = vec4(a * 0.03125 + b * 0.0625 + c * 0.125 + t(0., 0.) * 0.125, 1.0); }`),Ou=i=>Ns(i,`precision highp float; ${Fs} uniform sampler2D uSrc; uniform vec2 uPx; uniform float uAmt; vec3 t(float x, float y) { return texture(uSrc, vUv + vec2(x, y) * uPx).rgb; }
void main() { vec3 c = t(0., 0.) * 4.0 + (t(-1., 0.) + t(1., 0.) + t(0., 1.) + t(0., -1.)) * 2.0 + t(-1., -1.) + t(1., -1.) + t(-1., 1.) + t(1., 1.); o = vec4(c / 16.0 * uAmt, 1.0); }`,{transparent:!0,blending:Nn,blendSrc:Fn,blendDst:Fn}),Bu=i=>Ns(i,`${it}${Fs} uniform sampler2D uSrc, uBloom; uniform float uFadeIn, uAsp, uExpo, uBloomK, uRush, uLow, uWipe, uFx; uniform vec2 uCap, uRushC; uniform vec3 uGrade;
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
}`);var yl=2400,ku=yl/20.48,zu=-222,Ml=`uniform float uDay;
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
`,Hu=`uniform highp sampler2D uH; uniform sampler2D uHN; const float TILE = ${yl}.0, KM = ${ku.toFixed(4)}, BASE = ${zu}.0; uniform vec2 uOff;
vec2 tuv(vec2 p) { return (p - vec2(0.0, uFlow) + uOff) / TILE; } vec2 dec(vec2 e) { e = e * 2.0 - 1.0; return sign(e) * e * e * 3.0; }
uniform float uPath; float hgt(vec2 p) { vec2 a = textureLod(uH, tuv(p), 0.0).rg; float h = (a.x + a.y) * KM + BASE, k = smoothstep(uPath, uPath + 120.0, uFlow - p.y) * smoothstep(230.0, 80.0, abs(p.x)); return mix(h, min(h, -62.0 + (h + 222.0) * 0.10), k); }
`,cv=`${it}${Hu} uniform mat4 projectionMatrix, viewMatrix; in vec3 position; in vec4 iC; out vec3 vP; void main() { vec2 s = vec2(iC.x); vec2 c = vec2(uCam.x + uOff.x, uCam.z - uFlow + uOff.y), o = floor(c / (s * 2.0)) * s * 2.0 - c + uCam.xz; vec2 p = position.xz * iC.x + o; vP = vec3(p.x, hgt(p) - position.y * iC.x * 3.0, p.y); float nr = length(p - vec2(0.0, uFlow)); vP.y -= 9.0 * smoothstep(34.0, 20.0, nr); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,lv=`${it}${Hu}${Ml} in vec3 vP; layout(location = 0) out vec4 o; uniform sampler3D uNoise;
void main() {
  float t = length(vP - uCam); vec2 uv = tuv(vP.xz); vec4 m = texture(uHN, uv); vec2 g = dec(m.xy); float hk = (vP.y - BASE) / KM; vec3 q = vec3(vP.xz - vec2(0, uFlow) + uOff, vP.y).xzy;
  vec3 w = abs(normalize(vec3(-g.x, 1.0, -g.y))); vec3 d1 = texture(uNoise, q * 0.045).rgr * 0.55 + texture(uNoise, q * 0.19).grg * 0.45 * smoothstep(300.0, 60.0, t) + 0.22 * smoothstep(300.0, 60.0, t) * 0.0; float n1 = d1.x; vec2 fg = vec2(texture(uNoise, q * 0.045 + vec3(0.02, 0, 0)).r - texture(uNoise, q * 0.045 - vec3(0.02, 0, 0)).r, texture(uNoise, q * 0.045 + vec3(0, 0, 0.02)).r - texture(uNoise, q * 0.045 - vec3(0, 0, 0.02)).r);
  if (t < 260.0) fg += 0.9 * smoothstep(260.0, 60.0, t) * vec2(texture(uNoise, q * 0.21 + vec3(0.02, 0, 0)).r - texture(uNoise, q * 0.21 - vec3(0.02, 0, 0)).r, texture(uNoise, q * 0.21 + vec3(0, 0, 0.02)).r - texture(uNoise, q * 0.21 - vec3(0, 0, 0.02)).r);
  vec3 N = normalize(vec3(-g.x - fg.x * 2.2, 1.0, -g.y - fg.y * 2.2)); float strat = texture(uNoise, vec3(q.xz * 0.006, vP.y * 0.030).xzy).g;
  vec3 rock = mix(vec3(0.052, 0.050, 0.054), vec3(0.165, 0.142, 0.125), sat(strat * 1.5 - 0.35)) * (0.55 + 0.9 * n1); float sn = smoothstep(1.35, 1.75, hk + 0.5 * (n1 - 0.5)) * smoothstep(0.50, 0.70, N.y + 0.25 * (n1 - 0.5)); vec3 alb = mix(rock, vec3(0.74, 0.79, 0.87), sn);
  float lo = (m.w * 2.0 - 1.0) * 0.8, sh = smoothstep(0.03, -0.05, lo * mix(1.0, 0.75, uDay)); float nl = max(dot(N, normalize(uSunD + vec3(0, 0.12, 0))), 0.0); vec3 amb = mix(uDn, uUp, N.y * 0.5 + 0.5) * mix(0.35, 1.0, m.z) * 1.35 + uSunC * vec3(0.030, 0.026, 0.028) * uDay * (1.0 - 0.5 * N.y); vec3 c = alb * (uSunC * nl * sh * 0.62 + amb * 1.5); vec3 V = normalize(uCam - vP); c += alb * uSunC * sn * pow(max(dot(-V, uSunD), 0.0), 3.0) * 0.12 * sh;
  c += fireLight(vP, N, alb); vec3 v = -V; float f = 1.0 - exp(-t * 0.00052 - max(-vP.y - 10.0, 0.0) * 0.012); c = mix(c, skyP(normalize(vec3(v.x, 0.035, v.z)), 0.0) * mix(0.75, 0.92, uDay), f); o = vec4(c, 1.0);
}`,hv=`${it}${Ml}${An} void main() { o = vec4(skyP(ray(), 1.0), 1.0); }`,Gu=i=>`${it}${Ml}${An} uniform sampler2D uDep; uniform sampler3D uNoise; uniform highp sampler2D uH; uniform vec2 uOff; uniform float uSea;
const float LO = -92.0, HI = -20.0;
float dens(vec3 p, int o) { float y = (p.y - LO) / (HI - LO); if (y < 0.0 || y > 1.0) return 0.0; vec3 q = vec3(p.x, p.y, p.z - uFlow); q.x += uT * 1.2; float big = texture(uNoise, vec3(q.xz * (1.0 / 1200.0), 0.35)).r * 0.65 + texture(uNoise, vec3(q.xz * (1.0 / 480.0), 0.75)).r * 0.35; float top = 0.10 + 1.22 * big; float prof = smoothstep(0.0, 0.10, y) * smoothstep(top + 0.20, top - 0.20, y); vec2 a = texture(uNoise, q * vec3(1.0 / 150.0, 1.0 / 110.0, 1.0 / 150.0)).rg; float b = a.x * 0.55 + a.y * 0.10; b += texture(uNoise, q * (1.0 / 48.0)).g * 0.25; if (o > 1) b += (texture(uNoise, q * (1.0 / 15.0) + vec3(0, uT * 0.008, 0)).g - 0.5) * 0.17; return sat((b - 0.43 - 0.46 * (1.0 - prof) + 0.17 * (1.0 - y)) * 6.5) * step(0.001, prof); }
void main() {
  vec3 rd = ray(), ro = uCam; float z = texture(uDep, vUv).r; vec4 e = uIVP * vec4(vUv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0); float far = z >= 1.0 ? 5000.0 : length(e.xyz / e.w - ro); float a = 0.0, b = far; float t0 = (LO - ro.y) / rd.y, t1 = (HI - ro.y) / rd.y; if (abs(rd.y) < 1e-4) { t0 = -1e6; t1 = 1e6; if (ro.y > HI || ro.y < LO) t1 = -1.0; } a = max(min(t0, t1), 0.0); b = min(max(t0, t1), min(far, 3800.0)); float T = 1.0; vec3 c = vec3(0.0);
  if (b > a) { float mu = dot(rd, uSunD), g = 0.68, ph = mix((1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * mu, 1.5) * 0.16, 0.42, 0.35); float t = a + (a * 0.010 + 0.9) * ign(gl_FragCoord.xy); vec3 L = normalize(uSunD + vec3(0, 0.16, 0));
    for (int i = 0; i < ${i}; i++) { if (t > b || T < 0.015) break; float dt = max(0.9, t * 0.0105); vec3 p = ro + rd * t; float d = dens(p, t < 420.0 ? 2 : 1); if (d > 0.004) { float l = dens(p + L * 7.0, 1) + dens(p + L * 19.0, 1) * 1.6 + dens(p + L * 44.0, 1) * 2.2; float be = exp(-l * 1.25) + 0.20 * exp(-l * 0.30); float hh = sat((p.y - LO) / (HI - LO)); vec3 s = uSunC * be * ph * 0.80 * (1.0 - 0.6 * exp(-d * 6.0)) + uUp * (0.10 + 1.05 * hh * hh) + uDn * 0.10; vec3 fl = uFireP + uFireD * 4.0 - p; s += EMBER * uFire * 30.0 / (dot(fl, fl) + 30.0); float f = 1.0 - exp(-t * 0.00060); s = mix(s, skyP(normalize(vec3(rd.x, 0.035, rd.z)), 0.0) * mix(0.75, 0.92, uDay), f); float al = 1.0 - exp(-d * dt * 0.17); c += T * al * s; T *= 1.0 - al; } t += dt; }
    if (b >= 3700.0 && rd.y < 0.0) { vec3 s = skyP(normalize(vec3(rd.x, 0.02, rd.z)), 0.0) * 0.9; c += T * s; T = 0.0; } }
  o = vec4(c, T * uSea + (1.0 - uSea)); o.rgb *= uSea;
}`;async function Vu(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d",{willReadFrequently:!0});t.drawImage(i,0,0);let n=t.getImageData(0,0,512,512).data,s=new Float32Array(512*512),r=new Uint16Array(512*512*2),a=dr.toHalfFloat;for(let o=0;o<s.length;o++){let l=s[o]=(n[o*4]+n[o*4+1]*256)/65535*4,u=Math.floor(l*64)/64;r[o*2]=a(u),r[o*2+1]=a(l-u)}let c=new Ln(r,512,512,xn,Jt);return c.wrapS=c.wrapT=Lt,c.minFilter=c.magFilter=ft,c.needsUpdate=!0,{t:c,H:s}}function Wu(i,e,t,n){let s={...i,uH:{value:e.t},uHN:{value:t},uOff:{value:new Ge(0,0)},uDay:{value:0},uPath:{value:48}},r=new Ct,a=new It;a.setAttribute("position",new $e(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let c=new je(a,new nt({glslVersion:st,vertexShader:Ht,fragmentShader:hv,uniforms:s,depthWrite:!1,depthFunc:an}));c.frustumCulled=!1,c.renderOrder=5,r.add(c);let o=n?144:96,l=o/2,u=p=>{let _=[],y=[],x=(E,M)=>M*(o+3)+E;for(let E=-1;E<=o+1;E++)for(let M=-1;M<=o+1;M++){let f=M<0||E<0||M>o||E>o;_.push(Math.min(o,Math.max(0,M))-l,f?1:0,Math.min(o,Math.max(0,E))-l)}for(let E=0;E<o+2;E++)for(let M=0;M<o+2;M++){if(p&&M>o/4+1&&M<o*3/4-1&&E>o/4+1&&E<o*3/4-1)continue;let f=x(M,E),S=x(M+1,E),C=x(M,E+1),R=x(M+1,E+1);y.push(f,C,S,S,C,R)}return[_,y]},m=new nt({glslVersion:st,vertexShader:cv,fragmentShader:lv,uniforms:s,side:yt}),d=6,v=n?2.4:3.6;for(let p=0;p<d;p++){let[_,y]=u(p>0),x=new It;x.setAttribute("position",new $e(new Float32Array(_),3)),x.setAttribute("iC",new $e(new Float32Array(_.length/3*4).fill(v*2**p),4)),x.setIndex(y);let E=new je(x,m);E.frustumCulled=!1,E.renderOrder=-2+p*.01,r.add(E)}let b=(p,_,y)=>{let x=yl,E=(p+s.uOff.value.x)/x*512-.5,M=(_-y+s.uOff.value.y)/x*512-.5,f=Math.floor(E),S=Math.floor(M),C=E-f,R=M-S,P=(N,D)=>e.H[(D%512+512)%512*512+(N%512+512)%512];return((P(f,S)*(1-C)+P(f+1,S)*C)*(1-R)+(P(f,S+1)*(1-C)+P(f+1,S+1)*C)*R)*ku+zu},A=(p,_,y)=>{let x=Math.min(1,Math.max(0,(y-p)/(_-p)));return x*x*(3-2*x)};return{root:r,own:s,at:(p,_,y)=>{let x=b(p,_,y),E=A(s.uPath.value,s.uPath.value+120,y-_)*(1-A(80,230,Math.abs(p)));return x+(Math.min(x,-62+(x+222)*.1)-x)*E},sun:new z(-.6186,.1048,-.7782).normalize()}}var uv=(i=0,e=0,t=0)=>new z(i,e,t);function dv({renderer:i,fsq:e},t){let n=new Dt(t,t,{depthBuffer:!1,generateMipmaps:!0,minFilter:Yt,magFilter:ft,wrapS:Lt,wrapT:Lt,anisotropy:8}),s=new nt({glslVersion:st,depthTest:!1,depthWrite:!1,vertexShader:"in vec3 position; out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; in vec2 vUv; out vec4 o;
vec2 h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
float vn(vec2 p, float k) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0); return mix(mix(h2(mod(i, k)).x, h2(mod(i + vec2(1, 0), k)).x, f.x), mix(h2(mod(i + vec2(0, 1), k)).x, h2(mod(i + vec2(1, 1), k)).x, f.x), f.y); }
float cr(vec2 p, float k) { vec2 i = floor(p), f = p - i; float a = 9.0, b = 9.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y), r = g + h2(mod(i + g, k) + 11.0) - f; float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return sqrt(b) - sqrt(a); }
float H(vec2 u) { vec2 w = vec2(vn(u * 6.0, 6.0), vn(u * 6.0 + 3.0, 6.0)) - 0.5; vec2 q = u + w * 0.10 + (vec2(vn(u * 21.0, 21.0), vn(u * 21.0 + 5.0, 21.0)) - 0.5) * 0.022; float r = 0.0, a = 0.5, k = 4.0, p = 1.0; for (int i = 0; i < 7; i++) { float n = 1.0 - abs(vn(q * k + float(i) * 7.0, k) * 2.0 - 1.0); n *= n; r += n * a * mix(1.0, p, 0.6); p = n; a *= 0.52; k *= 2.0; } float c = smoothstep(0.10, 0.0, cr(q * 5.0, 5.0)) * 0.55 + smoothstep(0.12, 0.0, cr(q * 13.0, 13.0)) * 0.22 * smoothstep(0.35, 0.7, w.x + 0.5); return clamp(r * 0.95 - c * 0.42 + 0.10, 0.0, 1.0); }
void main() { float e = 1.0 / ${t}.0, h = H(vUv), x = H(vUv + vec2(e, 0)) - H(vUv - vec2(e, 0)), y = H(vUv + vec2(0, e)) - H(vUv - vec2(0, e)); float av = 0.0; for (int i = 0; i < 12; i++) { float t = float(i) * 2.399, r = 0.006 + 0.0025 * float(i); av += H(vUv + vec2(cos(t), sin(t)) * r); } av /= 12.0; o = vec4(clamp(vec2(-x, -y) * ${(t/26).toFixed(1)} * 0.5 + 0.5, 0.0, 1.0), h, clamp(0.62 + (h - av) * 2.6, 0.0, 1.0)); }`}),r=new pn,a=new je(e,s);a.frustumCulled=!1,r.add(a);let c=i.getRenderTarget();return i.setRenderTarget(n),i.render(r,new mn),i.setRenderTarget(c),s.dispose(),n.texture}function qu(i){let{U:e,peaks:t,tier:n}=i,s=new Ct,r=t.at(0,0,0)+.9,a=7,c=()=>{a=a+1831565813|0;let y=Math.imul(a^a>>>15,1|a);return y=y+Math.imul(y^y>>>7,61|y)^y,((y^y>>>14)>>>0)/4294967296},o=(y,x)=>{let E=Math.sin(y*127.1+x*311.7)*43758.5453;return E-Math.floor(E)},l=(y,x)=>{let E=Math.floor(y),M=Math.floor(x),f=y-E,S=x-M,C=f*f*(3-2*f),R=S*S*(3-2*S);return(o(E,M)*(1-C)+o(E+1,M)*C)*(1-R)+(o(E,M+1)*(1-C)+o(E+1,M+1)*C)*R},u=(y,x)=>{let E=0,M=.5,f=1;for(let S=0;S<6;S++){let C=1-Math.abs(l(y,x)*2-1);C*=C,E+=C*M*f,f=Math.min(1,C*1.6);let R=y*1.62-x*1.17;x=y*1.17+x*1.62,y=R+3.7,M*=.5}return E},m=(y,x)=>{let E=Math.hypot(y,x),M=Math.min(1,Math.max(0,(E-4)/15)),f=M*M*(3-2*M),S=l(y*.33+7,x*.33)*6+E*.35,C=(Math.floor(S)+Math.min(1,Math.max(0,(S-Math.floor(S)-.35)/.18)))*.42-(l(y*.33+7,x*.33)*6+E*.35)*.42,R=Math.exp(-((E-5.2)**2)/3.2)*(.5+1.2*l(Math.atan2(x,y)*2.2+9,1));return(r+C*Math.min(1,Math.max(0,(E-1.8)/2))*1.15+R*.9+(u(y*.21+4,x*.21)-.45)*(.35+2.6*f)+(u(y*.7,x*.7+8)-.4)*(.16+.6*f)*1.3)*(1-f)+(t.at(y,x,0)-.4+(u(y*.21+4,x*.21)-.5)*2.4*(1-f))*f},d=n?300:180,v=n?170:100,b=[],A=[];for(let y=0;y<=v;y++)for(let x=0;x<=d;x++){let E=.05+34*Math.pow(y/v,1.9),M=x/d*Math.PI*2,f=Math.cos(M)*E,S=Math.sin(M)*E;if(b.push(f,m(f,S)-Math.max(0,E-26)*.6,S),y<v&&x<d){let C=y*(d+1)+x;A.push(C,C+1,C+d+1,C+d+1,C+1,C+d+2)}}let g=new It;g.setAttribute("position",new $e(new Float32Array(b),3)),g.setIndex(A),g.computeVertexNormals();let p={...t.own,uRock:{value:dv(i,n?1024:512)},uCrack:{value:0},uBurst:{value:0},uEgg:{value:uv(0,r+1.45,0)},uGlow:{value:1}},_=new je(g,new nt({glslVersion:st,uniforms:p,side:yt,vertexShader:"uniform mat4 projectionMatrix, viewMatrix, modelMatrix; in vec3 position, normal; out vec3 vP, vN, vL; void main() { vL = position; vP = (modelMatrix * vec4(position, 1.0)).xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",fragmentShader:`${it}${Un} in vec3 vP, vN, vL; uniform sampler3D uNoise; uniform vec3 uEgg; uniform float uGlow, uDay; layout(location = 0) out vec4 o;
uniform sampler2D uRock;
void main() { vec3 N0 = normalize(vN), V = normalize(uCam - vP), q = vL; float ds = length(uCam - vP); vec3 tw = pow(abs(N0), vec3(5.0)); tw /= tw.x + tw.y + tw.z; vec3 ro = vec3(0.0); float ht = 0.0, cv = 0.0; for (int i = 0; i < 2; i++) { float s = i == 0 ? 0.135 : 0.61, k = i == 0 ? 1.0 : 0.75; vec4 a = texture(uRock, q.zy * s + 0.3), b = texture(uRock, q.xz * s), c = texture(uRock, q.xy * s + 0.7); vec2 na = a.xy * 2.0 - 1.0, nb = b.xy * 2.0 - 1.0, nc = c.xy * 2.0 - 1.0; ro += k * (vec3(0.0, na.y, na.x) * tw.x + vec3(nb.x, 0.0, nb.y) * tw.y + vec3(nc.x, nc.y, 0.0) * tw.z); ht += k * (a.z * tw.x + b.z * tw.y + c.z * tw.z); cv += k * (a.w * tw.x + b.w * tw.y + c.w * tw.z); } ht /= 1.75; cv /= 1.75; vec3 N = normalize(N0 + (ro - N0 * dot(ro, N0)) * 1.05); float n1 = texture(uNoise, q * 0.17).g, n2 = texture(uNoise, q * 0.05).r;
  vec3 alb = mix(vec3(0.026, 0.024, 0.026), vec3(0.150, 0.122, 0.104), sat(ht * 1.25 - 0.12 + (n1 - 0.5) * 0.5)); alb = mix(alb, vec3(0.115, 0.070, 0.050), smoothstep(0.52, 0.72, n2) * 0.5) * (0.35 + 0.65 * cv); float r = length(vL.xz), sn = smoothstep(0.52, 0.80, N0.y * 0.75 + N.y * 0.25 + 0.55 * (ht - 0.5) + 0.35 * (n1 - 0.5)) * smoothstep(4.2, 8.5, r + 3.0 * (n1 - 0.5)); alb = mix(alb, vec3(0.62, 0.69, 0.80), sn); N = normalize(mix(N, N0, sn * 0.65)); alb *= mix(0.42, 1.0, smoothstep(1.0, 4.2, r)); float cav = cv;
  vec3 L = normalize(uSunD + vec3(0, 0.08, 0)); float nl = max(dot(N, L), 0.0); vec3 H = normalize(L + V); vec3 c = alb * (uSunC * nl * 0.60 * shadowAt(vP, N, 0.003) + mix(uDn, uUp, N.y * 0.5 + 0.5) * 1.7 * (0.4 + 0.6 * cav)) + uSunC * pow(max(dot(N, H), 0.0), 40.0) * 0.03 * (1.0 - sn);
  vec3 E = uEgg - vL; float d2 = dot(E, E), ld = sqrt(d2); vec3 l = E / ld; float w = sat(dot(N, l) * 0.8 + 0.2); vec3 h = normalize(l + V); c += (alb * w + 0.04 * pow(max(dot(N, h), 0.0), 50.0)) * EMBER * uGlow * 9.0 / (d2 + 0.6) * (0.35 + 0.65 * cav); c += fireLight(vP, N, alb + 0.01); o = vec4(haze(c, vP), 1.0); }`}));return _.frustumCulled=!1,s.add(_),{root:s,y:r-.02,rock:_,show(y){s.visible=y},update(){}}}var Go=[["\u661F","hoshi","star","Japanese"],["\u5922","yume","dream","Japanese"],["\u6D77","umi","sea","Japanese"],["\u5FC3","kokoro","heart","Japanese"],["\u4F60\u597D","n\u01D0 h\u01CEo","hello","Chinese"],["\u6708\u4EAE","yu\xE8liang","moon","Chinese"],["\u670B\u53CB","p\xE9ngyou","friend","Chinese"],["\u5149","gu\u0101ng","light","Chinese"],["\uC548\uB155","annyeong","hello","Korean"],["\uC0AC\uB791","sarang","love","Korean"],["\uD558\uB298","haneul","sky","Korean"],["\uBC14\uB78C","baram","wind","Korean"],["\u0633\u0644\u0627\u0645","sal\u0101m","peace","Arabic"],["\u0634\u0643\u0631\u0627","shukran","thank you","Arabic"],["\u0646\u0648\u0631","n\u016Br","light","Arabic"],["\u0642\u0645\u0631","qamar","moon","Arabic"],["\u0928\u092E\u0938\u094D\u0924\u0947","namaste","hello","Hindi"],["\u0938\u092A\u0928\u093E","sapn\u0101","dream","Hindi"],["\u0918\u0930","ghar","home","Hindi"],["\u0E2A\u0E27\u0E31\u0E2A\u0E14\u0E35","sawatdi","hello","Thai"],["\u0E14\u0E32\u0E27","dao","star","Thai"],["\u0E02\u0E2D\u0E1A\u0E04\u0E38\u0E13","khop khun","thank you","Thai"],["\u043C\u0435\u0447\u0442\u0430","mechta","dream","Russian"],["\u043F\u0440\u0438\u0432\u0435\u0442","privet","hello","Russian"],["\u043D\u0435\u0431\u043E","nebo","sky","Russian"],["\u043E\u0433\u043E\u043D\u044C","ogon\u2019","fire","Russian"],["\u03B8\u03AC\u03BB\u03B1\u03C3\u03C3\u03B1","th\xE1lassa","sea","Greek"],["\u03C6\u03C9\u03C2","fos","light","Greek"],["\u03C6\u03AF\u03BB\u03BF\u03C2","f\xEDlos","friend","Greek"],["\u05E9\u05DC\u05D5\u05DD","shalom","peace","Hebrew"],["\u05D7\u05DC\u05D5\u05DD","chalom","dream","Hebrew"],["\u05D0\u05D5\u05E8","or","light","Hebrew"],["\u09AD\u09BE\u09B2\u09CB\u09AC\u09BE\u09B8\u09BE","bhalobasha","love","Bengali"],["\u0986\u0995\u09BE\u09B6","akash","sky","Bengali"],["\u0BB5\u0BA3\u0B95\u0BCD\u0B95\u0BAE\u0BCD","vanakkam","hello","Tamil"],["\u0BA8\u0BBF\u0BB2\u0BBE","nil\u0101","moon","Tamil"],["\u10D2\u10D0\u10DB\u10D0\u10E0\u10EF\u10DD\u10D1\u10D0","gamarjoba","hello","Georgian"],["\u10DB\u10D6\u10D4","mze","sun","Georgian"],["\u0C26\u0C40\u0C2A\u0C02","d\u012Bpa\u1E41","lamp","Telugu"],["\u0AAA\u0ACD\u0AB0\u0AC7\u0AAE","prem","love","Gujarati"],["\u0CAC\u0CC6\u0CB3\u0C95\u0CC1","be\u1E37aku","light","Kannada"],["\u0434\u0456\u043C","dim","home","Ukrainian"],["\u062F\u0648\u0633\u062A","d\u016Bst","friend","Persian"],["xin ch\xE0o","sin chow","hello","Vietnamese"],["merhaba","mer-ha-ba","hello","Turkish"],["terima kasih","tuh-ree-ma ka-seh","thank you","Malay"],["lumi\xE8re","loo-myair","light","French"],["estrella","es-tray-ya","star","Spanish"]];var Us=(i=0,e=0,t=0)=>new z(i,e,t),Di=-5.4,Rr=240,Cr=212;async function Xu(i){let{U:e,tier:t,pal:n}=i,s=await i.pic(i.base+"words.webp");s.anisotropy=4;let r=new Ct,a={...e,uWords:{value:s},uMirT:{value:null},uWave:{value:2.5},uPick:{value:new ut(-1,-9,0,0)},uWarm:{value:1}},c=new je(i.fsq,new nt({glslVersion:st,uniforms:a,vertexShader:Ht,fragmentShader:`${it}${An} uniform sampler2D uMirT; uniform float uMirror; uniform vec3 uDrag; uniform sampler3D uNoise;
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
  float t = (uCam.y - (${Di.toFixed(1)})) / -d.y; vec3 P = uCam + d * t; vec2 w = vec2(P.x, P.z - uFlow); float e = 0.05 + t * 0.004, h0 = wave(w); vec2 g = vec2(wave(w + vec2(e, 0)) - h0, wave(w + vec2(0, e)) - h0) / e; g *= 1.15 / (1.0 + t * 0.012); vec2 dd = P.xz - uDrag.xz; float r = length(dd), dn = clamp(uDrag.y - (${Di.toFixed(1)}), 0.5, 9.0); g += dd / (r + 0.01) * sin(r * 3.4 - uT * 8.5) * exp(-r * 0.20) * smoothstep(0.0, 1.5, r) * 0.55 / dn;
  vec3 N = normalize(vec3(-g.x, 1.0, -g.y)); float nv = max(dot(N, -d), 0.0), fr = 0.02 + 0.98 * pow(1.0 - nv, 5.0); fr = mix(fr, 1.0, 0.16); vec2 uv = gl_FragCoord.xy / uRes, off = vec2(N.x * 0.22, abs(N.z) * 0.32 + N.z * 0.10) * min(1.0, 9.0 / (4.0 + t * 0.35)); vec3 c = vec3(0.0); float rough = 0.010 + 0.05 * min(1.0, t / 120.0), j = ign(gl_FragCoord.xy) - 0.5, W = 0.0;
  for (int i = 0; i < 6; i++) { float f = (float(i) + 0.5 + j * 0.8) / 6.0 * 2.0 - 1.0, k = 1.0 - 0.6 * abs(f); vec2 s = uv + off + vec2(f * f * f * rough * 0.12, f * rough); s.y = s.y > 0.998 ? 1.996 - s.y : s.y; c += min(textureLod(uMirT, s, 0.0).rgb, 9.0) * k; W += k; } c /= W;
  c = c * fr * 1.10 + vec3(0.0035, 0.0100, 0.0135) * (1.0 - fr); vec3 H = normalize(uSunD - d); float nh = max(dot(N, H), 0.0); c += uSunC * pow(nh, 340.0) * 9.0 * fr + uSunC * pow(nh, 60.0) * 0.22 * fr; float mist = texture(uNoise, vec3(w * 0.010, uT * 0.012)).r * 0.6 + texture(uNoise, vec3(w * 0.031 + 0.4, uT * 0.02)).g * 0.4; float hz = 1.0 - exp(-t * 0.0065); c = mix(c, vec3(0.078, 0.047, 0.037), sat(hz * hz * 0.75 + hz * 0.35 * smoothstep(0.5, 0.8, mist)));
  o = vec4(c, 1.0); gl_FragDepth = depthOf(P); }`}));c.frustumCulled=!1,c.renderOrder=-5,c.material.depthFunc=an,r.add(c);let o=t===2?1100:t===1?620:380,l=t?24:16,u=t?10:7,m=[],d=[];for(let C=0;C<=u;C++)for(let R=0;R<=l;R++)m.push(R/l,C/u,0);for(let C=0;C<u;C++)for(let R=0;R<l;R++){let P=C*(l+1)+R;d.push(P,P+1,P+l+1,P+l+1,P+1,P+l+2)}let v=11,b=()=>{v=v+1831565813|0;let C=Math.imul(v^v>>>15,1|v);return C=C+Math.imul(C^C>>>7,61|C)^C,((C^C>>>14)>>>0)/4294967296},A=new Float32Array(o*4),g=new Float32Array(o*4);for(let C=0;C<o;C++){let R=C<o*.24,P=b()<.5?-1:1,N=R?P*(3.4+8*b()):P*(6+74*Math.pow(b(),1.25)),D=b()<.22,k=D?Di+.02:R?-3.6+9.5*b():Di+1.4+36*Math.pow(b(),1.7);A.set([N,k,(C+b())/o*Rr*7%Rr,.6+.42*b()],C*4),g.set([C%Go.length,b(),D?1:0,C],C*4)}let p=new jt;p.setAttribute("position",new $e(new Float32Array(m),3)),p.setIndex(d),p.setAttribute("iA",new qt(A,4)),p.setAttribute("iC",new qt(g,4)),p.instanceCount=o;let _=new je(p,new nt({glslVersion:st,uniforms:a,side:yt,vertexShader:`${it}
uniform mat4 projectionMatrix, viewMatrix; uniform float uMirror, uWave; uniform vec4 uPick; uniform vec3 uDrag; in vec3 position; in vec4 iA, iC; out vec3 vP, vL, vN; flat out vec4 vC; out vec2 vD;
vec3 shape(vec2 u) { float a = u.x * 6.2831853, c = cos(a), s = sin(a); float n = 4.6; float k = pow(pow(abs(c), n) + pow(abs(s), n), -1.0 / n); float y = u.y, r = mix(0.50, 0.72, smoothstep(0.0, 0.75, y)) * sqrt(max(1.0 - pow(max(y - 0.72, 0.0) / 0.28, 2.6), 0.0)); return vec3(c * k * r, y * 1.9 - 0.85, s * k * r); }
void main() { vec3 p = shape(position.xy), pa = shape(position.xy + vec2(0.004, 0)), pb = shape(vec2(position.x, min(position.y + 0.01, 0.985))), pc = shape(vec2(position.x, min(position.y, 0.975))); vec3 n = normalize(cross(pb - pc, shape(vec2(position.x + 0.004, min(position.y, 0.975))) - pc)); vL = p; float t = uT + iC.y * 60.0; if (iC.z > 0.5) p.y *= 0.62;
  vec3 c = iA.xyz; c.z = mod(iA.z + uFlow, ${Rr.toFixed(1)}) - ${Cr.toFixed(1)}; if (iC.z < 0.5) { c.x += sin(t * 0.21) * 1.1; c.y += sin(t * 0.33 + 2.0) * 0.7; } else c.y += 0.52 * iA.w + sin(t * 0.9) * 0.05; vec3 d = c - uDrag; d.z *= 0.55; float r = length(d.xy), push = 3.1 * exp(-dot(d, d) * 0.045); c.xy += d.xy / max(r, 0.3) * push; vec3 ca = uDrag - uCam; float cq = clamp(dot(c - uCam, ca) / dot(ca, ca), -0.4, 0.92); vec3 cd = c - (uCam + ca * cq); float cr = length(cd); c += cd / max(cr, 0.2) * 5.2 * exp(-cr * cr * 0.040) * (1.0 - 0.6 * smoothstep(0.5, 0.92, cq)); if (iC.z > 0.5) c.y = ${Di.toFixed(1)} + 0.52 * iA.w;
  vec2 to = uCam.xz - c.xz; float yaw = atan(to.x, to.y) + sin(t * 0.27) * 0.38 + sin(t * 0.11) * 0.3, tl = sin(t * 0.6) * 0.07 + push * 0.10; if (iC.z > 0.5) tl *= 0.4; float cy = cos(yaw), sy = sin(yaw), ct = cos(tl), st = sin(tl); mat3 R = mat3(cy, 0, -sy, 0, 1, 0, sy, 0, cy) * mat3(ct, st, 0, -st, ct, 0, 0, 0, 1); if (dot(n.xz, p.xz) + (n.y > 0.8 && position.y > 0.8 ? 1.0 : 0.0) < 0.0) n = -n; vN = R * n; vP = c + R * p * iA.w * smoothstep(-${Cr.toFixed(1)}, -${(Cr-26).toFixed(1)}, c.z); vC = iC; float pk = iC.w == uPick.x ? smoothstep(0.0, 0.6, uT - uPick.y) : 0.0; vD = vec2(max(smoothstep(-uWave - 5.0, -uWave + 1.0, c.z - iC.y * 3.0), pk), length(c - uCam));
  vec3 e = vP; if (uMirror > -900.0) e.y = 2.0 * uMirror - e.y; gl_Position = projectionMatrix * viewMatrix * vec4(e, 1.0); }`,fragmentShader:`${it}
uniform sampler2D uWords; uniform float uMirror, uSide; in vec3 vP, vL, vN; flat in vec4 vC; in vec2 vD; layout(location = 0) out vec4 o;
void main() { if (uSide < 0.0 && vP.z > uGate.z) discard; if (vP.y < ${Di.toFixed(1)}) discard; vec3 V = normalize(uCam - vP); vec3 ey = uCam; if (uMirror > -900.0) ey.y = 2.0 * uMirror - ey.y; bool ins = dot(vN, ey - vP) < 0.0; float fl = 0.86 + 0.14 * sin(uT * (5.0 + 4.0 * vC.y) + vC.w) * sin(uT * 3.1 + vC.w * 2.0); vec3 f = vL - vec3(0.0, -0.52, 0.0); float d2 = dot(f, f), y = (vL.y + 0.85) / 1.9;
  float I = 1.0 / (0.34 + d2 * 1.55); vec3 c = mix(vec3(1.0, 0.24, 0.035), vec3(1.0, 0.58, 0.19), sat(I * 0.62)) * I * 1.12 * fl; bool xf = abs(vL.x) > abs(vL.z); float h = xf ? vL.z * -sign(vL.x) : vL.x * sign(vL.z), rib = smoothstep(0.045, 0.0, abs(abs(h) - 0.60)) * smoothstep(0.98, 0.7, y); c *= 1.0 - 0.42 * rib; float fib = vn(vec2(h * 40.0 + vC.y * 90.0, y * 9.0)) * 0.6 + vn(vec2(h * 7.0, y * 60.0 + vC.y * 30.0)) * 0.4; c *= 0.80 + 0.40 * fib; float rim = smoothstep(0.055, 0.0, y) ; c = mix(c, vec3(0.10, 0.035, 0.012), rim * 0.7);
  if (ins) { c = c * 1.6 + vec3(1.0, 0.62, 0.24) * 7.0 * exp(-d2 * 16.0); } else { vec2 q = vec2(h / 1.12 + 0.5, (y - 0.16) / 0.60); if (!xf && q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0) { float id = vC.x; vec2 cl = vec2(mod(id, 8.0), floor(id / 8.0)); vec2 uv = (cl + vec2(q.x, 1.0 - q.y)) / vec2(8.0, 12.0); vec2 gx = dFdx(q) / vec2(8.0, -12.0), gy = dFdy(q) / vec2(8.0, -12.0); float a = textureGrad(uWords, uv, gx, gy).g, b = textureGrad(uWords, uv + vec2(0.0, 0.5), gx, gy).g; float n = vn(q * 7.0 + vC.y * 40.0) * 0.6 + q.x * 0.4, k = vD.x * 1.5 - 0.25, e = smoothstep(k - 0.16, k + 0.02, n), hot = exp(-pow((n - k) * 9.0, 2.0)) * step(0.01, vD.x) * step(vD.x, 0.99); float ink = mix(smoothstep(0.30, 0.62, b), smoothstep(0.30, 0.62, a), e); c *= 1.0 - 0.94 * ink; c += vec3(1.0, 0.42, 0.10) * (hot * 2.6 + ink * hot * 6.0); } }
  vec3 N = normalize(ins ? -vN : vN); c += vec3(0.05, 0.03, 0.02) * (uSunC * sat(dot(N, uSunD)) + uUp) + fireLight(vP, N, vec3(0.5, 0.35, 0.2)) * 0.6; vec3 v = vP - uCam; float t = length(v); c = mix(c, vec3(0.30, 0.115, 0.035), 1.0 - exp(-pow(t * 0.0055, 1.6))); o = vec4(c, 1.0); }`}));_.frustumCulled=!1,r.add(_);let y={root:r,flow:0,mirror:Di,lift:.3,rate:.62,pal:n({sunD:Us(.34,.3,-.89).normalize(),sunC:Us(.62,.74,1).multiplyScalar(1.7),up:Us(.06,.085,.15),dn:Us(.5,.215,.075),fogC:Us(.1,.065,.05),fogK:.005,expo:1.22,bloom:.085}),mirrors:a.uMirT,low:()=>Di+.8},x=document.querySelector("#word"),E=new Float32Array(o).fill(-999),M=0,f=2.5,S=C=>{let[R,P,N,D]=Go[C%Go.length];if(x){x.textContent="";let k=document.createElement("span");k.textContent=R,k.lang="";let U=document.createElement("i");U.textContent=`  ${P}  `,x.append(k,U,N),x.title=D}y.word=[R,P,N,D]};return y.update=(C,R)=>{R.rain>.4?f=Math.min(190,f+C*120):f=Math.max(2.5,f-C*16),a.uWave.value=f;for(let P=0;P<o*.24;P++){let N=(A[P*4+2]+y.flow)%Rr-Cr;E[P]<-4&&N>=-4&&N<20&&R.t>M&&R.w===1&&(M=R.t+1.25,S(P),i.sound.word?.(P)),E[P]=N}},y.tap=C=>{let R=-1,P=1.5,N=Us();for(let D=0;D<o;D++){N.set(A[D*4],A[D*4+1]+(g[D*4+2]?.5:0),(A[D*4+2]+y.flow)%Rr-Cr).sub(C.o);let k=N.dot(C.d);if(k<1)continue;let U=N.addScaledVector(C.d,-k).length()-k*.006;U<P&&(P=U,R=D)}return R<0?!1:(a.uPick.value.set(R,e.uT.value,0,0),S(R),M=i.S.t+2.4,i.sound.word?.(R),!0)},y}var Pr=(i=0,e=0,t=0)=>new z(i,e,t),Ni=1.6,Sl=1.5*Ni,Ku=Math.sqrt(3)*Ni,Os=64,Vo=128;function ju(i){let{U:e,tier:t,pal:n,renderer:s}=i,r=new Ct,a=new Uint8Array(Os*Vo),c=new Ln(a,Os,Vo,mi,Ot);c.minFilter=c.magFilter=ft,c.wrapT=Lt,c.unpackAlignment=1,c.needsUpdate=!0;let o=new Dt(256,128,{type:Jt,generateMipmaps:!0,minFilter:Yt,magFilter:ft,depthBuffer:!1});o.texture.wrapS=Lt;let l={...e,uMusT:{value:c},uHead:{value:0},uEnv:{value:o.texture},uBeat:{value:0},uRing:{value:[0,1,2,3].map(()=>new ut(0,0,-99,0))}},u=`uniform sampler3D uNoise; uniform sampler2D uMusT; uniform float uHead, uBeat;
float bandAt(float f, float dl) { return textureLod(uMusT, vec2(f, uHead - dl), 0.0).r; }
vec3 aurora(vec3 d, float j, int n) { vec3 c = vec3(0.0); if (d.y < 0.015) return c; float av = 0.0; for (int i = 0; i < n; i++) { float f = (float(i) + j) / float(n), h = 0.85 + pow(f, 1.35) * 2.3; vec2 p = d.xz / (d.y + 0.16) * h; vec2 w = p * 0.105 + vec2(uT * 0.0045, 0.0); w += (vec2(texture(uNoise, vec3(w * 0.7, uT * 0.004)).r, texture(uNoise, vec3(w.yx * 0.7 + 0.4, uT * 0.005)).g) - 0.5) * 0.85; float s = texture(uNoise, vec3(w * vec2(1.0, 0.42), 0.27 + uT * 0.0025)).r; float l = pow(sat(1.0 - abs(s - 0.52) * 7.5), 2.2); float ray_ = 0.45 + 0.9 * texture(uNoise, vec3(w * 7.0, 0.6 + uT * 0.02)).g; float e = l * ray_ * smoothstep(0.0, 0.10, f) * exp(-f * 2.1); av = mix(av, e, 0.55); float m = bandAt(sat(0.08 + 0.5 * abs(sin(p.x * 0.55))), 0.02 + f * 0.05); vec3 col = mix(vec3(0.05, 1.0, 0.46), vec3(0.42, 0.16, 1.0), smoothstep(0.10, 0.62, f)); col = mix(col, vec3(1.0, 0.18, 0.42), smoothstep(0.58, 1.0, f) * 0.7); c += col * av * (0.55 + 1.5 * m + 0.7 * uBeat); } return c * 7.0 / float(n) * smoothstep(0.015, 0.16, d.y); }`,m="vec3 skyAt(vec3 d, float j, int n) { float y = max(d.y, 0.0); vec3 c = mix(vec3(0.010, 0.040, 0.048), vec3(0.003, 0.007, 0.022), smoothstep(0.0, 0.5, y)); return c + aurora(d, j, n); }",d=new nt({glslVersion:st,uniforms:l,vertexShader:Ht,fragmentShader:`${it}${u}${m} in vec2 vUv; layout(location = 0) out vec4 o; void main() { float a = (vUv.x - 0.5) * 6.2831853, e = (vUv.y - 0.5) * PI; vec3 d = vec3(sin(a) * cos(e), abs(sin(e)), -cos(a) * cos(e)); o = vec4(skyAt(d, 0.5, 14) * (e < 0.0 ? 0.25 : 1.0), 1.0); }`,depthTest:!1,depthWrite:!1}),v=new pn,b=new mn,A=new je(i.fsq,d);A.frustumCulled=!1,v.add(A);let g=new je(i.fsq,new nt({glslVersion:st,uniforms:l,vertexShader:Ht,fragmentShader:`${it}${An}${u}${m} void main() { vec3 d = ray(); vec3 c = skyAt(d, ign(gl_FragCoord.xy), ${t===2?34:26}); vec3 s = d * 240.0, si = floor(s), h = h33(si); c += step(0.9962, h.x) * smoothstep(0.5, 0.0, length(fract(s) - 0.3 - 0.4 * h)) * mix(vec3(0.6, 0.8, 1.2), vec3(1.2, 0.95, 0.7), h.y) * (0.4 + 2.0 * h.z * h.z) * smoothstep(0.03, 0.25, d.y); o = vec4(c, 1.0); gl_FragDepth = 0.9999999; }`}));g.frustumCulled=!1,g.renderOrder=-5,g.material.depthFunc=an,r.add(g);let p=[],_=[],y=(se,W)=>[Math.sin(se*Math.PI/3)*W,Math.cos(se*Math.PI/3)*W],x=(se,W,Y,ce)=>{p.push(...se,...W,...Y),_.push(...ce,...ce,...ce)};for(let se=0;se<6;se++){let[W,Y]=y(se,.9*Ni),[ce,Q]=y(se+1,.9*Ni),[ue,re]=y(se,.978*Ni),[Ce,ze]=y(se+1,.978*Ni),ge=y(se+.5,1);x([0,0,0],[W,0,Y],[ce,0,Q],[0,1,0]);let Pe=[ge[0]*.72,.69,ge[1]*.72];x([W,0,Y],[ue,-.13,re],[Ce,-.13,ze],Pe),x([W,0,Y],[Ce,-.13,ze],[ce,0,Q],Pe);let Ue=[ge[0],0,ge[1]];x([ue,-.13,re],[ue,-34,re],[Ce,-34,ze],Ue),x([ue,-.13,re],[Ce,-34,ze],[Ce,-.13,ze],Ue)}let E=t===2?62:t?48:36,M=t===2?104:t?80:62,f=new Float32Array(E*M*2);for(let se=0;se<M;se++)for(let W=0;W<E;W++)f.set([W-E/2+(se&1)*.5+.25,se],(se*E+W)*2);let S=new jt;S.setAttribute("position",new $e(new Float32Array(p),3)),S.setAttribute("normal",new $e(new Float32Array(_),3)),S.setAttribute("iC",new qt(f,2)),S.instanceCount=E*M;let C=M*Sl,R=new je(S,new nt({glslVersion:st,uniforms:l,side:yt,vertexShader:`${it}
uniform mat4 projectionMatrix, viewMatrix; uniform sampler2D uMusT; uniform float uHead; uniform vec3 uDrag; uniform vec4 uRing[4]; in vec3 position, normal; in vec2 iC; out vec3 vP, vN, vL; flat out vec4 vE; 
void main() { float z = mod(iC.y * ${Sl.toFixed(3)} + uFlow, ${C.toFixed(3)}) - ${(C-30).toFixed(3)}, x = iC.x * ${Ku.toFixed(5)}; float row = floor((z - uFlow) / ${Sl.toFixed(3)} + 0.5); row = mod(row, 2000.0); vec2 id = vec2(iC.x, row); float h1 = h21(id), ax = abs(x + sin(row * 0.0251327) * 4.0); float wall = smoothstep(11.0, 58.0, ax); float r = length(vec2(x, z) - uDrag.xz); float f = sat(0.02 + ax / ${(E*Ku*.5).toFixed(1)}); float e = textureLod(uMusT, vec2(f, uHead - min(r / 170.0, 0.93)), 0.0).r; e *= smoothstep(190.0, 60.0, r);
  float ring = 0.0; for (int i = 0; i < 4; i++) { float t = uT - uRing[i].z; if (t < 0.0 || t > 4.0) continue; float q = length(vec2(x, z) - vec2(uRing[i].x, uRing[i].y + (uFlow - uRing[i].w))) - t * 42.0; ring += exp(-q * q * 0.035) * exp(-t * 0.85); }
  float n = fbm(id * 0.31) - 0.48; float y = -7.4 + wall * wall * 40.0 + n * (3.0 + wall * 26.0) + (h1 - 0.5) * (1.3 + wall * 3.0) + e * (2.6 + 11.0 * wall) * (0.55 + 0.9 * h1) + ring * (2.6 + 6.0 * wall); vE = vec4(sat(e + ring * 0.9), f, h1, y); vec3 p = position; float yaw = 0.0; vL = p; vP = vec3(x + p.x, y + p.y, z + p.z); vec2 tl = (vec2(h21(id + 3.1), h21(id + 7.7)) - 0.5) * 0.10; vP.y += dot(p.xz, tl) * step(-0.5, p.y); vN = normalize(normal + vec3(-tl.x, 0.0, -tl.y) * step(0.3, normal.y)); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,fragmentShader:`${it}${Un}
uniform sampler3D uNoise; uniform sampler2D uEnv; uniform float uSide, uBeat; in vec3 vP, vN, vL; flat in vec4 vE; layout(location = 0) out vec4 o;
vec3 envA(vec3 d, float l) { return textureLod(uEnv, vec2(atan(d.x, -d.z) / 6.2831853 + 0.5, asin(clamp(d.y, -1.0, 1.0)) / PI + 0.5), l).rgb; }
void main() { if (uSide < 0.0 && vP.z > uGate.z) discard; vec3 V = normalize(uCam - vP), N = normalize(vN); vec3 q = vec3(vP.x, vP.y - vE.w, vP.z - uFlow); float n1 = texture(uNoise, q * 0.31 + vE.z).r, n2 = texture(uNoise, q * 1.10).g, n3 = texture(uNoise, q * 3.3).r; vec3 gr = vec3(n2 - 0.5, n1 - 0.5, n3 - 0.5); bool top = N.y > 0.5; float pud = smoothstep(0.42, 0.66, n1) * step(0.5, N.y); N = normalize(N + (gr - N * dot(gr, N)) * mix(0.34, 0.03, pud)); float dep = -vL.y;
  float rough = mix(0.30 + 0.28 * n2, 0.05, pud); vec3 R = reflect(-V, N); float nv = max(dot(N, V), 0.02), F = 0.045 + 0.955 * pow(1.0 - nv, 5.0) * (1.0 - rough * 0.7); vec3 alb = vec3(0.030, 0.033, 0.038) * (0.5 + 0.9 * n2) * (1.0 - 0.45 * pud); float ao = top ? 1.0 : exp(-dep * 0.16) * 0.75; vec3 c = alb * envA(vec3(0.0, 1.0, 0.0), 5.0) * (N.y * 0.5 + 0.5) * 5.5 * ao + envA(R, 1.0 + rough * 5.0) * F * (R.y > 0.0 ? 1.0 : 0.3) * ao * 2.1 * (top ? shadowAt(vP, N, 0.004) * 0.7 + 0.3 : 1.0);
  vec3 hue = mix(vec3(0.02, 1.0, 0.52), vec3(0.30, 0.20, 1.0), smoothstep(0.12, 0.50, vE.y)); hue = mix(hue, vec3(1.0, 0.14, 0.40), smoothstep(0.50, 0.92, vE.y)); float E = vE.x; E = E * E * (0.35 + E); if (!top) { float vn_ = 0.55 + 0.9 * smoothstep(0.35, 0.75, n1); c += hue * E * vn_ * (3.2 * exp(-dep * 0.55) + 0.7 * exp(-dep * 0.13)); } else { float ed = max(abs(dot(vL.xz, vec2(0.0, 1.0))), max(abs(dot(vL.xz, vec2(0.8660254, 0.5))), abs(dot(vL.xz, vec2(0.8660254, -0.5))))) ; c += hue * E * (0.10 + 3.0 * smoothstep(${(Ni*.55).toFixed(2)}, ${(Ni*.87).toFixed(2)}, ed)) * 0.55; }
  c += fireLight(vP, N, vec3(0.10) + 0.25 * pud); float fl = exp(-max(vP.y + 8.5, 0.0) * 0.55), mist = texture(uNoise, vec3(vP.x * 0.013, (vP.z - uFlow) * 0.013, uT * 0.02)).r; c = mix(c, vec3(0.020, 0.085, 0.085) * (0.6 + 0.9 * uBeat), sat(fl * smoothstep(0.35, 0.7, mist) * 0.55)); vec3 v = vP - uCam; float t = length(v); c = mix(c, vec3(0.012, 0.062, 0.066) + envA(normalize(vec3(v.x, 0.28 * t, v.z)), 4.0) * 0.30, 1.0 - exp(-pow(t * 0.0072, 1.9))); o = vec4(c, 1.0); }`}));R.frustumCulled=!1,r.add(R);let P={root:r,flow:0,lift:.4,rate:.9,pal:n({sunD:Pr(-.35,.82,-.45).normalize(),sunC:Pr(.24,.95,.62).multiplyScalar(.9),up:Pr(.05,.2,.17),dn:Pr(.05,.03,.095),fogC:Pr(.012,.07,.07),fogK:.005,expo:1.2,bloom:.085}),low:se=>{let W=Math.abs(se.x),Y=Math.min(1,Math.max(0,(W-11)/47)),ce=Y*Y*(3-2*Y);return-3.2+ce*ce*40+ce*10}},N=0,D=0,k=0,U=!1,G=0,B=new Float32Array(Os),X=[3,5,8,10,12,10,8,5,3,7,10,14,12,8,7,5],K=se=>{let W=se*118/60,Y=W%1,ce=W%4,Q=Math.floor(W*2),ue=W*2%1,re=Math.exp(-Y*7),Ce=ce%2>=1?Math.exp(-(ce%1)*8):0,ze=14+X[Q%16]*1.6,ge=26+X[(Q*3+5)%16]*1.4;for(let Pe=0;Pe<Os;Pe++)B[Pe]=Math.min(1,.95*re*Math.exp(-Pe*Pe/40)+Ce*.75*Math.exp(-((Pe-24)**2)/60)+Math.exp(-ue*5)*.55*Math.exp(-((Pe-50)**2)/70)+.85*Math.exp(-((Pe-ze)**2)/5)*Math.exp(-ue*2)+.6*Math.exp(-((Pe-ge)**2)/6)*Math.exp(-ue*2.5)+.06)};P.ring=(se,W)=>{l.uRing.value[k++%4].set(se,W,e.uT.value,P.flow)},P.update=(se,W)=>{i.sound.spectrum?.(B)||K(W.t);let Y=0;for(let ce=0;ce<6;ce++)Y+=B[ce]/6;for(G=Math.max(G*Math.exp(-se*6),Y),l.uBeat.value=G,D+=se*60;D>=1;){D-=1,N=(N+1)%Vo;for(let ce=0;ce<Os;ce++)a[N*Os+ce]=255*Math.min(1,B[ce]);c.needsUpdate=!0}l.uHead.value=(N+.5)/Vo,Z+=se};let Z=0;P.floor=-5,P.drop=(se,W)=>{Z<.32||(Z=0,P.ring(se,W),i.sound.drip?.())};let xe=-1;return P.before=()=>{if(xe===e.uT.value)return;xe=e.uT.value;let se=s.getRenderTarget();s.setRenderTarget(o),s.render(v,b),s.setRenderTarget(se)},P.tap=se=>{let W=(-5-se.o.y)/se.d.y;return W<0||W>160?!1:(P.ring(se.o.x+se.d.x*W,se.o.z+se.d.z*W),i.sound.drip?.(1),!0)},P}var Ir=(i=0,e=0,t=0)=>new z(i,e,t),Zi=4800/3584,Bs=Zi/(Math.sqrt(3)/2),$i=128,Lr=256,Dr=-4.3;async function Yu(i){let{U:e,tier:t,pal:n,touch:s}=i,r=new Ct,a=await i.pic(i.base+"sky.webp");a.wrapS=Lt,a.anisotropy=4;let c=new Uint8Array($i*Lr),o=new Ln(c,$i,Lr,mi,Ot);o.minFilter=o.magFilter=vt,o.wrapS=o.wrapT=Lt,o.unpackAlignment=1,o.needsUpdate=!0;let l={...e,uPano:{value:a},uSt:{value:o},uUpT:{value:1}},u=new je(i.fsq,new nt({glslVersion:st,uniforms:l,vertexShader:Ht,fragmentShader:`${it}${An}${Un} uniform sampler2D uPano, uSt; uniform sampler3D uNoise; uniform vec3 uDrag; uniform float uSide;
const float AA = ${Bs.toFixed(6)}, RR = ${Zi.toFixed(6)}, WY = ${Dr.toFixed(2)};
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
  col += fireLight(P, N, vec3(0.30, 0.34, 0.34)); float hz = 1.0 - exp(-pow(th * 0.0032, 1.5)); col = mix(col, vec3(0.66, 0.86, 1.02), hz); o = vec4(col, 1.0); gl_FragDepth = depthOf(P); }`}));u.frustumCulled=!1,u.renderOrder=-5,u.material.depthFunc=an,r.add(u);let m=t?420:160,d=new Float32Array(m*3),v=new Float32Array(m*3),b=new Float32Array(m),A=new jt;A.setAttribute("position",new $e(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),A.setIndex([0,1,2,0,2,3]);let g=new qt(d,3),p=new qt(b,1);g.setUsage(Wn),p.setUsage(Wn),A.setAttribute("iP",g),A.setAttribute("iL",p),A.instanceCount=m;let _=new je(A,new nt({glslVersion:st,uniforms:l,transparent:!0,depthWrite:!1,vertexShader:"uniform mat4 projectionMatrix, viewMatrix; in vec3 position, iP; in float iL; out vec2 vQ; out float vA; void main() { vQ = position.xy; vA = iL; vec4 c = viewMatrix * vec4(iP, 1.0); c.xy += position.xy * (0.030 + 0.03 * fract(iP.x * 7.0)) * step(0.001, iL); gl_Position = projectionMatrix * c; }",fragmentShader:`${it} in vec2 vQ; in float vA; layout(location = 0) out vec4 o; void main() { float r = length(vQ); if (r > 1.0) discard; float k = smoothstep(1.0, 0.7, r); vec3 n = vec3(vQ, sqrt(1.0 - r * r)); o = vec4((vec3(0.35, 0.55, 0.65) + uSunC * pow(max(dot(n, normalize(vec3(0.5, 0.6, 0.6))), 0.0), 30.0)) * k, k * (0.35 + 0.4 * r)) * sat(vA * 3.0); }`,blending:Nn,blendSrc:Fn,blendDst:fi}));_.frustumCulled=!1,r.add(_);let y=0,x={root:r,flow:0,lift:-.7,rate:.62,keepTap:!0,pops:0,pal:n({sunD:Ir(.72,.44,.34).normalize(),sunC:Ir(3.5,3.05,2.45),up:Ir(.4,.62,.95),dn:Ir(.1,.4,.46),fogC:Ir(.62,.8,.95),fogK:.0022,expo:.86,bloom:.045}),low:()=>Dr+.75},E=new Map,M=null,f=document.querySelector("#pops"),S=P=>(P%Lr+Lr)%Lr,C=0,R=(P,N,D)=>{let k=N-x.flow,U=null,G=9;for(let X of[Math.floor(k/Zi),Math.floor(k/Zi)+1]){let K=(X%2+2)%2*.5,Z=Math.round(P/Bs-K),xe=P-(Z+K)*Bs,se=k-X*Zi,W=xe*xe+se*se;W<G&&(G=W,U=[Z,X,(Z+K)*Bs,X*Zi+x.flow])}if(!U||Math.abs(U[0])>62||G>.62*Bs*.62*Bs)return!1;let B=S(U[1])*$i+U[0]+64;if(c[B])return!1;c[B]=1,E.set(B,0),x.pops++,i.sound.pop?.(U[2],U[3],D);for(let X=0;X<(D?3:8);X++){let K=y++%m,Z=Math.random()*6.28,xe=1.2+Math.random()*2.4;d.set([U[2]+Math.cos(Z)*.4,Dr+.25,U[3]+Math.sin(Z)*.4],K*3),v.set([Math.cos(Z)*xe,2.2+Math.random()*3.4,Math.sin(Z)*xe],K*3),b[K]=.5+Math.random()*.4}return!0};return x.popAt=R,x.floor=Dr+.2,x.drop=(P,N)=>R(P,N,!0),x.update=(P,N)=>{let D=Math.floor((46-x.flow)/Zi);(M===null||Math.abs(M-D)>200)&&(c.fill(0),E.clear(),M=D);let k=E.size>0;for(;M>D;){let G=S(M);c.fill(0,G*$i,G*$i+$i);for(let B of E.keys())(B/$i|0)===G&&E.delete(B);M--,k=!0}if(N.w===3){let G=N.pos.y;if(G<.9)for(let B=0;B<3;B++)Math.random()<P*24*(1.1-G*.5)&&R(N.pos.x+(Math.random()-.5)*3.6,N.pos.z+(Math.random()-.4)*2.2,!0);N.rub&&N.nx!==void 0&&x.tap(i.rayAt(N.nx,N.ny),N)}for(let[G,B]of E){let X=B+P*7;X>=1?(c[G]=255,E.delete(G)):(c[G]=Math.max(1,X*255|0),E.set(G,X))}(k||E.size)&&(o.needsUpdate=!0);let U=x.flow-(x.pf??x.flow);x.pf=x.flow;for(let G=0;G<m;G++)if(b[G]>0){b[G]-=P,v[G*3+1]-=11*P;for(let B=0;B<3;B++)d[G*3+B]+=v[G*3+B]*P;d[G*3+2]+=Math.max(0,Math.min(4,U)),b[G]<0&&(b[G]=0)}g.needsUpdate=p.needsUpdate=!0,f&&x.pops!==C&&(C=x.pops,f.textContent=`${x.pops.toLocaleString("en")} popped`)},x.tap=P=>{if(P.d.y>-.01)return!1;let N=(Dr+.2-P.o.y)/P.d.y;return N<0||N>90?!1:(R(P.o.x+P.d.x*N,P.o.z+P.d.z*N),!0)},x}var vi=(i=0,e=0,t=0)=>new z(i,e,t),cn=4800/9184,wl=3.55,Nr=-.62,Qi=.62,Bt=Nr+wl-.06,Ju=[0,2,4,5,7,9,11],Wo={0:-.09,1:.09,3:-.12,4:0,5:.12},ks=i=>(i%7+7)%7;function $u(i,e,t,n,s,r=0){let a=[],c=[],o=[],l=[-1,1],u=[[0,1,2],[1,2,0],[2,0,1]],m=[i/2,e/2,t/2],d=[];for(let g=0;g<=s;g++)d.push(-1,0);let v=[];for(let g=0;g<=s;g++)v.push([-1,-Math.cos(g/s*Math.PI/2*0+(1-g/s)*Math.PI/4*1),g/s]);let b=g=>{let p=[];for(let _=0;_<=s;_++)p.push(-g+n*(1-Math.tan((1-_/s)*Math.PI/4)));for(let _=0;_<=s;_++)p.push(g-n*(1-Math.tan(_/s*Math.PI/4)));return p};for(let[g,p,_]of u)for(let y of l){let x=b(m[g]),E=b(m[p]),M=a.length/3;for(let S of E)for(let C of x){let R=[0,0,0];R[g]=C,R[p]=S,R[_]=y*m[_];let P=R.map((B,X)=>Math.max(-m[X]+n,Math.min(m[X]-n,B))),N=R.map((B,X)=>B-P[X]),D=Math.hypot(...N)||1,k=N.map(B=>B/D),U=P.map((B,X)=>B+k[X]*n),G=1-r*(U[1]+e/2)/e;a.push(U[0]*G+(1-G)*i*.12,U[1]-e/2,U[2]*(1-(1-G)*2)),c.push(k[0],k[1]+(Math.abs(k[1])<.9?r*1.2:0),k[2])}let f=x.length;for(let S=0;S<E.length-1;S++)for(let C=0;C<f-1;C++){let R=M+S*f+C;y>0?o.push(R,R+1,R+f,R+f,R+1,R+f+1):o.push(R,R+f,R+1,R+1,R+f,R+f+1)}}let A=new jt;return A.setAttribute("position",new $e(new Float32Array(a),3)),A.setAttribute("normal",new $e(new Float32Array(c),3)),A.setIndex(o),A}function Zu(i){let{U:e,tier:t,pal:n}=i,s=new Ct,r={...e,uMirT:{value:null},uName:{value:null},uPool:{value:vi()},uWallH:{value:2.35}},a=`uniform sampler3D uNoise; uniform vec3 uPool;
vec3 hall(vec3 d) { float a = atan(d.x, -d.z), y = d.y; vec3 c = mix(vec3(0.016, 0.010, 0.012), vec3(0.004, 0.005, 0.010), smoothstep(-0.05, 0.6, y)); c += vec3(0.058, 0.024, 0.012) * exp(-pow((y - 0.05) * 5.0, 2.0)); c += vec3(0.020, 0.030, 0.060) * exp(-pow((y - 0.34) * 4.0, 2.0)) * (0.6 + 0.4 * sin(a * 3.0)); return c; }
vec3 bokeh(vec3 d) { vec3 c = vec3(0.0); float a = atan(d.x, -d.z), y = d.y; for (int i = 0; i < 4; i++) { float f = float(i), nc = 34.0 + f * 17.0, sc = nc / 6.2831853; vec2 p = vec2((a / 6.2831853 + 0.5) * nc, y * sc * 1.05 + f * 1.7 + sin(uT * 0.05 + f) * 0.1), ip = floor(p); ip.x = mod(ip.x, nc); vec2 h = h22(ip + f * 17.0); float r = 0.16 + 0.17 * h.x, l = length(fract(p) - 0.5 - (h - 0.5) * 0.30), k = step(0.80, h21(ip + 3.3 + f)) * smoothstep(0.62, 0.05, y) * smoothstep(-0.18, 0.02, y); float disc = smoothstep(r, r - 0.030, l) * (0.55 + 0.75 * smoothstep(r - 0.10, r - 0.02, l)); vec3 t = h.y < 0.62 ? vec3(1.0, 0.50, 0.16) : h.y < 0.85 ? vec3(1.0, 0.76, 0.46) : vec3(0.32, 0.50, 1.0); c += t * disc * k * (0.10 + 0.17 * h.x) * (0.85 + 0.15 * sin(uT * (0.6 + h.x) + h.y * 40.0)); } return c; }
vec3 soft(vec3 d) { vec2 q = d.y > 0.02 ? d.xz / d.y : vec2(99.0); vec2 b = abs(q - vec2(-0.45, 0.10)) - vec2(0.42, 1.6); float s = smoothstep(0.16, -0.10, max(b.x, b.y)); vec2 e = abs(q - vec2(1.35, -0.4)) - vec2(0.10, 2.6); s += 0.35 * smoothstep(0.10, -0.06, max(e.x, e.y)); return vec3(1.0, 0.86, 0.68) * s * 2.6 + hall(d) + bokeh(d) * 0.8; }
float pool(vec3 P) { float r = length((P.xz - uPool.xz) * vec2(1.0, 0.72)); return 0.035 + 0.965 * smoothstep(7.8, 1.6, r); }`,c=new je(i.fsq,new nt({glslVersion:st,uniforms:r,vertexShader:Ht,fragmentShader:`${it}${An}${a} uniform float uMirX; void main() { vec3 d = ray(); if (uMirX > -900.0) d.x = -abs(d.x); vec3 c = hall(d) + bokeh(d); vec3 ax = normalize(vec3(-0.38, 0.86, 0.34)); vec3 s = uPool; vec3 w = uCam - s; float b = dot(d, ax), q = 1.0 - b * b, t = max((dot(w, d) * -1.0 + dot(w, ax) * b) / max(q, 0.02), 0.0); vec3 pt = uCam + d * t; float h = max(dot(pt - s, ax), 0.0), dist = length((pt - s) - ax * h), rr = 3.4 * max(1.0 - h / 26.0, 0.1); float cone = exp(-pow(dist / rr, 2.0) * 1.7) * exp(-h * 0.03) * smoothstep(-0.5, 1.5, h); float du = 0.65 + 0.7 * texture(uNoise, vec3(pt * 0.045 + vec3(0, -uT * 0.006, 0))).r; c += vec3(1.0, 0.76, 0.50) * cone * du * 0.060; o = vec4(c, 1.0); gl_FragDepth = 0.9999999; }`}));c.frustumCulled=!1,c.renderOrder=-5,c.material.depthFunc=an,s.add(c);let o=Q=>`uniform mat4 projectionMatrix, viewMatrix; uniform float uMirX; in vec3 position, normal; in vec3 iK; out vec3 vP, vN, vL; flat out float vI; void main() { vec3 p = position; vL = p; float a = iK.y * ${Q?"0.072":"0.070"}; float px = ${(Bt+.5).toFixed(3)}; p.x += ${(Q?Qi+(Bt-Qi)/2:Nr+wl/2).toFixed(4)}; p.y += ${Q?"0.285":"0.0"}; float dx = px - p.x; p.y -= sin(a) * dx; vN = normalize(normal + vec3(-sin(a), 0.0, 0.0) * step(0.5, normal.y)); p.z += iK.x; vP = p; vI = iK.z; vec3 e = p; if (uMirX > -900.0) e.x = 2.0 * uMirX - e.x; gl_Position = projectionMatrix * viewMatrix * vec4(e, 1.0); }`,l=Q=>`${it}${Un}${a} uniform float uSide, uMirX; uniform vec3 uDrag; in vec3 vP, vN, vL; flat in float vI; layout(location = 0) out vec4 o;
void main() { if (uSide < 0.0 && vP.z > uGate.z) discard; vec3 N = normalize(vN), V = normalize(uCam - vP); if (uMirX > -900.0) { vec3 cm = uCam; cm.x = 2.0 * uMirX - cm.x; V = normalize(cm - vP); } float n = vn(vec2(vL.x * 3.0, vL.z * 40.0) + vI * 13.0), n2 = vn(vP.xz * vec2(2.3, 5.0)); N = normalize(N + vec3(n2 - 0.5, 0.0, n - 0.5) * ${Q?"0.030":"0.012"}); vec3 alb = ${Q?"vec3(0.010)":"mix(vec3(0.78, 0.735, 0.655), vec3(0.83, 0.80, 0.74), h11(vI)) * (0.965 + 0.05 * n)"}; float r = ${Q?"0.30":"0.16"}, pl = pool(vP), sh = shadowAt(vP, N, 0.010); vec3 L = uSunD, H = normalize(L + V); float nl = max(dot(N, L), 0.0), nh = max(dot(N, H), 0.0), nv = max(dot(N, V), 0.02), F = 0.04 + 0.96 * pow(1.0 - nv, 5.0), a = r * r, D = a * a / (PI * pow(nh * nh * (a * a - 1.0) + 1.0, 2.0));
  float side = smoothstep(0.0, -0.28, vL.y), gap = N.y < 0.5 && abs(N.z) > 0.5 ? exp(vL.y * 9.0) : 1.0; vec2 q = vP.xz - uDrag.xz; float occ = 1.0 - 0.45 * exp(-dot(q * vec2(1.0, 0.62), q * vec2(1.0, 0.62)) * 0.55) * exp(-max(uDrag.y, 0.0) * 1.4); ${Q?"float ao = mix(1.0, 0.45, side) * gap;":`float bk = smoothstep(${(Qi-.1).toFixed(2)}, ${(Qi+.35).toFixed(2)}, vP.x); float ao = (1.0 - 0.55 * bk) * gap * mix(1.0, 0.55, smoothstep(${(Bt-.7).toFixed(2)}, ${Bt.toFixed(2)}, vP.x));`}
  vec3 c = alb * (uSunC * nl * sh * 0.40 * pl + (mix(uDn, uUp, N.y * 0.5 + 0.5) + vec3(1.0, 0.8, 0.6) * 0.10 * pl) * ao * occ * (0.25 + 0.75 * pl)); ${Q?"":"c += vec3(0.9, 0.55, 0.30) * 0.030 * pl * (1.0 - nl * sh) * ao;"} vec3 R = reflect(-V, N); c += soft(R) * F * ${Q?"0.9":"0.75"} * ao * occ * (0.15 + 0.85 * pl) + uSunC * nl * sh * min(D, 14.0) * 0.012 * pl; c += fireLight(vP, N, alb * 0.75 + 0.02); vec3 v = vP - uCam; c = mix(c, hall(normalize(v)) , 1.0 - exp(-pow(length(v) * 0.030, 2.0))); o = vec4(c, 1.0); }`,u=t?168:120,m=$u(wl,.62,cn-.016,.02,2),d=$u(Bt-Qi,.4,cn*.56,.045,3,.17),v=new Float32Array(u*3),b=new Float32Array(u*3),A=new qt(v,3),g=new qt(b,3);A.setUsage(Wn),g.setUsage(Wn),m.setAttribute("iK",A),d.setAttribute("iK",g),m.instanceCount=u;let p=(Q,ue)=>{let re=new je(Q,new nt({glslVersion:st,uniforms:r,vertexShader:o(ue),fragmentShader:l(ue),side:yt}));return re.frustumCulled=!1,s.add(re),re};p(m,!1),p(d,!0);let _=document.createElement("canvas");_.width=1024,_.height=128;let y=_.getContext("2d");y.fillStyle="#000",y.fillRect(0,0,1024,128),y.fillStyle="#fff",y.font="500 74px Inter, system-ui, sans-serif",y.textAlign="center",y.textBaseline="middle";try{y.letterSpacing="14px"}catch{}y.fillText("CLOUD CINDER",512,66);let x=new ar(_);x.flipY=!1,x.anisotropy=8,r.uName.value=x;let E=[],M=[],f=[],S=(Q,ue,re,Ce,ze)=>{let ge=E.length/3;E.push(...Q,...ue,...re,...Ce);for(let Pe=0;Pe<4;Pe++)M.push(...ze);f.push(ge,ge+1,ge+2,ge,ge+2,ge+3)},C=-62,R=34,P=2.35;S([Bt,-.5,C],[Bt,-.5,R],[Bt,P,R],[Bt,P,C],[-1,0,0]),S([Bt,P,C],[Bt,P,R],[Bt+.1,P+.06,R],[Bt+.1,P+.06,C],[-.55,.83,0]),S([Bt+.1,P+.06,C],[Bt+.1,P+.06,R],[Bt+3,P+.06,R],[Bt+3,P+.06,C],[0,1,0]);let N=Nr-.05;S([N,-.3,C],[N,-.3,R],[N-.07,-.36,R],[N-.07,-.36,C],[-.5,.86,0]),S([N-.07,-.36,C],[N-.07,-.36,R],[N-.07,-2.6,R],[N-.07,-2.6,C],[-1,0,0]),S([N-.07,-2.6,C],[N-.07,-2.6,R],[N+.8,-2.7,R],[N+.8,-2.7,C],[0,-1,0]);let D=new It;D.setAttribute("position",new $e(new Float32Array(E),3)),D.setAttribute("normal",new $e(new Float32Array(M),3)),D.setIndex(f);let k=new je(D,new nt({glslVersion:st,uniforms:r,side:yt,vertexShader:"uniform mat4 projectionMatrix, viewMatrix; in vec3 position, normal; out vec3 vP, vN; void main() { vP = position; vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:`${it}${Un}${a} uniform sampler2D uMirT, uName; uniform float uSide; in vec3 vP, vN; layout(location = 0) out vec4 o;
void main() { if (uSide < 0.0 && vP.z > uGate.z) discard; vec3 N = normalize(vN), V = normalize(uCam - vP); float w = texture(uNoise, vec3(vP.yz * 0.05, 0.3)).r - 0.5, w2 = texture(uNoise, vec3(vP.yz * 0.021, 0.7)).g - 0.5; vec3 Nb = normalize(N + vec3(0.0, w2 * 0.010, w * 0.010)); float nv = max(dot(Nb, V), 0.02), F = 0.05 + 0.95 * pow(1.0 - nv, 5.0); vec3 R = reflect(-V, Nb); float pl = pool(vP); vec3 c = vec3(0.0025, 0.002, 0.002) * (1.0 + 3.0 * pl); bool face = vN.x < -0.9 && vP.x > 0.0;
  if (face) { vec2 uv = gl_FragCoord.xy / uRes + vec2(w * 0.006, w2 * 0.010); vec3 m = texture(uMirT, uv).rgb * 0.5 + texture(uMirT, uv + vec2(0.0012, 0.001)).rgb * 0.25 + texture(uMirT, uv - vec2(0.0012, 0.001)).rgb * 0.25; c += m * mix(F, 1.0, 0.30); float felt = smoothstep(0.10, 0.06, vP.y) ; vec3 fc = vec3(0.16, 0.008, 0.010) * (0.6 + 0.7 * vn(vP.zy * 60.0)) * (0.05 + pl); c = mix(c, fc, felt); float z = vP.z - uFlow, s = mod(z + 12.0, 24.0) - 12.0; vec2 q = vec2(s / 3.4 + 0.5, (1.52 - vP.y) / 0.425 + 0.5); if (q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0) { float t = texture(uName, q).r; vec3 g = vec3(1.0, 0.66, 0.28) * (0.10 + 0.9 * pl) * (0.30 + 1.2 * pow(sat(0.5 + 0.5 * sin(vP.z * 1.3 + V.z * 5.0)), 4.0)) * 0.55; c = mix(c, g, t); } }
  else c += soft(R) * F * (0.2 + 0.8 * pl) + uSunC * pow(max(dot(N, normalize(uSunD + V)), 0.0), 200.0) * 0.25 * pl; c += fireLight(vP, N, vec3(0.02)); vec3 v = vP - uCam; c = mix(c, hall(normalize(v)), 1.0 - exp(-pow(length(v) * 0.030, 2.0))); o = vec4(c, 1.0); }`}));k.frustumCulled=!1,s.add(k);let U={root:s,flow:0,mirrorX:Bt,mirrors:r.uMirT,solo:Q=>{k.visible=!Q},floor:0,lift:2.3,pace:2*cn/1.2,walk:2,keepTap:!0,pal:n({sunD:vi(-.38,.86,.34).normalize(),sunC:vi(3.4,2.75,2.05),up:vi(.115,.105,.12),dn:vi(.11,.08,.06),fogC:vi(.012,.008,.009),fogK:.02,expo:1.12,bloom:.07})},G=new Map,B=new Map,X=["foot.F.L","foot.F.R","foot.B.L","foot.B.R"],K=[[.13,.04,.5],[-.13,.04,.5],[.25,.035,0],[-.25,.035,0]],Z=vi(),xe={};U.midi=(Q,ue)=>{let re=Math.round(-U.flow/cn/7)*7,Ce=Q-re,ze=Math.floor(Ce/7);return 60+12*Math.max(-2,Math.min(2,ze))+Ju[ks(Q)]+(ue?1:0)};let se=(Q,ue,re,Ce,ze)=>{if((B.get(Q)||0)<=0){i.sound.key?.(ze?60+12*Math.floor((re%14+14)%14/7)+Ju[ks(re)]:U.midi(re,Ce),ue);let ge=re*cn+(Ce?cn/2:0)+U.flow;for(let Pe=0;Pe<2;Pe++)i.fire.spark(vi(Qi+.2+Math.random()*.8,Ce?.35:.08,ge),vi((Math.random()-.5)*.3,.9+Math.random()*.8,(Math.random()-.5)*.3),1.6+Math.random()*1.6,.007+Math.random()*.008,.9)}B.set(Q,.12)};U.update=(Q,ue)=>{r.uPool.value.set(0,0,ue.pos.z);let re=ue.w===4&&ue.ground;X.forEach((ge,Pe)=>{i.chin.skin(ge,Z.set(...K[Pe]));let Ue=xe[ge]||(xe[ge]={lo:9,hi:-9,id:null});Ue.lo=Math.min(Ue.lo+Q*.02,Z.y),Ue.hi=Math.max(Ue.hi-Q*.02,Z.y);let Ye=Z.y<Ue.lo+(Ue.hi-Ue.lo)*.3;re&&Ye&&ue.air<.12&&ue.kind==="walk"?(Ue.id||(Ue.id="w"+Math.round((Z.z-U.flow)/cn)),se(Ue.id,.34,+Ue.id.slice(1),!1,!0)):Ue.id=null}),U.hit&&(se(U.hit.id,.8,U.hit.k,U.hit.b),ue.rub||(U.hit=null));for(let[ge,Pe]of B){let Ue=Pe-Q;Ue<=0?B.delete(ge):B.set(ge,Ue)}for(let ge of new Set([...G.keys(),...B.keys()])){let Pe=G.get(ge)||0,Ue=B.has(ge)?1:0,Ye=Pe+(Ue-Pe)*(1-Math.exp(-Q*(Ue?34:15)));Ye<.004&&!Ue?G.delete(ge):G.set(ge,Ye)}let Ce=Math.floor((-52-U.flow)/cn),ze=0;for(let ge=0;ge<u;ge++){let Pe=Ce+ge;v.set([Pe*cn+U.flow,G.get("w"+Pe)||0,ks(Pe)+1],ge*3);let Ue=ks(Pe);Ue in Wo&&b.set([(Pe+.5+Wo[Ue])*cn+U.flow,G.get("b"+Pe)||0,Ue+1],ze++*3)}d.instanceCount=ze,A.needsUpdate=g.needsUpdate=!0,ue.rub&&ue.nx!==void 0&&ue.w===4&&U.tap(i.rayAt(ue.nx,ue.ny),ue)};let W=0;U.drop=(Q,ue)=>{let re=i.S.t;if(re<W||Q<Nr||Q>Bt)return;let Ce=Math.round((ue-U.flow)/cn),ze=ks(Ce);ze===3||ze===6||(W=re+.13+Math.random()*.16,se("w"+Ce,.2+Math.random()*.16,Ce,!1))},U.tap=Q=>{let ue=(.285-Q.o.y)/Q.d.y;if(ue>0){let re=Q.o.x+Q.d.x*ue,Ce=Q.o.z+Q.d.z*ue-U.flow;if(re>Qi&&re<Bt){let ze=Math.round(Ce/cn-.5);for(let ge of[ze,ze-1,ze+1]){let Pe=ks(ge);if(Pe in Wo&&Math.abs(Ce-(ge+.5+Wo[Pe])*cn)<cn*.29)return U.hit={id:"b"+ge,k:ge,b:!0},!0}}}if(ue=-Q.o.y/Q.d.y,ue>0){let re=Q.o.x+Q.d.x*ue,Ce=Q.o.z+Q.d.z*ue-U.flow;if(re>Nr-.1&&re<Bt&&Math.abs(Ce+U.flow)<30){let ze=Math.round(Ce/cn);return U.hit={id:"w"+ze,k:ze,b:!1},!0}}return!1};let Y={KeyA:0,KeyS:1,KeyD:2,KeyF:3,KeyG:4,KeyH:5,KeyJ:6,KeyK:7,KeyL:8},ce={KeyW:0,KeyE:1,KeyT:3,KeyY:4,KeyU:5};return U.key=(Q,ue)=>{if(Q.ctrlKey||Q.metaKey||Q.altKey)return!1;let re=Math.round(-U.flow/cn/7)*7;return Q.code in Y?(U.hit={id:"w"+(re+Y[Q.code]),k:re+Y[Q.code],b:!1},!0):Q.code in ce?(U.hit={id:"b"+(re+ce[Q.code]),k:re+ce[Q.code],b:!0},!0):!1},U}var Fr=(i=0,e=0,t=0)=>new z(i,e,t),fv=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Qu=(i,e,t)=>{let n=fv((t-i)/(e-i));return n*n*(3-2*n)},El=(i,e,t)=>i+(e-i)*t,Tl=i=>({sunD:Fr(0,1,0),sunC:Fr(1,1,1),up:Fr(.1,.1,.1),dn:Fr(.05,.05,.05),fogC:Fr(),fogK:1e-4,fogS:0,...i});function ed(i,e,t){let n=i.peaks,s=(r,a)=>r.map((c,o)=>El(c,a[o],t));e.sunD.set(n.sun.x,El(.02,.15,t),n.sun.z).normalize(),e.sunC.set(...s([.3,.085,.03],[6.2,2.95,1.25])),e.up.set(...s([.018,.03,.072],[.155,.195,.345])),e.dn.set(...s([.01,.012,.024],[.23,.15,.135])),e.fogC.set(...s([.03,.035,.06],[.45,.3,.24])),e.fogK=35e-5,e.expo=El(2.1,1.02,t),e.bloom=.06,n.own.uDay.value=t}async function td(i){let{peaks:e}=i;e.own.uOff.value.set(431/1024*2400+1.2,720/1024*2400+1.2);let n=qu(i);e.root.add(n.root);let s=n.y,r={root:e.root,pal:Tl(),flow:0,nest:s,vol:1,fall:m=>s*(1-Qu(.118,.175,m)),before(m){e.own.uPath.value=this.gone?-1e6:48,ed(i,this.pal,this.day||0),n.root.position.z=this.flow,n.root.updateMatrixWorld(!0),n.show(!this.gone&&this.flow<900)},update(m,d){this.day=Qu(.055,.205,d.sp)*.92,n.update(m,d)},low(m){return this===i.first?e.at(m.x,m.z,this.flow)+1.2:void 0}};i.first=r;let a={root:e.root,pal:Tl(),flow:1400,vol:1,lift:.6,heading:0,before(){e.own.uPath.value=-1e6,ed(i,this.pal,1),this.pal.up.multiplyScalar(1.7),this.pal.dn.multiplyScalar(1.9),n.show(!1)},update(){}};i.pal=Tl;let c=await Xu(i);i.tick(1);let o=ju(i),l=await Yu(i);i.tick(1);let u=Zu(i);return[r,c,o,l,u,a]}var Al={rain:[.12,6],wind:[6.24,6],purr:[12.36,4],breath:[16.48,3.2204],door:[19.8204,3.4255],drip0:[23.3659,2.1299],drip1:[25.6158,1.9559],drip2:[27.6916,2.1177],pop0:[29.9293,.1197],pop1:[30.169,.1192],pop2:[30.4082,.1174],pop3:[30.6456,.1253],pop4:[30.8909,.1254],pop5:[31.1363,.1218]},Rl={36:[.12,3.3294],42:[3.5694,3.318],48:[7.0074,3.2894],54:[10.4168,3.2614],60:[13.7982,3.2876],66:[17.2058,3.2516],72:[20.5773,3.2456],78:[23.943,3.2361],84:[27.2991,3.187]};var Ur=(i,e)=>i+Math.random()*(e-i),qo=(i,e=0,t=1)=>Math.min(t,Math.max(e,i));var es=["lantern","lantern","lantern","pop",null,"lantern"],pv=[.5,.62,.56,.55,0,.6],mv=[.03,.03,.03,9,0,.03],Xo=class{constructor(){this.on=!1,this.want=[],this.t=0,this.bufs={},this.src={},this.seen={}}get live(){return!!this.c&&this.on&&this.c.state==="running"}enable(e){this.on=e,e&&!this.c&&this.make(),this.c&&(e&&this.c.resume().then(()=>this.told?.()).catch(()=>{}),this.out.gain.cancelScheduledValues(0),this.out.gain.setTargetAtTime(e?.9:0,this.c.currentTime,e?.05:.08),this.told?.())}rest(e){this.c&&this.on&&(e?this.c.suspend().catch(()=>{}):this.c.resume().catch(()=>{}))}make(){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.c=new e({latencyHint:"interactive"}),n=(o,l)=>{let u=t.createGain();return u.gain.value=o,u.connect(l),u};t.onstatechange=()=>this.told?.();let s=t.createDynamicsCompressor();s.threshold.value=-9,s.ratio.value=8,s.attack.value=.004,s.release.value=.18,s.connect(t.destination),this.out=n(0,s),this.duck=n(1,this.out),this.music=t.createBiquadFilter(),this.music.type="lowpass",this.music.frequency.value=18e3,this.music.connect(this.duck),this.an=t.createAnalyser(),this.an.fftSize=2048,this.an.smoothingTimeConstant=.55,this.an.minDecibels=-84,this.an.maxDecibels=-22,this.music.connect(this.an),this.fd=new Uint8Array(1024),this.sfx=n(1,this.out);let r=Math.floor(t.sampleRate*2.6),a=t.createBuffer(2,r,t.sampleRate);for(let o=0;o<2;o++){let l=a.getChannelData(o),u=0;for(let m=0;m<r;m++){let d=m/t.sampleRate;u+=(Ur(-1,1)-u)*(.55*Math.exp(-d*1.6)+.06),l[m]=u*Math.exp(-d*2.3)*Math.min(1,d*90)}}this.rev=t.createConvolver(),this.rev.buffer=a,this.rev.connect(this.out),this.toRev=n(.55,this.rev);let c=(o,l)=>fetch(l).then(u=>{if(!u.ok)throw 0;return u.arrayBuffer()}).then(u=>t.decodeAudioData(u)).then(u=>{this.bufs[o]=u}).catch(()=>{});this.load=o=>{!o||this.seen[o]||(this.seen[o]=1,c(o,`a/${o}.mp3`))},c("fx","a/fx.mp3").then(()=>this.loops()),c("piano","a/piano.mp3"),this.load(es[this.w??0])}play(e,t=1,n=1,s=0,r=0,a=0){let c=this.bufs.fx;if(!this.live||!c)return null;let o=this.c,[l,u]=Al[e],m=o.createBufferSource(),d=o.createGain();m.buffer=c,m.playbackRate.value=n,d.gain.value=t,m.connect(d);let v=d;if(s&&o.createStereoPanner){let b=o.createStereoPanner();b.pan.value=qo(s,-1,1),d.connect(b),v=b}if(v.connect(this.sfx),r){let b=o.createGain();b.gain.value=r,v.connect(b),b.connect(this.toRev)}return m.start(o.currentTime+a,l,u),m}loops(){let e=this.c,t=this.bufs.fx;if(!t)return;let n=(s,r)=>{let[a,c]=Al[s],o=e.createBufferSource(),l=e.createGain(),u=e.createBiquadFilter();return o.buffer=t,o.loop=!0,o.loopStart=a+.03,o.loopEnd=a+c+.03,u.type="lowpass",u.frequency.value=r,l.gain.value=0,o.connect(u),u.connect(l),l.connect(this.sfx),o.start(0,a+.03),{g:l,l:u,s:o}};this.rain=n("rain",5e3),this.mur=n("purr",900),this.air=n("wind",700)}tune(e,t){let n=this.c,s=n.currentTime;[...new Set(es)].forEach(r=>{if(!r)return;let a=this.bufs[r],c=this.src[r],o=es[e]===r?pv[e]:0;if(o&&a&&!c){let l=n.createBufferSource(),u=n.createGain();l.buffer=a,l.loop=!0,l.loopStart=.03,l.loopEnd=a.duration-.05,u.gain.value=0,l.connect(u),u.connect(this.music),l.start(0,mv[e]),c=this.src[r]={n:l,g:u,v:0}}if(c&&(c.v!==o&&(c.v=o,c.off=o?0:s+3,c.g.gain.cancelScheduledValues(s),c.g.gain.setTargetAtTime(o,s,o?.28:.6)),!o&&s>c.off)){try{c.n.stop()}catch{}c.g.disconnect(),delete this.src[r],es.slice(Math.max(0,e-1),e+2).includes(r)||(delete this.bufs[r],this.seen[r]=0)}}),this.music.frequency.setTargetAtTime(t?700:18e3,s,.12)}update(e,t){if(this.t+=e,this.w=t.w,!this.c)return;let n=this.c.currentTime;if(this.live&&(this.load(es[t.w]),this.t%1<e&&this.load(es[t.w+(t.w===3?2:1)]),this.tune(t.w,t.gd!==null&&t.gd<26&&t.gd>2)),this.rain){this.rain.g.gain.setTargetAtTime(t.rain*.36,n,.2),this.rain.l.frequency.setTargetAtTime(t.w===0?2600:5200,n,.3),this.mur.g.gain.setTargetAtTime(Math.min(1,t.stroke)*.5,n,.15);let s=.05+t.air*(.05+.1*qo(Math.abs(t.vel)*6)+.06*t.rush);this.air.g.gain.setTargetAtTime(t.w===4?s*.3:s,n,.25),this.air.l.frequency.setTargetAtTime(420+500*qo(Math.abs(t.vel)*6)+400*t.rush,n,.2)}t.sp<.05&&t.w===0&&(this.br=(this.br??.5)-e,this.br<0&&(this.br=4.19,this.play("breath",.2,Ur(.94,1.04),0,.05)))}spectrum(e){if(!this.live||!this.src[es[2]])return this.lo=null,!1;this.an.getByteFrequencyData(this.fd);let t=e.length,n=0;for(let s=0;s<t;s++){let r=1.5*Math.pow(300,s/t),a=Math.max(r+1,1.5*Math.pow(300,(s+1)/t)),c=0;for(let l=Math.floor(r);l<a;l++)c=Math.max(c,this.fd[Math.min(1023,l)]);let o=c/255*(.82+.45*s/t);this.lo||(this.lo=new Float32Array(t).fill(-1)),this.lo[s]<0&&(this.lo[s]=o*.8),this.lo[s]+=(o-this.lo[s])*(o<this.lo[s]?.02:.006),e[s]=qo((o-this.lo[s]*.9)*2.1+o*o*.22)*(.6+.4*Math.min(1,s/14)),n+=e[s]}return n>.4}door(){this.play("door",.42,Ur(.97,1.03),0,.25)}drip(e){this.play("drip"+(Math.random()*3|0),e?.42:.24,[.75,1,1.5][Math.random()*3|0],Ur(-.4,.4),.3)}wake(){[4,6].forEach((e,t)=>setTimeout(()=>this.word(e),180+t*260))}purr(){this.pet=1}pop(e,t,n){let s=performance.now();if(n&&s-(this.lp||0)<45)return;this.lp=s;let r=Math.hypot(e,t);this.play("pop"+(Math.random()*6|0),(n?.2:.62)/(1+r*.03),Ur(.82,1.28),e*.07,.04)}word(e){if(!this.live)return;let t=this.c,n=t.currentTime,s=523.25*2**([0,2,5,7,9,12,14,17][e%8]/12);[[1,.075,1.5],[2.01,.028,.9],[3.9,.012,.35]].forEach(([r,a,c])=>{let o=t.createOscillator(),l=t.createGain();o.frequency.value=s*r,l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(a,n+.006),l.gain.exponentialRampToValueAtTime(1e-4,n+c),o.connect(l),l.connect(this.sfx),l.connect(this.toRev),o.start(n),o.stop(n+c+.05)})}key(e,t=.6){let n=this.bufs.piano;if(!this.live||!n)return;let s=Object.keys(Rl).reduce((b,A)=>Math.abs(A-e)<Math.abs(b-e)?A:b),[r,a]=Rl[s],c=this.c,o=c.createBufferSource(),l=c.createGain(),u=c.createBiquadFilter(),m=c.currentTime,d=2**((e-s)/12);o.buffer=n,o.playbackRate.value=d,u.type="lowpass",u.frequency.value=1800+7e3*t,l.gain.setValueAtTime(t*.8,m),l.gain.setTargetAtTime(0,m+1.5,.45),o.connect(u),u.connect(l),l.connect(this.sfx);let v=c.createGain();v.gain.value=.42,l.connect(v),v.connect(this.toRev),o.start(m,r,a)}};var Fi=i=>document.querySelector(i),Pl=document.documentElement,Cl=new URLSearchParams(location.search),xt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Et=(i,e,t)=>{let n=xt((t-i)/(e-i));return n*n*(3-2*n)},On=(i,e,t)=>i+(e-i)*t,Nt=(i=0,e=0,t=0)=>new z(i,e,t),Ko=matchMedia("(pointer: coarse)").matches,nd=matchMedia("(prefers-reduced-motion: reduce)").matches,id=0,xi=(i=1)=>{id+=i;let e=Fi("#load i");e&&(e.style.transform=`scaleX(${Math.min(1,id/22)})`)},ad=()=>{Pl.classList.add("flat","ready")},jo=[.262,.392,.532,.668],Ui=[[0,24,7,8.6,0,.1,34,0,0],[.045,30,5,6.4,0,0,34,0,0],[.068,62,7,10,0,.6,38,0,0],[.092,128,3,9.5,0,.8,40,0,.28],[.112,142,2,12,0,1.6,44,0,.1],[.135,74,-4,15,0,.6,46,0,0],[.165,34,7,14,0,0,46,0,.3],[.195,-52,9,11.5,0,0,44,0,-.3],[.222,-8,7,13,0,.5,46,0,0],[.25,0,5,11,0,.6,50,0,0],[.272,0,5,9.5,0,.4,54,0,0],[.3,30,4,9.6,0,.5,44,0,.36],[.33,66,2,8.6,0,.3,42,0,.34],[.356,-22,18,11.5,0,-.5,48,0,0],[.38,0,6,11,0,.6,50,0,0],[.402,0,5,9.5,0,.4,54,0,0],[.43,-28,7,14,0,1.6,50,0,-.34],[.465,-64,3,12,0,1.4,46,0,-.32],[.495,18,24,17,0,-.5,50,0,0],[.52,0,6,11,0,.6,50,0,0],[.542,0,5,9.5,0,.4,54,0,0],[.57,32,15,14,0,-.4,44,0,.34],[.605,74,7,12,0,0,40,0,.32],[.632,-14,26,16,0,-.5,48,0,0],[.656,0,7,11,0,.6,50,0,0],[.68,-10,8,10.5,0,.4,52,0,0],[.708,-58,9,8.6,0,.1,40,0,-.32],[.745,-106,7,8.2,0,.1,38,0,-.32],[.775,-152,6,8.8,0,.7,40,0,0],[.803,-174,3,7.4,0,1,44,0,0],[.815,-176,3,6.6,0,1,44,0,0],[.835,18,8,17,0,0,46,0,0],[.87,-36,5,14,0,0,44,0,0],[.905,6,6,13,0,.5,46,0,0],[.945,0,3.5,14.5,0,-1,40,0,0],[1,0,3,14.5,0,-1.1,40,0,0]],sd=Ui.map((i,e)=>{let t=Ui[Math.max(0,e-1)],n=Ui[Math.min(Ui.length-1,e+1)];return i.map((s,r)=>r?(n[r]-t[r])/(n[0]-t[0]):0)});function gv(i){let e=0;for(;e<Ui.length-2&&Ui[e+1][0]<=i;)e++;let t=Ui[e],n=Ui[e+1],s=n[0]-t[0],r=xt((i-t[0])/s),a=r*r,c=a*r;return t.map((o,l)=>(2*c-3*a+1)*o+(c-2*a+r)*s*sd[e][l]*.8+(3*a-2*c)*n[l]+(c-a)*s*sd[e+1][l]*.8)}var rd=(i,e)=>{let t=i-e;if(t<-.056||t>.022)return null;let n=[[-.056,330],[-.04,78],[-.026,50],[-.014,38],[-.004,9],[0,0],[.008,-13],[.022,-46]],s=0;for(;s<n.length-2&&n[s+1][0]<=t;)s++;let r=n[s],a=n[s+1],c=(t-r[0])/(a[0]-r[0]);return On(r[1],a[1],s===0?1-(1-c)**3:c)};async function vv(){let i=Fi("#c"),e=new Fo({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,depth:!1}),t=e.getContext();if(!t.getExtension("EXT_color_buffer_float")&&!t.getExtension("EXT_color_buffer_half_float"))throw 0;e.autoClear=!1,e.outputColorSpace=Vi,ot.enabled=!1,t.getExtension("OES_texture_float_linear");let n=t.getExtension("WEBGL_debug_renderer_info"),s=n?String(t.getParameter(n.UNMASKED_RENDERER_WEBGL)):"";if(/swiftshader|llvmpipe|basic render/i.test(s)&&!Cl.has("soft"))throw 0;let r=Cl.has("tier")?+Cl.get("tier"):Ko?0:/intel|uhd|iris|radeon\(tm\) graphics|vega/i.test(s)?1:2,a=[{px:1e6,msaa:2,fur:20,lodF:1,puff:22,drops:160,sparks:300,steps:44,vol:.4,sh:512,lod:1},{px:15e5,msaa:4,fur:28,lodF:1,puff:28,drops:260,sparks:500,steps:56,vol:.4,sh:1024,lod:1},{px:38e5,msaa:4,fur:46,lodF:0,puff:44,drops:420,sparks:900,steps:84,vol:.5,sh:2048,lod:0}][r],c="a/",o=(I,ie={})=>new Promise((oe,fe)=>{let ve=new Image;ve.onload=()=>{if(ie.raw)return xi(),oe(ve);let me=new Zt(ve);me.flipY=!1,me.premultiplyAlpha=!1,me.generateMipmaps=ie.mip!==!1,me.minFilter=me.generateMipmaps?Yt:ft,me.magFilter=ft,me.wrapS=me.wrapT=ie.wrap?Lt:Cn,me.anisotropy=8,me.needsUpdate=!0,xi(),oe(me)},ve.onerror=fe,ve.src=I}),l=I=>fetch(c+I).then(ie=>{if(!ie.ok)throw 0;return ie.arrayBuffer()}).then(ie=>(xi(3),ie)),[u,m,d,v,b,A,g,p]=await Promise.all([l("chin.bin"),o(c+"peaks_h.webp",{raw:1}),o(c+"peaks_n.webp",{mip:!1}),o("../a/n.webp",{raw:1}),...["tp","mp","ft","pl"].map(I=>o(c+I+".webp")),document.fonts?.ready]),_=(()=>{let I=document.createElement("canvas");I.width=v.width,I.height=v.height;let ie=I.getContext("2d",{willReadFrequently:!0});ie.drawImage(v,0,0);let oe=ie.getImageData(0,0,I.width,I.height).data,fe=new Uint8Array(64**3*2);for(let me=0;me<64;me++)for(let de=0;de<64;de++)for(let Je=0;Je<64;Je++){let mt=(me*64+de)*64+Je;for(let Xe=0;Xe<2;Xe++)fe[mt*2+Xe]=oe[((Xe*512+(me>>3)*64+de)*I.width+(me&7)*64+Je)*4]}let ve=new Wi(fe,64,64,64);return ve.format=xn,ve.type=Ot,ve.minFilter=Yt,ve.generateMipmaps=!0,ve.magFilter=ft,ve.wrapS=ve.wrapT=ve.wrapR=Lt,ve.unpackAlignment=1,ve.needsUpdate=!0,ve})(),y=I=>({value:I}),x={uT:y(0),uFlow:y(0),uFire:y(0),uHeat:y(0),uCam:y(Nt()),uSunD:y(Nt(0,1,0)),uSunC:y(Nt()),uUp:y(Nt()),uDn:y(Nt()),uFogC:y(Nt()),uFogK:y(new ut),uFireP:y(Nt()),uFireD:y(Nt(0,0,-1)),uGate:y(Nt(0,0,-1e5)),uRes:y(new Ge),uSide:y(0),uMirror:y(-999),uMirX:y(-999),uShadow:y(0),uShM:y(new dt),uShT:y(null),uShOn:y(1),uNoise:y(_),uIVP:y(new dt),uVP:y(new dt),uDrag:y(Nt()),uTouch:y(new ut(0,0,0,-1)),uMus:y(null)},E=await Eu(u),M=new zo(E);M.play("Idle"),xi();let f=Su(e,d,4,1024),S=await Vu(m),C=Au(E,M,x,e,{lod:a.lodF,layers:a.fur,few:r?10:7});xi();let R={uMain:y(null),uVol:y(null),uDepL:y(null),uDep:y(null),uNF:y(new Ge(.25,6e3)),uVolS:y(new Ge),uHasV:y(0),uCl:y(null),uHasC:y(0)},P=Cu(x,_,R.uDep,a.puff,a.drops),N=new pn;N.matrixAutoUpdate=!1;let D=Wu(x,S,f,r);N.add(D.root,C,P.root);let k=new Ho(x,a.sparks);N.add(k.so);let U=new un(45,1,.25,6e3),G=new Xo,B={U:x,tier:r,touch:Ko,renderer:e,scene:N,cam:U,pic:o,base:c,tick:xi,noise:_,H:S,hn:f,sound:G,fire:k,chin:M,puff:P,V:Nt,peaks:D,fsq:D.root.children[0].geometry},X=await td(B);X.forEach(I=>{I.root&&!I.root.parent&&N.add(I.root)});let K=[[b,11.2,25.1,[.35,.55,1.6]],[A,11.2,24.9,[.25,1.1,.75]],[g,11.4,24.8,[.3,1.2,1.25]],[p,30,13.6,[1.6,.85,.22]]].map(([I,ie,oe,fe])=>{let ve=Lu(x,{w:ie,h:oe,app:I,tint:fe});return N.add(ve.root),ve}),Z=Jt,xe={minFilter:ft,magFilter:ft,type:Z,depthBuffer:!1,generateMipmaps:!1},se=(I,ie,oe={})=>new Dt(Math.max(2,I|0),Math.max(2,ie|0),{...xe,...oe}),W=null,Y=0,ce=0,Q=1,ue=new Dt(a.sh,a.sh,{minFilter:vt,magFilter:vt,depthTexture:new Dn(a.sh,a.sh,En)});x.uShT.value=ue.depthTexture;let re=new Ts(-7,7,7,-7,.1,40),Ce=B.fsq,ze=new pn,ge=new je(Ce);ge.frustumCulled=!1,ze.add(ge);let Pe=new mn,Ue=(I,ie)=>{ge.material=I,e.setRenderTarget(ie),e.render(ze,Pe)},Ye=Du(R),kt=Nu(R),Tt={uSrc:y(null)},ln=Fu(Tt),bt={uSrc:y(null),uPx:y(new Ge),uFirst:y(0)},vn=Uu(bt),Ft={uSrc:y(null),uPx:y(new Ge),uAmt:y(1)},en=Ou(Ft),At={...x,uSrc:y(null),uBloom:y(null),uFadeIn:y(0),uAsp:y(1),uExpo:y(1),uBloomK:y(.09),uRush:y(0),uRushC:y(new Ge(.5,.5)),uLow:y(0),uWipe:y(0),uFx:y(r?1:0),uCap:y(new Ge),uGrade:y(Nt(1,1,1))},hn=Bu(At),O=new nt({glslVersion:st,vertexShader:Ht,fragmentShader:Gu(a.steps),uniforms:{...D.own,uDep:R.uDep,uSea:y(1)},depthTest:!1,depthWrite:!1});function tn(I){let ie=innerWidth,oe=innerHeight,fe=Math.min(devicePixelRatio||1,2),ve=fe*Math.min(1,Math.sqrt(a.px/(ie*oe*fe*fe)))*Q,me=Math.round(ie*ve),de=Math.round(oe*ve);if(W&&W.w===me&&W.h===de&&!I)return;Y=ie,ce=oe,W&&W.all.forEach(at=>{at.depthTexture?.dispose(),at.dispose()}),e.setPixelRatio(1),e.setSize(me,de,!1);let Je=at=>se(me,de,{samples:at,depthBuffer:!0,depthTexture:new Dn(me,de,Qt)});W={w:me,h:de,main:Je(a.msaa),next:Je(r>1?2:0),lin:se(me,de,{format:mi,type:t.getExtension("EXT_color_buffer_float")?Qt:Jt,minFilter:vt,magFilter:vt}),vol:se(me*a.vol,de*a.vol),cl:se(me*a.vol,de*a.vol),hdr:se(me,de),hdrN:se(me,de),mir:se(me*.5,de*.5,{depthBuffer:!0}),bl:[]};let mt=me,Xe=de;for(let at=0;at<6;at++)mt>>=1,Xe>>=1,W.bl.push([se(mt,Xe),se(mt,Xe)]);W.all=[W.main,W.next,W.lin,W.vol,W.cl,W.hdr,W.hdrN,W.mir,...W.bl.flat()],U.aspect=ie/oe,At.uAsp.value=ie/oe,X.forEach(at=>at.size?.(W))}let Mt=I=>{let ie=I.pal;x.uSunD.value.copy(ie.sunD),x.uSunC.value.copy(ie.sunC),x.uUp.value.copy(ie.up),x.uDn.value.copy(ie.dn),x.uFogC.value.copy(ie.fogC),x.uFogK.value.set(ie.fogK,ie.fogS||0,0,0),x.uFlow.value=I.flow},St=I=>{X.forEach(ie=>{ie.root.visible=ie.root===I.root})},be=new lt(0);function Pt(I,ie,oe,fe,ve){I.before?.(h),Mt(I),St(I);let me=fe===0||h.cross;if(C.visible=P.root.visible=me,x.uSide.value=fe,x.uRes.value.set(W.w,W.h),I.mirrors){let Je=I.mirrorX!==void 0?x.uMirX:x.uMirror;Je.value=I.mirrorX??I.mirror,I.solo?.(!0),C.thin(!0),P.twin.visible=!0;let mt=[0,K.map(Xe=>Xe.root.visible)];K.forEach(Xe=>{Xe.root.visible=!1}),x.uRes.value.set(W.mir.width,W.mir.height),e.setRenderTarget(W.mir),e.setClearColor(be,0),e.clear(),e.render(N,U),Je.value=-999,x.uRes.value.set(W.w,W.h),I.solo?.(!1),C.thin(!1),P.twin.visible=!1,K.forEach((Xe,at)=>{Xe.root.visible=mt[1][at]}),I.mirrors.value=W.mir.texture}ve?(ie.scissorTest=!0,ie.scissor.set(...ve),ie.viewport.set(0,0,W.w,W.h)):ie.scissorTest=!1,e.setRenderTarget(ie),e.setClearColor(be,1),e.clear(),e.render(N,U),ie.scissorTest=!1,R.uMain.value=ie.texture,R.uDep.value=ie.depthTexture,R.uHasV.value=I.vol?1:0;let de=me&&h.puff>.01?qe():null;if(R.uHasC.value=de?1:0,(I.vol||de)&&(Ue(Ye,W.lin),R.uDepL.value=W.lin.texture,R.uVolS.value.set(W.vol.width,W.vol.height)),I.vol){if(x.uRes.value.set(W.vol.width,W.vol.height),O.uniforms.uSea.value=I.vol,ve){let Je=W.vol.width/W.w;W.vol.scissorTest=!0,W.vol.scissor.set(ve[0]*Je,ve[1]*Je,ve[2]*Je+2,ve[3]*Je+2)}Ue(O,W.vol),W.vol.scissorTest=!1,x.uRes.value.set(W.w,W.h),R.uVol.value=W.vol.texture}de&&(e.setRenderTarget(W.cl),e.setClearColor(be,1),e.clear(),W.cl.scissorTest=!0,W.cl.scissor.set(...de),Ue(P.mat,W.cl),W.cl.scissorTest=!1,R.uCl.value=W.cl.texture),Ue(kt,oe),C.visible=P.root.visible=!0}let Be=Nt(),qe=()=>{let I=P.pos,ie=3.5*I.w;Be.set(I.x,I.y,I.z).applyMatrix4(U.matrixWorldInverse);let oe=-Be.z,fe=W.cl.width,ve=W.cl.height;if(oe<-ie)return null;if(oe<ie*1.05)return[0,0,fe,ve];let me=ie/Math.sqrt(oe*oe-ie*ie)*1.08,de=U.projectionMatrix.elements,Je=de[0]*Be.x/oe-de[8],mt=de[5]*Be.y/oe-de[9],Xe=de[0]*me,at=de[5]*me*.72,Vt=xt((Je-Xe)*.5+.5),Wt=xt((Je+Xe)*.5+.5),Mi=xt((mt-at)*.5+.5),ri=xt((mt+at)*.5+.5);return Wt<=Vt||ri<=Mi?null:[Vt*fe|0,Mi*ve|0,Math.ceil((Wt-Vt)*fe)+1,Math.ceil((ri-Mi)*ve)+1]},h={p:0,sp:0,t:0,px:0,py:0,mx:0,my:0,tx:0,ty:0,hold:0,rain:0,glow:0,vel:0,bank:0,pos:Nt(),yaw:0,pitch:0,air:0,w:0,cross:!1,kind:"",gd:null,gi:-1,wipe:0,rush:0,turn:-1.8,cp:Nt(),puff:1,stroke:0,wind:Nt(),scale:2.5};B.S=h;let w=I=>{if(I>.812)return 5;for(let ie=jo.length-1;ie>=0;ie--)if(I>jo[ie]-.03){let oe=rd(I,jo[ie]);return oe===null||oe<-h.camz?ie+1:ie}return 0},H=I=>Math.atan2(Math.sin(I),Math.cos(I));h.camz=10;let J=Nt(),ne=Nt(),_e=Nt(),Se=new dt,ee=new In,te=new fn,ye=new dt().makeRotationY(Math.PI),Ie=Nt(1,1,1),L=.058,$=.114,le=1,pe=.5,Ee=1.2,he="",ke=0,ae=0;function Ze(I){let ie=h.sp,oe=h.w,fe;if(ke+=I,ie<L?fe="sleep":ie<$?fe="wake":oe===4?fe=ie>.783?"gaze":h.gd!==null&&h.gd>-h.camz-1?"ride":"walk":fe="ride",oe===5&&ie>.915&&(fe="hover"),fe!==he){let ve=he;he=h.kind=fe,ke=0,ae=0,fe==="sleep"&&M.play("Idle",.8,{rate:.4}),fe==="wake"&&(M.play("Idle",.6,{rate:1}),ve&&G.wake?.()),fe==="walk"&&M.play("Walk",.6,{rate:X[4].walk}),(fe==="ride"||fe==="gaze"||fe==="hover")&&M.play("Idle",.6,{rate:1})}if(fe!=="sleep"&&fe!=="walk"){ae+=I;let ve=h.gd!==null&&Math.abs(h.gd)<46,me=fe==="wake"?ae<1.1?"Idle":ae<5.2?"SitUp":ae%12<7?"Idle":"Groom":fe==="gaze"?ae<.8?"Idle":"SitUp":ve?"SitUp":ae%21<6?"Idle":ae%21<10?"SitUp":ae%21<13?"Idle":ae%21<17?"Groom":"Nibble";me!==M.now.name&&M.now.w>.98&&M.play(h.stroke>.2?"Idle":me,.55,{rate:1})}h.ground=fe==="sleep"||fe==="wake"||fe==="walk"||fe==="gaze",h.air+=((h.ground?0:1)-h.air)*(1-Math.exp(-I*1.7))}function Fe(I){h.t+=I,x.uT.value=h.t%3600;let ie=h.sp;h.sp+=(h.p-h.sp)*(1-Math.exp(-I*4.5)),Math.abs(h.p-h.sp)<1e-5&&(h.sp=h.p),h.vel+=((h.sp-ie)/Math.max(I,.001)-h.vel)*(1-Math.exp(-I*6));let oe=h.sp;h.gd=null,h.gi=-1,jo.forEach((Ut,nn)=>{let Fl=rd(oe,Ut);Fl!==null&&(h.gd=Fl,h.gi=nn)}),h.w=w(oe);let fe=X[h.w];Ze(I),h.mx+=(h.tx-h.mx)*(1-Math.exp(-I*2.6)),h.my+=(h.ty-h.my)*(1-Math.exp(-I*2.6)),h.hold+=((h.down?1:0)-h.hold)*(1-Math.exp(-I*5)),h.rain+=((h.hold>.35&&oe>L?1:0)-h.rain)*(1-Math.exp(-I*3.5)),h.glow+=((h.down?1:0)-h.glow)*(1-Math.exp(-I*2.2)),h.stroke=Math.max(0,h.petting?Math.min(1.3,h.stroke+I*5):h.stroke-I*.9);let ve=innerWidth>innerHeight,me=h.gd!==null?Et(60,14,Math.abs(h.gd)):0,de=h.air,Je=ve?1:1-Et(.89,.93,oe),mt=h.mx*(ve?3.6:1.9)*de*(1-me)*Je,Xe=h.my*1.6*de*(1-me),at=Math.sin(h.t*.31)*.8*de*(1-me)*Je,Vt=Math.sin(h.t*.62+1)*.42*de,Wt=gv(oe);ve||(h.small=1-.22*Et(.89,.93,oe),Wt[5]-=2.9*Et(.9,.945,oe),Wt[2]+=7*(1-Et(.1,.13,oe)));let Mi=h.pos.x,ri=h.pos.y,Vs=_e.set(mt+at,Wt[7]+Xe+Vt+(h.w===4?fe.floor*(1-de):0)+(fe.lift||0)*de,0);h.w===0&&h.ground?Vs.set(0,fe.nest,0):h.w===0&&(Vs.y+=fe.fall(oe)),h.jump!==h.w&&(h.pos.y=Vs.y,h.jump=h.w),h.pos.x+=(Vs.x-h.pos.x)*(1-Math.exp(-I*2)),h.pos.y+=(Vs.y-h.pos.y)*(1-Math.exp(-I*(h.ground?12:2)));let zr=(h.pos.x-Mi)/Math.max(I,.001),Il=(h.pos.y-ri)/Math.max(I,.001);h.bank+=(xt(-zr*.05,-.28,.28)*de-h.bank)*(1-Math.exp(-I*3)),h.yaw+=(xt(-zr*.05,-.4,.4)-h.yaw)*(1-Math.exp(-I*3)),h.pitch+=(xt(Il*.03,-.2,.2)*de-h.pitch)*(1-Math.exp(-I*3));let qn=Wt[1]*Math.PI/180,rs=H(qn+Math.PI),Zo=h.side??1,Qo=he==="sleep"?.55:.62;Math.abs(H(rs+Zo*Qo))>Math.abs(H(rs-Zo*Qo))+.5&&(h.side=-Zo);let as=H(rs+(h.side??1)*Qo);he==="walk"?as=0:he==="gaze"||he==="hover"?as=H(rs+(he==="hover"?.42*Math.sin(h.t*.12):.12)):he==="ride"&&(as=xt(as,-2.3,2.3)*(1-Et(70,34,h.gd===null?999:Math.abs(h.gd))*.9)),h.snap&&(h.turn=as),h.turn=H(h.turn+H(as-h.turn)*(1-Math.exp(-I*(he==="sleep"?.4:1.5)))),te.setFromEuler(ee.set(h.pitch,h.yaw*de,h.bank,"YXZ")),M.world.compose(h.pos,te,Ie.setScalar(h.scale*(h.small||1))).multiply(Se.makeRotationY(h.turn)).multiply(ye),Ie.set(1,1,1),h.sit=(h.sit||0)+((M.now.name==="SitUp"||M.now.name==="Groom"?1:0)-(h.sit||0))*(1-Math.exp(-I*4));let Ll=(le*(h.small||1)+.05*Math.sin(h.t*1.24+.6))*de;M.world.elements[13]-=Ll,M.sleep+=((he==="sleep"?1:0)-M.sleep)*(h.snap?1:1-Math.exp(-I*(he==="sleep"?1.2:1.7))),M.shut=Math.min(1,h.stroke*1.3);let od=Math.sin(h.t*.23)*Math.sin(h.t*.61+2),cd=xt(H(rs-h.turn),-1.15,1.15)*(he==="walk"?.35:.62+.3*od),ld=cd+h.mx*-.35*Math.cos(H(rs-h.turn)),hd=-h.my*.35-.12+(he==="gaze"?-.05:0)-.2*Math.min(1,h.stroke);M.look.x+=(xt(ld,-1.2,1.2)-M.look.x)*(1-Math.exp(-I*2.8)),M.look.y+=(xt(hd,-.7,.5)-M.look.y)*(1-Math.exp(-I*2.8)),M.look.z+=((Math.sin(h.t*.37)>.55?.22:0)+.12*Math.min(1,h.stroke)-M.look.z)*(1-Math.exp(-I*2)),M.ears+=(xt(Math.abs(h.vel)*5+h.rush*.8+Math.min(1,h.stroke)*.8)-M.ears)*(1-Math.exp(-I*4)),M.tail=h.yaw*.8,M.update(I);let Ws=he==="hover"?6:h.w===4?he==="walk"?fe.pace:h.ground?0:7:h.ground?0:(15+(h.w===0&&he==="ride"?30*Et(9,3,ke):0))*Et(.3,2.6,he==="ride"&&h.w===0?ke:9),Hr=h.gd!==null&&h.gd>-12?On(1,.45,me):1;X.forEach((Ut,nn)=>{(nn===h.w||nn===h.w+1)&&(Ut.flow=((Ut.flow||0)+Ws*Hr*I*(Ut.rate||1)+Math.max(0,oe-ie)*(nn===h.w&&!(h.w===0&&h.ground)&&h.w!==4?1300:0))%(nn?4800:1e9)),nn||(Ut.flow>4800&&(Ut.flow-=2400,Ut.gone=!0),oe<$&&(Ut.gone=!1))}),h.wind.set(0,0,Ws*.22),(oe<L+.03||h.w===0&&h.ground)&&(X[0].flow=0);let ec=Et(.004,.056,oe),Gr=Et(.094,$,oe),Dl=h.pos.y-Ll;if(he==="sleep"||he==="wake"){{let Ut=On(44,5.6,ec),nn=On(-7,2.9,ec);J.set(-Math.sin(qn)*Ut+Math.cos(qn)*nn,On(8.5,2.9,ec)+Math.sin(h.t*.7)*.25,-Math.cos(qn)*Ut-Math.sin(qn)*nn)}J.x=On(J.x,0,Gr),J.y=On(J.y,-pe-.3,Math.sqrt(Gr))-1.6*Math.sin(Math.PI*Gr),J.z=On(J.z,0,Gr),J.y+=Dl}else if(he==="walk"||he==="gaze"){let Ut=Et(.783,.806,oe);J.set(-Math.sin(qn)*3.6+Math.cos(qn)*2.6,4+Math.sin(h.t*.7)*.2,-Math.cos(qn)*3.6-Math.sin(qn)*2.6),he==="gaze"&&J.lerp(ne.copy(U.position).sub(h.pos).multiplyScalar(.62),Ut),J.add(h.pos)}else J.set(h.pos.x,Dl-(pe-.16*h.sit)*(h.small||1),h.pos.z);let ud=h.snap?1:1-Math.exp(-I*(he==="ride"||he==="hover"?4+60*de*de:2.2));h.cp.lerp(J,ud),h.w!==h.cw&&(Math.abs(h.cp.y-J.y)>8&&h.cp.copy(J),h.cw=h.w),P.pos.set(h.cp.x,h.cp.y,h.cp.z,Ee*(h.small||1)),P.own.uTrail.value.set(xt(zr*.05,-.5,.5),xt(Il*.05,-.4,.4),Ws*Hr*.02+xt(Math.abs(h.vel)*6)*.5),P.own.uHeart.value=.55+.1*Math.sin(h.t*1.3)+1.5*h.glow,x.uFire.value=.1+.015*Math.sin(h.t*1.3)+.22*h.glow,x.uFireP.value.set(h.cp.x,h.cp.y-.4,h.cp.z),x.uFireD.value.set(0,0,0),x.uDrag.value.copy(h.pos),x.uHeat.value=0;{let Ut=h.w===0&&oe<$+.03?1-Et(.09,$+.03,oe):0;C.own.uFill.value.set(.08+.3*Ut,.08+.2*Ut,.09+.18*Ut)}C.own.uWind.value.set(xt(-zr*.05,-.4,.4),.05,xt(Ws*Hr*.018+Math.abs(h.vel)*5,0,.75)*de);let dd=h.w?fe.floor??-30:-1e4;for(let[Ut,nn]of P.step(I,h.rain,dd,Ws*Hr*(fe.rate||1)*.55))fe.drop?.(Ut,nn);Math.random()<I*(2.2+9*h.glow)&&(J.set(h.cp.x+(Math.random()-.5)*4.2,h.cp.y+(Math.random()-.7)*1.6,h.cp.z+(Math.random()-.5)*3.2),k.spark(J,Nt((Math.random()-.5)*.5,.3+Math.random()*.5,.4),2.5+Math.random()*3.5,.012+Math.random()*.014,.8)),k.update(I,h.wind,h.t);let fd=(ve?1:On(1.32,1.2,Et(.9,1,oe)))*On(.94,oe>.9?On(.9,1,Et(.9,.945,oe)):.9,Et($,.15,oe)),Nl=qn-h.mx*.1,tc=Wt[2]*Math.PI/180+h.my*.05,nc=Math.max(Wt[3]*fd,ve||h.ground?0:10.5);J.set(h.pos.x*.72+Wt[4],h.pos.y+Wt[5]*.6+(h.ground?On(.62,1.3,Et(.04,.09,oe)):0)-(h.w===5?0:.35*de),h.pos.z),(h.cy===void 0||h.snap)&&(h.cy=J.y,h.cx=J.x),h.cy+=(J.y-h.cy)*(1-Math.exp(-I*5)),h.cx+=(J.x-h.cx)*(1-Math.exp(-I*4)),h.cy=xt(h.cy,J.y-1.3,J.y+1.3),h.cx=xt(h.cx,J.x-1.6,J.x+1.6),J.y=h.cy,J.x=h.cx,ne.set(J.x+Math.sin(Nl)*Math.cos(tc)*nc,J.y+Math.sin(tc)*nc,J.z+Math.cos(Nl)*Math.cos(tc)*nc);let ic=fe.low?.(ne);ic!==void 0&&ne.y<ic&&(ne.y=ic),U.position.copy(ne),U.up.set(Math.sin(h.bank*.12),1,0),U.lookAt(J),U.fov=Wt[6]*(ve?1:1.18)+h.rush*5,U.updateProjectionMatrix();let pd=Wt[8]*(ve?xt((Y/ce-1)/.6):0),md=ve?0:.16;U.projectionMatrix.elements[8]=-pd,U.projectionMatrix.elements[9]=-md,U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.updateMatrixWorld(),h.camz=ne.z,x.uCam.value.copy(U.position),x.uVP.value.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),x.uIVP.value.copy(x.uVP.value).invert();let gd=h.gd!==null?Et(30,6,h.gd)*Et(-24,-8,h.gd):0;h.rush+=(gd*xt(.1+Math.abs(h.vel)*3,0,.4)-h.rush)*(1-Math.exp(-I*5)),h.gi!==h.said&&h.gd!==null&&h.gd<9&&h.gd>-4&&(h.said=h.gi,G.door?.()),h.wipe=Et(.793,.811,oe)*(1-Et(.813,.834,oe)),X.forEach((Ut,nn)=>{(nn===h.w||nn===h.w+1||nn===5&&oe>.78)&&Ut.update?.(I,h)}),h.cross=h.gd!==null&&h.gd<9&&h.gd>-9,G.update?.(I,h)}let Te=I=>{J.set(h.pos.x,h.pos.y-le*h.air+1.35,h.pos.z).sub(I.o);let ie=J.dot(I.d);return ie<0||he==="sleep"&&h.sp<.02||J.addScaledVector(I.d,-ie).length()>1.55?!1:(G.purr?.(),!0)};function Qe(){let I=X[h.w].pal.sunD;J.copy(h.pos),J.y+=.4,re.position.copy(J).addScaledVector(I,20),re.up.set(0,1,.01),re.lookAt(J),re.updateMatrixWorld(),x.uShM.value.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse);let ie=N.children.map(oe=>oe.visible);N.children.forEach(oe=>{oe.visible=oe===C}),x.uShadow.value=1,x.uSide.value=0,C.thin(!0),e.setRenderTarget(ue),e.clear(),e.render(N,re),x.uShadow.value=0,C.thin(!1),N.children.forEach((oe,fe)=>{oe.visible=ie[fe]})}let ht=Nt();function _n(I){let ie=1,oe=1,fe=-1,ve=-1,me=!1;for(let[de,Je]of[[-1,-1],[1,-1],[1,1],[-1,1]])ht.set(de*I.w/2,Je*I.h/2,0).applyMatrix4(I.root.matrixWorld),ht.z>h.camz-.4&&(me=!0),ht.applyMatrix4(x.uVP.value),ie=Math.min(ie,ht.x),oe=Math.min(oe,ht.y),fe=Math.max(fe,ht.x),ve=Math.max(ve,ht.y);return me?[0,0,W.w,W.h]:(ie=xt((ie*.5+.5)*W.w-2,0,W.w)|0,oe=xt((oe*.5+.5)*W.h-2,0,W.h)|0,[ie,oe,Math.ceil(xt((fe*.5+.5)*W.w+2,0,W.w))-ie,Math.ceil(xt((ve*.5+.5)*W.h+2,0,W.h))-oe])}function zs(){K.forEach((ve,me)=>{if(ve.root.visible=!1,me===h.gi&&h.gd>-h.camz-2){ve.root.visible=!0;let de=Et(20,120,h.gd);ve.root.position.set(0,(X[h.w].lift||0)*1+(me===3?1.5:.6)+de*3,-h.gd),ve.root.rotation.set(Math.sin(h.t*.4)*.02*de,Math.sin(h.t*.31+me)*.05*de+de*(me%2?-.5:.5),Math.sin(h.t*.27)*.015*de),ve.root.updateMatrixWorld(),ve.su.uOpen.value=Et(40,10,h.gd),ve.root.scale.setScalar(1)}}),ii(),x.uGate.value.set(0,0,h.gd===null?-1e5:-h.gd),Qe();let I=K[h.gi],ie=I&&I.root.visible&&I.su.uOpen.value>.001&&h.w===h.gi;if(ie){let ve=_n(I);I.su.uHas.value=1,I.root.visible=!1,Pt(X[h.w+1],W.next,W.hdrN,-1,ve[2]>1&&ve[3]>1?ve:[0,0,2,2]),I.root.visible=!0,I.su.uNext.value=W.hdrN.texture}Pt(X[h.w],W.main,W.hdr,ie&&h.cross?1:0);let oe=W.hdr.texture;e.setClearColor(be,1),W.bl.forEach(([ve],me)=>{bt.uSrc.value=oe,bt.uPx.value.set(1/(me?W.bl[me-1][0].width:W.w),1/(me?W.bl[me-1][0].height:W.h)),bt.uFirst.value=me?0:1,Ue(vn,ve),oe=ve.texture});for(let ve=W.bl.length-1;ve>=0;ve--)Tt.uSrc.value=W.bl[ve][0].texture,Ue(ln,W.bl[ve][1]),ve<W.bl.length-1&&(Ft.uSrc.value=W.bl[ve+1][1].texture,Ft.uPx.value.set(1/W.bl[ve+1][1].width,1/W.bl[ve+1][1].height),Ft.uAmt.value=.85,Ue(en,W.bl[ve][1]));let fe=X[h.w].pal;At.uSrc.value=W.hdr.texture,At.uBloom.value=W.bl[0][1].texture,At.uBloomK.value=fe.bloom??.055,At.uExpo.value=fe.expo??1.25,At.uGrade.value.copy(fe.grade||Ie),At.uRush.value=nd?0:Math.max(1e-5,h.rush),At.uWipe.value=h.wipe,x.uRes.value.set(W.w,W.h),ns(),Ue(hn,null)}let bi=[...document.querySelectorAll("#dock > *")],Yo=[[-14,.5,-14,.3,.47],[-8.3,.2,-17,.14,.49],[8.2,.2,-17,-.14,.49],[13.6,1.2,-14,-.3,.235]],Or=[[-3,-4,-6,.1,.2],[0,-4,-6,0,.2],[3,-4,-6,-.1,.2],[0,-8.75,-6,0,.168]],ts=!1;function ii(){let I=h.sp,ie=h.w===5&&I>.88,oe=Et(.93,.955,I);if(ie){let fe=innerWidth>innerHeight,ve=fe?Math.min(1,Y/ce/1.72):1;K.forEach((me,de)=>{let Je=Et(.885+de*.008,.932+de*.008,I),mt=(fe?Yo:Or)[de],Xe=h.over===de?1:0;if(me.hv=(me.hv||0)+(Xe-(me.hv||0))*.14,me.root.visible=!0,me.su.uOpen.value=0,me.su.uHas.value=0,me.root.scale.setScalar(mt[4]*(fe?ve:1)*(1+me.hv*.05)),me.root.position.set(mt[0]*ve,mt[1]-(1-Je)*34+Math.sin(h.t*.7+de*1.7)*.22,mt[2]+me.hv*1.2),me.root.rotation.set(h.my*.05,mt[3]-h.mx*.1+Math.sin(h.t*.4+de)*.02,Math.sin(h.t*.5+de*2)*.012),me.root.updateMatrixWorld(),bi[de]){ht.set(0,-me.h/2,0).applyMatrix4(me.root.matrixWorld).applyMatrix4(x.uVP.value);let at=(ht.x*.5+.5)*innerWidth,Vt=(.5-ht.y*.5)*innerHeight;ht.set(me.w/2,me.h/2,0).applyMatrix4(me.root.matrixWorld).applyMatrix4(x.uVP.value);let Wt=Math.abs((ht.x*.5+.5)*innerWidth-at),Mi=Math.abs(Vt-(.5-ht.y*.5)*innerHeight),ri=bi[de].style;ri.width=Wt*2+"px",ri.paddingTop=Mi+"px",ri.transform=`translate3d(${at-Wt}px,${Vt-Mi}px,0)`,ri.opacity=oe}})}ts!==(ie&&oe>.02)&&(ts=ie&&oe>.02,Fi("#dock").classList.toggle("on",ts))}bi.forEach((I,ie)=>{I.addEventListener("pointerenter",()=>{h.over=ie}),I.addEventListener("pointerleave",()=>{h.over=-1})});let Oi=[...document.querySelectorAll(".cap")].map(I=>({e:I,a:+I.dataset.a,b:+I.dataset.b,s:I.classList.contains("l")?0:I.classList.contains("r")?1:2})),Br=Fi("#rail i"),_i=0;function ns(){let I=h.sp,ie=[0,0,0];for(let fe of Oi){let me=(fe.a<=0?1:Et(fe.a,fe.a+.012,I))*(fe.b>=1?1:1-Et(fe.b-.012,fe.b,I));ie[fe.s]=Math.max(ie[fe.s],me),me!==fe.k&&(fe.k=me,fe.e.classList.toggle("on",me>.01),fe.e.style.opacity=me,fe.e.style.transform=`translate3d(0,${(1-me)*(I<(fe.a+fe.b)/2?26:-26)}px,0)`)}let oe=innerWidth>innerHeight;At.uCap.value.set(Math.max(1e-4,oe?ie[0]*.7:0),Math.max(1e-4,oe?ie[1]*.7:0)),At.uLow.value=Math.max(1e-4,ie[2]*.62,oe?0:Math.max(...ie)*.82),Br.style.transform=`scaleY(${I})`,X[h.w].caps?.(h)}let is=()=>{h.p=xt(scrollY/Math.max(1,Pl.scrollHeight-innerHeight))};addEventListener("scroll",is,{passive:!0});let Hs=I=>[I.clientX/innerWidth*2-1,1-I.clientY/innerHeight*2],yi=(I,ie)=>{let oe=Nt(I,ie,1).applyMatrix4(x.uIVP.value);return{o:U.position.clone(),d:oe.sub(U.position).normalize()}};B.rayAt=yi,addEventListener("pointermove",I=>{let[ie,oe]=Hs(I);h.nx=ie,h.ny=oe,(I.pointerType==="mouse"||h.down)&&(h.tx=ie,h.ty=oe)},{passive:!0});let Jo=0,Gs=0,ss=0,kr=I=>I.target.closest?.("a, button, input");Fi("#again")?.addEventListener("click",I=>{I.preventDefault(),scrollTo({top:0,behavior:"instant"})}),addEventListener("pointerdown",I=>{if(kr(I)||I.button)return;let[ie,oe]=Hs(I);h.nx=ie,h.ny=oe,Jo=performance.now(),Gs=scrollY,clearTimeout(ss);let fe=yi(ie,oe);Te(fe)?(h.toy=1,h.petting=!0):X[h.w].tap?.(fe,h)&&(h.toy=1),h.petting||(h.toy&&X[h.w].keepTap?h.rub=!0:I.pointerType==="mouse"?h.down=!0:(h.tx=ie*.8,ss=setTimeout(()=>{Math.abs(scrollY-Gs)<6&&(h.down=!0)},170)))},{passive:!0});let $o=()=>{clearTimeout(ss),h.down=!1,h.toy=0,h.rub=!1,h.petting=!1,Ko&&(h.tx=0,h.ty=0)};["pointerup","pointercancel","blur"].forEach(I=>addEventListener(I,$o)),addEventListener("contextmenu",I=>{kr(I)||I.preventDefault()}),addEventListener("keydown",I=>{I.repeat||X[h.w].key?.(I,h)||I.code==="KeyF"&&(h.down=!0)}),addEventListener("keyup",I=>{I.code==="KeyF"&&(h.down=!1)});let si=t.getExtension("EXT_disjoint_timer_query_webgl2"),Bn=null,T=0,F=0,j=0,V=0,q=0,Me=60,De=r?11.5:13;function we(I){if(Bn&&t.getQueryParameter(Bn,t.QUERY_RESULT_AVAILABLE)){let fe=t.getQueryParameter(Bn,t.QUERY_RESULT)/1e6;t.deleteQuery(Bn),Bn=null,fe>.2&&fe<300&&(F=F?F*.85+fe*.15:fe,j++)}else si||(F=F?F*.93+I*1e3*.07:I*1e3,j++);Me--;let ie=si?De:21,oe=si?De*.62:0;j>12&&Me<0&&(F>ie&&Q>.5||F<oe&&Q<1)&&(Q=xt(Q*xt(Math.sqrt((si?De*.85:17)/F),.8,1.12),.5,1),Me=45,j=0,F=0,tn())}function Ae(I){q=requestAnimationFrame(Ae);let ie=Math.min(.05,V?(I-V)/1e3:1/60);V=I,we(ie);let oe=!1;si&&!Bn&&(Bn=t.createQuery(),t.beginQuery(si.TIME_ELAPSED_EXT,Bn),oe=!0),Fe(nd?ie*.6:ie),_i=Math.min(1,_i+ie/1.1),At.uFadeIn.value=_i*_i*(3-2*_i),zs(),oe&&t.endQuery(si.TIME_ELAPSED_EXT)}let Oe=Fi("#snd"),He=I=>{try{localStorage.setItem("sound",I)}catch{}},et=!0,Ne="",tt=null;try{et=localStorage.getItem("sound")!=="off"}catch{}let wt=()=>{let I=et?G.live?"live":"ask":"off";I!==Ne&&(Ne=I,Oe.className=I,Oe.setAttribute("aria-pressed",I==="live"),Oe.lastElementChild.textContent=I==="live"?"Sound on":I==="off"?"Sound off":Ko?"Tap for sound":"Click for sound")},_t=I=>{I&&(I.type==="pointerdown"||I.type==="keydown")&&(tt=Oe.contains(I.target)?Ne:null),et&&!G.live&&G.enable(!0)};["pointerdown","pointerup","keydown","touchend"].forEach(I=>addEventListener(I,_t,{capture:!0,passive:!0})),Oe.addEventListener("click",()=>{et=(tt||Ne)!=="live",tt=null,He(et?"on":"off"),G.enable(et),wt()}),G.told=wt,wt(),document.addEventListener("visibilitychange",()=>{V=0,G.rest(document.hidden)});let pt=0;addEventListener("resize",()=>{clearTimeout(pt),pt=setTimeout(()=>{tn(),is()},120)}),i.addEventListener("webglcontextlost",I=>{I.preventDefault(),cancelAnimationFrame(q),ad()}),tn(),is(),h.sp=h.p,Fe(1/60);let Gt=new pn;C.thin(!1),C.children.forEach(I=>{I.visible=!0}),P.twin.visible=P.rain.visible=!0,[Ye,kt,ln,vn,en,hn,O,P.mat,...X.map(I=>I.vol)].forEach(I=>{I?.isMaterial&&Gt.add(new je(Ce,I))});let Le=I=>new Promise(ie=>setTimeout(ie,I));e.setRenderTarget(W.main),await Promise.race([Promise.all([e.compileAsync(N,U),e.compileAsync(Gt,Pe)]).catch(()=>{}),Le(9e3)]),C.thin(!1),P.twin.visible=!1;let $t=new Uint8Array(4);xi(2);for(let I=0;I<X.length;I++)K.forEach(ie=>{ie.root.visible=!0}),P.rain.visible=!0,Qe(),Pt(X[I],W.next,W.hdrN,0,[0,0,2,2]),Pt(X[I],W.main,W.hdr,0,[0,0,2,2]),e.setRenderTarget(null),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,$t),xi(1.2),await Le(0);Oi.forEach(I=>{I.e.classList.add("on"),I.e.style.opacity=.012}),Fi("#dock").classList.add("on"),bi.forEach(I=>{I.style.opacity=.012}),await Le(60);for(let I=0;I<4;I++)await Promise.race([new Promise(ie=>requestAnimationFrame(ie)),Le(200)]);Fi("#dock").classList.remove("on"),Oi.forEach(I=>{I.k=-1}),zs(),xi(9),Pl.classList.add("ready"),setTimeout(_t,300),q=requestAnimationFrame(Ae)}vv().catch(i=>{ad()});export{jo as GATES};
