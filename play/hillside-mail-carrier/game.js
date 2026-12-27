/* Hillside Mail Carrier, (c) just1game.com. Includes three.js r169, (c) 2010-2024 three.js authors, MIT License: hillside-mail-carrier/three-LICENSE.txt */
(()=>{var sp="hillside-mail-carrier/",hu="hillside-mail-carrier-save",fu=s=>Uint8Array.from(atob(s),t=>t.charCodeAt(0)),Fa={},rp=s=>{let t=globalThis.HMC_ASSETS?.[s];return t?(Fa[s]||(Fa[s]=URL.createObjectURL(new Blob([fu(t[1])],{type:t[0]})),t[1]=null),Fa[s]):null},du="hillside-mail-carrier-mute",pu=s=>{try{return localStorage.getItem(s)}catch{return null}},mu=(s,t)=>{try{return localStorage.setItem(s,t),!0}catch{return!1}},en=null,is=null,Ni=pu(du)==="1",uu=!1,Ba=!1,Va={},Wn=new Map;function Ga(){if(!Ba&&!(Ba=!!navigator.userActivation?.hasBeenActive))return null;if(!en){let s=globalThis.AudioContext||globalThis.webkitAudioContext;if(!s)return null;en=new s,is=en.createGain(),is.gain.value=Ni?0:1,is.connect(en.destination)}if(en.state!=="running"&&!document.hidden&&en.resume().catch(()=>{}),globalThis.HMC_SOUNDS)for(let s in HMC_SOUNDS){let t=HMC_SOUNDS[s];t&&(HMC_SOUNDS[s]=null,en.decodeAudioData(fu(t).buffer,e=>{Va[s]=e;let n=Wn.get(s);n&&!n.src&&gu(s,n)},()=>{}))}return en}function gu(s,t){let e=en.createBufferSource(),n=en.createGain();e.buffer=Va[s],e.loop=t.loop,e.playbackRate.value=t.rate||1,n.gain.value=t.volume,e.connect(n),n.connect(is),e.start(),t.src=e,t.loop||(e.onended=()=>{Wn.get(s)===t&&Wn.delete(s)})}var xu={play(s,{volume:t=1,loop:e=!1}={}){if(!Ga()&&!e)return;e&&xu.stop(s);let n={volume:t,loop:e,src:null};(e||!Wn.get(s)?.loop)&&Wn.set(s,n),Va[s]?gu(s,n):e||Wn.delete(s)},rate(s,t){let e=Wn.get(s);e&&(e.rate=t,e.src&&(e.src.playbackRate.value=t))},stop(s){let t=Wn.get(s);if(t){Wn.delete(s);try{t.src?.stop()}catch{}}}};globalThis.pogl={asset:rp,audio:xu,load:async()=>{try{return JSON.parse(pu(hu)||"null")}catch{return null}},save:async s=>{mu(hu,JSON.stringify(s))}};var Ha=document.getElementById("mute"),yu=()=>{Ha.textContent=Ni?"Sound off":"Sound on",Ha.setAttribute("aria-pressed",String(!Ni))};Ha.onclick=()=>{Ni=!Ni,mu(du,Ni?"1":"0"),is&&(is.gain.value=Ni?0:1),yu()};yu();document.addEventListener("visibilitychange",()=>{en&&(document.hidden?en.suspend():en.resume()).catch(()=>{})});for(let s of["pointerup","keydown"])addEventListener(s,t=>{t.isTrusted&&(Ba=!0),Ga()},!0);function _u(){if(uu)return;uu=!0;let s=document.createElement("script");s.src=sp+"sounds.js",s.onload=()=>{en&&Ga()},document.head.append(s)}if(new URLSearchParams(location.search).has("show")){pogl.load=async()=>({v:1,day:3,money:9e3,total:40,best:9,stars:[3,2,3],stamps:Array(16).fill(1),up:{tire:1},seen:{}}),pogl.save=async()=>{};for(let r of["pointerdown","pointerup","pointermove","click","keydown","keyup"])addEventListener(r,o=>{o.isTrusted&&(o.stopImmediatePropagation(),o.preventDefault())},!0);let s=1.2,t=0,e=null,n=0,i=(r,o)=>{r.wantThrow=!1;let a=r.goal(),c=r.pilot;if(!a){Object.assign(r.inp,{steer:0,gas:0,brake:1,slide:0});return}(e!==a||(n-=o)<0)&&(e=a,n=6,c.go(r.nav.id(a.box.path,a.box.i))),c.max=8.5,Object.assign(r.inp,c.step(0)),(r.target()||r.hold)&&(t+=o,r.wantThrow=t>.2&&!(r.aim&&r.r<.22),!r.wantThrow&&t>.2&&(t=-.15))};globalThis.__show=r=>{r.bot=(o,a)=>{if(o.state==="title"||o.state==="done"){if((s-=a)>0)return;s=2.5,e=null,t=0,o.brief(0),o.begin(),o.robot=!0;for(let c=0;c<60*14;c++)i(o,1/60),o.step(1/60);o.snapCam()}o.state==="play"&&(o.robot=!0,i(o,a))}}}var ql="169";var op=0,vu=1,ap=2;var Bf=1,Yl=2,Jn=3,vn=0,Ye=1,Ge=2,vi=0,bs=1,As=2,Mu=3,bu=4,cp=5,Hi=100,lp=101,hp=102,up=103,fp=104,dp=200,pp=201,mp=202,gp=203,Ac=204,Ec=205,xp=206,yp=207,_p=208,vp=209,Mp=210,bp=211,wp=212,Sp=213,Tp=214,Rc=0,Cc=1,Pc=2,Es=3,Ic=4,Lc=5,Nc=6,Uc=7,Hf=0,Ap=1,Ep=2,Mi=0,Rp=1,Cp=2,Pp=3,zr=4,Ip=5,Lp=6,Np=7,wu="attached",Up="detached",Vf=300,Rs=301,Cs=302,Dc=303,zc=304,xa=306,ei=1e3,Qn=1001,vr=1002,Xe=1003,Kl=1004;var _s=1005;var We=1006,dr=1007;var nn=1008;var ni=1009,Gf=1010,Wf=1011,Mr=1012,Zl=1013,Wi=1014,Nn=1015,kr=1016,$l=1017,Jl=1018,Ps=1020,Xf=35902,qf=1021,Yf=1022,sn=1023,Kf=1024,Zf=1025,ws=1026,Is=1027,jl=1028,Ql=1029,$f=1030,th=1031;var eh=1033,Lo=33776,No=33777,Uo=33778,Do=33779,kc=35840,Oc=35841,Fc=35842,Bc=35843,Hc=36196,Vc=37492,Gc=37496,Wc=37808,Xc=37809,qc=37810,Yc=37811,Kc=37812,Zc=37813,$c=37814,Jc=37815,jc=37816,Qc=37817,tl=37818,el=37819,nl=37820,il=37821,zo=36492,sl=36494,rl=36495,Jf=36283,ol=36284,al=36285,cl=36286;var Ls=2300,Ns=2301,Wa=2302,Su=2400,Tu=2401,Au=2402,Dp=2500;var jf=0,ya=1,Or=2,zp=3200,kp=3201;var Qf=0,Op=1,yi="",Ve="srgb",ze="srgb-linear",nh="display-p3",_a="display-p3-linear",Oo="linear",ve="srgb",Fo="rec709",Bo="p3";var ss=7680;var Eu=519,Fp=512,Bp=513,Hp=514,td=515,Vp=516,Gp=517,Wp=518,Xp=519,ll=35044,ed=35048;var Ru="300 es",ti=2e3,Ho=2001,bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cu=1234567,pr=Math.PI/180,Us=180/Math.PI;function _n(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[s&255]+Be[s>>8&255]+Be[s>>16&255]+Be[s>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Ue(s,t,e){return Math.max(t,Math.min(e,s))}function ih(s,t){return(s%t+t)%t}function qp(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Yp(s,t,e){return s!==t?(e-s)/(t-s):0}function mr(s,t,e){return(1-e)*s+e*t}function Kp(s,t,e,n){return mr(s,t,1-Math.exp(-e*n))}function Zp(s,t=1){return t-Math.abs(ih(s,t*2)-t)}function $p(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Jp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function jp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Qp(s,t){return s+Math.random()*(t-s)}function tm(s){return s*(.5-Math.random())}function em(s){s!==void 0&&(Cu=s);let t=Cu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nm(s){return s*pr}function im(s){return s*Us}function sm(s){return(s&s-1)===0&&s!==0}function rm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function om(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function am(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*f,c*u,a*l);break;case"YZY":s.set(c*u,a*h,c*f,a*l);break;case"ZXZ":s.set(c*f,c*u,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ln(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function pe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var nd={DEG2RAD:pr,RAD2DEG:Us,generateUUID:_n,clamp:Ue,euclideanModulo:ih,mapLinear:qp,inverseLerp:Yp,lerp:mr,damp:Kp,pingpong:Zp,smoothstep:$p,smootherstep:Jp,randInt:jp,randFloat:Qp,randFloatSpread:tm,seededRandom:em,degToRad:nm,radToDeg:im,isPowerOfTwo:sm,ceilPowerOfTwo:rm,floorPowerOfTwo:om,setQuaternionFromProperEuler:am,normalize:pe,denormalize:Ln},Nt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],x=i[0],p=i[3],m=i[6],y=i[1],v=i[4],M=i[7],L=i[2],_=i[5],w=i[8];return r[0]=o*x+a*y+c*L,r[3]=o*p+a*v+c*_,r[6]=o*m+a*M+c*w,r[1]=l*x+h*y+f*L,r[4]=l*p+h*v+f*_,r[7]=l*m+h*M+f*w,r[2]=u*x+d*y+g*L,r[5]=u*p+d*v+g*_,r[8]=u*m+d*M+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,g=e*f+n*u+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=u*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xa.makeScale(t,e)),this}rotate(t){return this.premultiply(Xa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xa=new $t;function id(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function cm(){let s=br("canvas");return s.style.display="block",s}var Pu={};function ko(s){s in Pu||(Pu[s]=!0,console.warn(s))}function lm(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function hm(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function um(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Iu=new $t().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Lu=new $t().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ir={[ze]:{transfer:Oo,primaries:Fo,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[Ve]:{transfer:ve,primaries:Fo,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[_a]:{transfer:Oo,primaries:Bo,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(Lu),fromReference:s=>s.applyMatrix3(Iu)},[nh]:{transfer:ve,primaries:Bo,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(Lu),fromReference:s=>s.applyMatrix3(Iu).convertLinearToSRGB()}},fm=new Set([ze,_a]),se={enabled:!0,_workingColorSpace:ze,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!fm.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=ir[t].toReference,i=ir[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return ir[s].primaries},getTransfer:function(s){return s===yi?Oo:ir[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(ir[t].luminanceCoefficients)}};function Ss(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function qa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var rs,hl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rs===void 0&&(rs=br("canvas")),rs.width=t.width,rs.height=t.height;let n=rs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=rs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ss(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ss(e[n]/255)*255):e[n]=Ss(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dm=0,Vo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=_n(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ya(i[o].image)):r.push(Ya(i[o]))}else r=Ya(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ya(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?hl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pm=0,De=class s extends bi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Qn,i=Qn,r=We,o=nn,a=sn,c=ni,l=s.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=_n(),this.name="",this.source=new Vo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ei:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case vr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ei:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case vr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=Vf;De.DEFAULT_ANISOTROPY=1;var re=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,M=(d+1)/2,L=(m+1)/2,_=(h+u)/4,w=(f+x)/4,R=(g+p)/4;return v>M&&v>L?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=_/n,r=w/n):M>L?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=_/i,r=R/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=w/r,i=R/r),this.set(n,i,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(f-x)/y,this.z=(u-h)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends bi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new De(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Vo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends ul{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ds=class extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fl=class extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ke=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],f=n[i+3],u=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==u||l!==d||h!==g){let p=1-a,m=c*u+l*d+h*g+f*x,y=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let L=Math.sqrt(v),_=Math.atan2(L,m*y);p=Math.sin(p*_)/L,a=Math.sin(a*_)/L}let M=a*y;if(c=c*p+u*M,l=l*p+d*M,h=h*p+g*M,f=f*p+x*M,p===1-a){let L=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=L,l*=L,h*=L,f*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*d-l*u,t[e+1]=c*g+h*u+l*f-a*d,t[e+2]=l*g+h*d+a*u-c*f,t[e+3]=h*g-a*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),f=a(r/2),u=c(n/2),d=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"YZX":this._x=u*h*f+l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f-u*d*g;break;case"XZY":this._x=u*h*f-l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=i*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=i+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ka.copy(this).projectOnVector(t),this.sub(Ka)}reflect(t){return this.sub(Ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ka=new G,Nu=new Ke,rn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),eo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(t.matrixWorld),this.union(eo)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),no.subVectors(this.max,sr),os.subVectors(t.a,sr),as.subVectors(t.b,sr),cs.subVectors(t.c,sr),fi.subVectors(as,os),di.subVectors(cs,as),Ui.subVectors(os,cs);let e=[0,-fi.z,fi.y,0,-di.z,di.y,0,-Ui.z,Ui.y,fi.z,0,-fi.x,di.z,0,-di.x,Ui.z,0,-Ui.x,-fi.y,fi.x,0,-di.y,di.x,0,-Ui.y,Ui.x,0];return!Za(e,os,as,cs,no)||(e=[1,0,0,0,1,0,0,0,1],!Za(e,os,as,cs,no))?!1:(io.crossVectors(fi,di),e=[io.x,io.y,io.z],Za(e,os,as,cs,no))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xn=[new G,new G,new G,new G,new G,new G,new G,new G],Cn=new G,eo=new rn,os=new G,as=new G,cs=new G,fi=new G,di=new G,Ui=new G,sr=new G,no=new G,io=new G,Di=new G;function Za(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Di.fromArray(s,r);let a=i.x*Math.abs(Di.x)+i.y*Math.abs(Di.y)+i.z*Math.abs(Di.z),c=t.dot(Di),l=e.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var mm=new rn,rr=new G,$a=new G,tn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rr.subVectors(t,this.center);let e=rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(rr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rr.copy(t.center).add($a)),this.expandByPoint(rr.copy(t.center).sub($a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},qn=new G,Ja=new G,so=new G,pi=new G,ja=new G,ro=new G,Qa=new G,zs=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ja.copy(t).add(e).multiplyScalar(.5),so.copy(e).sub(t).normalize(),pi.copy(this.origin).sub(Ja);let r=t.distanceTo(e)*.5,o=-this.direction.dot(so),a=pi.dot(this.direction),c=-pi.dot(so),l=pi.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Ja).addScaledVector(so,u),d}intersectSphere(t,e){qn.subVectors(t.center,this.origin);let n=qn.dot(this.direction),i=qn.dot(qn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,i,r){ja.subVectors(e,t),ro.subVectors(n,t),Qa.crossVectors(ja,ro);let o=this.direction.dot(Qa),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pi.subVectors(this.origin,t);let c=a*this.direction.dot(ro.crossVectors(pi,ro));if(c<0)return null;let l=a*this.direction.dot(ja.cross(pi));if(l<0||c+l>o)return null;let h=-a*pi.dot(Qa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class s{constructor(t,e,n,i,r,o,a,c,l,h,f,u,d,g,x,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,f,u,d,g,x,p)}set(t,e,n,i,r,o,a,c,l,h,f,u,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),o=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+g*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,g=l*h,x=l*f;e[0]=u+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,g=l*h,x=l*f;e[0]=u-x*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=g*l-d,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gm,t,xm)}lookAt(t,e,n){let i=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),mi.crossVectors(n,fn),mi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),mi.crossVectors(n,fn)),mi.normalize(),oo.crossVectors(fn,mi),i[0]=mi.x,i[4]=oo.x,i[8]=fn.x,i[1]=mi.y,i[5]=oo.y,i[9]=fn.y,i[2]=mi.z,i[6]=oo.z,i[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],y=n[3],v=n[7],M=n[11],L=n[15],_=i[0],w=i[4],R=i[8],k=i[12],b=i[1],T=i[5],S=i[9],A=i[13],C=i[2],F=i[6],D=i[10],B=i[14],O=i[3],J=i[7],ft=i[11],ct=i[15];return r[0]=o*_+a*b+c*C+l*O,r[4]=o*w+a*T+c*F+l*J,r[8]=o*R+a*S+c*D+l*ft,r[12]=o*k+a*A+c*B+l*ct,r[1]=h*_+f*b+u*C+d*O,r[5]=h*w+f*T+u*F+d*J,r[9]=h*R+f*S+u*D+d*ft,r[13]=h*k+f*A+u*B+d*ct,r[2]=g*_+x*b+p*C+m*O,r[6]=g*w+x*T+p*F+m*J,r[10]=g*R+x*S+p*D+m*ft,r[14]=g*k+x*A+p*B+m*ct,r[3]=y*_+v*b+M*C+L*O,r[7]=y*w+v*T+M*F+L*J,r[11]=y*R+v*S+M*D+L*ft,r[15]=y*k+v*A+M*B+L*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*c*f-i*l*f-r*a*u+n*l*u+i*a*d-n*c*d)+x*(+e*c*d-e*l*u+r*o*u-i*o*d+i*l*h-r*c*h)+p*(+e*l*f-e*a*d-r*o*f+n*o*d+r*a*h-n*l*h)+m*(-i*a*h-e*c*f+e*a*u+i*o*f-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],y=f*p*l-x*u*l+x*c*d-a*p*d-f*c*m+a*u*m,v=g*u*l-h*p*l-g*c*d+o*p*d+h*c*m-o*u*m,M=h*x*l-g*f*l+g*a*d-o*x*d-h*a*m+o*f*m,L=g*f*c-h*x*c-g*a*u+o*x*u+h*a*p-o*f*p,_=e*y+n*v+i*M+r*L;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/_;return t[0]=y*w,t[1]=(x*u*r-f*p*r-x*i*d+n*p*d+f*i*m-n*u*m)*w,t[2]=(a*p*r-x*c*r+x*i*l-n*p*l-a*i*m+n*c*m)*w,t[3]=(f*c*r-a*u*r-f*i*l+n*u*l+a*i*d-n*c*d)*w,t[4]=v*w,t[5]=(h*p*r-g*u*r+g*i*d-e*p*d-h*i*m+e*u*m)*w,t[6]=(g*c*r-o*p*r-g*i*l+e*p*l+o*i*m-e*c*m)*w,t[7]=(o*u*r-h*c*r+h*i*l-e*u*l-o*i*d+e*c*d)*w,t[8]=M*w,t[9]=(g*f*r-h*x*r-g*n*d+e*x*d+h*n*m-e*f*m)*w,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*m+e*a*m)*w,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*d-e*a*d)*w,t[12]=L*w,t[13]=(h*x*i-g*f*i+g*n*u-e*x*u-h*n*p+e*f*p)*w,t[14]=(g*a*i-o*x*i-g*n*c+e*x*c+o*n*p-e*a*p)*w,t[15]=(o*f*i-h*a*i+h*n*c-e*f*c-o*n*u+e*a*u)*w,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,g=r*f,x=o*h,p=o*f,m=a*f,y=c*l,v=c*h,M=c*f,L=n.x,_=n.y,w=n.z;return i[0]=(1-(x+m))*L,i[1]=(d+M)*L,i[2]=(g-v)*L,i[3]=0,i[4]=(d-M)*_,i[5]=(1-(u+m))*_,i[6]=(p+y)*_,i[7]=0,i[8]=(g+v)*w,i[9]=(p-y)*w,i[10]=(1-(u+x))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ls.set(i[0],i[1],i[2]).length(),o=ls.set(i[4],i[5],i[6]).length(),a=ls.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Pn.copy(this);let l=1/r,h=1/o,f=1/a;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=f,Pn.elements[9]*=f,Pn.elements[10]*=f,e.setFromRotationMatrix(Pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ti){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),f=(e+t)/(e-t),u=(n+i)/(n-i),d,g;if(a===ti)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ho)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ti){let c=this.elements,l=1/(e-t),h=1/(n-i),f=1/(o-r),u=(e+t)*l,d=(n+i)*h,g,x;if(a===ti)g=(o+r)*f,x=-2*f;else if(a===Ho)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ls=new G,Pn=new qt,gm=new G(0,0,0),xm=new G(1,1,1),mi=new G,oo=new G,fn=new G,Uu=new qt,Du=new Ke,Mn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Du.setFromEuler(this),this.setFromQuaternion(Du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Go=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ym=0,zu=new G,hs=new Ke,Yn=new qt,ao=new G,or=new G,_m=new G,vm=new Ke,ku=new G(1,0,0),Ou=new G(0,1,0),Fu=new G(0,0,1),Bu={type:"added"},Mm={type:"removed"},us={type:"childadded",child:null},tc={type:"childremoved",child:null},we=class s extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=_n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new G,e=new Mn,n=new Ke,i=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qt},normalMatrix:{value:new $t}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(ku,t)}rotateY(t){return this.rotateOnAxis(Ou,t)}rotateZ(t){return this.rotateOnAxis(Fu,t)}translateOnAxis(t,e){return zu.copy(t).applyQuaternion(this.quaternion),this.position.add(zu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ku,t)}translateY(t){return this.translateOnAxis(Ou,t)}translateZ(t){return this.translateOnAxis(Fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ao.copy(t):ao.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(or,ao,this.up):Yn.lookAt(ao,or,this.up),this.quaternion.setFromRotationMatrix(Yn),i&&(Yn.extractRotation(i.matrixWorld),hs.setFromRotationMatrix(Yn),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bu),us.child=t,this.dispatchEvent(us),us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mm),tc.child=t,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bu),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,t,_m),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,vm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};we.DEFAULT_UP=new G(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new G,Kn=new G,ec=new G,Zn=new G,fs=new G,ds=new G,Hu=new G,nc=new G,ic=new G,sc=new G,rc=new re,oc=new re,ac=new re,Vi=class s{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),In.subVectors(t,e),i.cross(In);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){In.subVectors(i,e),Kn.subVectors(n,e),ec.subVectors(t,e);let o=In.dot(In),a=In.dot(Kn),c=In.dot(ec),l=Kn.dot(Kn),h=Kn.dot(ec),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zn.x),c.addScaledVector(o,Zn.y),c.addScaledVector(a,Zn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return rc.setScalar(0),oc.setScalar(0),ac.setScalar(0),rc.fromBufferAttribute(t,e),oc.fromBufferAttribute(t,n),ac.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(rc,r.x),o.addScaledVector(oc,r.y),o.addScaledVector(ac,r.z),o}static isFrontFacing(t,e,n,i){return In.subVectors(n,e),Kn.subVectors(t,e),In.cross(Kn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),In.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;fs.subVectors(i,n),ds.subVectors(r,n),nc.subVectors(t,n);let c=fs.dot(nc),l=ds.dot(nc);if(c<=0&&l<=0)return e.copy(n);ic.subVectors(t,i);let h=fs.dot(ic),f=ds.dot(ic);if(h>=0&&f<=h)return e.copy(i);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(fs,o);sc.subVectors(t,r);let d=fs.dot(sc),g=ds.dot(sc);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ds,a);let p=h*g-d*f;if(p<=0&&f-h>=0&&d-g>=0)return Hu.subVectors(r,i),a=(f-h)/(f-h+(d-g)),e.copy(i).addScaledVector(Hu,a);let m=1/(p+x+u);return o=x*m,a=u*m,e.copy(n).addScaledVector(fs,o).addScaledVector(ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},co={h:0,s:0,l:0};function cc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=se.workingColorSpace){if(t=ih(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=cc(o,r,t+1/3),this.g=cc(o,r,t),this.b=cc(o,r,t-1/3)}return se.toWorkingColorSpace(this,i),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=sd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}copyLinearToSRGB(t){return this.r=qa(t.r),this.g=qa(t.g),this.b=qa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return se.fromWorkingColorSpace(He.copy(this),t),Math.round(Ue(He.r*255,0,255))*65536+Math.round(Ue(He.g*255,0,255))*256+Math.round(Ue(He.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(He.copy(this),e);let n=He.r,i=He.g,r=He.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Ve){se.fromWorkingColorSpace(He.copy(this),t);let e=He.r,n=He.g,i=He.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(co);let n=mr(gi.h,co.h,e),i=mr(gi.s,co.s,e),r=mr(gi.l,co.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new Ft;Ft.NAMES=sd;var bm=0,pn=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=_n(),this.name="",this.type="Material",this.blending=bs,this.side=vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Ec,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(n.blending=this.blending),this.side!==vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ac&&(n.blendSrc=this.blendSrc),this.blendDst!==Ec&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},on=class extends pn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Hf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Re=new G,lo=new Nt,Qt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ll,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lo.fromBufferAttribute(this,e),lo.applyMatrix3(t),this.setXY(e,lo.x,lo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ln(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ln(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ln(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ln(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ll&&(t.usage=this.usage),t}};var Wo=class extends Qt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xo=class extends Qt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends Qt{constructor(t,e,n){super(new Float32Array(t),e,n)}},wm=0,yn=new qt,lc=new we,ps=new G,dn=new rn,ar=new rn,Ne=new G,ae=class s extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=_n(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(id(t)?Xo:Wo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return lc.lookAt(t),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ee(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ar.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(dn.min,ar.min),dn.expandByPoint(Ne),Ne.addVectors(dn.max,ar.max),dn.expandByPoint(Ne)):(dn.expandByPoint(ar.min),dn.expandByPoint(ar.max))}dn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ne.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ne));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ne.fromBufferAttribute(a,l),c&&(ps.fromBufferAttribute(t,l),Ne.add(ps)),i=Math.max(i,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new G,c[R]=new G;let l=new G,h=new G,f=new G,u=new Nt,d=new Nt,g=new Nt,x=new G,p=new G;function m(R,k,b){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,k),f.fromBufferAttribute(n,b),u.fromBufferAttribute(r,R),d.fromBufferAttribute(r,k),g.fromBufferAttribute(r,b),h.sub(l),f.sub(l),d.sub(u),g.sub(u);let T=1/(d.x*g.y-g.x*d.y);isFinite(T)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(T),p.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(T),a[R].add(x),a[k].add(x),a[b].add(x),c[R].add(p),c[k].add(p),c[b].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,k=y.length;R<k;++R){let b=y[R],T=b.start,S=b.count;for(let A=T,C=T+S;A<C;A+=3)m(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let v=new G,M=new G,L=new G,_=new G;function w(R){L.fromBufferAttribute(i,R),_.copy(L);let k=a[R];v.copy(k),v.sub(L.multiplyScalar(L.dot(k))).normalize(),M.crossVectors(_,k);let T=M.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,T)}for(let R=0,k=y.length;R<k;++R){let b=y[R],T=b.start,S=b.count;for(let A=T,C=T+S;A<C;A+=3)w(t.getX(A+0)),w(t.getX(A+1)),w(t.getX(A+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new G,r=new G,o=new G,a=new G,c=new G,l=new G,h=new G,f=new G;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let m=0;m<h;m++)u[g++]=l[d++]}return new Qt(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vu=new qt,zi=new zs,ho=new tn,Gu=new G,uo=new G,fo=new G,po=new G,hc=new G,mo=new G,Wu=new G,go=new G,oe=class extends we{constructor(t=new ae,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){mo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(hc.fromBufferAttribute(f,t),o?mo.addScaledVector(hc,h):mo.addScaledVector(hc.sub(e),h))}e.add(mo)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),zi.copy(t.ray).recast(t.near),!(ho.containsPoint(zi.origin)===!1&&(zi.intersectSphere(ho,Gu)===null||zi.origin.distanceToSquared(Gu)>(t.far-t.near)**2))&&(Vu.copy(r).invert(),zi.copy(t.ray).applyMatrix4(Vu),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),v=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,L=v;M<L;M+=3){let _=a.getX(M),w=a.getX(M+1),R=a.getX(M+2);i=xo(this,m,t,n,l,h,f,_,w,R),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let y=a.getX(p),v=a.getX(p+1),M=a.getX(p+2);i=xo(this,o,t,n,l,h,f,y,v,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),v=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,L=v;M<L;M+=3){let _=M,w=M+1,R=M+2;i=xo(this,m,t,n,l,h,f,_,w,R),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let y=p,v=p+1,M=p+2;i=xo(this,o,t,n,l,h,f,y,v,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Sm(s,t,e,n,i,r,o,a){let c;if(t.side===Ye?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===vn,a),c===null)return null;go.copy(a),go.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(go);return l<e.near||l>e.far?null:{distance:l,point:go.clone(),object:s}}function xo(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,uo),s.getVertexPosition(c,fo),s.getVertexPosition(l,po);let h=Sm(s,t,e,n,uo,fo,po,Wu);if(h){let f=new G;Vi.getBarycoord(Wu,uo,fo,po,f),i&&(h.uv=Vi.getInterpolatedAttribute(i,a,c,l,f,new Nt)),r&&(h.uv1=Vi.getInterpolatedAttribute(r,a,c,l,f,new Nt)),o&&(h.normal=Vi.getInterpolatedAttribute(o,a,c,l,f,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new G,materialIndex:0};Vi.getNormal(uo,fo,po,u.normal),h.face=u,h.barycoord=f}return h}var wr=class s extends ae{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(f,2));function g(x,p,m,y,v,M,L,_,w,R,k){let b=M/w,T=L/R,S=M/2,A=L/2,C=_/2,F=w+1,D=R+1,B=0,O=0,J=new G;for(let ft=0;ft<D;ft++){let ct=ft*T-A;for(let mt=0;mt<F;mt++){let Tt=mt*b-S;J[x]=Tt*y,J[p]=ct*v,J[m]=C,l.push(J.x,J.y,J.z),J[x]=0,J[p]=0,J[m]=_>0?1:-1,h.push(J.x,J.y,J.z),f.push(mt/w),f.push(1-ft/R),B+=1}}for(let ft=0;ft<R;ft++)for(let ct=0;ct<w;ct++){let mt=u+ct+F*ft,Tt=u+ct+F*(ft+1),nt=u+(ct+1)+F*(ft+1),pt=u+(ct+1)+F*ft;c.push(mt,Tt,pt),c.push(Tt,nt,pt),O+=6}a.addGroup(d,O,k),d+=O,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ks(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Qe(s){let t={};for(let e=0;e<s.length;e++){let n=ks(s[e]);for(let i in n)t[i]=n[i]}return t}function Tm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function rd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var Am={clone:ks,merge:Qe},Em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends pn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Em,this.fragmentShader=Rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=Tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},qo=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xi=new G,Xu=new Nt,qu=new Nt,Pe=class extends qo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,Xu,qu),e.subVectors(qu,Xu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ms=-90,gs=1,dl=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Pe(ms,gs,t,e);i.layers=this.layers,this.add(i);let r=new Pe(ms,gs,t,e);r.layers=this.layers,this.add(r);let o=new Pe(ms,gs,t,e);o.layers=this.layers,this.add(o);let a=new Pe(ms,gs,t,e);a.layers=this.layers,this.add(a);let c=new Pe(ms,gs,t,e);c.layers=this.layers,this.add(c);let l=new Pe(ms,gs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Yo=class extends De{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Rs,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pl=class extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Yo(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:We}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new wr(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:vi});r.uniforms.tEquirect.value=e;let o=new oe(i,r),a=e.minFilter;return e.minFilter===nn&&(e.minFilter=We),new dl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},uc=new G,Cm=new G,Pm=new $t,jn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=uc.subVectors(n,e).cross(Cm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(uc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Pm.getNormalMatrix(t),i=this.coplanarPoint(uc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ki=new tn,yo=new G,Sr=class{constructor(t=new jn,e=new jn,n=new jn,i=new jn,r=new jn,o=new jn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],f=i[6],u=i[7],d=i[8],g=i[9],x=i[10],p=i[11],m=i[12],y=i[13],v=i[14],M=i[15];if(n[0].setComponents(c-r,u-l,p-d,M-m).normalize(),n[1].setComponents(c+r,u+l,p+d,M+m).normalize(),n[2].setComponents(c+o,u+h,p+g,M+y).normalize(),n[3].setComponents(c-o,u-h,p-g,M-y).normalize(),n[4].setComponents(c-a,u-f,p-x,M-v).normalize(),e===ti)n[5].setComponents(c+a,u+f,p+x,M+v).normalize();else if(e===Ho)n[5].setComponents(a,f,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){return ki.center.set(0,0,0),ki.radius=.7071067811865476,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(yo.x=i.normal.x>0?t.max.x:t.min.x,yo.y=i.normal.y>0?t.max.y:t.min.y,yo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function od(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Im(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Os=class s extends ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,f=t/a,u=e/c,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let y=m*u-o;for(let v=0;v<l;v++){let M=v*f-r;g.push(M,-y,0),x.push(0,0,1),p.push(v/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let v=y+l*m,M=y+l*(m+1),L=y+1+l*(m+1),_=y+1+l*m;d.push(v,M,_),d.push(M,L,_)}this.setIndex(d),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nm=`#ifdef USE_ALPHAHASH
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
#endif`,Um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Om=`#ifdef USE_AOMAP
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
#endif`,Fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bm=`#ifdef USE_BATCHING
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
#endif`,Hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xm=`#ifdef USE_IRIDESCENCE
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
#endif`,qm=`#ifdef USE_BUMPMAP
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,e0=`#define PI 3.141592653589793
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
} // validated`,n0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,i0=`vec3 transformedNormal = objectNormal;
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
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c0="gl_FragColor = linearToOutputTexel( gl_FragColor );",l0=`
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
}`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_0=`#ifdef USE_GRADIENTMAP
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
}`,v0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w0=`uniform bool receiveShadow;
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
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,T0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C0=`PhysicalMaterial material;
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
#endif`,P0=`struct PhysicalMaterial {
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
}`,I0=`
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H0=`#if defined( USE_POINTS_UV )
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
#endif`,V0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,q0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tg=`#ifdef USE_NORMALMAP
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
#endif`,eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gg=`float getShadowMask() {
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
}`,xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,_g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,Mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lg=`uniform sampler2D t2D;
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`#include <common>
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
}`,Og=`#if DEPTH_PACKING == 3200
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
}`,Fg=`#define DISTANCE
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
}`,Bg=`#define DISTANCE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`uniform float scale;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#define LAMBERT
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
}`,Kg=`#define LAMBERT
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
}`,Zg=`#define MATCAP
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
}`,$g=`#define MATCAP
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
}`,Jg=`#define NORMAL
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
}`,jg=`#define NORMAL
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
}`,Qg=`#define PHONG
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
}`,tx=`#define PHONG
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
}`,ex=`#define STANDARD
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
}`,nx=`#define STANDARD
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
}`,ix=`#define TOON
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
}`,sx=`#define TOON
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
}`,rx=`uniform float size;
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,cx=`uniform vec3 color;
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
}`,lx=`uniform float rotation;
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
}`,hx=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Lm,alphahash_pars_fragment:Nm,alphamap_fragment:Um,alphamap_pars_fragment:Dm,alphatest_fragment:zm,alphatest_pars_fragment:km,aomap_fragment:Om,aomap_pars_fragment:Fm,batching_pars_vertex:Bm,batching_vertex:Hm,begin_vertex:Vm,beginnormal_vertex:Gm,bsdfs:Wm,iridescence_fragment:Xm,bumpmap_pars_fragment:qm,clipping_planes_fragment:Ym,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:$m,color_fragment:Jm,color_pars_fragment:jm,color_pars_vertex:Qm,color_vertex:t0,common:e0,cube_uv_reflection_fragment:n0,defaultnormal_vertex:i0,displacementmap_pars_vertex:s0,displacementmap_vertex:r0,emissivemap_fragment:o0,emissivemap_pars_fragment:a0,colorspace_fragment:c0,colorspace_pars_fragment:l0,envmap_fragment:h0,envmap_common_pars_fragment:u0,envmap_pars_fragment:f0,envmap_pars_vertex:d0,envmap_physical_pars_fragment:S0,envmap_vertex:p0,fog_vertex:m0,fog_pars_vertex:g0,fog_fragment:x0,fog_pars_fragment:y0,gradientmap_pars_fragment:_0,lightmap_pars_fragment:v0,lights_lambert_fragment:M0,lights_lambert_pars_fragment:b0,lights_pars_begin:w0,lights_toon_fragment:T0,lights_toon_pars_fragment:A0,lights_phong_fragment:E0,lights_phong_pars_fragment:R0,lights_physical_fragment:C0,lights_physical_pars_fragment:P0,lights_fragment_begin:I0,lights_fragment_maps:L0,lights_fragment_end:N0,logdepthbuf_fragment:U0,logdepthbuf_pars_fragment:D0,logdepthbuf_pars_vertex:z0,logdepthbuf_vertex:k0,map_fragment:O0,map_pars_fragment:F0,map_particle_fragment:B0,map_particle_pars_fragment:H0,metalnessmap_fragment:V0,metalnessmap_pars_fragment:G0,morphinstance_vertex:W0,morphcolor_vertex:X0,morphnormal_vertex:q0,morphtarget_pars_vertex:Y0,morphtarget_vertex:K0,normal_fragment_begin:Z0,normal_fragment_maps:$0,normal_pars_fragment:J0,normal_pars_vertex:j0,normal_vertex:Q0,normalmap_pars_fragment:tg,clearcoat_normal_fragment_begin:eg,clearcoat_normal_fragment_maps:ng,clearcoat_pars_fragment:ig,iridescence_pars_fragment:sg,opaque_fragment:rg,packing:og,premultiplied_alpha_fragment:ag,project_vertex:cg,dithering_fragment:lg,dithering_pars_fragment:hg,roughnessmap_fragment:ug,roughnessmap_pars_fragment:fg,shadowmap_pars_fragment:dg,shadowmap_pars_vertex:pg,shadowmap_vertex:mg,shadowmask_pars_fragment:gg,skinbase_vertex:xg,skinning_pars_vertex:yg,skinning_vertex:_g,skinnormal_vertex:vg,specularmap_fragment:Mg,specularmap_pars_fragment:bg,tonemapping_fragment:wg,tonemapping_pars_fragment:Sg,transmission_fragment:Tg,transmission_pars_fragment:Ag,uv_pars_fragment:Eg,uv_pars_vertex:Rg,uv_vertex:Cg,worldpos_vertex:Pg,background_vert:Ig,background_frag:Lg,backgroundCube_vert:Ng,backgroundCube_frag:Ug,cube_vert:Dg,cube_frag:zg,depth_vert:kg,depth_frag:Og,distanceRGBA_vert:Fg,distanceRGBA_frag:Bg,equirect_vert:Hg,equirect_frag:Vg,linedashed_vert:Gg,linedashed_frag:Wg,meshbasic_vert:Xg,meshbasic_frag:qg,meshlambert_vert:Yg,meshlambert_frag:Kg,meshmatcap_vert:Zg,meshmatcap_frag:$g,meshnormal_vert:Jg,meshnormal_frag:jg,meshphong_vert:Qg,meshphong_frag:tx,meshphysical_vert:ex,meshphysical_frag:nx,meshtoon_vert:ix,meshtoon_frag:sx,points_vert:rx,points_frag:ox,shadow_vert:ax,shadow_frag:cx,sprite_vert:lx,sprite_frag:hx},Rt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},kn={basic:{uniforms:Qe([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Qe([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Qe([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Qe([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Qe([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Qe([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Qe([Rt.points,Rt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Qe([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Qe([Rt.common,Rt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Qe([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Qe([Rt.sprite,Rt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Qe([Rt.common,Rt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Qe([Rt.lights,Rt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};kn.physical={uniforms:Qe([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var _o={r:0,b:0,g:0},Oi=new Mn,ux=new qt;function fx(s,t,e,n,i,r,o){let a=new Ft(0),c=r===!0?0:1,l,h,f=null,u=0,d=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,M=g(y);M===null?m(a,c):M&&M.isColor&&(m(M,1),v=!0);let L=s.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(y,v){let M=g(v);M&&(M.isCubeTexture||M.mapping===xa)?(h===void 0&&(h=new oe(new wr(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:ks(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,_,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Oi.copy(v.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ux.makeRotationFromEuler(Oi)),h.material.toneMapped=se.getTransfer(M.colorSpace)!==ve,(f!==M||u!==M.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,f=M,u=M.version,d=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new oe(new Os(2,2),new Ce({name:"BackgroundMaterial",uniforms:ks(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=se.getTransfer(M.colorSpace)!==ve,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,f=M,u=M.version,d=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,v){y.getRGB(_o,rd(s)),n.buffers.color.setClear(_o.r,_o.g,_o.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:x,addToRenderList:p}}function dx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,o=!1;function a(b,T,S,A,C){let F=!1,D=f(A,S,T);r!==D&&(r=D,l(r.object)),F=d(b,A,S,C),F&&g(b,A,S,C),C!==null&&t.update(C,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,M(b,T,S,A),C!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function f(b,T,S){let A=S.wireframe===!0,C=n[b.id];C===void 0&&(C={},n[b.id]=C);let F=C[T.id];F===void 0&&(F={},C[T.id]=F);let D=F[A];return D===void 0&&(D=u(c()),F[A]=D),D}function u(b){let T=[],S=[],A=[];for(let C=0;C<e;C++)T[C]=0,S[C]=0,A[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:S,attributeDivisors:A,object:b,attributes:{},index:null}}function d(b,T,S,A){let C=r.attributes,F=T.attributes,D=0,B=S.getAttributes();for(let O in B)if(B[O].location>=0){let ft=C[O],ct=F[O];if(ct===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(ct=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(ct=b.instanceColor)),ft===void 0||ft.attribute!==ct||ct&&ft.data!==ct.data)return!0;D++}return r.attributesNum!==D||r.index!==A}function g(b,T,S,A){let C={},F=T.attributes,D=0,B=S.getAttributes();for(let O in B)if(B[O].location>=0){let ft=F[O];ft===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(ft=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(ft=b.instanceColor));let ct={};ct.attribute=ft,ft&&ft.data&&(ct.data=ft.data),C[O]=ct,D++}r.attributes=C,r.attributesNum=D,r.index=A}function x(){let b=r.newAttributes;for(let T=0,S=b.length;T<S;T++)b[T]=0}function p(b){m(b,0)}function m(b,T){let S=r.newAttributes,A=r.enabledAttributes,C=r.attributeDivisors;S[b]=1,A[b]===0&&(s.enableVertexAttribArray(b),A[b]=1),C[b]!==T&&(s.vertexAttribDivisor(b,T),C[b]=T)}function y(){let b=r.newAttributes,T=r.enabledAttributes;for(let S=0,A=T.length;S<A;S++)T[S]!==b[S]&&(s.disableVertexAttribArray(S),T[S]=0)}function v(b,T,S,A,C,F,D){D===!0?s.vertexAttribIPointer(b,T,S,C,F):s.vertexAttribPointer(b,T,S,A,C,F)}function M(b,T,S,A){x();let C=A.attributes,F=S.getAttributes(),D=T.defaultAttributeValues;for(let B in F){let O=F[B];if(O.location>=0){let J=C[B];if(J===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),J!==void 0){let ft=J.normalized,ct=J.itemSize,mt=t.get(J);if(mt===void 0)continue;let Tt=mt.buffer,nt=mt.type,pt=mt.bytesPerElement,vt=nt===s.INT||nt===s.UNSIGNED_INT||J.gpuType===Zl;if(J.isInterleavedBufferAttribute){let lt=J.data,bt=lt.stride,wt=J.offset;if(lt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<O.locationSize;Ct++)m(O.location+Ct,lt.meshPerAttribute);b.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ct=0;Ct<O.locationSize;Ct++)p(O.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,Tt);for(let Ct=0;Ct<O.locationSize;Ct++)v(O.location+Ct,ct/O.locationSize,nt,ft,bt*pt,(wt+ct/O.locationSize*Ct)*pt,vt)}else{if(J.isInstancedBufferAttribute){for(let lt=0;lt<O.locationSize;lt++)m(O.location+lt,J.meshPerAttribute);b.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let lt=0;lt<O.locationSize;lt++)p(O.location+lt);s.bindBuffer(s.ARRAY_BUFFER,Tt);for(let lt=0;lt<O.locationSize;lt++)v(O.location+lt,ct/O.locationSize,nt,ft,ct*pt,ct/O.locationSize*lt*pt,vt)}}else if(D!==void 0){let ft=D[B];if(ft!==void 0)switch(ft.length){case 2:s.vertexAttrib2fv(O.location,ft);break;case 3:s.vertexAttrib3fv(O.location,ft);break;case 4:s.vertexAttrib4fv(O.location,ft);break;default:s.vertexAttrib1fv(O.location,ft)}}}}y()}function L(){R();for(let b in n){let T=n[b];for(let S in T){let A=T[S];for(let C in A)h(A[C].object),delete A[C];delete T[S]}delete n[b]}}function _(b){if(n[b.id]===void 0)return;let T=n[b.id];for(let S in T){let A=T[S];for(let C in A)h(A[C].object),delete A[C];delete T[S]}delete n[b.id]}function w(b){for(let T in n){let S=n[T];if(S[b.id]===void 0)continue;let A=S[b.id];for(let C in A)h(A[C].object),delete A[C];delete S[b.id]}}function R(){k(),o=!0,r!==i&&(r=i,l(r.object))}function k(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:k,dispose:L,releaseStatesOfGeometry:_,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function px(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(s.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x];for(let x=0;x<u.length;x++)e.update(g,n,u[x])}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function mx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==sn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===kr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==ni&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Nn&&!R)}function c(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){let w=t.get("EXT_clip_control");w.clipControlEXT(w.LOWER_LEFT_EXT,w.ZERO_TO_ONE_EXT)}let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,_=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:L,maxSamples:_}}function gx(s){let t=this,e=null,n=0,i=!1,r=!1,o=new jn,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,m=s.get(f);if(!i||g===null||g.length===0||r&&!p)r?h(null):l();else{let y=r?0:n,v=y*4,M=m.clippingState||null;c.value=M,M=h(g,u,v,d);for(let L=0;L!==v;++L)M[L]=e[L];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=d+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,M=d;v!==x;++v,M+=4)o.copy(f[v]).applyMatrix4(y,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function xx(s){let t=new WeakMap;function e(o,a){return a===Dc?o.mapping=Rs:a===zc&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Dc||a===zc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new pl(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Fs=class extends qo{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vs=4,Yu=[.125,.215,.35,.446,.526,.582],Gi=20,fc=new Fs,Ku=new Ft,dc=null,pc=0,mc=0,gc=!1,Bi=(1+Math.sqrt(5))/2,xs=1/Bi,Zu=[new G(-Bi,xs,0),new G(Bi,xs,0),new G(-xs,0,Bi),new G(xs,0,Bi),new G(0,Bi,-xs),new G(0,Bi,xs),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Bs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){dc=this._renderer.getRenderTarget(),pc=this._renderer.getActiveCubeFace(),mc=this._renderer.getActiveMipmapLevel(),gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(dc,pc,mc),this._renderer.xr.enabled=gc,t.scissorTest=!1,vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dc=this._renderer.getRenderTarget(),pc=this._renderer.getActiveCubeFace(),mc=this._renderer.getActiveMipmapLevel(),gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:We,minFilter:We,generateMipmaps:!1,type:kr,format:sn,colorSpace:ze,depthBuffer:!1},i=$u(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$u(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yx(r)),this._blurMaterial=_x(r,t,e)}return i}_compileMaterial(t){let e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,fc)}_sceneToCubeUV(t,e,n,i){let a=new Pe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Ku),h.toneMapping=Mi,h.autoClear=!1;let d=new on({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),g=new oe(new wr,d),x=!1,p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,x=!0):(d.color.copy(Ku),x=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):y===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let v=this._cubeSize;vo(i,y*v,m>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Rs||t.mapping===Cs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ju());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;vo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,fc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zu[(i-r-1)%Zu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new oe(this._lodPlanes[i],l),u=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Gi-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):Gi;p>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Gi}`);let m=[],y=0;for(let w=0;w<Gi;++w){let R=w/x,k=Math.exp(-R*R/2);m.push(k),w===0?y+=k:w<p&&(y+=2*k)}for(let w=0;w<m.length;w++)m[w]=m[w]/y;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-n;let M=this._sizeLods[i],L=3*M*(i>v-vs?i-v+vs:0),_=4*(this._cubeSize-M);vo(e,L,_,3*M,2*M),c.setRenderTarget(e),c.render(f,fc)}};function yx(s){let t=[],e=[],n=[],i=s,r=s-vs+1+Yu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-vs?c=Yu[o-s+vs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,x=3,p=2,m=1,y=new Float32Array(x*g*d),v=new Float32Array(p*g*d),M=new Float32Array(m*g*d);for(let _=0;_<d;_++){let w=_%3*2/3-1,R=_>2?0:-1,k=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];y.set(k,x*g*_),v.set(u,p*g*_);let b=[_,_,_,_,_,_];M.set(b,m*g*_)}let L=new ae;L.setAttribute("position",new Qt(y,x)),L.setAttribute("uv",new Qt(v,p)),L.setAttribute("faceIndex",new Qt(M,m)),t.push(L),i>vs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $u(s,t,e){let n=new ii(s,t,e);return n.texture.mapping=xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function _x(s,t,e){let n=new Float32Array(Gi),i=new G(0,1,0);return new Ce({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:sh(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Ju(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sh(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function ju(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function sh(){return`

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
	`}function vx(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Dc||c===zc,h=c===Rs||c===Cs;if(l||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Bs(s)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Bs(s)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Mx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ko("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function bx(s,t,e,n){let i={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)t.remove(x[p])}u.removeEventListener("dispose",o),delete i[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let g in u)t.update(u[g],s.ARRAY_BUFFER);let d=f.morphAttributes;for(let g in d){let x=d[g];for(let p=0,m=x.length;p<m;p++)t.update(x[p],s.ARRAY_BUFFER)}}function l(f){let u=[],d=f.index,g=f.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,M=y.length;v<M;v+=3){let L=y[v+0],_=y[v+1],w=y[v+2];u.push(L,_,_,w,w,L)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,M=y.length/3-1;v<M;v+=3){let L=v+0,_=v+1,w=v+2;u.push(L,_,_,w,w,L)}}else return;let p=new(id(u)?Xo:Wo)(u,1);p.version=x;let m=r.get(f);m&&t.remove(m),r.set(f,p)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function wx(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){s.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,u*o,g),e.update(d,n,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function f(u,d,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)l(u[m]/o,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,x,0,g);let m=0;for(let y=0;y<g;y++)m+=d[y];for(let y=0;y<x.length;y++)e.update(m,n,x[y])}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Sx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Tx(s,t,e){let n=new WeakMap,i=new re;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let k=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",k)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let M=a.attributes.position.count*v,L=1;M>t.maxTextureSize&&(L=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let _=new Float32Array(M*L*4*f),w=new Ds(_,M,L,f);w.type=Nn,w.needsUpdate=!0;let R=v*4;for(let b=0;b<f;b++){let T=p[b],S=m[b],A=y[b],C=M*L*4*b;for(let F=0;F<T.count;F++){let D=F*R;d===!0&&(i.fromBufferAttribute(T,F),_[C+D+0]=i.x,_[C+D+1]=i.y,_[C+D+2]=i.z,_[C+D+3]=0),g===!0&&(i.fromBufferAttribute(S,F),_[C+D+4]=i.x,_[C+D+5]=i.y,_[C+D+6]=i.z,_[C+D+7]=0),x===!0&&(i.fromBufferAttribute(A,F),_[C+D+8]=i.x,_[C+D+9]=i.y,_[C+D+10]=i.z,_[C+D+11]=A.itemSize===4?i.w:1)}}u={count:f,texture:w,size:new Nt(M,L)},n.set(a,u),a.addEventListener("dispose",k)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Ax(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(i.get(f)!==l&&(t.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return f}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Ko=class extends De{constructor(t,e,n,i,r,o,a,c,l,h=ws){if(h!==ws&&h!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ws&&(n=Wi),n===void 0&&h===Is&&(n=Ps),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Xe,this.minFilter=c!==void 0?c:Xe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ad=new De,Qu=new Ko(1,1),cd=new Ds,ld=new fl,hd=new Yo,tf=[],ef=[],nf=new Float32Array(16),sf=new Float32Array(9),rf=new Float32Array(4);function Ks(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=tf[i];if(r===void 0&&(r=new Float32Array(i),tf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ie(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function va(s,t){let e=ef[t];e===void 0&&(e=new Int32Array(t),ef[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Ex(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Rx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function Cx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function Px(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function Ix(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;rf.set(n),s.uniformMatrix2fv(this.addr,!1,rf),Le(e,n)}}function Lx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;sf.set(n),s.uniformMatrix3fv(this.addr,!1,sf),Le(e,n)}}function Nx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;nf.set(n),s.uniformMatrix4fv(this.addr,!1,nf),Le(e,n)}}function Ux(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Dx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function zx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function kx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function Ox(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Fx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function Bx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function Hx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function Vx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Qu.compareFunction=td,r=Qu):r=ad,e.setTexture2D(t||r,i)}function Gx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ld,i)}function Wx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||hd,i)}function Xx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||cd,i)}function qx(s){switch(s){case 5126:return Ex;case 35664:return Rx;case 35665:return Cx;case 35666:return Px;case 35674:return Ix;case 35675:return Lx;case 35676:return Nx;case 5124:case 35670:return Ux;case 35667:case 35671:return Dx;case 35668:case 35672:return zx;case 35669:case 35673:return kx;case 5125:return Ox;case 36294:return Fx;case 36295:return Bx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return Xx}}function Yx(s,t){s.uniform1fv(this.addr,t)}function Kx(s,t){let e=Ks(t,this.size,2);s.uniform2fv(this.addr,e)}function Zx(s,t){let e=Ks(t,this.size,3);s.uniform3fv(this.addr,e)}function $x(s,t){let e=Ks(t,this.size,4);s.uniform4fv(this.addr,e)}function Jx(s,t){let e=Ks(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function jx(s,t){let e=Ks(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Qx(s,t){let e=Ks(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function t1(s,t){s.uniform1iv(this.addr,t)}function e1(s,t){s.uniform2iv(this.addr,t)}function n1(s,t){s.uniform3iv(this.addr,t)}function i1(s,t){s.uniform4iv(this.addr,t)}function s1(s,t){s.uniform1uiv(this.addr,t)}function r1(s,t){s.uniform2uiv(this.addr,t)}function o1(s,t){s.uniform3uiv(this.addr,t)}function a1(s,t){s.uniform4uiv(this.addr,t)}function c1(s,t,e){let n=this.cache,i=t.length,r=va(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||ad,r[o])}function l1(s,t,e){let n=this.cache,i=t.length,r=va(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||ld,r[o])}function h1(s,t,e){let n=this.cache,i=t.length,r=va(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||hd,r[o])}function u1(s,t,e){let n=this.cache,i=t.length,r=va(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||cd,r[o])}function f1(s){switch(s){case 5126:return Yx;case 35664:return Kx;case 35665:return Zx;case 35666:return $x;case 35674:return Jx;case 35675:return jx;case 35676:return Qx;case 5124:case 35670:return t1;case 35667:case 35671:return e1;case 35668:case 35672:return n1;case 35669:case 35673:return i1;case 5125:return s1;case 36294:return r1;case 36295:return o1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return h1;case 36289:case 36303:case 36311:case 36292:return u1}}var ml=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qx(e.type)}},gl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f1(e.type)}},xl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},xc=/(\w+)(\])?(\[|\.)?/g;function of(s,t){s.seq.push(t),s.map[t.id]=t}function d1(s,t,e){let n=s.name,i=n.length;for(xc.lastIndex=0;;){let r=xc.exec(n),o=xc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){of(e,l===void 0?new ml(a,s,t):new gl(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new xl(a),of(e,f)),e=f}}}var Ts=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);d1(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function af(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var p1=37297,m1=0;function g1(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function x1(s){let t=se.getPrimaries(se.workingColorSpace),e=se.getPrimaries(s),n;switch(t===e?n="":t===Bo&&e===Fo?n="LinearDisplayP3ToLinearSRGB":t===Fo&&e===Bo&&(n="LinearSRGBToLinearDisplayP3"),s){case ze:case _a:return[n,"LinearTransferOETF"];case Ve:case nh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function cf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+g1(s.getShaderSource(t),o)}else return i}function y1(s,t){let e=x1(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function _1(s,t){let e;switch(t){case Rp:e="Linear";break;case Cp:e="Reinhard";break;case Pp:e="Cineon";break;case zr:e="ACESFilmic";break;case Lp:e="AgX";break;case Np:e="Neutral";break;case Ip:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mo=new G;function v1(){se.getLuminanceCoefficients(Mo);let s=Mo.x.toFixed(4),t=Mo.y.toFixed(4),e=Mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function b1(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function w1(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function fr(s){return s!==""}function lf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S1=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(s){return s.replace(S1,A1)}var T1=new Map;function A1(s,t){let e=te[t];if(e===void 0){let n=T1.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yl(e)}var E1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uf(s){return s.replace(E1,R1)}function R1(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ff(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function C1(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Bf?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Yl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function P1(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Rs:case Cs:t="ENVMAP_TYPE_CUBE";break;case xa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I1(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Cs:t="ENVMAP_MODE_REFRACTION";break}return t}function L1(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Hf:t="ENVMAP_BLENDING_MULTIPLY";break;case Ap:t="ENVMAP_BLENDING_MIX";break;case Ep:t="ENVMAP_BLENDING_ADD";break}return t}function N1(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function U1(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=C1(e),l=P1(e),h=I1(e),f=L1(e),u=N1(e),d=M1(e),g=b1(r),x=i.createProgram(),p,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fr).join(`
`),m.length>0&&(m+=`
`)):(p=[ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),m=[ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?te.tonemapping_pars_fragment:"",e.toneMapping!==Mi?_1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,y1("linearToOutputTexel",e.outputColorSpace),v1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),o=yl(o),o=lf(o,e),o=hf(o,e),a=yl(a),a=lf(a,e),a=hf(a,e),o=uf(o),a=uf(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=y+p+o,M=y+m+a,L=af(i,i.VERTEX_SHADER,v),_=af(i,i.FRAGMENT_SHADER,M);i.attachShader(x,L),i.attachShader(x,_),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function w(T){if(s.debug.checkShaderErrors){let S=i.getProgramInfoLog(x).trim(),A=i.getShaderInfoLog(L).trim(),C=i.getShaderInfoLog(_).trim(),F=!0,D=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,L,_);else{let B=cf(i,L,"vertex"),O=cf(i,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+S+`
`+B+`
`+O)}else S!==""?console.warn("THREE.WebGLProgram: Program Info Log:",S):(A===""||C==="")&&(D=!1);D&&(T.diagnostics={runnable:F,programLog:S,vertexShader:{log:A,prefix:p},fragmentShader:{log:C,prefix:m}})}i.deleteShader(L),i.deleteShader(_),R=new Ts(i,x),k=w1(i,x)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let k;this.getAttributes=function(){return k===void 0&&w(this),k};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,p1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=_,this}var D1=0,_l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vl(t),e.set(t,n)),n}},vl=class{constructor(t){this.id=D1++,this.code=t,this.usedTimes=0}};function z1(s,t,e,n,i,r,o){let a=new Go,c=new _l,l=new Set,h=[],f=i.logarithmicDepthBuffer,u=i.reverseDepthBuffer,d=i.vertexTextures,g=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,T,S,A,C){let F=A.fog,D=C.geometry,B=b.isMeshStandardMaterial?A.environment:null,O=(b.isMeshStandardMaterial?e:t).get(b.envMap||B),J=O&&O.mapping===xa?O.image.height:null,ft=x[b.type];b.precision!==null&&(g=i.getMaxPrecision(b.precision),g!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));let ct=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,mt=ct!==void 0?ct.length:0,Tt=0;D.morphAttributes.position!==void 0&&(Tt=1),D.morphAttributes.normal!==void 0&&(Tt=2),D.morphAttributes.color!==void 0&&(Tt=3);let nt,pt,vt,lt;if(ft){let xe=kn[ft];nt=xe.vertexShader,pt=xe.fragmentShader}else nt=b.vertexShader,pt=b.fragmentShader,c.update(b),vt=c.getVertexShaderID(b),lt=c.getFragmentShaderID(b);let bt=s.getRenderTarget(),wt=C.isInstancedMesh===!0,Ct=C.isBatchedMesh===!0,Xt=!!b.map,Vt=!!b.matcap,V=!!O,jt=!!b.aoMap,U=!!b.lightMap,$=!!b.bumpMap,j=!!b.normalMap,Q=!!b.displacementMap,tt=!!b.emissiveMap,I=!!b.metalnessMap,E=!!b.roughnessMap,H=b.anisotropy>0,q=b.clearcoat>0,ht=b.dispersion>0,ot=b.iridescence>0,At=b.sheen>0,_t=b.transmission>0,st=H&&!!b.anisotropyMap,Lt=q&&!!b.clearcoatMap,gt=q&&!!b.clearcoatNormalMap,xt=q&&!!b.clearcoatRoughnessMap,Pt=ot&&!!b.iridescenceMap,zt=ot&&!!b.iridescenceThicknessMap,Et=At&&!!b.sheenColorMap,Zt=At&&!!b.sheenRoughnessMap,Wt=!!b.specularMap,ut=!!b.specularColorMap,z=!!b.specularIntensityMap,X=_t&&!!b.transmissionMap,W=_t&&!!b.thicknessMap,Y=!!b.gradientMap,it=!!b.alphaMap,dt=b.alphaTest>0,Mt=!!b.alphaHash,ie=!!b.extensions,fe=Mi;b.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(fe=s.toneMapping);let Jt={shaderID:ft,shaderType:b.type,shaderName:b.name,vertexShader:nt,fragmentShader:pt,defines:b.defines,customVertexShaderID:vt,customFragmentShaderID:lt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:Ct,batchingColor:Ct&&C._colorsTexture!==null,instancing:wt,instancingColor:wt&&C.instanceColor!==null,instancingMorph:wt&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:bt===null?s.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:ze,alphaToCoverage:!!b.alphaToCoverage,map:Xt,matcap:Vt,envMap:V,envMapMode:V&&O.mapping,envMapCubeUVHeight:J,aoMap:jt,lightMap:U,bumpMap:$,normalMap:j,displacementMap:d&&Q,emissiveMap:tt,normalMapObjectSpace:j&&b.normalMapType===Op,normalMapTangentSpace:j&&b.normalMapType===Qf,metalnessMap:I,roughnessMap:E,anisotropy:H,anisotropyMap:st,clearcoat:q,clearcoatMap:Lt,clearcoatNormalMap:gt,clearcoatRoughnessMap:xt,dispersion:ht,iridescence:ot,iridescenceMap:Pt,iridescenceThicknessMap:zt,sheen:At,sheenColorMap:Et,sheenRoughnessMap:Zt,specularMap:Wt,specularColorMap:ut,specularIntensityMap:z,transmission:_t,transmissionMap:X,thicknessMap:W,gradientMap:Y,opaque:b.transparent===!1&&b.blending===bs&&b.alphaToCoverage===!1,alphaMap:it,alphaTest:dt,alphaHash:Mt,combine:b.combine,mapUv:Xt&&p(b.map.channel),aoMapUv:jt&&p(b.aoMap.channel),lightMapUv:U&&p(b.lightMap.channel),bumpMapUv:$&&p(b.bumpMap.channel),normalMapUv:j&&p(b.normalMap.channel),displacementMapUv:Q&&p(b.displacementMap.channel),emissiveMapUv:tt&&p(b.emissiveMap.channel),metalnessMapUv:I&&p(b.metalnessMap.channel),roughnessMapUv:E&&p(b.roughnessMap.channel),anisotropyMapUv:st&&p(b.anisotropyMap.channel),clearcoatMapUv:Lt&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:gt&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&p(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&p(b.sheenRoughnessMap.channel),specularMapUv:Wt&&p(b.specularMap.channel),specularColorMapUv:ut&&p(b.specularColorMap.channel),specularIntensityMapUv:z&&p(b.specularIntensityMap.channel),transmissionMapUv:X&&p(b.transmissionMap.channel),thicknessMapUv:W&&p(b.thicknessMap.channel),alphaMapUv:it&&p(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(j||H),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(Xt||it),fog:!!F,useFog:b.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:u,skinning:C.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Tt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&S.length>0,shadowMapType:s.shadowMap.type,toneMapping:fe,decodeVideoTexture:Xt&&b.map.isVideoTexture===!0&&se.getTransfer(b.map.colorSpace)===ve,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ge,flipSided:b.side===Ye,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ie&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&b.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function y(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let S in b.defines)T.push(S),T.push(b.defines[S]);return b.isRawShaderMaterial===!1&&(v(T,b),M(T,b),T.push(s.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function v(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function M(b,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reverseDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.alphaToCoverage&&a.enable(20),b.push(a.mask)}function L(b){let T=x[b.type],S;if(T){let A=kn[T];S=Am.clone(A.uniforms)}else S=b.uniforms;return S}function _(b,T){let S;for(let A=0,C=h.length;A<C;A++){let F=h[A];if(F.cacheKey===T){S=F,++S.usedTimes;break}}return S===void 0&&(S=new U1(s,T,b,r),h.push(S)),S}function w(b){if(--b.usedTimes===0){let T=h.indexOf(b);h[T]=h[h.length-1],h.pop(),b.destroy()}}function R(b){c.remove(b)}function k(){c.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:L,acquireProgram:_,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:k}}function k1(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function O1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function df(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function pf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(f,u,d,g,x,p){let m=s[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:p},s[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=x,m.group=p),t++,m}function a(f,u,d,g,x,p){let m=o(f,u,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function c(f,u,d,g,x,p){let m=o(f,u,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function l(f,u){e.length>1&&e.sort(f||O1),n.length>1&&n.sort(u||df),i.length>1&&i.sort(u||df)}function h(){for(let f=t,u=s.length;f<u;f++){let d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function F1(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new pf,s.set(n,[o])):i>=r.length?(o=new pf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function B1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new Ft};break;case"SpotLight":e={position:new G,direction:new G,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new G,halfWidth:new G,halfHeight:new G};break}return s[t.id]=e,e}}}function H1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var V1=0;function G1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function W1(s){let t=new B1,e=H1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let i=new G,r=new qt,o=new qt;function a(l){let h=0,f=0,u=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,y=0,v=0,M=0,L=0,_=0,w=0;l.sort(G1);for(let k=0,b=l.length;k<b;k++){let T=l[k],S=T.color,A=T.intensity,C=T.distance,F=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=S.r*A,f+=S.g*A,u+=S.b*A;else if(T.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(T.sh.coefficients[D],A);w++}else if(T.isDirectionalLight){let D=t.get(T);if(D.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let B=T.shadow,O=e.get(T);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=T.shadow.matrix,y++}n.directional[d]=D,d++}else if(T.isSpotLight){let D=t.get(T);D.position.setFromMatrixPosition(T.matrixWorld),D.color.copy(S).multiplyScalar(A),D.distance=C,D.coneCos=Math.cos(T.angle),D.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),D.decay=T.decay,n.spot[x]=D;let B=T.shadow;if(T.map&&(n.spotLightMap[L]=T.map,L++,B.updateMatrices(T),T.castShadow&&_++),n.spotLightMatrix[x]=B.matrix,T.castShadow){let O=e.get(T);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=F,M++}x++}else if(T.isRectAreaLight){let D=t.get(T);D.color.copy(S).multiplyScalar(A),D.halfWidth.set(T.width*.5,0,0),D.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=D,p++}else if(T.isPointLight){let D=t.get(T);if(D.color.copy(T.color).multiplyScalar(T.intensity),D.distance=T.distance,D.decay=T.decay,T.castShadow){let B=T.shadow,O=e.get(T);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,O.shadowCameraNear=B.camera.near,O.shadowCameraFar=B.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=T.shadow.matrix,v++}n.point[g]=D,g++}else if(T.isHemisphereLight){let D=t.get(T);D.skyColor.copy(T.color).multiplyScalar(A),D.groundColor.copy(T.groundColor).multiplyScalar(A),n.hemi[m]=D,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==M||R.numSpotMaps!==L||R.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+L-_,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=w,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=M,R.numSpotMaps=L,R.numLightProbes=w,n.version=V1++)}function c(l,h){let f=0,u=0,d=0,g=0,x=0,p=h.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let v=l[m];if(v.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),f++}else if(v.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),d++}else if(v.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),u++}else if(v.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function mf(s){let t=new W1(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function X1(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new mf(s),t.set(i,[a])):r>=o.length?(a=new mf(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ml=class extends pn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bl=class extends pn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},q1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y1=`uniform sampler2D shadow_pass;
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
}`;function K1(s,t,e){let n=new Sr,i=new Nt,r=new Nt,o=new re,a=new Ml({depthPacking:kp}),c=new bl,l={},h=e.maxTextureSize,f={[vn]:Ye,[Ye]:vn,[Ge]:Ge},u=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:q1,fragmentShader:Y1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new ae;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new oe(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bf;let m=this.type;this.render=function(_,w,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||_.length===0)return;let k=s.getRenderTarget(),b=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),S=s.state;S.setBlending(vi),S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let A=m!==Jn&&this.type===Jn,C=m===Jn&&this.type!==Jn;for(let F=0,D=_.length;F<D;F++){let B=_[F],O=B.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let J=O.getFrameExtents();if(i.multiply(J),r.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/J.x),i.x=r.x*J.x,O.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/J.y),i.y=r.y*J.y,O.mapSize.y=r.y)),O.map===null||A===!0||C===!0){let ct=this.type!==Jn?{minFilter:Xe,magFilter:Xe}:{};O.map!==null&&O.map.dispose(),O.map=new ii(i.x,i.y,ct),O.map.texture.name=B.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();let ft=O.getViewportCount();for(let ct=0;ct<ft;ct++){let mt=O.getViewport(ct);o.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),S.viewport(o),O.updateMatrices(B,ct),n=O.getFrustum(),M(w,R,O.camera,B,this.type)}O.isPointLightShadow!==!0&&this.type===Jn&&y(O,R),O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(k,b,T)};function y(_,w){let R=t.update(x);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new ii(i.x,i.y)),u.uniforms.shadow_pass.value=_.map.texture,u.uniforms.resolution.value=_.mapSize,u.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(w,null,R,u,x,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(w,null,R,d,x,null)}function v(_,w,R,k){let b=null,T=R.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(T!==void 0)b=T;else if(b=R.isPointLight===!0?c:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let S=b.uuid,A=w.uuid,C=l[S];C===void 0&&(C={},l[S]=C);let F=C[A];F===void 0&&(F=b.clone(),C[A]=F,w.addEventListener("dispose",L)),b=F}if(b.visible=w.visible,b.wireframe=w.wireframe,k===Jn?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:f[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let S=s.properties.get(b);S.light=R}return b}function M(_,w,R,k,b){if(_.visible===!1)return;if(_.layers.test(w.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&b===Jn)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,_.matrixWorld);let A=t.update(_),C=_.material;if(Array.isArray(C)){let F=A.groups;for(let D=0,B=F.length;D<B;D++){let O=F[D],J=C[O.materialIndex];if(J&&J.visible){let ft=v(_,J,k,b);_.onBeforeShadow(s,_,w,R,A,ft,O),s.renderBufferDirect(R,null,A,ft,_,O),_.onAfterShadow(s,_,w,R,A,ft,O)}}}else if(C.visible){let F=v(_,C,k,b);_.onBeforeShadow(s,_,w,R,A,F,null),s.renderBufferDirect(R,null,A,F,_,null),_.onAfterShadow(s,_,w,R,A,F,null)}}let S=_.children;for(let A=0,C=S.length;A<C;A++)M(S[A],w,R,k,b)}function L(_){_.target.removeEventListener("dispose",L);for(let R in l){let k=l[R],b=_.target.uuid;b in k&&(k[b].dispose(),delete k[b])}}}var Z1={[Rc]:Cc,[Pc]:Nc,[Ic]:Uc,[Es]:Lc,[Cc]:Rc,[Nc]:Pc,[Uc]:Ic,[Lc]:Es};function $1(s){function t(){let z=!1,X=new re,W=null,Y=new re(0,0,0,0);return{setMask:function(it){W!==it&&!z&&(s.colorMask(it,it,it,it),W=it)},setLocked:function(it){z=it},setClear:function(it,dt,Mt,ie,fe){fe===!0&&(it*=ie,dt*=ie,Mt*=ie),X.set(it,dt,Mt,ie),Y.equals(X)===!1&&(s.clearColor(it,dt,Mt,ie),Y.copy(X))},reset:function(){z=!1,W=null,Y.set(-1,0,0,0)}}}function e(){let z=!1,X=!1,W=null,Y=null,it=null;return{setReversed:function(dt){X=dt},setTest:function(dt){dt?vt(s.DEPTH_TEST):lt(s.DEPTH_TEST)},setMask:function(dt){W!==dt&&!z&&(s.depthMask(dt),W=dt)},setFunc:function(dt){if(X&&(dt=Z1[dt]),Y!==dt){switch(dt){case Rc:s.depthFunc(s.NEVER);break;case Cc:s.depthFunc(s.ALWAYS);break;case Pc:s.depthFunc(s.LESS);break;case Es:s.depthFunc(s.LEQUAL);break;case Ic:s.depthFunc(s.EQUAL);break;case Lc:s.depthFunc(s.GEQUAL);break;case Nc:s.depthFunc(s.GREATER);break;case Uc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Y=dt}},setLocked:function(dt){z=dt},setClear:function(dt){it!==dt&&(s.clearDepth(dt),it=dt)},reset:function(){z=!1,W=null,Y=null,it=null}}}function n(){let z=!1,X=null,W=null,Y=null,it=null,dt=null,Mt=null,ie=null,fe=null;return{setTest:function(Jt){z||(Jt?vt(s.STENCIL_TEST):lt(s.STENCIL_TEST))},setMask:function(Jt){X!==Jt&&!z&&(s.stencilMask(Jt),X=Jt)},setFunc:function(Jt,xe,Gn){(W!==Jt||Y!==xe||it!==Gn)&&(s.stencilFunc(Jt,xe,Gn),W=Jt,Y=xe,it=Gn)},setOp:function(Jt,xe,Gn){(dt!==Jt||Mt!==xe||ie!==Gn)&&(s.stencilOp(Jt,xe,Gn),dt=Jt,Mt=xe,ie=Gn)},setLocked:function(Jt){z=Jt},setClear:function(Jt){fe!==Jt&&(s.clearStencil(Jt),fe=Jt)},reset:function(){z=!1,X=null,W=null,Y=null,it=null,dt=null,Mt=null,ie=null,fe=null}}}let i=new t,r=new e,o=new n,a=new WeakMap,c=new WeakMap,l={},h={},f=new WeakMap,u=[],d=null,g=!1,x=null,p=null,m=null,y=null,v=null,M=null,L=null,_=new Ft(0,0,0),w=0,R=!1,k=null,b=null,T=null,S=null,A=null,C=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,D=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=D>=1):B.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=D>=2);let O=null,J={},ft=s.getParameter(s.SCISSOR_BOX),ct=s.getParameter(s.VIEWPORT),mt=new re().fromArray(ft),Tt=new re().fromArray(ct);function nt(z,X,W,Y){let it=new Uint8Array(4),dt=s.createTexture();s.bindTexture(z,dt),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Mt=0;Mt<W;Mt++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(X,0,s.RGBA,1,1,Y,0,s.RGBA,s.UNSIGNED_BYTE,it):s.texImage2D(X+Mt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,it);return dt}let pt={};pt[s.TEXTURE_2D]=nt(s.TEXTURE_2D,s.TEXTURE_2D,1),pt[s.TEXTURE_CUBE_MAP]=nt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[s.TEXTURE_2D_ARRAY]=nt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),pt[s.TEXTURE_3D]=nt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),vt(s.DEPTH_TEST),r.setFunc(Es),U(!1),$(vu),vt(s.CULL_FACE),V(vi);function vt(z){l[z]!==!0&&(s.enable(z),l[z]=!0)}function lt(z){l[z]!==!1&&(s.disable(z),l[z]=!1)}function bt(z,X){return h[z]!==X?(s.bindFramebuffer(z,X),h[z]=X,z===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=X),z===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=X),!0):!1}function wt(z,X){let W=u,Y=!1;if(z){W=f.get(X),W===void 0&&(W=[],f.set(X,W));let it=z.textures;if(W.length!==it.length||W[0]!==s.COLOR_ATTACHMENT0){for(let dt=0,Mt=it.length;dt<Mt;dt++)W[dt]=s.COLOR_ATTACHMENT0+dt;W.length=it.length,Y=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,Y=!0);Y&&s.drawBuffers(W)}function Ct(z){return d!==z?(s.useProgram(z),d=z,!0):!1}let Xt={[Hi]:s.FUNC_ADD,[lp]:s.FUNC_SUBTRACT,[hp]:s.FUNC_REVERSE_SUBTRACT};Xt[up]=s.MIN,Xt[fp]=s.MAX;let Vt={[dp]:s.ZERO,[pp]:s.ONE,[mp]:s.SRC_COLOR,[Ac]:s.SRC_ALPHA,[Mp]:s.SRC_ALPHA_SATURATE,[_p]:s.DST_COLOR,[xp]:s.DST_ALPHA,[gp]:s.ONE_MINUS_SRC_COLOR,[Ec]:s.ONE_MINUS_SRC_ALPHA,[vp]:s.ONE_MINUS_DST_COLOR,[yp]:s.ONE_MINUS_DST_ALPHA,[bp]:s.CONSTANT_COLOR,[wp]:s.ONE_MINUS_CONSTANT_COLOR,[Sp]:s.CONSTANT_ALPHA,[Tp]:s.ONE_MINUS_CONSTANT_ALPHA};function V(z,X,W,Y,it,dt,Mt,ie,fe,Jt){if(z===vi){g===!0&&(lt(s.BLEND),g=!1);return}if(g===!1&&(vt(s.BLEND),g=!0),z!==cp){if(z!==x||Jt!==R){if((p!==Hi||v!==Hi)&&(s.blendEquation(s.FUNC_ADD),p=Hi,v=Hi),Jt)switch(z){case bs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case As:s.blendFunc(s.ONE,s.ONE);break;case Mu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bu:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case bs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case As:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Mu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bu:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}m=null,y=null,M=null,L=null,_.set(0,0,0),w=0,x=z,R=Jt}return}it=it||X,dt=dt||W,Mt=Mt||Y,(X!==p||it!==v)&&(s.blendEquationSeparate(Xt[X],Xt[it]),p=X,v=it),(W!==m||Y!==y||dt!==M||Mt!==L)&&(s.blendFuncSeparate(Vt[W],Vt[Y],Vt[dt],Vt[Mt]),m=W,y=Y,M=dt,L=Mt),(ie.equals(_)===!1||fe!==w)&&(s.blendColor(ie.r,ie.g,ie.b,fe),_.copy(ie),w=fe),x=z,R=!1}function jt(z,X){z.side===Ge?lt(s.CULL_FACE):vt(s.CULL_FACE);let W=z.side===Ye;X&&(W=!W),U(W),z.blending===bs&&z.transparent===!1?V(vi):V(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),i.setMask(z.colorWrite);let Y=z.stencilWrite;o.setTest(Y),Y&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Q(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?vt(s.SAMPLE_ALPHA_TO_COVERAGE):lt(s.SAMPLE_ALPHA_TO_COVERAGE)}function U(z){k!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),k=z)}function $(z){z!==op?(vt(s.CULL_FACE),z!==b&&(z===vu?s.cullFace(s.BACK):z===ap?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):lt(s.CULL_FACE),b=z}function j(z){z!==T&&(F&&s.lineWidth(z),T=z)}function Q(z,X,W){z?(vt(s.POLYGON_OFFSET_FILL),(S!==X||A!==W)&&(s.polygonOffset(X,W),S=X,A=W)):lt(s.POLYGON_OFFSET_FILL)}function tt(z){z?vt(s.SCISSOR_TEST):lt(s.SCISSOR_TEST)}function I(z){z===void 0&&(z=s.TEXTURE0+C-1),O!==z&&(s.activeTexture(z),O=z)}function E(z,X,W){W===void 0&&(O===null?W=s.TEXTURE0+C-1:W=O);let Y=J[W];Y===void 0&&(Y={type:void 0,texture:void 0},J[W]=Y),(Y.type!==z||Y.texture!==X)&&(O!==W&&(s.activeTexture(W),O=W),s.bindTexture(z,X||pt[z]),Y.type=z,Y.texture=X)}function H(){let z=J[O];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function q(){try{s.compressedTexImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ht(){try{s.compressedTexImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{s.texSubImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{s.texSubImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _t(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Lt(){try{s.texStorage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(){try{s.texStorage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{s.texImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{s.texImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function zt(z){mt.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),mt.copy(z))}function Et(z){Tt.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),Tt.copy(z))}function Zt(z,X){let W=c.get(X);W===void 0&&(W=new WeakMap,c.set(X,W));let Y=W.get(z);Y===void 0&&(Y=s.getUniformBlockIndex(X,z.name),W.set(z,Y))}function Wt(z,X){let Y=c.get(X).get(z);a.get(X)!==Y&&(s.uniformBlockBinding(X,Y,z.__bindingPointIndex),a.set(X,Y))}function ut(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),l={},O=null,J={},h={},f=new WeakMap,u=[],d=null,g=!1,x=null,p=null,m=null,y=null,v=null,M=null,L=null,_=new Ft(0,0,0),w=0,R=!1,k=null,b=null,T=null,S=null,A=null,mt.set(0,0,s.canvas.width,s.canvas.height),Tt.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),o.reset()}return{buffers:{color:i,depth:r,stencil:o},enable:vt,disable:lt,bindFramebuffer:bt,drawBuffers:wt,useProgram:Ct,setBlending:V,setMaterial:jt,setFlipSided:U,setCullFace:$,setLineWidth:j,setPolygonOffset:Q,setScissorTest:tt,activeTexture:I,bindTexture:E,unbindTexture:H,compressedTexImage2D:q,compressedTexImage3D:ht,texImage2D:xt,texImage3D:Pt,updateUBOMapping:Zt,uniformBlockBinding:Wt,texStorage2D:Lt,texStorage3D:gt,texSubImage2D:ot,texSubImage3D:At,compressedTexSubImage2D:_t,compressedTexSubImage3D:st,scissor:zt,viewport:Et,reset:ut}}function gf(s,t,e,n){let i=J1(n);switch(e){case qf:return s*t;case Kf:return s*t;case Zf:return s*t*2;case jl:return s*t/i.components*i.byteLength;case Ql:return s*t/i.components*i.byteLength;case $f:return s*t*2/i.components*i.byteLength;case th:return s*t*2/i.components*i.byteLength;case Yf:return s*t*3/i.components*i.byteLength;case sn:return s*t*4/i.components*i.byteLength;case eh:return s*t*4/i.components*i.byteLength;case Lo:case No:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Uo:case Do:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oc:case Bc:return Math.max(s,16)*Math.max(t,8)/4;case kc:case Fc:return Math.max(s,8)*Math.max(t,8)/2;case Hc:case Vc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Gc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case qc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case $c:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case jc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case tl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case el:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case nl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case il:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case zo:case sl:case rl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Jf:case ol:return Math.ceil(s/4)*Math.ceil(t/4)*8;case al:case cl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function J1(s){switch(s){case ni:case Gf:return{byteLength:1,components:1};case Mr:case Wf:case kr:return{byteLength:2,components:1};case $l:case Jl:return{byteLength:2,components:4};case Wi:case Zl:case Nn:return{byteLength:4,components:1};case Xf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function j1(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Nt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return d?new OffscreenCanvas(I,E):br("canvas")}function x(I,E,H){let q=1,ht=tt(I);if((ht.width>H||ht.height>H)&&(q=H/Math.max(ht.width,ht.height)),q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ot=Math.floor(q*ht.width),At=Math.floor(q*ht.height);f===void 0&&(f=g(ot,At));let _t=E?g(ot,At):f;return _t.width=ot,_t.height=At,_t.getContext("2d").drawImage(I,0,0,ot,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+ot+"x"+At+")."),_t}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),I;return I}function p(I){return I.generateMipmaps&&I.minFilter!==Xe&&I.minFilter!==We}function m(I){s.generateMipmap(I)}function y(I,E,H,q,ht=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ot=E;if(E===s.RED&&(H===s.FLOAT&&(ot=s.R32F),H===s.HALF_FLOAT&&(ot=s.R16F),H===s.UNSIGNED_BYTE&&(ot=s.R8)),E===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(ot=s.R8UI),H===s.UNSIGNED_SHORT&&(ot=s.R16UI),H===s.UNSIGNED_INT&&(ot=s.R32UI),H===s.BYTE&&(ot=s.R8I),H===s.SHORT&&(ot=s.R16I),H===s.INT&&(ot=s.R32I)),E===s.RG&&(H===s.FLOAT&&(ot=s.RG32F),H===s.HALF_FLOAT&&(ot=s.RG16F),H===s.UNSIGNED_BYTE&&(ot=s.RG8)),E===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(ot=s.RG8UI),H===s.UNSIGNED_SHORT&&(ot=s.RG16UI),H===s.UNSIGNED_INT&&(ot=s.RG32UI),H===s.BYTE&&(ot=s.RG8I),H===s.SHORT&&(ot=s.RG16I),H===s.INT&&(ot=s.RG32I)),E===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(ot=s.RGB8UI),H===s.UNSIGNED_SHORT&&(ot=s.RGB16UI),H===s.UNSIGNED_INT&&(ot=s.RGB32UI),H===s.BYTE&&(ot=s.RGB8I),H===s.SHORT&&(ot=s.RGB16I),H===s.INT&&(ot=s.RGB32I)),E===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(ot=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(ot=s.RGBA16UI),H===s.UNSIGNED_INT&&(ot=s.RGBA32UI),H===s.BYTE&&(ot=s.RGBA8I),H===s.SHORT&&(ot=s.RGBA16I),H===s.INT&&(ot=s.RGBA32I)),E===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(ot=s.RGB9_E5),E===s.RGBA){let At=ht?Oo:se.getTransfer(q);H===s.FLOAT&&(ot=s.RGBA32F),H===s.HALF_FLOAT&&(ot=s.RGBA16F),H===s.UNSIGNED_BYTE&&(ot=At===ve?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(ot=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(ot=s.RGB5_A1)}return(ot===s.R16F||ot===s.R32F||ot===s.RG16F||ot===s.RG32F||ot===s.RGBA16F||ot===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function v(I,E){let H;return I?E===null||E===Wi||E===Ps?H=s.DEPTH24_STENCIL8:E===Nn?H=s.DEPTH32F_STENCIL8:E===Mr&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Wi||E===Ps?H=s.DEPTH_COMPONENT24:E===Nn?H=s.DEPTH_COMPONENT32F:E===Mr&&(H=s.DEPTH_COMPONENT16),H}function M(I,E){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Xe&&I.minFilter!==We?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function L(I){let E=I.target;E.removeEventListener("dispose",L),w(E),E.isVideoTexture&&h.delete(E)}function _(I){let E=I.target;E.removeEventListener("dispose",_),k(E)}function w(I){let E=n.get(I);if(E.__webglInit===void 0)return;let H=I.source,q=u.get(H);if(q){let ht=q[E.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&R(I),Object.keys(q).length===0&&u.delete(H)}n.remove(I)}function R(I){let E=n.get(I);s.deleteTexture(E.__webglTexture);let H=I.source,q=u.get(H);delete q[E.__cacheKey],o.memory.textures--}function k(I){let E=n.get(I);if(I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(E.__webglFramebuffer[q]))for(let ht=0;ht<E.__webglFramebuffer[q].length;ht++)s.deleteFramebuffer(E.__webglFramebuffer[q][ht]);else s.deleteFramebuffer(E.__webglFramebuffer[q]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[q])}else{if(Array.isArray(E.__webglFramebuffer))for(let q=0;q<E.__webglFramebuffer.length;q++)s.deleteFramebuffer(E.__webglFramebuffer[q]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let q=0;q<E.__webglColorRenderbuffer.length;q++)E.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[q]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let H=I.textures;for(let q=0,ht=H.length;q<ht;q++){let ot=n.get(H[q]);ot.__webglTexture&&(s.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove(H[q])}n.remove(I)}let b=0;function T(){b=0}function S(){let I=b;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),b+=1,I}function A(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function C(I,E){let H=n.get(I);if(I.isVideoTexture&&j(I),I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){let q=I.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(H,I,E);return}}e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+E)}function F(I,E){let H=n.get(I);if(I.version>0&&H.__version!==I.version){Tt(H,I,E);return}e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+E)}function D(I,E){let H=n.get(I);if(I.version>0&&H.__version!==I.version){Tt(H,I,E);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+E)}function B(I,E){let H=n.get(I);if(I.version>0&&H.__version!==I.version){nt(H,I,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+E)}let O={[ei]:s.REPEAT,[Qn]:s.CLAMP_TO_EDGE,[vr]:s.MIRRORED_REPEAT},J={[Xe]:s.NEAREST,[Kl]:s.NEAREST_MIPMAP_NEAREST,[_s]:s.NEAREST_MIPMAP_LINEAR,[We]:s.LINEAR,[dr]:s.LINEAR_MIPMAP_NEAREST,[nn]:s.LINEAR_MIPMAP_LINEAR},ft={[Fp]:s.NEVER,[Xp]:s.ALWAYS,[Bp]:s.LESS,[td]:s.LEQUAL,[Hp]:s.EQUAL,[Wp]:s.GEQUAL,[Vp]:s.GREATER,[Gp]:s.NOTEQUAL};function ct(I,E){if(E.type===Nn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===We||E.magFilter===dr||E.magFilter===_s||E.magFilter===nn||E.minFilter===We||E.minFilter===dr||E.minFilter===_s||E.minFilter===nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,O[E.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,O[E.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,O[E.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,J[E.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,J[E.minFilter]),E.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,ft[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Xe||E.minFilter!==_s&&E.minFilter!==nn||E.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function mt(I,E){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",L));let q=E.source,ht=u.get(q);ht===void 0&&(ht={},u.set(q,ht));let ot=A(E);if(ot!==I.__cacheKey){ht[ot]===void 0&&(ht[ot]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ht[ot].usedTimes++;let At=ht[I.__cacheKey];At!==void 0&&(ht[I.__cacheKey].usedTimes--,At.usedTimes===0&&R(E)),I.__cacheKey=ot,I.__webglTexture=ht[ot].texture}return H}function Tt(I,E,H){let q=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(q=s.TEXTURE_3D);let ht=mt(I,E),ot=E.source;e.bindTexture(q,I.__webglTexture,s.TEXTURE0+H);let At=n.get(ot);if(ot.version!==At.__version||ht===!0){e.activeTexture(s.TEXTURE0+H);let _t=se.getPrimaries(se.workingColorSpace),st=E.colorSpace===yi?null:se.getPrimaries(E.colorSpace),Lt=E.colorSpace===yi||_t===st?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let gt=x(E.image,!1,i.maxTextureSize);gt=Q(E,gt);let xt=r.convert(E.format,E.colorSpace),Pt=r.convert(E.type),zt=y(E.internalFormat,xt,Pt,E.colorSpace,E.isVideoTexture);ct(q,E);let Et,Zt=E.mipmaps,Wt=E.isVideoTexture!==!0,ut=At.__version===void 0||ht===!0,z=ot.dataReady,X=M(E,gt);if(E.isDepthTexture)zt=v(E.format===Is,E.type),ut&&(Wt?e.texStorage2D(s.TEXTURE_2D,1,zt,gt.width,gt.height):e.texImage2D(s.TEXTURE_2D,0,zt,gt.width,gt.height,0,xt,Pt,null));else if(E.isDataTexture)if(Zt.length>0){Wt&&ut&&e.texStorage2D(s.TEXTURE_2D,X,zt,Zt[0].width,Zt[0].height);for(let W=0,Y=Zt.length;W<Y;W++)Et=Zt[W],Wt?z&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,Et.width,Et.height,xt,Pt,Et.data):e.texImage2D(s.TEXTURE_2D,W,zt,Et.width,Et.height,0,xt,Pt,Et.data);E.generateMipmaps=!1}else Wt?(ut&&e.texStorage2D(s.TEXTURE_2D,X,zt,gt.width,gt.height),z&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt.width,gt.height,xt,Pt,gt.data)):e.texImage2D(s.TEXTURE_2D,0,zt,gt.width,gt.height,0,xt,Pt,gt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Wt&&ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,X,zt,Zt[0].width,Zt[0].height,gt.depth);for(let W=0,Y=Zt.length;W<Y;W++)if(Et=Zt[W],E.format!==sn)if(xt!==null)if(Wt){if(z)if(E.layerUpdates.size>0){let it=gf(Et.width,Et.height,E.format,E.type);for(let dt of E.layerUpdates){let Mt=Et.data.subarray(dt*it/Et.data.BYTES_PER_ELEMENT,(dt+1)*it/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,dt,Et.width,Et.height,1,xt,Mt,0,0)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,Et.width,Et.height,gt.depth,xt,Et.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,zt,Et.width,Et.height,gt.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?z&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,Et.width,Et.height,gt.depth,xt,Pt,Et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,W,zt,Et.width,Et.height,gt.depth,0,xt,Pt,Et.data)}else{Wt&&ut&&e.texStorage2D(s.TEXTURE_2D,X,zt,Zt[0].width,Zt[0].height);for(let W=0,Y=Zt.length;W<Y;W++)Et=Zt[W],E.format!==sn?xt!==null?Wt?z&&e.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,Et.width,Et.height,xt,Et.data):e.compressedTexImage2D(s.TEXTURE_2D,W,zt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?z&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,Et.width,Et.height,xt,Pt,Et.data):e.texImage2D(s.TEXTURE_2D,W,zt,Et.width,Et.height,0,xt,Pt,Et.data)}else if(E.isDataArrayTexture)if(Wt){if(ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,X,zt,gt.width,gt.height,gt.depth),z)if(E.layerUpdates.size>0){let W=gf(gt.width,gt.height,E.format,E.type);for(let Y of E.layerUpdates){let it=gt.data.subarray(Y*W/gt.data.BYTES_PER_ELEMENT,(Y+1)*W/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Y,gt.width,gt.height,1,xt,Pt,it)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,xt,Pt,gt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,zt,gt.width,gt.height,gt.depth,0,xt,Pt,gt.data);else if(E.isData3DTexture)Wt?(ut&&e.texStorage3D(s.TEXTURE_3D,X,zt,gt.width,gt.height,gt.depth),z&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,xt,Pt,gt.data)):e.texImage3D(s.TEXTURE_3D,0,zt,gt.width,gt.height,gt.depth,0,xt,Pt,gt.data);else if(E.isFramebufferTexture){if(ut)if(Wt)e.texStorage2D(s.TEXTURE_2D,X,zt,gt.width,gt.height);else{let W=gt.width,Y=gt.height;for(let it=0;it<X;it++)e.texImage2D(s.TEXTURE_2D,it,zt,W,Y,0,xt,Pt,null),W>>=1,Y>>=1}}else if(Zt.length>0){if(Wt&&ut){let W=tt(Zt[0]);e.texStorage2D(s.TEXTURE_2D,X,zt,W.width,W.height)}for(let W=0,Y=Zt.length;W<Y;W++)Et=Zt[W],Wt?z&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,xt,Pt,Et):e.texImage2D(s.TEXTURE_2D,W,zt,xt,Pt,Et);E.generateMipmaps=!1}else if(Wt){if(ut){let W=tt(gt);e.texStorage2D(s.TEXTURE_2D,X,zt,W.width,W.height)}z&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt,Pt,gt)}else e.texImage2D(s.TEXTURE_2D,0,zt,xt,Pt,gt);p(E)&&m(q),At.__version=ot.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function nt(I,E,H){if(E.image.length!==6)return;let q=mt(I,E),ht=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+H);let ot=n.get(ht);if(ht.version!==ot.__version||q===!0){e.activeTexture(s.TEXTURE0+H);let At=se.getPrimaries(se.workingColorSpace),_t=E.colorSpace===yi?null:se.getPrimaries(E.colorSpace),st=E.colorSpace===yi||At===_t?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Lt=E.isCompressedTexture||E.image[0].isCompressedTexture,gt=E.image[0]&&E.image[0].isDataTexture,xt=[];for(let Y=0;Y<6;Y++)!Lt&&!gt?xt[Y]=x(E.image[Y],!0,i.maxCubemapSize):xt[Y]=gt?E.image[Y].image:E.image[Y],xt[Y]=Q(E,xt[Y]);let Pt=xt[0],zt=r.convert(E.format,E.colorSpace),Et=r.convert(E.type),Zt=y(E.internalFormat,zt,Et,E.colorSpace),Wt=E.isVideoTexture!==!0,ut=ot.__version===void 0||q===!0,z=ht.dataReady,X=M(E,Pt);ct(s.TEXTURE_CUBE_MAP,E);let W;if(Lt){Wt&&ut&&e.texStorage2D(s.TEXTURE_CUBE_MAP,X,Zt,Pt.width,Pt.height);for(let Y=0;Y<6;Y++){W=xt[Y].mipmaps;for(let it=0;it<W.length;it++){let dt=W[it];E.format!==sn?zt!==null?Wt?z&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it,0,0,dt.width,dt.height,zt,dt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it,Zt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it,0,0,dt.width,dt.height,zt,Et,dt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it,Zt,dt.width,dt.height,0,zt,Et,dt.data)}}}else{if(W=E.mipmaps,Wt&&ut){W.length>0&&X++;let Y=tt(xt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,X,Zt,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(gt){Wt?z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,xt[Y].width,xt[Y].height,zt,Et,xt[Y].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Zt,xt[Y].width,xt[Y].height,0,zt,Et,xt[Y].data);for(let it=0;it<W.length;it++){let Mt=W[it].image[Y].image;Wt?z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it+1,0,0,Mt.width,Mt.height,zt,Et,Mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it+1,Zt,Mt.width,Mt.height,0,zt,Et,Mt.data)}}else{Wt?z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,zt,Et,xt[Y]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Zt,zt,Et,xt[Y]);for(let it=0;it<W.length;it++){let dt=W[it];Wt?z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it+1,0,0,zt,Et,dt.image[Y]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it+1,Zt,zt,Et,dt.image[Y])}}}p(E)&&m(s.TEXTURE_CUBE_MAP),ot.__version=ht.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function pt(I,E,H,q,ht,ot){let At=r.convert(H.format,H.colorSpace),_t=r.convert(H.type),st=y(H.internalFormat,At,_t,H.colorSpace);if(!n.get(E).__hasExternalTextures){let gt=Math.max(1,E.width>>ot),xt=Math.max(1,E.height>>ot);ht===s.TEXTURE_3D||ht===s.TEXTURE_2D_ARRAY?e.texImage3D(ht,ot,st,gt,xt,E.depth,0,At,_t,null):e.texImage2D(ht,ot,st,gt,xt,0,At,_t,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),$(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,ht,n.get(H).__webglTexture,0,U(E)):(ht===s.TEXTURE_2D||ht>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,ht,n.get(H).__webglTexture,ot),e.bindFramebuffer(s.FRAMEBUFFER,null)}function vt(I,E,H){if(s.bindRenderbuffer(s.RENDERBUFFER,I),E.depthBuffer){let q=E.depthTexture,ht=q&&q.isDepthTexture?q.type:null,ot=v(E.stencilBuffer,ht),At=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=U(E);$(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_t,ot,E.width,E.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,_t,ot,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ot,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,At,s.RENDERBUFFER,I)}else{let q=E.textures;for(let ht=0;ht<q.length;ht++){let ot=q[ht],At=r.convert(ot.format,ot.colorSpace),_t=r.convert(ot.type),st=y(ot.internalFormat,At,_t,ot.colorSpace),Lt=U(E);H&&$(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt,st,E.width,E.height):$(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Lt,st,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,st,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function lt(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),C(E.depthTexture,0);let q=n.get(E.depthTexture).__webglTexture,ht=U(E);if(E.depthTexture.format===ws)$(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,q,0,ht):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,q,0);else if(E.depthTexture.format===Is)$(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,q,0,ht):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function bt(I){let E=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let q=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),q){let ht=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,q.removeEventListener("dispose",ht)};q.addEventListener("dispose",ht),E.__depthDisposeCallback=ht}E.__boundDepthTexture=q}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");lt(E.__webglFramebuffer,I)}else if(H){E.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[q]),E.__webglDepthbuffer[q]===void 0)E.__webglDepthbuffer[q]=s.createRenderbuffer(),vt(E.__webglDepthbuffer[q],I,!1);else{let ht=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=E.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),vt(E.__webglDepthbuffer,I,!1);else{let q=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,ht)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function wt(I,E,H){let q=n.get(I);E!==void 0&&pt(q.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&bt(I)}function Ct(I){let E=I.texture,H=n.get(I),q=n.get(E);I.addEventListener("dispose",_);let ht=I.textures,ot=I.isWebGLCubeRenderTarget===!0,At=ht.length>1;if(At||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=E.version,o.memory.textures++),ot){H.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[_t]=[];for(let st=0;st<E.mipmaps.length;st++)H.__webglFramebuffer[_t][st]=s.createFramebuffer()}else H.__webglFramebuffer[_t]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let _t=0;_t<E.mipmaps.length;_t++)H.__webglFramebuffer[_t]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(At)for(let _t=0,st=ht.length;_t<st;_t++){let Lt=n.get(ht[_t]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&$(I)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let _t=0;_t<ht.length;_t++){let st=ht[_t];H.__webglColorRenderbuffer[_t]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[_t]);let Lt=r.convert(st.format,st.colorSpace),gt=r.convert(st.type),xt=y(st.internalFormat,Lt,gt,st.colorSpace,I.isXRRenderTarget===!0),Pt=U(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt,xt,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,H.__webglColorRenderbuffer[_t])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),vt(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ot){e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),ct(s.TEXTURE_CUBE_MAP,E);for(let _t=0;_t<6;_t++)if(E.mipmaps&&E.mipmaps.length>0)for(let st=0;st<E.mipmaps.length;st++)pt(H.__webglFramebuffer[_t][st],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,st);else pt(H.__webglFramebuffer[_t],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);p(E)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let _t=0,st=ht.length;_t<st;_t++){let Lt=ht[_t],gt=n.get(Lt);e.bindTexture(s.TEXTURE_2D,gt.__webglTexture),ct(s.TEXTURE_2D,Lt),pt(H.__webglFramebuffer,I,Lt,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,0),p(Lt)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let _t=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(_t=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(_t,q.__webglTexture),ct(_t,E),E.mipmaps&&E.mipmaps.length>0)for(let st=0;st<E.mipmaps.length;st++)pt(H.__webglFramebuffer[st],I,E,s.COLOR_ATTACHMENT0,_t,st);else pt(H.__webglFramebuffer,I,E,s.COLOR_ATTACHMENT0,_t,0);p(E)&&m(_t),e.unbindTexture()}I.depthBuffer&&bt(I)}function Xt(I){let E=I.textures;for(let H=0,q=E.length;H<q;H++){let ht=E[H];if(p(ht)){let ot=I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,At=n.get(ht).__webglTexture;e.bindTexture(ot,At),m(ot),e.unbindTexture()}}}let Vt=[],V=[];function jt(I){if(I.samples>0){if($(I)===!1){let E=I.textures,H=I.width,q=I.height,ht=s.COLOR_BUFFER_BIT,ot=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=n.get(I),_t=E.length>1;if(_t)for(let st=0;st<E.length;st++)e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let st=0;st<E.length;st++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ht|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ht|=s.STENCIL_BUFFER_BIT)),_t){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,At.__webglColorRenderbuffer[st]);let Lt=n.get(E[st]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Lt,0)}s.blitFramebuffer(0,0,H,q,0,0,H,q,ht,s.NEAREST),c===!0&&(Vt.length=0,V.length=0,Vt.push(s.COLOR_ATTACHMENT0+st),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Vt.push(ot),V.push(ot),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,V)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Vt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),_t)for(let st=0;st<E.length;st++){e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,At.__webglColorRenderbuffer[st]);let Lt=n.get(E[st]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.TEXTURE_2D,Lt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let E=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function U(I){return Math.min(i.maxSamples,I.samples)}function $(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function j(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Q(I,E){let H=I.colorSpace,q=I.format,ht=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==ze&&H!==yi&&(se.getTransfer(H)===ve?(q!==sn||ht!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}function tt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=S,this.resetTextureUnits=T,this.setTexture2D=C,this.setTexture2DArray=F,this.setTexture3D=D,this.setTextureCube=B,this.rebindTextures=wt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=$}function Q1(s,t){function e(n,i=yi){let r,o=se.getTransfer(i);if(n===ni)return s.UNSIGNED_BYTE;if(n===$l)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Jl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Xf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Gf)return s.BYTE;if(n===Wf)return s.SHORT;if(n===Mr)return s.UNSIGNED_SHORT;if(n===Zl)return s.INT;if(n===Wi)return s.UNSIGNED_INT;if(n===Nn)return s.FLOAT;if(n===kr)return s.HALF_FLOAT;if(n===qf)return s.ALPHA;if(n===Yf)return s.RGB;if(n===sn)return s.RGBA;if(n===Kf)return s.LUMINANCE;if(n===Zf)return s.LUMINANCE_ALPHA;if(n===ws)return s.DEPTH_COMPONENT;if(n===Is)return s.DEPTH_STENCIL;if(n===jl)return s.RED;if(n===Ql)return s.RED_INTEGER;if(n===$f)return s.RG;if(n===th)return s.RG_INTEGER;if(n===eh)return s.RGBA_INTEGER;if(n===Lo||n===No||n===Uo||n===Do)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kc||n===Oc||n===Fc||n===Bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hc||n===Vc||n===Gc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hc||n===Vc)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wc||n===Xc||n===qc||n===Yc||n===Kc||n===Zc||n===$c||n===Jc||n===jc||n===Qc||n===tl||n===el||n===nl||n===il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$c)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===el)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===il)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zo||n===sl||n===rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zo)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jf||n===ol||n===al||n===cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var wl=class extends Pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},qe=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},ty={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ty)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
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

}`,Sl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new De,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ce({vertexShader:ey,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tl=class extends bi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,g=null,x=new Sl,p=e.getContextAttributes(),m=null,y=null,v=[],M=[],L=new Nt,_=null,w=new Pe;w.layers.enable(1),w.viewport=new re;let R=new Pe;R.layers.enable(2),R.viewport=new re;let k=[w,R],b=new wl;b.layers.enable(1),b.layers.enable(2);let T=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let pt=v[nt];return pt===void 0&&(pt=new gr,v[nt]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(nt){let pt=v[nt];return pt===void 0&&(pt=new gr,v[nt]=pt),pt.getGripSpace()},this.getHand=function(nt){let pt=v[nt];return pt===void 0&&(pt=new gr,v[nt]=pt),pt.getHandSpace()};function A(nt){let pt=M.indexOf(nt.inputSource);if(pt===-1)return;let vt=v[pt];vt!==void 0&&(vt.update(nt.inputSource,nt.frame,l||o),vt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function C(){i.removeEventListener("select",A),i.removeEventListener("selectstart",A),i.removeEventListener("selectend",A),i.removeEventListener("squeeze",A),i.removeEventListener("squeezestart",A),i.removeEventListener("squeezeend",A),i.removeEventListener("end",C),i.removeEventListener("inputsourceschange",F);for(let nt=0;nt<v.length;nt++){let pt=M[nt];pt!==null&&(M[nt]=null,v[nt].disconnect(pt))}T=null,S=null,x.reset(),t.setRenderTarget(m),d=null,u=null,f=null,i=null,y=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(nt){l=nt},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(nt){if(i=nt,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",A),i.addEventListener("selectstart",A),i.addEventListener("selectend",A),i.addEventListener("squeeze",A),i.addEventListener("squeezestart",A),i.addEventListener("squeezeend",A),i.addEventListener("end",C),i.addEventListener("inputsourceschange",F),p.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(L),i.renderState.layers===void 0){let pt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,pt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ii(d.framebufferWidth,d.framebufferHeight,{format:sn,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let pt=null,vt=null,lt=null;p.depth&&(lt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=p.stencil?Is:ws,vt=p.stencil?Ps:Wi);let bt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=new XRWebGLBinding(i,e),u=f.createProjectionLayer(bt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new ii(u.textureWidth,u.textureHeight,{format:sn,type:ni,depthTexture:new Ko(u.textureWidth,u.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Tt.setContext(i),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(nt){for(let pt=0;pt<nt.removed.length;pt++){let vt=nt.removed[pt],lt=M.indexOf(vt);lt>=0&&(M[lt]=null,v[lt].disconnect(vt))}for(let pt=0;pt<nt.added.length;pt++){let vt=nt.added[pt],lt=M.indexOf(vt);if(lt===-1){for(let wt=0;wt<v.length;wt++)if(wt>=M.length){M.push(vt),lt=wt;break}else if(M[wt]===null){M[wt]=vt,lt=wt;break}if(lt===-1)break}let bt=v[lt];bt&&bt.connect(vt)}}let D=new G,B=new G;function O(nt,pt,vt){D.setFromMatrixPosition(pt.matrixWorld),B.setFromMatrixPosition(vt.matrixWorld);let lt=D.distanceTo(B),bt=pt.projectionMatrix.elements,wt=vt.projectionMatrix.elements,Ct=bt[14]/(bt[10]-1),Xt=bt[14]/(bt[10]+1),Vt=(bt[9]+1)/bt[5],V=(bt[9]-1)/bt[5],jt=(bt[8]-1)/bt[0],U=(wt[8]+1)/wt[0],$=Ct*jt,j=Ct*U,Q=lt/(-jt+U),tt=Q*-jt;if(pt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(tt),nt.translateZ(Q),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),bt[10]===-1)nt.projectionMatrix.copy(pt.projectionMatrix),nt.projectionMatrixInverse.copy(pt.projectionMatrixInverse);else{let I=Ct+Q,E=Xt+Q,H=$-tt,q=j+(lt-tt),ht=Vt*Xt/E*I,ot=V*Xt/E*I;nt.projectionMatrix.makePerspective(H,q,ht,ot,I,E),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function J(nt,pt){pt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(pt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(i===null)return;let pt=nt.near,vt=nt.far;x.texture!==null&&(x.depthNear>0&&(pt=x.depthNear),x.depthFar>0&&(vt=x.depthFar)),b.near=R.near=w.near=pt,b.far=R.far=w.far=vt,(T!==b.near||S!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),T=b.near,S=b.far);let lt=nt.parent,bt=b.cameras;J(b,lt);for(let wt=0;wt<bt.length;wt++)J(bt[wt],lt);bt.length===2?O(b,w,R):b.projectionMatrix.copy(w.projectionMatrix),ft(nt,b,lt)};function ft(nt,pt,vt){vt===null?nt.matrix.copy(pt.matrixWorld):(nt.matrix.copy(vt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(pt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(pt.projectionMatrix),nt.projectionMatrixInverse.copy(pt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Us*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(nt){c=nt,u!==null&&(u.fixedFoveation=nt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=nt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let ct=null;function mt(nt,pt){if(h=pt.getViewerPose(l||o),g=pt,h!==null){let vt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let lt=!1;vt.length!==b.cameras.length&&(b.cameras.length=0,lt=!0);for(let wt=0;wt<vt.length;wt++){let Ct=vt[wt],Xt=null;if(d!==null)Xt=d.getViewport(Ct);else{let V=f.getViewSubImage(u,Ct);Xt=V.viewport,wt===0&&(t.setRenderTargetTextures(y,V.colorTexture,u.ignoreDepthValues?void 0:V.depthStencilTexture),t.setRenderTarget(y))}let Vt=k[wt];Vt===void 0&&(Vt=new Pe,Vt.layers.enable(wt),Vt.viewport=new re,k[wt]=Vt),Vt.matrix.fromArray(Ct.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Ct.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),wt===0&&(b.matrix.copy(Vt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),lt===!0&&b.cameras.push(Vt)}let bt=i.enabledFeatures;if(bt&&bt.includes("depth-sensing")){let wt=f.getDepthInformation(vt[0]);wt&&wt.isValid&&wt.texture&&x.init(t,wt,i.renderState)}}for(let vt=0;vt<v.length;vt++){let lt=M[vt],bt=v[vt];lt!==null&&bt!==void 0&&bt.update(lt,pt,l||o)}ct&&ct(nt,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),g=null}let Tt=new od;Tt.setAnimationLoop(mt),this.setAnimationLoop=function(nt){ct=nt},this.dispose=function(){}}},Fi=new Mn,iy=new qt;function sy(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,rd(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,v,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,v):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ye&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ye&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),v=y.envMap,M=y.envMapRotation;v&&(p.envMap.value=v,Fi.copy(M),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),p.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(Fi)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ye&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ry(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let M=v.program;n.uniformBlockBinding(y,M)}function l(y,v){let M=i[y.id];M===void 0&&(g(y),M=h(y),i[y.id]=M,y.addEventListener("dispose",p));let L=v.program;n.updateUBOMapping(y,L);let _=t.render.frame;r[y.id]!==_&&(u(y),r[y.id]=_)}function h(y){let v=f();y.__bindingPointIndex=v;let M=s.createBuffer(),L=y.__size,_=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,L,_),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,M),M}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let v=i[y.id],M=y.uniforms,L=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let _=0,w=M.length;_<w;_++){let R=Array.isArray(M[_])?M[_]:[M[_]];for(let k=0,b=R.length;k<b;k++){let T=R[k];if(d(T,_,k,L)===!0){let S=T.__offset,A=Array.isArray(T.value)?T.value:[T.value],C=0;for(let F=0;F<A.length;F++){let D=A[F],B=x(D);typeof D=="number"||typeof D=="boolean"?(T.__data[0]=D,s.bufferSubData(s.UNIFORM_BUFFER,S+C,T.__data)):D.isMatrix3?(T.__data[0]=D.elements[0],T.__data[1]=D.elements[1],T.__data[2]=D.elements[2],T.__data[3]=0,T.__data[4]=D.elements[3],T.__data[5]=D.elements[4],T.__data[6]=D.elements[5],T.__data[7]=0,T.__data[8]=D.elements[6],T.__data[9]=D.elements[7],T.__data[10]=D.elements[8],T.__data[11]=0):(D.toArray(T.__data,C),C+=B.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,S,T.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,v,M,L){let _=y.value,w=v+"_"+M;if(L[w]===void 0)return typeof _=="number"||typeof _=="boolean"?L[w]=_:L[w]=_.clone(),!0;{let R=L[w];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return L[w]=_,!0}else if(R.equals(_)===!1)return R.copy(_),!0}return!1}function g(y){let v=y.uniforms,M=0,L=16;for(let w=0,R=v.length;w<R;w++){let k=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,T=k.length;b<T;b++){let S=k[b],A=Array.isArray(S.value)?S.value:[S.value];for(let C=0,F=A.length;C<F;C++){let D=A[C],B=x(D),O=M%L,J=O%B.boundary,ft=O+J;M+=J,ft!==0&&L-ft<B.storage&&(M+=L-ft),S.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=M,M+=B.storage}}}let _=M%L;return _>0&&(M+=L-_),y.__size=M,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function p(y){let v=y.target;v.removeEventListener("dispose",p);let M=o.indexOf(v.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function m(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}var Zo=class{constructor(t={}){let{canvas:e=cm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let d=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ve,this.toneMapping=Mi,this.toneMappingExposure=1;let v=this,M=!1,L=0,_=0,w=null,R=-1,k=null,b=new re,T=new re,S=null,A=new Ft(0),C=0,F=e.width,D=e.height,B=1,O=null,J=null,ft=new re(0,0,F,D),ct=new re(0,0,F,D),mt=!1,Tt=new Sr,nt=!1,pt=!1,vt=new qt,lt=new qt,bt=new G,wt=new re,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function Vt(){return w===null?B:1}let V=n;function jt(N,K){return e.getContext(N,K)}try{let N={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ql}`),e.addEventListener("webglcontextlost",Y,!1),e.addEventListener("webglcontextrestored",it,!1),e.addEventListener("webglcontextcreationerror",dt,!1),V===null){let K="webgl2";if(V=jt(K,N),V===null)throw jt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let U,$,j,Q,tt,I,E,H,q,ht,ot,At,_t,st,Lt,gt,xt,Pt,zt,Et,Zt,Wt,ut,z;function X(){U=new Mx(V),U.init(),Wt=new Q1(V,U),$=new mx(V,U,t,Wt),j=new $1(V),$.reverseDepthBuffer&&j.buffers.depth.setReversed(!0),Q=new Sx(V),tt=new k1,I=new j1(V,U,j,tt,$,Wt,Q),E=new xx(v),H=new vx(v),q=new Im(V),ut=new dx(V,q),ht=new bx(V,q,Q,ut),ot=new Ax(V,ht,q,Q),zt=new Tx(V,$,I),gt=new gx(tt),At=new z1(v,E,H,U,$,ut,gt),_t=new sy(v,tt),st=new F1,Lt=new X1(U),Pt=new fx(v,E,H,j,ot,u,c),xt=new K1(v,ot,$),z=new ry(V,Q,$,j),Et=new px(V,U,Q),Zt=new wx(V,U,Q),Q.programs=At.programs,v.capabilities=$,v.extensions=U,v.properties=tt,v.renderLists=st,v.shadowMap=xt,v.state=j,v.info=Q}X();let W=new Tl(v,V);this.xr=W,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let N=U.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=U.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(N){N!==void 0&&(B=N,this.setSize(F,D,!1))},this.getSize=function(N){return N.set(F,D)},this.setSize=function(N,K,rt=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=N,D=K,e.width=Math.floor(N*B),e.height=Math.floor(K*B),rt===!0&&(e.style.width=N+"px",e.style.height=K+"px"),this.setViewport(0,0,N,K)},this.getDrawingBufferSize=function(N){return N.set(F*B,D*B).floor()},this.setDrawingBufferSize=function(N,K,rt){F=N,D=K,B=rt,e.width=Math.floor(N*rt),e.height=Math.floor(K*rt),this.setViewport(0,0,N,K)},this.getCurrentViewport=function(N){return N.copy(b)},this.getViewport=function(N){return N.copy(ft)},this.setViewport=function(N,K,rt,at){N.isVector4?ft.set(N.x,N.y,N.z,N.w):ft.set(N,K,rt,at),j.viewport(b.copy(ft).multiplyScalar(B).round())},this.getScissor=function(N){return N.copy(ct)},this.setScissor=function(N,K,rt,at){N.isVector4?ct.set(N.x,N.y,N.z,N.w):ct.set(N,K,rt,at),j.scissor(T.copy(ct).multiplyScalar(B).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(N){j.setScissorTest(mt=N)},this.setOpaqueSort=function(N){O=N},this.setTransparentSort=function(N){J=N},this.getClearColor=function(N){return N.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(N=!0,K=!0,rt=!0){let at=0;if(N){let Z=!1;if(w!==null){let St=w.texture.format;Z=St===eh||St===th||St===Ql}if(Z){let St=w.texture.type,It=St===ni||St===Wi||St===Mr||St===Ps||St===$l||St===Jl,kt=Pt.getClearColor(),Ot=Pt.getClearAlpha(),Yt=kt.r,Kt=kt.g,Ht=kt.b;It?(d[0]=Yt,d[1]=Kt,d[2]=Ht,d[3]=Ot,V.clearBufferuiv(V.COLOR,0,d)):(g[0]=Yt,g[1]=Kt,g[2]=Ht,g[3]=Ot,V.clearBufferiv(V.COLOR,0,g))}else at|=V.COLOR_BUFFER_BIT}K&&(at|=V.DEPTH_BUFFER_BIT,V.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),rt&&(at|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Y,!1),e.removeEventListener("webglcontextrestored",it,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),st.dispose(),Lt.dispose(),tt.dispose(),E.dispose(),H.dispose(),ot.dispose(),ut.dispose(),z.dispose(),At.dispose(),W.dispose(),W.removeEventListener("sessionstart",nu),W.removeEventListener("sessionend",iu),Li.stop()};function Y(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function it(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let N=Q.autoReset,K=xt.enabled,rt=xt.autoUpdate,at=xt.needsUpdate,Z=xt.type;X(),Q.autoReset=N,xt.enabled=K,xt.autoUpdate=rt,xt.needsUpdate=at,xt.type=Z}function dt(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Mt(N){let K=N.target;K.removeEventListener("dispose",Mt),ie(K)}function ie(N){fe(N),tt.remove(N)}function fe(N){let K=tt.get(N).programs;K!==void 0&&(K.forEach(function(rt){At.releaseProgram(rt)}),N.isShaderMaterial&&At.releaseShaderCache(N))}this.renderBufferDirect=function(N,K,rt,at,Z,St){K===null&&(K=Ct);let It=Z.isMesh&&Z.matrixWorld.determinant()<0,kt=tp(N,K,rt,at,Z);j.setMaterial(at,It);let Ot=rt.index,Yt=1;if(at.wireframe===!0){if(Ot=ht.getWireframeAttribute(rt),Ot===void 0)return;Yt=2}let Kt=rt.drawRange,Ht=rt.attributes.position,de=Kt.start*Yt,_e=(Kt.start+Kt.count)*Yt;St!==null&&(de=Math.max(de,St.start*Yt),_e=Math.min(_e,(St.start+St.count)*Yt)),Ot!==null?(de=Math.max(de,0),_e=Math.min(_e,Ot.count)):Ht!=null&&(de=Math.max(de,0),_e=Math.min(_e,Ht.count));let Se=_e-de;if(Se<0||Se===1/0)return;ut.setup(Z,at,kt,rt,Ot);let hn,le=Et;if(Ot!==null&&(hn=q.get(Ot),le=Zt,le.setIndex(hn)),Z.isMesh)at.wireframe===!0?(j.setLineWidth(at.wireframeLinewidth*Vt()),le.setMode(V.LINES)):le.setMode(V.TRIANGLES);else if(Z.isLine){let Gt=at.linewidth;Gt===void 0&&(Gt=1),j.setLineWidth(Gt*Vt()),Z.isLineSegments?le.setMode(V.LINES):Z.isLineLoop?le.setMode(V.LINE_LOOP):le.setMode(V.LINE_STRIP)}else Z.isPoints?le.setMode(V.POINTS):Z.isSprite&&le.setMode(V.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)le.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(U.get("WEBGL_multi_draw"))le.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Gt=Z._multiDrawStarts,ke=Z._multiDrawCounts,he=Z._multiDrawCount,Rn=Ot?q.get(Ot).bytesPerElement:1,ns=tt.get(at).currentProgram.getUniforms();for(let un=0;un<he;un++)ns.setValue(V,"_gl_DrawID",un),le.render(Gt[un]/Rn,ke[un])}else if(Z.isInstancedMesh)le.renderInstances(de,Se,Z.count);else if(rt.isInstancedBufferGeometry){let Gt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,ke=Math.min(rt.instanceCount,Gt);le.renderInstances(de,Se,ke)}else le.render(de,Se)};function Jt(N,K,rt){N.transparent===!0&&N.side===Ge&&N.forceSinglePass===!1?(N.side=Ye,N.needsUpdate=!0,to(N,K,rt),N.side=vn,N.needsUpdate=!0,to(N,K,rt),N.side=Ge):to(N,K,rt)}this.compile=function(N,K,rt=null){rt===null&&(rt=N),p=Lt.get(rt),p.init(K),y.push(p),rt.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),N!==rt&&N.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();let at=new Set;return N.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let St=Z.material;if(St)if(Array.isArray(St))for(let It=0;It<St.length;It++){let kt=St[It];Jt(kt,rt,Z),at.add(kt)}else Jt(St,rt,Z),at.add(St)}),y.pop(),p=null,at},this.compileAsync=function(N,K,rt=null){let at=this.compile(N,K,rt);return new Promise(Z=>{function St(){if(at.forEach(function(It){tt.get(It).currentProgram.isReady()&&at.delete(It)}),at.size===0){Z(N);return}setTimeout(St,10)}U.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let xe=null;function Gn(N){xe&&xe(N)}function nu(){Li.stop()}function iu(){Li.start()}let Li=new od;Li.setAnimationLoop(Gn),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(N){xe=N,W.setAnimationLoop(N),N===null?Li.stop():Li.start()},W.addEventListener("sessionstart",nu),W.addEventListener("sessionend",iu),this.render=function(N,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(K),K=W.getCamera()),N.isScene===!0&&N.onBeforeRender(v,N,K,w),p=Lt.get(N,y.length),p.init(K),y.push(p),lt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Tt.setFromProjectionMatrix(lt),pt=this.localClippingEnabled,nt=gt.init(this.clippingPlanes,pt),x=st.get(N,m.length),x.init(),m.push(x),W.enabled===!0&&W.isPresenting===!0){let St=v.xr.getDepthSensingMesh();St!==null&&Da(St,K,-1/0,v.sortObjects)}Da(N,K,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(O,J),Xt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Xt&&Pt.addToRenderList(x,N),this.info.render.frame++,nt===!0&&gt.beginShadows();let rt=p.state.shadowsArray;xt.render(rt,N,K),nt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let at=x.opaque,Z=x.transmissive;if(p.setupLights(),K.isArrayCamera){let St=K.cameras;if(Z.length>0)for(let It=0,kt=St.length;It<kt;It++){let Ot=St[It];ru(at,Z,N,Ot)}Xt&&Pt.render(N);for(let It=0,kt=St.length;It<kt;It++){let Ot=St[It];su(x,N,Ot,Ot.viewport)}}else Z.length>0&&ru(at,Z,N,K),Xt&&Pt.render(N),su(x,N,K);w!==null&&(I.updateMultisampleRenderTarget(w),I.updateRenderTargetMipmap(w)),N.isScene===!0&&N.onAfterRender(v,N,K),ut.resetDefaultState(),R=-1,k=null,y.pop(),y.length>0?(p=y[y.length-1],nt===!0&&gt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function Da(N,K,rt,at){if(N.visible===!1)return;if(N.layers.test(K.layers)){if(N.isGroup)rt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(K);else if(N.isLight)p.pushLight(N),N.castShadow&&p.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||Tt.intersectsSprite(N)){at&&wt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(lt);let It=ot.update(N),kt=N.material;kt.visible&&x.push(N,It,kt,rt,wt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||Tt.intersectsObject(N))){let It=ot.update(N),kt=N.material;if(at&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),wt.copy(N.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),wt.copy(It.boundingSphere.center)),wt.applyMatrix4(N.matrixWorld).applyMatrix4(lt)),Array.isArray(kt)){let Ot=It.groups;for(let Yt=0,Kt=Ot.length;Yt<Kt;Yt++){let Ht=Ot[Yt],de=kt[Ht.materialIndex];de&&de.visible&&x.push(N,It,de,rt,wt.z,Ht)}}else kt.visible&&x.push(N,It,kt,rt,wt.z,null)}}let St=N.children;for(let It=0,kt=St.length;It<kt;It++)Da(St[It],K,rt,at)}function su(N,K,rt,at){let Z=N.opaque,St=N.transmissive,It=N.transparent;p.setupLightsView(rt),nt===!0&&gt.setGlobalState(v.clippingPlanes,rt),at&&j.viewport(b.copy(at)),Z.length>0&&Qr(Z,K,rt),St.length>0&&Qr(St,K,rt),It.length>0&&Qr(It,K,rt),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function ru(N,K,rt,at){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[at.id]===void 0&&(p.state.transmissionRenderTarget[at.id]=new ii(1,1,{generateMipmaps:!0,type:U.has("EXT_color_buffer_half_float")||U.has("EXT_color_buffer_float")?kr:ni,minFilter:nn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let St=p.state.transmissionRenderTarget[at.id],It=at.viewport||b;St.setSize(It.z,It.w);let kt=v.getRenderTarget();v.setRenderTarget(St),v.getClearColor(A),C=v.getClearAlpha(),C<1&&v.setClearColor(16777215,.5),v.clear(),Xt&&Pt.render(rt);let Ot=v.toneMapping;v.toneMapping=Mi;let Yt=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),p.setupLightsView(at),nt===!0&&gt.setGlobalState(v.clippingPlanes,at),Qr(N,rt,at),I.updateMultisampleRenderTarget(St),I.updateRenderTargetMipmap(St),U.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Ht=0,de=K.length;Ht<de;Ht++){let _e=K[Ht],Se=_e.object,hn=_e.geometry,le=_e.material,Gt=_e.group;if(le.side===Ge&&Se.layers.test(at.layers)){let ke=le.side;le.side=Ye,le.needsUpdate=!0,ou(Se,rt,at,hn,le,Gt),le.side=ke,le.needsUpdate=!0,Kt=!0}}Kt===!0&&(I.updateMultisampleRenderTarget(St),I.updateRenderTargetMipmap(St))}v.setRenderTarget(kt),v.setClearColor(A,C),Yt!==void 0&&(at.viewport=Yt),v.toneMapping=Ot}function Qr(N,K,rt){let at=K.isScene===!0?K.overrideMaterial:null;for(let Z=0,St=N.length;Z<St;Z++){let It=N[Z],kt=It.object,Ot=It.geometry,Yt=at===null?It.material:at,Kt=It.group;kt.layers.test(rt.layers)&&ou(kt,K,rt,Ot,Yt,Kt)}}function ou(N,K,rt,at,Z,St){N.onBeforeRender(v,K,rt,at,Z,St),N.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),Z.onBeforeRender(v,K,rt,at,N,St),Z.transparent===!0&&Z.side===Ge&&Z.forceSinglePass===!1?(Z.side=Ye,Z.needsUpdate=!0,v.renderBufferDirect(rt,K,at,Z,N,St),Z.side=vn,Z.needsUpdate=!0,v.renderBufferDirect(rt,K,at,Z,N,St),Z.side=Ge):v.renderBufferDirect(rt,K,at,Z,N,St),N.onAfterRender(v,K,rt,at,Z,St)}function to(N,K,rt){K.isScene!==!0&&(K=Ct);let at=tt.get(N),Z=p.state.lights,St=p.state.shadowsArray,It=Z.state.version,kt=At.getParameters(N,Z.state,St,K,rt),Ot=At.getProgramCacheKey(kt),Yt=at.programs;at.environment=N.isMeshStandardMaterial?K.environment:null,at.fog=K.fog,at.envMap=(N.isMeshStandardMaterial?H:E).get(N.envMap||at.environment),at.envMapRotation=at.environment!==null&&N.envMap===null?K.environmentRotation:N.envMapRotation,Yt===void 0&&(N.addEventListener("dispose",Mt),Yt=new Map,at.programs=Yt);let Kt=Yt.get(Ot);if(Kt!==void 0){if(at.currentProgram===Kt&&at.lightsStateVersion===It)return cu(N,kt),Kt}else kt.uniforms=At.getUniforms(N),N.onBeforeCompile(kt,v),Kt=At.acquireProgram(kt,Ot),Yt.set(Ot,Kt),at.uniforms=kt.uniforms;let Ht=at.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ht.clippingPlanes=gt.uniform),cu(N,kt),at.needsLights=np(N),at.lightsStateVersion=It,at.needsLights&&(Ht.ambientLightColor.value=Z.state.ambient,Ht.lightProbe.value=Z.state.probe,Ht.directionalLights.value=Z.state.directional,Ht.directionalLightShadows.value=Z.state.directionalShadow,Ht.spotLights.value=Z.state.spot,Ht.spotLightShadows.value=Z.state.spotShadow,Ht.rectAreaLights.value=Z.state.rectArea,Ht.ltc_1.value=Z.state.rectAreaLTC1,Ht.ltc_2.value=Z.state.rectAreaLTC2,Ht.pointLights.value=Z.state.point,Ht.pointLightShadows.value=Z.state.pointShadow,Ht.hemisphereLights.value=Z.state.hemi,Ht.directionalShadowMap.value=Z.state.directionalShadowMap,Ht.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ht.spotShadowMap.value=Z.state.spotShadowMap,Ht.spotLightMatrix.value=Z.state.spotLightMatrix,Ht.spotLightMap.value=Z.state.spotLightMap,Ht.pointShadowMap.value=Z.state.pointShadowMap,Ht.pointShadowMatrix.value=Z.state.pointShadowMatrix),at.currentProgram=Kt,at.uniformsList=null,Kt}function au(N){if(N.uniformsList===null){let K=N.currentProgram.getUniforms();N.uniformsList=Ts.seqWithValue(K.seq,N.uniforms)}return N.uniformsList}function cu(N,K){let rt=tt.get(N);rt.outputColorSpace=K.outputColorSpace,rt.batching=K.batching,rt.batchingColor=K.batchingColor,rt.instancing=K.instancing,rt.instancingColor=K.instancingColor,rt.instancingMorph=K.instancingMorph,rt.skinning=K.skinning,rt.morphTargets=K.morphTargets,rt.morphNormals=K.morphNormals,rt.morphColors=K.morphColors,rt.morphTargetsCount=K.morphTargetsCount,rt.numClippingPlanes=K.numClippingPlanes,rt.numIntersection=K.numClipIntersection,rt.vertexAlphas=K.vertexAlphas,rt.vertexTangents=K.vertexTangents,rt.toneMapping=K.toneMapping}function tp(N,K,rt,at,Z){K.isScene!==!0&&(K=Ct),I.resetTextureUnits();let St=K.fog,It=at.isMeshStandardMaterial?K.environment:null,kt=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:ze,Ot=(at.isMeshStandardMaterial?H:E).get(at.envMap||It),Yt=at.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Kt=!!rt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Ht=!!rt.morphAttributes.position,de=!!rt.morphAttributes.normal,_e=!!rt.morphAttributes.color,Se=Mi;at.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Se=v.toneMapping);let hn=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,le=hn!==void 0?hn.length:0,Gt=tt.get(at),ke=p.state.lights;if(nt===!0&&(pt===!0||N!==k)){let xn=N===k&&at.id===R;gt.setState(at,N,xn)}let he=!1;at.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==ke.state.version||Gt.outputColorSpace!==kt||Z.isBatchedMesh&&Gt.batching===!1||!Z.isBatchedMesh&&Gt.batching===!0||Z.isBatchedMesh&&Gt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Gt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Gt.instancing===!1||!Z.isInstancedMesh&&Gt.instancing===!0||Z.isSkinnedMesh&&Gt.skinning===!1||!Z.isSkinnedMesh&&Gt.skinning===!0||Z.isInstancedMesh&&Gt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Gt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Gt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Gt.instancingMorph===!1&&Z.morphTexture!==null||Gt.envMap!==Ot||at.fog===!0&&Gt.fog!==St||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==gt.numPlanes||Gt.numIntersection!==gt.numIntersection)||Gt.vertexAlphas!==Yt||Gt.vertexTangents!==Kt||Gt.morphTargets!==Ht||Gt.morphNormals!==de||Gt.morphColors!==_e||Gt.toneMapping!==Se||Gt.morphTargetsCount!==le)&&(he=!0):(he=!0,Gt.__version=at.version);let Rn=Gt.currentProgram;he===!0&&(Rn=to(at,K,Z));let ns=!1,un=!1,za=!1,Ae=Rn.getUniforms(),ui=Gt.uniforms;if(j.useProgram(Rn.program)&&(ns=!0,un=!0,za=!0),at.id!==R&&(R=at.id,un=!0),ns||k!==N){$.reverseDepthBuffer?(vt.copy(N.projectionMatrix),hm(vt),um(vt),Ae.setValue(V,"projectionMatrix",vt)):Ae.setValue(V,"projectionMatrix",N.projectionMatrix),Ae.setValue(V,"viewMatrix",N.matrixWorldInverse);let xn=Ae.map.cameraPosition;xn!==void 0&&xn.setValue(V,bt.setFromMatrixPosition(N.matrixWorld)),$.logarithmicDepthBuffer&&Ae.setValue(V,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Ae.setValue(V,"isOrthographic",N.isOrthographicCamera===!0),k!==N&&(k=N,un=!0,za=!0)}if(Z.isSkinnedMesh){Ae.setOptional(V,Z,"bindMatrix"),Ae.setOptional(V,Z,"bindMatrixInverse");let xn=Z.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Ae.setValue(V,"boneTexture",xn.boneTexture,I))}Z.isBatchedMesh&&(Ae.setOptional(V,Z,"batchingTexture"),Ae.setValue(V,"batchingTexture",Z._matricesTexture,I),Ae.setOptional(V,Z,"batchingIdTexture"),Ae.setValue(V,"batchingIdTexture",Z._indirectTexture,I),Ae.setOptional(V,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ae.setValue(V,"batchingColorTexture",Z._colorsTexture,I));let ka=rt.morphAttributes;if((ka.position!==void 0||ka.normal!==void 0||ka.color!==void 0)&&zt.update(Z,rt,Rn),(un||Gt.receiveShadow!==Z.receiveShadow)&&(Gt.receiveShadow=Z.receiveShadow,Ae.setValue(V,"receiveShadow",Z.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(ui.envMap.value=Ot,ui.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&K.environment!==null&&(ui.envMapIntensity.value=K.environmentIntensity),un&&(Ae.setValue(V,"toneMappingExposure",v.toneMappingExposure),Gt.needsLights&&ep(ui,za),St&&at.fog===!0&&_t.refreshFogUniforms(ui,St),_t.refreshMaterialUniforms(ui,at,B,D,p.state.transmissionRenderTarget[N.id]),Ts.upload(V,au(Gt),ui,I)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Ts.upload(V,au(Gt),ui,I),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Ae.setValue(V,"center",Z.center),Ae.setValue(V,"modelViewMatrix",Z.modelViewMatrix),Ae.setValue(V,"normalMatrix",Z.normalMatrix),Ae.setValue(V,"modelMatrix",Z.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){let xn=at.uniformsGroups;for(let Oa=0,ip=xn.length;Oa<ip;Oa++){let lu=xn[Oa];z.update(lu,Rn),z.bind(lu,Rn)}}return Rn}function ep(N,K){N.ambientLightColor.needsUpdate=K,N.lightProbe.needsUpdate=K,N.directionalLights.needsUpdate=K,N.directionalLightShadows.needsUpdate=K,N.pointLights.needsUpdate=K,N.pointLightShadows.needsUpdate=K,N.spotLights.needsUpdate=K,N.spotLightShadows.needsUpdate=K,N.rectAreaLights.needsUpdate=K,N.hemisphereLights.needsUpdate=K}function np(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(N,K,rt){tt.get(N.texture).__webglTexture=K,tt.get(N.depthTexture).__webglTexture=rt;let at=tt.get(N);at.__hasExternalTextures=!0,at.__autoAllocateDepthBuffer=rt===void 0,at.__autoAllocateDepthBuffer||U.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),at.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,K){let rt=tt.get(N);rt.__webglFramebuffer=K,rt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(N,K=0,rt=0){w=N,L=K,_=rt;let at=!0,Z=null,St=!1,It=!1;if(N){let Ot=tt.get(N);if(Ot.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(V.FRAMEBUFFER,null),at=!1;else if(Ot.__webglFramebuffer===void 0)I.setupRenderTarget(N);else if(Ot.__hasExternalTextures)I.rebindTextures(N,tt.get(N.texture).__webglTexture,tt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Ht=N.depthTexture;if(Ot.__boundDepthTexture!==Ht){if(Ht!==null&&tt.has(Ht)&&(N.width!==Ht.image.width||N.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(N)}}let Yt=N.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(It=!0);let Kt=tt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Kt[K])?Z=Kt[K][rt]:Z=Kt[K],St=!0):N.samples>0&&I.useMultisampledRTT(N)===!1?Z=tt.get(N).__webglMultisampledFramebuffer:Array.isArray(Kt)?Z=Kt[rt]:Z=Kt,b.copy(N.viewport),T.copy(N.scissor),S=N.scissorTest}else b.copy(ft).multiplyScalar(B).floor(),T.copy(ct).multiplyScalar(B).floor(),S=mt;if(j.bindFramebuffer(V.FRAMEBUFFER,Z)&&at&&j.drawBuffers(N,Z),j.viewport(b),j.scissor(T),j.setScissorTest(S),St){let Ot=tt.get(N.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ot.__webglTexture,rt)}else if(It){let Ot=tt.get(N.texture),Yt=K||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ot.__webglTexture,rt||0,Yt)}R=-1},this.readRenderTargetPixels=function(N,K,rt,at,Z,St,It){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=tt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&It!==void 0&&(kt=kt[It]),kt){j.bindFramebuffer(V.FRAMEBUFFER,kt);try{let Ot=N.texture,Yt=Ot.format,Kt=Ot.type;if(!$.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=N.width-at&&rt>=0&&rt<=N.height-Z&&V.readPixels(K,rt,at,Z,Wt.convert(Yt),Wt.convert(Kt),St)}finally{let Ot=w!==null?tt.get(w).__webglFramebuffer:null;j.bindFramebuffer(V.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(N,K,rt,at,Z,St,It){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=tt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&It!==void 0&&(kt=kt[It]),kt){let Ot=N.texture,Yt=Ot.format,Kt=Ot.type;if(!$.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=N.width-at&&rt>=0&&rt<=N.height-Z){j.bindFramebuffer(V.FRAMEBUFFER,kt);let Ht=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ht),V.bufferData(V.PIXEL_PACK_BUFFER,St.byteLength,V.STREAM_READ),V.readPixels(K,rt,at,Z,Wt.convert(Yt),Wt.convert(Kt),0);let de=w!==null?tt.get(w).__webglFramebuffer:null;j.bindFramebuffer(V.FRAMEBUFFER,de);let _e=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await lm(V,_e,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ht),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,St),V.deleteBuffer(Ht),V.deleteSync(_e),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,K=null,rt=0){N.isTexture!==!0&&(ko("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,N=arguments[1]);let at=Math.pow(2,-rt),Z=Math.floor(N.image.width*at),St=Math.floor(N.image.height*at),It=K!==null?K.x:0,kt=K!==null?K.y:0;I.setTexture2D(N,0),V.copyTexSubImage2D(V.TEXTURE_2D,rt,0,0,It,kt,Z,St),j.unbindTexture()},this.copyTextureToTexture=function(N,K,rt=null,at=null,Z=0){N.isTexture!==!0&&(ko("WebGLRenderer: copyTextureToTexture function signature has changed."),at=arguments[0]||null,N=arguments[1],K=arguments[2],Z=arguments[3]||0,rt=null);let St,It,kt,Ot,Yt,Kt;rt!==null?(St=rt.max.x-rt.min.x,It=rt.max.y-rt.min.y,kt=rt.min.x,Ot=rt.min.y):(St=N.image.width,It=N.image.height,kt=0,Ot=0),at!==null?(Yt=at.x,Kt=at.y):(Yt=0,Kt=0);let Ht=Wt.convert(K.format),de=Wt.convert(K.type);I.setTexture2D(K,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,K.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,K.unpackAlignment);let _e=V.getParameter(V.UNPACK_ROW_LENGTH),Se=V.getParameter(V.UNPACK_IMAGE_HEIGHT),hn=V.getParameter(V.UNPACK_SKIP_PIXELS),le=V.getParameter(V.UNPACK_SKIP_ROWS),Gt=V.getParameter(V.UNPACK_SKIP_IMAGES),ke=N.isCompressedTexture?N.mipmaps[Z]:N.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,ke.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ke.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,kt),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ot),N.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Z,Yt,Kt,St,It,Ht,de,ke.data):N.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Z,Yt,Kt,ke.width,ke.height,Ht,ke.data):V.texSubImage2D(V.TEXTURE_2D,Z,Yt,Kt,St,It,Ht,de,ke),V.pixelStorei(V.UNPACK_ROW_LENGTH,_e),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Se),V.pixelStorei(V.UNPACK_SKIP_PIXELS,hn),V.pixelStorei(V.UNPACK_SKIP_ROWS,le),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Gt),Z===0&&K.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),j.unbindTexture()},this.copyTextureToTexture3D=function(N,K,rt=null,at=null,Z=0){N.isTexture!==!0&&(ko("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,at=arguments[1]||null,N=arguments[2],K=arguments[3],Z=arguments[4]||0);let St,It,kt,Ot,Yt,Kt,Ht,de,_e,Se=N.isCompressedTexture?N.mipmaps[Z]:N.image;rt!==null?(St=rt.max.x-rt.min.x,It=rt.max.y-rt.min.y,kt=rt.max.z-rt.min.z,Ot=rt.min.x,Yt=rt.min.y,Kt=rt.min.z):(St=Se.width,It=Se.height,kt=Se.depth,Ot=0,Yt=0,Kt=0),at!==null?(Ht=at.x,de=at.y,_e=at.z):(Ht=0,de=0,_e=0);let hn=Wt.convert(K.format),le=Wt.convert(K.type),Gt;if(K.isData3DTexture)I.setTexture3D(K,0),Gt=V.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)I.setTexture2DArray(K,0),Gt=V.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,K.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,K.unpackAlignment);let ke=V.getParameter(V.UNPACK_ROW_LENGTH),he=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Rn=V.getParameter(V.UNPACK_SKIP_PIXELS),ns=V.getParameter(V.UNPACK_SKIP_ROWS),un=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Se.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Se.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ot),V.pixelStorei(V.UNPACK_SKIP_ROWS,Yt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Kt),N.isDataTexture||N.isData3DTexture?V.texSubImage3D(Gt,Z,Ht,de,_e,St,It,kt,hn,le,Se.data):K.isCompressedArrayTexture?V.compressedTexSubImage3D(Gt,Z,Ht,de,_e,St,It,kt,hn,Se.data):V.texSubImage3D(Gt,Z,Ht,de,_e,St,It,kt,hn,le,Se),V.pixelStorei(V.UNPACK_ROW_LENGTH,ke),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,he),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Rn),V.pixelStorei(V.UNPACK_SKIP_ROWS,ns),V.pixelStorei(V.UNPACK_SKIP_IMAGES,un),Z===0&&K.generateMipmaps&&V.generateMipmap(Gt),j.unbindTexture()},this.initRenderTarget=function(N){tt.get(N).__webglFramebuffer===void 0&&I.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?I.setTextureCube(N,0):N.isData3DTexture?I.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?I.setTexture2DArray(N,0):I.setTexture2D(N,0),j.unbindTexture()},this.resetState=function(){L=0,_=0,w=null,j.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===nh?"display-p3":"srgb",e.unpackColorSpace=se.workingColorSpace===_a?"display-p3":"srgb"}};var Tr=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ar=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ll,this.updateRanges=[],this.version=0,this.uuid=_n()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},je=new G,Er=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ln(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ln(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ln(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ln(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Qt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var xf=new G,yf=new re,_f=new re,oy=new G,vf=new qt,bo=new G,yc=new tn,Mf=new qt,_c=new zs,Hs=class extends oe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wu,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new rn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,bo),this.boundingBox.expandByPoint(bo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new tn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,bo),this.boundingSphere.expandByPoint(bo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yc.copy(this.boundingSphere),yc.applyMatrix4(i),t.ray.intersectsSphere(yc)!==!1&&(Mf.copy(i).invert(),_c.copy(t.ray).applyMatrix4(Mf),!(this.boundingBox!==null&&_c.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,_c)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new re,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===wu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Up?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;yf.fromBufferAttribute(i.attributes.skinIndex,t),_f.fromBufferAttribute(i.attributes.skinWeight,t),xf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=_f.getComponent(r);if(o!==0){let a=yf.getComponent(r);vf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(oy.copy(xf).applyMatrix4(vf),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Xi=class extends we{constructor(){super(),this.isBone=!0,this.type="Bone"}},$o=class extends De{constructor(t=null,e=1,n=1,i,r,o,a,c,l=Xe,h=Xe,f,u){super(null,o,a,c,l,h,i,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bf=new qt,ay=new qt,Vs=class s{constructor(t=[],e=[]){this.uuid=_n(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:ay;bf.multiplyMatrices(a,e[r]),bf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new $o(e,t,t,sn,Nn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Xi),this.bones.push(o),this.boneInverses.push(new qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},qi=class extends Qt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ys=new qt,wf=new qt,wo=[],Sf=new rn,cy=new qt,cr=new oe,lr=new tn,wi=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,cy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),Sf.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(Sf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new tn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),lr.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),t.ray.intersectsSphere(lr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ys),wf.multiplyMatrices(n,ys),cr.matrixWorld=wf,cr.raycast(t,wo);for(let o=0,a=wo.length;o<a;o++){let c=wo[o];c.instanceId=r,c.object=this,e.push(c)}wo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new $o(new Float32Array(i*this.count),i,this.count,jl,Nn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Rr=class extends pn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Jo=new G,jo=new G,Tf=new qt,hr=new zs,So=new tn,vc=new G,Af=new G,Gs=class extends we{constructor(t=new ae,e=new Rr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Jo.fromBufferAttribute(e,i-1),jo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Jo.distanceTo(jo);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(i),So.radius+=r,t.ray.intersectsSphere(So)===!1)return;Tf.copy(i).invert(),hr.copy(t.ray).applyMatrix4(Tf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=l){let m=h.getX(x),y=h.getX(x+1),v=To(this,t,hr,c,m,y);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(d),m=To(this,t,hr,c,x,p);m&&e.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=l){let m=To(this,t,hr,c,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=To(this,t,hr,c,g-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function To(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(Jo.fromBufferAttribute(o,i),jo.fromBufferAttribute(o,r),e.distanceSqToSegment(Jo,jo,vc,Af)>n)return;vc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(vc);if(!(c<t.near||c>t.far))return{distance:c,point:Af.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Ef=new G,Rf=new G,Ws=class extends Gs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Ef.fromBufferAttribute(e,i),Rf.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ef.distanceTo(Rf);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Qo=class extends Gs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Yi=class extends pn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cf=new qt,Al=new zs,Ao=new tn,Eo=new G,On=class extends we{constructor(t=new ae,e=new Yi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(i),Ao.radius+=r,t.ray.intersectsSphere(Ao)===!1)return;Cf.copy(i).invert(),Al.copy(t.ray).applyMatrix4(Cf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=u,x=d;g<x;g++){let p=l.getX(g);Eo.fromBufferAttribute(f,p),Pf(Eo,p,c,i,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=u,x=d;g<x;g++)Eo.fromBufferAttribute(f,g),Pf(Eo,g,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pf(s,t,e,n,i,r,o){let a=Al.distanceSqToPoint(s);if(a<e){let c=new G;Al.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ta=class extends De{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],u=n[i+1]-h,d=(o-h)/u;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new Nt:new G);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new G,i=[],r=[],o=[],a=new G,c=new qt;for(let d=0;d<=t;d++){let g=d/t;i[d]=this.getTangentAt(g,new G)}r[0]=new G,o[0]=new G;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ue(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Ue(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Cr=class extends bn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Nt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},El=class extends Cr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rh(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,i(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Ro=new G,Mc=new rh,bc=new rh,wc=new rh,Rl=class extends bn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new G){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Ro.subVectors(i[0],i[1]).add(i[0]),l=Ro);let f=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Ro.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ro),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Mc.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,x,p),bc.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,x,p),wc.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Mc.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),bc.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),wc.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Mc.calc(c),bc.calc(c),wc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new G().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function If(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function ly(s,t){let e=1-s;return e*e*t}function hy(s,t){return 2*(1-s)*s*t}function uy(s,t){return s*s*t}function xr(s,t,e,n){return ly(s,t)+hy(s,e)+uy(s,n)}function fy(s,t){let e=1-s;return e*e*e*t}function dy(s,t){let e=1-s;return 3*e*e*s*t}function py(s,t){return 3*(1-s)*s*s*t}function my(s,t){return s*s*s*t}function yr(s,t,e,n,i){return fy(s,t)+dy(s,e)+py(s,n)+my(s,i)}var ea=class extends bn{constructor(t=new Nt,e=new Nt,n=new Nt,i=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Nt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yr(t,i.x,r.x,o.x,a.x),yr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cl=class extends bn{constructor(t=new G,e=new G,n=new G,i=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new G){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yr(t,i.x,r.x,o.x,a.x),yr(t,i.y,r.y,o.y,a.y),yr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},na=class extends bn{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pl=class extends bn{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends bn{constructor(t=new Nt,e=new Nt,n=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Nt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(xr(t,i.x,r.x,o.x),xr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Il=class extends bn{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(xr(t,i.x,r.x,o.x),xr(t,i.y,r.y,o.y),xr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(If(a,c.x,l.x,h.x,f.x),If(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Nt().fromArray(i))}return this}},Lf=Object.freeze({__proto__:null,ArcCurve:El,CatmullRomCurve3:Rl,CubicBezierCurve:ea,CubicBezierCurve3:Cl,EllipseCurve:Cr,LineCurve:na,LineCurve3:Pl,QuadraticBezierCurve:ia,QuadraticBezierCurve3:Il,SplineCurve:sa}),Ll=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Lf[i.type]().fromJSON(i))}return this}},ra=class extends Ll{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new na(this.currentPoint.clone(),new Nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ia(this.currentPoint.clone(),new Nt(t,e),new Nt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new ea(this.currentPoint.clone(),new Nt(t,e),new Nt(n,i),new Nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new sa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new Cr(t,e,n,i,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var oa=class s extends ae{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new G,h=new Nt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Pr=class extends ra{constructor(t){super(t),this.uuid=_n(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ra().fromJSON(i))}return this}},gy={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=ud(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,u,d;if(n&&(r=My(s,t,r,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(let g=e;g<i;g+=e)f=s[g],u=s[g+1],f<a&&(a=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Ir(r,o,e,a,c,d,0),o}};function ud(s,t,e,n,i){let r,o;if(i===Ly(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Nf(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Nf(r,s[r],s[r+1],o);return o&&Ma(o,o.next)&&(Nr(o),o=o.next),o}function Ki(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ma(e,e.next)||be(e.prev,e,e.next)===0)){if(Nr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ir(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Ay(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?yy(s,n,i,r):xy(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),Nr(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=_y(Ki(s),t,e),Ir(s,t,e,n,i,r,2)):o===2&&vy(s,t,e,n,i,r):Ir(Ki(s),t,e,n,i,r,1);break}}}function xy(s){let t=s.prev,e=s,n=s.next;if(be(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,u=i>r?i>o?i:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&Ms(i,a,r,c,o,l,g.x,g.y)&&be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function yy(s,t,e,n){let i=s.prev,r=s,o=s.next;if(be(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,f=r.y,u=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<f?h<u?h:u:f<u?f:u,x=a>c?a>l?a:l:c>l?c:l,p=h>f?h>u?h:u:f>u?f:u,m=Nl(d,g,t,e,n),y=Nl(x,p,t,e,n),v=s.prevZ,M=s.nextZ;for(;v&&v.z>=m&&M&&M.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&Ms(a,h,c,f,l,u,v.x,v.y)&&be(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==i&&M!==o&&Ms(a,h,c,f,l,u,M.x,M.y)&&be(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&Ms(a,h,c,f,l,u,v.x,v.y)&&be(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==i&&M!==o&&Ms(a,h,c,f,l,u,M.x,M.y)&&be(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function _y(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Ma(i,r)&&fd(i,n,n.next,r)&&Lr(i,r)&&Lr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Nr(n),Nr(n.next),n=s=r),n=n.next}while(n!==s);return Ki(n)}function vy(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Cy(o,a)){let c=dd(o,a);o=Ki(o,o.next),c=Ki(c,c.next),Ir(o,t,e,n,i,r,0),Ir(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function My(s,t,e,n){let i=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=ud(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Ry(l));for(i.sort(by),r=0;r<i.length;r++)e=wy(i[r],e);return e}function by(s,t){return s.x-t.x}function wy(s,t){let e=Sy(s,t);if(!e)return t;let n=dd(e,s);return Ki(n,n.next),Ki(e,e.next)}function Sy(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,c=i.x,l=i.y,h=1/0,f;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&Ms(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Lr(e,s)&&(f<h||f===h&&(e.x>i.x||e.x===i.x&&Ty(i,e)))&&(i=e,h=f)),e=e.next;while(e!==a);return i}function Ty(s,t){return be(s.prev,s,t.prev)<0&&be(t.next,s,s.next)<0}function Ay(s,t,e,n){let i=s;do i.z===0&&(i.z=Nl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Ey(i)}function Ey(s){let t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function Nl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Ry(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ms(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Cy(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Py(s,t)&&(Lr(s,t)&&Lr(t,s)&&Iy(s,t)&&(be(s.prev,s,t.prev)||be(s,t.prev,t))||Ma(s,t)&&be(s.prev,s,s.next)>0&&be(t.prev,t,t.next)>0)}function be(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ma(s,t){return s.x===t.x&&s.y===t.y}function fd(s,t,e,n){let i=Po(be(s,t,e)),r=Po(be(s,t,n)),o=Po(be(e,n,s)),a=Po(be(e,n,t));return!!(i!==r&&o!==a||i===0&&Co(s,e,t)||r===0&&Co(s,n,t)||o===0&&Co(e,s,n)||a===0&&Co(e,t,n))}function Co(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Po(s){return s>0?1:s<0?-1:0}function Py(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&fd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Lr(s,t){return be(s.prev,s,s.next)<0?be(s,t,s.next)>=0&&be(s,s.prev,t)>=0:be(s,t,s.prev)<0||be(s,s.next,t)<0}function Iy(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function dd(s,t){let e=new Ul(s.i,s.x,s.y),n=new Ul(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Nf(s,t,e,n){let i=new Ul(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Nr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ul(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ly(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var _r=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Uf(t),Df(n,t);let o=t.length;e.forEach(Uf);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,Df(n,e[c]);let a=gy.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Uf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Df(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var aa=class s extends ae{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],f=t,u=(e-t)/i,d=new G,g=new Nt;for(let x=0;x<=i;x++){for(let p=0;p<=n;p++){let m=r+p/n*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let x=0;x<i;x++){let p=x*(n+1);for(let m=0;m<n;m++){let y=m+p,v=y,M=y+n+1,L=y+n+2,_=y+1;a.push(v,M,_),a.push(M,L,_)}}this.setIndex(a),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ca=class s extends ae{constructor(t=new Pr([new Nt(0,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ee(i,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(o,2));function l(h){let f=i.length/3,u=h.extractPoints(e),d=u.shape,g=u.holes;_r.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let y=g[p];_r.isClockWise(y)===!0&&(g[p]=y.reverse())}let x=_r.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let y=g[p];d=d.concat(y)}for(let p=0,m=d.length;p<m;p++){let y=d[p];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,m=x.length;p<m;p++){let y=x[p],v=y[0]+f,M=y[1]+f,L=y[2]+f;n.push(v,M,L),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ny(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function Ny(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var la=class s extends ae{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new G,u=new G,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let y=[],v=m/n,M=0;m===0&&o===0?M=.5/e:m===n&&c===Math.PI&&(M=-.5/e);for(let L=0;L<=e;L++){let _=L/e;f.x=-t*Math.cos(i+_*r)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(i+_*r)*Math.sin(o+v*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(_+M,1-v),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let v=h[m][y+1],M=h[m][y],L=h[m+1][y],_=h[m+1][y+1];(m!==0||o>0)&&d.push(v,M,_),(m!==n-1||c<Math.PI)&&d.push(M,L,_)}this.setIndex(d),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ha=class s extends ae{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new G,f=new G,u=new G;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){let x=g/i*r,p=d/n*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){let x=(i+1)*d+g-1,p=(i+1)*(d-1)+g-1,m=(i+1)*(d-1)+g,y=(i+1)*d+g;o.push(x,p,y),o.push(p,m,y)}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var wn=class extends pn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qf,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},mn=class extends wn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Io(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Uy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Dy(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function zf(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let c=0;c!==t;++c)i[o++]=s[a+c]}return i}function pd(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}var Si=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dl=class extends Si{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Su,endingEnd:Su}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tu:r=t,a=2*e-n;break;case Au:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Tu:o=t,c=2*n-e;break;case Au:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),x=g*g,p=x*g,m=-u*p+2*u*x-u*g,y=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*g+1,v=(-1-d)*p+(1.5+d)*x+.5*g,M=d*p-d*x;for(let L=0;L!==a;++L)r[L]=m*o[h+L]+y*o[l+L]+v*o[c+L]+M*o[f+L];return r}},zl=class extends Si{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},kl=class extends Si{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Sn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Io(e,this.TimeBufferType),this.values=Io(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Io(t.times,Array),values:Io(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ls:e=this.InterpolantFactoryMethodDiscrete;break;case Ns:e=this.InterpolantFactoryMethodLinear;break;case Wa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Ns;case this.InterpolantFactoryMethodSmooth:return Wa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&Uy(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Ns;var Ti=class extends Sn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Ls;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ua=class extends Sn{};ua.prototype.ValueTypeName="color";var si=class extends Sn{};si.prototype.ValueTypeName="number";var Ol=class extends Si{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ke.slerpFlat(r,0,o,l-a,o,l,c);return r}},ri=class extends Sn{InterpolantFactoryMethodLinear(t){return new Ol(this.times,this.values,this.getValueSize(),t)}};ri.prototype.ValueTypeName="quaternion";ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends Sn{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Ls;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends Sn{};oi.prototype.ValueTypeName="vector";var fa=class{constructor(t="",e=-1,n=[],i=Dp){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=_n(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(ky(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(Sn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Dy(c);c=zf(c,1,h),l=zf(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new si(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],h=l.name.match(r);if(h&&h.length>1){let f=h[1],u=i[f];u||(i[f]=u=[]),u.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,u,d,g,x){if(d.length!==0){let p=[],m=[];pd(d,p,m,g),p.length!==0&&x.push(new f(u,p,m))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let f=0;f<l.length;f++){let u=l[f].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let d={},g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let x=0;x<u[g].morphTargets.length;x++)d[u[g].morphTargets[x]]=-1;for(let x in d){let p=[],m=[];for(let y=0;y!==u[g].morphTargets.length;++y){let v=u[g];p.push(v.time),m.push(v.morphTarget===x?1:0)}i.push(new si(".morphTargetInfluence["+x+"]",p,m))}c=d.length*o}else{let d=".bones["+e[f].name+"]";n(oi,d+".position",u,"pos",i),n(ri,d+".quaternion",u,"rot",i),n(oi,d+".scale",u,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function zy(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return si;case"vector":case"vector2":case"vector3":case"vector4":return oi;case"color":return ua;case"quaternion":return ri;case"bool":case"boolean":return Ti;case"string":return Ai}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function ky(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=zy(s.type);if(s.times===void 0){let e=[],n=[];pd(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var _i={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Fl=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Oy=new Fl,ai=class{constructor(t){this.manager=t!==void 0?t:Oy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ai.DEFAULT_MATERIAL_NAME="__DEFAULT";var $n={},Bl=class extends Error{constructor(t,e){super(t),this.response=e}},Ur=class extends ai{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=_i.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if($n[t]!==void 0){$n[t].push({onLoad:e,onProgress:n,onError:i});return}$n[t]=[],$n[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=$n[t],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,g=d!==0,x=0,p=new ReadableStream({start(m){y();function y(){f.read().then(({done:v,value:M})=>{if(v)m.close();else{x+=M.byteLength;let L=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let _=0,w=h.length;_<w;_++){let R=h[_];R.onProgress&&R.onProgress(L)}m.enqueue(M),y()}},v=>{m.error(v)})}}});return new Response(p)}else throw new Bl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{_i.add(t,l);let h=$n[t];delete $n[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=$n[t];if(h===void 0)throw this.manager.itemError(t),l;delete $n[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var Hl=class extends ai{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=_i.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=br("img");function c(){h(),_i.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(f){h(),i&&i(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var da=class extends ai{constructor(t){super(t)}load(t,e,n,i){let r=new De,o=new Hl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Xs=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},pa=class extends Xs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Sc=new qt,kf=new G,Of=new G,Dr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;kf.setFromMatrixPosition(t.matrixWorld),e.position.copy(kf),Of.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Of),e.updateMatrixWorld(),Sc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Vl=class extends Dr{constructor(){super(new Pe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Us*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},qs=class extends Xs{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Vl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ff=new qt,ur=new G,Tc=new G,Gl=class extends Dr{constructor(){super(new Pe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ur.setFromMatrixPosition(t.matrixWorld),n.position.copy(ur),Tc.copy(n.position),Tc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Tc),n.updateMatrixWorld(),i.makeTranslation(-ur.x,-ur.y,-ur.z),Ff.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ff)}},ma=class extends Xs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Gl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Wl=class extends Dr{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends Xs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Wl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ei=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var ga=class extends ai{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=_i.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return _i.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){i&&i(l),_i.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});_i.add(t,c),r.manager.itemStart(t)}};var oh="\\[\\]\\.:\\/",Fy=new RegExp("["+oh+"]","g"),ah="[^"+oh+"]",By="[^"+oh.replace("\\.","")+"]",Hy=/((?:WC+[\/:])*)/.source.replace("WC",ah),Vy=/(WCOD+)?/.source.replace("WCOD",By),Gy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ah),Wy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ah),Xy=new RegExp("^"+Hy+Vy+Gy+Wy+"$"),qy=["material","materials","bones","map"],Xl=class{constructor(t,e,n){let i=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fy,"")}static parseTrackName(t){let e=Xy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);qy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Xl;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var D_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ql}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ql);var et={title:"Hillside Mail Carrier",tagline:"Ride a tired old motorbike up steep alleys and toss the mail as you go",post:"Hillside Post Office",loading:"Sorting the mail",failed:"The game could not load. Please refresh the page.",paths:{M:"Summit Road",A1:"Market Lane",A2:"Steep Lane",B1:"Well Lane",B2:"Ivy Lane",C1:"Garden Lane",C2:"Field Path",O:"Lookout Way",R:"Reservoir Rd",S1:"First Steps",S2:"Second Steps",S3:"Third Steps",S4:"Fourth Steps",S5:"Long Steps"},shops:["HILLSIDE POST","LAST STOP NOODLES","SUNRISE BARBER","LUCKY GROCERY","SUMMIT LAUNDRY","MOONLIGHT PHOTO","ALLEY HARDWARE","OLD RICE MILL","SUNNY PHARMACY","SEASIDE PAPER","HILLTOP TEA","DAWN TOFU"],ways:["↑ WELL LN","↑ LOOKOUT","MARKET →","← GARDEN","RESERVOIR →","← BUS STOP","TEMPLE ↑","CHAPEL ↑"],spots:{depot:"Post office",well:"The well",church:"Chapel",lookout:"Lookout",temple:"Temple",lake:"Reservoir",shrine:"Fortune teller",field1:"Garden",field2:"Field",school:"School"},addr:(s,t)=>`${t} ${s}`,m:s=>`${s}m`,won:s=>`₩${s.toLocaleString("en-US")}`,sec:s=>`${s}s`,clock:s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`,start:"First day",cont:s=>`Start day ${s}`,resume2:"Back to the route",daily:"Daily route",dailyDone:s=>`Today ${s}`,free:"Free ride",garage:"Garage",book:"Stamp album",days:"Work log",day:s=>`Day ${s}`,lockDaily:"Opens on day 4",close:"Close",back:"Back",next:"Next day",again:"Try again",home:"Main menu",keys:"W A S D to ride · Hold the mouse or Space to aim, let go to throw · Shift to slide · M map · R back to the road",go:"Set off",stops:s=>`${s} deliveries`,goals:"Three stars",par:s=>`Finish within ${et.clock(s)}`,all:"Deliver everything",goal:{combo:s=>`Chain ${s} without a break`,jump:s=>s===1?"Make a high jump":`Make ${s} high jumps`,nofall:()=>"Never fall off",nobite:()=>"Never get bitten",frag:s=>`Keep the parcel above ${s}`,perfect:s=>s===1?"Land a bullseye":`Land ${s} bullseyes`,nowrong:()=>"No wrong mailboxes",ontime:()=>"No urgent mail late",dry:s=>`Stay under ${s} wetness`},dayNames:["First day","Stairs are for going down","Ring the bell","A shower and a dog called Tofu","Fragile","Blackout","The washed-out address","Telegram","Before the rain","First snow","Snowbound","Thirty years late","Daily route","Free ride"],dayText:["Twelve letters, that is all. Do not stop, just throw. Nobody gets up this hill from a standstill.","The market lanes are narrow. Flying off the stairs is fine. We all grew up doing it.","Registered mail goes into a real hand. Ring the bell and wait a moment.","A dog called Tofu lives on Well Lane. Sweet name. Very fond of postal trousers.","It is a glass wind chime for the lookout. Bumps will break it. Take this one gently.","The whole hill is dark. The electrician is waiting at the chapel for the fuse box key.","Rain washed the address off one letter. The older neighbours might know whose it is.","A telegram goes first, always. Another could come in while you are out, so keep an ear open.","They say rain is coming over the reservoir. Paper hates rain. Hurry and you may beat it.","The pharmacy left medicine with us. Once it snows, the old folks cannot come down for it.","The snow has settled. If it gets slippery, follow Tofu. He knows the way.","We found a letter behind the office bookcase. The postmark is thirty years old. It is for someone called Oki.","Fifteen letters, new every day. See how long you can keep the chain going.","It is your day off. Look for hidden stamps, or just ride."],rule:["Hold Throw and the ring shrinks. Let go while it is small for a bullseye.","Hit a plank ramp or a staircase fast and you will fly. Throws from the air pay more.","Blue envelopes are registered. Stop by the gate and the bell rings.","When Tofu gives chase, outrun him or jump away. Wet mail pays less.","The parcel’s condition is at the top of the screen. Knocks and bumps bring it down.","Your headlight is all you have. Hand over the key and the lights come back.","Someone will call you from the roadside. Stop and ask, then find the mailbox that fits the clue.","Red envelopes are on a timer. New telegrams can arrive on the way.","The rain starts in one minute. The back wheel slides on dirt.","Green envelopes are medicine. Hand them over in time. Deeper snow is more slippery.","On snow, turn early and ease off. Tofu’s paw prints mark the fastest way.","Finish today’s mail first, then look for Oki.","",""],newRule:"New today",coach:{ride:["Push up on the left to ride","W to ride, A and D to steer"],aim:["See an envelope? Hold Throw","See an envelope? Hold the mouse button"],rel:["Let go when the ring is small","Let go when the ring is small"],chain:["Keep moving and chain them for more pay","Keep moving and chain them for more pay"],drift:["Try Slide on the bends","Try sliding round bends with Shift"]},throw:"Throw",slide:"Slide",left:"to go",pauseT:"Taking a breather",pause:"Pause",map:"Map",resume:"Keep riding",recover:"Back to the road",quit:"Main menu",restart:"Start over",restartAsk:"Erase your money, bikes and stamps?",yes:"Erase",no:"Keep",pop:{jump:s=>`${s}s in the air`,miss:"Missed",perfect:"Bullseye",air:"Airborne",drift:"Sliding",run:"On the move",far:"Long throw",ok:"In",late:"Late",intime:"On time",frag:s=>`Condition ${s}`,shake:"Shook him off"},combo:"chain",comboEnd:s=>`Chain ended at ${s}`,frag:"Parcel",wet:"Wet",late:"Late",kindNew:{L:"Here is the next bundle",T:"A telegram. Red envelope first",D:"One more bag of medicine",S:"Now you know where it goes",A:"Geumja at the well is calling you",P:"There is one parcel"},kindDone:{R:"Registered mail",P:"Parcel",F:"Wind chime",T:"Telegram",D:"Medicine",S:"Delivered"},byHand:"Stop close by and hand this one over",tooFar:"A little closer",wrong:"Wrong house. The letter came back",rang:"Ding dong. Wait for them to come out",lateNow:"It is late. Deliver it anyway",rainNow:"Here comes the rain",firstSnow:"The first snow",dogUp:"Tofu is awake. Go!",dogTreat:"Tofu is following. Stop and give him a treat",friend:"You and Tofu are friends now",bitten:"He got your trousers, and chewed a letter",xaddr:"Somewhere on Ivy Lane",ask:"Ask",reset:"Back on the road",noteBox:"Brown gate, tiled roof",gotStamp:(s,t)=>`Stamp: ${s} ${t}/16`,clue:["They live on Ivy Lane. The gate was brown. Geumja at the well will know about the roof.","That house has a tiled roof. There are two brown gates on Ivy Lane, and it is not the one with the tin roof.","Oki? That is what we all called Yeonok. She lives alone on Field Path now."],who:{boss:"Postmaster",geumja:"Geumja",seokju:"Old Seokju",sora:"Sora",woosik:"Woosik, electrician",jeongsun:"Jeongsun, noodle shop",monk:"Monk",keeper:"Bell keeper",dalsu:"Dalsu, barber",yeonok:"Yeonok",mudang:"Fortune teller",minho:"Minho",teacher:"Teacher"},lines:[{129:"I got the job, brother. New trainers for you on payday.",132:"The pot you lent me is still going strong. I will bring it back soon.",87:"I hear there is a new mail carrier. I hope they learn the lanes.",94:"Mum, the cherry trees are all out here. How about there?",97:"This is for last month’s photos. Keep the change."},{14:"Gran, I am coming for the holidays. I will dig all the potatoes.",8:"I will settle my haircut tab this month. I mean it.",139:"Your persimmon tree leans over our wall. Half the fruit each?",26:"I took your blankets off the roof before it rained.",87:"I was counting the steps and lost my place at 190. Starting again."},{102:"My barber’s licence came. Now I am a real barber.",145:"I got in! The school across the sea. I will tell Mum tonight.",185:"My grandchild is getting married. Time to air the good clothes.",187:"All twenty-two of us wrote a line. Get well soon, teacher.",147:"Leave the watermelon in the well. We will eat it tonight.",17:"The cicadas drown out the phone, so I am writing instead."},{28:"Rainy days make me think of your pancakes.",45:"A new collar for Tofu. Please do not tie him up, though.",33:"My new ladle is here. Come and eat when the rain stops.",41:"Two umbrellas. One is for next door, no arguing.",151:"I recorded the rain for you. Play it when you cannot sleep."},{163:"I cannot see the sea from here. Send me one photo of yours.",200:"I will come this year, I promise. We will watch the sun go down.",lookout:"When the chime rings, you can tell where the wind comes from.",154:"They would not take money for the chime. They just want it heard far away.",112:"We said we would watch the stars from the roof. I will bring the mat."},{64:"The candles are in the second kitchen drawer.",54:"I still remember the story Mum told when the lights went out.",church:"You brought the key. Right, here we go.",57:"I put new batteries in the torch. It is on the shoe rack.",73:"With the lights off, look how many stars there were."},{153:"You are coming before the ginkgo leaves fall, right?",37:"To whoever gave Tofu a treat: he waits at the gate for you now.",191:"You found me. I waited ten years for this answer.",46:"I put a maple leaf in here. Sorry if it crumbled.",32:"We make kimchi next week. Just bring gloves."},{155:"A GIRL. MOTHER AND BABY WELL.",35:"PASSED INTERVIEW. START MONDAY. WILL PHONE TONIGHT.",church:"One more day to ring the bell. A baby has been born.",150:"Do not send congratulations. Come and say it.",55:"The last bus has moved. Ten past ten now."},{217:"Money for the seedlings. Two cabbages will do in return.",210:"In the morning mist, the bridge looks like it is floating.",temple:"You beat the rain. I will ring the bell myself.",211:"Our cabbage is as big as a head. I used a ruler so you would believe me.",181:"A little lotus tea. Let the water cool before you pour."},{79:"You came up in this snow? Come in and warm your hands.",5:"I am gladder to see a face than the medicine.",99:"I am fine. Look in on the man below, will you?",133:"Scatter the ash on the ice first, says the man downstairs.",20:"You left one glove here, yes? Send me the other one too."},{168:"A sledge! Dad sent it!",193:"For a frozen pipe: wrap a towel round it, then use lukewarm water.",27:"My brother is on the train. He gets here tonight.",164:"We used a tangerine for the snowman’s nose, not a carrot.",41:"I bought the New Year envelopes early. There will not be much in them."},{84:"I painted the lookout bench. Sit down once it dries.",210:"Someone still writes like this? Then take him her answer.",156:"…It says the lookout. Wait, let me put my shoes on.",lookout:"Sorry I am late. No, you came. That is enough.",138:"This is my new address. I live on the hill now.",97:"Next time you pass, stay for a cup of tea."}],fin:["Petals follow the road downhill","You can see all the way to the sea","The whole hill feels lively","The rain has stopped","The sun drops into the sea","The lights are back on","Tofu walked you home","The chapel bell is ringing","A temple bell in the first drops of rain","Snow has settled on everything","Tyre tracks beside the paw prints","It arrived, thirty years later"],finD:"Done for today",ending:["A letter can be late. It still has somewhere to go.","The post office opens at nine tomorrow, as always. The daily route and the free ride are open for good."],doneT:"All delivered",pay:"Today’s pay",time:"Time",best:"Longest chain",score:"Score",perfect:"Bullseyes",wetCut:"Docked for wet mail",rankUp:s=>`Promoted: ${s}`,stampT:s=>`Stamps found ${s}/16`,stampHint:"Spinning stamps are tucked away in lane ends and behind walls. Each one pays ₩150.",have:"You have",sum:s=>`${s} delivered`,bestScore:s=>`Best day ${s}`,ranks:["Temp carrier","Mail carrier","Senior carrier","Head carrier","Honorary carrier"],bikes:[["Old 90","The post office’s old faithful"],["Summit 110","Power to spare on the climbs"],["Breeze Electric","Quiet, and the fastest of all"]],ride:"Riding",use:"Ride",full:"Fully upgraded",buy:"Fit",paint:"Paint",bikesT:"Bikes",partsT:"Parts",noMoney:"Not enough money",parts:{tire:["Tyres","More grip on dirt and snow"],susp:["Suspension","Softer bumps, safer parcels"],brake:["Brakes","Stop in less road"],bag:["Mailbag","More time to keep a chain"],lamp:["Headlight","See further at night"],screen:["Windshield","A bit faster, a bit drier"]},stamps:["Market corner","Rooftop cat","Sparrows","First steps","Blossom","Well bucket","Washing line","Ivy","Stone steps","Clay jars","Cabbages","Power pole","Telescope","Scarecrow","Lotus leaf","Snowman"]};var gn=s=>()=>{s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},yt=(s,t,e)=>s<t?t:s>e?e:s,Dt=(s,t,e)=>s+(t-s)*e,Ee=(s,t,e)=>{let n=yt((e-s)/(t-s),0,1);return n*n*(3-2*n)},Yy=[{id:"M",kind:"road",hw:3,p:[[-78,108,0],[-52,106,.4],[-30,104,1.2],[20,100,3],[65,92,5.4],[96,77,8.2],[105,61,10.4],[90,50,12.2],[45,52,14.2],[0,56,16.6],[-45,50,19],[-86,38,22],[-105,21,24.6],[-92,5,26.8],[-50,4,29],[-5,10,31],[40,6,33.4],[76,-8,36],[95,-30,39],[84,-51,41.8],[45,-62,44.6],[5,-66,46.2],[-35,-76,44.4],[-70,-90,42],[-92,-99,41.4]]},{id:"A1",kind:"alley",hw:1.7,p:[["M",-58,106],[-66,92,4.2],[-54,79,8],[-20,77,9.4],[15,77,9.4],[50,74,9],[74,78,8],["M",90,81]]},{id:"A2",kind:"alley",hw:1.6,p:[["A1",-50,78],[-64,68,12.4],[-84,60,17],["M",-90,36]]},{id:"B1",kind:"alley",hw:1.7,p:[["M",66,50],[61,36,17.4],[38,29,21],[5,31,23.4],[-30,28,23.8],[-62,25,24],[-86,21,24.4],["M",-105,21]]},{id:"B2",kind:"alley",hw:1.6,p:[["B1",58,35],[80,32,22],[100,18,27.6],[106,-6,33.6],["M",95,-30]]},{id:"C1",kind:"alley",hw:1.7,p:[["M",-58,4],[-64,-14,33],[-42,-30,37.4],[-5,-32,39.6],[30,-32,40],[66,-31,39.6],["M",95,-34]]},{id:"C2",kind:"dirt",hw:1.7,p:[["C1",-46,-28],[-70,-40,39.2],[-90,-58,40],[-88,-80,41.4],["M",-74,-92]]},{id:"O",kind:"alley",hw:1.6,p:[["M",52,-60],[62,-76,48.6],[78,-88,51.4],[84,-100,52.4]]},{id:"R",kind:"dirt",hw:1.6,p:[["M",8,-66],[18,-84,44.6],[6,-104,42.6],[-28,-113,41.6],[-58,-110,41.4],["M",-78,-94]]},{id:"S1",kind:"stair",hw:1.5,p:[["M",-8,102],["A1",-7,77],["M",-3,56]]},{id:"S2",kind:"stair",hw:1.4,p:[["A1",44,75],["M",42,52]]},{id:"S3",kind:"stair",hw:1.5,p:[["M",8,56],["B1",7,31],["M",2,10]]},{id:"S4",kind:"stair",hw:1.4,p:[["M",-45,50],["B1",-42,27],["M",-44,5]]},{id:"S5",kind:"stair",hw:1.6,p:[["M",18,9],[17,-12,36],["C1",16,-32],["M",14,-66]]}],Bt=131,Un=.5,ue=Bt*2/Un+1,an=[{id:"depot",x:-86,z:111,r:11,y:0,pad:1},{id:"well",x:13,z:38.5,r:5.2,y:21.6,pad:1},{id:"church",x:-30,z:-45,r:11.5,y:40.6,pad:1},{id:"lookout",x:87,z:-106,r:8,y:52.6,pad:1},{id:"temple",x:-106,z:-106,r:13,y:41.8,pad:1},{id:"lake",x:-28,z:-95,r:17},{id:"shrine",x:-72,z:14.5,r:6,y:25,pad:1},{id:"field1",x:-64,z:-58,r:15},{id:"field2",x:-104,z:-72,r:10},{id:"school",x:52,z:-46,r:0}],ba=[["depot",-7.2,0,5.2,3.2,Math.PI/2,4.6],["depot",1.5,8.8,4.6,1.35,0,3],["well",.4,.4,1.05,1.05,0,2.6],["church",0,-3,4,6,0,7],["church",0,4,1.7,1.5,0,12],["temple",-4.6,-4.2,6.4,4.6,.95,6],["temple",7,-7,1.9,1.9,.3,4.6],["temple",1.4,5.8,.9,.9,.95,5],["lookout",1.6,-1.2,2.5,2.5,.3,4.4],["shrine",-1.4,-2,2.5,1.9,.1,3.4],["shrine",3.6,-1.6,.7,.7,0,9],["shrine",-4.4,1.2,.16,.16,0,8],["field1",3,-4,5,1.7,.25,2]],Ky=[["M",112,-1],["M",222,1],["M",285,-1],["M",372,1],["M",440,-1],["M",508,1],["M",583,-1],["M",664,1],["M",777,-1],["M",806,1],["R",78,1]],Te={x:-28,z:-95,rx:20,rz:11,y:39.9},md=(s,t,e,n,i)=>.5*(2*t+(e-s)*i+(2*s-5*t+4*e-n)*i*i+(3*t-s-3*e+n)*i*i*i);function Zy(){let s={},t=(e,n,i)=>{let r=s[e],o=0,a=1e9;for(let c=0;c<r.n;c++){let l=(r.x[c]-n)**2+(r.z[c]-i)**2;l<a&&(a=l,o=c)}return o};for(let e of Yy){let n=[],i=[];for(let p of e.p)if(typeof p[0]=="string"){let m=s[p[0]],y=t(p[0],p[1],p[2]);i.push({at:n.length,to:p[0],i:y}),n.push([m.x[y],m.z[y],m.y[y]])}else n.push(p);let r=[],o=[],a=[],c=[];for(let p=0;p<n.length-1;p++){let m=n[Math.max(0,p-1)],y=n[p],v=n[p+1],M=n[Math.min(n.length-1,p+2)],L=Math.hypot(v[0]-y[0],v[1]-y[1]),_=Math.max(2,Math.round(L));for(let w=0;w<_;w++){let R=w/_;r.push(e.kind==="stair"?Dt(y[0],v[0],R):md(m[0],y[0],v[0],M[0],R)),o.push(e.kind==="stair"?Dt(y[1],v[1],R):md(m[1],y[1],v[1],M[1],R)),a.push(Dt(y[2],v[2],R))}}let l=n[n.length-1];r.push(l[0]),o.push(l[1]),a.push(l[2]);let h=r.length,f=e.kind==="stair"?2:8,u=a.map((p,m)=>{let y=Math.min(f,m,h-1-m),v=0;for(let M=-y;M<=y;M++)v+=a[m+M];return v/(2*y+1)}),d=[0];for(let p=1;p<h;p++)d.push(d[p-1]+Math.hypot(r[p]-r[p-1],o[p]-o[p-1]));let g=[],x=[];for(let p=0;p<h;p++){let m=Math.max(0,p-1),y=Math.min(h-1,p+1),v=Math.hypot(r[y]-r[m],o[y]-o[m])||1;g.push((r[y]-r[m])/v),x.push((o[y]-o[m])/v)}s[e.id]={id:e.id,kind:e.kind,hw:e.hw,n:h,x:r,z:o,y:u,s:d,tx:g,tz:x,len:d[h-1],join:i}}return s}var ch=(s,t,e)=>{let n=t.x-s.x,i=t.z-s.z,r=[[s.c,-s.s],[s.s,s.c],[t.c,-t.s],[t.s,t.c]];for(let[o,a]of r){let c=s.hw*Math.abs(s.c*o-s.s*a)+s.hd*Math.abs(s.s*o+s.c*a),l=t.hw*Math.abs(t.c*o-t.s*a)+t.hd*Math.abs(t.s*o+t.c*a);if(Math.abs(n*o+i*a)>c+l+e)return!1}return!0},$i=(s,t,e)=>[s.x+t*s.c+e*s.s,s.z-t*s.s+e*s.c];function gd(s=41){let t=gn(s),e=Zy(),n=Object.values(e),i=new Float32Array(ue*ue),r=new Float32Array(ue*ue),o=new Float32Array(ue*ue).fill(99),a=new Uint8Array(ue*ue),c=(U,$)=>[(U+Bt)/Un,($+Bt)/Un],l={road:4,alley:1.6,dirt:1,stair:.8};for(let U of n){let $=new Map,j=U.hw+1.4;for(let Q=0;Q<U.n-1;Q++){let tt=U.x[Q],I=U.z[Q],E=U.x[Q+1],H=U.z[Q+1],q=E-tt,ht=H-I,ot=q*q+ht*ht,[At,_t]=c(Math.min(tt,E)-j,Math.min(I,H)-j),[st,Lt]=c(Math.max(tt,E)+j,Math.max(I,H)+j);for(let gt=Math.max(0,Math.ceil(_t));gt<=Math.min(ue-1,Lt);gt++)for(let xt=Math.max(0,Math.ceil(At));xt<=Math.min(ue-1,st);xt++){let Pt=xt*Un-Bt,zt=gt*Un-Bt,Et=yt(((Pt-tt)*q+(zt-I)*ht)/ot,0,1),Zt=Math.hypot(Pt-tt-q*Et,zt-I-ht*Et);if(Zt>j)continue;let Wt=gt*ue+xt,ut=$.get(Wt);(!ut||Zt<ut[0])&&$.set(Wt,[Zt,Dt(U.y[Q],U.y[Q+1],Et)])}}for(let[Q,[tt,I]]of $){let E=yt((j-tt)/1.4,0,1),H=E*E*l[U.kind]+1e-4;if(r[Q]+=I*H,i[Q]+=H,tt-U.hw<o[Q]&&(o[Q]=tt-U.hw),tt<U.hw+.1){let q={road:4,alley:3,dirt:1,stair:2}[U.kind];q>a[Q]&&(a[Q]=q)}}}for(let U=0;U<ue*ue;U++)i[U]&&(r[U]/=i[U]);let h=Bt+1,f=new Float32Array(h*h),u=new Float32Array(h*h),d=[[-131,60],[-104,50],[-62,47],[6,31],[54,16],[102,1.4],[116,-2],[131,-10]],g=(U,$)=>{let j=0;for(let Q=0;Q<d.length-1;Q++)$>=d[Q][0]&&(j=Dt(d[Q][1],d[Q+1][1],yt(($-d[Q][0])/(d[Q+1][0]-d[Q][0]),0,1)));return j+7*Ee(80,131,Math.abs(U))*Ee(125,80,$)+1.4*Math.sin(U*.061+$*.03)+.9*Math.sin($*.11-U*.043)},x=(U,$)=>$*4*ue+U*4,p=(U,$)=>$*h+U,m=[],y=U=>{for(let $=0;$<h;$++)for(let j=0;j<h;j++){let Q=p(j,$),tt=j*2-Bt,I=$*2-Bt;if(j===0||$===0||j===h-1||$===h-1){u[Q]=1,f[Q]=g(tt,I);continue}}for(let $=0;$<U;$++){let j=$<U-6?1.82:1;for(let Q=1;Q<h-1;Q++)for(let tt=1;tt<h-1;tt++){let I=p(tt,Q);if(u[I])continue;let E=(f[I-1]+f[I+1]+f[I-h]+f[I+h])*.25;f[I]+=(E*.985+g(tt*2-Bt,Q*2-Bt)*.015-f[I])*j}}};for(let U=0;U<h;U++)for(let $=0;$<h;$++){let j=p($,U),Q=$*2-Bt,tt=U*2-Bt;f[j]=g(Q,tt);let I=$*4,E=U*4;if(I<ue&&E<ue){let q=E*ue+I;o[q]<.7&&(f[j]=r[q],u[j]=1)}for(let q of an)q.pad&&!u[j]&&Math.hypot(Q-q.x,tt-q.z)<q.r&&(f[j]=q.y,u[j]=1);let H=((Q-Te.x)/Te.rx)**2+((tt-Te.z)/Te.rz)**2;H<1&&!u[j]&&(f[j]=Te.y-.5-2.2*(1-H),u[j]=1)}y(160);let v=(U,$)=>{let j=yt((U+Bt)/2,0,h-1.001),Q=yt(($+Bt)/2,0,h-1.001),tt=j|0,I=Q|0,E=j-tt,H=Q-I,q=p(tt,I);return Dt(Dt(f[q],f[q+1],E),Dt(f[q+h],f[q+h+1],E),H)},M=[],L=[],_=["giwa","slate","flat"],w=["#e9dcc3","#d8c4a0","#c9d3cf","#e6cdb4","#b9cbd0","#dfe0d6","#cf9d83","#e8d79f","#a9bfae","#d9b7a8"],R={giwa:["#4a5259","#3f474d","#5a5550","#50606a"],slate:["#c0674a","#4f8f9c","#d08a4c","#6b8f63","#a5543f","#5d7fa3"],flat:["#6f9a78","#7a9a86","#8f938c","#5f8f7a"]},k=["#2f7d6b","#2d6aa0","#b7472f","#d9a03a","#4c8f4e","#7b4b3a","#5a8db5"],b=(U,$,j)=>{for(let Q of n)for(let tt=0;tt<Q.n;tt++){let I=Q.x[tt]-U.x,E=Q.z[tt]-U.z;if(Math.abs(I)>16||Math.abs(E)>16)continue;let H=Math.abs(I*U.c-E*U.s)-U.hw,q=Math.abs(I*U.s+E*U.c)-U.hd;if(Math.hypot(Math.max(H,0),Math.max(q,0))<Q.hw+(Q.id===$?.7:j))return!1}return!0},T={M:1,A1:1,B1:1,A2:1,C1:1,B2:1,O:.5,C2:.12,R:.14,S1:.5,S3:.5,S4:.5,S5:.5},S={};for(let U of["A1","B1","C1","M","A2","B2","O","S5","C2","R"])for(let $ of[1,-1]){let j=e[U],Q=4+(t()*4|0);for(;Q<j.n-4;){let tt=6.4+t()*3.2,I=5.2+t()*2.2,E=U==="M"?2+t()*.8:1.5+t()*.8,H=j.tx[Q],q=j.tz[Q],ht=-q*$,ot=H*$,At=j.hw+E+I/2,_t=Math.atan2(-ht,-ot)+(t()-.5)*.05,st={x:j.x[Q]+ht*At,z:j.z[Q]+ot*At,yaw:_t,c:Math.cos(_t),s:Math.sin(_t),hw:tt/2,hd:I/2,path:U,i:Q,side:$};if(!(t()<T[U]&&Math.abs(st.x)<119&&Math.abs(st.z)<119&&st.z<116&&b(st,U,1)&&!M.some(Et=>ch(st,Et,1))&&!an.some(Et=>Et.r&&Math.hypot(st.x-Et.x,st.z-Et.z)<Et.r+Math.max(st.hw,st.hd)+(Et.id==="lake"?6:.5)))){Q+=2;continue}let gt=v(st.x,st.z),xt=j.y[Q],Pt=gt-xt;st.up=Pt>0,st.y=Pt>0?xt+yt(Pt*.5,.15,1.7):xt-yt(-Pt*.75,0,2.7),Math.abs(st.y-xt)<.5&&(st.y=xt+.12),st.py=xt;let zt=st.y<xt-1.2;st.roof=U==="M"&&t()<.45?"flat":_[t()*3|0],st.floors=st.roof!=="giwa"&&t()<(U==="M"?.5:zt?.12:.28)?2:1,st.fh=2.55,st.h=st.floors*st.fh+.1,st.wall=w[t()*w.length|0],st.brick=st.roof!=="giwa"&&t()<.32,st.rc=R[st.roof][t()*R[st.roof].length|0],st.gate=k[t()*k.length|0],st.seed=t()*1e9|0,st.shop=U==="M"&&!zt&&st.y-xt<.5&&j.s[Q]<260&&t()<.6,st.no=S[U]=(S[U]||0)+1,st.set=E,st.id=M.length,st.rise=st.roof==="giwa"?1.55:st.roof==="slate"?.95:0,M.push(st),Q+=Math.max(3,Math.round(tt/2+3.6+t()*2.2))}}let A=[];for(let U=0;U<5200&&A.length<190;U++){let $=(t()-.5)*236,j=-100+t()*206,Q=5.4+t()*3,tt=4.6+t()*2,I=(t()<.85?0:Math.PI/2*(t()<.5?1:-1))+(t()-.5)*.24,E={x:$,z:j,yaw:I,c:Math.cos(I),s:Math.sin(I),hw:Q/2,hd:tt/2};if(t()<Ee(75,118,Math.abs($))*.75||!b(E,"",1.5)||M.some(q=>ch(E,q,.9))||A.some(q=>ch(E,q,.8))||an.some(q=>q.r&&Math.hypot($-q.x,j-q.z)<q.r+4+(q.id==="lake"?6:0)))continue;let H={...E,fill:1,y:v($,j)+.25,roof:_[t()*3|0],floors:t()<.16?2:1,fh:2.55,wall:w[t()*w.length|0],brick:t()<.2,gate:k[t()*k.length|0],seed:t()*1e9|0,id:1e3+A.length};H.roof==="giwa"&&(H.floors=1,H.brick=!1),H.h=H.floors*H.fh+.1,H.rc=R[H.roof][t()*R[H.roof].length|0],H.rise=H.roof==="giwa"?1.55:H.roof==="slate"?.95:0,H.py=H.y,A.push(H)}for(let U of[...M,...A])for(let $=0;$<h;$++){let j=$*2-Bt;if(!(Math.abs(j-U.z)>9))for(let Q=0;Q<h;Q++){let tt=Q*2-Bt;if(Math.abs(tt-U.x)>9)continue;let I=tt-U.x,E=j-U.z;if(Math.abs(I*U.c-E*U.s)<U.hw+.9&&Math.abs(I*U.s+E*U.c)<U.hd+.9){let H=p(Q,$);(!u[H]||u[H]===2)&&(f[H]=U.y,u[H]=2)}}}y(160);let C=new Float32Array(ue*ue);for(let U=0;U<ue;U++)for(let $=0;$<ue;$++){let j=U*ue+$,Q=v($*Un-Bt,U*Un-Bt);C[j]=o[j]<1.4?Dt(r[j],Q,Ee(.15,1.3,o[j])):Q}let F=(U,$,j)=>{let Q=yt(($+Bt)/Un,0,ue-1.001),tt=yt((j+Bt)/Un,0,ue-1.001),I=Q|0,E=tt|0,H=Q-I,q=tt-E,ht=E*ue+I;return(U[ht]*(1-H)+U[ht+1]*H)*(1-q)+(U[ht+ue]*(1-H)+U[ht+ue+1]*H)*q},D=(U,$)=>F(C,U,$),B=(U,$)=>F(o,U,$),O=(U,$)=>a[yt(Math.round(($+Bt)/Un),0,ue-1)*ue+yt(Math.round((U+Bt)/Un),0,ue-1)],J=U=>(U.c??(U.c=Math.cos(U.yaw||0)),U.s??(U.s=Math.sin(U.yaw||0)),L.push(U),U),ft=(U,$,j)=>{for(let Q of n)for(let tt=0;tt<Q.n;tt++)if(Math.abs(Q.x[tt]-U)<6&&Math.abs(Q.z[tt]-$)<6&&Math.hypot(Q.x[tt]-U,Q.z[tt]-$)<Q.hw+j)return!0;return!1},ct=[],mt=[];for(let U of A)J({x:U.x,z:U.z,c:U.c,s:U.s,hw:U.hw,hd:U.hd,y0:U.y-4,y1:U.y+U.h,k:"house",rise:U.rise,flat:U.roof==="flat",h:U.id});for(let U of M){J({x:U.x,z:U.z,c:U.c,s:U.s,hw:U.hw,hd:U.hd,y0:U.y-4,y1:U.y+U.h,k:"house",rise:U.rise,flat:U.roof==="flat",h:U.id});let $=e[U.path],j=U.hd+U.set-.38,Q=U.shop?0:(t()-.5)*U.hw*.9,tt=.75;U.gx=Q;let I=t()<.5?-1:1,E=U.shop?U.hw*.82*I:Q+(tt+.28)*I,[H,q]=$i(U,E,j+.12),ht=D(H,q),ot={id:U.id,x:H,z:q,y:Math.max(ht,U.py-.3)+1.12,yaw:U.yaw,h:U.id,path:U.path,i:U.i,side:U.side};if(ot.nx=U.s,ot.nz=U.c,ct.push(ot),U.box=ot,!U.shop){let At=.95+t()*.35;U.wh=At;for(let[_t,st]of[[-U.hw-.3,Q-tt-.5],[Q+tt+.5,U.hw+.3]]){let Lt=st-_t;if(Lt<.5)continue;let gt=Math.ceil(Lt/2.2);for(let xt=0;xt<gt;xt++){let Pt=_t+Lt*xt/gt,zt=_t+Lt*(xt+1)/gt,Et=(Pt+zt)/2,[Zt,Wt]=$i(U,Et,j);if(ft(Zt,Wt,.22))continue;let[ut,z]=$i(U,Pt,j),[X,W]=$i(U,zt,j),Y=D(ut,z),it=D(X,W),dt=Math.max(Y,it,U.py-.6)+At,Mt={x:Zt,z:Wt,yaw:U.yaw,hw:(zt-Pt)/2+.02,hd:.13,y0:Math.min(Y,it,U.y)-1.2,y1:dt,k:"wall",h:U.id};mt.push(Mt),J(Mt)}}for(let _t of[-1,1]){let st=Q+_t*(tt+.18),[Lt,gt]=$i(U,st,j),xt=Math.max(D(Lt,gt),U.py-.3);J({x:Lt,z:gt,yaw:U.yaw,hw:.2,hd:.2,y0:xt-1.5,y1:xt+1.9,k:"pillar",h:U.id})}U.gy=Math.max(D(...$i(U,Q,j)),U.py-.3)}}let Tt=(U,$,j,Q)=>!L.some(tt=>{if(Q&&(tt.k==="rail"||tt.k==="bank"))return!1;let I=U-tt.x,E=$-tt.z;return Math.abs(I*tt.c-E*tt.s)<tt.hw+j&&Math.abs(I*tt.s+E*tt.c)<tt.hd+j}),nt=[];for(let U of n)if(U.kind!=="dirt")for(let $ of[1,-1])for(let j=2;j<U.n-3;j+=2){let Q=[];if(![j,j+2].every(st=>{st=Math.min(U.n-1,st);let Lt=-U.tz[st]*$,gt=U.tx[st]*$,xt=U.x[st]+Lt*(U.hw+.42),Pt=U.z[st]+gt*(U.hw+.42);return Q.push([xt,Pt]),D(U.x[st]+Lt*(U.hw+3.4),U.z[st]+gt*(U.hw+3.4))<U.y[st]-.75&&!ft(xt,Pt,.2)&&Tt(xt,Pt,.1,1)}))continue;let[[I,E],[H,q]]=Q,ht=Math.hypot(H-I,q-E);if(ht<.4)continue;let ot=Math.max(D(I,E),D(H,q)),At=Math.atan2(H-I,q-E)-Math.PI/2,_t={x:(I+H)/2,z:(E+q)/2,yaw:At,hw:ht/2+.03,hd:.11,y0:ot-2.6,y1:ot+(U.kind==="road"?.62:.8),k:"rail",p:U.id};an.some(st=>st.pad&&Math.hypot(_t.x-st.x,_t.z-st.z)<st.r)||(nt.push(_t),J(_t))}let pt=[];for(let U of n)if(U.kind!=="dirt")for(let $ of[1,-1])for(let j=2;j<U.n-3;j+=2){let Q=[];if(![j,j+2].every(st=>{let Lt=-U.tz[st]*$,gt=U.tx[st]*$,xt=U.x[st]+Lt*(U.hw+.5),Pt=U.z[st]+gt*(U.hw+.5),zt=D(U.x[st]+Lt*(U.hw+2.6),U.z[st]+gt*(U.hw+2.6));return Q.push([xt,Pt,zt]),zt>U.y[st]+.7&&!ft(xt,Pt,.25)&&Tt(xt,Pt,.15,1)}))continue;let[[I,E,H],[q,ht,ot]]=Q,At=Math.min(D(I,E),D(q,ht)),_t={x:(I+q)/2,z:(E+ht)/2,yaw:Math.atan2(q-I,ht-E)-Math.PI/2,hw:Math.hypot(q-I,ht-E)/2+.03,hd:.22,y0:At-.6,y1:Math.min(At+2.6,Math.max(H,ot)-.15),k:"bank",p:U.id};an.some(st=>st.pad&&Math.hypot(_t.x-st.x,_t.z-st.z)<st.r)||(pt.push(_t),J(_t))}let vt=[];for(let[U,$,j]of[["M",24,1],["A1",22,-1],["B1",22,1],["C1",23,-1],["A2",20,1],["B2",21,-1],["O",20,1],["S5",26,1]]){let Q=e[U],tt=null;for(let I=6;I<Q.n-3;I+=$){let E=null;for(let H of[0,2,-2,4,-4,6,-6])for(let q of[j,-j]){let ht=yt(I+H,2,Q.n-3),ot=Q.x[ht]-Q.tz[ht]*q*(Q.hw+.3),At=Q.z[ht]+Q.tx[ht]*q*(Q.hw+.3);E||ft(ot,At,.16)||!Tt(ot,At,.3)||ct.some(_t=>Math.hypot(_t.x-ot,_t.z-At)<1.3)||(E={x:ot,z:At,y:D(ot,At),h:7+t()*.8,p:U,yaw:Math.atan2(Q.tx[ht],Q.tz[ht]),prev:tt})}E&&(tt=vt.length,vt.push(E),J({x:E.x,z:E.z,yaw:0,hw:.15,hd:.15,y0:E.y-1,y1:E.y+E.h,k:"pole"}))}}let lt=[],bt=(U,$,j,Q)=>Math.abs(U)>128||Math.abs($)>128||B(U,$)<1.5||!Tt(U,$,1.1)||lt.some(tt=>Math.hypot(tt.x-U,tt.z-$)<(tt.t==="pine"&&j==="pine"?2.6:3.6))||((U-Te.x)/(Te.rx+1.5))**2+(($-Te.z)/(Te.rz+1.5))**2<1||an.some(tt=>tt.pad&&Math.hypot(U-tt.x,$-tt.z)<tt.r*.92)?!1:(lt.push({x:U,z:$,y:D(U,$),t:j,s:Q,yaw:t()*6.28}),J({x:U,z:$,yaw:0,hw:.2,hd:.2,y0:D(U,$)-1,y1:D(U,$)+3,k:"tree"}),!0);for(let U=8;U<e.M.n-4;U+=9)for(let $ of[1,-1])if(t()<.55){let j=e.M;bt(j.x[U]-j.tz[U]*$*(j.hw+1.7),j.z[U]+j.tx[U]*$*(j.hw+1.7),t()<.72?"bloom":"ginkgo",.85+t()*.4)}for(let U=0;U<1500;U++){let $=(t()-.5)*256,j=(t()-.5)*256,Q=Math.max(Math.abs($)/1,j<0?-j*1.05:0);if(t()<Ee(60,122,Q)+.06){let tt=t()<Ee(70,115,Q)*.8+.1;if(j>112&&!tt)continue;bt($,j,tt?"pine":t()<.6?"bloom":"ginkgo",.75+t()*.6)}if(lt.length>330)break}let wt=6,Ct=Math.ceil(2*Bt/wt),Xt=Array.from({length:Ct*Ct},()=>[]),Vt=U=>{let $=Math.hypot(U.hw,U.hd)+1.6,j=yt(Math.floor((U.x-$+Bt)/wt),0,Ct-1),Q=yt(Math.floor((U.x+$+Bt)/wt),0,Ct-1),tt=yt(Math.floor((U.z-$+Bt)/wt),0,Ct-1),I=yt(Math.floor((U.z+$+Bt)/wt),0,Ct-1);for(let E=tt;E<=I;E++)for(let H=j;H<=Q;H++)Xt[E*Ct+H].push(U)};L.forEach(Vt);let V=(U,$)=>Xt[yt(Math.floor(($+Bt)/wt),0,Ct-1)*Ct+yt(Math.floor((U+Bt)/wt),0,Ct-1)],jt={paths:e,list:n,houses:M,fills:A,boxes:ct,walls:mt,rails:nt,banks:pt,poles:vt,trees:lt,solids:L,ground:D,pathDist:B,kindAt:O,cell:V,T:f,M:h,tri:v,addSolid:U=>(J(U),Vt(U),U),SPOTS:an,toWorld:$i};jt.floor=(U,$,j)=>{let Q=D(U,$);jt.on=null;for(let tt of V(U,$)){let I=U-tt.x,E=$-tt.z,H=I*tt.c-E*tt.s,q=I*tt.s+E*tt.c;if(Math.abs(H)>tt.hw||Math.abs(q)>tt.hd)continue;let ht=lh(tt,H,q);ht>Q&&j>ht-.55&&(Q=ht,jt.on=tt)}return Q},jt.nearest=(U,$,j)=>{let Q=null,tt=0,I=1e9;for(let E of n)if(!(j&&E.id!==j))for(let H=0;H<E.n;H++){let q=(E.x[H]-U)**2+(E.z[H]-$)**2;q<I&&(I=q,Q=E,tt=H)}return{P:Q,i:tt,d:Math.sqrt(I)}};for(let[U,$,j,Q,tt,I,E]of ba){let H=an.find(At=>At.id===U),q=H.x+$,ht=H.z+j,ot=H.pad?H.y:D(q,ht);jt.addSolid({k:"land",x:q,z:ht,hw:Q,hd:tt,yaw:I,y0:ot-1,y1:ot+E})}jt.humps=[];for(let[U,$,j]of Ky){let Q=e[U],tt=j*(Q.hw-1.05),I=Q.x[$]-Q.tz[$]*tt,E=Q.z[$]+Q.tx[$]*tt,H=Math.atan2(Q.tx[$],Q.tz[$]),q=D(I,E);jt.humps.push(jt.addSolid({k:"hump",x:I,z:E,hw:.8,hd:1.9,yaw:H,y0:q-1,y1:q-.04,rise:.92}))}return jt.sight=(U,$,j,Q,tt,I,E)=>{let H=Math.hypot(Q-U,I-j),q=Math.ceil(H/.3);for(let ht=1;ht<q;ht++){let ot=ht/q,At=Dt(U,Q,ot),_t=Dt($,tt,ot)+1.4*ot*(1-ot)*1,st=Dt(j,I,ot);for(let Lt of V(At,st)){if(Lt.h===E&&Lt.h!==void 0&&Lt.k!=="house")continue;let gt=At-Lt.x,xt=st-Lt.z;if(Math.abs(gt*Lt.c-xt*Lt.s)<Lt.hw&&Math.abs(gt*Lt.s+xt*Lt.c)<Lt.hd&&_t>Lt.y0&&_t<Lt.y1)return!1}}return!0},jt}var lh=(s,t,e)=>s.ramp?s.y1+e/s.hd*s.ramp:s.rise?s.y1+s.rise*(1-Math.abs(e)/s.hd):s.y1;var P={plain:0,giwa:1,slate:2,brick:3,plaster:4,stone:5,wood:6,concrete:7,shutter:8,glass:9,asphalt:10,grass:11,leaf:12,cloth:13,block:14,dirt:15,lamp:16,paint:17,metal:18,needle:19,sign:20},Br=[2,1.2,1.2,1,3.2,1.7,1,3,1,2,3,4,1.1,1,1,3,1,1,1,1.1,1],Fn=256;function Fr(s,t){let e=Float32Array.from({length:t*t},()=>s());return(n,i)=>{n=(n%1+1)%1*t,i=(i%1+1)%1*t;let r=n|0,o=i|0,a=n-r,c=i-o,l=a*a*(3-2*a),h=c*c*(3-2*c),f=(r+1)%t,u=(o+1)%t;return Dt(Dt(e[o*t+r],e[o*t+f],l),Dt(e[u*t+r],e[u*t+f],l),h)}}function xd(s,t,e,n=.8){let i=[];for(let r=0;r<e;r++)for(let o=0;o<t;o++)i.push([(o+.5+(r%2?.5:0)+(s()-.5)*n)/t,(r+.5+(s()-.5)*n*.8)/e,s()]);return(r,o)=>{let a=9,c=9,l=0;for(let[h,f,u]of i){let d=Math.abs(r-h)%1,g=Math.abs(o-f);d>.5&&(d=1-d),g>.5&&(g=1-g);let x=Math.hypot(d*t,g*e);x<a?(c=a,a=x,l=u):x<c&&(c=x)}return[a,c,l]}}function _d(){let t=new Uint8Array(Fn*Fn*4*20),e=gn(5),n=Fr(e,4),i=Fr(e,8),r=Fr(e,16),o=Fr(e,64),a=Fr(e,128),c=xd(e,5,6),l=xd(e,9,9,1),h=(x,p)=>n(x,p)*.45+i(x,p)*.3+r(x,p)*.25,f=[],u=(x,p=x)=>[x,x,x,p];f[0]=(x,p)=>u(.47+.05*h(x,p)+.02*a(x,p)),f[1]=(x,p)=>{let m=x*4%1,y=p*4%1,v=Math.abs(m-.5)*2,M=v<.46,L=M?Math.sqrt(1-(v/.46)**2):-.35*Math.sin((v-.46)/.54*Math.PI*.5+.3),_=y<.1?-.24:.1*(1-y),w=.4+L*.2+_+(r(x,p)-.5)*.14+(n(Math.floor(x*4)/4+.1,Math.floor(p*4)/4)-.5)*.12;return u(yt(w,.08,.8),.5+L*.4+(y<.1?-.2:0))},f[2]=(x,p)=>{let m=Math.sin(x*Math.PI*16),y=p%1<.025?-.18:0,v=Math.max(0,h(x+.3,p)-.6)*1.4,M=.46+m*.1+y+(r(x,p)-.5)*.1;return[M+v*.12,M-v*.06,M-v*.16,.5+m*.4]},f[3]=(x,p)=>{let m=Math.floor(p*15),y=(x*4+m%2*.5)%1,v=p*15%1,M=y<.045||v<.13,L=r(Math.floor(x*4+m%2*.5)/16*3.7+.01,m/15);return M?[.62,.6,.56,.3]:[.4+L*.2+o(x,p)*.05,.4+L*.16,.4+L*.13,.6]},f[4]=(x,p)=>{let m=h(x,p),y=Math.max(0,r(x,.3)*.7+o(x,.1)*.4-.62)*d(p),v=Math.abs(i(x,p)-n(p,x))<.006?-.12:0,M=.46+m*.09-y*.45+v+a(x,p)*.02;return[M,M-y*.02,M-y*.05,.5+v]},f[5]=(x,p)=>{let[m,y,v]=c(x,p),M=yt((y-m)*3.4,0,1),L=.2+M*(.24+v*.16)+(o(x,p)-.5)*.08+(r(x,p)-.5)*.1;return[L*1.03,L,L*.95,M]},f[6]=(x,p)=>{let m=Math.floor(x*7),y=x*7%1,v=r(m/7+.02,.5),M=o(x*1+m*.37,p*.08)*.14+r(m*.21+x*.5,p*.3)*.1,L=y<.06?.22:.36+v*.14+M-.06;return u(L,y<.06?.2:.6)},f[7]=(x,p)=>{let m=h(x+.5,p),y=x*2%1<.008||p*2%1<.008?-.1:0,v=.4+m*.17+y+(a(x,p)-.5)*.06-Math.max(0,i(p,x)-.68)*.35;return u(v,.5+y)},f[8]=(x,p)=>{let m=p*12%1,y=Math.sin(m*Math.PI),v=Math.max(0,h(x,p)-.62);return[.36+y*.18+v*.1,.36+y*.18-v*.15,.36+y*.18-v*.3,y]},f[9]=(x,p)=>u(.5),f[10]=(x,p)=>{let m=h(x,p),y=a(x,p),v=Math.abs(i(x+.2,p)-i(p,x+.4))<.012?-.13:0,M=.4+m*.12+(y-.5)*.12+v;return u(M,.45+y*.08)},f[11]=(x,p)=>{let m=h(x,p),y=o(x,p*.5)*.5+a(x,p)*.5,v=.3+m*.22+(y-.5)*.3;return[v*1.05,v*1.02,v*.85,y]},f[12]=(x,p)=>{let[m,y,v]=l(x,p),M=.2+yt((y-m)*1.5,0,.28)+v*.26+(r(x,p)-.5)*.14;return u(M,y-m)},f[13]=(x,p)=>u(.46+.05*Math.sin(x*40)*i(x,p)+.04*r(x,p)),f[14]=(x,p)=>{let m=Math.floor(p*5),y=(x*5+m%2*.5)%1,v=p*5%1,M=Math.min(y,1-y,v,1-v)<.045,L=r(Math.floor(x*5+m%2*.5)%5/5+.03,m/5+.03);return u(M?.27:.4+L*.18+(o(x,p)-.5)*.06,M?.2:.7)},f[15]=(x,p)=>{let m=h(x,p),y=o(x,p),v=a(x,p)>.82?.12:0,M=.36+m*.2+(y-.5)*.1+v;return[M*1.03,M,M*.94,y]},f[16]=f[9],f[17]=(x,p)=>u(.49+.02*r(x,p)),f[18]=(x,p)=>u(.45+.07*i(x,p)+.04*o(x*.2,p)),f[19]=(x,p)=>{let m=.2+.5*o(x,p*.22)*(.5+r(x,p));return u(m,m)};function d(x){return .4+.6*Math.sin(x*Math.PI)}for(let x=0;x<20;x++)for(let p=0,m=x*Fn*Fn*4;p<Fn;p++)for(let y=0;y<Fn;y++,m+=4){let v=f[x](y/Fn,p/Fn);for(let M=0;M<4;M++)t[m+M]=yt(v[M],0,1)*255}let g=new Ds(t,Fn,Fn,20);return g.format=sn,g.wrapS=g.wrapT=ei,g.minFilter=nn,g.magFilter=We,g.generateMipmaps=!0,g.anisotropy=4,g.needsUpdate=!0,g}var me={uTex:{value:null},uTime:{value:0},uLeaf:{value:new Ft},uLeaf2:{value:new Ft},uBare:{value:0},uSign:{value:null},uGrass:{value:new Ft},uSnow:{value:0},uWet:{value:0},uNight:{value:0},uPower:{value:1},uFogC:{value:new Ft},uFogS:{value:new Ft},uFogD:{value:.006},uSunV:{value:new G(0,1,0)},uWind:{value:1},uHome:{value:new re(0,-99,0,0)}},Hr="float fd=length(vWp-cameraPosition);vec3 fv=(vWp-cameraPosition)/max(fd,.001);float ff=1.-exp(-pow(fd*uFogD,1.35)*(1.+clamp((18.-vWp.y)*.02,0.,.8)));ff=min(ff,.93);vec3 fc=mix(uFogC,uFogS,pow(max(dot(fv,uSunV),0.),5.)*.85);gl_FragColor.rgb=mix(gl_FragColor.rgb,fc,ff);";function Ji(s={}){let t=new wn({roughness:1,metalness:0,side:s.side??vn});return t.envMapIntensity=.55,s.leaf&&(t.defines={...t.defines,LEAFCUT:1}),t.onBeforeCompile=e=>{Object.assign(e.uniforms,me),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 acol; attribute vec3 tuv; varying vec4 vCol; varying vec2 vTu; flat varying float vLay; varying vec3 vWp; varying vec3 vWn; uniform float uTime,uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCol=vec4(pow(acol.rgb,vec3(2.2)),acol.a); vTu=tuv.xy; vLay=floor(tuv.z+.5);
#ifdef USE_INSTANCING_COLOR
 if(vLay>11.5&&vLay<12.5||vLay>16.5&&vLay<17.5) vCol.rgb*=instanceColor;
#endif
#ifndef USE_SKINNING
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
uniform highp sampler2DArray uTex; uniform sampler2D uSign; uniform float uBare; uniform vec3 uLeaf,uLeaf2,uGrass,uFogC,uFogS,uSunV; uniform float uSnow,uWet,uNight,uPower,uFogD,uTime; uniform vec4 uHome; varying vec4 vCol; varying vec2 vTu; flat varying float vLay; varying vec3 vWp; varying vec3 vWn; float gR; float gM; vec3 gE; float gB;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`).replace("#include <map_fragment>",`
 float lay=vLay; vec4 tx=texture(uTex,vec3(vTu,min(lay,19.))); vec3 c=vCol.rgb*tx.rgb*2.; gR=.88; gM=0.; gE=vec3(0.); gB=tx.a;
 vec3 wn=normalize(vWn); float mac=vn(vWp.xz*.17+vWp.y*.1);
 if(lay==11.){vec3 gg=mix(uGrass,vec3(dot(uGrass,vec3(.3,.6,.1))),.22);c*=mix(gg*vec3(.86,.95,.9),gg*vec3(1.3,1.12,.85),mac)*1.55;}

#ifdef LEAFCUT
 else if(lay==12.){if(vCol.a<.4&&tx.a<.2)discard;if(uBare>0.&&h21(floor(vWp.xz*3.)+floor(vWp.y*3.))<uBare)discard;vec3 lc=vCol.b<.3*vCol.r?uLeaf2:uLeaf;c=vCol.r*tx.rgb*2.*mix(lc,lc*vec3(1.12,.92,.84),vn(vWp.xz*.9+vWp.y));}
 else if(lay==19.){if(vCol.a<.4&&tx.a<.22)discard;c*=1.5;}
#endif
 else if(lay>19.5){c=texture(uSign,vTu).rgb;c*=c;gB=.5;gR=.5;gE=c*uNight*uPower*.5;}
 else if(lay==9.){gR=.12;gM=.35;c=vCol.rgb;float on=step(.42,vCol.a)*uPower*uNight;gE=mix(vec3(1.,.62,.26),vec3(1.,.8,.5),vCol.a)*on*1.5;}
 else if(lay==16.){c=vCol.rgb;gE=vCol.rgb*mix(.25,3.2*uPower,uNight);}
 else if(lay==17.){gR=.34;} else if(lay==18.){gR=.36;gM=.75;} else if(lay==1.){gR=.7;} else if(lay==10.){gR=.92;}
 float up=smoothstep(.45,.8,wn.y);
 if(uSnow>0.&&lay!=16.){float road=(lay==10.||lay==14.||lay==7.)?.62:1.;float sn=smoothstep(.5,.62,uSnow*road*(.75+.5*mac)+(vn(vWp.xz*2.3)-.5)*.22)*up;if(lay==12.||lay==19.)sn=smoothstep(.15,.6,wn.y+.1)*uSnow;c=mix(c,vec3(.86,.9,.97),sn);gR=mix(gR,.7,sn);gM*=1.-sn;gB=mix(gB,.5,sn);}
 if(uWet>0.){float pd=smoothstep(.52,.66,vn(vWp.xz*.55))*up*((lay==10.||lay==7.||lay==14.||lay==15.)?1.:.0);c*=1.-uWet*(.28+.2*pd)*(lay==12.?.4:1.);gR=mix(gR,mix(.42,.06,pd),uWet*max(up,.25));gB=mix(gB,.5,pd*uWet);}
 diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <metalnessmap_fragment>","float metalnessFactor=gM;").replace("#include <normal_fragment_maps>","if(fdd<900.){vec3 dx=dFdx(vWp),dy=dFdy(vWp);float hx=dFdx(gB),hy=dFdy(gB);vec3 wn2=normalize(vWn);vec3 r1=cross(dy,wn2),r2=cross(wn2,dx);float det=dot(dx,r1);vec3 gr=sign(det)*(hx*r1+hy*r2);vec3 nn=normalize(abs(det)*wn2-gr*.035*(1.-fdd/900.));normal=normalize((viewMatrix*vec4(nn*faceDirection2,0.)).xyz);}").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 float fdd=dot(vWp-cameraPosition,vWp-cameraPosition);
#ifdef DOUBLE_SIDED
 float faceDirection2=faceDirection;
#else
 float faceDirection2=1.;
#endif`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=gE; if(uHome.w>0.){float hd=distance(vWp.xz,uHome.xz);totalEmissiveRadiance+=vec3(1.,.7,.25)*uHome.w*smoothstep(1.6,.2,hd)*.0;}").replace("#include <fog_fragment>","").replace("#include <opaque_fragment>",`#include <opaque_fragment>
 ${Hr}`)},t.customProgramCacheKey=()=>"town"+(s.key||""),t}var yd=new Map,Ri=s=>{if(typeof s!="string")return s;let t=yd.get(s);if(!t){let e=parseInt(s.slice(1),16);t=[e>>16,e>>8&255,e&255],yd.set(s,t)}return t},Ze=(s,t,e)=>(s=Ri(s),t=Ri(t),[Dt(s[0],t[0],e),Dt(s[1],t[1],e),Dt(s[2],t[2],e)]),ce=(s,t)=>(s=Ri(s),[s[0]*t,s[1]*t,s[2]*t]),Tn=class{constructor(){this.p=[],this.n=[],this.c=[],this.t=[],this.i=[],this.at(0,0,0,0),this.a=.5,this.gy=null,this.gh=1}at(t,e,n,i=0){return this.ox=t,this.oy=e,this.oz=n,this.co=Math.cos(i),this.si=Math.sin(i),this}ground(t,e=1){return this.gy=t,this.gh=e,this}v(t,e,n,i,r,o,a,c,l,h,f=1){let u=this.ox+t*this.co+n*this.si,d=this.oz-t*this.si+n*this.co;return this.p.push(u,this.oy+e,d),this.n.push((i*this.co+o*this.si)*127,r*127,(-i*this.si+o*this.co)*127,0),this.gy!==null&&(f*=Dt(.62,1,yt((e-this.gy)/this.gh,0,1))),this.c.push(yt(a[0]*f,0,255),yt(a[1]*f,0,255),yt(a[2]*f,0,255),this.a*255),this.t.push(c/Br[h],l/Br[h],h),this.p.length/3-1}quad(t,e,n,i,r,o=0,a={}){r=Ri(r);let c=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=[i[0]-t[0],i[1]-t[1],i[2]-t[2]],h=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],f=c[1]*h[2]-c[2]*h[1],u=c[2]*h[0]-c[0]*h[2],d=c[0]*h[1]-c[1]*h[0],g=Math.hypot(f,u,d);g<1e-9&&(f=h[1]*l[2]-h[2]*l[1],u=h[2]*l[0]-h[0]*l[2],d=h[0]*l[1]-h[1]*l[0],g=Math.hypot(f,u,d)||1),f/=g,u/=g,d/=g;let x=Math.hypot(...c),p=Math.hypot(...l),m=a.u||0,y=a.v||0,v=a.k||[1,1,1,1],M=a.n,L=this.v(t[0],t[1],t[2],f,u,d,r,m,y,o,v[0]);return this.v(e[0],e[1],e[2],f,u,d,r,m+x,y,o,v[1]),this.v(n[0],n[1],n[2],f,u,d,r,m+x,y+p,o,v[2]),this.v(i[0],i[1],i[2],f,u,d,r,m,y+p,o,v[3]),this.i.push(L,L+1,L+2,L,L+2,L+3),this}tri(t,e,n,i,r=0){return this.quad(t,e,n,n,i,r)}box(t,e,n,i,r,o,a,c=0,l={}){let h=i/2,f=r/2,u=o/2,d=Math.cos(l.rz||0),g=Math.sin(l.rz||0),x=Math.cos(l.rx||0),p=Math.sin(l.rx||0),m=Math.cos(l.ry||0),y=Math.sin(l.ry||0),v=(R,k,b)=>{let T=R*h,S=k*f,A=b*u,C=T*d-S*g;return S=T*g+S*d,T=C,C=S*x-A*p,A=S*p+A*x,S=C,C=T*m+A*y,A=-T*y+A*m,T=C,[T+t,S+e,A+n]},M=l.uo||0,L=l.tl??c,_=l.top||a,w={u:M};return l.nf||this.quad(v(-1,-1,1),v(1,-1,1),v(1,1,1),v(-1,1,1),a,c,w),l.nb||this.quad(v(1,-1,-1),v(-1,-1,-1),v(-1,1,-1),v(1,1,-1),a,c,w),l.nr||this.quad(v(1,-1,1),v(1,-1,-1),v(1,1,-1),v(1,1,1),a,c,w),l.nl||this.quad(v(-1,-1,-1),v(-1,-1,1),v(-1,1,1),v(-1,1,-1),a,c,w),l.nt||this.quad(v(-1,1,1),v(1,1,1),v(1,1,-1),v(-1,1,-1),_,L,w),l.bot&&this.quad(v(-1,-1,-1),v(1,-1,-1),v(1,-1,1),v(-1,-1,1),a,c,w),this}lathe(t,e,n,i,r,o,a=0,c={}){let l=[];for(let g=0;g<i.length;g++){let x=i[Math.max(0,g-1)],p=i[Math.min(i.length-1,g+1)],m=p[0]-x[0],y=p[1]-x[1],v=Math.hypot(m,y)||1;l.push([y/v,-m/v])}let h=Ri(o),f=this.p.length/3,u=0;for(let g=0;g<i.length;g++){g&&(u+=Math.hypot(i[g][0]-i[g-1][0],i[g][1]-i[g-1][1]));let x=c.cols?Ri(c.cols[g]):h;for(let p=0;p<=r;p++){let m=p/r*6.28319,y=Math.cos(m),v=Math.sin(m),[M,L]=l[g],_=i[g][0];c.ax==="x"?this.v(t+i[g][1],e+_*y,n+_*v,L,M*y,M*v,x,p/r*6.28*(c.r||i[1][0]),u,a):c.ax==="z"?this.v(t+_*y,e+_*v,n+i[g][1],M*y,M*v,L,x,p/r*6.28*(c.r||i[1][0]),u,a):this.v(t+_*v,e+i[g][1],n+_*y,M*v,L,M*y,x,p/r*6.28*(c.r||i[1][0]),u,a)}}let d=r+1;for(let g=0;g<i.length-1;g++)for(let x=0;x<r;x++){let p=f+g*d+x,m=p+1,y=p+d,v=y+1;this.i.push(p,m,v,p,v,y)}return this}cyl(t,e,n,i,r,o,a,c=0,l={}){return this.lathe(t,e-r/2,n,[[i,0],[l.r2??i,r],[l.r2??i,r],[0,r]],o,a,c,l)}blob(t,e,n,i,r,o,a,c,l,h={}){let f=Math.max(3,a*.6|0),u=Ri(c),d=this.p.length/3,g=h.r||Math.random,x=h.j??.18,p=[];for(let y=0;y<12;y++)p.push(g());for(let y=0;y<=f;y++)for(let v=0;v<=a;v++){let M=v%a/a*6.28319,L=y/f*Math.PI,_=Math.sin(L),w=Math.cos(M)*_,R=-Math.cos(L),k=Math.sin(M)*_,b=1+x*(Math.sin(w*3.1+p[0]*9)*Math.sin(R*3.7+p[1]*9)+.6*Math.sin(k*5.3+w*4.1+p[2]*9)),T=Dt(h.sh??.58,1.12,yt(R*.5+.55,0,1));this.v(t+w*i*b,e+R*r*b,n+k*o*b,w,R,k,u,v/a*6.28*i,(R+1)*r*1.4,l,T)}let m=a+1;for(let y=0;y<f;y++)for(let v=0;v<a;v++){let M=d+y*m+v,L=M+1,_=M+m,w=_+1;y&&this.i.push(M,w,L),y<f-1&&this.i.push(M,_,w)}return this}tube(t,e,n,i,r,o=0,a=n){let c=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=Math.hypot(...c)||1;c[0]/=l,c[1]/=l,c[2]/=l;let h=Math.abs(c[1])<.9?[c[2],0,-c[0]]:[1,0,0],f=Math.hypot(...h);h=h.map(x=>x/f);let u=[c[1]*h[2]-c[2]*h[1],c[2]*h[0]-c[0]*h[2],c[0]*h[1]-c[1]*h[0]],d=Ri(r),g=this.p.length/3;for(let[x,p]of[[t,n],[e,a]])for(let m=0;m<=i;m++){let y=m/i*6.28319,v=Math.cos(y),M=Math.sin(y),L=h[0]*v+u[0]*M,_=h[1]*v+u[1]*M,w=h[2]*v+u[2]*M;this.v(x[0]+L*p,x[1]+_*p,x[2]+w*p,L,_,w,d,m/i*6.28*n,x===t?0:l,o)}for(let x=0;x<i;x++){let p=g+x,m=p+1,y=p+i+1,v=y+1;this.i.push(p,m,v,p,v,y)}return this}get tris(){return this.i.length/3}geo(){let t=new ae;return t.setAttribute("position",new Qt(new Float32Array(this.p),3)),t.setAttribute("normal",new Qt(new Int8Array(this.n),4,!0)),t.setAttribute("acol",new Qt(new Uint8Array(this.c),4,!0)),t.setAttribute("tuv",new Qt(new Float32Array(this.t),3)),t.setIndex(this.p.length/3>65535?new Qt(new Uint32Array(this.i),1):new Qt(new Uint16Array(this.i),1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}add(t,e,n){let i=t.attributes.position,r=t.attributes.normal,o=t.attributes.color,a=new G,c=new G,l=new $t().getNormalMatrix(e),h=this.p.length/3;for(let u=0;u<i.count;u++){a.fromBufferAttribute(i,u).applyMatrix4(e),c.fromBufferAttribute(r,u).applyMatrix3(l).normalize();let d=[o.getX(u),o.getY(u),o.getZ(u)].map(M=>Math.pow(M,1/2.2)*255),g=hh(o.itemSize>3?o.getW(u):1),x=Math.abs(c.x),p=Math.abs(c.y),m=Math.abs(c.z),y=p>x&&p>m?[a.x,a.z]:x>m?[a.z,a.y]:[a.x,a.y],v=n?n(d):d;this.v(a.x,a.y,a.z,c.x,c.y,c.z,v,y[0],y[1],g)}let f=t.index;for(let u=0;u<f.count;u++)this.i.push(h+f.getX(u));return this}},hh=s=>s>.97?P.plain:s>.87?P.cloth:s>.8?P.wood:s>.7?P.paint:s>.6?P.stone:s>.45?P.metal:s>.35?P.giwa:s>.2?P.glass:s>.1?P.concrete:P.lamp;var $y=s=>Ze(s,s,0),$s=44,cn=6,vd=s=>yt(Math.floor((s+$s*cn/2)/$s),0,cn-1),uh={plate:s=>[s%16/16,Math.floor(s/16)*40/1024,1/16,40/1024],shop:s=>[s%4/4,(560+Math.floor(s/4)*64)/1024,1/4,64/1024],way:s=>[s%4/4,(816+Math.floor(s/4)*52)/1024,1/4,52/1024]};function Md(s){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d"),n='"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",system-ui,sans-serif';e.fillStyle="#fff",e.fillRect(0,0,1024,1024),e.textAlign="center",e.textBaseline="middle";let i=(a,c,l,h,f,u=800)=>{do e.font=`${u} ${f--}px ${n}`;while(e.measureText(a).width>h&&f>8);e.fillText(a,c,l)};s.houses.forEach((a,c)=>{let l=c%16*64,h=Math.floor(c/16)*40;e.fillStyle="#1f4f8c",e.fillRect(l,h,64,40),e.strokeStyle="#fff",e.lineWidth=2,e.strokeRect(l+3,h+3,58,34),e.fillStyle="#fff",i(et.paths[a.path],l+32,h+12,52,12),i(String(a.no),l+32,h+27,50,19)});let r=[["#b8402c","#fff3d6"],["#e8c13c","#3a2a14"],["#2c6d57","#f3f0d8"],["#f2ead6","#a3341f"],["#28527f","#fff"],["#d9772e","#fff8e4"]];et.shops.forEach((a,c)=>{let l=c%4*256,h=560+Math.floor(c/4)*64,[f,u]=r[c%r.length];e.fillStyle=f,e.fillRect(l,h,256,64),e.strokeStyle=u,e.globalAlpha=.5,e.lineWidth=3,e.strokeRect(l+5,h+5,246,54),e.globalAlpha=1,e.fillStyle=u,i(a,l+128,h+34,226,42,900)}),et.ways.forEach((a,c)=>{let l=c%4*256,h=816+Math.floor(c/4)*52;e.fillStyle="#22694f",e.fillRect(l,h,256,52),e.strokeStyle="#fff",e.lineWidth=2,e.strokeRect(l+4,h+4,248,44),e.fillStyle="#fff",i(a,l+128,h+27,228,30,800)});let o=new ta(t);return o.flipY=!1,o.anisotropy=4,o.minFilter=nn,o}var fh=(s,t,e,n,i,r,o,a={})=>{let c=s.p.length/3;s.quad([t-i/2,e-r/2,n],[t+i/2,e-r/2,n],[t+i/2,e+r/2,n],[t-i/2,e+r/2,n],"#ffffff",P.sign);let l=s.t.length-12,[h,f,u,d]=o;if([[h,f+d],[h+u,f+d],[h+u,f],[h,f]].forEach(([g,x],p)=>{s.t[l+p*3]=g,s.t[l+p*3+1]=x}),a.back){s.quad([t+i/2,e-r/2,n-.04],[t-i/2,e-r/2,n-.04],[t-i/2,e+r/2,n-.04],[t+i/2,e+r/2,n-.04],"#ffffff",P.sign);let g=s.t.length-12;[[h,f+d],[h+u,f+d],[h+u,f],[h,f]].forEach(([x,p],m)=>{s.t[g+m*3]=x,s.t[g+m*3+1]=p})}};function Zs(s,t,e,n,i,r,o,a,c={}){let l=c.fc||"#7d6a55";s.a=e(),s.quad([n-o/2,i-a/2,r+.012],[n+o/2,i-a/2,r+.012],[n+o/2,i+a/2,r+.012],[n-o/2,i+a/2,r+.012],Ze("#26343d","#46606b",e()),P.glass),s.a=.5;let h=.06,f=.09;for(let u of[-1,1])t.box(n+u*(o/2),i,r+f/2,h,a+h,f,l,P.plain,{nb:1,nt:1});if(t.box(n,i+a/2,r+f/2,o,h,f,l,0,{nb:1,nl:1,nr:1}),t.box(n,i-a/2-.02,r+.08,o+.16,.07,.18,"#b9b2a4",P.concrete,{nb:1}),s.quad([n-.025,i-a/2,r+.03],[n+.025,i-a/2,r+.03],[n+.025,i+a/2,r+.03],[n-.025,i+a/2,r+.03],l),c.bars){let u=Math.round(o/.2),d={nb:1,nt:1};for(let g=0;g<=u;g++)t.box(n-o/2+o*g/u,i,r+.17,.02,a,.02,"#8d9192",P.metal,d);for(let g of[-.42,.42])t.box(n,i+a*g,r+.17,o,.024,.02,"#8d9192",P.metal,{nb:1,nl:1,nr:1})}}var wa=(s,t,e,n)=>{let i=t.yaw+e*Math.PI/2,r=e%2?t.hw:t.hd,o=e%2?t.hd:t.hw;for(let a of s)a.at(t.x,t.y,t.z,i);n(r,o);for(let a of s)a.at(t.x,t.y,t.z,t.yaw)},Jy="#a4442f",jy=["#54803c","#66903f","#46713f","#74964a"];function dh(s,t,e,n,i,r=1){let o=t()<.35;s.lathe(e,n,i,o?[[.24*r,0],[.33*r,.27*r],[.29*r,.24*r]]:[[.12*r,0],[.18*r,.25*r],[.15*r,.22*r]],6,t()<.7?Jy:"#6d7478",P.plain);let a=o?7:5,c=t()<.45?["#d9574c","#e8bd4a","#dd87a6","#f3e9da"][t()*4|0]:0;for(let l=0;l<a;l++){let h=l*2.4+t(),f=(o?.16:.06)*r*t(),u=(.16+t()*.22)*r,d=(.1+t()*.16)*r,g=ce(jy[t()*4|0],.75+t()*.2),x=e+Math.cos(h)*f,p=i+Math.sin(h)*f,m=n+.22*r,y=Math.cos(h)*d,v=Math.sin(h)*d,M=-Math.sin(h)*.05*r,L=Math.cos(h)*.05*r,_=[x+y*.5,m+u*.75,p+v*.5],w=[x+y*1.3,m+u,p+v*1.3];s.quad([x,m,p],[_[0]-M,_[1],_[2]-L],w,[_[0]+M,_[1],_[2]+L],g,P.plain),s.quad([x,m,p],[_[0]+M,_[1],_[2]+L],w,[_[0]-M,_[1],_[2]-L],ce(g,.8),P.plain),c&&l%2&&s.blob(w[0],w[1]+.02,w[2],.05*r,.045*r,.05*r,4,c,P.plain,{r:t,j:0,sh:.8})}}var ph=(s,t,e,n,i)=>s.lathe(t,e,n,[[.2*i,0],[.34*i,.22*i],[.36*i,.4*i],[.27*i,.62*i],[.29*i,.66*i],[.34*i,.66*i],[.3*i,.72*i],[0,.8*i]],7,"#5b3526",P.paint);function Qy(s,t,e,n,i,r,o){let a=["#e9e4d6","#c9586a","#5c86b8","#e3c35c","#7fae8b","#e8a07e","#f3f3ee","#6d6f9b"];s.tube([e-r/2,n,i],[e-r/2,n+1.9,i],.025,4,"#9aa0a2",P.metal),s.tube([e+r/2,n,i],[e+r/2,n+1.9,i],.025,4,"#9aa0a2",P.metal),s.tube([e-r/2,n+1.85,i],[e+r/2,n+1.85,i],.008,3,"#ddd"),t_(s,t,[e-r/2,n+1.84,i],[e+r/2,n+1.84,i],a)}function t_(s,t,e,n,i=["#e9e4d6","#c9586a","#5c86b8","#e3c35c","#7fae8b","#e8a07e","#f3f3ee"]){let r=Math.hypot(n[0]-e[0],n[2]-e[2]),o=(n[0]-e[0])/r,a=(n[2]-e[2])/r,c=.25;for(;c<r-.5;){let l=.4+t()*.7,h=.5+t()*.65,f=Math.min(r-.15,c+l),u=x=>e[1]+(n[1]-e[1])*x/r-.18*Math.sin(x/r*Math.PI)*(r>3?1.6:.4),d=(x,p)=>[e[0]+o*x,u(x)-p,e[2]+a*x],g=i[t()*i.length|0];for(let x of[0,1]){let p=s.t.length;x?s.quad(d(f,0),d(c,0),d(c,h),d(f,h),g,P.cloth):s.quad(d(c,h),d(f,h),d(f,0),d(c,0),g,P.cloth);let m=x?[0,0,h,h]:[h,h,0,0];for(let y=0;y<4;y++)s.t[p+y*3+1]=m[y]}t()<.3&&s.quad(d(c,h*.55),d(f,h*.55),d(f,h*.4),d(c,h*.4),"#ffffff",P.cloth),c=f+.12+t()*.3}}function e_(s,t,e){let n=gn(e.seed),i=e.brick?P.brick:P.plaster,r=e.brick?["#a8705a","#99614f","#b07f66"][n()*3|0]:e.wall,o=e.h,a=e.hw,c=e.hd,l=e.brick?"#8b8b86":ce(r,.62),h=["#7d6a55","#5c4a3a","#e8e6de","#4c6b62"][n()*4|0];for(let m of[s,t])m.at(e.x,e.y,e.z,e.yaw),m.ground(0,1.3);s.gy=null,s.box(0,-2+.06,.25,a*2+1,4,c*2+1.5,"#9d9488",P.stone,{tl:P.concrete,top:"#a9a69c"}),s.gy=0;for(let m=0;m<4;m++)wa([s],e,m,(y,v)=>{let M=[0,.55,o*.8,o],L=[1,1,1,.72];for(let _=0;_<3;_++)s.quad([-v,M[_],y],[v,M[_],y],[v,M[_+1],y],[-v,M[_+1],y],_?r:l,_?i:P.concrete,{u:m*2.1+e.id,v:M[_],k:[L[_],L[_],L[_+1],L[_+1]]})});t.gy=null;for(let m=0;m<e.floors;m++){let y=m*e.fh;if(m)for(let v=0;v<4;v++)wa([t],e,v,(M,L)=>t.box(0,y+.03,M+.04,L*2+.16,.16,.1,"#cfc9ba",P.concrete));wa([s,t],e,0,(v,M)=>{if(m)Zs(s,t,n,-M*.5,y+1.4,v,M*.62,1.15,{fc:h}),Zs(s,t,n,M*.5,y+1.4,v,M*.62,1.15,{fc:h});else if(e.shop){s.a=.9;for(let w=0;w<4;w++){let R=-M*.8+M*1.6*(w+.5)/4;s.quad([R-M*.19,.08,v+.02],[R+M*.19,.08,v+.02],[R+M*.19,2,v+.02],[R-M*.19,2,v+.02],"#47606a",P.glass),t.box(R+M*.2,1.05,v+.05,.06,2.05,.08,"#b9bfc0",P.metal)}s.a=.5,t.box(0,2.07,v+.05,M*1.66,.1,.1,"#b9bfc0",P.metal),t.box(0,.28,v+.06,M*1.6,.06,.07,"#b9bfc0",P.metal);let L=["#c8452f","#2f7a5e","#2d62a3","#d98a2b"][n()*4|0],_=9;for(let w=0;w<_;w++){let R=-M+M*2*w/_,k=R+M*2/_,b=w%2?"#f3ecd9":L;s.quad([R,2.12,v+1.25],[k,2.12,v+1.25],[k,2.62,v+.02],[R,2.62,v+.02],b,P.plain),s.quad([R,1.93,v+1.25],[k,1.93,v+1.25],[k,2.12,v+1.25],[R,2.12,v+1.25],b,P.plain),s.quad([k,2.1,v+1.25],[R,2.1,v+1.25],[R,2.6,v],[k,2.6,v],ce(b,.5),P.plain)}t.box(0,2.98,v+.1,M*1.7,.66,.14,"#5b554a",P.plain),fh(t,0,2.98,v+.175,M*1.62,.6,uh.shop(e.id%et.shops.length));for(let w=0;w<5;w++){let R=-M*.8+w*.62+n()*.1;if(Math.abs(R)<.3)continue;let k=["#d9822b","#c63c2f","#8fae3c","#e8c653"][n()*4|0];t.box(R,.2,v+.62,.52,.32,.4,"#b08a58",P.wood);for(let b=0;b<6;b++)t.blob(R-.17+b%3*.17,.39,v+.53+(b>2?.18:0),.085,.08,.085,5,k,P.plain,{r:n,j:0})}}else{let L=(n()-.5)*M*.5,_=.95;t.box(L,1.05,v+.02,_+.16,2.16,.1,h),s.box(L,1.02,v+.06,_,2,.07,Ze(e.gate,"#ffffff",.12),P.paint),s.a=n(),s.quad([L-.3,1.15,v+.1],[L+.3,1.15,v+.1],[L+.3,1.8,v+.1],[L-.3,1.8,v+.1],"#5f7a80",P.glass),s.a=.5,t.box(L,.07,v+.28,_+.5,.16,.5,"#a5a196",P.concrete),t.box(L,2.3,v+.35,_+.7,.06,.7,"#8fa7a2",P.shutter);let w=L>0?-M*.52:M*.52;Zs(s,t,n,w,1.45,v,Math.min(1.5,M*.75),1.05,{fc:h,bars:n()<.55})}});for(let v of[1,2,3])wa([s,t],e,v,(M,L)=>{if(n()<.82&&Zs(s,t,n,(n()-.5)*L,y+1.5,M,1+n()*.5,.95,{fc:h,bars:n()<.35}),n()<.4&&Zs(s,t,n,L*.72*(n()<.5?-1:1),y+1.75,M,.5,.45,{fc:h}),n()<.3){let _=(n()-.5)*L*1.3;t.box(_,y+.55,M+.22,.78,.6,.32,"#d9d8d0",P.paint,{bot:1}),t.lathe(_-.1,y+.55,M+.385,[[.22,0],[.22,.01],[0,.012]],10,"#4a4f50",P.metal,{ax:"z"})}if(n()<.5){let _=L*.9*(n()<.5?-1:1);t.tube([_,0,M+.06],[_,o,M+.06],.045,5,"#b8b4a6",P.plain)}if(n()<.35&&!m){let _=(n()-.5)*L;t.cyl(_,.5,M+.28,.15,.95,8,"#8b9296",P.paint),t.cyl(_,1.02,M+.28,.06,.1,6,"#c4402f",P.paint),t.cyl(_+.34,.5,M+.28,.15,.95,8,"#8b9296",P.paint),t.cyl(_+.34,1.02,M+.28,.06,.1,6,"#c4402f",P.paint)}})}let f=e.rc;if(e.roof==="flat"){s.box(0,o+.06,0,a*2+.5,.22,c*2+.5,"#c9c4b6",P.concrete,{top:f,bot:1});for(let[v,M,L,_]of[[0,c+.16,a*2+.5,.16],[0,-c-.16,a*2+.5,.16],[a+.16,0,.16,c*2+.2],[-a-.16,0,.16,c*2+.2]])s.box(v,o+.3,M,L,.3,_,ce(r,.95),i,{tl:P.concrete,top:"#bdb8aa"});let m=o+.17;if(n()<.72){let v=a*.55*(n()<.5?1:-1),M=-c*.5,L=n()<.6?"#3f7fc0":"#e0b43a";for(let[_,w]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.tube([v+_*.5,m,M+w*.5],[v+_*.45,m+.8,M+w*.45],.03,4,"#9a8f80",P.metal);s.box(v,m+.82,M,1.15,.05,1.15,"#8a8276",P.metal,{bot:1}),s.lathe(v,m+.85,M,[[.52,0],[.6,.1],[.6,.95],[.5,1.1],[0,1.2]],9,L,P.paint),t.cyl(v,m+2.07,M,.18,.06,8,ce(L,.8),P.paint);for(let _ of[.3,.6])t.lathe(v,m+.85+_,M,[[.6,0],[.63,.02],[.6,.05]],9,ce(L,.9),P.paint)}if(n()<.55&&Qy(t,n,-a*.1,m,c*.45,a*1.2),n()<.4){let v=-a*.5,M=-c*.45;s.box(v,m+1,M,a*.8,2,c*.8,Ze(r,"#ffffff",.15),P.plaster),s.box(v,m+2.05,M,a*.95,.1,c*.95,"#c26a4a",P.slate),s.a=n(),s.quad([v-.4,m+.9,M+c*.4+.01],[v+.4,m+.9,M+c*.4+.01],[v+.4,m+1.6,M+c*.4+.01],[v-.4,m+1.6,M+c*.4+.01],"#415862",P.glass),s.a=.5}for(let v=0,M=2+n()*5|0;v<M;v++)dh(t,n,-a*.8+v*.5,m,c-.15,.95);if(n()<.4)for(let v=0;v<4;v++)ph(t,a*.3+v%2*.62,m,-c*.1+(v>>1)*.6,.7+n()*.35);if(n()<.5){let v=a*.8,M=c*.3;t.tube([v,m,M],[v,m+2.2,M],.02,4,"#8a8d8e",P.metal);for(let L=0;L<4;L++)t.tube([v-.35+L*.04,m+1.5+L*.2,M],[v+.35-L*.04,m+1.5+L*.2,M],.01,3,"#8a8d8e",P.metal)}}else{let m=e.roof==="giwa",y=m?.62:.42,v=e.rise,M=m?.16:.06,L=m?P.giwa:P.slate,_=m?3:1,w=a+(m?.45:.35),R=[];for(let b=0;b<=_;b++){let T=b/_,S=(c+y)*(1-T),A=o-y*v/c*(m?.55:.9)+(v+y*v/c*(m?.55:.9))*(m?T*T*.32+T*.68:T);R.push([S,A])}for(let b of[1,-1]){let T=0;for(let C=0;C<_;C++){let[F,D]=R[C],[B,O]=R[C+1],J=[-w*b,D+M,F*b],ft=[w*b,D+M,F*b],ct=[w*b,O+M,B*b],mt=[-w*b,O+M,B*b];s.quad(J,ft,ct,mt,f,L,{v:T}),T+=Math.hypot(F-B,O-D),t.quad([w*b,D,F*b],[-w*b,D,F*b],[-w*b,O,B*b],[w*b,O,B*b],m?"#6b4c36":"#6d675d",P.wood,{k:[.6,.6,.5,.5]});for(let Tt of[-1,1]){let nt=w*Tt,pt=Tt*b,vt=[[nt,D,F*b],[nt,O,B*b],[nt,O+M,B*b],[nt,D+M,F*b]];pt>0?t.quad(...vt,ce(f,.7),P.plain):t.quad(vt[1],vt[0],vt[3],vt[2],ce(f,.7),P.plain)}}let[S,A]=R[0];if(s.quad([-w*b,A-.02,S*b],[w*b,A-.02,S*b],[w*b,A+M,S*b],[-w*b,A+M,S*b],ce(f,.62),P.plain),m){let C=e.fill?0:Math.round(w*2/.62);for(let F=0;F<C;F++)t.lathe(-w+.3+F*.62,A+M*.6,S*b,b>0?[[.1,0],[.1,.05],[0,.05]]:[[0,-.05],[.1,-.05],[.1,0]].map(D=>D),6,ce(f,1.15),P.plain,{ax:"z"})}else t.box(0,A-.03,S*b+.06*b,w*2,.1,.1,"#c9c6ba",P.paint)}for(let b of[-1,1]){let T=a*b,S=[T,o,c],A=[T,o,-c],C=[T,o+v,0];b>0?s.tri(S,A,C,m?"#ece2cc":r,m?P.plaster:i):s.tri(A,S,C,m?"#ece2cc":r,m?P.plaster:i),m&&(t.at(e.x,e.y,e.z,e.yaw+b*Math.PI/2),t.box(0,o+.08,a+.05,c*2,.16,.1,"#5a3d2a",P.wood),t.box(0,o+v*.45,a+.04,.14,v*.8,.08,"#5a3d2a",P.wood),t.at(e.x,e.y,e.z,e.yaw))}let k=o+v+M;if(m){s.box(0,k+.1,0,w*2+.04,.26,.24,ce(f,.85),P.plain),t.lathe(-w,k+.25,0,[[0,0],[.12,0],[.12,w*2],[0,w*2]],7,ce(f,1.1),P.plain,{ax:"x"});for(let b of[-1,1])t.box(w*b,k+.24,0,.16,.5,.32,ce(f,.75),P.plain,{rz:-b*.25}),t.box((w-.35)*b,k+.3,0,.6,.12,.2,ce(f,.9),P.plain,{rz:b*.22});for(let b of[-a+.02,0,a-.02])t.box(b,o*.5,c+.03,.17,o,.08,"#5a3d2a",P.wood);t.box(0,o-.1,c+.04,a*2,.2,.1,"#5a3d2a",P.wood)}else{if(s.box(0,k,0,w*2,.08,.34,ce(f,.9),P.paint),n()<.5)for(let b=0;b<6;b++)t.box((n()-.5)*w*1.7,0,0,.3,.1,.24,"#8d8a82",P.stone,{ry:n()*3})&&n_(t,20,(e.roof==="slate",n),R,M,o,v,c);n()<.4&&(t.cyl(a*.6,k+.3,-.5,.09,1.1,7,"#a9a39a",P.metal),t.cyl(a*.6,k+.9,-.5,.15,.08,7,"#8a857d",P.metal))}}let u=c+e.set-.38,d=(e.gy??e.py)-e.y;if(!e.shop&&!e.fill){let m=e.gx,y=.75;t.gy=null,s.gy=null;for(let M of[-1,1]){let L=m+M*(y+.18);s.box(L,d+.95,u,.36,1.9+.3,.4,e.brick?"#99614f":Ze(r,"#9a9488",.35),e.brick?P.brick:P.plaster)}if(s.box(m,d+2.12,u,2.5,.14,.62,"#b9b3a4",P.concrete,{bot:1}),e.roof!=="flat"){for(let M of[1,-1])s.quad([m-1.32*M,d+2.17,u+.46*M],[m+1.32*M,d+2.17,u+.46*M],[m+1.32*M,d+2.46,u],[m-1.32*M,d+2.46,u],f,e.roof==="giwa"?P.giwa:P.slate);t.box(m,d+2.47,u,2.66,.09,.14,ce(f,.8));for(let M of[1,-1])M>0?t.tri([m+1.32,d+2.17,u+.46],[m+1.32,d+2.17,u-.46],[m+1.32,d+2.46,u],"#d8ceb8"):t.tri([m-1.32,d+2.17,u-.46],[m-1.32,d+2.17,u+.46],[m-1.32,d+2.46,u],"#d8ceb8")}for(let M of[-1,1]){let L=m+M*y/2;s.box(L,d+1.05,u-.02,y-.03,1.95,.06,e.gate,P.paint);for(let _ of[.55,1.45])t.box(L,d+_,u+.02,y-.2,_<1?.6:.8,.03,Ze(e.gate,"#ffffff",.14),P.paint);t.lathe(L-M*.22,d+1.05,u+.05,[[.06,0],[.06,.02],[0,.03]],8,"#d8b24a",P.metal,{ax:"z"})}let v=Math.round(Math.abs(d)/.2);if(d<-.2)for(let M=0;M<v;M++)t.box(m,d+(M+.5)*-d/v-.15,u-.35-M*.22,1.6,.3,.26,"#aaa69b",P.concrete)}t.gy=null;let g=n()*4|0;for(let m=0;m<g;m++)dh(t,n,-a*.85+m*.48,.06,c+.4,1);if(n()<.25)for(let m=0;m<5;m++)ph(t,a*.45+m%3*.55,.06,c+.4+(m>2?.5:0),.7+n()*.3);if(n()<.2){let m=a*.7;for(let y=0;y<12;y++)t.cyl(m+y%3*.19,.16+Math.floor(y/6)*.17,c+.35+(y%6>2?.19:0),.085,.15,8,"#33302e",P.concrete)}if(n()<.3){let m=-a*.5;t.quad([m-.55,o-.5,c+.05],[m+.3,o-.5,c+.05],[m+.3,o-.2,c+.35],[m-.55,o-.2,c+.35],"#cfd6d8",P.metal)}if(e.fill)return;let x=e.box,p=e.shop?a*.82:0;t.at(x.x,0,x.z,e.yaw),fh(t,0,x.y+(e.shop?.75:.72),e.shop?-e.set+.05+.3:-.06,.56,.35,uh.plate(e.id)),e.shop||t.box(0,x.y+.72,-.09,.6,.39,.04,"#e8e8e4",P.paint)}function n_(s,t,e,n,i,r,o,a){let c=(e()-.5)*a*1.7,l=r+o*(1-Math.abs(c)/a)+i+.05,h=s.co,f=s.si;for(let u=s.p.length/3-t;u<s.p.length/3;u++)s.p[u*3]+=c*f,s.p[u*3+1]+=l,s.p[u*3+2]+=c*h;return s}function i_(s,t,e,n,i,r){s.at(t,e,n,i);let o="#c5311f";r>0&&s.box(0,-.32-r/2,-.04,.07,r,.07,"#7b8286",P.metal),s.box(0,-.12,0,.36,.42,.24,o,P.paint,{nt:1});let a=4,c=[];for(let l=0;l<=a;l++){let h=Math.PI*l/a;c.push([Math.cos(h)*.18,.09+Math.sin(h)*.1])}for(let l=0;l<a;l++)s.quad([c[l][0],c[l][1],.12],[c[l][0],c[l][1],-.12],[c[l+1][0],c[l+1][1],-.12],[c[l+1][0],c[l+1][1],.12],o,P.paint),s.tri([0,.09,.12],[c[l][0],c[l][1],.12],[c[l+1][0],c[l+1][1],.12],o,P.paint);s.box(0,.045,.125,.27,.05,.015,"#1f1a18"),s.box(0,.1,.14,.3,.03,.05,"#8f2216",P.paint),s.quad([-.09,-.24,.124],[.09,-.24,.124],[.09,-.08,.124],[-.09,-.08,.124],"#f2e6cf",P.paint)}function s_(s,t,e,n){let i=n.s,r=n.x,o=n.y,a=n.z;for(let g of[s,t])g.at(r,o,a,n.yaw),g.gy=null;s.a=.5;let c=(g,x,p,m,y,v,M,L,_)=>{t.a=.3;for(let w=0;w<v;w++){let R=e()*2-1,k=e()*6.283,b=Math.sqrt(1-R*R),T=b*Math.cos(k),S=R,A=b*Math.sin(k),C=g+T*m*.85,F=x+S*y*.85,D=p+A*m*.85,B=_*(.8+e()*.5),O=e()*6.28,J=Math.cos(O)*B,ft=(e()-.5)*B*.7,ct=Math.sin(O)*B,mt=-ct*.6+T*.1,Tt=B*.72,nt=J*.6+A*.1,pt=Dt(.55,1.12,yt(S*.5+.5,0,1)),vt=e(),lt=e(),bt=t.p.length/3;for(let[wt,Ct]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.v(C+J*wt+mt*Ct,F+ft*wt+Tt*Ct,D+ct*wt+nt*Ct,T*.7,S*.7+.4,A*.7,M,vt+(wt+1)*B,lt+(Ct+1)*B,L,pt);t.i.push(bt,bt+1,bt+2,bt,bt+2,bt+3)}};if(n.t==="pine"){let g=5*i,x=(e()-.5)*1.2,p=m=>[x*m*m,g*m,x*.4*m];s.tube([0,-.5,0],p(.5),.17*i,5,"#6d4a38",P.needle,.13*i),s.tube(p(.5),p(1),.13*i,5,"#8d5a3e",P.needle,.05*i);for(let m=0;m<5;m++){let y=.5+m*.125,v=m*2.4+e(),M=m===4?0:(1-m*.16)*i,[L,_,w]=p(y),R=L+Math.cos(v)*M,k=w+Math.sin(v)*M,b=_+.35*i,T=(1.15-m*.13)*i,S=$y(["#4a6b40","#567849","#42623c"][m%3]);m<4&&s.tube([L,_-.3*i,w],[R,b,k],.05*i,4,"#6d4a38"),t.a=.8,t.blob(R,b,k,T*.72,.3*i,T*.72,6,ce(S,.7),P.needle,{r:e,j:.2,sh:.6}),c(R,b+.1*i,k,T,.42*i,7,S,P.needle,.57*i)}return}let l=n.t==="ginkgo",h=(l?5:3.7)*i,f=l?"#ffff00":"#ffffff",u=l?"#8c7c66":"#5d4238";s.tube([0,-.5,0],[.08,h*.45,0],.17*i,6,u,P.needle,.12*i);let d=l?[[0,.92,0,.62],[.35,.7,.2,.95],[-.4,.66,-.15,.9],[0,.52,.3,.95]]:[[0,.86,0,.95],[.85,.7,.25,.9],[-.8,.68,.1,.95],[.1,.66,-.85,.9],[-.05,.62,.85,.85]];for(let[g,x,p,m]of d){s.tube([.06,h*.4,0],[g*i*.9,h*x-.1,p*i*.9],.065*i,4,u,P.needle,.03*i);let y=m*i*.95;t.a=.8,t.blob(g*i,h*x,p*i,y*.8,y*.62,y*.8,6,ce(f,.8),P.leaf,{r:e,j:.2,sh:.5}),c(g*i,h*x,p*i,y,y*.78,10,l?[255,255,0]:[255,255,255],P.leaf,.54*i)}}function r_(s,t){let e=s.p,n=[[],[],[]],i=(r,o)=>(e[r*3]-e[o*3])**2+(e[r*3+1]-e[o*3+1])**2+(e[r*3+2]-e[o*3+2])**2;for(let r=0;r<s.i.length;r+=6){let o=s.i.slice(r,r+6),a=0;for(let c=0;c+2<o.length;c+=3)a=Math.max(a,i(o[c],o[c+1]),i(o[c+1],o[c+2]),i(o[c],o[c+2]));n[t?r/6%3===1?2:r/6%3===2&&a<.7?1:0:a<.36?2:a<1?1:0].push(...o)}return s.i=[...n[0],...n[1],...n[2]],[s.i.length,n[0].length+n[1].length,n[0].length]}function bd(s,t){let e=[],n=[],i=[],r=cn*2,o=(S,A)=>yt(Math.floor((A+$s*cn/2)/22),0,r-1)*r+yt(Math.floor((S+$s*cn/2)/22),0,r-1);for(let S=0;S<cn*cn;S++)e.push(new Tn),i.push(new Tn);for(let S=0;S<r*r;S++)n.push(new Tn);let a=(S,A)=>vd(A)*cn+vd(S),c=gn(77),{ground:l,paths:h}=s,f=s.M,u=(S,A)=>{let C=S*2-Bt,F=A*2-Bt,D=s.T[A*f+S],B=s.pathDist(C,F);if(B<1.6){let O=1e9;for(let[J,ft]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]])O=Math.min(O,l(C+J*1.3,F+ft*1.3));return O-(B<.3?.3:.06)}return D},d=(S,A)=>{let C=s.T,F=(J,ft)=>C[yt(ft,0,f-1)*f+yt(J,0,f-1)],D=F(S-1,A)-F(S+1,A),B=F(S,A-1)-F(S,A+1),O=Math.hypot(D,4,B);return[D/O,4/O,B/O]},g=(S,A)=>{let C=S*2-Bt,F=A*2-Bt,D=s.pathDist(C,F),B=.5+.5*Math.sin(C*.3+Math.sin(F*.21)*2);return Ze([190,190,190],[214,160,118],yt(1.5-D*.5,0,1)*(.35+B*.4))},x=(S,A)=>{let C=0;for(let[F,D]of[[0,0],[2,0],[2,2],[0,2]])for(let B of s.cell(S+F,A+D)){if(B.k!=="house")continue;let O=S+F-B.x,J=A+D-B.z;if(Math.abs(O*B.c-J*B.s)<B.hw&&Math.abs(O*B.s+J*B.c)<B.hd){C++;break}}return C===4};for(let S=0;S<f-1;S++)for(let A=0;A<f-1;A++){if(x(A*2-Bt,S*2-Bt))continue;let C=e[a(A*2-Bt+1,S*2-Bt+1)],F=C.p.length/3;C.at(0,0,0),C.gy=null;for(let[D,B]of[[0,1],[1,1],[1,0],[0,0]]){let O=(A+D)*2-Bt,J=(S+B)*2-Bt,ft=d(A+D,S+B);C.v(O,u(A+D,S+B),J,...ft,g(A+D,S+B),O,J,P.grass)}C.i.push(F,F+1,F+2,F,F+2,F+3)}let p={road:[.05,"#8d8f92",P.asphalt],alley:[.035,"#b3aea2",P.concrete],dirt:[.025,"#c39f77",P.dirt],stair:[0,"#a39d90",P.concrete]};for(let S of s.list){let[A,C,F]=p[S.kind],D=S.hw,B=S.kind==="road"?[-D-1,-D-.12,-D+.3,-D*.5,0,D*.5,D-.3,D+.12,D+1]:[-D-.9,-D-.1,-D*.45,0,D*.45,D+.1,D+.9],O=B.length,J=(ct,mt)=>{let Tt=S.tz[ct],nt=-S.tx[ct],pt=S.x[ct]-Tt*-mt,vt=S.z[ct]-nt*-mt,lt=Math.abs(mt)>D+.5;return[pt,l(pt,vt)+(lt?-.55:A),vt]},ft=null;for(let ct=0;ct<S.n;ct++){let mt=B.map(Tt=>J(ct,Tt));if(ft){let Tt=e[a(S.x[ct],S.z[ct])];Tt.at(0,0,0),Tt.gy=null;let nt=S.s[ct-1],pt=S.s[ct],vt=ct>1&&ct<S.n-1;for(let lt=0;lt<O-1;lt++){let bt=S.kind==="road"&&(lt===1||lt===O-3),wt=lt===0||lt===O-2,Ct=ft[lt],Xt=ft[lt+1],Vt=mt[lt+1],V=mt[lt],jt=wt?ce(S.kind==="dirt"?"#a08a5c":"#8f8a80",.8):bt?"#c3bfb4":C,U=wt?S.kind==="dirt"?P.dirt:P.concrete:bt?P.concrete:F,$=Tt.p.length/3,j=[parseInt(typeof jt=="string"?jt.slice(1,3):0,16),0,0],Q=Ze(jt,jt,0);for(let[tt,I,E]of[[Xt,B[lt+1],nt],[Ct,B[lt],nt],[V,B[lt],pt],[Vt,B[lt+1],pt]])Tt.v(tt[0],tt[1],tt[2],0,1,0,Q,I+7,E,U,1);Tt.i.push($,$+1,$+2,$,$+2,$+3)}if(S.kind==="road"&&ct%6<3&&ct>4&&ct<S.n-4){let lt=e[a(S.x[ct],S.z[ct])],bt=[J(ct-1,.07),J(ct-1,-.07),J(ct,-.07),J(ct,.07)].map(wt=>[wt[0],wt[1]+.014,wt[2]]);lt.quad(bt[1],bt[0],bt[3],bt[2],"#e3b545",P.asphalt)}}ft=mt}}for(let S of s.list)if(S.kind==="stair"){let A=0,C=B=>{let O=0;for(;O<S.n-2&&S.s[O+1]<B;)O++;let J=yt((B-S.s[O])/(S.s[O+1]-S.s[O]),0,1);return[Dt(S.x[O],S.x[O+1],J),Dt(S.z[O],S.z[O+1],J),Math.atan2(S.tx[O],S.tz[O])]},F=null,D=0;for(;A<S.len-.9;){let[B,O]=C(A),[J,ft]=C(A+.8),[ct,mt,Tt]=C(A+.4),nt=l(B,O),pt=l(J,ft),vt=s.kindAt(ct,mt);if(A+=.8,D++,vt>2){F=null;continue}let lt=Math.max(nt,pt),bt=Math.min(nt,pt),wt=(nt+pt)/2+.03,Ct=e[a(ct,mt)];Ct.gy=null,Ct.at(ct,wt,mt,Tt),Ct.box(0,-.4,0,S.hw*2+.1,.8,.84,D%2?"#aaa498":"#a09a8d",P.concrete,{top:D%2?"#bdb7a9":"#b3ad9f"});let Xt=pt>nt?1:-1;if(Ct.box(0,.012,-Xt*.36,S.hw*2+.1,.02,.1,"#d6b13f",P.concrete),D%4===0){let Vt=n[o(ct,mt)];Vt.gy=null,Vt.at(0,0,0);let V=Math.cos(Tt)*(S.hw+.02),jt=-Math.sin(Tt)*(S.hw+.02),U=[ct+V,wt,mt+jt],$=[U[0],wt+.95,U[2]];s.pathDist(U[0],U[2])>-.3?(Vt.tube(U,$,.028,5,"#5f8f86",P.paint),F&&Vt.tube(F,$,.028,5,"#5f8f86",P.paint),F=$):F=null}}}for(let S of s.walls){let A=s.houses[S.h],C=e[a(S.x,S.z)];C.at(S.x,0,S.z,S.yaw).ground(S.y1-1.1,.8);let F=A.brick?"#99614f":Ze(A.wall,"#a39d90",.4),D=A.brick?P.brick:A.id%3===0?P.stone:P.plaster;if(C.box(0,(S.y0+S.y1)/2,0,S.hw*2,S.y1-S.y0,S.hd*2,D===P.stone?"#a89e90":F,D,{uo:S.x}),C.gy=null,A.roof==="giwa"){for(let B of[1,-1])C.quad([-S.hw*B,S.y1,.26*B],[S.hw*B,S.y1,.26*B],[S.hw*B,S.y1+.17,0],[-S.hw*B,S.y1+.17,0],A.rc,P.giwa,{v:.7});C.box(0,S.y1+.17,0,S.hw*2,.07,.1,ce(A.rc,.8))}else C.box(0,S.y1+.03,0,S.hw*2,.08,.34,"#bbb5a7",P.concrete)}for(let S of s.rails){let A=e[a(S.x,S.z)],C=S.y1-S.y0<3.3;A.at(S.x,0,S.z,S.yaw).ground(S.y1-.7,.6),A.box(0,(S.y0+S.y1)/2,0,S.hw*2,S.y1-S.y0,S.hd*2,C?"#b0a99b":"#a0968a",C?P.concrete:P.stone,{uo:S.z}),A.gy=null,A.box(0,S.y1+.02,0,S.hw*2,.07,.3,C?"#c6c0b1":"#b2aa9b",P.concrete)}for(let S of s.banks){let A=e[a(S.x,S.z)];A.at(S.x,0,S.z,S.yaw).ground(S.y0+.6,.8),A.box(0,(S.y0+S.y1)/2,0,S.hw*2,S.y1-S.y0,S.hd*2+.3,"#a59a8b",P.stone,{uo:S.x+S.z,rx:0}),A.gy=null,A.box(0,S.y1+.03,0,S.hw*2,.09,.74,"#b5ae9f",P.concrete)}for(let S of[...s.houses,...s.fills]){let A=a(S.x,S.z);e_(e[A],n[o(S.x,S.z)],S);let C=S.box;if(!C)continue;let F=e[a(C.x,C.z)];F.gy=null,i_(F,C.x,C.y,C.z,C.yaw,C.y-.3-l(C.x,C.z))}let m=[],y=(S,A,C)=>{let F=Math.max(4,Math.min(10,Math.hypot(S[0]-A[0],S[2]-A[2])/3|0)),D=S;for(let B=1;B<=F;B++){let O=B/F,J=[Dt(S[0],A[0],O),Dt(S[1],A[1],O)-C*4*O*(1-O),Dt(S[2],A[2],O)];m.push(...D,...J),D=J}};s.poles.forEach((S,A)=>{let C=e[a(S.x,S.z)],F=n[o(S.x,S.z)],D="#a7a297";C.gy=null,F.gy=null,C.at(S.x,S.y,S.z,S.yaw),F.at(S.x,S.y,S.z,S.yaw),C.lathe(0,-.6,0,[[.17,0],[.1,S.h+.6]],6,D,P.concrete),F.lathe(0,.5,0,[[.166,0],[.158,1]],8,"#e0b53a",P.paint),C.box(0,S.h-.35,0,1.7,.09,.09,"#7a756c",P.metal,{bot:1}),C.box(0,S.h-1.05,0,1.2,.08,.08,"#7a756c",P.metal,{bot:1});for(let mt of[-.75,-.3,.3,.75])F.lathe(mt,S.h-.3,0,[[.03,0],[.055,.05],[.03,.1],[.05,.14],[0,.18]],6,"#d8d3c4",P.paint);A%3===0&&C.lathe(.34,S.h-2.1,0,[[0,0],[.2,0],[.2,.62],[.14,.7],[0,.72]],10,"#8f9698",P.paint),A%2===0&&F.box(-.2,S.h-2.4,.05,.3,.42,.2,"#b9b6aa",P.paint,{bot:1}),S.lamp=[S.x+Math.sin(S.yaw+(S.p==="M",0))*0,S.y+4.6,S.z];let B=s.nearest(S.x,S.z,S.p),O=B.P.x[B.i]-S.x,J=B.P.z[B.i]-S.z,ft=Math.hypot(O,J)||1;S.lamp=[S.x+O/ft*1.1,S.y+4.75,S.z+J/ft*1.1],C.at(0,0,0),C.tube([S.x,S.y+4.5,S.z],[S.x+O/ft,S.y+4.9,S.z+J/ft],.03,4,"#7a756c",P.metal),C.lathe(S.lamp[0],S.lamp[1]-.02,S.lamp[2],[[0,0],[.13,0],[.2,.06],[.08,.2],[0,.22]],8,"#6f8a80",P.paint),C.lathe(S.lamp[0],S.lamp[1]-.1,S.lamp[2],[[0,0],[.07,.02],[.09,.09]],7,"#ffd890",P.lamp);let ct=(mt,Tt,nt)=>[mt.x+Math.cos(mt.yaw)*nt,mt.y+mt.h+Tt,mt.z-Math.sin(mt.yaw)*nt];if(S.prev!==null){let mt=s.poles[S.prev];for(let Tt of[-.75,-.3,.3,.75])y(ct(mt,-.14,Tt),ct(S,-.14,Tt),.5+c()*.5);for(let Tt of[-.5,0,.5])y(ct(mt,-1,Tt),ct(S,-1,Tt),.8+c()*.7)}for(let mt of s.houses)Math.hypot(mt.x-S.x,mt.z-S.z)<13&&c()<.75&&y([S.x,S.y+S.h-1,S.z],[mt.x+mt.s*mt.hd*.9+(c()-.5)*2,mt.y+mt.h+.3,mt.z+mt.c*mt.hd*.9+(c()-.5)*2],.35+c()*.5)});let v=new ae;v.setAttribute("position",new ee(m,3));let M=new Ws(v,new Ce({uniforms:me,transparent:!0,vertexShader:"varying vec3 vWp;void main(){vWp=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vWp;uniform vec3 uFogC,uFogS,uSunV;uniform float uFogD;void main(){gl_FragColor=vec4(.07,.07,.08,.8);${Hr}gl_FragColor.a=.85*(1.-smoothstep(40.,130.,fd));
#include <colorspace_fragment>
}`})),L=gn(9);for(let S of s.trees){let A=a(S.x,S.z);s_(e[A],i[A],L,S)}t?.({core:(S,A)=>{let C=e[a(S,A)];return C.gy=null,C},det:(S,A)=>{let C=n[o(S,A)];return C.gy=null,C},leaf:(S,A)=>i[a(S,A)],sign:fh,signUV:uh,r:c,wire:y,pot:dh,jar:ph,windowOn:Zs});let _=Ji(),w=Ji({leaf:1,key:"leaf",side:Ge}),R=new qe,k=[],b=0;for(let S=0;S<cn*cn;S++){let A={x:(S%cn-cn/2+.5)*$s,z:(Math.floor(S/cn)-cn/2+.5)*$s,lod:[]};for(let[C,F,D]of[["core",e[S],_],["leaf",i[S],w]]){if(!F.i.length)continue;b+=F.tris;let B=r_(F,C==="leaf"),O=new oe(F.geo(),D);A.lod.push({g:O.geometry,cut:B}),O.castShadow=!0,O.receiveShadow=!0,O.matrixAutoUpdate=!1,A[C]=O,R.add(O)}k.push(A)}let T=[];for(let S=0;S<r*r;S++){let A=n[S];if(!A.i.length)continue;b+=A.tris;let C=new oe(A.geo(),_);C.receiveShadow=!0,C.matrixAutoUpdate=!1,C.visible=!1,R.add(C),T.push({o:C,x:(S%r-r/2+.5)*22,z:(Math.floor(S/r)-r/2+.5)*22})}return R.add(M),{dets:T,sum:[e,n,i].map(S=>S.reduce((A,C)=>A+C.tris,0)),group:R,chunks:k,mat:_,lm:w,tris:b,lines:M}}var Js=s=>new Ft(s),Bn=(s=0,t=0,e=0)=>new G(s,t,e),o_={spring:{leaf:"#f6b3c6",leaf2:"#a9c65a",grass:"#8aa257",fly:1,fc:"#ffd0de"},summer:{leaf:"#5f9440",leaf2:"#7fae45",grass:"#6d9a45",fly:0,fc:"#fff"},autumn:{leaf:"#c8642e",leaf2:"#f2b622",grass:"#a89453",fly:2,fc:"#f0b52a"},winter:{leaf:"#b9b2ad",leaf2:"#b5ac9c",grass:"#a39a78",fly:3,fc:"#ffffff",bare:.62}},a_={morning:{d:[.74,.42,.52],sc:"#ffd6a0",si:4.3,top:"#5d9fd6",hor:"#f8e3c4",cl:"#fffaf0",hs:"#d6d8dc",hg:"#ac8f6c",hi:1.05,fc:"#d6dade",fs:"#ffd9a4",fd:.0036,k:.36},day:{d:[-.45,.8,.5],sc:"#fff0d4",si:4.2,top:"#3f8fd4",hor:"#d3e8f0",cl:"#ffffff",hs:"#c5defa",hg:"#94866a",hi:1.2,fc:"#c9dde6",fs:"#fff0cf",fd:.0036,k:.45},gold:{d:[-.8,.3,.42],sc:"#ffb266",si:4.6,top:"#6c8fc0",hor:"#ffd9a0",cl:"#ffe9c9",hs:"#b9c4e4",hg:"#a87c52",hi:1.05,fc:"#e5cba8",fs:"#ffc278",fd:.0048,k:.55},dusk:{d:[-.86,.19,.3],sc:"#ff8a55",si:3.2,top:"#40518f",hor:"#ffad82",cl:"#f3a59a",hs:"#a3a4dc",hg:"#806060",hi:1.1,fc:"#b592a0",fs:"#ff9f6c",fd:.0052,k:.6,n:.55},rain:{d:[-.3,.85,.35],sc:"#cfdbe4",si:1.1,top:"#75848f",hor:"#b3bec3",cl:"#8d999f",hs:"#c3d0d8",hg:"#7d7a6e",hi:1.75,fc:"#a5b1b6",fs:"#b8c1c2",fd:.0085,k:.9,n:.22},overcast:{d:[.5,.7,.45],sc:"#f3e7d8",si:2,top:"#8b99a6",hor:"#cfd3d2",cl:"#b2babf",hs:"#cdd7de",hg:"#8b8576",hi:1.6,fc:"#bfc6c8",fs:"#e0d9c8",fd:.0062,k:.85,n:.08},snow:{d:[.62,.36,.5],sc:"#ffe6cc",si:2.9,top:"#8fa9c4",hor:"#eae6e2",cl:"#e8ebf0",hs:"#d0dcf0",hg:"#a9adb8",hi:1.35,fc:"#d5dbe3",fs:"#ffe9d0",fd:.0062,k:.7,n:.12},night:{d:[-.5,.62,.4],sc:"#8fa8e6",si:.95,top:"#0d1633",hor:"#2b3a66",cl:"#26325a",hs:"#6f86cc",hg:"#4a4658",hi:1.35,fc:"#1c2748",fs:"#33457c",fd:.0058,k:.5,n:1}};function wd(s,t,e,n){let i=new Tr,r=t?1536:2048;s.shadowMap.enabled=!0,s.shadowMap.type=Yl,s.toneMapping=zr;let o=new Ys("#fff",3),a=new pa("#fff","#888",1),c=new qs("#ffe2b0",0,46,.52,.55,1.1);o.castShadow=!0,o.shadow.mapSize.setScalar(r),Object.assign(o.shadow.camera,{left:-27,right:27,top:27,bottom:-27,near:1,far:150}),o.shadow.bias=-6e-4,o.shadow.normalBias=.06,i.add(o,o.target,a,c,c.target),me.uTex.value=_d(),me.uSign.value=Md(e);let l=bd(e,n);i.add(l.group);let h={top:{value:Js("#fff")},hor:{value:Js("#fff")},cc:{value:Js("#fff")},sd:{value:Bn(0,1,0)},sc:{value:Js("#fff")},k:{value:.5},uNight:me.uNight,uTime:me.uTime},f=new oe(new la(900,32,20),new Ce({side:Ye,depthWrite:!1,uniforms:h,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,cc,sd,sc;uniform float k,uNight,uTime;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.7,y),.62));float s=max(dot(v,sd),0.);c+=sc*(pow(s,6.)*.16+pow(s,40.)*.22)*(1.-uNight*.8);vec2 q=v.xz/(y+.16)*1.1+vec2(uTime*.004,0.);float f=n(q)*.5+n(q*2.1+3.)*.26+n(q*4.3+9.)*.15+n(q*9.1)*.09;float e=1.-k,m=smoothstep(e*.62+.16,e*.62+.42,f)*smoothstep(.015,.16,y),li=n(q*2.1+3.+sd.xz*.35)*.5+n(q*4.3+9.+sd.xz*.4)*.5;vec3 w=mix(cc*.8,cc*1.2+sc*.1*pow(s,3.),smoothstep(.25,.7,1.-li*.7));c=mix(c,w,m*.9);
c+=sc*pow(s,1400.)*9.*(1.-m*.9)*step(uNight,.7);if(uNight>.7){float mo=smoothstep(.99935,.9995,s);c+=vec3(.95,.93,.8)*mo*(.8+.2*n(v.xy*90.))+vec3(.3,.36,.55)*pow(s,120.)*.5;vec2 g=v.xz/(y+.35)*70.;float st=h(floor(g));c+=step(.985,st)*(1.-m)*smoothstep(.35,.05,length(fract(g)-.5))*vec3(.9,.95,1.)*(.6+.4*sin(uTime*2.+st*400.));}
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));f.renderOrder=-2,f.frustumCulled=!1,i.add(f);let u=e.M,d=(ut,z)=>e.tri(yt(ut,-Bt,Bt-.1),yt(z,-Bt,Bt-.1)),g=-15,x=(ut,z)=>Math.sin(ut*.021+z*.013)*Math.cos(z*.017-ut*.008)+.5*Math.sin(ut*.05+1.7)*Math.sin(z*.043),p=(ut,z)=>{let X=Math.abs(ut),W=Ee(120,330,X)*58*Ee(230,-80,z)+Ee(150,40,z)*14*Ee(100,180,X),Y=Ee(-120,-420,z)*120+Ee(-100,-190,z)*26;return Dt(34,g+3,Ee(-60,140,z))+W*(1+x(ut,z)*.35)+Y*(1+x(ut*1.3,z)*.32)+x(ut*2,z*2)*3*Ee(160,60,z)-Ee(330,420,z)*12},m=(ut,z)=>{let X=Math.max(0,Math.abs(ut)-Bt),W=Math.max(0,Math.abs(z)-Bt),Y=Math.hypot(X,W);return Dt(d(ut,z),p(ut,z),Ee(0,46,Y))},y=new Tn,v=[];for(let ut=0;ut<=14;ut++)v.push(-Bt-700*Math.pow(1-ut/14,1.7));for(let ut=1;ut<22;ut++)v.push(-Bt+ut*(2*Bt-1)/22);for(let ut=0;ut<=14;ut++)v.push(Bt-1+700*Math.pow(ut/14,1.7));let M=v.length,L=[];for(let ut=0;ut<M;ut++)for(let z=0;z<M;z++){let X=v[z],W=v[ut],Y=m(X,W)-.25,it=4,dt=m(X-it,W)-m(X+it,W),Mt=m(X,W-it)-m(X,W+it),ie=Math.hypot(dt,2*it,Mt),fe=Ee(-100,-160,W)+Ee(200,300,Math.abs(X))*.8;y.v(X,Y,W,dt/ie,2*it/ie,Mt/ie,Ze("#b9b6a4","#5d7a56",yt(fe*.8+x(X,W)*.25,0,1)),X*.3,W*.3,P.grass)}for(let ut=0;ut<M-1;ut++)for(let z=0;z<M-1;z++){if(v[z]>=-Bt&&v[z+1]<=Bt-.9&&v[ut]>=-Bt&&v[ut+1]<=Bt-.9)continue;let X=ut*M+z;y.i.push(X,X+M,X+M+1,X,X+M+1,X+1)}let _=gn(12),w=["#e6dcc6","#d3c7ae","#cfd6d3","#dcc2a8","#c4d0d3","#e4dfd0"],R=["#b4644a","#5b8d99","#c08a55","#6d8b67","#56606a","#8d8f8a","#a35a48"],k=(ut,z,X,W)=>{let Y=m(ut,z),it=(3+_()*1.8)*X,dt=(2.6+_()*1.2)*X,Mt=(2.6+(_()<.3?2.4:0))*X,ie=_()<.72?1.3*X:0,fe=w[_()*6|0],Jt=R[_()*7|0];y.at(ut,Y,z,W+(_()-.5)*.5),y.a=_(),y.quad([-it,-4,dt],[it,-4,dt],[it,Mt,dt],[-it,Mt,dt],fe,P.plaster),y.quad([it,-4,dt],[it,-4,-dt],[it,Mt,-dt],[it,Mt,dt],ce(fe,.9),P.plaster),y.quad([-it,-4,-dt],[-it,-4,dt],[-it,Mt,dt],[-it,Mt,-dt],ce(fe,.9),P.plaster);for(let xe of[-.5,.45])y.a=_(),y.quad([it*xe-.6*X,Mt*.4,dt+.03],[it*xe+.6*X,Mt*.4,dt+.03],[it*xe+.6*X,Mt*.72,dt+.03],[it*xe-.6*X,Mt*.72,dt+.03],"#3c505a",P.glass);if(ie){for(let xe of[1,-1])y.quad([-it*1.1*xe,Mt-.2,dt*1.2*xe],[it*1.1*xe,Mt-.2,dt*1.2*xe],[it*1.1*xe,Mt+ie,0],[-it*1.1*xe,Mt+ie,0],Jt,P.slate);y.tri([it,Mt,dt],[it,Mt,-dt],[it,Mt+ie,0],fe),y.tri([-it,Mt,-dt],[-it,Mt,dt],[-it,Mt+ie,0],fe)}else y.quad([-it,Mt,dt],[it,Mt,dt],[it,Mt,-dt],[-it,Mt,-dt],"#7a9a86",P.concrete),_()<.5&&y.cyl(it*.4,Mt+.9,0,.7,1.6,7,_()<.6?"#3f7fc0":"#e0b43a",P.paint)};for(let ut of[-1,1])for(let z=0;z<15;z++)for(let X=0;X<17;X++){let W=ut*(Bt+12+z*12.5+_()*5),Y=-112+X*15+_()*6;_()<.8-z*.022&&k(W,Y,1.05,ut>0?-.75:.75)}for(let ut=0;ut<9;ut++)for(let z=0;z<40;z++){let X=-330+z*17+(_()-.5)*6,W=Bt+18+ut*19+(_()-.5)*5;if(!(W>320||_()<.12))if(_()<.6)k(X,W,1.15,0);else{let Y=m(X,W),it=7+_()*_()*26,dt=4+_()*3.5,Mt=4+_()*3,ie=w[_()*6|0];y.at(X,Y,W,(_()-.5)*.3),y.box(0,it/2-2,0,dt*2,it+4,Mt*2,ie,P.plaster,{top:"#97a59b",tl:P.concrete});for(let fe=0;fe<Math.floor(it/3);fe++)for(let Jt of[1,-1])y.a=_(),y.quad([-dt*.85*Jt,1.2+fe*3,(Mt+.04)*Jt],[dt*.85*Jt,1.2+fe*3,(Mt+.04)*Jt],[dt*.85*Jt,2.5+fe*3,(Mt+.04)*Jt],[-dt*.85*Jt,2.5+fe*3,(Mt+.04)*Jt],"#44575f",P.glass)}}for(let ut=0;ut<5;ut++)if(y.at(-200+ut*95,g+.8,356,0),y.box(0,0,0,14,2.4,60,"#a9a598",P.concrete),ut%2){for(let z of[-4,4])y.box(z,12,14,1,24,1,"#d8623a",P.paint);y.box(0,24,20,11,1.4,1.6,"#d8623a",P.paint),y.box(0,25,30,1.6,1.4,34,"#d8623a",P.paint)}for(let[ut,z,X,W]of[[-60,430,1.3,"#b8402c"],[95,470,1.7,"#2f5f8c"],[230,420,1,"#3c7a5c"],[-190,500,1.2,"#e3ded0"]])y.at(ut,g,z,.7+ut*.01),y.box(0,1.6*X,0,34*X,4*X,7*X,W,P.paint),y.box(-9*X,6*X,0,9*X,5*X,5.5*X,"#efeade",P.paint),y.box(-10*X,9.5*X,0,2.4*X,3*X,2.4*X,"#c5482f",P.paint),y.box(17*X,2.6*X,0,7*X,2.6*X,4*X,W,P.paint,{rz:.2});for(let[ut,z,X,W]of[[-360,640,150,52],[-120,780,110,34],[150,720,85,40],[420,660,170,66],[40,600,34,13]])y.at(ut,g-2,z,0),y.blob(0,0,0,X,W,X*.4,18,"#5f7d64",P.grass,{r:_,j:.2,sh:.7});let b=y.geo(),T=Array.from({length:10},()=>[]);for(let ut=0;ut<y.i.length;ut+=3){let z=y.i[ut]*3,X=y.p[z],W=y.p[z+2],Y=Math.floor((Math.atan2(X,W)/6.2832+1)*10)%10;T[Y].push(y.i[ut],y.i[ut+1],y.i[ut+2])}let S=y.i.length/3;for(let ut of T){if(!ut.length)continue;let z=new ae;for(let it of["position","normal","acol","tuv"])z.setAttribute(it,b.attributes[it]);z.setIndex(new Qt(new Uint32Array(ut),1));let X=new rn,W=Bn();for(let it of ut)X.expandByPoint(W.fromArray(y.p,it*3));z.boundingBox=X,z.boundingSphere=X.getBoundingSphere(new tn);let Y=new oe(z,l.mat);Y.matrixAutoUpdate=!1,i.add(Y)}let A=(ut,z,X)=>{let W=new wn({color:z,roughness:.16,metalness:.1,envMapIntensity:1.1});return W.onBeforeCompile=Y=>{Object.assign(Y.uniforms,me,{sp:{value:X}}),Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=(modelMatrix*vec4(position,1.)).xyz;`),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;uniform float uTime,uFogD,uSnow,sp;uniform vec3 uFogC,uFogS,uSunV;`).replace("#include <normal_fragment_maps>","vec2 q=vWp.xz*sp;float t9=uTime;vec3 wn=vec3(sin(q.x*1.7+t9+sin(q.y*.9))*.5+sin(q.x*.6-q.y*1.1+t9*.7)*.5,0.,sin(q.y*1.9-t9*.8+sin(q.x*.7))*.5+sin(q.y*.5+q.x*.8+t9*.5)*.5)*.09/(1.+length(vWp-cameraPosition)*.004);normal=normalize(normal+(viewMatrix*vec4(wn,0.)).xyz);").replace("#include <opaque_fragment>",`#include <opaque_fragment>
${Hr}`).replace("#include <fog_fragment>","")},W.customProgramCacheKey=()=>ut,W},C=new oe(new Os(2400,1e3).rotateX(-Math.PI/2),A("sea","#2f7088",.35));C.position.set(0,g,830),i.add(C);let F=new oe(new oa(1,40).rotateX(-Math.PI/2),A("sea","#3b6f6a",1.4));F.scale.set(Te.rx*.99,1,Te.rz*.99),F.position.set(Te.x,Te.y-.5,Te.z),F.receiveShadow=!0,i.add(F);let D=[],B=[],O=[],J=[];for(let ut of e.poles){let[z,,X]=ut.lamp,W=D.length/3,Y=6;for(let it=0;it<=Y;it++)for(let dt=0;dt<=Y;dt++){let Mt=(dt/Y-.5)*13,ie=(it/Y-.5)*13;D.push(z+Mt,e.ground(z+Mt,X+ie)+.1,X+ie),B.push(dt/Y*2-1,it/Y*2-1)}for(let it=0;it<Y;it++)for(let dt=0;dt<Y;dt++){let Mt=W+it*(Y+1)+dt;O.push(Mt,Mt+Y+1,Mt+1,Mt+1,Mt+Y+1,Mt+Y+2)}J.push(...ut.lamp)}let ft=new ae;ft.setAttribute("position",new ee(D,3)),ft.setAttribute("uv",new ee(B,2)),ft.setIndex(O);let ct={transparent:!0,depthWrite:!1,blending:As,uniforms:me},mt=new oe(ft,new Ce({...ct,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;uniform float uNight,uPower;void main(){float a=max(0.,1.-length(q));gl_FragColor=vec4(vec3(1.,.66,.3)*a*a*.62*uNight*uPower,1.);}"}));i.add(mt);let Tt=new ae;Tt.setAttribute("position",new ee(J,3));let nt=new On(Tt,new Ce({...ct,vertexShader:"varying float f;void main(){vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;f=clamp(1.-(-m.z)/170.,0.,1.);gl_PointSize=clamp(projectionMatrix[1][1]*900./max(1.,-m.z),2.,190.);}",fragmentShader:"varying float f;uniform float uNight,uPower;void main(){float a=max(0.,1.-length(gl_PointCoord-.5)*2.);gl_FragColor=vec4(vec3(1.,.7,.36)*(pow(a,3.)*.5+pow(a,14.)*1.2)*f*uNight*uPower,1.);}"}));i.add(nt);let pt={uTime:me.uTime,box:{value:Bn(34,20,34)},vel:{value:Bn()},col:{value:Js("#fff")},kind:{value:0},amt:{value:0},px:{value:1}},vt=new ae,lt=t?900:1300,bt=[],wt=[];for(let ut=0;ut<lt;ut++){let z=_(),X=_(),W=_(),Y=_();bt.push(z,X,W),wt.push(Y)}vt.setAttribute("position",new ee(bt,3)),vt.setAttribute("sd",new ee(wt,1));let Ct=new On(vt,new Ce({transparent:!0,depthWrite:!1,uniforms:pt,vertexShader:"attribute float sd;uniform vec3 box,vel;uniform float uTime,kind,amt,px;varying float s,f;varying vec2 rt;void main(){vec3 p=position*box+vel*uTime*(.7+.6*sd);if(kind<3.5)p.xz+=vec2(sin(uTime*(1.+sd)+sd*40.),cos(uTime*(.8+sd)+sd*70.))*.9;p=mod(p-cameraPosition+box*.5,box)-box*.5+cameraPosition;vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;s=sd;f=smoothstep(17.,11.,-m.z)*smoothstep(.6,2.,-m.z)*step(sd,amt);float z=kind>3.5?26.:kind>2.5?3.4+sd*3.:6.5+sd*4.;gl_PointSize=f>0.?px*z*projectionMatrix[1][1]*4.6/max(1.,-m.z):0.;float a=uTime*(1.5+sd*3.)+sd*50.;rt=vec2(cos(a),sin(a));}",fragmentShader:`uniform vec3 col;uniform float kind;varying float s,f;varying vec2 rt;void main(){if(f<=0.)discard;vec2 q=gl_PointCoord*2.-1.;float a;vec3 c=col;if(kind>3.5){a=smoothstep(.035,.0,abs(q.x+q.y*.06))*smoothstep(1.,.2,abs(q.y))*.5;}else if(kind>2.5){a=smoothstep(1.,.35,length(q));}else{q=vec2(q.x*rt.x-q.y*rt.y,q.x*rt.y+q.y*rt.x);q.y/=(.35+.6*abs(rt.y));a=kind<1.5?step(length(q*vec2(1.,1.5)),.8):step(length(q*vec2(1.,1.)),.85)*step(q.y,.55+abs(q.x)*.4);c*=.82+.3*rt.x*rt.x*s+.15*q.x;}gl_FragColor=vec4(c,a*f);if(gl_FragColor.a<.02)discard;
#include <colorspace_fragment>
}`}));Ct.frustumCulled=!1,i.add(Ct);let Xt=420,Vt=new Float32Array(Xt*3).fill(-999),V=new Float32Array(Xt*4),jt=new Float32Array(Xt),U=Array.from({length:Xt},()=>({t:0,m:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,dr:0,s:1,gr:0,a:1})),$=0,j=new ae,Q=new Qt(Vt,3),tt=new Qt(V,4),I=new Qt(jt,1);for(let ut of[Q,tt,I])ut.setUsage(ed);j.setAttribute("position",Q),j.setAttribute("pc",tt),j.setAttribute("sz",I);let E=new On(j,new Ce({transparent:!0,depthWrite:!1,uniforms:{px:pt.px},vertexShader:"attribute vec4 pc;attribute float sz;uniform float px;varying vec4 c;varying float k;void main(){c=pc;vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;k=sz;gl_PointSize=clamp(px*abs(sz)*projectionMatrix[1][1]*430./max(.5,-m.z),0.,260.);}",fragmentShader:`varying vec4 c;varying float k;void main(){float d=length(gl_PointCoord-.5)*2.;float a=k>0.?smoothstep(1.,.1,d):step(max(abs(gl_PointCoord.x-.5),abs(gl_PointCoord.y-.5)*1.5),.42);gl_FragColor=vec4(c.rgb,c.a*a);if(gl_FragColor.a<.01)discard;
#include <colorspace_fragment>
}`}));E.frustumCulled=!1,i.add(E);let H=new Map,q=ut=>{let z=H.get(ut);return z||H.set(ut,z=Js(ut)),z},ht=(ut,z,X,W)=>{let Y=U[$],it=q(W.c||"#d8c4a4"),dt=$*4;$=($+1)%Xt;let Mt=W.sp??1;Y.x=ut,Y.y=z,Y.z=X,Y.vx=(W.vx||0)+(Math.random()-.5)*Mt,Y.vy=(W.vy||0)+(Math.random()-.3)*Mt*(W.up??.7),Y.vz=(W.vz||0)+(Math.random()-.5)*Mt,Y.g=W.g??0,Y.dr=W.dr??2,Y.m=Y.t=(W.t??.7)*(.7+Math.random()*.6),Y.s=(W.s??.25)*(.7+Math.random()*.6),Y.gr=W.gr??1,Y.a=W.a??.5,V[dt]=it.r,V[dt+1]=it.g,V[dt+2]=it.b},ot=(ut,z,X,W,Y)=>{for(let it=0;it<W;it++)ht(ut,z,X,Y)},At=ut=>{for(let z=0;z<Xt;z++){let X=U[z];if(X.t<=0)continue;if(X.t-=ut,X.t<=0){Vt[z*3+1]=-999,jt[z]=0;continue}let W=Math.exp(-X.dr*ut);X.vx*=W,X.vy=X.vy*W-X.g*ut,X.vz*=W,X.x+=X.vx*ut,X.y+=X.vy*ut,X.z+=X.vz*ut;let Y=X.t/X.m;Vt[z*3]=X.x,Vt[z*3+1]=X.y,Vt[z*3+2]=X.z,jt[z]=X.s>0?X.s*(1+X.gr*(1-Y)):X.s,V[z*4+3]=X.a*Math.min(1,Y*2)}Q.needsUpdate=tt.needsUpdate=I.needsUpdate=!0},_t=new Bs(s),st=new Tr,Lt=null,gt=Bn(),xt=Bn(),Pt=Bn(),zt=Bn(),Et=Bn(),Zt={night:0,power:1},Wt={scene:i,sun:o,hemi:a,head:c,village:l,town:e,burst:ot,puff:ht,sky:f,weather:Ct,mood:Zt,renderer:s,U:me,mats:l.mat,setMood(ut,z,X={}){let W=a_[ut],Y=o_[z];Wt.S=W,gt.set(...W.d).normalize(),o.color.set(W.sc),o.intensity=W.si,a.color.set(W.hs),a.groundColor.set(W.hg),a.intensity=W.hi,h.top.value.set(W.top),h.hor.value.set(W.hor),h.cc.value.set(W.cl),h.sd.value.copy(gt),h.sc.value.set(W.sc),h.k.value=W.k,me.uFogC.value.set(W.fc),me.uFogS.value.set(W.fs),me.uFogD.value=W.fd,me.uSunV.value.copy(gt),me.uLeaf.value.set(Y.leaf),me.uLeaf2.value.set(Y.leaf2),me.uGrass.value.set(Y.grass),me.uBare.value=Y.bare||0,me.uSnow.value=X.snow??0,me.uWet.value=X.wet??0,me.uNight.value=W.n||0,me.uPower.value=X.power??1,mt.visible=nt.visible=(W.n||0)>.3,Wt.setRain(X.fall??Y.fly,X.amt??(Y.fly?.28:0),Y.fc),Zt.night=W.n||0,st.add(f),Lt?.dispose(),Lt=_t.fromScene(st,0,1,1200),i.add(f),i.environment=Lt.texture,i.environmentIntensity=.55},setRain(ut,z,X="#fff"){pt.kind.value=ut,pt.amt.value=ut?z:0,Ct.visible=pt.amt.value>0,pt.col.value.set(ut>3.5?"#dfe9f0":X),pt.vel.value.set(...ut>3.5?[-2,-21,0]:ut>2.5?[.7,-1.5,.3]:[1.6,-1.1,.7])},focus:Bn(),cull(ut,z,X,W=26){for(let Y of l.dets){let it=Math.max(0,Math.abs(Y.x-z)-11),dt=Math.max(0,Math.abs(Y.z-X)-11);Y.o.visible=it*it+dt*dt<W*W}for(let Y of l.chunks){let it=Math.hypot(Math.max(0,Math.abs(Y.x-z)-22),Math.max(0,Math.abs(Y.z-X)-22)),dt=it>85?2:it>42?1:0;for(let Mt of Y.lod)Mt.g.setDrawRange(0,Mt.cut[dt])}},frame(ut,z,X,W,Y){me.uTime.value+=ut,f.position.copy(z.position),At(ut),Wt.cull(z,z.position.x,z.position.z),z.getWorldDirection(Et),xt.set(X+Et.x*14,W,Y+Et.z*14),Pt.set(0,1,0).cross(gt).normalize(),zt.copy(gt).cross(Pt).normalize();let it=54/r,dt=xt.dot(Pt),Mt=xt.dot(zt);xt.addScaledVector(Pt,Math.round(dt/it)*it-dt).addScaledVector(zt,Math.round(Mt/it)*it-Mt),o.target.position.copy(xt),o.position.copy(xt).addScaledVector(gt,75),o.target.updateMatrixWorld()},farTris:S,setPx(ut){pt.px.value=ut/800},FH:m};return Wt}var Sd=(s,t)=>({core:e,det:n,leaf:i,sign:r,signUV:o,wire:a,pot:c,jar:l,windowOn:h})=>{let f=gn(404),u=Object.fromEntries(an.map(_=>[_.id,_])),d=(_,w=0)=>{let R=ba.filter(b=>b[0]===_)[w],k=u[_];return{x:k.x+R[1],z:k.z+R[2],y:k.y,hw:R[3],hd:R[4],yaw:R[5],h:R[6]}},g=(_,w)=>{let R=e(_.x,_.z),k=n(_.x,_.z);R.at(_.x,_.y,_.z,_.yaw||0),k.at(_.x,_.y,_.z,_.yaw||0),w(R,k),R.gy=null},x=(_,w,R,k,b,T=0,S=1,A)=>{let C=s.get(w);C&&_.add(C.geo,new qt().makeTranslation(R,k,b).multiply(new qt().makeRotationY(T)).multiply(new qt().makeScale(S,S,S)).multiply(C.m||new qt),A)},p=(_,w,R,k,b,T,S=.5,A=w-R*.75)=>{let D=(B,O,J)=>{let ft=1-J,ct=b*(J*.62+J*J*.38),mt=S*Math.abs(O)**3*ft*ft,Tt=B%2?R:w,nt=B%2?R*ft:A+(w-A)*ft,pt=B%2?A+(w-A)*ft:R*ft,vt=[O*nt,k+ct+mt,pt];return B===0?vt:B===2?[-vt[0],vt[1],-vt[2]]:B===1?[vt[2],vt[1],-vt[0]]:[-vt[2],vt[1],vt[0]]};for(let B=0;B<4;B++)for(let O=0;O<8;O++)for(let J=0;J<4;J++){let ft=O/8*2-1,ct=(O+1)/8*2-1;if(_.quad(D(B,ft,J/4),D(B,ct,J/4),D(B,ct,(J+1)/4),D(B,ft,(J+1)/4),T,P.giwa,{u:O*.7,v:J*.8}),!J){let mt=D(B,ft,0),Tt=D(B,ct,0);_.quad([mt[0],mt[1]-.16,mt[2]],[Tt[0],Tt[1]-.16,Tt[2]],Tt,mt,ce(T,.7),P.plain),_.quad([Tt[0],Tt[1]-.16,Tt[2]],[mt[0],mt[1]-.16,mt[2]],[mt[0]*.72,k+.02,mt[2]*.72],[Tt[0]*.72,k+.02,Tt[2]*.72],"#7c4a34",P.wood)}}for(let[B,O]of[[-1,-1],[1,-1],[1,1],[-1,1]])for(let J=0;J<4;J++){let ft=ct=>{let mt=D(O>0?0:2,O>0?B:-B,ct);return[mt[0],mt[1]+.08,mt[2]]};_.tube(ft(J/4),ft((J+1)/4),.13,5,ce(T,.85))}_.box(0,k+b+.12,0,A*2+.3,.36,.3,ce(T,.85),P.giwa);for(let B of[-1,1])_.box(B*(A+.1),k+b+.32,0,.3,.42,.34,ce(T,.7),0,{rz:B*-.35})},m=(_,w,R,k,b,T,S,A,C=6)=>{let F=[[w-b/2,R],[w+b/2,R]];for(let D=0;D<=C;D++){let B=D/C*Math.PI;F.push([w+Math.cos(B)*b/2,R+T-b/2+Math.sin(B)*b/2])}for(let D=1;D<F.length-1;D++)_.tri([...F[0],k],[...F[D],k],[...F[D+1],k],S,A)};g(d("depot"),(_,w)=>{_.ground(0,1.2),_.box(0,1,0,5.2*2,2,3.2*2,"#a5583f",P.brick),_.gy=null,_.box(0,3.1,0,5.2*2,2.2,3.2*2,"#efe6d2",P.plaster),_.box(0,2.02,0,5.2*2+.1,.14,3.2*2+.1,"#d8cfbd",P.concrete),_.box(0,4.35,0,5.2*2+.3,.34,3.2*2+.3,"#cdc3ae",P.concrete),_.box(0,4.56,0,5.2*2-.3,.1,3.2*2-.3,"#8e9490",P.concrete),r(_,0,3.55,3.2+.13,4.6,1.15,o.shop(0)),_.box(0,3.55,3.2+.05,4.8,1.32,.13,"#8f3222",P.paint),_.a=.9,_.quad([-1,0,3.2+.03],[1,0,3.2+.03],[1,2.3,3.2+.03],[-1,2.3,3.2+.03],"#3f5a63",P.glass),_.a=.5;for(let b of[-1,0,1])_.box(b,1.15,3.2+.06,.09,2.3,.1,"#33594a",P.paint);_.box(0,2.34,3.2+.06,2.1,.1,.1,"#33594a",P.paint),w.tube([-.12,.9,3.2+.16],[-.12,1.4,3.2+.16],.02,5,"#d8d3c4",P.metal),w.tube([.12,.9,3.2+.16],[.12,1.4,3.2+.16],.02,5,"#d8d3c4",P.metal),_.quad([-1.7,2.62,3.2+.05],[-1.7,2.32,3.2+1.1],[1.7,2.32,3.2+1.1],[1.7,2.62,3.2+.05],"#b8402c",P.paint),_.quad([1.7,2.32,3.2+1.1],[-1.7,2.32,3.2+1.1],[-1.7,2.6,3.2+.05],[1.7,2.6,3.2+.05],"#6d2a1d",P.paint);for(let b of[-3.3,3.3])h(_,w,f,b,1.75,3.2,1.9,1.2,{fc:"#33594a",bars:0});for(let b of[1,3]){let T=d("depot").yaw+b*Math.PI/2,S=d("depot");_.at(S.x,S.y,S.z,T),w.at(S.x,S.y,S.z,T),h(_,w,f,-.9,1.75,5.2,1.3,1.1,{fc:"#33594a"}),h(_,w,f,1.2,1.75,5.2,1.3,1.1,{fc:"#33594a"})}{let b=d("depot");_.at(b.x,b.y,b.z,b.yaw),w.at(b.x,b.y,b.z,b.yaw)}_.box(2,.1,3.2+.55,.62,.2,.5,"#5a5650",P.concrete),_.box(2,.72,3.2+.55,.52,1.05,.42,"#c8321f",P.paint),_.lathe(1.74,1.24,3.2+.55,[[0,0],[.21,0],[.21,.52],[0,.52]],12,"#c8321f",P.paint,{ax:"x"}),_.box(2,1.08,3.2+.77,.34,.05,.03,"#2c1410"),_.box(2,.8,3.2+.77,.3,.2,.02,"#f0e6cf",P.paint);for(let b=0;b<4;b++)_.box(-3.3,.46,3.2+.45+b*.13,1.7,.04,.1,"#8a6442",P.wood);for(let b of[-4,-2.6])_.box(b,.22,3.2+.64,.08,.44,.46,"#4b5558",P.metal);c(w,f,3.4,0,3.2+.4,1.4),c(w,f,4.2,0,3.2+.4,1.2),c(w,f,-4.8,0,3.2+.4,1.3),_.lathe(-3.2,4.6,-1.4,[[.95,0],[1,.1],[1,1.3],[.8,1.5],[0,1.6]],14,"#4d7ea3",P.paint),_.tube([4.4,4.5,2.6],[4.4,9.4,2.6],.05,6,"#d5d8d6",P.metal),_.quad([4.44,8.2,2.6],[6,8.2,2.6],[6,9.2,2.6],[4.44,9.2,2.6],"#f4efe2",P.cloth),_.quad([6,8.2,2.59],[4.44,8.2,2.59],[4.44,9.2,2.59],[6,9.2,2.59],"#f4efe2",P.cloth),w.box(5.2,8.7,2.6,.5,.5,.03,"#c8321f",P.paint,{rz:.78})});{let _=d("depot",1);g(_,w=>{x(w,"bus",0,0,0,Math.PI/2)}),g({x:u.depot.x+7.2,y:0,z:u.depot.z+5.6},(w,R)=>{w.tube([0,0,0],[0,2.5,0],.045,6,"#4f7f74",P.paint),w.lathe(0,2.75,-.03,[[0,0],[.34,0],[.34,.06],[0,.06]],18,"#e8c13c",P.paint,{ax:"z"}),w.box(0,2.18,.02,.7,.3,.04,"#28527f",P.paint)})}s.get("cart")&&g({x:u.depot.x+7.5,y:0,z:u.depot.z-8.6,yaw:2.2},_=>x(_,"cart",0,0,0)),g(d("well"),(_,w)=>{_.ground(0,.5),_.lathe(0,0,0,[[1.08,0],[1.02,.85],[1.05,.95],[.78,.97],[.76,.3],[0,.3]],18,"#a89f92",P.stone),_.gy=null,_.lathe(0,.32,0,[[.75,0],[0,.01]],16,"#1d3b42",P.glass);for(let R of[-1,1])_.box(R*.95,1.5,0,.14,1.9,.14,"#6b4a32",P.wood);_.tube([-1.1,2,0],[1.1,2,0],.07,7,"#7a573b",P.wood),w.tube([.1,2,.06],[.1,1.25,.06],.015,4,"#d9c79a"),_.lathe(.1,.98,.06,[[.13,0],[.18,.28],[.15,.28],[0,.06]],9,"#8a6442",P.wood),p(_,1.7,1.25,2.4,.7,"#5d6468",.16),_.box(2.2,.16,.9,1.4,.34,1,"#958d81",P.stone),_.box(-2.3,.42,-1.2,1.7,.1,.5,"#8a6442",P.wood);for(let R of[-3,-1.6])_.box(R,.2,-1.2,.12,.4,.4,"#7b7468",P.stone);w.lathe(2.1,.33,.9,[[.2,0],[.3,.22],[.26,.22],[0,.04]],10,"#c23c5a",P.paint),l(w,-2.6,0,2.2,1),l(w,-3.3,0,2,.8)});{let _={...d("church"),z:u.church.z,x:u.church.x};g(_,(w,R)=>{let A="#f3ecdf",C="#a8452f";w.ground(0,1),w.box(0,4.2/2,(-8.8+2.8)/2,3.9*2,4.2,2.8- -8.8,A,P.plaster),w.gy=null,w.box(0,.3,(-8.8+2.8)/2,3.9*2+.2,.6,2.8- -8.8+.2,"#a29a8d",P.stone);for(let B of[1,-1]){let J=[B*4.45,3.75,3.1999999999999997],ft=[B*4.45,4.2-.45,-8.8-.4],ct=[0,4.2+3.1,-8.8-.4],mt=[0,4.2+3.1,2.8+.4];B>0?(w.quad(J,ft,ct,mt,C,P.slate),w.quad(ft,J,[mt[0],mt[1]-.14,mt[2]],[ct[0],ct[1]-.14,ct[2]],"#6d4c3a",P.wood)):(w.quad(ft,J,mt,ct,C,P.slate),w.quad(J,ft,[ct[0],ct[1]-.14,ct[2]],[mt[0],mt[1]-.14,mt[2]],"#6d4c3a",P.wood))}w.tri([-3.9,4.2,2.8],[3.9,4.2,2.8],[0,4.2+3,2.8],A,P.plaster),w.tri([3.9,4.2,-8.8],[-3.9,4.2,-8.8],[0,4.2+3,-8.8],A,P.plaster),w.box(0,4.2+3.14,(-8.8+2.8)/2,.3,.16,2.8- -8.8+.9,ce(C,.8),P.paint);for(let B of[1,-1])for(let O=0;O<4;O++){let J=.7999999999999998-O*2.6;w.at(_.x,_.y,_.z,B*Math.PI/2),w.a=.8,m(w,-B*J,1.2,3.9+.03,1.06,2.3,["#8a3f4e","#3e6d8e","#a98232","#47795e"][O],P.glass),w.a=.5;for(let ft of[-.28,.28])w.box(-B*J+ft,2.2,3.9+.05,.05,2,.05,"#e8dfce");w.box(-B*J,2.1,3.9+.05,1.06,.05,.05,"#e8dfce"),w.box(-B*J,1.12,3.9+.08,1.3,.12,.2,"#cfc6b4",P.concrete)}w.at(_.x,_.y,_.z,0),w.box(0,4,4,3.3,8,2.9,A,P.plaster),w.box(0,5.4,4,3.5,.16,3.1,"#d9cfbc",P.concrete),w.box(0,8.05,4,3.6,.2,3.2,"#d9cfbc",P.concrete);for(let B of[-1.4,1.4])for(let O of[2.8,5.2])w.box(B,9.1,O,.36,2,.36,A,P.plaster);w.box(0,10.15,4,3.5,.22,3.1,"#d9cfbc",P.concrete,{bot:1});let F=[0,14.4,4],D=[[-1.95,10.2,5.7],[1.95,10.2,5.7],[1.95,10.2,2.3],[-1.95,10.2,2.3]];for(let B=0;B<4;B++)w.tri(D[B],D[(B+1)%4],F,C,P.slate);w.box(0,15.1,4,.12,1.7,.12,"#f4efe2",P.paint),w.box(0,15.35,4,.9,.12,.12,"#f4efe2",P.paint),w.lathe(0,8.5,4,[[.62,0],[.56,.12],[.44,.5],[.36,.86],[0,1]],14,"#a98a45",P.metal),w.tube([-1.4,9.6,4],[1.4,9.6,4],.06,6,"#5b4634",P.wood),m(w,0,.3,5.48,1.7,2.8,"#6b4630",P.wood),w.box(0,1.6,5.5,.05,2.6,.04,"#3a2417"),w.a=.8,m(w,0,6,5.48,.9,1.4,"#a98232",P.glass),w.a=.5;for(let B=0;B<3;B++)w.box(0,.08+(2-B)*.1,5.9+B*.35,2.6+B*.2,.17+(2-B)*.2,.36,"#b8b0a2",P.concrete);for(let B of[-1,1]){for(let O=0;O<6;O++){let J=B*(2.2+O*.92);w.box(J,.5,9.4,.09,1,.05,"#f2ecdf",P.paint),w.box(J+B*.3,.5,9.4,.09,1,.05,"#f2ecdf",P.paint),w.box(J+B*.6,.5,9.4,.09,1,.05,"#f2ecdf",P.paint)}w.box(B*4.7,.7,9.4,5.6,.07,.05,"#f2ecdf",P.paint),w.box(B*4.7,.3,9.4,5.6,.07,.05,"#f2ecdf",P.paint),c(R,f,B*2.2,0,6.2,1.4)}w.box(6.2,.45,4,1.6,.08,.5,"#8a6442",P.wood);for(let B of[5.6,6.8])w.box(B,.22,4,.1,.44,.42,"#7b7468",P.stone)})}g(d("temple"),(_,w)=>{_.ground(0,.8),_.box(0,1/2-.2,0,12.8,1+.4,9.2,"#a9a194",P.stone,{tl:P.concrete,top:"#b9b1a2"}),_.gy=null;for(let S=0;S<4;S++)_.box(0,1-.15-S*.25,4.75+S*.34,3.2,.3,.36,"#bdb5a6",P.concrete);_.box(0,1+1.5,-.3,5.2*2-.4,3,3.5*2-1,"#d9c79a",P.plaster);let T=5;for(let S=0;S<=T;S++)for(let A of[1,-1]){let C=-5.2+10.4*S/T;_.lathe(C,1,A*3.5,[[.3,0],[.3,.14],[.2,.2],[.19,3]],9,"#8f3527",P.paint),_.box(C,1+3.05,A*3.5,.62,.22,.5,"#3f7a63",P.paint),_.box(C,1+3.25,A*(3.5+.1),.9,.16,.9,"#c9803a",P.paint,{bot:1})}for(let S of[-5.2,5.2])for(let A of[-1.2,1.2])_.lathe(S,1,A,[[.2,0],[.19,3]],8,"#8f3527",P.paint);for(let S of[1,-1])_.box(0,1+2.86,S*3.5,5.2*2+.4,.26,.24,"#3a7d72",P.paint,{bot:1}),_.box(0,1+3.44,S*3.5,5.2*2+.8,.2,.3,"#a8432f",P.paint,{bot:1});for(let S of[1,-1])_.box(S*5.2,1+2.86,0,.24,.26,3.5*2,"#3a7d72",P.paint);for(let S=0;S<T;S++){let A=-5.2+10.4*(S+.5)/T,C=3.5-.78;_.a=.85,_.quad([A-.85,1+.35,C],[A+.85,1+.35,C],[A+.85,1+2.6,C],[A-.85,1+2.6,C],"#e8d3a0",P.glass),_.a=.5;for(let F=-3;F<=3;F++)w.box(A+F*.26,1+1.45,C+.03,.035,2.25,.04,"#3f7a63",P.paint);for(let F=0;F<5;F++)w.box(A,1+.5+F*.5,C+.03,1.7,.035,.04,"#3f7a63",P.paint);_.box(A,1+.2,C+.04,1.9,.3,.1,"#8f3527",P.paint)}_.box(0,4,3.5+.2,2,.62,.1,"#1c2a3a",P.paint,{rx:.2}),w.box(0,4,3.5+.27,1.5,.3,.03,"#e0bd52",P.paint,{rx:.2}),p(_,7.4,5.5,1+3.5,2.7,"#5a6266",1)}),g(d("temple",1),_=>{_.ground(0,.5),_.box(0,.25,0,3.6,.5,3.6,"#a9a194",P.stone),_.gy=null;for(let w of[-1.4,1.4])for(let R of[-1.4,1.4])_.lathe(w,.5,R,[[.17,0],[.15,2.4]],8,"#8f3527",P.paint);for(let w of[1,-1])_.box(0,2.8,w*1.4,3.3,.24,.2,"#3a7d72",P.paint,{bot:1}),_.box(w*1.4,2.8,0,.2,.24,3.3,"#3a7d72",P.paint,{bot:1});p(_,2.7,2.6,2.95,1.7,"#5a6266",.5,.2),_.lathe(0,1,0,[[.66,0],[.68,.1],[.62,.5],[.5,1.15],[.3,1.42],[0,1.5]],16,"#5f7a62",P.metal),_.tube([-1.5,1.35,1.1],[.3,1.35,.75],.11,7,"#8a6442",P.wood)}),g(d("temple",2),_=>{_.ground(0,.4),_.box(0,.2,0,1.8,.4,1.8,"#aaa294",P.stone),_.gy=null;let w=.4;for(let R=0;R<4;R++){let k=1.15-R*.2;_.box(0,w+.32,0,k*.72,.64,k*.72,"#b7afa1",P.concrete),_.box(0,w+.7,0,k*1.3,.13,k*1.3,"#a39b8d",P.concrete,{bot:1}),_.box(0,w+.81,0,k,.1,k,"#aba395",P.concrete),w+=.86}_.lathe(0,w,0,[[.14,0],[.2,.1],[.07,.2],[.13,.32],[0,.62]],8,"#a39b8d",P.stone)});{let _=u.temple,w=[[_.x+.2,_.y+4.4,_.z+1.8],[_.x+11.6,_.y+4.6,_.z-2.4]],R=[[_.x-5.5,_.y+4.2,_.z+6.5],[_.x+10.4,_.y+4.6,_.z+6.2]],k=n(_.x,_.z),b=["#e2574a","#f0b93c","#5fae7f","#ea8fa8","#5b93c9","#f0e8d8"];for(let T of[w[1],R[1],R[0]]){let S=e(T[0],T[2]);S.at(0,0,0),S.tube([T[0],_.y-.5,T[2]],[T[0],T[1]+.1,T[2]],.06,6,"#6b4a32",P.wood)}k.at(0,0,0);for(let[T,S]of[w,R,[w[0],R[1]]]){a(T,S,.35);for(let A=1;A<9;A++){let C=A/9,F=T[1]+(S[1]-T[1])*C-.35*4*C*(1-C);e(_.x,_.z).at(0,0,0).lathe(T[0]+(S[0]-T[0])*C,F-.42,T[2]+(S[2]-T[2])*C,[[.06,0],[.19,.1],[.21,.2],[.17,.32],[.06,.4]],8,b[A%6],P.lamp)}}}g(d("lookout"),(_,w)=>{_.box(0,.3,0,4.7,.16,4.7,"#8d6846",P.wood,{bot:1});for(let R of[-2.1,0,2.1])for(let k of[-2.1,2.1])R===0&&k>0||_.lathe(R,-.3,k,[[.2,0],[.2,.4],[.13,.44],[.12,3.2]],8,"#7c4a34",P.wood);for(let R of[1,-1])_.box(R*2.1,.95,0,.1,.1,4.2,"#8f3527",P.paint),_.box(R*2.1,.62,0,.06,.06,4.2,"#8f3527",P.paint);_.box(0,.95,-2.1,4.2,.1,.1,"#8f3527",P.paint),_.box(0,.7,-1.7,3.8,.08,.5,"#9a7450",P.wood,{bot:1}),_.box(0,2.86,2.1,4.4,.2,.18,"#3a7d72",P.paint,{bot:1}),_.box(0,2.86,-2.1,4.4,.2,.18,"#3a7d72",P.paint,{bot:1});for(let R of[1,-1])_.box(R*2.1,2.86,0,.18,.2,4.4,"#3a7d72",P.paint,{bot:1});p(_,3.5,3.5,2.95,1.8,"#57605f",.55,.12),_.lathe(0,4.8,0,[[.2,0],[.26,.15],[.1,.3],[.16,.45],[0,.8]],9,"#8b8f86",P.stone)}),g({x:u.lookout.x+3.6,y:u.lookout.y,z:u.lookout.z+5.6,yaw:.1},(_,w)=>{_.lathe(-1.6,0,0,[[.24,0],[.09,.1],[.08,1.15]],9,"#4d5f63",P.paint),_.lathe(-1.6,1.3,-.36,[[.1,0],[.1,.3],[.13,.34],[.15,.78],[0,.78]],11,"#33708a",P.paint,{ax:"z"});for(let R=0;R<8;R++)_.box(-3+R*.9,.55,1.1,.08,1.1,.08,"#d9d4c5",P.paint);for(let R of[.6,1.08])_.box(.15,R,1.1,6.5,.07,.07,"#d9d4c5",P.paint);_.box(1.4,.46,-.1,1.8,.07,.48,"#c25a39",P.wood),_.box(1.4,.8,-.36,1.8,.36,.06,"#c25a39",P.wood);for(let R of[.7,2.1])_.box(R,.22,-.1,.08,.44,.42,"#4d5558",P.metal)}),g(d("shrine"),(_,w)=>{_.ground(0,.8),_.box(0,.15,.3,5.2,.5,4.2,"#a59b8b",P.stone),_.box(0,1.45,0,4.6,2.4,3.2,"#e6d3ae",P.plaster),_.gy=null;for(let R of[-2.3,-.75,.75,2.3])_.box(R,1.5,1.62,.15,2.4,.15,"#6b4a32",P.wood);_.box(0,2.5,1.62,4.8,.16,.15,"#6b4a32",P.wood),_.a=.8;for(let R of[-1.5,0,1.5]){_.quad([R-.62,.55,1.63],[R+.62,.55,1.63],[R+.62,2.35,1.63],[R-.62,2.35,1.63],"#e2cf9f",P.glass);for(let k=-2;k<=2;k++)w.box(R+k*.25,1.45,1.65,.03,1.8,.03,"#6b4a32",P.wood)}_.a=.5;for(let R of[-1.5,1.5])_.lathe(R,1.95,1.95,[[.05,0],[.17,.08],[.17,.36],[.05,.44]],8,"#d8432f",P.lamp);p(_,3.3,2.7,2.72,1.5,"#4f565a",.35),l(w,2.9,0,1.4,1),l(w,3.4,0,.8,.8)}),g(d("shrine",2),_=>{_.tube([0,-.2,0],[.3,7.6,0],.06,6,"#a9a35a",P.wood,.03);for(let[w,R]of[[5.9,"#d8412f"],[4.9,"#f3eee0"]]){let k=.3*w/7.6;_.quad([k,w,0],[k+1.5,w,.1],[k+1.5,w+.85,.1],[k,w+.85,0],R,P.cloth),_.quad([k+1.5,w,.09],[k,w,-.01],[k,w+.85,-.01],[k+1.5,w+.85,.09],R,P.cloth)}i(u.shrine.x,u.shrine.z).at(d("shrine",2).x,u.shrine.y,d("shrine",2).z).blob(.3,7.4,0,.5,.8,.5,6,"#8f8f8f",P.leaf,{r:f})}),g(d("shrine",1),_=>{_.lathe(0,-.4,0,[[.95,0],[.6,.8],[.48,2.4],[.36,5]],9,"#8a7a67",P.wood),_.tube([0,3,0],[1.6,5.4,.5],.2,6,"#8a7a67",P.wood,.08),_.tube([0,3.4,0],[-1.5,5.8,-.5],.2,6,"#8a7a67",P.wood,.08),_.lathe(0,1,0,[[.62,0],[.62,.1]],9,"#e8dcb8",P.cloth);let w=i(u.shrine.x,u.shrine.z);w.at(d("shrine",1).x,u.shrine.y,d("shrine",1).z),w.a=.3;for(let[R,k,b,T]of[[0,8.6,0,1.9],[1.7,6.6,.6,1.8],[-1.6,6.9,-.5,1.8],[.3,6.3,1.6,1.6],[.2,6.6,-1.6,1.6],[0,10.4,0,1.2]])w.blob(R,k,b,T,T*.85,T,9,"#b8b8b8",P.leaf,{r:f})});{let _=Te,w=e(_.x,_.z),R=n(_.x,_.z),k=t.ground;w.at(_.x+4,_.y,_.z-11.4),R.at(_.x+4,_.y,_.z-11.4);for(let T=0;T<24;T++)w.box(0,.42,T*.32-1.2,1.9,.09,.28,T%3?"#8d6f50":"#7d6247",P.wood,{bot:1});for(let T of[-.85,.85])for(let S of[.5,3.2,6])w.lathe(T,-1.8,S,[[.1,0],[.1,2.9]],7,"#5f4934",P.wood);w.box(-.85,.95,3.2,.07,.07,5.6,"#8d6f50",P.wood),w.at(_.x+7.4,_.y+.02,_.z-5.4,.7);let b=(T,S)=>{let A=.62*Math.sqrt(Math.max(0,1-(T*1.02)**4));return[[S*A,.42+.22*T*T,T*1.9],[S*A*.6,-.05,T*1.6]]};for(let T of[1,-1])for(let S=0;S<6;S++){let A=b(S/3-1,T),C=b((S+1)/3-1,T),F=T>0?[C[1],A[1],A[0],C[0]]:[A[1],C[1],C[0],A[0]];w.quad(...F,"#4f7f8a",P.wood),w.quad(F[1],F[0],F[3],F[2],"#9b7a55",P.wood)}for(let T of[-.7,.5])w.box(0,.3,T,1.1,.06,.3,"#a9845b",P.wood,{bot:1});w.box(0,.04,0,.8,.05,2.8,"#7c603f",P.wood),w.tube([-.8,.5,.8],[1.3,.3,-.9],.03,5,"#c5a67c",P.wood),w.at(0,0,0);for(let T=0;T<64;T++){let S=f()*6.28,A=.5+f()*.42,C=_.x+Math.cos(S)*_.rx*A*(f()<.5?.95:1)-1,F=_.z+Math.sin(S)*_.rz*A;if(Math.abs(C-_.x-4)<1.6&&F<_.z-3||c_(C-_.x-7.4,F-_.z+5.4)<2.4)continue;let D=.3+f()*.4,B=f()*6,O=null;for(let J=0;J<=7;J++){let ft=B+J/7*5.7,ct=[C+Math.cos(ft)*D,_.y+.05,F+Math.sin(ft)*D];O&&w.tri([C,_.y+.035,F],ct,O,T%4?"#5d8f4c":"#76a552",P.plain),O=ct}T%6===0&&w.blob(C,_.y+.16,F,.12,.16,.12,5,"#ec9ab4",P.plain,{r:f,j:0,sh:.85})}for(let T=0;T<150;T++){let S=f()*6.28,A=.97+f()*.1,C=_.x+Math.cos(S)*_.rx*A,F=_.z+Math.sin(S)*_.rz*A;if(Math.abs(C-_.x-4)<1.7&&F<_.z)continue;let D=Math.max(_.y-.4,k(C,F)-.1),B=1+f()*.9,O=(f()-.5)*.5,J=(f()-.5)*.5,ft=.035,ct=Ze("#8a9a55","#b59d5c",f());R.at(0,0,0),R.quad([C-ft,D,F],[C+ft,D,F],[C+O+.01,D+B,F+J],[C+O-.01,D+B,F+J],ct),R.quad([C+ft,D,F],[C-ft,D,F],[C+O-.01,D+B,F+J],[C+O+.01,D+B,F+J],ct),T%3===0&&R.tube([C+O,D+B-.08,F+J],[C+O*1.1,D+B+.16,F+J*1.1],.035,5,"#6b4630")}}let y=(_,w,R)=>t.pathDist(_,w)>R&&!t.cell(_,w).some(k=>Math.hypot(k.x-_,k.z-w)<Math.hypot(k.hw,k.hd)+.5)&&!t.trees.some(k=>Math.hypot(k.x-_,k.z-w)<1.8);for(let[_,w,R]of[[u.field1,12,.25],[u.field2,8,-.2]]){let k=Math.cos(R),b=Math.sin(R);for(let T=-w;T<=w;T+=1.5)for(let S=-w;S<=w;S+=.95){let A=_.x+S*k+T*b,C=_.z-S*b+T*k;if(S*S+T*T>w*w||!y(A,C,1.4))continue;let F=t.ground(A,C),D=n(A,C);D.at(0,0,0),D.box(A,F-.02,C,1,.2,.7,"#8a6a4b",P.dirt,{ry:R,nl:1,nr:1}),f()<.9&&D.blob(A,F+.2,C,.24+f()*.08,.2,.24+f()*.08,5,["#8fb558","#9fbd63","#7aa552"][f()*3|0],P.plain,{r:f,j:.35,sh:.7})}}{let _=ba.find(b=>b[0]==="field1"),w=u.field1.x+_[1],R=u.field1.z+_[2],k=t.ground(w,R);g({x:w,y:k,z:R,yaw:_[5]},b=>{for(let A=0;A<7;A++)for(let C=0;C<5;C++){let F=(D,B)=>{let O=B/7*Math.PI;return[-5+D*2,Math.sin(O)*1.95-.3,Math.cos(O)*1.7]};b.quad(F(C,A),F(C+1,A),F(C+1,A+1),F(C,A+1),A%2?"#e4eae6":"#d5dedb",P.paint)}for(let A of[-1,1])for(let C=0;C<7;C++){let F=C/7*Math.PI,D=(C+1)/7*Math.PI,B=[A*5,Math.sin(F)*1.95-.3,Math.cos(F)*1.7],O=[A*5,Math.sin(D)*1.95-.3,Math.cos(D)*1.7];A>0?b.tri([5,-.3,0],O,B,"#c3cfcb",P.paint):b.tri([-5,-.3,0],B,O,"#c3cfcb",P.paint)}for(let A=0;A<=5;A++)for(let C=0;C<7;C++){let F=C/7*Math.PI,D=(C+1)/7*Math.PI;b.tube([-5+A*2,Math.sin(F)*1.98-.3,Math.cos(F)*1.73],[-5+A*2,Math.sin(D)*1.98-.3,Math.cos(D)*1.73],.03,4,"#8f9b9a",P.metal)}b.box(5.02,.55,0,.04,1.6,.8,"#8a6442",P.wood)})}for(let[_,w,R,k]of[[u.field2,2.4,1,"#b8452f"],[u.field1,-7,3,"#38618a"]]){let b=_.x+w,T=_.z+R,S=t.ground(b,T);g({x:b,y:S,z:T,yaw:.5},(A,C)=>{A.box(0,.9,0,.08,2.1,.08,"#7a573b",P.wood),A.box(0,1.35,0,1.6,.07,.07,"#7a573b",P.wood),A.lathe(0,.75,0,[[.36,0],[.24,.7],[.1,.78]],9,k,P.cloth);for(let F of[-1,1])A.tube([F*.15,1.36,0],[F*.72,1.33,0],.11,6,k,P.cloth,.13);A.blob(0,1.78,0,.19,.22,.19,8,"#e3cfa2",P.cloth,{r:f,j:0,sh:.8}),A.lathe(0,1.88,0,[[.46,0],[.2,.1],[.13,.32],[0,.34]],11,"#c99b51",P.wood)})}let v=[_=>[230*_[0]/200,160*_[1]/190,90*_[2]/170],_=>[_[0]*.62,_[1]*.64,_[2]*.68],_=>[_[0]*.3,_[1]*.29,_[2]*.32],null],M=[],L=(_,w,R,k,b)=>{let T=n(_,R);T.at(_,w,R,k),x(T,"cbody",0,0,0,0,1,v[b%4]),x(T,"chead",0,0,0,0,1,v[b%4]),M.push([_,w,R])};for(let _ of t.humps){let w=(A,C,F)=>{let[D,B]=t.toWorld(_,A,C);return[D,F,B]},R=_.hw,k=_.hd,b=(A,C)=>t.ground(...t.toWorld(_,A,C)),T=_.y1+_.rise,S=e(_.x,_.z);S.at(0,0,0,0),S.gy=null;for(let A of[1,-1]){for(let F=0;F<4;F++){let D=-R+F*R/2+.015,B=D+R/2-.03,O=w(D,A*k,b(D,A*k)+.03),J=w(B,A*k,b(B,A*k)+.03),ft=w(B,0,T),ct=w(D,0,T),mt=["#c79a62","#b98a54","#d0a66e","#bf9159"][(F+(A>0?1:0))%4];A>0?S.quad(O,J,ft,ct,mt,P.wood):S.quad(J,O,ct,ft,mt,P.wood)}let C=(F,D,B)=>w(F,A*k*D,_.y1+_.rise*(1-D)+.02+B);for(let[F,D]of[[.06,.16],[.84,.94]]){let B=C(-R,D,.012),O=C(R,D,.012),J=C(R,F,.012),ft=C(-R,F,.012);A>0?S.quad(B,O,J,ft,"#e2b43a",P.paint):S.quad(O,B,ft,J,"#e2b43a",P.paint)}for(let F of[1,-1]){let D=w(F*R,A*k,b(F*R,A*k)),B=w(F*R,0,b(F*R,0)-.1),O=w(F*R,0,T-.01);F*A>0?S.tri(D,B,O,"#6e5238",P.wood):S.tri(B,D,O,"#6e5238",P.wood)}}for(let A of[1,-1]){let[C,F]=t.toWorld(_,A*(R+.1),0);S.at(C,_.y1,F,_.yaw),S.box(0,.35,0,.22,.8,.4,"#a9553c",P.plain)}}L(u.depot.x-3.4,.5,u.depot.z+3.3,1.4,0),t.walls.forEach((_,w)=>{w%23===7&&_.y1-_.y0<4&&M.length<12&&L(_.x,_.y1+(t.houses[_.h]?.roof==="giwa"?.19:.06),_.z,_.yaw+(w%2?0:Math.PI),w)}),t.cats=M},c_=Math.hypot;function mh(s,t){if(t===jf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===Or||t===ya){let e=s.getIndex();if(e===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=e.count-2,i=[];if(t===Or)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}var Sa=class extends ai{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new bh(e)}),this.register(function(e){return new wh(e)}),this.register(function(e){return new Lh(e)}),this.register(function(e){return new Nh(e)}),this.register(function(e){return new Uh(e)}),this.register(function(e){return new Th(e)}),this.register(function(e){return new Ah(e)}),this.register(function(e){return new Eh(e)}),this.register(function(e){return new Rh(e)}),this.register(function(e){return new Mh(e)}),this.register(function(e){return new Ch(e)}),this.register(function(e){return new Sh(e)}),this.register(function(e){return new Ih(e)}),this.register(function(e){return new Ph(e)}),this.register(function(e){return new _h(e)}),this.register(function(e){return new Dh(e)}),this.register(function(e){return new zh(e)})}load(t,e,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ei.extractUrlBase(t);o=Ei.resolveURL(l,this.path)}else o=Ei.extractUrlBase(t);this.manager.itemStart(t);let a=function(l){i?i(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new Ur(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r,o={},a={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Cd){try{o[ne.KHR_BINARY_GLTF]=new kh(t)}catch(f){i&&i(f);return}r=JSON.parse(o[ne.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Wh(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case ne.KHR_MATERIALS_UNLIT:o[f]=new vh;break;case ne.KHR_DRACO_MESH_COMPRESSION:o[f]=new Oh(r,this.dracoLoader);break;case ne.KHR_TEXTURE_TRANSFORM:o[f]=new Fh;break;case ne.KHR_MESH_QUANTIZATION:o[f]=new Bh;break;default:u.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}};function l_(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}var ne={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},_h=class{constructor(t){this.parser=t,this.name=ne.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,h=new Ft(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],ze);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ys(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ma(h),l.distance=f;break;case"spot":l=new qs(h),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,ci(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}},vh=class{constructor(){this.name=ne.KHR_MATERIALS_UNLIT}getMaterialType(){return on}extendParams(t,e,n){let i=[];t.color=new Ft(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],ze),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,Ve))}return Promise.all(i)}},Mh=class{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},bh=class{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Nt(a,a)}return Promise.all(r)}},wh=class{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Sh=class{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Th=class{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new Ft(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],ze)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Ve)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Ah=class{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Eh=class{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Ft().setRGB(a[0],a[1],a[2],ze),Promise.all(r)}},Rh=class{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ch=class{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new Ft().setRGB(a[0],a[1],a[2],ze),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Ve)),Promise.all(r)}},Ph=class{constructor(t){this.parser=t,this.name=ne.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ih=class{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Lh=class{constructor(t){this.parser=t,this.name=ne.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},Nh=class{constructor(t){this.parser=t,this.name=ne.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Uh=class{constructor(t){this.parser=t,this.name=ne.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Dh=class{constructor(t){this.name=ne.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,f=i.byteStride,u=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,u,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(d),h,f,u,i.mode,i.filter),d})})}else return null}},zh=class{constructor(t){this.name=ne.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==An.TRIANGLES&&l.mode!==An.TRIANGLE_STRIP&&l.mode!==An.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{let h=l.pop(),f=h.isGroup?h.children:[h],u=l[0].count,d=[];for(let g of f){let x=new qt,p=new G,m=new Ke,y=new G(1,1,1),v=new wi(g.geometry,g.material,u);for(let M=0;M<u;M++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,M),c.SCALE&&y.fromBufferAttribute(c.SCALE,M),v.setMatrixAt(M,x.compose(p,m,y));for(let M in c)if(M==="_COLOR_0"){let L=c[M];v.instanceColor=new qi(L.array,L.itemSize,L.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,c[M]);we.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Cd="glTF",Vr=12,Td={JSON:1313821514,BIN:5130562},kh=class{constructor(t){this.name=ne.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Vr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Cd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Vr,r=new DataView(t,Vr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Td.JSON){let l=new Uint8Array(t,Vr+o,a);this.content=n.decode(l)}else if(c===Td.BIN){let l=Vr+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Oh=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ne.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let f=Vh[h]||h.toLowerCase();a[f]=o[h]}for(let h in t.attributes){let f=Vh[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[t.attributes[h]],d=js[u.componentType];l[f]=d.name,c[f]=u.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],p=c[g];p!==void 0&&(x.normalized=p)}f(d)},a,l,ze,u)})})}},Fh=class{constructor(){this.name=ne.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Bh=class{constructor(){this.name=ne.KHR_MESH_QUANTIZATION}},Ta=class extends Si{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-e,f=(n-e)/h,u=f*f,d=u*f,g=t*l,x=g-l,p=-2*d+3*u,m=d-u,y=1-p,v=m-u+f;for(let M=0;M!==a;M++){let L=o[x+M+a],_=o[x+M+c]*h,w=o[g+M+a],R=o[g+M]*h;r[M]=y*L+v*_+p*w+m*R}return r}},h_=new Ke,Hh=class extends Ta{interpolate_(t,e,n,i){let r=super.interpolate_(t,e,n,i);return h_.fromArray(r).normalize().toArray(r),r}},An={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},js={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ad={9728:Xe,9729:We,9984:Kl,9985:dr,9986:_s,9987:nn},Ed={33071:Qn,33648:vr,10497:ei},gh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ci={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},u_={CUBICSPLINE:void 0,LINEAR:Ns,STEP:Ls},xh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function f_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new wn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:vn})),s.DefaultMaterial}function ji(s,t,e){for(let n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function ci(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function d_(s,t,e){let n=!1,i=!1,r=!1;for(let l=0,h=t.length;l<h;l++){let f=t[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){let f=t[l];if(n){let u=f.POSITION!==void 0?e.getDependency("accessor",f.POSITION):s.attributes.position;o.push(u)}if(i){let u=f.NORMAL!==void 0?e.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(u)}if(r){let u=f.COLOR_0!==void 0?e.getDependency("accessor",f.COLOR_0):s.attributes.color;c.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],f=l[1],u=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function p_(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function m_(s){let t,e=s.extensions&&s.extensions[ne.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+yh(e.attributes):t=s.indices+":"+yh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+yh(s.targets[n]);return t}function yh(s){let t="",e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function Gh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function g_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var x_=new qt,Wh=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new l_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new da(this.options.manager):this.textureLoader=new ga(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ur(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ji(r,a,i),ci(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let o=e[i].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ne.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ei.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=gh[i.type],a=js[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Qt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=gh[i.type],l=js[i.componentType],h=l.BYTES_PER_ELEMENT,f=h*c,u=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,p;if(d&&d!==f){let m=Math.floor(u/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,v=e.cache.get(y);v||(x=new l(a,m*d,i.count*d/h),v=new Ar(x,d/h),e.cache.add(y,v)),p=new Er(v,c,u%d/h,g)}else a===null?x=new l(i.count*c):x=new l(a,u,i.count*c),p=new Qt(x,c,g);if(i.sparse!==void 0){let m=gh.SCALAR,y=js[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,L=new y(o[1],v,i.sparse.count*m),_=new l(o[2],M,i.sparse.count*c);a!==null&&(p=new Qt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let w=0,R=L.length;w<R;w++){let k=L[w];if(p.setX(k,_[w*c]),c>=2&&p.setY(k,_[w*c+1]),c>=3&&p.setZ(k,_[w*c+2]),c>=4&&p.setW(k,_[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let i=this,r=this.json,o=r.textures[t],a=r.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=Ad[u.magFilter]||We,h.minFilter=Ad[u.minFilter]||nn,h.wrapS=Ed[u.wrapS]||ei,h.wrapT=Ed[u.wrapT]||ei,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(f=>f.clone());let o=i.images[t],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;let u=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(u),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(f){return new Promise(function(u,d){let g=u;e.isImageBitmapLoader===!0&&(g=function(x){let p=new De(x);p.needsUpdate=!0,u(p)}),e.load(Ei.resolveURL(f,r.path),g,void 0,d)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),ci(f,o),f.userData.mimeType=o.mimeType||g_(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ne.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ne.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[ne.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Yi,pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Rr,pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return wn}loadMaterial(t){let e=this,n=this.json,i=this.extensions,r=n.materials[t],o,a={},c=r.extensions||{},l=[];if(c[ne.KHR_MATERIALS_UNLIT]){let f=i[ne.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,e))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new Ft(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],ze),a.opacity=u[3]}f.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",f.baseColorTexture,Ve)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Ge);let h=r.alphaMode||xh.OPAQUE;if(h===xh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===xh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==on&&(l.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Nt(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==on&&(l.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==on){let f=r.emissiveFactor;a.emissive=new Ft().setRGB(f[0],f[1],f[2],ze)}return r.emissiveTexture!==void 0&&o!==on&&l.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Ve)),Promise.all(l).then(function(){let f=new o(a);return r.name&&(f.name=r.name),ci(f,r),e.associations.set(f,{materials:t}),r.extensions&&ji(i,f,r),f})}createUniqueName(t){let e=ye.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ne.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return Rd(c,a,e)})}let o=[];for(let a=0,c=t.length;a<c;a++){let l=t[a],h=m_(l),f=i[h];if(f)o.push(f.promise);else{let u;l.extensions&&l.extensions[ne.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=Rd(new ae,l,e),i[h]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?f_(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],f=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],p=o[d],m,y=l[d];if(p.mode===An.TRIANGLES||p.mode===An.TRIANGLE_STRIP||p.mode===An.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Hs(x,y):new oe(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===An.TRIANGLE_STRIP?m.geometry=mh(m.geometry,ya):p.mode===An.TRIANGLE_FAN&&(m.geometry=mh(m.geometry,Or));else if(p.mode===An.LINES)m=new Ws(x,y);else if(p.mode===An.LINE_STRIP)m=new Gs(x,y);else if(p.mode===An.LINE_LOOP)m=new Qo(x,y);else if(p.mode===An.POINTS)m=new On(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&p_(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),ci(m,r),p.extensions&&ji(i,m,p),e.assignFinalMaterial(m),f.push(m)}for(let d=0,g=f.length;d<g;d++)e.associations.set(f[d],{meshes:t,primitives:d});if(f.length===1)return r.extensions&&ji(i,f[0],r),f[0];let u=new qe;r.extensions&&ji(i,u,r),e.associations.set(u,{meshes:t});for(let d=0,g=f.length;d<g;d++)u.add(f[d]);return u})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Pe(nd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Fs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),ci(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let f=o[l];if(f){a.push(f);let u=new qt;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Vs(a,c)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let f=0,u=i.channels.length;f<u;f++){let d=i.channels[f],g=i.samplers[d.sampler],x=d.target,p=x.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],g=f[2],x=f[3],p=f[4],m=[];for(let y=0,v=u.length;y<v;y++){let M=u[y],L=d[y],_=g[y],w=x[y],R=p[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let k=n._createAnimationTracks(M,L,_,w,R);if(k)for(let b=0;b<k.length;b++)m.push(k[b])}return new fa(r,void 0,m)})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],f=l[1],u=l[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,x_)});for(let d=0,g=f.length;d<g;d++)h.add(f[d]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Xi:l.length>1?h=new qe:l.length===1?h=l[0]:h=new we,h!==l[0])for(let f=0,u=l.length;f<u;f++)h.add(l[f]);if(r.name&&(h.userData.name=r.name,h.name=o),ci(h,r),r.extensions&&ji(n,h,r),r.matrix!==void 0){let f=new qt;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,r=new qe;n.name&&(r.name=i.createUniqueName(n.name)),ci(r,n),n.extensions&&ji(e,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,f=c.length;h<f;h++)r.add(c[h]);let l=h=>{let f=new Map;for(let[u,d]of i.associations)(u instanceof pn||u instanceof De)&&f.set(u,d);return h.traverse(u=>{let d=i.associations.get(u);d!=null&&f.set(u,d)}),f};return i.associations=l(r),r})}_createAnimationTracks(t,e,n,i,r){let o=[],a=t.name?t.name:t.uuid,c=[];Ci[r.path]===Ci.weights?t.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(a);let l;switch(Ci[r.path]){case Ci.weights:l=si;break;case Ci.rotation:l=ri;break;case Ci.position:case Ci.scale:l=oi;break;default:switch(n.itemSize){case 1:l=si;break;case 2:case 3:default:l=oi;break}break}let h=i.interpolation!==void 0?u_[i.interpolation]:Ns,f=this._getArrayFromAccessor(n);for(let u=0,d=c.length;u<d;u++){let g=new l(c[u]+"."+Ci[r.path],e.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Gh(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof ri?Hh:Ta;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function y_(s,t,e){let n=t.attributes,i=new rn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new G(c[0],c[1],c[2]),new G(l[0],l[1],l[2])),a.normalized){let h=Gh(js[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new G,c=new G;for(let l=0,h=r.length;l<h;l++){let f=r[l];if(f.POSITION!==void 0){let u=e.json.accessors[f.POSITION],d=u.min,g=u.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),u.normalized){let x=Gh(js[u.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new tn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Rd(s,t,e){let n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Vh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){let o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return se.workingColorSpace!==ze&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${se.workingColorSpace}" not supported.`),ci(s,t),y_(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?d_(s,t.targets,e):s})}var $e=(s=0,t=0,e=0)=>new G(s,t,e),Gr=()=>new qt,__=s=>{let t=parseInt(s.slice(1),16);return[t>>16,t>>8&255,t&255]},v_={100:"pt","010":"p2",101:"skin","001":"top","011":"pant",110:"hair","1h0":"shoe"},Xh=s=>s<.07?"0":s>.93?"1":s>.4&&s<.6?"h":"x";async function Ud(s=e=>`assets/${e}.glb`,t=["bike0","bike1","bike2","gear","people","animals","bus"]){let e=new Sa,n=new Map;return await Promise.all(t.map(async i=>{let r=await e.loadAsync(s(i));r.scene.updateMatrixWorld(!0),r.scene.traverse(o=>{if(o.isMesh){let a=o.name||o.parent.name;n.set(i.startsWith("bike")?i+a:a,{geo:o.geometry,m:o.matrixWorld.clone()})}})})),n}var Wr=s=>{let t=new Map,e={};for(let n in s)e[n]=__(s[n]);return n=>{let i=Math.max(n[0],n[1],n[2]);if(i<30)return n;let r=v_[Xh(n[0]/i)+Xh(n[1]/i)+Xh(n[2]/i)],o=e[r];if(!o)return n;let a=i/255;return[o[0]*a,o[1]*a,o[2]*a]}},M_=null,b_=()=>M_??(M_=Ji({key:"sk"})),Xr=class{constructor(t){this.b={},this.idx={},this.list=[],this.root=new qe;for(let[e,n,i,r,o]of t){let a=new Xi;a.position.set(i,r,o),(n?this.b[n]:this.root).add(a),this.idx[e]=this.list.length,this.list.push(a),this.b[e]=a}this.root.updateMatrixWorld(!0),this.d={p:[],n:[],c:[],t:[],s:[],i:[]}}add(t,e,n,i){let{geo:r,m:o}=t,a=Gr().copy(this.b[e].matrixWorld);i&&a.multiply(i),a.multiply(o);let c=this.d,l=r.attributes.position,h=r.attributes.normal,f=r.attributes.color,u=new $t().getNormalMatrix(a),d=$e(),g=c.p.length/3,x=this.idx[e],p=a.determinant()<0,m=i?Gr().multiplyMatrices(i,o):o,y=$e();for(let M=0;M<l.count;M++){d.fromBufferAttribute(l,M),y.copy(d).applyMatrix4(m),d.applyMatrix4(a),c.p.push(d.x,d.y,d.z),d.fromBufferAttribute(h,M).applyMatrix3(u).normalize(),c.n.push(d.x*127,d.y*127,d.z*127,0);let L=[f.getX(M),f.getY(M),f.getZ(M)].map(S=>Math.pow(S,1/2.2)*255);n&&(L=n(L));let _=f.itemSize>3?f.getW(M):1,w=hh(_),R=Math.abs(d.x),k=Math.abs(d.y),b=Math.abs(d.z),T=k>R&&k>b?[y.x,y.z]:R>b?[y.z,y.y]:[y.x,y.y];c.c.push(yt(L[0],0,255),yt(L[1],0,255),yt(L[2],0,255),90),c.t.push(T[0]/Br[w],T[1]/Br[w],w),c.s.push(x,0,0,0)}let v=r.index;for(let M=0;M<v.count;M+=3){let L=g+v.getX(M),_=g+v.getX(M+1),w=g+v.getX(M+2);p?c.i.push(L,w,_):c.i.push(L,_,w)}return this}build(t=!0){let e=this.d,n=new ae,i=e.p.length/3,r=new Uint8Array(i*4);for(let a=0;a<i;a++)r[a*4]=255;n.setAttribute("position",new ee(e.p,3)),n.setAttribute("normal",new Qt(new Int8Array(e.n),4,!0)),n.setAttribute("acol",new Qt(new Uint8Array(e.c),4,!0)),n.setAttribute("tuv",new ee(e.t,3)),n.setAttribute("skinIndex",new Qt(new Uint8Array(e.s),4)),n.setAttribute("skinWeight",new Qt(r,4,!0)),n.setIndex(new Qt(new(i>65535?Uint32Array:Uint16Array)(e.i),1));let o=new Hs(n,b_());return this.root.updateMatrixWorld(!0),o.bind(new Vs(this.list),Gr()),o.castShadow=t,o.receiveShadow=!0,n.computeBoundingSphere(),n.boundingSphere.radius*=1.7,o.boundingSphere=n.boundingSphere.clone(),this.mesh=o,this.tris=e.i.length/3,this.root.add(o),this.d=null,this}dispose(){this.root.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.skeleton.dispose()}},Pi=Gr().makeScale(-1,1,1),ts=$e(),qh=$e(),Pd=$e(),Id=Gr();function Ld(s,t,e,n){ts.subVectors(t,e).normalize(),qh.copy(n).addScaledVector(ts,-n.dot(ts)).normalize(),Pd.crossVectors(ts,qh),Id.makeBasis(Pd,ts,qh),s.quaternion.setFromRotationMatrix(Id),s.position.copy(t)}var Qi=$e(),Aa=$e(),Yh=$e();function Nd(s,t,e,n,i,r,o,a){Qi.subVectors(n,e);let c=Qi.length();Qi.divideScalar(c||1);let l=(i+r)*.998;c>l&&(c=l);let h=yt((i*i+c*c-r*r)/(2*i*c),-1,1),f=Math.sqrt(1-h*h);Aa.copy(o).addScaledVector(Qi,-o.dot(Qi)).normalize(),Yh.copy(e).addScaledVector(Qi,h*i).addScaledVector(Aa,f*i),Ld(s,e,Yh,a),ts.copy(e).addScaledVector(Qi,c),Aa.copy(ts),Ld(t,Yh,Aa,a)}var Kh=[["#c8352b","#f3ead4"],["#2c6f9e","#f1ead8"],["#e0a02c","#f7f0dd"],["#3c7a55","#eee6cf"],["#e9dfc8","#c8453a"],["#31363c","#e8b23c"],["#d98d96","#f7efe2"]],Ea=$e(0,.93,.385),w_=$e(0,.62,-.195).normalize();function Dd(s,t){let e="bike"+t.bike,[n,i]=Kh[t.color||0],r=Wr({pt:n,p2:i}),o=Wr({pt:"#c8352b",p2:"#e9d9b0",skin:"#e8b08c",pant:"#2c3c56",shoe:"#33302e",top:"#2f4f7c",hair:"#2a2320"}),a=new Xr([["base",null,0,0,0],["frame","base",0,0,0],["fork","frame",Ea.x,Ea.y,Ea.z],["wf","fork",0,-.62,.195],["wr","base",0,.31,-.58],["bag","frame",0,.785,-.68],["torso","frame",0,.9,-.22],["head","torso",0,.5,-.01],["ul","frame",0,0,0],["fl","frame",0,0,0],["ur","frame",0,0,0],["fr","frame",0,0,0],["tl","frame",0,0,0],["sl","frame",0,0,0],["tr","frame",0,0,0],["sr","frame",0,0,0],["letter","frame",0,0,0]]),c=k=>s.get(k);a.add(c(e+"frame"),"frame",r).add(c(e+"susp"+(t.susp?1:0)),"frame",r).add(c(e+"fork"),"fork",r),t.lamp&&a.add(c(e+"lamp1"),"fork",r),t.screen&&a.add(c(e+"screen"),"fork",r),t.disc&&a.add(c(e+"disc"),"fork",r);let l=(t.knob?"k":"w")+(t.bike===2?1:0);a.add(c(l),"wf").add(c(l),"wr").add(c("bag"+(t.bag||0)),"bag"),a.add(c("torso0"),"torso",o).add(c("head0"),"head",o).add(c("uarmV"),"ul",o).add(c("farmV"),"fl",o).add(c("uarmV"),"ur",o,Pi).add(c("farmV"),"fr",o,Pi).add(c("thigh"),"tl",o).add(c("shin"),"sl",o).add(c("thigh"),"tr",o,Pi).add(c("shin"),"sr",o,Pi).add(c("letter"),"letter"),a.build();let h=a.b,f=$e(),u=$e(),d=$e(),g=$e(),x=$e(0,0,1),p=new Ke,m=new Ke,y=$e(),v=0,M=0,L=0,_=0,w=0,R=0;return a.pose=(k,b,T={})=>{T.k??(T.k=0);let S=O=>Math.min(1,b*O),A=a.root;A.position.set(k.x,k.y,k.z),A.rotation.set(-k.pitch,k.yaw,k.lean+k.down*1.25*(k.lean>=0?1:-1),"YXZ"),k.down>.01&&(A.position.y+=k.down*.12),h.frame.position.y=k.susp,h.frame.rotation.x=yt(-k.suspV*.012,-.05,.05),p.setFromAxisAngle(w_,-k.steer*(.5-Math.min(.36,Math.abs(k.v)*.035))+k.drift*k.driftDir*.42),h.fork.quaternion.copy(p),h.fork.position.y=Ea.y-k.susp*.55,h.wf.rotation.x=k.wheel,h.wr.rotation.x=k.wheel*1,h.wf.position.y=-.62-k.susp*.45;let C=T.side||1,F=T.arm?1:0,D=.1+Math.min(.16,Math.abs(k.v)*.013)+k.susp*-.8+(k.air>0?.1:0)+k.duck*.75-(T.arm===2?.05:0);L+=(D-L)*S(10),_+=(F*C*(T.arm===2?Dt(-.5,.55,T.k):-.38*T.k)-_)*S(T.arm===2?26:10),w+=(k.duck-w)*S(12);let B=.9-k.susp*.35+(k.air>0?.05:0)+(T.stand||0)*.1;h.torso.position.set(-k.lean*.1,B,-.24+L*.12),h.torso.rotation.set(L,_,-k.lean*.28,"YXZ"),y.set(0,0,0),T.look&&(u.set(T.look[0],T.look[1],T.look[2]),A.updateWorldMatrix(!0,!1),A.worldToLocal(u),y.set(yt(Math.atan2(u.x,u.z),-1.25,1.25),yt(Math.atan2(u.y-1.5,Math.hypot(u.x,u.z)),-.5,.5),0),u.z<-1&&(y.x*=.4)),v+=((T.look?y.x:-k.steer*.5)-_*.7-v)*S(9),M+=(y.y-M)*S(9),h.head.rotation.set(-L*.85-M+w*.2,v,-k.lean*.35,"YXZ"),m.copy(h.torso.quaternion);for(let O of[1,-1]){let J=O>0?h.ul:h.ur,ft=O>0?h.fl:h.fr;if(f.set(O*.18,.405,-.01).applyQuaternion(m).add(h.torso.position),u.set(O*.315,.118,-.115).applyQuaternion(h.fork.quaternion).add(h.fork.position),F&&O===C)if(d.set(O*.34,1.42,-.42),T.arm===2){g.set(T.tx,T.ty,T.tz),A.worldToLocal(g),g.sub(f).normalize().multiplyScalar(.52).add(f);let vt=yt(T.k*2.2,0,1);T.k<.45?(d.lerp(g,vt),d.y+=Math.sin(vt*3.14)*.16):d.lerpVectors(g,u,(T.k-.45)/.55),u.copy(d)}else u.lerp(d,yt(T.k*1.25,0,1));T.wave&&O>0&&u.set(.42+Math.sin(T.wave*9)*.1,1.72,.02),g.set(O*.8,-.75,-.25),Nd(J,ft,f,u,.27,.275,g,x),O===C&&(h.letter.position.copy(u),h.letter.quaternion.copy(ft.quaternion),h.letter.position.y+=.05);let ct=O>0?h.tl:h.tr,mt=O>0?h.sl:h.sr;f.set(O*.088+h.torso.position.x,B-.035,-.2);let Tt=O>0&&Math.abs(k.v)<.7&&!k.down&&!(k.air>0)?1:0;O>0&&(R+=(Tt-R)*S(8));let nt=O>0?R:0,pt=k.drift*(k.driftDir===-O?1:0);u.set(O*Dt(.2,.34,Math.max(nt,pt)),Dt(.41,.125-k.susp,Math.max(nt,pt*.75)),Dt(.05,nt>pt?.02:.34,Math.max(nt,pt))),g.set(O*.34,.7,1),Nd(ct,mt,f,u,.42,.41,g,x),mt.rotateX(-.35*(1-nt))}h.letter.scale.setScalar(T.arm===1||T.arm===2&&T.k<.22||T.hold?1:.001)},a}function zd(s,t){let e=Wr({skin:t.skin||"#e8b08c",hair:t.hair||"#2a2320",top:t.top||"#6a8a9a",pant:t.pant||"#4a4f58",shoe:t.shoe||"#4a3a30",p2:t.apron||"#c8453a",pt:"#c8352b"}),n=new Xr([["hips",null,0,.91,0],["torso","hips",0,0,0],["head","torso",0,.5,-.01],["ul","torso",.178,.405,-.01],["fl","ul",0,-.27,0],["ur","torso",-.178,.405,-.01],["fr","ur",0,-.27,0],["tl","hips",.088,0,0],["sl","tl",0,-.42,0],["tr","hips",-.088,0,0],["sr","tr",0,-.42,0]]),i=h=>s.get(h);n.add(i("torso1"),"torso",e).add(i("head"+(t.head||4)),"head",e).add(i("uarm"),"ul",e).add(i("farm"),"fl",e).add(i("uarm"),"ur",e,Pi).add(i("farm"),"fr",e,Pi).add(i("thigh"),"tl",e).add(i("shin"),"sl",e).add(i("thigh"),"tr",e,Pi).add(i("shin"),"sr",e,Pi),t.apron&&n.add(i("apron"),"torso",e),t.skirt&&n.add(i("skirt"),"hips",Wr({pant:t.skirt})),t.robe&&n.add(i("robe"),"torso",Wr({top:t.top,p2:t.robe})),n.build(),n.root.scale.setScalar(t.s||1);let r=n.b,o=Math.random()*9,a=0,c=0,l=0;return n.pose=(h,f={})=>{o+=h;let u=Math.min(1,h*7),d=t.old?.16:0;a+=((f.wave?1:0)-a)*u,c+=((f.give?1:0)-c)*u,l+=((f.nod?1:0)-l)*u;let g=Math.sin(o*1.4),x=f.walk?Math.sin(o*7)*.5:0;r.hips.position.y=.91-Math.abs(x)*.03,r.torso.rotation.set(d+g*.012+l*.16,x*.1,0),r.head.rotation.set(-d*.8+l*(.2+Math.sin(o*6)*.12),Math.sin(o*.5)*.12*(1-c),0),r.ul.rotation.set(-.12-a*.2-c*1.05-x*.6-d,0,.12+a*2.55),r.fl.rotation.set(-.2-c*.5,0,a*(.45+Math.sin(o*9)*.42)),r.ur.rotation.set(-.12-c*1.05+x*.6-d,0,-.12),r.fr.rotation.set(-.2-c*.5,0,0),r.tl.rotation.x=x,r.tr.rotation.x=-x,r.sl.rotation.x=Math.max(0,-x)*1.1,r.sr.rotation.x=Math.max(0,x)*1.1},n.pose(.016),n}function kd(s){let t=new Xr([["body",null,0,.4,0],["dhead","body",0,.13,.33],["fl","body",.06,-.08,.19],["fr","body",-.06,-.08,.19],["bl","body",.065,-.07,-.2],["br","body",-.065,-.07,-.2],["tail","body",0,.07,-.27]]),e=o=>s.get(o);t.add(e("body"),"body").add(e("dhead"),"dhead").add(e("legF"),"fl").add(e("legF"),"fr").add(e("legB"),"bl").add(e("legB"),"br").add(e("tail"),"tail").build();let n=t.b,i=0,r=0;return t.root.scale.setScalar(1.12),t.pose=(o,a,c,l)=>{r+=o*yt(4+a*2.4,4,26),i+=o;let h=yt(a/3,0,1),f=yt(a/7,0,1),u=Math.sin(r),d=Math.cos(r);n.body.position.y=.4+h*Math.abs(d)*.07*(1+f)-(l?.1:0),n.body.rotation.x=h*u*.13*(1+f)-(l?.5:0);let g=.35+f*.6;f>.4?(n.fl.rotation.x=u*g,n.fr.rotation.x=Math.sin(r+.5)*g,n.bl.rotation.x=-Math.sin(r+.3)*g,n.br.rotation.x=-Math.sin(r+.8)*g):(n.fl.rotation.x=n.br.rotation.x=u*g*h,n.fr.rotation.x=n.bl.rotation.x=-u*g*h),l&&(n.fl.rotation.x=n.fr.rotation.x=.5,n.bl.rotation.x=n.br.rotation.x=-.75),n.dhead.rotation.set((l?.4:0)-h*u*.1+(c?Math.sin(i*13)*.05:0),l?Math.sin(i*.9)*.3:0,0),n.tail.rotation.set(-.3*h,Math.sin(i*(c?17:6))*(c?.7:.25),0)},t.pose(.016,0),t}var Od=[{id:"old",vm:11.2,pw:7.2,turn:1,grip:1},{id:"cub",vm:13.2,pw:9.2,turn:1.06,grip:1.05},{id:"volt",vm:15.2,pw:13,turn:1.12,grip:1.12}],Ra=17,li=.58,Ca=s=>Math.atan2(Math.sin(s),Math.cos(s));function Fd(s){let t={x:0,y:0,z:0,yaw:0,vx:0,vz:0,vy:0,v:0,slip:0,air:0,hop:0,lean:0,pitch:0,susp:0,suspV:0,steer:0,down:0,downT:0,wheel:0,gy:0,slope:0,kind:4,drift:0,driftDir:0,duck:0,rate:0,shock:0,bang:0,scrape:0,landed:0,hopped:0,respawned:0,fell:0,boost:0,stuck:0,sx:0,sz:0,dist:0,safe:[0,0,0],roof:0,splash:0,st:{vm:11.2,pw:7.2,turn:1,grip:1,susp:0,brake:0,tire:0,hop:0},wx:{wet:0,snow:0}},e=s.solids;t.put=(r,o,a)=>{t.x=r,t.z=o,t.yaw=a,t.y=t.gy=s.floor(r,o,s.ground(r,o)+.3),t.vx=t.vz=t.vy=t.v=t.slip=t.air=t.lean=t.pitch=t.rate=t.steer=t.susp=t.suspV=t.down=t.downT=t.stuck=t.drift=t.boost=0,t.safe[0]=r,t.safe[1]=o,t.safe[2]=a},t.putOn=(r,o,a=1)=>{let c=s.paths[r];t.put(c.x[o],c.z[o],Math.atan2(c.tx[o]*a,c.tz[o]*a))},t.recover=()=>{let r=s.nearest(t.x,t.z),o=r.P,a=yt(r.i,2,o.n-3),c=Math.sin(t.yaw)*o.tx[a]+Math.cos(t.yaw)*o.tz[a]>=0?1:-1;t.put(o.x[a],o.z[a],Math.atan2(o.tx[a]*c,o.tz[a]*c)),t.respawned=1};let n=()=>{t.downT>0||(t.downT=1,t.fell=1,t.drift=0,t.vx*=.25,t.vz*=.25)};function i(r){let o=Math.sin(t.yaw),a=Math.cos(t.yaw),c=.34,l=t.x+o*r,h=t.z+a*r,f=0;for(let u of s.cell(l,h)){let d=l-u.x,g=h-u.z,x=d*u.c-g*u.s,p=d*u.s+g*u.c,m=yt(x,-u.hw,u.hw),y=yt(p,-u.hd,u.hd),v=x-m,M=p-y,L=v*v+M*M;if(L>c*c||t.y>lh(u,m,y)-.5||t.y+1.5<u.y0)continue;let _,w,R;if(L>1e-8){let S=Math.sqrt(L);_=v/S,w=M/S,R=c-S}else{let S=u.hw-Math.abs(x),A=u.hd-Math.abs(p);S<A?(_=Math.sign(x)||1,w=0,R=S+c):(_=0,w=Math.sign(p)||1,R=A+c)}let k=_*u.c+w*u.s,b=-_*u.s+w*u.c;t.x+=k*R,t.z+=b*R,l+=k*R,h+=b*R;let T=t.vx*k+t.vz*b;if(T<0){if(f=Math.max(f,-T),t.vx-=k*T*1.12,t.vz-=b*T*1.12,Math.hypot(t.vx,t.vz)>.5){let A=o*b-a*k,C=yt(-T*.07,.012,.11);t.yaw+=(r>0?1:-.3)*Math.sign(A||1)*-C}t.nx=k,t.nz=b}}return f}return t.step=(r,o)=>{t.shock=t.bang=t.landed=t.jumped=t.hopped=t.respawned=t.fell=t.splash=0;let a=t.st;if(t.downT>0){if(t.downT-=r,t.down+=(1-t.down)*Math.min(1,r*12),t.vx*=Math.exp(-5*r),t.vz*=Math.exp(-5*r),t.x+=t.vx*r,t.z+=t.vz*r,i(li),i(-li),t.y=t.gy=s.floor(t.x,t.z,t.y+.2),t.v=t.slip=0,t.downT<=0){t.downT=0;let lt=t.safe;t.put(lt[0],lt[1],lt[2]),t.respawned=2}return}t.down+=(0-t.down)*Math.min(1,r*9);let c=t.roof?3:s.kindAt(t.x,t.z);t.kind=c;let l=c===0&&!t.roof,h=c===1||l,f=yt(t.wx.snow*.62+t.wx.wet*.3+(h?.3:0)-a.tire*.13,0,.7),u=Math.sin(t.yaw),d=Math.cos(t.yaw),g=t.vx*u+t.vz*d,x=t.vx*d-t.vz*u,p=t.lock?0:o.gas,m=t.lock?1:o.brake,y=t.lock?0:yt(o.steer,-1,1),v=t.air<=0;t.steer+=(y-t.steer)*Math.min(1,r*(Math.abs(y)>Math.abs(t.steer)?9:13)),o.slide&&!t.held&&v&&g>2.5&&(t.vy=4.1+a.hop*.55,t.air=.001,t.y+=.02,t.hopped=1,t.driftDir=Math.abs(y)>.25?Math.sign(y):0),t.held=!!o.slide,o.slide&&v&&g>5&&!t.driftDir&&Math.abs(y)>.3&&(t.driftDir=Math.sign(y));let M=o.slide&&t.driftDir&&v&&g>4?1:0;!o.slide||g<3?(t.drift>.55&&t.driftT>.5&&t.driftDir&&(t.boost=Math.min(1,t.driftT*.7)),t.driftDir=0,t.driftT=0):M&&(t.driftT=(t.driftT||0)+r),t.drift+=(M-t.drift)*Math.min(1,r*8),t.boost=Math.max(0,t.boost-r*.9);let L=a.vm*(l?.62:c===1?.84:c===2?.8:1)*(1-t.wx.snow*.12)*(1+t.boost*.2),_=t.slope;if(v){let lt=p*a.pw*(1-.4*f)*Math.max(0,1-Math.pow(Math.max(0,g)/L,2.2))+t.boost*5;lt-=Ra*.3*_*yt(1.15-a.pw*.02,.6,1),g>L&&(lt-=(g-L)*2.2),m>0?lt+=g>.3?-(11+a.brake*3.2)*(1-f*.55)*m:-3.4*m*yt(1+g/2.6,0,1):p<.05&&(lt-=yt(g*3,-1,1)*(2.3+Math.abs(_)*Ra*.32)),lt-=g*.06,g+=lt*r,p<.05&&m<.05&&Math.abs(g)<.16&&(g=0),t.lock&&Math.abs(g)<.4&&(g=0);let bt=Dt(11*a.grip,3.4,f)*(1-t.drift*.72);x*=Math.exp(-bt*r)}let w=Math.abs(g),R=1.3+w*w*.036/a.turn,k=w<.2?0:Math.min(2.5,w/R),b=-t.steer*k*Math.sign(g||1)*(v?1:.45)*(1+t.drift*.42)-t.drift*t.driftDir*.5*(v?1:0);if(t.rate+=(b-t.rate)*Math.min(1,r*14),t.yaw+=t.rate*r,v&&w>3&&Math.abs(y)<.35&&!t.roof&&o.assist!==0){t.nt-- >0||(t.nr=s.nearest(t.x,t.z),t.nt=5);let lt=t.nr;if(lt.d<lt.P.hw+.6){let bt=lt.P,wt=lt.i,Ct=u*bt.tx[wt]+d*bt.tz[wt]>=0?1:-1,Xt=yt(wt+Ct*Math.round(3+w*.42),0,bt.n-1),Vt=bt.x[Xt]-t.x,V=bt.z[Xt]-t.z,jt=Ca(Math.atan2(bt.tx[Xt]*Ct,bt.tz[Xt]*Ct)-t.yaw),U=Math.hypot(Vt,V)>1.5?Ca(Math.atan2(Vt,V)-t.yaw):0;Math.abs(jt)<.75&&(t.yaw+=yt(jt*.5+U*.5,-.5,.5)*(1-Math.abs(y)/.35)*r*2.6*(o.assist??1))}}let T=Math.sin(t.yaw),S=Math.cos(t.yaw);if(v){let lt=Math.exp(-Dt(16,3,Math.max(t.drift,f*.8))*r),bt=u*g+d*x,wt=d*g-u*x,Ct=T*g+S*x,Xt=S*g-T*x;t.vx=Dt(Ct,bt,lt),t.vz=Dt(Xt,wt,lt);let Vt=Math.hypot(t.vx,t.vz),V=Math.hypot(g,x);if(Vt>.01){let jt=Dt(1,V/Vt,.9);t.vx*=jt,t.vz*=jt}}u=T,d=S;let A=Math.max(1,Math.ceil(Math.hypot(t.vx,t.vz)*r/.16)),C=0,F=t.x,D=t.z;for(let lt=0;lt<A;lt++)t.x+=t.vx*r/A,t.z+=t.vz*r/A,C=Math.max(C,i(li),i(-li));if(t.scrape=C>.3?Math.min(1,t.scrape+r*8):Math.max(0,t.scrape-r*6),C>1.2&&(t.bang=C,t.shock+=C*.32,t.suspV-=C*.25,C>7.6+a.susp*.3))return n();t.dist+=Math.hypot(t.x-F,t.z-D);let B=Bt-5;(Math.abs(t.x)>B||Math.abs(t.z)>B)&&(t.x=yt(t.x,-B,B),t.z=yt(t.z,-B,B),t.vx*=.9,t.vz*=.9);let O=s.floor(t.x+u*li,t.z+d*li,t.y+.06+Math.max(0,t.pitch)*.5),J=s.on,ft=s.floor(t.x-u*li,t.z-d*li,t.y+.06+Math.max(0,-t.pitch)*.5),ct=(O+ft)/2;t.roof=J&&(J.k==="house"||J.deck)?1:0,t.gy=ct;let mt=0;t.vf=t.vx*u+t.vz*d;let Tt=yt((O-ft)/(li*2),-1.1,1.1);if(t.air>0){if(t.vy-=Ra*r,t.y+=t.vy*r,t.air+=r,t.pitch+=(yt(t.vy*.035,-.35,.3)-t.pitch)*Math.min(1,r*4),t.y<=ct&&t.vy<3){let lt=yt(Tt*t.vf-t.vy,0,16);if(t.landed=lt,t.airT=t.air,t.air=0,t.y=ct,t.suspV-=lt*.5,t.shock+=Math.max(0,lt-3-a.susp*1.1)*.5,t.vy=0,lt>14.5+a.susp)return n()}}else{if(s.humps&&t.vf>4)for(let lt of s.humps){let bt=t.x-lt.x,wt=t.z-lt.z;if(bt*bt+wt*wt>4)continue;let Ct=bt*lt.s+wt*lt.c,Xt=Ct-(t.vx*lt.s+t.vz*lt.c)*r;if(Math.abs(bt*lt.c-wt*lt.s)<lt.hw+.15&&Ct*Xt<=0&&t.y>lt.y1+.5){t.y=Math.max(t.y,lt.y1+lt.rise),t.vy=Math.min(5.8,1.9+t.vf*.36),t.air=r,t.jumped=1,t.suspV-=2;break}}if(t.air<=0){let lt=Tt*t.vf*.82;if(ct<t.y-.045-Math.max(0,-t.vy)*r*1.5&&t.y+(t.vy-Ra*r)*r>ct+.035&&t.vf>3.2)t.air=r,t.y+=t.vy*r;else{let bt=ct-t.y;t.y=bt>0?Math.min(ct,t.y+Math.max(bt*.5,9*r)):ct,bt>.1&&(t.suspV-=bt*3,t.shock+=bt*1.4),t.vy+=(lt-t.vy)*Math.min(1,r*14)}}if(t.slope+=(Tt-t.slope)*Math.min(1,r*12),t.pitch+=(Math.atan(Tt)-t.pitch)*Math.min(1,r*16),t.dist2=(t.dist2||0)+w*r,c===2&&w>1){let lt=t.dist2/.8;(lt|0)!==(lt-w*r/.8|0)&&(mt=.5+w*.075,t.stairHit=1)}else h&&w>2&&(mt=Math.abs(Math.sin(t.dist2*2.7)*Math.sin(t.dist2*1.13))>.82?.2*r*60*w*.06:0);mt&&(t.suspV+=mt*(1-a.susp*.16),t.shock+=Math.max(0,mt-.75-a.susp*.1)*(1-a.susp*.2)*.5)}if(((t.x-Te.x)/(Te.rx-.8))**2+((t.z-Te.z)/(Te.rz-.8))**2<1){t.splash=1,t.recover();return}let nt=170,pt=13+a.susp*3;t.suspV+=(-t.susp*nt-t.suspV*pt)*r+(p*.8-m*1.1)*0,t.susp=yt(t.susp+t.suspV*r,-.16,.12),g=t.vx*u+t.vz*d,x=t.vx*d-t.vz*u,t.v=g,t.slip=x,t.wheel+=g*r/.31;let vt=yt(Math.atan(g*-t.rate/9.8)*.92+t.drift*t.driftDir*.16,-.82,.82);t.lean+=(vt-t.lean)*Math.min(1,r*9),t.safeT=(t.safeT||0)+r,v&&t.safeT>.5&&c>0&&!t.roof&&w>1.5&&C===0&&(t.safeT=0,t.safe[0]=t.px2??t.x,t.safe[1]=t.pz2??t.z,t.safe[2]=t.pw2??t.yaw,t.px2=t.x,t.pz2=t.z,t.pw2=t.yaw),(p>.3||m>.3)&&!t.lock?(t.stuck+=r,Math.hypot(t.x-t.sx,t.z-t.sz)>.7&&(t.stuck=0,t.sx=t.x,t.sz=t.z),t.stuck>2.4&&p>.3&&(t.recover(),t.stuck=0)):t.stuck=0},t}function Bd(s){let t={},e=[],n=0;for(let h of s.list){t[h.id]=n;for(let f=0;f<h.n;f++)e.push([h,f]);n+=h.n}let i=Array.from({length:n},()=>[]),r=(h,f,u)=>{i[h].push([f,u]),i[f].push([h,u])};for(let h of s.list)for(let f=1;f<h.n;f++)r(t[h.id]+f,t[h.id]+f-1,(h.s[f]-h.s[f-1])*(h.kind==="stair"?1.35:h.kind==="road"?.9:1.05));for(let h=0;h<s.list.length;h++)for(let f=h+1;f<s.list.length;f++){let u=s.list[h],d=s.list[f];for(let g=0;g<u.n;g++)for(let x=0;x<d.n;x++){let p=Math.hypot(u.x[g]-d.x[x],u.z[g]-d.z[x]);p<1.1&&Math.abs(u.y[g]-d.y[x])<1&&r(t[u.id]+g,t[d.id]+x,p+.6)}}let o=new Float32Array(n),a=new Int32Array(n),c=new Uint8Array(n);return{n,ids:e,base:t,id:(h,f)=>t[h.id??h]+f,route(h,f,u){o.fill(1e9),a.fill(-1),c.fill(0),o[h]=0;let d=[[0,h]];for(;d.length;){let x=0;for(let y=1;y<d.length;y++)d[y][0]<d[x][0]&&(x=y);let[p,m]=d[x];if(d[x]=d[d.length-1],d.pop(),!c[m]){if(c[m]=1,m===f)break;for(let[y,v]of i[m]){let M=p+v*(u&&u(e[y][0])?4:1);M<o[y]&&(o[y]=M,a[y]=m,d.push([M,y]))}}}if(o[f]>1e8)return null;let g=[];for(let x=f;x>=0;x=a[x])g.push(x);return g.reverse(),{len:o[f],pts:g.map(x=>{let[p,m]=e[x];return[p.x[m],p.z[m],p,m]})}},from(h,f){let u=s.nearest(h,f);return t[u.P.id]+u.i}}}function Hd(s,t,e){let n={r:null,k:0,to:-1,inp:{steer:0,gas:0,brake:0,slide:0,assist:0},max:99,go(i,r){return n.to=i,n.r=t.route(t.from(e.x,e.z),i,r),n.k=0,n.r},left(){return n.r?n.r.pts.length-1-n.k:0},step(i=0){let r=n.inp;if(r.steer=r.gas=r.brake=r.slide=0,!n.r)return r;let o=n.r.pts,a=1e9,c=n.k;for(let d=Math.max(0,n.k-4);d<Math.min(o.length,n.k+14);d++){let g=Math.hypot(o[d][0]-e.x,o[d][1]-e.z);g<a&&(a=g,c=d)}if(n.k=c,a>7&&!(n.cool>0))return n.go(n.to),n.cool=90,r;n.cool--;let l=yt(2.2+Math.abs(e.v)*.34,2.2,6.4),h=o[Math.min(o.length-1,c+Math.round(l))],f=Ca(Math.atan2(h[0]-e.x,h[1]-e.z)-e.yaw);r.steer=yt(-f*2.3,-1,1);let u=n.max;for(let d=2;d<22;d+=2){let g=o[Math.min(o.length-1,c+d)],x=o[Math.min(o.length-1,c+d+3)],p=o[Math.min(o.length-1,c+d+6)],m=Math.abs(Ca(Math.atan2(p[0]-x[0],p[1]-x[1])-Math.atan2(x[0]-g[0],x[1]-g[1])));if(p===x||x===g)break;let y=3/Math.max(.09,m)*1.25;u=Math.min(u,Math.sqrt(y*y+9*d))}return i&&(u=Math.min(u,Math.sqrt(8*Math.max(0,o.length-1-c-1))+.2)),Math.abs(f)>.9&&(u=Math.min(u,2.6)),e.v<u?r.gas=Math.min(1,(u-e.v)*.8+.25):r.brake=yt((e.v-u)*.4,0,1),Math.abs(f)>.8&&e.scrape>0&&e.v<1.2&&!(n.back>0)&&(n.back=50),n.back>0&&(n.back--,r.gas=0,r.brake=1,r.steer=-r.steer),r}};return n}var Je=12,Zh={boss:{head:4,top:"#4c5d78",pant:"#3a3f48",hair:"#4a4640"},geumja:{head:1,old:1,hair:"#d8d4cc",top:"#a8587a",skirt:"#5a5570",apron:"#e8d9b0",s:.93},seokju:{head:2,old:1,hair:"#b9b4aa",top:"#e9e6dc",pant:"#4a4438",s:.98},sora:{head:3,top:"#f0ece0",skirt:"#33507c",s:.92},woosik:{head:4,top:"#d08a2c",pant:"#41506a"},jeongsun:{head:5,top:"#c85a48",apron:"#f3ead6",pant:"#5a4a44",s:.96},monk:{head:6,top:"#8e8a84",robe:"#a8623a",pant:"#77736c"},keeper:{head:2,hair:"#8a857c",top:"#3f5a4c",pant:"#4c463e"},dalsu:{head:4,hair:"#5a4636",top:"#6f8fae",pant:"#5a5046"},yeonok:{head:1,old:1,hair:"#efece6",top:"#7f9a86",skirt:"#6a5a50",s:.94},mudang:{head:5,top:"#8f3f58",skirt:"#33424f",s:.97},minho:{head:4,top:"#5f9a70",pant:"#4a5a78",s:.74},teacher:{head:3,hair:"#3a2c24",top:"#b0a078",skirt:"#4f4a44"}},Oe=(...s)=>s.map(t=>({k:"L",b:t})),Fe=(s,...t)=>t.map(e=>({k:"L",b:e,after:s})),qr=[{sky:"morning",season:"spring",at:["M",7],par:70,goal:["combo",5],stops:Oe(129,79,132,83,134,87,136,90,137,94,138,97)},{sky:"day",season:"spring",at:["M",6],par:115,goal:["jump",4],stops:[...Oe(1,14,4,17,8,19,11),...Fe(6,139,100,141,26,39,29),...Fe(12,136,87,133)]},{sky:"day",season:"summer",at:["M",238],par:130,goal:["nofall",0],stops:[...Oe(142,105,107),{k:"R",b:102,who:"dalsu"},{k:"R",b:145,who:"sora"},...Oe(147,149),{k:"R",b:185,who:"geumja"},...Oe(183,187),...Fe(8,21,20,6,17),...Fe(13,26,28,41,43)]},{sky:"rain",season:"summer",o:{wet:1,fall:4,amt:.8},at:["M",236],par:120,goal:["nobite",0],dog:["B1",84],wet:1,stops:[...Oe(26,38,28,39,41,30,43,45,36,48),{k:"P",b:33,who:"jeongsun"},...Fe(8,151,147,107),...Fe(13,23,8,18,3)]},{sky:"gold",season:"summer",at:["M",430],par:145,goal:["frag",70],frag:1,stops:[...Oe(154,155,157,161,110,163,112,165,118,170),...Fe(9,203,200,205),{k:"F",s:"lookout",who:"keeper",after:12},...Fe(14,123,121,172),...Fe(17,176,126,208)]},{sky:"night",season:"autumn",o:{power:0},at:["M",462],par:150,goal:["perfect",6],stops:[...Oe(49,64,51,52,65,54,67,57,70,60,73),...Fe(10,167,115,169,48,37),{k:"S",s:"church",who:"woosik",last:1,after:16}]},{sky:"day",season:"autumn",o:{fall:2,amt:.5},at:["M",382],par:145,goal:["nowrong",0],dog:["M",430],treat:1,stops:[...Oe(149,151,153,48,37,46,35,43,32),{k:"A",s:"shrine",who:"mudang",of:0},{k:"A",s:"well",who:"geumja",of:0},{k:"X",b:191},...Fe(11,102,145,24,11)]},{sky:"gold",season:"autumn",o:{fall:2,amt:.35},at:["M",300],par:185,goal:["ontime",0],stops:[{k:"T",b:155,who:"teacher",lim:60},...Oe(144,147,150,153),{k:"T",b:35,who:"dalsu",lim:60,after:3},...Oe(47,34,32),{k:"T",s:"church",who:"keeper",lim:85,after:6},...Fe(8,52,65,55)]},{sky:"overcast",season:"autumn",at:["M",700],par:140,goal:["dry",45],wet:2,rainAt:60,stops:[...Oe(172,123,211,216,212,217,214,215,218),{k:"P",s:"temple",who:"monk"},...Fe(7,128,181,210,209),...Fe(13,170,115,203,62)]},{sky:"snow",season:"winter",o:{snow:0,fall:0},at:["M",12],par:160,goal:["ontime",0],snow:1,stops:[{k:"D",b:79,who:"seokju",lim:45},...Oe(130,81,133,135,90),{k:"D",b:5,who:"yeonok",lim:100,after:3},...Oe(4,17,7,20),{k:"D",b:99,who:"geumja",lim:95,after:7},...Fe(11,27,40,33,47)]},{sky:"morning",season:"winter",o:{snow:1,fall:3,amt:.2},at:["M",510],par:210,goal:["combo",8],guide:1,wsnow:1,stops:[...Oe(158,109,164,111,113,116),{k:"P",b:168,who:"minho"},...Oe(118,195,193,197),{k:"R",b:190,who:"teacher"},...Fe(9,38,41,31),{k:"T",b:27,who:"jeongsun",lim:75,after:10},...Fe(14,72,62,166,205)]},{sky:"gold",season:"spring",o:{snow:.25,fall:0},at:["M",60],par:190,goal:["perfect",6],tale:1,stops:[...Oe(133,84,136,89,138,97),{k:"A",s:"well",who:"geumja",need:6},{k:"S",b:210,who:"yeonok",need:7},{k:"S",b:156,who:"seokju",need:8},{k:"S",s:"lookout",who:"yeonok",and:"seokju",need:9,last:1}]}];var hi=[["M",118,1.6,1.1],["A1",176,0,1.2],["A1",84,.6,2.3],["S1",30,0,1.4],["A2",60,0,1.3],["B1",4,.5,1.2],["B1",180,0,1.2],["B2",90,0,1.3],["S3",40,0,1.5],["C1",103,.8,2.3],["C1",180,0,1.2],["S5",60,0,1.4],["O",49,.6,1.2],["C2",70,.5,1.3],["R",88,-.8,1.2],["M",846,0,1.2]],Hn={bike:[0,5200,11800],tire:[800,2400],susp:[900,2700],brake:[700,2100],lamp:[900],bag:[1200,3400],screen:[1100]},Vd=(s,t)=>{let e=t[s.bike],n=s.up;return{vm:e.vm+(n.screen?.6:0),pw:e.pw,turn:e.turn,grip:e.grip+n.tire*.06,susp:n.susp,brake:n.brake,tire:n.tire,hop:s.bike}};function Gd(s,t){let e=gn(t*7919+13),n=h=>h[e()*h.length|0],i=n([["morning","spring",{}],["day","summer",{}],["gold","autumn",{fall:2,amt:.4}],["rain","summer",{wet:1,fall:4,amt:.7}],["snow","winter",{snow:1,fall:3,amt:.6}],["night","autumn",{}],["gold","spring",{}],["morning","winter",{snow:.8}]]),r=30+e()*640|0,o=s.boxes.filter(h=>{let f=s.paths.M;return Math.hypot(h.x-f.x[r+60],h.z-f.z[r+60])<66}),a=[];for(let h=0;h<600&&a.length<15;h++){let f=n(o);!a.includes(f)&&a.every(u=>Math.hypot(u.x-f.x,u.z-f.z)>8)&&a.push(f)}let c=Object.keys(Zh).filter(h=>!["boss","monk"].includes(h)),l=a.map((h,f)=>f===3?{k:"P",b:h.id,who:n(c)}:f===6&&!s.houses[h.h].shop?{k:"R",b:h.id,who:n(c)}:f===11?{k:"T",b:h.id,who:n(c),lim:80,after:6}:{k:"L",b:h.id});return{sky:i[0],season:i[1],o:i[2],at:["M",r],par:240,goal:n([["combo",6],["perfect",5],["nofall",0]]),stops:l,daily:1,wsnow:i[1]==="winter"?1:0}}var Na=(s=0,t=0,e=0)=>new G(s,t,e),Yr=1/60,Kr=s=>Math.atan2(Math.sin(s),Math.cos(s)),Me=Math.hypot,S_=s=>an.find(t=>t.id===s),T_=17,Pa=new Set(["R","P","F","T","D","S","A"]),Ia=()=>{let s=new Date;return Math.floor((s.getTime()-s.getTimezoneOffset()*6e4)/864e5)},La=class{constructor({W:t,models:e,camera:n,renderer:i,ui:r,audio:o,store:a,low:c}){Object.assign(this,{W:t,models:e,camera:n,renderer:i,ui:r,audio:o,store:a,low:c,T:t.town}),this.bike=Fd(this.T),this.nav=Bd(this.T),this.pilot=Hd(this.T,this.nav,this.bike),this.state="boot",this.inp={steer:0,gas:0,brake:0,slide:0},this.keys={},this.stick={on:!1,x:0,y:0},this.btn={throw:!1,slide:!1},this.acc=0,this.time=0,this.cam={yaw:0,x:0,y:0,z:0,d:5.5,sh:0,fov:62,lx:0,ly:0,lz:0,roll:0},this.stops=[],this.ts=1,this.eng=-1,this.folk=[],this.doors=[],this.pose={},this.day=null,this.fly=[],this.cheer=[];let l=t.scene;this.props(l),this.rebuild(),this.dogRig=kd(e),l.add(this.dogRig.root),this.dogRig.root.visible=!1}props(t){let e=new Tn;((M,L)=>{e.at(0,0,0),e.box(0,0,0,.5,.34,.05,M,P.plain),e.quad([-.23,.15,.03],[0,-.03,.03],[0,-.03,.03],[.23,.15,.03],L,P.plain);for(let _ of[1,-1])e.tri([-.24*_,.165,.031*_],[0,-.035,.031*_],[.24*_,.165,.031*_],L,P.plain),e.box(0,-.12,.028*_,.3,.02,.004,L,P.plain)})("#fffaf0","#c8352b");let i=e.geo(),r=new on({vertexColors:!1,color:"#fff",fog:!1}),o=i.attributes.acol,a=new Float32Array(o.count*3);for(let M=0;M<o.count;M++){let L=new Ft(o.getX(M),o.getY(M),o.getZ(M)).convertSRGBToLinear();a.set([L.r,L.g,L.b],M*3)}i.setAttribute("color",new Qt(a,3)),r.vertexColors=!0,r.toneMapped=!1,this.icons=new wi(i,r,32),this.icons.frustumCulled=!1,this.icons.count=0,t.add(this.icons),this.icoC=Array.from({length:32},()=>new Ft("#fff"));for(let M=0;M<32;M++)this.icons.setColorAt(M,this.icoC[0]);let c=new aa(.8,1,40).rotateX(-Math.PI/2),l=new on({color:"#ffe08a",transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1});this.ring=new oe(c,l),this.ring.visible=!1,t.add(this.ring);let h=new ae;h.setAttribute("position",new Qt(new Float32Array(18*3),3)),this.arc=new On(h,new Yi({color:"#fff7dc",size:.13,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1})),this.arc.frustumCulled=!1,this.arc.visible=!1,t.add(this.arc);let f=new Pr;f.moveTo(0,.34),f.lineTo(.34,-.06),f.lineTo(.34,-.3),f.lineTo(0,.1),f.lineTo(-.34,-.3),f.lineTo(-.34,-.06),f.closePath();let u=new ca(f).rotateX(Math.PI/2);this.marks=new wi(u,new on({color:"#fff3c4",transparent:!0,opacity:.62,depthWrite:!1,side:Ge,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6}),9),this.marks.frustumCulled=!1,this.marks.count=0,t.add(this.marks);let d=M=>{let L=this.models.get(M),_=new ae;for(let w in L.geo.attributes){let R=L.geo.attributes[w],k=w==="color"?R.itemSize:3,b=new Float32Array(R.count*k);for(let T=0;T<R.count;T++)for(let S=0;S<k;S++)b[T*k+S]=R.getComponent(T,S);_.setAttribute(w,new Qt(b,k))}return _.setIndex(L.geo.index),{geo:L.m?_.applyMatrix4(L.m):_}},g=d("letter"),x=d("parcel"),p=d("medicine"),m=d("stamp"),y=new wn({vertexColors:!0,roughness:.8});this.flyM=[0,1,2].map(()=>{let M=new oe(g.geo,y);return M.scale.setScalar(2.4),M.visible=!1,t.add(M),M}),this.box=new oe(x.geo,y),this.med=new oe(p.geo,y);for(let M of[this.box,this.med])M.visible=!1,t.add(M);this.stampM=new wi(m.geo,y,hi.length),this.stampM.frustumCulled=!1,this.stampM.count=0,t.add(this.stampM),this.stampP=hi.map(([M,L,_,w])=>{let R=this.T.paths[M],k=R.x[L]+R.tz[L]*_,b=R.z[L]-R.tx[L]*_;return{x:k,z:b,y:this.T.ground(k,b)+w}});let v=new oe(new ha(210,9,6,60,Math.PI),new Ce({transparent:!0,depthWrite:!1,side:Ge,blending:As,uniforms:{a:{value:0}},vertexShader:"varying float h;void main(){h=(length(position.xy)-201.)/18.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float h;uniform float a;void main(){vec3 c=clamp(vec3(abs(h*6.-5.4)*-1.+2.,2.-abs(h*6.-3.4),2.-abs(h*6.-1.4)),0.,1.);gl_FragColor=vec4(c*a*smoothstep(0.,.15,h)*smoothstep(1.,.85,h),1.);}"}));v.position.set(40,-40,330),v.visible=!1,v.renderOrder=3,t.add(v),this.bow=v}rebuild(t={}){let e={...this.store.data,...t},n=e.up;this.rider?.dispose(),this.rider=Dd(this.models,{bike:e.bike,bag:n.bag,color:e.color,screen:n.screen,lamp:n.lamp,disc:n.brake,susp:n.susp,knob:n.tire}),this.W.scene.add(this.rider.root),Object.assign(this.bike.st,Vd(e,Od))}sfx(t,e=1){this.audio.play(t,e)}set(t,e){let n=this.W,i=t;this.day=i,this.di=e,n.setMood(i.sky,i.season,i.o||{}),this.wet=0,this.snow=i.wsnow?1:0,this.bow.visible=!1,this.bow.material.uniforms.a.value=0,this.bike.wx.wet=i.o?.wet||0,this.bike.wx.snow=this.snow*(i.o?.snow??1),this.hint=!1,this.ht=0,this.head();for(let o of this.folk)o.rig.dispose();for(let o of this.doors)o.g.removeFromParent(),o.g.traverse(a=>a.geometry?.dispose());this.folk=[],this.doors=[],this.fly=[],this.flyM.forEach(o=>{o.visible=!1}),this.box.visible=this.med.visible=!1,this.icons.count=this.marks.count=0,this.ring.visible=this.arc.visible=!1,this.stops=(i.stops||[]).map((o,a)=>this.stop(o,a)),this.g={t:0,score:0,money:0,combo:0,ct:0,best:0,perfect:0,falls:0,jumps:0,bites:0,wrong:0,late:0,miss:0,wet:0,frag:100,n:0,tip:0,pop:0,clues:0,stamps:0},this.hold=0,this.r=1,this.aim=null,this.throwT=-1,this.wait=0,this.route=null,this.slow=0,this.fin=0,this.cine=null;for(let o of this.stops)o.who&&this.person(o);let r=[["jeongsun","M",47,3.6],["seokju","M",153,-3.6],["sora","M",300,3.7],["minho","B1",74,1.4],["dalsu","M",470,3.7],["teacher","M",690,-3.7],["keeper","C1",60,1.5]];for(let[o,a,c,l]of r)if(!this.stops.some(h=>h.who===o||h.and===o)){let h=this.T.paths[a],f=h.x[c]+h.tz[c]*l,u=h.z[c]-h.tx[c]*l;this.addFolk(o,f,u,Math.atan2(h.x[c]-f,h.z[c]-u),1)}if(this.dog=null,this.dogRig.root.visible=!1,i.dog||i.guide){let[o,a]=i.dog||i.at,c=this.T.paths[o];this.dog={x:c.x[a]+c.tz[a]*1.6,z:c.z[a]-c.tx[a]*1.6,yaw:0,v:0,st:i.guide?"guide":"nap",t:0,hx:c.x[a],hz:c.z[a],cool:0,k:0},this.dogRig.root.visible=!0}this.bike.lock=0,i.at&&(this.bike.putOn(i.at[0],i.at[1]),this.snapCam())}stop(t,e){let n={...t,i:e,done:0,open:!(t.after||t.need),lim:t.lim||0,tl:t.lim||0};if(t.b!=null){let i=this.T.boxes[t.b],r=this.T.houses[i.h];Object.assign(n,{x:i.x,y:i.y,z:i.z,nx:i.nx,nz:i.nz,yaw:i.yaw,box:i,h:r,id:this.nav.id(i.path,i.i),addr:et.addr(et.paths[i.path],r.no)}),n.px=i.x,n.pz=i.z}else{let i=S_(t.s),r=this.T.nearest(i.x,i.z),o=r.P.x[r.i]-i.x,a=r.P.z[r.i]-i.z,c=Me(o,a)||1,l=Math.max(0,c-r.P.hw-1.1);Object.assign(n,{x:i.x+o/c*l,z:i.z+a/c*l,nx:o/c,nz:a/c,yaw:Math.atan2(o,a),id:this.nav.id(r.P,r.i),addr:et.spots[t.s]}),n.y=this.T.ground(n.x,n.z)+1.1,n.px=n.x,n.pz=n.z}return n}addFolk(t,e,n,i,r){let o=zd(this.models,Zh[t]),a={w:t,rig:o,x:e,z:n,y:this.T.ground(e,n),yaw:i,amb:r,wave:0,give:0,nod:0,out:1,walk:0,vis:1};return this.W.scene.add(o.root),o.root.position.set(e,a.y,n),o.root.rotation.y=i,this.folk.push(a),a}person(t){let e=t.h,n,i,r=t.yaw;if(e&&!e.shop&&t.k==="R"){let o=e.gx,a=e.hd+e.set-.38,c=f=>[e.x+o*e.c+f*e.s,e.z-o*e.s+f*e.c];[n,i]=c(a+.75);let[l,h]=c(a-.9);t.f=this.addFolk(t.who,n,i,r),Object.assign(t.f,{out:0,ix:l,iz:h,ox:n,oz:i,vis:0}),t.px=n+t.nx*.4,t.pz=i+t.nz*.4,this.doors.push(t.door=this.door(e)),t.f.y=Math.max(e.gy,this.T.ground(n,i))}else if(t.b!=null){let o=e.shop?-1.1:(e.box&&e.gx*e.c>0,-.1),a=e.shop?1:.75,[c,l]=[t.x+t.nx*a+t.nz*o,t.z+t.nz*a-t.nx*o];t.f=this.addFolk(t.who,c,l,r),t.px=c,t.pz=l}else t.f=this.addFolk(t.who,t.x,t.z,r),t.and&&(t.f2=this.addFolk(t.and,t.x+t.nz*.8,t.z-t.nx*.8,r-.2));t.f2&&(t.f2.vis=0),t.need&&(t.f.vis=t.k==="A"?1:0)}door(t){this.dm??(this.dm=Ji({key:"door"}));let e=new qe,n=t.hd+t.set-.38+.05,i=1.5,r=new Tn;r.at(0,0,0),r.quad([-i/2,.07,0],[i/2,.07,0],[i/2,2.05,0],[-i/2,2.05,0],"#2a221c",P.wood),e.add(new oe(r.geo(),this.dm));let o=l=>{let h=new Tn;h.at(0,0,0),h.box(-l*i/4,1.05,.02,i/2-.02,1.95,.05,t.gate,P.paint);for(let u of[.55,1.45])h.box(-l*i/4,u,.05,i/2-.2,u<1?.6:.8,.03,Ze(t.gate,"#ffffff",.14),P.paint);let f=new oe(h.geo(),this.dm);return f.position.set(l*i/2,0,.01),f.receiveShadow=!0,e.add(f),f},a=o(1),c=o(-1);return e.position.set(t.x+t.gx*t.c+n*t.s,t.gy,t.z-t.gx*t.s+n*t.c),e.rotation.y=t.yaw,e.visible=!1,this.W.scene.add(e),{g:e,a,b:c,k:0,open:0,h:t}}title(){this.state="title",this.tv=0;let t=this.store.data.day,e=qr[Math.min(t,Je-1)];this.set({...e,stops:[],dog:null,at:["M",60],o:{...e.o,power:1},sky:e.sky==="rain"||e.sky==="night"?"morning":e.sky},-1),this.auto={to:this.nav.id("M",820)},this.pilot.go(this.auto.to),this.pilot.max=7;for(let n=0;n<90;n++)this.ride(Yr);this.snapCam(),this.ui.title(this.store.data),this.store.stage("room"),this.sound()}brief(t){this.audio.unlock?.(),this.sfx("paper"),this.state="brief",this.auto=null;let e=t==="daily"?Gd(this.T,Ia()):t==="free"?{sky:["morning","gold","day","snow"][this.store.data.free++%4],season:"spring",at:["M",30],stops:[],free:1}:qr[t];e.free&&(e.season=["spring","autumn","summer","winter"][(this.store.data.free-1)%4],e.season==="winter"&&(e.o={snow:1,fall:3,amt:.4})),this.set(e,t),this.ui.brief(t,e,this.store.data),this.sound()}begin(){let t=this.day;this.sfx("tap"),this.state="play",this.keys={},this.stick.on=!1,this.btn.throw=this.btn.slide=!1,this.store.stage("playing"),this.store.start();let e=this.store.data.part;e&&e.k===String(this.di)&&(this.di!=="daily"||e.dy===Ia())&&this.restore(e),this.sync(),this.g.n?this.tut=0:this.tut=this.di===0?1:0,this.ui.play(this),this.sfx("start",.8),this.sound()}restore(t){let e=this.g;for(let i of t.d){let r=this.stops[i];r&&(r.done=1,r.open=!0,e.n++,r.k==="A"&&e.clues++)}for(let i of["t","score","best","perfect","falls","jumps","bites","wrong","late","wet","frag","miss"])Number.isFinite(t[i])&&(e[i]=t[i]);let n=this.T.paths[t.p]||this.T.paths.M;this.bike.putOn(n.id,yt(t.i,2,n.n-3),t.dir<0?-1:1),this.day.treat&&t.fr&&this.dog&&(this.dog.st="friend"),this.day.snow&&e.n&&(this.snow=yt(e.n/4,0,1)),this.snapCam()}keep(){if(this.di==="free"||this.di<0)return;let t=this.T.nearest(this.bike.x,this.bike.z),e=this.g,n=t.P;this.store.data.part={k:String(this.di),dy:this.di==="daily"?Ia():0,d:this.stops.filter(i=>i.done).map(i=>i.i),p:n.id,i:t.i,dir:Math.sin(this.bike.yaw)*n.tx[t.i]+Math.cos(this.bike.yaw)*n.tz[t.i]>=0?1:-1,fr:this.dog?.st==="friend"?1:0,...Object.fromEntries(["t","score","best","perfect","falls","jumps","bites","wrong","late","wet","frag","miss"].map(i=>[i,Math.round(e[i])]))},this.store.write()}left(){let t=0;for(let e of this.stops)e.done||t++;return t}sync(){let t=this.g,e=0;for(let n of this.stops)!n.open&&t.n>=(n.after||n.need||0)&&(n.open=!0,n.tl=n.lim,this.state==="play"&&(n.after||n.need)&&!(n.k==="L"&&e++)&&(this.ui.toast(et.kindNew[n.k]||et.kindNew.S,n.k),this.sfx("bell",.8)),n.f&&(n.f.vis=n.k==="R"?0:1),n.f2&&(n.f2.vis=1))}pause(){this.state==="play"&&(this.state="pause",this.keys={},this.stick.on=!1,this.btn.throw=this.btn.slide=!1,this.ui.pause(this),this.sound())}resume(){this.state==="pause"&&(this.state="play",this.sfx("tap"),this.ui.play(this),this.sound())}quit(){this.keep(),this.store.submit(),this.title()}head(){let t=this.W.mood.night,e=this.store.data.up;this.W.head.intensity=t>.5?e.lamp?150:88:t>.15?26:0,this.W.head.distance=e.lamp?62:44,this.W.head.angle=e.lamp?.62:.5}shop(){this.auto=null,this.state!=="shop"&&(this.set({sky:"gold",season:"spring",stops:[],at:["M",6],o:{}},-2),this.state="shop",this.sa=this.bike.yaw+2.4),this.ui.shop(this),this.sound()}buy(t,e){let n=this.store.data,i=o=>n.money>=o?(n.money-=o,!0):(this.sfx("buzz",.6),this.ui.toast(et.noMoney,"hint"),!1);if(t==="bike"){if(e>n.own){if(e!==n.own+1||!i(Hn.bike[e]))return;n.own=e}n.bike=e}else if(t==="color")n.color=e;else{let o=Hn[t],a=n.up[t];if(!o||a>=o.length||!i(o[a]))return;n.up[t]=a+1}this.sfx(t==="color"?"paper":"clink",.8),t!=="color"&&this.sfx("chime",.5),this.rebuild(),this.head();let r=this.bike;this.W.burst(r.x,r.y+.7,r.z,10,{c:"#ffe2a0",sp:2.4,s:.1,a:.9,t:.6}),this.store.write(),this.ui.shop(this)}update(t){for(this.acc=Math.min(this.acc+t*this.ts,.12);this.acc>=Yr-1e-7;)this.acc-=Yr,this.step(Yr);this.vis(t)}step(t){this.time+=t;let e=this.state;if(e==="title")this.ride(t),this.pilot.left()<6&&(this.bike.putOn("M",60),this.pilot.go(this.auto.to),this.snapCam());else if(e==="shop"){let n=this.inp;n.steer=n.gas=n.slide=0,n.brake=1,this.sa+=t*.35}else e==="play"?this.play(t):e==="fin"&&(this.bike.lock=1,this.bike.step(t,this.inp),this.fin+=t,this.world(t),this.fin>this.finT&&this.done());this.follow(t)}ride(t){let e=this.pilot.step();this.bike.step(t,e)}play(t){let e=this.inp,n=this.keys,i=this.bike,r=this.g,o=this.day,a=this.stick;if(e.assist=1,!this.robot){let l=n.KeyA||n.ArrowLeft,h=n.KeyD||n.ArrowRight,f=n.KeyW||n.ArrowUp,u=n.KeyS||n.ArrowDown;if(e.steer=(h?1:0)-(l?1:0),e.gas=f?1:0,e.brake=u?1:0,a.on){let d=a.x,g=Math.abs(d);e.steer=Math.sign(d)*yt((g-.08)/.8,0,1)**1.25,a.y<-.45?(e.gas=0,e.brake=yt((-a.y-.4)/.4,0,1)):(e.gas=yt(.72+a.y*.6,0,1),e.brake=0)}e.slide=n.ShiftLeft||n.ShiftRight||this.btn.slide?1:0,this.wantThrow=!!(this.btn.throw||n.Space||n.Mouse)}i.step(t,e),r.t+=t;let c=Math.abs(i.v);i.fell&&(this.lose(!0),r.falls++,this.sfx("crash"),this.cam.sh=1,this.W.burst(i.x,i.y+.5,i.z,14,{c:"#d8c4a4",sp:3,s:.5}),this.hold=0),i.respawned===2&&this.sfx("start",.5),i.bang>1.5&&(this.sfx("bang",yt(i.bang/8,.2,.8)),this.cam.sh=Math.max(this.cam.sh,i.bang*.06),this.W.burst(i.x+Math.sin(i.yaw)*.6,i.y+.4,i.z+Math.cos(i.yaw)*.6,5,{c:"#ffe2a0",sp:3.5,s:.09,g:6,t:.4,a:.9})),i.hopped&&(this.sfx("hop",.5),this.W.burst(i.x,i.y+.1,i.z,5,{c:"#cbbb9f",sp:1.4,s:.35})),i.jumped&&(this.sfx("hop",.7),this.W.burst(i.x,i.y+.1,i.z,6,{c:"#d9b27a",sp:2,s:.3})),i.landed>2&&(this.sfx("land",yt(i.landed/11,.25,.9)),this.cam.sh=Math.max(this.cam.sh,i.landed*.035),this.W.burst(i.x,i.y+.1,i.z,8,{c:this.snow>.5?"#ffffff":"#cbbb9f",sp:2.4,s:.45}),i.airT>.6&&(r.jumps++,this.score(40,et.pop.jump(i.airT.toFixed(1))))),this.toss(t),this.hands(t),this.world(t),this.rules(t),r.combo&&(this.wait>0||(r.ct-=t),r.ct<=0&&this.lose());for(let l=0;l<hi.length;l++){if(this.store.data.stamps[l])continue;let h=this.stampP[l];Me(h.x-i.x,h.z-i.z)<1.5&&Math.abs(h.y-i.y-.9)<1.15&&(this.store.data.stamps[l]=1,r.stamps++,this.store.data.money+=150,this.store.write(),this.sfx("stamp"),this.sfx("chime",.7),this.W.burst(h.x,h.y,h.z,14,{c:"#ffd76a",sp:3,s:.16,a:1,t:.8}),this.ui.toast(et.gotStamp(et.stamps[l],this.store.data.stamps.reduce((f,u)=>f+u,0)),"stamp"))}this.day.stops.length&&!this.left()&&!this.fly.length&&this.state==="play"&&this.finish()}range(){return this.store.data.up.bag*2.5+13}lose(t){let e=this.g;e.combo>1&&this.ui.comboEnd(e.combo,t),e.combo=0,e.ct=0}score(t,e,n){let i=this.g;i.score+=t,this.ui.pop(e,t,n)}target(){let t=this.bike,e=Math.sin(t.yaw),n=Math.cos(t.yaw),i=null,r=1e9;for(let o of this.stops){if(o.done||!o.open||o.sent||o.k==="X"||Pa.has(o.k))continue;let a=o.x-t.x,c=o.z-t.z,l=Me(a,c);if(l>T_)continue;let h=(a*e+c*n)/(l||1),f=l+(h<-.25?7:h<.1?2:0)-(this.aim===o?2:0);f<r&&this.T.sight(t.x,t.y+1.5,t.z,o.x+o.nx*.15,o.y,o.z+o.nz*.15,o.box.h)&&(r=f,i=o)}return i}guess(){let t=this.stops.find(r=>r.k==="X"&&!r.done);if(!t)return null;let e=this.bike,n=null,i=13;for(let r of this.T.boxes){if(r.path!==t.box.path||t.wrong?.[r.id])continue;let o=Me(r.x-e.x,r.z-e.z);o<i&&this.T.sight(e.x,e.y+1.5,e.z,r.x+r.nx*.15,r.y,r.z+r.nz*.15,r.h)&&(i=o,n=r)}return!n||t.sent?null:n===t.box?t:{k:"X",b:n.id,box:n,x:n.x,y:n.y,z:n.z,nx:n.nx,nz:n.nz,fake:t,addr:""}}toss(t){let e=this.bike,n=this.g;if(this.throwT>=0&&(this.throwT+=t,this.throwT>.42&&(this.throwT=-1)),this.wantThrow&&!e.down&&this.throwT<0){this.hold||(this.r=1,this.sfx("paper",.4)),this.hold+=t;let i=this.target();if(!i){let r=this.guess();i=r&&this.aim&&this.aim.b===r.b?this.aim:r}if(i!==this.aim&&(this.aim=i,this.at=0),i){this.at+=t;let r=Me(i.x-e.x,i.z-e.z),o=Math.abs(e.v),a=.05+Math.max(0,r-10)*.022+Math.max(0,o-9)*.025+(this.at>1.5?Math.min(.55,(this.at-1.5)*.3):0)+(e.air>0?.06:0);this.r+=(a-this.r)*Math.min(1,t*(r<6?8:5.2)),this.r=Math.min(1,this.r+e.shock*.12)}}else if(this.hold){let i=this.aim;if(i&&!e.down)this.release(i);else if(!e.down){let r=this.stops.find(o=>!o.done&&o.open&&Pa.has(o.k)&&Me(o.x-e.x,o.z-e.z)<14);this.ui.toast(r?et.byHand:this.left()?et.tooFar:"","hint")}this.hold=0,this.aim=null}for(let i=this.fly.length-1;i>=0;i--){let r=this.fly[i];r.t+=t,r.t>=r.d&&(this.fly.splice(i,1),r.m.visible=!1,this.arrive(r))}}release(t){let e=this.bike,n=Me(t.x-e.x,t.z-e.z),i=Math.cos(e.yaw),r=-Math.sin(e.yaw),o=(t.x-e.x)*i+(t.z-e.z)*r>=0?1:-1;this.side=o,this.throwT=0,this.tq=t;let a=this.r*yt(n/8,.55,1.15),c=this.flyM.find(f=>!f.visible)||this.flyM[0];c.visible=!0;let l={q:t,m:c,t:-.07,d:yt(n/19,.22,.75),x:e.x+i*o*.5,y:e.y+1.5,z:e.z+r*o*.5,h:.35+n*.055,r:a,ok:!t.fake&&a<.7,perfect:a<.26,far:n>11.5,run:Math.abs(e.v)>5,air:e.air>.05,dr:e.drift>.4,dist:n,spin:Math.random()*6};t.fake||(t.sent=l.ok?1:0);let h=l.ok||t.fake?0:.55+a*.3;l.ox=t.nz*h*o,l.oy=l.ok?0:.35,l.oz=-t.nx*h*o,this.fly.push(l),this.sfx("throw",.7)}arrive(t){var c;let e=t.q,n=this.bike,i=this.g,r=this.W;if(e.fake){((c=e.fake).wrong??(c.wrong={}))[e.b]=1,i.wrong++,this.sfx("miss"),this.lose(),this.ui.toast(et.wrong,"X");return}if(!t.ok){i.miss++,this.sfx("miss",.8),r.burst(e.x,e.y,e.z,3,{c:"#ffffff",sp:1.2,s:-.12,g:1,t:.8,a:1}),this.ui.pop(et.pop.miss,0);return}let o=100,a=[];t.perfect&&(o+=60,i.perfect++,a.push(et.pop.perfect)),t.air?(o+=70,a.push(et.pop.air)):t.dr?(o+=40,a.push(et.pop.drift)):t.run&&(o+=40,a.push(et.pop.run)),t.far&&(o+=40,a.push(et.pop.far)),this.sfx("box",.9),r.burst(e.x+e.nx*.2,e.y,e.z+e.nz*.2,t.perfect?12:6,{c:"#fff8e6",sp:2.4,s:-.1,g:2.5,t:.9,a:1}),t.perfect&&r.burst(e.x+e.nx*.2,e.y,e.z+e.nz*.2,8,{c:"#ffd76a",sp:2.6,s:.12,a:1,t:.5}),this.deliver(e,o,a.length?a.join(" · "):et.pop.ok,t.perfect)}deliver(t,e,n,i){let r=this.g,o=this.store.data;t.done=1,r.n++,r.combo++,r.best=Math.max(r.best,r.combo),r.ct=this.range();let a=1+Math.min(10,r.combo-1)*.1,c=Math.round(e*a/10)*10;r.money+=c,this.score(c,n,i),this.store.point(c),this.ui.combo(r.combo),r.combo>1&&this.sfx("up"+Math.min(6,r.combo-1),.5),t.box&&(o.seen[t.b]=1),this.tut&&this.tut++,this.route=null,this.sync();let l=et.lines[this.di]?.[t.b??t.s];l&&this.ui.line(l,t.who&&et.who[t.who]),this.keep(),this.day.snow&&r.n===1&&this.ui.toast(et.firstSnow,"snow")}hands(t){let e=this.bike,n=this.g,i=Math.abs(e.v),r=null;for(let c of this.stops){if(c.done||!c.open||!Pa.has(c.k))continue;let l=Me(c.px-e.x,c.pz-e.z);c.dist=l,l<4.7+(c.b==null?.8:0)&&!e.down&&e.air<=0&&(r=c)}if(r!==this.act&&(this.act?.door&&(this.act.door.open=0,this.act.f&&!this.act.done&&(this.act.f.out=0)),this.act=r,this.wait=0,this.rang=0),!r||i>1.3&&!this.wait)return;if(i>2.4){this.wait=0,this.rang=0,r.door&&(r.door.open=0,r.f.out=0);return}let o=r;this.wait+=t;let a=o.k==="R"?2.7:o.k==="A"?.5:.75;if(o.k==="R"&&!this.rang&&(this.rang=1,this.sfx("doorbell"),this.ui.toast(et.rang,"R")),o.k==="R"&&this.wait>1&&o.f&&!o.door.open&&(o.door.open=1,o.f.vis=1,o.f.out=1,this.sfx("gate",.7)),o.f&&this.wait>a-.55&&(o.f.give=1),o.f2&&this.wait>a-.55&&(o.f2.give=1),this.wait>=a){this.wait=0;let c=o.f;if(c&&(c.give=0,c.nod=2,c.wave=0),o.f2&&(o.f2.nod=2),o.k==="A"){o.done=1,n.n++,n.clues++,n.ct=Math.max(n.ct,this.range()),this.sfx("paper"),this.ui.say(et.who[o.who],et.clue[this.di===6?o.s==="shrine"?0:1:2]),this.route=null,this.sync(),this.keep();return}this.sfx("hand",.8);let l=160,h=o.lim&&o.tl<=0,f=[et.kindDone[o.k]];o.lim&&(h?(n.late++,l=80,f.push(et.pop.late)):(l+=Math.round(o.tl)*2,f.push(et.pop.intime))),o.k==="F"&&(l=100+Math.round(n.frag*3),f.push(et.pop.frag(Math.round(n.frag)))),this.W.burst(o.px,o.y+.5,o.pz,8,{c:"#ffd76a",sp:1.6,s:.12,a:1,t:.8}),this.deliver(o,l,f.join(" · "),!h)}}rules(t){let e=this.g,n=this.day,i=this.bike,r=this.store.data;for(let a of this.stops)if(a.lim&&a.open&&!a.done&&a.tl>0){let c=a.tl;a.tl-=t,a.tl<=10&&Math.ceil(c)!==Math.ceil(a.tl)&&this.sfx("tick",.5),a.tl<=0&&(this.sfx("buzz"),this.ui.toast(et.lateNow,a.k))}if(n.frag){if(i.shock>.1){let c=i.shock*4.2;e.frag=Math.max(0,e.frag-c),c>2.2&&(this.sfx("clink",yt(c/9,.25,.9)),this.ui.shake())}let a=Math.abs(i.v)-6.4-r.up.susp*.8;(i.kind===2||i.kind===1)&&a>0&&i.air<=0&&(e.frag=Math.max(0,e.frag-a*t*1.6),(this.jt=(this.jt||0)+t)>.5&&(this.jt=0,this.sfx("clink",.3))),i.fell&&(e.frag=Math.max(0,e.frag-12))}if(n.wet){let a=n.wet===1||e.t>n.rainAt;n.wet===2&&!this.rain&&e.t>n.rainAt&&(this.rain=1,this.ui.toast(et.rainNow,"rain"),this.sfx("thunder",.7)),n.wet===2&&e.t<n.rainAt&&(this.rain=0),a&&this.left()&&(e.wet=Math.min(100,e.wet+t*(n.wet===1?.45:1.05)*(r.up.screen?.55:1)*(r.up.bag>1?.8:1)))}n.treat&&this.dog&&this.dog.st==="chase"&&Math.abs(i.v)<1.2&&Me(this.dog.x-i.x,this.dog.z-i.z)<3&&(this.dog.st="eat",this.dog.t=0,this.sfx("throw",.5),this.sfx("bark",.5),this.ui.toast(et.friend,"dog"),r.friend=1,this.store.write());let o=!this.hint&&e.clues>1&&this.stops.find(a=>a.k==="X"&&!a.done);o&&(this.ht+=t,(this.ht>45||Object.keys(o.wrong||{}).length>1)&&(this.hint=!0,this.route=null,this.sfx("chime",.5))),this.dog&&this.doggo(t)}doggo(t){let e=this.dog,n=this.bike,i=n.x-e.x,r=n.z-e.z,o=Me(i,r)||1,a=Me(e.x-e.hx,e.z-e.hz);e.t+=t,e.cool-=t;let c=0,l=n.x,h=n.z,f=0;if(e.st==="nap")o<11&&e.cool<=0&&!n.down&&(e.st="chase",e.t=0,e.trail=[],this.sfx("bark"),this.ui.toast(this.day.treat?et.dogTreat:et.dogUp,"dog"));else if(e.st==="chase"){if(f=this.day.treat?6.5:8.6,(e.trail??(e.trail=[])).push(n.x,n.z),e.trail.length>240&&e.trail.splice(0,2),o>3.2&&e.trail.length>4){let x=0,p=1e9;for(let m=0;m<e.trail.length;m+=2){let y=Me(e.trail[m]-e.x,e.trail[m+1]-e.z);y<p&&(p=y,x=m)}x=Math.min(e.trail.length-2,x+8),l=e.trail[x],h=e.trail[x+1]}else l=n.x-Math.sin(n.yaw)*.7+Math.cos(n.yaw)*.55,h=n.z-Math.cos(n.yaw)*.7-Math.sin(n.yaw)*.55;e.t%.9<t&&this.sfx("bark",yt(1-o/24,.1,.7)),!this.day.treat&&o<1.35&&e.t>1&&!(n.air>0)?(e.k+=t,e.k>.55&&(e.st="back",e.t=0,e.cool=14,e.k=0,this.g.bites++,this.g.wet=Math.min(100,this.g.wet+6),n.vx*=.3,n.vz*=.3,this.lose(),this.sfx("rip"),this.cam.sh=.5,this.ui.toast(et.bitten,"dog"),this.W.burst(n.x,n.y+.6,n.z,8,{c:"#ffffff",sp:2.4,s:-.1,g:2,t:.9,a:1}))):e.k=0,(a>62||o>26||this.day.treat&&e.t>30)&&(e.st="back",e.cool=9,this.day.treat||this.score(80,et.pop.shake))}else if(e.st==="back")f=4,l=e.hx,h=e.hz,a<1.5&&(e.st="nap"),e.t<.6&&(f=0);else if(e.st==="eat")e.t>2.4&&(e.st="friend",e.t=0);else if(e.st==="friend")f=yt((o-2.6)*2,0,14),l=n.x-Math.sin(n.yaw)*1.5+Math.cos(n.yaw)*1.3,h=n.z-Math.cos(n.yaw)*1.5-Math.sin(n.yaw)*1.3,o>45&&(e.x=l,e.z=h);else if(e.st==="guide"){let x=this.route;if(x?.pts.length){let p=Math.min(x.pts.length-1,this.rk+9);l=x.pts[p][0],h=x.pts[p][1];let m=Me(l-e.x,h-e.z);f=yt(m*2.2,0,16),m>40&&(e.x=n.x,e.z=n.z),e.t>6&&(e.t=0,this.sfx("bark",.25))}}let u=l-e.x,d=h-e.z,g=Me(u,d);g<.25&&(f=0),e.v+=(f-e.v)*Math.min(1,t*6),g>.05&&(e.x+=u/g*Math.min(g,e.v*t),e.z+=d/g*Math.min(g,e.v*t),e.v>.4&&(e.yaw+=Kr(Math.atan2(u,d)-e.yaw)*Math.min(1,t*9))),e.v<.4&&e.st!=="nap"&&(e.yaw+=Kr(Math.atan2(i,r)-e.yaw)*Math.min(1,t*4))}world(t){let e=this.day,n=this.bike,i=this.g,r=this.W;if(e.wet===2){let o=yt((i.t-e.rainAt)/5,0,1);this.rainK!==o&&(this.rainK=o,me.uWet.value=o,n.wx.wet=o,r.setRain(4,o*.75))}if(e.wet===1&&!this.left()?(this.dry=Math.min(1,(this.dry||0)+t*.5),r.setRain(4,.8*(1-this.dry)),this.bow.visible=!0,this.bow.material.uniforms.a.value=this.dry*.3,r.hemi.intensity=Dt(1.75,2.1,this.dry),r.sun.intensity=Dt(1.1,3.4,this.dry),r.sun.color.set("#ffe2b0")):this.dry=0,e.snow&&i.n?(this.snow||r.setRain(3,.85),this.snow=Math.min(1,this.snow+t*.014+(i.n/9>this.snow?t*.05:0)),me.uSnow.value=this.snow,n.wx.snow=this.snow):e.snow&&(r.weather.visible=!1),e.sky==="night"&&this.di===5)if(this.stops[this.stops.length-1]?.done){this.pw=(this.pw||0)+t;let a=this.pw;me.uPower.value=a<.3?.5:a<.5?.1:a<.7?.8:a<.85?.3:1,this.pw-t<.3&&a>=.3&&this.sfx("power")}else this.pw=0}finish(){let t=this.day;this.state="fin",this.fin=0,this.finT=this.di===5||this.di===11?7:this.di===4||this.di===3?5:3.4,this.wantThrow=!1,this.sfx("fanfare",.8),this.di===7&&this.sfx("church"),this.di===8&&this.sfx("temple"),this.di===11&&this.W.setRain(1,.9,"#ffd0de"),this.ui.fin(et.fin[this.di]||et.finD);for(let e of this.folk)Me(e.x-this.bike.x,e.z-this.bike.z)<20&&(e.wave=1);this.cine=this.view(),this.sound()}view(){let t=this.bike,e=t.y+1.2,n=null,i=-1;for(let r=0;r<24;r++){let o=Math.PI+(r%2?1:-1)*Math.ceil(r/2)*.16,a=6.4,c=t.x+Math.sin(o)*a,l=t.z+Math.cos(o)*a,h=Math.max(t.y+2.6,this.T.ground(c,l)+1.4);if(!this.T.sight(t.x,e,t.z,c,h,l,-1))continue;let f=3-Math.abs(o-Math.PI);f>i&&(i=f,n=[c,h,l])}return n?{x:n[0],y:n[1],z:n[2]}:null}checks(){let t=this.g,[e,n]=this.day.goal||["combo",3],i={combo:t.best>=n,jump:t.jumps>=n,nofall:!t.falls,nobite:!t.bites,frag:t.frag>=n,perfect:t.perfect>=n,nowrong:!t.wrong,ontime:!t.late,dry:t.wet<=n}[e];return[!0,t.t<=this.day.par,!!i]}done(){let t=this.g,e=this.store.data,n=this.checks(),i=n.filter(Boolean).length,r=Math.round(t.money*(1-t.wet/250)),o=this.store.rank();this.state="done",this.cine=null,e.part=null,t.pay=r+i*100,e.money+=t.pay,e.total+=t.n,e.best=Math.max(e.best,t.best);let a=!1;this.di==="daily"?(e.daily=Ia(),e.dailyBest=Math.max(e.dailyBest,t.score)):(a=this.di>=e.day,e.stars[this.di]=Math.max(e.stars[this.di],i),a&&(e.day=this.di+1)),this.store.submit(),this.store.write();let c=this.store.rank()!==o?this.store.rank():"";this.ui.done(this,n,c,a),this.sound()}goal(){let t=this.bike,e=null,n=1e9;for(let i of this.stops){if(i.done||!i.open||i.sent||i.k==="X"&&!this.hint)continue;let r=Me(i.x-t.x,i.z-t.z)-(i.lim&&i.tl>0?60:0)-(i===this.lastGoal?6:0);r<n&&(n=r,e=i)}if(this.lastGoal=e,e?.k==="X"&&!this.hint){let i=this.T.paths[e.box.path],r=i.n>>1;return this.xg??(this.xg={k:"X",x:i.x[r],z:i.z[r],px:i.x[r],pz:i.z[r],nx:0,nz:0,id:this.nav.id(i,r),addr:et.xaddr,i:e.i,far:1})}return e}snapCam(){let t=this.cam,e=this.bike;t.yaw=e.yaw,t.snap=1,this.follow(Yr),t.snap=0}follow(t){let e=this.cam,n=this.bike,i=innerWidth<innerHeight,r=Math.abs(n.v),o=e.snap?1:Math.min(1,t*(2.6+r*.16)),a=this.state==="title";if(this.state==="shop"){let b=i?4.6:4.2,T=n.y+1.35,S=i?0:1.05,A=-Math.cos(this.sa),C=Math.sin(this.sa);e.x=n.x-Math.sin(this.sa)*b,e.z=n.z-Math.cos(this.sa)*b,e.y=Math.max(T,this.T.ground(e.x,e.z)+.5),e.lx=n.x+A*S,e.lz=n.z+C*S,e.ly=n.y+(i?-.55:.65),e.roll=0,e.sh=0,e.fov=i?62:46;return}let c=n.yaw+(n.v<-.6,0);if(this.aim&&this.hold>.1){let b=Kr(Math.atan2(this.aim.x-n.x,this.aim.z-n.z)-n.yaw);c+=yt(b*.4,-.5,.5)}a&&(c+=.55+Math.sin(this.time*.13)*.5),e.yaw+=Kr(c-e.yaw)*o;let l=(i?5.9:4.7)+r*.07+(a?1.4:0),h=(i?2.75:2.3)+(a?.5:0)+yt(-n.slope*1.2,-.3,1.2),f=n.x,u=n.y+1.35,d=n.z,g=n.x-Math.sin(e.yaw)*l,x=n.z-Math.cos(e.yaw)*l,p=n.y+h,m=this.T.ground(g,x)+.9;p<m&&(p=m);let y=1;for(let b=3;b<=14;b++){let T=b/14,S=Dt(f,g,T),A=Dt(u,p,T),C=Dt(d,x,T),F=0;for(let D of this.T.cell(S,C)){if(D.k==="rail"||D.k==="hump")continue;let B=S-D.x,O=C-D.z;if(Math.abs(B*D.c-O*D.s)<D.hw+.28&&Math.abs(B*D.s+O*D.c)<D.hd+.28&&A<(D.y1??99)+(D.rise||0)*.6+.15&&A>(D.y0??-99)){F=1;break}}if(F){y=(b-1)/14;break}}e.q=e.q===void 0||e.snap?y:e.q+(y-e.q)*Math.min(1,t*(y<e.q?16:2.6));let v=Math.max(.24,e.q);g=Dt(f,g,v),x=Dt(d,x,v),p=Dt(u,p,v)+(1-v)*1.25;let M=e.snap?1:Math.min(1,t*11),L=e.snap?1:Math.min(1,t*7);e.x+=(g-e.x)*M,e.z+=(x-e.z)*M,e.y+=(p-e.y)*L;let _=3.2+r*.16,w=n.x+Math.sin(Dt(e.yaw,n.yaw,.5))*_,R=n.z+Math.cos(Dt(e.yaw,n.yaw,.5))*_,k=n.y+(i?1.35:1.4)+yt(n.slope*_*.75,-1.6,2);e.lx+=(w-e.lx)*M,e.lz+=(R-e.lz)*M,e.ly+=(k-e.ly)*L,e.sh=Math.max(0,e.sh-t*2.6),e.roll+=(-n.lean*.13-e.roll)*Math.min(1,t*6),e.fov+=((i?70:60)+yt(r-4,0,12)*1.15+n.boost*6-(this.aim?5:0)-e.fov)*Math.min(1,t*4),e.snap&&(e.fov=i?70:60)}vis(t){let e=this.bike,n=this.W,i=this.cam,r=this.camera,o=this.pose,a=this.state,c=this.g,l=Math.min(t,.05)*this.ts,h=a==="play"||a==="fin",f=e.air>.3&&e.y-this.T.ground(e.x,e.z)>1.7&&a==="play";if(this.slow+=((f?1:0)-this.slow)*Math.min(1,t*7),this.ts=this.robot?1:1-this.slow*.45-(this.aim&&this.hold>.1?.16:0),o.arm=0,o.k=0,o.look=null,o.hold=0,this.throwT>=0)o.arm=2,o.k=yt(this.throwT/.4,0,1),o.side=this.side,o.tx=this.tq.x,o.ty=this.tq.y,o.tz=this.tq.z;else if(this.hold>0&&a==="play"){let y=this.aim;o.arm=1,o.k=yt(this.hold*5,0,1),o.side=y?(y.x-e.x)*Math.cos(e.yaw)-(y.z-e.z)*Math.sin(e.yaw)>=0?1:-1:o.side||-1}let u=this.aim||(this.act&&this.act.f?this.act.f:null);if(u&&(o.look=[u.x,u.y+(this.aim?0:1.4),u.z]),o.wave=a==="fin"&&!o.arm?this.time:0,this.rider.pose(e,l,o),(h||a==="title")&&e.air<=0&&Math.abs(e.v)>3){let y=e.kind<2,v=Math.random(),M=e.x-Math.sin(e.yaw)*.6,L=e.z-Math.cos(e.yaw)*.6;e.drift>.3&&v<.7?n.puff(M,e.y+.1,L,{c:this.snow>.4?"#fff":e.wx.wet?"#cfe0e8":"#d8d2c6",sp:1.3,s:.5,t:.7,a:.45,gr:2}):e.wx.snow>.4&&v<.3?n.puff(M,e.y+.08,L,{c:"#fff",sp:1,s:.28,t:.6,a:.6}):e.wx.wet>.4&&v<.35?n.puff(M,e.y+.08,L,{c:"#d6e6ee",sp:1.2,up:1.6,s:.16,t:.45,g:5,a:.5}):y&&v<.3&&n.puff(M,e.y+.08,L,{c:"#c9a878",sp:.8,s:.45,t:.9,a:.35,gr:2}),e.boost>.1&&n.puff(M,e.y+.3,L,{c:"#ffb45c",sp:1,s:.2,t:.3,a:.9})}let d=n.head;if(d.intensity>0){let y=Math.sin(e.yaw+e.steer*-.25),v=Math.cos(e.yaw+e.steer*-.25);d.position.set(e.x+y*.6,e.y+1.15,e.z+v*.6),d.target.position.set(e.x+y*14,e.y+.1+e.slope*11,e.z+v*14),d.target.updateMatrixWorld()}for(let y of this.folk){let v=Me(y.x-e.x,y.z-e.z),M=y.vis&&v<60&&Me(y.x-this.camera.position.x,y.z-this.camera.position.z)>2.4;if(y.rig.root.visible=!!M,y.ix!==void 0){let R=Math.min(1,l*2.6),k=y.out?y.ox:y.ix,b=y.out?y.oz:y.iz,T=Me(k-y.x,b-y.z);if(y.x===y.ox&&!y.st&&(y.x=y.ix,y.z=y.iz,y.st=1),T>.04){let S=Math.min(T,l*1.8);y.x+=(k-y.x)/T*S,y.z+=(b-y.z)/T*S,y.walk=1}else y.walk=0,y.out||(y.vis=0)}if(!M)continue;let L=v<16?Math.atan2(e.x-y.x,e.z-y.z):y.yaw,_=yt(Kr(L-y.yaw),-1.2,1.2);y.ry=Dt(y.ry??y.yaw,y.yaw+_,Math.min(1,l*4)),y.nod=Math.max(0,y.nod-l);let w=y.wave||v<15&&v>4.5&&!y.nod&&!y.give;y.rig.root.position.set(y.x,y.y,y.z),y.rig.root.rotation.y=y.ry,y.rig.pose(l,{wave:w,give:y.give,nod:y.nod>.2,walk:y.walk})}for(let y of this.doors)y.g.visible=y.k>.01||y.open>0,y.k+=((y.open?1:0)-y.k)*Math.min(1,l*5),y.a.rotation.y=y.k*1.75,y.b.rotation.y=-y.k*1.75;if(this.dog){let y=this.dog,v=this.dogRig.root;y.gy=Dt(y.gy??this.T.ground(y.x,y.z),this.T.ground(y.x,y.z),Math.min(1,t*14)),v.position.set(y.x,y.gy,y.z),v.rotation.y=y.yaw,v.visible=Me(y.x-e.x,y.z-e.z)<60,this.dogRig.pose(l,y.v,y.st==="friend"||y.st==="eat"||y.st==="guide",y.v<.3)}if(this.signs(t),a!=="play"&&(this.box.visible=this.med.visible=!1),a==="title"){let y=(this.tv=(this.tv??0)+t)%18;if(y<8){let v=innerWidth<innerHeight;i.x=60-y*1.1,i.y=24+y*.12,i.z=112-y*.5,i.lx=v?-10:-22,i.lz=10,i.ly=v?23:27,i.roll=0,i.fov=v?44:36,this.tq1=1}else this.tq1&&(this.tq1=0,this.snapCam())}let g=this.cine;if(g&&a==="fin"){let y=Math.min(1,t*2.2);g.k=(g.k||0)+t,i.x+=(g.x+Math.sin(g.k*.25)*.8-i.x)*y,i.y+=(g.y+g.k*.22-i.y)*y,i.z+=(g.z-i.z)*y;let v=A_.set(e.x-i.x,0,e.z-i.z).normalize();i.lx+=(e.x+v.x*5-i.lx)*y,i.lz+=(e.z+v.z*5-i.lz)*y,i.ly+=(e.y+.7-i.ly)*y}let x=i.sh*i.sh*.22+(e.kind===2&&Math.abs(e.v)>3&&e.air<=0?.014:0),p=(Math.random()-.5)*x,m=(Math.random()-.5)*x;r.position.set(i.x+p,i.y+m,i.z),r.up.set(0,1,0),r.lookAt(i.lx,i.ly,i.lz),r.rotateZ(i.roll+p*.3),Math.abs(r.fov-i.fov)>.02&&(r.fov=i.fov,r.updateProjectionMatrix()),r.updateMatrixWorld(),n.frame(t,r,e.x,e.y,e.z),this.ui.frame(this,t),this.engine(t)}signs(t){let e=this.bike,n=this.state,i=this.time,r=0;if(n==="play"){this.G=this.goal();for(let u of this.stops){if(u.done||!u.open||r>=32||u.k==="X"&&this.g.clues<2)continue;let d=Me(u.x-e.x,u.z-e.z);if(d>120||u===this.aim)continue;let g=u===this.G?1.25:.9,x=g*yt(d/11,1,3.6),p=u.y+(u.k==="L"||u.k==="X"?1.15:1.45)+Math.sin(i*2.4+u.i)*.08+(x-1)*.4;Qs.setFromAxisAngle(Wd,Math.atan2(this.cam.x-u.x,this.cam.z-u.z)+Math.sin(i*1.8+u.i)*.45),tr.compose($h.set(u.k==="L"||u.k==="X"?u.x+u.nx*.1:u.px,p,u.k==="L"||u.k==="X"?u.z+u.nz*.1:u.pz),Qs,Jh.set(x,x,x)),this.icons.setMatrixAt(r,tr),this.icons.setColorAt(r,Zr[u.k]||Zr.L),r++}}this.icons.count=r,r&&(this.icons.instanceMatrix.needsUpdate=!0,this.icons.instanceColor.needsUpdate=!0);let o=n==="play"?this.G:null;if(this.ring.visible=!!o,o){let u=Pa.has(o.k),d=u?2.4:1.1+Math.sin(i*4)*.08,g=u?o.px+o.nx*1.4:o.x+o.nx*.9,x=u?o.pz+o.nz*1.4:o.z+o.nz*.9;this.ring.position.set(g,this.T.ground(g,x)+.12,x),this.ring.scale.set(d,1,d),this.ring.material.color.set(u?"#8fe0ff":"#ffe08a")}let a=0;if(o){if(!this.route||this.rg!==o||(this.rt-=t)<0){let d=this.nav.from(e.x,e.z);this.route=this.nav.route(d,o.id),this.rg=o,this.rk=0,this.rt=4}let u=this.route;if(u){let d=u.pts,g=1e9;for(let p=Math.max(0,this.rk-6);p<Math.min(d.length,this.rk+16);p++){let m=Me(d[p][0]-e.x,d[p][1]-e.z);m<g&&(g=m,this.rk=p)}g>9&&(this.rt=Math.min(this.rt,.15));let x=i*1.6%3;for(let p=0;p<9;p++){let m=this.rk+5+p*3;if(m>=d.length-1)break;let[y,v,M]=d[m],[L,_]=d[m+1],w=this.T.ground(y,v),R=this.T.ground(L,_),k=Me(L-y,_-v)||1,b=.75+.3*Math.max(0,1-Math.abs(x*3-p)*.5);Xd.set(-Math.atan2(R-w,k),Math.atan2(L-y,_-v),0,"YXZ"),Qs.setFromEuler(Xd),tr.compose($h.set(y,w+.1,v),Qs,Jh.set(b*2.3,b,b*2.6)),this.marks.setMatrixAt(a++,tr)}}}this.marks.count=a,a&&(this.marks.instanceMatrix.needsUpdate=!0);let c=this.aim,l=this.arc;if(l.visible=!!c&&n==="play",l.visible){let u=l.geometry.attributes.position,d=Me(c.x-e.x,c.z-e.z),g=.35+d*.055,x=e.x,p=e.y+1.6,m=e.z;for(let y=0;y<18;y++){let v=(y+1)/19;u.setXYZ(y,Dt(x,c.x,v),Dt(p,c.y,v)+g*4*v*(1-v),Dt(m,c.z,v))}u.needsUpdate=!0}for(let u of this.fly){let d=yt(u.t/u.d,0,1),g=u.q;u.m.position.set(Dt(u.x,g.x+u.ox,d),Dt(u.y,g.y+u.oy,d)+u.h*4*d*(1-d),Dt(u.z,g.z+u.oz,d)),u.m.rotation.set(u.spin+d*9,Math.atan2(g.x-u.x,g.z-u.z),d*3)}let h=this.act;if(this.box.visible=this.med.visible=!1,h&&this.wait>0&&h.f&&h.k!=="A"&&n==="play"){let u=h.k==="R"?2.7:.75,d=Ee(u-.5,u,this.wait),g=h.k==="D"?this.med:this.box;d>0&&(g.visible=!0,g.position.set(Dt(e.x,h.f.x+Math.sin(h.f.ry)*.4,d),Dt(e.y+1.3,h.f.y+1.05,d)+Math.sin(d*3.14)*.3,Dt(e.z,h.f.z+Math.cos(h.f.ry)*.4,d)),g.rotation.y=e.yaw)}let f=0;if(n==="play")for(let u=0;u<hi.length;u++){if(this.store.data.stamps[u])continue;let d=this.stampP[u];Me(d.x-e.x,d.z-e.z)>55||(Qs.setFromAxisAngle(Wd,i*2+u),tr.compose($h.set(d.x,d.y+Math.sin(i*3+u)*.08,d.z),Qs,Jh.set(1.7,1.7,1.7)),this.stampM.setMatrixAt(f++,tr))}this.stampM.count=f,f&&(this.stampM.instanceMatrix.needsUpdate=!0)}engine(){let t=this.state==="play",e=this.bike,n=Math.abs(e.v),i=t?n<1?0:n<6.5-(this.eng===2?1:0)?1:2:-1;if(i!==this.eng){let o=this.store.data.bike===2?"ev":"en";this.eng>=0&&this.audio.stop(this.engId),this.eng=i,this.engR=0,i>=0&&this.audio.loop(this.engId=o+i,[.2,.24,.26][i])}if(i>=0){let o=[.9+n*.25,.72+yt((n-1)/5.5,0,1)*.55,.74+yt((n-5.5)/9,0,1)*.5][i]*(e.air>.05?1.14:1)*(this.inp.gas>.1?1.03:.96);Math.abs(o-(this.engR||0))>.012&&this.audio.rate(this.engId,this.engR=o)}let r=t&&e.drift>.4&&e.air<=0;r!==!!this.skid&&(this.skid=r,r?this.audio.loop("skid",.3):this.audio.stop("skid"))}sound(){let t=this.day,e=this.state==="play"||this.state==="fin"||this.state==="title",n=e?t.wet===1||t.sky==="rain"?"rain":t.sky==="night"?"night":t.season==="winter"?"wind":t.season==="summer"?"cicada":"birds":null;n!==this.amb&&(this.amb&&this.audio.stop(this.amb),this.amb=n,n&&this.audio.loop(n,{rain:.4,night:.3,wind:.3,cicada:.16,birds:.3}[n]));let i=this.state!=="pause"&&!(this.di===5&&this.state!=="title");i!==!!this.mus&&(this.mus=i,i?this.audio.loop("tune",.15):this.audio.stop("tune"))}},$h=Na(),A_=Na(),Jh=Na(),Wd=Na(0,1,0),Qs=new Ke,tr=new qt,Xd=new Mn,Zr={L:"#ffffff",R:"#8fd0ff",P:"#ffcf87",F:"#ffcf87",T:"#ff9a7a",D:"#a8f0c0",X:"#d7c4ff",S:"#ffe08a",A:"#fff2a0"};for(let s in Zr)Zr[s]=new Ft(Zr[s]);var Ut=(s,t="div",e)=>{let n=document.createElement(t);return s&&(n.className=s),e!=null&&(n.textContent=e),n},jh=new G,qd=(s,t,e)=>Math.max(t,Math.min(e,s)),Yd=s=>Math.atan2(Math.sin(s),Math.cos(s)),ge=(s,t,e="b")=>{let n=Ut(e,"button",t);return n.type="button",n.dataset.id=s,n},Ii=(s,t="0 0 24 24")=>`<svg viewBox="${t}" aria-hidden="true">${s}</svg>`,es={pause:Ii('<path d="M7 5v14M17 5v14"/>'),map:Ii('<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>'),L:Ii('<rect x="3" y="6" width="18" height="12" rx="1"/><path d="M3.5 7l8.500 6 8.500-6"/>'),throw:Ii('<rect x="4" y="13" width="26" height="17" rx="1.500" transform="rotate(-14 17 21)"/><path d="M5 17l14 6 9-11"/><path d="M33 9c5 3 7 8 6 14M37 24l2-1.500 1.500 2.300"/>',"0 0 44 40"),slide:Ii('<path d="M3 20c5 0 6-4 9-7s5-5 9-5M3 15c4 0 5-3 7-5M17 4l4 4-4 4"/>'),arrow:Ii('<path d="M12 3l6 9h-4v9h-4v-9H6z" class="f"/>'),star:Ii('<path class="f" d="M12 2.500l2.900 6.300 6.900.8-5.100 4.700 1.400 6.800L12 17.700 5.900 21.100l1.400-6.800L2.200 9.600l6.900-.8z"/>')},Kd=[["#b7472f",'<rect x="6" y="14" width="28" height="15" rx="3"/><path d="M9 18h6v5H9zM17 18h6v5h-6zM25 18h6v5h-6z" class="p"/><circle cx="13" cy="30" r="3" class="d"/><circle cx="28" cy="30" r="3" class="d"/>'],["#d08a2c",'<path d="M10 32c-1-9 3-13 4-20l4 3h5l4-3c1 8 5 11 4 20z"/><path d="M31 31c5-2 4-8 2-9" class="s"/><circle cx="18" cy="19" r="1.200" class="p"/><circle cx="24" cy="19" r="1.200" class="p"/>'],["#7b5a3a",'<path d="M8 24c2-8 11-12 18-8l6 1-4 3c0 8-9 12-16 8l-7 3z"/><circle cx="26" cy="18" r="1.200" class="p"/><path d="M4 33h32" class="s"/>'],["#5a6b8a",'<path d="M5 33v-6h8v-6h8v-6h8V9h6v24z"/>'],["#d4708e",'<g transform="translate(20 21)"><ellipse cy="-8" rx="5" ry="7"/><ellipse cy="-8" rx="5" ry="7" transform="rotate(72)"/><ellipse cy="-8" rx="5" ry="7" transform="rotate(144)"/><ellipse cy="-8" rx="5" ry="7" transform="rotate(216)"/><ellipse cy="-8" rx="5" ry="7" transform="rotate(288)"/><circle r="3" class="p"/></g>'],["#2d6aa0",'<path d="M11 18h18l-3 15H14zM11 18c2-9 16-9 18 0" /><path d="M20 4v7" class="s"/>'],["#2f7d6b",'<path d="M4 10c10 5 22 5 32 0" class="s"/><path d="M10 13l8 1-1 14H9zM22 14l8-2 1 12h-8z"/>'],["#4c8f4e",'<path d="M20 34C8 28 7 17 11 10l5 4 4-7 4 7 5-4c4 7 3 18-9 24z"/><path d="M20 34V16" class="q"/>'],["#77736c",'<rect x="6" y="26" width="28" height="7" rx="2"/><rect x="10" y="18" width="22" height="7" rx="2"/><rect x="15" y="10" width="15" height="7" rx="2"/>'],["#7a4632",'<path d="M12 14h16c7 8 5 18-1 20H13c-6-2-8-12-1-20z"/><rect x="11" y="9" width="18" height="4" rx="2"/>'],["#5f9a3e",'<path d="M20 34c-12 0-16-9-13-16 3-1 4 1 5 3-1-7 2-11 8-13 6 2 9 6 8 13 1-2 2-4 5-3 3 7-1 16-13 16z"/><path d="M20 33V14M20 26l-7-5M20 26l7-5" class="q"/>'],["#4a4f63",'<path d="M18 6h4v29h-4zM9 11h22v3H9zM12 18h16v3H12z"/><path d="M3 8c3 5 5 4 7 3M37 8c-3 5-5 4-7 3" class="s"/>'],["#1f5f7a",'<path d="M7 17l18-7 4 9-18 6z"/><path d="M19 23l-6 11M20 23l6 11" class="s"/><circle cx="31" cy="12" r="3"/>'],["#c89a3a",'<path d="M18 16h4v19h-4zM7 19h26v3H7z"/><path d="M8 13h24l-6-3-2-5h-8l-2 5z"/><circle cx="20" cy="16" r="4"/>'],["#3a8a72",'<path d="M20 22L35 16c3 9-5 16-15 16S2 25 5 16z"/><path d="M20 16c-4-3-4-8 0-11 4 3 4 8 0 11z" class="p"/>'],["#5a8db5",'<circle cx="20" cy="26" r="9"/><circle cx="20" cy="13" r="6"/><circle cx="18" cy="12" r="1" class="p"/><circle cx="22.500" cy="12" r="1" class="p"/><path d="M11 23L4 18M29 23l7-5" class="s"/>']],E_=(s,t,e)=>{let n=Ut("st"+(t?"":" no"));return n.innerHTML=`<i style="--c:${Kd[s][0]}">${t?Ii(Kd[s][1],"0 0 40 40"):""}</i>`,n.append(Ut("","span",t?e:"?")),n},Zd=s=>{let t=Ut("stars");for(let e of s){let n=Ut(e?"on":"","i");n.innerHTML=es.star,t.append(n)}return t},Ua=class{constructor(t){this.root=t,this.touch=matchMedia("(pointer:coarse)").matches;let e=(a,c=t,l="div",h)=>{let f=Ut(a,l,h);return c.append(f),f},n=this.hud=e("hud");n.hidden=!0;let i=e("row",n);this.count=e("count",i),this.count.append(this.cn=Ut("","b"),Ut("","span",et.left));let r=this.mid=e("midc",i);this.plate=e("plate",r),this.ar=e("ar",this.plate,"i"),this.ar.innerHTML=es.arrow,this.pa=e("pa",this.plate,"b"),this.pd=e("pd",this.plate,"span"),this.comp=e("comp",r),this.dots=Array.from({length:16},()=>{let a=e("dot",this.comp,"i");return a.hidden=!0,a});let o=e("tools",i);this.bm=ge("map","","ic"),this.bm.innerHTML=es.map,this.bm.setAttribute("aria-label",et.map),this.bp=ge("pause","","ic"),this.bp.innerHTML=es.pause,this.bp.setAttribute("aria-label",et.pause),o.append(this.bm,this.bp),this.gauges=e("gauges",n),this.gf=this.gauge(et.frag,"f"),this.gw=this.gauge(et.wet,"w"),this.gt=this.gauge("","t"),this.cmb=e("cmb",n),this.cmb.innerHTML=`<i></i><b></b><span>${et.combo}</span>`,this.cb=this.cmb.children[1],this.ci=this.cmb.children[0],this.cmb.hidden=!0,this.pops=e("pops",n),this.pops.setAttribute("aria-live","polite"),this.aimE=e("aim",n),this.aimE.innerHTML='<i class="in"></i><i class="out"></i>',this.aimO=this.aimE.children[1],this.aimE.hidden=!0,this.co=e("coach",n),this.co.hidden=!0,this.to=e("toast",n),this.to.hidden=!0,this.le=e("letter",n),this.le.hidden=!0,this.stk=e("stick",n),this.kn=e("",this.stk,"i"),this.tb=ge("","","throw"),this.tb.innerHTML=es.throw+`<span>${et.throw}</span>`,this.sb=ge("","","slide"),this.sb.innerHTML=es.slide+`<span>${et.slide}</span>`,n.append(this.sb,this.tb),this.fi=e("finl",t),this.fi.hidden=!0,this.page=e("page",t),this.page.hidden=!0,t.addEventListener("click",a=>{let c=a.target.closest("[data-id]");c?.dataset.id&&!c.disabled&&this.act(c.dataset.id)}),this.k={}}gauge(t,e){let n=Ut("g "+e);return n.append(Ut("","span",t),Ut("","i")),n.hidden=!0,this.gauges.append(n),n}bind(t){this.g=t;let e=(n,i)=>{let r=o=>{t.btn[i]=!1,n.classList.remove("on")};n.addEventListener("pointerdown",o=>{o.preventDefault();try{n.setPointerCapture(o.pointerId)}catch{}t.btn[i]=!0,n.classList.add("on")});for(let o of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(o,r)};e(this.tb,"throw"),e(this.sb,"slide")}setTouch(t){this.touch!==t&&(this.touch=t,this.root.classList.toggle("mouse",!t))}act(t){let e=this.g,[n,i]=t.split(":"),r=e.store.data;if(["begin","start","resume","buy","bike","color"].includes(n)||e.sfx("tap",.6),n==="start"){let o=r.part;e.brief(o&&o.k==="daily"?"daily":r.day<Je?r.day:"daily")}else n==="begin"?e.begin():n==="day"?e.brief(+i):n==="daily"?e.brief("daily"):n==="free"?e.brief("free"):n==="home"?e.title():n==="next"?r.day>=Je&&e.di===Je-1&&!this.ended?(this.ended=1,this.ending()):r.day<Je?e.brief(r.day):e.title():n==="again"?e.brief(e.di):n==="garage"?e.shop():n==="book"?this.book(r):n==="days"?this.days(r):n==="pause"||n==="map"?e.pause():n==="resume"?e.resume():n==="recover"?(e.bike.recover(),e.snapCam(),e.resume()):n==="quit"?e.quit():n==="buy"||n==="bike"||n==="color"?e.buy(n,i):n==="reset"?this.ask():n==="wipe"&&(e.store.reset(),e.rebuild(),e.title())}show(t,e=""){this.page.className="page "+e,this.page.replaceChildren(t),this.page.hidden=!1,this.hud.hidden=!0,this.fi.hidden=!0}loading(t){this.show(Ut("load","p",t),"dimless")}title(t){let e=Ut("tt"),n=Ut("sign"),i=Ut("low");n.append(Ut("po","span",et.post),Ut("","h1",et.title),Ut("tag","p",et.tagline));let r=t.day||t.part,o=Ut("menu"),a=t.part,c=ge("start",a&&(a.k==="daily"||+a.k===t.day)&&a.d.length?et.resume2:t.day>=Je?et.daily:t.day?et.cont(t.day+1):et.start,"b go");if(c.dataset.poglCard="start",o.append(c),r){let l=Ut("grid");l.append(ge("garage",et.garage),ge("days",et.days),ge("book",et.book));let h=ge("free",et.free);t.day>=2&&l.append(h),t.day>=3&&t.day<Je&&l.append(ge("daily",et.daily)),o.append(l),i.append(Ut("meta","p",`${this.g.store.rank()} · ${et.won(t.money)} · ${et.sum(t.total)}`))}else this.touch||i.append(Ut("meta","p",et.keys));i.prepend(o),e.append(n,i),this.show(e,"title"),this.tkey=0}goals(t){let e=Ut("goals","ul");for(let n of[et.all,et.par(t.par),et.goal[t.goal[0]](t.goal[1])]){let i=Ut("","li");i.innerHTML=es.star,i.append(Ut("","span",n)),e.append(i)}return e}sheet(t,e,n=""){let i=Ut("sheet "+n),r=Ut("head");e&&r.append(Ut("sm","p",e)),r.append(Ut("","h2",t));let o=Ut("body"),a=Ut("foot");return i.append(r,o,a),{s:i,b:o,f:a}}brief(t,e){let n=t==="daily"?12:t==="free"?13:t,{s:i,b:r,f:o}=this.sheet(et.dayNames[n],n<12?et.day(t+1):et.post,"card");if(r.append(Ut("say","p",et.dayText[n])),et.rule[n]){let a=Ut("rule");a.append(Ut("","b",et.newRule),Ut("","p",et.rule[n])),r.append(a)}e.stops.length&&r.append(this.goals(e)),o.append(ge("home",et.back),ge("begin",et.go,"b go")),this.show(i,"mid")}play(t){this.page.hidden=!0,this.hud.hidden=!1,this.fi.hidden=!0,this.to.hidden=this.le.hidden=!0,this.k={},this.pops.replaceChildren(),this.root.classList.toggle("mouse",!this.touch),this.count.hidden=!t.day.stops.length,this.ended=0,this.mov=0}pause(t){let{s:e,b:n,f:i}=this.sheet(et.pauseT,t.day.stops.length?et.dayNames[t.di==="daily"?12:t.di]:et.dayNames[13],"map");n.append(this.map(t)),this.touch||n.append(Ut("keys","p",et.keys)),i.append(ge("quit",et.quit),ge("recover",et.recover),ge("resume",et.resume,"b go")),this.show(e,"mid")}map(t){let i=Ut("mapc","canvas");i.width=i.height=640;let r=i.getContext("2d"),o=(u,d)=>[(u+131)/(2*131)*640,(d+131)/(2*131)*640],a=t.T,c=t.store.data;r.fillStyle="#efe0bd",r.fillRect(0,0,640,640),r.lineJoin=r.lineCap="round";for(let[u,d]of[["#a98f62",5],["#fffaf0",0]])for(let g of a.list){r.beginPath();for(let x=0;x<g.n;x+=2)r[x?"lineTo":"moveTo"](...o(g.x[x],g.z[x]));r.strokeStyle=g.kind==="dirt"&&!d?"#e0c08c":u,r.lineWidth=Math.max(3,g.hw*2*640/262*.8)+d,r.stroke()}for(let u of a.houses){r.save(),r.translate(...o(u.x,u.z)),r.rotate(-u.yaw);let d=u.hw*640/262,g=u.hd*640/262;r.fillStyle=c.seen[u.id]?"#c8553d":"#dcc9a0",r.strokeStyle=c.seen[u.id]?"#7d2f20":"#b79f70",r.lineWidth=1.5,r.fillRect(-d,-g,d*2,g*2),r.strokeRect(-d,-g,d*2,g*2),r.restore()}r.font='700 21px "Apple SD Gothic Neo","Noto Sans KR",sans-serif',r.textAlign="center",r.textBaseline="middle",r.lineWidth=5;let l=(u,d,g,x)=>{[d,g]=o(d,g),d=qd(d,50,590),g=qd(g,16,624),r.strokeStyle="#fff8e8",r.strokeText(u,d,g),r.fillStyle=x,r.fillText(u,d,g)};for(let u of["M","A1","A2","B1","B2","C1","R","O"]){let d=a.paths[u],g=d.n*(u==="M"?.43:u==="A2"||u==="B1"?.3:.55)|0;l(et.paths[u],d.x[g],d.z[g],"#1f3a63")}for(let u of an)["well","church","lookout","temple","lake","shrine"].includes(u.id)&&l(et.spots[u.id],u.x,u.z,"#8a3a26");for(let u of t.stops){if(u.done||!u.open||u.k==="X"&&!t.hint)continue;let[d,g]=o(u.x,u.z);r.fillStyle={T:"#c8352b",D:"#2f8a57",R:"#2d6aa0"}[u.k]||"#fff",r.strokeStyle="#c8352b",r.lineWidth=3,r.fillRect(d-11,g-8,22,16),r.strokeRect(d-11,g-8,22,16),r.beginPath(),r.moveTo(d-11,g-8),r.lineTo(d,g+2),r.lineTo(d+11,g-8),r.stroke()}let[h,f]=o(t.bike.x,t.bike.z);return r.save(),r.translate(h,f),r.rotate(Math.PI-t.bike.yaw),r.fillStyle="#1f3a63",r.strokeStyle="#fff",r.lineWidth=4,r.beginPath(),r.moveTo(0,-17),r.lineTo(12,13),r.lineTo(0,6),r.lineTo(-12,13),r.closePath(),r.stroke(),r.fill(),r.restore(),i}fin(t){this.hud.hidden=!0,this.fi.textContent=t,this.fi.hidden=!1}done(t,e,n,i){let r=t.di==="daily"?12:t.di,o=t.g,{s:a,b:c,f:l}=this.sheet(et.doneT,et.dayNames[r],"done");c.append(Zd(e));let h=this.goals(t.day);[...h.children].forEach((g,x)=>g.classList.toggle("on",!!e[x])),n&&c.append(Ut("up","p",et.rankUp(n))),c.append(h);let f=et.lines[t.di],u=f?t.stops.filter(g=>f[g.i]).slice(-3):[];for(let g of u){let x=Ut("note");x.append(Ut("","small",g.who?et.who[g.who]:g.addr),Ut("","p",f[g.i])),c.append(x)}let d=Ut("rows","dl");for(let[g,x]of[[et.pay,et.won(o.pay)],[et.time,et.clock(o.t)],[et.best,o.best],[et.perfect,o.perfect],[et.score,o.score]])d.append(Ut("","dt",g),Ut("","dd",x));c.append(d),t.day.wet&&o.wet>5&&c.append(Ut("dim","p",et.wetCut)),l.append(ge("again",et.again),ge("garage",et.garage),ge(t.di==="daily"?"home":"next",t.di==="daily"||t.store.data.day>=Je&&t.di!==Je-1?et.home:et.next,"b go")),this.show(a,"mid")}ending(){let{s:t,b:e,f:n}=this.sheet(et.dayNames[11],et.post,"card");for(let i of et.ending)e.append(Ut("say","p",i));n.append(ge("home",et.home,"b go")),this.show(t,"mid")}ask(){let{s:t,b:e,f:n}=this.sheet(et.restart,"","card");e.append(Ut("say","p",et.restartAsk)),n.append(ge("wipe",et.yes),ge("home",et.no,"b go")),this.show(t,"mid")}days(t){let{s:e,b:n,f:i}=this.sheet(et.days,et.sum(t.total),"list");qr.forEach((r,o)=>{let a=ge("day:"+o,"","dayb");a.disabled=o>t.day,a.append(Ut("n","b",o+1),Ut("","span",o>t.day?"":et.dayNames[o])),o<t.day&&a.append(Zd([0,1,2].map(c=>c<t.stars[o]))),n.append(a)}),i.append(ge("reset",et.restart),ge("home",et.close,"b go")),this.show(e,"mid")}book(t){let e=t.stamps.reduce((a,c)=>a+c,0),{s:n,b:i,f:r}=this.sheet(et.book,et.stampT(e),"album");i.append(Ut("dim","p",et.stampHint));let o=Ut("album");hi.forEach((a,c)=>o.append(E_(c,t.stamps[c],et.stamps[c]))),i.append(o),r.append(ge("home",et.close,"b go")),this.show(n,"mid")}shop(t){let e=t.store.data,n=this.page.querySelector(".shop .body")?.scrollTop||0,{s:i,b:r,f:o}=this.sheet(et.garage,`${et.have} ${et.won(e.money)}`,"shop"),a=(l,h,f,u,d,g,x)=>{let p=ge(l,"","item");p.disabled=d;let m=Ut("t");if(m.append(Ut("","b",h),Ut("","small",f)),x){let y=Ut("pips","i");for(let v=0;v<x;v++)y.append(Ut(v<g?"on":"","u"));m.append(y)}p.append(m,Ut("pr","span",u)),r.append(p)};r.append(Ut("","h3",et.bikesT)),et.bikes.forEach((l,h)=>{let f=e.own>h||h<=e.own;a("bike:"+h,l[0],l[1],e.bike===h?et.ride:f?et.use:et.won(Hn.bike[h]),e.bike===h||!f&&(e.money<Hn.bike[h]||h>e.own+1))}),r.append(Ut("","h3",et.partsT));for(let l in et.parts){let h=e.up[l],f=Hn[l][h];a("buy:"+l,et.parts[l][0],et.parts[l][1],f==null?et.full:et.won(f),f==null||e.money<f,h,Hn[l].length)}r.append(Ut("","h3",et.paint));let c=Ut("cols");Kh.forEach((l,h)=>{let f=ge("color:"+h,"","col"+(e.color===h?" on":""));f.style.background=`linear-gradient(135deg,${l[0]} 60%,${l[1]} 60%)`,f.setAttribute("aria-label",`${et.paint} ${h+1}`),c.append(f)}),r.append(c),o.append(ge("home",et.home),ge("next2",e.day<Je?et.cont(e.day+1):et.daily,"b go")),o.lastChild.dataset.id="start",this.show(i,"shopp"),r.scrollTop=n}pop(t,e,n){let i=Ut("pop"+(n?" big":e?"":" bad"));for(i.append(Ut("","b",t)),e&&i.append(Ut("","span","+"+e)),this.pops.append(i);this.pops.children.length>2;)this.pops.firstChild.remove();setTimeout(()=>i.remove(),1300)}combo(t){t<2||(this.cmb.hidden=!1,this.cb.textContent=t,this.cmb.classList.remove("hit"),this.cmb.offsetWidth,this.cmb.classList.add("hit"))}comboEnd(t){this.toast(et.comboEnd(t),"hint")}toast(t,e=""){t&&(this.to.textContent=t,this.to.className="toast "+e,this.to.hidden=!1,clearTimeout(this.tt),this.tt=setTimeout(()=>{this.to.hidden=!0},2600))}line(t,e){let n=this.le;n.replaceChildren(),e&&n.append(Ut("","small",e)),n.append(Ut("","p",t)),n.className="letter",n.hidden=!1,clearTimeout(this.lt),this.lt=setTimeout(()=>{n.hidden=!0},4600)}say(t,e){this.line(e,t),this.le.classList.add("say"),clearTimeout(this.lt),this.lt=setTimeout(()=>{this.le.hidden=!0},8e3)}shake(){let t=this.gf;t.classList.remove("sh"),t.offsetWidth,t.classList.add("sh")}set(t,e,n){this.k[t]!==e&&(this.k[t]=e,n(e))}bar(t,e,n){let i=e!=null;this.set(t.className[2]+"h",i,()=>{t.hidden=!i}),i&&(this.set(t.className[2]+"v",Math.round(e*60),()=>{t.lastChild.style.setProperty("--v",e),t.classList.toggle("low",e<.3)}),n!=null&&this.set(t.className[2]+"l",n,()=>{t.firstChild.textContent=n}))}frame(t,e){if(t.state!=="play")return;let n=t.bike,i=t.G,r=t.cam,o=t.day;this.set("n",t.left(),u=>{this.cn.textContent=u});let a=!i;if(this.set("pl",a,()=>{this.mid.hidden=a}),i){let u=i.k==="X"&&!t.hint,d=Math.hypot(i.x-n.x,i.z-n.z);this.set("pa",u?et.xaddr:i.addr,p=>{this.pa.textContent=p}),this.set("pd",et.m(Math.round(d/2)*2),p=>{this.pd.textContent=p}),this.set("kind",i.k,p=>{this.plate.dataset.k=p});let g=Yd(Math.atan2(i.x-n.x,i.z-n.z)-r.yaw);this.set("ar",Math.round(-g*30),()=>{this.ar.style.transform=`rotate(${-g}rad)`});let x=0;for(let p of t.stops){if(p.done||!p.open||x>15||p.k==="X"&&!t.hint)continue;let m=this.dots[x],y=-Yd(Math.atan2(p.x-n.x,p.z-n.z)-r.yaw)/1.5,v=Math.abs(y)<1;if(m.hidden===v&&(m.hidden=!v),v){m.style.transform=`translateX(${(y*50*this.comp.offsetWidth/100).toFixed(1)}px)`;let M="dot k"+p.k+(p===i?" now":"");m.className!==M&&(m.className=M)}x++}for(;x<16;x++)this.dots[x].hidden||(this.dots[x].hidden=!0)}this.bar(this.gf,o.frag?t.g.frag/100:null),this.bar(this.gw,o.wet?1-t.g.wet/100:null);let c=null;for(let u of t.stops)u.lim&&u.open&&!u.done&&u.tl>0&&(!c||u.tl<c.tl)&&(c=u);this.bar(this.gt,c?c.tl/c.lim:null,c?et.sec(Math.ceil(c.tl)):null);let l=t.g.combo;this.set("cmb",l>1,u=>{this.cmb.hidden=!u}),l>1&&this.set("ct",Math.round(t.g.ct/t.range()*72),u=>{this.ci.style.setProperty("--v",u/72)});let h=t.aim&&t.hold>.03?t.aim:null;if(this.set("aim",!!h,u=>{this.aimE.hidden=!u}),h){jh.set(h.x,h.y,h.z).project(t.camera),this.aimE.style.transform=`translate(${((jh.x+1)/2*innerWidth).toFixed(1)}px,${((1-jh.y)/2*innerHeight).toFixed(1)}px)`,this.aimO.style.transform=`scale(${(t.r/.26).toFixed(3)})`;let u=t.r<.26?"p":t.r<.7?"o":"x";this.set("aq",u,()=>{this.aimE.className="aim "+u})}let f=t.stick;if(this.set("st",f.on?`${f.x.toFixed(2)},${f.y.toFixed(2)},${f.ox},${f.oy}`:"",u=>{this.stk.classList.toggle("on",f.on),f.on?this.stk.style.transform=`translate(${f.ox-64}px,${f.oy-64}px)`:this.stk.style.transform="",this.kn.style.transform=`translate(${f.on?f.x*40:0}px,${f.on?-f.y*40:0}px)`}),t.tut){Math.abs(n.v)>3&&(this.mov+=e);let d=t.tut===1?this.mov<1.6?"ride":t.aim?"rel":"aim":t.tut===2?"chain":t.tut===3?"drift":"";this.set("co",d+this.touch,()=>{this.co.hidden=!d,d&&(this.co.textContent=et.coach[d][this.touch?0:1])}),this.set("hi",d==="aim"||d==="rel",g=>this.tb.classList.toggle("hint",g))}else this.set("co","",()=>{this.co.hidden=!0,this.tb.classList.remove("hint")})}};var ln=globalThis.pogl,zn=ln?.performance,nr=ln?.kit,Dn=document.getElementById("game"),Jd=document.getElementById("shade"),Vn=new Ua(document.getElementById("ui"));document.title=et.title;Dn.setAttribute("aria-label",et.title);Vn.loading(et.loading);var R_=(s,t)=>ln?.asset?.(s)||`assets/${s}.${t}`,$r=new Map,er={},C_={play(s,t=1){if(ln?.audio)ln.audio.play(s,{volume:t,loop:!1});else{let e=er[s]??(er[s]=[]),n=e.find(i=>i.paused||i.ended);if(!n){if(e.length>1)return;e.push(n=new Audio(`assets/${s}.wav`))}n.volume=Math.min(1,t),n.play().catch(()=>{})}},loop(s,t=1){var e;if(this.stop(s),ln?.audio)ln.audio.play(s,{volume:t,loop:!0}),$r.set(s,null);else{let n=er[e="~"+s]??(er[e]=new Audio(`assets/${s}.wav`));n.loop=!0,n.volume=t,n.play().catch(()=>{}),$r.set(s,n)}},rate(s,t){if(ln?.audio)ln.audio.rate?.(s,t);else{let e=$r.get(s);e&&(e.preservesPitch=!1,e.playbackRate=t)}},stop(s){ln?.audio&&ln.audio.stop(s),$r.get(s)?.pause(),$r.delete(s)}},tu=()=>({v:1,day:0,money:0,total:0,best:0,daily:0,dailyBest:0,free:0,friend:0,bike:0,own:0,color:0,stars:Array(Je).fill(0),stamps:Array(hi.length).fill(0),up:{tire:0,susp:0,brake:0,lamp:0,bag:0,screen:0},seen:{},part:null}),En=(s,t=1e9)=>Number.isInteger(s)&&s>=0?Math.min(t,s):0,P_=["t","score","best","perfect","falls","jumps","bites","wrong","late","wet","frag","miss"],I_=/^(M|A1|A2|B1|B2|C1|C2|O|R|S[1-5])$/;function L_(s){let t=tu();t.day=En(s.day,Je);for(let n of["money","total","best","daily","dailyBest","free"])t[n]=En(s[n]);t.friend=En(s.friend,1),t.own=En(s.own,2),t.bike=En(s.bike,t.own),t.color=En(s.color,6);for(let[n,i]of[["stars",3],["stamps",1]])t[n]=t[n].map((r,o)=>En(s[n]?.[o],i));for(let n in t.up)t.up[n]=En(s.up?.[n],Hn[n].length);if(s.seen&&typeof s.seen=="object")for(let n in s.seen)+n>=0&&+n<219&&(t.seen[+n]=1);let e=s.part;if(e&&typeof e.k=="string"&&(e.k==="daily"||+e.k>=0&&+e.k<=Math.min(Je-1,t.day))&&Array.isArray(e.d)&&I_.test(e.p)){t.part={k:e.k,d:[...new Set(e.d.filter(n=>Number.isInteger(n)&&n>=0&&n<40))],p:e.p,i:En(e.i,2e3),dir:e.dir<0?-1:1,fr:En(e.fr,1),dy:En(e.dy)};for(let n of P_)t.part[n]=n==="frag"&&!Number.isInteger(e.frag)?100:En(e[n],n==="frag"||n==="wet"?100:1e7)}return t}var Qh=!1,eu=!1,$d=0,Jr=!1,jr={data:tu(),async load(){if(!ln?.load)return!0;try{let s=await ln.load();if(eu)return s==null&&(Qh=!0,this.write()),!1;Qh=!0,s&&s.v===1&&(this.data=L_(s))}catch(s){console.warn("load",s)}return!0},write(){Qh&&Promise.resolve(ln.save(this.data)).catch(s=>console.warn("save",s))},reset(){this.data=tu(),this.write()},rank(){let s=this.data.day;return et.ranks[s>=12?4:s>=9?3:s>=6?2:s>=2?1:0]},start(){Jr&&this.submit(),nr?.score?.start(),Jr=!0,$d=0},point(s){Jr||this.start(),$d+=s,nr?.score?.add(s,"day")},submit(){Jr&&nr?.score?.end(),Jr=!1},stage(s){zn?.reportStage?.(s)}};async function N_(){let s=matchMedia("(pointer:coarse)").matches,t=new Zo({canvas:Dn,antialias:!0,powerPreference:"high-performance"});t.toneMapping=zr;let e=new Pe(62,1,.1,900),n=()=>{t.setPixelRatio(Math.min(devicePixelRatio,s?1.5:2)),t.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix()},i=null;if(zn)try{i=zn.fitRenderer(t,e),zn.registerSurface(Dn,{kind:"webgl2",resize:i,dispose:()=>t.dispose()})}catch(A){console.warn(A),i=null}i||(n(),addEventListener("resize",n)),jr.stage("assets");let r=jr.load(),o=Ud(A=>R_(A,"glb")),a=Promise.race([r.then(()=>!0),new Promise(A=>setTimeout(A,4e3,!1))]),c=await o;jr.stage("graphics");let l=gd(),h=wd(t,s,l,Sd(c,l)),f=await a,u=new La({W:h,models:c,camera:e,renderer:t,ui:Vn,audio:C_,store:jr,low:s});Vn.bind(u),nr?.bind?.(Dn);let d=()=>{t.toneMappingExposure=nr?.value?.("light","exposure",.8)??.8};d(),nr?.onValue?.(d);let g=u.stick,x=null,p=null,m=A=>{let C=(A.clientX-g.ox)/52,F=(g.oy-A.clientY)/52,D=Math.max(1,Math.hypot(C,F));g.x=C/D,g.y=F/D},y=A=>{A.pointerId===x&&(x=null,g.on=!1,g.x=g.y=0),A.pointerId===p&&(p=null,u.btn.throw=u.keys.Mouse=!1,Vn.tb.classList.remove("on"))};Dn.addEventListener("pointerdown",A=>{if(u.state!=="play")return;Dn.focus({preventScroll:!0});let C=A.pointerType==="mouse";Vn.setTouch(!C);try{Dn.setPointerCapture(A.pointerId)}catch{}C?(p=A.pointerId,u.keys.Mouse=!0):x===null&&A.clientX<innerWidth*.55?(x=A.pointerId,g.ox=Math.max(70,Math.min(innerWidth*.5,A.clientX)),g.oy=Math.min(innerHeight-74,A.clientY),g.on=!0,m(A)):p===null&&(p=A.pointerId,u.btn.throw=!0,Vn.tb.classList.add("on")),A.preventDefault()}),Dn.addEventListener("pointermove",A=>{A.pointerId===x&&m(A)});for(let A of["pointerup","pointercancel","lostpointercapture"])Dn.addEventListener(A,y);let v=/^(Key[WASD]|Arrow|Space|Shift)/;addEventListener("keydown",A=>{if(A.metaKey||A.ctrlKey||A.altKey)return;let C=A.code,F=u.state;if(F==="play")v.test(C)?(u.keys[C]=!0,Vn.setTouch(!1),A.preventDefault()):!A.repeat&&["Escape","KeyP","KeyM"].includes(C)?u.pause():!A.repeat&&C==="KeyR"&&(u.bike.recover(),u.snapCam());else if(F==="pause"&&!A.repeat&&["Escape","KeyP","KeyM"].includes(C))u.resume();else if(!A.repeat&&["Enter","Space"].includes(C)&&document.activeElement?.tagName!=="BUTTON"){let D=Vn.page.hidden?null:Vn.page.querySelector(".go");D&&(D.click(),A.preventDefault())}}),addEventListener("keyup",A=>{u.keys[A.code]=!1}),addEventListener("blur",()=>{u.keys={},u.btn.throw=u.btn.slide=g.on=!1,x=p=null}),document.addEventListener("contextmenu",A=>A.preventDefault()),document.addEventListener("visibilitychange",()=>{document.hidden&&u.state==="play"&&u.pause()}),u.rebuild(),u.title();let M=u.begin.bind(u);u.begin=()=>{eu=!0,M()},f||r.then(A=>{!A||eu||u.state!=="title"||(u.rebuild(),u.title())}),u.update(.016);let L=[];h.scene.traverse(A=>{A.visible||(L.push(A),A.visible=!0)}),zn&&zn.warm(t,h.scene,e),t.render(h.scene,e),L.forEach(A=>{A.visible=!1}),t.render(h.scene,e),Jd.style.opacity=0,zn?.reportPlayable();let _=1,w=!1,R=!1;zn?.onLifecycle?.(({active:A})=>{R=!A,R&&u.state==="play"&&u.pause()}),Dn.addEventListener("webglcontextlost",A=>{A.preventDefault(),w=!0}),Dn.addEventListener("webglcontextrestored",()=>{w=!1});let k=new Nt,b=A=>{if(!w&&!R)for(let C=0;C<_;C++)S.bot?.(u,A),u.update(Math.min(A>0?A:0,.05))},T=()=>{w||(h.setPx(t.getDrawingBufferSize(k).y),t.render(h.scene,e))},S={game:u,W:h,renderer:t,camera:e,store:jr,bot:null,set speed(A){_=A}};if(zn)zn.createLoop({adaptiveRender:!0,update:b,render:T});else{let A=performance.now(),C=F=>{b((F-A)/1e3),A=F,T(),requestAnimationFrame(C)};requestAnimationFrame(C)}globalThis.__show?.(S),/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(globalThis.__game=S)}N_().catch(s=>{console.error(s),Vn.loading(et.failed),Jd.style.opacity=0,zn?.reportFailure?.("graphics","BOOT_FAILED",{fatal:!0})});var Qd=document.getElementById("ui"),jd=()=>Qd.querySelector('[data-id="start"]')?(setTimeout(_u,300),!0):!1;if(!jd()){let s=new MutationObserver(()=>{jd()&&s.disconnect()});s.observe(Qd,{childList:!0,subtree:!0})}self!==top&&document.documentElement.classList.add("framed");})();
