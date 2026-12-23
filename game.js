(()=>{var bm=Object.defineProperty;var Sm=(n,t)=>{for(var e in t)bm(n,e,{get:t[e],enumerable:!0})};var Af=0,Hh=1,Rf=2;var Ls=1,Cf=2,Sr=3,ss=0,nn=1,En=2,Ds=0,Er=1,Vh=2,Gh=3,Wh=4,If=5;var Ns=100,Pf=101,Lf=102,Df=103,Nf=104,Uf=200,Ff=201,Of=202,Bf=203,Xh=204,qh=205,zf=206,kf=207,Hf=208,Vf=209,Gf=210,Wf=211,Xf=212,qf=213,Yf=214,il=0,sl=1,rl=2,cr=3,al=4,ol=5,ll=6,cl=7,zl=0,Zf=1,$f=2,pi=0,Yh=1,Zh=2,$h=3,Jh=4,Kh=5,Qh=6,jh=7;var tu=300,zi=301,rs=302,Pa=303,La=304,ia=1e3,li=1001,hl=1002,Ce=1003,kl=1004;var eu=1005;var en=1006,Jf=1007;var Us=1008;var wn=1009,nu=1010,iu=1011,wr=1012,Hl=1013,$n=1014,vn=1015,Jn=1016,Vl=1017,Gl=1018,Fs=1020,su=35902,ru=35899,au=1021,ou=1022,Kn=1023,hi=1026,mi=1027,Tr=1028,Wl=1029,as=1030,Xl=1031;var ql=1033,Da=33776,Na=33777,Ua=33778,Fa=33779,Yl=35840,Zl=35841,$l=35842,Jl=35843,Kl=36196,Ql=37492,jl=37496,tc=37488,ec=37489,Oa=37490,nc=37491,ic=37808,sc=37809,rc=37810,ac=37811,oc=37812,lc=37813,cc=37814,hc=37815,uc=37816,dc=37817,fc=37818,pc=37819,mc=37820,gc=37821,xc=36492,_c=36494,yc=36495,vc=36283,Mc=36284,Ba=36285,bc=36286;var sa=2300,ul=2301,el=2302,Ih=2303,Ph=2400,Lh=2401,Dh=2402;var Kf=3200;var za=0,Qf=1,Qn="",je="srgb",ra="srgb-linear",aa="linear",xe="srgb";var nl=7680;var jf=519,t0=512,e0=513,n0=514,lu=515,i0=516,s0=517,cu=518,hu=519,r0=35044;var uu="300 es",Un=2e3,hr=2001;function Em(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var wm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wm.Float16Array=Float16Array);function Tm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function a0(){let n=oa("canvas");return n.style.display="block",n}var Wd={},ur=null;function du(...n){let t="THREE."+n.shift();ur?ur("log",t,...n):console.log(t,...n)}function o0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qt(...n){n=o0(n);let t="THREE."+n.shift();if(ur)ur("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Wt(...n){n=o0(n);let t="THREE."+n.shift();if(ur)ur("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ci(...n){let t=n.join(" ");t in Wd||(Wd[t]=!0,qt(...n))}function l0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var c0={[il]:il,[rl]:ll,[al]:al,[cr]:ol,[sl]:sl,[ll]:rl,[cl]:cl,[ol]:cr},ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ih=Math.PI/180,dl=180/Math.PI;function Ar(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function ie(n,t,e){return Math.max(t,Math.min(e,n))}function Am(n,t){return(n%t+t)%t}function sh(n,t,e){return(1-e)*n+e*t}function Sc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function fu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=fu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Cm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=fu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var yu=class yu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};yu.prototype.isVector2=!0;var rt=yu,Oe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*_;m<0&&(u=-u,f=-f,p=-p,_=-_,m=-m);let x=1-o;if(m<.9995){let M=Math.acos(m),b=Math.sin(M);x=Math.sin(x*M)/b,o=Math.sin(o*M)/b,l=l*x+u*o,c=c*x+f*o,h=h*x+p*o,d=d*x+_*o}else{l=l*x+u*o,c=c*x+f*o,h=h*x+p*o,d=d*x+_*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vu=class vu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return rh.copy(this).projectOnVector(t),this.sub(rh)}reflect(t){return this.sub(rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vu.prototype.isVector3=!0;var L=vu,rh=new L,Xd=new Oe,Mu=class Mu{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],_=s[0],m=s[3],x=s[6],M=s[1],b=s[4],y=s[7],T=s[2],v=s[5],g=s[8];return r[0]=a*_+o*M+l*T,r[3]=a*m+o*b+l*v,r[6]=a*x+o*y+l*g,r[1]=c*_+h*M+d*T,r[4]=c*m+h*b+d*v,r[7]=c*x+h*y+d*g,r[2]=u*_+f*M+p*T,r[5]=u*m+f*b+p*v,r[8]=u*x+f*y+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=d*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ah.makeScale(t,e)),this}rotate(t){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ah.makeRotation(-t)),this}translate(t,e){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Mu.prototype.isMatrix3=!0;var $t=Mu,ah=new $t,qd=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yd=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Im(){let n={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ra]:{primaries:t,whitePoint:i,transfer:aa,toXYZ:qd,fromXYZ:Yd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:qd,fromXYZ:Yd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),n}var he=Im();function Li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Zs,fl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Zs===void 0&&(Zs=oa("canvas")),Zs.width=t.width,Zs.height=t.height;let s=Zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Zs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Li(e[i]/255)*255):e[i]=Li(e[i]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pm=0,dr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oh(s[a].image)):r.push(oh(s[a]))}else r=oh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function oh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Lm=0,lh=new L,mn=class n extends ui{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=li,s=li,r=en,a=Us,o=Kn,l=wn,c=n.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Ar(),this.name="",this.source=new dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lh).x}get height(){return this.source.getSize(lh).y}get depth(){return this.source.getSize(lh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ia:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ia:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=tu;mn.DEFAULT_ANISOTROPY=1;var bu=class bu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],_=l[2],m=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(f+1)/2,T=(x+1)/2,v=(h+u)/4,g=(d+_)/4,S=(p+m)/4;return b>y&&b>T?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=v/i,r=g/i):y>T?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=v/s,r=S/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=g/r,s=S/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(d-_)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bu.prototype.isVector4=!0;var _e=bu,pl=class extends ui{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new dr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends pl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},la=class extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ml=class extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Bl=class Bl{constructor(t,e,i,s,r,a,o,l,c,h,d,u,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,f,p,_,m)}set(t,e,i,s,r,a,o,l,c,h,d,u,f,p,_,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=u,x[3]=f,x[7]=p,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/$s.setFromMatrixColumn(t,0).length(),r=1/$s.setFromMatrixColumn(t,1).length(),a=1/$s.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u+_*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,_=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dm,t,Nm)}lookAt(t,e,i){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Yi.crossVectors(i,An),Yi.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Yi.crossVectors(i,An)),Yi.normalize(),Ao.crossVectors(An,Yi),s[0]=Yi.x,s[4]=Ao.x,s[8]=An.x,s[1]=Yi.y,s[5]=Ao.y,s[9]=An.y,s[2]=Yi.z,s[6]=Ao.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],_=i[6],m=i[10],x=i[14],M=i[3],b=i[7],y=i[11],T=i[15],v=s[0],g=s[4],S=s[8],I=s[12],A=s[1],P=s[5],z=s[9],R=s[13],D=s[2],U=s[6],k=s[10],B=s[14],Y=s[3],V=s[7],$=s[11],at=s[15];return r[0]=a*v+o*A+l*D+c*Y,r[4]=a*g+o*P+l*U+c*V,r[8]=a*S+o*z+l*k+c*$,r[12]=a*I+o*R+l*B+c*at,r[1]=h*v+d*A+u*D+f*Y,r[5]=h*g+d*P+u*U+f*V,r[9]=h*S+d*z+u*k+f*$,r[13]=h*I+d*R+u*B+f*at,r[2]=p*v+_*A+m*D+x*Y,r[6]=p*g+_*P+m*U+x*V,r[10]=p*S+_*z+m*k+x*$,r[14]=p*I+_*R+m*B+x*at,r[3]=M*v+b*A+y*D+T*Y,r[7]=M*g+b*P+y*U+T*V,r[11]=M*S+b*z+y*k+T*$,r[15]=M*I+b*R+y*B+T*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],_=t[7],m=t[11],x=t[15],M=l*f-c*u,b=o*f-c*d,y=o*u-l*d,T=a*f-c*h,v=a*u-l*h,g=a*d-o*h;return e*(_*M-m*b+x*y)-i*(p*M-m*T+x*v)+s*(p*b-_*T+x*g)-r*(p*y-_*v+m*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],_=t[13],m=t[14],x=t[15],M=e*o-i*a,b=e*l-s*a,y=e*c-r*a,T=i*l-s*o,v=i*c-r*o,g=s*c-r*l,S=h*_-d*p,I=h*m-u*p,A=h*x-f*p,P=d*m-u*_,z=d*x-f*_,R=u*x-f*m,D=M*R-b*z+y*P+T*A-v*I+g*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return t[0]=(o*R-l*z+c*P)*U,t[1]=(s*z-i*R-r*P)*U,t[2]=(_*g-m*v+x*T)*U,t[3]=(u*v-d*g-f*T)*U,t[4]=(l*A-a*R-c*I)*U,t[5]=(e*R-s*A+r*I)*U,t[6]=(m*y-p*g-x*b)*U,t[7]=(h*g-u*y+f*b)*U,t[8]=(a*z-o*A+c*S)*U,t[9]=(i*A-e*z-r*S)*U,t[10]=(p*v-_*y+x*M)*U,t[11]=(d*y-h*v-f*M)*U,t[12]=(o*I-a*P-l*S)*U,t[13]=(e*P-i*I+s*S)*U,t[14]=(_*b-p*T-m*M)*U,t[15]=(h*T-d*b+u*M)*U,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,_=a*h,m=a*d,x=o*d,M=l*c,b=l*h,y=l*d,T=i.x,v=i.y,g=i.z;return s[0]=(1-(_+x))*T,s[1]=(f+y)*T,s[2]=(p-b)*T,s[3]=0,s[4]=(f-y)*v,s[5]=(1-(u+x))*v,s[6]=(m+M)*v,s[7]=0,s[8]=(p+b)*g,s[9]=(m-M)*g,s[10]=(1-(u+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=$s.set(s[0],s[1],s[2]).length(),o=$s.set(s[4],s[5],s[6]).length(),l=$s.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wn.copy(this);let c=1/a,h=1/o,d=1/l;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=d,Wn.elements[9]*=d,Wn.elements[10]*=d,e.setFromRotationMatrix(Wn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Un,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Un)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===hr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Un,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Un)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===hr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Bl.prototype.isMatrix4=!0;var Kt=Bl,$s=new L,Wn=new Kt,Dm=new L(0,0,0),Nm=new L(1,1,1),Yi=new L,Ao=new L,An=new L,Zd=new Kt,$d=new Oe,gn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Zd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $d.setFromEuler(this),this.setFromQuaternion($d,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Um=0,Jd=new L,Js=new Oe,Ai=new Kt,Ro=new L,Zr=new L,Fm=new L,Om=new Oe,Kd=new L(1,0,0),Qd=new L(0,1,0),jd=new L(0,0,1),tf={type:"added"},Bm={type:"removed"},Ks={type:"childadded",child:null},ch={type:"childremoved",child:null},hh=!0,uh=!0,Xe=class n extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new gn,i=new Oe,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new $t}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=hh,this.matrixWorldAutoUpdate=uh,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.multiply(Js),this}rotateOnWorldAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.premultiply(Js),this}rotateX(t){return this.rotateOnAxis(Kd,t)}rotateY(t){return this.rotateOnAxis(Qd,t)}rotateZ(t){return this.rotateOnAxis(jd,t)}translateOnAxis(t,e){return Jd.copy(t).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kd,t)}translateY(t){return this.translateOnAxis(Qd,t)}translateZ(t){return this.translateOnAxis(jd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ro.copy(t):Ro.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Zr,Ro,this.up):Ai.lookAt(Ro,Zr,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(Ai),this.quaternion.premultiply(Js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tf),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bm),ch.child=t,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tf),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,Fm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,Om,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uh=t}};Xe.DEFAULT_UP=new L(0,1,0);var fe=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},zm={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new fe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},h0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},ys={h:0,s:0,l:0};function dh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var It=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=Am(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=dh(a,r,t+1/3),this.g=dh(a,r,t),this.b=dh(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function i(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let i=h0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return he.workingToColorSpace(cn.copy(this),t),Math.round(ie(cn.r*255,0,255))*65536+Math.round(ie(cn.g*255,0,255))*256+Math.round(ie(cn.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(cn.copy(this),e);let i=cn.r,s=cn.g,r=cn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=je){he.workingToColorSpace(cn.copy(this),t);let e=cn.r,i=cn.g,s=cn.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(ys),Xn.s===0&&(Xn.h=ys.h),ys.s===0&&(ys.h=Xn.h);let i=sh(Xn.h,ys.h,e),s=sh(Xn.s,ys.s,e),r=sh(Xn.l,ys.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new It;It.NAMES=h0;var mr=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qn=new L,Ri=new L,fh=new L,Ci=new L,Qs=new L,js=new L,ef=new L,ph=new L,mh=new L,gh=new L,xh=new _e,_h=new _e,yh=new _e,ca=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){qn.subVectors(s,e),Ri.subVectors(i,e),fh.subVectors(t,e);let a=qn.dot(qn),o=qn.dot(Ri),l=qn.dot(fh),c=Ri.dot(Ri),h=Ri.dot(fh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(a,Ci.y),l.addScaledVector(o,Ci.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return xh.setScalar(0),_h.setScalar(0),yh.setScalar(0),xh.fromBufferAttribute(t,e),_h.fromBufferAttribute(t,i),yh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xh,r.x),a.addScaledVector(_h,r.y),a.addScaledVector(yh,r.z),a}static isFrontFacing(t,e,i,s){return qn.subVectors(i,e),Ri.subVectors(t,e),qn.cross(Ri).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),qn.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Qs.subVectors(s,i),js.subVectors(r,i),ph.subVectors(t,i);let l=Qs.dot(ph),c=js.dot(ph);if(l<=0&&c<=0)return e.copy(i);mh.subVectors(t,s);let h=Qs.dot(mh),d=js.dot(mh);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Qs,a);gh.subVectors(t,r);let f=Qs.dot(gh),p=js.dot(gh);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(js,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return ef.subVectors(r,s),o=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(ef,o);let x=1/(m+_+u);return a=_*x,o=u*x,e.copy(i).addScaledVector(Qs,a).addScaledVector(js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Co.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Co.copy(i.boundingBox)),Co.applyMatrix4(t.matrixWorld),this.union(Co)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter($r),Io.subVectors(this.max,$r),tr.subVectors(t.a,$r),er.subVectors(t.b,$r),nr.subVectors(t.c,$r),!vh(km,tr,er,nr,Io)))return!1;Zi.subVectors(er,tr),$i.subVectors(nr,er),vs.subVectors(tr,nr);let e=[0,-Zi.z,Zi.y,0,-$i.z,$i.y,0,-vs.z,vs.y,Zi.z,0,-Zi.x,$i.z,0,-$i.x,vs.z,0,-vs.x,-Zi.y,Zi.x,0,-$i.y,$i.x,0,-vs.y,vs.x,0];return vh(e,tr,er,nr,Io)?(Po.crossVectors(Zi,$i),e=[Po.x,Po.y,Po.z],vh(e,tr,er,nr,Io)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new L,new L,new L,new L,new L,new L,new L,new L],Yn=new L,Co=new xn,tr=new L,er=new L,nr=new L,Zi=new L,$i=new L,vs=new L,$r=new L,Io=new L,Po=new L,Ms=new L,km=[1,0,0,0,1,0,0,0,1];function vh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ms.fromArray(n,r);let o=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),h=i.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var We=new L,Lo=new rt,Hm=0,un=class extends ui{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=r0,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=t!==void 0?fu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Lo.fromBufferAttribute(this,e),Lo.applyMatrix3(t),this.setXY(e,Lo.x,Lo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cm(t,this.array)}};var gr=class extends un{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var xr=class extends un{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Qt=class extends un{constructor(t,e,i){super(new Float32Array(t),e,i)}},Vm=new xn,Jr=new L,Mh=new L,Ki=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Vm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);let e=Jr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Jr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add(Mh)),this.expandByPoint(Jr.copy(t.center).sub(Mh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gm=0,Nn=new Kt,bh=new Xe,ir=new L,Rn=new xn,Kr=new xn,ai=new L,Do=new L,No=new L,Ne=class n extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Em(t)?xr:gr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,i){return Nn.makeTranslation(t,e,i),this.applyMatrix4(Nn),this}scale(t,e,i){return Nn.makeScale(t,e,i),this.applyMatrix4(Nn),this}lookAt(t){return bh.lookAt(t),bh.updateMatrix(),this.applyMatrix4(bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Do.addVectors(this.boundingBox.min,Rn.min),No.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Do),this.boundingBox.expandByPoint(No)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(Do.addVectors(Rn.min,Kr.min),No.addVectors(Rn.max,Kr.max),Rn.expandByPoint(Do),Rn.expandByPoint(No)):(Rn.expandByPoint(Kr.min),Rn.expandByPoint(Kr.max))}Rn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ai.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ai));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ai.fromBufferAttribute(o,c),l&&(ir.fromBufferAttribute(t,c),ai.add(ir)),s=Math.max(s,i.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new un(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new L,l[I]=new L;let h=new L,d=new L,u=new L,f=new rt,p=new rt,_=new rt,m=new L,x=new L;function M(I,A,P){c[I]=c[A]=c[P]=1,h.fromBufferAttribute(i,I),d.fromBufferAttribute(i,A),u.fromBufferAttribute(i,P),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,P),d.sub(h),u.sub(h),p.sub(f),_.sub(f);let z=1/(p.x*_.y-_.x*p.y);isFinite(z)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(z),x.copy(u).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(z),o[I].add(m),o[A].add(m),o[P].add(m),l[I].add(x),l[A].add(x),l[P].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,A=b.length;I<A;++I){let P=b[I],z=P.start,R=P.count;for(let D=z,U=Math.min(t.count,z+R);D<U;D+=3)M(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new L,T=new L,v=new L,g=new L;function S(I){v.fromBufferAttribute(s,I),g.copy(v);let A=o[I];y.copy(A),y.sub(v.multiplyScalar(v.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(g.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(g,y).normalize()),T.crossVectors(g,A);let z=T.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,z)}for(let I=0,A=i.count;I<A;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ai.fromBufferAttribute(t,e),ai.normalize(),t.setXYZ(e,ai.x,ai.y,ai.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let x=0;x<h;x++)u[p++]=c[f++]}return new un(u,h,d)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sh=new L,Wm=new L,Xm=new $t,Zn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Sh.subVectors(i,e).cross(Wm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Xm.getNormalMatrix(t),s=this.coplanarPoint(Sh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qm=0,Di=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=Er,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xh,this.blendDst=qh,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nl,this.stencilZFail=nl,this.stencilZPass=nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Zn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new rt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Pi=new L,Eh=new L,Uo=new L,Fo=new L,ha=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Eh.copy(t).add(e).multiplyScalar(.5),Uo.copy(e).sub(t).normalize(),Fo.copy(this.origin).sub(Eh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Uo),o=Fo.dot(this.direction),l=-Fo.dot(Uo),c=Fo.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Eh).addScaledVector(Uo,u),f}intersectSphere(t,e){if(t.radius<0)return null;Pi.subVectors(t.center,this.origin);let i=Pi.dot(this.direction),s=Pi.dot(Pi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,x=i.x-a.x,M=i.y-a.y,b=i.z-a.z,y=Math.abs(l),T=Math.abs(c),v=Math.abs(h),g,S,I,A,P,z,R,D,U,k,B,Y;if(y>=T&&y>=v?(I=l,z=d,U=p,Y=x,l>=0?(g=c,S=h,A=u,P=f,R=_,D=m,k=M,B=b):(g=h,S=c,A=f,P=u,R=m,D=_,k=b,B=M)):T>=v?(I=c,z=u,U=_,Y=M,c>=0?(g=h,S=l,A=f,P=d,R=m,D=p,k=b,B=x):(g=l,S=h,A=d,P=f,R=p,D=m,k=x,B=b)):(I=h,z=f,U=m,Y=b,h>=0?(g=l,S=c,A=d,P=u,R=p,D=_,k=x,B=M):(g=c,S=l,A=u,P=d,R=_,D=p,k=M,B=x)),I===0)return null;let V=g/I,$=S/I,at=1/I,vt=A-V*z,kt=P-$*z,J=R-V*U,dt=D-$*U,ot=k-V*Y,Ut=B-$*Y,Mt=ot*dt-Ut*J,Ht=vt*Ut-kt*ot,Te=J*kt-dt*vt;if(s){if(Mt<0||Ht<0||Te<0)return null}else if((Mt<0||Ht<0||Te<0)&&(Mt>0||Ht>0||Te>0))return null;let Vt=Mt+Ht+Te;if(Vt===0)return null;let ne=at*(Mt*z+Ht*U+Te*Y);return(Vt>0?ne<0:ne>0)?null:this.at(ne/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_n=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nf=new Kt,bs=new ha,Oo=new Ki,sf=new L,Bo=new L,zo=new L,ko=new L,rf=new L,af=new L,of=new L,Ho=new rt,Vo=new rt,Go=new rt,wh=new _e,Wo=new _e,lf=new L,Xo=new L,Ie=class extends Xe{constructor(t=new Ne,e=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Wo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(wh.fromBufferAttribute(a[c],e),o?Wo.addScaledVector(wh,d):Wo.addScaledVector(wh.sub(i),d))}i.add(Wo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(Oo.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Oo,sf)===null||bs.origin.distanceToSquared(sf)>(t.far-t.near)**2))&&(nf.copy(r).invert(),bs.copy(t.ray).applyMatrix4(nf),!(i.boundingBox!==null&&bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],x=a[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,T=b;y<T;y+=3){let v=o.getX(y),g=o.getX(y+1),S=o.getX(y+2);s=qo(this,x,t,i,c,h,d,v,g,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,x=_;m<x;m+=3){let M=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);s=qo(this,a,t,i,c,h,d,M,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],x=a[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,T=b;y<T;y+=3){let v=y,g=y+1,S=y+2;s=qo(this,x,t,i,c,h,d,v,g,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,x=_;m<x;m+=3){let M=m,b=m+1,y=m+2;s=qo(this,a,t,i,c,h,d,M,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ym(n,t,e,i,s,r,a,o){let l;if(t.side===nn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ss,o),l===null)return null;Xo.copy(o),Xo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Xo);return c<e.near||c>e.far?null:{distance:c,point:Xo.clone(),object:n}}function qo(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Bo),n.getVertexAttribute("position",l,zo),n.getVertexAttribute("position",c,ko);let h=Ym(n,t,e,i,Bo,zo,ko,lf);if(h){let d=new L;ca.getBarycoord(lf,Bo,zo,ko,d),s&&(n.getVertexAttribute("uv",o,Ho),n.getVertexAttribute("uv",l,Vo),n.getVertexAttribute("uv",c,Go),h.uv=new rt().addScaledVector(Ho,d.x).addScaledVector(Vo,d.y).addScaledVector(Go,d.z)),r&&(n.getVertexAttribute("uv1",o,Ho),n.getVertexAttribute("uv1",l,Vo),n.getVertexAttribute("uv1",c,Go),h.uv1=new rt().addScaledVector(Ho,d.x).addScaledVector(Vo,d.y).addScaledVector(Go,d.z)),a&&(n.getVertexAttribute("normal",o,rf),n.getVertexAttribute("normal",l,af),n.getVertexAttribute("normal",c,of),h.normal=new L().addScaledVector(rf,d.x).addScaledVector(af,d.y).addScaledVector(of,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};ca.getNormal(Bo,zo,ko,u.normal),h.face=u,h.barycoord=d}return h}var ws=class extends mn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ce,h=Ce,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _r=class extends un{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sr=new Kt,cf=new Kt,Yo=[],hf=new xn,Zm=new Kt,Qr=new Ie,jr=new Ki,Ni=class extends Ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _r(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Zm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,sr),hf.copy(t.boundingBox).applyMatrix4(sr),this.boundingBox.union(hf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,sr),jr.copy(t.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(i),t.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),cf.multiplyMatrices(i,sr),Qr.matrixWorld=cf,Qr.raycast(t,Yo);for(let a=0,o=Yo.length;a<o;a++){let l=Yo[a];l.instanceId=r,l.object=this,e.push(l)}Yo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ws(new Float32Array(s*this.count),s,this.count,Tr,vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ss=new Ki,$m=new rt(.5,.5),Zo=new L,Qi=class{constructor(t=new Zn,e=new Zn,i=new Zn,s=new Zn,r=new Zn,a=new Zn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Un,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],_=r[9],m=r[10],x=r[11],M=r[12],b=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,x-p,T-M).normalize(),s[1].setComponents(c+a,f+h,x+p,T+M).normalize(),s[2].setComponents(c+o,f+d,x+_,T+b).normalize(),s[3].setComponents(c-o,f-d,x-_,T-b).normalize(),i)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,f-u,x-m,T-y).normalize();else if(s[4].setComponents(c-l,f-u,x-m,T-y).normalize(),e===Un)s[5].setComponents(c+l,f+u,x+m,T+y).normalize();else if(e===hr)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);let e=$m.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Zo.x=s.normal.x>0?t.max.x:t.min.x,Zo.y=s.normal.y>0?t.max.y:t.min.y,Zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uf=new Kt,gl=class n{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];uf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Qi),i[s].setFromProjectionMatrix(uf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ua=class extends mn{constructor(t=[],e=zi,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},di=class extends mn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends mn{constructor(t,e,i=$n,s,r,a,o=Ce,l=Ce,c,h=hi,d=1){if(h!==hi&&h!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},da=class extends Ui{constructor(t,e=$n,i=zi,s,r,a=Ce,o=Ce,l,c=hi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fa=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ji=class n extends Ne{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2));function p(_,m,x,M,b,y,T,v,g,S,I){let A=y/g,P=T/S,z=y/2,R=T/2,D=v/2,U=g+1,k=S+1,B=0,Y=0,V=new L;for(let $=0;$<k;$++){let at=$*P-R;for(let vt=0;vt<U;vt++){let kt=vt*A-z;V[_]=kt*M,V[m]=at*b,V[x]=D,c.push(V.x,V.y,V.z),V[_]=0,V[m]=0,V[x]=v>0?1:-1,h.push(V.x,V.y,V.z),d.push(vt/g),d.push(1-$/S),B+=1}}for(let $=0;$<S;$++)for(let at=0;at<g;at++){let vt=u+at+U*$,kt=u+at+U*($+1),J=u+(at+1)+U*($+1),dt=u+(at+1)+U*$;l.push(vt,kt,dt),l.push(kt,J,dt),Y+=6}o.addGroup(f,Y,I),f+=Y,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pa=class n extends Ne{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,p=i*2+r,_=s+1,m=new L,x=new L;for(let M=0;M<=p;M++){let b=0,y=0,T=0,v=0;if(M<=i){let I=M/i,A=I*Math.PI/2;y=-h-t*Math.cos(A),T=t*Math.sin(A),v=-t*Math.cos(A),b=I*d}else if(M<=i+r){let I=(M-i)/r;y=-h+I*e,T=t,v=0,b=d+I*u}else{let I=(M-i-r)/i,A=I*Math.PI/2;y=h+t*Math.sin(A),T=t*Math.cos(A),v=t*Math.sin(A),b=d+u+I*d}let g=Math.max(0,Math.min(1,b/f)),S=0;M===0?S=-.5/s:M===p&&(S=.5/s);for(let I=0;I<=s;I++){let A=I/s,P=A*Math.PI*2,z=Math.sin(P),R=Math.cos(P);x.x=-T*R,x.y=y,x.z=T*z,o.push(x.x,x.y,x.z),m.set(-T*R,v,T*z),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+S,g)}if(M>0){let I=(M-1)*_;for(let A=0;A<s;A++){let P=I+A,z=I+A+1,R=M*_+A,D=M*_+A+1;a.push(P,z,R),a.push(z,D,R)}}}this.setIndex(a),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Fn=class n extends Ne{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,_=[],m=i/2,x=0;M(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(f,2));function M(){let y=new L,T=new L,v=0,g=(e-t)/i;for(let S=0;S<=r;S++){let I=[],A=S/r,P=A*(e-t)+t;for(let z=0;z<=s;z++){let R=z/s,D=R*l+o,U=Math.sin(D),k=Math.cos(D);T.x=P*U,T.y=-A*i+m,T.z=P*k,d.push(T.x,T.y,T.z),y.set(U,g,k).normalize(),u.push(y.x,y.y,y.z),f.push(R,1-A),I.push(p++)}_.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let A=_[I][S],P=_[I+1][S],z=_[I+1][S+1],R=_[I][S+1];(t>0||I!==0)&&(h.push(A,P,R),v+=3),(e>0||I!==r-1)&&(h.push(P,z,R),v+=3)}c.addGroup(x,v,0),x+=v}function b(y){let T=p,v=new rt,g=new L,S=0,I=y===!0?t:e,A=y===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,m*A,0),u.push(0,A,0),f.push(.5,.5),p++;let P=p;for(let z=0;z<=s;z++){let D=z/s*l+o,U=Math.cos(D),k=Math.sin(D);g.x=I*k,g.y=m*A,g.z=I*U,d.push(g.x,g.y,g.z),u.push(0,A,0),v.x=U*.5+.5,v.y=k*.5*A+.5,f.push(v.x,v.y),p++}for(let z=0;z<s;z++){let R=T+z,D=P+z;y===!0?h.push(D,D+1,R):h.push(D+1,D,R),S+=3}c.addGroup(x,S,y===!0?1:2),x+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ma=class n extends Fn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xl=class n extends Ne{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let b=new L,y=new L,T=new L;for(let v=0;v<e.length;v+=3)f(e[v+0],b),f(e[v+1],y),f(e[v+2],T),l(b,y,T,M)}function l(M,b,y,T){let v=T+1,g=[];for(let S=0;S<=v;S++){g[S]=[];let I=M.clone().lerp(y,S/v),A=b.clone().lerp(y,S/v),P=v-S;for(let z=0;z<=P;z++)z===0&&S===v?g[S][z]=I:g[S][z]=I.clone().lerp(A,z/P)}for(let S=0;S<v;S++)for(let I=0;I<2*(v-S)-1;I++){let A=Math.floor(I/2);I%2===0?(u(g[S][A+1]),u(g[S+1][A]),u(g[S][A])):(u(g[S][A+1]),u(g[S+1][A+1]),u(g[S+1][A]))}}function c(M){let b=new L;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(M),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let M=new L;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let y=m(M)/2/Math.PI+.5,T=x(M)/Math.PI+.5;a.push(y,1-T)}p(),d()}function d(){for(let M=0;M<a.length;M+=6){let b=a[M+0],y=a[M+2],T=a[M+4],v=Math.max(b,y,T),g=Math.min(b,y,T);v>.9&&g<.1&&(b<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,b){let y=M*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function p(){let M=new L,b=new L,y=new L,T=new L,v=new rt,g=new rt,S=new rt;for(let I=0,A=0;I<r.length;I+=9,A+=6){M.set(r[I+0],r[I+1],r[I+2]),b.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),v.set(a[A+0],a[A+1]),g.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),T.copy(M).add(b).add(y).divideScalar(3);let P=m(T);_(v,A+0,M,P),_(g,A+2,b,P),_(S,A+4,y,P)}}function _(M,b,y,T){T<0&&M.x===1&&(a[b]=M.x-1),y.x===0&&y.z===0&&(a[b]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new rt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,s=[],r=[],a=[],o=new L,l=new Kt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ie(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ie(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},yr=class extends In{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_l=class extends yr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function pu(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var df=new L,ff=new L,Th=new pu,Ah=new pu,Rh=new pu,yn=class extends In{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ff.subVectors(s[0],s[1]).add(s[0]),c=ff);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(df.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=df),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Th.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,_,m),Ah.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,_,m),Rh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Th.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ah.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Rh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Th.calc(l),Ah.calc(l),Rh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Jm(n,t){let e=1-n;return e*e*t}function Km(n,t){return 2*(1-n)*n*t}function Qm(n,t){return n*n*t}function ea(n,t,e,i){return Jm(n,t)+Km(n,e)+Qm(n,i)}function jm(n,t){let e=1-n;return e*e*e*t}function tg(n,t){let e=1-n;return 3*e*e*n*t}function eg(n,t){return 3*(1-n)*n*n*t}function ng(n,t){return n*n*n*t}function na(n,t,e,i,s){return jm(n,t)+tg(n,e)+eg(n,i)+ng(n,s)}var ga=class extends In{constructor(t=new rt,e=new rt,i=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new rt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(na(t,s.x,r.x,a.x,o.x),na(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yl=class extends In{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(na(t,s.x,r.x,a.x,o.x),na(t,s.y,r.y,a.y,o.y),na(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xa=class extends In{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vl=class extends In{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends In{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ea(t,s.x,r.x,a.x),ea(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends In{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ea(t,s.x,r.x,a.x),ea(t,s.y,r.y,a.y),ea(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(pf(o,l.x,c.x,h.x,d.x),pf(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},Ml=Object.freeze({__proto__:null,ArcCurve:_l,CatmullRomCurve3:yn,CubicBezierCurve:ga,CubicBezierCurve3:yl,EllipseCurve:yr,LineCurve:xa,LineCurve3:vl,QuadraticBezierCurve:_a,QuadraticBezierCurve3:ya,SplineCurve:va}),bl=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ml[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ml[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ma=class extends bl{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new xa(this.currentPoint.clone(),new rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new _a(this.currentPoint.clone(),new rt(t,e),new rt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new ga(this.currentPoint.clone(),new rt(t,e),new rt(i,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new va(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new yr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Fi=class extends Ma{constructor(t){super(t),this.uuid=Ar(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ma().fromJSON(s))}return this}};function ig(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=u0(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=lg(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=n[u],p=n[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ba(r,a,e,o,l,c,0),a}function u0(n,t,e,i,s){let r;if(s===yg(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=mf(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=mf(a/i|0,n[a],n[a+1],r);return r&&vr(r,r.next)&&(Ea(r),r=r.next),r}function Ts(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(vr(e,e.next)||De(e.prev,e,e.next)===0)){if(Ea(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ba(n,t,e,i,s,r,a){if(!n)return;!a&&r&&fg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?rg(n,i,s,r):sg(n)){t.push(l.i,n.i,c.i),Ea(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=ag(Ts(n),t),ba(n,t,e,i,s,r,2)):a===2&&og(n,t,e,i,s,r):ba(Ts(n),t,e,i,s,r,1);break}}}function sg(n){let t=n.prev,e=n,i=n.next;if(De(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&ta(s,o,r,l,a,c,p.x,p.y)&&De(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function rg(n,t,e,i){let s=n.prev,r=n,a=n.next;if(De(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),_=Math.max(o,l,c),m=Math.max(h,d,u),x=Nh(f,p,t,e,i),M=Nh(_,m,t,e,i),b=n.prevZ,y=n.nextZ;for(;b&&b.z>=x&&y&&y.z<=M;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&ta(o,h,l,d,c,u,b.x,b.y)&&De(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&ta(o,h,l,d,c,u,y.x,y.y)&&De(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=x;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&ta(o,h,l,d,c,u,b.x,b.y)&&De(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&ta(o,h,l,d,c,u,y.x,y.y)&&De(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ag(n,t){let e=n;do{let i=e.prev,s=e.next.next;!vr(i,s)&&f0(i,e,e.next,s)&&Sa(i,s)&&Sa(s,i)&&(t.push(i.i,e.i,s.i),Ea(e),Ea(e.next),e=n=s),e=e.next}while(e!==n);return Ts(e)}function og(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gg(a,o)){let l=p0(a,o);a=Ts(a,a.next),l=Ts(l,l.next),ba(a,t,e,i,s,r,0),ba(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function lg(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=u0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(mg(c))}s.sort(cg);for(let r=0;r<s.length;r++)e=hg(s[r],e);return e}function cg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function hg(n,t){let e=ug(n,t);if(!e)return t;let i=p0(e,n);return Ts(i,i.next),Ts(e,e.next)}function ug(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(vr(n,e))return e;do{if(vr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&d0(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);Sa(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&dg(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function dg(n,t){return De(n.prev,n,t.prev)<0&&De(t.next,n,n.next)<0}function fg(n,t,e,i){let s=n;do s.z===0&&(s.z=Nh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,pg(s)}function pg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Nh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function mg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function d0(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function ta(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&d0(n,t,e,i,s,r,a,o)}function gg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!xg(n,t)&&(Sa(n,t)&&Sa(t,n)&&_g(n,t)&&(De(n.prev,n,t.prev)||De(n,t.prev,t))||vr(n,t)&&De(n.prev,n,n.next)>0&&De(t.prev,t,t.next)>0)}function De(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function vr(n,t){return n.x===t.x&&n.y===t.y}function f0(n,t,e,i){let s=Jo(De(n,t,e)),r=Jo(De(n,t,i)),a=Jo(De(e,i,n)),o=Jo(De(e,i,t));return!!(s!==r&&a!==o||s===0&&$o(n,e,t)||r===0&&$o(n,i,t)||a===0&&$o(e,n,i)||o===0&&$o(e,t,i))}function $o(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Jo(n){return n>0?1:n<0?-1:0}function xg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&f0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Sa(n,t){return De(n.prev,n,n.next)<0?De(n,t,n.next)>=0&&De(n,n.prev,t)>=0:De(n,t,n.prev)<0||De(n,n.next,t)<0}function _g(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function p0(n,t){let e=Uh(n.i,n.x,n.y),i=Uh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function mf(n,t,e,i){let s=Uh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ea(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Uh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yg(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Fh=class{static triangulate(t,e,i=2){return ig(t,e,i)}},Es=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];gf(t),xf(i,t);let a=t.length;e.forEach(gf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,xf(i,e[l]);let o=Fh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function gf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function xf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ts=class n extends Ne{constructor(t=new Fi([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:vg,b,y=!1,T,v,g,S;if(x){b=x.getSpacedPoints(h),y=!0,u=!1;let tt=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(h,tt),v=new L,g=new L,S=new L}u||(m=0,f=0,p=0,_=0);let I=o.extractPoints(c),A=I.shape,P=I.holes;!Es.isClockWise(A)&&(A=A.reverse());for(let tt=0,ft=P.length;tt<ft;tt++){let ct=P[tt];Es.isClockWise(ct)&&(P[tt]=ct.reverse())}function R(tt){let ct=10000000000000001e-36,Tt=tt[0];for(let _t=1;_t<=tt.length;_t++){let Jt=_t%tt.length,Ot=tt[Jt],re=Ot.x-Tt.x,le=Ot.y-Tt.y,me=re*re+le*le,O=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Tt.x),Math.abs(Tt.y)),Ve=ct*O*O;if(me<=Ve){tt.splice(Jt,1),_t--;continue}Tt=Ot}}R(A),P.forEach(R);let D=P.length,U=A;for(let tt=0;tt<D;tt++){let ft=P[tt];A=A.concat(ft)}function k(tt,ft,ct){return ft||Wt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ft,ct)}let B=A.length;function Y(tt,ft,ct){let Tt,_t,Jt,Ot=tt.x-ft.x,re=tt.y-ft.y,le=ct.x-tt.x,me=ct.y-tt.y,O=Ot*Ot+re*re,Ve=Ot*me-re*le;if(Math.abs(Ve)>Number.EPSILON){let ae=Math.sqrt(O),be=Math.sqrt(le*le+me*me),ht=ft.x-re/ae,Ue=ft.y+Ot/ae,Gt=ct.x-me/be,Zt=ct.y+le/be,C=((Gt-ht)*me-(Zt-Ue)*le)/(Ot*me-re*le);Tt=ht+Ot*C-tt.x,_t=Ue+re*C-tt.y;let E=Tt*Tt+_t*_t;if(E<=2)return new rt(Tt,_t);Jt=Math.sqrt(E/2)}else{let ae=!1;Ot>Number.EPSILON?le>Number.EPSILON&&(ae=!0):Ot<-Number.EPSILON?le<-Number.EPSILON&&(ae=!0):Math.sign(re)===Math.sign(me)&&(ae=!0),ae?(Tt=-re,_t=Ot,Jt=Math.sqrt(O)):(Tt=Ot,_t=re,Jt=Math.sqrt(O/2))}return new rt(Tt/Jt,_t/Jt)}let V=[];for(let tt=0,ft=U.length,ct=ft-1,Tt=tt+1;tt<ft;tt++,ct++,Tt++)ct===ft&&(ct=0),Tt===ft&&(Tt=0),V[tt]=Y(U[tt],U[ct],U[Tt]);let $=[],at,vt=V.concat();for(let tt=0,ft=D;tt<ft;tt++){let ct=P[tt];at=[];for(let Tt=0,_t=ct.length,Jt=_t-1,Ot=Tt+1;Tt<_t;Tt++,Jt++,Ot++)Jt===_t&&(Jt=0),Ot===_t&&(Ot=0),at[Tt]=Y(ct[Tt],ct[Jt],ct[Ot]);$.push(at),vt=vt.concat(at)}let kt;if(m===0)kt=Es.triangulateShape(U,P);else{let tt=[],ft=[];for(let ct=0;ct<m;ct++){let Tt=ct/m,_t=f*Math.cos(Tt*Math.PI/2),Jt=p*Math.sin(Tt*Math.PI/2)+_;for(let Ot=0,re=U.length;Ot<re;Ot++){let le=k(U[Ot],V[Ot],Jt);Ht(le.x,le.y,-_t),Tt===0&&tt.push(le)}for(let Ot=0,re=D;Ot<re;Ot++){let le=P[Ot];at=$[Ot];let me=[];for(let O=0,Ve=le.length;O<Ve;O++){let ae=k(le[O],at[O],Jt);Ht(ae.x,ae.y,-_t),Tt===0&&me.push(ae)}Tt===0&&ft.push(me)}}kt=Es.triangulateShape(tt,ft)}let J=kt.length,dt=p+_;for(let tt=0;tt<B;tt++){let ft=u?k(A[tt],vt[tt],dt):A[tt];y?(g.copy(T.normals[0]).multiplyScalar(ft.x),v.copy(T.binormals[0]).multiplyScalar(ft.y),S.copy(b[0]).add(g).add(v),Ht(S.x,S.y,S.z)):Ht(ft.x,ft.y,0)}for(let tt=1;tt<=h;tt++)for(let ft=0;ft<B;ft++){let ct=u?k(A[ft],vt[ft],dt):A[ft];y?(g.copy(T.normals[tt]).multiplyScalar(ct.x),v.copy(T.binormals[tt]).multiplyScalar(ct.y),S.copy(b[tt]).add(g).add(v),Ht(S.x,S.y,S.z)):Ht(ct.x,ct.y,d/h*tt)}for(let tt=m-1;tt>=0;tt--){let ft=tt/m,ct=f*Math.cos(ft*Math.PI/2),Tt=p*Math.sin(ft*Math.PI/2)+_;for(let _t=0,Jt=U.length;_t<Jt;_t++){let Ot=k(U[_t],V[_t],Tt);Ht(Ot.x,Ot.y,d+ct)}for(let _t=0,Jt=P.length;_t<Jt;_t++){let Ot=P[_t];at=$[_t];for(let re=0,le=Ot.length;re<le;re++){let me=k(Ot[re],at[re],Tt);y?Ht(me.x,me.y+b[h-1].y,b[h-1].x+ct):Ht(me.x,me.y,d+ct)}}}ot(),Ut();function ot(){let tt=s.length/3;if(u){let ft=0,ct=B*ft;for(let Tt=0;Tt<J;Tt++){let _t=kt[Tt];Te(_t[2]+ct,_t[1]+ct,_t[0]+ct)}ft=h+m*2,ct=B*ft;for(let Tt=0;Tt<J;Tt++){let _t=kt[Tt];Te(_t[0]+ct,_t[1]+ct,_t[2]+ct)}}else{for(let ft=0;ft<J;ft++){let ct=kt[ft];Te(ct[2],ct[1],ct[0])}for(let ft=0;ft<J;ft++){let ct=kt[ft];Te(ct[0]+B*h,ct[1]+B*h,ct[2]+B*h)}}i.addGroup(tt,s.length/3-tt,0)}function Ut(){let tt=s.length/3,ft=0;Mt(U,ft),ft+=U.length;for(let ct=0,Tt=P.length;ct<Tt;ct++){let _t=P[ct];Mt(_t,ft),ft+=_t.length}i.addGroup(tt,s.length/3-tt,1)}function Mt(tt,ft){let ct=tt.length;for(;--ct>=0;){let Tt=ct,_t=ct-1;_t<0&&(_t=tt.length-1);for(let Jt=0,Ot=h+m*2;Jt<Ot;Jt++){let re=B*Jt,le=B*(Jt+1),me=ft+Tt+re,O=ft+_t+re,Ve=ft+_t+le,ae=ft+Tt+le;Vt(me,O,Ve,ae)}}}function Ht(tt,ft,ct){l.push(tt),l.push(ft),l.push(ct)}function Te(tt,ft,ct){ne(tt),ne(ft),ne(ct);let Tt=s.length/3,_t=M.generateTopUV(i,s,Tt-3,Tt-2,Tt-1);de(_t[0]),de(_t[1]),de(_t[2])}function Vt(tt,ft,ct,Tt){ne(tt),ne(ft),ne(Tt),ne(ft),ne(ct),ne(Tt);let _t=s.length/3,Jt=M.generateSideWallUV(i,s,_t-6,_t-3,_t-2,_t-1);de(Jt[0]),de(Jt[1]),de(Jt[3]),de(Jt[1]),de(Jt[2]),de(Jt[3])}function ne(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function de(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Mg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ml[s.type]().fromJSON(s)),new n(i,t.options)}},vg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-d),new rt(u,1-p),new rt(_,1-x)]:[new rt(o,1-l),new rt(h,1-d),new rt(f,1-p),new rt(m,1-x)]}};function Mg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var As=class n extends xl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Mr=class n extends Ne{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new L,u=new rt,f=new L,p=new L,_=new L,m=0,x=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,f.x=x*1,f.y=-m,f.z=x*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,f.x=x*1,f.y=-m,f.z=x*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let M=0;M<=e;M++){let b=i+M*h*s,y=Math.sin(b),T=Math.cos(b);for(let v=0;v<=t.length-1;v++){d.x=t[v].x*y,d.y=t[v].y,d.z=t[v].x*T,a.push(d.x,d.y,d.z),u.x=M/e,u.y=v/(t.length-1),o.push(u.x,u.y);let g=l[3*v+0]*y,S=l[3*v+1],I=l[3*v+0]*T;c.push(g,S,I)}}for(let M=0;M<e;M++)for(let b=0;b<t.length-1;b++){let y=b+M*t.length,T=y,v=y+t.length,g=y+t.length+1,S=y+1;r.push(T,v,S),r.push(g,S,v)}this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("uv",new Qt(o,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Oi=class n extends Ne{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],_=[],m=[];for(let x=0;x<h;x++){let M=x*u-a;for(let b=0;b<c;b++){let y=b*d-r;p.push(y,-M,0),_.push(0,0,1),m.push(b/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<o;M++){let b=M+c*x,y=M+c*(x+1),T=M+1+c*(x+1),v=M+1+c*x;f.push(b,y,v),f.push(y,T,v)}this.setIndex(f),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Rs=class n extends Ne{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new L,p=new rt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let x=r+m/i*a;f.x=d*Math.cos(x),f.y=d*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let _=0;_<s;_++){let m=_*(i+1);for(let x=0;x<i;x++){let M=x+m,b=M,y=M+i+1,T=M+i+2,v=M+1;o.push(b,y,v),o.push(y,T,v)}}this.setIndex(o),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ze=class n extends Ne{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new L,u=new L,f=[],p=[],_=[],m=[];for(let x=0;x<=i;x++){let M=[],b=x/i,y=a+b*o,T=t*Math.cos(y),v=Math.sqrt(t*t-T*T),g=0;x===0&&a===0?g=.5/e:x===i&&l===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){let I=S/e,A=s+I*r;d.x=-v*Math.cos(A),d.y=T,d.z=v*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(I+g,1-b),M.push(c++)}h.push(M)}for(let x=0;x<i;x++)for(let M=0;M<e;M++){let b=h[x][M+1],y=h[x][M],T=h[x+1][M],v=h[x+1][M+1];(x!==0||a>0)&&f.push(b,y,v),(x!==i-1||l<Math.PI)&&f.push(y,T,v)}this.setIndex(f),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Cs=class n extends Ne{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new L,f=new L,p=new L;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let x=0;x<=s;x++){let M=x/s*r;f.x=(t+e*Math.cos(m))*Math.cos(M),f.y=(t+e*Math.cos(m))*Math.sin(M),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(x/s),d.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let x=(s+1)*_+m-1,M=(s+1)*(_-1)+m-1,b=(s+1)*(_-1)+m,y=(s+1)*_+m;l.push(x,M,y),l.push(M,b,y)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var On=class n extends Ne{constructor(t=new ya(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new rt,h=new L,d=[],u=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(f,2));function _(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),M(),x()}function m(b){h=t.getPointAt(b/e,h);let y=a.normals[b],T=a.binormals[b];for(let v=0;v<=s;v++){let g=v/s*Math.PI*2,S=Math.sin(g),I=-Math.cos(g);l.x=I*y.x+S*T.x,l.y=I*y.y+S*T.y,l.z=I*y.z+S*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function x(){for(let b=1;b<=e;b++)for(let y=1;y<=s;y++){let T=(s+1)*(b-1)+(y-1),v=(s+1)*b+(y-1),g=(s+1)*b+y,S=(s+1)*(b-1)+y;p.push(T,v,S),p.push(v,g,S)}}function M(){for(let b=0;b<=e;b++)for(let y=0;y<=s;y++)c.x=b/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ml[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Os(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(_f(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(_f(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function dn(n){let t={};for(let e=0;e<n.length;e++){let i=Os(n[e]);for(let s in i)t[s]=i[s]}return t}function _f(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function bg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function mu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var m0={clone:Os,merge:dn},Sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fi=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sg,this.fragmentShader=Eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=bg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new It().setHex(s.value);break;case"v2":this.uniforms[i].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[i].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Kt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Sl=class extends fi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Bi=class extends Di{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new It(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var wa=class extends Di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=zl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},El=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wl=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ko(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var es=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends es{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ph,endingEnd:Ph}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lh:r=t,o=2*e-i;break;case Dh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Lh:a=t,l=2*i-e;break;case Dh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),_=p*p,m=_*p,x=-u*m+2*u*_-u*p,M=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,b=(-1-f)*m+(1.5+f)*_+.5*p,y=f*m-f*_;for(let T=0;T!==o;++T)r[T]=x*a[h+T]+M*a[c+T]+b*a[l+T]+y*a[d+T];return r}},Al=class extends es{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Rl=class extends es{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Cl=class extends es{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(s-e),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],x=f*u+p*2,M=d[x],b=d[x+1],y=t*u+p*2,T=h[y],v=h[y+1],g=Tg(i,e,M,T,s);r[p]=g0(g,_,b,v,m)}return r}};function g0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function wg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Tg(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=g0(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=wg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rr(e,this.TimeBufferType),this.values=rr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:rr(t.times,Array),values:rr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ko(t.settings)&&(i.settings={inTangents:rr(t.settings.inTangents,Array),outTangents:rr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case ul:e=this.InterpolantFactoryMethodLinear;break;case el:e=this.InterpolantFactoryMethodSmooth;break;case Ih:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return ul;case this.InterpolantFactoryMethodSmooth:return el;case this.InterpolantFactoryMethodBezier:return Ih}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ko(this.settings)&&(yf(this.settings.inTangents,t),yf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ko(this.settings)&&(vf(this.settings.inTangents,t),vf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Tm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===el,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let _=e[d+p];if(_!==e[u+p]||_!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ko(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function vf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=ul;var ns=class extends Pn{constructor(t,e,i){super(t,e,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=sa;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}};Il.prototype.ValueTypeName="color";var Pl=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}};Pl.prototype.ValueTypeName="number";var Ll=class extends es{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Oe.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ta=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Pn{constructor(t,e,i){super(t,e,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=sa;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}};Dl.prototype.ValueTypeName="vector";var Nl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},x0=new Nl,Ul=class{constructor(t){this.manager=t!==void 0?t:x0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var Aa=class extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Is=class extends Aa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ch=new Kt,Mf=new L,bf=new L,Fl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Mf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mf),bf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ch,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===hr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Qo=new L,jo=new Oe,oi=new L,Ra=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Qo,jo,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,jo,oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Qo,jo,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,jo,oi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ji=new L,Sf=new rt,Ef=new rt,hn=class extends Ra{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=dl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ih*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return dl*2*Math.atan(Math.tan(ih*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,Sf,Ef),e.subVectors(Ef,Sf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ih*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ca=class extends Ra{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Oh=class extends Fl{constructor(){super(new Ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ps=class extends Aa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Oh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ar=-90,or=1,br=class extends Xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(ar,or,t,e);s.layers=this.layers,this.add(s);let r=new hn(ar,or,t,e);r.layers=this.layers,this.add(r);let a=new hn(ar,or,t,e);a.layers=this.layers,this.add(a);let o=new hn(ar,or,t,e);o.layers=this.layers,this.add(o);let l=new hn(ar,or,t,e);l.layers=this.layers,this.add(l);let c=new hn(ar,or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Un)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ol=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var gu="\\[\\]\\.:\\/",Ag=new RegExp("["+gu+"]","g"),xu="[^"+gu+"]",Rg="[^"+gu.replace("\\.","")+"]",Cg=/((?:WC+[\/:])*)/.source.replace("WC",xu),Ig=/(WCOD+)?/.source.replace("WCOD",Rg),Pg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xu),Lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xu),Dg=new RegExp("^"+Cg+Ig+Pg+Lg+"$"),Ng=["material","materials","bones","map"],tl=["__proto__","constructor","prototype"],Bh=class{constructor(t,e,i){let s=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ag,"")}static parseTrackName(t){let e=Dg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ng.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(tl.includes(i)||tl.includes(e.objectIndex)||tl.includes(s)||tl.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Bh;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lb=new Float32Array(1);var wf=new Kt,Ia=class{constructor(t,e,i=0,s=1/0){this.ray=new ha(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Wt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return wf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wf),this}intersectObject(t,e=!0,i=[]){return zh(t,this,i,e),i.sort(Tf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)zh(t[s],this,i,e);return i.sort(Tf),i}};function Tf(n,t){return n.distance-t.distance}function zh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)zh(r[a],t,e,!0)}}var Su=class Su{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Su.prototype.isMatrix2=!0;var kh=Su;function _u(n,t,e,i){let s=Ug(i);switch(e){case au:return n*t;case Tr:return n*t/s.components*s.byteLength;case Wl:return n*t/s.components*s.byteLength;case as:return n*t*2/s.components*s.byteLength;case Xl:return n*t*2/s.components*s.byteLength;case ou:return n*t*3/s.components*s.byteLength;case Kn:return n*t*4/s.components*s.byteLength;case ql:return n*t*4/s.components*s.byteLength;case Da:case Na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ua:case Fa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zl:case Jl:return Math.max(n,16)*Math.max(t,8)/4;case Yl:case $l:return Math.max(n,8)*Math.max(t,8)/2;case Kl:case Ql:case tc:case ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case jl:case Oa:case nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case xc:case _c:case yc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case vc:case Mc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ba:case bc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ug(n){switch(n){case wn:case nu:return{byteLength:1,components:1};case wr:case iu:case Jn:return{byteLength:2,components:1};case Vl:case Gl:return{byteLength:2,components:4};case $n:case Hl:case vn:return{byteLength:4,components:1};case su:case ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function z0(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Gg(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let _=u[f],m=u[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,_=u.length;p<_;p++){let m=u[p];n.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Wg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xg=`#ifdef USE_ALPHAHASH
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
#endif`,qg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jg=`#ifdef USE_AOMAP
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
#endif`,Kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qg=`#ifdef USE_BATCHING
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
#endif`,jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ex=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ix=`#ifdef USE_IRIDESCENCE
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
#endif`,sx=`#ifdef USE_BUMPMAP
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
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fx=`#define PI 3.141592653589793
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
} // validated`,px=`vec3 transformedNormal = objectNormal;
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
#endif`,mx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Tx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ax=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ix=`#ifdef USE_GRADIENTMAP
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
}`,Px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ux=`#ifdef USE_ANISOTROPY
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
#endif`,Fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kx=`PhysicalMaterial material;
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
#endif`,Hx=`uniform sampler2D dfgLUT;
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
}`,Vx=`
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$x=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jx=`#if defined( USE_POINTS_UV )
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
#endif`,t1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i1=`#if defined( USE_MORPHCOLORS )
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
#endif`,s1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r1=`#ifdef USE_MORPHTARGETS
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
#endif`,a1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,d1=`#ifdef USE_NORMALMAP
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
#endif`,f1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R1=`float getShadowMask() {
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
}`,C1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I1=`#ifdef USE_SKINNING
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
#endif`,P1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L1=`#ifdef USE_SKINNING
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
#endif`,D1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O1=`#ifdef USE_TRANSMISSION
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
#endif`,B1=`#ifdef USE_TRANSMISSION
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W1=`uniform sampler2D t2D;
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q1=`uniform float backgroundBlurriness;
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$1=`#include <common>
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
}`,J1=`#if DEPTH_PACKING == 3200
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
}`,K1=`#define DISTANCE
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
}`,Q1=`#define DISTANCE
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e_=`uniform float scale;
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
}`,n_=`uniform vec3 diffuse;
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
}`,i_=`#include <common>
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
}`,s_=`uniform vec3 diffuse;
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
}`,r_=`#define LAMBERT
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
}`,a_=`#define LAMBERT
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
}`,o_=`#define MATCAP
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
}`,l_=`#define MATCAP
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
}`,c_=`#define NORMAL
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
}`,h_=`#define NORMAL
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
}`,u_=`#define PHONG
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
}`,d_=`#define PHONG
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
}`,f_=`#define STANDARD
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
}`,p_=`#define STANDARD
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
}`,m_=`#define TOON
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
}`,g_=`#define TOON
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
}`,x_=`uniform float size;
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
}`,__=`uniform vec3 diffuse;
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
}`,y_=`#include <common>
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
}`,v_=`uniform vec3 color;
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
}`,M_=`uniform float rotation;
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
}`,b_=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Wg,alphahash_pars_fragment:Xg,alphamap_fragment:qg,alphamap_pars_fragment:Yg,alphatest_fragment:Zg,alphatest_pars_fragment:$g,aomap_fragment:Jg,aomap_pars_fragment:Kg,batching_pars_vertex:Qg,batching_vertex:jg,begin_vertex:tx,beginnormal_vertex:ex,bsdfs:nx,iridescence_fragment:ix,bumpmap_pars_fragment:sx,clipping_planes_fragment:rx,clipping_planes_pars_fragment:ax,clipping_planes_pars_vertex:ox,clipping_planes_vertex:lx,color_fragment:cx,color_pars_fragment:hx,color_pars_vertex:ux,color_vertex:dx,common:fx,defaultnormal_vertex:px,displacementmap_pars_vertex:mx,displacementmap_vertex:gx,emissivemap_fragment:xx,emissivemap_pars_fragment:_x,colorspace_fragment:yx,colorspace_pars_fragment:vx,envmap_fragment:Mx,envmap_common_pars_fragment:bx,envmap_pars_fragment:Sx,envmap_pars_vertex:Ex,envmap_physical_pars_fragment:Ux,envmap_vertex:wx,fog_vertex:Tx,fog_pars_vertex:Ax,fog_fragment:Rx,fog_pars_fragment:Cx,gradientmap_pars_fragment:Ix,lightmap_pars_fragment:Px,lights_lambert_fragment:Lx,lights_lambert_pars_fragment:Dx,lights_pars_begin:Nx,lights_toon_fragment:Fx,lights_toon_pars_fragment:Ox,lights_phong_fragment:Bx,lights_phong_pars_fragment:zx,lights_physical_fragment:kx,lights_physical_pars_fragment:Hx,lights_fragment_begin:Vx,lights_fragment_maps:Gx,lights_fragment_end:Wx,lightprobes_pars_fragment:Xx,logdepthbuf_fragment:qx,logdepthbuf_pars_fragment:Yx,logdepthbuf_pars_vertex:Zx,logdepthbuf_vertex:$x,map_fragment:Jx,map_pars_fragment:Kx,map_particle_fragment:Qx,map_particle_pars_fragment:jx,metalnessmap_fragment:t1,metalnessmap_pars_fragment:e1,morphinstance_vertex:n1,morphcolor_vertex:i1,morphnormal_vertex:s1,morphtarget_pars_vertex:r1,morphtarget_vertex:a1,normal_fragment_begin:o1,normal_fragment_maps:l1,normal_pars_fragment:c1,normal_pars_vertex:h1,normal_vertex:u1,normalmap_pars_fragment:d1,clearcoat_normal_fragment_begin:f1,clearcoat_normal_fragment_maps:p1,clearcoat_pars_fragment:m1,iridescence_pars_fragment:g1,opaque_fragment:x1,packing:_1,premultiplied_alpha_fragment:y1,project_vertex:v1,dithering_fragment:M1,dithering_pars_fragment:b1,roughnessmap_fragment:S1,roughnessmap_pars_fragment:E1,shadowmap_pars_fragment:w1,shadowmap_pars_vertex:T1,shadowmap_vertex:A1,shadowmask_pars_fragment:R1,skinbase_vertex:C1,skinning_pars_vertex:I1,skinning_vertex:P1,skinnormal_vertex:L1,specularmap_fragment:D1,specularmap_pars_fragment:N1,tonemapping_fragment:U1,tonemapping_pars_fragment:F1,transmission_fragment:O1,transmission_pars_fragment:B1,uv_pars_fragment:z1,uv_pars_vertex:k1,uv_vertex:H1,worldpos_vertex:V1,background_vert:G1,background_frag:W1,backgroundCube_vert:X1,backgroundCube_frag:q1,cube_vert:Y1,cube_frag:Z1,depth_vert:$1,depth_frag:J1,distance_vert:K1,distance_frag:Q1,equirect_vert:j1,equirect_frag:t_,linedashed_vert:e_,linedashed_frag:n_,meshbasic_vert:i_,meshbasic_frag:s_,meshlambert_vert:r_,meshlambert_frag:a_,meshmatcap_vert:o_,meshmatcap_frag:l_,meshnormal_vert:c_,meshnormal_frag:h_,meshphong_vert:u_,meshphong_frag:d_,meshphysical_vert:f_,meshphysical_frag:p_,meshtoon_vert:m_,meshtoon_frag:g_,points_vert:x_,points_frag:__,shadow_vert:y_,shadow_frag:v_,sprite_vert:M_,sprite_frag:b_},Va=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ua(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ji(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:Ds});r.uniforms.tEquirect.value=e;let a=new Ie(s,r),o=e.minFilter;return e.minFilter===Us&&(e.minFilter=en),new br(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Tc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new br(1,10,null),this._boxMesh=new Ie(new ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===zi||t.mapping===rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=y0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=y0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ac(n,t,e){return new Va(n,{minFilter:Us,generateMipmaps:t,type:Jn,colorSpace:ra,depthBuffer:e})}function Cr(n,t,e){return new fi({name:n,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:nn,blending:Ds,depthTest:!1,depthWrite:!1})}function _0(n){return Cr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function y0(n){return Cr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var S_=256,v0=256,E_=512,Tu=class{constructor(t){this._cubeMapGenerator=new Tc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Sc(6/r),16),S_),o=Math.min(2*a,v0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ac(a,!1,!1),i.texture.minFilter=en);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=w_());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===zi||t.mapping===rs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Sc(s),v0),E_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ac(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function w_(){return Cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Et={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},xi={basic:{uniforms:dn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:dn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:dn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:dn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:dn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new It(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:dn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:dn([Et.points,Et.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:dn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:dn([Et.common,Et.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:dn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:dn([Et.sprite,Et.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:dn([Et.common,Et.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:dn([Et.lights,Et.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};xi.physical={uniforms:dn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Ec={r:0,b:0,g:0},T_=new Kt,k0=new $t;k0.set(-1,0,0,0,1,0,0,0,1);function A_(n,t,e,i,s,r){let a=new It(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function _(T){let v=T.isScene===!0?T.background:null;if(v&&v.isTexture){let g=v.mapping;(g===zi||g===rs||g===Pa||g===La)&&T.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=m(T):v=t.get(v)}return v}function m(T){let v=T.background,g=f.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(T,g));let S=T.backgroundBlurriness;if(g.texture!==v||g.version!==v.pmremVersion||g.blurriness!==S){let I=v.image;if(!(I&&(v.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Tu(n)),g.renderTarget=p.fromTexture(v,S,g.renderTarget),g.texture!==v&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),v.addEventListener("dispose",g.onTextureDispose),g.texture=v),g.version=v.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function x(T){let v=!1,g=_(T);g===null?b(a,o):g&&g.isColor&&(b(g,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(T,v){let g=_(v);g&&g.isCubeTexture?(c===void 0&&(c=new Ie(new ji(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:Os(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(T_.makeRotationFromEuler(v.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(k0),c.material.toneMapped=he.getTransfer(g.colorSpace)!==xe,(h!==g||d!==g.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ie(new Oi(2,2),new fi({name:"BackgroundMaterial",uniforms:Os(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=he.getTransfer(g.colorSpace)!==xe,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function b(T,v){T.getRGB(Ec,mu(n)),e.buffers.color.setClear(Ec.r,Ec.g,Ec.b,v,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,v=1){a.set(T),o=v,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,b(a,o)},render:x,addToRenderList:M,dispose:y}}function R_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(P,z,R,D,U){let k=!1,B=d(P,D,R,z);r!==B&&(r=B,c(r.object)),k=f(P,D,R,U),k&&p(P,D,R,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(P,z,R,D),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function d(P,z,R,D){let U=D.wireframe===!0,k=i[z.id];k===void 0&&(k={},i[z.id]=k);let B=P.isInstancedMesh===!0?P.id:0,Y=k[B];Y===void 0&&(Y={},k[B]=Y);let V=Y[R.id];V===void 0&&(V={},Y[R.id]=V);let $=V[U];return $===void 0&&($=u(l()),V[U]=$),$}function u(P){let z=[],R=[],D=[];for(let U=0;U<e;U++)z[U]=0,R[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:R,attributeDivisors:D,object:P,attributes:{},index:null}}function f(P,z,R,D){let U=r.attributes,k=z.attributes,B=0,Y=R.getAttributes();for(let V in Y)if(Y[V].location>=0){let at=U[V],vt=k[V];if(vt===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(vt=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(vt=P.instanceColor)),at===void 0||at.attribute!==vt||vt&&at.data!==vt.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function p(P,z,R,D){let U={},k=z.attributes,B=0,Y=R.getAttributes();for(let V in Y)if(Y[V].location>=0){let at=k[V];at===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(at=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(at=P.instanceColor));let vt={};vt.attribute=at,at&&at.data&&(vt.data=at.data),U[V]=vt,B++}r.attributes=U,r.attributesNum=B,r.index=D}function _(){let P=r.newAttributes;for(let z=0,R=P.length;z<R;z++)P[z]=0}function m(P){x(P,0)}function x(P,z){let R=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;R[P]=1,D[P]===0&&(n.enableVertexAttribArray(P),D[P]=1),U[P]!==z&&(n.vertexAttribDivisor(P,z),U[P]=z)}function M(){let P=r.newAttributes,z=r.enabledAttributes;for(let R=0,D=z.length;R<D;R++)z[R]!==P[R]&&(n.disableVertexAttribArray(R),z[R]=0)}function b(P,z,R,D,U,k,B){B===!0?n.vertexAttribIPointer(P,z,R,U,k):n.vertexAttribPointer(P,z,R,D,U,k)}function y(P,z,R,D){_();let U=D.attributes,k=R.getAttributes(),B=z.defaultAttributeValues;for(let Y in k){let V=k[Y];if(V.location>=0){let $=U[Y];if($===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),$!==void 0){let at=$.normalized,vt=$.itemSize,kt=t.get($);if(kt===void 0)continue;let J=kt.buffer,dt=kt.type,ot=kt.bytesPerElement,Ut=dt===n.INT||dt===n.UNSIGNED_INT||$.gpuType===Hl;if($.isInterleavedBufferAttribute){let Mt=$.data,Ht=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Te=$.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Vt=0;Vt<V.locationSize;Vt++)x(V.location+Vt,Mt.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Vt=0;Vt<V.locationSize;Vt++)m(V.location+Vt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Vt=0;Vt<V.locationSize;Vt++)b(V.location+Vt,vt/V.locationSize,dt,at,Ht*ot,(Te+vt/V.locationSize*Vt)*ot,Ut)}else{if($.isInstancedBufferAttribute){for(let Mt=0;Mt<V.locationSize;Mt++)x(V.location+Mt,$.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Mt=0;Mt<V.locationSize;Mt++)m(V.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Mt=0;Mt<V.locationSize;Mt++)b(V.location+Mt,vt/V.locationSize,dt,at,vt*ot,vt/V.locationSize*Mt*ot,Ut)}}else if(B!==void 0){let at=B[Y];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(V.location,at);break;case 3:n.vertexAttrib3fv(V.location,at);break;case 4:n.vertexAttrib4fv(V.location,at);break;default:n.vertexAttrib1fv(V.location,at)}}}}M()}function T(){I();for(let P in i){let z=i[P];for(let R in z){let D=z[R];for(let U in D){let k=D[U];for(let B in k)h(k[B].object),delete k[B];delete D[U]}}delete i[P]}}function v(P){if(i[P.id]===void 0)return;let z=i[P.id];for(let R in z){let D=z[R];for(let U in D){let k=D[U];for(let B in k)h(k[B].object),delete k[B];delete D[U]}}delete i[P.id]}function g(P){for(let z in i){let R=i[z];for(let D in R){let U=R[D];if(U[P.id]===void 0)continue;let k=U[P.id];for(let B in k)h(k[B].object),delete k[B];delete U[P.id]}}}function S(P){for(let z in i){let R=i[z],D=P.isInstancedMesh===!0?P.id:0,U=R[D];if(U!==void 0){for(let k in U){let B=U[k];for(let Y in B)h(B[Y].object),delete B[Y];delete U[k]}delete R[D],Object.keys(R).length===0&&delete i[z]}}}function I(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function C_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function I_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Kn&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===Jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==wn&&g!==vn&&!S&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,maxSamples:T,samples:v}}function P_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Zn,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,x=n.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,b=M*4,y=x.clippingState||null;l.value=y,y=h(p,u,b,f);for(let T=0;T!==b;++T)y[T]=e[T];x.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let x=f+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<x)&&(m=new Float32Array(x));for(let b=0,y=f;b!==_;++b,y+=4)a.copy(d[b]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var M0=256,L_=3,D_=20,H0=256,V0=16,N_=3,U_=new L,F_=new It,Rc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=U_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(F_));let m=new br(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(M0,Sc(t))}_fromTexture(t,e){t.mapping===zi||t.mapping===rs?this._setSize(t.image.length===0?M0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ac(t,!1,!1),i=Math.log2(t)-L_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ac(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=O_(),this._integrationMaterial=B_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/V0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-N_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(H0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=z_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function O_(){return Cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${H0}u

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
	`)}function B_(){return Cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:V0}},`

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
	`)}function z_(){return Cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${D_}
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
	`)}function k_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Pa||f===La)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new Va(p.height);return _.fromEquirectangularTexture(n,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Pa||f===La,_=f===zi||f===rs;if(p||_){let m=e.get(u),x=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return i===null&&(i=new Rc(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return p&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new Rc(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Pa?u.mapping=zi:f===La&&(u.mapping=rs),u}function l(u){let f=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function H_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ci("WebGLRenderer: "+i+" extension not supported."),s}}}function V_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let M=_!==null?_.count:m.count-1,b=m.count>=65535?xr:gr,y=new b(Math.ceil(M/3)*6,1),T=y.array;if(_!==null){let g=_.array;x=_.version;for(let S=0,I=0;S<M;S+=3){let A=g[S+0],P=g[S+1],z=g[S+2];T[I++]=A,T[I++]=P,T[I++]=P,T[I++]=z,T[I++]=z,T[I++]=A}}else{x=m.version;for(let g=0,S=0;g<M;g+=3){let I=g+0,A=g+1,P=g+2;T[S++]=I,T[S++]=A,T[S++]=A,T[S++]=P,T[S++]=P,T[S++]=I}}y.version=x;let v=r.get(p);v&&t.remove(v),r.set(p,y)}function u(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function G_(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function W_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function X_(n,t,e){let i=new WeakMap,s=new _e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let I=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let y=o.attributes.position.count*b,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let v=new Float32Array(y*T*4*d),g=new la(v,y,T,d);g.type=vn,g.needsUpdate=!0;let S=b*4;for(let A=0;A<d;A++){let P=m[A],z=x[A],R=M[A],D=y*T*4*A;for(let U=0;U<P.count;U++){let k=U*S;f===!0&&(s.fromBufferAttribute(P,U),v[D+k+0]=s.x,v[D+k+1]=s.y,v[D+k+2]=s.z,v[D+k+3]=0),p===!0&&(s.fromBufferAttribute(z,U),v[D+k+4]=s.x,v[D+k+5]=s.y,v[D+k+6]=s.z,v[D+k+7]=0),_===!0&&(s.fromBufferAttribute(R,U),v[D+k+8]=s.x,v[D+k+9]=s.y,v[D+k+10]=s.z,v[D+k+11]=R.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new rt(y,T)},i.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function q_(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Y_={[Yh]:"LINEAR_TONE_MAPPING",[Zh]:"REINHARD_TONE_MAPPING",[$h]:"CINEON_TONE_MAPPING",[Jh]:"ACES_FILMIC_TONE_MAPPING",[Qh]:"AGX_TONE_MAPPING",[jh]:"NEUTRAL_TONE_MAPPING",[Kh]:"CUSTOM_TONE_MAPPING"};function Z_(n,t,e,i,s,r){let a=new Cn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ne;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let d=new Sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ie(h,d),f=new Ca(-1,1,1,-1,0,1),p=null,_=null,m=!1,x,M=null,b=[],y=!1,T=performance.now();this.setSize=function(v,g){a.setSize(v,g),o!==null&&o.setSize(v,g),l!==null&&l.setSize(v,g);for(let S=0;S<b.length;S++){let I=b[S];I.setSize&&I.setSize(v,g)}},this.setEffects=function(v){b=v,y=b.length>0&&b[0].isRenderPass===!0;let g=a.width,S=a.height;b.length>0&&o===null&&(o=new Cn(g,S,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(g,S,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&b.some(A=>A.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ui(g,S),r===!0&&(c.format=mi,c.type=Fs)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let A=0;A<b.length;A++){let P=b[A];P.setSize&&P.setSize(g,S),I&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(v,g){if(m||v.toneMapping===pi&&b.length===0)return!1;if(M=g,g!==null){let S=g.width,I=g.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return y===!1&&v.setRenderTarget(a),x=v.toneMapping,v.toneMapping=pi,!0},this.hasRenderPass=function(){return y},this.end=function(v){v.toneMapping=x,m=!0;let g=performance.now(),S=(g-T)/1e3;T=g;let I=a,A=o;for(let P=0;P<b.length;P++){let z=b[P];z.enabled!==!1&&(z.render(v,A,I,S),z.needsSwap!==!1&&(I=A,A=A===o?l:o))}if(p!==v.outputColorSpace||_!==v.toneMapping){p=v.outputColorSpace,_=v.toneMapping,d.defines={},he.getTransfer(p)===xe&&(d.defines.SRGB_TRANSFER="");let P=Y_[_];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,v.setRenderTarget(M),v.render(u,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var G0=new mn,W0=new Ui(1,1),X0=new da(1),q0=new la,Y0=new ml,Z0=new ua,b0=[],S0=[],E0=new Float32Array(16),w0=new Float32Array(9),T0=new Float32Array(4);function Ir(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=b0[s];if(r===void 0&&(r=new Float32Array(s),b0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Cc(n,t){let e=S0[t];e===void 0&&(e=new Int32Array(t),S0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function $_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function J_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2fv(this.addr,t),Ke(e,t)}}function K_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;n.uniform3fv(this.addr,t),Ke(e,t)}}function Q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4fv(this.addr,t),Ke(e,t)}}function j_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,i))return;T0.set(i),n.uniformMatrix2fv(this.addr,!1,T0),Ke(e,i)}}function ty(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,i))return;w0.set(i),n.uniformMatrix3fv(this.addr,!1,w0),Ke(e,i)}}function ey(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,i))return;E0.set(i),n.uniformMatrix4fv(this.addr,!1,E0),Ke(e,i)}}function ny(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function iy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2iv(this.addr,t),Ke(e,t)}}function sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3iv(this.addr,t),Ke(e,t)}}function ry(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4iv(this.addr,t),Ke(e,t)}}function ay(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2uiv(this.addr,t),Ke(e,t)}}function ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3uiv(this.addr,t),Ke(e,t)}}function cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4uiv(this.addr,t),Ke(e,t)}}function Ic(n){return n.version===0&&(n.compareFunction=hu,n.needsUpdate=!0),n}function hy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ic(W0):r=G0,e.setTexture2D(t||r,s)}function uy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Y0,s)}function dy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ic(X0):r=Z0,e.setTextureCube(t||r,s)}function fy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||q0,s)}function py(n){switch(n){case 5126:return $_;case 35664:return J_;case 35665:return K_;case 35666:return Q_;case 35674:return j_;case 35675:return ty;case 35676:return ey;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return sy;case 35669:case 35673:return ry;case 5125:return ay;case 36294:return oy;case 36295:return ly;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return fy}}function my(n,t){n.uniform1fv(this.addr,t)}function gy(n,t){let e=Ir(t,this.size,2);n.uniform2fv(this.addr,e)}function xy(n,t){let e=Ir(t,this.size,3);n.uniform3fv(this.addr,e)}function _y(n,t){let e=Ir(t,this.size,4);n.uniform4fv(this.addr,e)}function yy(n,t){let e=Ir(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function vy(n,t){let e=Ir(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function My(n,t){let e=Ir(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function by(n,t){n.uniform1iv(this.addr,t)}function Sy(n,t){n.uniform2iv(this.addr,t)}function Ey(n,t){n.uniform3iv(this.addr,t)}function wy(n,t){n.uniform4iv(this.addr,t)}function Ty(n,t){n.uniform1uiv(this.addr,t)}function Ay(n,t){n.uniform2uiv(this.addr,t)}function Ry(n,t){n.uniform3uiv(this.addr,t)}function Cy(n,t){n.uniform4uiv(this.addr,t)}function Iy(n,t,e){let i=this.cache,s=t.length,r=Cc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ic(W0):a=G0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Py(n,t,e){let i=this.cache,s=t.length,r=Cc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Y0,r[a])}function Ly(n,t,e){let i=this.cache,s=t.length,r=Cc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ic(X0):a=Z0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Dy(n,t,e){let i=this.cache,s=t.length,r=Cc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||q0,r[a])}function Ny(n){switch(n){case 5126:return my;case 35664:return gy;case 35665:return xy;case 35666:return _y;case 35674:return yy;case 35675:return vy;case 35676:return My;case 5124:case 35670:return by;case 35667:case 35671:return Sy;case 35668:case 35672:return Ey;case 35669:case 35673:return wy;case 5125:return Ty;case 36294:return Ay;case 36295:return Ry;case 36296:return Cy;case 35678:case 36198:case 36298:case 36306:case 35682:return Iy;case 35679:case 36299:case 36307:return Py;case 35680:case 36300:case 36308:case 36293:return Ly;case 36289:case 36303:case 36311:case 36292:return Dy}}var Au=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=py(e.type)}},Ru=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ny(e.type)}},Cu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Eu=/(\w+)(\])?(\[|\.)?/g;function A0(n,t){n.seq.push(t),n.map[t.id]=t}function Uy(n,t,e){let i=n.name,s=i.length;for(Eu.lastIndex=0;;){let r=Eu.exec(i),a=Eu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){A0(e,c===void 0?new Au(o,n,t):new Ru(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Cu(o),A0(e,d)),e=d}}}var Rr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Uy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function R0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Fy=37297,Oy=0;function By(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var C0=new $t;function zy(n){he._getMatrix(C0,he.workingColorSpace,n);let t=`mat3( ${C0.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case aa:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function I0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+By(n.getShaderSource(t),o)}else return r}function ky(n,t){let e=zy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hy={[Yh]:"Linear",[Zh]:"Reinhard",[$h]:"Cineon",[Jh]:"ACESFilmic",[Qh]:"AgX",[jh]:"Neutral",[Kh]:"Custom"};function Vy(n,t){let e=Hy[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wc=new L;function Gy(){he.getLuminanceCoefficients(wc);let n=wc.x.toFixed(4),t=wc.y.toFixed(4),e=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function Xy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function qy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ha(n){return n!==""}function P0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function L0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Iu(n){return n.replace(Yy,Zy)}function Zy(n,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Iu(e)}var $y=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function D0(n){return n.replace($y,Jy)}function Jy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function N0(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ky={[Ls]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function Qy(n){return Ky[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jy={[rs]:"ENVMAP_MODE_REFRACTION"};function tv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":jy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ev={[zl]:"ENVMAP_BLENDING_MULTIPLY",[Zf]:"ENVMAP_BLENDING_MIX",[$f]:"ENVMAP_BLENDING_ADD"};function nv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ev[n.combine]||"ENVMAP_BLENDING_NONE"}function iv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Qy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=tv(e),d=nv(e),u=Wy(e),f=Xy(r),p=s.createProgram(),_,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ha).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ha).join(`
`),m.length>0&&(m+=`
`)):(_=[N0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),m=[N0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?ee.tonemapping_pars_fragment:"",e.toneMapping!==pi?Vy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,ky("linearToOutputTexel",e.outputColorSpace),Gy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ha).join(`
`)),a=Iu(a),a=P0(a,e),a=L0(a,e),o=Iu(o),o=P0(o,e),o=L0(o,e),a=D0(a),o=D0(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=x+_+a,b=x+m+o,y=R0(s,s.VERTEX_SHADER,M),T=R0(s,s.FRAGMENT_SHADER,b);s.attachShader(p,y),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function v(A){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(y)||"",R=s.getShaderInfoLog(T)||"",D=P.trim(),U=z.trim(),k=R.trim(),B=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,T);else{let V=I0(s,y,"vertex"),$=I0(s,T,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+V+`
`+$)}else D!==""?qt("WebGLProgram: Program Info Log:",D):(U===""||k==="")&&(Y=!1);Y&&(A.diagnostics={runnable:B,programLog:D,vertexShader:{log:U,prefix:_},fragmentShader:{log:k,prefix:m}})}s.deleteShader(y),s.deleteShader(T),g=new Rr(s,p),S=qy(s,p)}let g;this.getUniforms=function(){return g===void 0&&v(this),g};let S;this.getAttributes=function(){return S===void 0&&v(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,Fy)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Oy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}var sv=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Lu(t),e.set(t,i)),i}},Lu=class{constructor(t){this.id=sv++,this.code=t,this.usedTimes=0}};function rv(n){return n===as||n===Oa||n===Ba}function av(n,t,e,i,s,r){let a=new fr,o=new Pu,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,S,I,A,P,z){let R=A.fog,D=P.geometry,U=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=t.get(g.envMap||U,k),Y=u[g.type],V=i.precision;g.precision!==null&&(V=i.getMaxPrecision(g.precision),V!==g.precision&&qt("WebGLProgram.getParameters:",g.precision,"not supported, using",V,"instead."));let $=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,at=$!==void 0?$.length:0,vt=0;D.morphAttributes.position!==void 0&&(vt=1),D.morphAttributes.normal!==void 0&&(vt=2),D.morphAttributes.color!==void 0&&(vt=3);let kt,J,dt,ot;if(Y){let St=xi[Y];kt=St.vertexShader,J=St.fragmentShader}else{kt=g.vertexShader,J=g.fragmentShader;let St=o.getVertexShaderStage(g),te=o.getFragmentShaderStage(g);o.update(g,St,te),dt=St.id,ot=te.id}let Ut=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),Ht=P.isInstancedMesh===!0,Te=P.isBatchedMesh===!0,Vt=!!g.map,ne=!!g.matcap,de=!!B,tt=de&&B.isPMREMTexture===!0,ft=!!g.aoMap,ct=!!g.lightMap,Tt=!!g.bumpMap&&g.wireframe===!1,_t=!!g.normalMap,Jt=!!g.displacementMap,Ot=!!g.emissiveMap,re=!!g.metalnessMap,le=!!g.roughnessMap,me=g.anisotropy>0,O=g.clearcoat>0,Ve=g.diffuseRoughness>0,ae=g.dispersion>0,be=g.retroreflectivity>0,ht=g.iridescence>0,Ue=g.sheen>0,Gt=g.transmission>0,Zt=me&&!!g.anisotropyMap,C=O&&!!g.clearcoatMap,E=O&&!!g.clearcoatNormalMap,G=O&&!!g.clearcoatRoughnessMap,nt=Ve&&!!g.diffuseRoughnessMap,j=ht&&!!g.iridescenceMap,ut=ht&&!!g.iridescenceThicknessMap,mt=Ue&&!!g.sheenColorMap,K=Ue&&!!g.sheenRoughnessMap,Q=!!g.specularMap,pt=!!g.specularColorMap,At=!!g.specularIntensityMap,N=Gt&&!!g.transmissionMap,Z=Gt&&!!g.thicknessMap,it=!!g.gradientMap,lt=!!g.alphaMap,yt=g.alphaTest>0,bt=!!g.alphaHash,Xt=!!g.extensions,st=pi;g.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(st=n.toneMapping);let jt=tt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Nt={shaderID:Y,shaderType:g.type,shaderName:g.name,vertexShader:kt,fragmentShader:J,defines:g.defines,customVertexShaderID:dt,customFragmentShaderID:ot,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:V,batching:Te,batchingColor:Te&&P._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&P.instanceColor!==null,instancingMorph:Ht&&P.morphTexture!==null,outputColorSpace:Ut===null?n.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Vt,matcap:ne,envMap:de,envMapMode:de&&B.mapping,envMapPMREM:tt,envMapMaxLod:tt?jt.length-1:null,envMapSize:tt?jt[0].width:null,aoMap:ft,lightMap:ct,bumpMap:Tt,normalMap:_t,displacementMap:Jt,emissiveMap:Ot,normalMapObjectSpace:_t&&g.normalMapType===Qf,normalMapTangentSpace:_t&&g.normalMapType===za,packedNormalMap:_t&&g.normalMapType===za&&rv(g.normalMap.format),metalnessMap:re,roughnessMap:le,anisotropy:me,anisotropyMap:Zt,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:Ve,diffuseRoughnessMap:nt,dispersion:ae,retroreflection:be,iridescence:ht,iridescenceMap:j,iridescenceThicknessMap:ut,sheen:Ue,sheenColorMap:mt,sheenRoughnessMap:K,specularMap:Q,specularColorMap:pt,specularIntensityMap:At,transmission:Gt,transmissionMap:N,thicknessMap:Z,gradientMap:it,opaque:g.transparent===!1&&g.blending===Er&&g.alphaToCoverage===!1,alphaMap:lt,alphaTest:yt,alphaHash:bt,combine:g.combine,mapUv:Vt&&f(g.map.channel),aoMapUv:ft&&f(g.aoMap.channel),lightMapUv:ct&&f(g.lightMap.channel),bumpMapUv:Tt&&f(g.bumpMap.channel),normalMapUv:_t&&f(g.normalMap.channel),displacementMapUv:Jt&&f(g.displacementMap.channel),emissiveMapUv:Ot&&f(g.emissiveMap.channel),metalnessMapUv:re&&f(g.metalnessMap.channel),roughnessMapUv:le&&f(g.roughnessMap.channel),anisotropyMapUv:Zt&&f(g.anisotropyMap.channel),clearcoatMapUv:C&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(g.sheenRoughnessMap.channel),specularMapUv:Q&&f(g.specularMap.channel),specularColorMapUv:pt&&f(g.specularColorMap.channel),specularIntensityMapUv:At&&f(g.specularIntensityMap.channel),transmissionMapUv:N&&f(g.transmissionMap.channel),thicknessMapUv:Z&&f(g.thicknessMap.channel),alphaMapUv:lt&&f(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(_t||me),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(Vt||lt),fog:!!R,useFog:g.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&_t===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Mt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:vt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:Vt&&g.map.isVideoTexture===!0&&he.getTransfer(g.map.colorSpace)===xe,decodeVideoTextureEmissive:Ot&&g.emissiveMap.isVideoTexture===!0&&he.getTransfer(g.emissiveMap.colorSpace)===xe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===En,flipSided:g.side===nn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Xt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&g.extensions.multiDraw===!0||Te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function _(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)S.push(I),S.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(m(S,g),x(S,g)),S.push(g.customProgramCacheKey),S.join()}function m(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function x(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let S=u[g.type],I;if(S){let A=xi[S];I=m0.clone(A.uniforms)}else I=g.uniforms;return I}function b(g,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new iv(n,S,g,s),c.push(I),h.set(S,I)),I}function y(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function v(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:M,acquireProgram:b,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:v}}function ov(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function lv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function U0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function F0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,_,m,x){let M=n[t];return M===void 0?(M={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:x},n[t]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=p,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=m,M.group=x),t++,M}function l(u,f,p,_,m,x,M){M.reversedDepth===!0&&(m=-m);let b=o(u,f,p,_,m,x);p.transmission>0?i.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(u,f,p,_,m,x){let M=o(u,f,p,_,m,x);p.transmission>0?i.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,f){e.length>1&&e.sort(u||lv),i.length>1&&i.sort(f||U0),s.length>1&&s.sort(f||U0)}function d(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function cv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new F0,n.set(i,[a])):s>=r.length?(a=new F0,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function hv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new It};break;case"SpotLight":e={position:new L,direction:new L,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function uv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var dv=0;function fv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function pv(n){let t=new hv,e=uv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new Kt,a=new Kt;function o(c){let h=0,d=0,u=0,f=0,p=0,_=0,m=0,x=0,M=0,b=0,y=0,T=0,v=0,g=0,S=0,I=0;c.sort(fv);for(let P=0,z=c.length;P<z;P++){let R=c[P],D=R.color,U=R.intensity,k=R.distance,B=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===as?B=R.shadow.map.texture:B=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=D.r*U,d+=D.g*U,u+=D.b*U;else if(R.isSunLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let V=R.shadow,$=e.get(R);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[p]=$,i.sunShadowMap[p]=B;let at=V.getViewportCount();for(let vt=0;vt<at;vt++)i.sunShadowMatrix[_+vt]=V.getMatrix(vt),i.sunShadowCascade[_+vt]=V._cascadeData[vt];_+=at,p++}i.sun[f]=Y,f++}else if(R.isDirectionalLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let V=R.shadow,$=e.get(R);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=B,i.directionalShadowMatrix[m]=R.shadow.matrix,T++}i.directional[m]=Y,m++}else if(R.isSpotLight){let Y=t.get(R);Y.position.setFromMatrixPosition(R.matrixWorld),Y.color.copy(D).multiplyScalar(U),Y.distance=k,Y.coneCos=Math.cos(R.angle),Y.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Y.decay=R.decay,i.spot[M]=Y;let V=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,V.updateMatrices(R),R.castShadow&&I++),i.spotLightMatrix[M]=V.matrix,R.castShadow){let $=e.get(R);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,i.spotShadow[M]=$,i.spotShadowMap[M]=B,g++}M++}else if(R.isRectAreaLight){let Y=t.get(R);Y.color.copy(D).multiplyScalar(U),Y.halfWidth.set(R.width*.5,0,0),Y.halfHeight.set(0,R.height*.5,0),i.rectArea[b]=Y,b++}else if(R.isPointLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),Y.distance=R.distance,Y.decay=R.decay,R.castShadow){let V=R.shadow,$=e.get(R);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,$.shadowCameraNear=V.camera.near,$.shadowCameraFar=V.camera.far,i.pointShadow[x]=$,i.pointShadowMap[x]=B,i.pointShadowMatrix[x]=R.shadow.matrix,v++}i.point[x]=Y,x++}else if(R.isHemisphereLight){let Y=t.get(R);Y.skyColor.copy(R.color).multiplyScalar(U),Y.groundColor.copy(R.groundColor).multiplyScalar(U),i.hemi[y]=Y,y++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let A=i.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==x||A.spotLength!==M||A.rectAreaLength!==b||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==T||A.numPointShadows!==v||A.numSpotShadows!==g||A.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=m,i.spot.length=M,i.rectArea.length=b,i.point.length=x,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-I,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=I,A.sunLength=f,A.directionalLength=m,A.pointLength=x,A.spotLength=M,A.rectAreaLength=b,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=T,A.numPointShadows=v,A.numSpotShadows=g,A.numSpotMaps=S,i.version=dv++)}function l(c,h){let d=0,u=0,f=0,p=0,_=0,m=0,x=h.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let y=c[M];if(y.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(x),d++}else if(y.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),u++}else if(y.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),p++}else if(y.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(y.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:i}}function O0(n){let t=new pv(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function mv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new O0(n),t.set(s,[o])):r>=a.length?(o=new O0(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xv=`uniform sampler2D shadow_pass;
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
}`,_v=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],yv=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],B0=new Kt,ka=new L,wu=new L;function vv(n,t,e){let i=new Qi,s=new rt,r=new rt,a=new _e,o=new El,l=new wl,c={},h=e.maxTextureSize,d={[ss]:nn,[nn]:ss,[En]:En},u=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:gv,fragmentShader:xv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ne;p.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ie(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ls;let x=this.type;this.render=function(v,g,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===Cf&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ls);let I=n.getRenderTarget(),A=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Ds),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let R=x!==this.type;R&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(U=>U.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,U=v.length;D<U;D++){let k=v[D],B=k.shadow;if(B===void 0){qt("WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Y=B.getFrameExtents();s.multiply(Y),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,B.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=V,B.map===null||R===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Sr){if(k.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Cn(s.x,s.y,{format:as,type:Jn,minFilter:en,magFilter:en,generateMipmaps:!1}),B.map.texture.name=k.name+".shadowMap",B.map.depthTexture=new Ui(s.x,s.y,vn),B.map.depthTexture.name=k.name+".shadowMapDepth",B.map.depthTexture.format=hi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ce,B.map.depthTexture.magFilter=Ce}else k.isPointLight?(B.map=new Va(s.x),B.map.depthTexture=new da(s.x,$n)):(B.map=new Cn(s.x,s.y),B.map.depthTexture=new Ui(s.x,s.y,$n)),B.map.depthTexture.name=k.name+".shadowMap",B.map.depthTexture.format=hi,this.type===Ls?(B.map.depthTexture.compareFunction=V?cu:lu,B.map.depthTexture.minFilter=en,B.map.depthTexture.magFilter=en):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ce,B.map.depthTexture.magFilter=Ce);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let $=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();k.isPointLight!==!0&&B.updateMatrices(k,S);let at=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let vt=0;vt<$;vt++){let kt=B.getCamera(vt);if(k.isPointLight){let J=B.camera,dt=B.matrix,ot=k.distance||J.far;ot!==J.far&&(J.far=ot,J.updateProjectionMatrix()),ka.setFromMatrixPosition(k.matrixWorld),J.position.copy(ka),wu.copy(J.position),wu.add(_v[vt]),J.up.copy(yv[vt]),J.lookAt(wu),J.updateMatrixWorld(),dt.makeTranslation(-ka.x,-ka.y,-ka.z),B0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),B._frustum.setFromProjectionMatrix(B0,J.coordinateSystem,J.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,vt),n.clear();else{vt===0&&(n.setRenderTarget(B.map),n.clear());let J=B.getViewport(vt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),z.viewport(a)}i=B.getFrustum(vt),y(g,S,kt,k,at,this.type)}B.isPointLightShadow!==!0&&this.type===Sr&&M(B,S),B.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(I,A,P)};function M(v,g){let S=t.update(_);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new Cn(s.x,s.y,{format:as,type:Jn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(g,null,S,u,_,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(g,null,S,f,_,null)}function b(v,g,S,I){let A=null,P=S.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(P!==void 0)A=P;else if(A=S.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let z=A.uuid,R=g.uuid,D=c[z];D===void 0&&(D={},c[z]=D);let U=D[R];U===void 0&&(U=A.clone(),D[R]=U,g.addEventListener("dispose",T)),A=U}if(A.visible=g.visible,A.wireframe=g.wireframe,I===Sr?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:d[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let z=n.properties.get(A);z.light=S}return A}function y(v,g,S,I,A,P){if(v.visible===!1)return;if(v.layers.test(A)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&P===Sr)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,v.matrixWorld);let D=t.update(v),U=v.material;if(Array.isArray(U)){let k=D.groups;for(let B=0,Y=k.length;B<Y;B++){let V=k[B],$=U[V.materialIndex];if($&&$.visible){let at=b(v,$,I,P);v.onBeforeShadow(n,v,g,S,D,at,V),n.renderBufferDirect(S,null,D,at,v,V),v.onAfterShadow(n,v,g,S,D,at,V)}}}else if(U.visible){let k=b(v,U,I,P);v.onBeforeShadow(n,v,g,S,D,k,null),n.renderBufferDirect(S,null,D,k,v,null),v.onAfterShadow(n,v,g,S,D,k,null)}}let R=v.children;for(let D=0,U=R.length;D<U;D++)y(R[D],g,S,I,A,P)}function T(v){v.target.removeEventListener("dispose",T);for(let S in c){let I=c[S],A=v.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function Mv(n,t){function e(){let N=!1,Z=new _e,it=null,lt=new _e(0,0,0,0);return{setMask:function(yt){it!==yt&&!N&&(n.colorMask(yt,yt,yt,yt),it=yt)},setLocked:function(yt){N=yt},setClear:function(yt,bt,Xt,st,jt){jt===!0&&(yt*=st,bt*=st,Xt*=st),Z.set(yt,bt,Xt,st),lt.equals(Z)===!1&&(n.clearColor(yt,bt,Xt,st),lt.copy(Z))},reset:function(){N=!1,it=null,lt.set(-1,0,0,0)}}}function i(){let N=!1,Z=!1,it=null,lt=null,yt=null;return{setReversed:function(bt){if(Z!==bt){let Xt=t.get("EXT_clip_control");bt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),Z=bt;let st=yt;yt=null,this.setClear(st)}},getReversed:function(){return Z},setTest:function(bt){bt?Mt(n.DEPTH_TEST):Ht(n.DEPTH_TEST)},setMask:function(bt){it!==bt&&!N&&(n.depthMask(bt),it=bt)},setFunc:function(bt){if(Z&&(bt=c0[bt]),lt!==bt){switch(bt){case il:n.depthFunc(n.NEVER);break;case sl:n.depthFunc(n.ALWAYS);break;case rl:n.depthFunc(n.LESS);break;case cr:n.depthFunc(n.LEQUAL);break;case al:n.depthFunc(n.EQUAL);break;case ol:n.depthFunc(n.GEQUAL);break;case ll:n.depthFunc(n.GREATER);break;case cl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=bt}},setLocked:function(bt){N=bt},setClear:function(bt){yt!==bt&&(yt=bt,Z&&(bt=1-bt),n.clearDepth(bt))},reset:function(){N=!1,it=null,lt=null,yt=null,Z=!1}}}function s(){let N=!1,Z=null,it=null,lt=null,yt=null,bt=null,Xt=null,st=null,jt=null;return{setTest:function(Nt){N||(Nt?Mt(n.STENCIL_TEST):Ht(n.STENCIL_TEST))},setMask:function(Nt){Z!==Nt&&!N&&(n.stencilMask(Nt),Z=Nt)},setFunc:function(Nt,St,te){(it!==Nt||lt!==St||yt!==te)&&(n.stencilFunc(Nt,St,te),it=Nt,lt=St,yt=te)},setOp:function(Nt,St,te){(bt!==Nt||Xt!==St||st!==te)&&(n.stencilOp(Nt,St,te),bt=Nt,Xt=St,st=te)},setLocked:function(Nt){N=Nt},setClear:function(Nt){jt!==Nt&&(n.clearStencil(Nt),jt=Nt)},reset:function(){N=!1,Z=null,it=null,lt=null,yt=null,bt=null,Xt=null,st=null,jt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],_=null,m=!1,x=null,M=null,b=null,y=null,T=null,v=null,g=null,S=new It(0,0,0),I=0,A=!1,P=null,z=null,R=null,D=null,U=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Y=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=Y>=2);let $=null,at={},vt=n.getParameter(n.SCISSOR_BOX),kt=n.getParameter(n.VIEWPORT),J=new _e().fromArray(vt),dt=new _e().fromArray(kt);function ot(N,Z,it,lt){let yt=new Uint8Array(4),bt=n.createTexture();n.bindTexture(N,bt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xt=0;Xt<it;Xt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(Z+Xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return bt}let Ut={};Ut[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),Ut[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ut[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(n.DEPTH_TEST),a.setFunc(cr),_t(!1),Jt(Hh),Mt(n.CULL_FACE),ct(Ds);function Mt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Ht(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Te(N,Z){return N===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Z&&u[n.READ_FRAMEBUFFER]===Z?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Z),u[n.DRAW_FRAMEBUFFER]=Z,u[n.READ_FRAMEBUFFER]=Z,!0):u[N]===Z?!1:(n.bindFramebuffer(N,Z),u[N]=Z,!0)}function Vt(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),u[N]||null}function ne(N,Z){let it=p,lt=!1;if(N){it=f.get(Z),it===void 0&&(it=[],f.set(Z,it));let yt=N.textures;if(it.length!==yt.length||it[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,Xt=yt.length;bt<Xt;bt++)it[bt]=n.COLOR_ATTACHMENT0+bt;it.length=yt.length,lt=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,lt=!0);lt&&n.drawBuffers(it)}function de(N){return _!==N?(n.useProgram(N),_=N,!0):!1}let tt={[Ns]:n.FUNC_ADD,[Pf]:n.FUNC_SUBTRACT,[Lf]:n.FUNC_REVERSE_SUBTRACT};tt[Df]=n.MIN,tt[Nf]=n.MAX;let ft={[Uf]:n.ZERO,[Ff]:n.ONE,[Of]:n.SRC_COLOR,[Xh]:n.SRC_ALPHA,[Gf]:n.SRC_ALPHA_SATURATE,[Hf]:n.DST_COLOR,[zf]:n.DST_ALPHA,[Bf]:n.ONE_MINUS_SRC_COLOR,[qh]:n.ONE_MINUS_SRC_ALPHA,[Vf]:n.ONE_MINUS_DST_COLOR,[kf]:n.ONE_MINUS_DST_ALPHA,[Wf]:n.CONSTANT_COLOR,[Xf]:n.ONE_MINUS_CONSTANT_COLOR,[qf]:n.CONSTANT_ALPHA,[Yf]:n.ONE_MINUS_CONSTANT_ALPHA};function ct(N,Z,it,lt,yt,bt,Xt,st,jt,Nt){if(N===Ds){m===!0&&(Ht(n.BLEND),m=!1);return}if(m===!1&&(Mt(n.BLEND),m=!0),N!==If){if(N!==x||Nt!==A){if((M!==Ns||T!==Ns)&&(n.blendEquation(n.FUNC_ADD),M=Ns,T=Ns),Nt)switch(N){case Er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vh:n.blendFunc(n.ONE,n.ONE);break;case Gh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Wt("WebGLState: Invalid blending: ",N);break}else switch(N){case Er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gh:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wh:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",N);break}b=null,y=null,v=null,g=null,S.set(0,0,0),I=0,x=N,A=Nt}return}yt=yt||Z,bt=bt||it,Xt=Xt||lt,(Z!==M||yt!==T)&&(n.blendEquationSeparate(tt[Z],tt[yt]),M=Z,T=yt),(it!==b||lt!==y||bt!==v||Xt!==g)&&(n.blendFuncSeparate(ft[it],ft[lt],ft[bt],ft[Xt]),b=it,y=lt,v=bt,g=Xt),(st.equals(S)===!1||jt!==I)&&(n.blendColor(st.r,st.g,st.b,jt),S.copy(st),I=jt),x=N,A=!1}function Tt(N,Z){N.side===En?Ht(n.CULL_FACE):Mt(n.CULL_FACE);let it=N.side===nn;Z&&(it=!it),_t(it),N.blending===Er&&N.transparent===!1?ct(Ds):ct(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let lt=N.stencilWrite;o.setTest(lt),lt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),re(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):Ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function _t(N){P!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),P=N)}function Jt(N){N!==Af?(Mt(n.CULL_FACE),N!==z&&(N===Hh?n.cullFace(n.BACK):N===Rf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ht(n.CULL_FACE),z=N}function Ot(N){N!==R&&(B&&n.lineWidth(N),R=N)}function re(N,Z,it){N?(Mt(n.POLYGON_OFFSET_FILL),(D!==Z||U!==it)&&(D=Z,U=it,a.getReversed()&&(Z=-Z,it=-it),n.polygonOffset(Z,it))):Ht(n.POLYGON_OFFSET_FILL)}function le(N){N?Mt(n.SCISSOR_TEST):Ht(n.SCISSOR_TEST)}function me(N){N===void 0&&(N=n.TEXTURE0+k-1),$!==N&&(n.activeTexture(N),$=N)}function O(N,Z,it){it===void 0&&($===null?it=n.TEXTURE0+k-1:it=$);let lt=at[it];lt===void 0&&(lt={type:void 0,texture:void 0},at[it]=lt),(lt.type!==N||lt.texture!==Z)&&($!==it&&(n.activeTexture(it),$=it),n.bindTexture(N,Z||Ut[N]),lt.type=N,lt.texture=Z)}function Ve(){let N=at[$];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ae(){try{n.compressedTexImage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function be(){try{n.compressedTexImage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function ht(){try{n.texSubImage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function Ue(){try{n.texSubImage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function Gt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function Zt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function C(){try{n.texStorage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function E(){try{n.texStorage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function G(){try{n.texImage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function nt(){try{n.texImage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function j(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function ut(N,Z){d[N]!==Z&&(n.pixelStorei(N,Z),d[N]=Z)}function mt(N){J.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function K(N){dt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),dt.copy(N))}function Q(N,Z){let it=c.get(Z);it===void 0&&(it=new WeakMap,c.set(Z,it));let lt=it.get(N);lt===void 0&&(lt=n.getUniformBlockIndex(Z,N.name),n.uniformBlockBinding(Z,lt,lt),it.set(N,lt))}function pt(N,Z,it){let yt=c.get(Z).get(N);l[yt]!==it&&(n.bindBufferBase(n.UNIFORM_BUFFER,yt,it),l[yt]=it)}function At(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,at={},u={},l={},f=new WeakMap,p=[],_=null,m=!1,x=null,M=null,b=null,y=null,T=null,v=null,g=null,S=new It(0,0,0),I=0,A=!1,P=null,z=null,R=null,D=null,U=null,J.set(0,0,n.canvas.width,n.canvas.height),dt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Ht,bindFramebuffer:Te,getBoundFramebuffer:Vt,drawBuffers:ne,useProgram:de,setBlending:ct,setMaterial:Tt,setFlipSided:_t,setCullFace:Jt,setLineWidth:Ot,setPolygonOffset:re,setScissorTest:le,activeTexture:me,bindTexture:O,unbindTexture:Ve,compressedTexImage2D:ae,compressedTexImage3D:be,texImage2D:G,texImage3D:nt,pixelStorei:ut,getParameter:j,updateUBOMapping:Q,uniformBlockBinding:pt,texStorage2D:C,texStorage3D:E,texSubImage2D:ht,texSubImage3D:Ue,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Zt,scissor:mt,viewport:K,reset:At}}function bv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,E){return m?new OffscreenCanvas(C,E):oa("canvas")}function M(C,E,G){let nt=1,j=Zt(C);if((j.width>G||j.height>G)&&(nt=G/Math.max(j.width,j.height)),nt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ut=Math.floor(nt*j.width),mt=Math.floor(nt*j.height);u===void 0&&(u=x(ut,mt));let K=E?x(ut,mt):u;return K.width=ut,K.height=mt,K.getContext("2d").drawImage(C,0,0,ut,mt),qt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ut+"x"+mt+")."),K}else return"data"in C&&qt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function b(C){return C.type===vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){n.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(C,E,G,nt,j,ut=!1){if(C!==null){if(n[C]!==void 0)return n[C];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let mt;nt&&(mt=t.get("EXT_texture_norm16"),mt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=E;if(E===n.RED&&(G===n.FLOAT&&(K=n.R32F),G===n.HALF_FLOAT&&(K=n.R16F),G===n.UNSIGNED_BYTE&&(K=n.R8),G===n.UNSIGNED_SHORT&&mt&&(K=mt.R16_EXT),G===n.SHORT&&mt&&(K=mt.R16_SNORM_EXT)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.R8UI),G===n.UNSIGNED_SHORT&&(K=n.R16UI),G===n.UNSIGNED_INT&&(K=n.R32UI),G===n.BYTE&&(K=n.R8I),G===n.SHORT&&(K=n.R16I),G===n.INT&&(K=n.R32I)),E===n.RG&&(G===n.FLOAT&&(K=n.RG32F),G===n.HALF_FLOAT&&(K=n.RG16F),G===n.UNSIGNED_BYTE&&(K=n.RG8),G===n.UNSIGNED_SHORT&&mt&&(K=mt.RG16_EXT),G===n.SHORT&&mt&&(K=mt.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RG8UI),G===n.UNSIGNED_SHORT&&(K=n.RG16UI),G===n.UNSIGNED_INT&&(K=n.RG32UI),G===n.BYTE&&(K=n.RG8I),G===n.SHORT&&(K=n.RG16I),G===n.INT&&(K=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGB8UI),G===n.UNSIGNED_SHORT&&(K=n.RGB16UI),G===n.UNSIGNED_INT&&(K=n.RGB32UI),G===n.BYTE&&(K=n.RGB8I),G===n.SHORT&&(K=n.RGB16I),G===n.INT&&(K=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),G===n.UNSIGNED_INT&&(K=n.RGBA32UI),G===n.BYTE&&(K=n.RGBA8I),G===n.SHORT&&(K=n.RGBA16I),G===n.INT&&(K=n.RGBA32I)),E===n.RGB&&(G===n.UNSIGNED_SHORT&&mt&&(K=mt.RGB16_EXT),G===n.SHORT&&mt&&(K=mt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),E===n.RGBA){let Q=ut?aa:he.getTransfer(j);G===n.FLOAT&&(K=n.RGBA32F),G===n.HALF_FLOAT&&(K=n.RGBA16F),G===n.UNSIGNED_BYTE&&(K=Q===xe?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&mt&&(K=mt.RGBA16_EXT),G===n.SHORT&&mt&&(K=mt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function g(C,E){let G;return C?E===null||E===$n||E===Fs?G=n.DEPTH24_STENCIL8:E===vn?G=n.DEPTH32F_STENCIL8:E===wr&&(G=n.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===$n||E===Fs?G=n.DEPTH_COMPONENT24:E===vn?G=n.DEPTH_COMPONENT32F:E===wr&&(G=n.DEPTH_COMPONENT16),G}function S(C,E){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ce&&C.minFilter!==en?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function I(C){let E=new WeakRef(C);i.get(C).__ref=E,p.add(E),_.register(C,E,E)}function A(C){let E=i.get(C).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function P(C){R(C.target)}function z(C){D(C.target)}function R(C){C.removeEventListener("dispose",P),A(C),k(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function D(C){C.removeEventListener("dispose",z),A(C),Y(C)}function U(){for(let C of p){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):R(E))}p.clear(),d.clear()}function k(C){let E=i.get(C);if(E.__webglInit===void 0)return;let G=C.source,nt=f.get(G);if(nt){let j=nt[E.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(C),Object.keys(nt).length===0&&f.delete(G)}i.remove(C)}function B(C){let E=i.get(C);n.deleteTexture(E.__webglTexture);let G=C.source,nt=f.get(G);delete nt[E.__cacheKey],a.memory.textures--}function Y(C){let E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&R(G),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(E.__webglFramebuffer[j]))for(let ut=0;ut<E.__webglFramebuffer[j].length;ut++)n.deleteFramebuffer(E.__webglFramebuffer[j][ut]);else n.deleteFramebuffer(E.__webglFramebuffer[j]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[j])}else{if(Array.isArray(E.__webglFramebuffer))for(let j=0;j<E.__webglFramebuffer.length;j++)n.deleteFramebuffer(E.__webglFramebuffer[j]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let j=0;j<E.__webglColorRenderbuffer.length;j++)E.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[j]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let nt=C.textures;for(let j=0,ut=nt.length;j<ut;j++){let mt=i.get(nt[j]);mt.__webglTexture&&(n.deleteTexture(mt.__webglTexture),a.memory.textures--),i.remove(nt[j])}i.remove(C)}let V=0;function $(){V=0}function at(){return V}function vt(C){V=C}function kt(){let C=V;return C>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function J(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function dt(C,E){let G=i.get(C);if(C.isVideoTexture&&Ue(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let nt=C.image;if(nt===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(G,C,E);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function ot(C,E){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){ct(G,C,E);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function Ut(C,E){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){ct(G,C,E);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function Mt(C,E){let G=i.get(C);if(C.version>0&&G.__version!==C.version){Tt(G,C,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}let Ht={[ia]:n.REPEAT,[li]:n.CLAMP_TO_EDGE,[hl]:n.MIRRORED_REPEAT},Te={[Ce]:n.NEAREST,[kl]:n.NEAREST_MIPMAP_NEAREST,[eu]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[Jf]:n.LINEAR_MIPMAP_NEAREST,[Us]:n.LINEAR_MIPMAP_LINEAR},Vt={[t0]:n.NEVER,[hu]:n.ALWAYS,[e0]:n.LESS,[lu]:n.LEQUAL,[n0]:n.EQUAL,[cu]:n.GEQUAL,[i0]:n.GREATER,[s0]:n.NOTEQUAL};function ne(C,E){let G=E.magFilter,nt=E.minFilter;if(E.type===vn&&E.format!==hi&&E.format!==mi&&t.has("OES_texture_float_linear")===!1&&((G!==Ce||nt!==Ce&&nt!==kl)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Ce,nt=nt!==Ce&&nt!==en&&E.mipmaps.length>0?kl:Ce),n.texParameteri(C,n.TEXTURE_WRAP_S,Ht[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ht[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ht[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Te[G]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Te[nt]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Vt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ce||E.minFilter!==eu&&E.minFilter!==Us||E.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function de(C,E){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",P),I(E));let nt=E.source,j=f.get(nt);j===void 0&&(j={},f.set(nt,j));let ut=J(E);if(ut!==C.__cacheKey){j[ut]===void 0&&(j[ut]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),j[ut].usedTimes++;let mt=j[C.__cacheKey];mt!==void 0&&(j[C.__cacheKey].usedTimes--,mt.usedTimes===0&&B(E)),C.__cacheKey=ut,C.__webglTexture=j[ut].texture}return G}function tt(C,E,G){return Math.floor(Math.floor(C/G)/E)}function ft(C,E,G,nt){let ut=C.updateRanges;if(ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,G,nt,E.data);else{ut.sort((At,N)=>At.start-N.start);let mt=0;for(let At=1;At<ut.length;At++){let N=ut[mt],Z=ut[At],it=N.start+N.count,lt=tt(Z.start,E.width,4),yt=tt(N.start,E.width,4);Z.start<=it+1&&lt===yt&&tt(Z.start+Z.count-1,E.width,4)===lt?N.count=Math.max(N.count,Z.start+Z.count-N.start):(++mt,ut[mt]=Z)}ut.length=mt+1;let K=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let At=0,N=ut.length;At<N;At++){let Z=ut[At],it=Math.floor(Z.start/4),lt=Math.ceil(Z.count/4),yt=it%E.width,bt=Math.floor(it/E.width),Xt=lt,st=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(n.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(n.TEXTURE_2D,0,yt,bt,Xt,st,G,nt,E.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,K),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,pt)}}function ct(C,E,G){let nt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(nt=n.TEXTURE_3D);let j=de(C,E),ut=E.source;e.bindTexture(nt,C.__webglTexture,n.TEXTURE0+G);let mt=i.get(ut);if(ut.version!==mt.__version||j===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let st=he.getPrimaries(he.workingColorSpace),jt=E.colorSpace===Qn?null:he.getPrimaries(E.colorSpace),Nt=E.colorSpace===Qn||st===jt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=M(E.image,!1,s.maxTextureSize);Q=Gt(E,Q);let pt=r.convert(E.format,E.colorSpace),At=r.convert(E.type),N=v(E.internalFormat,pt,At,E.normalized,E.colorSpace,E.isVideoTexture);ne(nt,E);let Z,it=E.mipmaps,lt=E.isVideoTexture!==!0,yt=mt.__version===void 0||j===!0,bt=ut.dataReady,Xt=S(E,Q);if(E.isDepthTexture)N=g(E.format===mi,E.type),yt&&(lt?e.texStorage2D(n.TEXTURE_2D,1,N,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,N,Q.width,Q.height,0,pt,At,null));else if(E.isDataTexture)if(it.length>0){lt&&yt&&e.texStorage2D(n.TEXTURE_2D,Xt,N,it[0].width,it[0].height);for(let st=0,jt=it.length;st<jt;st++)Z=it[st],lt?bt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Z.width,Z.height,pt,At,Z.data):e.texImage2D(n.TEXTURE_2D,st,N,Z.width,Z.height,0,pt,At,Z.data);E.generateMipmaps=!1}else lt?(yt&&e.texStorage2D(n.TEXTURE_2D,Xt,N,Q.width,Q.height),bt&&ft(E,Q,pt,At)):e.texImage2D(n.TEXTURE_2D,0,N,Q.width,Q.height,0,pt,At,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){lt&&yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,N,it[0].width,it[0].height,Q.depth);for(let st=0,jt=it.length;st<jt;st++)if(Z=it[st],E.format!==Kn)if(pt!==null)if(lt){if(bt)if(E.layerUpdates.size>0){let Nt=_u(Z.width,Z.height,E.format,E.type);for(let St of E.layerUpdates){let te=Z.data.subarray(St*Nt/Z.data.BYTES_PER_ELEMENT,(St+1)*Nt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,St,Z.width,Z.height,1,pt,te)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,Q.depth,pt,Z.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,N,Z.width,Z.height,Q.depth,0,Z.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,Q.depth,pt,At,Z.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,N,Z.width,Z.height,Q.depth,0,pt,At,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{lt&&yt&&e.texStorage2D(n.TEXTURE_2D,Xt,N,it[0].width,it[0].height);for(let st=0,jt=it.length;st<jt;st++)Z=it[st],E.format!==Kn?pt!==null?lt?bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,Z.width,Z.height,pt,Z.data):e.compressedTexImage2D(n.TEXTURE_2D,st,N,Z.width,Z.height,0,Z.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?bt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Z.width,Z.height,pt,At,Z.data):e.texImage2D(n.TEXTURE_2D,st,N,Z.width,Z.height,0,pt,At,Z.data)}else if(E.isDataArrayTexture)if(lt){if(yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,N,Q.width,Q.height,Q.depth),bt)if(E.layerUpdates.size>0){let st=_u(Q.width,Q.height,E.format,E.type);for(let jt of E.layerUpdates){let Nt=Q.data.subarray(jt*st/Q.data.BYTES_PER_ELEMENT,(jt+1)*st/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,jt,Q.width,Q.height,1,pt,At,Nt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pt,At,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,Q.width,Q.height,Q.depth,0,pt,At,Q.data);else if(E.isData3DTexture)lt?(yt&&e.texStorage3D(n.TEXTURE_3D,Xt,N,Q.width,Q.height,Q.depth),bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pt,At,Q.data)):e.texImage3D(n.TEXTURE_3D,0,N,Q.width,Q.height,Q.depth,0,pt,At,Q.data);else if(E.isFramebufferTexture){if(yt)if(lt)e.texStorage2D(n.TEXTURE_2D,Xt,N,Q.width,Q.height);else{let st=Q.width,jt=Q.height;for(let Nt=0;Nt<Xt;Nt++)e.texImage2D(n.TEXTURE_2D,Nt,N,st,jt,0,pt,At,null),st>>=1,jt>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let st=n.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==st){st.appendChild(Q),d.add(E),st.onpaint=te=>{let Ge=te.changedElements;for(let Vn of d)Ge.includes(Vn.image)&&(Vn.needsUpdate=!0)},st.requestPaint();return}let jt;try{jt=st.getElementImageDefaultSize(Q)}catch(te){if(te.name!=="InvalidStateError")throw te;st.requestPaint();return}let Nt=Math.ceil(jt.width),St=Math.ceil(jt.height);if(Nt===0||St===0)return;(yt||C.__width!==Nt||C.__height!==St)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Nt,St,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Nt,C.__height=St),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Nt,height:St}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(it.length>0){if(lt&&yt){let st=Zt(it[0]);e.texStorage2D(n.TEXTURE_2D,Xt,N,st.width,st.height)}for(let st=0,jt=it.length;st<jt;st++)Z=it[st],lt?bt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,pt,At,Z):e.texImage2D(n.TEXTURE_2D,st,N,pt,At,Z);E.generateMipmaps=!1}else if(lt){if(yt){let st=Zt(Q);e.texStorage2D(n.TEXTURE_2D,Xt,N,st.width,st.height)}bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,At,Q)}else e.texImage2D(n.TEXTURE_2D,0,N,pt,At,Q);b(E)&&E.mipmapsAutoUpdate===!0&&y(nt),mt.__version=ut.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Tt(C,E,G){if(E.image.length!==6)return;let nt=de(C,E),j=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let ut=i.get(j);if(j.version!==ut.__version||nt===!0){e.activeTexture(n.TEXTURE0+G);let mt=he.getPrimaries(he.workingColorSpace),K=E.colorSpace===Qn?null:he.getPrimaries(E.colorSpace),Q=E.colorSpace===Qn||mt===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let pt=E.isCompressedTexture||E.image[0].isCompressedTexture,At=E.image[0]&&E.image[0].isDataTexture,N=[];for(let St=0;St<6;St++)!pt&&!At?N[St]=M(E.image[St],!0,s.maxCubemapSize):N[St]=At?E.image[St].image:E.image[St],N[St]=Gt(E,N[St]);let Z=N[0],it=r.convert(E.format,E.colorSpace),lt=r.convert(E.type),yt=v(E.internalFormat,it,lt,E.normalized,E.colorSpace),bt=E.isVideoTexture!==!0,Xt=ut.__version===void 0||nt===!0,st=j.dataReady,jt=S(E,Z);ne(n.TEXTURE_CUBE_MAP,E);let Nt;if(E.isDepthTexture){if(yt=g(E.format===mi,E.type),Xt)if(bt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,yt,Z.width,Z.height);else for(let St=0;St<6;St++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,Z.width,Z.height,0,it,lt,null)}else if(pt){bt&&Xt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,yt,Z.width,Z.height);for(let St=0;St<6;St++){Nt=N[St].mipmaps;for(let te=0;te<Nt.length;te++){let Ge=Nt[te];E.format!==Kn?it!==null?bt?st&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,te,0,0,Ge.width,Ge.height,it,Ge.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,te,yt,Ge.width,Ge.height,0,Ge.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,te,0,0,Ge.width,Ge.height,it,lt,Ge.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,te,yt,Ge.width,Ge.height,0,it,lt,Ge.data)}}}else{if(Nt=E.mipmaps,bt&&Xt){Nt.length>0&&jt++;let St=Zt(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,yt,St.width,St.height)}for(let St=0;St<6;St++)if(At){bt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,N[St].width,N[St].height,it,lt,N[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,N[St].width,N[St].height,0,it,lt,N[St].data);for(let te=0;te<Nt.length;te++){let Vn=Nt[te].image[St].image;bt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,te+1,0,0,Vn.width,Vn.height,it,lt,Vn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,te+1,yt,Vn.width,Vn.height,0,it,lt,Vn.data)}}else{bt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,it,lt,N[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,it,lt,N[St]);for(let te=0;te<Nt.length;te++){let Ge=Nt[te];bt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,te+1,0,0,it,lt,Ge.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,te+1,yt,it,lt,Ge.image[St])}}}b(E)&&E.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ut.__version=j.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function _t(C,E,G,nt,j,ut){let mt=r.convert(G.format,G.colorSpace),K=r.convert(G.type),Q=v(G.internalFormat,mt,K,G.normalized,G.colorSpace),pt=i.get(E),At=i.get(G);if(At.__renderTarget=E,!pt.__hasExternalTextures){let N=Math.max(1,E.width>>ut),Z=Math.max(1,E.height>>ut);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,ut,Q,N,Z,E.depth,0,mt,K,null):e.texImage2D(j,ut,Q,N,Z,0,mt,K,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),ht(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,j,At.__webglTexture,0,be(E)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,j,At.__webglTexture,ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(C,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){let nt=E.depthTexture,j=nt&&nt.isDepthTexture?nt.type:null,ut=g(E.stencilBuffer,j),mt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ht(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be(E),ut,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,be(E),ut,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ut,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,C)}else{let nt=E.textures;for(let j=0;j<nt.length;j++){let ut=nt[j],mt=r.convert(ut.format,ut.colorSpace),K=r.convert(ut.type),Q=v(ut.internalFormat,mt,K,ut.normalized,ut.colorSpace);ht(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be(E),Q,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,be(E),Q,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Q,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ot(C,E,G){let nt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(E.depthTexture);j.__renderTarget=E;let ut=nt?E.depthTexture.image[0]:E.depthTexture.image;(!j.__webglTexture||ut.width!==E.width||ut.height!==E.height)&&(ut.width=E.width,ut.height=E.height,E.depthTexture.needsUpdate=!0),nt?Mt(E.depthTexture,0):dt(E.depthTexture,0);let mt=j.__webglTexture,K=be(E),Q=nt?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,pt=E.depthTexture.format===mi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===hi)ht(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,Q,mt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,pt,Q,mt,0);else if(E.depthTexture.format===mi)ht(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,Q,mt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,pt,Q,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(C){let E=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let nt=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),nt){let j=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,nt.removeEventListener("dispose",j)};nt.addEventListener("dispose",j),E.__depthDisposeCallback=j}E.__boundDepthTexture=nt}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let nt=0;nt<6;nt++)Ot(E.__webglFramebuffer[nt],C,nt);else C.texture.mipmaps.length>0?Ot(E.__webglFramebuffer[0],C,0):Ot(E.__webglFramebuffer,C,0);else if(G){E.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[nt]),E.__webglDepthbuffer[nt]===void 0)E.__webglDepthbuffer[nt]=n.createRenderbuffer(),Jt(E.__webglDepthbuffer[nt],C,!1);else{let j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ut)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Jt(E.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function le(C,E,G){let nt=i.get(C);E!==void 0&&_t(nt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&re(C)}function me(C){let E=C.texture,G=i.get(C),nt=i.get(E);C.addEventListener("dispose",z),I(C);let j=C.textures,ut=C.isWebGLCubeRenderTarget===!0,mt=j.length>1;if(mt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=E.version,a.memory.textures++),ut){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(E.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let Q=0;Q<E.mipmaps.length;Q++)G.__webglFramebuffer[K][Q]=n.createFramebuffer()}else G.__webglFramebuffer[K]=n.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<E.mipmaps.length;K++)G.__webglFramebuffer[K]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(mt)for(let K=0,Q=j.length;K<Q;K++){let pt=i.get(j[K]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ht(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let Q=j[K];G.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let pt=r.convert(Q.format,Q.colorSpace),At=r.convert(Q.type),N=v(Q.internalFormat,pt,At,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),Z=be(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,N,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,G.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Jt(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ut){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),ne(n.TEXTURE_CUBE_MAP,E);for(let K=0;K<6;K++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)_t(G.__webglFramebuffer[K][Q],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else _t(G.__webglFramebuffer[K],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(E)?y(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let K=0,Q=j.length;K<Q;K++){let pt=j[K],At=i.get(pt),N=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,At.__webglTexture),ne(N,pt),_t(G.__webglFramebuffer,C,pt,n.COLOR_ATTACHMENT0+K,N,0),b(pt)&&y(N)}e.unbindTexture()}else{let K=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(K,nt.__webglTexture),ne(K,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)_t(G.__webglFramebuffer[Q],C,E,n.COLOR_ATTACHMENT0,K,Q);else _t(G.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,K,0);b(E)?y(K):E.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&re(C)}function O(C){let E=C.textures;for(let G=0,nt=E.length;G<nt;G++){let j=E[G];if(b(j)&&j.mipmapsAutoUpdate===!0){let ut=T(C),mt=i.get(j).__webglTexture;e.bindTexture(ut,mt),y(ut),e.unbindTexture()}}}let Ve=[];function ae(C){if(C.samples>0){if(ht(C)===!1){let E=C.textures,G=C.width,nt=C.height,j=n.COLOR_BUFFER_BIT,ut=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=i.get(C),K=E.length>1;if(K)for(let pt=0;pt<E.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let pt=0;pt<E.length;pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,mt.__webglColorRenderbuffer[pt]);let At=i.get(E[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,At,0)}n.blitFramebuffer(0,0,G,nt,0,0,G,nt,j,n.NEAREST),l===!0&&(Ve.length=0,Ve.push(n.COLOR_ATTACHMENT0+pt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ve.push(ut),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ve))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let pt=0;pt<E.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,mt.__webglColorRenderbuffer[pt]);let At=i.get(E[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,At,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function be(C){return Math.min(s.maxSamples,C.samples)}function ht(C){let E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ue(C){let E=a.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Gt(C,E){let G=C.colorSpace,nt=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==ra&&G!==Qn&&(he.getTransfer(G)===xe?(nt!==Kn||j!==wn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",G)),E}function Zt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=$,this.getTextureUnits=at,this.setTextureUnits=vt,this.setTexture2D=dt,this.setTexture2DArray=ot,this.setTexture3D=Ut,this.setTextureCube=Mt,this.rebindTextures=le,this.setupRenderTarget=me,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ht,this.dispose=U}function Sv(n,t){function e(i,s=Qn){let r,a=he.getTransfer(s);if(i===wn)return n.UNSIGNED_BYTE;if(i===Vl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===su)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ru)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===nu)return n.BYTE;if(i===iu)return n.SHORT;if(i===wr)return n.UNSIGNED_SHORT;if(i===Hl)return n.INT;if(i===$n)return n.UNSIGNED_INT;if(i===vn)return n.FLOAT;if(i===Jn)return n.HALF_FLOAT;if(i===au)return n.ALPHA;if(i===ou)return n.RGB;if(i===Kn)return n.RGBA;if(i===hi)return n.DEPTH_COMPONENT;if(i===mi)return n.DEPTH_STENCIL;if(i===Tr)return n.RED;if(i===Wl)return n.RED_INTEGER;if(i===as)return n.RG;if(i===Xl)return n.RG_INTEGER;if(i===ql)return n.RGBA_INTEGER;if(i===Da||i===Na||i===Ua||i===Fa)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yl||i===Zl||i===$l||i===Jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kl||i===Ql||i===jl||i===tc||i===ec||i===Oa||i===nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Kl||i===Ql)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===tc)return r.COMPRESSED_R11_EAC;if(i===ec)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Oa)return r.COMPRESSED_RG11_EAC;if(i===nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ic||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ic)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ac)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===cc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xc||i===_c||i===yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===xc)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vc||i===Mc||i===Ba||i===bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`,Du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new fi({vertexShader:Ev,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new Oi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nu=class extends ui{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new Du,x={},M=e.getContextAttributes(),b=null,y=null,T=[],v=[],g=new rt,S=null,I=null,A=new hn;A.viewport=new _e;let P=new hn;P.viewport=new _e;let z=[A,P],R=new Ol,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let dt=T[J];return dt===void 0&&(dt=new pr,T[J]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(J){let dt=T[J];return dt===void 0&&(dt=new pr,T[J]=dt),dt.getGripSpace()},this.getHand=function(J){let dt=T[J];return dt===void 0&&(dt=new pr,T[J]=dt),dt.getHandSpace()};function k(J){let dt=v.indexOf(J.inputSource);if(dt===-1)return;let ot=T[dt];ot!==void 0&&(ot.update(J.inputSource,J.frame,c||a),ot.dispatchEvent({type:J.type,data:J.inputSource}))}function B(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Y);for(let J=0;J<T.length;J++){let dt=v[J];dt!==null&&(v[J]=null,T[J].disconnect(dt))}D=null,U=null,m.reset();for(let J in x)delete x[J];if(t.setRenderTarget(b),f=null,u=null,d=null,s=null,y=null,kt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,Ut=null,Mt=null;M.depth&&(Mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=M.stencil?mi:hi,Ut=M.stencil?Fs:$n);let Ht={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Cn(u.textureWidth,u.textureHeight,{format:Kn,type:wn,depthTexture:new Ui(u.textureWidth,u.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ot={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Cn(f.framebufferWidth,f.framebufferHeight,{format:Kn,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),kt.setContext(s),kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(J){for(let dt=0;dt<J.removed.length;dt++){let ot=J.removed[dt],Ut=v.indexOf(ot);Ut>=0&&(v[Ut]=null,T[Ut].disconnect(ot))}for(let dt=0;dt<J.added.length;dt++){let ot=J.added[dt],Ut=v.indexOf(ot);if(Ut===-1){for(let Ht=0;Ht<T.length;Ht++)if(Ht>=v.length){v.push(ot),Ut=Ht;break}else if(v[Ht]===null){v[Ht]=ot,Ut=Ht;break}if(Ut===-1)break}let Mt=T[Ut];Mt&&Mt.connect(ot)}}function V(J,dt){dt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(dt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let dt=J.near,ot=J.far;m.texture!==null&&(m.depthNear>0&&(dt=m.depthNear),m.depthFar>0&&(ot=m.depthFar)),R.near=P.near=A.near=dt,R.far=P.far=A.far=ot,(D!==R.near||U!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,U=R.far),R.layers.mask=J.layers.mask|6,A.layers.mask=R.layers.mask&-5,P.layers.mask=R.layers.mask&-3;let Ut=J.parent,Mt=R.cameras;V(R,Ut);for(let Ht=0;Ht<Mt.length;Ht++)V(Mt[Ht],Ut);R.projectionMatrix.copy(A.projectionMatrix),R.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),$(J,R,Ut)};function $(J,dt,ot){ot===null?J.matrix.copy(dt.matrixWorld):(J.matrix.copy(ot.matrixWorld),J.matrix.invert(),J.matrix.multiply(dt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(dt.projectionMatrix),J.projectionMatrixInverse.copy(dt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=dl*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(J){return x[J]};let at=null;function vt(J,dt){if(h=dt.getViewerPose(c||a),p=dt,h!==null){let ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ut=!1;ot.length!==R.cameras.length&&(R.cameras.length=0,Ut=!0);for(let Vt=0;Vt<ot.length;Vt++){let ne=ot[Vt],de=null;if(f!==null)de=f.getViewport(ne);else{let ft=d.getViewSubImage(u,ne);de=ft.viewport,Vt===0&&(t.setRenderTargetTextures(y,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(y))}let tt=z[Vt];tt===void 0&&(tt=new hn,tt.layers.enable(Vt),tt.viewport=new _e,z[Vt]=tt),tt.matrix.fromArray(ne.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ne.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(de.x,de.y,de.width,de.height),Vt===0&&(R.matrix.copy(tt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Ut===!0&&R.cameras.push(tt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let Vt=d.getDepthInformation(ot[0]);Vt&&Vt.isValid&&Vt.texture&&m.init(Vt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let Vt=0;Vt<ot.length;Vt++){let ne=ot[Vt].camera;if(ne){let de=x[ne];de||(de=new fa,x[ne]=de);let tt=d.getCameraImage(ne);de.sourceTexture=tt}}}}for(let ot=0;ot<T.length;ot++){let Ut=v[ot],Mt=T[ot];Ut!==null&&Mt!==void 0&&Mt.update(Ut,dt,c||a)}at&&at(J,dt),dt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:dt}),p=null}let kt=new z0;kt.setAnimationLoop(vt),this.setAnimationLoop=function(J){at=J},this.dispose=function(){}}},Tv=new Kt,$0=new $t;$0.set(-1,0,0,0,1,0,0,0,1);function Av(n,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,mu(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,M,b,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),d(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),u(m,x),x.isMeshPhysicalMaterial&&f(m,x,y)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,M,b):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===nn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===nn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let M=t.get(x),b=M.envMap,y=M.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply($0),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,M,b){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*M,m.scale.value=b*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function u(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,M){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===nn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let M=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Rv(n,t,e,i){let s={},r={};function a(M,b){let y=b.program;i.uniformBlockBinding(M,y,s[M.id])}function o(M,b){let y=s[M.id];y===void 0&&(p(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",m));let T=b.program;i.updateUBOMapping(M,T);let v=t.render.frame;r[M.id]!==v&&(c(M),r[M.id]=v)}function l(M){let b=n.createBuffer(),y=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,y,T),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(M){let b=s[M.id],y=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let v=0,g=y.length;v<g;v++){let S=y[v];if(Array.isArray(S))for(let I=0,A=S.length;I<A;I++)h(S[I],v,I,T);else h(S,v,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,b,y,T){if(u(M,b,y,T)===!0){let v=M.__offset,g=M.value;if(Array.isArray(g)){let S=0;for(let I=0;I<g.length;I++){let A=g[I],P=_(A,!0);d(A,M.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,M.__data)}}function d(M,b,y){typeof M=="number"||typeof M=="boolean"?b[y]=M:M.isMatrix3?(b[y]=M.elements[0],b[y+1]=M.elements[1],b[y+2]=M.elements[2],b[y+3]=0,b[y+4]=M.elements[3],b[y+5]=M.elements[4],b[y+6]=M.elements[5],b[y+7]=0,b[y+8]=M.elements[6],b[y+9]=M.elements[7],b[y+10]=M.elements[8],b[y+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-y),y):M.toArray(b,y)}function u(M,b,y,T){let v=M.value,g=b+"_"+y;if(Array.isArray(v)){T[g]===void 0&&(T[g]=[]);let S=T[g],I=!1;for(let A=0;A<v.length;A++)f(v[A],S,A)===!0&&(I=!0);return I}return f(v,T,g)}function f(M,b,y){if(b[y]===void 0)return typeof M=="number"||typeof M=="boolean"?b[y]=M:ArrayBuffer.isView(M)?b[y]=M.slice():b[y]=M.clone(),!0;{let T=b[y];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return b[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function p(M){let b=M.uniforms,y=0,T=16;for(let g=0,S=b.length;g<S;g++){let I=Array.isArray(b[g])?b[g]:[b[g]];for(let A=0,P=I.length;A<P;A++){let z=I[A],R=Array.isArray(z.value)?z.value:[z.value],D=Array.isArray(b[g])||Array.isArray(z.value),U=y;for(let B=0,Y=R.length;B<Y;B++){let V=R[B],$=_(V,D),at=y%T,vt=at%$.boundary,kt=at+vt;y+=vt,kt!==0&&T-kt<$.storage&&(y+=T-kt),B===0&&(U=y),y+=$.storage}let k=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new k((y-U)/Float32Array.BYTES_PER_ELEMENT),z.__offset=U}}let v=y%T;return v>0&&(y+=T-v),M.__size=y,M.__cache={},this}function _(M,b){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(M){let b=M.target;b.removeEventListener("dispose",m),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function x(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:x}}var Cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function Iv(){return gi===null&&(gi=new ws(Cv,16,16,as,Jn),gi.name="DFG_LUT",gi.minFilter=en,gi.magFilter=en,gi.wrapS=li,gi.wrapT=li,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var Ga=class{constructor(t={}){let{canvas:e=a0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=wn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=f,m=new Set([ql,Xl,Wl]),x=new Set([wn,$n,wr,Fs,Vl,Gl]),M=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,v=null,g=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,z=null,R=null,D=null,U=null;this._outputColorSpace=je;let k=0,B=0,Y=null,V=-1,$=null,at=new _e,vt=new _e,kt=null,J=new It(0),dt=0,ot=e.width,Ut=e.height,Mt=1,Ht=null,Te=null,Vt=new _e(0,0,ot,Ut),ne=new _e(0,0,ot,Ut),de=!1,tt=new Qi,ft=new gl,ct=!1,Tt=!1,_t=new Kt,Jt=new L,Ot=new _e,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function me(){return Y===null?Mt:1}let O=i;function Ve(w,F){return e.getContext(w,F)}let ae,be,ht,Ue,Gt,Zt,C,E,G,nt,j,ut,mt,K,Q,pt,At,N,Z,it,lt,yt,bt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",St,!1),O===null){let F="webgl2";if(O=Ve(F,w),O===null)throw Ve(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(w){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Wt("WebGLRenderer: "+w.message),w}function Xt(){ae=new H_(O),ae.init(),lt=new Sv(O,ae),be=new I_(O,ae,t,lt),ht=new Mv(O,ae),be.reversedDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),R=O.createFramebuffer(),D=O.createFramebuffer(),U=O.createFramebuffer(),Ue=new W_(O),Gt=new ov,Zt=new bv(O,ae,ht,Gt,be,lt,Ue),C=new k_(A),E=new Gg(O),yt=new R_(O,E),G=new V_(O,E,Ue,yt),nt=new q_(O,G,E,yt,Ue),N=new X_(O,be,Zt),Q=new P_(Gt),j=new av(A,C,ae,be,yt,Q),ut=new Av(A,Gt),mt=new cv,K=new mv(ae),At=new A_(A,C,ht,nt,p,l),pt=new vv(A,nt,be),bt=new Rv(O,Ue,be,ht),Z=new C_(O,ae,Ue),it=new G_(O,ae,Ue),Ue.programs=j.programs,A.capabilities=be,A.extensions=ae,A.properties=Gt,A.renderLists=mt,A.shadowMap=pt,A.state=ht,A.info=Ue}_!==wn&&(I=new Z_(_,e.width,e.height,o,s,r));let st=new Nu(A,O);this.xr=st,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=ae.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ae.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(w){w===void 0||w===Mt||(Mt=w,this.setSize(ot,Ut,!1))},this.getSize=function(w){return w.set(ot,Ut)},this.setSize=function(w,F,q=!0){if(st.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=w,Ut=F,e.width=Math.floor(w*Mt),e.height=Math.floor(F*Mt),q===!0&&(e.style.width=w+"px",e.style.height=F+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(ot*Mt,Ut*Mt).floor()},this.setDrawingBufferSize=function(w,F,q){ot=w,Ut=F,Mt=q,e.width=Math.floor(w*q),e.height=Math.floor(F*q),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(_===wn){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(at)},this.getViewport=function(w){return w.copy(Vt)},this.setViewport=function(w,F,q,W){w.isVector4?Vt.set(w.x,w.y,w.z,w.w):Vt.set(w,F,q,W),ht.viewport(at.copy(Vt).multiplyScalar(me()).round())},this.getScissor=function(w){return w.copy(ne)},this.setScissor=function(w,F,q,W){w.isVector4?ne.set(w.x,w.y,w.z,w.w):ne.set(w,F,q,W),ht.scissor(vt.copy(ne).multiplyScalar(me()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(w){ht.setScissorTest(de=w)},this.setOpaqueSort=function(w){Ht=w},this.setTransparentSort=function(w){Te=w},this.getClearColor=function(w){return w.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,q=!0){let W=0;if(w){let X=!1;if(Y!==null){let gt=Y.texture.format;X=m.has(gt)}if(X){let gt=Y.texture.type,Rt=x.has(gt),xt=At.getClearColor(),wt=At.getClearAlpha(),zt=xt.r,Yt=xt.g,ce=xt.b;Rt?(M[0]=zt,M[1]=Yt,M[2]=ce,M[3]=wt,O.clearBufferuiv(O.COLOR,0,M)):(b[0]=zt,b[1]=Yt,b[2]=ce,b[3]=wt,O.clearBufferiv(O.COLOR,0,b))}else W|=O.COLOR_BUFFER_BIT}F&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),z=w},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),I!==null&&I.dispose(),At.dispose(),mt.dispose(),K.dispose(),Zt.dispose(),Gt.dispose(),C.dispose(),nt.dispose(),G.dispose(),yt.dispose(),bt.dispose(),j.dispose(),st.dispose(),st.removeEventListener("sessionstart",Nd),st.removeEventListener("sessionend",Ud),gs.stop()};function jt(w){w.preventDefault(),du("WebGLRenderer: Context Lost."),P=!0}function Nt(){du("WebGLRenderer: Context Restored."),P=!1;let w=Ue.autoReset,F=pt.enabled,q=pt.autoUpdate,W=pt.needsUpdate,X=pt.type;Xt(),Ue.autoReset=w,pt.enabled=F,pt.autoUpdate=q,pt.needsUpdate=W,pt.type=X}function St(w){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function te(w){let F=w.target;F.removeEventListener("dispose",te),Ge(F)}function Ge(w){Vn(w),Gt.remove(w)}function Vn(w){let F=Gt.get(w).programs;F!==void 0&&(F.forEach(function(q){j.releaseProgram(q)}),(w.isShaderMaterial||w.isNodeMaterial)&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,q,W,X,gt){F===null&&(F=re);let Rt=X.isMesh&&X.matrixWorld.determinantAffine()<0,xt=ym(w,F,q,W,X);ht.setMaterial(W,Rt);let wt=q.index,zt=1;if(W.wireframe===!0){if(wt=G.getWireframeAttribute(q),wt===void 0)return;zt=2}let Yt=q.drawRange,ce=q.attributes.position,Lt=Yt.start*zt,oe=(Yt.start+Yt.count)*zt;gt!==null&&(Lt=Math.max(Lt,gt.start*zt),oe=Math.min(oe,(gt.start+gt.count)*zt)),wt!==null?(Lt=Math.max(Lt,0),oe=Math.min(oe,wt.count)):ce!=null&&(Lt=Math.max(Lt,0),oe=Math.min(oe,ce.count));let Fe=oe-Lt;if(Fe<0||Fe===1/0)return;yt.setup(X,W,xt,q,wt);let Ee,Se=Z;if(wt!==null&&(Ee=E.get(wt),Se=it,Se.setIndex(Ee)),X.isMesh)W.wireframe===!0?(ht.setLineWidth(W.wireframeLinewidth*me()),Se.setMode(O.LINES)):Se.setMode(O.TRIANGLES);else if(X.isLine){let an=W.linewidth;an===void 0&&(an=1),ht.setLineWidth(an*me()),X.isLineSegments?Se.setMode(O.LINES):X.isLineLoop?Se.setMode(O.LINE_LOOP):Se.setMode(O.LINE_STRIP)}else X.isPoints?Se.setMode(O.POINTS):X.isSprite&&Se.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))Se.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let an=X._multiDrawStarts,Ct=X._multiDrawCounts,pn=X._multiDrawCount,ge=wt?E.get(wt).bytesPerElement:1,xs=Gt.get(W).currentProgram.getUniforms();for(let on=0;on<pn;on++)xs.setValue(O,"_gl_DrawID",on),Se.render(an[on]/ge,Ct[on])}else if(X.isInstancedMesh)Se.renderInstances(Lt,Fe,X.count);else if(q.isInstancedBufferGeometry){let an=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ct=Math.min(q.instanceCount,an);Se.renderInstances(Lt,Fe,Ct)}else Se.render(Lt,Fe)};function Dd(w,F,q,W){z!==null&&w.isNodeMaterial&&z.setObject(W,w),ct===!0&&Q.setState(w,q,!1),w.transparent===!0&&w.side===En&&w.forceSinglePass===!1?(w.side=nn,w.needsUpdate=!0,Yr(w,F,W),w.side=ss,w.needsUpdate=!0,Yr(w,F,W),w.side=En):Yr(w,F,W)}this.compile=function(w,F,q=null){q===null&&(q=w),z!==null&&z.renderStart(w,F,q),v=K.get(q),v.init(F),S.push(v),q.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),w!==q&&w.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),v.setupLights(),z!==null&&z.updateLights(v.state.lightsArray),Tt=this.localClippingEnabled,ct=Q.init(this.clippingPlanes,Tt),ct===!0&&Q.setGlobalState(this.clippingPlanes,F),z!==null&&pt.render(v.state.shadowsArray,q,F);let W=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let gt=X.material;if(gt)if(Array.isArray(gt))for(let Rt=0;Rt<gt.length;Rt++){let xt=gt[Rt];Dd(xt,q,F,X),W.add(xt)}else Dd(gt,q,F,X),W.add(gt)}),v=S.pop(),z!==null&&z.renderEnd(),W},this.compileAsync=function(w,F,q=null){let W=this.compile(w,F,q);return new Promise(X=>{function gt(){if(W.forEach(function(Rt){let wt=Gt.get(Rt).currentProgram;(wt===void 0||wt.isReady())&&W.delete(Rt)}),W.size===0){X(w);return}setTimeout(gt,10)}ae.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let eh=null;function xm(w){eh&&eh(w)}function Nd(){gs.stop()}function Ud(){gs.start()}let gs=new z0;gs.setAnimationLoop(xm),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(w){eh=w,st.setAnimationLoop(w),w===null?gs.stop():gs.start()},st.addEventListener("sessionstart",Nd),st.addEventListener("sessionend",Ud),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;z!==null&&z.renderStart(w,F);let q=st.enabled===!0&&st.isPresenting===!0,W=I!==null&&(Y===null||q)&&I.begin(A,Y);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(F),F=st.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,F,Y),v=K.get(w,S.length),v.init(F),v.state.textureUnits=Zt.getTextureUnits(),S.push(v),_t.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ft.setFromArrayCamera(F):tt.setFromProjectionMatrix(_t,Un,F.reversedDepth),Tt=this.localClippingEnabled,ct=Q.init(this.clippingPlanes,Tt),T=mt.get(w,g.length),T.init(),g.push(T),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Rt=A.xr.getDepthSensingMesh();Rt!==null&&nh(Rt,F,-1/0,A.sortObjects)}nh(w,F,0,A.sortObjects),T.finish(),z!==null&&z.updateLights(v.state.lightsArray),A.sortObjects===!0&&T.sort(Ht,Te),le=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,le&&At.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),ct===!0&&Q.beginShadows();let X=v.state.shadowsArray;if(pt.render(X,w,F),ct===!0&&Q.endShadows(),(W&&I.hasRenderPass())===!1){let Rt=T.opaque,xt=T.transmissive;if(v.setupLights(),F.isArrayCamera){let wt=F.cameras;if(xt.length>0)for(let zt=0,Yt=wt.length;zt<Yt;zt++){let ce=wt[zt];Od(Rt,xt,w,ce)}le&&At.render(w);for(let zt=0,Yt=wt.length;zt<Yt;zt++){let ce=wt[zt];Fd(T,w,ce,ce.viewport)}}else xt.length>0&&Od(Rt,xt,w,F),le&&At.render(w),Fd(T,w,F)}Y!==null&&B===0&&(Zt.updateMultisampleRenderTarget(Y),Zt.updateRenderTargetMipmap(Y)),W&&I.end(A),w.isScene===!0&&w.onAfterRender(A,w,F),yt.resetDefaultState(),V=-1,$=null,S.pop(),S.length>0?(v=S[S.length-1],Zt.setTextureUnits(v.state.textureUnits),ct===!0&&Q.setGlobalState(A.clippingPlanes,v.state.camera)):v=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,z!==null&&z.renderEnd()};function nh(w,F,q,W){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)v.pushLight(w),w.castShadow&&v.pushShadow(w);else if(w.isSprite){let Rt=F.isArrayCamera?ft:tt;if(!w.frustumCulled||w.intersectsFrustum(Rt)){W&&Ot.setFromMatrixPosition(w.matrixWorld).applyMatrix4(_t);let xt=nt.update(w),wt=w.material;wt.visible&&T.push(w,xt,wt,q,Ot.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let Rt=F.isArrayCamera?ft:tt;if(!w.frustumCulled||w.intersectsFrustum(Rt)){let xt=nt.update(w),wt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ot.copy(w.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ot.copy(xt.boundingSphere.center)),Ot.applyMatrix4(w.matrixWorld).applyMatrix4(_t)),Array.isArray(wt)){let zt=xt.groups;for(let Yt=0,ce=zt.length;Yt<ce;Yt++){let Lt=zt[Yt],oe=wt[Lt.materialIndex];oe&&oe.visible&&T.push(w,xt,oe,q,Ot.z,Lt,F)}}else wt.visible&&T.push(w,xt,wt,q,Ot.z,null,F)}}}let gt=w.children;for(let Rt=0,xt=gt.length;Rt<xt;Rt++)nh(gt[Rt],F,q,W)}function Fd(w,F,q,W){let{opaque:X,transmissive:gt,transparent:Rt}=w;v.setupLightsView(q),ct===!0&&Q.setGlobalState(A.clippingPlanes,q),W&&ht.viewport(at.copy(W)),X.length>0&&wo(X,F,q),gt.length>0&&wo(gt,F,q),Rt.length>0&&wo(Rt,F,q),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Od(w,F,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[W.id]===void 0){let Lt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[W.id]=new Cn(1,1,{generateMipmaps:!0,type:Lt?Jn:wn,minFilter:Us,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let gt=v.state.transmissionRenderTarget[W.id],Rt=W.viewport||at;gt.setSize(Rt.z*A.transmissionResolutionScale,Rt.w*A.transmissionResolutionScale);let xt=A.getRenderTarget(),wt=A.getActiveCubeFace(),zt=A.getActiveMipmapLevel();A.setRenderTarget(gt),A.getClearColor(J),dt=A.getClearAlpha(),dt<1&&A.setClearColor(16777215,.5),A.clear(),le&&At.render(q);let Yt=A.toneMapping;A.toneMapping=pi;let ce=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),v.setupLightsView(W),ct===!0&&Q.setGlobalState(A.clippingPlanes,W),wo(w,q,W),Zt.updateMultisampleRenderTarget(gt),Zt.updateRenderTargetMipmap(gt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let oe=0,Fe=F.length;oe<Fe;oe++){let Ee=F[oe],{object:Se,geometry:an,material:Ct,group:pn}=Ee;if(Ct.side===En&&Se.layers.test(W.layers)){let ge=Ct.side;Ct.side=nn,Ct.needsUpdate=!0,Bd(Se,q,W,an,Ct,pn),Ct.side=ge,Ct.needsUpdate=!0,Lt=!0}}Lt===!0&&(Zt.updateMultisampleRenderTarget(gt),Zt.updateRenderTargetMipmap(gt))}A.setRenderTarget(xt,wt,zt),A.setClearColor(J,dt),ce!==void 0&&(W.viewport=ce),A.toneMapping=Yt}function wo(w,F,q){let W=F.isScene===!0?F.overrideMaterial:null;for(let X=0,gt=w.length;X<gt;X++){let Rt=w[X],{object:xt,geometry:wt,group:zt}=Rt,Yt=Rt.material;Yt.allowOverride===!0&&W!==null&&(Yt=W),xt.layers.test(q.layers)&&Bd(xt,F,q,wt,Yt,zt)}}function Bd(w,F,q,W,X,gt){z!==null&&X.isNodeMaterial&&z.setObject(w,X),w.onBeforeRender(A,F,q,W,X,gt),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(A,F,q,W,w,gt),X.transparent===!0&&X.side===En&&X.forceSinglePass===!1?(X.side=nn,X.needsUpdate=!0,A.renderBufferDirect(q,F,W,X,w,gt),X.side=ss,X.needsUpdate=!0,A.renderBufferDirect(q,F,W,X,w,gt),X.side=En):A.renderBufferDirect(q,F,W,X,w,gt),w.onAfterRender(A,F,q,W,X,gt)}function zd(w){let F=0;for(let q of w)q.texture!==null&&F++;return F}function Yr(w,F,q){F.isScene!==!0&&(F=re);let W=Gt.get(w),X=v.state.lights,gt=v.state.shadowsArray,Rt=X.state.version,xt=j.getParameters(w,X.state,gt,F,q,v.state.lightProbeGridArray),wt=j.getProgramCacheKey(xt),zt=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let Yt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=C.get(w.envMap||W.environment,Yt),W.envMapRotation=W.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,zt===void 0&&(w.addEventListener("dispose",te),zt=new Map,W.programs=zt,W.programVariants=new Map);let ce=zt.get(wt);if(ce!==void 0){if(W.currentProgram===ce&&W.lightsStateVersion===Rt)return Hd(w,xt),ce}else xt.uniforms=j.getUniforms(w),z!==null&&w.isNodeMaterial&&z.build(w,q,xt),w.onBeforeCompile(xt,A),ce=j.acquireProgram(xt,wt),zt.set(wt,ce),W.uniforms=xt.uniforms;let Lt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Lt.clippingPlanes=Q.uniform),Hd(w,xt),W.needsLights=Mm(w),W.lightsStateVersion=Rt,W.needsLights&&(Lt.ambientLightColor.value=X.state.ambient,Lt.sunLights.value=X.state.sun,Lt.sunLightShadows.value=X.state.sunShadow,Lt.directionalLights.value=X.state.directional,Lt.directionalLightShadows.value=X.state.directionalShadow,Lt.spotLights.value=X.state.spot,Lt.spotLightShadows.value=X.state.spotShadow,Lt.rectAreaLights.value=X.state.rectArea,Lt.ltc_1.value=X.state.rectAreaLTC1,Lt.ltc_2.value=X.state.rectAreaLTC2,Lt.pointLights.value=X.state.point,Lt.pointLightShadows.value=X.state.pointShadow,Lt.hemisphereLights.value=X.state.hemi,Lt.sunShadowMatrix.value=X.state.sunShadowMatrix,Lt.sunShadowCascade.value=X.state.sunShadowCascade,Lt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Lt.spotLightMatrix.value=X.state.spotLightMatrix,Lt.spotLightMap.value=X.state.spotLightMap,Lt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=zd(v.state.lightProbeGridArray),W.currentProgram=ce,W.uniformsList=null,ce}function _m(w,F,q,W,X){let gt=Gt.get(w),Rt=gt.currentProgram.id+","+W+","+X,xt=gt.programVariants.get(Rt);return xt===void 0?(xt=Yr(w,F,q),gt.programVariants.set(Rt,xt)):(gt.currentProgram=xt,gt.uniformsList=null,gt.outputColorSpace=W,gt.toneMapping=X),xt}function kd(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Rr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Hd(w,F){let q=Gt.get(w);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function ym(w,F,q,W,X){F.isScene!==!0&&(F=re),Zt.resetTextureUnits();let gt=F.fog,Rt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,xt=Y===null?A.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:he.workingColorSpace,wt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,zt=C.get(W.envMap||Rt,wt),Yt=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ce=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Lt=!!q.morphAttributes.position,oe=!!q.morphAttributes.normal,Fe=!!q.morphAttributes.color,Ee=pi;W.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ee=A.toneMapping);let Se=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,an=Se!==void 0?Se.length:0,Ct=Gt.get(W),pn=v.state.lights;if(ct===!0&&(Tt===!0||w!==$)){let Ae=w===$&&W.id===V;Q.setState(W,w,Ae)}let ge=!1,xs=!1;W.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==pn.state.version||X.isBatchedMesh&&Ct.batching===!1||!X.isBatchedMesh&&Ct.batching===!0||X.isBatchedMesh&&Ct.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ct.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ct.instancing===!1||!X.isInstancedMesh&&Ct.instancing===!0||X.isSkinnedMesh&&Ct.skinning===!1||!X.isSkinnedMesh&&Ct.skinning===!0||X.isInstancedMesh&&Ct.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ct.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ct.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ct.instancingMorph===!1&&X.morphTexture!==null||Ct.envMap!==zt||W.fog===!0&&Ct.fog!==gt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Q.numPlanes||Ct.numIntersection!==Q.numIntersection)||Ct.vertexAlphas!==Yt||Ct.vertexTangents!==ce||Ct.morphTargets!==Lt||Ct.morphNormals!==oe||Ct.morphColors!==Fe||Ct.morphTargetsCount!==an||Ct.numLightProbeGrids!==zd(v.state.lightProbeGridArray)?ge=!0:(Ct.outputColorSpace!==xt||Ct.toneMapping!==Ee)&&(xs=!0):(ge=!0,Ct.__version=W.version);let on=Ct.currentProgram;(ge===!0||xs===!0)&&(on=xs===!0?_m(W,F,X,xt,Ee):Yr(W,F,X),z&&W.isNodeMaterial&&z.onUpdateProgram(W,on,Ct));let To=!1,qi=!1,_s=!1,pe=on.getUniforms(),Qe=Ct.uniforms;if(ht.useProgram(on.program)&&(To=!0,qi=!0,_s=!0),W.id!==V&&(V=W.id,qi=!0),To||$!==w){ht.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),pe.setValue(O,"projectionMatrix",w.projectionMatrix),pe.setValue(O,"viewMatrix",w.matrixWorldInverse);let $e=pe.map.cameraPosition;$e!==void 0&&$e.setValue(O,Jt.setFromMatrixPosition(w.matrixWorld)),be.logarithmicDepthBuffer&&pe.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&pe.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),$!==w&&($=w,qi=!0,_s=!0)}if(Ct.needsLights&&(pn.state.sunShadowMap.length>0&&pe.setValue(O,"sunShadowMap",pn.state.sunShadowMap,Zt),pn.state.directionalShadowMap.length>0&&pe.setValue(O,"directionalShadowMap",pn.state.directionalShadowMap,Zt),pn.state.spotShadowMap.length>0&&pe.setValue(O,"spotShadowMap",pn.state.spotShadowMap,Zt),pn.state.pointShadowMap.length>0&&pe.setValue(O,"pointShadowMap",pn.state.pointShadowMap,Zt)),X.isSkinnedMesh){pe.setOptional(O,X,"bindMatrix"),pe.setOptional(O,X,"bindMatrixInverse");let Ae=X.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),pe.setValue(O,"boneTexture",Ae.boneTexture,Zt))}X.isBatchedMesh&&(pe.setOptional(O,X,"batchingTexture"),pe.setValue(O,"batchingTexture",X._matricesTexture,Zt),pe.setOptional(O,X,"batchingIdTexture"),pe.setValue(O,"batchingIdTexture",X._indirectTexture,Zt),pe.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&pe.setValue(O,"batchingColorTexture",X._colorsTexture,Zt));let Gn=q.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&N.update(X,q,on),(qi||Ct.receiveShadow!==X.receiveShadow)&&(Ct.receiveShadow=X.receiveShadow,pe.setValue(O,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(Qe.envMapIntensity.value=F.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=Iv()),qi){if(pe.setValue(O,"toneMappingExposure",A.toneMappingExposure),Ct.needsLights&&vm(Qe,_s),gt&&W.fog===!0&&ut.refreshFogUniforms(Qe,gt),ut.refreshMaterialUniforms(Qe,W,Mt,Ut,v.state.transmissionRenderTarget[w.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Ae=y,$e=0;for(let ri of v.state.lightProbeGridArray)ri.texture!==null&&(Ae.textures[$e]=ri.texture,Ae.min[$e]=ri.boundingBox.min,Ae.max[$e]=ri.boundingBox.max,Ae.resolution[$e]=ri.resolution,Ae.intensity[$e]=ri.intensity,$e++);for(let ri in Ae)Ae[ri].length=$e;Qe.probesSH.value=Ae.textures,Qe.probesMin.value=Ae.min,Qe.probesMax.value=Ae.max,Qe.probesResolution.value=Ae.resolution,Qe.probesIntensity.value=Ae.intensity}Rr.upload(O,kd(Ct),Qe,Zt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Rr.upload(O,kd(Ct),Qe,Zt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&pe.setValue(O,"center",X.center),pe.setValue(O,"modelViewMatrix",X.modelViewMatrix),pe.setValue(O,"normalMatrix",X.normalMatrix),pe.setValue(O,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Ae=W.uniformsGroups;for(let $e=0,ri=Ae.length;$e<ri;$e++){let Gd=Ae[$e];bt.update(Gd,on),bt.bind(Gd,on)}}return on}function vm(w,F){w.ambientLightColor.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Mm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(w,F,q){let W=Gt.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Gt.get(w.texture).__webglTexture=F,Gt.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let q=Gt.get(w);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,q=0){Y=w,k=F,B=q;let W=null,X=!1,gt=!1;if(w){let xt=Gt.get(w);if(xt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(O.FRAMEBUFFER,xt.__webglFramebuffer),at.copy(w.viewport),vt.copy(w.scissor),kt=w.scissorTest,ht.viewport(at),ht.scissor(vt),ht.setScissorTest(kt),V=-1;return}else if(xt.__webglFramebuffer===void 0)Zt.setupRenderTarget(w);else if(xt.__hasExternalTextures)Zt.rebindTextures(w,Gt.get(w.texture).__webglTexture,Gt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Yt=w.depthTexture;if(xt.__boundDepthTexture!==Yt){if(Yt!==null&&Gt.has(Yt)&&(w.width!==Yt.image.width||w.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(w)}}let wt=w.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(gt=!0);let zt=Gt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(zt[F])?W=zt[F][q]:W=zt[F],X=!0):w.samples>0&&Zt.useMultisampledRTT(w)===!1?W=Gt.get(w).__webglMultisampledFramebuffer:Array.isArray(zt)?W=zt[q]:W=zt,at.copy(w.viewport),vt.copy(w.scissor),kt=w.scissorTest}else at.copy(Vt).multiplyScalar(Mt).round(),vt.copy(ne).multiplyScalar(Mt).round(),kt=de;if(q!==0&&(W=R),ht.bindFramebuffer(O.FRAMEBUFFER,W)&&ht.drawBuffers(w,W),ht.viewport(at),ht.scissor(vt),ht.setScissorTest(kt),X){let xt=Gt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,xt.__webglTexture,q)}else if(gt){let xt=F;for(let wt=0;wt<w.textures.length;wt++){let zt=Gt.get(w.textures[wt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+wt,zt.__webglTexture,q,xt)}}else if(w!==null&&q!==0){let xt=Gt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xt.__webglTexture,q)}V=-1};function Vd(w){let F=Gt.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=be.textureFormatReadable(w.format),F.__typeReadable=be.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,q,W,X,gt,Rt,xt=0){if(!(w&&w.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt]),Array.isArray(wt)&&(wt=wt[0]),wt){let zt=ht.getBoundFramebuffer(O.READ_FRAMEBUFFER);ht.bindFramebuffer(O.READ_FRAMEBUFFER,wt);try{let Yt=w.textures[xt],ce=Yt.format,Lt=Yt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xt);let oe=Vd(Yt);if(oe.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-W&&q>=0&&q<=w.height-X&&O.readPixels(F,q,W,X,lt.convert(ce),lt.convert(Lt),gt)}finally{ht.bindFramebuffer(O.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(w,F,q,W,X,gt,Rt,xt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt]),Array.isArray(wt)&&(wt=wt[0]),wt)if(F>=0&&F<=w.width-W&&q>=0&&q<=w.height-X){let zt=ht.getBoundFramebuffer(O.READ_FRAMEBUFFER);ht.bindFramebuffer(O.READ_FRAMEBUFFER,wt);let Yt=w.textures[xt],ce=Yt.format,Lt=Yt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xt);let oe=Vd(Yt);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Fe),O.bufferData(O.PIXEL_PACK_BUFFER,gt.byteLength,O.STREAM_READ),O.readPixels(F,q,W,X,lt.convert(ce),lt.convert(Lt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(O.READ_FRAMEBUFFER,zt);let Ee=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await l0(O,Ee,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Fe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,gt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Fe),O.deleteSync(Ee),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,q=0){let W=Math.pow(2,-q),X=Math.floor(w.image.width*W),gt=Math.floor(w.image.height*W),Rt=F!==null?F.x:0,xt=F!==null?F.y:0;Zt.setTexture2D(w,0),ht.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Rt,xt,X,gt),ht.unbindTexture()},this.copyTextureToTexture=function(w,F,q=null,W=null,X=0,gt=0){let Rt,xt,wt,zt,Yt,ce,Lt,oe,Fe,Ee=w.isCompressedTexture?w.mipmaps[gt]:w.image;if(q!==null)Rt=q.max.x-q.min.x,xt=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,zt=q.min.x,Yt=q.min.y,ce=q.isBox3?q.min.z:0;else{let pe=Math.pow(2,-X);Rt=Math.floor(w.width*pe),xt=Math.floor(w.height*pe),w.isDataArrayTexture?wt=Ee.depth:w.isData3DTexture?wt=Math.floor(Ee.depth*pe):wt=1,zt=0,Yt=0,ce=0}W!==null?(Lt=W.x,oe=W.y,Fe=W.z):(Lt=0,oe=0,Fe=0);let Se=lt.convert(F.format),an=lt.convert(F.type),Ct;F.isData3DTexture?(Zt.setTexture3D(F,0),Ct=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Zt.setTexture2DArray(F,0),Ct=O.TEXTURE_2D_ARRAY):(Zt.setTexture2D(F,0),Ct=O.TEXTURE_2D),ht.activeTexture(O.TEXTURE0),ht.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),ht.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ht.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let pn=ht.getParameter(O.UNPACK_ROW_LENGTH),ge=ht.getParameter(O.UNPACK_IMAGE_HEIGHT),xs=ht.getParameter(O.UNPACK_SKIP_PIXELS),on=ht.getParameter(O.UNPACK_SKIP_ROWS),To=ht.getParameter(O.UNPACK_SKIP_IMAGES);ht.pixelStorei(O.UNPACK_ROW_LENGTH,Ee.width),ht.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ee.height),ht.pixelStorei(O.UNPACK_SKIP_PIXELS,zt),ht.pixelStorei(O.UNPACK_SKIP_ROWS,Yt),ht.pixelStorei(O.UNPACK_SKIP_IMAGES,ce);let qi=w.isDataArrayTexture||w.isData3DTexture,_s=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let pe=Gt.get(w),Qe=Gt.get(F),Gn=Gt.get(pe.__renderTarget),Ae=Gt.get(Qe.__renderTarget);ht.bindFramebuffer(O.READ_FRAMEBUFFER,Gn.__webglFramebuffer),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let $e=0;$e<wt;$e++)qi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Gt.get(w).__webglTexture,X,ce+$e),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Gt.get(F).__webglTexture,gt,Fe+$e)),O.blitFramebuffer(zt,Yt,zt+Rt,Yt+xt,Lt,oe,Lt+Rt,oe+xt,O.DEPTH_BUFFER_BIT,O.NEAREST);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||Gt.has(w)){let pe=Gt.get(w),Qe=Gt.get(F);ht.bindFramebuffer(O.READ_FRAMEBUFFER,D),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,U);for(let Gn=0;Gn<wt;Gn++)qi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pe.__webglTexture,X,ce+Gn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,pe.__webglTexture,X),_s?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Qe.__webglTexture,gt,Fe+Gn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Qe.__webglTexture,gt),X!==0?O.blitFramebuffer(zt,Yt,zt+Rt,Yt+xt,Lt,oe,Lt+Rt,oe+xt,O.COLOR_BUFFER_BIT,O.NEAREST):_s?O.copyTexSubImage3D(Ct,gt,Lt,oe,Fe+Gn,zt,Yt,Rt,xt):O.copyTexSubImage2D(Ct,gt,Lt,oe,zt,Yt,Rt,xt);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else _s?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Ct,gt,Lt,oe,Fe,Rt,xt,wt,Se,an,Ee.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Ct,gt,Lt,oe,Fe,Ee.width,Ee.height,wt,Se,Ee.data):O.texSubImage3D(Ct,gt,Lt,oe,Fe,Rt,xt,wt,Se,an,Ee):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,gt,Lt,oe,Rt,xt,Se,an,Ee.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,gt,Lt,oe,Ee.width,Ee.height,Se,Ee.data):O.texSubImage2D(O.TEXTURE_2D,gt,Lt,oe,Rt,xt,Se,an,Ee);ht.pixelStorei(O.UNPACK_ROW_LENGTH,pn),ht.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ge),ht.pixelStorei(O.UNPACK_SKIP_PIXELS,xs),ht.pixelStorei(O.UNPACK_SKIP_ROWS,on),ht.pixelStorei(O.UNPACK_SKIP_IMAGES,To),gt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Ct),ht.unbindTexture()},this.initRenderTarget=function(w){Gt.get(w).__webglFramebuffer===void 0&&Zt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Zt.setTextureCube(w,0):w.isData3DTexture?Zt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Zt.setTexture2DArray(w,0):Zt.setTexture2D(w,0),ht.unbindTexture()},this.resetState=function(){k=0,B=0,Y=null,ht.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};function yi(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ne;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=J0(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][u]);let p=J0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function J0(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?vn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new un(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let _=h.getComponent(u,p);o.setComponent(u+d,p,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Pv=new Float64Array(1),uE=new Int32Array(Pv.buffer);var et={outline:3810323,skin:14063978,skinDark:11563338,hair:3351580,hairLight:4863787,bark:12156991,barkDark:9395498,barkLight:13869148,leaf:6265402,leafDark:4158e3,leafLight:10274387,bamboo:13673818,bambooDark:10648120,bambooLight:15321990,rope:11108683,stone:10197648,stoneDark:7697774,stoneLight:12434350,soil:10119746,soilDark:8016434,sand:14269830,grass:8827466,grassDark:6262840,white:16775920,cream:16180930,black:2760988,red:14241852,orange:15501876,yellow:16107068,green:5941064,blue:4163781,sky:9425126,purple:9069237,pink:15769768,metal:11844802,metalDark:8358546},Pr=new ws(new Uint8Array([150,205,255,255]),4,1,Tr);Pr.minFilter=Pr.magFilter=Ce;Pr.needsUpdate=!0;var zu=Pr,Lv=new Bi({vertexColors:!0,gradientMap:Pr}),ku=new Bi({vertexColors:!0,gradientMap:Pr,side:En});var Q0=!1,Uu=new Map;function j0(n=.02,t=et.outline,e=!1){let i=n+"_"+t+e;if(!Uu.has(i)){let s=new _n({color:t,side:nn,vertexColors:e});s.onBeforeCompile=r=>{r.uniforms.uW={value:n},r.vertexShader=`uniform float uW;
attribute vec3 hullN;
`+r.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + hullN * uW;")},s.customProgramCacheKey=()=>"hull",Uu.set(i,s)}return Uu.get(i)}function tp(n){let t=n.attributes.position,e=n.attributes.normal,i=new Map,s=a=>`${Math.round(t.getX(a)*500)},${Math.round(t.getY(a)*500)},${Math.round(t.getZ(a)*500)}`;for(let a=0;a<t.count;a++){let o=s(a),l=i.get(o)||[0,0,0];l[0]+=e.getX(a),l[1]+=e.getY(a),l[2]+=e.getZ(a),i.set(o,l)}let r=new Float32Array(t.count*3);for(let a=0;a<t.count;a++){let o=i.get(s(a)),l=Math.hypot(...o)||1;r[a*3]=o[0]/l,r[a*3+1]=o[1]/l,r[a*3+2]=o[2]/l}n.setAttribute("hullN",new un(r,3))}var Fu=new Kt,Dv=new Oe,Nv=new gn,Uv=new L,K0=new L,Ou=new It,Bu=new It,Ft=class{constructor(){this.parts=[]}add(t,e=16777215,{p:i=[0,0,0],r:s=[0,0,0],s:r=1,top:a=null,m:o=null,flat:l=!1,paint:c=null}={}){let h=t.index?t.toNonIndexed():t.clone();for(let f of Object.keys(h.attributes))f!=="position"&&f!=="normal"&&h.deleteAttribute(f);K0.set(...typeof r=="number"?[r,r,r]:r),Fu.compose(Uv.set(...i),Dv.setFromEuler(Nv.set(...s)),K0),o&&Fu.premultiply(o),h.applyMatrix4(Fu),l&&h.computeVertexNormals();let d=h.attributes.position.count,u=new Float32Array(d*3);Ou.set(e),a!=null&&(Bu.set(a),h.computeBoundingBox());for(let f=0;f<d;f++){let p=Ou;if(a!=null){let{min:_,max:m}=h.boundingBox;p=Ou.clone().lerp(Bu,(h.attributes.position.getY(f)-_.y)/(m.y-_.y||1))}c&&(p=Bu.set(c(h.attributes.position.getX(f),h.attributes.position.getY(f),h.attributes.position.getZ(f)))),u[f*3]=p.r,u[f*3+1]=p.g,u[f*3+2]=p.b}return h.setAttribute("color",new un(u,3)),this.parts.push(h),this}geometry(){let t=yi(this.parts);return this.parts.forEach(e=>e.dispose()),t}build({outline:t=.02,shadow:e=!0,material:i=Lv,outlineColor:s}={}){let r=this.geometry(),a=new Ie(r,i);if(a.castShadow=e,a.receiveShadow=e,t&&(a.userData.hull=t,Q0||s)){tp(r);let o=new Ie(r,j0(t,s));o.raycast=()=>{},a.add(o)}return a}},Fv=9071966;function Pc(n,t=1){let e=[];Q0||n.traverse(i=>{i.isMesh&&i.userData.hull&&!i.userData.edge&&e.push(i)});for(let i of e){i.userData.edge=!0,i.geometry.attributes.hullN||tp(i.geometry);let s=new Ie(i.geometry,j0(+(i.userData.hull*t).toFixed(4),Fv,!0));s.raycast=()=>{},i.add(s)}return n}var H={box:(n,t,e)=>new ji(n,t,e),rbox:(n,t,e,i=.08)=>{let s=new Fi,r=-n/2+i,a=-t/2+i,o=n-2*i,l=t-2*i;s.moveTo(r,a),s.lineTo(r+o,a),s.lineTo(r+o,a+l),s.lineTo(r,a+l),s.closePath();let c=new ts(s,{depth:Math.max(.001,e-2*i),bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelSegments:3});return c.translate(0,0,-(e-2*i)/2),c},ball:(n=1,t=16)=>new ze(n,t,Math.max(4,t*.7|0)),rock:(n=1,t=1,e=1)=>{let i=new As(n,e),s=i.attributes.position;for(let r=0;r<s.count;r++){let a=.82+.3*Ov(s.getX(r)+t,s.getY(r),s.getZ(r));s.setXYZ(r,s.getX(r)*a,s.getY(r)*a,s.getZ(r)*a)}return i.computeVertexNormals(),i},cyl:(n,t,e,i=16)=>new Fn(n,t,e,i),cone:(n,t,e=16)=>new ma(n,t,e),torus:(n,t,e=24,i=Math.PI*2)=>new Cs(n,t,8,e,i),capsule:(n,t,e=12)=>new pa(n,t,6,e),lathe:(n,t=20)=>new Mr(n.map(e=>new rt(e[0],e[1])),t),tube:(n,t=.05,e=24,i=!1,s=8)=>new On(new yn(n.map(r=>new L(...r)),i),e,t,s,i),slab:(n,t=.1,e=0)=>{let i=new ts(new Fi(n.map(s=>new rt(s[0],s[1]))),{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2});return i.translate(0,0,-t/2),i}};function Tn(n){let t=n>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ov(n,t,e){let i=Math.sin(Math.round(n*97)*12.9898+Math.round(t*97)*78.233+Math.round(e*97)*37.719)*43758.5453;return i-Math.floor(i)}var Mn=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),se=(n,t,e)=>n+(t-n)*e,os=(n,t,e)=>{let i=Mn((e-n)/(t-n));return i*i*(3-2*i)};var ip=[0,50,100,150],Lc="M73.5 66.5A25 25 0 1 0 75 75V",ep="V75A25 25 0 0 1 75 75A25 25 0 0 1 25 75",Bs={a:[Lc+"50V100"],b:["M25 0V100"+ep],c:["M74 59A27 25 0 1 0 74 91"],d:[Lc+"0V100"],e:["M26 76H76A25 25 0 1 0 70 92"],f:["M74 14A18 18 0 0 0 40 22V100","M22 50H64"],g:[Lc+"50V127.5A20 21.25 0 0 1 36 135"],h:["M25 0V100V74A25 23 0 0 1 75 74V100"],i:["M50 50V100","M50 28V28.1"],j:["M58 50V127.5A16 20 0 0 1 27 131.25","M58 28V28.1"],k:["M30 0V100","M72 50L32 78L74 100"],l:["M50 0V100"],m:["M18 50V100V70A16 18 0 0 1 50 70V100V70A16 18 0 0 1 82 70V100"],n:["M25 50V100V74A25 23 0 0 1 75 74V100"],o:["M71.3 60.1A26 26 0 0 0 28.7 89.9A26 26 0 0 0 71.3 60.1"],p:["M25 50V150"+ep],q:[Lc+"50V150L94 126.25"],r:["M30 50V100V74A22 22 0 0 1 70 60"],s:["M70 56C62 46 32 46 32 62C32 76 70 72 70 87C70 104 36 104 28 92"],t:["M45 15V100","M25 50H68"],u:["M25 50V76A25 24 0 0 0 75 76V50V100"],v:["M25 50L50 100L75 50"],w:["M14 50L32 100L50 62L68 100L86 50"],x:["M28 50L72 100","M72 50L28 100"],y:["M25 50V76A25 24 0 0 0 75 76V50V121C75 140 64 149 50 149C39 149 31 143 23 137"],z:["M28 50H72L28 100H72"]};function zs(n,t=1.2){let e=document.createElementNS("http://www.w3.org/2000/svg","path");e.setAttribute("d",n);let i=e.getTotalLength(),s=Math.max(1,Math.round(i/t));return Array.from({length:s+1},(r,a)=>{let o=e.getPointAtLength(i*a/s);return[o.x,o.y]})}var Vu=(n,t="#3a2413",e=13)=>`<svg viewBox="-2 -10 104 170" aria-hidden="true">${Bs[n].map(i=>`<path d="${i}" fill="none" stroke="${t}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}</svg>`;function sp(n,t="#3a2413",e="#c2351f",i=13){let s=Dc(n,0,100,1);return`<svg class="word" viewBox="${s.x0-9} -10 ${s.x1-s.x0+18} 170" aria-hidden="true">${s.letters.map(r=>`<g transform="translate(${r.at(0,0)[0].toFixed(1)} 0)">${Bs[r.ch].map(a=>`<path d="${a}" fill="none" stroke="${"aeiou".includes(r.ch)?e:t}" stroke-width="${i}" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}</g>`).join("")}</svg>`}function Lr(n,t=0,e=0,i=.062,s=null){let r=Bs[n].map(p=>zs(p)),a=r.flat(),o=(p,_)=>_(...a.map(m=>m[p])),l=o(0,Math.min),c=o(0,Math.max),h=o(1,Math.min),d=o(1,Math.max),u=(l+c)/2,f=(p,_)=>[t+(p-u)*i,e+(_-100)*i];return{ch:n,k:i,at:f,cx:t,cz:f(0,75)[1],base:e,pic:s?[...f(s[0],s[1]),...f(s[2],s[3])]:null,strokes:r.map(p=>p.map(_=>f(..._))),x0:f(l,0)[0],x1:f(c,0)[0],z0:f(0,h)[1],z1:f(0,d)[1]}}var np=29,Gu=240;function Dc(n,t,e,i){let s=[...n].map(d=>Lr(d,0,e,i)),r=s.map(d=>d.x1-d.x0),a=r.reduce((d,u)=>d+u,0)+np*i*(n.length-1),o=t-a/2,l=s.map((d,u)=>{let f=Lr(n[u],o+r[u]/2,e,i);return o+=r[u]+np*i,f}),c=Math.min(...l.map(d=>d.z0)),h=Math.max(...l.map(d=>d.z1));return{word:n,k:i,cx:t,cz:e-25*i,base:e,letters:l,owner:l.flatMap((d,u)=>d.strokes.map(()=>u)),strokes:l.flatMap(d=>d.strokes),x0:t-a/2,x1:t+a/2,z0:c,z1:h,pic:[t-a/2,c,t+a/2,h]}}var vi=9,Wa=[[16764344,15764852],[16766690,15043494],[16770736,15313744],[14931447,10848463],[13037544,6271917]],ls=[50,90];function Xa(n){let t=(222-264*n)*Math.PI/180,e=41+3.6*Math.abs(Math.sin(n*vi*Math.PI));return[50+e*1.08*Math.cos(t),47-e*Math.sin(t)]}var Bv=n=>"#"+n.toString(16).padStart(6,"0"),Hu=n=>n.map(t=>t.toFixed(1)).join(" "),zv="M36 82"+Array.from({length:vi*8+1},(n,t)=>"L"+Hu(Xa(t/(vi*8)))).join("")+"L64 82L68 96H32Z",kv=Array.from({length:vi-1},(n,t)=>{let[e,i]=Xa((t+1)/vi);return`M${Hu([ls[0]+(e-50)*.16,ls[1]+(i-90)*.12])}L${Hu([e,i])}`}).join(""),Wu=(n,t)=>{let[e,i]=t?["#cfc6b0","#a79c84"]:Wa[n%5].map(Bv);return`<svg class="shape" viewBox="-1 -1 102 101" aria-hidden="true"><path d="${zv}" fill="${e}" stroke="${t?"#7d6d55":"#3a2413"}" stroke-width="4" stroke-linejoin="round"/><path d="${kv}" stroke="${i}" stroke-width="2.6" stroke-linecap="round" opacity=".6"/></svg>`};var Le=3877408,jn=12880478,Hv=11104586,qa=3089439;var rp=(n,t,e)=>`M${n+e} ${t}A${e} ${e} 0 1 0 ${n-e} ${t}A${e} ${e} 0 1 0 ${n+e} ${t}`,Dr={},Nc=(n,t)=>{let e=new It(n);return e.getHSL(Dr),e.setHSL(Dr.h,Dr.s,t>0?Dr.l+(1-Dr.l)*t*.5:Dr.l*(1+t*1.2))},Xu=n=>n>100?100+(n-100)*1.25:n,Vv={g:Xu,j:Xu,q:Xu,d:n=>n<13?n+3:n,t:n=>n<20?n+6:n};function qu(n,t=Vv[n.ch]||(e=>e)){let e=n.k,i=v=>n.at(v,0)[0]-n.cx,s=v=>n.at(0,t(v))[1]-n.cz,r=new fe,a=[],o,l,c,h=()=>(o=new Ft,l=new Ft,c=new fe,a.push({b:o,f:l,g:c}),r.add(c),c);h();let d=(v,g,S,I)=>{let A=Nc(v,.2),P=new It(v),z=Nc(v,-.2),R=new It,D=i(g),U=s(S),k=I*e;return(B,Y,V)=>{let $=((B-D)*.65+(V-U)*.76)/k;return R.copy(A).lerp(P,os(-.7,-.15,$)).lerp(z,os(.25,.85,$))}};function u(v,g,S,I,A,P,z=18){let R=zs(g,1.3),D=[[R[0]]];for(let B=1;B<R.length;B++){D.at(-1).push(R[B]);let Y=R[B-1],V=R[B],$=R[B+1];if($&&R.length>4){let at=Math.atan2(V[1]-Y[1],V[0]-Y[0])-Math.atan2($[1]-V[1],$[0]-V[0]);Math.cos(at)<.75&&D.push([R[B]])}}let U=B=>new L(i(B[0]),A*e,s(B[1])),k=[];for(let B of D){if(B.length>1){let Y=B.filter((V,$)=>$%2===0||$===B.length-1);v.add(new On(new yn(Y.map(U)),Mn(Y.length,4,90)|0,S*e,z,!1),I,{paint:P})}k.push(B[0],B.at(-1))}k.forEach((B,Y)=>{k.slice(0,Y).some(V=>Math.hypot(V[0]-B[0],V[1]-B[1])<.5)||v.add(H.ball(S*e,z),I,{p:[i(B[0]),A*e,s(B[1])],paint:P})})}let f=(v,g,S,{y:I=g,at:A=[50,75,45]}={})=>u(o,v,g,16777215,I,d(S,...A)),p=(v,g=Le,S=1.1,I=18)=>v.split(/(?=M)/).forEach(A=>u(l,A,S,g,I,null,8)),_=(v,g,S,I=Le,A=18)=>l.add(H.ball(S*e,14),I,{p:[i(v),A*e,s(g)],s:[1,.45,1]});function m(v,g,S,{y:I=0,round:A=1.4,fine:P=!1}={}){let z=zs(v,1.6);Math.hypot(z[0][0]-z.at(-1)[0],z[0][1]-z.at(-1)[1])<.8&&z.pop();let R=A*e,D=new ts(new Fi(z.map(U=>new rt(i(U[0]),-s(U[1])))),{depth:Math.max(.01,g*e-R*2),bevelEnabled:!0,bevelThickness:R,bevelSize:R,bevelOffset:-R,bevelSegments:3});(P?l:o).add(D,Nc(S,-.22),{p:[0,I*e+R,0],r:[-Math.PI/2,0,0],top:Nc(S,.04)})}let x=(v,g,S,I,{h:A=S*.5,up:P=0,ry:z=S,a:R=0}={})=>o.add(new ze(1,40,24),16777215,{p:[i(v),P*e,s(g)],s:[S*e,A*e,z*e],r:[0,-R,0],paint:d(I,v,g,Math.max(S,z))}),M=(v,g,S=3.4,I=18)=>{_(v,g,S,Le,I),_(v+S*.32,g-S*.34,S*.36,16777215,I+S*.5)},b=(v,g,S,I,A,P)=>o.add(H.cone(I*e,Math.abs(S-g)*e,18),A,{p:[i(v),P*e,s((g+S)/2)],r:[S>g?Math.PI/2:-Math.PI/2,0,0]});function y(v,g,S,I=1,A=14,P=7319626){let z=S*Math.PI/180,R=(U,k)=>[v+(U*Math.cos(z)-k*Math.sin(z))*I,g+(U*Math.sin(z)+k*Math.cos(z))*I],D=(U,k)=>R(U,k).map(B=>B.toFixed(2)).join(" ");m(`M${D(0,0)}C${D(8,-14)} ${D(24,-12)} ${D(32,0)}C${D(24,12)} ${D(8,14)} ${D(0,0)}Z`,3,P,{y:A}),p(`M${D(3,0)}L${D(27,0)}`,4160044,.9*I+.2,A+3.4);for(let U of[10,17])for(let k of[-1,1])p(`M${D(U,0)}L${D(U+5,k*5.5)}`,4160044,.6,A+3.3)}return{L:n,k:e,root:r,part:h,T:f,P:m,C:x,line:p,dot:_,eye:M,cone:b,leaf:y,shine:(v,g,S=1.8)=>p(v,16774888,S,g),get b(){return o},done(){for(let v of a)v.b.parts.length&&v.g.add(v.b.build({outline:.045})),v.f.parts.length&&v.g.add(v.f.build({outline:0,shadow:!1}));return r}}}var Yu={a:[19,34,101,106],b:[18,-7,94,115],c:[18,34,96,108],d:[9,-12,108,115],e:[0,32,110,110],f:[15,-7,83,107],g:[5,12,94,160],h:[-1,-7,106,107],i:[11,2,89,115],j:[1,-13,114,149],k:[13,-14,81,107],l:[22,-14,78,106],m:[-2,25,102,107],n:[18,43,82,130],o:[17,28,82,107],p:[18,43,82,159],q:[10,26,101,157],r:[22,43,102,133],s:[20,42,101,108],t:[16,-12,94,109],u:[3,-3,96,107],v:[14,-13,86,113],w:[6,33,99,107],x:[15,25,98,109],y:[3,14,103,158],z:[11,33,89,126]},Uc={b({T:n,P:t,C:e,line:i,dot:s,eye:r}){for(let a of[44,58])n(`M${a} 100V112`,1.7,15044656,{y:2}),n(`M${a-5} 113H${a+6}`,1.6,15044656,{y:2});t("M74 66L94 74L74 82Z",8,15901498,{y:5}),e(50,75,31,4878525,{h:16}),e(52,77,20,11848690,{h:7,up:11}),n("M25 0V100",6.2,4153256,{y:9}),n("M25 0L25 14",6.4,3099272,{y:9}),t("M34 80Q46 68 62 82Q50 98 34 80Z",5,4878525,{y:18}),i("M42 82Q48 86 54 84",3099272,1,23.5),r(64,64,4,19),s(56,69,2,15772064,19)},c({T:n,P:t,C:e,line:i,dot:s}){e(53,75,25,16306330,{h:8}),n("M74 59A27 25 0 1 0 74 91",6.8,15043124,{y:8}),n("M66 96.5Q71 94 74 91",6.9,16773334,{y:8.3});for(let r of["M33 53L40 62","M21 70L33 73","M22 86L34 81","M34 99L40 89"])i(r,11031832,1.7,13.8);t("M64 52L62 35L74 43Z",8,15043124,{y:8}),t("M80 43L91 35L90 52Z",8,15043124,{y:8}),t("M66 48L65 39L71 43Z",1,16169380,{y:16,round:.3,fine:!0}),t("M83 43L89 39L88 48Z",1,16169380,{y:16,round:.3,fine:!0}),e(77,55,15.5,15769676,{h:11,up:9,ry:13.5}),i("M67 54Q70.500 58 74 54",Le,1.2,21),i("M80 54Q83.500 58 87 54",Le,1.2,21),s(77,58.5,1.9,14245994,21),i("M73 61.500Q75 64 77 61.500Q79 64 81 61.500",Le,.9,21),i("M74 44.500V49M77 43.500V49",11031832,1.2,19),i("M80 44.500V49",11031832,1.2,19),i("M65 60L59 59M65 63L60 65",Le,.6,19),i("M89 60L94 59",Le,.6,19)},d({T:n,P:t,C:e,line:i,dot:s,eye:r}){t("M28 64L10 55L22 84Z",9,15317294,{y:2});for(let a of[46,62])n(`M${a} 100V111`,1.8,14711338,{y:2}),t(`M${a} 107L${a+8} 114H${a-7}Z`,3,14711338,{round:.8});e(50,75,31,15778364,{h:16}),n("M75 2V100",6.2,15778364,{y:9}),t("M84 -5Q98 -5 107 1Q98 9 84 8Z",7,15632949,{y:9}),e(75,1,15,16108878,{h:12,up:10}),t("M32 74Q48 60 66 76Q52 96 32 74Z",5,16507530,{y:15}),i("M42 78Q50 84 58 79M46 73Q52 77 58 74",13210666,1,20.5),r(80,-3,3.6,22),i("M87 2H101",11096604,.8,17),s(74,6,2.2,15967626,22)},e({T:n,P:t,C:e,line:i,eye:s}){t("M42 48C26 28 2 34 1 62C1 92 18 108 38 98Z",6,11123400),t("M34 56C24 42 9 48 9 65C9 82 20 93 31 88Z",2,15382717,{y:5.5}),e(51,76,27,11123400,{h:13}),t("M80 70Q97 70 105 53Q112 80 86 85L78 82Z",6,16774358,{y:4}),n("M70 92C78 106 100 108 103 92Q104 84 97 83",5.6,9414071,{y:8}),n("M26 76H76A25 25 0 1 0 70 92",5.4,8361384,{y:11}),s(58,63,4.2,20),i("M51 55.500Q58 51 65 55.500",Le,1.1,18),i("M46 48Q44 40 38 37M52 47Q52 39 48 34",Le,1.1,14);for(let r of["M81 97.500L78.500 104","M88 99L88 105.500","M95 97.500L97.500 103.500"])i(r,6123652,.9,14)},f({T:n,line:t,shine:e,part:i,root:s}){let r=i();for(let a of[22,40,62])n(`M${a} 50V-2`,3.6,12834018,{y:6});n("M40 50V100",5.8,9677242,{y:6}),n("M22 50H62",5.8,9677242,{y:6}),t("M37.500 60V94",16054522,1.3,11.6),t("M26 48H58",16054522,1.1,11.8),i(),n("M74 14C80 22 72 28 77 38",5,15909194,{y:13}),n("M77 38C72 28 80 22 74 14A18 18 0 0 0 40 22V40",5.2,15909194,{y:14}),e("M43 16Q48 7 58 8",19,1.4),s.userData.act=a=>{r.position.z=.42*Math.sin(a*Math.PI*2)*(1-a*.4)}},g({T:n,P:t,C:e,line:i,eye:s}){t("M43 56Q42 26 18 13Q20 40 30 60Z",9,8219224,{y:3}),t("M57 56Q56 26 82 13Q80 40 70 60Z",9,8219224,{y:3});for(let r of["M28 34L35 31","M30 44L39 41","M72 34L65 31","M70 44L61 41"])i(r,5917244,1.1,12.5);t("M28 70L6 64Q8 86 28 86Z",6,14201996,{y:3}),e(50,75,31,12884588,{h:14}),e(50,76,21,15389360,{h:7,up:9.5}),n("M75 50V122A20 17 0 0 1 36 128",6,9070404,{y:10}),e(50,83,10.5,16774370,{h:6,up:14,ry:11}),s(40,69,3.8,20),s(60,69,3.8,20),i("M46.500 81L50 84.500L53.500 81M50 84.500V88Q46 91 44 88M50 88Q54 91 56 88",Le,1.1,21.5);for(let r of["M83 112L91 116","M81 126L89 134","M68 138L70 146","M52 140L50 147"])n(r,1.5,9070404,{y:5});i("M73 104V121Q71 132 58 135",12160354,1.1,16)},h({T:n,P:t,C:e,line:i,eye:s}){n("M3 103H101",2.6,7029535),t("M14 50H92V102H14Z",5,14858359);for(let r of[64,76,88])i(`M81 ${r}H90`,12159565,.9,5.4);for(let r of[64,76,88])i(`M15.500 ${r}H18`,12159565,.9,5.4);t("M1 57L50 13L105 57Z",9,13199941,{y:3});for(let r of["M34 34L22 52","M44 26L38 48","M56 26L62 48","M66 34L78 52","M78 42L91 54"])i(r,9387816,1.2,12.4);t("M27 101V74A23 22 0 0 1 73 74V101Z",2,16768910,{y:5}),t("M36 101Q36 90 50 90Q64 90 64 101Z",5,3903388,{y:6}),e(50,82,10,jn,{h:7,up:11}),t("M39.500 80Q39 69 50 69Q61 69 60.500 80Q50 73.500 39.500 80Z",5,qa,{y:14}),s(46.3,82.5,1.7,19),s(53.7,82.5,1.7,19),i("M46.500 86.500Q50 89.500 53.500 86.500",Le,.8,18.5),n("M25 0V100",5.8,9067054,{y:12}),n("M25 74A25 23 0 0 1 75 74V100",5.8,9067054,{y:12}),i("M23 6V95",12158037,1,17.6)},i({T:n,C:t,line:e,eye:i}){for(let s of["M50 60L28 48L18 58","M50 60L72 48L82 58","M50 74L26 72L14 84","M50 74L74 72L86 84","M50 88L32 98L26 112","M50 88L68 98L74 112"])n(s,2,5074726,{y:6});n("M46 22Q42 10 34 4",1.4,5074726,{y:8}),n("M54 22Q58 10 66 4",1.4,5074726,{y:8}),n("M50 50V100",6,8368196,{y:9}),t(50,28,9,8368196,{h:8,up:8}),e("M45.500 62H54.500M45.500 74H54.500M45.500 86H54.500",5074726,1,14.6),i(46,26.5,2.4,16),i(54,26.5,2.4,16),e("M47 31.500Q50 34 53 31.500",Le,.8,16)},j({T:n,P:t,C:e,line:i,dot:s,eye:r}){n("M18 66C-16 26 16 -10 57 -10C98 -10 130 26 98 66",2,15909194,{y:5}),n("M58 60L20 70",3.8,jn,{y:8}),n("M58 60L96 70",3.8,jn,{y:8}),n("M58 58L41 62",5.2,14243647,{y:8}),n("M58 58L75 62",5.2,14243647,{y:8}),n("M16 76L20 62",3,8015144,{y:9}),n("M100 76L96 62",3,8015144,{y:9}),n("M58 88V122A16 16 0 0 1 31 127",6.4,4161472,{y:9}),n("M58 50V86",6.8,14243647,{y:9.5}),t("M34 117L22 113Q12 112 11 120Q12 128 20 135L33 137Z",12,15632948,{y:2}),i("M28 117L26 134",16777215,1.6,14.5),t("M39 26Q37 3 58 3Q79 3 77 26L79 43Q70 48 67 38H49Q46 48 37 43Z",10,qa),e(58,28,15.5,jn,{h:12,up:8}),t("M42 25Q43 9 58 9Q73 9 74 25Q66 17 58 19Q50 17 42 25Z",7,qa,{y:14}),i("M43 18.500Q58 9.500 73 18.500",15909194,1.7,21.3),r(52,29,2.7,21),r(64,29,2.7,21),i("M53 35Q58 40 63 35",Le,1.1,20.5),s(47.5,34,2.3,15637126,19),s(68.5,34,2.3,15637126,19),i("M52.500 93H63.500",2907281,1,16)},k({T:n,shine:t}){let e={at:[45,50,55]};n(rp(30,3,11.5),5,14920495,{y:7,...e}),n("M30 15V100",5.8,14920495,{y:7,...e}),n("M72 50L32 78L74 100",5.6,14920495,{y:7,...e}),n("M22 23H38",4,13209378,{y:8,...e}),t("M27.500 32V92",12.8,1.3),t("M20.500 -3Q23.500 -8.500 29 -9",12,1.1)},l({T:n,P:t,line:e}){t("M50 -13C86 14 86 66 50 98C14 66 14 14 50 -13Z",6,9424493,{round:2.4});for(let i of[28,48,68]){let s=i===48?21:17;for(let r of[-1,1])n(`M50 ${i}L${50+r*s} ${i-13}`,1.5,5216828,{y:6})}n("M50 0V100",5,5216828,{y:7.5}),e("M48 6V94",8831590,.9,12.4)},m({T:n,P:t,C:e,line:i}){for(let s of[-70,-35,0,35,70]){let r=Math.sin(s*Math.PI/180),a=Math.cos(s*Math.PI/180);n(`M${50+r*19} ${48-a*17}L${50+r*24} ${48-a*21}`,1.5,15901498,{y:2})}e(50,48,14,16303690,{h:6}),t("M4 102Q7 78 18 68Q34 44 50 66Q66 44 82 68Q94 78 97 102Z",7,9684862),n("M2 102H98",3,3893816,{y:5}),n("M18 50V100",5.6,5081674,{y:9}),n("M18 70A16 18 0 0 1 50 70V100",5.6,5081674,{y:9}),n("M50 70A16 18 0 0 1 82 70V100",5.6,5081674,{y:9});for(let s of[34,66])i(`M${s-8} 55Q${s} 49 ${s+8} 55`,16777215,2,14);for(let s of[34,66])i(`M${s} 100V90`,8015144,1.5,8),Gv(i,s)},n({T:n,P:t,line:e,eye:i}){t("M25 98V74A25 23 0 0 1 75 74V98Q68 128 50 129Q32 128 25 98Z",2,13954024,{round:.6});for(let s of["M34 60L66 120","M50 52L74 98","M27 76L50 126","M66 60L34 120","M50 52L26 98","M73 76L50 126"])e(s,7314584,.9,2.4);t("M32 88Q46 72 61 86L70 78V98L61 91Q46 104 32 88Z",9,15632975,{y:2}),e("M47 81Q51 87.500 47 95",12146218,1,11.5),e("M53 85L57 88L53 91",12146218,.8,11.5),i(41,86.5,2.5,12),n("M25 50V100",5.8,10842428,{y:8}),n("M25 74A25 23 0 0 1 75 74V100",5.8,10842428,{y:8});for(let s of["M22 60H28","M22 64H28","M72 90H78","M72 94H78"])e(s,15124879,1,13.4)},o({T:n,C:t,leaf:e,dot:i,shine:s}){t(50,75,31.5,15964718,{h:18}),n("M50 48V39",2.8,9067054,{y:14}),e(52,46,-28,.95,16);for(let[r,a]of[[58,84],[48,90],[64,73],[38,82],[55,68],[68,86],[57,97]])i(r,a,1.3,13791258,18.5);s("M29 70Q32 58 42 54",17,2.2),i(28.5,77,1.9,16774888,15)},p({T:n,cone:t,line:e,shine:i}){t(25,121,151,6.4,15981756,8),t(25,141,158,3.1,3089439,8.6),n("M25 50V122",6.4,15909194,{y:8}),n("M25 75A25 25 0 0 1 75 75A25 25 0 0 1 56 99.300",6.2,15909194,{y:8}),n("M35 95.500A25 25 0 0 0 46 99.700",6.2,15765658,{y:8}),n("M46 99.700A25 25 0 0 0 57 99",6.7,11188159,{y:8}),e("M48.500 94.500V105.500M53.500 94V105",7174786,.9,15),e("M22.500 52V120",16769946,1.1,14.2),e("M28 52V120",13209378,1.1,13.8),i("M34 59Q42 53.500 52 54",14.5,1.3)},q({T:n,P:t,C:e,line:i,dot:s,eye:r,part:a,root:o,k:l}){t("M19 76C9 40 28 26 41 34C48 22 62 27 64 36C77 36 80 50 74 62L50 52Z",8,qa),e(18,80,7,Hv,{h:6,up:4}),e(46,76,27,jn,{h:14,ry:27}),t("M21 70Q20 44 46 44Q70 44 71 66Q62 54 48 58Q32 54 21 70Z",7,qa,{y:11}),r(36,73,3.8,20),r(54,73,3.8,20),i("M31 65Q36 61.500 41 65M49 65Q54 61.500 59 65",Le,1.1,20),e(45,90,4,10893876,{h:3,up:13,ry:4.6}),s(29,83,3,15245700,18),s(61,83,3,15245700,18);let c=a();n("M75 88V140L94 121",6.4,3903388,{y:21}),n("M75 90V91.5",7.2,8177353,{y:23}),t("M66 76Q66 70 72 70H82Q88 70 87 78Q85 84.5 76 84.5Q66 84.5 66 76Z",8,jn,{y:15,round:3}),n("M69 54V74",3.1,jn,{y:21}),s(69,53.2,1.7,15780004,24);for(let[h,d]of[[75.4,68],[80.6,69.2],[85.4,71.2]])n(`M${h} ${d}V77`,2.8,jn,{y:22});i("M72.500 67V77M78 67.500V78M83 69V78",8212272,.55,24.6),n("M67.500 81.500L77.500 78",3,jn,{y:25.5}),s(78.5,77.7,1.5,15780004,28),o.userData.act=h=>{let d=Math.max(0,Math.sin(Math.min(1,h*1.35)*Math.PI))**.7;c.position.x=-24*l*d,c.position.z=23*l*d}},r({T:n,P:t,line:e,eye:i}){e("M70 60Q84 68 84 99",Le,.9,6),t("M84 97Q98 106 93 119L101 131H76L82 119Q71 106 84 97Z",9,6269392),i(87,106,2.5,10.5),e("M78 112Q83.500 116 90 113",3108756,.9,10),e("M84 131L85 124M91 131L89 124",3108756,.8,10),n("M30 50V100",5.8,9067054,{y:7}),n("M30 74A22 22 0 0 1 70 60",5.2,10119736,{y:7});for(let s of[80,85,90])n(`M25 ${s}H35`,2.2,15901498,{y:11});e("M36 63Q44 52.500 56 52.500",13080160,1,12.4)},s({T:n,C:t,line:e,dot:i,eye:s}){n("M88 55H94",1.1,14172463,{y:9}),n("M94 55L99 51",1,14172463,{y:9}),n("M94 55L99 59",1,14172463,{y:9}),n("M70 56C62 46 32 46 32 62C32 76 70 72 70 87C70 104 36 104 28 92",6.6,5808196,{y:8}),t(77,54,13,7322456,{h:9,up:9,ry:10});for(let[r,a]of[[59,50],[47,50],[36,56],[36,69],[50,74.5],[64,79],[69,90],[58,98.5],[44,99]])i(r,a,2.6,15980124,14);s(80,50.5,2.9,18.5),e("M80 58.500Q85 60 88 57",Le,.8,17),i(75,57,1.8,15772064,18)},t({T:n,P:t,C:e,line:i,dot:s,eye:r}){n("M46 94Q74 112 80 84Q82 74 90 76",3.2,15635508,{y:5}),n("M88 75.600L90 76",3.4,Le,{y:5}),e(36,102,7.5,16774370,{h:8,up:4,ry:6}),e(54,102,7.5,16774370,{h:8,up:4,ry:6}),n("M45 22V98",7.4,15635508,{y:9}),n("M25 50H68",5.4,15635508,{y:9}),e(24,50,6.6,16774370,{h:6.6,up:9}),e(69,50,6.6,16774370,{h:6.6,up:9});for(let a of[31,59])e(a,-10,7,15635508,{h:7,up:6}),s(a,-9,3.6,16173476,13);e(45,4,19,16099662,{h:13,up:9,ry:18}),e(45,11,10,16774370,{h:4,up:19,ry:7}),r(37,1,2.8,22),r(53,1,2.8,22),t("M41.500 6.500H48.500L45 10.500Z",1.5,Le,{y:23,round:.4,fine:!0}),i("M45 10V13M40.500 13Q42.500 16.500 45 13Q47.500 16.500 49.500 13",Le,.8,24),i("M45 -13V-6M38.500 -12L40 -6M51.500 -12L50 -6",Le,1.2,21.5),i("M28 5L34 6M28 10L34 10M62 5L56 6M62 10L56 10",Le,1,19.5);for(let a of["M39 32H46","M51 40H44","M39 64H46","M51 73H44","M39 82H46","M33 46.500V53.500","M58 46.500V53.500"])i(a,Le,1.3,16.3)},u({T:n,P:t,C:e,line:i}){t("M25 50V76A25 24 0 0 0 75 76V50Q67 60 58 50Q50 60 42 50Q33 60 25 50Z",6,16228492),n("M50 98V16Q50 4 61 4Q71 5 70 15",2.8,9067054,{y:8}),i("M40 55Q38 80 48 97M60 55Q62 80 52 97",11746600,1,6.6),n("M25 50V76A25 24 0 0 0 75 76V50",5.6,14243647,{y:8}),n("M75 50V100",5.6,14243647,{y:8});for(let[s,r]of[[9,24],[27,16],[88,30],[90,8]])t(`M${s} ${r-10}Q${s+7} ${r+1} ${s+5} ${r+4}Q${s} ${r+9} ${s-5} ${r+4}Q${s-7} ${r+1} ${s} ${r-10}Z`,5,4828906)},v({T:n,P:t,C:e,line:i,dot:s}){for(let[r,a,o]of[["M36 54L26 18",26,14],["M50 54V4",50,0],["M64 54L74 18",74,14]]){n(r,2,5216828,{y:3});for(let l=0;l<6;l++){let c=l*Math.PI/3+.5;e(a+Math.cos(c)*6.6,o+Math.sin(c)*6.6,5.2,a===50?16303690:15966392,{h:4,up:6})}e(a,o,4.4,a===50?14250778:16307802,{h:5,up:7})}n("M42 40Q34 36 32 40",1.8,5216828,{y:3}),t("M25 50H75L51 100H49Z",6,11127278),t("M35 101H65L68 112H32Z",10,4161472),n("M25 50L50 100L75 50",5.8,4161472,{y:8}),i("M37 60H63",16777215,1.4,6.8),i("M42 70H58",16777215,1.2,6.8),s(50,80,2,16777215,6.8)},w({T:n,C:t,line:e,dot:i,eye:s}){n("M14 50L32 100L50 62L68 100L86 50",6.6,15043206,{y:8});for(let r of["M15 66L25 62","M20 81L30 77","M36 78L45 82","M55 82L64 78","M70 77L80 81","M75 63L85 66"])e(r,12081754,1.2,14.2);t(86,46,12,15769754,{h:10,up:9}),s(82,44,2.7,19.5),s(90,44,2.7,19.5),e("M82 50Q86 54 90 50",Le,1,19),i(78.5,49,1.8,14707306,18),i(93.5,49,1.8,14707306,18)},x({T:n,P:t,line:e}){t("M16 43L29 27H97L84 43Z",5,14462572),t("M84 43L97 27V95L84 108Z",5,11039808),t("M16 42H85V108H16Z",12,13209426,{round:1.8}),n("M28 50L72 100",5.2,15981722,{y:10}),n("M72 50L28 100",5.2,15981722,{y:10.6}),e("M20 46H80M20 104H80M20 46V104M81 46V104",10119218,.9,12.2),e("M56 28L45 42",15981722,2.4,5)},y({T:n,P:t,C:e,line:i,dot:s}){n("M25 50V76A25 24 0 0 0 75 76",4.6,15983293,{y:5.5}),n("M75 50V121C75 140 64 149 50 149C39 149 31 143 23 137",4.6,15983293,{y:5.5}),n(rp(25,43,7.5),2.8,15983293,{y:5.5}),n("M84 34L95 22",7,3903388,{y:9}),e(80,38,13,jn,{h:11,up:9,ry:12});for(let[r,a]of[[69,40],[73,47],[80,50]])n(`M${r+7} ${a-8}L${r} ${a}`,3.6,jn,{y:15});e(19,141,15.5,14172463,{h:19}),e(19,141,9.5,16303690,{h:6,up:15.5}),e(19,141,4,16775920,{h:3,up:20}),i("M7.500 137.500Q10 130 16 128",16761e3,1.4,17)},z({T:n,P:t,line:e,b:i,k:s,L:r}){t("M12 34H88V116H12Z",4,6062284,{round:1.8}),e("M17 39H83V111H17Z",15978634,.7,4.3),n("M28 50H72L28 100H72",5.8,13225682,{y:6});for(let a of zs("M31 50H69",5))e(`M${a[0]} 47V53`,6122098,1,11.4);for(let a of zs("M66 57L34 93",5))e(`M${a[0]-2.2} ${a[1]-2}L${a[0]+2.2} ${a[1]+2}`,6122098,1,11.4);for(let a of zs("M31 100H60",5))e(`M${a[0]} 97V103`,6122098,1,11.4);t("M64 91H81V109H64Z",7,15901498,{y:9}),n("M72.500 108V121",4,15901498,{y:9}),e("M69 97H76",11101722,1.2,16.3)}};function Gv(n,t){n(`M${t} 88V84`,4160044,5,8)}function ap(n,t){let e=qu(n,s=>s);for(let s of Bs[n.ch])e.T(s,6.2,t,{y:7});let i=e.done();return i.position.set(n.cx,0,n.cz),i}var Wv=(n,t,e,i,s,r,a=-.3,o=.42)=>{let l=new It(n),c=new It(t),h=new It(e),d=new It;return(u,f,p)=>{let _=((u-i)*.65+(p-s)*.76)/r;return d.copy(l).lerp(c,os(a-.22,a+.22,_)).lerp(h,os(o-.22,o+.22,_))}};function op(n,t,e,i,s,{y:r=i,top:a=null,paint:o=null}={}){let l=typeof e=="number"?t.strokes[e]:e,c=Math.hypot(l[0][0]-l.at(-1)[0],l[0][1]-l.at(-1)[1])<.02&&l.length>8,h=c?l.slice(0,-1):l;if(h.length>2&&n.add(new On(new yn(h.filter((d,u)=>u%2===0||u===h.length-1).map(d=>new L(d[0]-t.cx,r,d[1]-t.cz)),c),Math.min(90,h.length),i,14,c),s,{top:a,paint:o}),!c)for(let d of[h[0],h.at(-1)])n.add(H.ball(i,14),s,{p:[d[0]-t.cx,r,d[1]-t.cz],top:a,paint:o})}function Xv(n,t,e,i,s,r,a=et.leaf){let o=[];for(let c=0;c<=12;c++){let h=c/12;o.push([h*r,Math.sin(h*Math.PI)**.75*r*.27])}for(let c=11;c>0;c--){let h=c/12;o.push([h*r,-(Math.sin(h*Math.PI)**.75)*r*.27])}let l=new Kt().makeTranslation(t,e,i).multiply(new Kt().makeRotationY(s)).multiply(new Kt().makeRotationX(-Math.PI/2+.25));n.add(H.slab(o,.06,.03),a,{m:l}),n.add(H.tube([[0,0,.07],[r*.5,0,.08],[r*.92,0,.07]],.028,8),et.leafLight,{m:l});for(let c of[.3,.5,.7])for(let h of[-1,1])n.add(H.tube([[r*c,0,.07],[r*(c+.07),h*r*.07,.075],[r*(c+.13),h*r*.13,.07]],.016,5),et.leafLight,{m:l})}var lp={a(n,t){let e=t.at(50,75)[0]-t.cx,i=t.at(50,75)[1]-t.cz,s=t.k/.062,r=25*t.k,a=r+.33*s,o=(h,d)=>[e+Math.cos(h)*d*a,s*(.95*Math.sqrt(1-d*d)+.01),i+Math.sin(h)*d*a];n.add(new ze(1,64,40),16777215,{p:[e,0,i],s:[a,.95*s,a],paint:Wv(16216154,14630712,11018024,e,i,a,-.42,.5)}),n.add(H.tube([o(3.35,.7),o(3.65,.71),o(3.95,.7),o(4.2,.69)],.085*s,16),16773606);for(let[h,d]of[[3.35,.085],[4.2,.085],[3.02,.075]])n.add(H.ball(d*s,12),16773606,{p:o(h,.7)});op(n,t,[50,62,75,88,100].map(h=>t.at(75,h)),.33*s,16777215,{y:.56*s,paint:(h,d)=>d>.7*s?11039808:d>.45*s?9067052:7029535});let[l,c]=[t.at(76,52)[0]-t.cx,t.at(76,52)[1]-t.cz];Xv(n,l,.9*s,c,.55,1.4*s)}},qv=(n,t)=>t.strokes.forEach((e,i)=>op(n,t,i,.3,et.leaf)),cp=n=>!!(lp[n]||Uc[n]);function Fc(n){if(Uc[n.ch]){let i=qu(n);Uc[n.ch](i);let s=i.done();return s.position.set(n.cx,0,n.cz),s}let t=new Ft;(lp[n.ch]||qv)(t,n);let e=new fe;return e.add(t.build({outline:.045})),e.position.set(n.cx,0,n.cz),e}function Zu(n,t=6){let e=vi*t,i=t*2,s=[],r=[],a=[.043,.036],o=new It(n[0]),l=new It(n[1]),c=new It,h=new Ft,d=(m,x)=>{let[M,b]=Xa(m),y=Math.abs(Math.sin(m*vi*Math.PI));return[(ls[0]+(M-ls[0])*x-50)*a[0],.1+.5*Math.max(0,Math.sin(Math.PI*Math.pow(x,.75)))**.6+.07*y*x*(1-x*.6),(ls[1]+(b-ls[1])*x-50)*a[1]]};for(let m=0;m<=i;m++)for(let x=0;x<=e;x++)s.push(...d(x/e,.1+.88*m/i));for(let m=0;m<i;m++)for(let x=0;x<e;x++){let M=m*(e+1)+x,b=M+e+1;r.push(M,M+1,b,M+1,b+1,b)}let u=new Ne;u.setAttribute("position",new Qt(s,3)),u.setIndex(r),u.computeVertexNormals();let f=0,p=(ls[1]-50)*a[1];h.add(u,16777215,{paint:(m,x,M)=>{let b=Math.atan2(m-f,p-M),y=Math.hypot(m-f,M-p),T=.5+.5*Math.cos(b*11.5);return c.copy(o).lerp(l,.1*(1-T)+.2*os(.55,1,Math.sin(y*5.2))+.3*os(1.1,.3,y))}});let _=[...Array.from({length:e+1},(m,x)=>Xa(x/e)),[64,82],[68,97],[32,97],[36,82]].map(([m,x])=>[(m-50)*a[0],(50-x)*a[1]]).reverse();if(h.add(H.slab(_,.12,.02),n[1],{p:[0,.06,0],r:[-Math.PI/2,0,0]}),t>3)for(let m=1;m<vi;m++)h.add(H.tube(Array.from({length:9},(x,M)=>d(m/vi,.12+.85*M/8)),.032,16),n[1]);return h}var Yv=n=>Wa[(n.charCodeAt(0)-97)%5];function hp(n,t){let e=new fe;e.add(Zu(Yv(t)).build({outline:.04}));let i=new Ie(new Oi(2,2),new _n({map:n,transparent:!0,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.scale.set(1.45,1.04,1),i.position.set(0,.8,-.14),i.renderOrder=3,e.add(i),e}var Ju={value:0};function up(n,t=.05,e=!0){return n.onBeforeCompile=i=>{i.uniforms.uT=Ju,i.vertexShader=`uniform float uT;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      { ${e?"vec3 ip=instanceMatrix[3].xyz;":"vec3 ip=modelMatrix[3].xyz;"} float k=max(0.,position.y)*${t.toFixed(3)};
        transformed.x+=k*sin(uT*1.5+ip.x*.7+ip.z+position.x*1.3); transformed.z+=k*.6*sin(uT*1.1+ip.z*.9+position.z*1.7); }`),i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",`vec3 normal = normalize( vNormal );
vec3 nonPerturbedNormal = normal;`)},n.customProgramCacheKey=()=>"windy"+t+e,n}function ks(n,t,e,i,s,{seg:r=5,notch:a=0,yaw:o=0,pitch:l=.6,y:c=0,twist:h=0}={}){let d=[],u=[],f=[],p=new It(i),_=new It(s),m=new It;for(let b=0;b<=r;b++){let y=b/r,T=l-e*y*y,v=n*y,g=v*Math.cos(T*.85),S=c+v*Math.sin(T)*.9,I=t*Math.pow(Math.sin(Math.PI*Math.min(1,.12+y*.88)),.75)*(b===r?.05:1);a&&b%2&&(I*=1-a),m.copy(p).lerp(_,y*.9);for(let A of[-1,0,1]){d.push(g,S-Math.abs(A)*I*.25,A*I);let P=A?1:1.18;u.push(Math.min(1,m.r*P),Math.min(1,m.g*P),Math.min(1,m.b*P))}if(b){let A=(b-1)*3;f.push(A,A+3,A+1,A+1,A+3,A+4,A+1,A+4,A+2,A+2,A+4,A+5)}}let x=new Ne;x.setAttribute("position",new Qt(d,3)),x.setAttribute("color",new Qt(u,3)),x.setIndex(f),h&&x.rotateX(h),x.rotateY(o),x.computeVertexNormals();let M=x.attributes.normal;for(let b=0;b<M.count;b++){let y=M.getY(b)<0?-1:1;M.setXYZ(b,M.getX(b)*y*.6,Math.abs(M.getY(b))+.5,M.getZ(b)*y*.6+.2)}return x=x.toNonIndexed(),x}var $u=n=>n.geometry(),dp={fern(){let n=Tn(2),t=[];for(let e=0;e<11;e++)t.push(ks(1+n()*.35,.17,1.5+n()*.5,4028972,9224266,{seg:9,notch:.55,yaw:e*.571+n()*.3,pitch:1+n()*.25}));return yi(t)},grass(){let n=Tn(3),t=[];for(let e=0;e<8;e++)t.push(ks(.4+n()*.3,.035,.7,5212720,11063130,{seg:3,yaw:n()*6.28,pitch:1.2+n()*.25}));return yi(t)},broad(){let n=Tn(5),t=[];for(let e=0;e<9;e++)t.push(ks(.75+n()*.3,.26,1.2,3107636,7319108,{seg:5,yaw:e*.72,pitch:.85+n()*.4}));return yi(t)},crop(){let n=Tn(15),t=[];for(let e=0;e<6;e++)t.push(ks(.7+n()*.3,.26,1.2,4160820,8830796,{seg:2,yaw:e*1.05,pitch:.95+n()*.3}));return yi(t)},banana(){let n=Tn(6),t=[],e=new Ft;e.add(H.cyl(.11,.18,1.7,9),9083466,{p:[0,.85,0],top:10138962}),e.add(H.cyl(.185,.2,.5,9),8018484,{p:[0,.25,0]}),t.push($u(e));for(let i=0;i<9;i++)t.push(ks(1.5+n()*.5,.3,1.5+n()*.6,4887093,10473554,{seg:8,notch:.12,yaw:i*.7+n()*.3,pitch:.95+n()*.5,y:1.62}));return t.forEach(i=>{delete i.attributes.uv}),yi(t)},palm(){let n=Tn(7),t=[],e=new Ft;for(let i=0;i<9;i++)e.add(H.cyl(.115-i*.004,.14-i*.004,.5,8),i%2?9729098:11044698,{p:[Math.sin(i*.16)*.35,.25+i*.47,0]});t.push($u(e));for(let i=0;i<13;i++){let s=ks(1.9+n()*.4,.27,2+n()*.6,4162610,9619276,{seg:11,notch:.6,yaw:i*.483,pitch:.9+n()*.45,y:0});s.translate(.35,4.3,0),t.push(s)}return yi(t)},bamboo(){let n=Tn(8),t=[],e=new Ft;for(let i=0;i<7;i++){let s=n()*6.28,r=.1+n()*.42,a=Math.cos(s)*r,o=Math.sin(s)*r,l=[a*.16,o*.16],c=9+n()*3|0,h=[8824894,10139722,7903800][i%3];for(let d=0;d<c;d++){let u=d*.55;if(e.add(H.cyl(.062,.066,.53,6),h,{p:[a+l[0]*u,u+.27,o+l[1]*u]}),e.add(H.cyl(.076,.076,.045,5),12832638,{p:[a+l[0]*u,u+.54,o+l[1]*u]}),d>4)for(let f=0;f<3;f++){let p=ks(.7+n()*.35,.065,1.2,5936687,11129176,{seg:3,yaw:n()*6.28,pitch:.5+n()*.4});p.translate(a+l[0]*u,u+.5,o+l[1]*u),t.push(p)}}}return t.push($u(e)),yi(t)}};function fp(n,t,e,{shadow:i=!1,tint:s=.15}={}){let r=new Ni(n,t,e.length),a=new Xe,o=new It,l=Tn(e.length+7);return e.forEach(([c,h,d=1,u=l()*6.28,f=null,p=1],_)=>{a.position.set(c,f??0,h),a.rotation.set(0,u,0),a.scale.set(d,d*p,d),a.updateMatrix(),r.setMatrixAt(_,a.matrix);let m=1-s+l()*s*2;o.setRGB(m*(.96+l()*.1),m,m*(.9+l()*.12)),r.setColorAt(_,o)}),r.castShadow=i,r.receiveShadow=!1,r.frustumCulled=!1,r.raycast=()=>{},r}var Nr=[7.4,7.4],Za=768,Ya=-3.1,Zv=.84,$v=n=>n<.6?-Math.pow(Math.cos(n/.6*Math.PI/2),.7):.42*Math.sin((n-.6)/.4*Math.PI),Jv=Array.from({length:30},(n,t)=>{let e=1-(t+.5)/30,i=Math.round(255*(.5+.5*$v(e)));return[1-t/30,`rgb(${i},${i},${i})`]});function pp(){let n=document.createElement("canvas");n.width=n.height=Za;let t=n.getContext("2d"),e=new di(n);e.colorSpace=Qn,e.generateMipmaps=!1,e.minFilter=en;let i={x:t,t:e,wide(s){n.width!==s&&(n.width=s,e.dispose())},clear(){t.fillStyle="rgb(128,128,128)",t.fillRect(0,0,n.width,Za),e.needsUpdate=!0}};return i.clear(),i}var Kv=`
uniform float uT, uShore, uWet, uDig, uGuide, uCalm; uniform vec4 uPage, uRule; uniform vec3 uRuleX; uniform sampler2D tDig, tGuide; varying vec3 vP;
float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
vec2 pageUv(vec2 p){ vec2 q = (p - uPage.xy) / uPage.zw + .5; return vec2(q.x, 1. - q.y); }
float inPage(vec2 u){ vec2 a = smoothstep(vec2(0.), vec2(.02), u) * smoothstep(vec2(0.), vec2(.02), 1.-u); return a.x*a.y; }
vec2 crumb(vec2 p){ return p + (vec2(vn(p*7.), vn(p*7.+31.)) - .5) * .085 + (vec2(vn(p*21.), vn(p*21.+11.)) - .5) * .035; }
/* one line of the handwriting page */
float rule(vec2 p, float z){ return smoothstep(.036, .02, abs(p.y - z + (vn(p*6.) - .5) * .02)); }
float dug(vec2 p){ vec2 u = pageUv(crumb(p)); return (texture2D(tDig, u).r - .502) * 2. * uDig * inPage(u); }
float drawn(vec2 p){ vec2 u = pageUv(crumb(p)); return (texture2D(tGuide, u).r - .502) * 2. * uGuide * inPage(u); }
float high(vec2 p){ return dug(p) + drawn(p) * .42 + (vn(p*3.1) - .5) * .05; }
float line(float x){ return uCalm * (.55 * sin(x*.42 + 1.1) + .35 * sin(x*1.05 - .6) + (vn(vec2(x*.9, 4.)) - .5) * .5); }
float shoreAt(vec2 p){ return uShore + line(p.x) + .13 * sin(uT*.7 + p.x*.5); }
`,Qv=`
{ vec2 p = vP.xz; float e = .035; float hx = high(p+vec2(e,0.)) - high(p-vec2(e,0.)), hz = high(p+vec2(0.,e)) - high(p-vec2(0.,e));
  float dry = smoothstep(-.25, .25, p.y - shoreAt(p)); normal = normalize((viewMatrix * vec4(normalize(vec3(-hx*3.1*dry, 1., -hz*3.1*dry)), 0.)).xyz); }
`,jv=`
{ vec2 p = vP.xz; float d = p.y - shoreAt(p), big = vn(p*.33 + 7.);
  vec3 sand = mix(vec3(.905,.735,.47), vec3(.985,.86,.61), big);
  sand *= 1. - .05 * smoothstep(.45, .75, vn(vec2(p.x*.35 + p.y*.2, p.y*1.5)));
  float g = h2(floor(p*34.)); sand *= 1. - .13*step(.955, g) + .08*step(g, .03);
  float H = dug(p), Q = drawn(p);
  sand = mix(sand, vec3(.76,.53,.29), smoothstep(.12, .5, -Q) * .80); sand += .11 * clamp(Q*2.2, 0., 1.);
  sand = mix(sand, vec3(.43,.26,.125), clamp(-H*1.25, 0., 1.) * .80); sand += .09 * clamp(H*2.2, 0., 1.);
  /* the four lines: blue, red, red, blue. A groove cuts through them */
  float on = uRuleX.z * smoothstep(uRuleX.y, uRuleX.y - .06, abs(p.x - uRuleX.x)) * (1. - smoothstep(.12, .4, -H));
  sand = mix(sand, vec3(.13,.40,.72), max(rule(p, uRule.x), rule(p, uRule.w)) * on * .9); sand = mix(sand, vec3(.84,.20,.13), max(rule(p, uRule.y), rule(p, uRule.z)) * on * .9);
  float wet = max(smoothstep(1.25, .0, d), smoothstep(.35, -.35, p.y - uWet - line(p.x)));
  sand *= mix(vec3(1.), vec3(.80,.77,.74), wet);
  /* water: clear at the edge, blue-green further out, with big soft facets */
  float dp = max(0., -d); vec2 q = p + vec2(sin(uT*.35 + p.y*.6), cos(uT*.3 + p.x*.5)) * .22; vec2 c = floor(vec2(q.x*.62 + q.y*.36, q.y*.95 - q.x*.2)); vec2 f = fract(vec2(q.x*.62 + q.y*.36, q.y*.95 - q.x*.2));
  float facet = h2(c + step(f.x, f.y) * 17.); vec3 deep = mix(vec3(.30,.72,.68), vec3(.10,.47,.58), smoothstep(.6, 4.5, dp)); deep *= .95 + .11 * facet;
  vec3 water = mix(sand * vec3(.80,.97,.90), deep, .34 + .64 * smoothstep(0., 1.3, dp));
  float br = vn(p*2.6 + uT*.12), t2 = uT*.16;
  float foam = smoothstep(.17, .1, abs(d + .06)) * smoothstep(.12, .3, br + .22);
  for (int i = 0; i < 3; i++) { float k = fract(t2 + float(i)/3.); float at = -4.6 * (1.-k) - .25; float w = .06 + .05*k; foam = max(foam, smoothstep(w, w*.4, abs(d - at + (vn(vec2(p.x*.8 + float(i)*9., uT*.1))-.5)*1.1)) * smoothstep(.42, .62, vn(vec2(p.x*.55 + float(i)*13., float(i)*3. + uT*.05))) * sin(k*3.1416)); }
  water = mix(water, vec3(1.,.985,.93), foam * .92);
  water += vec3(1.,.86,.55) * .5 * smoothstep(.93, .97, vn(p*vec2(3.2,7.) + vec2(uT*.35, uT*.2))) * smoothstep(1., 3., dp);
  diffuseColor.rgb = mix(water, sand, smoothstep(-.03, .03, d)); }
`;function mp(n){n.background=new It(3904421);let t=pp(),e=pp(),i={uT:{value:0},uShore:{value:Ya},uWet:{value:-20},uDig:{value:1},uGuide:{value:0},uCalm:{value:1},uRule:{value:new _e},uRuleX:{value:new L},uPage:{value:new _e(0,0,...Nr)},tDig:{value:t.t},tGuide:{value:e.t}},s=new wa({color:16777215});s.onBeforeCompile=b=>{Object.assign(b.uniforms,i),b.vertexShader=`varying vec3 vP;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vP = (modelMatrix * vec4(position, 1.)).xyz;`),b.fragmentShader=Kv+b.fragmentShader.replace("#include <color_fragment>",jv).replace("#include <normal_fragment_maps>",Qv)};let r=new Ie(new Oi(70,50),s);r.rotation.x=-Math.PI/2,r.receiveShadow=!0,n.add(r),n.add(new Is(16773596,13081192,1.75));let a=new Ps(16768160,2.35);a.position.set(-7.5,9.5,-5),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.bias=-4e-4,a.shadow.normalBias=.03,a.shadow.radius=4,Object.assign(a.shadow.camera,{left:-12,right:12,top:11,bottom:-11,near:1,far:32}),n.add(a,a.target);let o=Tn(11),l=(b,y,T,v=0,g=1,S=0)=>(b.position.set(y,S,T),b.rotation.y=v,b.scale.setScalar(g),b.userData.out=Math.abs(y)-(g>1?1:.3),c.push(b),n.add(b),b),c=[],h=(b,y,T)=>{let v=new Ft;return v.add(H.rock(1,b,1),y,{s:[1,.72,.86],top:T,flat:!0}),v.build({outline:.035})},d=[];for(let[b,y,T,v]of[[-4.9,-3.75,.5,1],[-3.95,-4.25,.3,2],[-6.6,-3.9,.7,3],[4.1,-4,.45,4],[5,-3.6,.28,5],[7,-3.9,.8,6],[-1.6,-5.9,.6,7],[2.2,-6.8,.9,8]]){l(h(v,9405818,13615789),b,y,v,T,.12);let g=new Ie(new Rs(1.1,1.16,40),new _n({color:16775400,transparent:!0,opacity:.8,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.position.set(b,.02,y),g.userData={s:T,k:v},n.add(g),d.push(g)}let u=new Ft,f=new Ft;for(let b=0;b<46;b++){let y=o()<.5?-1:1,T=y*(4.3+o()*6),v=-1.8+o()*8,g=.07+o()*.17;(Math.abs(T)<6.6?u:f).add(H.rock(g,b,1),[10787466,9274488,12891547,11569766][b%4],{p:[T,g*.3,v],s:[1,.65,.85],flat:!0})}for(let[b,y]of[[u,4.1],[f,6.4]]){let T=b.build({outline:.014});T.userData.out=y,c.push(T),n.add(T)}for(let[b,[y,T,v]]of[[-4.9,3.1,.5],[5,2.4,-.7],[-6.2,.2,2.2],[6,.4,1.1],[4.5,-1.9,-.3],[-4.6,-1.9,.9],[-5.6,5.2,.3],[5.9,4.6,-.4]].entries())l(Zu(Wa[b%5],2).build({outline:.07}),y,T,v,.17);let p=b=>{let y=new Ft;return y.add(H.tube([[-.9,.1,.1],[-.3,.13,-.03],[.35,.12,.04],[.95,.1,-.12]],.1,14),9069112,{top:12094037}),b&&(y.add(H.tube([[.2,.12,.02],[.55,.16,.28],[.85,.12,.5]],.065,10),9069112,{top:12094037}),y.add(H.tube([[.55,.12,-.02],[.8,.15,-.3]],.05,8),9069112)),y.build({outline:.02})};l(p(!0),5.6,-.9,.45,1.1),l(p(!1),-5.9,-1.3,-.35,1.05);let _=up(new Bi({vertexColors:!0,gradientMap:zu,side:En}),.05),m=(b,y)=>n.add(fp(dp[b](),_,y,{tint:.1,shadow:!0}));m("fern",[[-8.4,.9,1.15],[8.2,1.5,1.15],[-7.6,4.6,1.2],[7.7,5,1.2],[3.9,7.6,1.1],[-3.8,7.7,1.1]]),m("broad",[[-9,2.7,1.3],[8.8,3.3,1.3],[8.1,-1.2,1.1],[-8.3,-1.3,1.1]]);let x=b=>[((b[0]-i.uPage.value.x)/i.uPage.value.z+.5)*t.x.canvas.width,((b[1]-i.uPage.value.y)/Nr[1]+.5)*Za];function M(b,y,T=Zv){let v=b.x;b.clear(),v.lineCap=v.lineJoin="round";let g=y.filter(S=>S.length).map(S=>S.map(x));if(g.length){for(let[S,I]of Jv){v.strokeStyle=I,v.lineWidth=Math.max(1,S*T/Nr[1]*Za);for(let A of g){v.beginPath(),v.moveTo(...A[0]),A.length===1&&v.lineTo(A[0][0]+.01,A[0][1]);for(let P=1;P<A.length;P++)v.lineTo(...A[P]);v.stroke()}}b.t.needsUpdate=!0}}return{U:i,sun:a,ground:r,shore:Ya,page(b,y,T=Nr[0]){let v=Math.round(Za*T/Nr[1]);t.wide(v),e.wide(v),i.uPage.value.set(b,y,T,Nr[1]),this.clear()},rules(b,y=0,T=0){i.uCalm.value=b?.2:1,this.shore=i.uShore.value=b?Math.min(Ya,b[0]-.35):Ya;for(let v of c)v.visible=!b||v.userData.out>Math.max(T-y,T+y)+.7||v.position.z<Ya;i.uRuleX.value.set(y,T,b?1:0),b&&i.uRule.value.set(...b)},dig:(b,y)=>M(t,b,y),guide:(b,y)=>M(e,b,y),clear(){t.clear(),e.clear(),i.uDig.value=1,i.uGuide.value=0},tick(b){i.uT.value=Ju.value=b,d.forEach(y=>{let T=(b*.28+y.userData.k*.37)%1;y.scale.setScalar(y.userData.s*(1+T*.42)),y.material.opacity=.75*Math.sin(T*Math.PI)})}}}function gp(n,t=90){let e=new ze(.095,12,8);e.scale(1,.7,1);let i=new Ni(e,new Bi({color:16777215,gradientMap:zu}),t),s=new Xe,r=[],a=1;return i.castShadow=!0,i.frustumCulled=!1,i.count=0,n.add(i),{set(o,l=1){a=l,r=o.map(c=>({x:c[0],z:c[1],key:c[2],s:0,want:1})),i.count=Math.min(t,r.length)},hide(o){for(let l of r)o(l.key)&&(l.want=0)},tick(o){r.slice(0,t).forEach((l,c)=>{l.s+=(l.want-l.s)*Math.min(1,o*9),s.position.set(l.x,.05,l.z),s.scale.setScalar(Math.max(.001,l.s*a)),s.updateMatrix(),i.setMatrixAt(c,s.matrix)}),i.instanceMatrix.needsUpdate=!0},get size(){return r.filter(o=>o.want).length}}}function xp(n,t=12){let e=new Ft;e.add(H.slab([[-.3,.075],[.02,.075],[.02,.24],[.36,0],[.02,-.24],[.02,-.075],[-.3,-.075]],.07,.015),2066134,{r:[-Math.PI/2,0,0]});let i=e.build({outline:.045,outlineColor:16777215}),s=Array.from({length:t},(o,l)=>{let c=l?i.clone():i;return c.castShadow=!1,c.children.forEach(h=>{h.castShadow=!1}),c.visible=!1,n.add(c),c}),r=[],a=1;return{set(o,l=1){a=l,r=o.slice(0,t).map(c=>({...c,s:0,want:0})),s.forEach((c,h)=>{c.visible=!1,r[h]&&(c.rotation.y=-r[h].a)})},show(o){for(let l of r)l.want=o(l)?1:0},tick(o,l){r.forEach((c,h)=>{c.s+=(c.want-c.s)*Math.min(1,l*12);let d=s[h],u=.07*a*Math.sin(o*5);d.visible=c.s>.03,d.scale.setScalar(c.s*a),d.position.set(c.x+Math.cos(c.a)*u,.16,c.z+Math.sin(c.a)*u)})},get list(){return r}}}function _p(){let i=new fe,s=new fe;i.add(s);let r=new Ft;r.add(H.ball(.42,20),12732966,{p:[0,.3,0],s:[1.12,.62,.86],top:15231036});for(let[c,h]of[[-.18,-.05],[.2,-.08],[.02,.08],[-.04,-.2]])r.add(H.ball(.05,8),16095850,{p:[c,.535-Math.abs(c)*.2,h],s:[1,.35,1]});for(let c of[-1,1])r.add(H.cyl(.035,.045,.2,8),12732966,{p:[c*.15,.58,.24],r:[.25,0,-c*.15]}),r.add(H.ball(.105,22),et.white,{p:[c*.165,.72,.27]}),r.add(H.ball(.062,18),et.black,{p:[c*.155,.745,.345]}),r.add(H.ball(.022,10),16777215,{p:[c*.155+.025,.79,.385]});r.add(H.tube([[-.1,.3,.355],[0,.265,.375],[.1,.3,.355]],.016,8),8006164),s.add(r.build({outline:.02}));let a=[];for(let c of[-1,1])for(let h=0;h<3;h++){let d=new Ft,u=(h-1)*.05;d.add(H.tube([[0,0,0],[c*.22,.12,u],[c*.4,-.2,u*2.2]],.045,10),12732966,{top:15231036});let f=new fe;f.add(d.build({outline:.016})),f.position.set(c*.36,.24,(h-.8)*.2),f.userData={s:c,i:h},s.add(f),a.push(f)}let o=[-1,1].map(c=>{let h=new Ft;h.add(H.tube([[0,0,0],[c*.2,.08,.1],[c*.24,.14,.26]],.055,8),12732966,{top:15231036}),h.add(H.ball(.16,20),15231036,{p:[c*.24,.16,.38],s:[.85,.7,1.1],top:16095850});for(let u of[-1,1])h.add(H.cone(.075,.24,14),u>0?15231036:16095850,{p:[c*.24+u*.08,.16,.57],r:[Math.PI/2,0,-u*.28]});let d=new fe;return d.add(h.build({outline:.018})),d.position.set(c*.34,.3,.2),s.add(d),d}),l={walk:0,hop:0,tap:0};return i.userData={st:l,hop(){l.hop=.45},tap(c=1.2){l.tap=c},tick(c,h,d=0){l.walk+=(Math.min(1,d/1.2)-l.walk)*Math.min(1,h*10);let u=l.walk;a.forEach(p=>{let{s:_,i:m}=p.userData,x=c*22+m*2.1+(_>0?1.5:0);p.rotation.z=_*(.04+u*.32*Math.max(0,Math.sin(x))),p.rotation.y=u*.35*Math.cos(x)}),l.hop=Math.max(0,l.hop-h),l.tap=Math.max(0,l.tap-h);let f=l.hop/.45;s.position.y=Math.sin(f*Math.PI)*.45+.02*Math.sin(c*3)+u*.03*Math.abs(Math.sin(c*22)),s.rotation.z=u*.06*Math.sin(c*22),o.forEach((p,_)=>{let m=l.tap>0&&_===1?Math.abs(Math.sin(c*12)):0;p.rotation.x=-.12*Math.sin(c*2+_)+m*.7,p.rotation.y=(_?-1:1)*.12*Math.sin(c*1.6)})}},Pc(i,1.3)}var Mi=3.5;function yp(){let n=new Ft,t=9069112,e=12094037;return n.add(new Fn(.075,.035,Mi*.76,9),t,{p:[0,Mi*.38,0],top:e}),n.add(H.tube([[0,Mi*.74,0],[.05,Mi*.86,0],[.24,Mi,0]],.062,8),e),n.add(H.tube([[0,Mi*.72,0],[-.1,Mi*.84,0],[-.15,Mi*.93,.03]],.05,8),e),n.build({outline:.018})}var Qu=384,vp=288;function tM(n,{girl:t,adult:e,moustache:i},s,r){n.clearRect(0,0,Qu,vp);let a=Qu/2,o=146,l=74,c=e?22:30,h=e?28:41,d=r||s==="happy";for(let f of[-1,1]){let p=a+f*l;n.lineCap="round",n.lineJoin="round",n.strokeStyle="#3b281c",n.lineWidth=t?5:8,n.beginPath();let _=s==="wow"?-10:s==="think"?f*5:0;if(n.moveTo(p-25,o-60+_+(f<0?3:-4)),n.quadraticCurveTo(p,o-74+_,p+25,o-60+_+(f<0?-4:3)),n.stroke(),d)n.strokeStyle="#2c1c14",n.lineWidth=8,n.beginPath(),s==="happy"?(n.moveTo(p-25,o+12),n.quadraticCurveTo(p,o-24,p+25,o+12)):(n.moveTo(p-25,o+4),n.quadraticCurveTo(p,o+18,p+25,o+4)),n.stroke();else{n.fillStyle="#fffdf8",n.beginPath(),n.ellipse(p,o,c,h,0,0,7),n.fill();let m=n.createLinearGradient(0,o-h,0,o+h);m.addColorStop(0,"#24140d"),m.addColorStop(.55,"#4f2f1c"),m.addColorStop(1,"#9a6236"),n.fillStyle=m,n.beginPath(),n.ellipse(p-f*3,o+2,c*.8,h*.86,0,0,7),n.fill(),n.fillStyle="#1a0e09",n.beginPath(),n.ellipse(p-f*3,o,c*.4,h*.45,0,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.ellipse(p-f*3-8,o-14,8.5,10.5,0,0,7),n.fill(),n.beginPath(),n.arc(p-f*3+9,o+15,4.5,0,7),n.fill(),n.strokeStyle="#2c1c14",n.lineWidth=t?9:7,n.beginPath(),n.moveTo(p-c-1,o-12),n.quadraticCurveTo(p,o-h-13,p+c+1,o-12),n.stroke(),t&&(n.lineWidth=5,n.beginPath(),n.moveTo(p+f*c,o-14),n.lineTo(p+f*(c+11),o-24),n.moveTo(p+f*(c+1),o-6),n.lineTo(p+f*(c+12),o-11),n.stroke())}n.fillStyle=`rgba(236,110,86,${t?.42:.26})`,n.beginPath(),n.ellipse(a+f*108,o+56,25,14,0,0,7),n.fill()}n.strokeStyle="rgba(110,60,34,.75)",n.lineWidth=5,n.beginPath(),n.moveTo(a-6,o+44),n.quadraticCurveTo(a,o+50,a+6,o+44),n.stroke();let u=o+78;if(s==="happy"||s==="talk"){let f=s==="happy"?26:16;n.fillStyle="#7c2a20",n.beginPath(),n.moveTo(a-30,u-8),n.quadraticCurveTo(a,u-1,a+30,u-8),n.quadraticCurveTo(a+22,u+f,a,u+f),n.quadraticCurveTo(a-22,u+f,a-30,u-8),n.fill(),n.save(),n.clip(),n.fillStyle="#fffaf2",n.fillRect(a-30,u-12,60,13),n.fillStyle="#e2736a",n.beginPath(),n.ellipse(a,u+f,16,9,0,0,7),n.fill(),n.restore(),n.strokeStyle="#4b2318",n.lineWidth=4,n.stroke()}else if(s==="wow")n.fillStyle="#7c2a20",n.beginPath(),n.ellipse(a,u+2,10,13,0,0,7),n.fill();else{n.strokeStyle="#5b2c1d",n.lineWidth=6,n.beginPath();let f=s==="think"?10:21;n.moveTo(a-f,u-4),n.quadraticCurveTo(a,u+(s==="think"?-4:13),a+f,u-4),n.stroke()}i&&(n.fillStyle="#2e2019",n.beginPath(),n.moveTo(a,o+58),n.quadraticCurveTo(a+26,o+52,a+40,o+74),n.quadraticCurveTo(a+18,o+74,a,o+67),n.quadraticCurveTo(a-18,o+74,a-40,o+74),n.quadraticCurveTo(a-26,o+52,a,o+58),n.fill())}function Ur(n,t,e,i,{seg:s=22,tear:r=.05,depth:a=.8,seed:o=1,slit:l=!1}={}){let c=new Fn(t,n,i-e,s,4,!0),h=c.attributes.position,d=Tn(o),u=Array.from({length:s},()=>d());for(let f=0;f<h.count;f++){let p=f%(s+1)%s,_=(h.getY(f)+(i-e)/2)/(i-e),m=1+(p%2?.05:-.02)*(1-_),x=h.getY(f);_<.02&&(x+=u[p]*r+(l&&p%5===0?.09:0)),h.setXYZ(f,h.getX(f)*m,x+(e+i)/2,h.getZ(f)*m*a)}return c.computeVertexNormals(),c}function Ku(n,t,e,i=.034,s=26){let r=new yn(t.map(c=>new L(...c)),e),a=new Oe,o=new Kt,l=new L(1,0,0);for(let c=0;c<s;c++){let h=(c+.5)/s,d=r.getPointAt(h),u=r.getTangentAt(h);a.setFromUnitVectors(l,u);for(let f of[-1,1])o.compose(d,a,new L(1,1,1)),n.add(H.ball(i,6),(c+(f>0?1:0))%2?et.leaf:et.leafLight,{p:[0,f*i*.55,0],r:[0,0,f*.7],s:[1.45,.75,.75],m:o})}}var eM=(n,t,e=1,i=16238899)=>{for(let s=0;s<5;s++){let r=s*1.2566;n.add(H.ball(.052*e,6),i,{p:[Math.cos(r)*.058*e,Math.sin(r)*.058*e,0],r:[0,0,r],s:[1.15,.8,.42],m:t})}n.add(H.ball(.028*e,8),15239714,{p:[0,0,.022*e],m:t})};function Mp(n={}){let{girl:t=!1,adult:e=!1,moustache:i=!1,baby:s=!1}=n,r=new fe,a=new fe;r.add(a);let o=t?5:3,l=new Ft;l.add(H.capsule(.15,.2),et.skin,{p:[0,.62,0],s:[1,1,.8]}),l.add(H.cyl(.062,.075,.14,12),et.skin,{p:[0,.87,0]}),t?(l.add(Ur(.285,.18,.17,.5,{seed:4,tear:.05}),et.barkDark,{top:et.bark}),l.add(Ur(.255,.165,.34,.57,{seed:9,tear:.07,slit:!0}),et.bark,{top:et.barkLight}),l.add(Ur(.172,.155,.5,.83,{seed:2,tear:0}),et.bark,{top:et.barkLight})):(l.add(Ur(.25,.165,.38,.56,{seed:7,tear:.07,slit:!0}),et.barkDark,{top:et.bark}),l.add(Ur(.176,.165,.5,.83,{seed:2,tear:0}),et.bark,{top:et.barkLight}),l.add(H.ball(.17,14),et.barkDark,{p:[0,.42,0],s:[1,.55,.85]})),l.add(H.ball(.165,14),et.barkLight,{p:[0,.775,0],s:[1.08,.5,.82]}),l.add(H.box(.012,.24,.02),et.barkDark,{p:[0,.68,.135]});let c=(R,D,U)=>Array.from({length:12},(k,B)=>[Math.cos(B/12*6.283)*R,D,Math.sin(B/12*6.283)*R*U]);if(Ku(l,c(.196,.525,.84),!0,.036,24),!t){Ku(l,[[.165,.83,.03],[.1,.76,.145],[0,.67,.165],[-.1,.58,.155],[-.18,.53,.06],[-.13,.62,-.13],[0,.72,-.155],[.12,.81,-.1]],!0,.031,34);for(let R of[-1,0,1])l.add(H.ball(.05,8),et.leaf,{p:[R*.045,.445,.185],s:[.55,1.3,.3],r:[0,0,R*.35]})}for(let R=0;R<17;R++){let D=R/16,U=se(-1.35,1.35,D);l.add(H.ball(R===8?.026:.018,6),R%2?8014372:14265186,{p:[Math.sin(U)*.108,.865-Math.cos(U)*.105,.09+Math.cos(U)*.062]})}if(s){l.add(H.ball(.15,14),13199690,{p:[.05,.64,.2],s:[1.25,.8,.75],r:[0,0,.35]}),l.add(H.ball(.1,14),et.skin,{p:[.15,.74,.25]}),l.add(H.ball(.102,12),et.hair,{p:[.16,.765,.235]});for(let R of[-1,1])l.add(H.ball(.013,6),et.black,{p:[.148+R*.035,.73,.345],s:[1.2,.5,.6]})}a.add(l.build({outline:.011,material:ku}));let h=[-1,1].map(R=>{let D=new Ft;D.add(H.capsule(.056,.2),et.skin,{p:[0,-.2,0]}),D.add(H.ball(.075,12),et.skin,{p:[0,-.355,.04],s:[.82,.5,1.4]});for(let k=0;k<4;k++)D.add(H.ball(.02,6),et.skin,{p:[(k-1.5)*.03,-.368,.137-Math.abs(k-1)*.008]});t||D.add(Ur(.112,.105,-.17,.06,{seed:5,tear:.03,depth:1,seg:12}),et.barkDark,{top:et.bark});let U=new fe;return U.add(D.build({outline:.011,material:ku})),U.position.set(R*.088,.39,0),a.add(U),U}),d=[-1,1].map(R=>{let D=new Ft;D.add(H.capsule(.047,.24),et.skin,{p:[0,-.15,0]}),D.add(H.ball(.055,10),et.skin,{p:[0,-.335,.004],s:[.85,1.05,.7]}),D.add(H.capsule(.016,.03,5),et.skin,{p:[-R*.04,-.325,.03],r:[.3,0,-R*.7]});for(let k=0;k<3;k++)D.add(H.capsule(.0165,.035,6),et.skin,{p:[(k-1)*.027,-.39,.004]});(R>0||t)&&Ku(D,c(.054,-.1,1),!0,.017,10);let U=new fe;return U.add(D.build({outline:.011})),U.position.set(R*.168,.79,0),U.rotation.z=R*.5,a.add(U),U}),u=new fe;u.position.y=.92,a.add(u);let f=.335,p=.29,_=new Ft;_.add(H.ball(f,26),et.skin,{p:[0,p,0],s:[1,.93,.94]}),_.add(H.ball(f*.72,18),et.skin,{p:[0,p-.13,.045],s:[1.08,.78,.98]});for(let R of[-1,1])_.add(H.ball(.07,12),et.skin,{p:[R*.332,p-.03,-.01],s:[.5,1,.8]}),_.add(H.ball(.04,8),et.skinDark,{p:[R*.352,p-.03,.012],s:[.4,1,.8]});u.add(_.build({outline:.012}));let m=document.createElement("canvas");m.width=Qu,m.height=vp;let x=m.getContext("2d"),M=new di(m);M.colorSpace=je,M.anisotropy=4;let b=new ze(f*1.012,24,18,Math.PI/2-.92,1.84,.98,1.36),y=new Ie(b,new _n({map:M,transparent:!0,depthWrite:!1}));y.position.set(0,p,.012),y.scale.set(1,.95,.97),y.raycast=()=>{},u.add(y);let T=Tn(o*7),v=new Ft,g=(R,D,U,k,B=.96,Y=0)=>{let V=new L(...R).normalize(),$=V.clone().multiplyScalar(f*B),at=V.clone();at.y-=Y,at.normalize();let vt=new Oe().setFromUnitVectors(new L(0,1,0),at),kt=new Kt().compose(new L($.x,$.y*.96+p,$.z*.96),vt,new L(1,1,1));v.add(new ze(1,6,5),k,{s:[U,D,U*.7],m:kt,flat:!0})};v.add(new ze(f*1.05,16,10,0,Math.PI*2,0,1.52),et.hair,{p:[0,p+.012,-.018],r:[-.3,0,0],s:[1.01,.98,1],flat:!0,top:et.hairLight});let S=()=>T()<.4?et.hairLight:et.hair;if(t){let R=e?0:1;for(let D=0;D<3;D++)for(let U=0;U<15;U++){let k=Math.PI-.32+U/14*(Math.PI+.64),B=Math.sin(U*1.9+D)*.02,Y=f*(1.02+D*.03);!R&&D>0||v.add(new ze(1,6,5),S(),{p:[Math.cos(k)*Y+B,p-.06-D*.145,Math.sin(k)*Y*.92-.015],s:[.078,.135,.062],r:[0,-k,B*6],flat:!0})}for(let D of[-1,1])for(let U=0;U<5;U++){let k=1.57-D*(.14+U*.25);g([Math.cos(k),.78-U*.11,Math.sin(k)],.12,.066,U%2?et.hair:et.hairLight,1.02,1+U*.12)}for(let D=0;D<16;D++){let U=T()*6.283;g([Math.cos(U)*.6,.85,Math.sin(U)*.6-.1],.1,.1,S(),.95,.9)}e&&v.add(new ze(.15,9,7),et.hair,{p:[0,p+.31,-.14],flat:!0,top:et.hairLight})}else{for(let R=0;R<34;R++){let D=T()*6.283,U=.35+T()*.65,k=Math.sqrt(1-Math.min(1,U*U));g([Math.cos(D)*k,U,Math.sin(D)*k-.05],.11+T()*.045,.085,S(),.98,.5*(1-U))}for(let R=0;R<12;R++){let D=Math.PI+.35+R/11*(Math.PI-.7);g([Math.cos(D),-.1-T()*.12,Math.sin(D)],.13,.075,S(),.98,1.6)}if(e||[[-.62,.58,.72],[-.3,.68,.86],[.02,.72,.88],[.34,.66,.84],[.64,.56,.7]].forEach((R,D)=>g(R,.125,.07,D%2?et.hair:et.hairLight,1.03,1.35)),!e)for(let R of[-1,1])g([R*.95,.12,.36],.11,.05,et.hair,1,2.6)}u.add(v.build({outline:.012}));let I=new Ft,A=-.13;if(t)for(let D=0;D<30;D++){let U=D/30*6.283,k=p+.205+Math.sin(U)*-.012,B=new Kt().compose(new L(Math.cos(U)*.35,k,Math.sin(U)*.335-.01),new Oe().setFromEuler(new gn(0,-U+Math.PI/2,0)),new L(1,1,1));I.add(H.ball(.07,6),[et.leaf,et.leafDark,et.leafLight][D%3],{p:[0,D%2?.025:-.02,.012],r:[.3,0,(D%2?1:-1)*.75],s:[1.15,.5,.28],m:B}),D%4===1&&(!e||D<16)&&(B.multiply(new Kt().makeTranslation(0,.006,.045)),eM(I,B,1.25,e?15895949:16238899))}else{for(let D=0;D<34;D++){let U=D/34*6.283,k=Math.cos(U),B=Math.sin(U),Y=p+.168+B*A*.3;I.add(H.box(.074,.088,.022),D%2?15125387:13806950,{p:[k*.367,Y,B*.352-.006],r:[0,-U+Math.PI/2,0]});for(let V of[-1,1])I.add(H.box(.078,.008,.012),10253624,{p:[k*.38,Y,B*.365-.006],r:[0,-U+Math.PI/2,V*.7]})}for(let D of[-.047,.047])I.add(H.torus(.366,.011,34),11832392,{p:[0,p+.168+D,-.006],r:[Math.PI/2-A*.82,0,0],s:[1,.96,1]})}u.add(I.build({outline:.008})),e&&(u.scale.setScalar(.8),a.scale.set(1.08,1.22,1.08),u.scale.y=.8/1.13),r.traverse(R=>{R.isMesh&&(R.castShadow=R!==y&&!!R.userData.hull)}),u.traverse(R=>{R.isMesh&&(R.receiveShadow=!1)});let P={look:"smile",blink:!1,nextBlink:1+T()*2,pose:"idle",t0:0,talk:0},z=()=>{tM(x,{girl:t,adult:e,moustache:i},P.look,P.blink),M.needsUpdate=!0};return z(),r.userData={arms:d,legs:h,head:u,body:a,look(R){P.look!==R&&(P.look=R,z())},pose(R){P.pose=R,P.t0=P.t},get poseName(){return P.pose},say(R){P.talk=R},tick(R,D){P.t=R;let U=R-P.t0,k=t?1.3:0;if(R>P.nextBlink&&(P.blink=!P.blink,P.nextBlink=R+(P.blink?.13:1.8+Math.random()*2.8),z()),P.talk>0){P.talk-=D;let ot=Math.floor(R*7)%2===0;P.look!=="happy"&&r.userData.look(ot&&P.talk>0?"talk":"smile")}let B=Math.sin(R*2.1+k);a.position.y=0;let Y=[0,0],V=[-.42-B*.03,.42+B*.03],$=B*.02,at=Math.sin(R*.8+k)*.05,vt=[0,0],kt=0,J=1+B*.006;if(P.pose==="hold"&&(Y=[-1.15+B*.03,-1.15-B*.03],V=[.12,-.12],$+=.12),P.pose==="basket"&&(Y=[-.95,-.95],V=[.18,-.18]),P.pose==="sit"&&(vt=[-1.35+.12*Math.sin(R*2.2),-1.35-.12*Math.sin(R*2.2)],Y=[-.95,-.95],V=[.2,-.2]),P.pose==="sitcheer"&&(vt=[-1.35,-1.35],V=[-2.6+.25*Math.sin(R*13),2.6-.25*Math.sin(R*13)],kt=.05*Math.abs(Math.sin(R*7))),P.pose==="wave"&&(V[1]=2.45+.35*Math.sin(R*9),at+=.08),P.pose==="cheer"){let ot=Math.abs(Math.sin(U*6.2));kt=ot*.2,V=[-2.55+.2*Math.sin(R*12),2.55-.2*Math.sin(R*12)],vt=[-.3*ot,.25*ot],J=.96+ot*.07}if(P.pose==="pull"){let ot=Math.sin(Math.min(1,U*1.6)*Math.PI);Y=[-1.15-ot*.5,-1.15-ot*.5],V=[.12,-.12],a.rotation.x=-ot*.18}else a.rotation.x*=.85;if(P.pose==="walk"){let ot=Math.sin(R*13);vt=[ot*.75,-ot*.75],Y=[-ot*.7,ot*.7],V=[-.22,.22],kt=Math.abs(Math.cos(R*13))*.05,at=Math.sin(R*6.5)*.04}P.pose==="carry"&&(Y=[0,0],V=[-2.72,2.72],$=-.12,kt=.015*Math.sin(R*4));let dt=Math.min(1,D*(P.pose==="walk"?22:11));d.forEach((ot,Ut)=>{ot.rotation.x+=(Y[Ut]-ot.rotation.x)*dt,ot.rotation.z+=(V[Ut]-ot.rotation.z)*dt}),h.forEach((ot,Ut)=>{ot.rotation.x+=(vt[Ut]-ot.rotation.x)*dt}),u.rotation.x+=($-u.rotation.x)*dt,u.rotation.z+=(at-u.rotation.z)*dt,a.position.y=kt,a.scale.y=(e?1.22:1)*J}},Pc(r,1.3)}function bp(n=10354554){let t=new fe,e=new _n({color:n,transparent:!0,depthTest:!1,fog:!1}),i=[0,1].map(()=>{let s=new Ie(new Rs(.86,1,40),e.clone());return s.rotation.x=-Math.PI/2,s.renderOrder=2,s.raycast=()=>{},t.add(s),s});return t.visible=!1,t.userData.tick=s=>{t.visible&&i.forEach((r,a)=>{let o=(s*.75+a*.5)%1;r.scale.setScalar(.75+o*.65),r.material.opacity=1-o})},t}function Sp(n,t=160){let e=new As(.06,0),i=new Ni(e,new _n({fog:!1}),t),s=Array.from({length:t},()=>({life:0})),r=new Xe,a=new It;i.frustumCulled=!1,i.raycast=()=>{};for(let c=0;c<t;c++)r.scale.setScalar(0),r.updateMatrix(),i.setMatrixAt(c,r.matrix),i.setColorAt(c,a.set(16777215));n.add(i);let o=0,l=(c,h,d,u,f,{up:p=3,out:_=1.6,life:m=.8,grav:x=8,size:M=1}={})=>{for(let b=0;b<u;b++){let y=s[o],T=Math.random()*6.283,v=Math.random()*_;Object.assign(y,{x:c,y:h,z:d,vx:Math.cos(T)*v,vz:Math.sin(T)*v,vy:p*(.45+Math.random()*.7),life:m,max:m,grav:x,size:M*(.6+Math.random()*.8)}),i.setColorAt(o,a.set(f[b%f.length])),o=(o+1)%t}i.instanceColor.needsUpdate=!0};return{drops:(c,h,d=22,u=1)=>l(c,.1,h,d,[16777215,13498354,10479330],{up:3*u,out:1.6*u,size:1.05*u}),stars:(c,h,d,u=34)=>l(c,h,d,u,[16767050,16773808,16751194,10478186,16777215],{up:3.4,out:2.4,life:1.15,grav:4.5,size:1.5}),tick:c=>{s.forEach((h,d)=>{h.life<=0&&h.dead||(h.life-=c,h.life>0?(h.dead=!1,h.vy-=h.grav*c,h.x+=h.vx*c,h.y+=h.vy*c,h.z+=h.vz*c,r.position.set(h.x,h.y,h.z),r.rotation.set(h.life*5,d,0),r.scale.setScalar(h.size*Math.min(1,h.life/h.max*1.8))):(h.dead=!0,r.scale.setScalar(0)),r.updateMatrix(),i.setMatrixAt(d,r.matrix))}),i.instanceMatrix.needsUpdate=!0}}}var Pt=Math.PI,Hs=n=>new L(...n),nM=new L(0,1,0),tn=1905938;function Pe(n,t=0,e=0){let i=n.geometry();i.rotateY(t),i.rotateX(e),i.computeBoundingBox();let s=i.boundingBox.getSize(new L),r=1/Math.max(s.x,s.y,s.z);i.scale(r,r,r);let a=new Ft;return a.parts=[i],a.build({outline:.018})}var Si=(n,t=n)=>{let e=t<.07?8:t<.15?11:t<.3?14:18;return new ze(n,e,Math.round(e*.65))},Dt=(n,t,e,i,s)=>n.add(Si(1,Math.max(...i)),t,{p:e,s:i,r:s});function Me(n,t,e,i,s,r=i,a=i<.03?5:8){let o=Hs(e).sub(Hs(t)),l=o.length(),c=new Oe().setFromUnitVectors(nM,o.normalize()),h=new Kt().compose(Hs(t).add(Hs(e)).multiplyScalar(.5),c,new L(1,1,1));n.add(H.cyl(r,i,l,a),s,{m:h})}function bi(n,t,e,i,s,r=i){Me(n,t,e,i,s,r,i<.06?7:12),n.add(Si(i),s,{p:t}),n.add(Si(r),s,{p:e})}function $a(n,t,e,i,s=.09,r=0){let a=new Kt().makeRotationY(r).setPosition(t,e,i);n.add(new ze(s,12,8),tn,{s:[.92,1.1,.6],m:a}),n.add(new ze(s*.36,6,4),16777215,{p:[s*.3,s*.42,s*.58],m:a})}function cs(n,t,e,i){let s=new Ft;i(s);let r=new Kt().compose(Hs(t),new Oe().setFromEuler(new gn(...e)),new L(1,1,1));for(let a of s.parts)a.applyMatrix4(r),n.parts.push(a)}var qe=(n,t,e=24,i=Pt*2)=>new Cs(n,t,t<.04?5:8,e,i),Oc=(n,t,e=.1)=>H.slab([[-n/2,0],[n/2,0],[0,t]],e,.035);function ju(n,t,e,i,s){n.add(H.cyl(s,s,s*.6,18),tn,{p:[t,e,i],r:[Pt/2,0,0]}),n.add(H.cyl(s*.45,s*.45,s*.68,14),et.metal,{p:[t,e,i],r:[Pt/2,0,0]})}function iM(){let n=new Ft,t=15903035,e=12084765,i=et.white;Dt(n,t,[0,.42,-.05],[.36,.45,.34]),Dt(n,i,[0,.4,.2],[.2,.3,.12]);for(let r of[-1,1]){bi(n,[r*.13,.4,.24],[r*.14,.07,.34],.085,t),Dt(n,i,[r*.14,.06,.38],[.11,.07,.12]),Dt(n,t,[r*.3,.2,0],[.17,.2,.25]),cs(n,[r*.27,1.27,.02],[0,0,-r*.3],a=>{a.add(Oc(.32,.34),t),a.add(Oc(.17,.2,.04),et.pink,{p:[0,.04,.085]})}),$a(n,r*.18,1.04,.43,.105,r*.25);for(let a of[-1,1])Me(n,[r*.2,.89+a*.025,.49],[r*.53,.9+a*.075,.45],.008,9067058);Dt(n,i,[r*.085,.86,.43],[.12,.095,.09])}Dt(n,t,[0,1.02,.08],[.48,.4,.4]),Dt(n,et.pink,[0,.915,.525],[.055,.04,.035]);for(let r of[-.14,0,.14])Dt(n,e,[r*.9,1.33,.355],[.028,.1,.045],[-.7,0,0]);let s=[[.1,.15,-.35],[.55,.18,-.3],[.68,.55,-.2],[.58,.86,-.15],[.72,1.02,-.12]];n.add(H.tube(s,.095,24),t),Dt(n,e,s[4],[.11,.11,.11]);for(let r of[.45,.62])n.add(qe(.335,.028,24,Pt*.5),e,{p:[0,r,-.05],r:[Pt/2,0,-Pt*.25-Pt/2]});return Pe(n,-.22)}function sM(){let n=new Ft,t=16774884,e=15390126,i=et.red;Dt(n,t,[-.05,.6,0],[.5,.39,.36],[0,0,.08],24),Dt(n,t,[.25,.76,0],[.29,.33,.28]),Dt(n,t,[.35,1.08,0],[.26,.26,.24]);for(let[s,r,a]of[[.35,.36,0],[.75,.32,.09],[.02,.3,-.09]])Dt(n,s>.3?t:e,[-.45-Math.cos(s)*.12,.76+Math.sin(s)*.18,a],[r,.12,.09],[0,0,Pt-s]);for(let[s,r,a]of[[.24,1.33,.085],[.36,1.39,.105],[.48,1.32,.08]])Dt(n,i,[s,r,0],[a,a*1.1,.065]);n.add(H.cone(.1,.24,14),et.orange,{p:[.67,1.06,0],r:[0,0,-Pt/2-.1]}),Dt(n,i,[.55,.92,0],[.065,.12,.06]);for(let s of[-1,1]){$a(n,.46,1.14,s*.205,.075,s>0?.4:Pt-.4),Dt(n,e,[-.08,.62,s*.33],[.3,.2,.09],[0,0,-.12]);for(let r of[0,1])Dt(n,e,[-.3,.57-r*.09,s*.32],[.17,.06,.07],[0,0,-.25]);Me(n,[.02,.32,s*.14],[.04,.05,s*.14],.045,et.orange);for(let r of[-.5,0,.5])bi(n,[.04,.045,s*.14],[.04+Math.cos(r)*.2,.035,s*.14+Math.sin(r)*.16],.032,et.orange)}return Pe(n,-.45)}function rM(){let n=new Ft,t=16162990,e=14710154,i=11027804;Dt(n,t,[-.22,.55,0],[.62,.45,.44]),Dt(n,t,[.32,.72,.02],[.42,.4,.4]),cs(n,[.68,.64,.05],[0,Pt/2,0],r=>{r.add(H.cyl(.19,.2,.2,24),e,{r:[Pt/2,0,0],s:[1,1,.82]});for(let a of[-.07,.07])Dt(r,i,[a,0,.11],[.038,.062,.025])});for(let r of[-1,1]){$a(n,.65,.86,.02+r*.19,.075,r>0?.75:Pt-.75),cs(n,[.32,1.03,r*.25],[r*.55,Pt/2,0],a=>{a.add(Oc(.27,.3),t),a.add(Oc(.14,.18,.04),e,{p:[0,.04,.085]})});for(let a of[-.55,.18])bi(n,[a,.35,r*.24],[a,.09,r*.25],.11,t),n.add(H.cyl(.11,.115,.08,14),i,{p:[a,.05,r*.25]})}let s=[];for(let r=0;r<=20;r++){let a=r/20,o=a*Pt*3.4;s.push([-.82-a*.2,.7+Math.sin(o)*.12+a*.06,Math.cos(o)*.11])}return n.add(H.tube(s,.035,48),e),Pe(n,-.6)}function aM(){let n=new Ft,t=11036730,e=6108704,i=15981748;Dt(n,t,[0,.45,-.08],[.37,.47,.35]),Dt(n,i,[0,.45,.18],[.22,.32,.12]);for(let s of[-1,1])bi(n,[s*.16,.45,.22],[s*.17,.07,.33],.1,t),Dt(n,i,[s*.17,.065,.39],[.13,.08,.14]),Dt(n,t,[s*.33,.2,-.02],[.18,.21,.27]),Dt(n,e,[s*.53,1.02,.03],[.15,.37,.12],[0,0,s*.28]),$a(n,s*.18,1.19,.46,.095,s*.25),Dt(n,e,[s*.19,1.33,.43],[.09,.028,.04],[0,0,s*.2]);return Dt(n,t,[0,1.13,.1],[.46,.42,.4]),Dt(n,i,[0,.97,.45],[.25,.18,.24]),Dt(n,tn,[0,1.07,.685],[.105,.072,.06]),Me(n,[0,1.03,.69],[0,.93,.685],.014,tn),Dt(n,15229038,[0,.82,.58],[.09,.14,.05],[-.25,0,0]),Dt(n,et.red,[0,.77,.08],[.31,.065,.31]),Dt(n,et.yellow,[0,.69,.39],[.075,.075,.04]),bi(n,[.2,.25,-.35],[.62,.62,-.3],.1,t,.055),Pe(n,-.22)}function oM(){let n=new Ft,t=15254116,e=12819010;n.add(H.lathe([[.01,.09],[.45,.1],[.8,.04],[1,.07],[1.02,.11],[.98,.13],[.78,.11],[.47,.17],[.45,.45],[.38,.6],[.22,.68],[.001,.7]],36),t);for(let[i,s]of[[.99,.125],[.82,.11],[.64,.14]])n.add(qe(i,.016,40),e,{p:[0,s,0],r:[Pt/2,0,0]});n.add(qe(.34,.014,32),e,{p:[0,.632,0],r:[Pt/2,0,0]}),n.add(H.cyl(.467,.485,.17,36),et.red,{p:[0,.265,0]});for(let i of[-1,1])Dt(n,et.red,[i*.14,.27,.5],[.14,.085,.045],[0,0,i*.3]),n.add(H.slab([[-.05,0],[.05,0],[.08,-.25],[0,-.19],[-.08,-.25]],.035),et.red,{p:[i*.07,.25,.53],r:[-.75,0,i*.35]});return Dt(n,11875626,[0,.27,.525],[.06,.07,.04]),Pe(n,0,.12)}function lM(){let n=new Ft,t=3114704,e=2056092,i=et.yellow;n.add(H.rbox(.9,1.05,.46,.2),t,{p:[0,.54,0]}),n.add(H.rbox(.68,.46,.22,.09),i,{p:[0,.34,.27]}),n.add(H.box(.56,.04,.02),tn,{p:[0,.47,.39]}),n.add(H.box(.05,.13,.04),et.metal,{p:[.19,.41,.405]}),n.add(qe(.36,.022,24,Pt),tn,{p:[0,.72,.24],s:[1,.55,1]}),n.add(H.box(.05,.14,.04),et.metal,{p:[-.24,.81,.265]}),n.add(qe(.17,.055,16,Pt),e,{p:[0,1.06,-.04]});for(let s of[-1,1])n.add(H.rbox(.18,.42,.3,.07),e,{p:[s*.5,.31,0]}),n.add(H.tube([[s*.3,1.02,-.2],[s*.56,.88,-.22],[s*.62,.55,-.18],[s*.45,.14,-.2]],.065,20),e);return Pe(n,-.45)}function cM(){let n=new Ft,t=16245678,e=15125644,i=9424868,s=7319111,r=.56,a=.38,o=Math.sin(a)*r/2;[-1,0,1].forEach(h=>{cs(n,[h*r*(1+Math.cos(a))/2,.6,h?o:0],[0,-h*a,0],d=>{d.add(H.box(r+.01,1.15,.05),h?e:t),d.add(H.box(r-(h?.07:0),1,.02),i,{p:[-h*.02,0,.03]});let u=(f,p,_)=>d.add(H.slab(f,.02),p,{p:[0,0,_]});h===-1&&u([[-.19,.4],[.08,.44],[.2,.24],[.05,.1],[.14,-.06],[-.04,-.14],[-.2,.06]],s,.048),h===0&&u([[-.2,-.16],[.04,-.08],[.2,-.2],[.18,-.42],[-.06,-.45],[-.22,-.34]],s,.048),h===1&&u([[-.12,.34],[.14,.4],[.2,.14],[.06,-.02],[-.16,.1]],s,.048)})});let l=[[-.6,.62],[-.48,.45],[-.3,.34],[-.14,.4],[0,.55],[.13,.71],[.3,.8],[.46,.74]],c=h=>Math.max(0,(Math.abs(h)-r/2)*Math.tan(a))+.08;for(let h=0;h<l.length-1;h++){let d=l[h],u=l[h+1],f=p=>{let _=d[0]+(u[0]-d[0])*p;return[_,d[1]+(u[1]-d[1])*p,c(_)]};Me(n,f(.15),f(.7),.022,7027228)}for(let h of[Pt/4,-Pt/4])n.add(H.box(.3,.075,.03),et.red,{p:[.6,.77,c(.6)+.025],r:[0,-a,h]});return Dt(n,et.orange,[-.61,.63,c(-.61)],[.06,.06,.03]),Pe(n,0,-.18)}function hM(){let n=new Ft,t=3124894,e=12577525,i=[[-1,.25],[1,.25],[1.03,.6],[.82,.72],[.55,1.14],[.4,1.2],[-.92,1.2],[-1.02,1.05]];n.add(H.slab(i,.72,.07),t);for(let s of[-1,1]){let r=s*.435;n.add(H.slab([[.28,.75],[.74,.75],[.5,1.11],[.28,1.11]],.025),e,{p:[0,0,r]});for(let a of[-.2,-.68])n.add(H.rbox(.4,.36,.03,.012),e,{p:[a,.93,r]});n.add(H.box(1.95,.08,.025),et.white,{p:[0,.58,r]}),n.add(H.box(.025,.42,.02),2060134,{p:[.22,.48,r+s*.012]}),n.add(H.box(.14,.04,.03),tn,{p:[.08,.68,r+s*.01]});for(let a of[-.62,.62])ju(n,a,.25,s*.43,.25);Dt(n,16773280,[1.07,.46,s*.26],[.05,.09,.11]),Dt(n,et.red,[-1.07,.55,s*.29],[.035,.1,.07])}return n.add(H.box(.03,.42,.62),e,{p:[.75,.96,0],r:[0,0,.58]}),n.add(H.rbox(.16,.14,.88,.04),et.metal,{p:[1.02,.29,0]}),n.add(H.rbox(.16,.14,.88,.04),et.metal,{p:[-1.02,.29,0]}),Pe(n,-.45)}function uM(){let n=new Ft,t=11036719,e=8210976;n.add(H.rbox(1.6,.18,.95,.04),t,{p:[0,.3,0]}),n.add(H.rbox(1.52,.2,.87,.08),et.white,{p:[.01,.47,0]}),n.add(H.rbox(1,.16,.97,.07),et.red,{p:[.29,.56,0]}),n.add(H.rbox(.17,.19,.99,.06),et.cream,{p:[-.21,.57,0]});for(let i of[.08,.42,.72])n.add(H.box(.08,.02,.95),et.yellow,{p:[i,.645,0]});n.add(H.rbox(.36,.19,.66,.09),9358832,{p:[-.53,.66,0],r:[0,0,.14]});for(let i of[-.47,.47])n.add(H.rbox(.14,1.04,.14,.04),e,{p:[-.84,.52,i]}),n.add(Si(.095),t,{p:[-.84,1.08,i]}),n.add(H.rbox(.14,.66,.14,.04),e,{p:[.82,.33,i]}),n.add(Si(.085),t,{p:[.82,.69,i]});return n.add(H.rbox(.09,.56,.86,.03),t,{p:[-.84,.66,0]}),n.add(H.rbox(.09,.28,.86,.03),t,{p:[.82,.36,0]}),Pe(n,-.6)}function dM(){let n=new Ft,t=2388944,e=1460876;n.add(H.cone(.035,.11,14),tn,{p:[0,.055,0],r:[Pt,0,0]}),n.add(H.cyl(.13,.035,.27,24),et.metal,{p:[0,.245,0]}),n.add(H.cyl(.14,.14,.34,24),e,{p:[0,.55,0]});for(let s of[.46,.55,.64])n.add(qe(.14,.016,24),tn,{p:[0,s,0],r:[Pt/2,0,0]});n.add(H.cyl(.13,.13,.86,24),t,{p:[0,1.13,0]}),n.add(H.cyl(.15,.15,.4,24),e,{p:[0,1.75,0]}),n.add(H.cyl(.152,.152,.06,24),et.metal,{p:[0,1.57,0]}),n.add(H.cyl(.07,.07,.17,16),et.metal,{p:[0,2.02,0]}),n.add(H.rbox(.09,.1,.14,.025),e,{p:[.15,1.9,0]}),n.add(H.rbox(.065,.68,.1,.022),e,{p:[.22,1.6,0]}),n.add(Si(.05),e,{p:[.2,1.3,0]});let i=n.geometry();return i.rotateZ(-.75),n.parts=[i],Pe(n)}function fM(){let n=new Ft,t=10116908,e=14702639,i=16775920,s=.6,r=.78;return cs(n,[.25,1.25,0],[.38,0,-.25],o=>{o.add(qe(s,.055,40),e,{r:[Pt/2,0,0]});let l=(d,u)=>{let f=s*Math.cos(d*Pt/2*.86);return[Math.cos(u)*f,-r*Math.sin(d*Pt/2),Math.sin(u)*f]},c=12,h=4;for(let d=0;d<h;d++)for(let u=0;u<c;u++){let f=u/c*Pt*2,p=d/h,_=(d+1)/h,m=Pt/c;Me(o,l(p,f+d*m),l(_,f+(d+1)*m),.019,i,.019,5),Me(o,l(p,f+d*m),l(_,f+(d-1)*m),.019,i,.019,5)}for(let d=0;d<c;d++){let u=Pt/c*h,f=d/c*Pt*2+u,p=f+Pt*2/c;Me(o,l(1,f),l(1,p),.019,i,.019,5)}}),bi(n,[-.3,1.1,.02],[-1.05,.1,.25],.07,t,.065),bi(n,[-.87,.34,.195],[-1.08,.06,.26],.095,3114704),Pe(n)}function pM(){let n=new Ft,t=et.skin,e=3108800,i=2051984,s=new yn([[-.22,1.34,0],[-.07,1.1,0],[.04,.83,0],[0,.58,0],[-.09,.36,0],[-.11,.2,0]].map(Hs)),r=[.23,.2,.155,.17,.115,.125],a=30,o=16,l=new On(s,a,1,o),c=l.attributes.position,h=new L;for(let d=0;d<=a;d++){let u=s.getPointAt(d/a),f=d/a*5,p=Math.min(4,f|0),_=r[p]+(r[p+1]-r[p])*(f-p);for(let m=0;m<=o;m++){let x=d*(o+1)+m;h.fromBufferAttribute(c,x).sub(u).multiplyScalar(_).add(u),c.setXYZ(x,h.x,h.y,h.z)}}l.computeVertexNormals(),n.add(l,t),Dt(n,t,[.1,.13,0],[.36,.13,.18]),Dt(n,t,[-.13,.17,0],[.14,.17,.14]);for(let d=0;d<4;d++)Dt(n,t,[.5-d*.05,.1-d*.008,.15-d*.1],[.095-d*.009,.085-d*.007,.052]);return Me(n,[-.32,1.5,0],[-.11,1.18,0],.29,e,.26,20),Me(n,[-.125,1.2,0],[-.085,1.14,0],.278,i,.278,20),n.add(Si(.29),e,{p:[-.32,1.5,0]}),Pe(n,-.4)}function mM(){let n=new Ft,t=14233919,e=10231088;n.add(H.slab([[-.85,.12],[-.4,.2],[0,.17],[.4,.2],[.85,.12],[.5,-.22],[0,-.33],[-.5,-.22]],.1),7148834),n.add(H.slab([[-.62,.14],[0,.11],[.62,.14],[.5,-.03],[-.5,-.03]],.06),et.white,{p:[0,0,.08]});for(let s of[-.3,0,.3])n.add(H.box(.016,.13,.02),13616316,{p:[s,.055,.115]});let i=(s,r,a,o)=>{let l=new yn(s.map(p=>Hs([p[0],p[1],o]))),c=36,h=12,d=new On(l,c,r,h),u=d.attributes.position,f=new L;for(let p=0;p<=c;p++){let _=l.getPointAt(p/c),m=.3+.7*Math.pow(Math.sin(Pt*(.04+.92*p/c)),.6);for(let x=0;x<=h;x++){let M=p*(h+1)+x;f.fromBufferAttribute(u,M).sub(_).multiplyScalar(m).add(_),u.setXYZ(M,f.x,f.y,f.z)}}d.computeVertexNormals(),n.add(d,a);for(let p of[0,1])Dt(n,a,l.getPoint(p).toArray(),[r*.45,r*.45,r*.45])};i([[-.9,.17],[-.6,.3],[-.27,.4],[0,.26],[.27,.4],[.6,.3],[.9,.17]],.16,t,.09),i([[-.88,.12],[-.55,-.2],[0,-.38],[.55,-.2],[.88,.12]],.22,t,.08);for(let s of[-1,1])Dt(n,e,[s*.93,.19,.08],[.06,.05,.05]);return Dt(n,16755120,[-.24,-.39,.255],[.14,.05,.025],[0,0,-.1]),Dt(n,16755120,[-.33,.42,.23],[.09,.033,.02],[0,0,.3]),Pe(n)}function gM(){let n=new Ft,t=15021359;n.add(H.cone(.055,.62,16),et.metal,{p:[0,.31,0],r:[Pt,0,0]}),n.add(H.cyl(.055,.055,.3,16),et.metal,{p:[0,.76,0]}),n.add(H.lathe([[.001,.86],[.28,.87],[.3,.93],[.26,.98],[.14,1.04],[.13,1.18],[.2,1.27],[.001,1.28]],28),t),n.add(Si(.36),t,{p:[0,1.52,0]}),Dt(n,16777215,[-.13,1.65,.3],[.08,.1,.04],[-.35,-.4,0]);let e=n.geometry();return e.rotateZ(-.6),e.rotateX(.2),n.parts=[e],Pe(n)}function xM(){let n=new Ft,t=12174283,e=8819356,i=3112912;n.add(H.cyl(.52,.52,.84,36),t,{p:[0,.42,0]});for(let a of[.03,.1,.74,.81])n.add(qe(.525,.024,36),e,{p:[0,a,0],r:[Pt/2,0,0]});n.add(H.cyl(.535,.535,.55,36),i,{p:[0,.42,0]}),n.add(qe(.51,.028,36),et.white,{p:[0,.845,0],r:[Pt/2,0,0]}),n.add(H.cyl(.48,.48,.02,36),5661292,{p:[0,.845,0]});let s=[];for(let a=0;a<=20;a++){let o=a/20*Pt*2;s.push([.07+Math.cos(o)*.25,Math.sin(o)*.15])}let r=(a,o,l)=>{let c=H.slab(a,.02),h=c.attributes.position;for(let d=0;d<h.count;d++){let u=h.getX(d)/.535,f=l+h.getZ(d);h.setXYZ(d,Math.sin(u)*f,h.getY(d)+.42,Math.cos(u)*f)}c.computeVertexNormals(),n.add(c,o)};for(let a=-.18;a<.32;a+=.05){let o=l=>.16*Math.sqrt(Math.max(0,1-((l-.07)/.25)**2));r([[a,-o(a)],[a+.051,-o(a+.051)],[a+.051,o(a+.051)],[a,o(a)]],16767050,.552)}for(let a=-.32;a<-.14;a+=.045){let o=l=>.025+(-.14-l)*.75;r([[a,-o(a)],[a+.046,-o(a+.046)],[a+.046,o(a+.046)],[a,o(a)]],16767050,.552)}return Dt(n,tn,[.35,.46,.47],[.035,.04,.025],[0,.6,0]),cs(n,[0,.86,-.49],[-.35,0,0],a=>{a.add(H.cyl(.49,.49,.045,36),t,{p:[0,.47,0],r:[Pt/2,0,0]});for(let o of[.44,.28])a.add(qe(o,.02,32),e,{p:[0,.47,.035]});a.add(qe(.09,.028,16),e,{p:[0,.75,.06]})}),Pe(n,-.12)}function _M(){let n=new Ft,t=4168266,e=2846262,i=5223514,s=new Fn(.64,.5,1.2,4,1,!1,Pt/4);n.add(s,t,{p:[0,.74,0],flat:!0}),n.add(H.rbox(1.02,.12,1.02,.04),e,{p:[0,1.34,0]}),n.add(H.box(.8,.05,.8),tn,{p:[0,1.4,0]}),cs(n,[0,1.45,-.5],[-.3,0,0],r=>{r.add(H.rbox(1.06,.13,1.08,.05),i,{p:[0,.03,.53]}),r.add(H.rbox(.76,.08,.76,.03),t,{p:[0,.12,.54]}),r.add(H.rbox(.45,.08,.09,.03),e,{p:[0,.02,1.11]})});for(let r of[-.27,0,.27])Me(n,[r*.85,.24,.375],[r,1.18,.455],.04,e);for(let r of[-1,1])ju(n,r*.42,.18,-.36,.18);return n.add(H.rbox(.56,.09,.12,.03),e,{p:[0,1.36,-.6]}),Pe(n,-.45)}function yM(){let n=new Ft,t=14701626,e=11023394,i=9081498;n.add(H.lathe([[.001,0],[.56,0],[.66,.07],[.7,.2],[.7,.7],[.001,.7]],36),t),n.add(qe(.7,.042,40),et.metal,{p:[0,.7,0],r:[Pt/2,0,0]}),n.add(H.lathe([[.72,.73],[.7,.78],[.5,.9],[.22,.97],[.001,.98]],36),t),n.add(qe(.715,.028,40),i,{p:[0,.755,0],r:[Pt/2,0,0]}),n.add(H.cyl(.07,.1,.11,16),tn,{p:[0,1.01,0]}),Dt(n,tn,[0,1.11,0],[.17,.09,.17]);for(let s of[-1,1])n.add(qe(.17,.06,18,Pt),tn,{p:[s*.69,.52,0],r:[Pt/2,0,-s*Pt/2]});for(let s of[.18,.27])n.add(qe(.705,.02,40),e,{p:[0,s,0],r:[Pt/2,0,0]});return Pe(n,-.12)}function vM(){let n=new Ft,t=9065512,e=6371610,i=15781002,s=12157504;Me(n,[-.8,.4,0],[.8,.4,0],.4,t,.4,24);for(let r of[-1,1]){Me(n,[r*.79,.4,0],[r*.83,.4,0],.355,i,.355,28);for(let a of[.26,.16,.06])n.add(qe(a,.018,28),s,{p:[r*.833,.4,0],r:[0,Pt/2,0]})}for(let r=0;r<9;r++){let a=r/9*Pt*2+.2,o=.4+Math.sin(a)*.395,l=Math.cos(a)*.395,c=(r*4%9-4)*.07;Me(n,[c-.33,o,l],[c+.33,o,l],.028,e)}Me(n,[-.15,.7,0],[-.28,.98,.08],.11,t,.09,14),Me(n,[-.278,.975,.078],[-.29,1,.085],.075,i,.075,14),Me(n,[.3,.75,.05],[.52,1.05,.12],.03,e);for(let[r,a,o]of[[.66,1.1,.25],[.44,1.15,1.9]])Dt(n,et.leaf,[r,a,.13],[.18,.09,.035],[0,0,o]);return Pe(n,-.65)}function MM(){let n=new Ft,t=11561514,e=2829104,i=2771562,s=[[-.95,.12,0],[-.45,.68,0],[.05,1.18,0],[.45,1.45,0],[.8,1.52,0],[1.02,1.36,0]],r=[.055,.048,.04,.034,.03];for(let a=0;a<s.length-1;a++)bi(n,s[a],s[a+1],r[a],t);return bi(n,[-1.02,.04,0],[-.68,.42,0],.085,e),Me(n,[-.48,.64,0],[-.34,.51,0],.035,e),n.add(H.cyl(.2,.2,.14,24),et.red,{p:[-.29,.45,.02],r:[Pt/2,0,0]}),n.add(H.cyl(.11,.11,.17,18),et.metal,{p:[-.29,.45,.02],r:[Pt/2,0,0]}),bi(n,[-.29,.45,.13],[-.14,.33,.14],.028,e),n.add(Si(.055),e,{p:[-.14,.33,.15]}),Me(n,[1.02,1.36,0],[1.02,.36,0],.016,i),Dt(n,et.red,[1.02,.74,0],[.13,.15,.13]),Dt(n,et.white,[1.02,.66,0],[.133,.09,.133]),n.add(qe(.11,.028,18,Pt*1.35),5661292,{p:[.91,.26,0],r:[0,0,Pt*.82]}),Me(n,[1.02,.37,0],[1.02,.25,0],.028,5661292),Pe(n)}function bM(){let n=new Ft,t=[16050898,14865328,16775398];Me(n,[0,.62,0],[0,2.1,0],.055,3114704),n.add(Si(.075),2056090,{p:[0,2.1,0]}),Me(n,[0,.5,0],[0,.72,0],.13,et.red,.09),Me(n,[-.24,.52,0],[.24,.52,0],.1,et.red);for(let e=0;e<2;e++)for(let i=0;i<9;i++){let s=(i-4)/4,r=e?.1:-.08;n.add(H.tube([[s*.24,.52,r*.6],[s*.4,.4,r*1.8],[s*.52,.16,r*2.2],[s*.62+.03*(i%2),.03,r*2.6]],.062,8,!1,6),t[(i+e)%3])}return Pe(n,.35)}function SM(){let n=new Ft,t=16766514,e=16226846;n.add(H.cyl(.58,.58,.24,40),t,{r:[Pt/2,0,0]}),Dt(n,t,[0,0,.09],[.55,.55,.16]);for(let i=0;i<10;i++){let s=i/10*Pt*2+Pt/2;n.add(H.slab([[-.14,0],[.14,0],[.025,.34],[-.025,.34]],.1,.035),e,{p:[Math.cos(s)*.68,Math.sin(s)*.68,0],r:[0,0,s-Pt/2]})}for(let i of[-1,1])$a(n,i*.19,.11,.235,.085,i*.15),Dt(n,16218218,[i*.33,-.09,.2],[.09,.06,.04],[0,i*.5,0]);return n.add(qe(.19,.033,20,Pt),9059094,{p:[0,-.07,.25],r:[.2,0,Pt]}),Pe(n)}function EM(){let n=new Ft,t=16761631,e=12577525;n.add(H.rbox(2.2,.92,.82,.13),t,{p:[0,.75,0]}),n.add(H.rbox(.42,.45,.8,.09),t,{p:[1.2,.52,0]}),n.add(H.rbox(1.9,.12,.7,.05),et.white,{p:[-.05,1.23,0]});for(let i of[-1,1]){let s=i*.415;for(let r of[-.84,-.46,-.08,.3])n.add(H.rbox(.3,.32,.03,.012),e,{p:[r,.93,s]});n.add(H.rbox(.3,.72,.03,.012),e,{p:[.77,.74,s]}),n.add(H.box(.025,.72,.025),tn,{p:[.77,.74,s+i*.018]});for(let r of[.66,.48])n.add(H.box(1.65,.05,.025),tn,{p:[-.27,r,s]});for(let r of[-.65,.8])ju(n,r,.27,i*.42,.27);Dt(n,16774320,[1.41,.52,i*.24],[.035,.08,.09]),Dt(n,et.red,[-1.1,.55,i*.27],[.03,.09,.07])}return n.add(H.box(.03,.4,.64),e,{p:[1.105,.94,0]}),n.add(H.rbox(.14,.13,.86,.04),tn,{p:[1.39,.31,0]}),n.add(H.rbox(.14,.13,.86,.04),tn,{p:[-1.11,.31,0]}),Pe(n,-.45)}function wM(){let n=new Ft,t=3119064,e=et.white;n.add(H.lathe([[.001,0],[.4,0],[.47,.06],[.52,1],[.49,1.04],[.45,1],[.42,.8],[.001,.8]],36),t),n.add(qe(.485,.035,36),e,{p:[0,1.015,0],r:[Pt/2,0,0]}),n.add(H.cyl(.445,.445,.05,36),9062946,{p:[0,.905,0]}),n.add(qe(.3,.085,24,Pt*1.15),t,{p:[.5,.54,0],r:[0,0,-Pt*.575]});for(let i of[-1,1])Dt(n,e,[i*.085,.57,.49],[.11,.11,.035]);return n.add(H.slab([[-.19,.545],[.19,.545],[0,.32]],.05),e,{p:[0,0,.482]}),Pe(n,-.15,.2)}function TM(){let n=new Ft,t=et.bamboo,e=et.bambooDark,i=12947260,s=10119720;for(let r of[-.6,.6])for(let a of[-.42,.42])Me(n,[r,0,a],[r,.6,a],.065,e);n.add(H.box(1.5,.12,1.1),e,{p:[0,.6,0]}),n.add(H.box(1.28,.64,.86),t,{p:[0,.98,-.02]});for(let r=-.62;r<=.63;r+=.155)Me(n,[r,.67,.42],[r,1.3,.42],.035,et.bambooLight);n.add(H.box(.36,.52,.06),4860948,{p:[-.05,.92,.45]}),n.add(H.box(.24,.22,.05),4860948,{p:[.41,1.05,.45]});for(let r of[-1,1])cs(n,[0,1.92,0],[r*.78,0,0],a=>{a.add(H.box(1.66,.11,.92),i,{p:[0,0,r*.45]});for(let[o,l]of[[.34,s],[.62,s],[.9,s]])a.add(H.box(1.7,.05,.09),l,{p:[0,.065,r*o]});for(let o=-.76;o<.8;o+=.19)a.add(H.cone(.085,.17,6),s,{p:[o,0,r*.97],r:[r*Pt/2,0,0]})});for(let r of[-.6,.6])n.add(H.slab([[-.45,0],[.45,0],[0,.56]],.06),t,{p:[r,1.3,-.01],r:[0,Pt/2,0]});Me(n,[-.88,1.94,0],[.88,1.94,0],.07,s);for(let r of[-.27,.17])Me(n,[r,0,.95],[r,.7,.54],.042,et.bambooLight);for(let r=1;r<=4;r++){let a=r/4.6;Me(n,[-.27,.7*a,.95-.41*a],[.17,.7*a,.95-.41*a],.035,et.bambooLight)}return Pe(n,-.45)}function AM(){let n=new Ft,t=8014892,e=6240288;for(let[i,s,r]of[[0,0,.7],[.55,.12,.45],[-.55,.1,.48],[.2,-.3,.45],[-.2,.32,.45]])Dt(n,t,[i,.02,s],[r,.07,r*.78]);for(let[i,s,r]of[[.05,0,.5],[.5,.14,.24],[-.5,.08,.27]])Dt(n,e,[i,.055,s],[r,.055,r*.7]);Dt(n,12159586,[-.15,.1,-.12],[.2,.02,.06],[0,.3,0]);for(let[i,s,r,a]of[[.2,.2,.1,.16],[.05,.16,-.05,.13],[-.35,.13,.15,.1],[.62,.34,0,.055],[-.62,.3,0,.05],[.35,.48,.05,.045],[-.2,.42,.1,.05]])Dt(n,t,[i,s,r],[a,a,a]);for(let i of[-1,1])Dt(n,4860440,[.45+i*.09,.09,.32],[.05,.04,.11],[0,.2,0]);return Pe(n)}var RM={cat:iM,bag:lM,hat:oM,van:hM,map:cM,hen:sM,bed:uM,pen:dM,net:fM,leg:pM,pig:rM,bin:_M,lip:mM,pin:gM,tin:xM,dog:aM,pot:yM,log:vM,mop:bM,rod:MM,sun:SM,bus:EM,cup:wM,mud:AM,hut:TM};function Ep(n){let t=RM[n](),e=new xn().setFromObject(t,!0),i=e.getSize(new L),s=e.getCenter(new L),r=1/Math.max(i.x,i.y,i.z),a=new fe;a.add(t),t.position.set(-s.x,-e.min.y,-s.z),a.scale.setScalar(r);let o=new fe;return o.add(a),o.name=n,o}function wp(n){if(!("serviceWorker"in navigator)||!location.protocol.startsWith("http"))return()=>{};let t=navigator.serviceWorker,e=null,i=0,s=0,r=()=>{if(!(!s||!n())){try{if(+sessionStorage.getItem("sand-tried")>=s)return;sessionStorage.setItem("sand-tried",s)}catch{return}location.reload()}},a=()=>caches.keys().then(l=>{let c=Math.max(0,...l.map(h=>+(/^sand-3d-v(\d+)$/.exec(h)||[])[1]||0));c>9&&(s=c,r())}).catch(()=>{}),o=()=>{r(),e&&!document.hidden&&Date.now()-i>1e4&&(i=Date.now(),e.update().catch(()=>{}))};return t.addEventListener("controllerchange",a),document.addEventListener("visibilitychange",o),addEventListener("pageshow",o),t.register("sw.js").then(l=>{e=l,l.active&&!l.installing&&!l.waiting&&a()}).catch(()=>{}),o}var Tp=navigator.userAgent.includes("EduSemaiHubApp"),CM=matchMedia("(pointer: coarse)").matches,ki=0,Qa=!1,td=0,Ja=null,Ka=()=>!1,ja=!1,Bc=!1,ed=()=>history.state&&history.state.back||0;function nd(){if(!(!Ja||Tp||Qa))if(Ka())ki&&(Qa=!0,history.go(-ki),clearTimeout(td),td=setTimeout(()=>{Qa=!1,ki=ed()},700));else for(;ki<8;)history.pushState({back:++ki},"")}function IM(){Bc&&!document.fullscreenElement&&(Bc=!1,document.documentElement.requestFullscreen({navigationUI:"hide"}).catch(()=>{})),setTimeout(nd,30)}function Ap(){ja=!0,setTimeout(()=>{ja=!1},1500),document.exitFullscreen().catch(()=>{})}function Rp(n){if(Ja=n.back,Ka=n.first||Ka,ki=ed(),Tp){window.hubBack=()=>(Ja(),!0);return}addEventListener("popstate",()=>{let t=ki;if(ki=ed(),Qa){Qa=!1,clearTimeout(td);return}ki<t&&(Ja(),Ka()&&nd())});for(let t of["pointerup","click","keydown"])addEventListener(t,e=>{e.isTrusted&&(e.target.closest&&e.target.closest("[data-leave]")&&(Bc=!1),IM())},!0);document.addEventListener("fullscreenchange",()=>{if(document.fullscreenElement){ja=!1;return}if(ja||!CM){ja=!1;return}setTimeout(()=>{document.hidden||document.fullscreenElement||(Bc=!0,Ja(),Ka()&&nd())},150)})}var Hi=window.parent!==window&&window.name==="all-games",no=n=>window.parent.postMessage({allGames:n},"*"),to=["../00-all-games/","../edusemaihub/"],rd="",eo=null;location.protocol.startsWith("http")?/\/\d\d-[^/]*\/[^/]*$/.test(location.pathname)||to.reverse():to.pop();function Ip(n){if(n>=to.length)return;let t=new Image;t.onload=()=>{rd=to[n],eo&&eo()},t.onerror=()=>Ip(n+1),t.src=to[n]+"here.png"}Hi||Ip(0);var id=!1,Pp=()=>{id||(id=!0,setTimeout(()=>{id=!1},1500),Hi?no("home"):location.href=rd+"index.html")};function Lp(n){eo=()=>{eo=null,n(Pp)},(Hi||rd)&&eo()}var Cp='fill="none" stroke-linecap="round" stroke-linejoin="round"',PM=n=>`<path d="${n}" ${Cp} stroke="#3a2413" stroke-width="19"/><path d="${n}" ${Cp} stroke="#fffaf0" stroke-width="9"/>`,Dp=n=>`<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="5" y="9" width="90" height="82" rx="15" fill="#4fa3c7" stroke="#3a2413" stroke-width="6"/>${PM(n)}</svg>`,LM=Dp("M46 54 L24 75 M24 57 V75 H43 M54 46 L76 25 M57 25 H76 V43"),DM=Dp("M22 77 L43 57 M25 57 H43 V75 M78 23 L57 43 M57 25 V43 H75"),kc=!!document.fullscreenElement,Hc=Hi||!!document.fullscreenEnabled,zc=[],NM=()=>{if(Hi)return no("screen");document.fullscreenElement?Ap():document.documentElement.requestFullscreen().catch(()=>{})};function ad(){zc=zc.filter(n=>n.fresh||n.b.isConnected);for(let n of zc){let t=kc?n.small:n.big,e=n.b.querySelector("i");if(e&&(e.innerHTML=kc?DM:LM),n.b.setAttribute("aria-label",t.replace(/<[^>]+>/g," ")),n.b.hidden=!Hc,n.b.style.display=Hc?"":"none",n.names){let i=n.b.querySelector("."+n.names);i||(i=document.createElement("span"),i.className=n.names,n.b.append(i)),i.innerHTML=t}}}function Np(n,{big:t="Full screen",small:e="Small screen",names:i=""}={}){if(!Hc)return null;let s={b:n(NM),big:t,small:e,names:i,fresh:!0};return zc.push(s),ad(),setTimeout(()=>{s.fresh=!1},1e3),s.b}document.addEventListener("fullscreenchange",()=>{Hi||(kc=!!document.fullscreenElement,ad())});addEventListener("message",n=>{if(!(!Hi||n.source!==window.parent||!n.data)){if(n.data.allGames==="back"){no("heard"),sd()?Pp():Up();return}n.data.allGames==="state"&&(kc=!!n.data.full,Hc=!!n.data.can,ad())}});var sd=()=>!!document.querySelector(".layer.title");function Up(){let n=[...document.querySelectorAll(".layer [data-back]"),...document.querySelectorAll(".layer .corner.l button")].find(t=>t.getClientRects().length&&!t.disabled);n&&n.click()}if(Hi)for(let n of["pointerup","click","keydown"])addEventListener(n,t=>{t.isTrusted&&no("touch")},!0);else Rp({back:()=>{sd()||Up()},first:sd});Hi&&no("hello");var hs=[..."abcdefghijklmnopqrstuvwxyz"],Fp=hs,Vs={a:"apple",b:"bird",c:"cat",d:"duck",e:"elephant",f:"fork",g:"goat",h:"home",i:"insect",j:"jump",k:"key",l:"leaf",m:"mountain",n:"net",o:"orange",p:"pencil",q:"quiet",r:"rod",s:"snake",t:"tiger",u:"umbrella",v:"vase",w:"worm",x:"box",y:"yoyo",z:"zip"},io=["cat bag hat van map","hen bed pen net leg","pig bin lip pin tin","dog pot log mop rod","sun bus cup mud hut"].map(n=>n.split(" ")),YE=[...new Set([...Object.values(Vs),...io.flat()])];if(io.flat().some(n=>!/^[bcdfghjklmnprstvwyz][aeiou][bcdfgklmnpstvz]$/.test(n)))throw new Error("not a simple CVC word");var Ei='stroke="#3a2413" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"',ti=(n,t="0 0 100 100")=>`<svg viewBox="${t}" aria-hidden="true">${n}</svg>`,so={play:ti('<g stroke-linejoin="round" stroke-linecap="round"><path d="M30 25 L72 50 L30 75 Z" fill="#3a2413" stroke="#3a2413" stroke-width="26"/><path d="M30 25 L72 50 L30 75 Z" fill="#fffaf0" stroke="#fffaf0" stroke-width="10"/></g>'),next:ti('<g stroke-linejoin="round" stroke-linecap="round"><path d="M16 41 H51 V24 L83 50 L51 76 V59 H16 Z" fill="#3a2413" stroke="#3a2413" stroke-width="20"/><path d="M16 41 H51 V24 L83 50 L51 76 V59 H16 Z" fill="#fffaf0" stroke="#fffaf0" stroke-width="5"/></g>'),again:ti(`<path d="M76 58 A28 28 0 1 1 67 29" fill="none" stroke="#3a2413" stroke-width="21" stroke-linecap="round"/><path d="M76 58 A28 28 0 1 1 67 29" fill="none" stroke="#fffaf0" stroke-width="11" stroke-linecap="round"/><path d="M58 38 L88 40 L80 11 Z" fill="#fffaf0" ${Ei}/>`),home:ti(`<path d="M22 82 V46 H78 V82 Z" fill="#d9ad66" ${Ei}/><path d="M42 82 V58 H58 V82" fill="#5b3a20" ${Ei}/><path d="M8 51 L50 14 L92 51 L80 55 L50 32 L20 55 Z" fill="#fffaf0" ${Ei}/>`),ear:ti(`<path d="M27 45 C24 12 76 8 75 42 C74 60 60 60 59 76 C57 94 34 94 33 76" fill="#d59a6c" ${Ei}/><path d="M39 46 C38 28 62 26 61 43 C60 54 49 53 50 64" fill="none" ${Ei}/>`),on:ti(`<path d="M12 38 H30 L52 18 V82 L30 62 H12 Z" fill="#fffaf0" ${Ei}/><path d="M64 36 Q74 50 64 64 M76 25 Q94 50 76 75" fill="none" stroke="#fffaf0" stroke-width="8" stroke-linecap="round"/>`),off:ti(`<path d="M12 38 H30 L52 18 V82 L30 62 H12 Z" fill="#fffaf0" ${Ei}/><path d="M66 38 L88 62 M88 38 L66 62" stroke="#ffd2c4" stroke-width="9" stroke-linecap="round"/>`),full:ti('<path d="M18 38 V18 H38 M62 18 H82 V38 M82 62 V82 H62 M38 82 H18 V62" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'),star:ti(`<path d="M50 8 L62 37 L93 39 L69 59 L77 90 L50 73 L23 90 L31 59 L7 39 L38 37 Z" fill="var(--c,#ffc933)" ${Ei}/>`),hand:ti('<path d="M36 12 C44 6 51 11 51 20 V46 C55 41 62 42 64 48 C69 44 76 46 77 53 C83 50 89 54 88 62 C88 82 80 95 59 95 C42 95 35 85 26 71 C20 62 13 57 17 50 C22 44 30 49 34 55 V20 Z" fill="#c98a5c" stroke="#fffaf0" stroke-width="10" stroke-linejoin="round"/><path d="M36 12 C44 6 51 11 51 20 V46 C55 41 62 42 64 48 C69 44 76 46 77 53 C83 50 89 54 88 62 C88 82 80 95 59 95 C42 95 35 85 26 71 C20 62 13 57 17 50 C22 44 30 49 34 55 V20 C34 16 34 14 36 12 Z" fill="#c98a5c" stroke="#3a2413" stroke-width="4.5" stroke-linejoin="round"/>'),wave:ti(`<path d="M6 78 Q10 24 56 20 Q88 20 92 48 Q80 34 66 42 Q54 52 66 78 Z" fill="var(--b,#6cc3c4)" ${Ei}/><path d="M24 66 Q28 42 50 36" fill="none" stroke="#fffaf0" stroke-width="6" stroke-linecap="round" opacity="var(--w,1)"/>`)};var xd={};Sm(xd,{blend:()=>md,debug:()=>OM,fx:()=>sn,hush:()=>Br,isMuted:()=>ao,mute:()=>gd,sound:()=>ni,start:()=>ro,word:()=>Vi});var ue,Fr,Or,Bp,ud,dd=!1,zp=null,od=null,wi={ph:{},w:{}},cd=[],UM=n=>{let t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e.buffer},ld=n=>new Promise((t,e)=>ue.decodeAudioData(UM(n),t,e));function Op(n,t){let e=n.getChannelData(0),i=n.sampleRate,s=Math.max(1,i*.005|0),r=0;for(let f=0;f<e.length;f++)r=Math.max(r,Math.abs(e[f]));let a=f=>{let p=0;for(let _=f;_<f+s&&_<e.length;_++)p=Math.max(p,Math.abs(e[_]));return p>r*(t?.03:.012)},o=0,l=e.length-s;for(;o<l&&!a(o);)o+=s;for(;l>o&&!a(l);)l-=s;o=Math.max(0,o-i*.01|0),l=Math.min(e.length,l+i*.03|0);let c=ue.createBuffer(1,Math.max(1,l-o),i),h=c.getChannelData(0),d=r?Math.min(.85/r,t?5:1.5):1,u=i*.006;for(let f=0;f<h.length;f++)h[f]=e[o+f]*d*Math.min(1,f/u,(h.length-1-f)/(u*3));return c}function ro(n){if(od)return ue.state!=="running"&&ue.resume(),od;ue=new(window.AudioContext||window.webkitAudioContext),ue.resume();let t=(s,r)=>{let a=ue.createGain();return a.gain.value=s,a.connect(r),a};Fr=t(dd?0:1,ue.destination),Or=t(1e-4,Fr),Bp=t(.88,Fr),ud=t(.5,Fr);let e=window.FT_SOUNDS,i=[];for(let s in e.ph)i.push(ld(e.ph[s]).then(r=>{wi.ph[s]=Op(r,e.own.ph.includes(s))}));for(let s in e.w)i.push(ld(e.w[s]).then(r=>{wi.w[s]=e.own.w.includes(s)?Op(r,!0):r}));return n||ld(e.music.d).then(s=>{wi.music=s;let r=zp=ue.createBufferSource();r.buffer=s,r.loop=!0,r.loopStart=e.music.start,r.loopEnd=e.music.start+e.music.len,r.connect(Or),r.start(0,r.loopStart),Or.gain.setTargetAtTime(hd,ue.currentTime,1.2)}).catch(()=>{}),document.addEventListener("visibilitychange",()=>{document.hidden?ue.suspend():ue.resume()}),od=Promise.all(i)}var hd=.34;function fd(n){if(!zp)return;let t=ue.currentTime,e=Or.gain;e.cancelScheduledValues(t),e.setTargetAtTime(hd*.16,t,.05),e.setTargetAtTime(hd,t+n+.35,.5)}function Br(){if(!ue)return;let n=ue.currentTime;cd.forEach(({s:t,g:e})=>{try{e.gain.setTargetAtTime(0,n,.006),t.stop(n+.04)}catch{}}),cd=[]}function pd(n,t=0){if(!n)return 0;let e=ue.createBufferSource(),i=ue.createGain();return e.buffer=n,e.connect(i),i.connect(Bp),e.start(ue.currentTime+t),cd.push({s:e,g:i}),n.duration}function ni(n){if(!ue)return 0;Br();let t=pd(wi.ph[n]);return fd(t),t}function Vi(n){if(!ue)return 0;Br();let t=pd(wi.w[n],.05);return fd(t),t}function md(n){if(!ue)return{steps:[],total:0};Br();let t=[],e=.05;for(let i of[.28,.02]){for(let[s,r]of[...n].entries()){let a=pd(wi.ph[r],e);t.push({i:s,at:e,len:a}),e+=a+i}e+=.35}return fd(e),{steps:t,total:e}}function gd(n){dd=n,Fr&&Fr.gain.setTargetAtTime(n?0:1,ue.currentTime,.03)}var ao=()=>dd;function ei(n,t,e,i,{type:s="sine",to:r=n,mod:a=0}={}){let o=ue.currentTime+t,l=ue.createOscillator(),c=ue.createGain();l.type=s,l.frequency.setValueAtTime(n,o),l.frequency.exponentialRampToValueAtTime(r,o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i,o+.008),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c),c.connect(ud),l.start(o),l.stop(o+e+.02),a&&ei(n*2.76,t,e*.35,i*.3)}var Vc;function Gs(n,t,e,i,s){if(!Vc){Vc=ue.createBuffer(1,ue.sampleRate,ue.sampleRate);let c=Vc.getChannelData(0);for(let h=0;h<c.length;h++)c[h]=Math.random()*2-1}let r=ue.currentTime+n,a=ue.createBufferSource(),o=ue.createBiquadFilter(),l=ue.createGain();a.buffer=Vc,a.loop=!0,o.type="bandpass",o.Q.value=.8,o.frequency.setValueAtTime(i,r),o.frequency.exponentialRampToValueAtTime(s,r+t),l.gain.setValueAtTime(e,r),l.gain.exponentialRampToValueAtTime(1e-4,r+t),a.connect(o),o.connect(l),l.connect(ud),a.start(r),a.stop(r+t)}var FM={tap:()=>ei(392,0,.14,.4,{mod:1}),splash:()=>{Gs(0,.35,.45,1800,500),ei(420,.02,.12,.2,{to:900}),ei(520,.13,.1,.14,{to:1150})},small:()=>{Gs(0,.16,.2,1500,800),ei(600,0,.08,.14,{to:1100})},in:()=>{Gs(0,.25,.3,900,400),[294,370].forEach((n,t)=>ei(n,.1+t*.08,.25,.4,{mod:1}))},yes:()=>[587,740,880,1175].forEach((n,t)=>ei(n,t*.09,.4,.34,{mod:1})),no:()=>{ei(294,0,.2,.3,{mod:1}),ei(247,.15,.28,.3,{mod:1})},star:()=>[880,1175,1480].forEach((n,t)=>ei(n,t*.06,.4,.26,{mod:1})),sand:()=>Gs(0,.17,.075,3200,1900),wave:()=>{Gs(0,1.7,.02,300,900),Gs(.35,1.9,.34,900,420),Gs(1.5,2.2,.16,2200,700)},win:()=>[[294,0],[370,.14],[440,.28],[587,.42],[440,.62],[587,.76],[740,.76],[880,.76]].forEach(([n,t])=>ei(n,t,.6,.32,{mod:1}))};function sn(n){ue&&ue.state==="running"&&FM[n]()}var OM=()=>({state:ue&&ue.state,ph:Object.fromEntries(Object.entries(wi.ph).map(([n,t])=>[n,+t.duration.toFixed(2)])),w:Object.keys(wi.w).length,music:wi.music&&wi.music.duration,musicGain:Or&&Or.gain.value});var Td=location.search==="?test",Xp=(n,t)=>{if(Td)return t;try{return JSON.parse(localStorage.getItem("sand3d-"+n))??t}catch{return t}},kp=(n,t)=>{if(!Td)try{localStorage.setItem("sand3d-"+n,JSON.stringify(t))}catch{}},Hr=new Set([].concat(Xp("shells",[])).filter(n=>hs.includes(n))),uo=io.flat(),Vr=new Set([].concat(Xp("words",[])).filter(n=>uo.includes(n))),qp=n=>io.findIndex(t=>t.includes(n)),_d=n=>Fp.includes(n)&&cp(n),Gi=(n,t=document)=>t.querySelector(n),Yp=Gi("#ui");function Ze(n,t="",e="",i=Yp){let s=document.createElement(n);return s.className=t,s.innerHTML=e,i&&i.append(s),s}function bn(n,t,e,i,s,r=e){let a=Ze("button",n,(t?`<i>${so[t]}</i>`:"")+(e?`<span>${e}</span>`:""),i);return a.setAttribute("aria-label",r),a.addEventListener("click",o=>{ro(),kn=0,s(o,a)}),a}var zn=null;function xo(n){return zn&&zn.remove(),zn=Ze("div","layer "+n),Yp.prepend(zn),zn}var mo=Gi("#view"),ii=new Ga({canvas:mo,antialias:!0,powerPreference:"high-performance"});ii.shadowMap.enabled=!0;ii.shadowMap.type=Ls;var ho=Math.min(devicePixelRatio||1,2),Sn=new mr,ke=new hn(36,1,.5,130),we=mp(Sn),Xr=Sp(Sn),ps=gp(Sn),Wi=xp(Sn),Be=Mp({}),He=_p(),kr=yp(),fn=bp(16777215),Sd=-.95,go=new fe;go.rotation.x=Sd;go.add(Be);He.rotation.x=-.62;Be.scale.setScalar(2.05);Be.rotation.order="YXZ";Sn.add(go,He,kr,fn);He.scale.setScalar(.7);var rn=0,Ti=[],kn=0,ve=(n,t)=>{let e={end:rn+n,fn:t};return Ti.push(e),e},zM={io:n=>n*n*(3-2*n),out:n=>1-(1-n)**3,line:n=>n,pop:n=>n<1?1-Math.cos(n*7.5)*Math.exp(-n*4.6):1},Dn=(n,t,e,i="io")=>{let s={start:rn,end:rn+n,sec:n,step:t,fn:e,ease:zM[i]};return Ti.push(s),t(0),s},_o=n=>{n&&(Ti=Ti.filter(t=>!n.includes(t)))};function kM(){for(let n of Ti.slice())if(Ti.includes(n)&&(n.step&&n.step(n.ease(Mn((rn-n.start)/n.sec))),rn>=n.end)){let t=Ti.indexOf(n);t>=0&&Ti.splice(t,1),n.fn&&n.fn()}}var ye=0,ms="title",Ln=null,Bt=null,Zp=42,Hp=Math.tan(Zp*Math.PI/360);function Zc(n=Bt?Bt.kind:"letter"){let t=n==="word",e=se(12.8,6.1,ye),i=se(7.8,9.6,ye),s=Math.max(i,e/ke.aspect),r=s*ke.aspect,a=innerHeight/s,o=Mn(innerWidth*.0275,9,20),l=o*1.2+Math.max(46,o*4.6)+12,c=t?Math.min(.0425,(r-se(4.6,.7,ye))/Gu):se(.0425,.0395,ye),h=t?se(1.28,100*c-1.6,ye):se(1.28,2.2,ye),d=t?Gu*c/2+.08:se(2.9,Math.min(3.1,r/2-.12),ye),u=t?se(Math.max(0,3.4-r/2+d),0,ye):0,f=se(.13,h-114*c+(t?innerHeight*.29:innerHeight/2-l)/a,ye),p=f+s/2;return{kind:n,k:c,u:o,s:c/.0425,base:h,cx:u,half:d,w:e,h:i,W:r,H:s,t:f,rules:ip.map(_=>h+(_-100)*c),seat:[se(t?Math.max(2.25-r/2,u-d-1.55):-4.1,1-r/2,ye),se(1.9,Math.min(h+(t?50:60)*c+(t?2.6:1.7),p-1.05),ye)],crab:[se(u+d+(t?.55:1),r/2-.62,ye),se(h-1.9,h+(t?50*c+1:22*c),ye)]}}var HM={title:()=>({t:[0,0,se(-.7,.2,ye)],w:se(12.6,6,ye),h:se(7.8,9.6,ye)}),play:()=>{let n=Zc();return{t:[0,0,n.t],w:n.w,h:n.h}}};function VM(){let n=HM[ms]();return{t:new L(...n.t),dist:Math.max(n.h/2/Hp,n.w/2/(Hp*ke.aspect)),fov:Zp}}function yo(n,t){let e=VM();(!Ln||t)&&(Ln={t:e.t.clone(),dist:e.dist,fov:e.fov});let i=1-Math.exp(-n*3);Ln.t.lerp(e.t,i),Ln.dist+=(e.dist-Ln.dist)*i,Ln.fov+=(e.fov-Ln.fov)*i,ke.position.copy(Ln.t).setY(Ln.dist),ke.up.set(0,0,-1),ke.lookAt(Ln.t),ke.updateMatrixWorld(),Math.abs(ke.fov-Ln.fov)>.01&&(ke.fov=Ln.fov,ke.updateProjectionMatrix())}function $p(){let n=innerWidth,t=innerHeight;ii.setPixelRatio(ho),ii.setSize(n,t,!1),ke.aspect=n/t,ye=Mn((1.3-ke.aspect)/.6),ke.updateProjectionMatrix(),ms==="title"?So():Bt&&$M(),yo(0,!0)}var yd=new L,fs=(n,t,e)=>(yd.set(n,t,e).project(ke),[(yd.x+1)/2*innerWidth,(1-yd.y)/2*innerHeight]),oo=new L,qs=new L,Gc=new L,Xc=new L,GM=new L(0,1,0),WM=new L(0,-1,0),cw=new Oe,us=new L,lo=new L,qr=!0,zr=0;function Ad(n,t){Bt&&Xc.set(Bt.P.seat[0]+(1-ye)*.4*Mn((qs.x+1.5)/3),0,Bt.P.seat[1]),oo.lerp(qs,t?1:1-Math.exp(-n*24)),Gc.lerp(Xc,t?1:1-Math.exp(-n*4)),zr+=((qr?0:1)-zr)*(t?1:1-Math.exp(-n*7)),go.position.set(Gc.x,.9,Gc.z),Be.position.set(0,se(-.62,-.5,zr),0),Be.rotation.y=se(Math.PI-.5,.22,zr),Be.rotation.x=se(.3,-.3,zr),Be.userData.tick(rn,n),go.updateMatrixWorld(!0);let e=Be.userData.arms[0],i=e.parent;if(kr.visible=zr<.5,kr.visible){us.copy(e.position).applyMatrix4(i.matrixWorld),lo.copy(oo).sub(us).setY(0).normalize().multiplyScalar(.76).add(us),lo.y=Math.max(.35,us.y-.3);let s=lo.clone();i.worldToLocal(lo).sub(e.position).normalize(),e.quaternion.setFromUnitVectors(WM,lo),us.copy(s).sub(oo);let r=us.length();us.normalize(),kr.position.copy(oo),kr.quaternion.setFromUnitVectors(GM,us),kr.scale.set(1,Math.max(.55,(r+.5)/Mi),1);let a=Be.userData.head;a.rotation.x=-.12,a.rotation.y=Mn((oo.x-Gc.x)*-.12,-.45,.2)}else e.rotation.y=0,Be.userData.head.rotation.y*=.8}var Wc={x:0,z:0,speed:3};function Hn(n,t,e=4.5){Object.assign(Wc,{x:n,z:t,speed:e})}function XM(n){let t=He.position;t.y=.3;let e=Wc.x-t.x,i=Wc.z-t.z,s=Math.hypot(e,i),r=Math.min(s,Wc.speed*n*Math.min(1,.35+s));s>.002&&(t.x+=e/s*r,t.z+=i/s*r);let a=n?r/n:0;He.rotation.y+=((a>.3?Mn(-i/(s||1)*Math.sign(e||1),-.6,.6):0)-He.rotation.y)*Math.min(1,n*8),He.userData.tick(rn,n,a)}var Bn=Ze("div","say"),vd=Ze("div","hand",so.hand);Bn.setAttribute("role","status");var qc=!1,Jp=0;function si(n,t=4){qc=!!n,Jp=rn+t,Bn.classList.toggle("on",qc),n&&(Bn.innerHTML=n)}var Ed=null,Kp=0,Xi=(n,t=3)=>{Ed=n,Kp=t,kn=0},vo=n=>()=>{if(!n.isConnected)return null;let t=n.getBoundingClientRect();return[t.left+t.width*.62,t.top+t.height*.62]};function qM(){let n=Be.userData.head.getWorldPosition(new L),t=fs(n.x,n.y+.55*Math.cos(Sd),n.z+.55*Math.sin(Sd)),e=innerHeight/2/Math.tan(ke.fov*Math.PI/360)/(Ln.dist-n.y);return[t[0],t[1]-e*.82,t[0]+e*.85]}var Vp=n=>Math.min(n.x0-.5*Bt.P.s,n.pic[0]-.1,Bt.phase==="shell"?n.cx-2:99);function YM(){if(qc&&rn>Jp&&si(null),qc){let t=qM(),e=Bt&&Bt.L;Bn.style.maxWidth=e&&ye<=.5?Math.max(130,fs(Vp(e),0,e.cz)[0]-8)+"px":"";let i=Bn.offsetWidth,s=Bn.offsetHeight,r,a,o=zn&&Gi(".bar",zn),l=Math.max(8,zn&&Gi(".corner",zn)?Gi(".corner",zn).getBoundingClientRect().bottom+8:8);if(ye>.5){if(Bn.classList.add("side"),r=Math.min(t[2]+14,innerWidth-i-8),a=Math.max(e?fs(e.cx,0,Bt.phase==="shell"?Bt.shell.position.z+1.8:Math.max(e.z1+.5*Bt.P.s,e.pic[3]+.1))[1]:0,t[1]+4),Bt){let c=Bt.dock.getBoundingClientRect();a=Math.min(a,r+i<Bt.ear.getBoundingClientRect().left-6&&Bt.phase!=="shell"?innerHeight-s-8:c.top-s-8)}Bn.style.setProperty("--ty","50%")}else{Bn.classList.remove("side");let c=e?fs(Vp(e),0,e.cz)[0]:innerWidth;r=Mn(t[0]-i/2,8,Math.max(8,c-i)),a=Math.max(l,t[1]-s-16),o&&a<o.getBoundingClientRect().bottom&&r+i>o.getBoundingClientRect().left&&(a=o.getBoundingClientRect().bottom+6)}Bn.style.transform=`translate(${r|0}px,${a|0}px)`,Bn.style.setProperty("--tail",Mn((t[0]-r)/i*100,14,86)+"%")}let n=Ed&&kn>Kp&&!(Bt&&Bt.drag)?Ed():null;if(vd.classList.toggle("on",!!n),n){let t=Math.abs(Math.sin(rn*3.4));vd.style.transform=`translate(${n[0]-vd.offsetWidth*.4+t*7}px,${n[1]-6+t*12}px) rotate(-14deg)`}}var fo={},Ye=null;function Gr(n){if(fo[n])return fo[n];if(!Ye){Ye=new Ga({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),Ye.setSize(320,320,!1),Ye.sc=new mr,Ye.sc.add(new Is(16774374,11571296,1.9));let o=new Ps(16773328,2.2);o.position.set(-5,9,1),Ye.sc.add(o),Ye.cam=new hn(20,1,1,60)}let t=n.length>1?am(n,3):Fc(Lr(n));Ye.sc.add(t);let e=new xn().setFromObject(t),i=e.getCenter(new L),s=e.getSize(new L),r=Math.max(s.x,s.z)*3.1;Ye.cam.up.set(0,0,-1),Ye.cam.position.set(i.x,i.y+r,i.z),Ye.cam.lookAt(i),Ye.render(Ye.sc,Ye.cam);let a=document.createElement("canvas");return a.width=a.height=320,a.getContext("2d").drawImage(Ye.domElement,0,0),Ye.sc.remove(t),t.traverse(o=>o.geometry&&o.geometry.dispose()),a.url=a.toDataURL(),fo[n]=a}var $c=()=>{Ye&&(Ye.dispose(),Ye.forceContextLoss(),Ye=null)};function ZM(n){let t=document.createElement("canvas"),e=n.length>1;t.width=640,t.height=460;let i=t.getContext("2d");i.lineCap=i.lineJoin="round";let s=e?Dc(n,320,372,1.5).letters.map(o=>[o.ch,o.at(0,0)]):[[n,[36,34]]],r=e?1.5:2.6;e&&i.drawImage(Gr(n),200,0,240,240);for(let[o,l]of[["#fff6dc",24],["#3a2413",14]])for(let[c,[h,d]]of s){i.save(),i.translate(h,d),i.scale(r,r),i.strokeStyle=e&&l===14&&"aeiou".includes(c)?"#c2351f":o,i.lineWidth=l;for(let u of Bs[c])i.stroke(new Path2D(u));i.restore()}e||i.drawImage(Gr(n),290,60,330,330);let a=new di(t);return a.colorSpace=je,a.anisotropy=4,a}function Mo(n){bn("btn round small",ao()?"off":"on","",n,(t,e)=>{gd(!ao()),Gi("i",e).innerHTML=so[ao()?"off":"on"]},"Sound")}function po(n){n&&(Sn.remove(n),n.traverse(t=>{t.geometry&&t.geometry.dispose()}))}function bo(){Ti=[],Br(),si(null),Xi(null),fn.visible=!1,ps.set([]),Wi.set([]),Bt&&(po(Bt.pic),po(Bt.shell),po(Bt.big),Bt=null),we.rules(null),we.clear(),we.U.uWet.value=-20,qr=!0,Be.userData.look("smile"),Be.userData.pose("sit")}var Jc=(n,t)=>(bn("btn round small","home","",Ze("div","corner l","",n),t,"Home"),Ze("div","corner r","",n)),co=null,Qp=()=>{};function So(){let n=se(-3.95,.75,ye),t=se(-.75,1,ye);co=Lr("a",n,t+.85,.034),we.page(n,t),we.dig(co.strokes,se(.45,.65,ye));let[e,i]=co.strokes.at(-1).at(-1);qs.set(e,.05,i),Xc.set(co.x0-se(.75,.9,ye),0,co.z1+se(.2,.9,ye)),He.position.set(se(4.2,6,ye),0,2),Hn(He.position.x,He.position.z)}function Eo(){bo(),ms="title",So(),Ad(0,!0),yo(0,!0);let n=xo("title");Ze("div","logo",'<h1><img src="logo.png" alt="Trace in the Sand" draggable="false"></h1>',n),Lp(o=>{n.isConnected&&bn("btn round small","home","",Ze("div","corner l","",n),()=>{sn("tap"),o()},"All games")});let t=Ze("div","menu","",n),e=Ze("div","two","",t),i=bn("btn go","","Letters",e,()=>{sn("yes"),Kc()}),s=bn("btn go","","Words",e,()=>{sn("yes"),Qc()}),r=hs.every(o=>Hr.has(o))?s:i;(r===i?s:i).classList.add("calm"),bn("btn","ear","Letter sounds",t,jp);let a=Ze("div","corner r","",n);Mo(a),Np(o=>bn("btn round small","full","",a,o,"Full screen")),Ze("div","ver","v"+9,n),Xi(vo(r),2.5),Qp()}function jp(){bo(),ms="title",So();let n=xo("board");Ze("h2","","Tap a letter. Listen!",n);let t=Ze("div","letters","",n),e=0,i=hs.map(s=>{let r=bn(`letter ${"aeiou".includes(s)?"v":""}`,null,"",t,()=>{let a=++e;ro().then(()=>{if(!(a!==e||!r.isConnected)){for(let o of t.children)o.classList.remove("lit");r.classList.add("lit","heard"),ve(Math.max(.45,ni(s)),()=>{a===e&&r.classList.remove("lit")})}}),Xi(null)},"letter "+s);return r.innerHTML=Vu(s,"aeiou".includes(s)?"#c2351f":"#3a2413"),r})[0];Mo(Jc(n,Eo)),Xi(vo(i),2)}function Kc(){bo(),ms="title",So();let n=xo("board pick");Ze("h2","","Pick a letter",n);let t=Ze("div","letters shells","",n),e=hs.find(r=>_d(r)&&!Hr.has(r))||hs.find(_d),i=[],s;for(let r of hs){let a=Hr.has(r),o=_d(r),l=bn(`letter shell ${a?"got":""} ${r===e?"now":""}`,null,"",t,()=>{sn("tap"),Rd(r)},"letter "+r);l.innerHTML=Wu(r.charCodeAt(0)-97,!o)+Vu(r,o?"#3a2413":"#6d614d")+(a?'<img alt="">':""),l.disabled=!o,r===e&&(s=l),a&&i.push([r,Gi("img",l)])}i.forEach(([r,a],o)=>ve(fo[r]?0:.05+o*.05,()=>{a.src=Gr(r).url,o===i.length-1&&$c()})),Mo(Jc(n,Eo)),Xi(vo(s),2)}function Qc(){bo(),ms="title",So();let n=xo("board pick words");Ze("h2","","Pick a word",n);let t=Ze("div","letters shells","",n),e=uo.find(r=>!Vr.has(r))||uo[0],i=[],s;for(let r of uo){let a=Vr.has(r),o=bn(`letter shell ${a?"got":""} ${r===e?"now":""}`,null,"",t,()=>{sn("tap"),Cd(r)},"word "+r);o.innerHTML=Wu(qp(r))+'<img alt="">'+(a?sp(r):""),r===e&&(s=o),i.push([r,Gi("img",o)])}i.forEach(([r,a],o)=>ve(fo[r]?0:.03+o*.04,()=>{a.src=Gr(r).url,o===i.length-1&&$c()})),Mo(Jc(n,Eo)),Xi(vo(s),2.5)}var tm=["full","dots","start"],em=(n,t,e)=>n==="word"?Dc(t,e.cx,e.base,e.k):Lr(t,e.cx,e.base,e.k,Yu[t]);function nm(n,t,e){bo(),ms="play";let i=Zc(n),s=em(n,t,i);Bt={kind:n,ch:t,P:i,L:s,round:0,phase:"intro",si:0,head:0,drag:!1,miss:0,help:"full",dug:[]};let r=Bt;rm(r),r.pic=n==="word"?am(t,Math.min(3.4,i.W*.5)):Fc(s),n==="word"&&r.pic.position.set(s.cx,0,s.cz),r.pic.visible=!1,Sn.add(r.pic),qs.set(...sm(r)),Xc.set(i.seat[0],0,i.seat[1]),He.position.set(i.crab[0],0,i.crab[1]),Hn(...i.crab),He.scale.setScalar(n==="word"?se(.62,.5,ye):.7),Ad(0,!0),yo(0,!0);let a=xo(n==="word"?"play for-word":"play");return Mo(Jc(a,e)),r.dock=Ze("div","dock","",a),[r,a]}var im=n=>{let{base:t,t:e,H:i,u:s}=n.P;return n.kind==="word"?se(t-1.6,e+((s*1.2+innerHeight*.145+14)/innerHeight-.5)*i+1.85,ye):t-1.6},sm=n=>[se(n.P.cx-n.P.half+.4,-.6,ye),.05,n.P.base+50*n.P.k+.1];function rm(n){let{L:t,P:e}=n;n.step=t.strokes.map(i=>{let s=0;for(let r=1;r<i.length;r++)s+=Xs(i[r],i[r-1]);return Math.max(.012,s/(i.length-1))}),n.wide=.62*e.s,we.page(t.cx,t.cz,Math.max(7.4,e.half*2+.6)),we.rules(e.rules,e.cx,e.half)}function $M(){let n=Bt,t=Zc(n.kind),e=n.dug.length;if(JSON.stringify(t)===JSON.stringify(n.P))return;n.P=t,n.L=em(n.kind,n.ch,n.P);let i=we.U.uGuide.value;if(rm(n),n.dug=n.L.strokes.slice(0,e),we.guide(n.L.strokes,n.wide),we.U.uGuide.value=i,(n.dug.length||n.head)&&we.dig(n.phase==="write"?wd(n):n.dug,n.wide),n.kind==="letter"){let s=n.pic.visible;po(n.pic),n.pic=Fc(n.L),n.pic.visible=s,Sn.add(n.pic)}else n.pic.position.set(n.L.cx,0,n.L.cz),n.big&&(po(n.big),n.big=null);if(n.shell&&n.shell.position.set(n.L.cx,n.shell.position.y,im(n)),ps.set([]),Wi.set([]),_o(n.demo),n.demo=null,n.drag=!1,Hn(...n.P.crab),n.phase==="write"){let s=n.head;if(Ld(),n.head=s,s){we.dig(wd(n),n.wide),n.help!=="start"&&Pd(s);let r=n.L.strokes[n.si][s];fn.position.set(r[0],.06,r[1]),th(),Hn(...r,8)}}}function Rd(n){let[t,e]=nm("letter",n,Kc);t.word=Vs[n],t.name=`<b>${n}</b> &ndash; ${t.word}!`,t.bar=Ze("div","bar",tm.map(()=>`<i>${so.wave}</i>`).join(""),e),t.ear=bn("btn round","ear","",t.dock,()=>{["write","shell"].includes(t.phase)&&ni(n)},"Hear the sound"),ve(.5,()=>KM())}function am(n,t){let e=Ep(n),i=new fe,s=new fe;e.rotation.x=-Math.PI/2+.32,e.scale.setScalar(t),s.add(e);let r=new xn().setFromObject(s),a=r.getCenter(new L);return s.position.set(-a.x,.1-r.min.y,-a.z),i.add(s),i}function Cd(n){let[t,e]=nm("word",n,Qc);t.word=n,t.name=`<b>${n}</b>!`,t.seen=Vr.has(n),t.bar=bn("bar card",null,"",e,()=>{["write","shell"].includes(t.phase)&&Vi(n)},"Hear the word"),t.bar.innerHTML=`<img alt="" src="${Gr(n).url}">`,$c(),t.bar.style.visibility="hidden",t.ear=bn("btn round","ear","",t.dock,()=>{t.phase==="write"?ni(n[t.L.owner[t.si]]):t.phase==="shell"&&Vi(n)},"Hear the sound"),ve(.5,()=>{Ys(t,!0,.8),sn("small"),ve(.75,()=>{jc(t);let i=Vi(n);si(`${n}!`,i+1),ve(i+1.1,()=>Ys(t,!1,.45,()=>{t.bar.style.visibility="",Id()}))})})}var JM=n=>[n.L.cx,n.L.cz];function Ys(n,t,e,i){let s=n.pic;s.visible=!0,Dn(e,r=>{s.scale.set(t?r:se(1,.97,r),Math.max(.001,t?r:1-r),t?r:se(1,.97,r)),s.position.y=t?0:-.16*r},()=>{s.visible=t,i&&i()},t?"pop":"io")}function jc(n){let t=n.pic.children[0]&&n.pic.userData.act;if(t)return Dn(1.1,e=>t(e),null,"line");Dn(.7,e=>{n.pic.position.y=Math.abs(Math.sin(e*Math.PI*2))*.5*(1-e),n.pic.rotation.y=Math.sin(e*Math.PI*2)*.1},null,"line")}function KM(){let n=Bt;Ys(n,!0,.8),sn("small"),ve(.75,()=>{let t=ni(n.ch);ve(t+.25,()=>{jc(n);let e=Vi(Vs[n.ch]);si(`<b>${n.ch}</b> &ndash; ${Vs[n.ch]}!`,e+.7),ve(e+.55,()=>{we.guide(n.L.strokes,n.wide),Ys(n,!1,.9),Dn(.9,i=>{we.U.uGuide.value=i},()=>Id())})})})}function Id(){let n=Bt;n.phase="write",n.si=0,n.miss=0;let t=n.kind==="word",e=t?n.seen?2:1:n.round;n.help=tm[e],n.dug=[],si(["Follow the crab!","Follow the arrows!","Now you write it!"][e],3.5),Ld()}function Pd(n=0){let t=Bt,e=[],i=s=>e.find(r=>Xs(r,s)<.27*t.P.s);t.L.strokes.forEach((s,r)=>{if(r!==t.si)return;let a=Math.max(1,Math.round(.36*t.P.s/t.step[r]));s.forEach((o,l)=>{if((l%a===0||l===s.length-1)&&l>=n){let c=i(o);c?c!==e.at(-1)&&e.push([c[0],c[1],r*1e3+l]):e.push([o[0],o[1],r*1e3+l])}})}),ps.set(e,t.P.s)}function QM(){let n=Bt,t=n.L.strokes[n.si],e=n.step[n.si],i=t.length-1,s=n.P.s,r=(c,h)=>Math.atan2(t[h][1]-t[c][1],t[h][0]-t[c][0]),a=c=>{let h=r(c-2,c)-r(c,c+2);return Math.cos(h)},o=[0],l=[];if(i<6)return Wi.set([]);for(let c=3;c<i-2;c++)a(c)<.62&&a(c)<=a(c-1<2?2:c-1)&&a(c)<=a(Math.min(i-2,c+1))&&c-o.at(-1)>4&&o.push(c);o.forEach((c,h)=>{let d=o[h+1]??i,u=(d-c)*e,f=u<1.2*s?[u*.55]:Array.from({length:Math.max(1,Math.round((u/s-.5)/1.75))},(p,_)=>(.72+_*1.75)*s).filter(p=>p<u-.3*s);for(let p of f){let _=Math.min(i-1,Math.max(1,Math.round(c+p/e)));l.push({x:t[_][0],z:t[_][1],a:r(_-1,_+1),k:_,leg:h,from:c,len:u})}}),n.legs=o,Wi.set(l,Math.min(1,s))}function jM(){let n=Bt,t=n.legs?.5*n.P.s/n.step[n.si]:0,e=n.legs?n.legs.filter(i=>i<=n.head+t).length-1:0;Wi.show(i=>n.phase==="write"&&i.k>n.head+1&&i.leg===e&&(n.help!=="start"||i===Wi.list[0]&&n.head===0))}function Ld(){let n=Bt,t=n.L.strokes[n.si];n.head=0,n.drag=!1,n.tries=0,n.off=!1,n.help==="dots"&&Pd(),QM();let[e,i]=t[0];Hn(e,i,7),fn.visible=!0,fn.position.set(e,.06,i),fn.scale.setScalar(.62*Math.max(.7,n.P.s)),th(),Xi(()=>fs(fn.position.x,0,fn.position.z),n.round?3:4.2),_o(n.demo),n.demo=null,n.help==="full"&&t.length>4&&(n.demo=[ve(.75,()=>om())])}function om(){let n=Bt;if(n.phase!=="write"||n.drag)return;let t=n.L.strokes[n.si],e=n.head,i=t.length-1-e,s=Mn(i*n.step[n.si]/(3.2*n.P.s),.7,2.6);kn=0,n.demo=[Dn(s,r=>{let a=t[Math.round(e+i*r)];He.position.x=a[0],He.position.z=a[1],Hn(a[0],a[1],9),He.userData.st.walk=1},()=>{n.demo=[ve(.35,()=>{Hn(...t[n.head],8),n.demo=null})]},"line")]}function th(){let n=Bt,t=n.L.strokes[n.si][n.head];qs.set(t[0]-.26,.12,t[1]+.34)}var wd=n=>[...n.dug,...n.head>0||n.touched?[n.L.strokes[n.si].slice(0,n.head+1)]:[]];function lm(){let n=Bt;kn=0,!(n.phase!=="write"||n.drag)&&(n.help==="start"?(n.help="dots",Pd(n.head),si("Look! Follow the arrows.",3)):n.help==="dots"&&n.tries>3&&(n.help="full",we.guide(n.L.strokes,n.wide),Dn(.6,t=>{we.U.uGuide.value=t}),si("Follow the crab!",3)),_o(n.demo),om(),n.tries=0)}var cm=()=>{let n=fs(Bt.L.cx,0,Bt.L.cz),t=fs(Bt.L.cx+1,0,Bt.L.cz),e=Bt.P.s;return Math.max(.52*e,Math.min(.95*e,30/Math.max(1,t[0]-n[0])))},Wr=null,ds=null;function hm(n){Gp.set(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),Ws.setFromCamera(Gp,ke);let t=-Ws.ray.origin.y/Ws.ray.direction.y;return[Ws.ray.origin.x+Ws.ray.direction.x*t,Ws.ray.origin.z+Ws.ray.direction.z*t]}var Xs=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]);function tb(n){let t=Bt;if(!t||t.phase!=="write")return;let e=t.L.strokes[t.si][t.head];kn=0,Xs(n,e)<cm()*1.35?um(n):(He.userData.hop(),fn.userData.wow=.6,dm())}function um(n){let t=Bt;_o(t.demo),t.demo=null,t.drag=!0,t.off=!1,t.touched=!0,fn.visible=!1,ds=n,t.help==="start"&&Hn(...t.P.crab,6),fm(n)}function dm(){let n=Bt;n.tries++,n.miss++,n.tries>=3&&!n.drag&&ve(.3,()=>{n===Bt&&lm()})}function fm(n){let t=Bt;if(!t||t.phase!=="write")return;let e=t.L.strokes[t.si],i=t.step[t.si],s=cm();if(!t.drag){Wr!==null&&!t.off&&t.head===0&&Xs(n,e[0])<.5*t.P.s&&um(n);return}qs.set(n[0],.03,n[1]);let r=Math.max(2,Math.round(.85*t.P.s/i)),a=-1,o=s;for(let l=t.head;l<=Math.min(e.length-1,t.head+r);l++){let c=Xs(n,e[l])+(l-t.head)*i*.12;c<o&&(o=c,a=l)}if(a<0){Xs(n,e[t.head])>s*1.25&&(t.drag=!1,t.off=!0,He.userData.tap(1.4),Hn(...e[t.head],8),fn.visible=!0,fn.position.set(e[t.head][0],.06,e[t.head][1]),th(),dm(),kn=0);return}if(a>t.head&&(t.head=a,t.fresh=!0,rn>(t.hiss||0)&&(sn("sand"),t.hiss=rn+.13),ps.hide(l=>l<t.si*1e3+t.head+3)),t.help!=="start"){let l=e[Math.min(e.length-1,t.head+Math.round(1.05*t.P.s/i))];Hn(l[0],l[1],9)}t.head>=e.length-1-Math.round(.16*t.P.s/i)&&nb()}function eb(n){if(!ds||!Bt){ds=n;return}let t=Math.min(60,Math.ceil(Xs(n,ds)/(.12*Bt.P.s))),e=ds;for(let i=1;i<=t;i++)fm([se(e[0],n[0],i/t),se(e[1],n[1],i/t)]);ds=n}function pm(){Wr=null,ds=null;let n=Bt;if(!(!n||n.phase!=="write")&&(n.off=!1,n.drag)){n.drag=!1;let t=n.L.strokes[n.si][n.head];fn.visible=!0,fn.position.set(t[0],.06,t[1]),Hn(...t,8),th(),kn=0}}function nb(){let n=Bt,t=n.L.strokes[n.si];if(n.head=t.length-1,n.dug.push(t),ps.hide(e=>e<(n.si+1)*1e3),we.dig(n.dug,n.wide),n.drag=!1,n.touched=!1,n.fresh=!1,Xr.stars(t.at(-1)[0],.3,t.at(-1)[1],7),n.si+1<n.L.strokes.length){n.si++;let e=n.L.owner;e&&e[n.si]!==e[n.si-1]?ni(n.ch[e[n.si-1]]):sn("small"),Ld()}else ib()}function ib(){let n=Bt,[t,e]=JM(n);if(n.phase="rise",fn.visible=!1,Xi(null),si(null),ps.set([]),_o(n.demo),Hn(...n.P.crab,7),qs.set(...sm(n)),n.kind==="word")return sb();ve(.3,()=>{let i=ni(n.ch);ve(i+.15,()=>{Ys(n,!0,.8),Xr.stars(t,.8,e,34);let s=Vi(Vs[n.ch]);si(`<b>${n.ch}</b> &ndash; ${Vs[n.ch]}!`,s+1.2),qr=!1,Be.userData.look("happy"),Be.userData.pose("sitcheer"),He.userData.hop(),ve(s+.1,()=>{sn("yes"),jc(n),n.bar.children[n.round].classList.add("on")}),ve(s+1.4,()=>mm())})})}function sb(){let n=Bt,t=(s,r)=>{s.scale.y=Math.max(.001,r),s.position.y=-.1},e=s=>Dn(.42,r=>{s.position.y=Math.sin(r*Math.PI)*.7-.1},null,"line"),i=()=>n.big?n.big.children:[];n.big=new fe,Sn.add(n.big);for(let s of n.L.letters){let r=ap(s,"aeiou".includes(s.ch)?14702140:15909194);t(r,0),n.big.add(r)}ve(Math.max(.5,ni(n.ch.at(-1)))+.35,()=>{let s=md(n.ch),r=new Set;for(let a of s.steps)ve(a.at,()=>{let o=i()[a.i];o&&(r.has(a.i)?e(o):(r.add(a.i),Dn(.4,l=>t(o,l),null,"pop")),He.userData.hop())});ve(s.total+.1,()=>{i().forEach(e);let a=Vi(n.ch);si(n.name,a+3),ve(a+.45,()=>{let o=[...i()];Dn(.3,l=>o.forEach(c=>t(c,1-l)),()=>{n.big&&(n.big.visible=!1)}),Ys(n,!0,.8),Xr.stars(n.L.cx,.8,n.L.cz,34),sn("yes"),qr=!1,Be.userData.look("happy"),Be.userData.pose("sitcheer"),ve(.9,()=>jc(n)),ve(2.3,()=>mm())})})})}function mm(){let n=Bt,t=we.U.uShore,e=we.shore,i=n.kind==="word",s=n.P.base+50*n.P.k+1.5,r=i||n.round===2;sn("wave"),qr=!0,Be.userData.look("smile"),Be.userData.pose("sit"),r&&(n.shell=hp(ZM(n.ch),i?"abcde"[qp(n.ch)]:n.ch),$c(),n.shell.visible=!1,n.shell.position.set(n.L.cx,-.9,im(n)),Sn.add(n.shell)),Dn(1.5,a=>{t.value=se(e,s,a),Math.random()<.35&&Xr.drops(n.L.cx+(Math.random()-.5)*9,t.value,4,.8)},()=>{we.clear(),n.dug=[],n.head=0,n.pic.visible=!1,we.U.uWet.value=s+.6,r&&(n.shell.visible=!0),Dn(2.1,a=>{t.value=se(s,e,a),r&&(n.shell.position.y=se(-.9,0,Mn(a*1.8)))},()=>{if(r)return ab();n.round++,rb()}),ve(2.6,()=>Dn(3.5,a=>{we.U.uWet.value=se(s+.6,e-2,a)}))}),ve(1.05,()=>{n.pic.visible&&Ys(n,!1,.5),He.userData.hop()})}function rb(){let n=Bt,t=ni(n.ch);n.dug=[],n.head=0,n.si=0,n.touched=!1,ve(Math.min(.5,t),()=>Id())}function ab(){let n=Bt;n.phase="shell";let t=n.kind==="word";t?(Vr.add(n.ch),kp("words",[...Vr])):(Hr.add(n.ch),kp("shells",[...Hr])),sn("win"),Xr.stars(n.shell.position.x,1.2,n.shell.position.z,50),qr=!1,Be.userData.look("happy"),Be.userData.pose("sitcheer"),si("A shell for you!",4),Dn(.8,e=>{n.shell.position.y=Math.abs(Math.sin(e*Math.PI*2))*.7*(1-e)},null,"line"),ve(1.7,()=>{let e=t?0:ni(n.ch)+.2;ve(e,()=>Vi(n.word))}),ve(1.2,()=>{n.dock.innerHTML="",n.dock.classList.add("end"),bn("btn round","again","",n.dock,()=>{sn("tap"),(t?Cd:Rd)(n.ch)},"Again"),n.dock.append(n.ear);let e=bn("btn go","next","",n.dock,()=>{sn("tap"),(t?Qc:Kc)()},"Next");Xi(vo(e),3)})}var Ws=new Ia,Gp=new rt;mo.addEventListener("pointerdown",n=>{if(Wr!==null)return;ro(),Wr=n.pointerId;try{mo.setPointerCapture(n.pointerId)}catch{}let t=hm(n);ds=t,tb(t)});mo.addEventListener("pointermove",n=>{if(n.pointerId===Wr)for(let t of n.getCoalescedEvents&&n.getCoalescedEvents().length?n.getCoalescedEvents():[n])eb(hm(t))});for(let n of["pointerup","pointercancel","lostpointercapture"])mo.addEventListener(n,t=>{t.pointerId===Wr&&pm()});addEventListener("blur",()=>pm());addEventListener("contextmenu",n=>n.preventDefault());addEventListener("keydown",()=>{kn=0});addEventListener("resize",$p);var Wp=0,Md=0,bd=0;function Yc(n){rn+=n,kn+=n,kM();let t=Bt;t&&!t.legs&&Wi.show(()=>!1),t&&t.legs&&jM(),Wi.tick(rn,n),t&&t.phase==="write"&&(t.drag&&(kn=0),t.fresh&&(t.fresh=!1,we.dig(wd(t),t.wide)),!t.drag&&!t.demo&&kn>(t.help==="start"?8:9)&&lm()),XM(n),Ad(n),we.tick(rn),ps.tick(n),Xr.tick(n),fn.userData.tick(rn),t&&t.shell&&t.phase==="shell"&&(t.shell.rotation.y=.06*Math.sin(rn*1.2)),yo(n),YM()}function gm(n){requestAnimationFrame(gm);let t=(n-Wp)/1e3||0;Wp=n,Yc(Math.min(t,.05)),ii.render(Sn,ke),t<.5&&++bd>60&&(Md+=t>.03?1:0,bd>150&&(Md>45&&(ho>.8?(ho=Math.max(.75,ho-.35),ii.setPixelRatio(ho),ii.setSize(innerWidth,innerHeight,!1)):we.sun.castShadow&&(we.sun.castShadow=!1)),bd=60,Md=0))}document.fonts.load("700 40px Readable").catch(()=>{}).then(()=>{$p(),Eo(),Yc(.016),ii.render(Sn,ke),requestAnimationFrame(gm);let n=Gi("#load");n.style.opacity=0,setTimeout(()=>n.remove(),600)});Td&&(window.__ft={step:n=>{for(let t=0;t<n;t+=.03)Yc(.03);ii.render(Sn,ke)},snap:()=>{yo(0,!0),Yc(.01),ii.render(Sn,ke)},info:()=>ii.info.render,get game(){return Bt},get view(){return ms},A:xd,title:Eo,pick:Kc,pickWord:Qc,practice:jp,start:Rd,startWord:Cd,shells:Hr,wordShells:Vr,words:uo,paper:Zc,project:fs,dots:ps,arrows:Wi,bubble:Bn,scene:Sn,cam:ke,crab:He,kid:Be,picture:Gr,get jobs(){return Ti.length}});Qp=wp(()=>!!zn&&zn.classList.contains("title"));})();
