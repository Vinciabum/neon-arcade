/* Mountain Train Driver, (c) just1game.com. Includes three.js r169, (c) 2010-2024 three.js authors, MIT License: mountain-train-driver/three-LICENSE.txt */
(()=>{var pd="mountain-train-driver/",Dh="mountain-train-driver-save",Uh=s=>Uint8Array.from(atob(s),t=>t.charCodeAt(0)),Ta={},md=s=>{let t=globalThis.MTD_ASSETS?.[s];return t?(Ta[s]||(Ta[s]=URL.createObjectURL(new Blob([Uh(t[1])],{type:t[0]})),t[1]=null),Ta[s]):null},kh="mountain-train-driver-mute",Fh=s=>{try{return localStorage.getItem(s)}catch{return null}},Oh=(s,t)=>{try{return localStorage.setItem(s,t),!0}catch{return!1}},Mn=null,vs=null,ns=Fh(kh)==="1",Nh=!1,Ea=!1,Ra={},oi=new Map;function Ca(){if(!Ea&&!(Ea=!!navigator.userActivation?.hasBeenActive))return null;if(!Mn){let s=globalThis.AudioContext||globalThis.webkitAudioContext;if(!s)return null;Mn=new s,vs=Mn.createGain(),vs.gain.value=ns?0:1,vs.connect(Mn.destination)}if(Mn.state!=="running"&&!document.hidden&&Mn.resume().catch(()=>{}),globalThis.MTD_SOUNDS)for(let s in MTD_SOUNDS){let t=MTD_SOUNDS[s];t&&(MTD_SOUNDS[s]=null,Mn.decodeAudioData(Uh(t).buffer,e=>{Ra[s]=e;let n=oi.get(s);n&&!n.src&&Bh(s,n)},()=>{}))}return Mn}function Bh(s,t){let e=Mn.createBufferSource(),n=Mn.createGain();e.buffer=Ra[s],e.loop=t.loop,e.playbackRate.value=t.rate||1,n.gain.value=t.volume,e.connect(n),n.connect(vs),e.start(),t.src=e,t.loop||(e.onended=()=>{oi.get(s)===t&&oi.delete(s)})}var zh={play(s,{volume:t=1,loop:e=!1}={}){if(!Ca()&&!e)return;e&&zh.stop(s);let n={volume:t,loop:e,src:null};(e||!oi.get(s)?.loop)&&oi.set(s,n),Ra[s]?Bh(s,n):e||oi.delete(s)},rate(s,t){let e=oi.get(s);e&&(e.rate=t,e.src&&(e.src.playbackRate.value=t))},stop(s){let t=oi.get(s);if(t){oi.delete(s);try{t.src?.stop()}catch{}}}};globalThis.pogl={asset:md,audio:zh,load:async()=>{try{return JSON.parse(Fh(Dh)||"null")}catch{return null}},save:async s=>{Oh(Dh,JSON.stringify(s))}};var Aa=document.getElementById("mute"),Hh=()=>{Aa.textContent=ns?"Sound off":"Sound on",Aa.setAttribute("aria-pressed",String(!ns))};Aa.onclick=()=>{ns=!ns,Oh(kh,ns?"1":"0"),vs&&(vs.gain.value=ns?0:1),Hh()};Hh();document.addEventListener("visibilitychange",()=>{Mn&&(document.hidden?Mn.suspend():Mn.resume()).catch(()=>{})});for(let s of["pointerup","keydown"])addEventListener(s,t=>{t.isTrusted&&(Ea=!0),Ca()},!0);function Vh(){if(Nh)return;Nh=!0;let s=document.createElement("script");s.src=pd+"sounds.js",s.onload=()=>{Mn&&Ca()},document.head.append(s)}var Gh=new URLSearchParams(location.search);if(Gh.has("show")){document.documentElement.classList.add("show"),pogl.load=async()=>null,pogl.save=async()=>{};for(let t of["pointerdown","pointerup","pointermove","click","keydown","keyup"])addEventListener(t,e=>{e.isTrusted&&(e.stopImmediatePropagation(),e.preventDefault())},!0);let s=0;globalThis.__show=t=>{t.bot=e=>{!s&&e.state==="title"&&(s=1,e.reel(Gh.get("show")||"gorge"),e.state="show")}}}var Mc="169";var gd=0,Wh=1,xd=2;var rf=1,bc=2,di=3,kn=0,cn=1,tn=2,zi=0,ks=1,Vi=2,Xh=3,qh=4,vd=5,hs=100,_d=101,yd=102,Md=103,bd=104,wd=200,Sd=201,Td=202,Ed=203,cl=204,hl=205,Ad=206,Rd=207,Cd=208,Pd=209,Id=210,Ld=211,Dd=212,Nd=213,Ud=214,ul=0,fl=1,dl=2,zs=3,pl=4,ml=5,gl=6,xl=7,of=0,kd=1,Fd=2,Hi=0,Od=1,Bd=2,zd=3,Vr=4,Hd=5,Vd=6,Gd=7,Yh="attached",Wd="detached",af=300,Hs=301,Vs=302,vl=303,_l=304,ha=306,xi=1e3,mi=1001,Pr=1002,ln=1003,wc=1004;var Ns=1005;var an=1006,Er=1007;var Un=1008;var vi=1009,lf=1010,cf=1011,Ir=1012,Sc=1013,ds=1014,Xn=1015,Gr=1016,Tc=1017,Ec=1018,Gs=1020,hf=35902,uf=1021,ff=1022,bn=1023,df=1024,pf=1025,Fs=1026,Ws=1027,Ac=1028,Rc=1029,mf=1030,Cc=1031;var Pc=1033,Io=33776,Lo=33777,Do=33778,No=33779,yl=35840,Ml=35841,bl=35842,wl=35843,Sl=36196,Tl=37492,El=37496,Al=37808,Rl=37809,Cl=37810,Pl=37811,Il=37812,Ll=37813,Dl=37814,Nl=37815,Ul=37816,kl=37817,Fl=37818,Ol=37819,Bl=37820,zl=37821,Uo=36492,Hl=36494,Vl=36495,gf=36283,Gl=36284,Wl=36285,Xl=36286;var Xs=2300,qs=2301,Pa=2302,Kh=2400,$h=2401,Zh=2402,Xd=2500;var xf=0,ua=1,Wr=2,qd=3200,Yd=3201;var vf=0,Kd=1,jn="",rn="srgb",Je="srgb-linear",Ic="display-p3",fa="display-p3-linear",Fo="linear",Ie="srgb",Oo="rec709",Bo="p3";var _s=7680;var Jh=519,$d=512,Zd=513,Jd=514,_f=515,jd=516,Qd=517,tp=518,ep=519,ql=35044,ti=35048;var jh="300 es",gi=2e3,zo=2001,Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qh=1234567,Ar=Math.PI/180,Ys=180/Math.PI;function qn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[s&255]+nn[s>>8&255]+nn[s>>16&255]+nn[s>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function on(s,t,e){return Math.max(t,Math.min(e,s))}function Lc(s,t){return(s%t+t)%t}function np(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function ip(s,t,e){return s!==t?(e-s)/(t-s):0}function Rr(s,t,e){return(1-e)*s+e*t}function sp(s,t,e,n){return Rr(s,t,1-Math.exp(-e*n))}function rp(s,t=1){return t-Math.abs(Lc(s,t*2)-t)}function op(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function ap(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function lp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function cp(s,t){return s+Math.random()*(t-s)}function hp(s){return s*(.5-Math.random())}function up(s){s!==void 0&&(Qh=s);let t=Qh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fp(s){return s*Ar}function dp(s){return s*Ys}function pp(s){return(s&s-1)===0&&s!==0}function mp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function gp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function xp(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),f=o((t+n)/2),h=r((t-n)/2),d=o((t-n)/2),m=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*f,l*h,l*d,a*c);break;case"YZY":s.set(l*d,a*f,l*h,a*c);break;case"ZXZ":s.set(l*h,l*d,a*f,a*c);break;case"XZX":s.set(a*f,l*g,l*m,a*c);break;case"YXY":s.set(l*m,a*f,l*g,a*c);break;case"ZYZ":s.set(l*g,l*m,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Wn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Me(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var yf={DEG2RAD:Ar,RAD2DEG:Ys,generateUUID:qn,clamp:on,euclideanModulo:Lc,mapLinear:np,inverseLerp:ip,lerp:Rr,damp:sp,pingpong:rp,smoothstep:op,smootherstep:ap,randInt:lp,randFloat:cp,randFloatSpread:hp,seededRandom:up,degToRad:fp,radToDeg:dp,isPowerOfTwo:pp,ceilPowerOfTwo:mp,floorPowerOfTwo:gp,setQuaternionFromProperEuler:xp,normalize:Me,denormalize:Wn},de=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(on(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},le=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=i,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],h=n[7],d=n[2],m=n[5],g=n[8],x=i[0],u=i[3],p=i[6],_=i[1],v=i[4],y=i[7],E=i[2],w=i[5],A=i[8];return r[0]=o*x+a*_+l*E,r[3]=o*u+a*v+l*w,r[6]=o*p+a*y+l*A,r[1]=c*x+f*_+h*E,r[4]=c*u+f*v+h*w,r[7]=c*p+f*y+h*A,r[2]=d*x+m*_+g*E,r[5]=d*u+m*v+g*w,r[8]=d*p+m*y+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],h=f*o-a*c,d=a*l-f*r,m=c*r-o*l,g=e*h+n*d+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(i*c-f*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(f*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ia.makeScale(t,e)),this}rotate(t){return this.premultiply(Ia.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ia.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ia=new le;function Mf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Lr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function vp(){let s=Lr("canvas");return s.style.display="block",s}var tu={};function ko(s){s in tu||(tu[s]=!0,console.warn(s))}function _p(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function yp(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Mp(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var eu=new le().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),nu=new le().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),gr={[Je]:{transfer:Fo,primaries:Oo,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[rn]:{transfer:Ie,primaries:Oo,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[fa]:{transfer:Fo,primaries:Bo,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(nu),fromReference:s=>s.applyMatrix3(eu)},[Ic]:{transfer:Ie,primaries:Bo,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(nu),fromReference:s=>s.applyMatrix3(eu).convertLinearToSRGB()}},bp=new Set([Je,fa]),xe={enabled:!0,_workingColorSpace:Je,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!bp.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=gr[t].toReference,i=gr[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return gr[s].primaries},getTransfer:function(s){return s===jn?Fo:gr[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(gr[t].luminanceCoefficients)}};function Os(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function La(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ys,Yl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ys===void 0&&(ys=Lr("canvas")),ys.width=t.width,ys.height=t.height;let n=ys.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ys}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Os(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Os(e[n]/255)*255):e[n]=Os(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wp=0,Ho=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=qn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Da(i[o].image)):r.push(Da(i[o]))}else r=Da(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Da(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Yl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sp=0,$e=class s extends Gi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=mi,i=mi,r=an,o=Un,a=bn,l=vi,c=s.DEFAULT_ANISOTROPY,f=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=qn(),this.name="",this.source=new Ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==af)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xi:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case Pr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xi:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case Pr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=af;$e.DEFAULT_ANISOTROPY=1;var ve=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],f=l[4],h=l[8],d=l[1],m=l[5],g=l[9],x=l[2],u=l[6],p=l[10];if(Math.abs(f-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-u)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+u)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(m+1)/2,E=(p+1)/2,w=(f+d)/4,A=(h+x)/4,P=(g+u)/4;return v>y&&v>E?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=w/n,r=A/n):y>E?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=w/i,r=P/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=A/r,i=P/r),this.set(n,i,r,e),this}let _=Math.sqrt((u-g)*(u-g)+(h-x)*(h-x)+(d-f)*(d-f));return Math.abs(_)<.001&&(_=1),this.x=(u-g)/_,this.y=(h-x)/_,this.z=(d-f)/_,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kl=class extends Gi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new $e(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ho(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends Kl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ks=class extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $l=class extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ze=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],f=n[i+2],h=n[i+3],d=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=m,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==d||c!==m||f!==g){let u=1-a,p=l*d+c*m+f*g+h*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let E=Math.sqrt(v),w=Math.atan2(E,p*_);u=Math.sin(u*w)/E,a=Math.sin(a*w)/E}let y=a*_;if(l=l*u+d*y,c=c*u+m*y,f=f*u+g*y,h=h*u+x*y,u===1-a){let E=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=E,c*=E,f*=E,h*=E}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],f=n[i+3],h=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+f*h+l*m-c*d,t[e+1]=l*g+f*d+c*h-a*m,t[e+2]=c*g+f*m+a*d-l*h,t[e+3]=f*g-a*h-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(i/2),h=a(r/2),d=l(n/2),m=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*f*h+c*m*g,this._y=c*m*h-d*f*g,this._z=c*f*g+d*m*h,this._w=c*f*h-d*m*g;break;case"YXZ":this._x=d*f*h+c*m*g,this._y=c*m*h-d*f*g,this._z=c*f*g-d*m*h,this._w=c*f*h+d*m*g;break;case"ZXY":this._x=d*f*h-c*m*g,this._y=c*m*h+d*f*g,this._z=c*f*g+d*m*h,this._w=c*f*h-d*m*g;break;case"ZYX":this._x=d*f*h-c*m*g,this._y=c*m*h+d*f*g,this._z=c*f*g-d*m*h,this._w=c*f*h+d*m*g;break;case"YZX":this._x=d*f*h+c*m*g,this._y=c*m*h+d*f*g,this._z=c*f*g-d*m*h,this._w=c*f*h-d*m*g;break;case"XZY":this._x=d*f*h-c*m*g,this._y=c*m*h-d*f*g,this._z=c*f*g+d*m*h,this._w=c*f*h+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],h=e[10],d=n+a+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(f-l)*m,this._y=(r-c)*m,this._z=(o-i)*m}else if(n>a&&n>h){let m=2*Math.sqrt(1+n-a-h);this._w=(f-l)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+c)/m}else if(a>h){let m=2*Math.sqrt(1+a-n-h);this._w=(r-c)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(l+f)/m}else{let m=2*Math.sqrt(1+h-n-a);this._w=(o-i)/m,this._x=(r+c)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(on(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+i*c-r*l,this._y=i*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-i*a,this._w=o*f-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*i+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,a),h=Math.sin((1-e)*f)/c,d=Math.sin(e*f)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),f=2*(a*e-r*i),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*f,this.y=n+l*f+a*c-r*h,this.z=i+l*h+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Na.copy(this).projectOnVector(t),this.sub(Na)}reflect(t){return this.sub(Na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(on(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Na=new W,iu=new Ze,Fn=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(t.matrixWorld),this.union(io)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xr),so.subVectors(this.max,xr),Ms.subVectors(t.a,xr),bs.subVectors(t.b,xr),ws.subVectors(t.c,xr),Di.subVectors(bs,Ms),Ni.subVectors(ws,bs),is.subVectors(Ms,ws);let e=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-is.z,is.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,is.z,0,-is.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-is.y,is.x,0];return!Ua(e,Ms,bs,ws,so)||(e=[1,0,0,0,1,0,0,0,1],!Ua(e,Ms,bs,ws,so))?!1:(ro.crossVectors(Di,Ni),e=[ro.x,ro.y,ro.z],Ua(e,Ms,bs,ws,so))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ai=[new W,new W,new W,new W,new W,new W,new W,new W],Hn=new W,io=new Fn,Ms=new W,bs=new W,ws=new W,Di=new W,Ni=new W,is=new W,xr=new W,so=new W,ro=new W,ss=new W;function Ua(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ss.fromArray(s,r);let a=i.x*Math.abs(ss.x)+i.y*Math.abs(ss.y)+i.z*Math.abs(ss.z),l=t.dot(ss),c=e.dot(ss),f=n.dot(ss);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var Tp=new Fn,vr=new W,ka=new W,An=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Tp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);let e=vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(vr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ka.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(ka)),this.expandByPoint(vr.copy(t.center).sub(ka))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new W,Fa=new W,oo=new W,Ui=new W,Oa=new W,ao=new W,Ba=new W,$s=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Fa.copy(t).add(e).multiplyScalar(.5),oo.copy(e).sub(t).normalize(),Ui.copy(this.origin).sub(Fa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(oo),a=Ui.dot(this.direction),l=-Ui.dot(oo),c=Ui.lengthSq(),f=Math.abs(1-o*o),h,d,m,g;if(f>0)if(h=o*l-a,d=o*a-l,g=r*f,h>=0)if(d>=-g)if(d<=g){let x=1/f;h*=x,d*=x,m=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Fa).addScaledVector(oo,d),m}intersectSphere(t,e){li.subVectors(t.center,this.origin);let n=li.dot(this.direction),i=li.dot(li)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),f>=0?(r=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,i,r){Oa.subVectors(e,t),ao.subVectors(n,t),Ba.crossVectors(Oa,ao);let o=this.direction.dot(Ba),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ui.subVectors(this.origin,t);let l=a*this.direction.dot(ao.crossVectors(Ui,ao));if(l<0)return null;let c=a*this.direction.dot(Oa.cross(Ui));if(c<0||l+c>o)return null;let f=-a*Ui.dot(Ba);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class s{constructor(t,e,n,i,r,o,a,l,c,f,h,d,m,g,x,u){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,f,h,d,m,g,x,u)}set(t,e,n,i,r,o,a,l,c,f,h,d,m,g,x,u){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=f,p[10]=h,p[14]=d,p[3]=m,p[7]=g,p[11]=x,p[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),o=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*f,m=o*h,g=a*f,x=a*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=m+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*f,m=l*h,g=c*f,x=c*h;e[0]=d+x*a,e[4]=g*a-m,e[8]=o*c,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=m*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*f,m=l*h,g=c*f,x=c*h;e[0]=d-x*a,e[4]=-o*h,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*f,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*f,m=o*h,g=a*f,x=a*h;e[0]=l*f,e[4]=g*c-m,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=m*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,m=o*c,g=a*l,x=a*c;e[0]=l*f,e[4]=x-d*h,e[8]=g*h+m,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=m*h+g,e[10]=d-x*h}else if(t.order==="XZY"){let d=o*l,m=o*c,g=a*l,x=a*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=d*h+x,e[5]=o*f,e[9]=m*h-g,e[2]=g*h-m,e[6]=a*f,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ep,t,Ap)}lookAt(t,e,n){let i=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),ki.crossVectors(n,Tn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),ki.crossVectors(n,Tn)),ki.normalize(),lo.crossVectors(Tn,ki),i[0]=ki.x,i[4]=lo.x,i[8]=Tn.x,i[1]=ki.y,i[5]=lo.y,i[9]=Tn.y,i[2]=ki.z,i[6]=lo.z,i[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],h=n[5],d=n[9],m=n[13],g=n[2],x=n[6],u=n[10],p=n[14],_=n[3],v=n[7],y=n[11],E=n[15],w=i[0],A=i[4],P=i[8],q=i[12],S=i[1],C=i[5],G=i[9],k=i[13],H=i[2],st=i[6],K=i[10],ft=i[14],it=i[3],Rt=i[7],yt=i[11],St=i[15];return r[0]=o*w+a*S+l*H+c*it,r[4]=o*A+a*C+l*st+c*Rt,r[8]=o*P+a*G+l*K+c*yt,r[12]=o*q+a*k+l*ft+c*St,r[1]=f*w+h*S+d*H+m*it,r[5]=f*A+h*C+d*st+m*Rt,r[9]=f*P+h*G+d*K+m*yt,r[13]=f*q+h*k+d*ft+m*St,r[2]=g*w+x*S+u*H+p*it,r[6]=g*A+x*C+u*st+p*Rt,r[10]=g*P+x*G+u*K+p*yt,r[14]=g*q+x*k+u*ft+p*St,r[3]=_*w+v*S+y*H+E*it,r[7]=_*A+v*C+y*st+E*Rt,r[11]=_*P+v*G+y*K+E*yt,r[15]=_*q+v*k+y*ft+E*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],h=t[6],d=t[10],m=t[14],g=t[3],x=t[7],u=t[11],p=t[15];return g*(+r*l*h-i*c*h-r*a*d+n*c*d+i*a*m-n*l*m)+x*(+e*l*m-e*c*d+r*o*d-i*o*m+i*c*f-r*l*f)+u*(+e*c*h-e*a*m-r*o*h+n*o*m+r*a*f-n*c*f)+p*(-i*a*f-e*l*h+e*a*d+i*o*h-n*o*d+n*l*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],h=t[9],d=t[10],m=t[11],g=t[12],x=t[13],u=t[14],p=t[15],_=h*u*c-x*d*c+x*l*m-a*u*m-h*l*p+a*d*p,v=g*d*c-f*u*c-g*l*m+o*u*m+f*l*p-o*d*p,y=f*x*c-g*h*c+g*a*m-o*x*m-f*a*p+o*h*p,E=g*h*l-f*x*l-g*a*d+o*x*d+f*a*u-o*h*u,w=e*_+n*v+i*y+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return t[0]=_*A,t[1]=(x*d*r-h*u*r-x*i*m+n*u*m+h*i*p-n*d*p)*A,t[2]=(a*u*r-x*l*r+x*i*c-n*u*c-a*i*p+n*l*p)*A,t[3]=(h*l*r-a*d*r-h*i*c+n*d*c+a*i*m-n*l*m)*A,t[4]=v*A,t[5]=(f*u*r-g*d*r+g*i*m-e*u*m-f*i*p+e*d*p)*A,t[6]=(g*l*r-o*u*r-g*i*c+e*u*c+o*i*p-e*l*p)*A,t[7]=(o*d*r-f*l*r+f*i*c-e*d*c-o*i*m+e*l*m)*A,t[8]=y*A,t[9]=(g*h*r-f*x*r-g*n*m+e*x*m+f*n*p-e*h*p)*A,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*A,t[11]=(f*a*r-o*h*r-f*n*c+e*h*c+o*n*m-e*a*m)*A,t[12]=E*A,t[13]=(f*x*i-g*h*i+g*n*d-e*x*d-f*n*u+e*h*u)*A,t[14]=(g*a*i-o*x*i-g*n*l+e*x*l+o*n*u-e*a*u)*A,t[15]=(o*h*i-f*a*i+f*n*l-e*h*l-o*n*d+e*a*d)*A,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,f*a+n,f*l-i*o,0,c*l-i*a,f*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,h=a+a,d=r*c,m=r*f,g=r*h,x=o*f,u=o*h,p=a*h,_=l*c,v=l*f,y=l*h,E=n.x,w=n.y,A=n.z;return i[0]=(1-(x+p))*E,i[1]=(m+y)*E,i[2]=(g-v)*E,i[3]=0,i[4]=(m-y)*w,i[5]=(1-(d+p))*w,i[6]=(u+_)*w,i[7]=0,i[8]=(g+v)*A,i[9]=(u-_)*A,i[10]=(1-(d+x))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Ss.set(i[0],i[1],i[2]).length(),o=Ss.set(i[4],i[5],i[6]).length(),a=Ss.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Vn.copy(this);let c=1/r,f=1/o,h=1/a;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=f,Vn.elements[5]*=f,Vn.elements[6]*=f,Vn.elements[8]*=h,Vn.elements[9]*=h,Vn.elements[10]*=h,e.setFromRotationMatrix(Vn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=gi){let l=this.elements,c=2*r/(e-t),f=2*r/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i),m,g;if(a===gi)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===zo)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=gi){let l=this.elements,c=1/(e-t),f=1/(n-i),h=1/(o-r),d=(e+t)*c,m=(n+i)*f,g,x;if(a===gi)g=(o+r)*h,x=-2*h;else if(a===zo)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ss=new W,Vn=new ne,Ep=new W(0,0,0),Ap=new W(1,1,1),ki=new W,lo=new W,Tn=new W,su=new ne,ru=new Ze,xn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],f=i[9],h=i[2],d=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin(on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-on(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(on(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-on(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(on(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(su,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ru.setFromEuler(this),this.setFromQuaternion(ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rp=0,ou=new W,Ts=new Ze,ci=new ne,co=new W,_r=new W,Cp=new W,Pp=new Ze,au=new W(1,0,0),lu=new W(0,1,0),cu=new W(0,0,1),hu={type:"added"},Ip={type:"removed"},Es={type:"childadded",child:null},za={type:"childremoved",child:null},De=class s extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new W,e=new xn,n=new Ze,i=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ne},normalMatrix:{value:new le}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(lu,t)}rotateZ(t){return this.rotateOnAxis(cu,t)}translateOnAxis(t,e){return ou.copy(t).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(lu,t)}translateZ(t){return this.translateOnAxis(cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?co.copy(t):co.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(_r,co,this.up):ci.lookAt(co,_r,this.up),this.quaternion.setFromRotationMatrix(ci),i&&(ci.extractRotation(i.matrixWorld),Ts.setFromRotationMatrix(ci),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hu),Es.child=t,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ip),za.child=t,this.dispatchEvent(za),za.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hu),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,Cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),h=o(t.shapes),d=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};De.DEFAULT_UP=new W(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new W,hi=new W,Ha=new W,ui=new W,As=new W,Rs=new W,uu=new W,Va=new W,Ga=new W,Wa=new W,Xa=new ve,qa=new ve,Ya=new ve,us=class s{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Gn.subVectors(t,e),i.cross(Gn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Gn.subVectors(i,e),hi.subVectors(n,e),Ha.subVectors(t,e);let o=Gn.dot(Gn),a=Gn.dot(hi),l=Gn.dot(Ha),c=hi.dot(hi),f=hi.dot(Ha),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,m=(c*l-a*f)*d,g=(o*f-a*l)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Xa.setScalar(0),qa.setScalar(0),Ya.setScalar(0),Xa.fromBufferAttribute(t,e),qa.fromBufferAttribute(t,n),Ya.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Xa,r.x),o.addScaledVector(qa,r.y),o.addScaledVector(Ya,r.z),o}static isFrontFacing(t,e,n,i){return Gn.subVectors(n,e),hi.subVectors(t,e),Gn.cross(hi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Gn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;As.subVectors(i,n),Rs.subVectors(r,n),Va.subVectors(t,n);let l=As.dot(Va),c=Rs.dot(Va);if(l<=0&&c<=0)return e.copy(n);Ga.subVectors(t,i);let f=As.dot(Ga),h=Rs.dot(Ga);if(f>=0&&h<=f)return e.copy(i);let d=l*h-f*c;if(d<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(n).addScaledVector(As,o);Wa.subVectors(t,r);let m=As.dot(Wa),g=Rs.dot(Wa);if(g>=0&&m<=g)return e.copy(r);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Rs,a);let u=f*g-m*h;if(u<=0&&h-f>=0&&m-g>=0)return uu.subVectors(r,i),a=(h-f)/(h-f+(m-g)),e.copy(i).addScaledVector(uu,a);let p=1/(u+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(As,o).addScaledVector(Rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},ho={h:0,s:0,l:0};function Ka(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=xe.workingColorSpace){if(t=Lc(t,1),e=on(e,0,1),n=on(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ka(o,r,t+1/3),this.g=Ka(o,r,t),this.b=Ka(o,r,t-1/3)}return xe.toWorkingColorSpace(this,i),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=bf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}copyLinearToSRGB(t){return this.r=La(t.r),this.g=La(t.g),this.b=La(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return xe.fromWorkingColorSpace(sn.copy(this),t),Math.round(on(sn.r*255,0,255))*65536+Math.round(on(sn.g*255,0,255))*256+Math.round(on(sn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(sn.copy(this),e);let n=sn.r,i=sn.g,r=sn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=rn){xe.fromWorkingColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,i=sn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(ho);let n=Rr(Fi.h,ho.h,e),i=Rr(Fi.s,ho.s,e),r=Rr(Fi.l,ho.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Yt;Yt.NAMES=bf;var Lp=0,Rn=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=ks,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cl,this.blendDst=hl,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==cl&&(n.blendSrc=this.blendSrc),this.blendDst!==hl&&(n.blendDst=this.blendDst),this.blendEquation!==hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Cn=class extends Rn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=of,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new W,uo=new de,ce=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ql,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)uo.fromBufferAttribute(this,e),uo.applyMatrix3(t),this.setXY(e,uo.x,uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),i=Me(i,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ql&&(t.usage=this.usage),t}};var Go=class extends ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wo=class extends ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var _e=class extends ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dp=0,Nn=new ne,$a=new De,Cs=new W,En=new Fn,yr=new Fn,Ke=new W,we=class s extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mf(t)?Wo:Go)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return $a.lookAt(t),$a.updateMatrix(),this.applyMatrix4($a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new _e(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];yr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(En.min,yr.min),En.expandByPoint(Ke),Ke.addVectors(En.max,yr.max),En.expandByPoint(Ke)):(En.expandByPoint(yr.min),En.expandByPoint(yr.max))}En.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ke.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Ke.fromBufferAttribute(a,c),l&&(Cs.fromBufferAttribute(t,c),Ke.add(Cs)),i=Math.max(i,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ce(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new W,l[P]=new W;let c=new W,f=new W,h=new W,d=new de,m=new de,g=new de,x=new W,u=new W;function p(P,q,S){c.fromBufferAttribute(n,P),f.fromBufferAttribute(n,q),h.fromBufferAttribute(n,S),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,q),g.fromBufferAttribute(r,S),f.sub(c),h.sub(c),m.sub(d),g.sub(d);let C=1/(m.x*g.y-g.x*m.y);isFinite(C)&&(x.copy(f).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(C),u.copy(h).multiplyScalar(m.x).addScaledVector(f,-g.x).multiplyScalar(C),a[P].add(x),a[q].add(x),a[S].add(x),l[P].add(u),l[q].add(u),l[S].add(u))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,q=_.length;P<q;++P){let S=_[P],C=S.start,G=S.count;for(let k=C,H=C+G;k<H;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let v=new W,y=new W,E=new W,w=new W;function A(P){E.fromBufferAttribute(i,P),w.copy(E);let q=a[P];v.copy(q),v.sub(E.multiplyScalar(E.dot(q))).normalize(),y.crossVectors(w,q);let C=y.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,C)}for(let P=0,q=_.length;P<q;++P){let S=_[P],C=S.start,G=S.count;for(let k=C,H=C+G;k<H;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let i=new W,r=new W,o=new W,a=new W,l=new W,c=new W,f=new W,h=new W;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),x=t.getX(d+1),u=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,u),f.subVectors(o,r),h.subVectors(i,r),f.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,u),a.add(f),l.add(f),c.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,r),h.subVectors(i,r),f.cross(h),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,h=a.normalized,d=new c.constructor(l.length*f),m=0,g=0;for(let x=0,u=l.length;x<u;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*f;for(let p=0;p<f;p++)d[g++]=c[m++]}return new ce(d,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,h=c.length;f<h;f++){let d=c[f],m=t(d,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,d=c.length;h<d;h++){let m=c[h];f.push(m.toJSON(t.data))}f.length>0&&(i[l]=f,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let f=i[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let d=0,m=h.length;d<m;d++)f.push(h[d].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fu=new ne,rs=new $s,fo=new An,du=new W,po=new W,mo=new W,go=new W,Za=new W,xo=new W,pu=new W,vo=new W,be=class extends De{constructor(t=new we,e=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){xo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],h=r[l];f!==0&&(Za.fromBufferAttribute(h,t),o?xo.addScaledVector(Za,f):xo.addScaledVector(Za.sub(e),f))}e.add(xo)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(fo.containsPoint(rs.origin)===!1&&(rs.intersectSphere(fo,du)===null||rs.origin.distanceToSquared(du)>(t.far-t.near)**2))&&(fu.copy(r).invert(),rs.copy(t.ray).applyMatrix4(fu),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let u=d[g],p=o[u.materialIndex],_=Math.max(u.start,m.start),v=Math.min(a.count,Math.min(u.start+u.count,m.start+m.count));for(let y=_,E=v;y<E;y+=3){let w=a.getX(y),A=a.getX(y+1),P=a.getX(y+2);i=_o(this,p,t,n,c,f,h,w,A,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=u.materialIndex,e.push(i))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let u=g,p=x;u<p;u+=3){let _=a.getX(u),v=a.getX(u+1),y=a.getX(u+2);i=_o(this,o,t,n,c,f,h,_,v,y),i&&(i.faceIndex=Math.floor(u/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let u=d[g],p=o[u.materialIndex],_=Math.max(u.start,m.start),v=Math.min(l.count,Math.min(u.start+u.count,m.start+m.count));for(let y=_,E=v;y<E;y+=3){let w=y,A=y+1,P=y+2;i=_o(this,p,t,n,c,f,h,w,A,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=u.materialIndex,e.push(i))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let u=g,p=x;u<p;u+=3){let _=u,v=u+1,y=u+2;i=_o(this,o,t,n,c,f,h,_,v,y),i&&(i.faceIndex=Math.floor(u/3),e.push(i))}}}};function Np(s,t,e,n,i,r,o,a){let l;if(t.side===cn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===kn,a),l===null)return null;vo.copy(a),vo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(vo);return c<e.near||c>e.far?null:{distance:c,point:vo.clone(),object:s}}function _o(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,po),s.getVertexPosition(l,mo),s.getVertexPosition(c,go);let f=Np(s,t,e,n,po,mo,go,pu);if(f){let h=new W;us.getBarycoord(pu,po,mo,go,h),i&&(f.uv=us.getInterpolatedAttribute(i,a,l,c,h,new de)),r&&(f.uv1=us.getInterpolatedAttribute(r,a,l,c,h,new de)),o&&(f.normal=us.getInterpolatedAttribute(o,a,l,c,h,new W),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new W,materialIndex:0};us.getNormal(po,mo,go,d.normal),f.face=d,f.barycoord=h}return f}var Dr=class s extends we{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],h=[],d=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(f,3)),this.setAttribute("uv",new _e(h,2));function g(x,u,p,_,v,y,E,w,A,P,q){let S=y/A,C=E/P,G=y/2,k=E/2,H=w/2,st=A+1,K=P+1,ft=0,it=0,Rt=new W;for(let yt=0;yt<K;yt++){let St=yt*C-k;for(let jt=0;jt<st;jt++){let oe=jt*S-G;Rt[x]=oe*_,Rt[u]=St*v,Rt[p]=H,c.push(Rt.x,Rt.y,Rt.z),Rt[x]=0,Rt[u]=0,Rt[p]=w>0?1:-1,f.push(Rt.x,Rt.y,Rt.z),h.push(jt/A),h.push(1-yt/P),ft+=1}}for(let yt=0;yt<P;yt++)for(let St=0;St<A;St++){let jt=d+St+st*yt,oe=d+St+st*(yt+1),lt=d+(St+1)+st*(yt+1),Tt=d+(St+1)+st*yt;l.push(jt,oe,Tt),l.push(oe,lt,Tt),it+=6}a.addGroup(m,it,q),m+=it,d+=ft}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Zs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function gn(s){let t={};for(let e=0;e<s.length;e++){let n=Zs(s[e]);for(let i in n)t[i]=n[i]}return t}function Up(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function wf(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var kp={clone:Zs,merge:gn},Fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends Rn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fp,this.fragmentShader=Op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=Up(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Xo=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new W,mu=new de,gu=new de,Ve=class extends Xo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,mu,gu),e.subVectors(gu,mu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ar*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ps=-90,Is=1,Zl=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ve(Ps,Is,t,e);i.layers=this.layers,this.add(i);let r=new Ve(Ps,Is,t,e);r.layers=this.layers,this.add(r);let o=new Ve(Ps,Is,t,e);o.layers=this.layers,this.add(o);let a=new Ve(Ps,Is,t,e);a.layers=this.layers,this.add(a);let l=new Ve(Ps,Is,t,e);l.layers=this.layers,this.add(l);let c=new Ve(Ps,Is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===gi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,f),t.setRenderTarget(h,d,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},qo=class extends $e{constructor(t,e,n,i,r,o,a,l,c,f){t=t!==void 0?t:[],e=e!==void 0?e:Hs,super(t,e,n,i,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jl=class extends _i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new qo(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:an}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Dr(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:zi});r.uniforms.tEquirect.value=e;let o=new be(i,r),a=e.minFilter;return e.minFilter===Un&&(e.minFilter=an),new Zl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Ja=new W,Bp=new W,zp=new le,pi=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ja.subVectors(n,e).cross(Bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ja),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zp.getNormalMatrix(t),i=this.coplanarPoint(Ja).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new An,yo=new W,Nr=class{constructor(t=new pi,e=new pi,n=new pi,i=new pi,r=new pi,o=new pi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gi){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],f=i[5],h=i[6],d=i[7],m=i[8],g=i[9],x=i[10],u=i[11],p=i[12],_=i[13],v=i[14],y=i[15];if(n[0].setComponents(l-r,d-c,u-m,y-p).normalize(),n[1].setComponents(l+r,d+c,u+m,y+p).normalize(),n[2].setComponents(l+o,d+f,u+g,y+_).normalize(),n[3].setComponents(l-o,d-f,u-g,y-_).normalize(),n[4].setComponents(l-a,d-h,u-x,y-v).normalize(),e===gi)n[5].setComponents(l+a,d+h,u+x,y+v).normalize();else if(e===zo)n[5].setComponents(a,h,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){return os.center.set(0,0,0),os.radius=.7071067811865476,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(yo.x=i.normal.x>0?t.max.x:t.min.x,yo.y=i.normal.y>0?t.max.y:t.min.y,yo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Sf(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Hp(s){let t=new WeakMap;function e(a,l){let c=a.array,f=a.usage,h=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,f),a.onUploadCallback();let m;if(c instanceof Float32Array)m=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=s.SHORT;else if(c instanceof Uint32Array)m=s.UNSIGNED_INT;else if(c instanceof Int32Array)m=s.INT;else if(c instanceof Int8Array)m=s.BYTE;else if(c instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let f=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,f);else{h.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<h.length;m++){let g=h[d],x=h[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let m=0,g=h.length;m<g;m++){let x=h[m];s.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Js=class s extends we{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,f=l+1,h=t/a,d=e/l,m=[],g=[],x=[],u=[];for(let p=0;p<f;p++){let _=p*d-o;for(let v=0;v<c;v++){let y=v*h-r;g.push(y,-_,0),x.push(0,0,1),u.push(v/a),u.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let v=_+c*p,y=_+c*(p+1),E=_+1+c*(p+1),w=_+1+c*p;m.push(v,y,w),m.push(y,E,w)}this.setIndex(m),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(x,3)),this.setAttribute("uv",new _e(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gp=`#ifdef USE_ALPHAHASH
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
#endif`,Wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,$p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,em=`#ifdef USE_IRIDESCENCE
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
#endif`,nm=`#ifdef USE_BUMPMAP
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,um=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,fm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,dm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",_m=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ym=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Nm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,zm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Hm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$m=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,jm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`#ifdef USE_MORPHTARGETS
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
#endif`,s0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,o0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,h0=`#ifdef USE_NORMALMAP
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
#endif`,u0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,x0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,T0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,E0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,A0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,C0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P0=`#ifdef USE_SKINNING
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
#endif`,I0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,k0=`#ifdef USE_TRANSMISSION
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V0=`uniform sampler2D t2D;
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`#include <common>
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
}`,K0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,$0=`#define DISTANCE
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
}`,Z0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`uniform float scale;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#define LAMBERT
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
}`,sg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,rg=`#define MATCAP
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
}`,og=`#define MATCAP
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
}`,ag=`#define NORMAL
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
}`,lg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cg=`#define PHONG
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
}`,hg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ug=`#define STANDARD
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
}`,fg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,dg=`#define TOON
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
}`,pg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,mg=`uniform float size;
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
}`,gg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,vg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_g=`uniform float rotation;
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
}`,yg=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:Vp,alphahash_pars_fragment:Gp,alphamap_fragment:Wp,alphamap_pars_fragment:Xp,alphatest_fragment:qp,alphatest_pars_fragment:Yp,aomap_fragment:Kp,aomap_pars_fragment:$p,batching_pars_vertex:Zp,batching_vertex:Jp,begin_vertex:jp,beginnormal_vertex:Qp,bsdfs:tm,iridescence_fragment:em,bumpmap_pars_fragment:nm,clipping_planes_fragment:im,clipping_planes_pars_fragment:sm,clipping_planes_pars_vertex:rm,clipping_planes_vertex:om,color_fragment:am,color_pars_fragment:lm,color_pars_vertex:cm,color_vertex:hm,common:um,cube_uv_reflection_fragment:fm,defaultnormal_vertex:dm,displacementmap_pars_vertex:pm,displacementmap_vertex:mm,emissivemap_fragment:gm,emissivemap_pars_fragment:xm,colorspace_fragment:vm,colorspace_pars_fragment:_m,envmap_fragment:ym,envmap_common_pars_fragment:Mm,envmap_pars_fragment:bm,envmap_pars_vertex:wm,envmap_physical_pars_fragment:Nm,envmap_vertex:Sm,fog_vertex:Tm,fog_pars_vertex:Em,fog_fragment:Am,fog_pars_fragment:Rm,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Pm,lights_lambert_fragment:Im,lights_lambert_pars_fragment:Lm,lights_pars_begin:Dm,lights_toon_fragment:Um,lights_toon_pars_fragment:km,lights_phong_fragment:Fm,lights_phong_pars_fragment:Om,lights_physical_fragment:Bm,lights_physical_pars_fragment:zm,lights_fragment_begin:Hm,lights_fragment_maps:Vm,lights_fragment_end:Gm,logdepthbuf_fragment:Wm,logdepthbuf_pars_fragment:Xm,logdepthbuf_pars_vertex:qm,logdepthbuf_vertex:Ym,map_fragment:Km,map_pars_fragment:$m,map_particle_fragment:Zm,map_particle_pars_fragment:Jm,metalnessmap_fragment:jm,metalnessmap_pars_fragment:Qm,morphinstance_vertex:t0,morphcolor_vertex:e0,morphnormal_vertex:n0,morphtarget_pars_vertex:i0,morphtarget_vertex:s0,normal_fragment_begin:r0,normal_fragment_maps:o0,normal_pars_fragment:a0,normal_pars_vertex:l0,normal_vertex:c0,normalmap_pars_fragment:h0,clearcoat_normal_fragment_begin:u0,clearcoat_normal_fragment_maps:f0,clearcoat_pars_fragment:d0,iridescence_pars_fragment:p0,opaque_fragment:m0,packing:g0,premultiplied_alpha_fragment:x0,project_vertex:v0,dithering_fragment:_0,dithering_pars_fragment:y0,roughnessmap_fragment:M0,roughnessmap_pars_fragment:b0,shadowmap_pars_fragment:w0,shadowmap_pars_vertex:S0,shadowmap_vertex:T0,shadowmask_pars_fragment:E0,skinbase_vertex:A0,skinning_pars_vertex:R0,skinning_vertex:C0,skinnormal_vertex:P0,specularmap_fragment:I0,specularmap_pars_fragment:L0,tonemapping_fragment:D0,tonemapping_pars_fragment:N0,transmission_fragment:U0,transmission_pars_fragment:k0,uv_pars_fragment:F0,uv_pars_vertex:O0,uv_vertex:B0,worldpos_vertex:z0,background_vert:H0,background_frag:V0,backgroundCube_vert:G0,backgroundCube_frag:W0,cube_vert:X0,cube_frag:q0,depth_vert:Y0,depth_frag:K0,distanceRGBA_vert:$0,distanceRGBA_frag:Z0,equirect_vert:J0,equirect_frag:j0,linedashed_vert:Q0,linedashed_frag:tg,meshbasic_vert:eg,meshbasic_frag:ng,meshlambert_vert:ig,meshlambert_frag:sg,meshmatcap_vert:rg,meshmatcap_frag:og,meshnormal_vert:ag,meshnormal_frag:lg,meshphong_vert:cg,meshphong_frag:hg,meshphysical_vert:ug,meshphysical_frag:fg,meshtoon_vert:dg,meshtoon_frag:pg,points_vert:mg,points_frag:gg,shadow_vert:xg,shadow_frag:vg,sprite_vert:_g,sprite_frag:yg},zt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Jn={basic:{uniforms:gn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:gn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:gn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:gn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:gn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:gn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:gn([zt.points,zt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:gn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:gn([zt.common,zt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:gn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:gn([zt.sprite,zt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:gn([zt.common,zt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:gn([zt.lights,zt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Jn.physical={uniforms:gn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Mo={r:0,b:0,g:0},as=new xn,Mg=new ne;function bg(s,t,e,n,i,r,o){let a=new Yt(0),l=r===!0?0:1,c,f,h=null,d=0,m=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,y=g(_);y===null?p(a,l):y&&y.isColor&&(p(y,1),v=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function u(_,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===ha)?(f===void 0&&(f=new be(new Dr(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:Zs(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),as.copy(v.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(as)),f.material.toneMapped=xe.getTransfer(y.colorSpace)!==Ie,(h!==y||d!==y.version||m!==s.toneMapping)&&(f.material.needsUpdate=!0,h=y,d=y.version,m=s.toneMapping),f.layers.enableAll(),_.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new be(new Js(2,2),new Ne({name:"BackgroundMaterial",uniforms:Zs(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=xe.getTransfer(y.colorSpace)!==Ie,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,m=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(Mo,wf(s)),n.buffers.color.setClear(Mo.r,Mo.g,Mo.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:u}}function wg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(S,C,G,k,H){let st=!1,K=h(k,G,C);r!==K&&(r=K,c(r.object)),st=m(S,k,G,H),st&&g(S,k,G,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(st||o)&&(o=!1,y(S,C,G,k),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function f(S){return s.deleteVertexArray(S)}function h(S,C,G){let k=G.wireframe===!0,H=n[S.id];H===void 0&&(H={},n[S.id]=H);let st=H[C.id];st===void 0&&(st={},H[C.id]=st);let K=st[k];return K===void 0&&(K=d(l()),st[k]=K),K}function d(S){let C=[],G=[],k=[];for(let H=0;H<e;H++)C[H]=0,G[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:G,attributeDivisors:k,object:S,attributes:{},index:null}}function m(S,C,G,k){let H=r.attributes,st=C.attributes,K=0,ft=G.getAttributes();for(let it in ft)if(ft[it].location>=0){let yt=H[it],St=st[it];if(St===void 0&&(it==="instanceMatrix"&&S.instanceMatrix&&(St=S.instanceMatrix),it==="instanceColor"&&S.instanceColor&&(St=S.instanceColor)),yt===void 0||yt.attribute!==St||St&&yt.data!==St.data)return!0;K++}return r.attributesNum!==K||r.index!==k}function g(S,C,G,k){let H={},st=C.attributes,K=0,ft=G.getAttributes();for(let it in ft)if(ft[it].location>=0){let yt=st[it];yt===void 0&&(it==="instanceMatrix"&&S.instanceMatrix&&(yt=S.instanceMatrix),it==="instanceColor"&&S.instanceColor&&(yt=S.instanceColor));let St={};St.attribute=yt,yt&&yt.data&&(St.data=yt.data),H[it]=St,K++}r.attributes=H,r.attributesNum=K,r.index=k}function x(){let S=r.newAttributes;for(let C=0,G=S.length;C<G;C++)S[C]=0}function u(S){p(S,0)}function p(S,C){let G=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;G[S]=1,k[S]===0&&(s.enableVertexAttribArray(S),k[S]=1),H[S]!==C&&(s.vertexAttribDivisor(S,C),H[S]=C)}function _(){let S=r.newAttributes,C=r.enabledAttributes;for(let G=0,k=C.length;G<k;G++)C[G]!==S[G]&&(s.disableVertexAttribArray(G),C[G]=0)}function v(S,C,G,k,H,st,K){K===!0?s.vertexAttribIPointer(S,C,G,H,st):s.vertexAttribPointer(S,C,G,k,H,st)}function y(S,C,G,k){x();let H=k.attributes,st=G.getAttributes(),K=C.defaultAttributeValues;for(let ft in st){let it=st[ft];if(it.location>=0){let Rt=H[ft];if(Rt===void 0&&(ft==="instanceMatrix"&&S.instanceMatrix&&(Rt=S.instanceMatrix),ft==="instanceColor"&&S.instanceColor&&(Rt=S.instanceColor)),Rt!==void 0){let yt=Rt.normalized,St=Rt.itemSize,jt=t.get(Rt);if(jt===void 0)continue;let oe=jt.buffer,lt=jt.type,Tt=jt.bytesPerElement,Lt=lt===s.INT||lt===s.UNSIGNED_INT||Rt.gpuType===Sc;if(Rt.isInterleavedBufferAttribute){let Ut=Rt.data,$t=Ut.stride,Gt=Rt.offset;if(Ut.isInstancedInterleavedBuffer){for(let Qt=0;Qt<it.locationSize;Qt++)p(it.location+Qt,Ut.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let Qt=0;Qt<it.locationSize;Qt++)u(it.location+Qt);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let Qt=0;Qt<it.locationSize;Qt++)v(it.location+Qt,St/it.locationSize,lt,yt,$t*Tt,(Gt+St/it.locationSize*Qt)*Tt,Lt)}else{if(Rt.isInstancedBufferAttribute){for(let Ut=0;Ut<it.locationSize;Ut++)p(it.location+Ut,Rt.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let Ut=0;Ut<it.locationSize;Ut++)u(it.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let Ut=0;Ut<it.locationSize;Ut++)v(it.location+Ut,St/it.locationSize,lt,yt,St*Tt,St/it.locationSize*Ut*Tt,Lt)}}else if(K!==void 0){let yt=K[ft];if(yt!==void 0)switch(yt.length){case 2:s.vertexAttrib2fv(it.location,yt);break;case 3:s.vertexAttrib3fv(it.location,yt);break;case 4:s.vertexAttrib4fv(it.location,yt);break;default:s.vertexAttrib1fv(it.location,yt)}}}}_()}function E(){P();for(let S in n){let C=n[S];for(let G in C){let k=C[G];for(let H in k)f(k[H].object),delete k[H];delete C[G]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;let C=n[S.id];for(let G in C){let k=C[G];for(let H in k)f(k[H].object),delete k[H];delete C[G]}delete n[S.id]}function A(S){for(let C in n){let G=n[C];if(G[S.id]===void 0)continue;let k=G[S.id];for(let H in k)f(k[H].object),delete k[H];delete G[S.id]}}function P(){q(),o=!0,r!==i&&(r=i,c(r.object))}function q(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:q,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:u,disableUnusedAttributes:_}}function Sg(s,t,e){let n;function i(c){n=c}function r(c,f){s.drawArrays(n,c,f),e.update(f,n,1)}function o(c,f,h){h!==0&&(s.drawArraysInstanced(n,c,f,h),e.update(f,n,h))}function a(c,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,h);let m=0;for(let g=0;g<h;g++)m+=f[g];e.update(m,n,1)}function l(c,f,h,d){if(h===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],f[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,f,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=f[x];for(let x=0;x<d.length;x++)e.update(g,n,d[x])}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Tg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==bn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let P=A===Gr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==vi&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Xn&&!P)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){let A=t.get("EXT_clip_control");A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT)}let m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),u=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:u,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:E,maxSamples:w}}function Eg(s){let t=this,e=null,n=0,i=!1,r=!1,o=new pi,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||n!==0||i;return i=d,n=h.length,m},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=f(h,d,0)},this.setState=function(h,d,m){let g=h.clippingPlanes,x=h.clipIntersection,u=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!u)r?f(null):c();else{let _=r?0:n,v=_*4,y=p.clippingState||null;l.value=y,y=f(g,d,v,m);for(let E=0;E!==v;++E)y[E]=e[E];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,d,m,g){let x=h!==null?h.length:0,u=null;if(x!==0){if(u=l.value,g!==!0||u===null){let p=m+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(u===null||u.length<p)&&(u=new Float32Array(p));for(let v=0,y=m;v!==x;++v,y+=4)o.copy(h[v]).applyMatrix4(_,a),o.normal.toArray(u,y),u[y+3]=o.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,u}}function Ag(s){let t=new WeakMap;function e(o,a){return a===vl?o.mapping=Hs:a===_l&&(o.mapping=Vs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===vl||a===_l)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Jl(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var js=class extends Xo{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Us=4,xu=[.125,.215,.35,.446,.526,.582],fs=20,ja=new js,vu=new Yt,Qa=null,tl=0,el=0,nl=!1,cs=(1+Math.sqrt(5))/2,Ls=1/cs,_u=[new W(-cs,Ls,0),new W(cs,Ls,0),new W(-Ls,0,cs),new W(Ls,0,cs),new W(0,cs,-Ls),new W(0,cs,Ls),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],Qs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Qa=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qa,tl,el),this._renderer.xr.enabled=nl,t.scissorTest=!1,bo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hs||t.mapping===Vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qa=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:Gr,format:bn,colorSpace:Je,depthBuffer:!1},i=yu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rg(r)),this._blurMaterial=Cg(r,t,e)}return i}_compileMaterial(t){let e=new be(this._lodPlanes[0],t);this._renderer.compile(e,ja)}_sceneToCubeUV(t,e,n,i){let a=new Ve(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(vu),f.toneMapping=Hi,f.autoClear=!1;let m=new Cn({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new be(new Dr,m),x=!1,u=t.background;u?u.isColor&&(m.color.copy(u),t.background=null,x=!0):(m.color.copy(vu),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):_===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;bo(i,_*v,p>2?v:0,v,v),f.setRenderTarget(i),x&&f.render(g,a),f.render(t,a)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=h,t.background=u}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Hs||t.mapping===Vs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mu());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;bo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ja)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_u[(i-r-1)%_u.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new be(this._lodPlanes[i],c),d=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*fs-1),x=r/g,u=isFinite(r)?1+Math.floor(f*x):fs;u>fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${fs}`);let p=[],_=0;for(let A=0;A<fs;++A){let P=A/x,q=Math.exp(-P*P/2);p.push(q),A===0?_+=q:A<u&&(_+=2*q)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;d.envMap.value=t.texture,d.samples.value=u,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let y=this._sizeLods[i],E=3*y*(i>v-Us?i-v+Us:0),w=4*(this._cubeSize-y);bo(e,E,w,3*y,2*y),l.setRenderTarget(e),l.render(h,ja)}};function Rg(s){let t=[],e=[],n=[],i=s,r=s-Us+1+xu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Us?l=xu[o-s+Us-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),f=-c,h=1+c,d=[f,f,h,f,h,h,f,f,h,h,f,h],m=6,g=6,x=3,u=2,p=1,_=new Float32Array(x*g*m),v=new Float32Array(u*g*m),y=new Float32Array(p*g*m);for(let w=0;w<m;w++){let A=w%3*2/3-1,P=w>2?0:-1,q=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];_.set(q,x*g*w),v.set(d,u*g*w);let S=[w,w,w,w,w,w];y.set(S,p*g*w)}let E=new we;E.setAttribute("position",new ce(_,x)),E.setAttribute("uv",new ce(v,u)),E.setAttribute("faceIndex",new ce(y,p)),t.push(E),i>Us&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yu(s,t,e){let n=new _i(s,t,e);return n.texture.mapping=ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Cg(s,t,e){let n=new Float32Array(fs),i=new W(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Mu(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function bu(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Dc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Pg(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===vl||l===_l,f=l===Hs||l===Vs;if(c||f){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Qs(s)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let m=a.image;return c&&m&&m.height>0||f&&m&&i(m)?(e===null&&(e=new Qs(s)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0,c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ig(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ko("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Lg(s,t,e,n){let i={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let u=0,p=x.length;u<p;u++)t.remove(x[u])}d.removeEventListener("dispose",o),delete i[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(h){let d=h.attributes;for(let g in d)t.update(d[g],s.ARRAY_BUFFER);let m=h.morphAttributes;for(let g in m){let x=m[g];for(let u=0,p=x.length;u<p;u++)t.update(x[u],s.ARRAY_BUFFER)}}function c(h){let d=[],m=h.index,g=h.attributes.position,x=0;if(m!==null){let _=m.array;x=m.version;for(let v=0,y=_.length;v<y;v+=3){let E=_[v+0],w=_[v+1],A=_[v+2];d.push(E,w,w,A,A,E)}}else if(g!==void 0){let _=g.array;x=g.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let E=v+0,w=v+1,A=v+2;d.push(E,w,w,A,A,E)}}else return;let u=new(Mf(d)?Wo:Go)(d,1);u.version=x;let p=r.get(h);p&&t.remove(p),r.set(h,u)}function f(h){let d=r.get(h);if(d){let m=h.index;m!==null&&d.version<m.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function Dg(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,m){s.drawElements(n,m,r,d*o),e.update(m,n,1)}function c(d,m,g){g!==0&&(s.drawElementsInstanced(n,m,r,d*o,g),e.update(m,n,g))}function f(d,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,g);let u=0;for(let p=0;p<g;p++)u+=m[p];e.update(u,n,1)}function h(d,m,g,x){if(g===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<d.length;p++)c(d[p]/o,m[p],x[p]);else{u.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=m[_];for(let _=0;_<x.length;_++)e.update(p,n,x[_])}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function Ng(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Ug(s,t,e){let n=new WeakMap,i=new ve;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,d=n.get(a);if(d===void 0||d.count!==h){let q=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",q)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;m===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*E*4*h),A=new Ks(w,y,E,h);A.type=Xn,A.needsUpdate=!0;let P=v*4;for(let S=0;S<h;S++){let C=u[S],G=p[S],k=_[S],H=y*E*4*S;for(let st=0;st<C.count;st++){let K=st*P;m===!0&&(i.fromBufferAttribute(C,st),w[H+K+0]=i.x,w[H+K+1]=i.y,w[H+K+2]=i.z,w[H+K+3]=0),g===!0&&(i.fromBufferAttribute(G,st),w[H+K+4]=i.x,w[H+K+5]=i.y,w[H+K+6]=i.z,w[H+K+7]=0),x===!0&&(i.fromBufferAttribute(k,st),w[H+K+8]=i.x,w[H+K+9]=i.y,w[H+K+10]=i.z,w[H+K+11]=k.itemSize===4?i.w:1)}}d={count:h,texture:A,size:new de(y,E)},n.set(a,d),a.addEventListener("dispose",q)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function kg(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,f=l.geometry,h=t.get(l,f);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Yo=class extends $e{constructor(t,e,n,i,r,o,a,l,c,f=Fs){if(f!==Fs&&f!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Fs&&(n=ds),n===void 0&&f===Ws&&(n=Gs),super(null,i,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Tf=new $e,wu=new Yo(1,1),Ef=new Ks,Af=new $l,Rf=new qo,Su=[],Tu=[],Eu=new Float32Array(16),Au=new Float32Array(9),Ru=new Float32Array(4);function or(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Su[i];if(r===void 0&&(r=new Float32Array(i),Su[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ge(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function We(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function da(s,t){let e=Tu[t];e===void 0&&(e=new Int32Array(t),Tu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Fg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2fv(this.addr,t),We(e,t)}}function Bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;s.uniform3fv(this.addr,t),We(e,t)}}function zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4fv(this.addr,t),We(e,t)}}function Hg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Ru.set(n),s.uniformMatrix2fv(this.addr,!1,Ru),We(e,n)}}function Vg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Au.set(n),s.uniformMatrix3fv(this.addr,!1,Au),We(e,n)}}function Gg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Eu.set(n),s.uniformMatrix4fv(this.addr,!1,Eu),We(e,n)}}function Wg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2iv(this.addr,t),We(e,t)}}function qg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;s.uniform3iv(this.addr,t),We(e,t)}}function Yg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4iv(this.addr,t),We(e,t)}}function Kg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function $g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2uiv(this.addr,t),We(e,t)}}function Zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;s.uniform3uiv(this.addr,t),We(e,t)}}function Jg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4uiv(this.addr,t),We(e,t)}}function jg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(wu.compareFunction=_f,r=wu):r=Tf,e.setTexture2D(t||r,i)}function Qg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Af,i)}function t1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Rf,i)}function e1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ef,i)}function n1(s){switch(s){case 5126:return Fg;case 35664:return Og;case 35665:return Bg;case 35666:return zg;case 35674:return Hg;case 35675:return Vg;case 35676:return Gg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return Kg;case 36294:return $g;case 36295:return Zg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return e1}}function i1(s,t){s.uniform1fv(this.addr,t)}function s1(s,t){let e=or(t,this.size,2);s.uniform2fv(this.addr,e)}function r1(s,t){let e=or(t,this.size,3);s.uniform3fv(this.addr,e)}function o1(s,t){let e=or(t,this.size,4);s.uniform4fv(this.addr,e)}function a1(s,t){let e=or(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function l1(s,t){let e=or(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function c1(s,t){let e=or(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function h1(s,t){s.uniform1iv(this.addr,t)}function u1(s,t){s.uniform2iv(this.addr,t)}function f1(s,t){s.uniform3iv(this.addr,t)}function d1(s,t){s.uniform4iv(this.addr,t)}function p1(s,t){s.uniform1uiv(this.addr,t)}function m1(s,t){s.uniform2uiv(this.addr,t)}function g1(s,t){s.uniform3uiv(this.addr,t)}function x1(s,t){s.uniform4uiv(this.addr,t)}function v1(s,t,e){let n=this.cache,i=t.length,r=da(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Tf,r[o])}function _1(s,t,e){let n=this.cache,i=t.length,r=da(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Af,r[o])}function y1(s,t,e){let n=this.cache,i=t.length,r=da(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Rf,r[o])}function M1(s,t,e){let n=this.cache,i=t.length,r=da(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Ef,r[o])}function b1(s){switch(s){case 5126:return i1;case 35664:return s1;case 35665:return r1;case 35666:return o1;case 35674:return a1;case 35675:return l1;case 35676:return c1;case 5124:case 35670:return h1;case 35667:case 35671:return u1;case 35668:case 35672:return f1;case 35669:case 35673:return d1;case 5125:return p1;case 36294:return m1;case 36295:return g1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return _1;case 35680:case 36300:case 36308:case 36293:return y1;case 36289:case 36303:case 36311:case 36292:return M1}}var jl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=n1(e.type)}},Ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b1(e.type)}},tc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},il=/(\w+)(\])?(\[|\.)?/g;function Cu(s,t){s.seq.push(t),s.map[t.id]=t}function w1(s,t,e){let n=s.name,i=n.length;for(il.lastIndex=0;;){let r=il.exec(n),o=il.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Cu(e,c===void 0?new jl(a,s,t):new Ql(a,s,t));break}else{let h=e.map[a];h===void 0&&(h=new tc(a),Cu(e,h)),e=h}}}var Bs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);w1(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Pu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var S1=37297,T1=0;function E1(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function A1(s){let t=xe.getPrimaries(xe.workingColorSpace),e=xe.getPrimaries(s),n;switch(t===e?n="":t===Bo&&e===Oo?n="LinearDisplayP3ToLinearSRGB":t===Oo&&e===Bo&&(n="LinearSRGBToLinearDisplayP3"),s){case Je:case fa:return[n,"LinearTransferOETF"];case rn:case Ic:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Iu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+E1(s.getShaderSource(t),o)}else return i}function R1(s,t){let e=A1(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function C1(s,t){let e;switch(t){case Od:e="Linear";break;case Bd:e="Reinhard";break;case zd:e="Cineon";break;case Vr:e="ACESFilmic";break;case Vd:e="AgX";break;case Gd:e="Neutral";break;case Hd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wo=new W;function P1(){xe.getLuminanceCoefficients(wo);let s=wo.x.toFixed(4),t=wo.y.toFixed(4),e=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function L1(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function D1(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Tr(s){return s!==""}function Lu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Du(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var N1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ec(s){return s.replace(N1,k1)}var U1=new Map;function k1(s,t){let e=ue[t];if(e===void 0){let n=U1.get(t);if(n!==void 0)e=ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ec(e)}var F1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nu(s){return s.replace(F1,O1)}function O1(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Uu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function B1(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===rf?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===bc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function z1(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Hs:case Vs:t="ENVMAP_TYPE_CUBE";break;case ha:t="ENVMAP_TYPE_CUBE_UV";break}return t}function H1(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Vs:t="ENVMAP_MODE_REFRACTION";break}return t}function V1(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case of:t="ENVMAP_BLENDING_MULTIPLY";break;case kd:t="ENVMAP_BLENDING_MIX";break;case Fd:t="ENVMAP_BLENDING_ADD";break}return t}function G1(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function W1(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=B1(e),c=z1(e),f=H1(e),h=V1(e),d=G1(e),m=I1(e),g=L1(r),x=i.createProgram(),u,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Tr).join(`
`),u.length>0&&(u+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Tr).join(`
`),p.length>0&&(p+=`
`)):(u=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),p=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?ue.tonemapping_pars_fragment:"",e.toneMapping!==Hi?C1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,R1("linearToOutputTexel",e.outputColorSpace),P1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Tr).join(`
`)),o=ec(o),o=Lu(o,e),o=Du(o,e),a=ec(a),a=Lu(a,e),a=Du(a,e),o=Nu(o),a=Nu(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,u=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,p=["#define varying in",e.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+u+o,y=_+p+a,E=Pu(i,i.VERTEX_SHADER,v),w=Pu(i,i.FRAGMENT_SHADER,y);i.attachShader(x,E),i.attachShader(x,w),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(C){if(s.debug.checkShaderErrors){let G=i.getProgramInfoLog(x).trim(),k=i.getShaderInfoLog(E).trim(),H=i.getShaderInfoLog(w).trim(),st=!0,K=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(st=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,E,w);else{let ft=Iu(i,E,"vertex"),it=Iu(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+ft+`
`+it)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(k===""||H==="")&&(K=!1);K&&(C.diagnostics={runnable:st,programLog:G,vertexShader:{log:k,prefix:u},fragmentShader:{log:H,prefix:p}})}i.deleteShader(E),i.deleteShader(w),P=new Bs(i,x),q=D1(i,x)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let q;this.getAttributes=function(){return q===void 0&&A(this),q};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,S1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=w,this}var X1=0,nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ic(t),e.set(t,n)),n}},ic=class{constructor(t){this.id=X1++,this.code=t,this.usedTimes=0}};function q1(s,t,e,n,i,r,o){let a=new Vo,l=new nc,c=new Set,f=[],h=i.logarithmicDepthBuffer,d=i.reverseDepthBuffer,m=i.vertexTextures,g=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,C,G,k,H){let st=k.fog,K=H.geometry,ft=S.isMeshStandardMaterial?k.environment:null,it=(S.isMeshStandardMaterial?e:t).get(S.envMap||ft),Rt=it&&it.mapping===ha?it.image.height:null,yt=x[S.type];S.precision!==null&&(g=i.getMaxPrecision(S.precision),g!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",g,"instead."));let St=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,jt=St!==void 0?St.length:0,oe=0;K.morphAttributes.position!==void 0&&(oe=1),K.morphAttributes.normal!==void 0&&(oe=2),K.morphAttributes.color!==void 0&&(oe=3);let lt,Tt,Lt,Ut;if(yt){let Vt=Jn[yt];lt=Vt.vertexShader,Tt=Vt.fragmentShader}else lt=S.vertexShader,Tt=S.fragmentShader,l.update(S),Lt=l.getVertexShaderID(S),Ut=l.getFragmentShaderID(S);let $t=s.getRenderTarget(),Gt=H.isInstancedMesh===!0,Qt=H.isBatchedMesh===!0,ee=!!S.map,Zt=!!S.matcap,D=!!it,te=!!S.aoMap,et=!!S.lightMap,pt=!!S.bumpMap,bt=!!S.normalMap,kt=!!S.displacementMap,N=!!S.emissiveMap,b=!!S.metalnessMap,M=!!S.roughnessMap,L=S.anisotropy>0,F=S.clearcoat>0,Y=S.dispersion>0,O=S.iridescence>0,Z=S.sheen>0,V=S.transmission>0,ct=L&&!!S.anisotropyMap,ut=F&&!!S.clearcoatMap,tt=F&&!!S.clearcoatNormalMap,dt=F&&!!S.clearcoatRoughnessMap,ht=O&&!!S.iridescenceMap,mt=O&&!!S.iridescenceThicknessMap,ot=Z&&!!S.sheenColorMap,Et=Z&&!!S.sheenRoughnessMap,xt=!!S.specularMap,j=!!S.specularColorMap,I=!!S.specularIntensityMap,rt=V&&!!S.transmissionMap,Q=V&&!!S.thicknessMap,at=!!S.gradientMap,U=!!S.alphaMap,z=S.alphaTest>0,wt=!!S.alphaHash,gt=!!S.extensions,Ct=Hi;S.toneMapped&&($t===null||$t.isXRRenderTarget===!0)&&(Ct=s.toneMapping);let Pt={shaderID:yt,shaderType:S.type,shaderName:S.name,vertexShader:lt,fragmentShader:Tt,defines:S.defines,customVertexShaderID:Lt,customFragmentShaderID:Ut,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:g,batching:Qt,batchingColor:Qt&&H._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&H.instanceColor!==null,instancingMorph:Gt&&H.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:$t===null?s.outputColorSpace:$t.isXRRenderTarget===!0?$t.texture.colorSpace:Je,alphaToCoverage:!!S.alphaToCoverage,map:ee,matcap:Zt,envMap:D,envMapMode:D&&it.mapping,envMapCubeUVHeight:Rt,aoMap:te,lightMap:et,bumpMap:pt,normalMap:bt,displacementMap:m&&kt,emissiveMap:N,normalMapObjectSpace:bt&&S.normalMapType===Kd,normalMapTangentSpace:bt&&S.normalMapType===vf,metalnessMap:b,roughnessMap:M,anisotropy:L,anisotropyMap:ct,clearcoat:F,clearcoatMap:ut,clearcoatNormalMap:tt,clearcoatRoughnessMap:dt,dispersion:Y,iridescence:O,iridescenceMap:ht,iridescenceThicknessMap:mt,sheen:Z,sheenColorMap:ot,sheenRoughnessMap:Et,specularMap:xt,specularColorMap:j,specularIntensityMap:I,transmission:V,transmissionMap:rt,thicknessMap:Q,gradientMap:at,opaque:S.transparent===!1&&S.blending===ks&&S.alphaToCoverage===!1,alphaMap:U,alphaTest:z,alphaHash:wt,combine:S.combine,mapUv:ee&&u(S.map.channel),aoMapUv:te&&u(S.aoMap.channel),lightMapUv:et&&u(S.lightMap.channel),bumpMapUv:pt&&u(S.bumpMap.channel),normalMapUv:bt&&u(S.normalMap.channel),displacementMapUv:kt&&u(S.displacementMap.channel),emissiveMapUv:N&&u(S.emissiveMap.channel),metalnessMapUv:b&&u(S.metalnessMap.channel),roughnessMapUv:M&&u(S.roughnessMap.channel),anisotropyMapUv:ct&&u(S.anisotropyMap.channel),clearcoatMapUv:ut&&u(S.clearcoatMap.channel),clearcoatNormalMapUv:tt&&u(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&u(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&u(S.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&u(S.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&u(S.sheenColorMap.channel),sheenRoughnessMapUv:Et&&u(S.sheenRoughnessMap.channel),specularMapUv:xt&&u(S.specularMap.channel),specularColorMapUv:j&&u(S.specularColorMap.channel),specularIntensityMapUv:I&&u(S.specularIntensityMap.channel),transmissionMapUv:rt&&u(S.transmissionMap.channel),thicknessMapUv:Q&&u(S.thicknessMap.channel),alphaMapUv:U&&u(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(bt||L),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!K.attributes.uv&&(ee||U),fog:!!st,useFog:S.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:d,skinning:H.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:jt,morphTextureStride:oe,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&G.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ct,decodeVideoTexture:ee&&S.map.isVideoTexture===!0&&xe.getTransfer(S.map.colorSpace)===Ie,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===tn,flipSided:S.side===cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:gt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&S.extensions.multiDraw===!0||Qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function _(S){let C=[];if(S.shaderID?C.push(S.shaderID):(C.push(S.customVertexShaderID),C.push(S.customFragmentShaderID)),S.defines!==void 0)for(let G in S.defines)C.push(G),C.push(S.defines[G]);return S.isRawShaderMaterial===!1&&(v(C,S),y(C,S),C.push(s.outputColorSpace)),C.push(S.customProgramCacheKey),C.join()}function v(S,C){S.push(C.precision),S.push(C.outputColorSpace),S.push(C.envMapMode),S.push(C.envMapCubeUVHeight),S.push(C.mapUv),S.push(C.alphaMapUv),S.push(C.lightMapUv),S.push(C.aoMapUv),S.push(C.bumpMapUv),S.push(C.normalMapUv),S.push(C.displacementMapUv),S.push(C.emissiveMapUv),S.push(C.metalnessMapUv),S.push(C.roughnessMapUv),S.push(C.anisotropyMapUv),S.push(C.clearcoatMapUv),S.push(C.clearcoatNormalMapUv),S.push(C.clearcoatRoughnessMapUv),S.push(C.iridescenceMapUv),S.push(C.iridescenceThicknessMapUv),S.push(C.sheenColorMapUv),S.push(C.sheenRoughnessMapUv),S.push(C.specularMapUv),S.push(C.specularColorMapUv),S.push(C.specularIntensityMapUv),S.push(C.transmissionMapUv),S.push(C.thicknessMapUv),S.push(C.combine),S.push(C.fogExp2),S.push(C.sizeAttenuation),S.push(C.morphTargetsCount),S.push(C.morphAttributeCount),S.push(C.numDirLights),S.push(C.numPointLights),S.push(C.numSpotLights),S.push(C.numSpotLightMaps),S.push(C.numHemiLights),S.push(C.numRectAreaLights),S.push(C.numDirLightShadows),S.push(C.numPointLightShadows),S.push(C.numSpotLightShadows),S.push(C.numSpotLightShadowsWithMaps),S.push(C.numLightProbes),S.push(C.shadowMapType),S.push(C.toneMapping),S.push(C.numClippingPlanes),S.push(C.numClipIntersection),S.push(C.depthPacking)}function y(S,C){a.disableAll(),C.supportsVertexTextures&&a.enable(0),C.instancing&&a.enable(1),C.instancingColor&&a.enable(2),C.instancingMorph&&a.enable(3),C.matcap&&a.enable(4),C.envMap&&a.enable(5),C.normalMapObjectSpace&&a.enable(6),C.normalMapTangentSpace&&a.enable(7),C.clearcoat&&a.enable(8),C.iridescence&&a.enable(9),C.alphaTest&&a.enable(10),C.vertexColors&&a.enable(11),C.vertexAlphas&&a.enable(12),C.vertexUv1s&&a.enable(13),C.vertexUv2s&&a.enable(14),C.vertexUv3s&&a.enable(15),C.vertexTangents&&a.enable(16),C.anisotropy&&a.enable(17),C.alphaHash&&a.enable(18),C.batching&&a.enable(19),C.dispersion&&a.enable(20),C.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reverseDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.alphaToCoverage&&a.enable(20),S.push(a.mask)}function E(S){let C=x[S.type],G;if(C){let k=Jn[C];G=kp.clone(k.uniforms)}else G=S.uniforms;return G}function w(S,C){let G;for(let k=0,H=f.length;k<H;k++){let st=f[k];if(st.cacheKey===C){G=st,++G.usedTimes;break}}return G===void 0&&(G=new W1(s,C,S,r),f.push(G)),G}function A(S){if(--S.usedTimes===0){let C=f.indexOf(S);f[C]=f[f.length-1],f.pop(),S.destroy()}}function P(S){l.remove(S)}function q(){l.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:E,acquireProgram:w,releaseProgram:A,releaseShaderCache:P,programs:f,dispose:q}}function Y1(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function K1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function ku(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Fu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(h,d,m,g,x,u){let p=s[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:m,groupOrder:g,renderOrder:h.renderOrder,z:x,group:u},s[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=m,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=u),t++,p}function a(h,d,m,g,x,u){let p=o(h,d,m,g,x,u);m.transmission>0?n.push(p):m.transparent===!0?i.push(p):e.push(p)}function l(h,d,m,g,x,u){let p=o(h,d,m,g,x,u);m.transmission>0?n.unshift(p):m.transparent===!0?i.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||K1),n.length>1&&n.sort(d||ku),i.length>1&&i.sort(d||ku)}function f(){for(let h=t,d=s.length;h<d;h++){let m=s[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:f,sort:c}}function $1(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Fu,s.set(n,[o])):i>=r.length?(o=new Fu,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Z1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Yt};break;case"SpotLight":e={position:new W,direction:new W,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new W,halfWidth:new W,halfHeight:new W};break}return s[t.id]=e,e}}}function J1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var j1=0;function Q1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function tx(s){let t=new Z1,e=J1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let i=new W,r=new ne,o=new ne;function a(c){let f=0,h=0,d=0;for(let q=0;q<9;q++)n.probe[q].set(0,0,0);let m=0,g=0,x=0,u=0,p=0,_=0,v=0,y=0,E=0,w=0,A=0;c.sort(Q1);for(let q=0,S=c.length;q<S;q++){let C=c[q],G=C.color,k=C.intensity,H=C.distance,st=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=G.r*k,h+=G.g*k,d+=G.b*k;else if(C.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(C.sh.coefficients[K],k);A++}else if(C.isDirectionalLight){let K=t.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ft=C.shadow,it=e.get(C);it.shadowIntensity=ft.intensity,it.shadowBias=ft.bias,it.shadowNormalBias=ft.normalBias,it.shadowRadius=ft.radius,it.shadowMapSize=ft.mapSize,n.directionalShadow[m]=it,n.directionalShadowMap[m]=st,n.directionalShadowMatrix[m]=C.shadow.matrix,_++}n.directional[m]=K,m++}else if(C.isSpotLight){let K=t.get(C);K.position.setFromMatrixPosition(C.matrixWorld),K.color.copy(G).multiplyScalar(k),K.distance=H,K.coneCos=Math.cos(C.angle),K.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),K.decay=C.decay,n.spot[x]=K;let ft=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,ft.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[x]=ft.matrix,C.castShadow){let it=e.get(C);it.shadowIntensity=ft.intensity,it.shadowBias=ft.bias,it.shadowNormalBias=ft.normalBias,it.shadowRadius=ft.radius,it.shadowMapSize=ft.mapSize,n.spotShadow[x]=it,n.spotShadowMap[x]=st,y++}x++}else if(C.isRectAreaLight){let K=t.get(C);K.color.copy(G).multiplyScalar(k),K.halfWidth.set(C.width*.5,0,0),K.halfHeight.set(0,C.height*.5,0),n.rectArea[u]=K,u++}else if(C.isPointLight){let K=t.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity),K.distance=C.distance,K.decay=C.decay,C.castShadow){let ft=C.shadow,it=e.get(C);it.shadowIntensity=ft.intensity,it.shadowBias=ft.bias,it.shadowNormalBias=ft.normalBias,it.shadowRadius=ft.radius,it.shadowMapSize=ft.mapSize,it.shadowCameraNear=ft.camera.near,it.shadowCameraFar=ft.camera.far,n.pointShadow[g]=it,n.pointShadowMap[g]=st,n.pointShadowMatrix[g]=C.shadow.matrix,v++}n.point[g]=K,g++}else if(C.isHemisphereLight){let K=t.get(C);K.skyColor.copy(C.color).multiplyScalar(k),K.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[p]=K,p++}}u>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==m||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==u||P.hemiLength!==p||P.numDirectionalShadows!==_||P.numPointShadows!==v||P.numSpotShadows!==y||P.numSpotMaps!==E||P.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=u,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,P.directionalLength=m,P.pointLength=g,P.spotLength=x,P.rectAreaLength=u,P.hemiLength=p,P.numDirectionalShadows=_,P.numPointShadows=v,P.numSpotShadows=y,P.numSpotMaps=E,P.numLightProbes=A,n.version=j1++)}function l(c,f){let h=0,d=0,m=0,g=0,x=0,u=f.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let v=c[p];if(v.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(u),h++}else if(v.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(u),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(u),m++}else if(v.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(u),o.identity(),r.copy(v.matrixWorld),r.premultiply(u),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(u),d++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(u),x++}}}return{setup:a,setupView:l,state:n}}function Ou(s){let t=new tx(s),e=[],n=[];function i(f){c.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function l(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ex(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Ou(s),t.set(i,[a])):r>=o.length?(a=new Ou(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var sc=class extends Rn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rc=class extends Rn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ix=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function sx(s,t,e){let n=new Nr,i=new de,r=new de,o=new ve,a=new sc({depthPacking:Yd}),l=new rc,c={},f=e.maxTextureSize,h={[kn]:cn,[cn]:kn,[tn]:tn},d=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:nx,fragmentShader:ix}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new we;g.setAttribute("position",new ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new be(g,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rf;let p=this.type;this.render=function(w,A,P){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||w.length===0)return;let q=s.getRenderTarget(),S=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),G=s.state;G.setBlending(zi),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let k=p!==di&&this.type===di,H=p===di&&this.type!==di;for(let st=0,K=w.length;st<K;st++){let ft=w[st],it=ft.shadow;if(it===void 0){console.warn("THREE.WebGLShadowMap:",ft,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;i.copy(it.mapSize);let Rt=it.getFrameExtents();if(i.multiply(Rt),r.copy(it.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(r.x=Math.floor(f/Rt.x),i.x=r.x*Rt.x,it.mapSize.x=r.x),i.y>f&&(r.y=Math.floor(f/Rt.y),i.y=r.y*Rt.y,it.mapSize.y=r.y)),it.map===null||k===!0||H===!0){let St=this.type!==di?{minFilter:ln,magFilter:ln}:{};it.map!==null&&it.map.dispose(),it.map=new _i(i.x,i.y,St),it.map.texture.name=ft.name+".shadowMap",it.camera.updateProjectionMatrix()}s.setRenderTarget(it.map),s.clear();let yt=it.getViewportCount();for(let St=0;St<yt;St++){let jt=it.getViewport(St);o.set(r.x*jt.x,r.y*jt.y,r.x*jt.z,r.y*jt.w),G.viewport(o),it.updateMatrices(ft,St),n=it.getFrustum(),y(A,P,it.camera,ft,this.type)}it.isPointLightShadow!==!0&&this.type===di&&_(it,P),it.needsUpdate=!1}p=this.type,u.needsUpdate=!1,s.setRenderTarget(q,S,C)};function _(w,A){let P=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new _i(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(A,null,P,d,x,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(A,null,P,m,x,null)}function v(w,A,P,q){let S=null,C=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)S=C;else if(S=P.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let G=S.uuid,k=A.uuid,H=c[G];H===void 0&&(H={},c[G]=H);let st=H[k];st===void 0&&(st=S.clone(),H[k]=st,A.addEventListener("dispose",E)),S=st}if(S.visible=A.visible,S.wireframe=A.wireframe,q===di?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:h[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let G=s.properties.get(S);G.light=P}return S}function y(w,A,P,q,S){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===di)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let k=t.update(w),H=w.material;if(Array.isArray(H)){let st=k.groups;for(let K=0,ft=st.length;K<ft;K++){let it=st[K],Rt=H[it.materialIndex];if(Rt&&Rt.visible){let yt=v(w,Rt,q,S);w.onBeforeShadow(s,w,A,P,k,yt,it),s.renderBufferDirect(P,null,k,yt,w,it),w.onAfterShadow(s,w,A,P,k,yt,it)}}}else if(H.visible){let st=v(w,H,q,S);w.onBeforeShadow(s,w,A,P,k,st,null),s.renderBufferDirect(P,null,k,st,w,null),w.onAfterShadow(s,w,A,P,k,st,null)}}let G=w.children;for(let k=0,H=G.length;k<H;k++)y(G[k],A,P,q,S)}function E(w){w.target.removeEventListener("dispose",E);for(let P in c){let q=c[P],S=w.target.uuid;S in q&&(q[S].dispose(),delete q[S])}}}var rx={[ul]:fl,[dl]:gl,[pl]:xl,[zs]:ml,[fl]:ul,[gl]:dl,[xl]:pl,[ml]:zs};function ox(s){function t(){let I=!1,rt=new ve,Q=null,at=new ve(0,0,0,0);return{setMask:function(U){Q!==U&&!I&&(s.colorMask(U,U,U,U),Q=U)},setLocked:function(U){I=U},setClear:function(U,z,wt,gt,Ct){Ct===!0&&(U*=gt,z*=gt,wt*=gt),rt.set(U,z,wt,gt),at.equals(rt)===!1&&(s.clearColor(U,z,wt,gt),at.copy(rt))},reset:function(){I=!1,Q=null,at.set(-1,0,0,0)}}}function e(){let I=!1,rt=!1,Q=null,at=null,U=null;return{setReversed:function(z){rt=z},setTest:function(z){z?Lt(s.DEPTH_TEST):Ut(s.DEPTH_TEST)},setMask:function(z){Q!==z&&!I&&(s.depthMask(z),Q=z)},setFunc:function(z){if(rt&&(z=rx[z]),at!==z){switch(z){case ul:s.depthFunc(s.NEVER);break;case fl:s.depthFunc(s.ALWAYS);break;case dl:s.depthFunc(s.LESS);break;case zs:s.depthFunc(s.LEQUAL);break;case pl:s.depthFunc(s.EQUAL);break;case ml:s.depthFunc(s.GEQUAL);break;case gl:s.depthFunc(s.GREATER);break;case xl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}at=z}},setLocked:function(z){I=z},setClear:function(z){U!==z&&(s.clearDepth(z),U=z)},reset:function(){I=!1,Q=null,at=null,U=null}}}function n(){let I=!1,rt=null,Q=null,at=null,U=null,z=null,wt=null,gt=null,Ct=null;return{setTest:function(Pt){I||(Pt?Lt(s.STENCIL_TEST):Ut(s.STENCIL_TEST))},setMask:function(Pt){rt!==Pt&&!I&&(s.stencilMask(Pt),rt=Pt)},setFunc:function(Pt,Vt,se){(Q!==Pt||at!==Vt||U!==se)&&(s.stencilFunc(Pt,Vt,se),Q=Pt,at=Vt,U=se)},setOp:function(Pt,Vt,se){(z!==Pt||wt!==Vt||gt!==se)&&(s.stencilOp(Pt,Vt,se),z=Pt,wt=Vt,gt=se)},setLocked:function(Pt){I=Pt},setClear:function(Pt){Ct!==Pt&&(s.clearStencil(Pt),Ct=Pt)},reset:function(){I=!1,rt=null,Q=null,at=null,U=null,z=null,wt=null,gt=null,Ct=null}}}let i=new t,r=new e,o=new n,a=new WeakMap,l=new WeakMap,c={},f={},h=new WeakMap,d=[],m=null,g=!1,x=null,u=null,p=null,_=null,v=null,y=null,E=null,w=new Yt(0,0,0),A=0,P=!1,q=null,S=null,C=null,G=null,k=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),st=!1,K=0,ft=s.getParameter(s.VERSION);ft.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(ft)[1]),st=K>=1):ft.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(ft)[1]),st=K>=2);let it=null,Rt={},yt=s.getParameter(s.SCISSOR_BOX),St=s.getParameter(s.VIEWPORT),jt=new ve().fromArray(yt),oe=new ve().fromArray(St);function lt(I,rt,Q,at){let U=new Uint8Array(4),z=s.createTexture();s.bindTexture(I,z),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let wt=0;wt<Q;wt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(rt,0,s.RGBA,1,1,at,0,s.RGBA,s.UNSIGNED_BYTE,U):s.texImage2D(rt+wt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,U);return z}let Tt={};Tt[s.TEXTURE_2D]=lt(s.TEXTURE_2D,s.TEXTURE_2D,1),Tt[s.TEXTURE_CUBE_MAP]=lt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[s.TEXTURE_2D_ARRAY]=lt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Tt[s.TEXTURE_3D]=lt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Lt(s.DEPTH_TEST),r.setFunc(zs),et(!1),pt(Wh),Lt(s.CULL_FACE),D(zi);function Lt(I){c[I]!==!0&&(s.enable(I),c[I]=!0)}function Ut(I){c[I]!==!1&&(s.disable(I),c[I]=!1)}function $t(I,rt){return f[I]!==rt?(s.bindFramebuffer(I,rt),f[I]=rt,I===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=rt),I===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=rt),!0):!1}function Gt(I,rt){let Q=d,at=!1;if(I){Q=h.get(rt),Q===void 0&&(Q=[],h.set(rt,Q));let U=I.textures;if(Q.length!==U.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let z=0,wt=U.length;z<wt;z++)Q[z]=s.COLOR_ATTACHMENT0+z;Q.length=U.length,at=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,at=!0);at&&s.drawBuffers(Q)}function Qt(I){return m!==I?(s.useProgram(I),m=I,!0):!1}let ee={[hs]:s.FUNC_ADD,[_d]:s.FUNC_SUBTRACT,[yd]:s.FUNC_REVERSE_SUBTRACT};ee[Md]=s.MIN,ee[bd]=s.MAX;let Zt={[wd]:s.ZERO,[Sd]:s.ONE,[Td]:s.SRC_COLOR,[cl]:s.SRC_ALPHA,[Id]:s.SRC_ALPHA_SATURATE,[Cd]:s.DST_COLOR,[Ad]:s.DST_ALPHA,[Ed]:s.ONE_MINUS_SRC_COLOR,[hl]:s.ONE_MINUS_SRC_ALPHA,[Pd]:s.ONE_MINUS_DST_COLOR,[Rd]:s.ONE_MINUS_DST_ALPHA,[Ld]:s.CONSTANT_COLOR,[Dd]:s.ONE_MINUS_CONSTANT_COLOR,[Nd]:s.CONSTANT_ALPHA,[Ud]:s.ONE_MINUS_CONSTANT_ALPHA};function D(I,rt,Q,at,U,z,wt,gt,Ct,Pt){if(I===zi){g===!0&&(Ut(s.BLEND),g=!1);return}if(g===!1&&(Lt(s.BLEND),g=!0),I!==vd){if(I!==x||Pt!==P){if((u!==hs||v!==hs)&&(s.blendEquation(s.FUNC_ADD),u=hs,v=hs),Pt)switch(I){case ks:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vi:s.blendFunc(s.ONE,s.ONE);break;case Xh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ks:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vi:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Xh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}p=null,_=null,y=null,E=null,w.set(0,0,0),A=0,x=I,P=Pt}return}U=U||rt,z=z||Q,wt=wt||at,(rt!==u||U!==v)&&(s.blendEquationSeparate(ee[rt],ee[U]),u=rt,v=U),(Q!==p||at!==_||z!==y||wt!==E)&&(s.blendFuncSeparate(Zt[Q],Zt[at],Zt[z],Zt[wt]),p=Q,_=at,y=z,E=wt),(gt.equals(w)===!1||Ct!==A)&&(s.blendColor(gt.r,gt.g,gt.b,Ct),w.copy(gt),A=Ct),x=I,P=!1}function te(I,rt){I.side===tn?Ut(s.CULL_FACE):Lt(s.CULL_FACE);let Q=I.side===cn;rt&&(Q=!Q),et(Q),I.blending===ks&&I.transparent===!1?D(zi):D(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),i.setMask(I.colorWrite);let at=I.stencilWrite;o.setTest(at),at&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),kt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Lt(s.SAMPLE_ALPHA_TO_COVERAGE):Ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function et(I){q!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),q=I)}function pt(I){I!==gd?(Lt(s.CULL_FACE),I!==S&&(I===Wh?s.cullFace(s.BACK):I===xd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ut(s.CULL_FACE),S=I}function bt(I){I!==C&&(st&&s.lineWidth(I),C=I)}function kt(I,rt,Q){I?(Lt(s.POLYGON_OFFSET_FILL),(G!==rt||k!==Q)&&(s.polygonOffset(rt,Q),G=rt,k=Q)):Ut(s.POLYGON_OFFSET_FILL)}function N(I){I?Lt(s.SCISSOR_TEST):Ut(s.SCISSOR_TEST)}function b(I){I===void 0&&(I=s.TEXTURE0+H-1),it!==I&&(s.activeTexture(I),it=I)}function M(I,rt,Q){Q===void 0&&(it===null?Q=s.TEXTURE0+H-1:Q=it);let at=Rt[Q];at===void 0&&(at={type:void 0,texture:void 0},Rt[Q]=at),(at.type!==I||at.texture!==rt)&&(it!==Q&&(s.activeTexture(Q),it=Q),s.bindTexture(I,rt||Tt[I]),at.type=I,at.texture=rt)}function L(){let I=Rt[it];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function F(){try{s.compressedTexImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{s.compressedTexImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function O(){try{s.texSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Z(){try{s.texSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function V(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ct(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ut(){try{s.texStorage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{s.texStorage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function dt(){try{s.texImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ht(){try{s.texImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function mt(I){jt.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),jt.copy(I))}function ot(I){oe.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),oe.copy(I))}function Et(I,rt){let Q=l.get(rt);Q===void 0&&(Q=new WeakMap,l.set(rt,Q));let at=Q.get(I);at===void 0&&(at=s.getUniformBlockIndex(rt,I.name),Q.set(I,at))}function xt(I,rt){let at=l.get(rt).get(I);a.get(rt)!==at&&(s.uniformBlockBinding(rt,at,I.__bindingPointIndex),a.set(rt,at))}function j(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},it=null,Rt={},f={},h=new WeakMap,d=[],m=null,g=!1,x=null,u=null,p=null,_=null,v=null,y=null,E=null,w=new Yt(0,0,0),A=0,P=!1,q=null,S=null,C=null,G=null,k=null,jt.set(0,0,s.canvas.width,s.canvas.height),oe.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),o.reset()}return{buffers:{color:i,depth:r,stencil:o},enable:Lt,disable:Ut,bindFramebuffer:$t,drawBuffers:Gt,useProgram:Qt,setBlending:D,setMaterial:te,setFlipSided:et,setCullFace:pt,setLineWidth:bt,setPolygonOffset:kt,setScissorTest:N,activeTexture:b,bindTexture:M,unbindTexture:L,compressedTexImage2D:F,compressedTexImage3D:Y,texImage2D:dt,texImage3D:ht,updateUBOMapping:Et,uniformBlockBinding:xt,texStorage2D:ut,texStorage3D:tt,texSubImage2D:O,texSubImage3D:Z,compressedTexSubImage2D:V,compressedTexSubImage3D:ct,scissor:mt,viewport:ot,reset:j}}function Bu(s,t,e,n){let i=ax(n);switch(e){case uf:return s*t;case df:return s*t;case pf:return s*t*2;case Ac:return s*t/i.components*i.byteLength;case Rc:return s*t/i.components*i.byteLength;case mf:return s*t*2/i.components*i.byteLength;case Cc:return s*t*2/i.components*i.byteLength;case ff:return s*t*3/i.components*i.byteLength;case bn:return s*t*4/i.components*i.byteLength;case Pc:return s*t*4/i.components*i.byteLength;case Io:case Lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Do:case No:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ml:case wl:return Math.max(s,16)*Math.max(t,8)/4;case yl:case bl:return Math.max(s,8)*Math.max(t,8)/2;case Sl:case Tl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case El:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case kl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case zl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Uo:case Hl:case Vl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case gf:case Gl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Wl:case Xl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ax(s){switch(s){case vi:case lf:return{byteLength:1,components:1};case Ir:case cf:case Gr:return{byteLength:2,components:1};case Tc:case Ec:return{byteLength:2,components:4};case ds:case Sc:case Xn:return{byteLength:4,components:1};case hf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function lx(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,f=new WeakMap,h,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,M){return m?new OffscreenCanvas(b,M):Lr("canvas")}function x(b,M,L){let F=1,Y=N(b);if((Y.width>L||Y.height>L)&&(F=L/Math.max(Y.width,Y.height)),F<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let O=Math.floor(F*Y.width),Z=Math.floor(F*Y.height);h===void 0&&(h=g(O,Z));let V=M?g(O,Z):h;return V.width=O,V.height=Z,V.getContext("2d").drawImage(b,0,0,O,Z),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+O+"x"+Z+")."),V}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),b;return b}function u(b){return b.generateMipmaps&&b.minFilter!==ln&&b.minFilter!==an}function p(b){s.generateMipmap(b)}function _(b,M,L,F,Y=!1){if(b!==null){if(s[b]!==void 0)return s[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let O=M;if(M===s.RED&&(L===s.FLOAT&&(O=s.R32F),L===s.HALF_FLOAT&&(O=s.R16F),L===s.UNSIGNED_BYTE&&(O=s.R8)),M===s.RED_INTEGER&&(L===s.UNSIGNED_BYTE&&(O=s.R8UI),L===s.UNSIGNED_SHORT&&(O=s.R16UI),L===s.UNSIGNED_INT&&(O=s.R32UI),L===s.BYTE&&(O=s.R8I),L===s.SHORT&&(O=s.R16I),L===s.INT&&(O=s.R32I)),M===s.RG&&(L===s.FLOAT&&(O=s.RG32F),L===s.HALF_FLOAT&&(O=s.RG16F),L===s.UNSIGNED_BYTE&&(O=s.RG8)),M===s.RG_INTEGER&&(L===s.UNSIGNED_BYTE&&(O=s.RG8UI),L===s.UNSIGNED_SHORT&&(O=s.RG16UI),L===s.UNSIGNED_INT&&(O=s.RG32UI),L===s.BYTE&&(O=s.RG8I),L===s.SHORT&&(O=s.RG16I),L===s.INT&&(O=s.RG32I)),M===s.RGB_INTEGER&&(L===s.UNSIGNED_BYTE&&(O=s.RGB8UI),L===s.UNSIGNED_SHORT&&(O=s.RGB16UI),L===s.UNSIGNED_INT&&(O=s.RGB32UI),L===s.BYTE&&(O=s.RGB8I),L===s.SHORT&&(O=s.RGB16I),L===s.INT&&(O=s.RGB32I)),M===s.RGBA_INTEGER&&(L===s.UNSIGNED_BYTE&&(O=s.RGBA8UI),L===s.UNSIGNED_SHORT&&(O=s.RGBA16UI),L===s.UNSIGNED_INT&&(O=s.RGBA32UI),L===s.BYTE&&(O=s.RGBA8I),L===s.SHORT&&(O=s.RGBA16I),L===s.INT&&(O=s.RGBA32I)),M===s.RGB&&L===s.UNSIGNED_INT_5_9_9_9_REV&&(O=s.RGB9_E5),M===s.RGBA){let Z=Y?Fo:xe.getTransfer(F);L===s.FLOAT&&(O=s.RGBA32F),L===s.HALF_FLOAT&&(O=s.RGBA16F),L===s.UNSIGNED_BYTE&&(O=Z===Ie?s.SRGB8_ALPHA8:s.RGBA8),L===s.UNSIGNED_SHORT_4_4_4_4&&(O=s.RGBA4),L===s.UNSIGNED_SHORT_5_5_5_1&&(O=s.RGB5_A1)}return(O===s.R16F||O===s.R32F||O===s.RG16F||O===s.RG32F||O===s.RGBA16F||O===s.RGBA32F)&&t.get("EXT_color_buffer_float"),O}function v(b,M){let L;return b?M===null||M===ds||M===Gs?L=s.DEPTH24_STENCIL8:M===Xn?L=s.DEPTH32F_STENCIL8:M===Ir&&(L=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ds||M===Gs?L=s.DEPTH_COMPONENT24:M===Xn?L=s.DEPTH_COMPONENT32F:M===Ir&&(L=s.DEPTH_COMPONENT16),L}function y(b,M){return u(b)===!0||b.isFramebufferTexture&&b.minFilter!==ln&&b.minFilter!==an?Math.log2(Math.max(M.width,M.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?M.mipmaps.length:1}function E(b){let M=b.target;M.removeEventListener("dispose",E),A(M),M.isVideoTexture&&f.delete(M)}function w(b){let M=b.target;M.removeEventListener("dispose",w),q(M)}function A(b){let M=n.get(b);if(M.__webglInit===void 0)return;let L=b.source,F=d.get(L);if(F){let Y=F[M.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&P(b),Object.keys(F).length===0&&d.delete(L)}n.remove(b)}function P(b){let M=n.get(b);s.deleteTexture(M.__webglTexture);let L=b.source,F=d.get(L);delete F[M.__cacheKey],o.memory.textures--}function q(b){let M=n.get(b);if(b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(M.__webglFramebuffer[F]))for(let Y=0;Y<M.__webglFramebuffer[F].length;Y++)s.deleteFramebuffer(M.__webglFramebuffer[F][Y]);else s.deleteFramebuffer(M.__webglFramebuffer[F]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[F])}else{if(Array.isArray(M.__webglFramebuffer))for(let F=0;F<M.__webglFramebuffer.length;F++)s.deleteFramebuffer(M.__webglFramebuffer[F]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let F=0;F<M.__webglColorRenderbuffer.length;F++)M.__webglColorRenderbuffer[F]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[F]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let L=b.textures;for(let F=0,Y=L.length;F<Y;F++){let O=n.get(L[F]);O.__webglTexture&&(s.deleteTexture(O.__webglTexture),o.memory.textures--),n.remove(L[F])}n.remove(b)}let S=0;function C(){S=0}function G(){let b=S;return b>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+i.maxTextures),S+=1,b}function k(b){let M=[];return M.push(b.wrapS),M.push(b.wrapT),M.push(b.wrapR||0),M.push(b.magFilter),M.push(b.minFilter),M.push(b.anisotropy),M.push(b.internalFormat),M.push(b.format),M.push(b.type),M.push(b.generateMipmaps),M.push(b.premultiplyAlpha),M.push(b.flipY),M.push(b.unpackAlignment),M.push(b.colorSpace),M.join()}function H(b,M){let L=n.get(b);if(b.isVideoTexture&&bt(b),b.isRenderTargetTexture===!1&&b.version>0&&L.__version!==b.version){let F=b.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(L,b,M);return}}e.bindTexture(s.TEXTURE_2D,L.__webglTexture,s.TEXTURE0+M)}function st(b,M){let L=n.get(b);if(b.version>0&&L.__version!==b.version){oe(L,b,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,L.__webglTexture,s.TEXTURE0+M)}function K(b,M){let L=n.get(b);if(b.version>0&&L.__version!==b.version){oe(L,b,M);return}e.bindTexture(s.TEXTURE_3D,L.__webglTexture,s.TEXTURE0+M)}function ft(b,M){let L=n.get(b);if(b.version>0&&L.__version!==b.version){lt(L,b,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+M)}let it={[xi]:s.REPEAT,[mi]:s.CLAMP_TO_EDGE,[Pr]:s.MIRRORED_REPEAT},Rt={[ln]:s.NEAREST,[wc]:s.NEAREST_MIPMAP_NEAREST,[Ns]:s.NEAREST_MIPMAP_LINEAR,[an]:s.LINEAR,[Er]:s.LINEAR_MIPMAP_NEAREST,[Un]:s.LINEAR_MIPMAP_LINEAR},yt={[$d]:s.NEVER,[ep]:s.ALWAYS,[Zd]:s.LESS,[_f]:s.LEQUAL,[Jd]:s.EQUAL,[tp]:s.GEQUAL,[jd]:s.GREATER,[Qd]:s.NOTEQUAL};function St(b,M){if(M.type===Xn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===an||M.magFilter===Er||M.magFilter===Ns||M.magFilter===Un||M.minFilter===an||M.minFilter===Er||M.minFilter===Ns||M.minFilter===Un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(b,s.TEXTURE_WRAP_S,it[M.wrapS]),s.texParameteri(b,s.TEXTURE_WRAP_T,it[M.wrapT]),(b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY)&&s.texParameteri(b,s.TEXTURE_WRAP_R,it[M.wrapR]),s.texParameteri(b,s.TEXTURE_MAG_FILTER,Rt[M.magFilter]),s.texParameteri(b,s.TEXTURE_MIN_FILTER,Rt[M.minFilter]),M.compareFunction&&(s.texParameteri(b,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(b,s.TEXTURE_COMPARE_FUNC,yt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ln||M.minFilter!==Ns&&M.minFilter!==Un||M.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let L=t.get("EXT_texture_filter_anisotropic");s.texParameterf(b,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function jt(b,M){let L=!1;b.__webglInit===void 0&&(b.__webglInit=!0,M.addEventListener("dispose",E));let F=M.source,Y=d.get(F);Y===void 0&&(Y={},d.set(F,Y));let O=k(M);if(O!==b.__cacheKey){Y[O]===void 0&&(Y[O]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,L=!0),Y[O].usedTimes++;let Z=Y[b.__cacheKey];Z!==void 0&&(Y[b.__cacheKey].usedTimes--,Z.usedTimes===0&&P(M)),b.__cacheKey=O,b.__webglTexture=Y[O].texture}return L}function oe(b,M,L){let F=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(F=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(F=s.TEXTURE_3D);let Y=jt(b,M),O=M.source;e.bindTexture(F,b.__webglTexture,s.TEXTURE0+L);let Z=n.get(O);if(O.version!==Z.__version||Y===!0){e.activeTexture(s.TEXTURE0+L);let V=xe.getPrimaries(xe.workingColorSpace),ct=M.colorSpace===jn?null:xe.getPrimaries(M.colorSpace),ut=M.colorSpace===jn||V===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let tt=x(M.image,!1,i.maxTextureSize);tt=kt(M,tt);let dt=r.convert(M.format,M.colorSpace),ht=r.convert(M.type),mt=_(M.internalFormat,dt,ht,M.colorSpace,M.isVideoTexture);St(F,M);let ot,Et=M.mipmaps,xt=M.isVideoTexture!==!0,j=Z.__version===void 0||Y===!0,I=O.dataReady,rt=y(M,tt);if(M.isDepthTexture)mt=v(M.format===Ws,M.type),j&&(xt?e.texStorage2D(s.TEXTURE_2D,1,mt,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,mt,tt.width,tt.height,0,dt,ht,null));else if(M.isDataTexture)if(Et.length>0){xt&&j&&e.texStorage2D(s.TEXTURE_2D,rt,mt,Et[0].width,Et[0].height);for(let Q=0,at=Et.length;Q<at;Q++)ot=Et[Q],xt?I&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,ot.width,ot.height,dt,ht,ot.data):e.texImage2D(s.TEXTURE_2D,Q,mt,ot.width,ot.height,0,dt,ht,ot.data);M.generateMipmaps=!1}else xt?(j&&e.texStorage2D(s.TEXTURE_2D,rt,mt,tt.width,tt.height),I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,tt.width,tt.height,dt,ht,tt.data)):e.texImage2D(s.TEXTURE_2D,0,mt,tt.width,tt.height,0,dt,ht,tt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){xt&&j&&e.texStorage3D(s.TEXTURE_2D_ARRAY,rt,mt,Et[0].width,Et[0].height,tt.depth);for(let Q=0,at=Et.length;Q<at;Q++)if(ot=Et[Q],M.format!==bn)if(dt!==null)if(xt){if(I)if(M.layerUpdates.size>0){let U=Bu(ot.width,ot.height,M.format,M.type);for(let z of M.layerUpdates){let wt=ot.data.subarray(z*U/ot.data.BYTES_PER_ELEMENT,(z+1)*U/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,z,ot.width,ot.height,1,dt,wt,0,0)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,ot.width,ot.height,tt.depth,dt,ot.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,mt,ot.width,ot.height,tt.depth,0,ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?I&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,ot.width,ot.height,tt.depth,dt,ht,ot.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Q,mt,ot.width,ot.height,tt.depth,0,dt,ht,ot.data)}else{xt&&j&&e.texStorage2D(s.TEXTURE_2D,rt,mt,Et[0].width,Et[0].height);for(let Q=0,at=Et.length;Q<at;Q++)ot=Et[Q],M.format!==bn?dt!==null?xt?I&&e.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,ot.width,ot.height,dt,ot.data):e.compressedTexImage2D(s.TEXTURE_2D,Q,mt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?I&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,ot.width,ot.height,dt,ht,ot.data):e.texImage2D(s.TEXTURE_2D,Q,mt,ot.width,ot.height,0,dt,ht,ot.data)}else if(M.isDataArrayTexture)if(xt){if(j&&e.texStorage3D(s.TEXTURE_2D_ARRAY,rt,mt,tt.width,tt.height,tt.depth),I)if(M.layerUpdates.size>0){let Q=Bu(tt.width,tt.height,M.format,M.type);for(let at of M.layerUpdates){let U=tt.data.subarray(at*Q/tt.data.BYTES_PER_ELEMENT,(at+1)*Q/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,at,tt.width,tt.height,1,dt,ht,U)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,dt,ht,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,mt,tt.width,tt.height,tt.depth,0,dt,ht,tt.data);else if(M.isData3DTexture)xt?(j&&e.texStorage3D(s.TEXTURE_3D,rt,mt,tt.width,tt.height,tt.depth),I&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,dt,ht,tt.data)):e.texImage3D(s.TEXTURE_3D,0,mt,tt.width,tt.height,tt.depth,0,dt,ht,tt.data);else if(M.isFramebufferTexture){if(j)if(xt)e.texStorage2D(s.TEXTURE_2D,rt,mt,tt.width,tt.height);else{let Q=tt.width,at=tt.height;for(let U=0;U<rt;U++)e.texImage2D(s.TEXTURE_2D,U,mt,Q,at,0,dt,ht,null),Q>>=1,at>>=1}}else if(Et.length>0){if(xt&&j){let Q=N(Et[0]);e.texStorage2D(s.TEXTURE_2D,rt,mt,Q.width,Q.height)}for(let Q=0,at=Et.length;Q<at;Q++)ot=Et[Q],xt?I&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,dt,ht,ot):e.texImage2D(s.TEXTURE_2D,Q,mt,dt,ht,ot);M.generateMipmaps=!1}else if(xt){if(j){let Q=N(tt);e.texStorage2D(s.TEXTURE_2D,rt,mt,Q.width,Q.height)}I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,ht,tt)}else e.texImage2D(s.TEXTURE_2D,0,mt,dt,ht,tt);u(M)&&p(F),Z.__version=O.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function lt(b,M,L){if(M.image.length!==6)return;let F=jt(b,M),Y=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,b.__webglTexture,s.TEXTURE0+L);let O=n.get(Y);if(Y.version!==O.__version||F===!0){e.activeTexture(s.TEXTURE0+L);let Z=xe.getPrimaries(xe.workingColorSpace),V=M.colorSpace===jn?null:xe.getPrimaries(M.colorSpace),ct=M.colorSpace===jn||Z===V?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let ut=M.isCompressedTexture||M.image[0].isCompressedTexture,tt=M.image[0]&&M.image[0].isDataTexture,dt=[];for(let at=0;at<6;at++)!ut&&!tt?dt[at]=x(M.image[at],!0,i.maxCubemapSize):dt[at]=tt?M.image[at].image:M.image[at],dt[at]=kt(M,dt[at]);let ht=dt[0],mt=r.convert(M.format,M.colorSpace),ot=r.convert(M.type),Et=_(M.internalFormat,mt,ot,M.colorSpace),xt=M.isVideoTexture!==!0,j=O.__version===void 0||F===!0,I=Y.dataReady,rt=y(M,ht);St(s.TEXTURE_CUBE_MAP,M);let Q;if(ut){xt&&j&&e.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Et,ht.width,ht.height);for(let at=0;at<6;at++){Q=dt[at].mipmaps;for(let U=0;U<Q.length;U++){let z=Q[U];M.format!==bn?mt!==null?xt?I&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,U,0,0,z.width,z.height,mt,z.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,U,Et,z.width,z.height,0,z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,U,0,0,z.width,z.height,mt,ot,z.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,U,Et,z.width,z.height,0,mt,ot,z.data)}}}else{if(Q=M.mipmaps,xt&&j){Q.length>0&&rt++;let at=N(dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Et,at.width,at.height)}for(let at=0;at<6;at++)if(tt){xt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,dt[at].width,dt[at].height,mt,ot,dt[at].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Et,dt[at].width,dt[at].height,0,mt,ot,dt[at].data);for(let U=0;U<Q.length;U++){let wt=Q[U].image[at].image;xt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,U+1,0,0,wt.width,wt.height,mt,ot,wt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,U+1,Et,wt.width,wt.height,0,mt,ot,wt.data)}}else{xt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,mt,ot,dt[at]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Et,mt,ot,dt[at]);for(let U=0;U<Q.length;U++){let z=Q[U];xt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,U+1,0,0,mt,ot,z.image[at]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,U+1,Et,mt,ot,z.image[at])}}}u(M)&&p(s.TEXTURE_CUBE_MAP),O.__version=Y.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function Tt(b,M,L,F,Y,O){let Z=r.convert(L.format,L.colorSpace),V=r.convert(L.type),ct=_(L.internalFormat,Z,V,L.colorSpace);if(!n.get(M).__hasExternalTextures){let tt=Math.max(1,M.width>>O),dt=Math.max(1,M.height>>O);Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?e.texImage3D(Y,O,ct,tt,dt,M.depth,0,Z,V,null):e.texImage2D(Y,O,ct,tt,dt,0,Z,V,null)}e.bindFramebuffer(s.FRAMEBUFFER,b),pt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,F,Y,n.get(L).__webglTexture,0,et(M)):(Y===s.TEXTURE_2D||Y>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,F,Y,n.get(L).__webglTexture,O),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Lt(b,M,L){if(s.bindRenderbuffer(s.RENDERBUFFER,b),M.depthBuffer){let F=M.depthTexture,Y=F&&F.isDepthTexture?F.type:null,O=v(M.stencilBuffer,Y),Z=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,V=et(M);pt(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,V,O,M.width,M.height):L?s.renderbufferStorageMultisample(s.RENDERBUFFER,V,O,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,O,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,b)}else{let F=M.textures;for(let Y=0;Y<F.length;Y++){let O=F[Y],Z=r.convert(O.format,O.colorSpace),V=r.convert(O.type),ct=_(O.internalFormat,Z,V,O.colorSpace),ut=et(M);L&&pt(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,ct,M.width,M.height):pt(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut,ct,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ct,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ut(b,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,b),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),H(M.depthTexture,0);let F=n.get(M.depthTexture).__webglTexture,Y=et(M);if(M.depthTexture.format===Fs)pt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,F,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,F,0);else if(M.depthTexture.format===Ws)pt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,F,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,F,0);else throw new Error("Unknown depthTexture format")}function $t(b){let M=n.get(b),L=b.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==b.depthTexture){let F=b.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),F){let Y=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,F.removeEventListener("dispose",Y)};F.addEventListener("dispose",Y),M.__depthDisposeCallback=Y}M.__boundDepthTexture=F}if(b.depthTexture&&!M.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");Ut(M.__webglFramebuffer,b)}else if(L){M.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[F]),M.__webglDepthbuffer[F]===void 0)M.__webglDepthbuffer[F]=s.createRenderbuffer(),Lt(M.__webglDepthbuffer[F],b,!1);else{let Y=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,O=M.__webglDepthbuffer[F];s.bindRenderbuffer(s.RENDERBUFFER,O),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,O)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),Lt(M.__webglDepthbuffer,b,!1);else{let F=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,F,s.RENDERBUFFER,Y)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Gt(b,M,L){let F=n.get(b);M!==void 0&&Tt(F.__webglFramebuffer,b,b.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),L!==void 0&&$t(b)}function Qt(b){let M=b.texture,L=n.get(b),F=n.get(M);b.addEventListener("dispose",w);let Y=b.textures,O=b.isWebGLCubeRenderTarget===!0,Z=Y.length>1;if(Z||(F.__webglTexture===void 0&&(F.__webglTexture=s.createTexture()),F.__version=M.version,o.memory.textures++),O){L.__webglFramebuffer=[];for(let V=0;V<6;V++)if(M.mipmaps&&M.mipmaps.length>0){L.__webglFramebuffer[V]=[];for(let ct=0;ct<M.mipmaps.length;ct++)L.__webglFramebuffer[V][ct]=s.createFramebuffer()}else L.__webglFramebuffer[V]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){L.__webglFramebuffer=[];for(let V=0;V<M.mipmaps.length;V++)L.__webglFramebuffer[V]=s.createFramebuffer()}else L.__webglFramebuffer=s.createFramebuffer();if(Z)for(let V=0,ct=Y.length;V<ct;V++){let ut=n.get(Y[V]);ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture(),o.memory.textures++)}if(b.samples>0&&pt(b)===!1){L.__webglMultisampledFramebuffer=s.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let V=0;V<Y.length;V++){let ct=Y[V];L.__webglColorRenderbuffer[V]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,L.__webglColorRenderbuffer[V]);let ut=r.convert(ct.format,ct.colorSpace),tt=r.convert(ct.type),dt=_(ct.internalFormat,ut,tt,ct.colorSpace,b.isXRRenderTarget===!0),ht=et(b);s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,dt,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+V,s.RENDERBUFFER,L.__webglColorRenderbuffer[V])}s.bindRenderbuffer(s.RENDERBUFFER,null),b.depthBuffer&&(L.__webglDepthRenderbuffer=s.createRenderbuffer(),Lt(L.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(O){e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture),St(s.TEXTURE_CUBE_MAP,M);for(let V=0;V<6;V++)if(M.mipmaps&&M.mipmaps.length>0)for(let ct=0;ct<M.mipmaps.length;ct++)Tt(L.__webglFramebuffer[V][ct],b,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+V,ct);else Tt(L.__webglFramebuffer[V],b,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);u(M)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Z){for(let V=0,ct=Y.length;V<ct;V++){let ut=Y[V],tt=n.get(ut);e.bindTexture(s.TEXTURE_2D,tt.__webglTexture),St(s.TEXTURE_2D,ut),Tt(L.__webglFramebuffer,b,ut,s.COLOR_ATTACHMENT0+V,s.TEXTURE_2D,0),u(ut)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let V=s.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(V=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(V,F.__webglTexture),St(V,M),M.mipmaps&&M.mipmaps.length>0)for(let ct=0;ct<M.mipmaps.length;ct++)Tt(L.__webglFramebuffer[ct],b,M,s.COLOR_ATTACHMENT0,V,ct);else Tt(L.__webglFramebuffer,b,M,s.COLOR_ATTACHMENT0,V,0);u(M)&&p(V),e.unbindTexture()}b.depthBuffer&&$t(b)}function ee(b){let M=b.textures;for(let L=0,F=M.length;L<F;L++){let Y=M[L];if(u(Y)){let O=b.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Z=n.get(Y).__webglTexture;e.bindTexture(O,Z),p(O),e.unbindTexture()}}}let Zt=[],D=[];function te(b){if(b.samples>0){if(pt(b)===!1){let M=b.textures,L=b.width,F=b.height,Y=s.COLOR_BUFFER_BIT,O=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=n.get(b),V=M.length>1;if(V)for(let ct=0;ct<M.length;ct++)e.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Z.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Z.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Z.__webglFramebuffer);for(let ct=0;ct<M.length;ct++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Y|=s.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Y|=s.STENCIL_BUFFER_BIT)),V){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Z.__webglColorRenderbuffer[ct]);let ut=n.get(M[ct]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ut,0)}s.blitFramebuffer(0,0,L,F,0,0,L,F,Y,s.NEAREST),l===!0&&(Zt.length=0,D.length=0,Zt.push(s.COLOR_ATTACHMENT0+ct),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Zt.push(O),D.push(O),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Zt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),V)for(let ct=0;ct<M.length;ct++){e.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,Z.__webglColorRenderbuffer[ct]);let ut=n.get(M[ct]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Z.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,ut,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Z.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){let M=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function et(b){return Math.min(i.maxSamples,b.samples)}function pt(b){let M=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function bt(b){let M=o.render.frame;f.get(b)!==M&&(f.set(b,M),b.update())}function kt(b,M){let L=b.colorSpace,F=b.format,Y=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||L!==Je&&L!==jn&&(xe.getTransfer(L)===Ie?(F!==bn||Y!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),M}function N(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=C,this.setTexture2D=H,this.setTexture2DArray=st,this.setTexture3D=K,this.setTextureCube=ft,this.rebindTextures=Gt,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=pt}function cx(s,t){function e(n,i=jn){let r,o=xe.getTransfer(i);if(n===vi)return s.UNSIGNED_BYTE;if(n===Tc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ec)return s.UNSIGNED_SHORT_5_5_5_1;if(n===hf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===lf)return s.BYTE;if(n===cf)return s.SHORT;if(n===Ir)return s.UNSIGNED_SHORT;if(n===Sc)return s.INT;if(n===ds)return s.UNSIGNED_INT;if(n===Xn)return s.FLOAT;if(n===Gr)return s.HALF_FLOAT;if(n===uf)return s.ALPHA;if(n===ff)return s.RGB;if(n===bn)return s.RGBA;if(n===df)return s.LUMINANCE;if(n===pf)return s.LUMINANCE_ALPHA;if(n===Fs)return s.DEPTH_COMPONENT;if(n===Ws)return s.DEPTH_STENCIL;if(n===Ac)return s.RED;if(n===Rc)return s.RED_INTEGER;if(n===mf)return s.RG;if(n===Cc)return s.RG_INTEGER;if(n===Pc)return s.RGBA_INTEGER;if(n===Io||n===Lo||n===Do||n===No)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===Ml||n===bl||n===wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===Tl||n===El)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===Tl)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===El)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===kl||n===Fl||n===Ol||n===Bl||n===zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uo||n===Hl||n===Vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Uo)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gf||n===Gl||n===Wl||n===Xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var oc=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ze=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},hx={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let u=e.getJointPose(x,n),p=this._getHandJoint(c,x);u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=u.radius),p.visible=u!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=f.position.distanceTo(h.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fx=`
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

}`,ac=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new $e,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:ux,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Js(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lc=class extends Gi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,d=null,m=null,g=null,x=new ac,u=e.getContextAttributes(),p=null,_=null,v=[],y=[],E=new de,w=null,A=new Ve;A.layers.enable(1),A.viewport=new ve;let P=new Ve;P.layers.enable(2),P.viewport=new ve;let q=[A,P],S=new oc;S.layers.enable(1),S.layers.enable(2);let C=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let Tt=v[lt];return Tt===void 0&&(Tt=new Cr,v[lt]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(lt){let Tt=v[lt];return Tt===void 0&&(Tt=new Cr,v[lt]=Tt),Tt.getGripSpace()},this.getHand=function(lt){let Tt=v[lt];return Tt===void 0&&(Tt=new Cr,v[lt]=Tt),Tt.getHandSpace()};function k(lt){let Tt=y.indexOf(lt.inputSource);if(Tt===-1)return;let Lt=v[Tt];Lt!==void 0&&(Lt.update(lt.inputSource,lt.frame,c||o),Lt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function H(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",st);for(let lt=0;lt<v.length;lt++){let Tt=y[lt];Tt!==null&&(y[lt]=null,v[lt].disconnect(Tt))}C=null,G=null,x.reset(),t.setRenderTarget(p),m=null,d=null,h=null,i=null,_=null,oe.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){a=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(lt){c=lt},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(lt){if(i=lt,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",H),i.addEventListener("inputsourceschange",st),u.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),i.renderState.layers===void 0){let Tt={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,e,Tt),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new _i(m.framebufferWidth,m.framebufferHeight,{format:bn,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:u.stencil})}else{let Tt=null,Lt=null,Ut=null;u.depth&&(Ut=u.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=u.stencil?Ws:Fs,Lt=u.stencil?Gs:ds);let $t={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:r};h=new XRWebGLBinding(i,e),d=h.createProjectionLayer($t),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new _i(d.textureWidth,d.textureHeight,{format:bn,type:vi,depthTexture:new Yo(d.textureWidth,d.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:u.stencil,colorSpace:t.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),oe.setContext(i),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function st(lt){for(let Tt=0;Tt<lt.removed.length;Tt++){let Lt=lt.removed[Tt],Ut=y.indexOf(Lt);Ut>=0&&(y[Ut]=null,v[Ut].disconnect(Lt))}for(let Tt=0;Tt<lt.added.length;Tt++){let Lt=lt.added[Tt],Ut=y.indexOf(Lt);if(Ut===-1){for(let Gt=0;Gt<v.length;Gt++)if(Gt>=y.length){y.push(Lt),Ut=Gt;break}else if(y[Gt]===null){y[Gt]=Lt,Ut=Gt;break}if(Ut===-1)break}let $t=v[Ut];$t&&$t.connect(Lt)}}let K=new W,ft=new W;function it(lt,Tt,Lt){K.setFromMatrixPosition(Tt.matrixWorld),ft.setFromMatrixPosition(Lt.matrixWorld);let Ut=K.distanceTo(ft),$t=Tt.projectionMatrix.elements,Gt=Lt.projectionMatrix.elements,Qt=$t[14]/($t[10]-1),ee=$t[14]/($t[10]+1),Zt=($t[9]+1)/$t[5],D=($t[9]-1)/$t[5],te=($t[8]-1)/$t[0],et=(Gt[8]+1)/Gt[0],pt=Qt*te,bt=Qt*et,kt=Ut/(-te+et),N=kt*-te;if(Tt.matrixWorld.decompose(lt.position,lt.quaternion,lt.scale),lt.translateX(N),lt.translateZ(kt),lt.matrixWorld.compose(lt.position,lt.quaternion,lt.scale),lt.matrixWorldInverse.copy(lt.matrixWorld).invert(),$t[10]===-1)lt.projectionMatrix.copy(Tt.projectionMatrix),lt.projectionMatrixInverse.copy(Tt.projectionMatrixInverse);else{let b=Qt+kt,M=ee+kt,L=pt-N,F=bt+(Ut-N),Y=Zt*ee/M*b,O=D*ee/M*b;lt.projectionMatrix.makePerspective(L,F,Y,O,b,M),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert()}}function Rt(lt,Tt){Tt===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(Tt.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(i===null)return;let Tt=lt.near,Lt=lt.far;x.texture!==null&&(x.depthNear>0&&(Tt=x.depthNear),x.depthFar>0&&(Lt=x.depthFar)),S.near=P.near=A.near=Tt,S.far=P.far=A.far=Lt,(C!==S.near||G!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,G=S.far);let Ut=lt.parent,$t=S.cameras;Rt(S,Ut);for(let Gt=0;Gt<$t.length;Gt++)Rt($t[Gt],Ut);$t.length===2?it(S,A,P):S.projectionMatrix.copy(A.projectionMatrix),yt(lt,S,Ut)};function yt(lt,Tt,Lt){Lt===null?lt.matrix.copy(Tt.matrixWorld):(lt.matrix.copy(Lt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(Tt.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(Tt.projectionMatrix),lt.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Ys*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(lt){l=lt,d!==null&&(d.fixedFoveation=lt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=lt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let St=null;function jt(lt,Tt){if(f=Tt.getViewerPose(c||o),g=Tt,f!==null){let Lt=f.views;m!==null&&(t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_));let Ut=!1;Lt.length!==S.cameras.length&&(S.cameras.length=0,Ut=!0);for(let Gt=0;Gt<Lt.length;Gt++){let Qt=Lt[Gt],ee=null;if(m!==null)ee=m.getViewport(Qt);else{let D=h.getViewSubImage(d,Qt);ee=D.viewport,Gt===0&&(t.setRenderTargetTextures(_,D.colorTexture,d.ignoreDepthValues?void 0:D.depthStencilTexture),t.setRenderTarget(_))}let Zt=q[Gt];Zt===void 0&&(Zt=new Ve,Zt.layers.enable(Gt),Zt.viewport=new ve,q[Gt]=Zt),Zt.matrix.fromArray(Qt.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Qt.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(ee.x,ee.y,ee.width,ee.height),Gt===0&&(S.matrix.copy(Zt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Ut===!0&&S.cameras.push(Zt)}let $t=i.enabledFeatures;if($t&&$t.includes("depth-sensing")){let Gt=h.getDepthInformation(Lt[0]);Gt&&Gt.isValid&&Gt.texture&&x.init(t,Gt,i.renderState)}}for(let Lt=0;Lt<v.length;Lt++){let Ut=y[Lt],$t=v[Lt];Ut!==null&&$t!==void 0&&$t.update(Ut,Tt,c||o)}St&&St(lt,Tt),Tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Tt}),g=null}let oe=new Sf;oe.setAnimationLoop(jt),this.setAnimationLoop=function(lt){St=lt},this.dispose=function(){}}},ls=new xn,dx=new ne;function px(s,t){function e(u,p){u.matrixAutoUpdate===!0&&u.updateMatrix(),p.value.copy(u.matrix)}function n(u,p){p.color.getRGB(u.fogColor.value,wf(s)),p.isFog?(u.fogNear.value=p.near,u.fogFar.value=p.far):p.isFogExp2&&(u.fogDensity.value=p.density)}function i(u,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(u,p):p.isMeshToonMaterial?(r(u,p),h(u,p)):p.isMeshPhongMaterial?(r(u,p),f(u,p)):p.isMeshStandardMaterial?(r(u,p),d(u,p),p.isMeshPhysicalMaterial&&m(u,p,y)):p.isMeshMatcapMaterial?(r(u,p),g(u,p)):p.isMeshDepthMaterial?r(u,p):p.isMeshDistanceMaterial?(r(u,p),x(u,p)):p.isMeshNormalMaterial?r(u,p):p.isLineBasicMaterial?(o(u,p),p.isLineDashedMaterial&&a(u,p)):p.isPointsMaterial?l(u,p,_,v):p.isSpriteMaterial?c(u,p):p.isShadowMaterial?(u.color.value.copy(p.color),u.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(u,p){u.opacity.value=p.opacity,p.color&&u.diffuse.value.copy(p.color),p.emissive&&u.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(u.map.value=p.map,e(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,e(p.alphaMap,u.alphaMapTransform)),p.bumpMap&&(u.bumpMap.value=p.bumpMap,e(p.bumpMap,u.bumpMapTransform),u.bumpScale.value=p.bumpScale,p.side===cn&&(u.bumpScale.value*=-1)),p.normalMap&&(u.normalMap.value=p.normalMap,e(p.normalMap,u.normalMapTransform),u.normalScale.value.copy(p.normalScale),p.side===cn&&u.normalScale.value.negate()),p.displacementMap&&(u.displacementMap.value=p.displacementMap,e(p.displacementMap,u.displacementMapTransform),u.displacementScale.value=p.displacementScale,u.displacementBias.value=p.displacementBias),p.emissiveMap&&(u.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,u.emissiveMapTransform)),p.specularMap&&(u.specularMap.value=p.specularMap,e(p.specularMap,u.specularMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest);let _=t.get(p),v=_.envMap,y=_.envMapRotation;v&&(u.envMap.value=v,ls.copy(y),ls.x*=-1,ls.y*=-1,ls.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),u.envMapRotation.value.setFromMatrix4(dx.makeRotationFromEuler(ls)),u.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=p.reflectivity,u.ior.value=p.ior,u.refractionRatio.value=p.refractionRatio),p.lightMap&&(u.lightMap.value=p.lightMap,u.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,u.lightMapTransform)),p.aoMap&&(u.aoMap.value=p.aoMap,u.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,u.aoMapTransform))}function o(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,p.map&&(u.map.value=p.map,e(p.map,u.mapTransform))}function a(u,p){u.dashSize.value=p.dashSize,u.totalSize.value=p.dashSize+p.gapSize,u.scale.value=p.scale}function l(u,p,_,v){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.size.value=p.size*_,u.scale.value=v*.5,p.map&&(u.map.value=p.map,e(p.map,u.uvTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,e(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function c(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.rotation.value=p.rotation,p.map&&(u.map.value=p.map,e(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,e(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function f(u,p){u.specular.value.copy(p.specular),u.shininess.value=Math.max(p.shininess,1e-4)}function h(u,p){p.gradientMap&&(u.gradientMap.value=p.gradientMap)}function d(u,p){u.metalness.value=p.metalness,p.metalnessMap&&(u.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,u.metalnessMapTransform)),u.roughness.value=p.roughness,p.roughnessMap&&(u.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,u.roughnessMapTransform)),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)}function m(u,p,_){u.ior.value=p.ior,p.sheen>0&&(u.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),u.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(u.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,u.sheenColorMapTransform)),p.sheenRoughnessMap&&(u.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,u.sheenRoughnessMapTransform))),p.clearcoat>0&&(u.clearcoat.value=p.clearcoat,u.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(u.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,u.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(u.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&u.clearcoatNormalScale.value.negate())),p.dispersion>0&&(u.dispersion.value=p.dispersion),p.iridescence>0&&(u.iridescence.value=p.iridescence,u.iridescenceIOR.value=p.iridescenceIOR,u.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(u.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,u.iridescenceMapTransform)),p.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),p.transmission>0&&(u.transmission.value=p.transmission,u.transmissionSamplerMap.value=_.texture,u.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(u.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,u.transmissionMapTransform)),u.thickness.value=p.thickness,p.thicknessMap&&(u.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=p.attenuationDistance,u.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(u.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(u.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=p.specularIntensity,u.specularColor.value.copy(p.specularColor),p.specularColorMap&&(u.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,u.specularColorMapTransform)),p.specularIntensityMap&&(u.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,u.specularIntensityMapTransform))}function g(u,p){p.matcap&&(u.matcap.value=p.matcap)}function x(u,p){let _=t.get(p).light;u.referencePosition.value.setFromMatrixPosition(_.matrixWorld),u.nearDistance.value=_.shadow.camera.near,u.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function mx(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function c(_,v){let y=i[_.id];y===void 0&&(g(_),y=f(_),i[_.id]=y,_.addEventListener("dispose",u));let E=v.program;n.updateUBOMapping(_,E);let w=t.render.frame;r[_.id]!==w&&(d(_),r[_.id]=w)}function f(_){let v=h();_.__bindingPointIndex=v;let y=s.createBuffer(),E=_.__size,w=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,E,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,y),y}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=i[_.id],y=_.uniforms,E=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let w=0,A=y.length;w<A;w++){let P=Array.isArray(y[w])?y[w]:[y[w]];for(let q=0,S=P.length;q<S;q++){let C=P[q];if(m(C,w,q,E)===!0){let G=C.__offset,k=Array.isArray(C.value)?C.value:[C.value],H=0;for(let st=0;st<k.length;st++){let K=k[st],ft=x(K);typeof K=="number"||typeof K=="boolean"?(C.__data[0]=K,s.bufferSubData(s.UNIFORM_BUFFER,G+H,C.__data)):K.isMatrix3?(C.__data[0]=K.elements[0],C.__data[1]=K.elements[1],C.__data[2]=K.elements[2],C.__data[3]=0,C.__data[4]=K.elements[3],C.__data[5]=K.elements[4],C.__data[6]=K.elements[5],C.__data[7]=0,C.__data[8]=K.elements[6],C.__data[9]=K.elements[7],C.__data[10]=K.elements[8],C.__data[11]=0):(K.toArray(C.__data,H),H+=ft.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,G,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(_,v,y,E){let w=_.value,A=v+"_"+y;if(E[A]===void 0)return typeof w=="number"||typeof w=="boolean"?E[A]=w:E[A]=w.clone(),!0;{let P=E[A];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return E[A]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(_){let v=_.uniforms,y=0,E=16;for(let A=0,P=v.length;A<P;A++){let q=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,C=q.length;S<C;S++){let G=q[S],k=Array.isArray(G.value)?G.value:[G.value];for(let H=0,st=k.length;H<st;H++){let K=k[H],ft=x(K),it=y%E,Rt=it%ft.boundary,yt=it+Rt;y+=Rt,yt!==0&&E-yt<ft.storage&&(y+=E-yt),G.__data=new Float32Array(ft.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=y,y+=ft.storage}}}let w=y%E;return w>0&&(y+=E-w),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function u(_){let v=_.target;v.removeEventListener("dispose",u);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var Ko=class{constructor(t={}){let{canvas:e=vp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,u=null,p=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=Hi,this.toneMappingExposure=1;let v=this,y=!1,E=0,w=0,A=null,P=-1,q=null,S=new ve,C=new ve,G=null,k=new Yt(0),H=0,st=e.width,K=e.height,ft=1,it=null,Rt=null,yt=new ve(0,0,st,K),St=new ve(0,0,st,K),jt=!1,oe=new Nr,lt=!1,Tt=!1,Lt=new ne,Ut=new ne,$t=new W,Gt=new ve,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function Zt(){return A===null?ft:1}let D=n;function te(R,B){return e.getContext(R,B)}try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Mc}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",z,!1),D===null){let B="webgl2";if(D=te(B,R),D===null)throw te(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let et,pt,bt,kt,N,b,M,L,F,Y,O,Z,V,ct,ut,tt,dt,ht,mt,ot,Et,xt,j,I;function rt(){et=new Ig(D),et.init(),xt=new cx(D,et),pt=new Tg(D,et,t,xt),bt=new ox(D),pt.reverseDepthBuffer&&bt.buffers.depth.setReversed(!0),kt=new Ng(D),N=new Y1,b=new lx(D,et,bt,N,pt,xt,kt),M=new Ag(v),L=new Pg(v),F=new Hp(D),j=new wg(D,F),Y=new Lg(D,F,kt,j),O=new kg(D,Y,F,kt),mt=new Ug(D,pt,b),tt=new Eg(N),Z=new q1(v,M,L,et,pt,j,tt),V=new px(v,N),ct=new $1,ut=new ex(et),ht=new bg(v,M,L,bt,O,d,l),dt=new sx(v,O,pt),I=new mx(D,kt,pt,bt),ot=new Sg(D,et,kt),Et=new Dg(D,et,kt),kt.programs=Z.programs,v.capabilities=pt,v.extensions=et,v.properties=N,v.renderLists=ct,v.shadowMap=dt,v.state=bt,v.info=kt}rt();let Q=new lc(v,D);this.xr=Q,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=et.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=et.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(R){R!==void 0&&(ft=R,this.setSize(st,K,!1))},this.getSize=function(R){return R.set(st,K)},this.setSize=function(R,B,$=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}st=R,K=B,e.width=Math.floor(R*ft),e.height=Math.floor(B*ft),$===!0&&(e.style.width=R+"px",e.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(st*ft,K*ft).floor()},this.setDrawingBufferSize=function(R,B,$){st=R,K=B,ft=$,e.width=Math.floor(R*$),e.height=Math.floor(B*$),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(S)},this.getViewport=function(R){return R.copy(yt)},this.setViewport=function(R,B,$,J){R.isVector4?yt.set(R.x,R.y,R.z,R.w):yt.set(R,B,$,J),bt.viewport(S.copy(yt).multiplyScalar(ft).round())},this.getScissor=function(R){return R.copy(St)},this.setScissor=function(R,B,$,J){R.isVector4?St.set(R.x,R.y,R.z,R.w):St.set(R,B,$,J),bt.scissor(C.copy(St).multiplyScalar(ft).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(R){bt.setScissorTest(jt=R)},this.setOpaqueSort=function(R){it=R},this.setTransparentSort=function(R){Rt=R},this.getClearColor=function(R){return R.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor.apply(ht,arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha.apply(ht,arguments)},this.clear=function(R=!0,B=!0,$=!0){let J=0;if(R){let X=!1;if(A!==null){let vt=A.texture.format;X=vt===Pc||vt===Cc||vt===Rc}if(X){let vt=A.texture.type,It=vt===vi||vt===ds||vt===Ir||vt===Gs||vt===Tc||vt===Ec,Ft=ht.getClearColor(),Ot=ht.getClearAlpha(),Jt=Ft.r,qt=Ft.g,_t=Ft.b;It?(m[0]=Jt,m[1]=qt,m[2]=_t,m[3]=Ot,D.clearBufferuiv(D.COLOR,0,m)):(g[0]=Jt,g[1]=qt,g[2]=_t,g[3]=Ot,D.clearBufferiv(D.COLOR,0,g))}else J|=D.COLOR_BUFFER_BIT}B&&(J|=D.DEPTH_BUFFER_BIT,D.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),$&&(J|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",z,!1),ct.dispose(),ut.dispose(),N.dispose(),M.dispose(),L.dispose(),O.dispose(),j.dispose(),I.dispose(),Z.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",pe),Q.removeEventListener("sessionend",qe),Ae.stop()};function at(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let R=kt.autoReset,B=dt.enabled,$=dt.autoUpdate,J=dt.needsUpdate,X=dt.type;rt(),kt.autoReset=R,dt.enabled=B,dt.autoUpdate=$,dt.needsUpdate=J,dt.type=X}function z(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function wt(R){let B=R.target;B.removeEventListener("dispose",wt),gt(B)}function gt(R){Ct(R),N.remove(R)}function Ct(R){let B=N.get(R).programs;B!==void 0&&(B.forEach(function($){Z.releaseProgram($)}),R.isShaderMaterial&&Z.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,$,J,X,vt){B===null&&(B=Qt);let It=X.isMesh&&X.matrixWorld.determinant()<0,Ft=Mt(R,B,$,J,X);bt.setMaterial(J,It);let Ot=$.index,Jt=1;if(J.wireframe===!0){if(Ot=Y.getWireframeAttribute($),Ot===void 0)return;Jt=2}let qt=$.drawRange,_t=$.attributes.position,Ht=qt.start*Jt,Bt=(qt.start+qt.count)*Jt;vt!==null&&(Ht=Math.max(Ht,vt.start*Jt),Bt=Math.min(Bt,(vt.start+vt.count)*Jt)),Ot!==null?(Ht=Math.max(Ht,0),Bt=Math.min(Bt,Ot.count)):_t!=null&&(Ht=Math.max(Ht,0),Bt=Math.min(Bt,_t.count));let Kt=Bt-Ht;if(Kt<0||Kt===1/0)return;j.setup(X,J,Ft,$,Ot);let he,ae=ot;if(Ot!==null&&(he=F.get(Ot),ae=Et,ae.setIndex(he)),X.isMesh)J.wireframe===!0?(bt.setLineWidth(J.wireframeLinewidth*Zt()),ae.setMode(D.LINES)):ae.setMode(D.TRIANGLES);else if(X.isLine){let Xt=J.linewidth;Xt===void 0&&(Xt=1),bt.setLineWidth(Xt*Zt()),X.isLineSegments?ae.setMode(D.LINES):X.isLineLoop?ae.setMode(D.LINE_LOOP):ae.setMode(D.LINE_STRIP)}else X.isPoints?ae.setMode(D.POINTS):X.isSprite&&ae.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ae.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ae.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Xt=X._multiDrawStarts,He=X._multiDrawCounts,ge=X._multiDrawCount,dn=Ot?F.get(Ot).bytesPerElement:1,Li=N.get(J).currentProgram.getUniforms();for(let pn=0;pn<ge;pn++)Li.setValue(D,"_gl_DrawID",pn),ae.render(Xt[pn]/dn,He[pn])}else if(X.isInstancedMesh)ae.renderInstances(Ht,Kt,X.count);else if($.isInstancedBufferGeometry){let Xt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,He=Math.min($.instanceCount,Xt);ae.renderInstances(Ht,Kt,He)}else ae.render(Ht,Kt)};function Pt(R,B,$){R.transparent===!0&&R.side===tn&&R.forceSinglePass===!1?(R.side=cn,R.needsUpdate=!0,Qe(R,B,$),R.side=kn,R.needsUpdate=!0,Qe(R,B,$),R.side=tn):Qe(R,B,$)}this.compile=function(R,B,$=null){$===null&&($=R),u=ut.get($),u.init(B),_.push(u),$.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(u.pushLight(X),X.castShadow&&u.pushShadow(X))}),R!==$&&R.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(u.pushLight(X),X.castShadow&&u.pushShadow(X))}),u.setupLights();let J=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let vt=X.material;if(vt)if(Array.isArray(vt))for(let It=0;It<vt.length;It++){let Ft=vt[It];Pt(Ft,$,X),J.add(Ft)}else Pt(vt,$,X),J.add(vt)}),_.pop(),u=null,J},this.compileAsync=function(R,B,$=null){let J=this.compile(R,B,$);return new Promise(X=>{function vt(){if(J.forEach(function(It){N.get(It).currentProgram.isReady()&&J.delete(It)}),J.size===0){X(R);return}setTimeout(vt,10)}et.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Vt=null;function se(R){Vt&&Vt(R)}function pe(){Ae.stop()}function qe(){Ae.start()}let Ae=new Sf;Ae.setAnimationLoop(se),typeof self<"u"&&Ae.setContext(self),this.setAnimationLoop=function(R){Vt=R,Q.setAnimationLoop(R),R===null?Ae.stop():Ae.start()},Q.addEventListener("sessionstart",pe),Q.addEventListener("sessionend",qe),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(B),B=Q.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,B,A),u=ut.get(R,_.length),u.init(B),_.push(u),Ut.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),oe.setFromProjectionMatrix(Ut),Tt=this.localClippingEnabled,lt=tt.init(this.clippingPlanes,Tt),x=ct.get(R,p.length),x.init(),p.push(x),Q.enabled===!0&&Q.isPresenting===!0){let vt=v.xr.getDepthSensingMesh();vt!==null&&ke(vt,B,-1/0,v.sortObjects)}ke(R,B,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(it,Rt),ee=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,ee&&ht.addToRenderList(x,R),this.info.render.frame++,lt===!0&&tt.beginShadows();let $=u.state.shadowsArray;dt.render($,R,B),lt===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=x.opaque,X=x.transmissive;if(u.setupLights(),B.isArrayCamera){let vt=B.cameras;if(X.length>0)for(let It=0,Ft=vt.length;It<Ft;It++){let Ot=vt[It];Te(J,X,R,Ot)}ee&&ht.render(R);for(let It=0,Ft=vt.length;It<Ft;It++){let Ot=vt[It];Se(x,R,Ot,Ot.viewport)}}else X.length>0&&Te(J,X,R,B),ee&&ht.render(R),Se(x,R,B);A!==null&&(b.updateMultisampleRenderTarget(A),b.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(v,R,B),j.resetDefaultState(),P=-1,q=null,_.pop(),_.length>0?(u=_[_.length-1],lt===!0&&tt.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function ke(R,B,$,J){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)u.pushLight(R),R.castShadow&&u.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||oe.intersectsSprite(R)){J&&Gt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ut);let It=O.update(R),Ft=R.material;Ft.visible&&x.push(R,It,Ft,$,Gt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||oe.intersectsObject(R))){let It=O.update(R),Ft=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Gt.copy(R.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Gt.copy(It.boundingSphere.center)),Gt.applyMatrix4(R.matrixWorld).applyMatrix4(Ut)),Array.isArray(Ft)){let Ot=It.groups;for(let Jt=0,qt=Ot.length;Jt<qt;Jt++){let _t=Ot[Jt],Ht=Ft[_t.materialIndex];Ht&&Ht.visible&&x.push(R,It,Ht,$,Gt.z,_t)}}else Ft.visible&&x.push(R,It,Ft,$,Gt.z,null)}}let vt=R.children;for(let It=0,Ft=vt.length;It<Ft;It++)ke(vt[It],B,$,J)}function Se(R,B,$,J){let X=R.opaque,vt=R.transmissive,It=R.transparent;u.setupLightsView($),lt===!0&&tt.setGlobalState(v.clippingPlanes,$),J&&bt.viewport(S.copy(J)),X.length>0&&Oe(X,B,$),vt.length>0&&Oe(vt,B,$),It.length>0&&Oe(It,B,$),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Te(R,B,$,J){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[J.id]===void 0&&(u.state.transmissionRenderTarget[J.id]=new _i(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Gr:vi,minFilter:Un,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let vt=u.state.transmissionRenderTarget[J.id],It=J.viewport||S;vt.setSize(It.z,It.w);let Ft=v.getRenderTarget();v.setRenderTarget(vt),v.getClearColor(k),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),ee&&ht.render($);let Ot=v.toneMapping;v.toneMapping=Hi;let Jt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),u.setupLightsView(J),lt===!0&&tt.setGlobalState(v.clippingPlanes,J),Oe(R,$,J),b.updateMultisampleRenderTarget(vt),b.updateRenderTargetMipmap(vt),et.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let _t=0,Ht=B.length;_t<Ht;_t++){let Bt=B[_t],Kt=Bt.object,he=Bt.geometry,ae=Bt.material,Xt=Bt.group;if(ae.side===tn&&Kt.layers.test(J.layers)){let He=ae.side;ae.side=cn,ae.needsUpdate=!0,Ye(Kt,$,J,he,ae,Xt),ae.side=He,ae.needsUpdate=!0,qt=!0}}qt===!0&&(b.updateMultisampleRenderTarget(vt),b.updateRenderTargetMipmap(vt))}v.setRenderTarget(Ft),v.setClearColor(k,H),Jt!==void 0&&(J.viewport=Jt),v.toneMapping=Ot}function Oe(R,B,$){let J=B.isScene===!0?B.overrideMaterial:null;for(let X=0,vt=R.length;X<vt;X++){let It=R[X],Ft=It.object,Ot=It.geometry,Jt=J===null?It.material:J,qt=It.group;Ft.layers.test($.layers)&&Ye(Ft,B,$,Ot,Jt,qt)}}function Ye(R,B,$,J,X,vt){R.onBeforeRender(v,B,$,J,X,vt),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(v,B,$,J,R,vt),X.transparent===!0&&X.side===tn&&X.forceSinglePass===!1?(X.side=cn,X.needsUpdate=!0,v.renderBufferDirect($,B,J,X,R,vt),X.side=kn,X.needsUpdate=!0,v.renderBufferDirect($,B,J,X,R,vt),X.side=tn):v.renderBufferDirect($,B,J,X,R,vt),R.onAfterRender(v,B,$,J,X,vt)}function Qe(R,B,$){B.isScene!==!0&&(B=Qt);let J=N.get(R),X=u.state.lights,vt=u.state.shadowsArray,It=X.state.version,Ft=Z.getParameters(R,X.state,vt,B,$),Ot=Z.getProgramCacheKey(Ft),Jt=J.programs;J.environment=R.isMeshStandardMaterial?B.environment:null,J.fog=B.fog,J.envMap=(R.isMeshStandardMaterial?L:M).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Jt===void 0&&(R.addEventListener("dispose",wt),Jt=new Map,J.programs=Jt);let qt=Jt.get(Ot);if(qt!==void 0){if(J.currentProgram===qt&&J.lightsStateVersion===It)return fn(R,Ft),qt}else Ft.uniforms=Z.getUniforms(R),R.onBeforeCompile(Ft,v),qt=Z.acquireProgram(Ft,Ot),Jt.set(Ot,qt),J.uniforms=Ft.uniforms;let _t=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(_t.clippingPlanes=tt.uniform),fn(R,Ft),J.needsLights=Nt(R),J.lightsStateVersion=It,J.needsLights&&(_t.ambientLightColor.value=X.state.ambient,_t.lightProbe.value=X.state.probe,_t.directionalLights.value=X.state.directional,_t.directionalLightShadows.value=X.state.directionalShadow,_t.spotLights.value=X.state.spot,_t.spotLightShadows.value=X.state.spotShadow,_t.rectAreaLights.value=X.state.rectArea,_t.ltc_1.value=X.state.rectAreaLTC1,_t.ltc_2.value=X.state.rectAreaLTC2,_t.pointLights.value=X.state.point,_t.pointLightShadows.value=X.state.pointShadow,_t.hemisphereLights.value=X.state.hemi,_t.directionalShadowMap.value=X.state.directionalShadowMap,_t.directionalShadowMatrix.value=X.state.directionalShadowMatrix,_t.spotShadowMap.value=X.state.spotShadowMap,_t.spotLightMatrix.value=X.state.spotLightMatrix,_t.spotLightMap.value=X.state.spotLightMap,_t.pointShadowMap.value=X.state.pointShadowMap,_t.pointShadowMatrix.value=X.state.pointShadowMatrix),J.currentProgram=qt,J.uniformsList=null,qt}function un(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=Bs.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function fn(R,B){let $=N.get(R);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function Mt(R,B,$,J,X){B.isScene!==!0&&(B=Qt),b.resetTextureUnits();let vt=B.fog,It=J.isMeshStandardMaterial?B.environment:null,Ft=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Je,Ot=(J.isMeshStandardMaterial?L:M).get(J.envMap||It),Jt=J.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,qt=!!$.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),_t=!!$.morphAttributes.position,Ht=!!$.morphAttributes.normal,Bt=!!$.morphAttributes.color,Kt=Hi;J.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Kt=v.toneMapping);let he=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ae=he!==void 0?he.length:0,Xt=N.get(J),He=u.state.lights;if(lt===!0&&(Tt===!0||R!==q)){let _n=R===q&&J.id===P;tt.setState(J,R,_n)}let ge=!1;J.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==He.state.version||Xt.outputColorSpace!==Ft||X.isBatchedMesh&&Xt.batching===!1||!X.isBatchedMesh&&Xt.batching===!0||X.isBatchedMesh&&Xt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Xt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Xt.instancing===!1||!X.isInstancedMesh&&Xt.instancing===!0||X.isSkinnedMesh&&Xt.skinning===!1||!X.isSkinnedMesh&&Xt.skinning===!0||X.isInstancedMesh&&Xt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Xt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Xt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Xt.instancingMorph===!1&&X.morphTexture!==null||Xt.envMap!==Ot||J.fog===!0&&Xt.fog!==vt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==tt.numPlanes||Xt.numIntersection!==tt.numIntersection)||Xt.vertexAlphas!==Jt||Xt.vertexTangents!==qt||Xt.morphTargets!==_t||Xt.morphNormals!==Ht||Xt.morphColors!==Bt||Xt.toneMapping!==Kt||Xt.morphTargetsCount!==ae)&&(ge=!0):(ge=!0,Xt.__version=J.version);let dn=Xt.currentProgram;ge===!0&&(dn=Qe(J,B,X));let Li=!1,pn=!1,dr=!1,Pe=dn.getUniforms(),Zn=Xt.uniforms;if(bt.useProgram(dn.program)&&(Li=!0,pn=!0,dr=!0),J.id!==P&&(P=J.id,pn=!0),Li||q!==R){pt.reverseDepthBuffer?(Lt.copy(R.projectionMatrix),yp(Lt),Mp(Lt),Pe.setValue(D,"projectionMatrix",Lt)):Pe.setValue(D,"projectionMatrix",R.projectionMatrix),Pe.setValue(D,"viewMatrix",R.matrixWorldInverse);let _n=Pe.map.cameraPosition;_n!==void 0&&_n.setValue(D,$t.setFromMatrixPosition(R.matrixWorld)),pt.logarithmicDepthBuffer&&Pe.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Pe.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),q!==R&&(q=R,pn=!0,dr=!0)}if(X.isSkinnedMesh){Pe.setOptional(D,X,"bindMatrix"),Pe.setOptional(D,X,"bindMatrixInverse");let _n=X.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Pe.setValue(D,"boneTexture",_n.boneTexture,b))}X.isBatchedMesh&&(Pe.setOptional(D,X,"batchingTexture"),Pe.setValue(D,"batchingTexture",X._matricesTexture,b),Pe.setOptional(D,X,"batchingIdTexture"),Pe.setValue(D,"batchingIdTexture",X._indirectTexture,b),Pe.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&Pe.setValue(D,"batchingColorTexture",X._colorsTexture,b));let pr=$.morphAttributes;if((pr.position!==void 0||pr.normal!==void 0||pr.color!==void 0)&&mt.update(X,$,dn),(pn||Xt.receiveShadow!==X.receiveShadow)&&(Xt.receiveShadow=X.receiveShadow,Pe.setValue(D,"receiveShadow",X.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Zn.envMap.value=Ot,Zn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&B.environment!==null&&(Zn.envMapIntensity.value=B.environmentIntensity),pn&&(Pe.setValue(D,"toneMappingExposure",v.toneMappingExposure),Xt.needsLights&&At(Zn,dr),vt&&J.fog===!0&&V.refreshFogUniforms(Zn,vt),V.refreshMaterialUniforms(Zn,J,ft,K,u.state.transmissionRenderTarget[R.id]),Bs.upload(D,un(Xt),Zn,b)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Bs.upload(D,un(Xt),Zn,b),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Pe.setValue(D,"center",X.center),Pe.setValue(D,"modelViewMatrix",X.modelViewMatrix),Pe.setValue(D,"normalMatrix",X.normalMatrix),Pe.setValue(D,"modelMatrix",X.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let _n=J.uniformsGroups;for(let es=0,yn=_n.length;es<yn;es++){let mr=_n[es];I.update(mr,dn),I.bind(mr,dn)}}return dn}function At(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function Nt(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,B,$){N.get(R.texture).__webglTexture=B,N.get(R.depthTexture).__webglTexture=$;let J=N.get(R);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=$===void 0,J.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,B){let $=N.get(R);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,$=0){A=R,E=B,w=$;let J=!0,X=null,vt=!1,It=!1;if(R){let Ot=N.get(R);if(Ot.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(D.FRAMEBUFFER,null),J=!1;else if(Ot.__webglFramebuffer===void 0)b.setupRenderTarget(R);else if(Ot.__hasExternalTextures)b.rebindTextures(R,N.get(R.texture).__webglTexture,N.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let _t=R.depthTexture;if(Ot.__boundDepthTexture!==_t){if(_t!==null&&N.has(_t)&&(R.width!==_t.image.width||R.height!==_t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(R)}}let Jt=R.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(It=!0);let qt=N.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[B])?X=qt[B][$]:X=qt[B],vt=!0):R.samples>0&&b.useMultisampledRTT(R)===!1?X=N.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?X=qt[$]:X=qt,S.copy(R.viewport),C.copy(R.scissor),G=R.scissorTest}else S.copy(yt).multiplyScalar(ft).floor(),C.copy(St).multiplyScalar(ft).floor(),G=jt;if(bt.bindFramebuffer(D.FRAMEBUFFER,X)&&J&&bt.drawBuffers(R,X),bt.viewport(S),bt.scissor(C),bt.setScissorTest(G),vt){let Ot=N.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ot.__webglTexture,$)}else if(It){let Ot=N.get(R.texture),Jt=B||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ot.__webglTexture,$||0,Jt)}P=-1},this.readRenderTargetPixels=function(R,B,$,J,X,vt,It){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=N.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(Ft=Ft[It]),Ft){bt.bindFramebuffer(D.FRAMEBUFFER,Ft);try{let Ot=R.texture,Jt=Ot.format,qt=Ot.type;if(!pt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-J&&$>=0&&$<=R.height-X&&D.readPixels(B,$,J,X,xt.convert(Jt),xt.convert(qt),vt)}finally{let Ot=A!==null?N.get(A).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(R,B,$,J,X,vt,It){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=N.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(Ft=Ft[It]),Ft){let Ot=R.texture,Jt=Ot.format,qt=Ot.type;if(!pt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=R.width-J&&$>=0&&$<=R.height-X){bt.bindFramebuffer(D.FRAMEBUFFER,Ft);let _t=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,_t),D.bufferData(D.PIXEL_PACK_BUFFER,vt.byteLength,D.STREAM_READ),D.readPixels(B,$,J,X,xt.convert(Jt),xt.convert(qt),0);let Ht=A!==null?N.get(A).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,Ht);let Bt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await _p(D,Bt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,_t),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,vt),D.deleteBuffer(_t),D.deleteSync(Bt),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,B=null,$=0){R.isTexture!==!0&&(ko("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,R=arguments[1]);let J=Math.pow(2,-$),X=Math.floor(R.image.width*J),vt=Math.floor(R.image.height*J),It=B!==null?B.x:0,Ft=B!==null?B.y:0;b.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,It,Ft,X,vt),bt.unbindTexture()},this.copyTextureToTexture=function(R,B,$=null,J=null,X=0){R.isTexture!==!0&&(ko("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,R=arguments[1],B=arguments[2],X=arguments[3]||0,$=null);let vt,It,Ft,Ot,Jt,qt;$!==null?(vt=$.max.x-$.min.x,It=$.max.y-$.min.y,Ft=$.min.x,Ot=$.min.y):(vt=R.image.width,It=R.image.height,Ft=0,Ot=0),J!==null?(Jt=J.x,qt=J.y):(Jt=0,qt=0);let _t=xt.convert(B.format),Ht=xt.convert(B.type);b.setTexture2D(B,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);let Bt=D.getParameter(D.UNPACK_ROW_LENGTH),Kt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),he=D.getParameter(D.UNPACK_SKIP_PIXELS),ae=D.getParameter(D.UNPACK_SKIP_ROWS),Xt=D.getParameter(D.UNPACK_SKIP_IMAGES),He=R.isCompressedTexture?R.mipmaps[X]:R.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,He.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,He.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ft),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ot),R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,X,Jt,qt,vt,It,_t,Ht,He.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,X,Jt,qt,He.width,He.height,_t,He.data):D.texSubImage2D(D.TEXTURE_2D,X,Jt,qt,vt,It,_t,Ht,He),D.pixelStorei(D.UNPACK_ROW_LENGTH,Bt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Kt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,he),D.pixelStorei(D.UNPACK_SKIP_ROWS,ae),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Xt),X===0&&B.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),bt.unbindTexture()},this.copyTextureToTexture3D=function(R,B,$=null,J=null,X=0){R.isTexture!==!0&&(ko("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,J=arguments[1]||null,R=arguments[2],B=arguments[3],X=arguments[4]||0);let vt,It,Ft,Ot,Jt,qt,_t,Ht,Bt,Kt=R.isCompressedTexture?R.mipmaps[X]:R.image;$!==null?(vt=$.max.x-$.min.x,It=$.max.y-$.min.y,Ft=$.max.z-$.min.z,Ot=$.min.x,Jt=$.min.y,qt=$.min.z):(vt=Kt.width,It=Kt.height,Ft=Kt.depth,Ot=0,Jt=0,qt=0),J!==null?(_t=J.x,Ht=J.y,Bt=J.z):(_t=0,Ht=0,Bt=0);let he=xt.convert(B.format),ae=xt.convert(B.type),Xt;if(B.isData3DTexture)b.setTexture3D(B,0),Xt=D.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)b.setTexture2DArray(B,0),Xt=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);let He=D.getParameter(D.UNPACK_ROW_LENGTH),ge=D.getParameter(D.UNPACK_IMAGE_HEIGHT),dn=D.getParameter(D.UNPACK_SKIP_PIXELS),Li=D.getParameter(D.UNPACK_SKIP_ROWS),pn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Kt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Kt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ot),D.pixelStorei(D.UNPACK_SKIP_ROWS,Jt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,qt),R.isDataTexture||R.isData3DTexture?D.texSubImage3D(Xt,X,_t,Ht,Bt,vt,It,Ft,he,ae,Kt.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Xt,X,_t,Ht,Bt,vt,It,Ft,he,Kt.data):D.texSubImage3D(Xt,X,_t,Ht,Bt,vt,It,Ft,he,ae,Kt),D.pixelStorei(D.UNPACK_ROW_LENGTH,He),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ge),D.pixelStorei(D.UNPACK_SKIP_PIXELS,dn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Li),D.pixelStorei(D.UNPACK_SKIP_IMAGES,pn),X===0&&B.generateMipmaps&&D.generateMipmap(Xt),bt.unbindTexture()},this.initRenderTarget=function(R){N.get(R).__webglFramebuffer===void 0&&b.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?b.setTextureCube(R,0):R.isData3DTexture?b.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?b.setTexture2DArray(R,0):b.setTexture2D(R,0),bt.unbindTexture()},this.resetState=function(){E=0,w=0,A=null,bt.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Ic?"display-p3":"srgb",e.unpackColorSpace=xe.workingColorSpace===fa?"display-p3":"srgb"}};var Ur=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},kr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ql,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new W,Fr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Wn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Wn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Wn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Wn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),i=Me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),i=Me(i,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var zu=new W,Hu=new ve,Vu=new ve,gx=new W,Gu=new ne,So=new W,sl=new An,Wu=new ne,rl=new $s,tr=class extends be{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yh,this.bindMatrix=new ne,this.bindMatrixInverse=new ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,So),this.boundingBox.expandByPoint(So)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,So),this.boundingSphere.expandByPoint(So)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sl.copy(this.boundingSphere),sl.applyMatrix4(i),t.ray.intersectsSphere(sl)!==!1&&(Wu.copy(i).invert(),rl.copy(t.ray).applyMatrix4(Wu),!(this.boundingBox!==null&&rl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,rl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ve,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Yh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Hu.fromBufferAttribute(i.attributes.skinIndex,t),Vu.fromBufferAttribute(i.attributes.skinWeight,t),zu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Vu.getComponent(r);if(o!==0){let a=Hu.getComponent(r);Gu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(gx.copy(zu).applyMatrix4(Gu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},ps=class extends De{constructor(){super(),this.isBone=!0,this.type="Bone"}},$o=class extends $e{constructor(t=null,e=1,n=1,i,r,o,a,l,c=ln,f=ln,h,d){super(null,o,a,l,c,f,i,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xu=new ne,xx=new ne,er=class s{constructor(t=[],e=[]){this.uuid=qn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ne)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ne;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:xx;Xu.multiplyMatrices(a,e[r]),Xu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new $o(e,t,t,bn,Xn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ps),this.bones.push(o),this.boneInverses.push(new ne().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},ms=class extends ce{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ds=new ne,qu=new ne,To=[],Yu=new Fn,vx=new ne,Mr=new be,br=new An,Pn=class extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,vx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),Yu.copy(t.boundingBox).applyMatrix4(Ds),this.boundingBox.union(Yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),br.copy(t.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),t.ray.intersectsSphere(br)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ds),qu.multiplyMatrices(n,Ds),Mr.matrixWorld=qu,Mr.raycast(t,To);for(let o=0,a=To.length;o<a;o++){let l=To[o];l.instanceId=r,l.object=this,e.push(l)}To.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new $o(new Float32Array(i*this.count),i,this.count,Ac,Xn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Or=class extends Rn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Zo=new W,Jo=new W,Ku=new ne,wr=new $s,Eo=new An,ol=new W,$u=new W,nr=class extends De{constructor(t=new we,e=new Or){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Zo.fromBufferAttribute(e,i-1),Jo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Zo.distanceTo(Jo);t.setAttribute("lineDistance",new _e(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(i),Eo.radius+=r,t.ray.intersectsSphere(Eo)===!1)return;Ku.copy(i).invert(),wr.copy(t.ray).applyMatrix4(Ku);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){let m=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=m,u=g-1;x<u;x+=c){let p=f.getX(x),_=f.getX(x+1),v=Ao(this,t,wr,l,p,_);v&&e.push(v)}if(this.isLineLoop){let x=f.getX(g-1),u=f.getX(m),p=Ao(this,t,wr,l,x,u);p&&e.push(p)}}else{let m=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=m,u=g-1;x<u;x+=c){let p=Ao(this,t,wr,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Ao(this,t,wr,l,g-1,m);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ao(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(Zo.fromBufferAttribute(o,i),Jo.fromBufferAttribute(o,r),e.distanceSqToSegment(Zo,Jo,ol,$u)>n)return;ol.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(ol);if(!(l<t.near||l>t.far))return{distance:l,point:$u.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Zu=new W,Ju=new W,jo=class extends nr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Zu.fromBufferAttribute(e,i),Ju.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Zu.distanceTo(Ju);t.setAttribute("lineDistance",new _e(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Qo=class extends nr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Br=class extends Rn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ju=new ne,cc=new $s,Ro=new An,Co=new W,Yn=class extends De{constructor(t=new we,e=new Br){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(i),Ro.radius+=r,t.ray.intersectsSphere(Ro)===!1)return;ju.copy(i).invert(),cc.copy(t.ray).applyMatrix4(ju);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=d,x=m;g<x;g++){let u=c.getX(g);Co.fromBufferAttribute(h,u),Qu(Co,u,l,i,t,e,this)}}else{let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=d,x=m;g<x;g++)Co.fromBufferAttribute(h,g),Qu(Co,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qu(s,t,e,n,i,r,o){let a=cc.distanceSqToPoint(s);if(a<e){let l=new W;cc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ta=class extends $e{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ea=class s extends we{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new W,f=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let m=n+h/e*i;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[d]/t+1)/2,f.y=(o[d+1]/t+1)/2,l.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(a,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},na=class s extends we{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let f=[],h=[],d=[],m=[],g=0,x=[],u=n/2,p=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new _e(h,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(m,2));function _(){let y=new W,E=new W,w=0,A=(e-t)/n;for(let P=0;P<=r;P++){let q=[],S=P/r,C=S*(e-t)+t;for(let G=0;G<=i;G++){let k=G/i,H=k*l+a,st=Math.sin(H),K=Math.cos(H);E.x=C*st,E.y=-S*n+u,E.z=C*K,h.push(E.x,E.y,E.z),y.set(st,A,K).normalize(),d.push(y.x,y.y,y.z),m.push(k,1-S),q.push(g++)}x.push(q)}for(let P=0;P<i;P++)for(let q=0;q<r;q++){let S=x[q][P],C=x[q+1][P],G=x[q+1][P+1],k=x[q][P+1];t>0&&(f.push(S,C,k),w+=3),e>0&&(f.push(C,G,k),w+=3)}c.addGroup(p,w,0),p+=w}function v(y){let E=g,w=new de,A=new W,P=0,q=y===!0?t:e,S=y===!0?1:-1;for(let G=1;G<=i;G++)h.push(0,u*S,0),d.push(0,S,0),m.push(.5,.5),g++;let C=g;for(let G=0;G<=i;G++){let H=G/i*l+a,st=Math.cos(H),K=Math.sin(H);A.x=q*K,A.y=u*S,A.z=q*st,h.push(A.x,A.y,A.z),d.push(0,S,0),w.x=st*.5+.5,w.y=K*.5*S+.5,m.push(w.x,w.y),g++}for(let G=0;G<i;G++){let k=E+G,H=C+G;y===!0?f.push(H,H+1,k):f.push(H+1,H,k),P+=3}c.addGroup(p,P,y===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ia=class s extends we{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],h=new W,d=new W,m=[],g=[],x=[],u=[];for(let p=0;p<=n;p++){let _=[],v=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let w=E/e;h.x=-t*Math.cos(i+w*r)*Math.sin(o+v*a),h.y=t*Math.cos(o+v*a),h.z=t*Math.sin(i+w*r)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),u.push(w+y,1-v),_.push(c++)}f.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let v=f[p][_+1],y=f[p][_],E=f[p+1][_],w=f[p+1][_+1];(p!==0||o>0)&&m.push(v,y,w),(p!==n-1||l<Math.PI)&&m.push(y,E,w)}this.setIndex(m),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(x,3)),this.setAttribute("uv",new _e(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qn=class extends Rn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vf,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},In=class extends Qn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return on(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Po(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function _x(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function yx(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function tf(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function Cf(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}var Wi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hc=class extends Wi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case $h:r=t,a=2*e-n;break;case Zh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $h:o=t,l=2*n-e;break;case Zh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-e)/(i-e),x=g*g,u=x*g,p=-d*u+2*d*x-d*g,_=(1+d)*u+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-m)*u+(1.5+m)*x+.5*g,y=m*u-m*x;for(let E=0;E!==a;++E)r[E]=p*o[f+E]+_*o[c+E]+v*o[l+E]+y*o[h+E];return r}},uc=class extends Wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(i-e),h=1-f;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*f;return r}},fc=class extends Wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},On=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Po(e,this.TimeBufferType),this.values=Po(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Po(t.times,Array),values:Po(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xs:e=this.InterpolantFactoryMethodDiscrete;break;case qs:e=this.InterpolantFactoryMethodLinear;break;case Pa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return qs;case this.InterpolantFactoryMethodSmooth:return Pa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&_x(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Pa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(i)l=!0;else{let h=a*n,d=h-n,m=h+n;for(let g=0;g!==n;++g){let x=e[h+g];if(x!==e[d+g]||x!==e[m+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let m=0;m!==n;++m)e[d+m]=e[h+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=qs;var Xi=class extends On{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Xs;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends On{};sa.prototype.ValueTypeName="color";var yi=class extends On{};yi.prototype.ValueTypeName="number";var dc=class extends Wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let f=c+a;c!==f;c+=4)Ze.slerpFlat(r,0,o,c-a,o,c,l);return r}},Mi=class extends On{InterpolantFactoryMethodLinear(t){return new dc(this.times,this.values,this.getValueSize(),t)}};Mi.prototype.ValueTypeName="quaternion";Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends On{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Xs;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends On{};bi.prototype.ValueTypeName="vector";var ra=class{constructor(t="",e=-1,n=[],i=Xd){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=qn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(bx(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(On.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let f=yx(l);l=tf(l,1,f),c=tf(c,1,f),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new yi(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],f=c.name.match(r);if(f&&f.length>1){let h=f[1],d=i[h];d||(i[h]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,m,g,x){if(m.length!==0){let u=[],p=[];Cf(m,u,p,g),u.length!==0&&x.push(new h(d,u,p))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let m={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)m[d[g].morphTargets[x]]=-1;for(let x in m){let u=[],p=[];for(let _=0;_!==d[g].morphTargets.length;++_){let v=d[g];u.push(v.time),p.push(v.morphTarget===x?1:0)}i.push(new yi(".morphTargetInfluence["+x+"]",u,p))}l=m.length*o}else{let m=".bones["+e[h].name+"]";n(bi,m+".position",d,"pos",i),n(Mi,m+".quaternion",d,"rot",i),n(bi,m+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Mx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return yi;case"vector":case"vector2":case"vector3":case"vector4":return bi;case"color":return sa;case"quaternion":return Mi;case"bool":case"boolean":return Xi;case"string":return qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function bx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Mx(s.type);if(s.times===void 0){let e=[],n=[];Cf(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var Bi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},pc=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){a++,r===!1&&i.onStart!==void 0&&i.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,i.onProgress!==void 0&&i.onProgress(f,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,d=c.length;h<d;h+=2){let m=c[h],g=c[h+1];if(m.global&&(m.lastIndex=0),m.test(f))return g}return null}}},wx=new pc,wi=class{constructor(t){this.manager=t!==void 0?t:wx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};wi.DEFAULT_MATERIAL_NAME="__DEFAULT";var fi={},mc=class extends Error{constructor(t,e){super(t),this.response=e}},zr=class extends wi{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Bi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(fi[t]!==void 0){fi[t].push({onLoad:e,onProgress:n,onError:i});return}fi[t]=[],fi[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let f=fi[t],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),m=d?parseInt(d):0,g=m!==0,x=0,u=new ReadableStream({start(p){_();function _(){h.read().then(({done:v,value:y})=>{if(v)p.close();else{x+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:m});for(let w=0,A=f.length;w<A;w++){let P=f[w];P.onProgress&&P.onProgress(E)}p.enqueue(y),_()}},v=>{p.error(v)})}}});return new Response(u)}else throw new mc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(f=>new DOMParser().parseFromString(f,a));case"json":return c.json();default:if(a===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,m=new TextDecoder(d);return c.arrayBuffer().then(g=>m.decode(g))}}}).then(c=>{Bi.add(t,c);let f=fi[t];delete fi[t];for(let h=0,d=f.length;h<d;h++){let m=f[h];m.onLoad&&m.onLoad(c)}}).catch(c=>{let f=fi[t];if(f===void 0)throw this.manager.itemError(t),c;delete fi[t];for(let h=0,d=f.length;h<d;h++){let m=f[h];m.onError&&m.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var gc=class extends wi{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Bi.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Lr("img");function l(){f(),Bi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(h){f(),i&&i(h),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var oa=class extends wi{constructor(t){super(t)}load(t,e,n,i){let r=new $e,o=new gc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},ir=class extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},aa=class extends ir{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},al=new ne,ef=new W,nf=new W,Hr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ef.setFromMatrixPosition(t.matrixWorld),e.position.copy(ef),nf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nf),e.updateMatrixWorld(),al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(al),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(al)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xc=class extends Hr{constructor(){super(new Ve(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Ys*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},sr=class extends ir{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new xc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},sf=new ne,Sr=new W,ll=new W,vc=class extends Hr{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Sr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Sr),ll.copy(n.position),ll.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ll),n.updateMatrixWorld(),i.makeTranslation(-Sr.x,-Sr.y,-Sr.z),sf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sf)}},la=class extends ir{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new vc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},_c=class extends Hr{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rr=class extends ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new _c}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Yi=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var ca=class extends wi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Bi.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Bi.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Bi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Bi.add(t,l),r.manager.itemStart(t)}};var Nc="\\[\\]\\.:\\/",Sx=new RegExp("["+Nc+"]","g"),Uc="[^"+Nc+"]",Tx="[^"+Nc.replace("\\.","")+"]",Ex=/((?:WC+[\/:])*)/.source.replace("WC",Uc),Ax=/(WCOD+)?/.source.replace("WCOD",Tx),Rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uc),Cx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uc),Px=new RegExp("^"+Ex+Ax+Rx+Cx+"$"),Ix=["material","materials","bones","map"],yc=class{constructor(t,e,n){let i=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sx,"")}static parseTrackName(t){let e=Px.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Ix.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=yc;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mc);var Ue="Oh Mangil",hn="Mrs. Mun",Si="Stationmaster Seo",kc="Kids",Pf=s=>s.toLocaleString("en-US"),Lx=(s,t)=>`${s} ${t}${s===1?"":"s"}`,nt={title:"Mountain Train Driver",sub:"Bring a heavy train in, on time and on the mark.",loading:"Starting the engine",failed:"The game could not start. Please reload the page.",start:"Start driving",cont:"Continue run",shop:"Depot",book:"Logbook",map:"Line map",sound:"Sound",soundOff:"Sound off",stations:["Willowbrook","Pine Corner","Stillwater","Magpie Pass","Cloud Bridge","Shingle Hollow","Skyridge","Snowbell","Reedfield","Pinwheel Hill","Clam Harbor","Sunrise Bay"],signWhistle:"HORN",signStop:"STOP",ranks:["Trainee driver","Driver","Senior driver","Master driver","Keeper of the line"],levers:{up:"Power",mid:"Coast",down:"Brake",eb:"Emerg."},leverName:"Driving lever",horn:"Horn",view:"Change view",pause:"Pause",limit:"Limit",kmh:"km/h",act:{door:"Open doors",rock:"Clear rocks",photo:"Photo",sand:"Drop sand",lamp:"Headlight",coal:"Add coal"},sandN:s=>`${s} left`,next:"Next stop",last:"Last stop",left:s=>`${s} left`,late:s=>`${s} late`,mmss:s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`,m:s=>`${s} m`,cm:s=>`${s} cm`,press:"Steam",fire:"Fire",heat:"Brake heat",stopHere:"Stop line",grade:["Right on the mark!","Beautiful stop","Good stop","The doors will open","Backed up to the line"],over:s=>`${s} cm past`,short:s=>`${s} cm short`,exact:"Not a hair off",early:s=>`${s} s early`,lateS:s=>`${s} s late`,why:{whis:"Horn",xing:"Crossing",kids:"Waved back",deer:"Deer",bird:"Birds",rock:"Rocks cleared",view:"Window photo",stop:"Stop",time:"On time",sig:"Signal obeyed",drift:"Snowdrift cleared",lamp:"Headlight"},hurt:{jolt:"Bump! Ease her to a stop",deer:"You startled the deer",xing:"No horn at the crossing",red:"You passed a red signal",over:"Too fast",rock:"You hit the rocks",drift:"Stuck in the drift",dark:"Pitch dark! You forgot the headlight"},eb:{pass:"You ran past the platform. Emergency brake!",deer:"Emergency brake!",red:"Red signal! Emergency brake!",rock:"Emergency brake!",ats:"Too fast. The safety brake cut in"},back:"A little past. Backing up",shortM:s=>`${s} m short. Creep forward`,hot:"The brakes are hot. Ease off and let them cool",overS:s=>`Limit ${s}! Slow down`,ready:"Off we go",plowFail:"Back up, then hit it again above 34 km/h",green:"Green signal. Go!",slip:"The wheels are slipping",see:{whis:"Horn board ahead. Sound the horn",xing:"Level crossing. Sound the horn",kids:"Kids are waving. Answer with the horn",deer:"Deer! Sound the horn",bird:"Birds on the track. Horn!",slow:"Yellow signal. Stay under 45 km/h",red:"Red signal. Stop before it and wait",meet:"A train is coming the other way. Wait at the signal",rock:"Fallen rocks! Stop before them",drift:"Snowdrift. Ram it above 34 km/h",tun:"Tunnel ahead. Headlight on",slip:"Slippery climb. Drop some sand",view:"Now! Take a photo of the view"},coach:{up:["Push the lever up","Press W to push the lever up"],more:["She is heavy and slow to gather speed. Push all the way","She is heavy and slow to gather speed. Press W again"],horn:["Sound the horn on the left","Press Space for the horn"],coast:["Lever to the middle. She keeps on rolling","Press S until the lever is in the middle. She keeps on rolling"],brake:["Pull the lever down. The yellow arrow is where you will stop","Press S to brake. The yellow arrow is where you will stop"],fine:["Bring the arrow to the red stop line","Use W and S to bring the arrow to the stop line"],creep:["Short? Nudge the lever up and creep forward","Short? Tap W once and creep forward"],door:["You made it. Open the doors","You made it. Press E for the doors"],look:["Drag the screen to look out of the window","Drag the screen to look around, or press C for the view"],act:["Press the button on the left","Press E"]},keys:"W S lever · Space horn · E action · C view · P pause",goals:["On the mark","On time","Smooth ride"],goalBy:[s=>`within ${s} m`,s=>`under ${s} s late`,s=>`comfort above ${s}`],goalGot:[s=>`${s} m on average`,s=>s?`${s} s late`:"on time",s=>`comfort ${s}`],depart:"Depart",noOf:s=>`Run ${s}`,dailyT:"Today’s run",dailyG:(s,t)=>`${s} to ${t}, on a track laid fresh every day.`,stopsN:s=>Lx(s,"station"),routes:[{t:"First run",g:"Willowbrook to Stillwater, along the river in spring.",rule:["One lever","Up for power, middle to roll, down to brake."],end:"Your first passengers are safely home. Old Oh gave you a nod and said nothing.",talk:[[60,Si,"Seo here, at Willowbrook. Have a good first run!"],[860,hn,"I had never been as far as Pine Corner. What a view."],[1180,Ue,"Pink hills. The first driver planted that cherry tree."],[1420,Ue,"Brake early and brake gently. They feel it in their toes."]]},{t:"Market day",g:"Take the shoppers all the way to Magpie Pass.",rule:["Watch the boards","The number in the white circle is the limit. Horn at crossings!"],end:"Every basket was full. Someone left a cabbage by the cab door.",talk:[[150,hn,"Off to Stillwater market. One stop further than last time."],[700,Ue,"Tight bend. Slow down first, or cabbages will roll."],[1010,hn,"My husband was the first driver here. He never said much at home."],[1500,Ue,"They say the line may close at year’s end. Too few riders."]]},{t:"Fog at dawn",g:"You can’t see far. Trust the signals.",rule:["Signals","Green means go, yellow means under 45, red means stop."],end:"The fog lifted and there they all were on the platform. They had heard your horn.",talk:[[140,Ue,"In fog you drive by ear. Don’t be shy with the horn."],[620,Si,"Three students at Pine Corner. It’s their first big exam."],[900,hn,"I can’t see a thing, but the rails still sound the same."],[1500,Ue,"Waiting at a red is driving too."]]},{t:"Tunnel and high bridge",g:"Through Magpie Pass and over the gorge.",rule:["Headlight","Switch it on before a tunnel. Watch for the light at the end."],end:"The whole train said “oh” at the end of the tunnel. You heard it from the cab.",talk:[[170,Ue,"Mountains now. Headlight before every tunnel."],[760,hn,"This bridge. He watched them build it, girder by girder."],[1330,hn,"Cloud Bridge already. Maybe Shingle Hollow next time."],[2060,Ue,"Nobody crosses that bridge without whistling."]]},{t:"Single track in the rain",g:"One track, two trains. Let each other by.",rule:["Passing loop","Wait at the red signal while the other train goes past."],end:"The other driver put a hand out of the window. You only do that on a single track.",talk:[[140,Ue,"Wet rails run long. Brake sooner than you think."],[560,Ue,"One track, so we wait for each other. That’s Park coming."],[1290,hn,"Rain and engine oil. That’s how his work coat smelled."],[1880,Si,"Shingle Hollow has no umbrellas. Bring her in softly."]]},{t:"Red leaves, loose rocks",g:"Autumn in the valley, and stones on the line.",rule:["Rockfall","Stop short of the rocks, then clear them with the shovel."],end:"You kept one of the stones on the windowsill. It looks like a fish.",talk:[[150,Ue,"Stones come down in autumn. Look far ahead."],[760,hn,"These leaves were in the newspaper once."],[1260,Si,"The closing notice is up. December 31."],[1900,Ue,"Paper is paper. A train is a train."]]},{t:"First snow on the pass",g:"Over Skyridge, and into the snow.",rule:["Sand","Drop sand when the wheels slip. You don’t have much."],end:"First snow. The Skyridge stationmaster handed you a cup of hot barley tea.",talk:[[130,Ue,"Wet leaves make the wheels spin. Go easy on the sand."],[760,hn,"Skyridge. He said the stars are closest here."],[1390,kc,"Snow! It’s snowing!"],[1980,Ue,"You’re allowed one extra horn on the first snow."]]},{t:"Logs downhill",g:"A long way down with timber on the back.",rule:["Brake heat","Hold the brake too long and it fades. Pull, release, pull."],end:"Snowbell has its firewood. There was smoke from every chimney.",talk:[[130,Ue,"A load pushes twice as hard. Brake early going down."],[700,Si,"That’s firewood for Snowbell. Coldest night of the year."],[1250,hn,"I’ll ride to Reedfield. I feel safe with all that wood."],[1950,kc,"It’s the log train! Honk, honk!"]]},{t:"The steam engine",g:"Wake the old engine asleep in the depot.",rule:["Fire and steam","Coal feeds the fire, fire makes steam, and steam is power."],end:"Over a hundred people came to see the old engine. They all asked about the next one.",talk:[[110,Ue,"The first driver ran this one. Keep that fire alive."],[420,hn,"That sound. It used to reach our front yard."],[1220,Si,"The platform is packed with people taking pictures!"],[1880,Ue,"If the riders come back, so does the line."]]},{t:"Road to the sea",g:"Out of the mountains to the sea at sunset.",rule:["The long run","Four stations. Roll when you can and save your brakes."],end:"You could smell the salt. Mrs. Mun took off her shoes and stood on the sand.",talk:[[140,hn,"All the way to the sea? We never got that far, he and I."],[760,Ue,"Round that ridge you’ll see the whole of Reedfield."],[1760,Ue,"The sea is right after this tunnel. Don’t blink."],[2280,hn,"Oh, look. Look. It just keeps going."],[2720,Si,"Clam Harbor has hot fishcake soup waiting."]]},{t:"Lighthouse festival",g:"Across the bay at night, under the fireworks.",rule:["Night run","Boards show up late. Follow the lighthouse and the lamps."],end:"The festival crowd passed a petition through the train. Save the line, it said.",talk:[[130,Si,"It’s the lighthouse festival. We sold every ticket!"],[500,Ue,"Fireflies mean the water is clean."],[1330,kc,"Fireworks! There’s more in the sea!"],[2080,hn,"One more stop to the end. Next time I’ll go all the way."]]},{t:"Last train in the blizzard",g:"December 31, the last train on the line.",rule:["Snowdrifts","Stop and you’re stuck. Get up speed and ram them."],end:"",talk:[[120,Ue,"My last day too. I’ll just sit here and watch."],[650,Ue,"Drifts stop the timid. Hit it hard."],[1300,hn,"I brought his cap. I’m taking it to the end of the line."],[1980,Si,"People are snowed in at the station. Please get here."],[2330,Ue,"See that light? The lighthouse is watching us."],[2880,hn,"Torches. They all came out to meet us."]]}],fin:{t:"The last train became the first",b:["Forty people stepped off the train that came through the snow. At midnight the closing notice came down.","Mrs. Mun set the cap down facing the sea. Oh Mangil pinned his own name badge above your seat.","Now a new run goes up on the depot board every day."],go:"Drive the first train"},endT:"Run complete",score:"Score",best:"Best",pay:"Pay",bonus:"Star bonus",newBest:"New best",nextRun:"Next run",again:"Drive again",home:"Home",stamp:"Station stamps",money:s=>`${Pf(s)} won`,rankUp:s=>`Promoted: ${s}`,failT:"Too late",failB:"Your passengers took the bus. Try again from the last station.",retry:"Try again",giveUp:"Give up",paused:"Paused",resume:"Keep driving",leaveQ:"You can pick up again from this station later.",shopT:"Depot",up:{engine:["Engine","Pulls harder"],brake:["Brakes","Stops shorter"],sand:["Sandbox","Two more drops of sand"],lamp:["Headlight","Brighter tunnels and nights"],seat:["Seats","A softer ride"],horn:["Horn","Louder, with bigger trumpets"]},buy:"Fit",full:"Fully fitted",own:"Owned",use:"Use this",using:"In service",need:"Not enough pay",got:s=>`${s} fitted`,tabs:["Parts","Trains","Paint"],trains:[["Mountain railcar","Light and easy to handle"],["Seaside express","Big windows, quick and smooth"],["Old steam engine","Heavy, and always hungry for coal"]],trainLock:"After run nine",paints:["Cream and red","Pine green","Winter blue","Tangerine"],bookT:"Driver’s logbook",stampsT:"Station stamps",viewsT:"Window photos",none:"Still empty",views:["Cherry hill","Fields and stream","Bridge in fog","Cloud Bridge gorge","River in rain","Autumn wall","Under Skyridge","Snowy ridge","Steam on iron","Sunset sea","Night bay","Snow on the sea"],viewHint:s=>`On run ${s}`,count:(s,t)=>`${s}/${t}`,mapT:"Line map",locked:"Finish the run before it first",todayBest:s=>`Today’s best ${Pf(s)}`,tiny:"This game needs more room",full2:"Play full screen"};var Fe=s=>()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Wt=(s,t,e)=>s<t?t:s>e?e:s,re=(s,t,e)=>s+(t-s)*e,Xe=(s,t,e)=>(e=Wt((e-s)/(t-s),0,1),e*e*(3-2*e)),Fc=[5,9,22,34,60,80,140,300,520],If={hill:[.2,2.4,8,14,27,37,68,130,185],cliff:[1.6,9,20,28,42,54,88,150,205],cut:[.8,5,11,15,22,28,46,88,130],river:[-.8,-2.6,-7,-10.5,-10.5,-5,13,88,165],field:[-.8,-1.5,-1.9,-1.9,-1.2,.5,9,62,128],drop:[-1,-6,-19,-31,-50,-62,-78,-36,60],sea:[-1,-3,-7.4,-10.6,-13,-14,-16,-20,-24],gorge:[-4,-12,-24,-26,-26,-25,-12,44,120],tun:[11,13,18,24,38,48,82,145,200],lake:[-.8,-2.6,-7,-11,-12,-12,-12,30,110]},Oc={st:["field","field"],vr:["hill","river",8],vl:["river","hill",8],ff:["field","field"],fr:["field","river",8],fl:["river","field",8],hf:["hill","field"],fh:["field","hill"],ct:["cut","cut"],dr:["cliff","drop"],dl:["drop","cliff"],rg:["drop","drop"],sr:["hill","sea",9],sl:["sea","hill",9],fs:["field","sea",9],kr:["hill","lake",8],br:["gorge","gorge",23],bs:["sea","sea",9],tn:["tun","tun"]},$i=2;function Lf(s){let t=[],e=0;for(let[v,y,E=0,w=0,A={}]of s.segs)t.push({k:v,a:e,b:e+y,c:E,g:w,o:A,L:If[Oc[v][0]],R:If[Oc[v][1]],w:Oc[v][2]||0}),e+=y;let n=Math.ceil(e/$i)+1,i=()=>new Float32Array(n),r={k:i(),g:i(),h:i(),x:i(),y:i(),z:i(),cx:i(),cz:i(),ch:i(),gap:i(),tun:i(),wl:i(),ys:i()},o=Array.from({length:18},i),a=v=>{for(let y of t)if(v<y.b)return y;return t[t.length-1]},l=0,c={k:i(),g:i()};for(let v=0;v<n;v++){let y=v*$i;for(;l<t.length-1&&y>=t[l].b;)l++;let E=t[l];c.k[v]=E.c/1e3,c.g[v]=E.g/1e3;for(let w=0;w<9;w++)o[w][v]=E.L[w],o[9+w][v]=E.R[w];if(r.wl[v]=E.w,r.tun[v]=E.k==="tn"?1:0,E.k==="br"||E.k==="bs"){let w=E.k==="br"?25:12;r.gap[v]=w*Xe(0,16,Math.min(y-E.a,E.b-y))}}let f=(v,y)=>{let E=new Float32Array(n),w=y/$i/2|0,A=0,P=q=>v[Wt(q,0,n-1)];for(let q=-w;q<=w;q++)A+=P(q);for(let q=0;q<n;q++)E[q]=A/(2*w+1),A+=P(q+w+1)-P(q-w);return E};r.k=f(f(c.k,50),50),r.g=f(f(c.g,60),60);for(let v=0;v<18;v++)o[v]=f(f(o[v],v%9<3?26:44),v%9<3?18:44);let h=0,d=0,m=0,g=0;for(let v=0;v<n;v++)r.h[v]=h,r.x[v]=d,r.y[v]=m,r.z[v]=g,h+=r.k[v]*$i,d+=Math.sin(h)*$i,g-=Math.cos(h)*$i,m+=r.g[v]*$i;r.cx=f(f(r.x,260),200),r.cz=f(f(r.z,260),200),r.ch=f(f(r.h,260),200),r.ys=f(r.y,160);let x=(v,y)=>{let E=Wt(y/$i,0,n-1.001),w=E|0;return v[w]+(v[w+1]-v[w])*(E-w)},u=(v,y)=>{let E=x(r.h,v),w=v>e?v-e:v<0?v:0;return y.h=E,y.x=x(r.x,v)+Math.sin(E)*w,y.z=x(r.z,v)-Math.cos(E)*w,y.y=x(r.y,v),y.g=x(r.g,v),y.k=x(r.k,v),y},p=[],_=[];for(let v of t){v.o.st!==void 0&&p.push({id:v.o.st,s:v.a+88,a:v.a+34,b:v.a+94,side:v.o.side||1,cargo:v.o.cargo}),v.k==="tn"&&_.push({t:"tun",s:v.a,e:v.b}),(v.k==="br"||v.k==="bs")&&_.push({t:"bridge",s:v.a,e:v.b});for(let[y,E,w,A]of v.o.ev||[])_.push({t:y,s:v.a+E,v:w,w:A})}return _.sort((v,y)=>v.s-y.s),{L:e,n,segs:t,ch:r,side:o,at:a,get:x,pos:u,stops:p,items:_}}function Ti(s,t,e,n){let i=s.get(s.ch.y,t),r=Math.abs(e),o=s.get(s.ch.gap,t),a=e<0?0:9,l=0,c;if(r<=4)c=0;else{for(;l<8&&r>Fc[l];)l++;let h=l?Fc[l-1]:4,d=Fc[l],m=l?s.get(s.side[a+l-1],t):0,g=s.get(s.side[a+l],t),x=Wt((r-h)/(d-h),0,1);c=re(m,g,x)}o>0&&(c=Math.min(c,re(c,-o,Wt(1.2-r/40,0,1))));let f=Xe(7,60,r)*1+Xe(60,260,r)*9;return n&&f&&(c+=n(t,e)*f),re(i,s.get(s.ch.ys,t),Xe(12,60,r))+c}var T={plain:0,giwa:1,slate:2,brick:3,plaster:4,stone:5,wood:6,concrete:7,rock:8,glass:9,gravel:10,grass:11,leaf:12,cloth:13,block:14,dirt:15,lamp:16,paint:17,metal:18,needle:19,sign:20},qr=[2,1.2,1.2,1,3.2,1.7,1,3,7,2,1.7,5,1.1,1,1,3,1,1,1,1.1,1],ei=256;function Xr(s,t){let e=Float32Array.from({length:t*t},()=>s());return(n,i)=>{n=(n%1+1)%1*t,i=(i%1+1)%1*t;let r=n|0,o=i|0,a=n-r,l=i-o,c=a*a*(3-2*a),f=l*l*(3-2*l),h=(r+1)%t,d=(o+1)%t;return re(re(e[o*t+r],e[o*t+h],c),re(e[d*t+r],e[d*t+h],c),f)}}function Bc(s,t,e,n=.8){let i=[];for(let r=0;r<e;r++)for(let o=0;o<t;o++)i.push([(o+.5+(r%2?.5:0)+(s()-.5)*n)/t,(r+.5+(s()-.5)*n*.8)/e,s()]);return(r,o)=>{let a=9,l=9,c=0;for(let[f,h,d]of i){let m=Math.abs(r-f)%1,g=Math.abs(o-h);m>.5&&(m=1-m),g>.5&&(g=1-g);let x=Math.hypot(m*t,g*e);x<a?(l=a,a=x,c=d):x<l&&(l=x)}return[a,l,c]}}function Nf(){let t=new Uint8Array(ei*ei*4*20),e=Fe(5),n=Xr(e,4),i=Xr(e,8),r=Xr(e,16),o=Xr(e,64),a=Xr(e,128),l=Bc(e,5,6),c=Bc(e,9,9,1),f=Bc(e,16,16,1),h=(u,p)=>n(u,p)*.45+i(u,p)*.3+r(u,p)*.25,d=[],m=(u,p=u)=>[u,u,u,p];d[0]=(u,p)=>m(.47+.05*h(u,p)+.02*a(u,p)),d[1]=(u,p)=>{let _=u*4%1,v=p*4%1,y=Math.abs(_-.5)*2,E=y<.46,w=E?Math.sqrt(1-(y/.46)**2):-.35*Math.sin((y-.46)/.54*Math.PI*.5+.3),A=v<.1?-.24:.1*(1-v),P=.4+w*.2+A+(r(u,p)-.5)*.14+(n(Math.floor(u*4)/4+.1,Math.floor(p*4)/4)-.5)*.12;return m(Wt(P,.08,.8),.5+w*.4+(v<.1?-.2:0))},d[2]=(u,p)=>{let _=Math.sin(u*Math.PI*16),v=p%1<.025?-.18:0,y=Math.max(0,h(u+.3,p)-.6)*1.4,E=.46+_*.1+v+(r(u,p)-.5)*.1;return[E+y*.12,E-y*.06,E-y*.16,.5+_*.4]},d[3]=(u,p)=>{let _=Math.floor(p*15),v=(u*4+_%2*.5)%1,y=p*15%1,E=v<.045||y<.13,w=r(Math.floor(u*4+_%2*.5)/16*3.7+.01,_/15);return E?[.62,.6,.56,.3]:[.4+w*.2+o(u,p)*.05,.4+w*.16,.4+w*.13,.6]},d[4]=(u,p)=>{let _=h(u,p),v=Math.max(0,r(u,.3)*.7+o(u,.1)*.4-.62)*g(p),y=Math.abs(i(u,p)-n(p,u))<.006?-.12:0,E=.46+_*.09-v*.45+y+a(u,p)*.02;return[E,E-v*.02,E-v*.05,.5+y]},d[5]=(u,p)=>{let[_,v,y]=l(u,p),E=Wt((v-_)*3.4,0,1),w=.2+E*(.24+y*.16)+(o(u,p)-.5)*.08+(r(u,p)-.5)*.1;return[w*1.03,w,w*.95,E]},d[6]=(u,p)=>{let _=Math.floor(u*7),v=u*7%1,y=r(_/7+.02,.5),E=o(u*1+_*.37,p*.08)*.14+r(_*.21+u*.5,p*.3)*.1,w=v<.06?.22:.36+y*.14+E-.06;return m(w,v<.06?.2:.6)},d[7]=(u,p)=>{let _=h(u+.5,p),v=u*2%1<.008||p*2%1<.008?-.1:0,y=.4+_*.17+v+(a(u,p)-.5)*.06-Math.max(0,i(p,u)-.68)*.35;return m(y,.5+v)},d[8]=(u,p)=>{let _=h(u,p),v=h(u+.4,p*.3),y=Math.abs((p*7+v*5+n(u,p)*2)%1-.5)*2,E=Math.abs(i(u,p)-.5)<.03?-.12:0,w=.28+_*.26+y*.12+E+(o(u,p)-.5)*.1;return[w*1.04,w,w*.93,y*.6+_*.4]},d[9]=(u,p)=>m(.5),d[10]=(u,p)=>{let[_,v,y]=f(u,p),E=Wt((v-_)*5,0,1),w=.14+E*(.2+y*.3)+(a(u,p)-.5)*.1;return[w*1.03,w,w*.95,E]},d[11]=(u,p)=>{let _=h(u,p),v=o(u,p*.5)*.5+a(u,p)*.5,y=.3+_*.22+(v-.5)*.3;return[y*1.05,y*1.02,y*.85,v]},d[12]=(u,p)=>{let[_,v,y]=c(u,p),E=.2+Wt((v-_)*1.5,0,.28)+y*.26+(r(u,p)-.5)*.14;return m(E,v-_)},d[13]=(u,p)=>m(.46+.05*Math.sin(u*40)*i(u,p)+.04*r(u,p)),d[14]=(u,p)=>{let _=Math.floor(p*5),v=(u*5+_%2*.5)%1,y=p*5%1,E=Math.min(v,1-v,y,1-y)<.045,w=r(Math.floor(u*5+_%2*.5)%5/5+.03,_/5+.03);return m(E?.27:.4+w*.18+(o(u,p)-.5)*.06,E?.2:.7)},d[15]=(u,p)=>{let _=h(u,p),v=o(u,p),y=a(u,p)>.82?.12:0,E=.36+_*.2+(v-.5)*.1+y;return[E*1.03,E,E*.94,v]},d[16]=d[9],d[17]=(u,p)=>m(.49+.02*r(u,p)),d[18]=(u,p)=>m(.45+.07*i(u,p)+.04*o(u*.2,p)),d[19]=(u,p)=>{let _=.2+.5*o(u,p*.22)*(.5+r(u,p));return m(_,_)};function g(u){return .4+.6*Math.sin(u*Math.PI)}for(let u=0;u<20;u++)for(let p=0,_=u*ei*ei*4;p<ei;p++)for(let v=0;v<ei;v++,_+=4){let y=d[u](v/ei,p/ei);for(let E=0;E<4;E++)t[_+E]=Wt(y[E],0,1)*255}let x=new Ks(t,ei,ei,20);return x.format=bn,x.wrapS=x.wrapT=xi,x.minFilter=Un,x.magFilter=an,x.generateMipmaps=!0,x.anisotropy=4,x.needsUpdate=!0,x}var ye={uTex:{value:null},uTime:{value:0},uLeaf:{value:new Yt},uLeaf2:{value:new Yt},uBare:{value:0},uSign:{value:null},uGrass:{value:new Yt},uSnow:{value:0},uWet:{value:0},uNight:{value:0},uPower:{value:1},uFogC:{value:new Yt},uFogS:{value:new Yt},uFogD:{value:.006},uSunV:{value:new W(0,1,0)},uWind:{value:1},uFogY:{value:18},uDim:{value:1}},zc="float fd=length(vWp-cameraPosition);vec3 fv=(vWp-cameraPosition)/max(fd,.001);float ff=1.-exp(-pow(fd*uFogD,1.35)*(1.+clamp((uFogY-vWp.y)*.02,0.,1.4)));ff=min(ff,.93);vec3 fc=mix(uFogC,uFogS,pow(max(dot(fv,uSunV),0.),5.)*.85);gl_FragColor.rgb=mix(gl_FragColor.rgb,fc,ff);";function ni(s={}){let t=new Qn({roughness:1,metalness:0,side:s.side??kn});return t.envMapIntensity=.55,s.leaf&&(t.defines={...t.defines,LEAFCUT:1}),s.train&&(t.defines={...t.defines,TRAIN:1}),t.onBeforeCompile=e=>{Object.assign(e.uniforms,ye),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 acol; attribute vec3 tuv; varying vec4 vCol; varying vec2 vTu; flat varying float vLay; varying vec3 vWp; varying vec3 vWn; uniform float uTime,uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCol=vec4(pow(acol.rgb,vec3(2.2)),acol.a); vTu=tuv.xy; vLay=floor(tuv.z+.5);
#ifdef USE_INSTANCING_COLOR
 if(vLay>10.5&&vLay<12.5||vLay>16.5&&vLay<17.5||vLay>18.5&&vLay<19.5&&acol.g>acol.r) vCol.rgb*=instanceColor;
#endif
#if !defined(USE_SKINNING) && !defined(NOWIND)
 vec3 wp0=(modelMatrix*vec4(transformed,1.)).xyz;
#ifdef USE_INSTANCING
 wp0=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
#endif
 if(vLay>11.5&&vLay<12.5||vLay>18.5){float w=sin(uTime*1.3+wp0.x*.35+wp0.z*.3)*.05+sin(uTime*3.1+wp0.x*1.7+wp0.y*2.)*.022;transformed.x+=w*uWind;transformed.z+=w*.6*uWind;}
 if(vLay>12.5&&vLay<13.5){float w=sin(uTime*2.4+wp0.x*2.1+wp0.z*1.4-tuv.y*2.)*.13*tuv.y*uWind;transformed+=normal*w;}
#endif`).replace("#include <worldpos_vertex>",`vec4 wpp=vec4(transformed,1.);
#ifdef USE_INSTANCING
 wpp=instanceMatrix*wpp;
#endif
 wpp=modelMatrix*wpp; vWp=wpp.xyz; vWn=inverseTransformDirection(transformedNormal,viewMatrix);
#include <worldpos_vertex>`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform highp sampler2DArray uTex; uniform sampler2D uSign; uniform float uBare; uniform vec3 uLeaf,uLeaf2,uGrass,uFogC,uFogS,uSunV; uniform float uSnow,uWet,uNight,uPower,uFogD,uTime; uniform float uFogY,uDim; varying vec4 vCol; varying vec2 vTu; flat varying float vLay; varying vec3 vWp; varying vec3 vWn; float gR; float gM; vec3 gE; float gB;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`).replace("#include <map_fragment>",`
 float lay=vLay; vec4 tx=texture(uTex,vec3(vTu,min(lay,19.))); vec3 c=vCol.rgb*tx.rgb*2.; gR=.88; gM=0.; gE=vec3(0.); gB=tx.a;
 vec3 wn=normalize(vWn); float mac=vn(vWp.xz*.17+vWp.y*.1);
 if(lay==11.){vec3 gg=mix(uGrass,vec3(dot(uGrass,vec3(.3,.6,.1))),.22);c*=mix(gg*vec3(.86,.95,.9),gg*vec3(1.3,1.12,.85),mac)*1.55;
  if(vCol.a<.45){vec3 q=vWp*.21;float a=vn(q.xz+q.y*.7),b=vn(vWp.xz*.75+vWp.y*.9),d2=vn(vWp.xz*.035+7.);vec3 dc=mix(uLeaf,uLeaf2,step(.55,vn(vWp.xz*.11+3.)))*mix(1.,.8,uBare),fo=mix(vec3(.052,.092,.045),dc*.62,smoothstep(.42,.62,d2+a*.25-.12));c=mix(c,fo*(.45+1.05*b)*(.75+.5*a),smoothstep(.45,.25,vCol.a));gB=b*.9;}
  float sd=smoothstep(.36,.05,vCol.b+(vn(vWp.xz*.9)-.5)*.16);if(sd>0.){vec4 t5=texture(uTex,vec3(vWp.xz/2.4,15.));c=mix(c,vec3(.56,.48,.33)*t5.rgb*2.,sd);gB=mix(gB,t5.a,sd);}
  float jn=vn(vWp.xz*.33+vWp.y*.21),rk=smoothstep(.67,.57,wn.y+(jn-.5)*.2+(vn(vWp.xz*1.7+vWp.y)-.5)*.08);
  if(rk>0.){vec2 ru=vec2(vWp.x*.8+vWp.z*.6,vWp.y);vec4 t8=texture(uTex,vec3(ru/3.1,8.)),t9=texture(uTex,vec3(ru.yx/vec2(9.,13.)+.3,8.));float bd=vn(vec2(vWp.y*.55+vn(ru*.12)*3.,vWp.x*.02));vec3 rc=mix(vec3(.36,.285,.20),vec3(.56,.46,.33),bd)*(.35+1.3*t9.g)*t8.rgb*2.;rc=mix(rc,c*.8,smoothstep(.55,.8,vn(vWp.xz*.4+vWp.y*.5))*smoothstep(.15,.6,wn.y)*.7);c=mix(c,rc,rk);gB=mix(gB,t8.a,rk);}}

#ifdef LEAFCUT
 else if(lay==12.&&vCol.a>=.4&&abs(dot(wn,normalize(cameraPosition-vWp)))<.62*vn((vWp.xz+vWp.y*vec2(.7,-.6))*4.5))discard;
 else if(lay==19.&&vCol.a>.7&&vCol.g>vCol.r*1.15&&abs(dot(wn,normalize(cameraPosition-vWp)))<.5*vn((vWp.xz+vWp.y*vec2(.7,-.6))*3.4))discard;
 else if(lay==12.){float nr=smoothstep(4.,15.,distance(cameraPosition,vWp));if(vCol.a<.4&&tx.a<mix(.35,1.,nr)*(.16+.5*smoothstep(.12,.39,vCol.a)))discard;if(uBare>0.&&h21(floor(vWp.xz*3.)+floor(vWp.y*3.))<uBare)discard;vec3 lc=vCol.b<.3*vCol.r?uLeaf2:uLeaf;c=vCol.r*tx.rgb*2.*mix(lc,lc*vec3(1.12,.92,.84),vn(vWp.xz*.9+vWp.y));if(vCol.a>=.4)c*=.62+.8*vn((vWp.xz+vWp.y*vec2(.8,-.5))*1.5);}
 else if(lay==19.){if(vCol.a<.4&&tx.a<.12+.4*smoothstep(.12,.39,vCol.a))discard;c*=1.5;}
#endif
 else if(lay>19.5){c=texture(uSign,vTu).rgb;c*=c;gB=.5;gR=.5;gE=c*uNight*uPower*.5;}
 else if(lay==9.){gR=.12;gM=.35;c=vCol.rgb;float on=step(.42,vCol.a)*uPower*uNight;gE=mix(vec3(1.,.62,.26),vec3(1.,.8,.5),vCol.a)*on*1.5;}
 else if(lay==16.){c=vCol.rgb;gE=vCol.rgb*mix(.25,3.2*uPower,uNight);}
 else if(lay==17.){gR=.34;} else if(lay==18.){gR=.36;gM=.75;} else if(lay==1.){gR=.7;} else if(lay==10.){gR=.92;}
 float up=smoothstep(.45,.8,wn.y);
#ifdef INSIDE
 if(lay==9.||lay==17.)gE+=c*smoothstep(.45,.75,c.g)*.55*max(1.-uDim,uNight);
#else
 if(uSnow>0.&&lay!=16.){
#ifdef TRAIN
 float sn=smoothstep(.3,.95,wn.y)*uSnow*.85;
#else
 float road=(lay==10.||lay==14.||lay==7.)?.62:1.;float sn=smoothstep(.5,.62,uSnow*road*(.75+.5*mac)+(vn(vWp.xz*2.3)-.5)*.22)*up;if(lay==12.||lay==19.)sn=smoothstep(.15,.6,wn.y+.1)*uSnow;
#endif
 c=mix(c,vec3(.86,.9,.97),sn);gR=mix(gR,.7,sn);gM*=1.-sn;gB=mix(gB,.5,sn);}
 if(uWet>0.){
#ifdef TRAIN
 float pd=0.;
#else
 float pd=smoothstep(.52,.66,vn(vWp.xz*.55))*up*((lay==10.||lay==7.||lay==14.||lay==15.)?1.:.0);
#endif
 c*=1.-uWet*(.28+.2*pd)*(lay==12.?.4:1.);gR=mix(gR,mix(.42,.06,pd),uWet*max(up,.25));gB=mix(gB,.5,pd*uWet);}
#endif
 diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <metalnessmap_fragment>","float metalnessFactor=gM;").replace("#include <normal_fragment_maps>","if(fdd<900.){vec3 dx=dFdx(vWp),dy=dFdy(vWp);float hx=dFdx(gB),hy=dFdy(gB);vec3 wn2=normalize(vWn);vec3 r1=cross(dy,wn2),r2=cross(wn2,dx);float det=dot(dx,r1);vec3 gr=sign(det)*(hx*r1+hy*r2);vec3 nn=normalize(abs(det)*wn2-gr*.035*(1.-fdd/900.));normal=normalize((viewMatrix*vec4(nn*faceDirection2,0.)).xyz);}").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 float fdd=dot(vWp-cameraPosition,vWp-cameraPosition);
#ifdef DOUBLE_SIDED
 float faceDirection2=faceDirection;
#else
 float faceDirection2=1.;
#endif`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=gE; ").replace("#include <fog_fragment>","").replace("#include <opaque_fragment>",`
#ifdef TRAIN
 outgoingLight=(outgoingLight-totalEmissiveRadiance)*uDim+totalEmissiveRadiance;
#endif
#include <opaque_fragment>
 ${zc}`)},s.train&&((t.defines||(t.defines={})).NOWIND=1),s.inside&&(t.defines.INSIDE=1),t.customProgramCacheKey=()=>"rail"+(s.key||""),t}var Df=new Map,Ei=s=>{if(typeof s!="string")return s;let t=Df.get(s);if(!t){let e=parseInt(s.slice(1),16);t=[e>>16,e>>8&255,e&255],Df.set(s,t)}return t},Hc=(s,t,e)=>(s=Ei(s),t=Ei(t),[re(s[0],t[0],e),re(s[1],t[1],e),re(s[2],t[2],e)]),Zi=(s,t)=>(s=Ei(s),[s[0]*t,s[1]*t,s[2]*t]),Ee=class{constructor(){this.p=[],this.n=[],this.c=[],this.t=[],this.i=[],this.at(0,0,0,0),this.a=.5,this.gy=null,this.gh=1}at(t,e,n,i=0){return this.ox=t,this.oy=e,this.oz=n,this.co=Math.cos(i),this.si=Math.sin(i),this}ground(t,e=1){return this.gy=t,this.gh=e,this}v(t,e,n,i,r,o,a,l,c,f,h=1){let d=this.ox+t*this.co+n*this.si,m=this.oz-t*this.si+n*this.co;return this.p.push(d,this.oy+e,m),this.n.push((i*this.co+o*this.si)*127,r*127,(-i*this.si+o*this.co)*127,0),this.gy!==null&&(h*=re(.62,1,Wt((e-this.gy)/this.gh,0,1))),this.c.push(Wt(a[0]*h,0,255),Wt(a[1]*h,0,255),Wt(a[2]*h,0,255),this.a*255),this.t.push(l/qr[f],c/qr[f],f),this.p.length/3-1}quad(t,e,n,i,r,o=0,a={}){r=Ei(r);let l=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],c=[i[0]-t[0],i[1]-t[1],i[2]-t[2]],f=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],h=l[1]*f[2]-l[2]*f[1],d=l[2]*f[0]-l[0]*f[2],m=l[0]*f[1]-l[1]*f[0],g=Math.hypot(h,d,m);g<1e-9&&(h=f[1]*c[2]-f[2]*c[1],d=f[2]*c[0]-f[0]*c[2],m=f[0]*c[1]-f[1]*c[0],g=Math.hypot(h,d,m)||1),h/=g,d/=g,m/=g;let x=Math.hypot(...l),u=Math.hypot(...c),p=a.u||0,_=a.v||0,v=a.k||[1,1,1,1],y=a.n,E=this.v(t[0],t[1],t[2],h,d,m,r,p,_,o,v[0]);return this.v(e[0],e[1],e[2],h,d,m,r,p+x,_,o,v[1]),this.v(n[0],n[1],n[2],h,d,m,r,p+x,_+u,o,v[2]),this.v(i[0],i[1],i[2],h,d,m,r,p,_+u,o,v[3]),this.i.push(E,E+1,E+2,E,E+2,E+3),this}tri(t,e,n,i,r=0){return this.quad(t,e,n,n,i,r)}box(t,e,n,i,r,o,a,l=0,c={}){let f=i/2,h=r/2,d=o/2,m=Math.cos(c.rz||0),g=Math.sin(c.rz||0),x=Math.cos(c.rx||0),u=Math.sin(c.rx||0),p=Math.cos(c.ry||0),_=Math.sin(c.ry||0),v=(P,q,S)=>{let C=P*f,G=q*h,k=S*d,H=C*m-G*g;return G=C*g+G*m,C=H,H=G*x-k*u,k=G*u+k*x,G=H,H=C*p+k*_,k=-C*_+k*p,C=H,[C+t,G+e,k+n]},y=c.uo||0,E=c.tl??l,w=c.top||a,A={u:y};return c.nf||this.quad(v(-1,-1,1),v(1,-1,1),v(1,1,1),v(-1,1,1),a,l,A),c.nb||this.quad(v(1,-1,-1),v(-1,-1,-1),v(-1,1,-1),v(1,1,-1),a,l,A),c.nr||this.quad(v(1,-1,1),v(1,-1,-1),v(1,1,-1),v(1,1,1),a,l,A),c.nl||this.quad(v(-1,-1,-1),v(-1,-1,1),v(-1,1,1),v(-1,1,-1),a,l,A),c.nt||this.quad(v(-1,1,1),v(1,1,1),v(1,1,-1),v(-1,1,-1),w,E,A),c.bot&&this.quad(v(-1,-1,-1),v(1,-1,-1),v(1,-1,1),v(-1,-1,1),a,l,A),this}lathe(t,e,n,i,r,o,a=0,l={}){let c=[];for(let g=0;g<i.length;g++){let x=i[Math.max(0,g-1)],u=i[Math.min(i.length-1,g+1)],p=u[0]-x[0],_=u[1]-x[1],v=Math.hypot(p,_)||1;c.push([_/v,-p/v])}let f=Ei(o),h=this.p.length/3,d=0;for(let g=0;g<i.length;g++){g&&(d+=Math.hypot(i[g][0]-i[g-1][0],i[g][1]-i[g-1][1]));let x=l.cols?Ei(l.cols[Math.min(g,l.cols.length-1)]):f;for(let u=0;u<=r;u++){let p=u/r*6.28319,_=Math.cos(p),v=Math.sin(p),[y,E]=c[g],w=i[g][0];l.ax==="x"?this.v(t+i[g][1],e+w*_,n+w*v,E,y*_,y*v,x,u/r*6.28*(l.r||i[1][0]),d,a):l.ax==="z"?this.v(t+w*_,e+w*v,n+i[g][1],y*_,y*v,E,x,u/r*6.28*(l.r||i[1][0]),d,a):this.v(t+w*v,e+i[g][1],n+w*_,y*v,E,y*_,x,u/r*6.28*(l.r||i[1][0]),d,a)}}let m=r+1;for(let g=0;g<i.length-1;g++)for(let x=0;x<r;x++){let u=h+g*m+x,p=u+1,_=u+m,v=_+1;this.i.push(u,p,v,u,v,_)}return this}cyl(t,e,n,i,r,o,a,l=0,c={}){return this.lathe(t,e-r/2,n,[[i,0],[c.r2??i,r],[c.r2??i,r],[0,r]],o,a,l,c)}blob(t,e,n,i,r,o,a,l,c,f={}){let h=Math.max(3,a*.6|0),d=Ei(l),m=this.p.length/3,g=f.r||Math.random,x=f.j??.18,u=[];for(let _=0;_<12;_++)u.push(g());for(let _=0;_<=h;_++)for(let v=0;v<=a;v++){let y=v%a/a*6.28319,E=_/h*Math.PI,w=Math.sin(E),A=Math.cos(y)*w,P=-Math.cos(E),q=Math.sin(y)*w,S=1+x*(Math.sin(A*3.1+u[0]*9)*Math.sin(P*3.7+u[1]*9)+.6*Math.sin(q*5.3+A*4.1+u[2]*9)),C=re(f.sh??.58,1.12,Wt(P*.5+.55,0,1));this.v(t+A*i*S,e+P*r*S,n+q*o*S,A,P,q,d,v/a*6.28*i,(P+1)*r*1.4,c,C)}let p=a+1;for(let _=0;_<h;_++)for(let v=0;v<a;v++){let y=m+_*p+v,E=y+1,w=y+p,A=w+1;_&&this.i.push(y,A,E),_<h-1&&this.i.push(y,w,A)}return this}tube(t,e,n,i,r,o=0,a=n){let l=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],c=Math.hypot(...l)||1;l[0]/=c,l[1]/=c,l[2]/=c;let f=Math.abs(l[1])<.9?[l[2],0,-l[0]]:[1,0,0],h=Math.hypot(...f);f=f.map(x=>x/h);let d=[l[1]*f[2]-l[2]*f[1],l[2]*f[0]-l[0]*f[2],l[0]*f[1]-l[1]*f[0]],m=Ei(r),g=this.p.length/3;for(let[x,u]of[[t,n],[e,a]])for(let p=0;p<=i;p++){let _=p/i*6.28319,v=Math.cos(_),y=Math.sin(_),E=f[0]*v+d[0]*y,w=f[1]*v+d[1]*y,A=f[2]*v+d[2]*y;this.v(x[0]+E*u,x[1]+w*u,x[2]+A*u,E,w,A,m,p/i*6.28*n,x===t?0:c,o)}for(let x=0;x<i;x++){let u=g+x,p=u+1,_=u+i+1,v=_+1;this.i.push(u,p,v,u,v,_)}return this}hx(t){return Ei(t)}get tris(){return this.i.length/3}geo(){let t=new we;return t.setAttribute("position",new ce(new Float32Array(this.p),3)),t.setAttribute("normal",new ce(new Int8Array(this.n),4,!0)),t.setAttribute("acol",new ce(new Uint8Array(this.c),4,!0)),t.setAttribute("tuv",new ce(new Float32Array(this.t),3)),t.setIndex(this.p.length/3>65535?new ce(new Uint32Array(this.i),1):new ce(new Uint16Array(this.i),1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}add(t,e,n){let i=t.attributes.position,r=t.attributes.normal,o=t.attributes.color,a=new W,l=new W,c=new le().getNormalMatrix(e),f=this.p.length/3;for(let d=0;d<i.count;d++){a.fromBufferAttribute(i,d).applyMatrix4(e),l.fromBufferAttribute(r,d).applyMatrix3(c).normalize();let m=[o.getX(d),o.getY(d),o.getZ(d)].map(y=>Math.pow(y,1/2.2)*255),g=Vc(o.itemSize>3?o.getW(d):1),x=Math.abs(l.x),u=Math.abs(l.y),p=Math.abs(l.z),_=u>x&&u>p?[a.x,a.z]:x>p?[a.z,a.y]:[a.x,a.y],v=n?n(m):m;this.v(a.x,a.y,a.z,l.x,l.y,l.z,v,_[0],_[1],g)}let h=t.index;for(let d=0;d<h.count;d++)this.i.push(f+h.getX(d));return this}},Vc=s=>s>.97?T.plain:s>.87?T.cloth:s>.8?T.wood:s>.7?T.paint:s>.6?T.stone:s>.45?T.metal:s>.35?T.giwa:s>.2?T.glass:s>.1?T.concrete:T.lamp;var Uf=[2.6,4,5,6.5,9,12,16,22,29,38,48,60,76,100,135,180,250,350,520],en=[...Uf.map(s=>-s).reverse(),...Uf],Ff=[40,45,50,55,60,65,70,75];function Of(s){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d"),n="'Apple SD Gothic Neo','Noto Sans KR',sans-serif";e.fillStyle="#fff",e.fillRect(0,0,1024,1024),e.textAlign="center",e.textBaseline="middle",nt.stations.forEach((o,a)=>{let l=a%2*512,c=(a>>1)*128;e.fillStyle="#f5f1e4",e.fillRect(l,c,512,128),e.fillStyle="#2d5a4a",e.fillRect(l,c+98,512,30),e.fillStyle="#c8562f",e.fillRect(l+236,c+98,40,30),e.fillStyle="#24302c";let f=66;for(e.font=`800 ${f}px ${n}`;e.measureText(o).width>460;)e.font=`800 ${--f}px ${n}`;e.fillText(o,l+256,c+52)}),Ff.forEach((o,a)=>{let l=a*128+64,c=832;e.fillStyle="#f2c230",e.fillRect(l-64,c-64,128,128),e.fillStyle="#1d1c1a",e.font=`900 84px ${n}`,e.fillText(o,l,c+6)});let i=(o,a,l)=>{e.save(),e.translate(o*128,896),e.fillStyle=a,e.fillRect(0,0,128,128),l(),e.restore()};if(i(0,"#f7f3e6",()=>{e.fillStyle="#1d1c1a";let o=52;for(e.font=`900 ${o}px ${n}`;e.measureText(nt.signWhistle).width>112;)e.font=`900 ${--o}px ${n}`;e.fillText(nt.signWhistle,64,68)}),i(1,"#c23a24",()=>{e.fillStyle="#fff";let o=56;for(e.font=`900 ${o}px ${n}`;e.measureText(nt.signStop).width>104;)e.font=`900 ${--o}px ${n}`;e.fillText(nt.signStop,64,68)}),i(2,"#f2c230",()=>{e.strokeStyle="#1d1c1a",e.lineWidth=18,e.beginPath(),e.moveTo(24,24),e.lineTo(104,104),e.moveTo(104,24),e.lineTo(24,104),e.stroke()}),i(3,"#2d5a4a",()=>{e.fillStyle="#f5f1e4",e.beginPath(),e.moveTo(24,104),e.lineTo(24,60),e.arc(64,60,40,Math.PI,0),e.lineTo(104,104),e.fill()}),i(4,"#fbf8ee",()=>{e.strokeStyle="#222",e.lineWidth=7,e.beginPath(),e.arc(64,64,52,0,7),e.stroke(),e.beginPath(),e.moveTo(64,64),e.lineTo(64,26),e.moveTo(64,64),e.lineTo(90,76),e.stroke()}),i(5,"#e9e2cf",()=>{e.fillStyle="#6b4f3a";for(let o=0;o<6;o++)e.fillRect(14,16+o*17,100-o%3*16,7)}),s)return s.image=t,s.needsUpdate=!0,s;let r=new ta(t);return r.colorSpace=jn,r.anisotropy=4,r}var kf=s=>[s%2*.5,1-((s>>1)+1)*.125,.5,.125],gs=(s,t)=>[s*.125,t?0:.125,.125,.125];function Ai(s,t,e,n,i,r,o="#b9b4a6"){let a=[0,0,1],l=[t,e,n,i],c=[[0,0],[1,0],[1,1],[0,1]],f=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],h=[i[0]-t[0],i[1]-t[1],i[2]-t[2]];a[0]=f[1]*h[2]-f[2]*h[1],a[1]=f[2]*h[0]-f[0]*h[2],a[2]=f[0]*h[1]-f[1]*h[0];let d=Math.hypot(...a),m;if(l.forEach((g,x)=>{let u=s.v(g[0],g[1],g[2],a[0]/d,a[1]/d,a[2]/d,[255,255,255],r[0]+r[2]*c[x][0],r[1]+r[3]*c[x][1],T.sign);x||(m=u)}),s.i.push(m,m+1,m+2,m,m+2,m+3),o){let g=x=>[x[0]-a[0]/d*.03,x[1],x[2]-a[2]/d*.03];s.quad(g(e),g(t),g(i),g(n),o,T.paint)}}function Dx(){let s=Fe(77),t={},e=[255,255,255],n=(r,o,a,l,c,f,h,d,m,g)=>{for(let x=0;x<h;x++){let u=s()*2-1,p=s()*6.283,_=Math.sqrt(1-u*u),v=_*Math.cos(p),y=u,E=_*Math.sin(p),w=o+v*c*.8,A=a+y*f*.8,P=l+E*c*.8,q=g*(1+s()*.5),S=s()*6.28,C=Math.cos(S)*q,G=(s()-.5)*q*.7,k=Math.sin(S)*q,H=-k*.6+v*.1,st=q*.72,K=C*.6+E*.1,ft=re(.55,1.12,Wt(y*.5+.5,0,1)),it=s(),Rt=s(),yt=r.p.length/3;for(let[St,jt]of[[0,0],[-1,-1],[1,-1],[1,1],[-1,1]])r.a=St?.39:.02,r.v(w+C*St+H*jt,A+G*St+st*jt,P+k*St+K*jt,v*.7,y*.7+.4,E*.7,d,it+(St+1)*q,Rt+(jt+1)*q,m,ft);for(let St=1;St<5;St++)r.i.push(yt,yt+St,yt+St%4+1)}r.a=.8};{let r=new Ee;r.tube([0,-1,0],[0,8.4,0],.2,5,"#6a4a36",T.needle,.04);for(let o=0;o<7;o++){let a=1.5+o*1.05,l=2.2*Math.pow(1-o/7.6,.85),c=7;r.a=.8,r.lathe(0,a-.25,0,[[l*.62,0],[.05,1.35]],6,"#26452b",T.needle),r.a=.3;for(let f=0;f<c;f++){let h=f/c*6.283+o*.9+s()*.3,d=Math.cos(h),m=Math.sin(h),g=l*(.85+s()*.3),x=l*.5,u=r.p.length/3,p=.75+s()*.4,_=s(),v=s();for(let[y,E,w]of[[.12,-.35,.55],[.12,.35,.55],[1,1,-.35],[1,-1,-.35]])r.a=y<.5?.1:.38,r.v(d*g*y-m*x*E,a+w,m*g*y+d*x*E,d*.55,.8,m*.55,[66,108,62],_+E*x,v+y*g,T.needle,p*(y<.5?.7:1));r.i.push(u,u+2,u+1,u,u+3,u+2)}}t.fir=r}{let r=new Ee;r.lathe(0,.6,0,[[2.05,0],[1.25,3.1],[1.5,3.1],[.75,5.7],[.95,5.7],[0,8.6]],5,"#2f5230",T.needle,{cols:["#223d25","#3b613a","#2a482c","#416842","#2f4f30","#4b744a"]}),t.firF=r}{let r=new Ee,o=1.5,a=5*o,l=c=>[.9*c*c,a*c,.3*c];r.tube([0,-.6,0],l(.5),.17*o,5,"#6d4a38",T.needle,.13*o),r.tube(l(.5),l(1),.13*o,5,"#9a5f3e",T.needle,.05*o);for(let c=0;c<5;c++){let f=.5+c*.125,h=c*2.4+s(),d=c===4?0:(1-c*.16)*o,[m,g,x]=l(f),u=m+Math.cos(h)*d,p=x+Math.sin(h)*d,_=g+.35*o,v=(1.2-c*.13)*o,y=[[74,107,64],[86,120,73],[66,98,60]][c%3];r.tube([m,g-.3*o,x],[u,_,p],.05*o,4,"#6d4a38"),r.a=.8,r.blob(u,_,p,v*.72,.3*o,v*.72,6,Zi(y,.7),T.needle,{r:s,j:.2,sh:.6}),n(r,u,_+.1*o,p,v,.42*o,8,y,T.needle,.57*o)}t.pine=r}{let r=new Ee;r.tube([0,-.6,0],[.8,6.6,.2],.22,4,"#7d5139",T.needle,.08),r.a=.8,r.blob(.5,5.2,.3,2.1,.8,2.1,6,[70,102,60],T.needle,{r:s,j:.3}),r.blob(.9,7,.1,1.5,.7,1.5,6,[80,114,68],T.needle,{r:s,j:.3}),t.pineF=r}for(let[r,o,a]of[["broad",e,1.45],["broad2",[255,255,0],1.6]]){let l=new Ee,c=a,f=3.7*c;l.tube([0,-.6,0],[.08,f*.45,0],.17*c,6,"#5d4a3c",T.needle,.12*c);for(let[d,m,g,x]of[[0,.88,0,.95],[.85,.7,.25,.9],[-.8,.68,.1,.95],[.1,.64,-.85,.9],[-.05,.6,.85,.85]]){l.tube([.06,f*.4,0],[d*c*.9,f*m-.1,g*c*.9],.065*c,4,"#5d4a3c",T.needle,.03*c);let u=x*c*.95;l.a=.8,l.blob(d*c,f*m,g*c,u*.6,u*.46,u*.6,6,Zi(o,.7),T.leaf,{r:s,j:.2,sh:.5}),n(l,d*c,f*m,g*c,u,u*.8,13,o,T.leaf,.5*c)}t[r]=l;let h=new Ee;h.tube([0,-.6,0],[0,f*.5,0],.2,4,"#5d4a3c",T.needle),h.a=.8,h.blob(0,f*.74,0,1.75*c,1.35*c,1.7*c,7,Zi(o,.92),T.leaf,{r:s,j:.34,sh:.5}),t[r+"F"]=h}let i=(r,o,a,l,c,f)=>{let h=new Ee;h.a=.3;for(let d=0;d<a;d++){let m=d/a*6.28+s(),g=Math.cos(m)*o*.4*s(),x=Math.sin(m)*o*.4*s(),u=Math.cos(m)*r*.3,p=Math.sin(m)*r*.3,_=-Math.sin(m)*o*.07,v=Math.cos(m)*o*.07,y=r*(.7+s()*.5);h.a=.8;for(let E of[1,-1]){let w=h.p.length/3;for(let[A,P,q]of[[-1,0,l],[1,0,l],[.25,1,c],[-.25,1,c]])h.v(g+_*A+u*P,y*P-.05,x+v*A+p*P,0,1,0,q,s(),s(),T.needle,1);E>0?h.i.push(w,w+1,w+2,w,w+2,w+3):h.i.push(w,w+2,w+1,w,w+3,w+2)}}return h};t.grass=i(.5,1,9,[118,122,112],[236,240,230]),t.reed=i(1.5,1.2,11,[130,134,124],[250,254,240]);{let r=i(.4,.8,6,[100,124,84],[180,206,140]);r.a=.8;for(let o=0;o<7;o++){let a=s()*6.28,l=s()*.55;r.blob(Math.cos(a)*l,.34+s()*.2,Math.sin(a)*l,.07,.05,.07,4,e,T.paint,{r:s,j:0,sh:.9})}t.flower=r}{let r=new Ee;r.a=.8,r.blob(0,.35,0,.95,.7,.9,6,e,T.leaf,{r:s,j:.3,sh:.45}),n(r,0,.4,0,.95,.62,10,e,T.leaf,.4),t.bush=r}return t}var Gc=["fir","firF","pine","pineF","broad","broadF","broad2","broad2F","grass","reed","flower","bush"],Nx=[150,2300,100,620,110,1150,95,1150,700,420,360,280];function Bf(s,t){let e=ni({key:"land"}),n=ni({key:"leafy",leaf:1,side:tn}),i=new ze;s.add(i);let r={uTex:ye.uTex,uHeadP:{value:new W},uHeadD:{value:new W(0,0,-1)},uHead:{value:0},uDay:{value:new Yt("#cfe2ee")},uAmb:{value:.02}},o=new Ne({uniforms:r,side:tn,vertexShader:"attribute vec4 acol;attribute vec3 tuv;varying vec4 c;varying vec2 u;flat varying float l;varying vec3 w,n;void main(){c=vec4(pow(acol.rgb,vec3(2.2)),acol.a);u=tuv.xy;l=floor(tuv.z+.5);n=normal;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform highp sampler2DArray uTex;uniform vec3 uHeadP,uHeadD,uDay;uniform float uHead,uAmb;varying vec4 c;varying vec2 u;flat varying float l;varying vec3 w,n;
void main(){vec3 t=texture(uTex,vec3(u,l)).rgb*2.*c.rgb;float d=c.a*60.;vec3 li=vec3(uAmb)+uDay*(exp(-d*.16)*.95+exp(-d*.05)*.13);vec3 q=w-uHeadP;float r=length(q);q/=max(r,.01);vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;float cone=smoothstep(.72,.985,dot(q,uHeadD));li+=vec3(1.,.86,.6)*uHead*cone*(.18+.82*max(0.,dot(N,-q)))*(30./(6.+r))*exp(-r*.016);vec3 o=l==16.?c.rgb*2.4:t*li;if(l==18.)o+=vec3(1.,.9,.7)*uHead*cone*.25*smoothstep(90.,10.,r);gl_FragColor=vec4(o,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),a=new Qn({color:"#4f8791",roughness:.12,metalness:.08,envMapIntensity:1.25,vertexColors:!0});a.onBeforeCompile=N=>{Object.assign(N.uniforms,ye),N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=(modelMatrix*vec4(position,1.)).xyz;`),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;uniform float uTime,uFogD,uFogY,uNight;uniform vec3 uFogC,uFogS,uSunV;`).replace("#include <normal_fragment_maps>","float t9=uTime*1.1,q9=1./(1.+length(vWp-cameraPosition)*.012);vec2 q=vWp.xz*.5;vec3 wn=vec3(sin(q.x*1.7+t9+sin(q.y*.9))*.5+sin(q.x*.6-q.y*1.1+t9*.7)*.5+sin(q.x*4.1+q.y*3.-t9*2.)*.4,0.,sin(q.y*1.9-t9*.8+sin(q.x*.7))*.5+sin(q.y*.5+q.x*.8+t9*.5)*.5+sin(q.y*4.7-q.x*2.+t9*1.7)*.4)*.085*q9;normal=normalize(normal+(viewMatrix*vec4(wn,0.)).xyz);float sp=pow(max(0.,sin(q.x*2.3+t9)*sin(q.y*2.9-t9*.8+q.x)),14.);diffuseColor.rgb+=sp*.12*q9;").replace("#include <opaque_fragment>",`#include <opaque_fragment>
${zc}`).replace("#include <fog_fragment>","")},a.customProgramCacheKey=()=>"water";let l=Dx(),c={},f=new Yt;Gc.forEach((N,b)=>{let M=new Pn(l[N].geo(),n,Nx[b]);M.count=0,M.frustumCulled=!1,M.castShadow=!N.endsWith("F")&&b<8,M.receiveShadow=!0,M.setColorAt(0,f),M.instanceColor.setUsage(ti),M.instanceMatrix.setUsage(ti),c[N]=M,s.add(M)});let h=null,d=null,m=[],g=[],x=1,u=-999,p=t?54:62,_={},v={},y=(N,b)=>Math.sin(N*.031+b*.043+x)*.5+Math.sin(N*.083-b*.071+x*2)*.3+Math.sin(N*.19+b*.16)*.13,E=(N,b)=>{h.pos(N,_);let M=_.x+Math.cos(_.h)*b,L=_.z+Math.sin(_.h)*b,F=Xe(40,150,Math.abs(b));if(F>0){let Y=N<0?N:N>h.L?N-h.L:0,O=h.get(h.ch.ch,N),Z=h.get(h.ch.cx,N)+Math.sin(O)*Y,V=h.get(h.ch.cz,N)-Math.cos(O)*Y;M=re(M,Z+Math.cos(O)*b,F),L=re(L,V+Math.sin(O)*b,F)}return[M,L]},w=(N,b)=>Ti(h,N,b,y),A=(N,b,M,L,F,Y,O,Z={})=>{N.at(0,0,0);let V=Math.max(1,Math.round((L-M)/F)),ct=null;for(let ut=0;ut<=V;ut++){let tt=re(M,L,ut/V),dt=Z.off?Z.off(tt):0;h.pos(tt,v);let ht=Math.cos(v.h),mt=Math.sin(v.h),ot=b.map(([Et,xt])=>[v.x+ht*(Et+dt),v.y+xt,v.z+mt*(Et+dt)]);if(ct)for(let Et=0;Et<b.length-1;Et++)Z.a&&(N.a=Z.a(tt)),Z.flip?N.quad(ct[Et+1],ot[Et+1],ot[Et],ct[Et],Y,O,{u:tt-F}):N.quad(ct[Et],ot[Et],ot[Et+1],ct[Et+1],Y,O,{u:tt-F});ct=ot}},P=(N,b,M,L=0,F=0,Y)=>{h.pos(b,v);let O=Y?w(b,M)+L:v.y+L;return N.at(v.x+Math.cos(v.h)*M,O,v.z+Math.sin(v.h)*M,-v.h+F)},q=(N,b,M,L,F)=>{P(N,b,M,0,(M>0?-1.57:1.57)+(L()-.5)*.5,1);let Y=(2.7+L()*1.4)*(F||1),O=2.3+L()*.8,Z=2.5,V=1.3+L()*.4,ct=["#e6dcc6","#d8ccb2","#dfe0d6","#e2cdb4","#cdd6d2"][L()*5|0],ut=["#8f4a38","#3f5f70","#7a6a4a","#4f6650","#555c62","#a35a3a"][L()*6|0],tt=L()<.45?T.giwa:T.slate;N.a=.5,N.box(0,-.6,0,Y*2+.5,1.6,O*2+.5,"#a39d90",T.stone),N.box(0,Z/2+.2,0,Y*2,Z,O*2,ct,T.plaster,{nt:1});let dt=.55,ht=Y+dt,mt=O+dt,ot=Z+.12,Et=ot+V;for(let xt of[1,-1])N.quad([-ht*xt,ot-.25,mt*xt],[ht*xt,ot-.25,mt*xt],[ht*xt,Et,0],[-ht*xt,Et,0],ut,tt),N.quad([-ht*xt,ot-.37,mt*xt],[ht*xt,ot-.37,mt*xt],[ht*xt,ot-.25,mt*xt],[-ht*xt,ot-.25,mt*xt],Zi(ut,.7),T.wood),N.tri([Y*xt,Z+.2,O*xt],[Y*xt,Z+.2,-O*xt],[Y*xt,Et-.15,0],ct,T.plaster);N.box(0,Et+.04,0,ht*2,.16,.3,Zi(ut,.8),tt);for(let[xt,j]of[[-Y*.55,1.1],[Y*.35,1.5]])N.a=L(),N.box(xt,1.5,O+.03,j,1.1,.08,"#3a4a52",T.glass),N.a=.5,N.box(xt,1.5,O+.02,j+.2,1.3,.06,"#7a5a3e",T.wood);if(N.box(-Y*.05,1.1,O+.05,.95,2,.08,"#6e4a32",T.wood),L()<.6&&(N.box(Y*.3,2.75,O+.9,Y*1.1,.07,1.7,"#5e7f86",T.slate,{rx:.16}),N.box(Y*.8,1.3,O+1.6,.08,2.7,.08,"#777",T.metal)),L()<.5)for(let xt=0;xt<4;xt++)N.lathe(-Y-.7+xt*.02,.1,-1+xt*.62,[[.16,0],[.26,.25],[.2,.5],[.13,.55]],7,"#5a3c2c",T.paint);L()<.5&&N.box(Y*.6,Et-.1,-O*.4,.5,1.1,.5,"#8a5443",T.brick)},S=(N,b,M,L=3.6)=>{P(N,b,M,0),N.lathe(0,0,0,[[.11,0],[.06,.5],[.045,L]],6,"#37443f",T.paint),N.box(0,L,0,.5,.05,.05,"#37443f",T.paint),N.lathe(0,L-.1,0,[[.05,.22],[.26,.06],[.3,0]],8,"#37443f",T.paint),N.blob(0,L-.1,0,.13,.13,.13,6,"#fff0c8",T.lamp,{j:0,sh:1.1}),C.push([N.ox,N.oy+L-.1,N.oz])},C=[];function G(N,b,M,L){let F=M.o.st,Y=M.o.side||1,O=M.a+32,Z=M.a+97,V=j=>j*Y,ct=["#7ea08a","#8a6f50","#6c93a8","#a8705a","#7b8a9c","#9a7a4a","#7c8fa8","#8fa3b5","#b08a4a","#5f97a0","#4f8a9a","#c07a4a"][F],ut=Y<0;N.a=b.a=.5,A(N,ut?[[V(5.6),0],[V(5.6),1.02],[V(1.86),1.02],[V(1.86),.84],[V(2),.82],[V(2),-.3]]:[[V(2),-.3],[V(2),.82],[V(1.86),.84],[V(1.86),1.02],[V(5.6),1.02],[V(5.6),0]],O,Z,3,"#b8b0a0",T.concrete,{flip:!0}),A(b,ut?[[V(2.75),1.03],[V(2.4),1.03]]:[[V(2.4),1.03],[V(2.75),1.03]],O,Z,3,"#e6b832",T.block,{flip:!0}),A(b,ut?[[V(5.5),1.028],[V(2.85),1.028]]:[[V(2.85),1.028],[V(5.5),1.028]],O,Z,3,"#a8a294",T.block,{flip:!0});for(let j of[O,Z])P(N,j,V(3.73),.5),N.box(0,0,0,3.72,1.04,.05,"#a9a190",T.concrete,{bot:1});for(let j=0;j<4;j++)P(b,Z+.4+j*.4,V(3.8),.85-j*.22),b.box(0,0,0,1.6,.22,.42,"#b0a898",T.concrete);let tt=P(N,M.a+62,V(10.2),1,Y>0?-1.5708:1.5708),dt=6.2,ht=3,mt=3.1,ot=["#8f4a38","#46606c","#5c6b48","#7b4438","#55606a","#8a5a34"][F%6],Et=["#f0e6d0","#e8dcc4","#e4e8e2","#f2e2c8"][F%4];N.box(0,-.75,1,dt*2+1.4,1.5,ht*2+3.4,"#a8a091",T.concrete),N.box(0,mt/2,0,dt*2,mt,ht*2,Et,T.plaster,{nt:1}),N.box(0,.5,0,dt*2+.1,1,ht*2+.1,ct,T.wood,{nt:1}),((j,I,rt,Q,at,U=0)=>{for(let z of[1,-1])N.quad([j-I*z,Q-.3,U+rt*z],[j+I*z,Q-.3,U+rt*z],[j+I*z,Q+at,U],[j-I*z,Q+at,U],ot,T.giwa),N.quad([j-I*z,Q-.46,U+rt*z],[j+I*z,Q-.46,U+rt*z],[j+I*z,Q-.3,U+rt*z],[j-I*z,Q-.3,U+rt*z],"#5b4030",T.wood),N.tri([j+(I-.6)*z,Q,U+(rt-.5)*z],[j+(I-.6)*z,Q,U-(rt-.5)*z],[j+(I-.6)*z,Q+at-.1,U],Et,T.plaster),N.quad([j-I*z,Q-.48,U+rt*z],[j-I*z,Q-.48,U],[j+I*z,Q-.48,U],[j+I*z,Q-.48,U+rt*z],"#6b4c38",T.wood);N.box(j,Q+at+.06,U,I*2+.1,.2,.36,Zi(ot,.75),T.giwa)})(0,dt+.8,ht+1,mt+.1,2.1);{let j=mt+.35,I=1.6;N.quad([-2.1,j,ht+1.35],[0,j+I,ht+1.35],[0,j+I,.6],[-2.1,j,.6],ot,T.giwa),N.quad([2.1,j,.6],[0,j+I,.6],[0,j+I,ht+1.35],[2.1,j,ht+1.35],ot,T.giwa),N.tri([-1.95,j,ht+1.1],[1.95,j,ht+1.1],[0,j+I-.1,ht+1.1],Et,T.plaster),Ai(P(b,M.a+62,V(10.2),1,Y>0?-1.5708:1.5708),...[[-.38,j+.35],[.38,j+.35],[.38,j+1.05],[-.38,j+1.05]].map(([rt,Q])=>[rt,Q,ht+1.13]),gs(4,1),null)}{let j=P(b,M.a+62,V(10.2),1,Y>0?-1.5708:1.5708);for(let I of[-4.6,-2.6,2.6,4.6]){j.a=.3+L()*.6,j.box(I,1.75,ht+.03,1.3,1.25,.06,"#4a5c62",T.glass),j.a=.5;for(let rt of[-.68,0,.68])j.box(I+rt,1.75,ht+.07,.08,1.4,.06,"#6b4a32",T.wood);for(let rt of[-.66,.02,.66])j.box(I,1.75+rt,ht+.07,1.44,.08,.06,"#6b4a32",T.wood)}j.a=.9,j.box(0,1.2,ht+.03,1.9,2.3,.06,"#5d7077",T.glass),j.a=.5;for(let I of[-.98,0,.98])j.box(I,1.2,ht+.08,.1,2.4,.07,"#5c3e2a",T.wood);j.box(0,2.42,ht+.08,2.06,.12,.07,"#5c3e2a",T.wood),Ai(j,[-1.9,2.72,ht+1.12],[1.9,2.72,ht+1.12],[1.9,3.42,ht+1.12],[-1.9,3.42,ht+1.12],kf(F));for(let I of[-2,2])j.box(I,1.7,ht+1,.14,3.4,.14,"#6b4a32",T.wood);j.box(4.6,mt+1.7,-1,.6,1.5,.6,"#8a5443",T.brick);for(let I of[-3.8,3.8]){for(let rt=0;rt<3;rt++)j.box(I,.45,ht+.55+rt*.16,1.9,.05,.13,"#8a5f3c",T.wood);for(let rt of[-.8,.8])j.box(I+rt,.22,ht+.7,.07,.44,.42,"#3c4a46",T.metal);j.box(I,.8,ht+.42,1.9,.3,.05,"#8a5f3c",T.wood)}j.box(-6.6,1.2,ht+.5,.08,2.4,.08,"#6b4a32",T.wood),Ai(j,[-6.5,1.1,ht+.5],[-5.6,1.1,ht+.5],[-5.6,2,ht+.5],[-6.5,2,ht+.5],gs(5,1))}for(let j of[M.a+44,M.a+82]){let I=P(b,j,V(5.1),1.02,Y>0?-1.5708:1.5708);for(let rt of[-1.25,1.25])I.box(rt,.95,0,.1,1.9,.1,"#4b5a54",T.paint);Ai(I,[-1.35,1.12,.06],[1.35,1.12,.06],[1.35,1.8,.06],[-1.35,1.8,.06],kf(F)),I.box(0,1.9,0,2.9,.09,.3,"#4b5a54",T.paint)}for(let j of[M.a+38,M.a+52,M.a+73,M.a+92])S(b,j,V(5.25),4.4),b.oy;for(let j of[M.a+36,M.a+48,M.a+78,M.a+88])if(P(b,j,V(6.6),0),b.box(0,.3,0,1,.6,5,"#9c5a44",T.brick,{top:"#5a4634",tl:T.dirt}),d.season!=="winter")for(let I=0;I<9;I++)st.push({k:"flower",s:j-2.3+I*.57,d:V(6.6),h:.56,z:1.1,c:["#e8566a","#f2c33c","#f4f0e6","#c86ad0","#f08a4a"][L()*5|0]});{let j=M.a+88,I=P(b,j,-V(2.75),0);I.box(0,.85,0,.09,1.7,.09,"#d8d2c2",T.paint),Ai(I,[-.42,1.45,.06],[.42,1.45,.06],[.42,2.29,.06],[-.42,2.29,.06],gs(1,1)),P(I,j,V(3.4),1.036),I.box(0,0,0,3.1,.012,.34,"#d2452b",T.paint);for(let rt of[-3,3])P(I,j+rt*.5,V(2.9),1.034),I.box(0,0,0,2.1,.012,.1,"#f3efe2",T.paint)}{let j=P(b,M.a+56.5,V(5),1.02);for(let[I,rt,Q]of[[0,0,.7],[.1,.75,.55],[0,.1,.5]])j.box(I,Q/2+(rt===.1?.7:0),rt,Q,Q,Q,"#a87f52",T.wood,{bot:1})}if(M.o.cargo){let j=P(N,M.a+52,V(-7.5),0);for(let I=0;I<9;I++)N.lathe(I%3*.75-.7+(I>5?.35:0),.35+(I>5?.65:0),0,[[0,-3],[.36,-3],[.36,3],[0,3]],8,"#8a6240",T.wood,{ax:"z"})}if(F===9||F===8)for(let[j,I,rt]of[[20,-V(70),1],[95,-V(110),1.2],[150,V(90),1.1]])K.push([M.a+j,I,rt]);if(F>=10){let j=P(N,M.a+120,V(-46),0,0,1);j.blob(0,-3,0,12,7,12,10,"#8b8478",T.rock,{r:L,j:.3}),j.lathe(0,2,0,[[2.3,0],[1.6,12],[1.6,12.3],[2.2,12.4],[2.2,12.9],[1.2,13]],14,F===10?"#f3efe4":"#d8452e",T.plaster),j.lathe(0,15,0,[[1.1,0],[1.1,1.6]],10,"#ffe9b0",T.lamp),j.lathe(0,16.6,0,[[1.5,0],[.9,.8],[0,1.6]],12,"#c8402c",T.paint),ft=[j.ox,j.oy+15.8,j.oz]}}function k(N,b,M,L){P(N,b,0,0,M>0?0:Math.PI),N.a=.5;let F=12,Y=[];for(let ut=0;ut<=F;ut++){let tt=Math.PI*ut/F;Y.push([Math.cos(tt)*2.95,3.2+Math.sin(tt)*3])}Y.unshift([2.95,-.4]),Y.push([-2.95,-.4]);let O=9.6,Z=13,V="#a39a8a",ct=ut=>{let tt=Math.abs(ut[0])/2.95;return ut[1]<3.2?[Math.sign(ut[0])*Z,ut[1]]:[ut[0]/2.95*Z*(ut[1]>6?.55:1),O]};for(let ut=0;ut<Y.length-1;ut++){let tt=Y[ut],dt=Y[ut+1],ht=ut===0?[Z,-3]:ut===Y.length-1?0:ct(tt),mt=ct(dt),ot=ut===Y.length-2?[-Z,-3]:mt;N.quad([tt[0],tt[1],.3],[ht[0],ht[1],.3],[ot[0],ot[1],.3],[dt[0],dt[1],.3],V,T.stone);let Et=1.22,xt=[tt[0]*Et,tt[1]<3.2?tt[1]:3.2+(tt[1]-3.2)*Et],j=[dt[0]*Et,dt[1]<3.2?dt[1]:3.2+(dt[1]-3.2)*Et];N.quad([tt[0],tt[1],.52],[xt[0],xt[1],.52],[j[0],j[1],.52],[dt[0],dt[1],.52],ut%2?"#c4baa6":"#b3a994",T.stone),N.quad([xt[0],xt[1],.52],[xt[0],xt[1],.28],[j[0],j[1],.28],[j[0],j[1],.52],"#8d8474",T.stone),N.quad([tt[0],tt[1],-.5],[tt[0],tt[1],.52],[dt[0],dt[1],.52],[dt[0],dt[1],-.5],"#6d6558",T.stone)}N.box(0,O+.25,.1,Z*2,.6,1.4,"#b9af9c",T.stone);for(let ut of[-1,1])N.box(ut*6.2,4.4,.5,1.5,10,.9,"#b3a994",T.stone),N.box(ut*6.2,9.6,.5,1.8,.5,1.2,"#c4baa6",T.stone);N.box(0,8.1,.5,3.2,1.1,.3,"#5b5448",T.stone)}function H(N,b,M,L,F,Y){let O=M.o.high,Z=M.k==="bs",V=O?"#a8402c":Z?"#c9c4b6":"#50695f",ct=Z?T.concrete:T.paint,ut=M.a-2,tt=M.b+2;if(N.a=b.a=.5,Z)A(N,[[-2.6,.35],[-2.6,-.4],[-1.4,-1.5],[1.4,-1.5],[2.6,-.4],[2.6,.35]],L,F,5,V,ct,{flip:!0});else for(let mt of[-1.25,1.25])A(N,[[mt-.22,-.16],[mt-.22,-1.7],[mt+.22,-1.7],[mt+.22,-.16]],L,F,6,V,ct,{flip:!0});for(let mt=Math.ceil(L/5)*5;mt<F;mt+=5){P(b,mt,0),Z||(b.box(0,-.95,0,2.3,.16,.16,V,ct,{bot:1}),b.box(0,-.95,0,2.9,.1,.1,V,ct,{rz:.5}));for(let ot of[-2.55,2.55])b.box(ot,.55,0,.07,1.2,.07,Z?"#7b8f93":"#8c9490",T.metal);Z||b.box(2.1,-.12,0,1.1,.06,5.05,"#6d5a46",T.wood,{bot:1})}for(let mt of[-2.55,2.55])for(let ot of[.6,1.12])A(b,[[mt-.03,ot+.03],[mt+.03,ot+.03],[mt+.03,ot-.03],[mt-.03,ot-.03],[mt-.03,ot+.03]],L,F,5,Z?"#7b8f93":"#8c9490",T.metal,{flip:!0});let dt=Z?24:O?1e9:30,ht=(mt,ot,Et,xt,j)=>{let I=w(mt,0)-h.get(h.ch.y,mt)-1;if(P(N,mt,0),Z){for(let rt of[-1.2,1.2])N.lathe(rt,I,0,[[.75,0],[.6,Et-I]],10,j,xt);N.box(0,Et+.2,0,4.6,.8,1.5,j,xt,{bot:1})}else N.lathe(0,I,0,[[2.6,0],[2.3,1.2],[1.75,Et-I-.7],[2.1,Et-I-.5],[2.1,Et-I]],8,j,xt),N.box(0,Et+.05,0,4,.4,2.4,Zi(j,1.1),xt,{bot:1})};if(O){let mt=ut+14,ot=tt-14,Et=(mt+ot)/2,xt=(ot-mt)/2,j=Math.min(17,xt*.42),I=at=>-2.6-j*((at-Et)/xt)**2,rt=Math.round((ot-mt)/7),Q=at=>mt+(ot-mt)*at/rt;for(let at=0;at<rt;at++){let U=Q(at),z=Q(at+1);if(!(U<L-.01||U>=F-.01))for(let wt of[-1.9,1.9]){let gt=(Ct,Pt)=>{h.pos(Ct,v);let Vt=wt*(1+(-Pt-2)*.028);return[v.x+Math.cos(v.h)*Vt,v.y+Pt,v.z+Math.sin(v.h)*Vt]};if(N.at(0,0,0),N.tube(gt(U,I(U)),gt(z,I(z)),.34,6,V,ct),N.tube(gt(U,I(U)-1.7),gt(z,I(z)-1.7),.28,6,V,ct),N.tube(gt(U,I(U)-1.7),gt(z,I(z)),.13,4,V,ct),N.tube(gt(U,I(U)-1.7),gt(U,-1.6),.17,5,V,ct),b.at(0,0,0),-I(U)>6&&b.tube(gt(U,I(U)),gt(z,-1.6),.08,4,V,ct),wt<0){let Ct=(Pt,Vt)=>{h.pos(Pt,v);let se=1.9*(1+(-Vt-2)*.028);return[v.x+Math.cos(v.h)*se,v.y+Vt,v.z+Math.sin(v.h)*se]};b.tube(gt(U,I(U)),Ct(U,I(U)),.12,4,V,ct),b.tube(gt(U,I(U)),Ct(z,I(z)),.08,4,V,ct)}}}for(let at of[mt,ot])at>=L&&at<F&&(P(N,at,0),N.box(0,I(at)-3.2,0,6.5,6.5,4.5,"#9c9384",T.stone),N.lathe(0,I(at)-2,0,[[2,0],[1.5,-I(at)-.5]],8,"#a79e8e",T.stone))}else for(let mt=ut+dt;mt<tt-10;mt+=dt)mt>=L&&mt<F&&ht(mt,2,-1.9,Z?T.concrete:T.stone,Z?"#b9b3a4":"#9c9384")}let st=[],K=[],ft=null,it=N=>{let b=1e9,M=-1e9;for(let L of h.segs)L.o.loop&&(b=Math.min(b,L.a),M=Math.max(M,L.b));return b>M?null:[b,M]},Rt=null,yt=N=>Rt?4.7*Xe(Rt[0],Rt[0]+45,N)*Xe(Rt[1],Rt[1]-45,N):0,St=N=>Rt&&N>Rt[0]&&N<Rt[1];function jt(N){let{q:b,a:M,b:L}=N,F=b.k==="tn",Y=b.k==="br"||b.k==="bs",O=Fe(x*977+N.i*131),Z=new Ee,V=new Ee,ct=[],ut=F?new Ee:null,tt=b.o.st!==void 0,dt=b.k[0]==="f"||b.k==="hf"||b.k==="st";st=[],C=[];let ht=Math.max(2,Math.ceil((L-M)/5)),mt=[],ot=d.season;for(let U=-1;U<=ht+1;U++){let z=M+(L-M)*U/ht,wt=en.map(gt=>{let Ct=w(z,gt);F?Ct=Math.max(Ct,oe(z,gt)):Math.abs(gt)<5&&(Ct-=.32);let[Pt,Vt]=E(z,gt);return[Pt,Ct,Vt]});mt.push(wt)}if(F){for(let[U,z]of[[M===b.a&&1,1],[L===b.b&&ht+1,-1]])if(U){Z.at(0,0,0),Z.a=.8;for(let wt=0;wt<en.length-1;wt++){if(Math.abs(en[wt]+en[wt+1])<12)continue;let gt=z>0?M:L,Ct=mt[U][wt],Pt=mt[U][wt+1],Vt=w(gt,en[wt])-1,se=w(gt,en[wt+1])-1;if(Ct[1]-Vt<1.3&&Pt[1]-se<1.3)continue;let pe=[[Ct[0],Vt,Ct[2]],[Pt[0],se,Pt[2]],Pt,Ct];Z.quad(...z>0?pe:[pe[1],pe[0],pe[3],pe[2]],[192,189,168],T.grass)}}}let Et=(U,z)=>{let wt=mt[U],gt=wt[Math.max(0,z-1)],Ct=wt[Math.min(en.length-1,z+1)],Pt=mt[Math.max(0,U-1)][z],Vt=mt[Math.min(mt.length-1,U+1)][z],se=Ct[0]-gt[0],pe=Ct[1]-gt[1],qe=Ct[2]-gt[2],Ae=Vt[0]-Pt[0],ke=Vt[1]-Pt[1],Se=Vt[2]-Pt[2],Te=qe*ke-pe*Se,Oe=se*Se-qe*Ae,Ye=pe*Ae-se*ke,Qe=Math.hypot(Te,Oe,Ye)||1,un=Oe>0?-1:1;return Te*=-un,Oe*=-un,Ye*=-un,[Te/Qe,Oe/Qe,Ye/Qe]};Z.at(0,0,0);for(let U=1;U<=ht;U++)for(let z=0;z<en.length-1;z++){let wt=(en[z]+en[z+1])/2,gt=Math.abs(wt),Ct=[[U,z],[U+1,z],[U+1,z+1],[U,z+1]].map(([Se,Te])=>[mt[Se][Te],Et(Se,Te)]),Pt=(Ct[0][1][1]+Ct[2][1][1])/2,Vt=M+(L-M)*(U-.5)/ht,se=T.grass,pe="#c0bda8",qe=.8;if(gt<5&&!Y&&!F?(se=T.gravel,pe="#a59c8e"):gt<6.5&&!Y?(se=T.dirt,pe="#b3a78c"):(gt>45||!dt&&gt>20)&&(qe=gt>70?.15:.3),b.w&&(Ct[0][0][1]+Ct[2][0][1])/2<h.get(h.ch.ys,Vt)-b.w+1.4&&gt<150&&se===T.grass&&(qe=.8),dt&&!tt&&gt>10&&gt<58){let Se=Math.floor(Vt/21)*7+Math.floor(gt/13)*3+(wt>0?1:0),Te=Math.abs(Math.sin(Se*12.9));Te<.7&&(se=ot==="winter"?T.dirt:Te<.35?T.grass:T.dirt,pe=se===T.dirt?ot==="autumn"?"#c9a24a":ot==="winter"?"#b8a47c":"#8d7350":ot==="autumn"?"#ffdb70":"#d8e07a")}Z.a=qe;let ke=Z.p.length/3;for(let[Se,Te]of Ct)Z.v(Se[0],Se[1],Se[2],Te[0],Te[1],Te[2],se===T.grass?[192,189,b.w?168*Xe(.7,2.1,Se[1]-h.get(h.ch.ys,Vt)+b.w):168]:Z.hx(pe),Se[0]+(se===T.rock?Se[2]*.5:0),se===T.rock?Se[1]+Se[2]*.3:Se[2],se);Z.i.push(ke,ke+3,ke+2,ke,ke+2,ke+1)}if(dt&&!tt)for(let U of[-1,1])for(let z=Math.ceil(M/21)*21;z<L;z+=21)for(let Ct=11;Ct<56;Ct+=9){let Pt=E(z,U*Ct),Vt=E(z,U*(Ct+9)),se=w(z,U*Ct)+.12,pe=w(z,U*(Ct+9))+.12;V.at(0,0,0),V.tube([Pt[0],se,Pt[1]],[Vt[0],pe,Vt[1]],.4,4,"#a99b70",T.grass)}let xt=(U,z,wt,gt)=>{let Ct=z?{off:z}:{},Pt=F?{a:Vt=>Wt(Math.min(Vt-b.a,b.b-Vt)/60,0,1)}:{};Y||A(U,[[-2.5,-.33],[-1.55,-.02],[1.55,-.02],[2.5,-.33]].reverse(),M,L,5,"#a89e90",T.gravel,{...Ct,...Pt});for(let Vt of[-.76,.76])A(U,[[Vt+.06,.02],[Vt+.036,.17],[Vt-.036,.17],[Vt-.06,.02]],M,L,5,"#8f7f70",T.metal,{...Ct,...Pt})},j=F?ut:Z;F&&(j.a=1),xt(j),St((M+L)/2)&&xt(Z,yt);for(let U=Math.ceil(M/.72)*.72;U<L;U+=.72)for(let z of St(U)&&yt(U)>.7?[0,yt(U)]:[0]){let wt=F?ut:V;F&&(wt.a=Wt(Math.min(U-b.a,b.b-U)/60,0,1)),P(wt,U,z),wt.box(0,.015,0,2.3,.1,.22,Qt(b)?"#a9a498":"#7d6048",Qt(b)?T.concrete:T.wood,{nb:0})}if(F){let z=[[3,-.4],[2.95,3.2]];for(let gt=1;gt<12;gt++){let Ct=Math.PI*gt/12;z.push([Math.cos(Ct)*2.95,3.2+Math.sin(Ct)*3])}z.push([-2.95,3.2],[-3,-.4]);let wt={a:gt=>Wt(Math.min(gt-b.a,b.b-gt)/60,0,1),flip:!0};A(ut,z,M,L,4,"#8f877b",T.block,wt),A(ut,[[3,-.02],[2.2,-.02]],M,L,5,"#7d766b",T.concrete,wt),A(ut,[[-2.2,-.02],[-3,-.02]],M,L,5,"#7d766b",T.concrete,wt);for(let gt of[2.5,2.75])A(ut,[[2.9,gt],[2.82,gt],[2.82,gt+.07],[2.9,gt+.07]],M,L,5,"#2a2a28",T.plain,wt);for(let gt=Math.ceil(M/24)*24;gt<L;gt+=24)ut.a=1,P(ut,gt,-2.8),ut.box(0,3.1,0,.12,.16,.5,"#ffc97a",T.lamp),ut.a=Wt(Math.min(gt-b.a,b.b-gt)/60,0,1),gt+13<L&&(P(ut,gt+12,2.93),ut.box(0,1.1,0,.1,2.1,1.1,"#26231f",T.plain));M===b.a&&k(Z,b.a,1,O),L===b.b&&k(Z,b.b,-1,O)}Y&&H(Z,V,b,M,L,O),tt&&M<=b.a+62&&L>b.a+62&&G(Z,V,b,O);let I=U=>{for(let z of[-1,1]){let wt=h.at(Wt(U+z*45,0,h.L));if(wt.w)return wt}return null},rt=b.w?b:I((M+L)/2)&&I(M)&&I(L)?I((M+L)/2):I(M)&&M-b.a<5?I(M):I(L)&&b.b-L<5?I(L):null;if(rt&&!F){let U=b.w?Zt(b.k):Zt(rt.k),z=[],wt=[],gt=[],Ct=[],Pt=[2,12,25,45,75,120,200,330,560,900],Vt=pe=>h.get(h.ch.ys,pe)-h.get(ee,pe);for(let pe of U){let qe=Math.max(2,Math.ceil((L-M)/8)),Ae="sb".includes(rt.k[0])&&rt.k!=="br",ke=Pt.length-(Ae?0:3),Se=z.length/3;for(let Te=0;Te<=qe;Te++){let Oe=M+(L-M)*Te/qe,Ye=Vt(Oe),Qe=(Vt(Oe+6)-Vt(Oe-6))/12,un=Wt(Math.abs(Qe)*5-.1,0,1);for(let fn=0;fn<ke;fn++){let[Mt,At]=E(Oe,pe*(fn||U.length<2?Pt[fn]:0));z.push(Mt,Ye,At),wt.push(0,1,0);let Nt=Wt(1-(Ye-w(Oe,pe*Math.min(520,Pt[fn])))/1.6,0,1)*.5,R=Math.max(un,Nt);gt.push(re(1,2.6,R),re(1,2.1,R),re(1,2,R))}}for(let Te=0;Te<qe;Te++)for(let Oe=0;Oe<ke-1;Oe++){let Ye=Se+Te*ke+Oe,Qe=Ye+1,un=Ye+ke,fn=un+1;pe>0?Ct.push(Ye,Qe,fn,Ye,fn,un):Ct.push(Ye,fn,Qe,Ye,un,fn)}}let se=new we;se.setAttribute("position",new _e(z,3)),se.setAttribute("normal",new _e(wt,3)),se.setAttribute("color",new _e(gt,3)),se.setIndex(Ct),ct.push(se)}let Q=U=>{let z=h.at(U);return z.o.st!==void 0&&(z.o.side||1)<0?6.8:-5.4};if(!F&&!Y)for(let U=Math.ceil(M/40)*40;U<L;U+=40){let z=Q(U);P(V,U,z);let wt=Math.min(0,w(U,z)-v.y)-.4;V.a=.5,V.lathe(0,wt,0,[[.15,0],[.1,7.2-wt]],6,"#6e5642",T.wood);for(let gt of[6.4,5.8]){V.box(0,gt,0,1.7,.1,.1,"#5f4a38",T.wood,{bot:1});for(let Ct of[-.75,-.3,.3,.75])V.lathe(Ct,gt+.05,0,[[.04,0],[.055,.08],[.02,.15]],5,"#e8ede8",T.paint)}if(U+40<h.L+60&&!["tn","br","bs"].includes(h.at(U+40).k))for(let[gt,Ct]of[[-.75,6.6],[.75,6.6],[-.3,6],[.75,6]]){let Pt=null;for(let Vt=0;Vt<=5;Vt++){let se=Vt/5,pe=U+40*se,qe=re(z,Q(U+40),se)+gt;h.pos(pe,v);let Ae=[v.x+Math.cos(v.h)*qe,v.y+Ct-3.4*se*(1-se),v.z+Math.sin(v.h)*qe];Pt&&(V.at(0,0,0),V.tube(Pt,Ae,.016,3,"#2b2a28")),Pt=Ae}}}for(let U of h.items)if(U.s>=M&&U.s<L&&!F){let z=P(V,U.s,2.75+(St(U.s)?4.4:0),0),wt=gt=>z.lathe(0,-.6,0,[[.05,0],[.05,gt+.6]],6,"#d9d4c6",T.paint);if(U.t==="lim"){wt(2.7);let gt=Ff.indexOf(U.v);Ai(z,[-.45,1.75,.07],[.45,1.75,.07],[.45,2.65,.07],[-.45,2.65,.07],gs(gt,0))}U.t==="whis"&&(wt(2.6),Ai(z,[-.42,1.7,.07],[.42,1.7,.07],[.42,2.54,.07],[-.42,2.54,.07],gs(0,1))),U.t==="xing"&&D(Z,V,U.s,O)}for(let U of h.items)if(U.t==="tun"&&U.s-60>=M&&U.s-60<L&&!F){let z=P(V,U.s-60,2.75,0);z.lathe(0,-.6,0,[[.05,0],[.05,3]],6,"#d9d4c6",T.paint),Ai(z,[-.4,1.6,.07],[.4,1.6,.07],[.4,2.4,.07],[-.4,2.4,.07],gs(3,1))}if(b.o.town){for(let U of[-1,1])if(!(w((M+L)/2,U*30)-h.get(h.ch.y,(M+L)/2)<-6||Math.abs(w((M+L)/2,U*22)-h.get(h.ch.y,(M+L)/2))>9))for(let z=M+8;z<L-4;z+=13+O()*6)h.items.some(wt=>wt.t==="xing"&&Math.abs(wt.s-z)<9)||(q(Z,z,U*(17+O()*5),O),O()<.6&&q(Z,z+4,U*(33+O()*8),O))}else if(dt&&!tt&&O()<.75){let U=O()<.5?-1:1,z=re(M,L,.5);if(w(z,U*30)-h.get(h.ch.y,z)>-5)if(O()<.5)q(Z,z,U*(38+O()*9),O,1.1);else for(let wt=0;wt<3;wt++){let gt=P(Z,z,U*(20+wt*7),0,0,1);for(let Ct=0;Ct<6;Ct++){let Pt=Math.PI*Ct/6,Vt=Math.PI*(Ct+1)/6;gt.quad([Math.cos(Pt)*2.6,Math.sin(Pt)*2.4,11],[Math.cos(Pt)*2.6,Math.sin(Pt)*2.4,-11],[Math.cos(Vt)*2.6,Math.sin(Vt)*2.4,-11],[Math.cos(Vt)*2.6,Math.sin(Vt)*2.4,11],"#e4e9e6",T.paint)}for(let Ct of[11,-11])for(let Pt=0;Pt<6;Pt++){let Vt=Math.PI*Pt/6,se=Math.PI*(Pt+1)/6,pe=Ct>0?[Vt,se]:[se,Vt];gt.tri([0,0,Ct],[Math.cos(pe[0])*2.6,Math.sin(pe[0])*2.4,Ct],[Math.cos(pe[1])*2.6,Math.sin(pe[1])*2.4,Ct],"#d3dad6",T.paint)}}}if(b.k==="ct"||b.k==="dr"||b.k==="dl"){let U=b.k==="ct"?[-1,1]:b.k==="dr"?[-1]:[1];for(let z of U)for(let wt=0;wt<7;wt++){let gt=re(M,L,O()),Ct=z*(6.5+O()*9);h.pos(gt,v);let Pt=E(gt,Ct),Vt=.7+O()*1.9;Z.at(Pt[0],w(gt,Ct)+Vt*.2,Pt[1],O()*6),Z.blob(0,0,0,Vt,Vt*.8,Vt*.9,7,["#a4978a","#8f8476","#b3a792"][O()*3|0],T.rock,{r:O,j:.4,sh:.6})}for(let z of U)A(V,z>0?[[4.3,-.4],[4.3,.75],[4.75,.75],[4.75,-.4]]:[[-4.75,-.4],[-4.75,.75],[-4.3,.75],[-4.3,-.4]],M,L,6,"#b0a48f",T.stone,{flip:!0})}if(!F&&!Y&&!tt){for(let U of[-1,1])if(h.get(h.side[(U>0?9:0)+2],(M+L)/2)<-5){for(let z=Math.ceil(M/3)*3;z<L;z+=3)P(V,z,U*4.6,0),V.box(0,.35,0,.16,1,.16,"#e8e4d8",T.concrete);for(let z of[.45,.75])A(V,[[U*4.6-.03,z+.05],[U*4.6+.03,z+.05],[U*4.6+.03,z-.05],[U*4.6-.03,z-.05],[U*4.6-.03,z+.05]],M,L,6,"#aeb4b2",T.metal,{flip:!0})}}if(Zt(b.k).length&&b.k[0]==="s"&&!tt)for(let U=0;U<9;U++){let z=Zt(b.k)[0],wt=re(M,L,O()),gt=z*(17+O()*22),Ct=E(wt,gt),Pt=1+O()*2.6;Z.at(Ct[0],h.get(h.ch.ys,wt)-b.w+O()*.8-.3,Ct[1],O()*6),Z.blob(0,0,0,Pt,Pt*.75,Pt*.9,7,"#7d776d",T.rock,{r:O,j:.4,sh:.6})}te(N,b,M,L,O,tt,F,Y),N.lamps=C;let at=(U,z,wt)=>{if(!U||!U.i.length)return null;let gt=new be(U.geo(),z);return gt.matrixAutoUpdate=!1,gt.castShadow=wt,gt.receiveShadow=!0,i.add(gt),N.m.push(gt),gt};N.m=[],at(Z,e,!0),N.D=at(V,e,!0),at(ut,o,!1);for(let U of ct){let z=new be(U,a);z.matrixAutoUpdate=!1,z.receiveShadow=!0,i.add(z),N.m.push(z)}N.tris=N.m.reduce((U,z)=>U+z.geometry.index.count/3,0),N.tr=st.map(U=>{let z=U.h!==void 0?(h.pos(U.s,v),[v.x+Math.cos(v.h)*U.d,v.y+U.h,v.z+Math.sin(v.h)*U.d]):(()=>{let[Pt,Vt]=E(U.s,U.d);return[Pt,lt(U.s,U.d)+(U.y||0),Vt]})(),wt=U.z||1,gt=O()*6.28;Tt.compose(Lt.set(...z),Ut.setFromAxisAngle(Gt,gt),$t.set(wt*(U.w||1),wt,wt*(U.w||1)));let Ct=f.set(U.c||"#fff");return{k:U.k,x:z[0],z:z[2],m:Tt.toArray(new Float32Array(16)),c:[Ct.r,Ct.g,Ct.b]}}),N.on=!0,u=-999}let oe=(N,b)=>{let M=Math.abs(b);return h.get(h.ch.y,N)+8.6+Wt(M-7,0,14)*.5-Math.max(0,M-24)*1.2},lt=(N,b)=>{if(h.at(Wt(N,0,h.L)).k==="tn")return Math.max(w(N,b),oe(N,b));if(Math.abs(b)<12)return w(N,b);let M=0;for(;M<en.length-2&&en[M+1]<b;)M++;return re(w(N,en[M]),w(N,en[M+1]),Wt((b-en[M])/(en[M+1]-en[M]),0,1))},Tt=new ne,Lt=new W,Ut=new Ze,$t=new W,Gt=new W(0,1,0),Qt=N=>N.k==="bs"||N.k==="tn",ee=null,Zt=N=>N==="br"||N==="bs"?[-1,1]:["vr","fr","sr","fs","kr"].includes(N)?[1]:["vl","fl","sl"].includes(N)?[-1]:[];function D(N,b,M,L){for(let F of[-1,1])for(let Y=1.6;Y<46;Y+=4){let O=E(M,F*Y),Z=E(M,F*(Y+4)),V=Y<5?h.get(h.ch.y,M)+.12:w(M,F*Y)+.14,ct=Y+4<5?h.get(h.ch.y,M)+.12:w(M,F*(Y+4))+.14;h.pos(M,v);let ut=Math.sin(v.h)*2.3,tt=-Math.cos(v.h)*2.3;N.at(0,0,0);let dt=[[O[0]-ut,V,O[1]-tt],[Z[0]-ut,ct,Z[1]-tt],[Z[0]+ut,ct,Z[1]+tt],[O[0]+ut,V,O[1]+tt]];F>0?N.quad(...dt,"#77746e",T.concrete):N.quad(dt[1],dt[0],dt[3],dt[2],"#77746e",T.concrete)}P(b,M,0),b.box(0,.09,0,1.34,.1,4.6,"#8a7a66",T.wood);for(let F of[-1.25,1.25])b.box(F,.09,0,.75,.1,4.6,"#8a7a66",T.wood);for(let[F,Y]of[[4.4,-3.4],[-4.4,3.4]]){let O=P(b,M+Y,F,0,F>0?1.57:-1.57);O.lathe(0,-.3,0,[[.07,0],[.07,3.4]],7,"#e8d23c",T.paint,{});for(let Z=0;Z<3;Z++)O.lathe(0,.4+Z,0,[[.076,0],[.076,.45]],7,"#26241f",T.paint);Ai(O,[-.42,2.5,-.09],[.42,2.5,-.09],[.42,3.34,-.09],[-.42,3.34,-.09].map((Z,V)=>Z),gs(2,1)),O.box(0,2.15,0,1,.12,.1,"#2a2926",T.paint)}}function te(N,b,M,L,F,Y,O,Z){let V=d.season==="winter",ct=d.season==="spring",ut=ot=>h.get(h.ch.y,ot),tt=L-M,dt=b.k,ht=(ot,Et,xt,j,I,rt)=>st.push({k:ot,s:Et,d:xt,z:j,c:I,w:rt}),mt=(ot,Et)=>w(ot,Et)<h.get(h.ch.ys,ot)-(b.w||99)+.8;for(let ot of[-1,1]){let Et=tt*(O?.95:1)|0;for(let xt=0;xt<Et;xt++){let j=M+F()*tt,I=F(),rt=ot*re(O?9:15,330,I*I);if(Y&&Math.abs(rt)<34||Z&&Math.abs(rt)<24||Math.abs(w(j,rt*1.12)-w(j,rt*.88))/(Math.abs(rt)*.24)<.16&&Math.abs(rt)<70||mt(j,rt))continue;let at=F()+Math.sin(j*.02+rt*.03)*.25,U=.75+F()*.75,z=["#fff","#dfe8d8","#f4e6cc","#d8e0d0"][F()*4|0];at<.5?ht("fir",j,rt,U,z):at<.62?ht("pine",j,rt,U*.95,z):at<.86?ht("broad",j,rt,U,z):ht("broad2",j,rt,U,z)}}if(!O&&!Z&&!Y)for(let ot of[-1,1])for(let Et=0;Et<3;Et++){let xt=M+F()*tt,j=ot*(8.5+F()*5),I=w(xt,j)-ut(xt);I<-5||I>6||mt(xt,j)||h.items.some(rt=>rt.t==="xing"&&Math.abs(rt.s-xt)<12)||(F()<.5?ht(F()<.5?"broad":"broad2",xt,j,.7+F()*.4,"#fff"):ht(F()<.5?"pine":"bush",xt,j,.9+F()*.3,"#fff"))}if(b.o.bloom||Y&&[0,1,4].includes(b.o.st)){let ot=Y?-(b.o.side||1):1;for(let Et=M+3;Et<L;Et+=7.5)for(let xt of Y?[ot]:[-1,1]){let j=xt*(Y?6.6:7),I=w(Et,j)-ut(Et);I>-4&&I<4&&ht("broad",Et,j,.95+F()*.2,"#fff")}}else if(Y){let ot=-(b.o.side||1);for(let Et=M+5;Et<L;Et+=12)ht(b.o.st%2?"pine":"broad2",Et,ot*(8+F()*3),.9+F()*.3,"#fff")}if(Y)for(let ot of[b.a+40,b.a+86])ot>=M&&ot<L&&ht(b.o.st%3?"broad2":"pine",ot,(b.o.side||1)*11,1.1,"#fff");if(!O&&!Z){let ot=tt*2.1|0,Et=ct?["#f7e26a","#ffffff","#f2a8c4"]:d.season==="autumn"?["#f4a8c8","#ffffff","#e87ab0"]:["#ffffff","#f2d34a","#9a7ad8"];for(let xt=0;xt<ot;xt++){let j=M+F()*tt,I=(F()<.5?-1:1)*(5+F()*F()*13);if(Y&&I*(b.o.side||1)>0||mt(j,I))continue;let rt=w(j,I)-ut(j),Q=F();Math.abs(rt)>9||(Q<.5?ht("grass",j,I,.8+F()*.7,V?"#c9a76a":d.season==="autumn"?"#d8b05a":d.season==="spring"?"#8fbf4a":"#5f9a3a"):Q<.72&&!V?ht("flower",j,I,.9+F()*.6,Et[F()*3|0]):Q<.84?ht("bush",j,I+Math.sign(I)*2.5,.6+F()*.6,"#fff"):(rt<-1||V)&&ht("reed",j,I,.8+F()*.5,V?"#d9bd8c":d.season==="autumn"?"#e8d3a4":"#9ab86a"))}for(let xt of Zt(dt))if(b.w&&dt[0]!=="s")for(let j=0;j<tt*.5;j++){let I=M+F()*tt,rt=xt*(10+F()*9);!mt(I,rt)&&w(I,rt)<ut(I)-2.4&&ht("reed",I,rt,1+F()*.6,V?"#d9bd8c":d.season==="autumn"?"#eedcb4":"#a8c070")}}}let et={};function pt(N,b,M=0,L=0){for(let O of Gc)et[O]=0;let F=p*p,Y=58*58;for(let O of m)if(O.on)for(let Z of O.tr){let V=Z.x-N,ct=Z.z-b,ut=V*V+ct*ct;if(ut>1500&&V*M+ct*L<Math.sqrt(ut)*.3*kt.wide)continue;let tt=Z.k;if(tt==="grass"||tt==="reed"||tt==="flower"||tt==="bush"){if(ut>(tt==="flower"||tt==="grass"?Y:90*90))continue}else{if(kt.clear&&ut<500&&V*M+ct*L>-7)continue;if(ut>F){if(ut>36100&&(Math.abs(Z.x*7)|0)%3===0)continue;tt+="F"}}let dt=c[tt],ht=et[tt];if(ht>=dt.instanceMatrix.count){if(!tt.endsWith("F")&&c[tt+"F"]&&et[tt+"F"]<c[tt+"F"].instanceMatrix.count){let mt=c[tt+"F"],ot=et[tt+"F"]++;mt.instanceMatrix.array.set(Z.m,ot*16),mt.instanceColor.array.set(Z.c,ot*3)}continue}dt.instanceMatrix.array.set(Z.m,ht*16),dt.instanceColor.array.set(Z.c,ht*3),et[tt]++}for(let O of Gc){let Z=c[O];Z.count=et[O];for(let V of[Z.instanceMatrix,Z.instanceColor])V.clearUpdateRanges(),V.addUpdateRange(0,et[O]*V.itemSize),V.needsUpdate=!0;Z.visible=et[O]>0}}let bt=N=>{for(let b of N.m||[])i.remove(b),b.geometry.dispose();N.m=null,N.tr=null,N.on=!1,N.D=null},kt={G:i,mat:e,leafM:n,tunM:o,waterM:a,tu:r,inst:c,xy:(N,b)=>E(N,b),gy:(N,b)=>w(N,b),loopD:yt,get chunks(){return m},get R(){return h},get mills(){return K},get beam(){return ft},loop:()=>Rt,start(N,b){for(let F of m)F.on&&bt(F);h=N,d=b,x=(b.i+3)*1.37+(b.day||0)%97,m=[],K=[],ft=null,Rt=it(),ee=new Float32Array(h.n);let M=0;for(let F=0;F<h.n;F++)h.ch.wl[F]&&(M=h.ch.wl[F]),ee[F]=M;M=0;for(let F=h.n-1;F>=0;F--)if(h.ch.wl[F]&&(M=h.ch.wl[F]),!h.ch.wl[F]){let Y=0;for(let O=1;O<40&&!Y;O++)Y=h.ch.wl[Math.max(0,F-O)]?h.ch.wl[Math.max(0,F-O)]:h.ch.wl[Math.min(h.n-1,F+O)]||0;ee[F]=Y||M||8}{let F=Float32Array.from(ee),Y=11;for(let O=0;O<2;O++){let Z=Float32Array.from(O?ee:F);for(let V=0;V<h.n;V++){let ct=0;for(let ut=-Y;ut<=Y;ut++)ct+=Z[Wt(V+ut,0,h.n-1)];ee[V]=ct/(2*Y+1)}}}let L=[{...h.segs[0],a:-240,b:0,k:"ff",w:0,o:{},ext:1},...h.segs,{...h.segs[h.segs.length-1],a:h.L,b:h.L+480,k:"ff",w:0,o:{},ext:1}];for(let F of L){let Y=F.o.st!==void 0?1:Math.max(1,Math.round((F.b-F.a)/62));for(let O=0;O<Y;O++)m.push({i:m.length,q:F,a:re(F.a,F.b,O/Y),b:re(F.a,F.b,(O+1)/Y),on:!1})}u=-999},ahead:t?640:780,need(N){for(let b of m)if(!b.on&&b.b>N-140&&b.a<N+kt.ahead)return b;return null},wide:1,clear:0,hx:0,hz:0,step(N,b,M,L,F=0,Y=0){for(let ct of m)ct.on&&(ct.b<N-200||ct.a>N+900)&&bt(ct);let O=kt.need(N),Z=0;for(;O&&(L||Z<1);)jt(O),Z++,O=kt.need(N);for(let ct of m)ct.D&&(ct.D.visible=ct.a-N<230&&N-ct.b<120);let V=b+M*1.7;(Math.hypot(b-kt.fx,M-kt.fz)>9||u<0||Math.abs(F-kt.hx)+Math.abs(Y-kt.hz)>.2)&&(kt.hx=F,kt.hz=Y,kt.fx=b,kt.fz=M,u=1,pt(b,M,F,Y))},fx:1e9,fz:0,lampList(){let N=[];for(let b of m)b.on&&N.push(...b.lamps);return N}};return kt}var Ji=s=>new Yt(s),ii=(s=0,t=0,e=0)=>new W(s,t,e),Ux={spring:{leaf:"#f3b4c6",leaf2:"#a6c45c",grass:"#84a050",fly:1,fc:"#ffd0de"},summer:{leaf:"#5c9040",leaf2:"#7fae45",grass:"#66963f",fly:0,fc:"#fff"},autumn:{leaf:"#c25a2c",leaf2:"#e8a824",grass:"#a48e4c",fly:2,fc:"#eaa42e"},winter:{leaf:"#a89c94",leaf2:"#a59a88",grass:"#a0946e",fly:0,fc:"#ffffff",bare:.62}},kx={morning:{d:[.74,.36,.45],sc:"#ffd2a0",si:4.2,top:"#5b9bd0",hor:"#f9e0bd",cl:"#fff6ea",hs:"#d2d8e2",hg:"#a88e6c",hi:1.05,fc:"#d3dbdf",fs:"#ffdcaa",fd:.0021,k:.4,rg:"#8ba6b4"},day:{d:[-.5,.72,.5],sc:"#fff0d4",si:4.1,top:"#3a86cc",hor:"#cfe6f0",cl:"#ffffff",hs:"#c5defa",hg:"#8f8a66",hi:1.15,fc:"#c4dbe6",fs:"#fff0cf",fd:.0017,k:.46,rg:"#7fa4b8"},gold:{d:[-.82,.27,.36],sc:"#ffac62",si:4.7,top:"#6a8dc0",hor:"#ffd294",cl:"#ffe2ba",hs:"#b6c2e4",hg:"#a87c52",hi:1.45,fc:"#e2c6a4",fs:"#ffbf74",fd:.0023,k:.55,rg:"#a08c94"},dusk:{d:[-.86,.16,.3],sc:"#ff8450",si:3.2,top:"#3c4d8c",hor:"#ffa67a",cl:"#ee9c94",hs:"#a3a4dc",hg:"#806060",hi:1.1,fc:"#b08c9c",fs:"#ff9a66",fd:.0025,k:.6,n:.55,rg:"#6c5f80"},mist:{d:[.7,.3,.5],sc:"#ffe8cc",si:2.1,top:"#a9bcc6",hor:"#eee9de",cl:"#e6e8e6",hs:"#d6dfe4",hg:"#a09a88",hi:1.5,fc:"#dcdfdc",fs:"#fff0d8",fd:.0052,k:.75,rg:"#c4cfd0"},rain:{d:[-.3,.85,.35],sc:"#cfdbe4",si:1.05,top:"#6c7b87",hor:"#aab7bd",cl:"#838f96",hs:"#c0ced6",hg:"#74725f",hi:1.7,fc:"#9caab0",fs:"#aeb9bc",fd:.0038,k:.9,n:.3,rg:"#87969c"},overcast:{d:[.5,.6,.45],sc:"#f5e6d2",si:2.1,top:"#8b99a6",hor:"#d2d5d2",cl:"#b2babf",hs:"#cdd7de",hg:"#8b8570",hi:1.55,fc:"#bcc5c8",fs:"#e0d9c8",fd:.0027,k:.82,n:.08,rg:"#98a6ac"},snow:{d:[.62,.34,.5],sc:"#ffe4c8",si:2.9,top:"#8aa6c4",hor:"#ece7e2",cl:"#e8ebf0",hs:"#cddaf0",hg:"#a9adb8",hi:1.3,fc:"#d2dae3",fs:"#ffe9d0",fd:.003,k:.7,n:.16,rg:"#b4c2d0"},night:{d:[-.5,.5,-.62],sc:"#8fa8e6",si:1.05,top:"#0b1430",hor:"#2c3c6a",cl:"#26325a",hs:"#6f86cc",hg:"#46445a",hi:1.3,fc:"#1c2748",fs:"#33457c",fd:.0026,k:.46,n:1,rg:"#1b2547"},snownight:{d:[-.4,.7,.4],sc:"#8ea4d8",si:.7,top:"#141b30",hor:"#36415f",cl:"#333e5c",hs:"#7f92c8",hg:"#5c6480",hi:1.45,fc:"#2c3652",fs:"#38456a",fd:.0062,k:.95,n:1,rg:"#2a3450"}};function zf(s,t){let e=new Ur,n=t?1536:2048,i=44;s.shadowMap.enabled=!0,s.shadowMap.type=bc,s.toneMapping=Vr;let r=new rr("#fff",3),o=new aa("#fff","#888",1),a=new sr("#ffe2b0",0,150,.3,.7,.9);r.castShadow=!0,r.shadow.mapSize.setScalar(n),Object.assign(r.shadow.camera,{left:-i,right:i,top:i,bottom:-i,near:1,far:260}),r.shadow.bias=-7e-4,r.shadow.normalBias=.09,e.add(r,r.target,o,a,a.target),ye.uTex.value=Nf(),ye.uSign.value=Of();let l=Bf(e,t),c={top:{value:Ji("#fff")},hor:{value:Ji("#fff")},cc:{value:Ji("#fff")},sd:{value:ii(0,1,0)},sc:{value:Ji("#fff")},rg:{value:Ji("#8aa")},fc:{value:Ji("#8aa")},sea:{value:ii(1,0,0)},k:{value:.5},sn:{value:0},uNight:ye.uNight,uTime:ye.uTime},f=new be(new ia(900,32,24),new Ne({side:cn,depthWrite:!1,uniforms:c,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,cc,sd,sc,rg,fc,sea;uniform float k,sn,uNight,uTime;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float rd(vec2 q,float f,float o){vec2 p=q*f+o;return n(p)*.55+n(p*2.3+4.)*.27+n(p*5.1+8.)*.13+n(p*11.)*.05;}
void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.7,y),.62));float s=max(dot(v,sd),0.);c+=sc*(pow(s,6.)*.16+pow(s,40.)*.22)*(1.-uNight*.8);vec2 q=v.xz/(y+.16)*1.1+vec2(uTime*.004,0.);float f=n(q)*.5+n(q*2.1+3.)*.26+n(q*4.3+9.)*.15+n(q*9.1)*.09;float e=1.-k,m=smoothstep(e*.62+.16,e*.62+.42,f)*smoothstep(.015,.16,y),li=n(q*2.1+3.+sd.xz*.35)*.5+n(q*4.3+9.+sd.xz*.4)*.5;vec3 w=mix(cc*.8,cc*1.2+sc*.1*pow(s,3.),smoothstep(.25,.7,1.-li*.7));c=mix(c,w,m*.9);
c+=sc*pow(s,1400.)*9.*(1.-m*.9)*step(uNight,.7);if(uNight>.7){float mo=smoothstep(.99935,.9995,s);c+=(vec3(.95,.93,.8)*mo*(.8+.2*n(v.xy*90.))+vec3(.3,.36,.55)*pow(s,120.)*.5)*(1.-m);vec2 g=v.xz/(y+.35)*70.;float st=h(floor(g));c+=step(.985,st)*(1.-m)*smoothstep(.35,.05,length(fract(g)-.5))*vec3(.9,.95,1.)*(.6+.4*sin(uTime*2.+st*400.));}
vec2 a=normalize(v.xz);float op=1.-sea.z*smoothstep(-.35,.25,dot(a,sea.xy)),t=v.y/max(length(v.xz),.001);vec3 sl=sc*pow(s,8.)*.25;
for(int i=0;i<3;i++){float I=float(i),hh=(.235-.06*I)*(rd(a,2.6+I*1.3,3.+I*11.)-.16)*op,w2=fwidth(t)+.0004,cv=smoothstep(hh+w2,hh-w2,t);vec3 mc=mix(mix(rg,c,.62-.22*I),fc,smoothstep(hh,hh*.1-.01,t)*.75);float cap=sn*smoothstep(.35,.7,n(a*(40.+I*20.)+t*60.))*smoothstep(hh*.35,hh*.9,t);mc=mix(mc,vec3(.9,.94,1.)*mix(1.,.28,uNight),cap*.55);c=mix(c,mc+sl*.5,cv);}
c=mix(c,fc,smoothstep(.012,-.03,v.y));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));f.renderOrder=-2,f.frustumCulled=!1,e.add(f);let h=160,d=new Float32Array(h*3),m=new we,g=new ce(d,3);g.setUsage(ti),m.setAttribute("position",g),m.setDrawRange(0,0);let x={transparent:!0,depthWrite:!1,blending:Vi,uniforms:{uNight:ye.uNight,uPower:ye.uPower,px:{value:1}}},u=new Yn(m,new Ne({...x,vertexShader:"uniform float px;varying float f;void main(){vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;f=clamp(1.-(-m.z)/420.,0.,1.);gl_PointSize=clamp(px*projectionMatrix[1][1]*1100./max(1.,-m.z),3.,210.);}",fragmentShader:"varying float f;uniform float uNight,uPower;void main(){float a=max(0.,1.-length(gl_PointCoord-.5)*2.);gl_FragColor=vec4(vec3(1.,.7,.36)*(pow(a,3.)*.45+pow(a,14.)*1.2)*f*uNight*uPower,1.);}"}));u.frustumCulled=!1,e.add(u);let p=Fe(12),_={uTime:ye.uTime,box:{value:ii(34,20,34)},vel:{value:ii()},off:{value:ii()},col:{value:Ji("#fff")},kind:{value:0},amt:{value:0},px:{value:1}},v=new we,y=t?1e3:1600,E=[],w=[];for(let D=0;D<y;D++){let te=p(),et=p(),pt=p(),bt=p();E.push(te,et,pt),w.push(bt)}v.setAttribute("position",new _e(E,3)),v.setAttribute("sd",new _e(w,1));let A=new Yn(v,new Ne({transparent:!0,depthWrite:!1,uniforms:_,vertexShader:"attribute float sd;uniform vec3 box,vel,off;uniform float uTime,kind,amt,px;varying float s,f;varying vec2 rt;void main(){vec3 p=position*box+off+vel*uTime*(.7+.6*sd);if(kind<3.5)p.xz+=vec2(sin(uTime*(1.+sd)+sd*40.),cos(uTime*(.8+sd)+sd*70.))*.9;p=mod(p-cameraPosition+box*.5,box)-box*.5+cameraPosition;vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;s=sd;f=smoothstep(17.,11.,-m.z)*smoothstep(.6,2.,-m.z)*step(sd,amt);float z=kind>3.5?26.:kind>2.5?3.4+sd*3.:6.5+sd*4.;gl_PointSize=f>0.?px*z*projectionMatrix[1][1]*4.6/max(1.,-m.z):0.;float a=uTime*(1.5+sd*3.)+sd*50.;rt=vec2(cos(a),sin(a));}",fragmentShader:`uniform vec3 col;uniform float kind;varying float s,f;varying vec2 rt;void main(){if(f<=0.)discard;vec2 q=gl_PointCoord*2.-1.;float a;vec3 c=col;if(kind>3.5){a=smoothstep(.035,.0,abs(q.x+q.y*.06))*smoothstep(1.,.2,abs(q.y))*.5;}else if(kind>2.5){a=smoothstep(1.,.35,length(q));}else{q=vec2(q.x*rt.x-q.y*rt.y,q.x*rt.y+q.y*rt.x);q.y/=(.35+.6*abs(rt.y));a=kind<1.5?step(length(q*vec2(1.,1.5)),.8):step(length(q*vec2(1.,1.)),.85)*step(q.y,.55+abs(q.x)*.4);c*=.82+.3*rt.x*rt.x*s+.15*q.x;}gl_FragColor=vec4(c,a*f);if(gl_FragColor.a<.02)discard;
#include <colorspace_fragment>
}`}));A.frustumCulled=!1,e.add(A);let P=420,q=new Float32Array(P*3).fill(-999),S=new Float32Array(P*4),C=new Float32Array(P),G=Array.from({length:P},()=>({t:0,m:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,dr:0,s:1,gr:0,a:1})),k=0,H=new we,st=new ce(q,3),K=new ce(S,4),ft=new ce(C,1);for(let D of[st,K,ft])D.setUsage(ti);H.setAttribute("position",st),H.setAttribute("pc",K),H.setAttribute("sz",ft);let it=new Yn(H,new Ne({transparent:!0,depthWrite:!1,uniforms:{px:_.px},vertexShader:"attribute vec4 pc;attribute float sz;uniform float px;varying vec4 c;varying float k;void main(){c=pc;vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;k=sz;gl_PointSize=clamp(px*abs(sz)*projectionMatrix[1][1]*430./max(.5,-m.z),0.,260.);}",fragmentShader:`varying vec4 c;varying float k;void main(){float d=length(gl_PointCoord-.5)*2.;float a=k>0.?smoothstep(1.,.1,d):step(max(abs(gl_PointCoord.x-.5),abs(gl_PointCoord.y-.5)*1.5),.42);gl_FragColor=vec4(c.rgb,c.a*a);if(gl_FragColor.a<.01)discard;
#include <colorspace_fragment>
}`}));it.frustumCulled=!1,e.add(it);let Rt=new Map,yt=D=>{let te=Rt.get(D);return te||Rt.set(D,te=Ji(D)),te},St=(D,te,et,pt)=>{let bt=G[k],kt=yt(pt.c||"#d8c4a4"),N=k*4;k=(k+1)%P;let b=pt.sp??1;bt.x=D,bt.y=te,bt.z=et,bt.vx=(pt.vx||0)+(Math.random()-.5)*b,bt.vy=(pt.vy||0)+(Math.random()-.3)*b*(pt.up??.7),bt.vz=(pt.vz||0)+(Math.random()-.5)*b,bt.g=pt.g??0,bt.dr=pt.dr??2,bt.m=bt.t=(pt.t??.7)*(.7+Math.random()*.6),bt.s=(pt.s??.25)*(.7+Math.random()*.6),bt.gr=pt.gr??1,bt.a=pt.a??.5,S[N]=kt.r,S[N+1]=kt.g,S[N+2]=kt.b},jt=(D,te,et,pt,bt)=>{for(let kt=0;kt<pt;kt++)St(D,te,et,bt)},oe=D=>{for(let te=0;te<P;te++){let et=G[te];if(et.t<=0)continue;if(et.t-=D,et.t<=0){q[te*3+1]=-999,C[te]=0;continue}let pt=Math.exp(-et.dr*D);et.vx*=pt,et.vy=et.vy*pt-et.g*D,et.vz*=pt,et.x+=et.vx*D,et.y+=et.vy*D,et.z+=et.vz*D;let bt=et.t/et.m;q[te*3]=et.x,q[te*3+1]=et.y,q[te*3+2]=et.z,C[te]=et.s>0?et.s*(1+et.gr*(1-bt)):et.s,S[te*4+3]=et.a*Math.min(1,bt*2)}st.needsUpdate=K.needsUpdate=ft.needsUpdate=!0},lt=new Qs(s),Tt=new Ur,Lt=null,Ut=ii(),$t=ii(),Gt=ii(),Qt=ii(),ee=ii(),Zt={scene:e,sun:r,hemi:o,head:a,land:l,burst:jt,puff:St,sky:f,weather:A,renderer:s,U:ye,night:0,S:null,setMood(D,te,et={}){let pt=kx[D],bt=Ux[te];Zt.S=pt,Ut.set(...pt.d).normalize(),r.color.set(pt.sc),r.intensity=pt.si,o.color.set(pt.hs),o.groundColor.set(pt.hg),o.intensity=pt.hi,c.top.value.set(pt.top),c.hor.value.set(pt.hor),c.cc.value.set(pt.cl),c.sd.value.copy(Ut),c.sc.value.set(pt.sc),c.rg.value.set(pt.rg),c.fc.value.set(pt.fc),c.k.value=pt.k,c.sn.value=et.snow?1:te==="winter"?.6:0,ye.uFogC.value.set(pt.fc),ye.uFogS.value.set(pt.fs),ye.uFogD.value=Zt.fogD=pt.fd,ye.uSunV.value.copy(Ut),ye.uLeaf.value.set(bt.leaf),ye.uLeaf2.value.set(bt.leaf2),ye.uGrass.value.set(bt.grass),ye.uBare.value=bt.bare||0,ye.uSnow.value=et.snow??0,ye.uWet.value=et.wet??0,Zt.night=ye.uNight.value=pt.n||0,u.visible=Zt.night>.2,Zt.setRain(et.fall??bt.fly,et.amt??(bt.fly?.16:0),bt.fc),l.tu.uDay.value.set(pt.fc).multiplyScalar(1.5-Zt.night*1.05),Tt.add(f),f.position.set(0,0,0),Lt?.dispose(),Lt=lt.fromScene(Tt,0,1,1200),e.add(f),e.environment=Lt.texture,e.environmentIntensity=.55},sea(D,te,et){c.sea.value.set(D,te,et)},setRain(D,te,et="#fff"){_.kind.value=D,_.amt.value=D?te:0,A.visible=_.amt.value>0,_.col.value.set(D>3.5?"#dfe9f0":Zt.night>.7&&D>2.5?"#c4cfe8":et),_.vel.value.set(...D>3.5?[-2,-19,0]:D>2.5?[.9,-1.9,.4]:[1.6,-1.1,.7])},lamps(){let D=l.lampList(),te=Math.min(h,D.length);for(let et=0;et<te;et++)d[et*3]=D[et][0],d[et*3+1]=D[et][1],d[et*3+2]=D[et][2];m.setDrawRange(0,te),g.needsUpdate=!0},frame(D,te,et,pt,bt,kt){ye.uTime.value+=D,ye.uFogY.value=kt??pt,f.position.copy(te.position),oe(D),te.getWorldDirection(ee),ee.y=0,ee.normalize(),$t.set(et+ee.x*26,pt,bt+ee.z*26),Gt.set(0,1,0).cross(Ut).normalize(),Qt.copy(Ut).cross(Gt).normalize();let N=i*2/n,b=$t.dot(Gt),M=$t.dot(Qt);$t.addScaledVector(Gt,Math.round(b/N)*N-b).addScaledVector(Qt,Math.round(M/N)*N-M),r.target.position.copy($t),r.position.copy($t).addScaledVector(Ut,130),r.target.updateMatrixWorld()},setPx(D){_.px.value=D/800,x.uniforms.px.value=D/800}};return Zt}function Wc(s,t){if(t===xf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===Wr||t===ua){let e=s.getIndex();if(e===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=e.count-2,i=[];if(t===Wr)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}var pa=class extends wi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Jc(e)}),this.register(function(e){return new jc(e)}),this.register(function(e){return new ah(e)}),this.register(function(e){return new lh(e)}),this.register(function(e){return new ch(e)}),this.register(function(e){return new th(e)}),this.register(function(e){return new eh(e)}),this.register(function(e){return new nh(e)}),this.register(function(e){return new ih(e)}),this.register(function(e){return new Zc(e)}),this.register(function(e){return new sh(e)}),this.register(function(e){return new Qc(e)}),this.register(function(e){return new oh(e)}),this.register(function(e){return new rh(e)}),this.register(function(e){return new Kc(e)}),this.register(function(e){return new hh(e)}),this.register(function(e){return new uh(e)})}load(t,e,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Yi.extractUrlBase(t);o=Yi.resolveURL(c,this.path)}else o=Yi.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){i?i(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new zr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(f){e(f),r.manager.itemEnd(t)},a)}catch(f){a(f)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r,o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Xf){try{o[me.KHR_BINARY_GLTF]=new fh(t)}catch(h){i&&i(h);return}r=JSON.parse(o[me.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new _h(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let h=this.pluginCallbacks[f](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let f=0;f<r.extensionsUsed.length;++f){let h=r.extensionsUsed[f],d=r.extensionsRequired||[];switch(h){case me.KHR_MATERIALS_UNLIT:o[h]=new $c;break;case me.KHR_DRACO_MESH_COMPRESSION:o[h]=new dh(r,this.dracoLoader);break;case me.KHR_TEXTURE_TRANSFORM:o[h]=new ph;break;case me.KHR_MESH_QUANTIZATION:o[h]=new mh;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}};function Fx(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}var me={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Kc=class{constructor(t){this.parser=t,this.name=me.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],c,f=new Yt(16777215);l.color!==void 0&&f.setRGB(l.color[0],l.color[1],l.color[2],Je);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new rr(f),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new la(f),c.distance=h;break;case"spot":c=new sr(f),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ri(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},$c=class{constructor(){this.name=me.KHR_MATERIALS_UNLIT}getMaterialType(){return Cn}extendParams(t,e,n){let i=[];t.color=new Yt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Je),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,rn))}return Promise.all(i)}},Zc=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},Jc=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new de(a,a)}return Promise.all(r)}},jc=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Qc=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},th=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new Yt(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Je)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,rn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},eh=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},nh=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Yt().setRGB(a[0],a[1],a[2],Je),Promise.all(r)}},ih=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},sh=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new Yt().setRGB(a[0],a[1],a[2],Je),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,rn)),Promise.all(r)}},rh=class{constructor(t){this.parser=t,this.name=me.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},oh=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},ah=class{constructor(t){this.parser=t,this.name=me.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},lh=class{constructor(t){this.parser=t,this.name=me.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},ch=class{constructor(t){this.parser=t,this.name=me.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},hh=class{constructor(t){this.name=me.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,f=i.count,h=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(f,h,d,i.mode,i.filter).then(function(m){return m.buffer}):o.ready.then(function(){let m=new ArrayBuffer(f*h);return o.decodeGltfBuffer(new Uint8Array(m),f,h,d,i.mode,i.filter),m})})}else return null}},uh=class{constructor(t){this.name=me.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Bn.TRIANGLES&&c.mode!==Bn.TRIANGLE_STRIP&&c.mode!==Bn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(f=>(l[c]=f,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let f=c.pop(),h=f.isGroup?f.children:[f],d=c[0].count,m=[];for(let g of h){let x=new ne,u=new W,p=new Ze,_=new W(1,1,1),v=new Pn(g.geometry,g.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&u.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&_.fromBufferAttribute(l.SCALE,y),v.setMatrixAt(y,x.compose(u,p,_));for(let y in l)if(y==="_COLOR_0"){let E=l[y];v.instanceColor=new ms(E.array,E.itemSize,E.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);De.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),m.push(v)}return f.isGroup?(f.clear(),f.add(...m),f):m[0]}))}},Xf="glTF",Yr=12,Hf={JSON:1313821514,BIN:5130562},fh=class{constructor(t){this.name=me.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Yr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Xf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Yr,r=new DataView(t,Yr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Hf.JSON){let c=new Uint8Array(t,Yr+o,a);this.content=n.decode(c)}else if(l===Hf.BIN){let c=Yr+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},dh=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=me.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let f in o){let h=xh[f]||f.toLowerCase();a[h]=o[f]}for(let f in t.attributes){let h=xh[f]||f.toLowerCase();if(o[f]!==void 0){let d=n.accessors[t.attributes[f]],m=ar[d.componentType];c[h]=m.name,l[h]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(f){return new Promise(function(h,d){i.decodeDracoFile(f,function(m){for(let g in m.attributes){let x=m.attributes[g],u=l[g];u!==void 0&&(x.normalized=u)}h(m)},a,c,Je,d)})})}},ph=class{constructor(){this.name=me.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},mh=class{constructor(){this.name=me.KHR_MESH_QUANTIZATION}},ma=class extends Wi{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,f=i-e,h=(n-e)/f,d=h*h,m=d*h,g=t*c,x=g-c,u=-2*m+3*d,p=m-d,_=1-u,v=p-d+h;for(let y=0;y!==a;y++){let E=o[x+y+a],w=o[x+y+l]*f,A=o[g+y+a],P=o[g+y]*f;r[y]=_*E+v*w+u*A+p*P}return r}},Ox=new Ze,gh=class extends ma{interpolate_(t,e,n,i){let r=super.interpolate_(t,e,n,i);return Ox.fromArray(r).normalize().toArray(r),r}},Bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ar={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vf={9728:ln,9729:an,9984:wc,9985:Er,9986:Ns,9987:Un},Gf={33071:mi,33648:Pr,10497:xi},Xc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ji={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Bx={CUBICSPLINE:void 0,LINEAR:qs,STEP:Xs},qc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function zx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Qn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:kn})),s.DefaultMaterial}function xs(s,t,e){for(let n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Ri(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Hx(s,t,e){let n=!1,i=!1,r=!1;for(let c=0,f=t.length;c<f;c++){let h=t[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,f=t.length;c<f;c++){let h=t[c];if(n){let d=h.POSITION!==void 0?e.getDependency("accessor",h.POSITION):s.attributes.position;o.push(d)}if(i){let d=h.NORMAL!==void 0?e.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?e.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let f=c[0],h=c[1],d=c[2];return n&&(s.morphAttributes.position=f),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Vx(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Gx(s){let t,e=s.extensions&&s.extensions[me.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Yc(e.attributes):t=s.indices+":"+Yc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+Yc(s.targets[n]);return t}function Yc(s){let t="",e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function vh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Wx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var Xx=new ne,_h=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Fx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new oa(this.options.manager):this.textureLoader=new ca(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return xs(r,a,i),Ri(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,f]of o.children.entries())r(f,a.children[c])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[me.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Yi.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=Xc[i.type],a=ar[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new ce(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Xc[i.type],c=ar[i.componentType],f=c.BYTES_PER_ELEMENT,h=f*l,d=i.byteOffset||0,m=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,u;if(m&&m!==h){let p=Math.floor(d/m),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=e.cache.get(_);v||(x=new c(a,p*m,i.count*m/f),v=new kr(x,m/f),e.cache.add(_,v)),u=new Fr(v,l,d%m/f,g)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),u=new ce(x,l,g);if(i.sparse!==void 0){let p=Xc.SCALAR,_=ar[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,E=new _(o[1],v,i.sparse.count*p),w=new c(o[2],y,i.sparse.count*l);a!==null&&(u=new ce(u.array.slice(),u.itemSize,u.normalized)),u.normalized=!1;for(let A=0,P=E.length;A<P;A++){let q=E[A];if(u.setX(q,w[A*l]),l>=2&&u.setY(q,w[A*l+1]),l>=3&&u.setZ(q,w[A*l+2]),l>=4&&u.setW(q,w[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}u.normalized=g}return u})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let i=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(f){f.flipY=!1,f.name=o.name||a.name||"",f.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(f.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return f.magFilter=Vf[d.magFilter]||an,f.minFilter=Vf[d.minFilter]||Un,f.wrapS=Gf[d.wrapS]||xi,f.wrapT=Gf[d.wrapT]||xi,i.associations.set(f,{textures:t}),f}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(h=>h.clone());let o=i.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let f=Promise.resolve(l).then(function(h){return new Promise(function(d,m){let g=d;e.isImageBitmapLoader===!0&&(g=function(x){let u=new $e(x);u.needsUpdate=!0,d(u)}),e.load(Yi.resolveURL(h,r.path),g,void 0,m)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Ri(h,o),h.userData.mimeType=o.mimeType||Wx(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[t]=f,f}assignTexture(t,e,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[me.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[me.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[me.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Br,Rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Or,Rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Qn}loadMaterial(t){let e=this,n=this.json,i=this.extensions,r=n.materials[t],o,a={},l=r.extensions||{},c=[];if(l[me.KHR_MATERIALS_UNLIT]){let h=i[me.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,e))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Yt(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Je),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",h.baseColorTexture,rn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=tn);let f=r.alphaMode||qc.OPAQUE;if(f===qc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,f===qc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Cn&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Cn&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Cn){let h=r.emissiveFactor;a.emissive=new Yt().setRGB(h[0],h[1],h[2],Je)}return r.emissiveTexture!==void 0&&o!==Cn&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,rn)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Ri(h,r),e.associations.set(h,{materials:t}),r.extensions&&xs(i,h,r),h})}createUniqueName(t){let e=Re.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[me.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Wf(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],f=Gx(c),h=i[f];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[me.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Wf(new we,c,e),i[f]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let f=o[l].material===void 0?zx(this.cache):this.getDependency("material",o[l].material);a.push(f)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),f=l[l.length-1],h=[];for(let m=0,g=f.length;m<g;m++){let x=f[m],u=o[m],p,_=c[m];if(u.mode===Bn.TRIANGLES||u.mode===Bn.TRIANGLE_STRIP||u.mode===Bn.TRIANGLE_FAN||u.mode===void 0)p=r.isSkinnedMesh===!0?new tr(x,_):new be(x,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),u.mode===Bn.TRIANGLE_STRIP?p.geometry=Wc(p.geometry,ua):u.mode===Bn.TRIANGLE_FAN&&(p.geometry=Wc(p.geometry,Wr));else if(u.mode===Bn.LINES)p=new jo(x,_);else if(u.mode===Bn.LINE_STRIP)p=new nr(x,_);else if(u.mode===Bn.LINE_LOOP)p=new Qo(x,_);else if(u.mode===Bn.POINTS)p=new Yn(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+u.mode);Object.keys(p.geometry.morphAttributes).length>0&&Vx(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),Ri(p,r),u.extensions&&xs(i,p,u),e.assignFinalMaterial(p),h.push(p)}for(let m=0,g=h.length;m<g;m++)e.associations.set(h[m],{meshes:t,primitives:m});if(h.length===1)return r.extensions&&xs(i,h[0],r),h[0];let d=new ze;r.extensions&&xs(i,d,r),e.associations.set(d,{meshes:t});for(let m=0,g=h.length;m<g;m++)d.add(h[m]);return d})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ve(yf.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new js(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Ri(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,f=o.length;c<f;c++){let h=o[c];if(h){a.push(h);let d=new ne;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new er(a,l)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],f=[];for(let h=0,d=i.channels.length;h<d;h++){let m=i.channels[h],g=i.samplers[m.sampler],x=m.target,u=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,_=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",u)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",_)),c.push(g),f.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(f)]).then(function(h){let d=h[0],m=h[1],g=h[2],x=h[3],u=h[4],p=[];for(let _=0,v=d.length;_<v;_++){let y=d[_],E=m[_],w=g[_],A=x[_],P=u[_];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let q=n._createAnimationTracks(y,E,w,A,P);if(q)for(let S=0;S<q.length;S++)p.push(q[S])}return new ra(r,void 0,p)})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,f=a.length;c<f;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let f=c[0],h=c[1],d=c[2];d!==null&&f.traverse(function(m){m.isSkinnedMesh&&m.bind(d,Xx)});for(let m=0,g=h.length;m<g;m++)f.add(h[m]);return f})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let f;if(r.isBone===!0?f=new ps:c.length>1?f=new ze:c.length===1?f=c[0]:f=new De,f!==c[0])for(let h=0,d=c.length;h<d;h++)f.add(c[h]);if(r.name&&(f.userData.name=r.name,f.name=o),Ri(f,r),r.extensions&&xs(n,f,r),r.matrix!==void 0){let h=new ne;h.fromArray(r.matrix),f.applyMatrix4(h)}else r.translation!==void 0&&f.position.fromArray(r.translation),r.rotation!==void 0&&f.quaternion.fromArray(r.rotation),r.scale!==void 0&&f.scale.fromArray(r.scale);return i.associations.has(f)||i.associations.set(f,{}),i.associations.get(f).nodes=t,f}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,r=new ze;n.name&&(r.name=i.createUniqueName(n.name)),Ri(r,n),n.extensions&&xs(e,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let f=0,h=l.length;f<h;f++)r.add(l[f]);let c=f=>{let h=new Map;for(let[d,m]of i.associations)(d instanceof Rn||d instanceof $e)&&h.set(d,m);return f.traverse(d=>{let m=i.associations.get(d);m!=null&&h.set(d,m)}),h};return i.associations=c(r),r})}_createAnimationTracks(t,e,n,i,r){let o=[],a=t.name?t.name:t.uuid,l=[];ji[r.path]===ji.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ji[r.path]){case ji.weights:c=yi;break;case ji.rotation:c=Mi;break;case ji.position:case ji.scale:c=bi;break;default:switch(n.itemSize){case 1:c=yi;break;case 2:case 3:default:c=bi;break}break}let f=i.interpolation!==void 0?Bx[i.interpolation]:qs,h=this._getArrayFromAccessor(n);for(let d=0,m=l.length;d<m;d++){let g=new c(l[d]+"."+ji[r.path],e.array,h,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=vh(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof Mi?gh:ma;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function qx(s,t,e){let n=t.attributes,i=new Fn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new W(l[0],l[1],l[2]),new W(c[0],c[1],c[2])),a.normalized){let f=vh(ar[a.componentType]);i.min.multiplyScalar(f),i.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new W,l=new W;for(let c=0,f=r.length;c<f;c++){let h=r[c];if(h.POSITION!==void 0){let d=e.json.accessors[h.POSITION],m=d.min,g=d.max;if(m!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),d.normalized){let x=vh(ar[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new An;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Wf(s,t,e){let n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=xh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){let o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return xe.workingColorSpace!==Je&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xe.workingColorSpace}" not supported.`),Ri(s,t),qx(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Hx(s,t.targets,e):s})}var yh=(s=0,t=0,e=0)=>new W(s,t,e),xa=()=>new ne,Yx=s=>{let t=parseInt(s.slice(1),16);return[t>>16,t>>8&255,t&255]},Kx={100:"pt","010":"p2",101:"skin","001":"top","011":"pant",110:"hair","1h0":"shoe"},Mh=s=>s<.07?"0":s>.93?"1":s>.4&&s<.6?"h":"x";async function qf(s=e=>`assets/${e}.glb`,t=["people"]){let e=new pa,n=new Map;return await Promise.all(t.map(async i=>{let r=await e.loadAsync(s(i));r.scene.updateMatrixWorld(!0),r.scene.traverse(o=>{if(o.isMesh){let a=o.name||o.parent.name;n.set(a,{geo:o.geometry,m:o.matrixWorld.clone()})}})})),n}var bh=s=>{let t=new Map,e={};for(let n in s)e[n]=Yx(s[n]);return n=>{let i=Math.max(n[0],n[1],n[2]);if(i<30)return n;let r=Kx[Mh(n[0]/i)+Mh(n[1]/i)+Mh(n[2]/i)],o=e[r];if(!o)return n;let a=i/255;return[o[0]*a,o[1]*a,o[2]*a]}},$x=null,Zx=()=>$x??($x=ni({key:"sk"})),Kr=class{constructor(t){this.b={},this.idx={},this.list=[],this.root=new ze;for(let[e,n,i,r,o]of t){let a=new ps;a.position.set(i,r,o),(n?this.b[n]:this.root).add(a),this.idx[e]=this.list.length,this.list.push(a),this.b[e]=a}this.root.updateMatrixWorld(!0),this.d={p:[],n:[],c:[],t:[],s:[],i:[]}}add(t,e,n,i){let{geo:r,m:o}=t,a=xa().copy(this.b[e].matrixWorld);i&&a.multiply(i),a.multiply(o);let l=this.d,c=r.attributes.position,f=r.attributes.normal,h=r.attributes.color,d=new le().getNormalMatrix(a),m=yh(),g=l.p.length/3,x=this.idx[e],u=a.determinant()<0,p=i?xa().multiplyMatrices(i,o):o,_=yh();for(let y=0;y<c.count;y++){m.fromBufferAttribute(c,y),_.copy(m).applyMatrix4(p),m.applyMatrix4(a),l.p.push(m.x,m.y,m.z),m.fromBufferAttribute(f,y).applyMatrix3(d).normalize(),l.n.push(m.x*127,m.y*127,m.z*127,0);let E=[h.getX(y),h.getY(y),h.getZ(y)].map(G=>Math.pow(G,1/2.2)*255);n&&(E=n(E));let w=h.itemSize>3?h.getW(y):1,A=Vc(w),P=Math.abs(m.x),q=Math.abs(m.y),S=Math.abs(m.z),C=q>P&&q>S?[_.x,_.z]:P>S?[_.z,_.y]:[_.x,_.y];l.c.push(Wt(E[0],0,255),Wt(E[1],0,255),Wt(E[2],0,255),90),l.t.push(C[0]/qr[A],C[1]/qr[A],A),l.s.push(x,0,0,0)}let v=r.index;for(let y=0;y<v.count;y+=3){let E=g+v.getX(y),w=g+v.getX(y+1),A=g+v.getX(y+2);u?l.i.push(E,A,w):l.i.push(E,w,A)}return this}addB(t,e){let n=this.b[e].matrixWorld,i=this.d,r=t.attributes.position,o=t.attributes.normal,a=t.attributes.acol,l=t.attributes.tuv,c=i.p.length/3,f=this.idx[e],h=yh();for(let d=0;d<r.count;d++)h.fromBufferAttribute(r,d).applyMatrix4(n),i.p.push(h.x,h.y,h.z),i.n.push(o.array[d*4],o.array[d*4+1],o.array[d*4+2],0),i.c.push(a.array[d*4],a.array[d*4+1],a.array[d*4+2],a.array[d*4+3]),i.t.push(l.getX(d),l.getY(d),l.getZ(d)),i.s.push(f,0,0,0);for(let d of t.index.array)i.i.push(c+d);return this}build(t=!0){let e=this.d,n=new we,i=e.p.length/3,r=new Uint8Array(i*4);for(let a=0;a<i;a++)r[a*4]=255;n.setAttribute("position",new _e(e.p,3)),n.setAttribute("normal",new ce(new Int8Array(e.n),4,!0)),n.setAttribute("acol",new ce(new Uint8Array(e.c),4,!0)),n.setAttribute("tuv",new _e(e.t,3)),n.setAttribute("skinIndex",new ce(new Uint8Array(e.s),4)),n.setAttribute("skinWeight",new ce(r,4,!0)),n.setIndex(new ce(new(i>65535?Uint32Array:Uint16Array)(e.i),1));let o=new tr(n,Zx());return this.root.updateMatrixWorld(!0),o.bind(new er(this.list),xa()),o.castShadow=t,o.receiveShadow=!0,n.computeBoundingSphere(),n.boundingSphere.radius*=1.7,o.boundingSphere=n.boundingSphere.clone(),t&&(o.onBeforeRender=(a,l,c)=>{let f=o.matrixWorld.elements;o.castShadow=Math.hypot(f[12]-c.position.x,f[14]-c.position.z)<16}),this.mesh=o,this.tris=e.i.length/3,this.root.add(o),this.d=null,this}dispose(){this.root.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.skeleton.dispose()}},ga=xa().makeScale(-1,1,1);function Yf(s,t,e){let n=bh({skin:t.skin||"#e8b08c",hair:t.hair||"#2a2320",top:t.top||"#6a8a9a",pant:t.pant||"#4a4f58",shoe:t.shoe||"#4a3a30",p2:t.apron||"#c8453a",pt:"#c8352b"}),i=new Kr([["hips",null,0,.91,0],["torso","hips",0,0,0],["head","torso",0,.5,-.01],["ul","torso",.178,.405,-.01],["fl","ul",0,-.27,0],["ur","torso",-.178,.405,-.01],["fr","ur",0,-.27,0],["tl","hips",.088,0,0],["sl","tl",0,-.42,0],["tr","hips",-.088,0,0],["sr","tr",0,-.42,0]]),r=h=>s.get(h);i.add(r("torso1"),"torso",n).add(r("head"+(t.head||4)),"head",n).add(r("uarm"),"ul",n).add(r("farm"),"fl",n).add(r("uarm"),"ur",n,ga).add(r("farm"),"fr",n,ga).add(r("thigh"),"tl",n).add(r("shin"),"sl",n).add(r("thigh"),"tr",n,ga).add(r("shin"),"sr",n,ga),t.apron&&i.add(r("apron"),"torso",n),t.skirt&&i.add(r("skirt"),"hips",bh({pant:t.skirt})),t.robe&&i.add(r("robe"),"torso",bh({top:t.top,p2:t.robe})),e?.(i),i.build(),i.root.scale.setScalar(t.s||1);let o=i.b,a=Math.random()*9,l=0,c=0,f=0;return i.pose=(h,d={})=>{a+=h;let m=Math.min(1,h*7),g=t.old?.16:0;l+=((d.wave?1:0)-l)*m,c+=((d.give?1:0)-c)*m,f+=((d.nod?1:0)-f)*m;let x=Math.sin(a*1.4),u=d.walk?Math.sin(a*7)*.5:0;o.hips.position.y=.91-Math.abs(u)*.03,o.torso.rotation.set(g+x*.012+f*.16,u*.1,0),o.head.rotation.set(-g*.8+f*(.2+Math.sin(a*6)*.12),Math.sin(a*.5)*.12*(1-c),0),o.ul.rotation.set(-.12-l*.2-c*1.05-u*.6-g,0,.12+l*2.55),o.fl.rotation.set(-.2-c*.5,0,l*(.45+Math.sin(a*9)*.42)),o.ur.rotation.set(-.12-c*1.05+u*.6-g,0,-.12),o.fr.rotation.set(-.2-c*.5,0,0),o.tl.rotation.x=u,o.tr.rotation.x=-u,o.sl.rotation.x=Math.max(0,-u)*1.1,o.sr.rotation.x=Math.max(0,u)*1.1},i.pose(.016),i}var Kf=[[86,106],[108,118],[90,133],[119,118],[137,118],[161,155],[117,115],[133,190],[118,127],[105,113,90],[121,132],[113,165,117]];var fe=(s,t=1,e={})=>["st",118,0,0,{st:s,side:t,...e}],Jx=[{sky:"morning",season:"spring",segs:[fe(0),["fr",170,0,0],["vr",190,2.2,0,{ev:[["bird",60]]}],["ff",210,0,-2,{ev:[["kids",130]]}],fe(1,-1),["vr",240,-2,0,{ev:[["view",60,0]],bloom:1}],["br",90,0,0],["fl",260,1.8,0,{ev:[["lim",90,45],["whis",200]]}],["fh",160,0,0],fe(2)]},{sky:"day",season:"spring",segs:[fe(1,-1),["vr",260,2.6,4,{ev:[["lim",30,60],["bird",150]]}],["ff",300,0,0,{ev:[["xing",200]],town:1}],["hf",180,-2.4,0,{ev:[["lim",20,40]]}],fe(2),["fl",280,2,0,{ev:[["lim",10,70],["view",120,1]],bloom:1}],["br",110,0,0],["ff",250,-1.6,3,{ev:[["xing",150]],town:1}],["ct",150,0,0,{ev:[["deer",110]]}],["fh",170,0,0,{ev:[["lim",10,45]]}],fe(3,-1)]},{sky:"mist",season:"spring",segs:[fe(0),["vr",300,-2,0,{ev:[["lim",20,60],["fog",0,420]]}],["fr",240,1.5,0,{ev:[["sig",180,"slow"]]}],fe(1,-1),["vr",280,2.4,2,{ev:[["lim",20,60],["deer",190]]}],["br",150,0,0,{ev:[["view",30,2]]}],["vl",260,-2,0,{ev:[["sig",200,"red",14]]}],["ff",230,0,0,{ev:[["kids",90]],town:1}],fe(3,-1)]},{sky:"day",season:"summer",segs:[fe(3,-1),["vr",260,2,8,{ev:[["lim",20,70],["whis",180]]}],["ct",90,0,8],["tn",260,-1.4,6],["br",170,0,0,{ev:[["view",20,3]],high:1}],["dr",190,2.4,0,{ev:[["lim",20,45]]}],fe(4),["dl",240,-2.6,6,{ev:[["lim",20,55],["bird",130]]}],["tn",200,1.6,6],["dr",220,0,2,{ev:[["whis",120]]}],["br",120,0,0],["hf",180,1,0,{ev:[["kids",80]]}],fe(5,-1)]},{sky:"rain",season:"summer",segs:[fe(2),["fl",300,2,3,{ev:[["lim",20,65],["view",150,4]]}],["ff",260,0,0,{ev:[["sig",215,"meet"],["lim",60,45]],loop:1}],["ff",130,0,0,{loop:1}],["ct",110,-1.6,6,{ev:[["lim",20,65]]}],["tn",200,-1,4],fe(4),["br",140,0,0,{high:1}],["dr",280,2.2,6,{ev:[["slip",60,150]]}],["tn",160,0,4],["dl",260,-2,2,{ev:[["lim",10,50],["deer",170]]}],["fh",150,0,0,{ev:[["xing",90]],town:1}],fe(5,-1)]},{sky:"day",season:"autumn",segs:[fe(3,-1),["vr",280,-2.2,8,{ev:[["lim",20,70],["bird",130]]}],["ct",220,1.8,8,{ev:[["rock",170]]}],["dr",260,-2.4,8,{ev:[["lim",60,55],["view",100,5]]}],["tn",180,0,8],fe(5,-1),["br",160,0,0,{high:1}],["dl",260,2.6,10,{ev:[["lim",20,50],["whis",170]]}],["ct",230,-2,10,{ev:[["rock",180,1]]}],["rg",230,0,4,{ev:[["kids",130]]}],fe(6)]},{sky:"overcast",season:"autumn",snow:.25,segs:[fe(5,-1),["dr",260,2.4,14,{ev:[["lim",20,60],["slip",80,170]]}],["tn",210,-1.6,14],["br",140,0,4,{high:1,ev:[["view",20,6]]}],["dl",280,-2.2,16,{ev:[["slip",60,200],["bird",240]]}],fe(6),["rg",260,1.8,6,{ev:[["lim",20,55],["show",40,"snow"]]}],["dr",270,-2.4,-4,{ev:[["deer",180]]}],["tn",190,0,-4],["hf",200,0,0,{ev:[["xing",110]],town:1}],fe(7,-1)]},{sky:"snow",season:"winter",snow:.85,wagon:1,segs:[fe(6,1,{cargo:1}),["rg",300,2,-14,{ev:[["lim",20,55],["view",160,7]]}],["dr",280,-2.4,-18,{ev:[["lim",60,40],["whis",190]]}],["tn",200,1.6,-14,{}],["br",130,0,-4,{high:1,ev:[["lim",40,55]]}],fe(7,-1,{cargo:1}),["dl",300,2.4,-20,{ev:[["lim",20,50],["sig",240,"red",12]]}],["ct",230,-2,-20,{ev:[["lim",40,40],["rock",180]]}],["vr",290,2,-12,{ev:[["lim",30,60],["kids",200]]}],["ff",180,0,0,{town:1}],fe(8)]},{sky:"snow",season:"winter",snow:.9,steam:1,segs:[fe(4),["br",170,0,4,{high:1,ev:[["lim",30,60]]}],["dr",280,2.4,12,{ev:[["view",90,8],["whis",230]]}],["tn",200,-1.2,10],["dl",270,-2.4,14,{ev:[["slip",60,150]]}],fe(6),["rg",300,2.2,4,{ev:[["bird",90],["kids",220]]}],["tn",180,0,-2],["dr",260,-2.6,-6,{ev:[["lim",20,45],["deer",180]]}],["hf",220,1.2,0,{ev:[["xing",130]],town:1}],fe(7,-1)]},{sky:"gold",season:"autumn",segs:[fe(7,-1),["vl",270,-2,-10,{ev:[["lim",20,70],["whis",190]]}],["ct",130,1.6,-8],["tn",220,0,-6],["kr",260,2.2,0,{ev:[["bird",90],["lim",60,55]]}],fe(8),["fr",280,-1.8,-4,{ev:[["lim",20,75],["sig",220,"meet"]],loop:1}],["ff",150,0,0,{loop:1}],["tn",260,1.4,-4],["sr",260,-1.8,0,{ev:[["view",40,9]]}],fe(9,-1),["bs",180,0,0,{ev:[["bird",60]]}],["sr",280,2,0,{ev:[["lim",20,60],["kids",190]],town:1}],["fs",160,0,0,{ev:[["xing",80]],town:1}],fe(10,-1)]},{sky:"night",season:"summer",segs:[fe(8),["fr",300,2,-2,{ev:[["lim",20,70],["whis",120],["show",200,"firefly"]]}],["tn",200,-1.2,-4],["sl",280,1.8,0,{ev:[["view",90,10],["lim",200,50]]}],["ct",130,0,0,{ev:[["deer",100]]}],["fs",170,0,0,{town:1,ev:[["xing",90]]}],fe(10,-1),["bs",260,0,0,{ev:[["lim",20,60],["show",30,"fire"]]}],["sr",280,-2,4,{ev:[["sig",220,"red",10]]}],["tn",160,1.2,0],["sr",260,1.6,-2,{ev:[["kids",120]],town:1}],fe(11,-1)]},{sky:"snownight",season:"winter",snow:1,segs:[fe(5,-1),["dr",280,2.2,12,{ev:[["lim",20,60],["slip",80,150]]}],["tn",180,-1,8],["rg",300,-2,2,{ev:[["drift",150],["whis",260]]}],["br",150,0,-4,{high:1}],fe(7,-1),["dl",280,2.4,-14,{ev:[["lim",20,50],["rock",210]]}],["ct",200,-1.8,-10,{ev:[["lim",20,65],["drift",140,1]]}],["tn",220,0,-8],["kr",260,2,0,{ev:[["sig",200,"red",10]]}],fe(9,-1),["bs",200,0,0,{ev:[["lim",20,60],["view",40,11]]}],["sr",290,-2,2,{ev:[["drift",170,1],["show",230,"torch"]]}],["tn",160,1,0],["sr",240,1.4,0,{town:1,ev:[["kids",120],["lim",60,45]]}],fe(11,-1)]}],$r=Jx.map((s,t)=>({...s,i:t,tt:Kf[t]||[]}));function $f(s,t){let e=t(s*7919+11),n=d=>d[e()*d.length|0],i=e()<.35,r=n(["morning","day","gold","rain","snow","night","dusk"]),o=r==="snow",a=o?"winter":n(["spring","summer","autumn"]),l=[],c=n([0,1,2,3,4,5]),f=i?8:c,h=e()<.5?1:-1;l.push(fe(f));for(let d=0;d<3;d++){let m=3+(e()*2|0),g="";for(let x=0;x<m;x++){let u;do u=n(i?["sr","sl","fs","tn","bs","ct","kr"]:["vr","vl","ff","tn","br","dr","dl","ct","rg","fr"]);while(u===g||u==="tn"&&x===0);g=u;let p=u==="br"||u==="bs"?120+e()*60:u==="tn"?170+e()*80:210+e()*90,_=[],v=!["br","bs","tn"].includes(u);if(h=-h,v){_.push(["lim",20,n([45,50,55,60,70])]);let y=n(["whis","deer","bird","kids","sig","rock",o?"drift":"xing","whis"]);y==="sig"?_.push(["sig",p-40,"red",10]):y==="rock"&&u!=="ct"?_.push(["whis",p*.6]):_.push([y,p*.68])}l.push([u,Math.round(p/2)*2,v||u==="tn"?h*(1.2+e()*1.3):0,Math.round((e()-.5)*16),{ev:_,high:1,town:e()<.4?1:0,bloom:a==="spring"&&e()<.4?1:0}])}f=i?Math.min(11,f+1):(f+1+(e()*2|0))%8,l.push(fe(f,e()<.5?1:-1))}return{i:12,day:s,sky:r,season:a,snow:o?.85:0,segs:l,tt:[],daily:1}}var lr=1/60,Ci=4,Qi=-6,jx=[0,.3,.55,.78,1],wh=[0,.17,.34,.54,.76,1,1.5],Qx=[{a:.78,p:8.2,v:23.5,lag:1,soft:1},{a:.82,p:10.4,v:27,lag:1.25,soft:.72},{a:.8,p:8.8,v:22,lag:1.6,soft:.9}];var tv=[.1,.5,1.5,4],Zr=class{constructor(t,e={},n=0){this.route=t,this.up=e,this.ti=t.steam?2:n,this.T=Qx[this.ti],this.rail=Lf(t),this.items=this.rail.items,this.stops=this.rail.stops,this.log=[],this.ev=[];for(let i of this.items)Object.assign(i,{done:0,hit:0,n:0});for(let i of this.stops)Object.assign(i,{err:null,late:0});this.t=0,this.leg=1,this.legT=0,this.late=0,this.comfort=100,this.score=0,this.bonus=0,this.crowd=0,this.photos=[],this.miss=0,this.over=0,this.load=t.wagon?.3:0,this.loadV=this.load,this.lever=0,this.v=0,this.pull=0,this.brk=0,this.a=0,this.jerk=0,this.heat=0,this.sand=3+2*(e.sand||0),this.sandT=0,this.slip=0,this.lamp=0,this.horn=0,this.press=.82,this.fire=.5,this.coal=0,this.lim=0,this.eb=0,this.dist=0,this.state="ready",this.w=0,this.backing=!1,this.steamed=0,this.pd=0,this.place(0)}place(t){this.leg=t+1,this.s=this.stops[t].s,this.v=0,this.legT=0,this.state="ready",this.lever=0,this.pull=this.brk=this.a=0,this.backing=!1,this.stopErr=0,this.lim=0;for(let e of this.items)e.t==="lim"&&e.s<this.s&&(this.lim=e.v);ev(this.lim)&&(this.lim=0)}get stop(){return this.stops[this.leg]}get T0(){return this.route.tt?.[this.leg-1]||this.guess()}get left(){return this.T0-this.legT}get dTo(){return this.stop.s-this.s}get kmh(){return this.v*3.6}guess(){let t=this.stops[this.leg-1].s,e=this.stops[this.leg].s;return Math.round((e-t)/11.5+16)}emit(t,e){this.ev.push({t,...e})}add(t,e){this.bonus+=t,this.score=Math.max(0,this.score+t),this.emit("score",{n:t,why:e})}hurt(t,e){this.comfort=Math.max(0,this.comfort-t*this.T.soft*(1-.16*(this.up.seat||0))),e&&this.emit("hurt",{why:e})}setLever(t){return t=Wt(Math.round(t),Qi,Ci),t===this.lever||this.eb>0?!1:(this.lever=t,!0)}predict(){if(this.v<.05)return 0;let t=wh[-Math.min(0,this.lever)]*this.kb()+.022+this.v*.0011+this.gr();if(this.lever>0||t<.03)return 1/0;let e=this.brk*1+.022+this.gr(),n=Math.max(0,t-e)/t*.7*this.v;return this.v*this.v/(2*t)+n}kb(){let t=1-.55*Xe(.78,1.05,this.heat);return(1+.07*(this.up.brake||0))*t*(1-.3*this.loadV)}gr(){return this.rail.get(this.rail.ch.g,this.s-14)*9.8}whistle(){if(this.horn>.5)return;this.horn=1,this.emit("horn");let t=0;for(let e of this.items)if(!e.done&&!e.hit&&["whis","xing","kids","deer","bird"].includes(e.t)){let n=e.s-this.s;n>(e.t==="bird"?-10:0)&&n<175&&(e.done=1,t=1,this.add(e.t==="whis"?60:100,e.t),this.emit("whis",{it:e}))}if(!t)for(let e of this.items)e.t==="meet2"&&(t=1);return t}act(){let t=this.action();return t?(t.k==="door"&&this.open(),t.k==="lamp"&&(this.lamp=1,this.lampT=1e9,this.emit("lamp")),t.k==="sand"&&(this.sand--,this.sandT=5.5,this.emit("sand")),t.k==="rock"&&(t.it.n++,this.emit("dig",{it:t.it}),t.it.n>=4&&(t.it.done=1,this.add(120,"rock"),this.emit("clear",{it:t.it}))),t.k==="photo"&&(t.it.done=1,this.photos.push(t.it.v),this.add(120,"view"),this.emit("photo",{it:t.it})),t.k==="coal"&&(this.coal=.9,this.fire=Math.min(1.25,this.fire+.24),this.emit("coal")),t.k):null}action(){if(this.state==="door")return{k:"door"};if(this.state!=="run"&&this.state!=="ready")return null;for(let n of this.items){if(n.t==="rock"&&!n.done&&n.s-this.s<45&&n.s-this.s>0&&this.v<.1)return{k:"rock",it:n};if(n.t==="view"&&!n.done&&this.s>n.s-10&&this.s<n.s+130)return{k:"photo",it:n}}if(this.slip>.15&&this.sand>0&&this.sandT<=0)return{k:"sand"};let t=this.items.find(n=>n.t==="tun"&&this.s<n.e&&n.s-this.s<170);return t&&!this.lamp?{k:"lamp",it:t}:this.ti===2&&this.fire<.78&&this.coal<=0?{k:"coal"}:this.items.find(n=>n.t==="slip"&&this.s>n.s-30&&this.s<n.s+n.v)&&this.sand>0&&this.sandT<=0?{k:"sand"}:null}open(){let t=this.stop,e=this.stopErr,n=Math.abs(e),i=n<=.1?0:n<=.5?1:n<=1.5?2:3,r=Math.max(0,this.legT-this.T0);t.err=e,t.g=this.backed?4:i,t.late=r,this.late+=r,this.add([1e3,600,300,120,40][t.g],"stop"),this.legT<=this.T0&&this.add(200,"time"),this.state="board",this.w=0,this.emit("door",{stop:t,g:t.g,late:r,early:this.T0-this.legT})}force(t){this.eb>0||(this.eb=1,this.lever=Qi,this.emit("eb",{why:t}))}step(t=lr){this.t+=t;let{rail:e,T:n}=this,i=this.up;if(this.horn=Math.max(0,this.horn-t*.8),this.sandT=Math.max(0,this.sandT-t),this.state==="board"){if(this.w+=t,this.w>5.2){let E=this.leg>=this.stops.length-1;this.stop.cargo&&(this.load=1),E?(this.state="end",this.emit("end")):(this.place(this.leg),this.emit("ready"))}return}if(this.state==="end"||this.state==="fail")return;if(this.state==="door"){this.legT+=t;return}this.loadV+=(this.load-this.loadV)*Math.min(1,t),this.state==="run"&&(this.legT+=t);let r=this.lever,o=r>0?jx[r]:0;this.eb&&(o=0),this.ti===2&&(this.fire=Math.max(.12,this.fire-t*(.011+.021*o)),this.coal=Math.max(0,this.coal-t),this.press=Wt(this.press+t*((this.fire-.42)*.062-o*(.012+.0011*this.v)),.15,1),this.press>=1&&this.fire>.9?(this.blow||this.emit("blow"),this.blow=1,this.fire-=t*.1):this.blow=0,o*=Xe(.12,.5,this.press)),this.pull+=(o-this.pull)*Math.min(1,t/(.62*n.lag*(1+this.loadV*.5)));let a=r<0?wh[-r]:0,l=a>this.brk?.52:.4;this.brk+=(a-this.brk)*Math.min(1,t/l);let c=1+.11*(i.engine||0),f=this.gr(),h=Math.min(n.a*c,n.p*c/Math.max(1,this.v))*this.pull*(1-.3*this.loadV),d=0;for(let E of this.items)E.t==="slip"&&this.s>E.s&&this.s<E.s+E.v&&(d=1);let m=d&&this.sandT<=0?.3:2;h>m?this.slip=Math.min(1,this.slip+t*1.6):this.slip=Math.max(0,this.slip-t*1.4),this.slip>.1&&(h=re(h,.1,this.slip)),this.slipZ=d;let g=this.kb(),x=this.brk*g,u=h-x-(.022+this.v*.0011+this.v*this.v*6e-5)-f-Math.max(0,this.v-n.v)*.5;this.v<=0&&u<0&&(u=0),this.heat=Wt(this.heat+t*(this.brk*this.v*.0042*(1+this.loadV*.7)-.011-.02*this.heat),0,1.15),this.heat>.8&&!this.hot&&(this.hot=1,this.emit("hot")),this.heat<.6&&(this.hot=0);let p=(u-this.a)/t;if(this.jerk+=(p-this.jerk)*Math.min(1,t*6),this.a=u,Math.abs(u)>.95&&this.v>1&&this.hurt((Math.abs(u)-.95)*14*t),this.backing){this.v=0;let E=this.stop.s-this.s;this.s+=Wt(E,-2.6*t,2.6*t),this.bv=-2.6,Math.abs(E)<.9&&(this.backing=!1,this.bv=0,this.stopErr=.9,this.backed=1,this.state="door",this.emit("stopped",{back:1}));return}let _=this.v;this.v=Math.max(0,this.v+u*t),this.s+=(_+this.v)/2*t,this.dist+=this.v*t,this.state==="ready"&&this.v>.2&&(this.state="run",this.backed=0,this.legT=0,this.emit("go"));let v=Math.abs(e.get(e.ch.k,this.s)),y=this.v*this.v*v;this.lat=y,y>.95&&this.hurt((y-.95)*9*t),this.road(t),_>0&&this.v<=0&&this.halt(-u),this.v<.02&&r<0&&this.v>0&&(this.v=0,this.halt(wh[-r])),this.left<-this.limit&&this.state==="run"&&(this.state="fail",this.emit("fail"))}get limit(){return this.route.i<3?150:100}halt(t){if(this.jolt=t,t>.42&&this.hurt((t-.42)*14,t>.8?"jolt":""),this.emit("halt",{dec:t}),this.eb&&(this.eb=0,this.lever=0),this.state!=="run")return;let e=this.s-this.stop.s;Math.abs(e)<=tv[3]?(this.stopErr=e,this.state="door",this.lever=Math.min(this.lever,-1),this.emit("stopped",{e})):e>0?(this.backing=!0,this.emit("back")):e>-60&&this.emit("short",{m:-e})}road(t){let e=this.s,n=this.kmh;this.dTo<-22&&!this.eb&&this.v>0&&this.force("pass");for(let i of this.items){let r=i.s-e;if(!(r>420||i.done===2)){if(i.t==="lim"){r<=0&&(this.lim=i.v,i.done=2,this.emit("lim",{v:i.v}));continue}["whis","xing","kids","deer","bird"].includes(i.t)&&(!i.seen&&r<230&&(i.seen=1,this.emit("see",{it:i})),i.done===1&&r<-40&&(i.done=2),!i.done&&r<(i.t==="deer"?34:0)&&(i.hit=1,i.done=2,i.t==="deer"&&this.v>2?(this.hurt(12,"deer"),this.force("deer")):i.t==="xing"?(this.hurt(8,"xing"),this.miss++):i.t==="whis"&&(this.miss++,this.emit("miss",{it:i})))),i.t==="sig"&&(i.asp??(i.asp=i.v==="slow"?1:0),!i.seen&&r<330&&(i.seen=1,i.w0=0,this.emit("see",{it:i})),i.seen&&i.asp===0&&(i.v==="meet"?r<240&&(i.go=(i.go||0)+t,i.go>17&&(i.asp=2,this.emit("green",{it:i}))):r<110&&(i.w0+=t,i.w0>(i.w||10)&&(i.asp=2,this.emit("green",{it:i})))),r<0&&(i.done=2,i.asp===0?(i.asp=2,this.hurt(14,"red"),this.miss++,this.force("red")):i.asp===1&&n>48?(this.hurt(6,"over"),this.miss++):this.add(100,"sig"))),i.t==="rock"&&!i.done&&(!i.seen&&r<330&&(i.seen=1,this.emit("see",{it:i})),r<3&&!i.hit&&(i.hit=1,i.done=2,this.v=Math.min(this.v,3),this.hurt(20,"rock"),this.miss++,this.emit("crash",{it:i}),this.force("rock"))),i.t==="drift"&&!i.done&&(!i.seen&&r<300&&(i.seen=1,this.emit("see",{it:i})),r<2&&(n>34?(i.done=2,this.v*=.8,this.add(150,"drift"),this.emit("plow",{it:i,ok:1})):(i.n++,this.v=0,this.s=i.s-70,this.hurt(4,"drift"),this.emit("plow",{it:i,ok:0}),this.lever=0))),i.t==="tun"&&(!i.seen&&r<230&&(i.seen=1,this.lamp||this.emit("see",{it:i})),r<0&&!i.done&&(i.done=1,this.emit("in",{it:i}),this.lamp?this.add(50,"lamp"):(this.hurt(5,"dark"),this.miss++)),e>i.e&&i.done===1&&(i.done=2,this.emit("out",{it:i}),this.lamp=0)),i.t==="view"&&(!i.seen&&r<60&&(i.seen=1,this.emit("see",{it:i})),e>i.s+130&&!i.done&&(i.done=2)),i.t==="slip"&&(!i.seen&&r<160&&(i.seen=1,this.emit("see",{it:i})),e>i.s+i.v&&(i.done=2)),["bridge","fog","show"].includes(i.t)&&r<0&&!i.done&&(i.done=1,this.emit("scene",{it:i}))}}this.lim&&n>this.lim+3?(this.over+=t,this.over>.6&&(this.hurt(t*(n-this.lim)*.16),this.beep||(this.beep=1,this.emit("over")),n>this.lim+16&&this.over>3&&this.force("ats"))):(this.over=Math.max(0,this.over-t*2),this.over<=0&&(this.beep=0))}result(){let t=this.stops.slice(1),e=t.reduce((o,a)=>o+(a.g===4?4:Math.abs(a.err??4)),0)/t.length,n=this.route.i,i=[2,1.5,1.5][n]??1.1,r=[e<=i,this.late<=(n<3?10:5),this.comfort>=(n<3?75:80)];return{err:e,te:i,late:this.late,comfort:Math.round(this.comfort),ok:r,stars:Math.max(1,r.filter(Boolean).length),score:Math.round(this.score+this.comfort*10)}}},ev=s=>!s;function Sh(s,t=1,e=Math.random){let n=0,i=0,r=(e()-.5)*(1-t)*6,o=0,a=0,l=0;return c=>{if(n-=c,s.state==="door"){a+=c,a>.5&&s.act();return}if(a=0,s.state!=="run"&&s.state!=="ready")return;s.leg!==o&&(o=s.leg,r=(e()-.5)*(1-t)*6);let f=s.action();l+=c,f&&l>.3&&(f.k==="photo"&&s.s<f.it.s+25||f.k==="sand"&&s.slip<.15&&s.lever<=1||(s.act(),l=0));for(let _ of s.items)!_.done&&["whis","xing","kids","deer","bird"].includes(_.t)&&_.s-s.s<110&&_.s-s.s>0&&s.horn<=0&&e()<.2+t&&s.whistle();if(n>0)return;n=t>.9?.12:.3;let h=.5*s.kb(),d=(_,v)=>Math.sqrt(Math.max(0,v*v+2*(h-s.gr()*-1*0)*Math.max(0,_))),m=Math.min(s.T.v-1,s.lim?s.lim/3.6-.8:99),g=1e9;for(let _ of s.items){let v=_.s-s.s;v<0||_.done===2||(_.t==="lim"&&(m=Math.min(m,d(v-12,_.v/3.6-.8))),_.t==="sig"&&_.seen&&_.asp!==2&&(_.asp===1?m=Math.min(m,d(v-12,11.5)):g=Math.min(g,v-14)),_.t==="rock"&&_.seen&&!_.done&&(g=Math.min(g,v-16)),_.t==="drift"&&v<200&&(m=Math.max(m,11.5)))}let x=Math.min(s.dTo+r,g);if(m=Math.min(m,d(x-14,2.2)),x<16+s.v*s.v/.5){if(x<1&&s.v<.1&&g<s.dTo){s.setLever(-2);return}if(s.v<1.2&&x>2.5){s.setLever(x>8?2:1);return}if(s.v<.1){s.setLever(x>.2?1:-2);return}let _=0,v=1e9,y=s.lever;for(let E=0;E>=-5;E--){s.lever=E;let w=s.predict(),A=Math.abs(w-x)+(E<-4?1:0);if(w===1/0){x>6&&v>1e8&&(_=E);continue}A<v&&(v=A,_=E)}s.lever=y,s.v<m-1.5&&x>30&&(_=Math.max(0,_)),s.setLever(_);return}let u=m-s.v,p=u>2?4:u>1?3:u>.3?2:u>-.4?s.gr()>.05?2:s.gr()<-.05?-1:1:u>-1?s.gr()<-.08?-2:-1:u>-2.2?-3:-4;s.slipZ&&s.sandT<=0&&(p=Math.min(p,1)),s.setLever(p)}}var si=[["#efe2c4","#a63a2a","#5a2c22"],["#efe8d2","#2e6a52","#1f4438"],["#e8edec","#2b5b88","#1d3550"],["#e9b04a","#5b3b2a","#f3e6c8"]],cr=Math.PI,Ln=18;function Ii(s,t,e,n={}){let i=t.length,r=t[0].length,o=!!n.wrap,a=[],l=(u,p)=>t[Wt(u,0,i-1)][o?(p+r)%r:Wt(p,0,r-1)],c=0,f=0,h=0,d=0,m=0;for(let u of t)for(let p of u)c+=p[0],f+=p[1],h+=p[2],d++;c/=d,f/=d,h/=d;for(let u=0;u<i;u++)for(let p=0;p<r;p++){let _=l(u,p-1),v=l(u,p+1),y=l(u-1,p),E=l(u+1,p),w=[v[0]-_[0],v[1]-_[1],v[2]-_[2]],A=[E[0]-y[0],E[1]-y[1],E[2]-y[2]],P=[w[1]*A[2]-w[2]*A[1],w[2]*A[0]-w[0]*A[2],w[0]*A[1]-w[1]*A[0]],q=Math.hypot(...P)||1;a.push(P.map(C=>C/q));let S=l(u,p);m+=(P[0]*(S[0]-c)+P[1]*(S[1]-f)+P[2]*(S[2]-h)*.2)/q}let g=(m<0?-1:1)*(n.in?-1:1),x=o?r:r-1;for(let u=0;u<i-1;u++)for(let p=0;p<x;p++){let _=(p+1)%r,v=t[u][p],y=t[u][_],E=t[u+1][_],w=t[u+1][p],A=e(u,p,v,E);if(!A)continue;let P=s.hx(A[0]),q=A[1]??T.paint;s.a=A[2]??.5;let S=[],C=Math.abs(a[u*r+p][1])>.8;for(let[G,k]of[[v,u*r+p],[y,u*r+_],[E,(u+1)*r+_],[w,(u+1)*r+p]]){let H=a[k];S.push(s.v(G[0],G[1],G[2],H[0]*g,H[1]*g,H[2]*g,P,G[2],C?G[0]:G[1],q,A[3]??1))}g>0?s.i.push(S[0],S[1],S[2],S[0],S[2],S[3]):s.i.push(S[0],S[2],S[1],S[0],S[3],S[2])}s.a=.5}function ie(s,t,e,n,i,r,o,a,l=T.paint,c=.04){let f=i/2,h=r/2,d=o/2;c=Math.min(c,f*.9,h*.9,d*.9);let m=[[0,1,2],[1,2,0],[2,0,1]],g=[f,h,d],x=[t,e,n],u=(_,v,y,E,w,A)=>{let P=[0,0,0];return P[m[_][2]]=v*g[m[_][2]],P[m[_][0]]=y*w,P[m[_][1]]=E*A,[P[0]+x[0],P[1]+x[1],P[2]+x[2]]};for(let _=0;_<3;_++){let v=g[m[_][0]]-c,y=g[m[_][1]]-c;for(let E of[1,-1]){let w=[u(_,E,-1,-1,v,y),u(_,E,1,-1,v,y),u(_,E,1,1,v,y),u(_,E,-1,1,v,y)];E<0&&w.reverse(),s.quad(...w,a,l)}}let p=typeof a=="string"?Hc(a,"#ffffff",.16):a;for(let _=0;_<3;_++){let v=m[_][0],y=m[_][1],E=m[_][2];for(let w of[1,-1])for(let A of[1,-1]){let P=(C,G,k)=>{let H=[0,0,0];return H[v]=C,H[y]=G,H[E]=k,[H[0]+x[0],H[1]+x[1],H[2]+x[2]]},q=g[E]-c,S=[P(w*g[v],A*(g[y]-c),-q),P(w*(g[v]-c),A*g[y],-q),P(w*(g[v]-c),A*g[y],q),P(w*g[v],A*(g[y]-c),q)];w*A<0&&S.reverse(),s.quad(...S,p,l)}}}var vn=(s,t,e,n,i)=>{for(let r=0;r<t.length-1;r++)s.tube(t[r],t[r+1],e,6,n,i)},Jr={a:[[0,.98],[1.2,.98],[1.4,1.05],[1.47,1.22],[1.5,1.6],[1.5,1.95],[1.5,2.78],[1.48,2.93],[1.41,3.12],[1.24,3.33],[.95,3.48],[.5,3.57],[0,3.6]],b:[[0,.92],[1.15,.92],[1.38,1],[1.47,1.2],[1.51,1.5],[1.51,1.72],[1.47,2.72],[1.4,2.93],[1.26,3.16],[1.02,3.36],[.7,3.5],[.36,3.56],[0,3.58]]},Pi=(s,t,e=1,n=1,i=2)=>{let r=Jr[s],o=[];for(let a=0;a<r.length;a++)o.push([r[a][0]*e,i+(r[a][1]-i)*n,t]);for(let a=r.length-2;a>0;a--)o.push([-r[a][0]*e,i+(r[a][1]-i)*n,t]);return o},va=24,Jf=s=>s===5||s===18,nv=s=>s>=3&&s<=6||s>=17&&s<=20;function jr(s){let t=new Ee,[e,n,i]=si[s.paint],r=s.k,o=Fe(s.seed||4),a=new Set([-Ln/2+(s.nose?1.35:.12),Ln/2-.12]),l=[Jr[r][5][1],Jr[r][6][1]];for(let x of s.wins)a.add(x[0]),a.add(x[1]);for(let x of s.doors)a.add(x-.5),a.add(x+.5);let c=[...a].sort((x,u)=>x-u),f=(x,u)=>Jf(u)&&s.wins.some(p=>x>p[0]&&x<p[1])||nv(u)&&s.doors.some(p=>Math.abs(x-p)<.5),h=(x,u=1)=>{let p=x<13?x:24-x-1;return p<1?["#3b3a37",T.metal]:p<3?[i,T.paint,.5,.9]:p<5?[n,T.paint]:p===5?[r==="a"?e:Hc(e,n,.15),T.paint]:p===6?[n,T.paint]:p<9?[r==="a"?e:n,T.paint]:["#7e807a",T.metal,.5,.8]};Ii(t,c.map(x=>Pi(r,x)),(x,u)=>f((c[x]+c[x+1])/2,u)?null:h(u),{wrap:1});let d=(x,u)=>{let p=Pi(r,x*u),_=Pi(r,(x+.12)*u,.97,.97);Ii(t,u>0?[p,_]:[_,p],(v,y)=>h(y),{wrap:1});for(let v=0;v<va;v++){let y=_[v],E=_[(v+1)%va],w=[0,2.1,_[0][2]];u>0?t.tri(E,y,w,n,T.paint):t.tri(y,E,w,n,T.paint)}ie(t,0,2.12,(x+.3)*u,1.25,2.1,.42,"#2b2a29",T.cloth,.12);for(let v of[-1.05,1.05])t.box(v,3,(x+.16)*u,.16,.16,.1,"#d8402c",T.lamp)};d(Ln/2-.12,1),s.nose||d(Ln/2-.12,-1);let m=x=>{let u=Jr[r];for(let p=1;p<u.length;p++)if(u[p][1]>=x)return re(u[p-1][0],u[p][0],(x-u[p-1][1])/(u[p][1]-u[p-1][1]||1));return 0},g=(x,u,p,_,v,y,E,w=.07)=>{let A=(C,G)=>v*(m(C)-G),P=(C,G,k,H,st,K)=>v>0?t.quad(C,G,k,H,st,K):t.quad(G,C,H,k,st,K);t.a=.45+o()*.5,P([A(p,w),p,u],[A(p,w),p,x],[A(_,w),_,x],[A(_,w),_,u],y,T.glass),t.a=.5;let q="#26282a",S=.001;if(P([A(p,-S),p,u],[A(p,-S),p,x],[A(p,w),p,x],[A(p,w),p,u],q,T.paint),P([A(_,w),_,u],[A(_,w),_,x],[A(_,-S),_,x],[A(_,-S),_,u],q,T.paint),P([A(p,-S),p,x],[A(_,-S),_,x],[A(_,w),_,x],[A(p,w),p,x],q,T.paint),P([A(p,w),p,u],[A(_,w),_,u],[A(_,-S),_,u],[A(p,-S),p,u],q,T.paint),E){let C=re(x,u,.3+o()*.4),G=.2+o()*.08,k=w-.012,H=["#4b3a34","#2f3d48","#5b4a3a","#6b3b36"][o()*4|0],st=[];for(let ft=0;ft<=8;ft++){let it=ft/8*cr*2;st.push([Math.cos(it)*.115,G+.16+Math.sin(it)*.14])}let K=(ft,it)=>[A(p+it,k),p+it,C+ft*-v];for(let ft=0;ft<8;ft++)t.tri(K(0,G+.16),K(...st[ft]),K(...st[ft+1]),"#7a5a48",T.plain);t.quad(K(-.26,0),K(.26,0),K(.19,G),K(-.19,G),H,T.cloth)}};for(let[x,u]of s.wins)for(let p of[1,-1]){let _=u-x>1.7?2:1;for(let v=0;v<_;v++)g(re(x,u,v/_)+(v?.03:0),re(x,u,(v+1)/_)-(_>1&&!v?.03:0),l[0],l[1],p,r==="a"?"#40525a":"#3f5f6c",o()<.62);if(_>1){let v=(x+u)/2;t.box(p*(m(2.3)-.045),(l[0]+l[1])/2,v,.1,l[1]-l[0],.07,i,T.paint,{rz:0})}}for(let x of s.doors)for(let u of[1,-1]){let p=(v,y,E,w,A,P)=>u>0?t.quad(v,y,E,w,A,P):t.quad(y,v,w,E,A,P);for(let[v,y]of[[x-.5,x-.01],[x+.01,x+.5]]){p([u*(1.43-.07),1.2,y],[u*(1.43-.02),1.2,v],[u*1.43,1.95,v],[u*1.43,1.95,y],e,T.paint),p([u*1.43,1.95,y],[u*1.43,1.95,v],[u*(1.43-.02),2.75,v],[u*(1.43-.02),2.75,y],e,T.paint),p([u*(1.43-.02),2.75,y],[u*(1.43-.02),2.75,v],[u*(1.43-.03),2.95,v],[u*(1.43-.03),2.95,y],e,T.paint),t.a=.8;let E=.07;p([u*(1.43+.008),1.86,y-E],[u*(1.43+.008),1.86,v+E],[u*(1.43+.002),2.72,v+E],[u*(1.43+.002),2.72,y-E],"#46606a",T.glass),t.a=.5}t.box(u*(1.43+.02),1.75,x+.09,.03,.3,.03,"#cfcabb",T.metal),t.box(u*1.36,.93,x,.34,.06,1.02,"#8a8880",T.metal),t.box(u*1.42,.66,x,.28,.05,.9,"#6f6d66",T.metal);for(let v of[-.62,.62])vn(t,[[u*1.5,1.4,x+v],[u*1.56,1.45,x+v],[u*1.55,2.5,x+v],[u*1.49,2.55,x+v]],.016,"#d9d3c2",T.metal);for(let v of[-.5,.5])t.box(u*1.455,2.07,x+v,.06,1.7,.03,i,T.paint)}for(let x of[1,-1]){for(let u of[1.6,Jr[r][6][1]+.08]){let p=c[0];for(let _ of[...s.doors,99]){let v=Math.min(c[c.length-1],_-.52);v>p&&t.box(x*(m(u)+.008),u,(p+v)/2,.02,.035,v-p,i,T.paint,{bot:1}),p=_+.52}}t.box(x*1.335,3.24,(c[0]+c[c.length-1])/2,.05,.04,c[c.length-1]-c[0],"#54544f",T.metal,{bot:1})}for(let x=c[0]+.7;x<c[c.length-1];x+=1.5)t.box(0,3.592,x,1.5,.022,.05,"#6e706a",T.metal);if(r==="a")for(let x of[-4.8,0,4.8]){ie(t,0,3.72,x,.95,.26,1.5,"#85867f",T.metal,.07);for(let u=-2;u<3;u++)t.box(0,3.862,x+u*.22,.7,.02,.06,"#4a4a46",T.metal)}else for(let x of[-2.5,4.5])ie(t,0,3.68,x,1.5,.22,3.2,"#8d908a",T.metal,.09);s.nose&&(ie(t,.5,3.68,-5.9,.16,.12,.5,"#6a6a64",T.metal),t.lathe(.5,3.7,-6.35,[[.1,0],[.04,.22]],8,"#c9b06a",T.metal,{ax:"z"}),t.lathe(-.45,3.56,-6.1,[[.09,0],[.07,.55],[.11,.6]],9,"#4a4843",T.metal)),ie(t,0,.72,-.4,2.1,.5,2.6,"#3a3a38",T.metal,.06);for(let x=0;x<7;x++)for(let u of[1,-1])t.box(u*1.06,.72,-1.4+x*.33,.04,.34,.18,"#23231f",T.metal);t.lathe(-.85,.68,1.4,[[0,0],[.24,.02],[.27,.12],[.27,1.3],[.24,1.4],[0,1.42]],10,"#55564f",T.metal,{ax:"z"}),ie(t,.8,.7,2.2,.7,.46,1.3,"#4a463e",T.paint,.05);for(let x of[1,-1])t.box(x*1.18,.93,0,.1,.14,Ln-1,"#2f2f2c",T.metal);ie(t,.55,.74,-2.5,1,.34,.9,"#504e46",T.metal,.05);for(let x of s.nose?[1]:[1,-1])_a(t,x*Ln/2,x);return s.nose&&iv(t,s,h,e,n,i),t.geo()}function _a(s,t,e){ie(s,0,.78,t+e*.1,.34,.3,.5,"#3b3936",T.metal,.06),ie(s,.08,.78,t+e*.38,.22,.34,.16,"#4a4742",T.metal,.05),vn(s,[[-.35,.8,t],[-.38,.55,t+e*.25],[-.3,.5,t+e*.3]],.03,"#1f1f1e",T.cloth)}function iv(s,t,e,n,i,r){let o=t.k,a=-Ln/2+1.35,l="#33454e";if(o==="a"){let c=[Pi(o,a),Pi(o,a-.7),Pi(o,a-1.05,.985,.99),Pi(o,a-1.25,.94,.965),Pi(o,a-1.33,.87,.92)];Ii(s,c,(g,x)=>g===0&&Jf(x)?null:e(x),{wrap:1});for(let g of[1,-1])((u,p,_,v,y,E)=>g>0?s.quad(u,p,_,v,y,E):s.quad(p,u,v,_,y,E))([g*1.46,1.95,a],[g*1.46,1.95,a-.7],[g*1.46,2.78,a-.7],[g*1.46,2.78,a],l,T.glass);let f=c[4],h=f[0][2],d=g=>g<1.2?r:g<1.72?i:(g<2.92,n),m=[[1,.92*1+.1],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[8,0],[9,0],[10,0],[11,0]];for(let[g]of m){let x=f[g],u=f[g+1],p=f[(24-g)%24],_=f[23-g];s.quad([x[0],x[1],h],[p[0],p[1],h],[_[0],_[1],h],[u[0],u[1],h],d((x[1]+u[1])/2),T.paint)}for(let g of[1,-1]){ie(s,g*.62,2.35,h-.01,1.12,.98,.06,r,T.paint,.025),s.a=.3,s.quad([g*.62+.5,1.92,h-.045],[g*.62-.5,1.92,h-.045],[g*.62-.5,2.78,h-.045],[g*.62+.5,2.78,h-.045],l,T.glass),s.a=.5,s.tube([g*.62+.25,1.93,h-.07],[g*.62-.12,2.6,h-.07],.012,5,"#1b1b1a",T.metal),ie(s,g*.95,1.42,h-.02,.5,.3,.1,"#d6d1c0",T.metal,.05);for(let x of[-.11,.11])s.lathe(g*.95+x,1.42,h-.13,[[0,0],[.07,.01],[.095,.05],[.1,.1]],12,"#fff3d2",T.lamp,{ax:"z"});s.lathe(g*1,3.02,h-.03,[[0,0],[.05,.01],[.06,.06]],8,"#c93424",T.lamp,{ax:"z"}),vn(s,[[g*1.24,1.5,h-.02],[g*1.24,1.5,h-.1],[g*1.24,2.2,h-.1],[g*1.24,2.2,h-.02]],.015,"#d9d3c2",T.metal)}ie(s,0,3.06,h-.02,.95,.24,.08,"#22241f",T.paint,.03),s.box(0,3.06,h-.062,.84,.15,.01,"#ffd98a",T.lamp),ie(s,0,1.45,h-.02,.72,.4,.06,n,T.paint,.03);for(let g of[1.36,1.45,1.54])s.box(0,g,h-.055,.6,.035,.02,r,T.paint);s.quad([1.3,.28,h-.35],[0,.28,h-.75],[0,.92,h-.3],[1.32,.92,h-.08],"#b8402c",T.paint),s.quad([0,.28,h-.75],[-1.3,.28,h-.35],[-1.32,.92,h-.08],[0,.92,h-.3],"#b8402c",T.paint);for(let g=0;g<4;g++)for(let x of[1,-1]){let u=x*(.12+g*.32),p=u+x*.14,_=y=>h-.76+Math.abs(y)/1.3*.4,v=[[Math.max(u,p),.36,_(p)+(x>0,0)],[Math.min(u,p),.36,_(u)],[Math.min(u,p),.56,_(u)+.13],[Math.max(u,p),.56,_(p)+.13]];x>0?(v[0][2]=_(p),v[1][2]=_(u),v[2][2]=_(u)+.13,v[3][2]=_(p)+.13):(v[0][2]=_(u),v[1][2]=_(p),v[2][2]=_(p)+.13,v[3][2]=_(u)+.13),s.quad(...v,"#f1e7cf",T.paint)}}else{let c=[[0,1,1],[.35,1,.995],[.7,.97,.97],[1,.9,.9],[1.22,.76,.76],[1.34,.52,.52]],f=c.map(([d,m],g)=>Pi(o,a-d,m,1).map(u=>{let p=Wt((u[1]-1.5)/2.1,0,1),_=p*p*1.35*(d/1.34),v=(u[1]<1.5,1),y=re(u[1],Math.min(u[1],re(3.55,3.05,d/1.34)),1);return[u[0],re(y,1.45,(1-m)*.45),u[2]+_*v]}));Ii(s,f,(d,m,g,x)=>{let u=(g[1]+x[1])/2,p=Math.abs(g[0]+x[0])/2,_=m<12?m:23-m;return d>=2&&_>=5&&_<=8?[l,T.glass,.3]:d>=1&&_===5?[l,T.glass,.3]:_<3?[r,T.paint]:_===4?[n,T.paint]:_<5?[i,T.paint]:_<9?[i,T.paint]:["#7e807a",T.metal]},{wrap:1});let h=f[5];for(let d=0;d<va;d++){let m=h[d],g=h[(d+1)%va],x=d<12?d:23-d,u=[0,1.9,h[4][2]-.06];s.tri(m,g,u,x>=5&&x<9?l:x<3?r:i,x>=5&&x<9?T.glass:T.paint)}for(let d of[1,-1]){let m=a-1.12;ie(s,d*.86,1.42,m+.02,.5,.16,.3,"#e9e6da",T.metal,.06);for(let g of[-.11,.11])s.lathe(d*.86+g,1.42,m-.16,[[0,0],[.05,.01],[.065,.05]],10,"#fff6dc",T.lamp,{ax:"z"})}s.quad([1.2,.3,a-1.1],[0,.3,a-1.55],[0,.95,a-1.3],[1.2,.95,a-.95],r,T.paint),s.quad([0,.3,a-1.55],[-1.2,.3,a-1.1],[-1.2,.95,a-.95],[0,.95,a-1.3],r,T.paint),s.box(0,1.2,a-1.37,.5,.06,.02,"#e8b34a",T.metal)}}function sv(){let s=new Ee,t="#3a3936";for(let e of[1,-1]){Ii(s,[-1.7,-1.35,-.7,-.45,.45,.7,1.35,1.7].map(n=>{let i=Math.abs(n)<.5?.42:.56,r=Math.abs(n)<.5?.2:.13;return[[e*1.02,i-r,n],[e*1.16,i-r,n],[e*1.16,i+r,n],[e*1.02,i+r,n]]}),()=>[t,T.metal],{wrap:1});for(let n of[-1.1,1.1]){ie(s,e*1.13,.43,n,.2,.32,.34,"#4b4943",T.metal,.05),s.lathe(e*1.23,.43,n,[[.1,0],[.09,e*.05],[0,e*.06]],8,"#8a7f60",T.metal,{ax:"x"});for(let i of[-.26,.26])for(let r=0;r<4;r++)s.lathe(e*1.1,.58+r*.055,n+i,[[.055,0],[.075,.025],[.055,.05]],6,"#5b584f",T.metal)}for(let n of[-.18,.18])for(let i=0;i<5;i++)s.lathe(e*1.1,.56+i*.06,n,[[.07,0],[.095,.03],[.07,.06]],7,"#605c50",T.metal)}return ie(s,0,.6,0,2,.2,.5,t,T.metal,.05),s.geo()}function Zf(s,t){let e=new Ee;for(let r of[1,-1]){let o=r*.74,a=t?"#7c2f22":"#5c574e";if(e.lathe(o,s,0,[[s+.028,-.075*r],[s+.028,-.05*r],[s,-.04*r],[s,.06*r],[s-.07,.06*r],[s-.09,.03*r]],t?26:18,"#a5a196",T.metal,{ax:"x",r:s}),t){for(let l=0;l<14;l++){let c=l/14*cr*2;e.tube([o+r*.01,s+Math.cos(c)*.1,Math.sin(c)*.1],[o+r*.01,s+Math.cos(c)*(s-.06),Math.sin(c)*(s-.06)],.03,5,a,T.paint)}e.lathe(o,s,0,[[.15,-.06*r],[.15,.09*r],[0,.1*r]],10,a,T.paint,{ax:"x"}),e.box(o+r*.03,s-s*.55,0,.06,s*.42,s*.9,a,T.paint,{bot:1})}else{e.lathe(o,s,0,[[s-.06,.02*r],[.14,.05*r],[.12,.09*r],[0,.1*r]],14,a,T.metal,{ax:"x"});for(let l=0;l<4;l++){let c=l/4*cr*2;e.box(o+r*.06,s+Math.cos(c)*.24,Math.sin(c)*.24,.02,.07,.07,"#37352f",T.metal)}}}e.tube([-.74,s,0],[.74,s,0],.07,7,"#6b675d",T.metal);let n=e.geo(),i=n.attributes.position;for(let r=0;r<i.count;r++)i.setY(r,i.getY(r)-s);return n.computeBoundingSphere(),n}function rv(s){let t=new Ee,e="#2b2c2d",n="#3a3b3a",i="#c79a45",r=si[s][1],o=2.15,a=.8;t.lathe(0,o,-5.55,[[0,-.02],[.62,0],[.8,.06],[.84,.14],[.84,1.25],[.8,1.3],[a,1.36],[a,5.9],[a+.06,6],[a+.06,7.2]],24,e,T.paint,{ax:"z",r:.8});for(let m of[-4.1,-3.05,-2,-.95])t.lathe(0,o,m,[[a+.002,0],[a+.016,.01],[a+.016,.07],[a+.002,.08]],24,i,T.metal,{ax:"z",r:.8});t.lathe(0,o,-5.63,[[0,-.05],[.3,-.03],[.52,.03],[.56,.1]],20,n,T.metal,{ax:"z"});for(let m=0;m<10;m++){let g=m/10*cr*2;t.box(Math.cos(g)*.68,o+Math.sin(g)*.68,-5.57,.07,.07,.05,"#55544e",T.metal)}t.tube([-.2,o,-5.72],[.2,o,-5.72],.018,5,"#c9c4b4",T.metal),t.lathe(0,o,-5.76,[[0,0],[.05,.01],[.05,.08]],8,i,T.metal,{ax:"z"}),t.lathe(0,2.9,-4.85,[[.32,0],[.24,.12],[.22,.62],[.24,.74],[.31,.8],[.31,.88],[.25,.9],[.2,.5]],16,e,T.paint),t.lathe(0,3.62,-4.85,[[.245,0],[.32,.06],[.32,.14],[.25,.16]],16,i,T.metal),t.lathe(0,2.88,-3.55,[[.36,0],[.31,.1],[.31,.42],[.24,.58],[.1,.66],[0,.67]],14,e,T.paint),t.lathe(0,2.88,-1.95,[[.42,0],[.36,.1],[.36,.5],[.28,.7],[.12,.8],[0,.81]],16,i,T.metal),vn(t,[[-.14,2.95,-2.75],[-.14,3.3,-2.75],[.14,3.3,-2.75],[.14,2.95,-2.75]],.02,n,T.metal),t.lathe(0,3,-2.75,[[.17,0],[.13,.06],[.1,.18],[.05,.25],[0,.26]],12,i,T.metal);for(let m of[-.13,.13])t.lathe(m,2.95,-.75,[[.07,0],[.07,.3],[.04,.36]],8,i,T.metal);t.lathe(0,3.12,-5.72,[[0,.06],[.15,.04],[.17,0]],14,"#fff0c8",T.lamp,{ax:"z"}),t.lathe(0,3.12,-5.72,[[.2,-.03],[.21,0],[.21,.32],[.14,.4],[0,.41]],14,e,T.paint,{ax:"z"}),ie(t,0,2.92,-5.55,.16,.16,.2,e,T.metal,.03),ie(t,0,1.62,-5.74,.62,.24,.05,r,T.paint,.02),t.box(0,1.62,-5.77,.5,.05,.01,i,T.metal),t.box(0,1.68,-5.77,.5,.02,.01,i,T.metal);for(let m of[1,-1]){ie(t,m*1.12,1.42,-2.2,.62,.07,6.5,n,T.metal,.02),t.box(m*1.42,1.33,-2.2,.03,.16,6.5,r,T.paint,{bot:1}),vn(t,[[m*.86,2.42,-5.2],[m*.9,2.46,-3],[m*.9,2.46,.2]],.02,"#cfcabb",T.metal);for(let g of[-4.6,-2.9,-1.2])t.tube([m*.76,2.4,g],[m*.9,2.46,g],.02,5,i,T.metal);vn(t,[[m*.82,1.85,.2],[m*.86,1.8,-2.4],[m*.84,1.72,-4.3],[m*1,1.3,-4.6]],.035,"#8a5a34",T.metal),t.lathe(m*1.12,1.68,-2.6,[[0,0],[.17,.02],[.2,.08],[.2,1.1],[.17,1.16],[0,1.18]],10,e,T.paint,{ax:"z"}),t.lathe(m*1.12,.82,-5.05,[[0,0],[.27,.01],[.3,.05],[.3,1],[.27,1.05],[0,1.06]],14,e,T.paint,{ax:"z"}),t.lathe(m*1.12,.82,-5.07,[[0,0],[.13,0],[.13,.03]],10,i,T.metal,{ax:"z"}),ie(t,m*1.12,1.2,-4.5,.4,.26,.95,e,T.paint,.05),ie(t,m*1.12,.98,-3.35,.12,.06,1,"#8f8c82",T.metal,.015),ie(t,m*1.12,.66,-3.35,.12,.06,1,"#8f8c82",T.metal,.015);for(let g of[-5.3,1])vn(t,[[m*1.3,1.4,g],[m*1.36,.7,g]],.03,n,T.metal),ie(t,m*1.32,.66,g,.34,.04,.24,n,T.metal,.01)}ie(t,0,1.05,-2.1,1.3,.32,6.6,n,T.metal,.05),ie(t,0,.86,-5.95,2.5,.34,.2,r,T.paint,.04);for(let m of[-.86,.86])t.lathe(m,.92,-6.32,[[0,0],[.18,.02],[.18,.05],[.07,.07],[.07,.3]],12,"#6b675d",T.metal,{ax:"z"});for(let m=0;m<7;m++){let g=-1+m/3;t.tube([g,.62,-6.05],[g*1.1,.2,-6.6+Math.abs(g)*.32],.025,5,r,T.paint)}vn(t,[[-1.12,.19,-6.25],[0,.19,-6.62],[1.12,.19,-6.25]],.035,r,T.paint);let l=.75,c=3.1,f=1.42,h=(m,g,x,u,p,_)=>ie(t,m,g,x,u,p,_,e,T.paint,.015);ie(t,0,1.22,(l+c)/2+.1,2.8,.1,c-l+.3,"#5a4a3a",T.wood,.02);for(let m of[1,-1]){h(m*f,1.68,(l+c)/2,.05,.86,c-l),h(m*f,3,(l+c)/2,.05,.22,c-l);for(let g of[l+.08,(l+c)/2,c-.08])h(m*f,2.5,g,.05,.84,.16);ie(t,m*(f+.06),2.1,(l+c)/2,.14,.05,c-l-.2,"#7a5636",T.wood,.015),t.box(m*(f+.03),1.72,(l+c)/2,.015,.5,1.5,r,T.paint),ie(t,m*(f+.045),1.72,(l+c)/2,.02,.2,.5,i,T.metal,.008),vn(t,[[m*f,1.1,c+.05],[m*(f+.06),1.2,c+.06],[m*(f+.06),2.6,c+.06]],.02,i,T.metal)}let d=[l-.3,l+.2,c,c+.5].map(m=>{let g=[];for(let x=0;x<=10;x++){let u=-1+x/5;g.push([u*1.6,3.42-u*u*.34,m])}return g});Ii(t,d,()=>[e,T.paint]),Ii(t,d.map(m=>m.map(g=>[g[0]*.99,g[1]-.05,g[2]])),()=>["#c9b48a",T.paint],{in:1});for(let m of[1,-1])h(m*1.38,2.5,l,.12,1.6,.05),h(m*1.05,1.75,l,.74,1,.05),h(m*1.05,3.05,l,.74,.2,.05),h(m*.78,2.6,l,.1,.8,.05),vn(t,[[m*.82,2.25,l+.03],[m*1.33,2.25,l+.03],[m*1.33,2.96,l+.03],[m*.82,2.96,l+.03],[m*.82,2.25,l+.03]],.014,i,T.metal);h(0,3.12,l,1.5,.24,.05),t.lathe(0,o,l+.02,[[.86,0],[.86,.9],[.8,.98],[.5,1],[0,1.01]],22,"#34322f",T.metal,{ax:"z",r:.8}),ie(t,0,1.75,l+1.04,.5,.36,.06,"#4a4640",T.metal,.03),t.box(0,1.75,l+1.075,.34,.2,.02,"#ff7a2a",T.lamp);for(let[m,g,x]of[[-.34,2.56,.13],[.05,2.7,.15],[.4,2.52,.12]]){t.lathe(m,g,l+1,[[x+.02,0],[x+.02,.06],[x,.07]],16,i,T.metal,{ax:"z"}),t.lathe(m,g,l+1.055,[[x,0],[0,.003]],16,"#f1ead6",T.plain,{ax:"z"});for(let u=0;u<9;u++){let p=-2.2+u*.55;t.box(m+Math.sin(p)*x*.8,g+Math.cos(p)*x*.8,l+1.062,.008,.03,.004,"#26241f",T.plain,{rz:-p})}t.box(m,g+x*.3,l+1.066,.012,x*.75,.005,"#b8321f",T.paint,{rz:.4})}for(let[m,g]of[[[-.5,2.2,l+1.02],[-.62,1.4,l+1.1]],[[.46,2.25,l+1.02],[.6,1.35,l+1.1]],[[-.1,2.36,l+1.04],[.3,2.3,l+1.1]]])vn(t,[m,g],.022,"#a8713a",T.metal);for(let[m,g]of[[-.55,2.1],[.5,2.12],[0,2.3]])t.lathe(m,g,l+1.05,[[0,.06],[.055,.05],[.065,.03],[.055,0]],8,r,T.paint,{ax:"z"});return _a(t,3.3,1),t.geo()}function ov(s){let t=new Ee,e=Fe(8),n="#2b2c2d",i=si[s][1],r=[[0,.98],[1.3,.98],[1.42,1.1],[1.42,2.3],[1.5,2.5]],o=a=>[...r.map(l=>[l[0],l[1],a]),...r.slice(1).reverse().map(l=>[-l[0],l[1],a])];Ii(t,[o(-2.6),o(2.6)],(a,l)=>l===4?null:[l===3||l===5||l===2||l===6?n:"#3a3936",T.paint],{wrap:1}),t.quad([1.42,1,2.6],[1.42,2.4,2.6],[-1.42,2.4,2.6],[-1.42,1,2.6],n,T.paint),t.quad([-1.42,1,2.6],[1.42,1,2.6],[1.42,2.4,2.6],[-1.42,2.4,2.6],n,T.paint),t.quad([1.42,1,-2.6],[-1.42,1,-2.6],[-1.42,1.9,-2.6],[1.42,1.9,-2.6],n,T.paint);for(let a of[1,-1]){t.box(a*1.43,1.7,0,.015,.6,4.4,i,T.paint),ie(t,a*1.44,1.7,0,.02,.22,1,"#c79a45",T.metal,.008);for(let l=0;l<9;l++)t.box(a*1.432,2.18,-2.2+l*.55,.02,.05,.05,"#4b4b48",T.metal)}for(let a=0;a<46;a++){let l=(e()-.5)*2.4,c=(e()-.5)*4.6,f=2.42+(1-Math.abs(l)/1.3)*.3+e()*.1,h=.16+e()*.2;t.at(l,f,c,e()*6),t.blob(0,0,0,h,h*.8,h,5,["#26262a","#1c1c20","#34343a"][e()*3|0],T.rock,{r:e,j:.5,sh:.5})}return t.at(0,0,0),t.quad([-1.45,2.42,2.5],[1.45,2.42,2.5],[1.45,2.42,-2.5],[-1.45,2.42,-2.5],"#1f1f22",T.rock),_a(t,2.9,1),t.geo()}function av(s){let t=new Ee,e=Fe(3);ie(t,0,1.05,0,2.7,.18,10,"#6a5a48",T.wood,.03);for(let n of[1,-1]){t.box(n*1.2,.88,0,.12,.24,10,"#4a3f38",T.metal,{bot:1});for(let i of[-4.2,-1.4,1.4,4.2])ie(t,n*1.32,1.75,i,.1,1.4,.1,"#7c3a2a",T.metal,.02)}for(let n=0;n<4;n++)for(let i=0;i<6-n;i++){let r=(i-(5-n)/2)*.42+(e()-.5)*.04,o=1.36+n*.37,a=.19+e()*.03,l=8.6+e()*.7,c=(e()-.5)*.4;t.lathe(r,o,c-l/2,[[0,0],[a,.01],[a,l],[0,l+.01]],9,["#8a6545","#7a5638","#94704e"][e()*3|0],T.wood,{ax:"z",cols:["#e0c08a","#8a6545","#7a5638","#e0c08a"]})}for(let n of[-2.8,2.8])vn(t,[[-1.3,1.2,n],[-1.15,2.1,n],[-.5,2.75,n],[.5,2.75,n],[1.15,2.1,n],[1.3,1.2,n]],.025,"#c9b48a",T.cloth);for(let n of[1,-1])_a(t,n*5,n);return t.geo()}function lv(s,t){let e=new Ee,n=s===2,i="#d0a04a",r=n?3.44:3.6,o=n?1.5:-7.2,a=n?-5.8:-Ln/2;if(t.horn)for(let l=0;l<t.horn;l++){let c=n?.5+l*.22:-.3+l*.3,f=.5+l*.14;e.lathe(c,r+.16,o-f,[[.12,0],[.075,.08],[.045,.2],[.035,f],[0,f+.02]],12,i,T.metal,{ax:"z"}),e.box(c,r+.05,o-.08,.05,.2,.08,"#3a3b3a",T.metal)}if(t.lamp)for(let l=0;l<t.lamp;l++){let c=(l-(t.lamp-1)/2)*.42,f=n?3.5:3.42,h=n?a+.25:a+1.05;e.lathe(c,f,h,[[0,.03],[.12,.02],[.14,0]],14,"#fff2cc",T.lamp,{ax:"z"}),e.lathe(c,f,h,[[.165,-.03],[.175,0],[.16,.16],[0,.24]],14,"#2f3332",T.metal,{ax:"z"})}if(t.engine)for(let l=0;l<t.engine;l++){let c=n?-3.9+l*.55:2.2+l*1.5;if(n)e.lathe(0,2.15,c,[[.81,0],[.85,.02],[.85,.16],[.81,.18]],24,"#b5652f",T.metal,{ax:"z"});else{ie(e,0,r+.1,c,1.1,.26,1.1,"#4a4f4c",T.metal,.05);for(let f=0;f<6;f++)e.box(0,r+.24,c-.42+f*.17,.9,.03,.07,"#23272a",T.metal)}}for(let l of[1,-1])if(t.sand&&(ie(e,l*(n?1.12:1.24),n?1.72:.72,n?-4.35:a+1.75,n?.4:.34,.42,.4+.16*t.sand,"#b08a4a",T.paint,.04),e.tube([l*(n?1.15:1.2),n?1.5:.55,n?-4.5:a+1.6],[l*.78,.16,n?-4.8:a+1.95],.03,5,"#6b675d",T.metal)),t.brake)for(let c=0;c<t.brake;c++){let f=n?1.9-c*.5:-4.6+c*1.1;n?ie(e,l*1.2,.98,f,.22,.22,.36,"#c5402e",T.paint,.05):e.lathe(l*1.22,.62,f,[[0,0],[.24,.01*l],[.24,.06*l],[.1,.07*l],[.1,.12*l],[0,.13*l]],16,"#c5402e",T.paint,{ax:"x"})}return e.geo()}function cv(s){let t=new Ee,e=-Ln/2+.1,n=s.seat;if(n){t.lathe(.66,1.985,e+.3,[[.045,0],[.06,.09],[.052,.09],[.04,.07]],12,"#b8653f",T.brick);for(let i=0;i<9;i++){let r=i*2.4,o=.02+i%3*.022;t.tube([.66+Math.cos(r)*o*.4,2.05,e+.3+Math.sin(r)*o*.4],[.66+Math.cos(r)*o*1.8,2.13+i%4*.018,e+.3+Math.sin(r)*o*1.8],.008,4,i%3?"#4f8a48":"#e8748a",T.paint,.016)}}if(n>1)for(let i of[1,-1])for(let r=0;r<5;r++)t.box(i*(1.36-r%2*.02),2.52,e+.36+r*.06,.02,.98,.055,r%2?"#d98a4a":"#e2a05c",T.cloth);if(n>2){vn(t,[[-1.3,3.1,e+.16],[-.65,3.02,e+.16],[0,3.09,e+.16],[.65,3.02,e+.16],[1.3,3.1,e+.16]],.006,"#e9e0c8",T.cloth);for(let i=0;i<11;i++){let r=-1.2+i*.24,o=3.085-.05*Math.abs(Math.sin(r*2.4));t.tri([r-.06,o,e+.165],[r,o-.11,e+.165],[r+.06,o,e+.165],["#c5402e","#e2b23c","#2c7a52","#f3e8cb"][i%4],T.cloth)}}if(s.horn)for(let i=0;i<s.horn;i++)t.lathe(-1.12,2.7-i*.06,e+.6,[[0,0],[.022,.01],[.022,.03],[0,.04]],8,"#d0a04a",T.metal);return t.geo()}function hv(s,t){let e=new Ee,[n,i]=si[t],r=-Ln/2+.1,o=s===1,a=1.42,l=o?"#d8c9ad":"#9fb0a0",c=o?"#8a6a48":"#6f8578",f="#2c2e2d",h=1.96,d=o?3.2:3.14,m=(y,E,w,A,P,q,S,C=T.paint,G=.03)=>ie(e,y,E,w,A,P,q,S,C,G);m(0,(1.05+h)/2,r,2.9,h-1.05,.1,l),m(0,(d+3.5)/2,r,2.9,3.5-d,.12,l);for(let y of[1,-1])m(y*(a-.06),2.4,r+.02,.17,1.3,.16,l,T.paint,.05);o||m(.36,2.5,r,.09,1.24,.1,l,T.paint,.03);for(let y of[h,d])m(0,y,r+.05,2.66,.05,.06,f,T.cloth,.02);for(let y of[1,-1]){let E=y*a,w=Ln;m(E,(1.05+1.95)/2,0,.06,.92,w-.3,l),m(E,3.1,0,.06,.56,w-.3,l),m(E,2.4,r+.55,.07,.96,.12,l),m(E,2.4,r+1.95,.07,.96,.3,l),m(E,2.4,1.2,.05,.96,15,i),m(E-y*.05,1.93,r+1.1,.1,.05,1.6,c,T.wood,.015),vn(e,[[E-y*.06,2.05,r+1.72],[E-y*.1,2.1,r+1.72],[E-y*.1,2.7,r+1.72],[E-y*.06,2.75,r+1.72]],.014,"#c9c4b4",T.metal)}e.quad([-1.45,3.36,r],[1.45,3.36,r],[1.45,3.36,8],[-1.45,3.36,8],o?"#e9dfc9":"#d9d8c6",T.paint),e.quad([-1.5,3.5,8.8],[1.5,3.5,8.8],[1.5,3.5,r],[-1.5,3.5,r],"#777",T.metal),e.quad([-1.45,1.1,8],[1.45,1.1,8],[1.45,1.1,r],[-1.45,1.1,r],"#5d5a50",T.metal),m(0,2.2,r+2.6,2.9,2.6,.08,l);let g=r+.06,x=o?"#5e4632":"#3d5048",u=o?T.wood:T.paint;Ii(e,[-1.38,1.38].map(y=>[[y,1.05,g+.5],[y,1.55,g+.68],[y,1.7,g+.7],[y,1.965,g+.52],[y,1.99,g+.47],[y,1.985,g+.4],[y,1.95,g]]),(y,E)=>[E===2||E===3?o?"#77583c":"#48605a":x,u]);let p=.597,_=(y,E,w="#f2ecd8")=>{let A=[0,Math.sin(p),Math.cos(p)],P=[0,Math.cos(p),-Math.sin(p)],q=[y,1.84,g+.606],S=(C,G,k)=>[q[0]+C,q[1]+P[1]*G+A[1]*k,q[2]+P[2]*G+A[2]*k];for(let[C,G,k,H]of[[E+.018,.012,"#b9a068",T.metal],[E,.016,w,T.plain]])for(let st=0;st<22;st++){let K=st/22*cr*2,ft=(st+1)/22*cr*2;e.tri(S(0,0,G),S(Math.cos(K)*C,Math.sin(K)*C,G),S(Math.cos(ft)*C,Math.sin(ft)*C,G),k,H)}for(let C=0;C<=12;C++){let G=2.35*(1-C/6),k=Math.sin(G),H=Math.cos(G),st=C%3?.003:.006,K=C%3?.82:.72,ft=(it,Rt)=>S(-k*it*E+H*Rt,H*it*E+k*Rt,.019);e.quad(ft(K,st),ft(K,-st),ft(.95,-st),ft(.95,st),C>9?"#b8321f":"#23221f",T.plain)}return{o:q,n:A,u:P}},v=[_(-.45,.115),_(-.17,.085),_(.06,.085)];for(let y=0;y<5;y++){let E=.24+y*.075,w=[E,1.875,g+.58];e.lathe(w[0],w[1],w[2],[[.022,0],[.024,.02],[.016,.03],[0,.031]],8,["#c9402c","#e2b23c","#3f8a5a","#d9d3c2","#d9d3c2"][y],y<3?T.lamp:T.paint)}m(.42,1.79,g+.65,.4,.012,.05,"#b9a068",T.metal,.004),m(-1.08,2,g+.3,.3,.02,.28,c,T.wood,.01),e.box(-1.1,2.12,g+.22,.24,.22,.012,"#f6efdc",T.plain,{rx:-.3});for(let y=0;y<6;y++)e.box(-1.1+y%2*.015,2.19-y*.027,g+.207+y*.0082,.16,.006,.02,"#4a463e",T.plain,{rx:-.3});return m(.98,1.985,g+.3,.2,.02,.2,"#7a5636",T.wood,.008),m(0,3.33,r+1.2,.5,.05,.16,"#efe9d8",T.lamp,.02),m(-.6,d+.03,r+.14,.7,.11,.02,"#4b6a5a",T.cloth,.008),vn(e,[[-1.12,3.36,r+.6],[-1.12,2.95,r+.6]],.008,"#8a5a34",T.cloth),e.lathe(-1.12,2.84,r+.6,[[0,0],[.03,.02],[.03,.09],[.012,.12]],8,"#b8402c",T.wood),e.lathe(1.22,1.15,r+1.4,[[.09,0],[.09,.4],[.04,.48],[.03,.54]],10,"#c0392b",T.paint),{geo:e.geo(),dials:v}}var ts=s=>{let t=new Ee;return s(t),t.geo()};function jf(s){let t=ni({key:"tr",train:1}),e=ni({key:"tr",train:1,inside:1}),n=new ze;s.add(n);let i=[],r=null,o="",a=[],l=new Map,c=sv(),f=Zf(.43),h=Zf(.72,1),d=new Pn(f,t,24),m=new Pn(h,t,3);d.frustumCulled=m.frustumCulled=!1,d.castShadow=m.castShadow=!0,s.add(d,m),m.visible=!1;let g=new Pn(c,t,12);g.frustumCulled=!1,g.castShadow=!0,s.add(g);let x=(et,pt=!0)=>{let bt=new be(et,t);return bt.castShadow=pt,bt.receiveShadow=!0,bt},u=x(ts(et=>{for(let pt of[1,-1]){ie(et,pt*.98,0,0,.05,.11,3.5,"#b5b0a2",T.metal,.015);for(let bt of[-1.62,0,1.62])et.lathe(pt*1,0,bt,[[.1,-.03],[.1,.05],[0,.055]],9,"#9a9588",T.metal,{ax:"x"})}})),p=[1,-1].map(et=>x(ts(pt=>{ie(pt,0,0,.95,.05,.1,1.9,"#c5c0b2",T.metal,.015),pt.lathe(0,0,0,[[.08,-.04],[.08,.04]],8,"#9a9588",T.metal,{ax:"x"}),pt.lathe(0,0,1.9,[[.11,-.04],[.11,.04]],9,"#9a9588",T.metal,{ax:"x"})}))),_=et=>ts(pt=>{pt.quad([-.006,-.02,0],[.006,-.02,0],[.0015,et,0],[-.0015,et,0],"#b8321f",T.paint),pt.lathe(0,0,-.004,[[.014,0],[.012,.012],[0,.014]],8,"#2a2926",T.metal,{ax:"z"})}),v=new ze,y=[.1,.07,.07].map(et=>x(_(et),!1));v.add(...y);let E=x(ts(et=>{et.tube([0,0,0],[0,.24,0],.016,8,"#c9b06a",T.metal,.013),et.lathe(0,.22,0,[[.02,0],[.036,.02],[.04,.05],[.03,.085],[0,.095]],12,"#a63a2a",T.paint),et.lathe(-.045,0,0,[[0,0],[.05,0],[.05,.09],[0,.09]],12,"#8a7a4a",T.metal,{ax:"x"})}),!1);v.add(E);let w=x(ts(et=>{et.tube([0,0,0],[0,-.13,0],.003,4,"#d9d3c2",T.cloth),et.blob(0,-.19,0,.035,.062,.022,10,"#e2863c",T.cloth,{r:Fe(3),j:.04}),et.quad([-.034,-.29,0],[.034,-.29,0],[.008,-.238,0],[-.008,-.238,0],"#c8562f",T.cloth),et.quad([.034,-.29,-.001],[-.034,-.29,-.001],[-.008,-.238,-.001],[.008,-.238,-.001],"#c8562f",T.cloth),et.box(0,-.128,0,.03,.014,.03,"#c23a24",T.cloth)}),!1);v.add(w);let A=x(ts(et=>{et.lathe(0,0,0,[[.036,0],[.042,.01],[.046,.085],[.043,.085],[.04,.02]],16,"#efe9dc",T.paint),et.lathe(0,.03,0,[[.0445,0],[.0465,.012]],16,"#3f6f8a",T.paint)}),!1),P=x(ts(et=>{et.lathe(0,0,0,[[.042,0],[0,5e-4]],14,"#8a4f22",T.glass)}),!1);v.add(A,P);let q={uTime:ye.uTime,wet:{value:0},snow:{value:0},sp:{value:0},wp:{value:0},sg:{value:1},dim:ye.uDim,lit:{value:1}},S=new be(new Js(2.62,1.24),new Ne({transparent:!0,depthWrite:!1,uniforms:q,vertexShader:"varying vec2 u;void main(){u=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform float uTime,wet,snow,sp,wp,sg,dim,lit;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float drops(vec2 p,float s,float t){vec2 q=p*s,c=floor(q);float a=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=c+vec2(x,y);float r=h(g),k=fract(t*(.25+.4*r)+r*7.);vec2 o=g+.5+(vec2(h(g+3.),h(g+7.))-.5)*.6;float d=length((q-o)*vec2(1.,.85));float rr=(.1+.22*r)*smoothstep(1.,.7,k)*smoothstep(0.,.06,k);a=max(a,smoothstep(rr,rr*.55,d)*(.35+.65*smoothstep(-rr,rr,q.y-o.y)));}return a;}
void main(){float wipe=0.;for(int i=0;i<2;i++){vec2 o=vec2(i==0?-.68:.66,-.64);vec2 q=u-o;float r=length(q),a=atan(q.x,q.y);float in1=step(.16,r)*step(r,.86)*step(abs(a+.05),1.02);float lag=(wp-a)*sg;float w=in1*(lag>0.?exp(-lag*.7):exp(-(lag+2.1)*.7)*.8);wipe=max(wipe,w);}
float on=1.-wipe;vec2 g=u+vec2(0.,uTime*(.01+sp*.02));float d=max(drops(u,22.,uTime*1.3),drops(u+5.,38.,uTime*1.7)*.8)*wet*mix(.25,1.,on);float st=smoothstep(.93,1.,h(floor(vec2(u.x*60.+u.y*u.x*20.,uTime*3.))))*0.;
vec3 c=vec3(.86,.93,.97)*lit*mix(.25,1.,dim);float a=d*.62+st;a+=wet*.05*on;float e=max(abs(u.x)/1.31,abs(u.y)/.56);float fr=smoothstep(.84,1.06,e+.13*vn(u*9.)+.09*vn(u*34.)+.05*vn(u*vec2(150.,90.)))*snow;float fl=drops(u+9.,30.,uTime*.8)*snow*on*.8;float pile=snow*on*smoothstep(-.3,-.52,u.y+.05*sin(u.x*9.));a=max(a,max(fr*.75,max(fl,pile*.85)));a+=.03*smoothstep(.4,.0,abs(u.x*.7+u.y-.25))*lit*dim;gl_FragColor=vec4(c,a);
#include <colorspace_fragment>
}`}));S.renderOrder=5,v.add(S);let C=[-.68,.66].map(et=>{let pt=x(ts(bt=>{bt.tube([0,0,0],[0,.52,-.01],.01,5,"#1d1d1c",T.metal,.007),bt.tube([0,.3,-.012],[0,.85,-.012],.009,4,"#0f0f0f",T.cloth),bt.lathe(0,0,-.02,[[0,0],[.03,.005],[.03,.04]],8,"#1d1d1c",T.metal,{ax:"z"})}),!1);return pt.userData.x=et,v.add(pt),pt});for(let et of v.children)et.material===t&&(et.material=e);n.add(v),n.add(u,...p);let G=0,k=0,H=0,st=0,K=-1.05,ft=1,it=0,Rt=0,yt=0,St={},jt={},oe=new ne,lt=new ne,Tt=new Ze,Lt=new W,Ut=new W(1,1,1),$t=new W(1,0,0),Gt=(et,pt)=>{let bt=[],kt=[-5.9,5.9];for(let b=0;b<6;b++)bt.push([-5+b*1.68+.14,-5+(b+1)*1.68-.14]);bt.push([6.9,8.1]);let N=[];for(let b=0;b<4;b++)N.push([-4.9+b*2.5+.1,-4.9+(b+1)*2.5-.1]);return N.push([6.8,8.3]),et===1?[jr({k:"b",wins:N,doors:kt,paint:pt,nose:1,seed:4}),jr({k:"b",wins:[[-8.3,-6.8],...N],doors:kt,paint:pt,seed:9})]:[jr({k:"a",wins:bt,doors:kt,paint:pt,nose:1,seed:4}),jr({k:"a",wins:[[-8.1,-6.9],...bt],doors:kt,paint:pt,seed:9})]},Qt=null,ee=null,Zt="",D={G:n,mat:t,matIn:e,inside:v,cars:()=>i,WM:d,WL:m,BM:g,glass:q,build(et,pt,bt){let kt=et+"/"+pt+"/"+bt;if(kt===o)return;o=kt;for(let M of i)n.remove(M.g),M.m.geometry.dispose();r&&(v.remove(r.m),r.m.geometry.dispose()),i=[],r=null;let N=(M,L,F,Y,O={})=>{let Z=new ze,V=x(M);Z.add(V),n.add(Z),i.push({g:Z,m:V,off:L,half:F,wh:Y,...O})};if(et===2)N(rv(pt),6.7,2.4,[],{eng:1}),N(ov(pt),13.1,1.6,[-1.6,1.6]),N(Gt(0,pt)[1],25.4,6.1,[-6.1,6.1]);else{let M=Gt(et,pt);N(M[0],9,6.1,[-6.1,6.1]),N(M[1],27.7,6.1,[-6.1,6.1]);let L=hv(et,pt);r={m:x(L.geo),dials:L.dials},r.m.material=e,v.add(r.m)}Zt="";let b=et===2?34.9:37.2;for(let M=0;M<bt;M++)N(av(M),b+5,3.4,[-3.4,3.4]),b+=10.8;D.len=b,D.ti=et,m.visible=u.visible=p[0].visible=p[1].visible=et===2},len:37,ti:0,slide:0,fit(et){let pt=D.ti+JSON.stringify(et);pt!==Zt&&(Zt=pt,Qt&&(Qt.parent?.remove(Qt),Qt.geometry.dispose(),v.remove(ee),ee.geometry.dispose()),Qt=x(lv(D.ti,et)),ee=x(cv(et),!1),ee.material=e,i[0].g.add(Qt),v.add(ee))},eye:et=>D.ti===2?et.set(-1.1,2.84,1.02):et.set(-.42,2.56,-Ln/2+1.62),update(et,pt,bt,kt,N){let b=et.v||0,M=et.a||0;Rt+=(-it*90-Rt*7)*kt,it+=Rt*kt;let L=0,F=0,Y=b*b*pt.get(pt.ch.k,bt);yt+=(Wt(Y*.012,-.05,.05)-yt)*Math.min(1,kt*2.2);for(let Z=0;Z<i.length;Z++){let V=i[Z],ct=V.off+(Z===i.length-1?D.slide:0);pt.pos(bt-ct+V.half,St);let ut=St.x,tt=St.y,dt=St.z;pt.pos(bt-ct-V.half,jt);let ht=ut-jt.x,mt=tt-jt.y,ot=dt-jt.z,Et=Math.hypot(ht,ot),xt=ye.uTime.value;V.g.position.set((ut+jt.x)/2,(tt+jt.y)/2+.17+(V.eng?0:it*(Z?.7:1)),(dt+jt.z)/2);let j=Wt(b/18,0,1),I=Math.sin(xt*2.1+Z*1.7)*.0045*j+Math.sin(xt*5.3+Z)*.0016*j;V.g.rotation.set(Math.atan2(mt,Et)+Wt(M,-1.4,1.4)*.006,-Math.atan2(ht,-ot),yt+I,"YXZ"),V.g.updateMatrixWorld(!0);for(let rt of V.wh){pt.pos(bt-ct-rt,St),oe.makeRotationFromEuler(te.set(Math.atan(St.g||0),-St.h,0,"YXZ")),oe.setPosition(St.x,St.y+.17,St.z),g.setMatrixAt(F++,oe);for(let Q of[-1.1,1.1])lt.makeRotationX(-bt/.43%6.28319),lt.setPosition(0,.43,Q),lt.premultiply(oe),d.setMatrixAt(L++,lt)}if(V.eng){let rt=-bt/.72;for(let U=0;U<3;U++)lt.makeRotationX(rt%6.28319),lt.setPosition(0,.72,-1.75+U*1.62),lt.premultiply(V.g.matrixWorld),m.setMatrixAt(U,lt);lt.makeRotationX(0);for(let U of[-4.6,2.1])lt.makeRotationX(-bt/.43%6.28319),lt.setPosition(0,.43,U),lt.premultiply(V.g.matrixWorld),d.setMatrixAt(L++,lt);m.instanceMatrix.needsUpdate=!0;let Q=.72+Math.cos(rt)*.3,at=Math.sin(rt)*.3;u.position.copy(Lt.set(0,Q,-.13+at).applyMatrix4(V.g.matrixWorld)),u.quaternion.copy(V.g.quaternion),[1,-1].forEach((U,z)=>{let wt=-3.3+at,gt=Math.atan2(Q-.82,1.9);p[z].position.copy(Lt.set(U*1.08,.82,wt-.3).applyMatrix4(V.g.matrixWorld)),p[z].quaternion.copy(V.g.quaternion).multiply(Tt.setFromAxisAngle($t,-gt))})}}d.count=L,g.count=F,d.instanceMatrix.needsUpdate=g.instanceMatrix.needsUpdate=!0;let O=i[0];if(v.visible=!!N.cab,Qt&&(Qt.visible=!N.cab||D.ti===2,ee.visible=D.ti!==2),O.m.visible=!N.cab||D.ti===2,O.m.material=N.cab?e:t,N.cab){v.position.copy(O.g.position),v.quaternion.copy(O.g.quaternion);let Z=Wt(-M,-1.6,1.6),V=Wt(-Y,-1.6,1.6);st+=(-9.8/.19*(H-Z*.1)-st*1.6)*kt,H+=st*kt,k+=(-9.8/.19*(G+V*.1)-k*1.6)*kt,G+=k*kt;let ct=-Ln/2+.1,ut=D.ti===2;w.position.set(ut?-.8:.3,ut?3.02:3.12,ut?1:ct+.22),w.rotation.set(H,0,G),A.visible=P.visible=!ut,A.position.set(.98,1.995,ct+.36),P.position.set(.98,2.065,ct+.36),P.rotation.set(Wt(H*1.2,-.35,.35),0,Wt(G*1.2,-.35,.35)),S.visible=!ut,S.position.set(0,2.54,ct-.02),q.wet.value=N.wet||0,q.snow.value=N.snow||0,q.sp.value=b,q.lit.value=re(1,.34,N.night||0),(N.wet||N.snow)&&!ut?(K+=ft*kt*2.5,Math.abs(K+.05)>1.02&&(K=-.05+ft*1.02,ft=-ft)):(K+=(-1.07-K)*Math.min(1,kt*3),ft=1),q.wp.value=K,q.sg.value=ft;for(let ht of C)ht.visible=!ut,ht.position.set(ht.userData.x,1.9,ct-.06),ht.rotation.z=-K;let dt=r?.dials;y.forEach((ht,mt)=>{if(ht.visible=!!dt,!dt)return;let ot=dt[mt],Et=[et.kmh/110,.15+et.brk*.55,et.heat][mt];ht.position.set(ot.o[0]+ot.n[0]*.024,ot.o[1]+ot.n[1]*.024,ot.o[2]+ot.n[2]*.024),ht.rotation.set(-.597,0,2.35-Wt(Et,0,1)*4.7,"XYZ")}),E.position.set(ut?-.5:.42,ut?2.3:1.79,ut?1.72:ct+.71),this.lv=(this.lv??0)+((et.lever||0)*.11-(this.lv??0))*Math.min(1,kt*14),E.rotation.set(.35-this.lv,0,0)}},bump(et){Rt-=et},freeze(){G=H=k=st=0,it=Rt=0},door:0},te=new xn;return D}function Qf(s,t){return[0,1].map(n=>{let i=[];for(let o=0;o<6;o++)i.push([-5+o*1.68+.14,-5+(o+1)*1.68-.14]);i.push([6.9,8.1]),n&&i.unshift([-8.1,-6.9]);let r=new be(jr({k:"a",wins:i,doors:[-5.9,5.9],paint:1,nose:!n,seed:20+n}),t);return r.castShadow=!0,r.visible=!1,s.add(r),r})}var Le=Math.PI,Qr=(s=0,t=0,e=0)=>new W(s,t,e),je=s=>{let t=new Ee;return s(t),t.geo()},td=[-5.9,5.9];function uv(){let s="#a9794a",t="#c79a68",e="#4a3626",n=new Kr([["body",null,0,.72,0],["neck","body",0,.12,.34],["head","neck",0,.38,.14],["fl","body",.09,-.08,.27],["fr","body",-.09,-.08,.27],["bl","body",.1,-.06,-.3],["br","body",-.1,-.06,-.3]]);n.addB(je(o=>{o.blob(0,.02,.16,.155,.2,.27,9,s,T.plain,{}),o.blob(0,.03,-.2,.165,.21,.28,9,s,T.plain,{}),o.blob(0,-.08,0,.12,.12,.36,8,t,T.plain,{}),o.blob(0,.06,-.46,.05,.09,.05,6,"#efe4d0",T.plain,{})}),"body"),n.addB(je(o=>{o.tube([0,-.06,-.04],[0,.36,.1],.1,8,s,T.plain,.058)}),"neck"),n.addB(je(o=>{o.blob(0,.02,.02,.066,.076,.1,8,s,T.plain,{}),o.tube([0,.01,.05],[0,-.05,.22],.05,7,t,T.plain,.026),o.blob(0,-.05,.225,.024,.02,.02,6,"#221a16",T.plain,{});for(let a of[1,-1])o.blob(a*.058,.03,.07,.013,.018,.014,6,"#14100e",T.plain,{}),o.tube([a*.04,.07,-.01],[a*.11,.21,-.03],.032,6,s,T.plain,.008),o.tube([a*.024,-.075,.19],[a*.026,-.12,.185],.006,4,"#f4efe2",T.plain,.001)}),"head");for(let[o,a]of[["fl",0],["fr",0],["bl",1],["br",1]])n.addB(je(l=>{l.tube([0,.06,0],[0,-.28,a?-.05:.01],a?.078:.055,7,s,T.plain,.03),l.tube([0,-.27,a?-.05:.01],[0,-.6,0],.026,6,s,T.plain,.017),l.tube([0,-.6,0],[0,-.645,.015],.02,6,e,T.plain,.024)}),o);n.build();let i=n.b,r=0;return n.pose=(o,a,l)=>{r+=o*(a>.5?15:0);let c=a>.5?1:0,f=Math.sin(r);i.body.position.y=.72+c*Math.max(0,Math.sin(r))*.3,i.body.rotation.x=-c*Math.cos(r)*.22,i.fl.rotation.x=i.fr.rotation.x=c*f*.9,i.bl.rotation.x=i.br.rotation.x=-c*f*.9,i.fr.rotation.x+=c*.2,i.neck.rotation.x=l?-.1:.95,i.head.rotation.x=l?.1:-.2},n.pose(.016,0,1),n}var ed=(s,t)=>je(e=>{let n="#2b2c2d",i="#33454d";ie(e,0,.78,0,1.55,.16,4,n,T.metal,.03),ie(e,0,1,1.42,1.58,.5,1.18,s,T.paint,.1),ie(e,0,1.55,1.3,1.5,.62,.95,s,T.paint,.16),e.quad([-.66,1.3,1.83],[.66,1.3,1.83],[.6,1.78,1.79],[-.6,1.78,1.79],i,T.glass);for(let o of[1,-1]){e.box(o*.757,1.52,1.3,.012,.36,.62,i,T.glass),e.lathe(o*.55,.98,1.99,[[.11,0],[.12,.03],[0,.04]],10,"#f3ead0",T.lamp,{ax:"z"});for(let a of[1.35,-1.2])e.lathe(o*.7-.1,.36,a,[[0,0],[.2,.01],[.36,.03],[.36,.17],[.2,.19],[0,.2]],14,"#1f1f20",T.cloth,{ax:"x",cols:["#b8b2a4","#242424","#1c1c1c","#242424","#b8b2a4"]});ie(e,o*.78,1.12,-.62,.05,.34,2.7,s,T.paint,.015)}ie(e,0,1.12,-1.96,1.6,.34,.05,s,T.paint,.015),e.box(0,.92,-.62,1.55,.06,2.66,"#7a6248",T.wood);let r=Fe(7);for(let o=0;o<(t?26:9);o++){let a=(r()-.5)*1.1,l=-.62+(r()-.5)*2.2,c=1.05+r()*.3;t?e.blob(a,c,l,.19,.17,.19,7,["#8fae58","#a3bf6c","#dfe6c4"][r()*3|0],T.plain,{r,j:.2,sh:.3}):ie(e,a,c,l,.5,.32,.4,["#c79a5c","#b0854c"][r()*2|0],T.wood,.02)}});function nd(s,t,e,n){let{scene:i,land:r}=s,o=ni({key:"th"}),a=t.mat,l=new ze;i.add(l);let c=(Mt,At=!0,Nt=o)=>{let R=new be(Mt,Nt);return R.castShadow=At,R.receiveShadow=!0,R.visible=!1,l.add(R),R},f=(Mt,At,Nt=!0,R=o)=>{let B=new Pn(Mt,R,At);return B.castShadow=Nt,B.receiveShadow=!0,B.frustumCulled=!1,B.count=0,l.add(B),B},h=new ne,d=new ne,m=new Ze,g=new xn,x=Qr(),u=Qr(1,1,1),p=Qr(),_={},v={},y=new Yt("#fff"),E=null,w=null,A={},P=0,q=(Mt,At,Nt,R=0,B=0)=>{E.pos(At,_),Mt.position.set(_.x+Math.cos(_.h)*Nt,_.y+R,_.z+Math.sin(_.h)*Nt),Mt.rotation.set(0,-_.h+B,0)},S=(Mt,At)=>r.gy(Mt,At),C=(Mt,At,Nt,R=x)=>(E.pos(Mt,_),R.set(_.x+Math.cos(_.h)*At,_.y+Nt,_.z+Math.sin(_.h)*At)),G=40,k=new Float32Array(G*3),H=new Float32Array(G*4),st=new we,K=new ce(k,3),ft=new ce(H,4);K.setUsage(ti),ft.setUsage(ti),st.setAttribute("position",K),st.setAttribute("gc",ft);let it={px:{value:1}},Rt=new Yn(st,new Ne({transparent:!0,depthWrite:!1,blending:Vi,uniforms:it,vertexShader:"attribute vec4 gc;uniform float px;varying vec3 c;void main(){c=gc.rgb;vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_Position.z-=.0004*gl_Position.w;gl_PointSize=clamp(px*gc.a*projectionMatrix[1][1]*430./max(1.,-m.z),2.5,320.);}",fragmentShader:"varying vec3 c;void main(){float a=max(0.,1.-length(gl_PointCoord-.5)*2.);gl_FragColor=vec4(c*(pow(a,2.5)*.5+pow(a,9.)*1.6),1.);}"}));Rt.frustumCulled=!1,i.add(Rt);let yt=0,St=(Mt,At,Nt,R,B,$,J)=>{yt>=G||(k[yt*3]=Mt,k[yt*3+1]=At,k[yt*3+2]=Nt,H[yt*4]=R,H[yt*4+1]=B,H[yt*4+2]=$,H[yt*4+3]=J,yt++)},jt=f(je(Mt=>{for(let At=0;At<9;At++)Mt.box(.55+At*.7,0,0,.7,.13,.06,At%2?"#f2ede0":"#c8322a",T.paint);Mt.box(-.55,0,0,1.1,.2,.12,"#3a3a38",T.metal),Mt.box(-1,-.02,0,.3,.4,.26,"#565450",T.metal);for(let At of[2.4,4.6])Mt.box(At,-.28,0,.03,.45,.02,"#c8322a",T.paint)}),2),oe=[c(ed("#3f78a8",1)),c(ed("#d8d2c2",0))],lt=0,Tt=c(je(Mt=>{Mt.lathe(0,0,0,[[.2,0],[.2,.25],[.08,.3],[.07,5.5],[0,5.55]],10,"#8d8f8c",T.metal),Mt.box(0,.1,0,.7,.5,.7,"#a7a294",T.concrete),ie(Mt,0,4.75,.06,.52,1.42,.08,"#1c1e1f",T.paint,.1);for(let At=0;At<3;At++){let Nt=5.2-At*.44;for(let R=0;R<7;R++){let B=R/6*Le,$=(R+1)/6*Le;R<6&&Mt.quad([Math.cos($)*.15,Nt+Math.sin($)*.15,.1],[Math.cos(B)*.15,Nt+Math.sin(B)*.15,.1],[Math.cos(B)*.15,Nt+Math.sin(B)*.15,.36],[Math.cos($)*.15,Nt+Math.sin($)*.15,.36],"#15171a",T.paint)}}for(let At=0;At<12;At++)Mt.box(0,.7+At*.33,-.14,.34,.025,.025,"#77797a",T.metal);for(let At of[1,-1])Mt.box(At*.17,2.5,-.14,.025,4,.025,"#77797a",T.metal);ie(Mt,0,3.6,.1,.44,.3,.04,"#efe8d4",T.paint,.02)})),Lt=new Pn(new ea(.125,18),new Cn({toneMapped:!1}),3),Ut=[["#2a0906","#ff3a22"],["#2a1c05","#ffb21c"],["#06220f","#37f08a"]].map(Mt=>Mt.map(At=>new Yt(At)));Lt.frustumCulled=!1,Lt.setColorAt(0,y),Lt.count=0,l.add(Lt);let $t=18,Gt=Fe(31),Qt=f(je(Mt=>{Mt.blob(0,0,0,.52,.42,.47,10,"#a89c8c",T.rock,{r:Fe(5),j:.2,sh:.5})}),$t),ee=Array.from({length:$t},(Mt,At)=>{let Nt=Gt()*6.3,R=Math.sqrt(Gt())*(At<6?.8:1.7),B=At<5?.95+Gt()*.7:.35+Gt()*.55;return{s:Math.sin(Nt)*R*1.5,d:Math.cos(Nt)*R,y:B*.32+(At<5?At>2?.75:.1:.06),k:B,e:new xn(Gt()*6,Gt()*6,Gt()*6)}}),Zt=c(je(Mt=>{let At=Fe(9);for(let Nt=0;Nt<9;Nt++)Mt.blob((At()-.5)*2.6,.25+At()*.3,(At()-.5)*5,1.5+At()*.5,.7+At()*.45,2+At(),10,Nt%3?"#f4f7fb":"#e2eaf3",T.plain,{r:At,j:.16,sh:.12})})),D=f(je(Mt=>{for(let At=0;At<3;At++){let Nt=At/3*Le*2,R=Math.cos(Nt),B=Math.sin(Nt),$=(X,vt,It)=>[X*R-vt*B,X*B+vt*R,It],J=[[.5,0,.22],[2.5,.2,.42],[9,.05,.28],[16.5,0,.06]];for(let X=0;X<3;X++){let[vt,It,Ft]=J[X],[Ot,Jt,qt]=J[X+1],_t=[$(-Ft+It,vt,.12),$(Ft*2+It,vt,0),$(qt*2+Jt,Ot,0),$(-qt+Jt,Ot,.1)];Mt.quad(_t[0],_t[1],_t[2],_t[3],"#f0efe9",T.plain),Mt.quad(_t[3],_t[2],_t[1],_t[0],"#d6d5cf",T.plain)}}Mt.blob(0,0,.1,.75,.75,.9,10,"#e8e7e0",T.plain,{})}),8),te=14,et=new Float32Array(te*12*3),pt=new we,bt=new ce(et,3);bt.setUsage(ti),pt.setAttribute("position",bt);let kt=new be(pt,new Cn({color:"#f4f0e6",side:tn})),N=Array.from({length:te},()=>({a:Gt()*6.3,x:(Gt()-.5)*9,z:(Gt()-.5)*11,k:.8+Gt()*.5,f:Gt()*6}));kt.frustumCulled=!1,kt.visible=!1,l.add(kt);let b=-1,M=new be(new na(.6,11,150,20,1,!0).translate(0,-75,0).rotateX(-Le/2),new Ne({transparent:!0,depthWrite:!1,side:tn,blending:Vi,vertexShader:"varying float k;void main(){k=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float k;void main(){gl_FragColor=vec4(vec3(1.,.86,.55)*pow(k,2.2)*.34,1.);}"}));M.frustumCulled=!1,M.visible=!1,l.add(M);let L=90,F=new Float32Array(L*3);for(let Mt=0;Mt<L*3;Mt++)F[Mt]=Gt();let Y=new we;Y.setAttribute("position",new ce(F,3));let O={uTime:s.U.uTime,c:{value:Qr()},px:it.px,k:{value:0}},Z=new Yn(Y,new Ne({transparent:!0,depthWrite:!1,blending:Vi,uniforms:O,vertexShader:"uniform float uTime,px,k;uniform vec3 c;varying float a;void main(){vec3 b=vec3(46.,5.,46.);vec3 p=position*b+vec3(sin(uTime*.6+position.x*40.),sin(uTime*.9+position.z*50.)*.5,cos(uTime*.5+position.y*30.))*1.3;p.xz=mod(p.xz-c.xz+b.xz*.5,b.xz)-b.xz*.5+c.xz;p.y+=c.y-1.2;vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;a=k*pow(.5+.5*sin(uTime*(1.2+position.y)+position.x*90.),3.);gl_PointSize=px*projectionMatrix[1][1]*160./max(1.5,-m.z);}",fragmentShader:"varying float a;void main(){float q=max(0.,1.-length(gl_PointCoord-.5)*2.);gl_FragColor=vec4(vec3(.8,1.,.35)*(pow(q,2.)*.4+pow(q,8.)*2.)*a,1.);}"}));Z.frustumCulled=!1,Z.visible=!1,l.add(Z);let V=Qf(i,a),ct=0,ut=!1,tt=f(je(Mt=>{Mt.quad([0,0,.5],[0,0,-.5],[0,1.72,-.5],[0,1.72,.5],"#54452f",T.plain),Mt.quad([.002,.02,.5],[.002,.02,-.5],[.002,.3,-.5],[.002,.3,.5],"#7d7058",T.plain),Mt.quad([.002,1.35,.5],[.002,1.35,-.5],[.002,1.72,-.5],[.002,1.72,.5],"#f0d59a",T.lamp)}),4,!1),dt=f(je(Mt=>{ie(Mt,0,.86,0,.05,1.72,.5,"#ffffff",T.paint,.015);for(let At of[1])Mt.box(.028,1.18,0,.006,.66,.3,"#2f4650",T.glass),Mt.box(.03,.55,0,.012,.05,.5,"#c9c4b4",T.metal)}),8),ht=(Mt,At)=>je(Nt=>{Nt.lathe(0,.165,0,[[.108,0],[.11,.045],[.135,.06],[.135,.085],[0,.1]],14,Mt,T.plain),Nt.lathe(0,.163,0,[[.112,0],[.113,.025]],14,At,T.metal),Nt.box(0,.168,.125,.17,.012,.09,"#1c1c1e",T.paint,{rx:.25})}),mt=[{head:3,top:"#5f7f8f",pant:"#4a4f58",skirt:0},{head:2,top:"#8a5a3c",pant:"#3d4238"},{head:5,top:"#c98a4a",pant:"#5a4a5c"},{head:6,top:"#7b8f5a",pant:"#3a3f4c"},{head:1,top:"#b4584a",pant:"#4d4a44"},{head:4,top:"#4d6a86",pant:"#6a5a48"}],ot=(Mt,At)=>{let Nt=Yf(e,Mt,At);return Nt.root.visible=!1,l.add(Nt.root),Nt},Et=Mt=>At=>At.addB(je(Nt=>{Nt.blob(.02,-.42,.02,.17,.15,.15,9,Mt,T.plain,{j:.08,r:Fe(3)}),Nt.tube([-.05,-.28,0],[.09,-.33,.02],.035,6,Mt,T.plain,.02),Nt.tube([.09,-.28,0],[-.05,-.33,.02],.035,6,Mt,T.plain,.02)}),"fl"),xt=Mt=>At=>At.addB(je(Nt=>{ie(Nt,.02,-.5,0,.15,.32,.46,Mt,T.wood,.03),Nt.box(.02,-.32,0,.03,.03,.14,"#2a2420",T.metal);for(let R of[-.13,.13])Nt.box(.02,-.5,R,.16,.33,.03,"#d9b86a",T.metal)}),"fl"),j=mt.map((Mt,At)=>ot(Mt,At%3===0?xt(["#7a4a2c","#3f5a4a"][At%2]):At%3===1?Et(["#c8574a","#5a7aa0","#d0a03c"][At%3]):null)),I=ot({head:3,hair:"#e6e2da",top:"#a0688c",skirt:"#5a6a88",pant:"#5a6a88",old:1,s:.9},Et("#e2a62c")),rt=ot({head:5,top:"#24365a",pant:"#24365a",shoe:"#1c1a1a",hair:"#2a2320"},Mt=>{Mt.addB(ht("#24365a","#d8a93c"),"head"),Mt.addB(je(At=>{At.tube([0,-.2,0],[0,-.3,.5],.012,6,"#d9c9a4",T.wood),At.quad([.01,-.28,.2],[.01,-.32,.5],[.01,-.68,.5],[.01,-.64,.2],"#2f8a5a",T.plain),At.quad([.008,-.64,.2],[.008,-.68,.5],[.008,-.32,.5],[.008,-.28,.2],"#2f8a5a",T.plain)}),"fr")}),Q=[{head:4,top:"#e0b03a",pant:"#4a6a9a",s:.7},{head:5,top:"#d8584a",pant:"#4a4f58",s:.76},{head:6,top:"#5a9a7a",pant:"#8a6a4a",s:.64}].map(Mt=>ot(Mt)),at=[...j,I,rt,...Q],U=uv();U.root.visible=!1,l.add(U.root);let z=0,wt=0,gt=0,Ct=f(je(Mt=>{Mt.tube([0,0,0],[0,1.1,0],.025,6,"#6a4a2c",T.wood,.035),Mt.lathe(0,1.05,0,[[.05,0],[.075,.12],[0,.16]],8,"#3a2c22",T.dirt)}),8),Pt=(Mt,At,Nt,R,B)=>{E.pos(At,_),Mt.root.position.set(_.x+Math.cos(_.h)*Nt,_.y+R,_.z+Math.sin(_.h)*Nt),Mt.root.rotation.y=-_.h+B,Mt.root.visible=!0},Vt=Mt=>{let At=[];for(let Nt of t.cars())if(!Nt.eng&&Nt.half>5)for(let R of td)At.push(Nt.off+R);return At},se=[],pe=1,qe=(Mt,At)=>{let Nt=At.stops[pe],R=Nt.side,B=Nt.s-At.s;for(let vt of[...j,I,rt])vt.root.visible=!1;if(B>330||B<-170)return;let $=At.state==="door"||At.state==="board"||At.state==="end"?At.s:Nt.s,J=At.state==="board"?At.w:At.state==="end"?9:0,X=R>0?Le/2*-1:Le/2;if(se.length)for(let vt=0;vt<7;vt++){let It=vt<6?j[vt]:I,Ft=vt===6||vt>=4,Ot=$-se[(vt*1+(vt>3?1:0))%se.length],Jt=vt%2?.5:-.5,qt,_t=Ot+Jt,Ht=X,Bt=0,Kt=!0;if(Ft){let he=Wt((J-1.1-(vt-4)*.75)/2.6,0,1);qt=re(1.5,4.9,he),_t=Ot+Jt*he*2,Ht=X+Le,Bt=he>0&&he<1,Kt=he>0,he>=1&&(Ht=vt===6?X:X+Le*.7)}else{let he=Wt((J-.7-vt%3*.35)/2,0,1);qt=re(3.7+vt%3*.4,1.5,he),_t=re(_t+(vt-1.5)*.3,Ot,Xe(0,.7,he)),Bt=he>0&&he<1,Kt=he<1}Kt&&(Pt(It,_t,qt*R,1.02,Ht),It.pose(Mt,{walk:Bt,wave:vt===6&&J>5||!Ft&&J===0&&B>5&&B<60&&vt===1}))}Pt(rt,Nt.s+4.5,R*3.1,1.02,B>8?X*2:X),rt.pose(Mt,{wave:J>4.2,nod:J>0&&J<2})},Ae=[],ke=-1,Se=f(je(Mt=>{Mt.lathe(0,-2,0,[[1.15,0],[1.05,3],[.62,34],[0,34.05]],14,"#eceae2",T.plain),ie(Mt,0,32.3,-.6,1.5,1.5,4,"#e6e4dc",T.paint,.3),Mt.lathe(0,-2,0,[[1.7,0],[1.7,2.4],[1.1,2.5]],12,"#b7b0a2",T.concrete)}),8),Te=(Mt,[At,Nt,R],B)=>{R=(R||1)*.8,E.pos(At,_);let $=Math.cos(_.h),J=Math.sin(_.h),X=-_.h+Le*.15,vt=S(At,Nt);m.setFromEuler(g.set(0,X,0)),Qe.setScalar(R),h.compose(x.set(_.x+$*Nt,vt,_.z+J*Nt),m,Qe),B&&Se.setMatrixAt(Mt,h),d.makeRotationZ(P*.9+Mt),d.setPosition(0,32.3,1.75),D.setMatrixAt(Mt,h.multiply(d))},Oe={G:l,glow:St,flies:Z,get otherS(){return ut?ct:null},doors:Vt,start(Mt){var At;w=Mt,E=w.rail,A={};for(let Nt of w.items)(A[At=Nt.t]??(A[At]=[])).push(Nt);for(let Nt of[jt,Qt,Lt,D,Ct])Nt.count=0;for(let Nt of[...oe,Tt,Zt,kt,Z,M,U.root,...V])Nt.visible=!1;for(let Nt of at)Nt.root.visible=!1;ut=!1,b=-1,lt=0,se=Vt(w),pe=w.leg,gt=0,Ae=[],ke=-1,Se.count=0},reset(){ut=!1,b=-1},leg(){pe=Math.min(w.leg,w.stops.length-1),se=Vt(w)},near(Mt,At=60,Nt=420){let R=A[Mt];if(!R)return null;for(let B of R)if(B.s-w.s>-At&&B.s-w.s<Nt)return B;return null},step(Mt,At){if(!w)return;P+=Mt,yt=0,it.px.value=At;let Nt=w.s,R=s.night,B=this.near("xing",70);if(jt.count=B?2:0,oe[0].visible=oe[1].visible=!!B,B){let _t=B.s-Nt,Ht=_t<210&&_t>-40;lt+=(Ht?1:-1)*Mt*.7,lt=Wt(lt,0,1);for(let Bt=0;Bt<2;Bt++){let Kt=Bt?1:-1;if(E.pos(B.s-Kt*3.4,_),m.setFromEuler(g.set(0,-_.h+(Bt?Le/2:-Le/2),0)),h.makeRotationZ((1-Xe(0,1,lt))*1.35),d.compose(x.set(_.x+Math.cos(_.h)*4.4*Kt,S(B.s-Kt*3.4,4.4*Kt)+1.15,_.z+Math.sin(_.h)*4.4*Kt),m,u).multiply(h),jt.setMatrixAt(Bt,d),Ht){let ae=P*2.4%1<.5;for(let Xt of[-1,1])Xt>0===ae&&(C(B.s-Kt*3.4+Xt*.32,4.4*Kt,0),St(x.x,x.y+2.75,x.z,1,.12,.05,.9))}let he=8.6*Kt;q(oe[Bt],B.s+Kt*1.5,he,0,Bt?-Le/2:Le/2),oe[Bt].position.y=S(B.s,he)+.02}jt.instanceMatrix.needsUpdate=!0}else lt=0;let $=this.near("sig",30);if(Tt.visible=!!$,Lt.count=$?3:0,$){let _t=r.loopD($.s)>1?-2.8:2.9;q(Tt,$.s,_t,0,0),Tt.position.y=S($.s,_t)-.1;let Ht=$.asp??($.v==="slow"?1:0);Tt.updateMatrixWorld();for(let Bt=0;Bt<3;Bt++){let Kt=5.2-Bt*.44,he=2-Bt===Ht;if(h.makeTranslation(0,Kt,.115).premultiply(Tt.matrixWorld),Lt.setMatrixAt(Bt,h),Lt.setColorAt(Bt,Ut[2-Bt][he?1:0]),he){x.setFromMatrixPosition(h);let ae=[[1,.16,.08],[1,.62,.08],[.12,1,.45]][Ht];St(x.x,x.y,x.z,ae[0],ae[1],ae[2],1.1+R*.8)}}Lt.instanceMatrix.needsUpdate=Lt.instanceColor.needsUpdate=!0}let J=$?.v==="meet"?$:null;J&&J.seen&&!J.over2?(ut=!0,ct=J.s+205-(J.go?Math.min(17.4,J.go)*14.6:-Math.max(0,J.s-Nt-240)*.9),J.end=ct,J.asp===2&&(J.over2=1)):ut&&(ct-=14.6*Mt),ut&&ct<Nt-230&&(ut=!1);for(let _t=0;_t<2;_t++){let Ht=V[_t];if(Ht.visible=ut,!ut)continue;let Bt=ct+(_t?27.7:9),Kt=r.loopD(Bt);E.pos(Bt,_);let he=Bt-4,ae=r.loopD(he);if(Ht.position.set(_.x+Math.cos(_.h)*Kt,_.y+.17,_.z+Math.sin(_.h)*Kt),Ht.rotation.set(0,-_.h+Le+Math.atan2(ae-Kt,4)*1,0),!_t)for(let Xt of[-.75,.75])x.set(Xt,1.55,-9.4).applyMatrix4(Ht.matrixWorld),St(x.x,x.y,x.z,1,.85,.55,1.6+R*2)}let X=this.near("rock",40);if(Qt.count=0,X&&!(X.done&&!X.hit)){let _t=Math.max(0,$t-X.n*5),Ht=E.pos(X.s,_);X.k??(X.k=1),m.setFromEuler(g.set(0,-Ht.h,0)),Qt.count=_t;for(let Bt=0;Bt<_t;Bt++){let Kt=ee[$t-1-Bt]&&ee[_t-1-Bt];h.compose(x.set(Kt.d,Kt.y+.2,-Kt.s),Ye.setFromEuler(Kt.e),Qe.setScalar(Kt.k)),d.compose(x.set(_.x,_.y,_.z),m,u),Qt.setMatrixAt(Bt,d.multiply(h))}Qt.instanceMatrix.needsUpdate=!0}let vt=this.near("drift",5);Zt.visible=!!vt&&vt.done!==2,Zt.visible&&q(Zt,vt.s+1,0,-.15);let It=this.near("deer",60,330);if(U.root.visible=!!It,It){U.it!==It&&(U.it=It,wt=0,gt=0,z=It.s);let _t=It.done||It.hit;_t&&(gt=Math.min(9,gt+Mt*14),wt+=gt*Mt),E.pos(z,_);let Ht=wt<2?.17:S(z,Math.min(60,wt))-_.y;Pt(U,z+wt*.3,wt,Math.max(Ht,-30),_t?Le/2+.3:Le/2),U.root.rotation.y=-_.h+(_t?Le/2+.3:Le*.5+Math.sin(P*.3)*.2),U.pose(Mt,gt,_t||Math.sin(P*.7)>-.2),wt>58&&(U.root.visible=!1)}let Ft=this.near("bird",120,260);if(Ft&&(Ft.done||Ft.hit)&&b<0&&(b=0),Ft||(b=-1),kt.visible=!!Ft&&b<9,kt.visible){b>=0&&(b+=Mt),C(Ft.s+24,7,0,p);let _t=S(Ft.s+24,7);for(let Ht=0;Ht<te;Ht++){let Bt=N[Ht],Kt=Math.max(0,b-Ht*.07),he=Kt>0,ae=he?Math.sin(P*17*Bt.k+Bt.f)*.75:1.25,Xt=Math.cos(_.h),He=Math.sin(_.h),ge=Math.sin(_.h)*.55+Xt*.8,dn=-Math.cos(_.h)*.55+He*.8,Li=p.x+Bt.x+ge*Kt*8*Bt.k+Math.sin(Kt+Bt.a)*Kt*.8,pn=_t+.22+Kt*3.3-Kt*Kt*.1+(he?0:Math.max(0,Math.sin(P*3+Bt.a))*.05),dr=p.z+Bt.z+dn*Kt*8*Bt.k,Pe=.95,Zn=Ht*36,pr=-dn,_n=ge,es=Zn,yn=(Ih,Lh,dd)=>{et[es++]=Li+(ge*Ih+pr*Lh)*Pe,et[es++]=pn+dd*Pe,et[es++]=dr+(dn*Ih+_n*Lh)*Pe},mr=.55*Math.cos(ae),Ph=.55*Math.sin(ae);yn(.38,0,.02),yn(-.3,.07,0),yn(-.3,-.07,0),yn(.14,0,.03),yn(-.14,0,.03),yn(-.05,mr,Ph),yn(.14,0,.03),yn(-.05,-mr,Ph),yn(-.14,0,.03),yn(-.25,0,0),yn(-.42,.1,0),yn(-.42,-.1,0)}bt.needsUpdate=!0}let Ot=this.near("kids",30,260);Q.forEach((_t,Ht)=>{if(_t.root.visible=!1,!Ot)return;let Bt=(Ot.s%2<1?1:-1)*(6+Ht*.9);E.pos(Ot.s+12+Ht*1.3,_),Pt(_t,Ot.s+12+Ht*1.3,Bt,S(Ot.s+12+Ht*1.3,Bt)-_.y,Bt>0?-Le*.72:Le*.72),_t.pose(Mt,{wave:Ot.s-Nt<170||Ot.done}),Ot.done&&(_t.root.position.y+=Math.abs(Math.sin(P*7+Ht))*.16)}),qe(Mt,w);let Jt=this.near("show",90,260);if(Ct.count=0,Jt?.v==="torch"){Ct.count=8;for(let _t=0;_t<8;_t++){let Ht=(_t%2?1:-1)*4.4,Bt=Jt.s+10+(_t>>1)*9;E.pos(Bt,_);let Kt=S(Bt,Ht)-_.y;_t<6&&(Pt(j[_t],Bt,Ht,Kt,Ht>0?-Le*.65:Le*.65),j[_t].pose(Mt,{wave:1}));let he=_.x+Math.cos(_.h)*(Ht*.94),ae=_.z+Math.sin(_.h)*(Ht*.94),Xt=_.y+Kt+.9;h.makeTranslation(he,Xt,ae),Ct.setMatrixAt(_t,h),St(he,Xt+1.35,ae,1,.55,.16,3+Math.sin(P*13+_t*3)*.5),Math.random()<Mt*14&&s.puff(he,Xt+1.25,ae,{c:"#ffb04a",sp:.5,vy:1.6,t:.5,s:.22,gr:-.5,a:.9})}Ct.instanceMatrix.needsUpdate=!0}if(O.k.value+=((Jt?.v==="firefly"?1:0)-O.k.value)*Math.min(1,Mt),Z.visible=O.k.value>.01,r.mills.length!==ke){ke=r.mills.length,Ae=[];for(let _t=r.mills.length;_t--&&Ae.length<8;){let Ht=r.mills[_t];Ae.some(Bt=>Math.abs(Bt[0]-Ht[0])<1)||Ae.push(Ht)}D.count=Se.count=Ae.length,Ae.forEach((_t,Ht)=>Te(Ht,_t,1)),Se.instanceMatrix.needsUpdate=!0}Ae.length&&(Ae.forEach((_t,Ht)=>Te(Ht,_t,0)),D.instanceMatrix.needsUpdate=!0);let qt=r.beam;M.visible=!!qt&&R>.4,qt&&(M.position.set(qt[0],qt[1],qt[2]),M.rotation.y=P*.55,R>.1&&St(qt[0],qt[1],qt[2],1,.85,.5,5+7*Math.max(0,Math.sin(P*.55))**8)),fn()},end(Mt){O.c.value.copy(Mt.position),st.setDrawRange(0,yt),K.needsUpdate=ft.needsUpdate=!0},showAll(){for(let Mt of[jt,Qt,D,Se,Ct,tt,dt])Mt.count=1;Lt.count=3},other:V},Ye=new Ze,Qe=Qr(1,1,1),un=new Yt;function fn(){let Mt=t.door;if(tt.count=dt.count=0,Mt<.01||!w)return;let At=w.stops[Math.min(pe,w.stops.length-1)].side;un.set(si[t.paint||0][0]);let Nt=0,R=0;for(let B of t.cars())if(!B.eng&&B.half>5)for(let $ of td){h.makeRotationY(At>0?0:Le),h.setPosition(At*1.462,1.2,$),d.makeScale(1,1,Math.max(.01,Mt)),h.multiply(d).premultiply(B.g.matrixWorld),tt.setMatrixAt(Nt++,h);for(let J of[-1,1])h.makeRotationY(At>0?0:Le),h.setPosition(At*(1.47+.04*Xe(0,.15,Mt)),1.2,$+J*(.25+.5*Xe(.1,1,Mt))),h.premultiply(B.g.matrixWorld),dt.setMatrixAt(R,h),dt.setColorAt(R++,un)}tt.count=Nt,dt.count=R,tt.instanceMatrix.needsUpdate=dt.instanceMatrix.needsUpdate=dt.instanceColor.needsUpdate=!0}return dt.setColorAt(0,y),Oe}var Dn=$r.length,Th=["engine","brake","sand","lamp","seat","horn"],Eh=[200,450,800],ba=[0,1800,3e3],wa=[0,150,150,150],ya=()=>new W,fv=["horn0","horn1","horn2","horn3"],id=["clack0","clack1","clack2"],sd=["good0","good1","good2","good3","good4"],dv=s=>({rain:"rain",night:"night",snow:"wind",snownight:"wind",gold:"birds",overcast:"wind"})[s]||"birds",Ma=class{constructor({W:t,models:e,camera:n,renderer:i,ui:r,audio:o,store:a,low:l}){Object.assign(this,{W:t,camera:n,renderer:i,ui:r,audio:o,store:a,low:l}),this.T=jf(t.scene),this.H=nd(t,this.T,e,l),this.state="boot",this.view="cab",this.look={x:0,y:0,on:!1,t:0},this.S=null,this.acc=0,this.t=0,this.ex=1,this.dim=1,this.base=.9,this.sh=0,this.cut=null,this.slots={},this.o1={},this.o2={},this.e=ya(),this.g=ya(),this.p=ya(),this.q=ya(),this.side=1,this.sideT=0,this.big={},this.fw=0}get D(){return this.store.data}route(t){if(t!=="daily")return $r[t];let e=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);if(this.dr?.day!==e){let n=$f(e,Fe),i=new Zr(n,{},0),r=Sh(i,1,Fe(5)),o=[],a=0;for(;i.state!=="end"&&i.state!=="fail"&&a++<54e3;){r(lr),i.step();for(let l of i.ev)l.t==="door"&&o.push(Math.round(i.legT*1.12+6));i.ev.length=0}n.tt=o,this.dr=n}return this.dr}setup(t,e={}){let n=this.route(t),i=this.D,r=this.W,o=n.steam?2:i.train;this.k=t,this.rt=n;let a=this.S=new Zr(n,i.up,o);this.wag=n.wagon?1:0;let l=n.sky==="rain",c=n.sky==="snow"||n.sky==="snownight";return r.setMood(n.sky,n.season,{snow:n.snow||0,...l?{wet:1,fall:4,amt:.8}:c?{fall:3,amt:.9}:{}}),this.wet=l?1:0,this.snowy=c?1:0,this.fogB=r.U.uFogD.value,r.land.start(a.rail,n),this.T.paint=o===2?0:i.color,this.T.build(o,this.T.paint,this.wag),this.T.fit(i.up),this.T.door=this.T.slide=0,this.T.freeze(),this.H.start(a),this.acc=0,this.clk=Math.floor(a.s/12.5),this.talkI=0,this.cut=null,this.dimT=1,this.fresh=!0,this.lastV=0,this.big={},this.sideT=0,this.meetP=0,this.sea=void 0,this.wag2=0,a}jump(t,e){let n=this.S;n.s=t,n.v=e,n.state="run";for(let i of n.items)i.s<t-5&&!(i.e>t)&&(i.done=2);for(;n.leg<n.stops.length-1&&n.stop.s<t;)n.leg++;this.H.leg(),this.clk=Math.floor(t/12.5),this.fresh=!0}title(){this.quiet(),this.state="title";let t=this.D.day;this.reel(t>=12?"fire":t>=9?"sea":t>=7?"snow":"gorge"),this.ui.title(),this.loop("mus","tune",.42)}reel(t){let e={gorge:[3,716,[["fix",812,34,9,8],["fix",905,-15,4.5,6],["nose",0,0,0,6]]],snow:[8,60,[["fix",214,30,7,8],["nose",0,0,0,6],["fix",372,15,5,7]]],sea:[9,1700,[["exit",1806,0,0,8],["fix",2010,24,6,7],["nose",0,0,0,5]]],fire:[10,1290,[["fix",1440,28,5,9],["nose",0,0,0,6]]]}[t];this.reelN=t,this.setup(e[0]),this.jump(e[1],13),this.bot=Sh(this.S,1,Fe(4)),this.shots=e[2],this.shotI=0,this.shotT=0}start(t,e){let n=this.D,i=()=>{this.quiet(),this.setup(t),this.bot=null;let r=this.S;if(e){r.score=e.score,r.late=e.late,r.comfort=e.comfort,r.miss=e.miss,r.load=e.leg>1&&this.rt.wagon?1:r.load,e.e.forEach((o,a)=>{let l=r.stops[a+1];l&&(l.err=o/100,l.g=e.g[a]??3)}),r.place(e.leg-1);for(let o of r.items)o.s<r.s&&(o.done=2);for(;this.talks[this.talkI]&&this.talks[this.talkI][0]<r.s;)this.talkI++}this.H.leg(),this.clk=Math.floor(r.s/12.5),this.store.start(),r.score&&this.store.point(r.score),this.kept=r.score,this.view="cab",this.look.x=this.look.y=0,this.cs=t===0&&!e?0:-1,this.coachT=0,this.state="play",this.ui.play(),this.ambient(),this.save(),this.keepT=0,(t!==0||e)&&this.ui.toast(nt.ready)};this.ui.fade(i)}get talks(){return this.k!=="daily"&&nt.routes[this.k].talk||[]}begin(){let t=this.D;if(this.store.touch(),t.part)return this.start(t.part.k==="daily"?"daily":+t.part.k,t.part);this.next()}next(){let t=this.D;if(t.day===0)return this.start(0);this.brief(t.day>=Dn?"daily":t.day)}brief(t){this.state="brief",this.ui.brief(t,this.route(t))}save(){let t=this.S;this.D.part={k:String(this.k),day:this.rt.day||0,leg:t.leg,score:Math.round(t.score),late:Math.round(t.late),comfort:Math.round(t.comfort),miss:t.miss,e:t.stops.slice(1,t.leg).map(e=>Math.round((e.err||0)*100)),g:t.stops.slice(1,t.leg).map(e=>e.g??3)},this.store.write()}pause(){this.state==="play"&&(this.state="pause",this.look.on=!1,this.hush(),this.ui.pause())}resume(){this.state==="pause"&&(this.state="play",this.ui.play(),this.ambient())}retry(){let t=this.S;this.ui.fade(()=>{this.state="play",t.place(t.leg-1),t.horn=0,t.eb=0,t.over=0;for(let e of t.items)e.s>t.s&&(e.done=0,e.hit=0,e.n=0,e.seen=0,e.asp=void 0,e.go=0,e.over2=0);t.lamp=0,this.H.reset(),this.T.door=0,this.T.freeze(),this.cut=null,this.fresh=!0,this.clk=Math.floor(t.s/12.5),this.ui.play(),this.ambient(),this.ui.toast(nt.ready)})}leave(){this.store.submit(),this.ui.fade(()=>this.title())}finish(){let t=this.S,e=this.D,n=this.k,i=t.result(),r=n!=="daily"&&n>=e.day,o=n==="daily"?6:n,a=e.day,l=300+60*o,c=i.stars*100+t.stops.slice(1).filter(g=>g.g===0).length*60,f=l+c+Math.round(i.score/40);this.store.point(Math.max(0,i.score-this.kept)),this.kept=i.score;let h=this.store.rank();e.money+=f,e.total+=f;let d=n==="daily"?i.score>(e.daily===this.rt.day?e.dailyBest:0):i.score>e.best;n==="daily"?(e.daily!==this.rt.day&&(e.dailyBest=0),e.daily=this.rt.day,e.dailyBest=Math.max(e.dailyBest,i.score)):(e.stars[n]=Math.max(e.stars[n],i.stars),e.day=Math.max(e.day,n+1)),e.best=Math.max(e.best,i.score);let m=[];for(let g of t.stops)e.stamps[g.id]||(e.stamps[g.id]=1,m.push(g.id));e.part=null,this.store.write(),this.store.submit(),this.state="end",this.hush(),this.play("fanfare",.8),this.loop("mus","tune",.3),this.last={r:i,pay:f,base:l,sb:c,nb:d,ns:m,first:r,rank:this.store.rank()!==h?this.store.rank():"",fin:r&&a===Dn-1},this.ui.done(this.last,n)}play(t,e=1){this.audio.play(t,e)}loop(t,e,n=1,i){let r=this.slots[t];if(r!==e&&(r&&this.audio.stop(r),e&&this.audio.loop(e,n),this.slots[t]=e,this.rates??(this.rates={}),this.rates[t]=1),e&&i){let o=Math.round(i*25)/25;o!==this.rates[t]&&(this.rates[t]=o,this.audio.rate(e,o))}}hush(){for(let t in this.slots)t!=="mus"&&this.loop(t,null)}quiet(){for(let t in this.slots)this.loop(t,null)}ambient(){this.loop("mus",null),this.loop("amb",dv(this.rt.sky),.3)}lever(t){let e=this.S;if(this.state!=="play"||!e||e.state==="board"||e.state==="door")return;let n=e.lever;e.setLever(t)&&(this.play("notch",.5),e.lever<0&&n>=0&&this.play("airon",.45),e.lever>=0&&n<0&&this.play("airoff",.4),e.lever>n&&e.lever>0?this.ui.kick(1):this.ui.kick(-1))}whistle(){this.state==="play"&&this.S.whistle()}act(){if(this.state!=="play")return;let t=this.S.act();t?this.used(t):this.play("tap",.3)}buy(t,e){let n=this.D,i=this.store,r=0;if(t==="buy"){let o=n.up[e];if(r=Eh[o],r==null||n.money<r)return this.play("bad",.4);n.up[e]++}else{let o=t==="train"?n.own:n.pown,a=t==="train"?ba:wa;if(e=+e,!o[e]){if(r=a[e],n.money<r||t==="train"&&e===2&&n.day<9)return this.play("bad",.4);o[e]=1}n[t]=e}n.money-=r,i.write(),this.S&&this.S.ti!==2&&this.state!=="pause"&&this.T.build(n.train,this.T.paint=n.color,this.wag),this.T.fit(n.up),this.play(r?"clear":"switch",.7),this.ui.shop()}swap(){this.state==="play"&&(this.view=this.view==="cab"?"side":"cab",this.play("tap",.5),this.look.x=this.look.y=0,this.fresh=!0,this.sideT=0)}drag(t,e){let n=this.look;n.t=1.3,n.x=Wt(n.x+t*.0042,-1.75,1.75),n.y=Wt(n.y+e*.003,-.55,.5),this.looked=1}update(t){this.t+=t;let e=this.S,n=this.state;if(!e)return;let i=n==="play"||n==="title"||n==="show";if(i){this.acc+=t;let r=0;for(;this.acc>=lr&&r++<6;)if(this.acc-=lr,this.bot?.(lr),e.step(),this.events(),this.state!==n){this.acc=0;break}r>=6&&(this.acc=0)}n==="play"&&(this.guide(t),this.talk(t),this.sound(t)),(n==="title"||n==="show")&&(e.dTo<60||e.state!=="run")&&this.reel(this.reelN),this.draw(t,i),n==="play"&&this.ui.hud(e,this,t)}events(){let t=this.S,e=t.ev;if(!e.length)return;let n=this.state==="play";for(let i=0;i<e.length;i++){let r=e[i];this.fx(r),n&&this.on(r)}e.length=0}fx(t){let e=this.S,n=this.W;if(t.t==="out"&&(this.ex=Math.max(this.ex,2.6)),t.t==="plow"){let i=e.rail.pos(t.it.s,this.o1),r=t.ok?90:26;for(let o=0;o<r;o++){let a=Math.random()*6.3,l=Math.random();n.puff(i.x+Math.cos(a)*l*1.6,i.y+.6+Math.random(),i.z+Math.sin(a)*l*1.6,{c:"#ffffff",sp:5,vx:Math.sin(i.h)*e.v*.8,vz:-Math.cos(i.h)*e.v*.8,vy:3+Math.random()*5,g:7,t:1.3,s:.7,gr:1.4,a:.8})}this.sh=t.ok?1.3:.8}if(t.t==="dig"||t.t==="crash"){let i=e.rail.pos(t.it.s,this.o1);for(let r=0;r<22;r++)n.puff(i.x,i.y+.7,i.z,{c:["#8d8378","#6f665c","#b0a596"][r%3],sp:4,vy:3+Math.random()*2,g:11,t:.8,s:r%2?-.16:.35,a:.9});this.sh=t.t==="crash"?1.5:.25}if(t.t==="horn"&&e.ti===2){let i=e.rail.pos(e.s-4.4,this.o1);for(let r=0;r<16;r++)n.puff(i.x,i.y+4.1,i.z,{c:"#ffffff",sp:.5,vy:5,up:1,t:1,s:.5,gr:2,a:.6})}}on(t){let e=this.S,n=this.ui;switch(t.t){case"score":t.n>0&&(this.store.point(t.n),this.kept+=t.n),["stop","time"].includes(t.why)||(n.pop(t.n,nt.why[t.why]),this.play(sd[Math.min(4,this.chain=(this.chain||0)+1)-0]||sd[4],.55));break;case"hurt":this.chain=0,n.toast(nt.hurt[t.why],1),this.play(t.why==="jolt"?"jolt":"bad",.6),this.sh=Math.max(this.sh,t.why==="jolt"?1:.5);break;case"horn":this.play(e.ti===2?"steamh":fv[e.up.horn||0],.8),n.kick(2);break;case"whis":t.it.t==="kids"&&this.play("kids",.6),t.it.t==="bird"&&this.play("wings",.8);break;case"go":(this.k!==0||e.leg>1)&&this.play("go",.4);break;case"ready":this.save(),this.H.leg(),this.T.door=0,n.toast(nt.ready),this.play("chime",.6),this.view,this.cut=null,this.fresh=!0;break;case"lamp":this.play("switch",.7);break;case"sand":this.play("sand",.7);break;case"coal":this.play("coal",.8);break;case"blow":this.play("blow",.5);break;case"dig":this.play("dig",.8),this.cutTo("dig",2.2,t.it);break;case"clear":this.play("clear",.7);break;case"photo":this.play("shutter",.8),this.snap(t.it);break;case"stopped":n.kick(3);{let i=t.back?4:Math.abs(t.e)<=.1?0:Math.abs(t.e)<=.5?1:Math.abs(t.e)<=1.5?2:3;n.stamp(i,t.back?null:t.e),this.play("stamp",.8),this.play(i===0?"perfect":i<3?"nice":"okay",.75),this.sh=Math.max(this.sh,.25),this.cutTo("mark",1e9,null),i===0&&(this.big.per=1)}break;case"door":this.play("door",.7),this.cutTo("plat",5.3,null),n.unstamp(t),t.stop.cargo&&!this.wag2&&(this.wag2=1);break;case"halt":this.play("halt",.5),t.dec>.5&&(this.sh=Math.max(this.sh,.5));break;case"short":n.toast(nt.shortM(Math.max(1,Math.round(t.m))));break;case"back":n.toast(nt.back,1);break;case"eb":n.toast(nt.eb[t.why],1),this.play("eb",.8),this.sh=1.2;break;case"hot":n.toast(nt.hot,1),this.play("bad",.5);break;case"lim":this.play("tick",.4);break;case"over":n.toast(nt.overS(e.lim),1),this.play("buzz",.5);break;case"see":{let i=t.it,r=i.t==="sig"?i.v:i.t;nt.see[r]&&n.toast(nt.see[r],0,3.4),i.t!=="view"?this.play("see",.4):this.play("tick",.4),i.t==="slip"&&this.D;break}case"green":n.toast(nt.green),this.play("green",.6);break;case"miss":break;case"crash":this.play("crash",.9);break;case"plow":this.play(t.ok?"plow":"thud",.9),t.ok||(n.toast(nt.plowFail,1,3.4),this.fresh=!0);break;case"in":this.play("whoosh",.6);break;case"out":this.play("whoosh",.5);break;case"scene":break;case"fail":this.state="fail",this.hush(),this.play("fail",.7),this.store.submit(),n.fail();break;case"end":this.finish();break}}snap(t){let e=t.v,n=!this.D.views[e];this.D.views[e]=1,this.store.write(),this.cutTo("photo",2.6,t),this.ui.photo(nt.views[e],n)}cutTo(t,e,n){this.cut={k:t,t:e,it:n,a:0},this.fresh=!0}guide(t){let e=this.S,n=this.ui,i=null;this.coachT+=t;let r=e.action();if(this.cs>=0){let o=e.stop;switch(this.cs){case 0:i="up",e.lever>0&&(this.cs=1,this.coachT=0);break;case 1:i="more",(e.lever>=3&&this.coachT>3.5||e.v>9)&&(this.cs=2,this.coachT=0);break;case 2:{e.items.find(l=>l.t==="bird"&&!l.done&&!l.hit&&l.s-e.s<160&&l.s>e.s)?i="horn":e.s>420||e.v>15?(this.cs=3,this.coachT=0):e.v>8&&this.coachT<6&&(i="look");break}case 3:i="coast",(e.lever<=0&&this.coachT>2.5||e.dTo<215)&&(this.cs=4,this.coachT=0);break;case 4:e.dTo<215&&(i=e.lever>=0?"brake":"fine",e.v<.1&&e.state==="run"&&e.dTo>4&&(i="creep")),e.state==="door"&&(this.cs=5);break;case 5:i=e.state==="door"?"door":null,(e.state==="board"||e.leg>1)&&(this.cs=-1);break}}else e.state==="door"&&(this.k===0||this.coachT>4)?i="door":e.state==="run"&&e.v<.1&&e.dTo<60&&e.dTo>4&&this.k<3?i="creep":e.state==="ready"&&e.lever<=0&&this.coachT>5&&(i="up");e.state!=="door"&&e.state!=="ready"&&this.cs<0&&(this.coachT=0),!i&&r&&!["door"].includes(r.k)&&!this.D.seen[r.k]&&(i="act"),r&&r.k!=="door"&&this.lastA&&this.lastA!==r.k&&(this.lastA=null),n.coach(i)}used(t){t&&t!=="door"&&!this.D.seen[t]&&(this.D.seen[t]=1)}talk(){let t=this.talks[this.talkI],e=this.S;t&&e.s>=t[0]&&(this.talkI++,e.s-t[0]<120&&(this.ui.say(t[1],t[2]),this.play("voice",.3)))}sound(t){let e=this.S,n=e.v,i=this.tun>.5,r=this.onB,o=e.ti===2;this.loop("eng",o?"steam":e.lever>0&&e.pull>.15?"pull":"idle",o?.25:.34,o?1:e.lever>0&&e.pull>.15?.72+n/30+e.pull*.1:1),this.loop("roll",n>.6?r?"rollb":i?"rollt":"roll":null,.42,.55+n/22),this.loop("sq",e.brk>.22&&n<5.5&&n>.35?"squeal":null,.22,.8+n*.05);let a=this.H.near("xing",25,215);this.loop("bell",a&&e.state==="run"?"xbell":null,.22),this.loop("slip",e.slip>.3?"slip":null,.4)}joints(t,e){let n=Math.floor(t/12.5);if(n===this.clk||e<.4){this.clk=n;return}this.clk=n;let i=id[e<6?0:e<12?1:2];this.state==="play"&&(this.play(i,Wt(.24+e*.018,.2,.6)),this.jt=6.2/Math.max(3,e)),this.T.bump(Wt(.05+e*.006,.05,.17))}shot(t,e,n){let i=this.S,r=i.rail,o=this.e,a=this.g,l=this.o1,c=this.cut,f=this.camera.aspect<1,h=50,d=(g,x,u,p)=>{r.pos(x,l),g.set(l.x+Math.cos(l.h)*u,l.y+p,l.z+Math.sin(l.h)*u)},m=(g,x,u)=>{d(o,g,x,u);let p=Ti(r,g,x)+1.7;o.y<p&&(o.y=p)};if(t==="mark"){let g=i.stop.side;d(o,i.stop.s+(f?5.2:4.4),g*3.6,2.5),d(a,i.stop.s-2.2,g*1.1,1.5),h=f?58:46}else if(t==="plat"){let g=i.stop.side,x=c.a;d(o,i.stop.s+2.2-x*.5,g*(f?5.4:5.8),2.95),d(a,i.stop.s-11-x*.6,g*2.2,2),h=f?62:48}else if(t==="photo"){let g=c.it,x=this.S.rail.segs.find(v=>e<v.b),u=x&&/^(sr|sl)$/.test(x.k),p=u?e-34+c.a*1.5:e+34-c.a*1.5,_=u?x.k==="sl"?1:-1:this.low1(p);m(p,_*(f?30:u?24:25),u?9:f?14:8.5),d(a,e-8,u?-_*14:0,u?1:2.5),h=f?58:44}else if(t==="wagon"){let g=this.T.len,x=i.stop.side;d(o,e-g-2+c.a*.8,x*(f?5.8:5.2),3.6),d(a,e-g+15,0,1.7),h=f?64:50}else if(t==="dig")d(o,c.it.s-7.5,(c.it.side||1)*4.6,2.6),d(a,c.it.s,0,.7),h=54;else if(t==="fix"){let g=this.shots[this.shotI];m(g[1],g[2],g[3]),d(a,Wt(e-12,g[1]-110,g[1]+60),0,2.4),h=f?60:42}else if(t==="exit")m(this.shots?.[this.shotI]?.[1]+40||e,7,3.2),d(a,e-2,0,2.5),h=50;else if(t==="nose")d(o,e+9,-3.4,2.5),d(a,e-9,.4,2.3),h=f?66:52;else{let g=this.look,x=this.side,u=g.x*.9+Math.sin(this.t*.13)*.28,p=(f?22:19)*(i.ti===2?1.1:1),_=e-11+Math.sin(u)*p,v=x*Math.cos(u)*p;m(_,v,4.4-g.y*9);{let y=r.pos(e-11,l).y+2.6,E=0;for(let w=1;w<4;w++){let A=w/4,P=Ti(r,re(_,e-11,A),v*(1-A))+.5,q=re(o.y,y,A);E=Math.max(E,(P-q)/(1-A))}this.sup=this.fresh?E:re(this.sup||0,E,Math.min(1,n*2)),o.y+=this.sup}d(a,e-11,0,3.9),h=f?60:50}return h}seaAt(t){let e=this.S.rail.segs,n=e.findIndex(r=>t<r.b),i=r=>r?.k==="sr"?1:r?.k==="sl"?-1:0;return i(e[n])||(e[n]?.k==="bs"?i(e[n+1])||i(e[n-1])||1:0)}sideOf(t){let e=this.seaAt(t);return e?-e:this.low1(t)}low1(t){let e=this.S.rail;for(let n of e.stops)if(t>n.s-40&&t<n.s+70)return-n.side;return Ti(e,t,18)+Ti(e,t,30)<=Ti(e,t,-18)+Ti(e,t,-30)?1:-1}draw(t,e){let n=this.S,i=n.rail,r=this.W,o=this.T,a=this.H,l=this.camera,c=r.U,f=this.state,h=n.s+(e&&n.state==="run"?n.v*this.acc:0),d=n.state==="board"||n.state==="end"?0:n.v;this.joints(h,d),this.jt>0&&(this.jt-=t,this.jt<=0&&f==="play"&&this.play(id[d<6?0:d<12?1:2],.16));let m=n.state==="board"&&n.w<4.2?1:0;if(o.door+=Wt(m-o.door,-t*1.5,t*1.5),n.state==="board"&&n.w>4.2&&!this.shut&&(this.shut=1,f==="play"&&this.play("close",.6)),n.state!=="board"&&(this.shut=0),n.state==="board"&&n.stop.cargo&&this.wag<2&&n.w>2&&n.leg<n.stops.length-1&&(this.wag=2,o.build(n.ti,o.paint,2),o.slide=9,this.cutTo("wagon",3.4,null)),o.slide>0&&(o.slide-=t*Math.max(.7,Math.min(6,o.slide*2.2)),o.slide<=0)){o.slide=0,f==="play"&&this.play("couple",.8),o.bump(.5),this.sh=.8;let yt=i.pos(h-o.len+10.8,this.o1);for(let St=0;St<10;St++)r.puff(yt.x,yt.y+1,yt.z,{c:St%2?"#ffc25a":"#cfd4d4",sp:2,vy:1.5,g:7,t:.5,s:St%2?.08:.35,a:.8})}let g=this.cut;g&&(g.a+=t,g.t-=t,(g.t<=0||g.k==="dig"&&d>.5)&&(this.cut=null,this.fresh=!0));let x=f==="title"||f==="show"?null:this.cut?.k||(f==="end"||f==="fail"?"side":this.view);this.tun=i.get(i.ch.tun,h-1)>.5?1:0;let u=i.get(i.ch.tun,h+14)>.5||i.get(i.ch.tun,h-30)>.5;if(!x){this.shotT+=t;let yt=this.shots[this.shotI];if(this.shotT>yt[4]&&(this.shotT=0,this.shotI=(this.shotI+1)%this.shots.length,this.fresh=!0,this.shotI===0)){this.reel(this.reelN);return}x=this.shots[this.shotI][0],x==="nose"&&u&&(x="cab")}if(x==="side"){if(this.sideT-=t,u)x="cab";else if(this.sideT<=0){this.sideT=7;let yt=this.sideOf(h+20);yt!==this.side&&!this.look.on&&(this.side=yt,this.fresh=!0)}}this.kind!==x&&(this.kind=x,this.fresh=!0);let p=x==="cab";o.update(n,i,h,t,{cab:p,wet:this.wet,snow:this.snowy,night:r.night}),p&&o.inside.updateMatrixWorld(!0);let _=this.look;if(!_.on&&(_.t-=t,_.t<=0)){let yt=Math.min(1,t*3);_.x-=_.x*yt,_.y-=_.y*yt}let v=0;if(p&&n.lever>-2){let yt=a.near("view",60,6);yt&&yt.done!==1&&n.s<yt.s+75?v=(this.vs??(this.vs=this.low1(yt.s+40)))*.5:this.vs=null}this.au=re(this.au||0,v,Math.min(1,t*1.6)),this.sh=Math.max(0,this.sh-t*2.2);let y=l.aspect<1,E=this.sh*this.sh*.05,w=this.t,A;if(p){let yt=o.inside;o.eye(l.position).applyMatrix4(yt.matrixWorld),l.position.y+=Math.sin(w*47)*E,l.quaternion.copy(yt.quaternion),l.rotateY(-_.x-this.au),l.rotateX((y?-.1:-.12)-_.y+Wt(-n.a,-1,1)*-.012+Math.sin(w*53)*E*.4),A=(y?71:60)+Xe(6,22,d)*4}else A=this.shot(x,h,t),l.position.copy(this.e),this.p.copy(this.g),l.position.y+=Math.sin(w*41)*E*2,l.lookAt(this.p);Math.abs(l.fov-A)>.02&&(l.fov=A,l.updateProjectionMatrix()),l.updateMatrixWorld(!0);let P=i.get(i.ch.tun,h+(p?6:0))>.5?1:0,q=p?this.tun:0,S=p&&q?1.75:1;this.ex+=(S-this.ex)*Math.min(1,t*(S>this.ex?1.1:1.7)),this.renderer.toneMappingExposure=this.base*this.ex,this.dim+=((this.tun?.22:1)-this.dim)*Math.min(1,t*5),c.uDim.value=this.dim;let C=n.lamp||r.night>.3||this.rt.sky==="mist"||f==="title",G=C?1+.3*(n.up.lamp||0):0,k=r.land.tu;i.pos(h+.3,this.o2);let H=this.o2;r.head.position.set(H.x,H.y+2.2,H.z),r.head.target.position.set(H.x+Math.sin(H.h)*40,H.y-.5,H.z-Math.cos(H.h)*40),r.head.target.updateMatrixWorld(),r.head.intensity=r.night>.2?G*95*r.night:0,k.uHeadP.value.copy(r.head.position),k.uHeadD.value.set(Math.sin(H.h),-.03,-Math.cos(H.h)),this.hd=re(this.hd||0,G,Math.min(1,t*9)),k.uHead.value=this.hd;let st=l.getWorldDirection(this.q);r.land.clear=p?0:1,r.land.step(h,l.position.x,l.position.z,this.fresh,st.x,st.z),this.fresh&&(this.fresh=!1),r.lamps();let K=1,ft=a.near("fog",460,0);ft&&n.s<ft.s+ft.v&&(K=2.3),c.uFogD.value+=(this.fogB*K-c.uFogD.value)*Math.min(1,t*.5);let it=a.near("show",320,0);if(it?.v==="snow"&&!this.big.snow&&(this.big.snow=1,r.setRain(3,.9,"#ffffff"),this.snowy=1),this.big.snow&&(c.uSnow.value=Math.min(.8,c.uSnow.value+t*.02)),(it?.v==="fire"&&n.s<it.s+420||this.reelN==="fire"&&f!=="play"&&this.rt.i===10)&&this.fire(t,h),this.smoke(t,h,d,p),a.step(t,this.px||1),!p&&C&&o.cars()[0]){let yt=o.cars()[0],St=n.ti===2?3.1:1.55;if(n.ti===2)this.p.set(0,St,-5.6).applyMatrix4(yt.g.matrixWorld),a.glow(this.p.x,this.p.y,this.p.z,1,.85,.55,2.2*G);else for(let jt of[-.75,.75])this.p.set(jt,St,-9.4).applyMatrix4(yt.g.matrixWorld),a.glow(this.p.x,this.p.y,this.p.z,1,.85,.55,(1+r.night)*G)}a.end(l);let Rt=a.otherS;Rt!==null&&Math.abs(Rt-h)<9&&!this.meetP&&(this.meetP=1,f==="play"&&this.play("pass",.8)),this.meetP&&Rt!==null&&h-Rt<40&&(this.sh=Math.max(this.sh,.33)),Rt===null&&(this.meetP=0),this.onB=i.get(i.ch.gap??i.ch.tun,h-5)>.5?1:0,r.frame(t,l,H.x,H.y,H.z)}smoke(t,e,n,i){let r=this.S,o=r.rail,a=this.W,l=this.o1;if(this.sm=(this.sm||0)-t,r.ti===2){this.ch=(this.ch||0)+n*t;let c=this.ch>2.26;if(c&&(this.ch%=2.26,this.state==="play"&&r.lever>0&&this.t-(this.lc||0)>.13&&(this.lc=this.t,this.play("chuff",Wt(.2+r.pull*.4,.2,.6)))),c&&r.lever>0||this.sm<0){this.sm=r.lever>0?.1:.28,o.pos(e-3.1,l);let f=r.lever>0?1:.4;a.puff(l.x,l.y+4.75,l.z,{c:r.fire>.9?"#a3a3a9":this.snowy?"#c3c6cb":"#e6e6e8",sp:.4,vx:Math.sin(l.h)*n*.5,vz:-Math.cos(l.h)*n*.5,vy:1.8+f*1.3,up:.5,dr:.6,t:2.4,s:.95*f+.3,gr:3,a:.45*f+.15})}}else!i&&r.pull>.3&&this.sm<0&&(this.sm=.14,o.pos(e-13,l),a.puff(l.x,l.y+3.95,l.z,{c:"#6a6c70",sp:.2,vx:Math.sin(l.h)*n*.7,vz:-Math.cos(l.h)*n*.7,vy:1.6,dr:.8,t:1.1,s:.3,gr:2.4,a:.22}));if((this.snowy||this.rt.snow>.6)&&n>7&&!this.tun&&(this.sn=(this.sn||0)-t,this.sn<0)){this.sn=i?.05:.025;let c=Math.random()<.5?-1:1;o.pos(e-(i?-1:Math.random()*30),l),a.puff(l.x+Math.cos(l.h)*c*1.6,l.y+.3,l.z+Math.sin(l.h)*c*1.6,{c:"#f6fbff",sp:.8,vx:Math.sin(l.h)*n*.5+Math.cos(l.h)*c*2.4,vz:-Math.cos(l.h)*n*.5+Math.sin(l.h)*c*2.4,vy:1.6,g:2,t:.9,s:.45,gr:2,a:.4})}if(r.brk>.7&&n>3&&!i){o.pos(e-4-Math.random()*22,l);let c=Math.random()<.5?-.8:.8;a.puff(l.x+Math.cos(l.h)*c,l.y+.25,l.z+Math.sin(l.h)*c,{c:"#ffc25a",sp:1.6,vx:Math.sin(l.h)*n*.6,vz:-Math.cos(l.h)*n*.6,vy:1,g:9,t:.35,s:.07,gr:0,a:1})}if(r.slip>.3&&Math.random()<.5){o.pos(e-4,l);for(let c of[-.8,.8])a.puff(l.x+Math.cos(l.h)*c,l.y+.25,l.z+Math.sin(l.h)*c,{c:r.sandT>0?"#d8c08a":"#ffc25a",sp:1.6,vy:1.4,g:8,t:.4,s:.08,gr:0,a:1})}r.sandT>0&&n>.1&&Math.random()<.5&&(o.pos(e-2.5,l),a.puff(l.x,l.y+.3,l.z,{c:"#d8c08a",sp:1,vy:.5,g:3,t:.6,s:.3,gr:1.6,a:.4}))}fire(t,e){if(this.fw-=t,this.fw>0)return;this.fw=.45+Math.random()*.45;let n=this.S.rail,i=this.o1,r=this.seaAt(e+60)||this.low1(e+60),o=this.kind==="cab",a=o?e+100+Math.random()*130:e-50+Math.random()*80;n.pos(a,i);let l=r*(o?25+Math.random()*60:80+Math.random()*40),c=i.x+Math.cos(i.h)*l,f=i.y+24+Math.random()*16,h=i.z+Math.sin(i.h)*l,d=["#ff7a5a","#ffd166","#7ad8ff","#ff9ad0","#a8ff9a","#ffffff"][Math.random()*6|0];for(let m=0;m<70;m++){let g=Math.random()*2-1,x=Math.random()*6.283,u=Math.sqrt(1-g*g),p=30+m%3*3;this.W.puff(c,f,h,{c:m%5?d:"#ffffff",sp:.4,vx:Math.cos(x)*u*p,vy:g*p,vz:Math.sin(x)*u*p,g:3,dr:1.5,t:2.1,s:1.9,gr:-.5,a:1})}this.state==="play"&&this.play("firework",.5)}};var Dt=(s,t="div",e)=>{let n=document.createElement(t);return s&&(n.className=s),e!=null&&(n.textContent=e),n},Ce=(s,t,e="b")=>{let n=Dt(e,"button",t);return n.type="button",n.dataset.id=s,n},zn=(s,t="0 0 24 24")=>`<svg viewBox="${t}" aria-hidden="true">${s}</svg>`,pv=(s,t)=>{s.textContent!==t&&(s.textContent=t)},to={pause:zn('<path d="M8 5v14M16 5v14"/>'),view:zn('<rect x="3" y="8" width="18" height="9" rx="2.500"/><path d="M3 13h18M9 8v5M15 8v5"/><circle class="f" cx="7.500" cy="19" r="1.700"/><circle class="f" cx="16.500" cy="19" r="1.700"/>'),star:zn('<path class="f" d="M12 2.500l2.900 6.300 6.900.8-5.100 4.700 1.400 6.800L12 17.700 5.900 21.100l1.400-6.800L2.200 9.600l6.900-.8z"/>'),horn:zn('<path class="f" d="M3 15.500h8c6 0 10-2 15-8v25c-5-6-9-8-15-8H3z"/><path d="M31 14c3 3 3 9 0 12M35.500 10c5 5 5 15 0 20"/>',"0 0 42 40"),door:zn('<rect x="4" y="3" width="16" height="18" rx="1.500"/><path d="M12 3v18M9 10l-2 2 2 2M15 10l2 2-2 2"/>'),rock:zn('<path d="M4 20l9-9M11 9l4 4M14 3c4 0 7 3 7 7l-4 1-4-4z"/><path d="M4 20h7"/>'),photo:zn('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7l1.500-3h5L16 7"/><circle cx="12" cy="13.500" r="3.800"/>'),sand:zn('<path d="M6 3h12l-4.500 7h-3zM12 10v4"/><path class="f" d="M3 21c3-6 6-7 9-7s6 1 9 7z"/>'),lamp:zn('<path d="M4 8h6l3-2v12l-3-2H4zM16 9l5-2M16 12h5M16 15l5 2"/>'),coal:zn('<path d="M12 3c4 5 6 7 6 11a6 6 0 0 1-12 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3 0-6 2-10z"/>')},mv=['<path d="M20 34V16M20 18c-6-4-11 0-12 8M20 16c-3-6-9-7-13-3M20 18c6-4 11 0 12 8M20 16c3-6 9-7 13-3M8 26v4M32 26v4M14 22v7M26 22v7"/>','<path d="M20 35V26M20 6l8 10h-5l7 9H10l7-9h-5z"/>','<path d="M5 14c5-4 10 4 15 0s10 4 15 0M5 22c5-4 10 4 15 0s10 4 15 0M5 30c5-4 10 4 15 0s10 4 15 0"/>','<path d="M8 27c4-10 12-14 20-12l5 1-4 3c-1 8-8 11-14 9L6 33zM28 15c-2-3-5-3-7-2"/><circle class="f" cx="27" cy="17.500" r="1.300"/>','<path d="M4 15h32M7 15v15M16 15v19M25 15v19M34 15v15M7 26c4-7 6-9 9-11M25 15c4 2 6 5 9 11M4 11h32"/>','<path d="M5 20L20 8l15 12M9 19v13h22V19M17 32v-8h6v8M12 14l3 3M28 14l-3 3"/>','<path d="M4 32L15 13l6 9 4-6 11 16z"/><circle cx="29" cy="9" r="2.500"/><path d="M13 17l2 2 2-2"/>','<path d="M20 5v30M7 12.500l26 15M33 12.500l-26 15M20 10l-4-3M20 10l4-3M20 30l-4 3M20 30l4 3"/>','<path d="M12 35c0-10-1-17-4-24M20 35c0-13 0-20 2-29M28 35c0-9 2-15 5-20M8 11c-3-1-3-4-2-6 3 1 4 4 2 6zM22 6c-2-1-2-2-1-4M33 15c0-3 1-5 3-6"/>','<path d="M20 18v18M20 16l-3-12c5 1 6 6 3 12zM20 16l12-3c-2 5-7 6-12 3zM20 16l3 12c-5-1-6-6-3-12zM20 16L8 19c2-5 7-6 12-3z"/>','<path d="M20 33C8 30 4 20 8 10c5-3 19-3 24 0 4 10 0 20-12 23zM20 33V8M20 33L12 9M20 33l8-24M20 33L7 15M20 33l13-18"/>','<path d="M4 26h32M8 31h24M10 26a10 10 0 0 1 20 0M20 11V6M8 16l-3-3M32 16l3-3M13 12l-2-4M27 12l2-4"/>'],gv=["#4f8a4a","#2f6e55","#2b6f94","#3d4d6e","#8a4a34","#b0652a","#5a5f8a","#3f86a8","#a8842c","#4a8a86","#b0607a","#c5402e"],rd=(s,t)=>{let e=Dt("st"+(t?"":" no"));e.style.setProperty("--c",gv[s]);let n=Dt("ring","i");return n.innerHTML=t?zn(mv[s],"0 0 40 40"):"",e.append(n,Dt("","span",t?nt.stations[s]:"?")),e},od=s=>{let t=Dt("stars");for(let e=0;e<3;e++){let n=Dt(e<s?"on":"","i");n.innerHTML=to.star,t.append(n)}return t},xv=11,ad=130,Sa=class{constructor(t){this.root=t,this.touch=matchMedia("(pointer:coarse)").matches;let e=(x,u=t,p="div",_)=>{let v=Dt(x,p,_);return u.append(v),v},n=this.hd=e("hud");n.hidden=!0;let i=e("top",n),r=this.tk=e("ticket",i),o=e("to",r);this.tl=e("",o,"small"),this.tn=e("",o,"b");let a=e("tm",r);this.td=e("",a,"b"),this.tt=e("",a,"small"),this.dots=e("dots",r,"i");let l=this.ru=e("ruler",i);l.hidden=!0,this.rc=e("",l,"canvas"),this.rc.width=640,this.rc.height=116,this.rd=e("rd",l,"b"),this.co=e("coach",i),this.co.hidden=!0,this.to=e("toast",i),this.to.hidden=!0,this.to.setAttribute("role","status"),this.sa=e("say",i),this.sa.hidden=!0;let c=e("tools",n);for(let[x,u]of[["pause",nt.pause],["view",nt.view]]){let p=Ce(x,"","ic");p.innerHTML=to[x],p.setAttribute("aria-label",u),c.append(p)}this.tr=e("track",n,"canvas"),this.pops=e("pops",n);let f=e("left",n);this.ab=Ce("act","","ab"),this.ai=e("",this.ab,"i"),this.at=e("",this.ab,"span"),this.as=e("",this.ab,"small"),this.ab.hidden=!0,this.hb=Ce("horn","","hb"),this.hb.innerHTML=to.horn+`<span>${nt.horn}</span>`,f.append(this.ab,this.hb);let h=this.dial=e("dial",n),d='<circle class="f0" cx="60" cy="60" r="57"/><circle class="f1" cx="60" cy="60" r="50"/><path class="lz" d=""/>';for(let x=0;x<=9;x++){let u=(-225+x*30)*Math.PI/180,p=Math.cos(u),_=Math.sin(u);d+=`<path class="tk" d="M${60+p*47} ${60+_*47}L${60+p*(x%3?43:39)} ${60+_*(x%3?43:39)}"/>`,x%3===0&&(d+=`<text x="${60+p*31}" y="${64.5+_*31}">${x*10}</text>`)}h.innerHTML=zn(d+'<g class="nd"><path class="f" d="M57.500 66L59 17h2l1.500 49z"/></g><circle class="hub" cx="60" cy="60" r="6"/>',"0 0 120 120"),this.nd=h.querySelector(".nd"),this.lz=h.querySelector(".lz"),this.sp=e("sp",h,"b","0"),this.li=e("li",h),this.li.hidden=!0,this.gs=e("gs",n),this.g1=this.bar(nt.fire),this.g2=this.bar(nt.press),this.g3=this.bar(nt.heat);let m=this.lv=e("lever",n);m.tabIndex=0,m.setAttribute("role","slider"),m.setAttribute("aria-label",nt.leverName),m.setAttribute("aria-valuemin",Qi),m.setAttribute("aria-valuemax",Ci);let g=e("slot",m);for(let x=Ci;x>=Qi;x--){let u=e("n"+(x>0?" np":x<0?" nb":" no"),g,"i");u.dataset.n=x,x===Ci&&u.append(Dt("","span",nt.levers.up)),x===0&&u.append(Dt("","span",nt.levers.mid)),x===Qi&&u.append(Dt("","span",nt.levers.eb)),x===-3&&u.append(Dt("","span",nt.levers.down))}this.ns=[...g.children],this.kn=e("knob",m),this.kn.append(Dt("","b")),this.sm=e("mark",n),this.sm.hidden=!0,this.ph=e("photo",t),this.ph.hidden=!0,this.vg=e("vig",n),this.kh=e("keyh",n,"p",nt.keys),this.page=e("page",t),this.page.hidden=!0,this.fd=e("fade",t),this.tx=this.tr.getContext("2d"),this.rx=this.rc.getContext("2d"),this.n=0,this.k={},this.tm={},t.addEventListener("click",x=>{let u=x.target.closest("[data-id]");u&&!u.disabled&&u.dataset.id!=="horn"&&this.act(u.dataset.id)})}bar(t){let e=Dt("g");return e.append(Dt("","span",t),Dt("","i")),e.hidden=!0,this.gs.append(e),e}bind(t){this.g=t,this.hb.addEventListener("pointerdown",c=>{c.preventDefault(),t.whistle()}),this.hb.addEventListener("click",c=>{c.detail===0&&t.whistle()});let e=null,n=0,i=0,r=!1,o=this.lv,a=()=>o.clientHeight/xv;o.addEventListener("pointerdown",c=>{if(e===null){e=c.pointerId,n=c.clientY,i=t.S.lever,r=!1;try{o.setPointerCapture(e)}catch{}this.setTouch(c.pointerType!=="mouse"),o.classList.add("on"),c.preventDefault()}}),o.addEventListener("pointermove",c=>{if(c.pointerId!==e)return;let f=n-c.clientY;Math.abs(f)>6&&(r=!0),r&&t.lever(Wt(i+Math.round(f/(a()*.92)),Qi,Ci))});let l=c=>{if(c.pointerId===e&&(e=null,o.classList.remove("on"),!r&&c.type==="pointerup")){let f=o.getBoundingClientRect(),h=Wt(Ci-Math.floor((c.clientY-f.top)/a()),Qi,Ci);t.lever(h)}};for(let c of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(c,l);this.release=()=>{e=null,o.classList.remove("on")}}setTouch(t){(this.touch!==t||!this.tset)&&(this.tset=1,this.touch=t,this.root.classList.toggle("mouse",!t),this.k.co="")}act(t){let e=this.g,[n,i]=t.split(":"),r=e.D;if(n==="act")return e.act();if(n==="view")return e.swap();["buy","train","color","photo"].includes(n)||e.play("tap",.5),n==="start"?e.begin():n==="go"?e.start(this.bk??e.k??0):n==="next"?e.next():n==="day"?e.brief(i==="daily"?i:+i):n==="home"?e.title():n==="back"?e.state==="end"?this.done(e.last,e.k):e.title():n==="fin"?this.fin():n==="again"?e.start(e.k):n==="retry"?e.retry():n==="leave"?e.leave():n==="pause"?e.pause():n==="resume"?e.resume():n==="shop"?this.shop():n==="book"?this.book():n==="map"?this.map():n==="tab"?(this.tab=+i,this.shop()):["buy","train","color"].includes(n)&&e.buy(n,i)}show(t,e=""){this.page.className="page "+e,this.page.replaceChildren(t),this.page.hidden=!1,this.hd.hidden=!0,this.ph.hidden=!0}loading(t){this.show(Dt("load","p",t))}fade(t){let e=this.fd;e.classList.add("on"),setTimeout(()=>{try{t()}finally{setTimeout(()=>e.classList.remove("on"),60)}},260)}sheet(t,e,n=""){let i=Dt("sheet "+n),r=Dt("head");e&&r.append(Dt("sm","p",e)),r.append(Dt("","h2",t));let o=Dt("body"),a=Dt("foot");return i.append(r,o,a),{s:i,b:o,f:a}}title(){let t=this.g.D,e=Dt("tt"),n=Dt("sign"),i=t.part,r=Dt("low"),o=Ce("start",i?nt.cont:t.day>=Dn?nt.dailyT:t.day?nt.nextRun:nt.start,"b go");o.dataset.poglCard="start";let a=Dt("","h1",nt.title);n.append(a,Dt("tag","p",nt.sub));let l=i?i.k:t.day<Dn?t.day:"daily";if(r.append(o),t.day||i){r.append(Dt("meta","p",l==="daily"?nt.dailyT:`${nt.noOf(+l+1)} · ${nt.routes[+l].t}`));let c=Dt("grid");c.append(Ce("map",nt.map),Ce("shop",nt.shop),Ce("book",nt.book)),r.append(c,Dt("rank","p",`${this.g.store.rank()} · ${nt.money(t.money)}`))}else this.touch||r.append(Dt("meta","p",nt.keys));e.append(n,r),this.show(e,"title")}brief(t,e){this.bk=t;let n=t==="daily",i=n?null:nt.routes[t],r=e.segs.filter(m=>m[0]==="st").map(m=>m[4].st),o=nt.stations[r[0]],a=nt.stations[r[r.length-1]],{s:l,b:c,f}=this.sheet(n?nt.dailyT:i.t,n?nt.stopsN(r.length):nt.noOf(t+1),"tkt"),h=Dt("way");h.append(Dt("","b",o));let d=Dt("ln","i");for(let m=1;m<r.length-1;m++){let g=Dt("","u");g.style.left=m/(r.length-1)*100+"%",d.append(g)}if(h.append(d,Dt("","b",a)),c.append(h,Dt("p","p",n?nt.dailyG(o,a):i.g)),i){let m=Dt("rule");m.append(Dt("","b",i.rule[0]),Dt("","p",i.rule[1])),c.append(m)}else this.g.D.daily===e.day&&this.g.D.dailyBest&&c.append(Dt("p","p",nt.todayBest(this.g.D.dailyBest)));c.append(this.goals(e.i)),f.append(Ce("home",nt.home),Ce("go",nt.depart,"b go")),this.show(l,"mid")}goals(t,e){let n=Dt("goals","ul"),i=[[2,1.5,1.5][t]??1.1,t<3?10:5,t<3?75:80];return nt.goals.forEach((r,o)=>{let a=Dt(e?.ok[o]?"on":"","li");a.innerHTML=to.star,a.append(Dt("","b",r),Dt("","span",e?nt.goalGot[o]([e.err.toFixed(2),Math.round(e.late),e.comfort][o]):nt.goalBy[o](i[o]))),n.append(a)}),n}play(){this.page.hidden=!0,this.hd.hidden=!1,this.ph.hidden=!0,this.to.hidden=this.sa.hidden=this.sm.hidden=this.co.hidden=!0,this.k={},this.pops.replaceChildren(),this.root.classList.toggle("mouse",!this.touch);let t=this.g.S;this.dots.replaceChildren(...t.stops.slice(1).map((e,n)=>Dt("","u"))),this.kp=9}pause(){let t=this.g,{s:e,b:n,f:i}=this.sheet(nt.paused,t.k==="daily"?nt.dailyT:nt.routes[t.k].t,"tkt");n.append(Dt("p","p",nt.leaveQ)),this.touch||n.append(Dt("p dim","p",nt.keys)),i.append(Ce("leave",nt.giveUp),Ce("retry",nt.retry),Ce("resume",nt.resume,"b go")),this.show(e,"mid"),i.lastChild.focus({preventScroll:!0})}fail(){let{s:t,b:e,f:n}=this.sheet(nt.failT,"","tkt");e.append(Dt("p","p",nt.failB)),n.append(Ce("leave",nt.giveUp),Ce("retry",nt.retry,"b go")),this.show(t,"mid")}done(t,e){let n=this.g,i=t.r,r=e==="daily",{s:o,b:a,f:l}=this.sheet(nt.endT,r?nt.dailyT:`${nt.noOf(e+1)} · ${nt.routes[e].t}`,"tkt done");if(a.append(od(i.stars)),t.rank&&a.append(Dt("up","p",nt.rankUp(t.rank))),a.append(this.goals(n.rt.i,i)),!r&&nt.routes[e].end&&t.first&&a.append(Dt("tale","p",nt.routes[e].end)),t.ns.length){let f=Dt("sts");for(let h of t.ns)f.append(rd(h,1));a.append(f)}let c=Dt("rows","dl");for(let[f,h]of[[nt.score,i.score.toLocaleString()+(t.nb?` · ${nt.newBest}`:"")],[nt.pay,"+"+nt.money(t.pay)]])c.append(Dt("","dt",f),Dt("","dd",h));a.append(c),l.append(Ce("again",nt.again),Ce("shop",nt.shop),t.fin?Ce("fin",nt.nextRun,"b go"):Ce(r?"home":"next",r?nt.home:nt.nextRun,"b go")),this.show(o,"mid")}fin(){this.g.D.fin=1,this.g.store.write();let{s:t,b:e,f:n}=this.sheet(nt.fin.t,"","tkt");for(let i of nt.fin.b)e.append(Dt("tale","p",i));n.append(Ce("next",nt.fin.go,"b go")),this.show(t,"mid")}map(){let t=this.g.D,{s:e,b:n,f:i}=this.sheet(nt.mapT,"","list"),r=(o,a,l,c,f)=>{let h=Ce("day:"+o,"","row");return h.disabled=!!c,h.append(Dt("n","b",a),Dt("nm","span",l)),f!=null&&h.append(od(f)),n.append(h),h};t.day>=Dn&&r("daily","+",nt.dailyT,0,null).classList.add("now"),nt.routes.forEach((o,a)=>{let l=r(a,a+1,a>t.day?nt.locked:o.t,a>t.day,a<t.day?t.stars[a]:null);a===t.day&&l.classList.add("now")}),i.append(Ce("back",nt.home,"b go")),this.show(e,"mid"),this.page.querySelector(".row.now")?.scrollIntoView({block:"center"})}book(){let t=this.g.D,{s:e,b:n,f:i}=this.sheet(nt.bookT,`${nt.stampsT} ${nt.count(t.stamps.reduce((a,l)=>a+l,0),12)} · ${nt.viewsT} ${nt.count(t.views.reduce((a,l)=>a+l,0),12)}`,"bk"),r=Dt("sg");for(let a=0;a<12;a++)r.append(rd(a,t.stamps[a]));let o=Dt("vg");for(let a=0;a<12;a++){let l=Dt("vw"+(t.views[a]?"":" no")),c=Dt("","i");t.views[a]&&(c.style.backgroundImage=`url(${this.g.viewsUrl})`,c.style.backgroundPosition=`${a%4/3*100}% ${(a>>2)/2*100}%`),l.append(c,Dt("","span",t.views[a]?nt.views[a]:nt.viewHint($r.findIndex(f=>f.segs.some(h=>h[4]?.ev?.some(d=>d[0]==="view"&&d[2]===a)))+1))),o.append(l)}n.append(r,o),i.append(Ce("back",nt.home,"b go")),this.show(e,"mid")}shop(){let t=this.g,e=t.D,n=this.page.querySelector(".shop .body")?.scrollTop||0,{s:i,b:r,f:o}=this.sheet(nt.shopT,nt.money(e.money),"shop"),a=this.tab||0,l=Dt("tabs");nt.tabs.forEach((f,h)=>{let d=Ce("tab:"+h,f,"tab"+(h===a?" on":""));l.append(d)}),i.insertBefore(l,r);let c=(f,h,d,m,g,x,u="")=>{let p=Ce(f,"","row it "+u);p.disabled=g;let _=Dt("nm","span");if(_.append(Dt("","b",h),Dt("","small",d)),x!=null){let v=Dt("pips","i");for(let y=0;y<3;y++)v.append(Dt(y<x?"on":"","u"));_.append(v)}return p.append(_,Dt("pr","span",m)),r.append(p),p};if(a===0)for(let f in nt.up){let h=e.up[f],d=Eh[h];c("buy:"+f,nt.up[f][0],nt.up[f][1],d==null?nt.full:nt.money(d),d==null||e.money<d,h)}a===1&&nt.trains.forEach((f,h)=>{let d=e.own[h],m=h===2&&e.day<9;c("train:"+h,f[0],m&&!d?nt.trainLock:f[1],e.train===h?nt.using:d?nt.use:nt.money(ba[h]),e.train===h||!d&&(m||e.money<ba[h]),null,e.train===h?"now":"")}),a===2&&nt.paints.forEach((f,h)=>{let d=e.pown[h],m=c("color:"+h,f,d?nt.own:"",e.color===h?nt.using:d?nt.use:nt.money(wa[h]),e.color===h||!d&&e.money<wa[h],null,e.color===h?"now":""),g=Dt("sw","i");g.style.background=`linear-gradient(${si[h][0]} 0 46%,${si[h][2]||"#fff"} 46% 54%,${si[h][1]} 54%)`,m.prepend(g)}),o.append(Ce("back",nt.home),Ce("next",nt.nextRun,"b go")),this.show(i,"mid"),r.scrollTop=n}pop(t,e){let n=Dt("pop"+(t<0?" bad":""));for(n.append(Dt("","span",e||""),Dt("","b",(t>0?"+":"")+t)),this.pops.append(n);this.pops.children.length>3;)this.pops.firstChild.remove();setTimeout(()=>n.remove(),1500)}toast(t,e,n=2.4){this.to.textContent=t,this.to.className="toast"+(e?" bad":""),this.to.hidden=!1,this.to.style.animation="none",this.to.offsetWidth,this.to.style.animation="",this.tm.to=n}say(t,e){this.sa.replaceChildren(Dt("","small",t),Dt("","span",e)),this.sa.hidden=!1,this.tm.sa=3.2+e.length*.11}coach(t){let e=t&&nt.coach[t],n=e?e[this.touch?0:1]||e[0]:"";this.k.co!==n&&(this.k.co=n,this.co.hidden=!n,n&&(this.co.textContent=n),this.lv.classList.toggle("hint",["up","more","creep"].includes(t)),this.lv.classList.toggle("hintd",["coast","brake"].includes(t)),this.hb.classList.toggle("hint",t==="horn"),this.ab.classList.toggle("hint",t==="door"||t==="act"))}kick(t){t===2&&(this.hb.classList.remove("k"),this.hb.offsetWidth,this.hb.classList.add("k")),t===3&&(this.lv.classList.remove("k"),this.lv.offsetWidth,this.lv.classList.add("k"))}stamp(t,e){let n=this.sm,i=Math.round(Math.abs(e||0)*100);n.className="mark g"+t;let r=Dt("ink");r.append(Dt("","b",nt.grade[t])),e!=null&&r.append(Dt("","span",i===0?nt.exact:e>0?nt.short(i):nt.over(i))),n.replaceChildren(r),n.hidden=!1,this.tm.sm=9,this.sg=1}unstamp(t){let e=Math.round(t.late||0),n=e>0?nt.lateS(e):nt.early(Math.max(0,Math.round(t.early||0))),i=Dt("tmk"+(e>0?" bad":""),"p",n);this.sm.append(i),this.tm.sm=2.9}photo(t,e){let n=this.ph;n.replaceChildren(Dt("","span",t)),n.className="photo"+(e?" nw":""),n.hidden=!1,n.offsetWidth,n.classList.add("on"),this.tm.ph=2.5}hud(t,e,n){let i=this.k,r=this.tm,o=(E,w,A)=>{i[E]!==w&&(i[E]=w,A(w))};for(let E in r)r[E]>0&&(r[E]-=n,r[E]<=0&&(this[E].hidden=!0));let a=t.stop,l=t.dTo,c=t.leg===t.stops.length-1;o("leg",t.leg,()=>{this.tn.textContent=nt.stations[a.id],this.tl.textContent=c?nt.last:nt.next,[...this.dots.children].forEach((E,w)=>{E.className=w<t.leg-1?"on":w===t.leg-1?"now":""})});let f=Math.round(t.left),h=f<0;o("t",f,()=>{this.tt.textContent=h?nt.late(nt.mmss(-f)):nt.left(nt.mmss(f)),this.tk.classList.toggle("late",h)}),o("d",l>100?Math.round(l/10)*10:Math.max(0,Math.round(l)),E=>{this.td.textContent=nt.m(E)});let d=t.lever;o("lv",d,()=>{this.lv.style.setProperty("--n",Ci-d),this.lv.dataset.m=d>0?"p":d<0?"b":"o",this.lv.setAttribute("aria-valuenow",d),this.ns.forEach(E=>{let w=+E.dataset.n;E.classList.toggle("lit",d>0?w>0&&w<=d:d<0?w<0&&w>=d:w===0)})});let m=t.kmh;o("v",Math.round(m),E=>{this.sp.textContent=E});let g=Math.round((-135+Math.min(92,m)*3)*2)/2;i.nd!==g&&(i.nd=g,this.nd.setAttribute("transform",`rotate(${g} 60 60)`));let x=t.lim||0;o("lim",x,()=>{if(this.li.hidden=!x,!x)return this.lz.setAttribute("d","");this.li.textContent=x;let E=(-225+x*3)*Math.PI/180,w=45*Math.PI/180,A=44.5;this.lz.setAttribute("d",`M${60+Math.cos(E)*A} ${60+Math.sin(E)*A}A${A} ${A} 0 ${w-E+Math.PI*0>Math.PI?1:0} 1 ${60+Math.cos(w)*A} ${60+Math.sin(w)*A}`)}),o("ov",x&&m>x+3?1:0,E=>{this.dial.classList.toggle("over",!!E),this.vg.classList.toggle("on",!!E)});let u=t.action(),p=u?u.k:"";o("ac",p,()=>{this.ab.hidden=!p,p&&(this.ai.innerHTML=to[p],this.at.textContent=nt.act[p],this.ab.dataset.k=p)}),p&&o("as",p==="sand"?nt.sandN(t.sand):"",E=>{this.as.textContent=E,this.as.hidden=!E});let _=(E,w,A,P)=>{if(E.hidden===w&&(E.hidden=!w),w){let q=Math.round(Wt(A,0,1)*50)/50;E.v!==q&&(E.v=q,E.style.setProperty("--v",q)),E.h!==P&&(E.h=P,E.classList.toggle("hot",P))}},v=t.ti===2;_(this.g1,v,t.fire,t.fire<.4),_(this.g2,v,t.press,t.press<.4),_(this.g3,t.heat>.3,t.heat,t.heat>.7);let y=t.state==="run"&&l<ad||t.state==="door";o("nr",y,()=>{this.ru.hidden=!y,this.hd.classList.toggle("near",y)}),y&&this.ruler(t,l),this.kp>0&&(this.kp-=n,o("kh",this.kp>0&&!this.touch,E=>{this.kh.hidden=!E})),this.n++%4===0&&this.track(t)}ruler(t,e){let n=this.rx,i=640,r=116,o=e>45?ad:e>12?45:12;this.fz=this.fz?this.fz+(o-this.fz)*.12:o;let a=470/this.fz,l=g=>520+-g*a;n.clearRect(0,0,i,r),n.fillStyle="#6d5b3c",n.fillRect(0,70,i,7),n.fillStyle="#2b3a36";let c=this.fz>60?20:this.fz>20?5:1;n.font="700 25px system-ui,sans-serif",n.textAlign="center";for(let g=-Math.ceil(120/a/c)*c;g<=this.fz*1.12;g+=c){let x=l(g);n.fillRect(x-1.5,77,3,g%(c*2)?9:15),g>0&&g%(c*2)===0&&x>24&&n.fillText(g,x,114)}let f=t.predict(),h=l(e);n.fillStyle="#c5402e",n.fillRect(l(0)-4,8,8,78),n.beginPath(),n.moveTo(l(0)+4,8),n.lineTo(l(0)+50,21),n.lineTo(l(0)+4,35),n.fill(),n.fillStyle="#c5402e33";let d=1.5*a;n.fillRect(l(0)-d,58,d*2,12),n.save(),n.beginPath(),n.rect(0,0,i,r),n.clip(),n.fillStyle="#2b3a36";let m=230;n.beginPath(),n.roundRect(h-m,36,m,32,[4,13,4,4]),n.fill(),n.fillStyle="#f1e6c8";for(let g=0;g<6;g++)n.fillRect(h-30-g*34,43,19,11);if(n.restore(),t.v>.05){let g=e-f,x=!isFinite(f)||g<-120/a+8/a,u=x?i-20:l(g),p=Math.abs(g)<1.5;n.fillStyle=p?"#2f8a57":"#e0a01c",n.strokeStyle="#3a2c10",n.lineWidth=3,n.beginPath(),x?(n.moveTo(i-34,32),n.lineTo(i-6,50),n.lineTo(i-34,68)):(n.moveTo(u-17,4),n.lineTo(u+17,4),n.lineTo(u,34)),n.closePath(),n.fill(),n.stroke(),x||n.fillRect(u-2,34,4,36)}pv(this.rd,e<10?e>.995||e<0?`${e.toFixed(1)}m`:nt.cm(Math.round(e*100)):nt.m(Math.round(e)))}track(t){let e=this.tr,n=Math.min(2,devicePixelRatio||1),i=e.clientWidth,r=e.clientHeight;if(!r)return;(e.width!==Math.round(i*n)||e.height!==Math.round(r*n))&&(e.width=Math.round(i*n),e.height=Math.round(r*n));let o=this.tx,a=t.rail,l=800;o.setTransform(n,0,0,n,0,0),o.clearRect(0,0,i,r);let c=y=>r-22-(y/l)**.8*(r-36),f=a.get(a.ch.h,t.s),h={},d=15,m=[],g=15,x=0;for(let y=0;y<=l;y+=25){let E=t.s+y>a.L?0:Math.sin(a.get(a.ch.h,Math.min(a.L,t.s+y))-f);x+=E*1.1,m.push([g+Math.tanh(x*.22)*9,c(y),y])}o.lineCap="round",o.lineJoin="round";let u=(y,E,w)=>{o.strokeStyle=y,o.lineWidth=E,o.setLineDash(w||[]),o.beginPath(),m.forEach((A,P)=>o[P?"lineTo":"moveTo"](A[0],A[1])),o.stroke()};u("#f1e6c8",11),u("#2b3a36",7),u("#f1e6c8",3,[3,6]),o.setLineDash([]);let p=y=>{let E=Math.min(m.length-2,Math.max(0,y/25|0)),w=y/25-E,A=m[E],P=m[E+1];return[A[0]+(P[0]-A[0])*w,A[1]+(P[1]-A[1])*w]};for(let y of a.segs)if(y.k==="tn"){let E=Wt(y.a-t.s,0,l),w=Wt(y.b-t.s,0,l);if(w>E){o.strokeStyle="#3f5b54",o.lineWidth=15,o.lineCap="butt",o.beginPath();for(let P=E;P<=w;P+=25){let q=p(P);o[P===E?"moveTo":"lineTo"](q[0],q[1])}let A=p(w);o.lineTo(A[0],A[1]),o.stroke()}}o.textAlign="center",o.textBaseline="middle";let _=1e9;for(let y of t.items){let E=y.s-t.s;if(E<0||E>l||y.done||["bridge","tun","fog","show","view"].includes(y.t))continue;let[w,A]=p(E);if(_-A<13)continue;_=A;let P=w+19;o.beginPath(),o.arc(P,A,11,0,7),y.t==="lim"?(o.fillStyle="#fff",o.fill(),o.lineWidth=2.5,o.strokeStyle="#c5402e",o.stroke(),o.fillStyle="#1d2422",o.font="800 13px system-ui,sans-serif",o.fillText(y.v,P,A+1)):(o.fillStyle=y.t==="sig"?["#c5402e","#d8980f","#2f8a57"][y.asp??(y.v==="slow"?1:0)]:["rock","drift","deer"].includes(y.t)?"#c5402e":y.t==="slip"?"#3f86a8":"#a8842c",o.fill(),o.fillStyle="#fff",o.beginPath(),y.t==="sig"?o.arc(P,A,4.5,0,7):y.t==="slip"?(o.moveTo(P-6,A+4),o.lineTo(P+6,A+4),o.lineTo(P+6,A-5)):y.t==="rock"||y.t==="drift"||y.t==="deer"?(o.moveTo(P,A-6),o.lineTo(P+6,A+5),o.lineTo(P-6,A+5)):(o.moveTo(P-6,A-2),o.lineTo(P-1,A-2),o.lineTo(P+5,A-6),o.lineTo(P+5,A+6),o.lineTo(P-1,A+2),o.lineTo(P-6,A+2)),o.fill())}let v=t.dTo;if(v>0&&v<l){let[y,E]=p(v);o.fillStyle="#c5402e",o.strokeStyle="#f1e6c8",o.lineWidth=2,o.beginPath(),o.roundRect(y-11,E-4,22,8,3),o.fill(),o.stroke()}o.fillStyle="#c5402e",o.strokeStyle="#fff",o.lineWidth=2,o.beginPath(),o.moveTo(g,r-32),o.lineTo(g+8,r-13),o.lineTo(g-8,r-13),o.closePath(),o.fill(),o.stroke()}};var Sn=globalThis.pogl,$n=Sn?.performance,fr=Sn?.kit,Kn=document.getElementById("game"),hd=document.getElementById("shade"),ri=new Sa(document.getElementById("ui"));document.title=nt.title;Kn.setAttribute("aria-label",nt.title);ri.loading(nt.loading);var ld=(s,t)=>Sn?.asset?.(s)||`assets/${s}.${t}`,eo=new Map,hr={},vv={play(s,t=1){if(Sn?.audio)Sn.audio.play(s,{volume:t,loop:!1});else{let e=hr[s]??(hr[s]=[]),n=e.find(i=>i.paused||i.ended);if(!n){if(e.length>1)return;e.push(n=new Audio(`assets/${s}.wav`))}n.volume=Math.min(1,t),n.play().catch(()=>{})}},loop(s,t=1){var e;if(this.stop(s),Sn?.audio)Sn.audio.play(s,{volume:t,loop:!0}),eo.set(s,null);else{let n=hr[e="~"+s]??(hr[e]=new Audio(`assets/${s}.wav`));n.loop=!0,n.volume=t,n.play().catch(()=>{}),eo.set(s,n)}},rate(s,t){if(Sn?.audio)Sn.audio.rate?.(s,t);else{let e=eo.get(s);e&&(e.preservesPitch=!1,e.playbackRate=t)}},stop(s){Sn?.audio&&Sn.audio.stop(s),eo.get(s)?.pause(),eo.delete(s)}},Rh=()=>({v:1,day:0,money:0,total:0,best:0,daily:0,dailyBest:0,fin:0,train:0,color:0,own:[1,0,0],pown:[1,0,0,0],stars:Array(Dn).fill(0),stamps:Array(Dn).fill(0),views:Array(12).fill(0),up:Object.fromEntries(Th.map(s=>[s,0])),seen:{},part:null}),wn=(s,t=1e9)=>Number.isInteger(s)&&s>=0?Math.min(t,s):0,_v=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);function yv(s){let t=Rh();t.day=wn(s.day,Dn);for(let n of["money","total","best","daily","dailyBest"])t[n]=wn(s[n]);t.fin=wn(s.fin,1);for(let[n,i]of[["own",1],["pown",1],["stars",3],["stamps",1],["views",1]])t[n]=t[n].map((r,o)=>Math.max(r,wn(s[n]?.[o],i)));t.train=wn(s.train,2),t.own[t.train]||(t.train=0),t.color=wn(s.color,3),t.pown[t.color]||(t.color=0);for(let n of Th)t.up[n]=wn(s.up?.[n],3);if(s.seen&&typeof s.seen=="object")for(let n of["rock","photo","sand","lamp","coal"])s.seen[n]&&(t.seen[n]=1);let e=s.part;return e&&typeof e.k=="string"&&(e.k==="daily"?t.day>=Dn&&e.day===_v():/^\d{1,2}$/.test(e.k)&&+e.k<=Math.min(Dn-1,t.day))&&wn(e.leg)>=1&&e.leg<=4&&Array.isArray(e.e)&&Array.isArray(e.g)&&e.e.length===e.leg-1&&(t.part={k:e.k,day:wn(e.day),leg:e.leg,score:wn(e.score,1e5),late:wn(e.late,1e4),comfort:wn(e.comfort,100),miss:wn(e.miss,99),e:e.e.map(n=>Number.isFinite(n)?Math.max(-400,Math.min(400,Math.round(n))):0),g:e.g.slice(0,3).map(n=>wn(n,4))}),t}var Ah=!1,Ch=!1,cd=0,no=!1,ur={data:Rh(),async load(){if(!Sn?.load)return!0;try{let s=await Sn.load();if(Ch)return s==null&&(Ah=!0,this.write()),!1;Ah=!0,s&&s.v===1&&(this.data=yv(s))}catch(s){console.warn("load",s)}return!0},write(){Ah&&Promise.resolve(Sn.save(this.data)).catch(s=>console.warn("save",s))},reset(){this.data=Rh(),this.write()},rank(){let s=this.data.day;return nt.ranks[s>=Dn?4:s>=9?3:s>=6?2:s>=2?1:0]},start(){no&&this.submit(),fr?.score?.start(),no=!0,cd=0},point(s){no||this.start(),cd+=s,fr?.score?.add(s,"day")},submit(){no&&fr?.score?.end(),no=!1},stage(s){$n?.reportStage?.(s)}};async function Mv(){let s=matchMedia("(pointer:coarse)").matches,t=new Ko({canvas:Kn,antialias:!0,powerPreference:"high-performance"});t.toneMapping=Vr;let e=new Ve(60,1,.12,1e3),n=()=>{t.setPixelRatio(Math.min(devicePixelRatio,s?1.5:2)),t.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix()},i=null;if($n)try{i=$n.fitRenderer(t,e),$n.registerSurface(Kn,{kind:"webgl2",resize:i,dispose:()=>t.dispose()})}catch(k){console.warn(k),i=null}i||(n(),addEventListener("resize",n)),ur.stage("assets");let r=ur.load(),o=qf(k=>ld(k,"glb")),a=Promise.race([r.then(()=>!0),new Promise(k=>setTimeout(k,4e3,!1))]),l=await o;ur.stage("graphics");let c=zf(t,s),f=await a,h=new Ma({W:c,models:l,camera:e,renderer:t,ui:ri,audio:vv,store:ur,low:s});h.viewsUrl=ld("views","jpg"),ri.bind(h),fr?.bind?.(Kn);let d=()=>{h.base=fr?.value?.("light","exposure",.9)??.9};d(),fr?.onValue?.(d);let m=null,g=0,x=0,u=k=>{k.pointerId===m&&(m=null,h.look.on=!1)};Kn.addEventListener("pointerdown",k=>{if(!(h.state!=="play"||m!==null)){Kn.focus({preventScroll:!0}),ri.setTouch(k.pointerType!=="mouse");try{Kn.setPointerCapture(k.pointerId)}catch{}m=k.pointerId,g=k.clientX,x=k.clientY,h.look.on=!0,k.preventDefault()}}),Kn.addEventListener("pointermove",k=>{k.pointerId===m&&(h.drag(k.clientX-g,k.clientY-x),g=k.clientX,x=k.clientY)});for(let k of["pointerup","pointercancel","lostpointercapture"])Kn.addEventListener(k,u);let p={KeyW:1,ArrowUp:1,KeyS:-1,ArrowDown:-1},_=["Escape","KeyP"],v=0;addEventListener("keydown",k=>{if(k.metaKey||k.ctrlKey||k.altKey)return;let H=k.code,st=h.state;if(st==="play")if(p[H]){k.preventDefault(),ri.setTouch(!1);let K=performance.now();(!k.repeat||K-v>150)&&(v=K,h.lever(h.S.lever+p[H]))}else H==="Space"?(k.preventDefault(),k.repeat||(ri.setTouch(!1),h.whistle())):k.repeat||(H==="KeyE"||H==="Enter"?(k.preventDefault(),h.act()):H==="KeyC"?h.swap():_.includes(H)&&h.pause());else if(st==="pause"&&!k.repeat&&_.includes(H))h.resume();else if(!k.repeat&&(H==="Enter"||H==="Space")&&document.activeElement?.tagName!=="BUTTON"){let K=ri.page.hidden?null:ri.page.querySelector(".go");K&&(K.click(),k.preventDefault())}});let y=()=>{m=null,h.look.on=!1,ri.release()};addEventListener("blur",y),document.addEventListener("contextmenu",k=>k.preventDefault()),document.addEventListener("visibilitychange",()=>{document.hidden&&(y(),h.pause())}),ur.touch=()=>{Ch=!0},h.title(),f||r.then(k=>{!k||Ch||h.state!=="title"||h.title()}),h.update(.016);let E=[];c.scene.traverse(k=>{k.visible||(E.push(k),k.visible=!0)}),h.H.showAll?.(),$n&&$n.warm(t,c.scene,e),t.render(c.scene,e),E.forEach(k=>{k.visible=!1}),h.update(.016),t.render(c.scene,e),hd.style.opacity=0,$n?.reportPlayable();let w=1,A=!1,P=!1;$n?.onLifecycle?.(({active:k})=>{P=!k,P&&h.pause()}),Kn.addEventListener("webglcontextlost",k=>{k.preventDefault(),A=!0}),Kn.addEventListener("webglcontextrestored",()=>{A=!1});let q=new de,S=k=>{if(A||P)return;let H=t.getDrawingBufferSize(q).y;c.setPx(H),h.px=H/800;for(let st=0;st<w;st++)G.bot?.(h,k),h.update(Math.min(k>0?k:0,.05))},C=()=>{A||t.render(c.scene,e)},G={game:h,W:c,renderer:t,camera:e,store:ur,bot:null,set speed(k){w=k}};if($n)$n.createLoop({adaptiveRender:!0,update:S,render:C});else{let k=performance.now(),H=st=>{S((st-k)/1e3),k=st,C(),requestAnimationFrame(H)};requestAnimationFrame(H)}globalThis.__show?.(G),/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(globalThis.__game=G)}Mv().catch(s=>{console.error(s),ri.loading(nt.failed),hd.style.opacity=0,$n?.reportFailure?.("graphics","BOOT_FAILED",{fatal:!0})});var fd=document.getElementById("ui"),ud=()=>fd.querySelector('[data-id="start"]')?(setTimeout(Vh,300),!0):!1;if(!ud()){let s=new MutationObserver(()=>{ud()&&s.disconnect()});s.observe(fd,{childList:!0,subtree:!0})}self!==top&&document.documentElement.classList.add("framed");})();
