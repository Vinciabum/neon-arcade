/* Granite Wall Climber, (c) just1game.com. Includes three.js r169, (c) 2010-2024 three.js authors, MIT License: granite-wall-climber/three-LICENSE.txt */
(()=>{var Da="granite-wall-climber/",Oh="granite-wall-climber-save",kh=s=>Uint8Array.from(atob(s),t=>t.charCodeAt(0)),Pa={},yd=s=>{let t=globalThis.GWC_ASSETS?.[s];return t?(Pa[s]||(Pa[s]=URL.createObjectURL(new Blob([kh(t[1])],{type:t[0]})),t[1]=null),Pa[s]):null},Bh="granite-wall-climber-mute",zh=s=>{try{return localStorage.getItem(s)}catch{return null}},Hh=(s,t)=>{try{return localStorage.setItem(s,t),!0}catch{return!1}},hn=null,ms=null,$i=zh(Bh)==="1",Fh=!1,Ua={},ri=new Map;function qr(){if(!hn){let s=globalThis.AudioContext||globalThis.webkitAudioContext;if(!s||navigator.userActivation?.hasBeenActive===!1)return null;hn=new s,ms=hn.createGain(),ms.gain.value=$i?0:1,ms.connect(hn.destination)}if(hn.state!=="running"&&!document.hidden&&hn.resume().catch(()=>{}),globalThis.GWC_SOUNDS)for(let s in GWC_SOUNDS){let t=GWC_SOUNDS[s];t&&(GWC_SOUNDS[s]=null,hn.decodeAudioData(kh(t).buffer,e=>{Ua[s]=e;let n=ri.get(s);n&&!n.src&&Vh(s,n)},()=>{}))}return hn}function Vh(s,t){let e=hn.createBufferSource(),n=hn.createGain();e.buffer=Ua[s],e.loop=t.loop,n.gain.value=t.volume,e.connect(n),n.connect(ms),e.start(),t.src=e,t.loop||(e.onended=()=>{ri.get(s)===t&&ri.delete(s)})}var La={},vd=s=>{if(La[s])return;La[s]=!0;let t=document.createElement("script");t.src=Da+"loop-"+s+".js",t.onload=()=>{hn&&qr()},t.onerror=()=>{La[s]=!1,t.remove()},document.head.append(t)},Gh={play(s,{volume:t=1,loop:e=!1}={}){if(e&&vd(s),!qr()){e&&ri.set(s,{volume:t,loop:e,src:null});return}e&&Gh.stop(s);let n={volume:t,loop:e,src:null};(e||!ri.get(s)?.loop)&&ri.set(s,n),Ua[s]?Vh(s,n):e||ri.delete(s)},stop(s){let t=ri.get(s);if(t){ri.delete(s);try{t.src?.stop()}catch{}}}},Xr={},Md=s=>globalThis.GWC_ASSETS?.[s]?Promise.resolve():Xr[s]||(Xr[s]=new Promise((t,e)=>{let n=document.createElement("script");n.src=Da+s+".js",n.onload=()=>t(),n.onerror=()=>{delete Xr[s],n.remove(),e(new Error("load "+s))},document.head.append(n)}));globalThis.pogl={asset:yd,need:Md,audio:Gh,load:async()=>JSON.parse(zh(Oh)||"null"),save:async s=>{Hh(Oh,JSON.stringify(s))}};var Na=document.getElementById("mute"),Wh=()=>{Na.textContent=$i?"Sound off":"Sound on",Na.setAttribute("aria-pressed",String(!$i))};Na.onclick=()=>{$i=!$i,Hh(Bh,$i?"1":"0"),ms&&(ms.gain.value=$i?0:1),Wh()};Wh();document.addEventListener("visibilitychange",()=>{hn&&(document.hidden?hn.suspend():hn.resume()).catch(()=>{})});for(let s of["pointerup","keydown"])addEventListener(s,()=>qr(),!0);function Xh(){if(Fh)return;Fh=!0;let s=document.createElement("script");s.src=Da+"sounds.js",s.onload=()=>{hn&&qr()},document.head.append(s)}if(new URLSearchParams(location.search).has("show")){document.documentElement.classList.add("show"),pogl.load=async()=>({v:1,day:12,money:0,daily:0,stars:Array(12).fill(3),dex:Array(12).fill(1),up:{shoes:1,chalk:1,tape:1,rope:2,harness:1,jacket:0,axe:1},part:null}),pogl.save=async()=>{},pogl.audio={play(){},stop(){}};for(let i of["pointerdown","pointerup","pointermove","click","keydown","keyup"])addEventListener(i,r=>{r.isTrusted&&(r.stopImmediatePropagation(),r.preventDefault())},!0);let s=document.getElementById("ui"),t=!1,e=null,n=null;new MutationObserver(()=>{s.querySelector('[data-id="start"]')&&(t=!0)}).observe(s,{childList:!0,subtree:!0}),globalThis.__show=i=>{i.bot=(r,o)=>{if(!(!t||r.state==="play"&&r.c===e)&&!(e&&r.state==="result"&&(r.idle=(r.idle||0)+o)<4)){r.idle=0,r.begin(6),e=r.c,n=r.bot=new i.Bot(e,{pace:1.1});for(let a=0;a<60*90&&e.b.C[1]<9.2&&r.state==="play";a++)r.update(1/60);n.pace=.5}}}}var Tl="169";var bd=0,qh=1,Sd=2;var cf=1,Rl=2,fi=3,ei=0,an=1,wn=2,ki=0,Ns=1,Yh=2,Kh=3,Zh=4,wd=5,os=100,Ad=101,Ed=102,Td=103,Rd=104,Cd=200,Id=201,Pd=202,Ld=203,mc=204,gc=205,Nd=206,Dd=207,Ud=208,Od=209,Fd=210,kd=211,Bd=212,zd=213,Hd=214,_c=0,xc=1,yc=2,Fs=3,vc=4,Mc=5,bc=6,Sc=7,lf=0,Vd=1,Gd=2,Bi=0,Wd=1,Xd=2,qd=3,Cl=4,Yd=5,Kd=6,Zd=7,jh="attached",jd="detached",hf=300,ks=301,Bs=302,wc=303,Ac=304,ea=306,gi=1e3,pi=1001,Er=1002,on=1003,Il=1004;var Ps=1005;var rn=1006,br=1007;var Dn=1008;var _i=1009,uf=1010,ff=1011,Tr=1012,Pl=1013,ls=1014,Yn=1015,Or=1016,Ll=1017,Nl=1018,zs=1020,df=35902,pf=1021,mf=1022,Un=1023,gf=1024,_f=1025,Ds=1026,Hs=1027,Dl=1028,Ul=1029,xf=1030,Ol=1031;var Fl=1033,Mo=33776,bo=33777,So=33778,wo=33779,Ec=35840,Tc=35841,Rc=35842,Cc=35843,Ic=36196,Pc=37492,Lc=37496,Nc=37808,Dc=37809,Uc=37810,Oc=37811,Fc=37812,kc=37813,Bc=37814,zc=37815,Hc=37816,Vc=37817,Gc=37818,Wc=37819,Xc=37820,qc=37821,Ao=36492,Yc=36494,Kc=36495,yf=36283,Zc=36284,jc=36285,Jc=36286;var Vs=2300,Gs=2301,Oa=2302,Jh=2400,$h=2401,Qh=2402,Jd=2500;var vf=0,na=1,Fr=2,$d=3200,Qd=3201;var Mf=0,tp=1,Oi="",nn="srgb",Ze="srgb-linear",kl="display-p3",ia="display-p3-linear",To="linear",Te="srgb",Ro="rec709",Co="p3";var gs=7680;var tu=519,ep=512,np=513,ip=514,bf=515,sp=516,rp=517,op=518,ap=519,$c=35044;var eu="300 es",mi=2e3,Io=2001,zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nu=1234567,Sr=Math.PI/180,Ws=180/Math.PI;function Kn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[s&255]+tn[s>>8&255]+tn[s>>16&255]+tn[s>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function sn(s,t,e){return Math.max(t,Math.min(e,s))}function Bl(s,t){return(s%t+t)%t}function cp(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function lp(s,t,e){return s!==t?(e-s)/(t-s):0}function wr(s,t,e){return(1-e)*s+e*t}function hp(s,t,e,n){return wr(s,t,1-Math.exp(-e*n))}function up(s,t=1){return t-Math.abs(Bl(s,t*2)-t)}function fp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function dp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function pp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function mp(s,t){return s+Math.random()*(t-s)}function gp(s){return s*(.5-Math.random())}function _p(s){s!==void 0&&(nu=s);let t=nu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xp(s){return s*Sr}function yp(s){return s*Ws}function vp(s){return(s&s-1)===0&&s!==0}function Mp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function bp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Sp(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*p,a*l);break;case"YXY":s.set(c*p,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function qn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function be(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Sf={DEG2RAD:Sr,RAD2DEG:Ws,generateUUID:Kn,clamp:sn,euclideanModulo:Bl,mapLinear:cp,inverseLerp:lp,lerp:wr,damp:hp,pingpong:up,smoothstep:fp,smootherstep:dp,randInt:pp,randFloat:mp,randFloatSpread:gp,seededRandom:_p,degToRad:xp,radToDeg:yp,isPowerOfTwo:vp,ceilPowerOfTwo:Mp,floorPowerOfTwo:bp,setQuaternionFromProperEuler:Sp,normalize:be,denormalize:qn},ie=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],_=i[0],d=i[3],m=i[6],y=i[1],v=i[4],M=i[7],T=i[2],E=i[5],w=i[8];return r[0]=o*_+a*y+c*T,r[3]=o*d+a*v+c*E,r[6]=o*m+a*M+c*w,r[1]=l*_+h*y+u*T,r[4]=l*d+h*v+u*E,r[7]=l*m+h*M+u*w,r[2]=f*_+p*y+g*T,r[5]=f*d+p*v+g*E,r[8]=f*m+p*M+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,g=e*u+n*f+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(i*l-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=f*_,t[4]=(h*e-i*c)*_,t[5]=(i*r-a*e)*_,t[6]=p*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fa.makeScale(t,e)),this}rotate(t){return this.premultiply(Fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fa=new Zt;function wf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Rr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function wp(){let s=Rr("canvas");return s.style.display="block",s}var iu={};function Eo(s){s in iu||(iu[s]=!0,console.warn(s))}function Ap(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ep(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Tp(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var su=new Zt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ru=new Zt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),fr={[Ze]:{transfer:To,primaries:Ro,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[nn]:{transfer:Te,primaries:Ro,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[ia]:{transfer:To,primaries:Co,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(ru),fromReference:s=>s.applyMatrix3(su)},[kl]:{transfer:Te,primaries:Co,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(ru),fromReference:s=>s.applyMatrix3(su).convertLinearToSRGB()}},Rp=new Set([Ze,ia]),pe={enabled:!0,_workingColorSpace:Ze,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Rp.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=fr[t].toReference,i=fr[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return fr[s].primaries},getTransfer:function(s){return s===Oi?To:fr[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(fr[t].luminanceCoefficients)}};function Us(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ka(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var _s,Qc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{_s===void 0&&(_s=Rr("canvas")),_s.width=t.width,_s.height=t.height;let n=_s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=_s}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Us(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Us(e[n]/255)*255):e[n]=Us(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cp=0,Po=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Kn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ba(i[o].image)):r.push(Ba(i[o]))}else r=Ba(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ba(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Qc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ip=0,Je=class s extends zi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=pi,i=pi,r=rn,o=Dn,a=Un,c=_i,l=s.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Kn(),this.name="",this.source=new Po(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gi:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case Er:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gi:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case Er:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=hf;Je.DEFAULT_ANISOTROPY=1;var _e=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],_=c[2],d=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+d)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,M=(p+1)/2,T=(m+1)/2,E=(h+f)/4,w=(u+_)/4,I=(g+d)/4;return v>M&&v>T?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=E/n,r=w/n):M>T?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=E/i,r=I/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=w/r,i=I/r),this.set(n,i,r,e),this}let y=Math.sqrt((d-g)*(d-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(d-g)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends zi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Je(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Po(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Lo=class extends Je{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends Je{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ke=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==p||h!==g){let d=1-a,m=c*f+l*p+h*g+u*_,y=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let T=Math.sqrt(v),E=Math.atan2(T,m*y);d=Math.sin(d*E)/T,a=Math.sin(a*E)/T}let M=a*y;if(c=c*d+f*M,l=l*d+p*M,h=h*d+g*M,u=u*d+_*M,d===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*p-l*f,t[e+1]=c*g+h*f+l*u-a*p,t[e+2]=l*g+h*p+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),p=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-i)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(sn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return za.copy(this).projectOnVector(t),this.sub(za)}reflect(t){return this.sub(za.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},za=new D,ou=new Ke,On=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yr.copy(n.boundingBox)),Yr.applyMatrix4(t.matrixWorld),this.union(Yr)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dr),Kr.subVectors(this.max,dr),xs.subVectors(t.a,dr),ys.subVectors(t.b,dr),vs.subVectors(t.c,dr),Ii.subVectors(ys,xs),Pi.subVectors(vs,ys),Qi.subVectors(xs,vs);let e=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-Qi.z,Qi.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,Qi.z,0,-Qi.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-Qi.y,Qi.x,0];return!Ha(e,xs,ys,vs,Kr)||(e=[1,0,0,0,1,0,0,0,1],!Ha(e,xs,ys,vs,Kr))?!1:(Zr.crossVectors(Ii,Pi),e=[Zr.x,Zr.y,Zr.z],Ha(e,xs,ys,vs,Kr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},oi=[new D,new D,new D,new D,new D,new D,new D,new D],Gn=new D,Yr=new On,xs=new D,ys=new D,vs=new D,Ii=new D,Pi=new D,Qi=new D,dr=new D,Kr=new D,Zr=new D,ts=new D;function Ha(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ts.fromArray(s,r);let a=i.x*Math.abs(ts.x)+i.y*Math.abs(ts.y)+i.z*Math.abs(ts.z),c=t.dot(ts),l=e.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Pp=new On,pr=new D,Va=new D,An=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(pr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Va.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(Va)),this.expandByPoint(pr.copy(t.center).sub(Va))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ai=new D,Ga=new D,jr=new D,Li=new D,Wa=new D,Jr=new D,Xa=new D,Xs=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ga.copy(t).add(e).multiplyScalar(.5),jr.copy(e).sub(t).normalize(),Li.copy(this.origin).sub(Ga);let r=t.distanceTo(e)*.5,o=-this.direction.dot(jr),a=Li.dot(this.direction),c=-Li.dot(jr),l=Li.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ga).addScaledVector(jr,f),p}intersectSphere(t,e){ai.subVectors(t.center,this.origin);let n=ai.dot(this.direction),i=ai.dot(ai)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,i,r){Wa.subVectors(e,t),Jr.subVectors(n,t),Xa.crossVectors(Wa,Jr);let o=this.direction.dot(Xa),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,t);let c=a*this.direction.dot(Jr.crossVectors(Li,Jr));if(c<0)return null;let l=a*this.direction.dot(Wa.cross(Li));if(l<0||c+l>o)return null;let h=-a*Li.dot(Xa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class s{constructor(t,e,n,i,r,o,a,c,l,h,u,f,p,g,_,d){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,f,p,g,_,d)}set(t,e,n,i,r,o,a,c,l,h,u,f,p,g,_,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=g,m[11]=_,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),o=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,p=c*u,g=l*h,_=l*u;e[0]=f+_*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,p=c*u,g=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,p=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lp,t,Np)}lookAt(t,e,n){let i=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ni.crossVectors(n,bn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ni.crossVectors(n,bn)),Ni.normalize(),$r.crossVectors(bn,Ni),i[0]=Ni.x,i[4]=$r.x,i[8]=bn.x,i[1]=Ni.y,i[5]=$r.y,i[9]=bn.y,i[2]=Ni.z,i[6]=$r.z,i[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],_=n[6],d=n[10],m=n[14],y=n[3],v=n[7],M=n[11],T=n[15],E=i[0],w=i[4],I=i[8],F=i[12],x=i[1],A=i[5],O=i[9],X=i[13],Y=i[2],Q=i[6],W=i[10],it=i[14],K=i[3],ft=i[7],gt=i[11],Mt=i[15];return r[0]=o*E+a*x+c*Y+l*K,r[4]=o*w+a*A+c*Q+l*ft,r[8]=o*I+a*O+c*W+l*gt,r[12]=o*F+a*X+c*it+l*Mt,r[1]=h*E+u*x+f*Y+p*K,r[5]=h*w+u*A+f*Q+p*ft,r[9]=h*I+u*O+f*W+p*gt,r[13]=h*F+u*X+f*it+p*Mt,r[2]=g*E+_*x+d*Y+m*K,r[6]=g*w+_*A+d*Q+m*ft,r[10]=g*I+_*O+d*W+m*gt,r[14]=g*F+_*X+d*it+m*Mt,r[3]=y*E+v*x+M*Y+T*K,r[7]=y*w+v*A+M*Q+T*ft,r[11]=y*I+v*O+M*W+T*gt,r[15]=y*F+v*X+M*it+T*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],_=t[7],d=t[11],m=t[15];return g*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*p-n*c*p)+_*(+e*c*p-e*l*f+r*o*f-i*o*p+i*l*h-r*c*h)+d*(+e*l*u-e*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+m*(-i*a*h-e*c*u+e*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],_=t[13],d=t[14],m=t[15],y=u*d*l-_*f*l+_*c*p-a*d*p-u*c*m+a*f*m,v=g*f*l-h*d*l-g*c*p+o*d*p+h*c*m-o*f*m,M=h*_*l-g*u*l+g*a*p-o*_*p-h*a*m+o*u*m,T=g*u*c-h*_*c-g*a*f+o*_*f+h*a*d-o*u*d,E=e*y+n*v+i*M+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return t[0]=y*w,t[1]=(_*f*r-u*d*r-_*i*p+n*d*p+u*i*m-n*f*m)*w,t[2]=(a*d*r-_*c*r+_*i*l-n*d*l-a*i*m+n*c*m)*w,t[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*p-n*c*p)*w,t[4]=v*w,t[5]=(h*d*r-g*f*r+g*i*p-e*d*p-h*i*m+e*f*m)*w,t[6]=(g*c*r-o*d*r-g*i*l+e*d*l+o*i*m-e*c*m)*w,t[7]=(o*f*r-h*c*r+h*i*l-e*f*l-o*i*p+e*c*p)*w,t[8]=M*w,t[9]=(g*u*r-h*_*r-g*n*p+e*_*p+h*n*m-e*u*m)*w,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*m+e*a*m)*w,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*p-e*a*p)*w,t[12]=T*w,t[13]=(h*_*i-g*u*i+g*n*f-e*_*f-h*n*d+e*u*d)*w,t[14]=(g*a*i-o*_*i-g*n*c+e*_*c+o*n*d-e*a*d)*w,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,g=r*u,_=o*h,d=o*u,m=a*u,y=c*l,v=c*h,M=c*u,T=n.x,E=n.y,w=n.z;return i[0]=(1-(_+m))*T,i[1]=(p+M)*T,i[2]=(g-v)*T,i[3]=0,i[4]=(p-M)*E,i[5]=(1-(f+m))*E,i[6]=(d+y)*E,i[7]=0,i[8]=(g+v)*w,i[9]=(d-y)*w,i[10]=(1-(f+_))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Ms.set(i[0],i[1],i[2]).length(),o=Ms.set(i[4],i[5],i[6]).length(),a=Ms.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Wn.copy(this);let l=1/r,h=1/o,u=1/a;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,e.setFromRotationMatrix(Wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=mi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),p,g;if(a===mi)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Io)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=mi){let c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(o-r),f=(e+t)*l,p=(n+i)*h,g,_;if(a===mi)g=(o+r)*u,_=-2*u;else if(a===Io)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ms=new D,Wn=new Gt,Lp=new D(0,0,0),Np=new D(1,1,1),Ni=new D,$r=new D,bn=new D,au=new Gt,cu=new Ke,En=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(sn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(sn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cu.setFromEuler(this),this.setFromQuaternion(cu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var No=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dp=0,lu=new D,bs=new Ke,ci=new Gt,Qr=new D,mr=new D,Up=new D,Op=new Ke,hu=new D(1,0,0),uu=new D(0,1,0),fu=new D(0,0,1),du={type:"added"},Fp={type:"removed"},Ss={type:"childadded",child:null},qa={type:"childremoved",child:null},Re=class s extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new En,n=new Ke,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Zt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new No,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(hu,t)}rotateY(t){return this.rotateOnAxis(uu,t)}rotateZ(t){return this.rotateOnAxis(fu,t)}translateOnAxis(t,e){return lu.copy(t).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hu,t)}translateY(t){return this.translateOnAxis(uu,t)}translateZ(t){return this.translateOnAxis(fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qr.copy(t):Qr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(mr,Qr,this.up):ci.lookAt(Qr,mr,this.up),this.quaternion.setFromRotationMatrix(ci),i&&(ci.extractRotation(i.matrixWorld),bs.setFromRotationMatrix(ci),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fp),qa.child=t,this.dispatchEvent(qa),qa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,Up),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Re.DEFAULT_UP=new D(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new D,li=new D,Ya=new D,hi=new D,ws=new D,As=new D,pu=new D,Ka=new D,Za=new D,ja=new D,Ja=new _e,$a=new _e,Qa=new _e,as=class s{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Xn.subVectors(t,e),i.cross(Xn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Xn.subVectors(i,e),li.subVectors(n,e),Ya.subVectors(t,e);let o=Xn.dot(Xn),a=Xn.dot(li),c=Xn.dot(Ya),l=li.dot(li),h=li.dot(Ya),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(o,hi.y),c.addScaledVector(a,hi.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Ja.setScalar(0),$a.setScalar(0),Qa.setScalar(0),Ja.fromBufferAttribute(t,e),$a.fromBufferAttribute(t,n),Qa.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ja,r.x),o.addScaledVector($a,r.y),o.addScaledVector(Qa,r.z),o}static isFrontFacing(t,e,n,i){return Xn.subVectors(n,e),li.subVectors(t,e),Xn.cross(li).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Xn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;ws.subVectors(i,n),As.subVectors(r,n),Ka.subVectors(t,n);let c=ws.dot(Ka),l=As.dot(Ka);if(c<=0&&l<=0)return e.copy(n);Za.subVectors(t,i);let h=ws.dot(Za),u=As.dot(Za);if(h>=0&&u<=h)return e.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ws,o);ja.subVectors(t,r);let p=ws.dot(ja),g=As.dot(ja);if(g>=0&&p<=g)return e.copy(r);let _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(As,a);let d=h*g-p*u;if(d<=0&&u-h>=0&&p-g>=0)return pu.subVectors(r,i),a=(u-h)/(u-h+(p-g)),e.copy(i).addScaledVector(pu,a);let m=1/(d+_+f);return o=_*m,a=f*m,e.copy(n).addScaledVector(ws,o).addScaledVector(As,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},to={h:0,s:0,l:0};function tc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=pe.workingColorSpace){if(t=Bl(t,1),e=sn(e,0,1),n=sn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=tc(o,r,t+1/3),this.g=tc(o,r,t),this.b=tc(o,r,t-1/3)}return pe.toWorkingColorSpace(this,i),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=Af[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}copyLinearToSRGB(t){return this.r=ka(t.r),this.g=ka(t.g),this.b=ka(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return pe.fromWorkingColorSpace(en.copy(this),t),Math.round(sn(en.r*255,0,255))*65536+Math.round(sn(en.g*255,0,255))*256+Math.round(sn(en.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(en.copy(this),e);let n=en.r,i=en.g,r=en.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=nn){pe.fromWorkingColorSpace(en.copy(this),t);let e=en.r,n=en.g,i=en.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(to);let n=wr(Di.h,to.h,e),i=wr(Di.s,to.s,e),r=wr(Di.l,to.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Lt;Lt.NAMES=Af;var kp=0,Tn=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=Ns,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mc,this.blendDst=gc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ns&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mc&&(n.blendSrc=this.blendSrc),this.blendDst!==gc&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ni=class extends Tn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=lf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ke=new D,eo=new ie,Wt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$c,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$c&&(t.usage=this.usage),t}};var Do=class extends Wt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Uo=class extends Wt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var dn=class extends Wt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bp=0,Nn=new Gt,ec=new Re,Es=new D,Sn=new On,gr=new On,Ye=new D,Ne=class s extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wf(t)?Uo:Do)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return ec.lookAt(t),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new dn(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(Sn.min,gr.min),Sn.expandByPoint(Ye),Ye.addVectors(Sn.max,gr.max),Sn.expandByPoint(Ye)):(Sn.expandByPoint(gr.min),Sn.expandByPoint(gr.max))}Sn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ye.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ye));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ye.fromBufferAttribute(a,l),c&&(Es.fromBufferAttribute(t,l),Ye.add(Es)),i=Math.max(i,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new D,c[I]=new D;let l=new D,h=new D,u=new D,f=new ie,p=new ie,g=new ie,_=new D,d=new D;function m(I,F,x){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,F),u.fromBufferAttribute(n,x),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,F),g.fromBufferAttribute(r,x),h.sub(l),u.sub(l),p.sub(f),g.sub(f);let A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(A),d.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(A),a[I].add(_),a[F].add(_),a[x].add(_),c[I].add(d),c[F].add(d),c[x].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,F=y.length;I<F;++I){let x=y[I],A=x.start,O=x.count;for(let X=A,Y=A+O;X<Y;X+=3)m(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let v=new D,M=new D,T=new D,E=new D;function w(I){T.fromBufferAttribute(i,I),E.copy(T);let F=a[I];v.copy(F),v.sub(T.multiplyScalar(T.dot(F))).normalize(),M.crossVectors(E,F);let A=M.dot(c[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,A)}for(let I=0,F=y.length;I<F;++I){let x=y[I],A=x.start,O=x.count;for(let X=A,Y=A+O;X<Y;X+=3)w(t.getX(X+0)),w(t.getX(X+1)),w(t.getX(X+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),_=t.getX(f+1),d=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,d),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,d),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let _=0,d=c.length;_<d;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let m=0;m<h;m++)f[g++]=l[p++]}return new Wt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mu=new Gt,es=new Xs,no=new An,gu=new D,io=new D,so=new D,ro=new D,nc=new D,oo=new D,_u=new D,ao=new D,xe=class extends Re{constructor(t=new Ne,e=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){oo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(nc.fromBufferAttribute(u,t),o?oo.addScaledVector(nc,h):oo.addScaledVector(nc.sub(e),h))}e.add(oo)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(no.containsPoint(es.origin)===!1&&(es.intersectSphere(no,gu)===null||es.origin.distanceToSquared(gu)>(t.far-t.near)**2))&&(mu.copy(r).invert(),es.copy(t.ray).applyMatrix4(mu),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let d=f[g],m=o[d.materialIndex],y=Math.max(d.start,p.start),v=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let M=y,T=v;M<T;M+=3){let E=a.getX(M),w=a.getX(M+1),I=a.getX(M+2);i=co(this,m,t,n,l,h,u,E,w,I),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=d.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let d=g,m=_;d<m;d+=3){let y=a.getX(d),v=a.getX(d+1),M=a.getX(d+2);i=co(this,o,t,n,l,h,u,y,v,M),i&&(i.faceIndex=Math.floor(d/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let d=f[g],m=o[d.materialIndex],y=Math.max(d.start,p.start),v=Math.min(c.count,Math.min(d.start+d.count,p.start+p.count));for(let M=y,T=v;M<T;M+=3){let E=M,w=M+1,I=M+2;i=co(this,m,t,n,l,h,u,E,w,I),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=d.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let d=g,m=_;d<m;d+=3){let y=d,v=d+1,M=d+2;i=co(this,o,t,n,l,h,u,y,v,M),i&&(i.faceIndex=Math.floor(d/3),e.push(i))}}}};function zp(s,t,e,n,i,r,o,a){let c;if(t.side===an?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===ei,a),c===null)return null;ao.copy(a),ao.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ao);return l<e.near||l>e.far?null:{distance:l,point:ao.clone(),object:s}}function co(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,io),s.getVertexPosition(c,so),s.getVertexPosition(l,ro);let h=zp(s,t,e,n,io,so,ro,_u);if(h){let u=new D;as.getBarycoord(_u,io,so,ro,u),i&&(h.uv=as.getInterpolatedAttribute(i,a,c,l,u,new ie)),r&&(h.uv1=as.getInterpolatedAttribute(r,a,c,l,u,new ie)),o&&(h.normal=as.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};as.getNormal(io,so,ro,f.normal),h.face=f,h.barycoord=u}return h}var hs=class s extends Ne{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new dn(l,3)),this.setAttribute("normal",new dn(h,3)),this.setAttribute("uv",new dn(u,2));function g(_,d,m,y,v,M,T,E,w,I,F){let x=M/w,A=T/I,O=M/2,X=T/2,Y=E/2,Q=w+1,W=I+1,it=0,K=0,ft=new D;for(let gt=0;gt<W;gt++){let Mt=gt*A-X;for(let ee=0;ee<Q;ee++){let ge=ee*x-O;ft[_]=ge*y,ft[d]=Mt*v,ft[m]=Y,l.push(ft.x,ft.y,ft.z),ft[_]=0,ft[d]=0,ft[m]=E>0?1:-1,h.push(ft.x,ft.y,ft.z),u.push(ee/w),u.push(1-gt/I),it+=1}}for(let gt=0;gt<I;gt++)for(let Mt=0;Mt<w;Mt++){let ee=f+Mt+Q*gt,ge=f+Mt+Q*(gt+1),j=f+(Mt+1)+Q*(gt+1),et=f+(Mt+1)+Q*gt;c.push(ee,ge,et),c.push(ge,j,et),K+=6}a.addGroup(p,K,F),p+=K,f+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function qs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function fn(s){let t={};for(let e=0;e<s.length;e++){let n=qs(s[e]);for(let i in n)t[i]=n[i]}return t}function Hp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ef(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Vp={clone:qs,merge:fn},Gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Tn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gp,this.fragmentShader=Wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=Hp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Oo=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new D,xu=new ie,yu=new ie,Ve=class extends Oo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,xu,yu),e.subVectors(yu,xu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ts=-90,Rs=1,nl=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ve(Ts,Rs,t,e);i.layers=this.layers,this.add(i);let r=new Ve(Ts,Rs,t,e);r.layers=this.layers,this.add(r);let o=new Ve(Ts,Rs,t,e);o.layers=this.layers,this.add(o);let a=new Ve(Ts,Rs,t,e);a.layers=this.layers,this.add(a);let c=new Ve(Ts,Rs,t,e);c.layers=this.layers,this.add(c);let l=new Ve(Ts,Rs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Io)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fo=class extends Je{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ks,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},il=class extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Fo(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:rn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new hs(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:ki});r.uniforms.tEquirect.value=e;let o=new xe(i,r),a=e.minFilter;return e.minFilter===Dn&&(e.minFilter=rn),new nl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},ic=new D,Xp=new D,qp=new Zt,di=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ic.subVectors(n,e).cross(Xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ic),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qp.getNormalMatrix(t),i=this.coplanarPoint(ic).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new An,lo=new D,Cr=class{constructor(t=new di,e=new di,n=new di,i=new di,r=new di,o=new di){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],p=i[8],g=i[9],_=i[10],d=i[11],m=i[12],y=i[13],v=i[14],M=i[15];if(n[0].setComponents(c-r,f-l,d-p,M-m).normalize(),n[1].setComponents(c+r,f+l,d+p,M+m).normalize(),n[2].setComponents(c+o,f+h,d+g,M+y).normalize(),n[3].setComponents(c-o,f-h,d-g,M-y).normalize(),n[4].setComponents(c-a,f-u,d-_,M-v).normalize(),e===mi)n[5].setComponents(c+a,f+u,d+_,M+v).normalize();else if(e===Io)n[5].setComponents(a,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(lo.x=i.normal.x>0?t.max.x:t.min.x,lo.y=i.normal.y>0?t.max.y:t.min.y,lo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Tf(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Yp(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var ko=class s extends Ne{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,f=e/c,p=[],g=[],_=[],d=[];for(let m=0;m<h;m++){let y=m*f-o;for(let v=0;v<l;v++){let M=v*u-r;g.push(M,-y,0),_.push(0,0,1),d.push(v/a),d.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let v=y+l*m,M=y+l*(m+1),T=y+1+l*(m+1),E=y+1+l*m;p.push(v,M,E),p.push(M,T,E)}this.setIndex(p),this.setAttribute("position",new dn(g,3)),this.setAttribute("normal",new dn(_,3)),this.setAttribute("uv",new dn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zp=`#ifdef USE_ALPHAHASH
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
#endif`,jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tm=`#ifdef USE_AOMAP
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
#endif`,em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nm=`#ifdef USE_BATCHING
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
#endif`,im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,am=`#ifdef USE_IRIDESCENCE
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
#endif`,cm=`#ifdef USE_BUMPMAP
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_m=`#define PI 3.141592653589793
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
} // validated`,xm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ym=`vec3 transformedNormal = objectNormal;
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
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Am=`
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
}`,Em=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Um=`#ifdef USE_GRADIENTMAP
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
}`,Om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bm=`uniform bool receiveShadow;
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
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xm=`PhysicalMaterial material;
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
#endif`,qm=`struct PhysicalMaterial {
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
}`,Ym=`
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i0=`#if defined( USE_POINTS_UV )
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
#endif`,s0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`#ifdef USE_MORPHTARGETS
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
#endif`,h0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,g0=`#ifdef USE_NORMALMAP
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
#endif`,_0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L0=`float getShadowMask() {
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
}`,N0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D0=`#ifdef USE_SKINNING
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
#endif`,U0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,F0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H0=`#ifdef USE_TRANSMISSION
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
#endif`,V0=`#ifdef USE_TRANSMISSION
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K0=`uniform sampler2D t2D;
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`#include <common>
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
}`,tg=`#if DEPTH_PACKING == 3200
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
}`,eg=`#define DISTANCE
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
}`,ng=`#define DISTANCE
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`uniform float scale;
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
}`,og=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,cg=`uniform vec3 diffuse;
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
}`,lg=`#define LAMBERT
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
}`,hg=`#define LAMBERT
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
}`,ug=`#define MATCAP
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
}`,fg=`#define MATCAP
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
}`,dg=`#define NORMAL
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
}`,pg=`#define NORMAL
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
}`,mg=`#define PHONG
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
}`,gg=`#define PHONG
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
}`,_g=`#define STANDARD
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
}`,xg=`#define STANDARD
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
}`,yg=`#define TOON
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
}`,vg=`#define TOON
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
}`,Mg=`uniform float size;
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
}`,bg=`uniform vec3 diffuse;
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
}`,Sg=`#include <common>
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
}`,wg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Kp,alphahash_pars_fragment:Zp,alphamap_fragment:jp,alphamap_pars_fragment:Jp,alphatest_fragment:$p,alphatest_pars_fragment:Qp,aomap_fragment:tm,aomap_pars_fragment:em,batching_pars_vertex:nm,batching_vertex:im,begin_vertex:sm,beginnormal_vertex:rm,bsdfs:om,iridescence_fragment:am,bumpmap_pars_fragment:cm,clipping_planes_fragment:lm,clipping_planes_pars_fragment:hm,clipping_planes_pars_vertex:um,clipping_planes_vertex:fm,color_fragment:dm,color_pars_fragment:pm,color_pars_vertex:mm,color_vertex:gm,common:_m,cube_uv_reflection_fragment:xm,defaultnormal_vertex:ym,displacementmap_pars_vertex:vm,displacementmap_vertex:Mm,emissivemap_fragment:bm,emissivemap_pars_fragment:Sm,colorspace_fragment:wm,colorspace_pars_fragment:Am,envmap_fragment:Em,envmap_common_pars_fragment:Tm,envmap_pars_fragment:Rm,envmap_pars_vertex:Cm,envmap_physical_pars_fragment:zm,envmap_vertex:Im,fog_vertex:Pm,fog_pars_vertex:Lm,fog_fragment:Nm,fog_pars_fragment:Dm,gradientmap_pars_fragment:Um,lightmap_pars_fragment:Om,lights_lambert_fragment:Fm,lights_lambert_pars_fragment:km,lights_pars_begin:Bm,lights_toon_fragment:Hm,lights_toon_pars_fragment:Vm,lights_phong_fragment:Gm,lights_phong_pars_fragment:Wm,lights_physical_fragment:Xm,lights_physical_pars_fragment:qm,lights_fragment_begin:Ym,lights_fragment_maps:Km,lights_fragment_end:Zm,logdepthbuf_fragment:jm,logdepthbuf_pars_fragment:Jm,logdepthbuf_pars_vertex:$m,logdepthbuf_vertex:Qm,map_fragment:t0,map_pars_fragment:e0,map_particle_fragment:n0,map_particle_pars_fragment:i0,metalnessmap_fragment:s0,metalnessmap_pars_fragment:r0,morphinstance_vertex:o0,morphcolor_vertex:a0,morphnormal_vertex:c0,morphtarget_pars_vertex:l0,morphtarget_vertex:h0,normal_fragment_begin:u0,normal_fragment_maps:f0,normal_pars_fragment:d0,normal_pars_vertex:p0,normal_vertex:m0,normalmap_pars_fragment:g0,clearcoat_normal_fragment_begin:_0,clearcoat_normal_fragment_maps:x0,clearcoat_pars_fragment:y0,iridescence_pars_fragment:v0,opaque_fragment:M0,packing:b0,premultiplied_alpha_fragment:S0,project_vertex:w0,dithering_fragment:A0,dithering_pars_fragment:E0,roughnessmap_fragment:T0,roughnessmap_pars_fragment:R0,shadowmap_pars_fragment:C0,shadowmap_pars_vertex:I0,shadowmap_vertex:P0,shadowmask_pars_fragment:L0,skinbase_vertex:N0,skinning_pars_vertex:D0,skinning_vertex:U0,skinnormal_vertex:O0,specularmap_fragment:F0,specularmap_pars_fragment:k0,tonemapping_fragment:B0,tonemapping_pars_fragment:z0,transmission_fragment:H0,transmission_pars_fragment:V0,uv_pars_fragment:G0,uv_pars_vertex:W0,uv_vertex:X0,worldpos_vertex:q0,background_vert:Y0,background_frag:K0,backgroundCube_vert:Z0,backgroundCube_frag:j0,cube_vert:J0,cube_frag:$0,depth_vert:Q0,depth_frag:tg,distanceRGBA_vert:eg,distanceRGBA_frag:ng,equirect_vert:ig,equirect_frag:sg,linedashed_vert:rg,linedashed_frag:og,meshbasic_vert:ag,meshbasic_frag:cg,meshlambert_vert:lg,meshlambert_frag:hg,meshmatcap_vert:ug,meshmatcap_frag:fg,meshnormal_vert:dg,meshnormal_frag:pg,meshphong_vert:mg,meshphong_frag:gg,meshphysical_vert:_g,meshphysical_frag:xg,meshtoon_vert:yg,meshtoon_frag:vg,points_vert:Mg,points_frag:bg,shadow_vert:Sg,shadow_frag:wg,sprite_vert:Ag,sprite_frag:Eg},ut={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},ti={basic:{uniforms:fn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:fn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:fn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:fn([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:fn([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:fn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:fn([ut.points,ut.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:fn([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:fn([ut.common,ut.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:fn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:fn([ut.sprite,ut.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:fn([ut.common,ut.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:fn([ut.lights,ut.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};ti.physical={uniforms:fn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var ho={r:0,b:0,g:0},is=new En,Tg=new Gt;function Rg(s,t,e,n,i,r,o){let a=new Lt(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function _(y){let v=!1,M=g(y);M===null?m(a,c):M&&M.isColor&&(m(M,1),v=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function d(y,v){let M=g(v);M&&(M.isCubeTexture||M.mapping===ea)?(h===void 0&&(h=new xe(new hs(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:qs(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),is.copy(v.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(is)),h.material.toneMapped=pe.getTransfer(M.colorSpace)!==Te,(u!==M||f!==M.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,p=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new xe(new ko(2,2),new pn({name:"BackgroundMaterial",uniforms:qs(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=pe.getTransfer(M.colorSpace)!==Te,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,p=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,v){y.getRGB(ho,Ef(s)),n.buffers.color.setClear(ho.r,ho.g,ho.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:_,addToRenderList:d}}function Cg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(x,A,O,X,Y){let Q=!1,W=u(X,O,A);r!==W&&(r=W,l(r.object)),Q=p(x,X,O,Y),Q&&g(x,X,O,Y),Y!==null&&t.update(Y,s.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,M(x,A,O,X),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return s.createVertexArray()}function l(x){return s.bindVertexArray(x)}function h(x){return s.deleteVertexArray(x)}function u(x,A,O){let X=O.wireframe===!0,Y=n[x.id];Y===void 0&&(Y={},n[x.id]=Y);let Q=Y[A.id];Q===void 0&&(Q={},Y[A.id]=Q);let W=Q[X];return W===void 0&&(W=f(c()),Q[X]=W),W}function f(x){let A=[],O=[],X=[];for(let Y=0;Y<e;Y++)A[Y]=0,O[Y]=0,X[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:O,attributeDivisors:X,object:x,attributes:{},index:null}}function p(x,A,O,X){let Y=r.attributes,Q=A.attributes,W=0,it=O.getAttributes();for(let K in it)if(it[K].location>=0){let gt=Y[K],Mt=Q[K];if(Mt===void 0&&(K==="instanceMatrix"&&x.instanceMatrix&&(Mt=x.instanceMatrix),K==="instanceColor"&&x.instanceColor&&(Mt=x.instanceColor)),gt===void 0||gt.attribute!==Mt||Mt&&gt.data!==Mt.data)return!0;W++}return r.attributesNum!==W||r.index!==X}function g(x,A,O,X){let Y={},Q=A.attributes,W=0,it=O.getAttributes();for(let K in it)if(it[K].location>=0){let gt=Q[K];gt===void 0&&(K==="instanceMatrix"&&x.instanceMatrix&&(gt=x.instanceMatrix),K==="instanceColor"&&x.instanceColor&&(gt=x.instanceColor));let Mt={};Mt.attribute=gt,gt&&gt.data&&(Mt.data=gt.data),Y[K]=Mt,W++}r.attributes=Y,r.attributesNum=W,r.index=X}function _(){let x=r.newAttributes;for(let A=0,O=x.length;A<O;A++)x[A]=0}function d(x){m(x,0)}function m(x,A){let O=r.newAttributes,X=r.enabledAttributes,Y=r.attributeDivisors;O[x]=1,X[x]===0&&(s.enableVertexAttribArray(x),X[x]=1),Y[x]!==A&&(s.vertexAttribDivisor(x,A),Y[x]=A)}function y(){let x=r.newAttributes,A=r.enabledAttributes;for(let O=0,X=A.length;O<X;O++)A[O]!==x[O]&&(s.disableVertexAttribArray(O),A[O]=0)}function v(x,A,O,X,Y,Q,W){W===!0?s.vertexAttribIPointer(x,A,O,Y,Q):s.vertexAttribPointer(x,A,O,X,Y,Q)}function M(x,A,O,X){_();let Y=X.attributes,Q=O.getAttributes(),W=A.defaultAttributeValues;for(let it in Q){let K=Q[it];if(K.location>=0){let ft=Y[it];if(ft===void 0&&(it==="instanceMatrix"&&x.instanceMatrix&&(ft=x.instanceMatrix),it==="instanceColor"&&x.instanceColor&&(ft=x.instanceColor)),ft!==void 0){let gt=ft.normalized,Mt=ft.itemSize,ee=t.get(ft);if(ee===void 0)continue;let ge=ee.buffer,j=ee.type,et=ee.bytesPerElement,mt=j===s.INT||j===s.UNSIGNED_INT||ft.gpuType===Pl;if(ft.isInterleavedBufferAttribute){let dt=ft.data,Ft=dt.stride,Dt=ft.offset;if(dt.isInstancedInterleavedBuffer){for(let qt=0;qt<K.locationSize;qt++)m(K.location+qt,dt.meshPerAttribute);x.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let qt=0;qt<K.locationSize;qt++)d(K.location+qt);s.bindBuffer(s.ARRAY_BUFFER,ge);for(let qt=0;qt<K.locationSize;qt++)v(K.location+qt,Mt/K.locationSize,j,gt,Ft*et,(Dt+Mt/K.locationSize*qt)*et,mt)}else{if(ft.isInstancedBufferAttribute){for(let dt=0;dt<K.locationSize;dt++)m(K.location+dt,ft.meshPerAttribute);x.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let dt=0;dt<K.locationSize;dt++)d(K.location+dt);s.bindBuffer(s.ARRAY_BUFFER,ge);for(let dt=0;dt<K.locationSize;dt++)v(K.location+dt,Mt/K.locationSize,j,gt,Mt*et,Mt/K.locationSize*dt*et,mt)}}else if(W!==void 0){let gt=W[it];if(gt!==void 0)switch(gt.length){case 2:s.vertexAttrib2fv(K.location,gt);break;case 3:s.vertexAttrib3fv(K.location,gt);break;case 4:s.vertexAttrib4fv(K.location,gt);break;default:s.vertexAttrib1fv(K.location,gt)}}}}y()}function T(){I();for(let x in n){let A=n[x];for(let O in A){let X=A[O];for(let Y in X)h(X[Y].object),delete X[Y];delete A[O]}delete n[x]}}function E(x){if(n[x.id]===void 0)return;let A=n[x.id];for(let O in A){let X=A[O];for(let Y in X)h(X[Y].object),delete X[Y];delete A[O]}delete n[x.id]}function w(x){for(let A in n){let O=n[A];if(O[x.id]===void 0)continue;let X=O[x.id];for(let Y in X)h(X[Y].object),delete X[Y];delete O[x.id]}}function I(){F(),o=!0,r!==i&&(r=i,l(r.object))}function F(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:F,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:d,disableUnusedAttributes:y}}function Ig(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_];for(let _=0;_<f.length;_++)e.update(g,n,f[_])}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Pg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==Un&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let I=w===Or&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==_i&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Yn&&!I)}function c(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){let w=t.get("EXT_clip_control");w.clipControlEXT(w.LOWER_LEFT_EXT,w.ZERO_TO_ONE_EXT)}let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),d=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:T,maxSamples:E}}function Lg(s){let t=this,e=null,n=0,i=!1,r=!1,o=new di,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||i;return i=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,_=u.clipIntersection,d=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!d)r?h(null):l();else{let y=r?0:n,v=y*4,M=m.clippingState||null;c.value=M,M=h(g,f,v,p);for(let T=0;T!==v;++T)M[T]=e[T];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){let _=u!==null?u.length:0,d=null;if(_!==0){if(d=c.value,g!==!0||d===null){let m=p+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(d===null||d.length<m)&&(d=new Float32Array(m));for(let v=0,M=p;v!==_;++v,M+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(d,M),d[M+3]=o.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}function Ng(s){let t=new WeakMap;function e(o,a){return a===wc?o.mapping=ks:a===Ac&&(o.mapping=Bs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===wc||a===Ac)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new il(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ys=class extends Oo{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ls=4,vu=[.125,.215,.35,.446,.526,.582],cs=20,sc=new Ys,Mu=new Lt,rc=null,oc=0,ac=0,cc=!1,rs=(1+Math.sqrt(5))/2,Cs=1/rs,bu=[new D(-rs,Cs,0),new D(rs,Cs,0),new D(-Cs,0,rs),new D(Cs,0,rs),new D(0,rs,-Cs),new D(0,rs,Cs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Bo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){rc=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rc,oc,ac),this._renderer.xr.enabled=cc,t.scissorTest=!1,uo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ks||t.mapping===Bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rc=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:Or,format:Un,colorSpace:Ze,depthBuffer:!1},i=Su(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Su(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dg(r)),this._blurMaterial=Ug(r,t,e)}return i}_compileMaterial(t){let e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,sc)}_sceneToCubeUV(t,e,n,i){let a=new Ve(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Mu),h.toneMapping=Bi,h.autoClear=!1;let p=new ni({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new xe(new hs,p),_=!1,d=t.background;d?d.isColor&&(p.color.copy(d),t.background=null,_=!0):(p.color.copy(Mu),_=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):y===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let v=this._cubeSize;uo(i,y*v,m>2?v:0,v,v),h.setRenderTarget(i),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=d}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ks||t.mapping===Bs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wu());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;uo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,sc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bu[(i-r-1)%bu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new xe(this._lodPlanes[i],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*cs-1),_=r/g,d=isFinite(r)?1+Math.floor(h*_):cs;d>cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${cs}`);let m=[],y=0;for(let w=0;w<cs;++w){let I=w/_,F=Math.exp(-I*I/2);m.push(F),w===0?y+=F:w<d&&(y+=2*F)}for(let w=0;w<m.length;w++)m[w]=m[w]/y;f.envMap.value=t.texture,f.samples.value=d,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let M=this._sizeLods[i],T=3*M*(i>v-Ls?i-v+Ls:0),E=4*(this._cubeSize-M);uo(e,T,E,3*M,2*M),c.setRenderTarget(e),c.render(u,sc)}};function Dg(s){let t=[],e=[],n=[],i=s,r=s-Ls+1+vu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Ls?c=vu[o-s+Ls-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,d=2,m=1,y=new Float32Array(_*g*p),v=new Float32Array(d*g*p),M=new Float32Array(m*g*p);for(let E=0;E<p;E++){let w=E%3*2/3-1,I=E>2?0:-1,F=[w,I,0,w+2/3,I,0,w+2/3,I+1,0,w,I,0,w+2/3,I+1,0,w,I+1,0];y.set(F,_*g*E),v.set(f,d*g*E);let x=[E,E,E,E,E,E];M.set(x,m*g*E)}let T=new Ne;T.setAttribute("position",new Wt(y,_)),T.setAttribute("uv",new Wt(v,d)),T.setAttribute("faceIndex",new Wt(M,m)),t.push(T),i>Ls&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Su(s,t,e){let n=new xi(s,t,e);return n.texture.mapping=ea,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function uo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Ug(s,t,e){let n=new Float32Array(cs),i=new D(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:zl(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function wu(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Au(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function zl(){return`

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
	`}function Og(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===wc||c===Ac,h=c===ks||c===Bs;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Bo(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new Bo(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Fg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Eo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function kg(s,t,e,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let d=0,m=_.length;d<m;d++)t.remove(_[d])}f.removeEventListener("dispose",o),delete i[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)t.update(f[g],s.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let _=p[g];for(let d=0,m=_.length;d<m;d++)t.update(_[d],s.ARRAY_BUFFER)}}function l(u){let f=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let y=p.array;_=p.version;for(let v=0,M=y.length;v<M;v+=3){let T=y[v+0],E=y[v+1],w=y[v+2];f.push(T,E,E,w,w,T)}}else if(g!==void 0){let y=g.array;_=g.version;for(let v=0,M=y.length/3-1;v<M;v+=3){let T=v+0,E=v+1,w=v+2;f.push(T,E,E,w,w,T)}}else return;let d=new(wf(f)?Uo:Do)(f,1);d.version=_;let m=r.get(u);m&&t.remove(m),r.set(u,d)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Bg(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){s.drawElements(n,p,r,f*o),e.update(p,n,1)}function l(f,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,f*o,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let d=0;for(let m=0;m<g;m++)d+=p[m];e.update(d,n,1)}function u(f,p,g,_){if(g===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<f.length;m++)l(f[m]/o,p[m],_[m]);else{d.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let m=0;for(let y=0;y<g;y++)m+=p[y];for(let y=0;y<_.length;y++)e.update(m,n,_[y])}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function zg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Hg(s,t,e){let n=new WeakMap,i=new _e;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let F=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let M=a.attributes.position.count*v,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*T*4*u),w=new Lo(E,M,T,u);w.type=Yn,w.needsUpdate=!0;let I=v*4;for(let x=0;x<u;x++){let A=d[x],O=m[x],X=y[x],Y=M*T*4*x;for(let Q=0;Q<A.count;Q++){let W=Q*I;p===!0&&(i.fromBufferAttribute(A,Q),E[Y+W+0]=i.x,E[Y+W+1]=i.y,E[Y+W+2]=i.z,E[Y+W+3]=0),g===!0&&(i.fromBufferAttribute(O,Q),E[Y+W+4]=i.x,E[Y+W+5]=i.y,E[Y+W+6]=i.z,E[Y+W+7]=0),_===!0&&(i.fromBufferAttribute(X,Q),E[Y+W+8]=i.x,E[Y+W+9]=i.y,E[Y+W+10]=i.z,E[Y+W+11]=X.itemSize===4?i.w:1)}}f={count:u,texture:w,size:new ie(M,T)},n.set(a,f),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Vg(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var zo=class extends Je{constructor(t,e,n,i,r,o,a,c,l,h=Ds){if(h!==Ds&&h!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ds&&(n=ls),n===void 0&&h===Hs&&(n=zs),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:on,this.minFilter=c!==void 0?c:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Rf=new Je,Eu=new zo(1,1),Cf=new Lo,If=new el,Pf=new Fo,Tu=[],Ru=[],Cu=new Float32Array(16),Iu=new Float32Array(9),Pu=new Float32Array(4);function nr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Tu[i];if(r===void 0&&(r=new Float32Array(i),Tu[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ge(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function We(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function sa(s,t){let e=Ru[t];e===void 0&&(e=new Int32Array(t),Ru[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Gg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Wg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2fv(this.addr,t),We(e,t)}}function Xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;s.uniform3fv(this.addr,t),We(e,t)}}function qg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4fv(this.addr,t),We(e,t)}}function Yg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Pu.set(n),s.uniformMatrix2fv(this.addr,!1,Pu),We(e,n)}}function Kg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Iu.set(n),s.uniformMatrix3fv(this.addr,!1,Iu),We(e,n)}}function Zg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Cu.set(n),s.uniformMatrix4fv(this.addr,!1,Cu),We(e,n)}}function jg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Jg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2iv(this.addr,t),We(e,t)}}function $g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;s.uniform3iv(this.addr,t),We(e,t)}}function Qg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4iv(this.addr,t),We(e,t)}}function t_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function e_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2uiv(this.addr,t),We(e,t)}}function n_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;s.uniform3uiv(this.addr,t),We(e,t)}}function i_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4uiv(this.addr,t),We(e,t)}}function s_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Eu.compareFunction=bf,r=Eu):r=Rf,e.setTexture2D(t||r,i)}function r_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||If,i)}function o_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Pf,i)}function a_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Cf,i)}function c_(s){switch(s){case 5126:return Gg;case 35664:return Wg;case 35665:return Xg;case 35666:return qg;case 35674:return Yg;case 35675:return Kg;case 35676:return Zg;case 5124:case 35670:return jg;case 35667:case 35671:return Jg;case 35668:case 35672:return $g;case 35669:case 35673:return Qg;case 5125:return t_;case 36294:return e_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return a_}}function l_(s,t){s.uniform1fv(this.addr,t)}function h_(s,t){let e=nr(t,this.size,2);s.uniform2fv(this.addr,e)}function u_(s,t){let e=nr(t,this.size,3);s.uniform3fv(this.addr,e)}function f_(s,t){let e=nr(t,this.size,4);s.uniform4fv(this.addr,e)}function d_(s,t){let e=nr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function p_(s,t){let e=nr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function m_(s,t){let e=nr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function g_(s,t){s.uniform1iv(this.addr,t)}function __(s,t){s.uniform2iv(this.addr,t)}function x_(s,t){s.uniform3iv(this.addr,t)}function y_(s,t){s.uniform4iv(this.addr,t)}function v_(s,t){s.uniform1uiv(this.addr,t)}function M_(s,t){s.uniform2uiv(this.addr,t)}function b_(s,t){s.uniform3uiv(this.addr,t)}function S_(s,t){s.uniform4uiv(this.addr,t)}function w_(s,t,e){let n=this.cache,i=t.length,r=sa(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Rf,r[o])}function A_(s,t,e){let n=this.cache,i=t.length,r=sa(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||If,r[o])}function E_(s,t,e){let n=this.cache,i=t.length,r=sa(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Pf,r[o])}function T_(s,t,e){let n=this.cache,i=t.length,r=sa(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Cf,r[o])}function R_(s){switch(s){case 5126:return l_;case 35664:return h_;case 35665:return u_;case 35666:return f_;case 35674:return d_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return __;case 35668:case 35672:return x_;case 35669:case 35673:return y_;case 5125:return v_;case 36294:return M_;case 36295:return b_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return T_}}var sl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=c_(e.type)}},rl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=R_(e.type)}},ol=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},lc=/(\w+)(\])?(\[|\.)?/g;function Lu(s,t){s.seq.push(t),s.map[t.id]=t}function C_(s,t,e){let n=s.name,i=n.length;for(lc.lastIndex=0;;){let r=lc.exec(n),o=lc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Lu(e,l===void 0?new sl(a,s,t):new rl(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new ol(a),Lu(e,u)),e=u}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);C_(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Nu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var I_=37297,P_=0;function L_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function N_(s){let t=pe.getPrimaries(pe.workingColorSpace),e=pe.getPrimaries(s),n;switch(t===e?n="":t===Co&&e===Ro?n="LinearDisplayP3ToLinearSRGB":t===Ro&&e===Co&&(n="LinearSRGBToLinearDisplayP3"),s){case Ze:case ia:return[n,"LinearTransferOETF"];case nn:case kl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Du(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+L_(s.getShaderSource(t),o)}else return i}function D_(s,t){let e=N_(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function U_(s,t){let e;switch(t){case Wd:e="Linear";break;case Xd:e="Reinhard";break;case qd:e="Cineon";break;case Cl:e="ACESFilmic";break;case Kd:e="AgX";break;case Zd:e="Neutral";break;case Yd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fo=new D;function O_(){pe.getLuminanceCoefficients(fo);let s=fo.x.toFixed(4),t=fo.y.toFixed(4),e=fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function k_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function B_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Mr(s){return s!==""}function Uu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ou(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(s){return s.replace(z_,V_)}var H_=new Map;function V_(s,t){let e=Kt[t];if(e===void 0){let n=H_.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return al(e)}var G_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fu(s){return s.replace(G_,W_)}function W_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ku(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function X_(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===cf?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Rl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===fi&&(t="SHADOWMAP_TYPE_VSM"),t}function q_(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ks:case Bs:t="ENVMAP_TYPE_CUBE";break;case ea:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Y_(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Bs:t="ENVMAP_MODE_REFRACTION";break}return t}function K_(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case lf:t="ENVMAP_BLENDING_MULTIPLY";break;case Vd:t="ENVMAP_BLENDING_MIX";break;case Gd:t="ENVMAP_BLENDING_ADD";break}return t}function Z_(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function j_(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=X_(e),l=q_(e),h=Y_(e),u=K_(e),f=Z_(e),p=F_(e),g=k_(r),_=i.createProgram(),d,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Mr).join(`
`),d.length>0&&(d+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Mr).join(`
`),m.length>0&&(m+=`
`)):(d=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),m=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Bi?U_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,D_("linearToOutputTexel",e.outputColorSpace),O_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Mr).join(`
`)),o=al(o),o=Uu(o,e),o=Ou(o,e),a=al(a),a=Uu(a,e),a=Ou(a,e),o=Fu(o),a=Fu(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,m=["#define varying in",e.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=y+d+o,M=y+m+a,T=Nu(i,i.VERTEX_SHADER,v),E=Nu(i,i.FRAGMENT_SHADER,M);i.attachShader(_,T),i.attachShader(_,E),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function w(A){if(s.debug.checkShaderErrors){let O=i.getProgramInfoLog(_).trim(),X=i.getShaderInfoLog(T).trim(),Y=i.getShaderInfoLog(E).trim(),Q=!0,W=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,T,E);else{let it=Du(i,T,"vertex"),K=Du(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+it+`
`+K)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(X===""||Y==="")&&(W=!1);W&&(A.diagnostics={runnable:Q,programLog:O,vertexShader:{log:X,prefix:d},fragmentShader:{log:Y,prefix:m}})}i.deleteShader(T),i.deleteShader(E),I=new Os(i,_),F=B_(i,_)}let I;this.getUniforms=function(){return I===void 0&&w(this),I};let F;this.getAttributes=function(){return F===void 0&&w(this),F};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(_,I_)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=P_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=E,this}var J_=0,cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ll(t),e.set(t,n)),n}},ll=class{constructor(t){this.id=J_++,this.code=t,this.usedTimes=0}};function $_(s,t,e,n,i,r,o){let a=new No,c=new cl,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.reverseDepthBuffer,p=i.vertexTextures,g=i.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,A,O,X,Y){let Q=X.fog,W=Y.geometry,it=x.isMeshStandardMaterial?X.environment:null,K=(x.isMeshStandardMaterial?e:t).get(x.envMap||it),ft=K&&K.mapping===ea?K.image.height:null,gt=_[x.type];x.precision!==null&&(g=i.getMaxPrecision(x.precision),g!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",g,"instead."));let Mt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ee=Mt!==void 0?Mt.length:0,ge=0;W.morphAttributes.position!==void 0&&(ge=1),W.morphAttributes.normal!==void 0&&(ge=2),W.morphAttributes.color!==void 0&&(ge=3);let j,et,mt,dt;if(gt){let vt=ti[gt];j=vt.vertexShader,et=vt.fragmentShader}else j=x.vertexShader,et=x.fragmentShader,c.update(x),mt=c.getVertexShaderID(x),dt=c.getFragmentShaderID(x);let Ft=s.getRenderTarget(),Dt=Y.isInstancedMesh===!0,qt=Y.isBatchedMesh===!0,Yt=!!x.map,$t=!!x.matcap,P=!!K,ln=!!x.aoMap,Qt=!!x.lightMap,ne=!!x.bumpMap,Ut=!!x.normalMap,ue=!!x.displacementMap,Ot=!!x.emissiveMap,R=!!x.metalnessMap,b=!!x.roughnessMap,H=x.anisotropy>0,J=x.clearcoat>0,nt=x.dispersion>0,$=x.iridescence>0,wt=x.sheen>0,ht=x.transmission>0,_t=H&&!!x.anisotropyMap,fe=J&&!!x.clearcoatMap,ot=J&&!!x.clearcoatNormalMap,at=J&&!!x.clearcoatRoughnessMap,Bt=$&&!!x.iridescenceMap,Ht=$&&!!x.iridescenceThicknessMap,L=wt&&!!x.sheenColorMap,k=wt&&!!x.sheenRoughnessMap,z=!!x.specularMap,tt=!!x.specularColorMap,C=!!x.specularIntensityMap,q=ht&&!!x.transmissionMap,B=ht&&!!x.thicknessMap,Z=!!x.gradientMap,st=!!x.alphaMap,lt=x.alphaTest>0,Pt=!!x.alphaHash,Rt=!!x.extensions,Nt=Bi;x.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(Nt=s.toneMapping);let kt={shaderID:gt,shaderType:x.type,shaderName:x.name,vertexShader:j,fragmentShader:et,defines:x.defines,customVertexShaderID:mt,customFragmentShaderID:dt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:g,batching:qt,batchingColor:qt&&Y._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&Y.instanceColor!==null,instancingMorph:Dt&&Y.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Ft===null?s.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:Ze,alphaToCoverage:!!x.alphaToCoverage,map:Yt,matcap:$t,envMap:P,envMapMode:P&&K.mapping,envMapCubeUVHeight:ft,aoMap:ln,lightMap:Qt,bumpMap:ne,normalMap:Ut,displacementMap:p&&ue,emissiveMap:Ot,normalMapObjectSpace:Ut&&x.normalMapType===tp,normalMapTangentSpace:Ut&&x.normalMapType===Mf,metalnessMap:R,roughnessMap:b,anisotropy:H,anisotropyMap:_t,clearcoat:J,clearcoatMap:fe,clearcoatNormalMap:ot,clearcoatRoughnessMap:at,dispersion:nt,iridescence:$,iridescenceMap:Bt,iridescenceThicknessMap:Ht,sheen:wt,sheenColorMap:L,sheenRoughnessMap:k,specularMap:z,specularColorMap:tt,specularIntensityMap:C,transmission:ht,transmissionMap:q,thicknessMap:B,gradientMap:Z,opaque:x.transparent===!1&&x.blending===Ns&&x.alphaToCoverage===!1,alphaMap:st,alphaTest:lt,alphaHash:Pt,combine:x.combine,mapUv:Yt&&d(x.map.channel),aoMapUv:ln&&d(x.aoMap.channel),lightMapUv:Qt&&d(x.lightMap.channel),bumpMapUv:ne&&d(x.bumpMap.channel),normalMapUv:Ut&&d(x.normalMap.channel),displacementMapUv:ue&&d(x.displacementMap.channel),emissiveMapUv:Ot&&d(x.emissiveMap.channel),metalnessMapUv:R&&d(x.metalnessMap.channel),roughnessMapUv:b&&d(x.roughnessMap.channel),anisotropyMapUv:_t&&d(x.anisotropyMap.channel),clearcoatMapUv:fe&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:ot&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&d(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:L&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:k&&d(x.sheenRoughnessMap.channel),specularMapUv:z&&d(x.specularMap.channel),specularColorMapUv:tt&&d(x.specularColorMap.channel),specularIntensityMapUv:C&&d(x.specularIntensityMap.channel),transmissionMapUv:q&&d(x.transmissionMap.channel),thicknessMapUv:B&&d(x.thicknessMap.channel),alphaMapUv:st&&d(x.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ut||H),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!W.attributes.uv&&(Yt||st),fog:!!Q,useFog:x.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:f,skinning:Y.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ge,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&O.length>0,shadowMapType:s.shadowMap.type,toneMapping:Nt,decodeVideoTexture:Yt&&x.map.isVideoTexture===!0&&pe.getTransfer(x.map.colorSpace)===Te,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===wn,flipSided:x.side===an,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Rt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&x.extensions.multiDraw===!0||qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function y(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let O in x.defines)A.push(O),A.push(x.defines[O]);return x.isRawShaderMaterial===!1&&(v(A,x),M(A,x),A.push(s.outputColorSpace)),A.push(x.customProgramCacheKey),A.join()}function v(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapCubeUVHeight),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.morphAttributeCount),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbes),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function M(x,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reverseDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.alphaToCoverage&&a.enable(20),x.push(a.mask)}function T(x){let A=_[x.type],O;if(A){let X=ti[A];O=Vp.clone(X.uniforms)}else O=x.uniforms;return O}function E(x,A){let O;for(let X=0,Y=h.length;X<Y;X++){let Q=h[X];if(Q.cacheKey===A){O=Q,++O.usedTimes;break}}return O===void 0&&(O=new j_(s,A,x,r),h.push(O)),O}function w(x){if(--x.usedTimes===0){let A=h.indexOf(x);h[A]=h[h.length-1],h.pop(),x.destroy()}}function I(x){c.remove(x)}function F(){c.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:T,acquireProgram:E,releaseProgram:w,releaseShaderCache:I,programs:h,dispose:F}}function Q_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function tx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Bu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function zu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,p,g,_,d){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:d},s[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=d),t++,m}function a(u,f,p,g,_,d){let m=o(u,f,p,g,_,d);p.transmission>0?n.push(m):p.transparent===!0?i.push(m):e.push(m)}function c(u,f,p,g,_,d){let m=o(u,f,p,g,_,d);p.transmission>0?n.unshift(m):p.transparent===!0?i.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||tx),n.length>1&&n.sort(f||Bu),i.length>1&&i.sort(f||Bu)}function h(){for(let u=t,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function ex(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new zu,s.set(n,[o])):i>=r.length?(o=new zu,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function nx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Lt};break;case"SpotLight":e={position:new D,direction:new D,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function ix(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var sx=0;function rx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ox(s){let t=new nx,e=ix(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let i=new D,r=new Gt,o=new Gt;function a(l){let h=0,u=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let p=0,g=0,_=0,d=0,m=0,y=0,v=0,M=0,T=0,E=0,w=0;l.sort(rx);for(let F=0,x=l.length;F<x;F++){let A=l[F],O=A.color,X=A.intensity,Y=A.distance,Q=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=O.r*X,u+=O.g*X,f+=O.b*X;else if(A.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(A.sh.coefficients[W],X);w++}else if(A.isDirectionalLight){let W=t.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let it=A.shadow,K=e.get(A);K.shadowIntensity=it.intensity,K.shadowBias=it.bias,K.shadowNormalBias=it.normalBias,K.shadowRadius=it.radius,K.shadowMapSize=it.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=Q,n.directionalShadowMatrix[p]=A.shadow.matrix,y++}n.directional[p]=W,p++}else if(A.isSpotLight){let W=t.get(A);W.position.setFromMatrixPosition(A.matrixWorld),W.color.copy(O).multiplyScalar(X),W.distance=Y,W.coneCos=Math.cos(A.angle),W.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),W.decay=A.decay,n.spot[_]=W;let it=A.shadow;if(A.map&&(n.spotLightMap[T]=A.map,T++,it.updateMatrices(A),A.castShadow&&E++),n.spotLightMatrix[_]=it.matrix,A.castShadow){let K=e.get(A);K.shadowIntensity=it.intensity,K.shadowBias=it.bias,K.shadowNormalBias=it.normalBias,K.shadowRadius=it.radius,K.shadowMapSize=it.mapSize,n.spotShadow[_]=K,n.spotShadowMap[_]=Q,M++}_++}else if(A.isRectAreaLight){let W=t.get(A);W.color.copy(O).multiplyScalar(X),W.halfWidth.set(A.width*.5,0,0),W.halfHeight.set(0,A.height*.5,0),n.rectArea[d]=W,d++}else if(A.isPointLight){let W=t.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),W.distance=A.distance,W.decay=A.decay,A.castShadow){let it=A.shadow,K=e.get(A);K.shadowIntensity=it.intensity,K.shadowBias=it.bias,K.shadowNormalBias=it.normalBias,K.shadowRadius=it.radius,K.shadowMapSize=it.mapSize,K.shadowCameraNear=it.camera.near,K.shadowCameraFar=it.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=A.shadow.matrix,v++}n.point[g]=W,g++}else if(A.isHemisphereLight){let W=t.get(A);W.skyColor.copy(A.color).multiplyScalar(X),W.groundColor.copy(A.groundColor).multiplyScalar(X),n.hemi[m]=W,m++}}d>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==d||I.hemiLength!==m||I.numDirectionalShadows!==y||I.numPointShadows!==v||I.numSpotShadows!==M||I.numSpotMaps!==T||I.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=d,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,I.directionalLength=p,I.pointLength=g,I.spotLength=_,I.rectAreaLength=d,I.hemiLength=m,I.numDirectionalShadows=y,I.numPointShadows=v,I.numSpotShadows=M,I.numSpotMaps=T,I.numLightProbes=w,n.version=sx++)}function c(l,h){let u=0,f=0,p=0,g=0,_=0,d=h.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let v=l[m];if(v.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(d),u++}else if(v.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(d),p++}else if(v.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(d),o.identity(),r.copy(v.matrixWorld),r.premultiply(d),o.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(d),f++}else if(v.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(d),_++}}}return{setup:a,setupView:c,state:n}}function Hu(s){let t=new ox(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ax(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Hu(s),t.set(i,[a])):r>=o.length?(a=new Hu(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var hl=class extends Tn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ul=class extends Tn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lx=`uniform sampler2D shadow_pass;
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
}`;function hx(s,t,e){let n=new Cr,i=new ie,r=new ie,o=new _e,a=new hl({depthPacking:Qd}),c=new ul,l={},h=e.maxTextureSize,u={[ei]:an,[an]:ei,[wn]:wn},f=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:cx,fragmentShader:lx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ne;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new xe(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cf;let m=this.type;this.render=function(E,w,I){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;let F=s.getRenderTarget(),x=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),O=s.state;O.setBlending(ki),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let X=m!==fi&&this.type===fi,Y=m===fi&&this.type!==fi;for(let Q=0,W=E.length;Q<W;Q++){let it=E[Q],K=it.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;i.copy(K.mapSize);let ft=K.getFrameExtents();if(i.multiply(ft),r.copy(K.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ft.x),i.x=r.x*ft.x,K.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ft.y),i.y=r.y*ft.y,K.mapSize.y=r.y)),K.map===null||X===!0||Y===!0){let Mt=this.type!==fi?{minFilter:on,magFilter:on}:{};K.map!==null&&K.map.dispose(),K.map=new xi(i.x,i.y,Mt),K.map.texture.name=it.name+".shadowMap",K.camera.updateProjectionMatrix()}s.setRenderTarget(K.map),s.clear();let gt=K.getViewportCount();for(let Mt=0;Mt<gt;Mt++){let ee=K.getViewport(Mt);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),O.viewport(o),K.updateMatrices(it,Mt),n=K.getFrustum(),M(w,I,K.camera,it,this.type)}K.isPointLightShadow!==!0&&this.type===fi&&y(K,I),K.needsUpdate=!1}m=this.type,d.needsUpdate=!1,s.setRenderTarget(F,x,A)};function y(E,w){let I=t.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new xi(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(w,null,I,f,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(w,null,I,p,_,null)}function v(E,w,I,F){let x=null,A=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)x=A;else if(x=I.isPointLight===!0?c:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let O=x.uuid,X=w.uuid,Y=l[O];Y===void 0&&(Y={},l[O]=Y);let Q=Y[X];Q===void 0&&(Q=x.clone(),Y[X]=Q,w.addEventListener("dispose",T)),x=Q}if(x.visible=w.visible,x.wireframe=w.wireframe,F===fi?x.side=w.shadowSide!==null?w.shadowSide:w.side:x.side=w.shadowSide!==null?w.shadowSide:u[w.side],x.alphaMap=w.alphaMap,x.alphaTest=w.alphaTest,x.map=w.map,x.clipShadows=w.clipShadows,x.clippingPlanes=w.clippingPlanes,x.clipIntersection=w.clipIntersection,x.displacementMap=w.displacementMap,x.displacementScale=w.displacementScale,x.displacementBias=w.displacementBias,x.wireframeLinewidth=w.wireframeLinewidth,x.linewidth=w.linewidth,I.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let O=s.properties.get(x);O.light=I}return x}function M(E,w,I,F,x){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===fi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let X=t.update(E),Y=E.material;if(Array.isArray(Y)){let Q=X.groups;for(let W=0,it=Q.length;W<it;W++){let K=Q[W],ft=Y[K.materialIndex];if(ft&&ft.visible){let gt=v(E,ft,F,x);E.onBeforeShadow(s,E,w,I,X,gt,K),s.renderBufferDirect(I,null,X,gt,E,K),E.onAfterShadow(s,E,w,I,X,gt,K)}}}else if(Y.visible){let Q=v(E,Y,F,x);E.onBeforeShadow(s,E,w,I,X,Q,null),s.renderBufferDirect(I,null,X,Q,E,null),E.onAfterShadow(s,E,w,I,X,Q,null)}}let O=E.children;for(let X=0,Y=O.length;X<Y;X++)M(O[X],w,I,F,x)}function T(E){E.target.removeEventListener("dispose",T);for(let I in l){let F=l[I],x=E.target.uuid;x in F&&(F[x].dispose(),delete F[x])}}}var ux={[_c]:xc,[yc]:bc,[vc]:Sc,[Fs]:Mc,[xc]:_c,[bc]:yc,[Sc]:vc,[Mc]:Fs};function fx(s){function t(){let C=!1,q=new _e,B=null,Z=new _e(0,0,0,0);return{setMask:function(st){B!==st&&!C&&(s.colorMask(st,st,st,st),B=st)},setLocked:function(st){C=st},setClear:function(st,lt,Pt,Rt,Nt){Nt===!0&&(st*=Rt,lt*=Rt,Pt*=Rt),q.set(st,lt,Pt,Rt),Z.equals(q)===!1&&(s.clearColor(st,lt,Pt,Rt),Z.copy(q))},reset:function(){C=!1,B=null,Z.set(-1,0,0,0)}}}function e(){let C=!1,q=!1,B=null,Z=null,st=null;return{setReversed:function(lt){q=lt},setTest:function(lt){lt?mt(s.DEPTH_TEST):dt(s.DEPTH_TEST)},setMask:function(lt){B!==lt&&!C&&(s.depthMask(lt),B=lt)},setFunc:function(lt){if(q&&(lt=ux[lt]),Z!==lt){switch(lt){case _c:s.depthFunc(s.NEVER);break;case xc:s.depthFunc(s.ALWAYS);break;case yc:s.depthFunc(s.LESS);break;case Fs:s.depthFunc(s.LEQUAL);break;case vc:s.depthFunc(s.EQUAL);break;case Mc:s.depthFunc(s.GEQUAL);break;case bc:s.depthFunc(s.GREATER);break;case Sc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Z=lt}},setLocked:function(lt){C=lt},setClear:function(lt){st!==lt&&(s.clearDepth(lt),st=lt)},reset:function(){C=!1,B=null,Z=null,st=null}}}function n(){let C=!1,q=null,B=null,Z=null,st=null,lt=null,Pt=null,Rt=null,Nt=null;return{setTest:function(kt){C||(kt?mt(s.STENCIL_TEST):dt(s.STENCIL_TEST))},setMask:function(kt){q!==kt&&!C&&(s.stencilMask(kt),q=kt)},setFunc:function(kt,vt,xt){(B!==kt||Z!==vt||st!==xt)&&(s.stencilFunc(kt,vt,xt),B=kt,Z=vt,st=xt)},setOp:function(kt,vt,xt){(lt!==kt||Pt!==vt||Rt!==xt)&&(s.stencilOp(kt,vt,xt),lt=kt,Pt=vt,Rt=xt)},setLocked:function(kt){C=kt},setClear:function(kt){Nt!==kt&&(s.clearStencil(kt),Nt=kt)},reset:function(){C=!1,q=null,B=null,Z=null,st=null,lt=null,Pt=null,Rt=null,Nt=null}}}let i=new t,r=new e,o=new n,a=new WeakMap,c=new WeakMap,l={},h={},u=new WeakMap,f=[],p=null,g=!1,_=null,d=null,m=null,y=null,v=null,M=null,T=null,E=new Lt(0,0,0),w=0,I=!1,F=null,x=null,A=null,O=null,X=null,Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,W=0,it=s.getParameter(s.VERSION);it.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(it)[1]),Q=W>=1):it.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),Q=W>=2);let K=null,ft={},gt=s.getParameter(s.SCISSOR_BOX),Mt=s.getParameter(s.VIEWPORT),ee=new _e().fromArray(gt),ge=new _e().fromArray(Mt);function j(C,q,B,Z){let st=new Uint8Array(4),lt=s.createTexture();s.bindTexture(C,lt),s.texParameteri(C,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(C,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Pt=0;Pt<B;Pt++)C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY?s.texImage3D(q,0,s.RGBA,1,1,Z,0,s.RGBA,s.UNSIGNED_BYTE,st):s.texImage2D(q+Pt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,st);return lt}let et={};et[s.TEXTURE_2D]=j(s.TEXTURE_2D,s.TEXTURE_2D,1),et[s.TEXTURE_CUBE_MAP]=j(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[s.TEXTURE_2D_ARRAY]=j(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),et[s.TEXTURE_3D]=j(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),mt(s.DEPTH_TEST),r.setFunc(Fs),Qt(!1),ne(qh),mt(s.CULL_FACE),P(ki);function mt(C){l[C]!==!0&&(s.enable(C),l[C]=!0)}function dt(C){l[C]!==!1&&(s.disable(C),l[C]=!1)}function Ft(C,q){return h[C]!==q?(s.bindFramebuffer(C,q),h[C]=q,C===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=q),C===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=q),!0):!1}function Dt(C,q){let B=f,Z=!1;if(C){B=u.get(q),B===void 0&&(B=[],u.set(q,B));let st=C.textures;if(B.length!==st.length||B[0]!==s.COLOR_ATTACHMENT0){for(let lt=0,Pt=st.length;lt<Pt;lt++)B[lt]=s.COLOR_ATTACHMENT0+lt;B.length=st.length,Z=!0}}else B[0]!==s.BACK&&(B[0]=s.BACK,Z=!0);Z&&s.drawBuffers(B)}function qt(C){return p!==C?(s.useProgram(C),p=C,!0):!1}let Yt={[os]:s.FUNC_ADD,[Ad]:s.FUNC_SUBTRACT,[Ed]:s.FUNC_REVERSE_SUBTRACT};Yt[Td]=s.MIN,Yt[Rd]=s.MAX;let $t={[Cd]:s.ZERO,[Id]:s.ONE,[Pd]:s.SRC_COLOR,[mc]:s.SRC_ALPHA,[Fd]:s.SRC_ALPHA_SATURATE,[Ud]:s.DST_COLOR,[Nd]:s.DST_ALPHA,[Ld]:s.ONE_MINUS_SRC_COLOR,[gc]:s.ONE_MINUS_SRC_ALPHA,[Od]:s.ONE_MINUS_DST_COLOR,[Dd]:s.ONE_MINUS_DST_ALPHA,[kd]:s.CONSTANT_COLOR,[Bd]:s.ONE_MINUS_CONSTANT_COLOR,[zd]:s.CONSTANT_ALPHA,[Hd]:s.ONE_MINUS_CONSTANT_ALPHA};function P(C,q,B,Z,st,lt,Pt,Rt,Nt,kt){if(C===ki){g===!0&&(dt(s.BLEND),g=!1);return}if(g===!1&&(mt(s.BLEND),g=!0),C!==wd){if(C!==_||kt!==I){if((d!==os||v!==os)&&(s.blendEquation(s.FUNC_ADD),d=os,v=os),kt)switch(C){case Ns:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yh:s.blendFunc(s.ONE,s.ONE);break;case Kh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case Ns:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yh:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Kh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}m=null,y=null,M=null,T=null,E.set(0,0,0),w=0,_=C,I=kt}return}st=st||q,lt=lt||B,Pt=Pt||Z,(q!==d||st!==v)&&(s.blendEquationSeparate(Yt[q],Yt[st]),d=q,v=st),(B!==m||Z!==y||lt!==M||Pt!==T)&&(s.blendFuncSeparate($t[B],$t[Z],$t[lt],$t[Pt]),m=B,y=Z,M=lt,T=Pt),(Rt.equals(E)===!1||Nt!==w)&&(s.blendColor(Rt.r,Rt.g,Rt.b,Nt),E.copy(Rt),w=Nt),_=C,I=!1}function ln(C,q){C.side===wn?dt(s.CULL_FACE):mt(s.CULL_FACE);let B=C.side===an;q&&(B=!B),Qt(B),C.blending===Ns&&C.transparent===!1?P(ki):P(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),r.setFunc(C.depthFunc),r.setTest(C.depthTest),r.setMask(C.depthWrite),i.setMask(C.colorWrite);let Z=C.stencilWrite;o.setTest(Z),Z&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ue(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(C){F!==C&&(C?s.frontFace(s.CW):s.frontFace(s.CCW),F=C)}function ne(C){C!==bd?(mt(s.CULL_FACE),C!==x&&(C===qh?s.cullFace(s.BACK):C===Sd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):dt(s.CULL_FACE),x=C}function Ut(C){C!==A&&(Q&&s.lineWidth(C),A=C)}function ue(C,q,B){C?(mt(s.POLYGON_OFFSET_FILL),(O!==q||X!==B)&&(s.polygonOffset(q,B),O=q,X=B)):dt(s.POLYGON_OFFSET_FILL)}function Ot(C){C?mt(s.SCISSOR_TEST):dt(s.SCISSOR_TEST)}function R(C){C===void 0&&(C=s.TEXTURE0+Y-1),K!==C&&(s.activeTexture(C),K=C)}function b(C,q,B){B===void 0&&(K===null?B=s.TEXTURE0+Y-1:B=K);let Z=ft[B];Z===void 0&&(Z={type:void 0,texture:void 0},ft[B]=Z),(Z.type!==C||Z.texture!==q)&&(K!==B&&(s.activeTexture(B),K=B),s.bindTexture(C,q||et[C]),Z.type=C,Z.texture=q)}function H(){let C=ft[K];C!==void 0&&C.type!==void 0&&(s.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function nt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function $(){try{s.texSubImage2D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function wt(){try{s.texSubImage3D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ht(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function _t(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function fe(){try{s.texStorage2D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ot(){try{s.texStorage3D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function at(){try{s.texImage2D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Bt(){try{s.texImage3D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ht(C){ee.equals(C)===!1&&(s.scissor(C.x,C.y,C.z,C.w),ee.copy(C))}function L(C){ge.equals(C)===!1&&(s.viewport(C.x,C.y,C.z,C.w),ge.copy(C))}function k(C,q){let B=c.get(q);B===void 0&&(B=new WeakMap,c.set(q,B));let Z=B.get(C);Z===void 0&&(Z=s.getUniformBlockIndex(q,C.name),B.set(C,Z))}function z(C,q){let Z=c.get(q).get(C);a.get(q)!==Z&&(s.uniformBlockBinding(q,Z,C.__bindingPointIndex),a.set(q,Z))}function tt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),l={},K=null,ft={},h={},u=new WeakMap,f=[],p=null,g=!1,_=null,d=null,m=null,y=null,v=null,M=null,T=null,E=new Lt(0,0,0),w=0,I=!1,F=null,x=null,A=null,O=null,X=null,ee.set(0,0,s.canvas.width,s.canvas.height),ge.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),o.reset()}return{buffers:{color:i,depth:r,stencil:o},enable:mt,disable:dt,bindFramebuffer:Ft,drawBuffers:Dt,useProgram:qt,setBlending:P,setMaterial:ln,setFlipSided:Qt,setCullFace:ne,setLineWidth:Ut,setPolygonOffset:ue,setScissorTest:Ot,activeTexture:R,bindTexture:b,unbindTexture:H,compressedTexImage2D:J,compressedTexImage3D:nt,texImage2D:at,texImage3D:Bt,updateUBOMapping:k,uniformBlockBinding:z,texStorage2D:fe,texStorage3D:ot,texSubImage2D:$,texSubImage3D:wt,compressedTexSubImage2D:ht,compressedTexSubImage3D:_t,scissor:Ht,viewport:L,reset:tt}}function Vu(s,t,e,n){let i=dx(n);switch(e){case pf:return s*t;case gf:return s*t;case _f:return s*t*2;case Dl:return s*t/i.components*i.byteLength;case Ul:return s*t/i.components*i.byteLength;case xf:return s*t*2/i.components*i.byteLength;case Ol:return s*t*2/i.components*i.byteLength;case mf:return s*t*3/i.components*i.byteLength;case Un:return s*t*4/i.components*i.byteLength;case Fl:return s*t*4/i.components*i.byteLength;case Mo:case bo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case So:case wo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Tc:case Cc:return Math.max(s,16)*Math.max(t,8)/4;case Ec:case Rc:return Math.max(s,8)*Math.max(t,8)/2;case Ic:case Pc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Lc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case kc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case zc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case qc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ao:case Yc:case Kc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case yf:case Zc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case jc:case Jc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dx(s){switch(s){case _i:case uf:return{byteLength:1,components:1};case Tr:case ff:case Or:return{byteLength:2,components:1};case Ll:case Nl:return{byteLength:2,components:4};case ls:case Pl:case Yn:return{byteLength:4,components:1};case df:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function px(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ie,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return p?new OffscreenCanvas(R,b):Rr("canvas")}function _(R,b,H){let J=1,nt=Ot(R);if((nt.width>H||nt.height>H)&&(J=H/Math.max(nt.width,nt.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let $=Math.floor(J*nt.width),wt=Math.floor(J*nt.height);u===void 0&&(u=g($,wt));let ht=b?g($,wt):u;return ht.width=$,ht.height=wt,ht.getContext("2d").drawImage(R,0,0,$,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+$+"x"+wt+")."),ht}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function d(R){return R.generateMipmaps&&R.minFilter!==on&&R.minFilter!==rn}function m(R){s.generateMipmap(R)}function y(R,b,H,J,nt=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=b;if(b===s.RED&&(H===s.FLOAT&&($=s.R32F),H===s.HALF_FLOAT&&($=s.R16F),H===s.UNSIGNED_BYTE&&($=s.R8)),b===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.R8UI),H===s.UNSIGNED_SHORT&&($=s.R16UI),H===s.UNSIGNED_INT&&($=s.R32UI),H===s.BYTE&&($=s.R8I),H===s.SHORT&&($=s.R16I),H===s.INT&&($=s.R32I)),b===s.RG&&(H===s.FLOAT&&($=s.RG32F),H===s.HALF_FLOAT&&($=s.RG16F),H===s.UNSIGNED_BYTE&&($=s.RG8)),b===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.RG8UI),H===s.UNSIGNED_SHORT&&($=s.RG16UI),H===s.UNSIGNED_INT&&($=s.RG32UI),H===s.BYTE&&($=s.RG8I),H===s.SHORT&&($=s.RG16I),H===s.INT&&($=s.RG32I)),b===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.RGB8UI),H===s.UNSIGNED_SHORT&&($=s.RGB16UI),H===s.UNSIGNED_INT&&($=s.RGB32UI),H===s.BYTE&&($=s.RGB8I),H===s.SHORT&&($=s.RGB16I),H===s.INT&&($=s.RGB32I)),b===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.RGBA8UI),H===s.UNSIGNED_SHORT&&($=s.RGBA16UI),H===s.UNSIGNED_INT&&($=s.RGBA32UI),H===s.BYTE&&($=s.RGBA8I),H===s.SHORT&&($=s.RGBA16I),H===s.INT&&($=s.RGBA32I)),b===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),b===s.RGBA){let wt=nt?To:pe.getTransfer(J);H===s.FLOAT&&($=s.RGBA32F),H===s.HALF_FLOAT&&($=s.RGBA16F),H===s.UNSIGNED_BYTE&&($=wt===Te?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(R,b){let H;return R?b===null||b===ls||b===zs?H=s.DEPTH24_STENCIL8:b===Yn?H=s.DEPTH32F_STENCIL8:b===Tr&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ls||b===zs?H=s.DEPTH_COMPONENT24:b===Yn?H=s.DEPTH_COMPONENT32F:b===Tr&&(H=s.DEPTH_COMPONENT16),H}function M(R,b){return d(R)===!0||R.isFramebufferTexture&&R.minFilter!==on&&R.minFilter!==rn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function T(R){let b=R.target;b.removeEventListener("dispose",T),w(b),b.isVideoTexture&&h.delete(b)}function E(R){let b=R.target;b.removeEventListener("dispose",E),F(b)}function w(R){let b=n.get(R);if(b.__webglInit===void 0)return;let H=R.source,J=f.get(H);if(J){let nt=J[b.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&I(R),Object.keys(J).length===0&&f.delete(H)}n.remove(R)}function I(R){let b=n.get(R);s.deleteTexture(b.__webglTexture);let H=R.source,J=f.get(H);delete J[b.__cacheKey],o.memory.textures--}function F(R){let b=n.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let nt=0;nt<b.__webglFramebuffer[J].length;nt++)s.deleteFramebuffer(b.__webglFramebuffer[J][nt]);else s.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)s.deleteFramebuffer(b.__webglFramebuffer[J]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let H=R.textures;for(let J=0,nt=H.length;J<nt;J++){let $=n.get(H[J]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(H[J])}n.remove(R)}let x=0;function A(){x=0}function O(){let R=x;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),x+=1,R}function X(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function Y(R,b){let H=n.get(R);if(R.isVideoTexture&&Ut(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ge(H,R,b);return}}e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+b)}function Q(R,b){let H=n.get(R);if(R.version>0&&H.__version!==R.version){ge(H,R,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+b)}function W(R,b){let H=n.get(R);if(R.version>0&&H.__version!==R.version){ge(H,R,b);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+b)}function it(R,b){let H=n.get(R);if(R.version>0&&H.__version!==R.version){j(H,R,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+b)}let K={[gi]:s.REPEAT,[pi]:s.CLAMP_TO_EDGE,[Er]:s.MIRRORED_REPEAT},ft={[on]:s.NEAREST,[Il]:s.NEAREST_MIPMAP_NEAREST,[Ps]:s.NEAREST_MIPMAP_LINEAR,[rn]:s.LINEAR,[br]:s.LINEAR_MIPMAP_NEAREST,[Dn]:s.LINEAR_MIPMAP_LINEAR},gt={[ep]:s.NEVER,[ap]:s.ALWAYS,[np]:s.LESS,[bf]:s.LEQUAL,[ip]:s.EQUAL,[op]:s.GEQUAL,[sp]:s.GREATER,[rp]:s.NOTEQUAL};function Mt(R,b){if(b.type===Yn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===rn||b.magFilter===br||b.magFilter===Ps||b.magFilter===Dn||b.minFilter===rn||b.minFilter===br||b.minFilter===Ps||b.minFilter===Dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,K[b.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,K[b.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,K[b.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,ft[b.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,ft[b.minFilter]),b.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,gt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===on||b.minFilter!==Ps&&b.minFilter!==Dn||b.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ee(R,b){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",T));let J=b.source,nt=f.get(J);nt===void 0&&(nt={},f.set(J,nt));let $=X(b);if($!==R.__cacheKey){nt[$]===void 0&&(nt[$]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),nt[$].usedTimes++;let wt=nt[R.__cacheKey];wt!==void 0&&(nt[R.__cacheKey].usedTimes--,wt.usedTimes===0&&I(b)),R.__cacheKey=$,R.__webglTexture=nt[$].texture}return H}function ge(R,b,H){let J=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=s.TEXTURE_3D);let nt=ee(R,b),$=b.source;e.bindTexture(J,R.__webglTexture,s.TEXTURE0+H);let wt=n.get($);if($.version!==wt.__version||nt===!0){e.activeTexture(s.TEXTURE0+H);let ht=pe.getPrimaries(pe.workingColorSpace),_t=b.colorSpace===Oi?null:pe.getPrimaries(b.colorSpace),fe=b.colorSpace===Oi||ht===_t?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let ot=_(b.image,!1,i.maxTextureSize);ot=ue(b,ot);let at=r.convert(b.format,b.colorSpace),Bt=r.convert(b.type),Ht=y(b.internalFormat,at,Bt,b.colorSpace,b.isVideoTexture);Mt(J,b);let L,k=b.mipmaps,z=b.isVideoTexture!==!0,tt=wt.__version===void 0||nt===!0,C=$.dataReady,q=M(b,ot);if(b.isDepthTexture)Ht=v(b.format===Hs,b.type),tt&&(z?e.texStorage2D(s.TEXTURE_2D,1,Ht,ot.width,ot.height):e.texImage2D(s.TEXTURE_2D,0,Ht,ot.width,ot.height,0,at,Bt,null));else if(b.isDataTexture)if(k.length>0){z&&tt&&e.texStorage2D(s.TEXTURE_2D,q,Ht,k[0].width,k[0].height);for(let B=0,Z=k.length;B<Z;B++)L=k[B],z?C&&e.texSubImage2D(s.TEXTURE_2D,B,0,0,L.width,L.height,at,Bt,L.data):e.texImage2D(s.TEXTURE_2D,B,Ht,L.width,L.height,0,at,Bt,L.data);b.generateMipmaps=!1}else z?(tt&&e.texStorage2D(s.TEXTURE_2D,q,Ht,ot.width,ot.height),C&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot.width,ot.height,at,Bt,ot.data)):e.texImage2D(s.TEXTURE_2D,0,Ht,ot.width,ot.height,0,at,Bt,ot.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){z&&tt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,q,Ht,k[0].width,k[0].height,ot.depth);for(let B=0,Z=k.length;B<Z;B++)if(L=k[B],b.format!==Un)if(at!==null)if(z){if(C)if(b.layerUpdates.size>0){let st=Vu(L.width,L.height,b.format,b.type);for(let lt of b.layerUpdates){let Pt=L.data.subarray(lt*st/L.data.BYTES_PER_ELEMENT,(lt+1)*st/L.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,B,0,0,lt,L.width,L.height,1,at,Pt,0,0)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,B,0,0,0,L.width,L.height,ot.depth,at,L.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,B,Ht,L.width,L.height,ot.depth,0,L.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?C&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,B,0,0,0,L.width,L.height,ot.depth,at,Bt,L.data):e.texImage3D(s.TEXTURE_2D_ARRAY,B,Ht,L.width,L.height,ot.depth,0,at,Bt,L.data)}else{z&&tt&&e.texStorage2D(s.TEXTURE_2D,q,Ht,k[0].width,k[0].height);for(let B=0,Z=k.length;B<Z;B++)L=k[B],b.format!==Un?at!==null?z?C&&e.compressedTexSubImage2D(s.TEXTURE_2D,B,0,0,L.width,L.height,at,L.data):e.compressedTexImage2D(s.TEXTURE_2D,B,Ht,L.width,L.height,0,L.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?C&&e.texSubImage2D(s.TEXTURE_2D,B,0,0,L.width,L.height,at,Bt,L.data):e.texImage2D(s.TEXTURE_2D,B,Ht,L.width,L.height,0,at,Bt,L.data)}else if(b.isDataArrayTexture)if(z){if(tt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,q,Ht,ot.width,ot.height,ot.depth),C)if(b.layerUpdates.size>0){let B=Vu(ot.width,ot.height,b.format,b.type);for(let Z of b.layerUpdates){let st=ot.data.subarray(Z*B/ot.data.BYTES_PER_ELEMENT,(Z+1)*B/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,ot.width,ot.height,1,at,Bt,st)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,at,Bt,ot.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ht,ot.width,ot.height,ot.depth,0,at,Bt,ot.data);else if(b.isData3DTexture)z?(tt&&e.texStorage3D(s.TEXTURE_3D,q,Ht,ot.width,ot.height,ot.depth),C&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,at,Bt,ot.data)):e.texImage3D(s.TEXTURE_3D,0,Ht,ot.width,ot.height,ot.depth,0,at,Bt,ot.data);else if(b.isFramebufferTexture){if(tt)if(z)e.texStorage2D(s.TEXTURE_2D,q,Ht,ot.width,ot.height);else{let B=ot.width,Z=ot.height;for(let st=0;st<q;st++)e.texImage2D(s.TEXTURE_2D,st,Ht,B,Z,0,at,Bt,null),B>>=1,Z>>=1}}else if(k.length>0){if(z&&tt){let B=Ot(k[0]);e.texStorage2D(s.TEXTURE_2D,q,Ht,B.width,B.height)}for(let B=0,Z=k.length;B<Z;B++)L=k[B],z?C&&e.texSubImage2D(s.TEXTURE_2D,B,0,0,at,Bt,L):e.texImage2D(s.TEXTURE_2D,B,Ht,at,Bt,L);b.generateMipmaps=!1}else if(z){if(tt){let B=Ot(ot);e.texStorage2D(s.TEXTURE_2D,q,Ht,B.width,B.height)}C&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,at,Bt,ot)}else e.texImage2D(s.TEXTURE_2D,0,Ht,at,Bt,ot);d(b)&&m(J),wt.__version=$.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function j(R,b,H){if(b.image.length!==6)return;let J=ee(R,b),nt=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+H);let $=n.get(nt);if(nt.version!==$.__version||J===!0){e.activeTexture(s.TEXTURE0+H);let wt=pe.getPrimaries(pe.workingColorSpace),ht=b.colorSpace===Oi?null:pe.getPrimaries(b.colorSpace),_t=b.colorSpace===Oi||wt===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let fe=b.isCompressedTexture||b.image[0].isCompressedTexture,ot=b.image[0]&&b.image[0].isDataTexture,at=[];for(let Z=0;Z<6;Z++)!fe&&!ot?at[Z]=_(b.image[Z],!0,i.maxCubemapSize):at[Z]=ot?b.image[Z].image:b.image[Z],at[Z]=ue(b,at[Z]);let Bt=at[0],Ht=r.convert(b.format,b.colorSpace),L=r.convert(b.type),k=y(b.internalFormat,Ht,L,b.colorSpace),z=b.isVideoTexture!==!0,tt=$.__version===void 0||J===!0,C=nt.dataReady,q=M(b,Bt);Mt(s.TEXTURE_CUBE_MAP,b);let B;if(fe){z&&tt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,q,k,Bt.width,Bt.height);for(let Z=0;Z<6;Z++){B=at[Z].mipmaps;for(let st=0;st<B.length;st++){let lt=B[st];b.format!==Un?Ht!==null?z?C&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,st,0,0,lt.width,lt.height,Ht,lt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,st,k,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?C&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,st,0,0,lt.width,lt.height,Ht,L,lt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,st,k,lt.width,lt.height,0,Ht,L,lt.data)}}}else{if(B=b.mipmaps,z&&tt){B.length>0&&q++;let Z=Ot(at[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,q,k,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ot){z?C&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,at[Z].width,at[Z].height,Ht,L,at[Z].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,k,at[Z].width,at[Z].height,0,Ht,L,at[Z].data);for(let st=0;st<B.length;st++){let Pt=B[st].image[Z].image;z?C&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,st+1,0,0,Pt.width,Pt.height,Ht,L,Pt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,st+1,k,Pt.width,Pt.height,0,Ht,L,Pt.data)}}else{z?C&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ht,L,at[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,k,Ht,L,at[Z]);for(let st=0;st<B.length;st++){let lt=B[st];z?C&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,st+1,0,0,Ht,L,lt.image[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,st+1,k,Ht,L,lt.image[Z])}}}d(b)&&m(s.TEXTURE_CUBE_MAP),$.__version=nt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function et(R,b,H,J,nt,$){let wt=r.convert(H.format,H.colorSpace),ht=r.convert(H.type),_t=y(H.internalFormat,wt,ht,H.colorSpace);if(!n.get(b).__hasExternalTextures){let ot=Math.max(1,b.width>>$),at=Math.max(1,b.height>>$);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,$,_t,ot,at,b.depth,0,wt,ht,null):e.texImage2D(nt,$,_t,ot,at,0,wt,ht,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),ne(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,nt,n.get(H).__webglTexture,0,Qt(b)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,nt,n.get(H).__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function mt(R,b,H){if(s.bindRenderbuffer(s.RENDERBUFFER,R),b.depthBuffer){let J=b.depthTexture,nt=J&&J.isDepthTexture?J.type:null,$=v(b.stencilBuffer,nt),wt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=Qt(b);ne(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,$,b.width,b.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,$,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,$,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,wt,s.RENDERBUFFER,R)}else{let J=b.textures;for(let nt=0;nt<J.length;nt++){let $=J[nt],wt=r.convert($.format,$.colorSpace),ht=r.convert($.type),_t=y($.internalFormat,wt,ht,$.colorSpace),fe=Qt(b);H&&ne(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe,_t,b.width,b.height):ne(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe,_t,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,_t,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function dt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);let J=n.get(b.depthTexture).__webglTexture,nt=Qt(b);if(b.depthTexture.format===Ds)ne(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(b.depthTexture.format===Hs)ne(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ft(R){let b=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){let nt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",nt)};J.addEventListener("dispose",nt),b.__depthDisposeCallback=nt}b.__boundDepthTexture=J}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");dt(b.__webglFramebuffer,R)}else if(H){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=s.createRenderbuffer(),mt(b.__webglDepthbuffer[J],R,!1);else{let nt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,$)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),mt(b.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,nt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(R,b,H){let J=n.get(R);b!==void 0&&et(J.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Ft(R)}function qt(R){let b=R.texture,H=n.get(R),J=n.get(b);R.addEventListener("dispose",E);let nt=R.textures,$=R.isWebGLCubeRenderTarget===!0,wt=nt.length>1;if(wt||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=b.version,o.memory.textures++),$){H.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[ht]=[];for(let _t=0;_t<b.mipmaps.length;_t++)H.__webglFramebuffer[ht][_t]=s.createFramebuffer()}else H.__webglFramebuffer[ht]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let ht=0;ht<b.mipmaps.length;ht++)H.__webglFramebuffer[ht]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(wt)for(let ht=0,_t=nt.length;ht<_t;ht++){let fe=n.get(nt[ht]);fe.__webglTexture===void 0&&(fe.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&ne(R)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ht=0;ht<nt.length;ht++){let _t=nt[ht];H.__webglColorRenderbuffer[ht]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[ht]);let fe=r.convert(_t.format,_t.colorSpace),ot=r.convert(_t.type),at=y(_t.internalFormat,fe,ot,_t.colorSpace,R.isXRRenderTarget===!0),Bt=Qt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Bt,at,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,H.__webglColorRenderbuffer[ht])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),mt(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Mt(s.TEXTURE_CUBE_MAP,b);for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0)for(let _t=0;_t<b.mipmaps.length;_t++)et(H.__webglFramebuffer[ht][_t],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,_t);else et(H.__webglFramebuffer[ht],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);d(b)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ht=0,_t=nt.length;ht<_t;ht++){let fe=nt[ht],ot=n.get(fe);e.bindTexture(s.TEXTURE_2D,ot.__webglTexture),Mt(s.TEXTURE_2D,fe),et(H.__webglFramebuffer,R,fe,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,0),d(fe)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let ht=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ht=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,J.__webglTexture),Mt(ht,b),b.mipmaps&&b.mipmaps.length>0)for(let _t=0;_t<b.mipmaps.length;_t++)et(H.__webglFramebuffer[_t],R,b,s.COLOR_ATTACHMENT0,ht,_t);else et(H.__webglFramebuffer,R,b,s.COLOR_ATTACHMENT0,ht,0);d(b)&&m(ht),e.unbindTexture()}R.depthBuffer&&Ft(R)}function Yt(R){let b=R.textures;for(let H=0,J=b.length;H<J;H++){let nt=b[H];if(d(nt)){let $=R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,wt=n.get(nt).__webglTexture;e.bindTexture($,wt),m($),e.unbindTexture()}}}let $t=[],P=[];function ln(R){if(R.samples>0){if(ne(R)===!1){let b=R.textures,H=R.width,J=R.height,nt=s.COLOR_BUFFER_BIT,$=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=n.get(R),ht=b.length>1;if(ht)for(let _t=0;_t<b.length;_t++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let _t=0;_t<b.length;_t++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),ht){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);let fe=n.get(b[_t]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,fe,0)}s.blitFramebuffer(0,0,H,J,0,0,H,J,nt,s.NEAREST),c===!0&&($t.length=0,P.length=0,$t.push(s.COLOR_ATTACHMENT0+_t),R.depthBuffer&&R.resolveDepthBuffer===!1&&($t.push($),P.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,P)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,$t))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ht)for(let _t=0;_t<b.length;_t++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);let fe=n.get(b[_t]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,fe,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let b=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Qt(R){return Math.min(i.maxSamples,R.samples)}function ne(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ut(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function ue(R,b){let H=R.colorSpace,J=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Ze&&H!==Oi&&(pe.getTransfer(H)===Te?(J!==Un||nt!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function Ot(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=A,this.setTexture2D=Y,this.setTexture2DArray=Q,this.setTexture3D=W,this.setTextureCube=it,this.rebindTextures=Dt,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=et,this.useMultisampledRTT=ne}function mx(s,t){function e(n,i=Oi){let r,o=pe.getTransfer(i);if(n===_i)return s.UNSIGNED_BYTE;if(n===Ll)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Nl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===df)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===uf)return s.BYTE;if(n===ff)return s.SHORT;if(n===Tr)return s.UNSIGNED_SHORT;if(n===Pl)return s.INT;if(n===ls)return s.UNSIGNED_INT;if(n===Yn)return s.FLOAT;if(n===Or)return s.HALF_FLOAT;if(n===pf)return s.ALPHA;if(n===mf)return s.RGB;if(n===Un)return s.RGBA;if(n===gf)return s.LUMINANCE;if(n===_f)return s.LUMINANCE_ALPHA;if(n===Ds)return s.DEPTH_COMPONENT;if(n===Hs)return s.DEPTH_STENCIL;if(n===Dl)return s.RED;if(n===Ul)return s.RED_INTEGER;if(n===xf)return s.RG;if(n===Ol)return s.RG_INTEGER;if(n===Fl)return s.RGBA_INTEGER;if(n===Mo||n===bo||n===So||n===wo)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ec||n===Tc||n===Rc||n===Cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ic||n===Pc||n===Lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ic||n===Pc)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nc||n===Dc||n===Uc||n===Oc||n===Fc||n===kc||n===Bc||n===zc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ao||n===Yc||n===Kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ao)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yf||n===Zc||n===jc||n===Jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var fl=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},_n=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},gx={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let d=e.getJointPose(_,n),m=this._getHandJoint(l,_);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gx)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xx=`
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

}`,dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Je,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pn({vertexShader:_x,fragmentShader:xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new ko(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pl=class extends zi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null,_=new dl,d=e.getContextAttributes(),m=null,y=null,v=[],M=[],T=new ie,E=null,w=new Ve;w.layers.enable(1),w.viewport=new _e;let I=new Ve;I.layers.enable(2),I.viewport=new _e;let F=[w,I],x=new fl;x.layers.enable(1),x.layers.enable(2);let A=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let et=v[j];return et===void 0&&(et=new Ar,v[j]=et),et.getTargetRaySpace()},this.getControllerGrip=function(j){let et=v[j];return et===void 0&&(et=new Ar,v[j]=et),et.getGripSpace()},this.getHand=function(j){let et=v[j];return et===void 0&&(et=new Ar,v[j]=et),et.getHandSpace()};function X(j){let et=M.indexOf(j.inputSource);if(et===-1)return;let mt=v[et];mt!==void 0&&(mt.update(j.inputSource,j.frame,l||o),mt.dispatchEvent({type:j.type,data:j.inputSource}))}function Y(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",Q);for(let j=0;j<v.length;j++){let et=M[j];et!==null&&(M[j]=null,v[j].disconnect(et))}A=null,O=null,_.reset(),t.setRenderTarget(m),p=null,f=null,u=null,i=null,y=null,ge.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",Q),d.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),i.renderState.layers===void 0){let et={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new xi(p.framebufferWidth,p.framebufferHeight,{format:Un,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil})}else{let et=null,mt=null,dt=null;d.depth&&(dt=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=d.stencil?Hs:Ds,mt=d.stencil?zs:ls);let Ft={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Ft),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new xi(f.textureWidth,f.textureHeight,{format:Un,type:_i,depthTexture:new zo(f.textureWidth,f.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ge.setContext(i),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Q(j){for(let et=0;et<j.removed.length;et++){let mt=j.removed[et],dt=M.indexOf(mt);dt>=0&&(M[dt]=null,v[dt].disconnect(mt))}for(let et=0;et<j.added.length;et++){let mt=j.added[et],dt=M.indexOf(mt);if(dt===-1){for(let Dt=0;Dt<v.length;Dt++)if(Dt>=M.length){M.push(mt),dt=Dt;break}else if(M[Dt]===null){M[Dt]=mt,dt=Dt;break}if(dt===-1)break}let Ft=v[dt];Ft&&Ft.connect(mt)}}let W=new D,it=new D;function K(j,et,mt){W.setFromMatrixPosition(et.matrixWorld),it.setFromMatrixPosition(mt.matrixWorld);let dt=W.distanceTo(it),Ft=et.projectionMatrix.elements,Dt=mt.projectionMatrix.elements,qt=Ft[14]/(Ft[10]-1),Yt=Ft[14]/(Ft[10]+1),$t=(Ft[9]+1)/Ft[5],P=(Ft[9]-1)/Ft[5],ln=(Ft[8]-1)/Ft[0],Qt=(Dt[8]+1)/Dt[0],ne=qt*ln,Ut=qt*Qt,ue=dt/(-ln+Qt),Ot=ue*-ln;if(et.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ot),j.translateZ(ue),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ft[10]===-1)j.projectionMatrix.copy(et.projectionMatrix),j.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let R=qt+ue,b=Yt+ue,H=ne-Ot,J=Ut+(dt-Ot),nt=$t*Yt/b*R,$=P*Yt/b*R;j.projectionMatrix.makePerspective(H,J,nt,$,R,b),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ft(j,et){et===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(et.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let et=j.near,mt=j.far;_.texture!==null&&(_.depthNear>0&&(et=_.depthNear),_.depthFar>0&&(mt=_.depthFar)),x.near=I.near=w.near=et,x.far=I.far=w.far=mt,(A!==x.near||O!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),A=x.near,O=x.far);let dt=j.parent,Ft=x.cameras;ft(x,dt);for(let Dt=0;Dt<Ft.length;Dt++)ft(Ft[Dt],dt);Ft.length===2?K(x,w,I):x.projectionMatrix.copy(w.projectionMatrix),gt(j,x,dt)};function gt(j,et,mt){mt===null?j.matrix.copy(et.matrixWorld):(j.matrix.copy(mt.matrixWorld),j.matrix.invert(),j.matrix.multiply(et.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(et.projectionMatrix),j.projectionMatrixInverse.copy(et.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ws*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let Mt=null;function ee(j,et){if(h=et.getViewerPose(l||o),g=et,h!==null){let mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let dt=!1;mt.length!==x.cameras.length&&(x.cameras.length=0,dt=!0);for(let Dt=0;Dt<mt.length;Dt++){let qt=mt[Dt],Yt=null;if(p!==null)Yt=p.getViewport(qt);else{let P=u.getViewSubImage(f,qt);Yt=P.viewport,Dt===0&&(t.setRenderTargetTextures(y,P.colorTexture,f.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(y))}let $t=F[Dt];$t===void 0&&($t=new Ve,$t.layers.enable(Dt),$t.viewport=new _e,F[Dt]=$t),$t.matrix.fromArray(qt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(qt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Dt===0&&(x.matrix.copy($t.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),dt===!0&&x.cameras.push($t)}let Ft=i.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")){let Dt=u.getDepthInformation(mt[0]);Dt&&Dt.isValid&&Dt.texture&&_.init(t,Dt,i.renderState)}}for(let mt=0;mt<v.length;mt++){let dt=M[mt],Ft=v[mt];dt!==null&&Ft!==void 0&&Ft.update(dt,et,l||o)}Mt&&Mt(j,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let ge=new Tf;ge.setAnimationLoop(ee),this.setAnimationLoop=function(j){Mt=j},this.dispose=function(){}}},ss=new En,yx=new Gt;function vx(s,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,Ef(s)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function i(d,m,y,v,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(d,m):m.isMeshToonMaterial?(r(d,m),u(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,M)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),_(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?c(d,m,y,v):m.isSpriteMaterial?l(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===an&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===an&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let y=t.get(m),v=y.envMap,M=y.envMapRotation;v&&(d.envMap.value=v,ss.copy(M),ss.x*=-1,ss.y*=-1,ss.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),d.envMapRotation.value.setFromMatrix4(yx.makeRotationFromEuler(ss)),d.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function c(d,m,y,v){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*y,d.scale.value=v*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function l(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function u(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,y){d.ior.value=m.ior,m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function _(d,m){let y=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Mx(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let M=v.program;n.uniformBlockBinding(y,M)}function l(y,v){let M=i[y.id];M===void 0&&(g(y),M=h(y),i[y.id]=M,y.addEventListener("dispose",d));let T=v.program;n.updateUBOMapping(y,T);let E=t.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function h(y){let v=u();y.__bindingPointIndex=v;let M=s.createBuffer(),T=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,T,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,M),M}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=i[y.id],M=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let E=0,w=M.length;E<w;E++){let I=Array.isArray(M[E])?M[E]:[M[E]];for(let F=0,x=I.length;F<x;F++){let A=I[F];if(p(A,E,F,T)===!0){let O=A.__offset,X=Array.isArray(A.value)?A.value:[A.value],Y=0;for(let Q=0;Q<X.length;Q++){let W=X[Q],it=_(W);typeof W=="number"||typeof W=="boolean"?(A.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,O+Y,A.__data)):W.isMatrix3?(A.__data[0]=W.elements[0],A.__data[1]=W.elements[1],A.__data[2]=W.elements[2],A.__data[3]=0,A.__data[4]=W.elements[3],A.__data[5]=W.elements[4],A.__data[6]=W.elements[5],A.__data[7]=0,A.__data[8]=W.elements[6],A.__data[9]=W.elements[7],A.__data[10]=W.elements[8],A.__data[11]=0):(W.toArray(A.__data,Y),Y+=it.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(y,v,M,T){let E=y.value,w=v+"_"+M;if(T[w]===void 0)return typeof E=="number"||typeof E=="boolean"?T[w]=E:T[w]=E.clone(),!0;{let I=T[w];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return T[w]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(y){let v=y.uniforms,M=0,T=16;for(let w=0,I=v.length;w<I;w++){let F=Array.isArray(v[w])?v[w]:[v[w]];for(let x=0,A=F.length;x<A;x++){let O=F[x],X=Array.isArray(O.value)?O.value:[O.value];for(let Y=0,Q=X.length;Y<Q;Y++){let W=X[Y],it=_(W),K=M%T,ft=K%it.boundary,gt=K+ft;M+=ft,gt!==0&&T-gt<it.storage&&(M+=T-gt),O.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=it.storage}}}let E=M%T;return E>0&&(M+=T-E),y.__size=M,y.__cache={},this}function _(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function d(y){let v=y.target;v.removeEventListener("dispose",d);let M=o.indexOf(v.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function m(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}var Ho=class{constructor(t={}){let{canvas:e=wp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),g=new Int32Array(4),_=null,d=null,m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=Bi,this.toneMappingExposure=1;let v=this,M=!1,T=0,E=0,w=null,I=-1,F=null,x=new _e,A=new _e,O=null,X=new Lt(0),Y=0,Q=e.width,W=e.height,it=1,K=null,ft=null,gt=new _e(0,0,Q,W),Mt=new _e(0,0,Q,W),ee=!1,ge=new Cr,j=!1,et=!1,mt=new Gt,dt=new Gt,Ft=new D,Dt=new _e,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function $t(){return w===null?it:1}let P=n;function ln(S,N){return e.getContext(S,N)}try{let S={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Tl}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",st,!1),e.addEventListener("webglcontextcreationerror",lt,!1),P===null){let N="webgl2";if(P=ln(N,S),P===null)throw ln(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Qt,ne,Ut,ue,Ot,R,b,H,J,nt,$,wt,ht,_t,fe,ot,at,Bt,Ht,L,k,z,tt,C;function q(){Qt=new Fg(P),Qt.init(),z=new mx(P,Qt),ne=new Pg(P,Qt,t,z),Ut=new fx(P),ne.reverseDepthBuffer&&Ut.buffers.depth.setReversed(!0),ue=new zg(P),Ot=new Q_,R=new px(P,Qt,Ut,Ot,ne,z,ue),b=new Ng(v),H=new Og(v),J=new Yp(P),tt=new Cg(P,J),nt=new kg(P,J,ue,tt),$=new Vg(P,nt,J,ue),Ht=new Hg(P,ne,R),ot=new Lg(Ot),wt=new $_(v,b,H,Qt,ne,tt,ot),ht=new vx(v,Ot),_t=new ex,fe=new ax(Qt),Bt=new Rg(v,b,H,Ut,$,f,c),at=new hx(v,$,ne),C=new Mx(P,ue,ne,Ut),L=new Ig(P,Qt,ue),k=new Bg(P,Qt,ue),ue.programs=wt.programs,v.capabilities=ne,v.extensions=Qt,v.properties=Ot,v.renderLists=_t,v.shadowMap=at,v.state=Ut,v.info=ue}q();let B=new pl(v,P);this.xr=B,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let S=Qt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Qt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(S){S!==void 0&&(it=S,this.setSize(Q,W,!1))},this.getSize=function(S){return S.set(Q,W)},this.setSize=function(S,N,G=!0){if(B.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=S,W=N,e.width=Math.floor(S*it),e.height=Math.floor(N*it),G===!0&&(e.style.width=S+"px",e.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(Q*it,W*it).floor()},this.setDrawingBufferSize=function(S,N,G){Q=S,W=N,it=G,e.width=Math.floor(S*G),e.height=Math.floor(N*G),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(x)},this.getViewport=function(S){return S.copy(gt)},this.setViewport=function(S,N,G,V){S.isVector4?gt.set(S.x,S.y,S.z,S.w):gt.set(S,N,G,V),Ut.viewport(x.copy(gt).multiplyScalar(it).round())},this.getScissor=function(S){return S.copy(Mt)},this.setScissor=function(S,N,G,V){S.isVector4?Mt.set(S.x,S.y,S.z,S.w):Mt.set(S,N,G,V),Ut.scissor(A.copy(Mt).multiplyScalar(it).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(S){Ut.setScissorTest(ee=S)},this.setOpaqueSort=function(S){K=S},this.setTransparentSort=function(S){ft=S},this.getClearColor=function(S){return S.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(S=!0,N=!0,G=!0){let V=0;if(S){let U=!1;if(w!==null){let ct=w.texture.format;U=ct===Fl||ct===Ol||ct===Ul}if(U){let ct=w.texture.type,pt=ct===_i||ct===ls||ct===Tr||ct===zs||ct===Ll||ct===Nl,bt=Bt.getClearColor(),Et=Bt.getClearAlpha(),zt=bt.r,Vt=bt.g,Ct=bt.b;pt?(p[0]=zt,p[1]=Vt,p[2]=Ct,p[3]=Et,P.clearBufferuiv(P.COLOR,0,p)):(g[0]=zt,g[1]=Vt,g[2]=Ct,g[3]=Et,P.clearBufferiv(P.COLOR,0,g))}else V|=P.COLOR_BUFFER_BIT}N&&(V|=P.DEPTH_BUFFER_BIT,P.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),G&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),_t.dispose(),fe.dispose(),Ot.dispose(),b.dispose(),H.dispose(),$.dispose(),tt.dispose(),C.dispose(),wt.dispose(),B.dispose(),B.removeEventListener("sessionstart",St),B.removeEventListener("sessionend",yt),At.stop()};function Z(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function st(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let S=ue.autoReset,N=at.enabled,G=at.autoUpdate,V=at.needsUpdate,U=at.type;q(),ue.autoReset=S,at.enabled=N,at.autoUpdate=G,at.needsUpdate=V,at.type=U}function lt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Pt(S){let N=S.target;N.removeEventListener("dispose",Pt),Rt(N)}function Rt(S){Nt(S),Ot.remove(S)}function Nt(S){let N=Ot.get(S).programs;N!==void 0&&(N.forEach(function(G){wt.releaseProgram(G)}),S.isShaderMaterial&&wt.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,G,V,U,ct){N===null&&(N=qt);let pt=U.isMesh&&U.matrixWorld.determinant()<0,bt=He(S,N,G,V,U);Ut.setMaterial(V,pt);let Et=G.index,zt=1;if(V.wireframe===!0){if(Et=nt.getWireframeAttribute(G),Et===void 0)return;zt=2}let Vt=G.drawRange,Ct=G.attributes.position,Me=Vt.start*zt,Ee=(Vt.start+Vt.count)*zt;ct!==null&&(Me=Math.max(Me,ct.start*zt),Ee=Math.min(Ee,(ct.start+ct.count)*zt)),Et!==null?(Me=Math.max(Me,0),Ee=Math.min(Ee,Et.count)):Ct!=null&&(Me=Math.max(Me,0),Ee=Math.min(Ee,Ct.count));let De=Ee-Me;if(De<0||De===1/0)return;tt.setup(U,V,bt,G,Et);let vn,ye=L;if(Et!==null&&(vn=J.get(Et),ye=k,ye.setIndex(vn)),U.isMesh)V.wireframe===!0?(Ut.setLineWidth(V.wireframeLinewidth*$t()),ye.setMode(P.LINES)):ye.setMode(P.TRIANGLES);else if(U.isLine){let It=V.linewidth;It===void 0&&(It=1),Ut.setLineWidth(It*$t()),U.isLineSegments?ye.setMode(P.LINES):U.isLineLoop?ye.setMode(P.LINE_LOOP):ye.setMode(P.LINE_STRIP)}else U.isPoints?ye.setMode(P.POINTS):U.isSprite&&ye.setMode(P.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ye.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))ye.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let It=U._multiDrawStarts,je=U._multiDrawCounts,ve=U._multiDrawCount,Vn=Et?J.get(Et).bytesPerElement:1,ps=Ot.get(V).currentProgram.getUniforms();for(let Mn=0;Mn<ve;Mn++)ps.setValue(P,"_gl_DrawID",Mn),ye.render(It[Mn]/Vn,je[Mn])}else if(U.isInstancedMesh)ye.renderInstances(Me,De,U.count);else if(G.isInstancedBufferGeometry){let It=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,je=Math.min(G.instanceCount,It);ye.renderInstances(Me,De,je)}else ye.render(Me,De)};function kt(S,N,G){S.transparent===!0&&S.side===wn&&S.forceSinglePass===!1?(S.side=an,S.needsUpdate=!0,me(S,N,G),S.side=ei,S.needsUpdate=!0,me(S,N,G),S.side=wn):me(S,N,G)}this.compile=function(S,N,G=null){G===null&&(G=S),d=fe.get(G),d.init(N),y.push(d),G.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),S!==G&&S.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),d.setupLights();let V=new Set;return S.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let ct=U.material;if(ct)if(Array.isArray(ct))for(let pt=0;pt<ct.length;pt++){let bt=ct[pt];kt(bt,G,U),V.add(bt)}else kt(ct,G,U),V.add(ct)}),y.pop(),d=null,V},this.compileAsync=function(S,N,G=null){let V=this.compile(S,N,G);return new Promise(U=>{function ct(){if(V.forEach(function(pt){Ot.get(pt).currentProgram.isReady()&&V.delete(pt)}),V.size===0){U(S);return}setTimeout(ct,10)}Qt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let vt=null;function xt(S){vt&&vt(S)}function St(){At.stop()}function yt(){At.start()}let At=new Tf;At.setAnimationLoop(xt),typeof self<"u"&&At.setContext(self),this.setAnimationLoop=function(S){vt=S,B.setAnimationLoop(S),S===null?At.stop():At.start()},B.addEventListener("sessionstart",St),B.addEventListener("sessionend",yt),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(B.cameraAutoUpdate===!0&&B.updateCamera(N),N=B.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,N,w),d=fe.get(S,y.length),d.init(N),y.push(d),dt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ge.setFromProjectionMatrix(dt),et=this.localClippingEnabled,j=ot.init(this.clippingPlanes,et),_=_t.get(S,m.length),_.init(),m.push(_),B.enabled===!0&&B.isPresenting===!0){let ct=v.xr.getDepthSensingMesh();ct!==null&&Xt(ct,N,-1/0,v.sortObjects)}Xt(S,N,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(K,ft),Yt=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,Yt&&Bt.addToRenderList(_,S),this.info.render.frame++,j===!0&&ot.beginShadows();let G=d.state.shadowsArray;at.render(G,S,N),j===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=_.opaque,U=_.transmissive;if(d.setupLights(),N.isArrayCamera){let ct=N.cameras;if(U.length>0)for(let pt=0,bt=ct.length;pt<bt;pt++){let Et=ct[pt];Jt(V,U,S,Et)}Yt&&Bt.render(S);for(let pt=0,bt=ct.length;pt<bt;pt++){let Et=ct[pt];Le(_,S,Et,Et.viewport)}}else U.length>0&&Jt(V,U,S,N),Yt&&Bt.render(S),Le(_,S,N);w!==null&&(R.updateMultisampleRenderTarget(w),R.updateRenderTargetMipmap(w)),S.isScene===!0&&S.onAfterRender(v,S,N),tt.resetDefaultState(),I=-1,F=null,y.pop(),y.length>0?(d=y[y.length-1],j===!0&&ot.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function Xt(S,N,G,V){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ge.intersectsSprite(S)){V&&Dt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(dt);let pt=$.update(S),bt=S.material;bt.visible&&_.push(S,pt,bt,G,Dt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ge.intersectsObject(S))){let pt=$.update(S),bt=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Dt.copy(S.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Dt.copy(pt.boundingSphere.center)),Dt.applyMatrix4(S.matrixWorld).applyMatrix4(dt)),Array.isArray(bt)){let Et=pt.groups;for(let zt=0,Vt=Et.length;zt<Vt;zt++){let Ct=Et[zt],Me=bt[Ct.materialIndex];Me&&Me.visible&&_.push(S,pt,Me,G,Dt.z,Ct)}}else bt.visible&&_.push(S,pt,bt,G,Dt.z,null)}}let ct=S.children;for(let pt=0,bt=ct.length;pt<bt;pt++)Xt(ct[pt],N,G,V)}function Le(S,N,G,V){let U=S.opaque,ct=S.transmissive,pt=S.transparent;d.setupLightsView(G),j===!0&&ot.setGlobalState(v.clippingPlanes,G),V&&Ut.viewport(x.copy(V)),U.length>0&&de(U,N,G),ct.length>0&&de(ct,N,G),pt.length>0&&de(pt,N,G),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function Jt(S,N,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[V.id]===void 0&&(d.state.transmissionRenderTarget[V.id]=new xi(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?Or:_i,minFilter:Dn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));let ct=d.state.transmissionRenderTarget[V.id],pt=V.viewport||x;ct.setSize(pt.z,pt.w);let bt=v.getRenderTarget();v.setRenderTarget(ct),v.getClearColor(X),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),Yt&&Bt.render(G);let Et=v.toneMapping;v.toneMapping=Bi;let zt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),d.setupLightsView(V),j===!0&&ot.setGlobalState(v.clippingPlanes,V),de(S,G,V),R.updateMultisampleRenderTarget(ct),R.updateRenderTargetMipmap(ct),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Ct=0,Me=N.length;Ct<Me;Ct++){let Ee=N[Ct],De=Ee.object,vn=Ee.geometry,ye=Ee.material,It=Ee.group;if(ye.side===wn&&De.layers.test(V.layers)){let je=ye.side;ye.side=an,ye.needsUpdate=!0,ce(De,G,V,vn,ye,It),ye.side=je,ye.needsUpdate=!0,Vt=!0}}Vt===!0&&(R.updateMultisampleRenderTarget(ct),R.updateRenderTargetMipmap(ct))}v.setRenderTarget(bt),v.setClearColor(X,Y),zt!==void 0&&(V.viewport=zt),v.toneMapping=Et}function de(S,N,G){let V=N.isScene===!0?N.overrideMaterial:null;for(let U=0,ct=S.length;U<ct;U++){let pt=S[U],bt=pt.object,Et=pt.geometry,zt=V===null?pt.material:V,Vt=pt.group;bt.layers.test(G.layers)&&ce(bt,N,G,Et,zt,Vt)}}function ce(S,N,G,V,U,ct){S.onBeforeRender(v,N,G,V,U,ct),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),U.onBeforeRender(v,N,G,V,S,ct),U.transparent===!0&&U.side===wn&&U.forceSinglePass===!1?(U.side=an,U.needsUpdate=!0,v.renderBufferDirect(G,N,V,U,S,ct),U.side=ei,U.needsUpdate=!0,v.renderBufferDirect(G,N,V,U,S,ct),U.side=wn):v.renderBufferDirect(G,N,V,U,S,ct),S.onAfterRender(v,N,G,V,U,ct)}function me(S,N,G){N.isScene!==!0&&(N=qt);let V=Ot.get(S),U=d.state.lights,ct=d.state.shadowsArray,pt=U.state.version,bt=wt.getParameters(S,U.state,ct,N,G),Et=wt.getProgramCacheKey(bt),zt=V.programs;V.environment=S.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(S.isMeshStandardMaterial?H:b).get(S.envMap||V.environment),V.envMapRotation=V.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,zt===void 0&&(S.addEventListener("dispose",Pt),zt=new Map,V.programs=zt);let Vt=zt.get(Et);if(Vt!==void 0){if(V.currentProgram===Vt&&V.lightsStateVersion===pt)return ze(S,bt),Vt}else bt.uniforms=wt.getUniforms(S),S.onBeforeCompile(bt,v),Vt=wt.acquireProgram(bt,Et),zt.set(Et,Vt),V.uniforms=bt.uniforms;let Ct=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ct.clippingPlanes=ot.uniform),ze(S,bt),V.needsLights=qe(S),V.lightsStateVersion=pt,V.needsLights&&(Ct.ambientLightColor.value=U.state.ambient,Ct.lightProbe.value=U.state.probe,Ct.directionalLights.value=U.state.directional,Ct.directionalLightShadows.value=U.state.directionalShadow,Ct.spotLights.value=U.state.spot,Ct.spotLightShadows.value=U.state.spotShadow,Ct.rectAreaLights.value=U.state.rectArea,Ct.ltc_1.value=U.state.rectAreaLTC1,Ct.ltc_2.value=U.state.rectAreaLTC2,Ct.pointLights.value=U.state.point,Ct.pointLightShadows.value=U.state.pointShadow,Ct.hemisphereLights.value=U.state.hemi,Ct.directionalShadowMap.value=U.state.directionalShadowMap,Ct.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ct.spotShadowMap.value=U.state.spotShadowMap,Ct.spotLightMatrix.value=U.state.spotLightMatrix,Ct.spotLightMap.value=U.state.spotLightMap,Ct.pointShadowMap.value=U.state.pointShadowMap,Ct.pointShadowMatrix.value=U.state.pointShadowMatrix),V.currentProgram=Vt,V.uniformsList=null,Vt}function Xe(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Os.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function ze(S,N){let G=Ot.get(S);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function He(S,N,G,V,U){N.isScene!==!0&&(N=qt),R.resetTextureUnits();let ct=N.fog,pt=V.isMeshStandardMaterial?N.environment:null,bt=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ze,Et=(V.isMeshStandardMaterial?H:b).get(V.envMap||pt),zt=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Vt=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ct=!!G.morphAttributes.position,Me=!!G.morphAttributes.normal,Ee=!!G.morphAttributes.color,De=Bi;V.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(De=v.toneMapping);let vn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ye=vn!==void 0?vn.length:0,It=Ot.get(V),je=d.state.lights;if(j===!0&&(et===!0||S!==F)){let Ln=S===F&&V.id===I;ot.setState(V,S,Ln)}let ve=!1;V.version===It.__version?(It.needsLights&&It.lightsStateVersion!==je.state.version||It.outputColorSpace!==bt||U.isBatchedMesh&&It.batching===!1||!U.isBatchedMesh&&It.batching===!0||U.isBatchedMesh&&It.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&It.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&It.instancing===!1||!U.isInstancedMesh&&It.instancing===!0||U.isSkinnedMesh&&It.skinning===!1||!U.isSkinnedMesh&&It.skinning===!0||U.isInstancedMesh&&It.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&It.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&It.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&It.instancingMorph===!1&&U.morphTexture!==null||It.envMap!==Et||V.fog===!0&&It.fog!==ct||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==ot.numPlanes||It.numIntersection!==ot.numIntersection)||It.vertexAlphas!==zt||It.vertexTangents!==Vt||It.morphTargets!==Ct||It.morphNormals!==Me||It.morphColors!==Ee||It.toneMapping!==De||It.morphTargetsCount!==ye)&&(ve=!0):(ve=!0,It.__version=V.version);let Vn=It.currentProgram;ve===!0&&(Vn=me(V,N,U));let ps=!1,Mn=!1,Ra=!1,Ue=Vn.getUniforms(),Ci=It.uniforms;if(Ut.useProgram(Vn.program)&&(ps=!0,Mn=!0,Ra=!0),V.id!==I&&(I=V.id,Mn=!0),ps||F!==S){ne.reverseDepthBuffer?(mt.copy(S.projectionMatrix),Ep(mt),Tp(mt),Ue.setValue(P,"projectionMatrix",mt)):Ue.setValue(P,"projectionMatrix",S.projectionMatrix),Ue.setValue(P,"viewMatrix",S.matrixWorldInverse);let Ln=Ue.map.cameraPosition;Ln!==void 0&&Ln.setValue(P,Ft.setFromMatrixPosition(S.matrixWorld)),ne.logarithmicDepthBuffer&&Ue.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ue.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),F!==S&&(F=S,Mn=!0,Ra=!0)}if(U.isSkinnedMesh){Ue.setOptional(P,U,"bindMatrix"),Ue.setOptional(P,U,"bindMatrixInverse");let Ln=U.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),Ue.setValue(P,"boneTexture",Ln.boneTexture,R))}U.isBatchedMesh&&(Ue.setOptional(P,U,"batchingTexture"),Ue.setValue(P,"batchingTexture",U._matricesTexture,R),Ue.setOptional(P,U,"batchingIdTexture"),Ue.setValue(P,"batchingIdTexture",U._indirectTexture,R),Ue.setOptional(P,U,"batchingColorTexture"),U._colorsTexture!==null&&Ue.setValue(P,"batchingColorTexture",U._colorsTexture,R));let Ca=G.morphAttributes;if((Ca.position!==void 0||Ca.normal!==void 0||Ca.color!==void 0)&&Ht.update(U,G,Vn),(Mn||It.receiveShadow!==U.receiveShadow)&&(It.receiveShadow=U.receiveShadow,Ue.setValue(P,"receiveShadow",U.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Ci.envMap.value=Et,Ci.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(Ci.envMapIntensity.value=N.environmentIntensity),Mn&&(Ue.setValue(P,"toneMappingExposure",v.toneMappingExposure),It.needsLights&&gn(Ci,Ra),ct&&V.fog===!0&&ht.refreshFogUniforms(Ci,ct),ht.refreshMaterialUniforms(Ci,V,it,W,d.state.transmissionRenderTarget[S.id]),Os.upload(P,Xe(It),Ci,R)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Os.upload(P,Xe(It),Ci,R),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ue.setValue(P,"center",U.center),Ue.setValue(P,"modelViewMatrix",U.modelViewMatrix),Ue.setValue(P,"normalMatrix",U.normalMatrix),Ue.setValue(P,"modelMatrix",U.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Ln=V.uniformsGroups;for(let Ia=0,xd=Ln.length;Ia<xd;Ia++){let Uh=Ln[Ia];C.update(Uh,Vn),C.bind(Uh,Vn)}}return Vn}function gn(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function qe(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(S,N,G){Ot.get(S.texture).__webglTexture=N,Ot.get(S.depthTexture).__webglTexture=G;let V=Ot.get(S);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||Qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){let G=Ot.get(S);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,G=0){w=S,T=N,E=G;let V=!0,U=null,ct=!1,pt=!1;if(S){let Et=Ot.get(S);if(Et.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(P.FRAMEBUFFER,null),V=!1;else if(Et.__webglFramebuffer===void 0)R.setupRenderTarget(S);else if(Et.__hasExternalTextures)R.rebindTextures(S,Ot.get(S.texture).__webglTexture,Ot.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ct=S.depthTexture;if(Et.__boundDepthTexture!==Ct){if(Ct!==null&&Ot.has(Ct)&&(S.width!==Ct.image.width||S.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(S)}}let zt=S.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(pt=!0);let Vt=Ot.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Vt[N])?U=Vt[N][G]:U=Vt[N],ct=!0):S.samples>0&&R.useMultisampledRTT(S)===!1?U=Ot.get(S).__webglMultisampledFramebuffer:Array.isArray(Vt)?U=Vt[G]:U=Vt,x.copy(S.viewport),A.copy(S.scissor),O=S.scissorTest}else x.copy(gt).multiplyScalar(it).floor(),A.copy(Mt).multiplyScalar(it).floor(),O=ee;if(Ut.bindFramebuffer(P.FRAMEBUFFER,U)&&V&&Ut.drawBuffers(S,U),Ut.viewport(x),Ut.scissor(A),Ut.setScissorTest(O),ct){let Et=Ot.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,Et.__webglTexture,G)}else if(pt){let Et=Ot.get(S.texture),zt=N||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Et.__webglTexture,G||0,zt)}I=-1},this.readRenderTargetPixels=function(S,N,G,V,U,ct,pt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ot.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pt!==void 0&&(bt=bt[pt]),bt){Ut.bindFramebuffer(P.FRAMEBUFFER,bt);try{let Et=S.texture,zt=Et.format,Vt=Et.type;if(!ne.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-V&&G>=0&&G<=S.height-U&&P.readPixels(N,G,V,U,z.convert(zt),z.convert(Vt),ct)}finally{let Et=w!==null?Ot.get(w).__webglFramebuffer:null;Ut.bindFramebuffer(P.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(S,N,G,V,U,ct,pt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ot.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pt!==void 0&&(bt=bt[pt]),bt){let Et=S.texture,zt=Et.format,Vt=Et.type;if(!ne.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-V&&G>=0&&G<=S.height-U){Ut.bindFramebuffer(P.FRAMEBUFFER,bt);let Ct=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ct),P.bufferData(P.PIXEL_PACK_BUFFER,ct.byteLength,P.STREAM_READ),P.readPixels(N,G,V,U,z.convert(zt),z.convert(Vt),0);let Me=w!==null?Ot.get(w).__webglFramebuffer:null;Ut.bindFramebuffer(P.FRAMEBUFFER,Me);let Ee=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ap(P,Ee,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ct),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ct),P.deleteBuffer(Ct),P.deleteSync(Ee),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,G=0){S.isTexture!==!0&&(Eo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);let V=Math.pow(2,-G),U=Math.floor(S.image.width*V),ct=Math.floor(S.image.height*V),pt=N!==null?N.x:0,bt=N!==null?N.y:0;R.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,pt,bt,U,ct),Ut.unbindTexture()},this.copyTextureToTexture=function(S,N,G=null,V=null,U=0){S.isTexture!==!0&&(Eo("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,S=arguments[1],N=arguments[2],U=arguments[3]||0,G=null);let ct,pt,bt,Et,zt,Vt;G!==null?(ct=G.max.x-G.min.x,pt=G.max.y-G.min.y,bt=G.min.x,Et=G.min.y):(ct=S.image.width,pt=S.image.height,bt=0,Et=0),V!==null?(zt=V.x,Vt=V.y):(zt=0,Vt=0);let Ct=z.convert(N.format),Me=z.convert(N.type);R.setTexture2D(N,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);let Ee=P.getParameter(P.UNPACK_ROW_LENGTH),De=P.getParameter(P.UNPACK_IMAGE_HEIGHT),vn=P.getParameter(P.UNPACK_SKIP_PIXELS),ye=P.getParameter(P.UNPACK_SKIP_ROWS),It=P.getParameter(P.UNPACK_SKIP_IMAGES),je=S.isCompressedTexture?S.mipmaps[U]:S.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,je.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,je.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,bt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Et),S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,U,zt,Vt,ct,pt,Ct,Me,je.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,U,zt,Vt,je.width,je.height,Ct,je.data):P.texSubImage2D(P.TEXTURE_2D,U,zt,Vt,ct,pt,Ct,Me,je),P.pixelStorei(P.UNPACK_ROW_LENGTH,Ee),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,De),P.pixelStorei(P.UNPACK_SKIP_PIXELS,vn),P.pixelStorei(P.UNPACK_SKIP_ROWS,ye),P.pixelStorei(P.UNPACK_SKIP_IMAGES,It),U===0&&N.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),Ut.unbindTexture()},this.copyTextureToTexture3D=function(S,N,G=null,V=null,U=0){S.isTexture!==!0&&(Eo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,S=arguments[2],N=arguments[3],U=arguments[4]||0);let ct,pt,bt,Et,zt,Vt,Ct,Me,Ee,De=S.isCompressedTexture?S.mipmaps[U]:S.image;G!==null?(ct=G.max.x-G.min.x,pt=G.max.y-G.min.y,bt=G.max.z-G.min.z,Et=G.min.x,zt=G.min.y,Vt=G.min.z):(ct=De.width,pt=De.height,bt=De.depth,Et=0,zt=0,Vt=0),V!==null?(Ct=V.x,Me=V.y,Ee=V.z):(Ct=0,Me=0,Ee=0);let vn=z.convert(N.format),ye=z.convert(N.type),It;if(N.isData3DTexture)R.setTexture3D(N,0),It=P.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)R.setTexture2DArray(N,0),It=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);let je=P.getParameter(P.UNPACK_ROW_LENGTH),ve=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Vn=P.getParameter(P.UNPACK_SKIP_PIXELS),ps=P.getParameter(P.UNPACK_SKIP_ROWS),Mn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,De.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,De.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Et),P.pixelStorei(P.UNPACK_SKIP_ROWS,zt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Vt),S.isDataTexture||S.isData3DTexture?P.texSubImage3D(It,U,Ct,Me,Ee,ct,pt,bt,vn,ye,De.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(It,U,Ct,Me,Ee,ct,pt,bt,vn,De.data):P.texSubImage3D(It,U,Ct,Me,Ee,ct,pt,bt,vn,ye,De),P.pixelStorei(P.UNPACK_ROW_LENGTH,je),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ve),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Vn),P.pixelStorei(P.UNPACK_SKIP_ROWS,ps),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Mn),U===0&&N.generateMipmaps&&P.generateMipmap(It),Ut.unbindTexture()},this.initRenderTarget=function(S){Ot.get(S).__webglFramebuffer===void 0&&R.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?R.setTextureCube(S,0):S.isData3DTexture?R.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?R.setTexture2DArray(S,0):R.setTexture2D(S,0),Ut.unbindTexture()},this.resetState=function(){T=0,E=0,w=null,Ut.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===kl?"display-p3":"srgb",e.unpackColorSpace=pe.workingColorSpace===ia?"display-p3":"srgb"}};var Vo=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ir=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$c,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},un=new D,Pr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array),r=be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Wt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Gu=new D,Wu=new _e,Xu=new _e,bx=new D,qu=new Gt,po=new D,hc=new An,Yu=new Gt,uc=new Xs,Ks=class extends xe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=jh,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,po),this.boundingBox.expandByPoint(po)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,po),this.boundingSphere.expandByPoint(po)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hc.copy(this.boundingSphere),hc.applyMatrix4(i),t.ray.intersectsSphere(hc)!==!1&&(Yu.copy(i).invert(),uc.copy(t.ray).applyMatrix4(Yu),!(this.boundingBox!==null&&uc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,uc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new _e,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===jh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Wu.fromBufferAttribute(i.attributes.skinIndex,t),Xu.fromBufferAttribute(i.attributes.skinWeight,t),Gu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Xu.getComponent(r);if(o!==0){let a=Wu.getComponent(r);qu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(bx.copy(Gu).applyMatrix4(qu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},us=class extends Re{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zs=class extends Je{constructor(t=null,e=1,n=1,i,r,o,a,c,l=on,h=on,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ku=new Gt,Sx=new Gt,js=class s{constructor(t=[],e=[]){this.uuid=Kn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Gt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Sx;Ku.multiplyMatrices(a,e[r]),Ku.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Zs(e,t,t,Un,Yn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new us),this.bones.push(o),this.boneInverses.push(new Gt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},yi=class extends Wt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Is=new Gt,Zu=new Gt,mo=[],ju=new On,wx=new Gt,_r=new xe,xr=new An,vi=class extends xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,wx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new On),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),ju.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(ju)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),xr.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(n),t.ray.intersectsSphere(xr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Is),Zu.multiplyMatrices(n,Is),_r.matrixWorld=Zu,_r.raycast(t,mo);for(let o=0,a=mo.length;o<a;o++){let c=mo[o];c.instanceId=r,c.object=this,e.push(c)}mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zs(new Float32Array(i*this.count),i,this.count,Dl,Yn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Lr=class extends Tn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Go=new D,Wo=new D,Ju=new Gt,yr=new Xs,go=new An,fc=new D,$u=new D,Js=class extends Re{constructor(t=new Ne,e=new Lr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Go.fromBufferAttribute(e,i-1),Wo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Go.distanceTo(Wo);t.setAttribute("lineDistance",new dn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(i),go.radius+=r,t.ray.intersectsSphere(go)===!1)return;Ju.copy(i).invert(),yr.copy(t.ray).applyMatrix4(Ju);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,d=g-1;_<d;_+=l){let m=h.getX(_),y=h.getX(_+1),v=_o(this,t,yr,c,m,y);v&&e.push(v)}if(this.isLineLoop){let _=h.getX(g-1),d=h.getX(p),m=_o(this,t,yr,c,_,d);m&&e.push(m)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=p,d=g-1;_<d;_+=l){let m=_o(this,t,yr,c,_,_+1);m&&e.push(m)}if(this.isLineLoop){let _=_o(this,t,yr,c,g-1,p);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _o(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(Go.fromBufferAttribute(o,i),Wo.fromBufferAttribute(o,r),e.distanceSqToSegment(Go,Wo,fc,$u)>n)return;fc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(fc);if(!(c<t.near||c>t.far))return{distance:c,point:$u.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Qu=new D,tf=new D,Xo=class extends Js{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Qu.fromBufferAttribute(e,i),tf.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Qu.distanceTo(tf);t.setAttribute("lineDistance",new dn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qo=class extends Js{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Nr=class extends Tn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ef=new Gt,ml=new Xs,xo=new An,yo=new D,$s=class extends Re{constructor(t=new Ne,e=new Nr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(i),xo.radius+=r,t.ray.intersectsSphere(xo)===!1)return;ef.copy(i).invert(),ml.copy(t.ray).applyMatrix4(ef);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=f,_=p;g<_;g++){let d=l.getX(g);yo.fromBufferAttribute(u,d),nf(yo,d,c,i,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,_=p;g<_;g++)yo.fromBufferAttribute(u,g),nf(yo,g,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nf(s,t,e,n,i,r,o){let a=ml.distanceSqToPoint(s);if(a<e){let c=new D;ml.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Yo=class s extends Ne{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new D,f=new D,p=[],g=[],_=[],d=[];for(let m=0;m<=n;m++){let y=[],v=m/n,M=0;m===0&&o===0?M=.5/e:m===n&&c===Math.PI&&(M=-.5/e);for(let T=0;T<=e;T++){let E=T/e;u.x=-t*Math.cos(i+E*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(i+E*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),d.push(E+M,1-v),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let v=h[m][y+1],M=h[m][y],T=h[m+1][y],E=h[m+1][y+1];(m!==0||o>0)&&p.push(v,M,E),(m!==n-1||c<Math.PI)&&p.push(M,T,E)}this.setIndex(p),this.setAttribute("position",new dn(g,3)),this.setAttribute("normal",new dn(_,3)),this.setAttribute("uv",new dn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Hi=class extends Tn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mf,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Rn=class extends Hi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return sn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function vo(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ax(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ex(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function sf(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let c=0;c!==t;++c)i[o++]=s[a+c]}return i}function Lf(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}var Vi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gl=class extends Vi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case $h:r=t,a=2*e-n;break;case Qh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $h:o=t,c=2*n-e;break;case Qh:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(i-e),_=g*g,d=_*g,m=-f*d+2*f*_-f*g,y=(1+f)*d+(-1.5-2*f)*_+(-.5+f)*g+1,v=(-1-p)*d+(1.5+p)*_+.5*g,M=p*d-p*_;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+y*o[l+T]+v*o[c+T]+M*o[u+T];return r}},_l=class extends Vi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},xl=class extends Vi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Fn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vo(e,this.TimeBufferType),this.values=vo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vo(t.times,Array),values:vo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vs:e=this.InterpolantFactoryMethodDiscrete;break;case Gs:e=this.InterpolantFactoryMethodLinear;break;case Oa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return Gs;case this.InterpolantFactoryMethodSmooth:return Oa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&Ax(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Oa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Gs;var Gi=class extends Fn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Vs;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends Fn{};Ko.prototype.ValueTypeName="color";var Mi=class extends Fn{};Mi.prototype.ValueTypeName="number";var yl=class extends Vi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ke.slerpFlat(r,0,o,l-a,o,l,c);return r}},bi=class extends Fn{InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}};bi.prototype.ValueTypeName="quaternion";bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Fn{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Vs;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends Fn{};Si.prototype.ValueTypeName="vector";var Zo=class{constructor(t="",e=-1,n=[],i=Jd){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Kn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Rx(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(Fn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Ex(c);c=sf(c,1,h),l=sf(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Mi(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,p,g,_){if(p.length!==0){let d=[],m=[];Lf(p,d,m,g),d.length!==0&&_.push(new u(f,d,m))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)p[f[g].morphTargets[_]]=-1;for(let _ in p){let d=[],m=[];for(let y=0;y!==f[g].morphTargets.length;++y){let v=f[g];d.push(v.time),m.push(v.morphTarget===_?1:0)}i.push(new Mi(".morphTargetInfluence["+_+"]",d,m))}c=p.length*o}else{let p=".bones["+e[u].name+"]";n(Si,p+".position",f,"pos",i),n(bi,p+".quaternion",f,"rot",i),n(Si,p+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Tx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Mi;case"vector":case"vector2":case"vector3":case"vector4":return Si;case"color":return Ko;case"quaternion":return bi;case"bool":case"boolean":return Gi;case"string":return Wi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Rx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Tx(s.type);if(s.times===void 0){let e=[],n=[];Lf(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var Fi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},vl=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Cx=new vl,wi=class{constructor(t){this.manager=t!==void 0?t:Cx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};wi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ui={},Ml=class extends Error{constructor(t,e){super(t),this.response=e}},Dr=class extends wi{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Fi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(ui[t]!==void 0){ui[t].push({onLoad:e,onProgress:n,onError:i});return}ui[t]=[],ui[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ui[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0,_=0,d=new ReadableStream({start(m){y();function y(){u.read().then(({done:v,value:M})=>{if(v)m.close();else{_+=M.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let E=0,w=h.length;E<w;E++){let I=h[E];I.onProgress&&I.onProgress(T)}m.enqueue(M),y()}},v=>{m.error(v)})}}});return new Response(d)}else throw new Ml(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{Fi.add(t,l);let h=ui[t];delete ui[t];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=ui[t];if(h===void 0)throw this.manager.itemError(t),l;delete ui[t];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var bl=class extends wi{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Fi.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Rr("img");function c(){h(),Fi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var jo=class extends wi{constructor(t){super(t)}load(t,e,n,i){let r=new Je,o=new bl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Qs=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Jo=class extends Qs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},dc=new Gt,rf=new D,of=new D,Ur=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cr,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;rf.setFromMatrixPosition(t.matrixWorld),e.position.copy(rf),of.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(of),e.updateMatrixWorld(),dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Sl=class extends Ur{constructor(){super(new Ve(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Ws*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},$o=class extends Qs{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Sl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},af=new Gt,vr=new D,pc=new D,wl=class extends Ur{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),vr.setFromMatrixPosition(t.matrixWorld),n.position.copy(vr),pc.copy(n.position),pc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(pc),n.updateMatrixWorld(),i.makeTranslation(-vr.x,-vr.y,-vr.z),af.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(af)}},tr=class extends Qs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new wl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Al=class extends Ur{constructor(){super(new Ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},er=class extends Qs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new Al}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Xi=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Qo=class extends Ne{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ta=class extends wi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Fi.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Fi.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){i&&i(l),Fi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Fi.add(t,c),r.manager.itemStart(t)}};var Hl="\\[\\]\\.:\\/",Ix=new RegExp("["+Hl+"]","g"),Vl="[^"+Hl+"]",Px="[^"+Hl.replace("\\.","")+"]",Lx=/((?:WC+[\/:])*)/.source.replace("WC",Vl),Nx=/(WCOD+)?/.source.replace("WCOD",Px),Dx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vl),Ux=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vl),Ox=new RegExp("^"+Lx+Nx+Dx+Ux+"$"),Fx=["material","materials","bones","map"],El=class{constructor(t,e,n){let i=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ix,"")}static parseTrackName(t){let e=Ox.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Fx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=El;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ny=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tl);var rt={title:"Granite Wall Climber",sub:"Move one hand, then one foot, and keep going up",loading:"Chalking up",failed:"The game could not start. Please reload the page.",tiny:"",start:"Climb",cont:"Keep climbing",book:"Guidebook",daily:"Wall of the day",reset:"Start over",resetAsk:"All stars and gear will be lost. Start over?",yes:"Yes, erase it",no:"No, keep it",pause:"Rest",paused:"Taking a breather",resume:"Keep climbing",retry:"Restart wall",home:"Title",next:"Next wall",close:"Close",back:"Back",clip:"Clip rope",chalk:"Chalk",item:"Look closer",again:"Climb on",skip:"Sleep till dawn",keys:"Drag hands and feet with the mouse · Arrows look around · E clip · C chalk",m:"{n} m",won:"${n}",pay:"Page fee",wallNo:"Wall {n}",locked:"Climb the wall before this one",names:["First Wall","Leaning Wall","Cave Wall","Riverside Rock","The Long Crack","Round Rock","Big Wall","The Roof","After the Rain","Blue Ice","Thin Ice","The Summit"],places:{gym:"Ivy Climbing Gym",river:"Riverside",big:"Granite big wall",ice:"Ice wall"},intro:["An old climbing guidebook turned up in the gym store room. Climb the faded pages and fill them in.","This wall leans towards you. High feet save your arms.","Clip the rope as you go. Near the end there is a hold you have to jump for.","Your first wall outdoors. Please climb around the wagtail nest.","The rock is split by a long crack. A hand pushed inside locks tight.","Rounded rock is slippery. Chalk up often.","More than a hundred metres of air below. When the wind comes, hold on with all four.","A roof juts out overhead. Clip the rope before you cross it.","Dark rock is wet rock. Tonight you sleep on the cliff.","An ice wall. Swing the axes and kick in your points.","Thin ice breaks if you hang too long. Listen for the cracking.","The last wall in the guidebook. You set off before sunrise."],memo:["Arms straight, weight on the feet. Just as page one said.","When the wall leans, step high. There are old handprints in the corner.","Let go once and jumped. Small writing behind the bell: go outside.","Climbed around the nest. Someone before me turned here too.","Put a hand in the crack and the rock holds on to you.","You do not grab round rock, you lean on it. Found one rusty piton.","When the wind blows, wait. The falcon rides that same wind.","Both feet swung off at the lip. The hands stayed.","One night on the cliff. A star is scratched inside the tin cup.","Ice has a grain as well. The blue parts are solid.","When it cracks, move first. A mountain goat was watching.","The last page was blank. Now I write my name."],hint:{hand:"Drag the ring on a hand up to a hold",foot:"Now bring a foot up too",tap:"You can also tap a hold and the nearest limb goes",rest:"With weight on your feet, the arm rings refill",cam:"Drag an empty spot to look around",clip:"The bolt is in reach. Press Clip rope",clip2:"If you fall, you start again from here",dyno:"Orange holds are far. Drag, wait for the circle, let go",weak:"Let go when the circle is full",cut:"Your feet will come off if you go for a dotted hold",tired:"Your arm is shaking. Step up to take the weight off",chalk:"Sweaty hands. Chalk up",wind:"Wind coming. Get all four limbs on",snow:"Snow is falling. Get all four limbs on",wet:"Dark, wet holds tire you faster",crack:"Put a hand in the crack. It takes almost no strength",thin:"It is cracking. Move quickly",nest:"You will scare the bird. Go around",lean:"Drag the body to shift your weight",top:"Bring both hands to the top hold",hang:"The rope caught you",item:"Something is here. Press Look closer",far:"That is still too far",smear:"Feet can stand on bare wall too",tent:"Your cliff bed is up. You sleep here tonight",morning:"The sky is clear and the rock has dried",axe:"Ice takes an axe anywhere. Pick a solid spot"},toast:{clip:"Clipped",save:"Saved here",dex:"New in your notes",top:"You made it"},res:{time:"Time",moves:"Moves",falls:"Falls",par:"{n} / {p}",s1:"Reach the top",s2:"No falls",s3:"{n} moves or fewer",times:"{n}",wrote:"Written in the guidebook",best:"Score {n}"},tabs:{walls:"Walls",gear:"Gear",dex:"Finds"},lv:"Level {n}",max:"All yours",buy:"Upgrade",poor:"Not enough money yet",gear:{shoes:["Climbing shoes","Stand better on bare wall and tiny footholds"],chalk:["Chalk bag","Chalk lasts longer"],tape:["Finger tape","Arms tire more slowly"],rope:["Rope","Shorter falls"],harness:["Harness","Strength returns faster at rest"],jacket:["Clothes","Wind and snow tire you less"],axe:["Ice axes","Thin ice takes longer to break"]},dex:[["Wooden hold","The first hold, carved by hand"],["Old handprints","A big hand and a small one, side by side"],["Finish bell","Only rung by those who reach the top"],["Wagtail nest","Four eggs, and the mother is never far"],["Rock maple","White flowers rooted in a crack"],["Rusty piton","Hammered in by someone long ago"],["Falcon","Circles on the cliff wind"],["Stonecrop","Keeps water in its leaves"],["Tin cup","A star is scratched in the bottom"],["Leaf in the ice","Last autumn, frozen as it was"],["Mountain goat","Climbs well without a rope"],["Tin box","The last page, buried at the summit"]],unknown:"Not found yet",dexAt:"Look on {w}",ranks:["Newcomer","Learner","Climber","Lead climber","Big wall climber","Summit keeper"],rankUp:"New rank: {r}",got:"{n} stars",newDaily:"A new wall opens every day",mods:{wet:"Wet rock",wind:"Windy day"},endT:"The guidebook is full",end:["There was a photograph in the tin box. It was the gym owner, many years younger.","The last page of the guidebook said: the next climber signs here.","You wrote your name in the space, then buried the box again."],endB:"Close the guidebook"};function Gl(s,t){if(t===vf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===Fr||t===na){let e=s.getIndex();if(e===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=e.count-2,i=[];if(t===Fr)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}var oa=class extends wi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new jl(e)}),this.register(function(e){return new Jl(e)}),this.register(function(e){return new oh(e)}),this.register(function(e){return new ah(e)}),this.register(function(e){return new ch(e)}),this.register(function(e){return new Ql(e)}),this.register(function(e){return new th(e)}),this.register(function(e){return new eh(e)}),this.register(function(e){return new nh(e)}),this.register(function(e){return new Zl(e)}),this.register(function(e){return new ih(e)}),this.register(function(e){return new $l(e)}),this.register(function(e){return new rh(e)}),this.register(function(e){return new sh(e)}),this.register(function(e){return new Yl(e)}),this.register(function(e){return new lh(e)}),this.register(function(e){return new hh(e)})}load(t,e,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Xi.extractUrlBase(t);o=Xi.resolveURL(l,this.path)}else o=Xi.extractUrlBase(t);this.manager.itemStart(t);let a=function(l){i?i(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new Dr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r,o={},a={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Ff){try{o[te.KHR_BINARY_GLTF]=new uh(t)}catch(u){i&&i(u);return}r=JSON.parse(o[te.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new xh(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case te.KHR_MATERIALS_UNLIT:o[u]=new Kl;break;case te.KHR_DRACO_MESH_COMPRESSION:o[u]=new fh(r,this.dracoLoader);break;case te.KHR_TEXTURE_TRANSFORM:o[u]=new dh;break;case te.KHR_MESH_QUANTIZATION:o[u]=new ph;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}};function kx(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}var te={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Yl=class{constructor(t){this.parser=t,this.name=te.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,h=new Lt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Ze);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new er(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new tr(h),l.distance=u;break;case"spot":l=new $o(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ai(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}},Kl=class{constructor(){this.name=te.KHR_MATERIALS_UNLIT}getMaterialType(){return ni}extendParams(t,e,n){let i=[];t.color=new Lt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Ze),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,nn))}return Promise.all(i)}},Zl=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},jl=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new ie(a,a)}return Promise.all(r)}},Jl=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},$l=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Ql=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new Lt(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Ze)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,nn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},th=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},eh=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Lt().setRGB(a[0],a[1],a[2],Ze),Promise.all(r)}},nh=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},ih=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new Lt().setRGB(a[0],a[1],a[2],Ze),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,nn)),Promise.all(r)}},sh=class{constructor(t){this.parser=t,this.name=te.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},rh=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},oh=class{constructor(t){this.parser=t,this.name=te.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},ah=class{constructor(t){this.parser=t,this.name=te.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},ch=class{constructor(t){this.parser=t,this.name=te.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},lh=class{constructor(t){this.name=te.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,f,i.mode,i.filter),p})})}else return null}},hh=class{constructor(t){this.name=te.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==kn.TRIANGLES&&l.mode!==kn.TRIANGLE_STRIP&&l.mode!==kn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,p=[];for(let g of u){let _=new Gt,d=new D,m=new Ke,y=new D(1,1,1),v=new vi(g.geometry,g.material,f);for(let M=0;M<f;M++)c.TRANSLATION&&d.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,M),c.SCALE&&y.fromBufferAttribute(c.SCALE,M),v.setMatrixAt(M,_.compose(d,m,y));for(let M in c)if(M==="_COLOR_0"){let T=c[M];v.instanceColor=new yi(T.array,T.itemSize,T.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,c[M]);Re.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),p.push(v)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Ff="glTF",kr=12,Nf={JSON:1313821514,BIN:5130562},uh=class{constructor(t){this.name=te.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,kr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Ff)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-kr,r=new DataView(t,kr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Nf.JSON){let l=new Uint8Array(t,kr+o,a);this.content=n.decode(l)}else if(c===Nf.BIN){let l=kr+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},fh=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=te.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=gh[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=gh[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[t.attributes[h]],p=ir[f.componentType];l[u]=p.name,c[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(p){for(let g in p.attributes){let _=p.attributes[g],d=c[g];d!==void 0&&(_.normalized=d)}u(p)},a,l,Ze,f)})})}},dh=class{constructor(){this.name=te.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},ph=class{constructor(){this.name=te.KHR_MESH_QUANTIZATION}},aa=class extends Vi{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-e,u=(n-e)/h,f=u*u,p=f*u,g=t*l,_=g-l,d=-2*p+3*f,m=p-f,y=1-d,v=m-f+u;for(let M=0;M!==a;M++){let T=o[_+M+a],E=o[_+M+c]*h,w=o[g+M+a],I=o[g+M]*h;r[M]=y*T+v*E+d*w+m*I}return r}},Bx=new Ke,mh=class extends aa{interpolate_(t,e,n,i){let r=super.interpolate_(t,e,n,i);return Bx.fromArray(r).normalize().toArray(r),r}},kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ir={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Df={9728:on,9729:rn,9984:Il,9985:br,9986:Ps,9987:Dn},Uf={33071:pi,33648:Er,10497:gi},Wl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},gh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},zx={CUBICSPLINE:void 0,LINEAR:Gs,STEP:Vs},Xl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Hx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Hi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ei})),s.DefaultMaterial}function fs(s,t,e){for(let n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Ai(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Vx(s,t,e){let n=!1,i=!1,r=!1;for(let l=0,h=t.length;l<h;l++){let u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Gx(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Wx(s){let t,e=s.extensions&&s.extensions[te.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+ql(e.attributes):t=s.indices+":"+ql(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+ql(s.targets[n]);return t}function ql(s){let t="",e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function _h(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Xx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var qx=new Gt,xh=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new kx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new jo(this.options.manager):this.textureLoader=new ta(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Dr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return fs(r,a,i),Ai(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let o=e[i].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[te.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Xi.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=Wl[i.type],a=ir[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Wt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Wl[i.type],l=ir[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,d;if(p&&p!==u){let m=Math.floor(f/p),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,v=e.cache.get(y);v||(_=new l(a,m*p,i.count*p/h),v=new Ir(_,p/h),e.cache.add(y,v)),d=new Pr(v,c,f%p/h,g)}else a===null?_=new l(i.count*c):_=new l(a,f,i.count*c),d=new Wt(_,c,g);if(i.sparse!==void 0){let m=Wl.SCALAR,y=ir[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,T=new y(o[1],v,i.sparse.count*m),E=new l(o[2],M,i.sparse.count*c);a!==null&&(d=new Wt(d.array.slice(),d.itemSize,d.normalized)),d.normalized=!1;for(let w=0,I=T.length;w<I;w++){let F=T[w];if(d.setX(F,E[w*c]),c>=2&&d.setY(F,E[w*c+1]),c>=3&&d.setZ(F,E[w*c+2]),c>=4&&d.setW(F,E[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}d.normalized=g}return d})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let i=this,r=this.json,o=r.textures[t],a=r.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Df[f.magFilter]||rn,h.minFilter=Df[f.minFilter]||Dn,h.wrapS=Uf[f.wrapS]||gi,h.wrapT=Uf[f.wrapT]||gi,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,p){let g=f;e.isImageBitmapLoader===!0&&(g=function(_){let d=new Je(_);d.needsUpdate=!0,f(d)}),e.load(Xi.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Ai(u,o),u.userData.mimeType=o.mimeType||Xx(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[te.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[te.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[te.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Nr,Tn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Lr,Tn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return Hi}loadMaterial(t){let e=this,n=this.json,i=this.extensions,r=n.materials[t],o,a={},c=r.extensions||{},l=[];if(c[te.KHR_MATERIALS_UNLIT]){let u=i[te.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Lt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Ze),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",u.baseColorTexture,nn)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=wn);let h=r.alphaMode||Xl.OPAQUE;if(h===Xl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Xl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ni&&(l.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ie(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ni&&(l.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ni){let u=r.emissiveFactor;a.emissive=new Lt().setRGB(u[0],u[1],u[2],Ze)}return r.emissiveTexture!==void 0&&o!==ni&&l.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,nn)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ai(u,r),e.associations.set(u,{materials:t}),r.extensions&&fs(i,u,r),u})}createUniqueName(t){let e=we.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[te.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return Of(c,a,e)})}let o=[];for(let a=0,c=t.length;a<c;a++){let l=t[a],h=Wx(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[te.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Of(new Ne,l,e),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Hx(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let _=h[p],d=o[p],m,y=l[p];if(d.mode===kn.TRIANGLES||d.mode===kn.TRIANGLE_STRIP||d.mode===kn.TRIANGLE_FAN||d.mode===void 0)m=r.isSkinnedMesh===!0?new Ks(_,y):new xe(_,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),d.mode===kn.TRIANGLE_STRIP?m.geometry=Gl(m.geometry,na):d.mode===kn.TRIANGLE_FAN&&(m.geometry=Gl(m.geometry,Fr));else if(d.mode===kn.LINES)m=new Xo(_,y);else if(d.mode===kn.LINE_STRIP)m=new Js(_,y);else if(d.mode===kn.LINE_LOOP)m=new qo(_,y);else if(d.mode===kn.POINTS)m=new $s(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+d.mode);Object.keys(m.geometry.morphAttributes).length>0&&Gx(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),Ai(m,r),d.extensions&&fs(i,m,d),e.assignFinalMaterial(m),u.push(m)}for(let p=0,g=u.length;p<g;p++)e.associations.set(u[p],{meshes:t,primitives:p});if(u.length===1)return r.extensions&&fs(i,u[0],r),u[0];let f=new _n;r.extensions&&fs(i,f,r),e.associations.set(f,{meshes:t});for(let p=0,g=u.length;p<g;p++)f.add(u[p]);return f})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ve(Sf.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Ys(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Ai(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Gt;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new js(a,c)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let p=i.channels[u],g=i.samplers[p.sampler],_=p.target,d=_.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",d)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],p=u[1],g=u[2],_=u[3],d=u[4],m=[];for(let y=0,v=f.length;y<v;y++){let M=f[y],T=p[y],E=g[y],w=_[y],I=d[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let F=n._createAnimationTracks(M,T,E,w,I);if(F)for(let x=0;x<F.length;x++)m.push(F[x])}return new Zo(r,void 0,m)})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,qx)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new us:l.length>1?h=new _n:l.length===1?h=l[0]:h=new Re,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ai(h,r),r.extensions&&fs(n,h,r),r.matrix!==void 0){let u=new Gt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,r=new _n;n.name&&(r.name=i.createUniqueName(n.name)),Ai(r,n),n.extensions&&fs(e,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,p]of i.associations)(f instanceof Tn||f instanceof Je)&&u.set(f,p);return h.traverse(f=>{let p=i.associations.get(f);p!=null&&u.set(f,p)}),u};return i.associations=l(r),r})}_createAnimationTracks(t,e,n,i,r){let o=[],a=t.name?t.name:t.uuid,c=[];qi[r.path]===qi.weights?t.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(qi[r.path]){case qi.weights:l=Mi;break;case qi.rotation:l=bi;break;case qi.position:case qi.scale:l=Si;break;default:switch(n.itemSize){case 1:l=Mi;break;case 2:case 3:default:l=Si;break}break}let h=i.interpolation!==void 0?zx[i.interpolation]:Gs,u=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let g=new l(c[f]+"."+qi[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=_h(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof bi?mh:aa;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Yx(s,t,e){let n=t.attributes,i=new On;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),a.normalized){let h=_h(ir[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new D,c=new D;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let _=_h(ir[f.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new An;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Of(s,t,e){let n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=gh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){let o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return pe.workingColorSpace!==Ze&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pe.workingColorSpace}" not supported.`),Ai(s,t),Yx(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Vx(s,t.targets,e):s})}var Yi=s=>()=>{s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},se=(s,t,e)=>s<t?t:s>e?e:s,le=(s,t,e)=>s+(t-s)*e,Oe=(s,t,e)=>{let n=se((e-s)/(t-s),0,1);return n*n*(3-2*n)},ca=(s,t)=>{let e=Math.imul(s,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Zn=(s,t)=>{let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,o=i*i*(3-2*i),a=r*r*(3-2*r);return le(le(ca(e,n),ca(e+1,n),o),le(ca(e,n+1),ca(e+1,n+1),o),a)},In=(s,t,e=4)=>{let n=0,i=.5;for(let r=0;r<e;r++)n+=i*Zn(s,t),s=s*2.03+11.3,t=t*2.03+5.7,i*=.5;return n},Cn=[-1,1,-1,1],kf=.63,Bf=.9,sr=.5,Kx=.17,Zx=.092,zf=[kf,kf,Bf,Bf],Hf=[.19,.19,.34,.34],zr={jug:{hand:1,foot:1,two:1},edge:{hand:.72,foot:.95,two:1},slope:{hand:.62,foot:.8,two:1},pocket:{hand:.6,foot:.7},crack:{hand:.84,foot:.9,two:1},chip:{hand:0,foot:.85},ice:{hand:.9,foot:.9,two:1},thin:{hand:.66,foot:.7,two:1},top:{hand:1,foot:1,two:1}},Ki=.022,Vf=(s,t,e,n=0)=>se(.5-s.lean(t,e)*.75,.08,.72)*(1+n*.16)*(s.ice?1.35:1),la=class{constructor(t){this.d=t,this.ice=t.ice,this.h=t.h,this.w=t.w,this.x0=-t.w-2.6,this.y0=t.y0??-3,this.s=.07,this.nx=Math.ceil((t.w+2.6)*2/this.s)+1,this.ny=Math.ceil((t.h+2.4-this.y0)/this.s)+1,this.g=new Float32Array(this.nx*this.ny);for(let e=0;e<this.ny;e++)for(let n=0;n<this.nx;n++)this.g[e*this.nx+n]=this.raw(this.x0+n*this.s,this.y0+e*this.s)}prof(t){let e=this.d.prof;if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<e[n][0])return le(e[n-1][1],e[n][1],Oe(e[n-1][0],e[n][0],t));return e[e.length-1][1]}raw(t,e){let n=this.d,i=n.seed*7.3,r=this.prof(e);if(n.gym){for(let u of n.vol||[]){let f=Math.max(Math.abs(t-u[0])/u[2],Math.abs(e-u[1])/u[3]);f<1&&(r+=u[4]*Math.min(1,(1-f)*2.2))}return r}let o=n.amp??.3;r+=(In(t*.42+i,e*.3+i,3)-.44)*o*2;let a=Zn(t*.9+i,e*.36-i)*3.2+t*.22,c=a-Math.floor(a);r+=(Math.floor(a)+Oe(.82,1,c))*.075*(n.slab??1)-.12,r+=(In(t*2.6+i,e*2.1,3)-.44)*(n.ice?.2:.11),n.ice&&(r+=Math.pow(Zn(t*2.3+i,e*.22),2)*.26);for(let u of n.ledges||[]){let f=Oe(u[1]-.9,u[1],t)*(1-Oe(u[2],u[2]+.9,t));r+=f*u[3]*Oe(u[0]-.75,u[0]-.08,e)*(1-Oe(u[0]-.02,u[0]+.1,e))}for(let u of n.cracks||[]){let f=this.crackX(u,e);if(f!=null){let p=Math.abs(t-f);r-=.17*Math.exp(-((p/.045)**2))-.035*Math.exp(-(((p-.12)/.07)**2))}}let l=n.w+(Zn(e*.5+i,t>0?3:9)-.5)*.9,h=Math.abs(t)-l;return h>0&&(r-=h*.5+h*h*1.5),r-Math.pow(Math.max(0,e-n.h)/.42,1.6)*.9}crackX(t,e){return e<t[0]||e>t[1]?null:t[2]+(t[3]-t[2])*(e-t[0])/(t[1]-t[0])+(Zn(e*1.7,t[2]*9)-.5)*.22}z(t,e){let n=se((t-this.x0)/this.s,0,this.nx-1.001),i=se((e-this.y0)/this.s,0,this.ny-1.001),r=n|0,o=i|0,a=n-r,c=i-o,l=this.g,h=o*this.nx+r;return(l[h]*(1-a)+l[h+1]*a)*(1-c)+(l[h+this.nx]*(1-a)+l[h+this.nx+1]*a)*c}normal(t,e,n,i=.22){let r=(this.z(t-i,e)-this.z(t+i,e))/(2*i),o=(this.z(t,e-i)-this.z(t,e+i))/(2*i),a=1/Math.hypot(r,o,1);return n[0]=r*a,n[1]=o*a,n[2]=a,n}lean(t,e){return se((this.z(t,e+.45)-this.z(t,e-.45))/(2*.45),-1,2.5)}},Bn=[0,0,1],jx=[0,0,0],Br=Math.sqrt,Pn=class{constructor(){this.C=[0,1.4,.35],this.H=[0,.9,.3],this.vC=[0,0,0],this.vH=[0,0,0],this.A=[1,0,0],this.B=[1,0,0],this.E=[0,1,2,3].map(()=>[0,0,0]),this.vE=[0,1,2,3].map(()=>[0,0,0]),this.on=[null,null,null,null],this.tC=[0,0,0],this.tH=[0,0,0],this.reach=0}copy(t){for(let e of["C","H","A","B","vC","vH"])for(let n=0;n<3;n++)this[e][n]=t[e][n];for(let e=0;e<4;e++){this.on[e]=t.on[e];for(let n=0;n<3;n++)this.E[e][n]=t.E[e][n]}return this}joint(t,e=jx){let n=t<2,i=n?this.C:this.H,r=n?this.A:this.B,o=(n?Kx:Zx)*Cn[t];return e[0]=i[0]+r[0]*o,e[1]=i[1]+r[1]*o-(n?0:.02),e[2]=i[2]+r[2]*o,e}axes(t){let e=this.E,n=(i,r,o,a)=>{let c=e[o][0]-e[r][0],l=e[o][1]-e[r][1],h=e[o][2]-e[r][2],u=1/Math.max(.55,Math.hypot(c,l,h));c=.62+Math.max(-.1,c*u)*a,l=se(l*u*a,-.42,.42),h=se(h*u*a,-.4,.4);let f=1/Math.hypot(c,l,h);i[0]+=(c*f-i[0])*t,i[1]+=(l*f-i[1])*t,i[2]+=(h*f-i[2])*t;let p=1/Math.hypot(...i);i[0]*=p,i[1]*=p,i[2]*=p};n(this.A,0,1,.62),n(this.B,2,3,.4)}want(t,e,n){let{on:i,E:r,tC:o,tH:a}=this,c=0,l=0,h=0,u=0,f=0,p=0;for(let M=0;M<4;M++)i[M]&&M!==e&&(M<2?(c+=r[M][0],l+=r[M][1],h++):(u+=r[M][0],f+=r[M][1],p++));h&&(c/=h,l/=h),p&&(u/=p,f/=p);let g,_;h&&p?(g=c*.42+u*.58,_=le(f+.68,l-.44-sr,.5),_=Math.min(_,f+.84)):h?(g=c,_=l-.6-sr):(g=u,_=f+.8),a[0]=g,a[1]=_,o[0]=le(g,h?c:g,.35),o[1]=_+sr;let d=.37,m=p?.3:.24;if(n&&e!=null){let M=this.joint(e),T=n[0]-M[0],E=n[1]-M[1],w=Math.hypot(T,E)||1e-6;if(e<2){let I=Math.max(0,w-.46),F=I/w;o[0]=this.C[0]+T*F,o[1]=Math.max(o[1],this.C[1]+E*F),a[0]=le(a[0],this.H[0]+T*F,.55),a[1]=Math.max(a[1],this.H[1]+E*F*.95),E<-.1&&(o[1]=this.C[1]+E*F,a[1]=this.H[1]+E*F*.8);let x=se(I/.4,0,1);d=le(.37,.25,x),m=le(m,.2,x)}else{let I=Math.max(0,w-.72)/w;a[0]=le(g,g-Cn[e]*.09,.7)+T*I,a[1]+=E*I,n[1]>this.H[1]-.42&&(a[1]+=(n[1]-this.H[1]+.42)*.4),o[0]=le(o[0],a[0],.4),o[1]=a[1]+sr,m+=.06}}let y=.2;t.normal(o[0],o[1],Bn,y);let v=t.z(o[0],o[1]);o[0]+=Bn[0]*d*.4,o[1]+=Bn[1]*d*.5,o[2]=v+d*Math.max(.55,Bn[2])+.03,t.normal(a[0],a[1],Bn,y),a[2]=t.z(a[0],a[1])+m*Math.max(.55,Bn[2])+.03,a[1]+=Bn[1]*m*.4}hold(t,e,n=0){let{C:i,H:r,E:o,on:a}=this,c=0;for(let l=0;l<e;l++){if(n)for(let _=0;_<3;_++)i[_]+=(this.tC[_]-i[_])*n,r[_]+=(this.tH[_]-r[_])*n;c=0;for(let _=0;_<4;_++){if(!a[_])continue;let d=this.joint(_),m=_<2?i:r,y=o[_],v=y[0]-d[0],M=y[1]-d[1],T=y[2]-d[2],E=Br(v*v+M*M+T*T)||1e-6,w=zf[_],I=E>w?E-w:E<Hf[_]?E-Hf[_]:0;if(I){let x=I/E;m[0]+=v*x,m[1]+=M*x,m[2]+=T*x,Math.abs(I)>c&&(c=Math.abs(I))}if(_>1){let x=y[1]-r[1]+.02;x>0&&(r[1]+=x,x>c&&(c=x))}else{let x=i[1]-y[1]-.42;x>0&&(i[1]-=x,x>c&&(c=x))}let F=Cn[_]*(m[0]-y[0])-(_<2?.3:.2);F>0&&(m[0]-=Cn[_]*F,F>c&&(c=F))}let h=i[0]-r[0],u=i[1]-r[1],f=i[2]-r[2],p=Br(h*h+u*u+f*f)||1e-6,g=(p-sr)/p*.5;if(i[0]-=h*g,i[1]-=u*g,i[2]-=f*g,r[0]+=h*g,r[1]+=u*g,r[2]+=f*g,Math.abs(g*p)>c&&(c=Math.abs(g*p)),i[1]<r[1]+.12){let _=(r[1]+.12-i[1])/2;i[1]+=_,r[1]-=_}for(let[_,d]of[[i,.2],[r,.17]]){t.normal(_[0],_[1],Bn,.12);let m=(_[2]-t.z(_[0],_[1]))*Bn[2]-d;m<0&&(_[0]-=Bn[0]*m,_[1]-=Bn[1]*m,_[2]-=Bn[2]*m,-m>c&&(c=-m))}}return c}step(t,e,n){let{C:i,H:r,vC:o,vH:a,E:c,vE:l,on:h}=this,u=h[0]&&n.drag!==0||h[1]&&n.drag!==1||h[0]&&n.drag===0&&h[0]?1:0,f=!h[0]&&!h[1]&&n.drag==null||n.fall;this.axes(1-Math.exp(-t*9));let p=this.px||(this.px=[[0,0,0],[0,0,0]]);for(let d=0;d<3;d++)p[0][d]=i[d],p[1][d]=r[d];if(f||n.fly)for(let d of[o,a]){d[1]-=9.2*t;let m=Math.exp(-t*(n.rope?.55:.05));d[0]*=m,d[2]*=m,d[1]*=m}else{this.want(e,n.drag,n.pt);let d=n.k||62,m=11.5;n.wind&&(this.tC[0]+=n.wind*.1,this.tH[0]+=n.wind*.16),n.lean&&(this.tC[0]+=n.lean[0]*.8,this.tH[0]+=n.lean[0],this.tC[1]+=n.lean[1],this.tH[1]+=n.lean[1]),n.sway&&(this.tH[1]+=n.sway,this.tC[1]+=n.sway);for(let y=0;y<3;y++)o[y]+=((this.tC[y]-i[y])*d-o[y]*m)*t,a[y]+=((this.tH[y]-r[y])*d*.8-a[y]*m*.86)*t}for(let d=0;d<3;d++)i[d]+=o[d]*t,r[d]+=a[d]*t;let g=n.drag!=null?h[n.drag]:null;if(n.drag!=null&&(h[n.drag]=null),this.err=this.hold(e,7),n.drag!=null&&(h[n.drag]=g),n.rope){let{p:d,l:m}=n.rope;for(let y=0;y<3;y++){let v=r[0]-d[0],M=r[1]+.12-d[1],T=r[2]-d[2],E=Br(v*v+M*M+T*T);if(E>m){let O=(E-m)/E*.55;r[0]-=v*O,r[1]-=M*O,r[2]-=T*O}let w=i[0]-r[0],I=i[1]-r[1],F=i[2]-r[2],x=Br(w*w+I*I+F*F)||1e-6,A=(x-sr)/x*.5;i[0]-=w*A,i[1]-=I*A,i[2]-=F*A,r[0]+=w*A,r[1]+=I*A,r[2]+=F*A}f&&(o[1]+=13*t,o[0]+=(r[0]-i[0])*20*t,o[2]+=(r[2]+.05-i[2])*20*t)}let _=1/t;for(let d=0;d<3;d++)o[d]=se((i[d]-p[0][d])*_,-11,11),a[d]=se((r[d]-p[1][d])*_,-11,11);for(let d=0;d<4;d++){let m=c[d],y=l[d],v=this.joint(d),M=zf[d]-.004;if(d===n.drag&&n.pt)for(let O=0;O<3;O++)y[O]+=((n.pt[O]-m[O])*420-y[O]*34)*t,y[O]=se(y[O],-9,9),m[O]+=y[O]*t;else if(h[d]){let x=h[d].p,A=1-Math.exp(-t*38);for(let O=0;O<3;O++)m[O]+=(x[O]-m[O])*A,y[O]=0;continue}else{let x=d<2?i:r,A=Cn[d],O=n.limp?0:1,X=v[0]+A*(d<2?.16:.08),Y=v[1]-(d<2?.44:.74),Q=v[2]+(d<2?-.16:-.14);y[0]+=((X-m[0])*26-y[0]*5)*t,y[1]+=((Y-m[1])*26-y[1]*5)*t,y[2]+=((Q-m[2])*26-y[2]*5)*t;for(let W=0;W<3;W++)y[W]=se(y[W],-9,9),m[W]+=y[W]*t}let T=m[0]-v[0],E=m[1]-v[1],w=m[2]-v[2],I=Br(T*T+E*E+w*w)||1e-6;if(I>M){let x=M/I;m[0]=v[0]+T*x,m[1]=v[1]+E*x,m[2]=v[2]+w*x}let F=e.z(m[0],m[1])+(d<2?.045:.03);m[2]<F&&d!==n.drag?(m[2]=F,y[2]<0&&(y[2]=0)):m[2]<F&&(m[2]=F)}}can(t,e,n,i=Jx,r=26){i.copy(this),i.on[e]=null;let o=!1;for(let a=0;a<4;a++)if(i.on[a]){o=o||a<2;for(let c=0;c<3;c++)i.E[a][c]=i.on[a].p[c]}if(!o)return 9;for(let a=0;a<3;a++)i.E[e][a]=n[a];i.on[e]={p:n},i.axes(.5);for(let a=0;a<3;a++)i.want(t,e,n),i.hold(t,4,.3),i.axes(.4);return i.hold(t,r)}settle(t,e=12){for(let n=0;n<4;n++)if(this.on[n])for(let i=0;i<3;i++)this.E[n][i]=this.on[n].p[i];for(let n=0;n<e;n++)this.axes(.4),this.want(t),this.hold(t,5,.25);this.hold(t,20);for(let n=0;n<3;n++)this.vC[n]=this.vH[n]=0;return this}load(t,e,n,i=null){let r=this.H[0]*.6+this.C[0]*.4,o=m=>m,a=1,c=0,l=[0,0];for(let m=2;m<4;m++)if(this.on[m]&&m!==i){let y=this.E[m],v=e.foot(this.on[m]),M=se(1.06-t.lean(y[0],y[1]+.5)*.62,.2,1.15),T=Oe(.05,.3,this.H[1]-y[1]);l[m-2]=v*M*T}let h=l[0]>0&&l[1]>0,u=9,f=-9;for(let m=2;m<4;m++)l[m-2]>0&&(u=Math.min(u,this.E[m][0]),f=Math.max(f,this.E[m][0]));let p=f<u?1:Math.max(0,u-r,r-f),g=Math.exp(-((p/.3)**2));for(let m=0;m<2;m++)l[m]*=g,a*=1-(h?.62:.74)*Math.min(1,l[m]);a=Math.min(.92,1-a);let _=l[0]+l[1]||1;n[2]=a*l[0]/_,n[3]=a*l[1]/_;let d=[0,0];for(let m=0;m<2;m++)this.on[m]&&m!==i&&(d[m]=1/(.12+Math.abs(this.E[m][0]-r)),c+=d[m]);for(let m=0;m<2;m++)n[m]=c?(1-a)*d[m]/c:0;return a}},Jx=new Pn;var oe=(s=0,t=0,e=0)=>new D(s,t,e),da=()=>new Gt,yh=.92,zn=1.43,$x=.285,Qx=.265,Gf=.42,Wf=.415,rr={hips:[0,yh,0],spine:[0,1.08,0],chest:[0,1.25,0],neck:[0,1.48,-.01],head:[0,1.57,0]};for(let[s,t]of[["L",1],["R",-1]])Object.assign(rr,{["clav"+s]:[t*.05,1.41,-.01],["arm"+s]:[t*.165,zn,0],["armT"+s]:[t*.165,zn,0],["fore"+s]:[t*.45,zn,0],["hand"+s]:[t*.715,zn,0],["grip"+s]:[0,0,0],["open"+s]:[0,0,0],["leg"+s]:[t*.09,yh,0],["legT"+s]:[t*.09,yh,0],["shin"+s]:[t*.115,.5,.005],["foot"+s]:[0,0,0],["cramp"+s]:[0,0,0],["axe"+s]:[0,0,0]});Object.assign(rr,{bag:[0,0,0],gear:[0,0,0],braid0:[0,0,0],braid1:[0,0,0],braid2:[0,0,0],helmet:[0,1.57,0]});var vh=Object.keys(rr),Mh=Object.fromEntries(vh.map((s,t)=>[s,t])),ty=s=>({n:s>0?"L":"R",clav:[[s*.05,1.4,-.01],[s*.15,1.425,0]],arm:[[s*.2,zn,0],[s*.3,zn,0]],armT:[[s*.36,zn,0],[s*.44,zn,0]],fore:[[s*.46,zn,0],[s*.71,zn,0]],leg:[[s*.1,.82,0],[s*.105,.72,0]],legT:[[s*.108,.66,0],[s*.114,.51,0]],shin:[[s*.116,.49,0],[s*.126,.1,0]]}),ha={hips:[[0,.86,0],[0,.98,0]],spine:[[0,1.06,0],[0,1.14,0]],chest:[[0,1.2,0],[0,1.36,0]]},jn=(s,[t,e])=>{let n=e[0]-t[0],i=e[1]-t[1],r=e[2]-t[2],o=Math.max(0,Math.min(1,((s.x-t[0])*n+(s.y-t[1])*i+(s.z-t[2])*r)/(n*n+i*i+r*r)));return Math.hypot(s.x-t[0]-n*o,s.y-t[1]-i*o,s.z-t[2]-r*o)};function ey(s,t,e){let n=t.x>=0?1:-1,i=ty(n),r=[],o=(l,h,u)=>r.push([Mh[l],1/Math.pow(Math.max(.002,h)+u,5)]);if(s==="pants"||s==="loopL"||s==="loopR"){o("hips",Math.max(0,jn(t,ha.hips)-.075),.03);let l=Math.max(0,.05-Math.abs(t.x))*1.2*(t.y>.78?1:0);o("leg"+i.n,jn(t,i.leg)+l+Math.max(0,t.y-.86)*.9,.03),o("legT"+i.n,jn(t,i.legT),.03),o("shin"+i.n,jn(t,i.shin),.03)}else if(s==="harness")o("hips",0,.1),o("spine",Math.max(0,1.02-t.y),.08);else{let l=Math.abs(t.x);if(l<.24&&(o("hips",Math.max(0,jn(t,ha.hips)-.09),.035),o("spine",Math.max(0,jn(t,ha.spine)-.09),.035),o("chest",Math.max(0,jn(t,ha.chest)-.095),.035)),t.y>1.2){let h=Math.max(0,1.39-t.y)*.8;l<.26&&o("clav"+i.n,jn(t,i.clav)+.012+h,.04),l>.1&&o("arm"+i.n,jn(t,i.arm)+h*.7,.035),l>.24&&o("armT"+i.n,jn(t,i.armT),.03),l>.34&&o("fore"+i.n,jn(t,i.fore),.03)}t.y>1.44&&l<.12&&(o("neck",Math.max(0,1.5-t.y),.02),t.y>1.52&&o("head",Math.max(0,1.58-t.y),.02))}r.sort((l,h)=>h[1]-l[1]);let a=r.slice(0,4),c=a.reduce((l,h)=>l+h[1],0);for(let l=0;l<4;l++)e.i[l]=a[l]?a[l][0]:0,e.w[l]=a[l]?a[l][1]/c:0}var ny={bag:"bag",gear:"gear",head:"head",hair:"head",helmet:"helmet",braid0:"braid0",braid1:"braid1",braid2:"braid2",gripL:"gripL",gripR:"gripR",openL:"openL",openR:"openR",shoeL:"footL",shoeR:"footR",cramp:["crampL","crampR"],axe:["axeL","axeR"]},Xf={top:"top",pants:"pants",harness:"harness",loopL:"harness",loopR:"harness",bag:"bag",gear:"rope",helmet:"helmet",shoeL:"shoe",shoeR:"shoe",gripL:"tape",gripR:"tape",openL:"tape",openR:"tape",axe:"axe"},iy={top:"#e8503a",pants:"#3a4a5e",harness:"#20262b",bag:"#2f8f83",rope:"#f2b632",helmet:"#f3efe4",shoe:"#ece6d6",tape:"#f1ede2",axe:"#e8503a"},Ie=new Ke,he=oe(),jt=oe(),Se=oe(),re=oe(),Jn=oe(),sy=oe(),ry=oe(),oy=oe(),$e=oe(),qf=oe(1,1,1),ay=oe(),Yf=da(),Vy=da(),ua=[0,0,1],pa=class{constructor(t,e){let n=0,i=0,r=[];for(let[y,v]of Object.entries(t)){let M=ny[y];for(let T of M?Array.isArray(M)?M:[M]:[null])r.push([y,v,T]),n+=v.attributes.position.count,i+=v.index.count}let o=new Float32Array(n*3),a=new Float32Array(n*3),c=new Uint8Array(n*4),l=new Uint8Array(n*4),h=new Float32Array(n*4),u=new Uint32Array(i);this.base=new Float32Array(n*3),this.grp=[];let f=0,p=0,g=oe(),_={i:[0,0,0,0],w:[0,0,0,0]};for(let[y,v,M]of r){let T=v.attributes.position,E=v.attributes.normal,w=v.attributes.color,I=T.count;for(let F=0;F<I;F++){let x=f+F;if(g.fromBufferAttribute(T,F),o[x*3]=g.x,o[x*3+1]=g.y,o[x*3+2]=g.z,M)l[x*4]=Mh[M],h[x*4]=1;else{ey(y,g,_);for(let O=0;O<4;O++)l[x*4+O]=_.i[O],h[x*4+O]=_.w[O]}a[x*3]=E.getX(F),a[x*3+1]=E.getY(F),a[x*3+2]=E.getZ(F);let A=w.getW(F);this.base[x*3]=w.getX(F),this.base[x*3+1]=w.getY(F),this.base[x*3+2]=w.getZ(F);for(let O=0;O<3;O++)c[x*4+O]=this.base[x*3+O]*255;c[x*4+3]=A*255}for(let F=0;F<v.index.count;F++)u[p+F]=v.index.getX(F)+f;Xf[y]&&this.grp.push([Xf[y],f,I,y]),f+=I,p+=v.index.count}let d=this.geo=new Ne;d.setAttribute("position",new Wt(o,3)),d.setAttribute("normal",new Wt(a,3)),d.setAttribute("color",new Wt(c,4,!0)),d.setAttribute("skinIndex",new Wt(l,4)),d.setAttribute("skinWeight",new Wt(h,4)),d.setIndex(new Wt(u,1)),this.bones=vh.map(y=>{let v=new us;return v.name=y,v.matrixAutoUpdate=!1,v});let m=vh.map(y=>da().makeTranslation(-rr[y][0],-rr[y][1],-rr[y][2]));this.mesh=new Ks(d,e),this.mesh.bind(new js(this.bones,m),da()),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.matrixAutoUpdate=!1,this.tris=i/3,this.look={},this.dress(iy),this.grab=[0,0,1,1],this.hq=[0,1,2,3].map(()=>new Ke),this.first=!0,this.pole=[oe(),oe(),oe(),oe()],this.hd=oe(0,0,-1),this.br=[oe(),oe(),oe()],this.bv=[oe(),oe(),oe()],this.t=0,this.tools=0,this.hat=1,this.gazeW=0,this.gaze=oe(),this.squash=[0,0,0,0]}dress(t){let e=new Lt,n=this.geo.attributes.color;for(let[i,r,o,a]of this.grp){let c=t[i];if(!(!c||this.look[i+a]===c)){this.look[i+a]=c,e.set(c);for(let l=r;l<r+o;l++){let h=this.base[l*3],u=this.base[l*3+1],f=this.base[l*3+2],p=Math.max(h,u,f);p-Math.min(h,u,f)<.03*p+.004&&!(i==="shoe"&&p<.05)&&(n.array[l*4]=Math.min(255,h*e.r*255),n.array[l*4+1]=Math.min(255,u*e.g*255),n.array[l*4+2]=Math.min(255,f*e.b*255))}}}n.needsUpdate=!0}put(t,e,n,i,r,o=1){this.bones[Mh[t]].matrixWorld.compose(ay.set(e,n,i),r,qf.setScalar(o)),qf.setScalar(1)}basis(t,e,n,i){return Yf.makeBasis(t,e,n),i.setFromRotationMatrix(Yf)}pose(t,e,n,i={}){this.t+=t;let r=this.t,o=this.first?1:1-Math.exp(-t*14),a=sy.fromArray(e.C),c=ry.fromArray(e.H),l=Math.sin(r*(1.5+(i.tired||0)*2.2))*.006*(1+(i.tired||0)),h=oy.copy(a).sub(c).normalize(),u=(w,I,F)=>(he.fromArray(w).negate(),jt.copy(I),he.addScaledVector(jt,-he.dot(jt)).normalize(),Se.crossVectors(he,jt),this.basis(he,jt,Se,F)),f=this.qH||(this.qH=new Ke),p=this.qC||(this.qC=new Ke),g=this.qS||(this.qS=new Ke);Jn.copy(h).lerp($e.set(0,1,0),.25).normalize(),u(e.B,Jn,f),Jn.copy(h).addScaledVector($e.set(0,1,0),.1).normalize(),u(e.A,Jn,p),this.put("hips",c.x,c.y,c.z,f),g.slerpQuaternions(f,p,.5);let _=(w,I,F,x,A,O)=>O.set(F,x,A).applyQuaternion(w).add(I),d=_(f,c,0,.16,0,Jn);this.put("spine",d.x,d.y,d.z,g);let m=_(p,a,0,zn-1.25>0?-(zn-1.25):0,l*.4,Jn);this.put("chest",m.x,m.y,m.z,p,1+l);let y=_(p,a,0,.05,-.008,cy);re.copy(i.look||$e.set(0,.4,-1).add(y)).sub(y).normalize(),this.hd.lerp(re,o*.45).normalize(),Se.set(0,0,1).applyQuaternion(p);let v=Se.dot(this.hd);re.copy(this.hd),v<.3&&re.addScaledVector(Se,.3-v).normalize(),jt.set(0,1,0).applyQuaternion(p).lerp($e.set(0,1,0),.6),he.crossVectors(jt,re).normalize(),jt.crossVectors(re,he);let M=this.basis(he,jt,re,this.qHd||(this.qHd=new Ke));Ie.slerpQuaternions(p,M,.5),this.put("neck",y.x,y.y,y.z,Ie);let T=Jn.set(0,.09,0).applyQuaternion(Ie).add(y);this.put("head",T.x,T.y,T.z,M),this.headAt=(this.headAt||oe()).copy(T),this.put("helmet",T.x,T.y,T.z,M,this.hat?1:1e-4);{let w=ly.set(0,.03,-.118).applyQuaternion(M).add(T),I=.095;for(let F=0;F<3;F++){let x=this.br[F],A=this.bv[F];this.first&&(x.copy(w).y-=I),A.y-=9.8*t,A.x+=Math.sin(r*2.1+F)*t*.25+(i.wind||0)*t*7,A.multiplyScalar(Math.exp(-t*3.2)),Kf.copy(x),x.addScaledVector(A,t),Se.set(0,0,1).applyQuaternion(p),$e.copy(x).sub(a);let O=$e.dot(Se)+.145;O>0&&x.addScaledVector(Se,-O),re.copy(x).sub(w);let X=re.length()||1;x.copy(w).addScaledVector(re,I/X),t>0&&A.copy(x).sub(Kf).divideScalar(t).clampLength(0,5),jt.copy(w).sub(x).normalize(),he.set(1,0,0).applyQuaternion(M),he.addScaledVector(jt,-he.dot(jt)).normalize(),Se.crossVectors(he,jt),this.basis(he,jt,Se,Ie),this.put("braid"+F,w.x,w.y,w.z,Ie),w.copy(x)}}for(let w=0;w<2;w++)this.arm(w,e,n,p,a,o,t,i);for(let w=2;w<4;w++)this.leg(w,e,n,f,c,o,i);let E=(w,I,F,x,A)=>{_(f,c,w,I,F,Jn),he.set(1,0,0).applyQuaternion(f),jt.set(-e.vH[0]*.05*A,1,-e.vH[2]*.05*A+.05).normalize(),he.addScaledVector(jt,-he.dot(jt)).normalize(),Se.crossVectors(he,jt),this.basis(he,jt,Se,Ie),this.put(x,Jn.x,Jn.y,Jn.z,Ie)};E(0,.085,-.17,"bag",1),E(-.165,.012,-.02,"gear",1.6),this.first=!1}arm(t,e,n,i,r,o,a,c){let l=-Cn[t],h=t?"R":"L",u=e.E[t],f=e.on[t]&&c.drag!==t,p=this.grab[t]+=((f?1:0)-this.grab[t])*(1-Math.exp(-a*26)),g=Zf.set(l*.165,0,0).applyQuaternion(i).add(r);re.fromArray(u).sub(g);let _=Math.max(0,Math.min(1,re.y/.6)),d=Math.max(0,Math.min(1,(re.length()-.42)/.2));g.y+=_*(.028+d*.022),g.addScaledVector(re.normalize(),d*.018),he.set(l,0,0).applyQuaternion(i),Ei.set(l*.05,-.02,-.01).applyQuaternion(i).add(r),re.copy(g).sub(Ei).normalize(),Ie.setFromUnitVectors(he,re).multiply(i),this.put("clav"+h,Ei.x,Ei.y,Ei.z,Ie),n.normal(u[0],u[1],ua,.14);let m=jf.fromArray(ua),y=Jf,v=c.tremble?.[t]||0;y.fromArray(u).sub(g).normalize(),f||c.drag===t?(y.multiplyScalar(.55),y.y+=.62,y.x+=l*-.12,y.addScaledVector(m,(f?-.18:.05)-y.dot(m)*.6),e.on[t]?.k==="crack"&&(y.y+=.2)):y.y-=.3,y.normalize();let M=hy.copy(m).negate();!f&&c.drag!==t&&M.set(-l*.7,0,-.5).applyQuaternion(i),M.addScaledVector(y,-M.dot(y)).normalize(),he.copy(y).multiplyScalar(l),jt.copy(M).negate(),Se.crossVectors(he,jt).normalize(),this.basis(he,jt,Se,Ie),this.hq[t].slerp(Ie,this.first?1:1-Math.exp(-a*20));let T=this.hq[t],E=$f.set(l*-.092,f?.012:.004,0).applyQuaternion(T);E.x+=u[0],E.y+=u[1],E.z+=u[2],v&&(E.x+=Math.sin(this.t*47+t)*.0045*v,E.y+=Math.sin(this.t*41+t*2)*.004*v),this.squash[t]>0&&(this.squash[t]=Math.max(0,this.squash[t]-a*5));let w=this.pole[t];re.set(l*(.75-_*.15),-.75,-.35-.2*_).applyQuaternion(i),re.z<.15&&(re.z=.15),re.normalize(),this.first&&w.copy(re),w.lerp(re,o).normalize(),v&&(w.x+=Math.sin(this.t*38+t)*.05*v),this.bend(g,E,$x,Qx,w,fa);let I=fa;I.z<n.z(I.x,I.y)+.05&&(I.z=n.z(I.x,I.y)+.05),this.limbX(h,"arm",g,I,E,l,i,w);let F=1+this.squash[t]*.16;this.put("grip"+h,E.x,E.y,E.z,T,p>.5?F:1e-4),this.put("open"+h,E.x,E.y,E.z,T,p>.5?1e-4:1),this.put("hand"+h,E.x,E.y,E.z,T),this.tools?(jt.set(e.C[0]*.15-u[0]*.15,1,0).addScaledVector(m,-.16+(f?0:.35)).normalize(),Se.copy(m).negate(),Se.addScaledVector(jt,-Se.dot(jt)).normalize(),he.crossVectors(jt,Se),this.basis(he,jt,Se,Ie),this.put("axe"+h,u[0],u[1],u[2],Ie)):this.put("axe"+h,0,-99,0,Ie.identity(),1e-4)}leg(t,e,n,i,r,o,a){let c=-Cn[t],l=t===3?"R":"L",h=e.E[t],u=e.on[t]&&a.drag!==t,f=Zf.set(c*.09,0,0).applyQuaternion(i).add(r);n.normal(h[0],h[1],ua,.14);let p=jf.fromArray(ua),g=Jf;u||a.drag===t?(g.copy(p).negate(),g.x+=c*-.55,g.y+=e.on[t]?.p&&!e.on[t].k?.55:.12):g.set(c*.25,-.75,.55).applyQuaternion(i),a.stand&&g.set(-c*-.25,-.04,-1),g.normalize(),jt.set(c*-.1,1,0),!u&&a.drag!==t&&jt.set(0,.6,.5),jt.addScaledVector(g,-jt.dot(g)).normalize(),he.crossVectors(jt,g).normalize(),this.basis(he,jt,g,Ie),this.hq[t].slerp(Ie,o);let _=this.hq[t],d=$f.set(0,.058,-.125).applyQuaternion(_);d.x+=h[0],d.y+=h[1],d.z+=h[2],a.stand&&d.set(h[0],h[1]+.085,h[2]);let m=this.pole[t],y=re.copy(d).sub(f).length(),v=Math.max(0,Math.min(1,(.8-y)/.35));a.stand?re.set(c*.25,0,1).applyQuaternion(i):u||a.drag===t?re.set(c*(.75+v*.5),.35+v*.3,.1).applyQuaternion(i):re.set(c*.35,.1,1).applyQuaternion(i),re.normalize(),this.first&&m.copy(re),m.lerp(re,o).normalize(),this.bend(f,d,Gf,Wf,m,fa);let M=fa;for(let T=0;T<3;T++){let E=Math.max(n.z(M.x,M.y),n.z(M.x-.06,M.y),n.z(M.x+.06,M.y),n.z(M.x,M.y-.06),n.z(M.x,M.y+.06))+.075-M.z;if(E<=0)break;Ei.copy(m),Ei.z+=E*3.5,Ei.normalize(),m.lerp(Ei,.7).normalize(),this.bend(f,d,Gf,Wf,m,M)}this.limbY(l,f,M,d,c,i,m),this.put("foot"+l,d.x,d.y,d.z,_),this.put("cramp"+l,d.x,d.y,d.z,_,this.tools?1:1e-4)}bend(t,e,n,i,r,o){$e.copy(e).sub(t);let a=$e.length(),c=n+i-.002;a>c&&(e.copy(t).addScaledVector($e,c/a),a=c),a=Math.max(a,.09),$e.normalize();let l=(n*n-i*i+a*a)/(2*a),h=Math.sqrt(Math.max(0,n*n-l*l));return o.copy(r).addScaledVector($e,-r.dot($e)),o.lengthSq()<1e-6&&o.set(0,0,1),o.normalize().multiplyScalar(h).addScaledVector($e,l).add(t),o}limbX(t,e,n,i,r,o,a,c){re.copy(i).sub(n).normalize(),he.set(o,0,0).applyQuaternion(a),Ie.setFromUnitVectors(he,re).multiply(a),this.put(e+t,n.x,n.y,n.z,Ie);let l=(h,u,f)=>{Se.copy(c).negate(),Se.addScaledVector(h,-Se.dot(h)).normalize(),he.copy(h).multiplyScalar(o),jt.crossVectors(Se,he),this.basis(he,jt,Se,Ie),this.put(f+t,u.x,u.y,u.z,Ie)};l(re,n,e+"T"),$e.copy(r).sub(i).normalize(),l($e,i,"fore")}limbY(t,e,n,i,r,o,a){re.copy(n).sub(e).normalize(),jt.set(0,-1,0).applyQuaternion(o),Ie.setFromUnitVectors(jt,re).multiply(o),this.put("leg"+t,e.x,e.y,e.z,Ie);let c=(l,h,u)=>{Se.copy(a).addScaledVector(l,-a.dot(l)).normalize(),jt.copy(l).negate(),he.crossVectors(jt,Se),this.basis(he,jt,Se,Ie),this.put(u+t,h.x,h.y,h.z,Ie)};c(re,e,"legT"),$e.copy(i).sub(n).normalize(),c($e,n,"shin")}},cy=oe(),ly=oe(),Kf=oe(),Zf=oe(),Ei=oe(),jf=oe(),Jf=oe(),hy=oe(),$f=oe(),fa=oe();var uy=globalThis.pogl,fy=(s,t)=>uy?.asset?.(s)||`assets/${s}.${t}`,ds=(s=0,t=0,e=0)=>new D(s,t,e),Qe=s=>new Lt(s),dy={gym:{d:[-7,13,10],sc:"#fff0d8",si:2.7,top:"#7fb4d6",hor:"#e9e2d4",hs:"#fff4e4",hg:"#b89a7a",hi:1.75,fog:.004,mist:0,sea:0},river:{d:[-15,14,8],sc:"#ffe9bf",si:4.4,top:"#3b8fd0",hor:"#d9ecec",hs:"#cfe8f4",hg:"#7f9a62",hi:1.35,fog:.0055,mist:.12,sea:0},noon:{d:[14,18,9],sc:"#fff2d6",si:4.4,top:"#2f82cc",hor:"#cfe6ee",hs:"#c6e4f6",hg:"#8a9a6a",hi:1.35,fog:.002,mist:.1,sea:0},green:{d:[-14,12,7],sc:"#ffdf9c",si:4.6,top:"#4f93bf",hor:"#eef0d4",hs:"#d9ecd9",hg:"#7f8f58",hi:1.3,fog:.0026,mist:.18,sea:0},high:{d:[-17,12,7],sc:"#ffe6b8",si:4.7,top:"#2a72bf",hor:"#c9dfee",hs:"#c4def6",hg:"#8f9488",hi:1.3,fog:.0016,mist:.2,sea:.25},roof:{d:[16,10,9],sc:"#ffd59a",si:4.8,top:"#3a78b8",hor:"#f0dfc4",hs:"#d2e2f2",hg:"#a08f78",hi:1.3,fog:.0018,mist:.24,sea:.45},wet:{d:[-12,15,10],sc:"#e6eef2",si:2.5,top:"#6f8ea6",hor:"#c8d4da",hs:"#cfdfe8",hg:"#76807c",hi:1.9,fog:.007,mist:.6,sea:.8},night:{d:[9,13,9],sc:"#9fc0ff",si:1.35,top:"#0a1736",hor:"#2f4a78",hs:"#5a7fc0",hg:"#2a3040",hi:1.15,fog:.004,mist:.5,sea:.8,star:1},ice:{d:[13,15,8],sc:"#fff6e6",si:3.7,top:"#1f66b4",hor:"#cfe4f4",hs:"#bfe0fa",hg:"#9fb8c8",hi:1.3,fog:.0018,mist:.16,sea:.35},snow:{d:[-10,16,11],sc:"#e8f0f6",si:2.3,top:"#7f9ab4",hor:"#d3dfe8",hs:"#d4e4f0",hg:"#9aaab4",hi:1.75,fog:.0036,mist:.34,sea:.6},dawn:{d:[-16,3,6],sc:"#8fa8e8",si:1.5,top:"#142a5c",hor:"#8a7aa0",hs:"#6f8ed0",hg:"#4a4f70",hi:1.35,fog:.0036,mist:.6,sea:1,star:.6},sunrise:{d:[-2.6,3.1,-14],sc:"#ffa24e",si:5.2,top:"#2f5fa6",hor:"#f0a983",hs:"#dcd0ea",hg:"#b8949a",hi:1.7,fog:.0026,mist:.6,sea:1}},Ce={uT:{value:0},uSun:{value:ds(0,1,0)},uSc:{value:Qe("#fff")},uTop:{value:Qe("#fff")},uHor:{value:Qe("#fff")},uFog:{value:.004},uMist:{value:.2},uMy:{value:-40},uNz:{value:null},uGz:{value:null},uStar:{value:0},uWet:{value:0},uIn:{value:0},uPx:{value:800},uFar:{value:0},uG0:{value:Qe("#fff")},uG1:{value:Qe("#fff")},uGk:{value:0}},Sh=`uniform float uFar,uT,uFog,uMist,uMy,uStar,uWet,uIn;uniform vec3 uSun,uSc,uTop,uHor;uniform sampler2D uNz,uGz;
vec3 haze(vec3 v){float s=max(dot(v,uSun),0.);return uHor+uSc*(pow(s,6.)*.22+pow(s,40.)*.25)*(1.-uStar*.8);}
vec3 air(vec3 c,vec3 w){if(uIn>.5)return c;vec3 q=w-cameraPosition;float d=length(q);q/=d;float f=1.-exp(-pow(d*uFog,1.25));float m=uMist*smoothstep(uMy+55.,uMy,w.y)*smoothstep(8.,60.,d);return mix(c,haze(q),clamp(f+m*(1.-f),0.,1.));}
`;function py(){let t=new Uint8Array(262144),e=(r,o,a)=>{let c=Zn(r*a,o*a),l=Zn((r-1)*a,o*a),h=Zn(r*a,(o-1)*a),u=Zn((r-1)*a,(o-1)*a);return(c*(1-r)+l*r)*(1-o)+(h*(1-r)+u*r)*o},n=Yi(3);for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=o/256,c=r/256,l=(r*256+o)*4,h=e(a,c,6)*.42+e(a,c,13)*.3+e(a,c,29)*.18+e(a,c,61)*.1;t[l]=se((h-.5)*400+128,0,255),t[l+1]=se((e(a+.003,c,90)-.5)*300+128,0,255),t[l+2]=n()*255,t[l+3]=255}let i=new Zs(t,256,256);return i.wrapS=i.wrapT=gi,i.magFilter=rn,i.minFilter=Dn,i.generateMipmaps=!0,i.anisotropy=8,i.needsUpdate=!0,i}function my(s){let e=s.image.data,n=new Uint8Array(256*256*4),i=(o,a)=>e[((a+256)%256*256+(o+256)%256)*4];for(let o=0;o<256;o++)for(let a=0;a<256;a++){let c=(o*256+a)*4;n[c]=se(128+(i(a+1,o)-i(a-1,o))*3,0,255),n[c+1]=se(128+(i(a,o+1)-i(a,o-1))*3,0,255),n[c+2]=e[c],n[c+3]=255}let r=s.clone();return r.image={data:n,width:256,height:256},r.needsUpdate=!0,r}function Zi(s="",t={}){let e=new Hi({vertexColors:!0,...t}),n=s==="rock"||s==="hold";return e.onBeforeCompile=i=>{Object.assign(i.uniforms,Ce),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP,vWN;uniform float uT;`+(s==="wing"?"uniform float uWing;":"")).replace("#include <project_vertex>",`#include <project_vertex>
      vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=mat3(modelMatrix)*wn;`);let r=`vec3 bw;vec3 tri(float s,float yk){return texture2D(uNz,vWP.zy*s*vec2(1.,yk)).rgb*bw.x+texture2D(uNz,vWP.xz*s).rgb*bw.y+texture2D(uNz,vWP.xy*s*vec2(1.,yk)).rgb*bw.z;}
vec3 gr3(float s,float yk){vec2 k=vec2(1.,yk);vec2 a=texture2D(uGz,vWP.zy*s*k).rg-.502,b=texture2D(uGz,vWP.xz*s).rg-.502,c=texture2D(uGz,vWP.xy*s*k).rg-.502;return vec3(b.x*bw.y+c.x*bw.z,(a.y*bw.x+c.y*bw.z)*yk,a.x*bw.x+b.y*bw.y);}
vec3 nw(){vec3 n=normalize(vWN);bw=pow(abs(n),vec3(4.));bw/=bw.x+bw.y+bw.z;return n;}`,o={rock:`nw();vec3 a=tri(.075,1.),b=tri(.33,1.),c=tri(1.7,1.),st=tri(.5,.07);float dst=length(vWP-cameraPosition),near=smoothstep(14.,2.5,dst);
        vec3 col=mix(vec3(.42,.4,.39),vec3(.76,.71,.65),smoothstep(.2,.85,a.r*.6+b.r*.42));col=mix(col,vec3(.66,.46,.31),smoothstep(.5,.85,tri(.17,.3).r)*.5);
        float sk=smoothstep(.55,.82,st.r)*smoothstep(.3,.65,a.r);col*=1.-sk*.5;
        float ve=smoothstep(.03,.0,abs(tri(.13,.6).r-.5))*smoothstep(.5,.7,b.r);col=mix(col,vec3(.86,.8,.74),ve*.35);
        vec3 g=tri(7.,1.),g2=tri(15.,1.);float dk=smoothstep(.6,.72,g.g)*near,lt=smoothstep(.6,.76,g2.g)*near;col=mix(col,vec3(.12,.115,.12),dk*.62);col=mix(col,vec3(.96,.9,.85),lt*.5);col*=.9+c.r*.2;
        float li=smoothstep(.62,.7,b.r*.55+c.r*.22+a.r*.26);col=mix(col,mix(vec3(.4,.46,.27),vec3(.78,.55,.2),step(.62,a.r)),li*.55);diffuseColor.rgb*=col;vec3 gb=gr3(.33,1.)*.75+gr3(1.7,1.)*.5+gr3(7.,1.)*.24*near;`,hold:"nw();vec3 c=tri(2.1,1.),g=tri(7.,1.),g2=tri(15.,1.);diffuseColor.rgb*=.84+c.r*.3;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.12),smoothstep(.6,.74,g.g)*.45);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.9,.85),smoothstep(.6,.76,g2.g)*.3);vec3 gb=gr3(2.1,1.)*.5+gr3(7.,1.)*.2;",ice:"nw();vec3 a=tri(.16,.35),b=tri(.7,.3),c=tri(2.6,.5);float d=clamp(a.r*.8+b.r*.4-.12,0.,1.);vec3 col=mix(vec3(.2,.5,.68),vec3(.8,.93,.98),d);col=mix(col,vec3(.97,.985,1.),smoothstep(.25,.75,normalize(vWN).y+b.r*.35-.1));float cr=smoothstep(.06,.0,abs(b.r-.5))*.5+smoothstep(.04,.0,abs(c.r-.5))*.3;col+=cr*vec3(.14,.17,.18);diffuseColor.rgb*=col;vec3 gb=gr3(.7,.3)*1.3+gr3(2.6,.5)*.5;",gym:"vec2 q=vWP.xy;float pb=sin((q.x*.5+q.y)*.9+uGk)-.35;diffuseColor.rgb=mix(vColor.rgb,vColor.r*mix(uG0,uG1,smoothstep(-.006,.006,pb)),step(.5,vColor.a));vec2 pn=vec2(1.22,1.22);vec2 pc=abs(fract(q/pn+vec2(.5,0.))-.5)*pn;float seam=smoothstep(.006,.0,min(.61-pc.x,.61-pc.y));vec2 gp=abs(fract(q/.2035)-.5)*.2035;float tn=length(gp);float gr=texture2D(uNz,q*vec2(3.2,.35)).r;float gr2=texture2D(uNz,q*vec2(19.,1.4)).g;diffuseColor.rgb*=.86+gr*.16+gr2*.1;float sm=smoothstep(.55,.8,texture2D(uNz,q*.4).r*.6+texture2D(uNz,q*1.9).r*.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.93,.88),sm*.2);diffuseColor.rgb*=1.-seam*.55;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.17,.18),smoothstep(.0085,.0065,tn)*(1.-smoothstep(6.,14.,length(vWP-cameraPosition))*.6));vec3 gb=vec3(0.);",ground:`float n1=texture2D(uNz,vWP.xz*.013).r,n2=texture2D(uNz,vWP.xz*.09).r,n3=texture2D(uNz,vWP.xz*.6).r;diffuseColor.rgb*=.55+n1*.35+n2*.4+n3*.25;float bump=0.;
        if(uFar>.5){vec3 fn=abs(normalize(vWN));vec2 q=(fn.y>.62?vWP.xz:fn.x>fn.z?vWP.zy:vWP.xy)/2.3,c=floor(q);float bd=9.,id=0.;vec2 bv=vec2(0.);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 o=c+vec2(float(i),float(j));vec2 h=fract(sin(vec2(dot(o,vec2(127.1,311.7)),dot(o,vec2(269.5,183.3))))*43758.5);vec2 v=o+.15+h*.7-q;float d=dot(v,v);if(d<bd){bd=d;bv=v;id=h.x;}}
        float r=sqrt(bd)*(1.+.2*sin(atan(bv.y,bv.x)*7.+id*40.)),wd=smoothstep(.44,.56,n1*.7+n2*.3)*(1.-smoothstep(.25,.6,vColor.r-vColor.b*.4-vColor.g*.35));vec3 cr=mix(vec3(.10,.19,.10),vec3(.27,.36,.14),id*.8+n2*.3);float lit=clamp(.8-dot(bv,normalize(uSun.xz))*.8-r*.7,.1,1.2)*(1.-smoothstep(.45,.62,r)*.6);if(vColor.b>vColor.r*.9)cr=mix(cr,vec3(.78,.86,.92),.35+id*.4);diffuseColor.rgb=mix(diffuseColor.rgb,cr*lit*1.5,wd*smoothstep(.72,.6,r));}`,water:"vec2 q=vWP.xz;float n1=texture2D(uNz,q*vec2(.05,.022)+uT*vec2(.006,.028)).r,n2=texture2D(uNz,q*vec2(.16,.07)+uT*vec2(-.012,.06)).r;float fo=smoothstep(.62,.8,n1*.5+n2*.55+vColor.r*.0);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.92,.97,.96),fo*.75);float bump=n1*.5+n2*.4;"}[s]||"float bump=0.;";i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP,vWN;
`+Sh+(s==="gym"?`uniform vec3 uG0,uG1;uniform float uGk;
`:"")+r).replace("#include <color_fragment>",`#include <color_fragment>
`+o).replace("#include <roughnessmap_fragment>",{rock:"float wt=uWet*smoothstep(.42,.6,st.r+a.r*.25);diffuseColor.rgb*=1.-wt*.45;float roughnessFactor=mix(.9,.16,wt);",hold:"float roughnessFactor=mix(.88,.3,uWet*.5);",ice:"float roughnessFactor=.16+.5*smoothstep(.2,.7,normalize(vWN).y)+c.r*.12;",gym:"float roughnessFactor=.72;",ground:"float roughnessFactor=.95;",water:"float roughnessFactor=.12+fo*.6;"}[s]||"float sf=vColor.a;float roughnessFactor=sf>.87?.72:sf>.62?.82:sf>.37?.28:sf>.12?.1:.4;").replace("#include <metalnessmap_fragment>",s?"float metalnessFactor=0.;":"float metalnessFactor=(sf>.37&&sf<.62)?.6:0.;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(s==="water"?"normal=normalize(normal+mat3(viewMatrix)*vec3(texture2D(uGz,q*vec2(.05,.022)+uT*vec2(.006,.028)).r-.5,0.,texture2D(uGz,q*vec2(.16,.07)+uT*vec2(-.012,.06)).g-.5)*.8);":n||s==="ice"?"vec3 wn2=normalize(vWN);gb-=wn2*dot(gb,wn2);normal=normalize(normal-mat3(viewMatrix)*gb*2.2);":"")).replace("#include <emissivemap_fragment>",s===""?"if(sf<.12)totalEmissiveRadiance+=vColor.rgb*2.2;else if(sf>.62){float rm=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),3.);totalEmissiveRadiance+=diffuseColor.rgb*uHor*rm*.35;}":s==="ice"?"float rm=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.);totalEmissiveRadiance+=vec3(.05,.2,.3)*(.25+rm*.5)*max(uSc.r,.3)*(1.-uStar*.7);":"").replace("#include <opaque_fragment>",`#include <opaque_fragment>
${s==="water"?"gl_FragColor.rgb+=haze(reflect(normalize(vWP-cameraPosition),vec3(0.,1.,0.)))*.25;":""}gl_FragColor.rgb=air(gl_FragColor.rgb,vWP);`)},e.customProgramCacheKey=()=>"c-"+s,e}var gy=s=>{s.updateWorldMatrix(!0,!1);let t=s.geometry,e=t.attributes.position,n=e.count,i=new Float32Array(n*3),r=ds();for(let a=0;a<n;a++)r.fromBufferAttribute(e,a).applyMatrix4(s.matrixWorld),r.toArray(i,a*3);let o=new Ne;return o.setAttribute("position",new Wt(i,3)),o.setAttribute("normal",t.attributes.normal),o.setAttribute("color",t.attributes.color),o.setIndex(t.index),o.computeBoundingSphere(),o.computeBoundingBox(),o},ar=(s,t,e,n)=>{let i=new Ne;return i.setAttribute("position",new Wt(new Float32Array(s),3)),t&&i.setAttribute("normal",new Wt(new Float32Array(t),3)),i.setAttribute("color",new Wt(new Float32Array(e),4)),i.setIndex(new Wt(new Uint32Array(n),1)),t||i.computeVertexNormals(),i.computeBoundingSphere(),i};function Qf(s,t,e,n,i,r,o,a){let c=[],l=[],h=[],u=Qe("#fff");for(let f=0;f<=r;f++)for(let p=0;p<=i;p++){let g=le(s,t,p/i),_=le(e,n,f/r),d=o(g,_);c.push(g,d,_),a(g,d,_,u),l.push(u.r,u.g,u.b,1)}for(let f=0;f<r;f++)for(let p=0;p<i;p++){let g=f*(i+1)+p;h.push(g,g+i+1,g+1,g+1,g+i+1,g+i+2)}return ar(c,null,l,h)}var mn=(s,t,e,n,i,r,o,a=1)=>{let c=new hs(n,i,r).toNonIndexed(),l=Qe(o),h=c.attributes.position.count,u=new Float32Array(h*4);for(let f=0;f<h;f++)u.set([l.r,l.g,l.b,a],f*4);return c.setAttribute("color",new Wt(u,4)),c.deleteAttribute("uv"),c.translate(s,t,e),c},td=s=>{let t=0;for(let a of s)t+=a.attributes.position.count;let e=new Float32Array(t*3),n=new Float32Array(t*3),i=new Float32Array(t*4),r=0;for(let a of s)e.set(a.attributes.position.array,r*3),n.set(a.attributes.normal.array,r*3),i.set(a.attributes.color.array,r*4),r+=a.attributes.position.count;let o=new Ne;return o.setAttribute("position",new Wt(e,3)),o.setAttribute("normal",new Wt(n,3)),o.setAttribute("color",new Wt(i,4)),o.computeBoundingSphere(),o},_y=()=>{let s=[],t=[],e=[],n=(i,r,o,a,c)=>{let l=s.length/3;for(let h=0;h<6;h++){let u=h/6*6.283+i;s.push(Math.cos(u)*o*(h%2?1:.72),i-(h%2?.05:0),Math.sin(u)*o*(h%2?1:.72)),t.push(a,a,a,1)}s.push(0,r,0),t.push(c,c,c,1);for(let h=0;h<6;h++)e.push(l+6,l+(h+1)%6,l+h)};return n(.08,.55,.26,.4,.9),n(.34,.8,.2,.5,1),n(.6,1,.13,.6,1.15),ar(s,null,t,e)},bh={gym:{g:0},river:{g:-.35},big:{g:-150},ice:{g:-165}},ae=new Re,Ae=Qe("#fff"),Hn=ds(),ji=ds(),or=ds(),ed=new Gt;async function nd(s,t){let e=new oa,n=new Vo,i={},r=async L=>{let k=(await pogl.need(L).then(()=>e.loadAsync(fy(L,"glb")))).scene;k.updateMatrixWorld(!0);let z={};return k.traverse(tt=>{tt.isMesh&&(z[tt.name]=i[tt.name]=gy(tt))}),z},[o]=await Promise.all(["climber","holds","props"].map(r));Ce.uGz.value=my(Ce.uNz.value=py()),s.shadowMap.enabled=!0,s.shadowMap.type=Rl;let a=new er("#fff",3),c=new Jo("#fff","#888",1),l=new tr("#ffcf86",0,9,1.6);a.castShadow=!0,a.shadow.mapSize.setScalar(t?1024:2048),Object.assign(a.shadow.camera,{left:-4.6,right:4.6,top:5.4,bottom:-5.4,near:1,far:60}),a.shadow.bias=-5e-4,a.shadow.normalBias=.018,n.add(a,a.target,c,l);let h={base:Zi(),rock:Zi("rock"),hold:Zi("hold"),ice:Zi("ice"),gym:Zi("gym"),ground:Zi("ground"),water:Zi("water"),far:Zi("far")},u=new xe(new Yo(700,32,20),new pn({side:an,depthWrite:!1,uniforms:Ce,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;${Sh}void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(haze(v),uTop,pow(smoothstep(-.02,.75,y),.62));vec2 q=v.xz/(y+.22);float f=texture2D(uNz,q*.09+uT*.0006).r*.62+texture2D(uNz,q*.27+uT*.0009).r*.38;float cl=smoothstep(.5,.74,f)*smoothstep(.015,.2,y);c=mix(c,mix(uHor,vec3(1.),.55)+uSc*.12,cl*(.8-uStar*.72));vec2 sq=v.xy/(abs(v.z)+.4)*2.4;float sr=texture2D(uNz,sq).b;c+=vec3(.9,.95,1.)*smoothstep(.985,1.,sr)*uStar*smoothstep(.05,.3,y)*1.4;float s=max(dot(v,uSun),0.);c+=uSc*(pow(s,900.)*6.+pow(s,60.)*.35);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));u.renderOrder=-2,u.frustumCulled=!1,n.add(u);let f=new pn({transparent:!0,depthWrite:!1,side:wn,uniforms:{...Ce,uA:{value:.5}},vertexShader:"varying vec3 w;attribute float aK;varying float k;void main(){k=aK;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 w;varying float k;uniform float uA;${Sh}void main(){vec2 q=w.xz*.0052+vec2(k*.37,k*.21)+uT*vec2(.0011,.0004)*(1.+k*.3);float f=texture2D(uNz,q).r*.6+texture2D(uNz,q*2.7+uT*.0008).r*.28+texture2D(uNz,q*7.).r*.12;float th=mix(.75,.36,uA)+k*.05;float a=smoothstep(th,th+.24,f);vec3 v=w-cameraPosition;float d=length(v);v/=d;a*=smoothstep(3.,26.,d)*smoothstep(340.,170.,d);float sh=texture2D(uNz,q+uSun.xz*.012).r;vec3 c=mix(uHor*.72+uTop*.12,vec3(1.)*.55+uSc*.5,clamp(.35+(f-sh)*2.4+f*.5,0.,1.))*(1.-uStar*.62);c=mix(c,haze(v),1.-exp(-d*uFog*.9));gl_FragColor=vec4(c,a*.93);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});{let L=[],k=[],z=[];for(let C=0;C<3;C++){let q=L.length/3;L.push(-360,-C*5,-360,360,-C*5,-360,360,-C*5,360,-360,-C*5,360),k.push(2-C,2-C,2-C,2-C)}for(let C=2;C>=0;C--){let q=C*4;z.push(q,q+1,q+2,q,q+2,q+3)}let tt=new Ne;tt.setAttribute("position",new Wt(new Float32Array(L),3)),tt.setAttribute("aK",new Wt(new Float32Array(k),1)),tt.setIndex(z),i.cloud=tt}let p=new xe(i.cloud,f);p.frustumCulled=!1,p.renderOrder=2,n.add(p),i.tuft=_y();let g=(L,k)=>{let z=new _n,tt=k?bh.river.g:0,C=Yi(L?71:17),q=vt=>k?7.4+Math.sin(vt*.05)*3:26+Math.sin(vt*.019+1)*26+Math.sin(vt*.043)*9,B=k?3.6:7,Z=(vt,xt)=>{let St=Math.abs(vt-q(xt)),yt=Math.pow(Math.max(0,St-B)/(k?34:52),1.7)*(k?9:24)+(In(vt*.021+5,xt*.021,4)-.45)*(k?se((St-4)/12,0,1)*9:20)*se((St-B)/14,0,1)-(St<B?(1-(St/B)**2)*(k?1.1:3):0);if(k){let At=Math.hypot(vt,xt*.8);yt=le(tt*0+(St<B+1?yt:0),yt,Oe(3.2,11,At)),yt+=(In(vt*.5,xt*.5,3)-.45)*.35*Oe(2.2,6,At)}return tt+yt},st=L?["#f2f7fa","#c9d8e2","#8a97a0"]:k?["#6f8f45","#9aa05a","#b3aa95"]:["#4e7440","#7f9452","#8f8a78"],lt=st.map(Qe),Pt=k?90:300,Rt=new xe(Qf(-Pt,Pt,-Pt,k?40:130,92,82,Z,(vt,xt,St,yt)=>{let At=Math.abs(vt-q(St)),Xt=In(vt*.06,St*.06,3);yt.copy(lt[0]).lerp(lt[1],se(Xt*2-.5,0,1)).lerp(lt[2],se(1-(At-B)/(k?2.4:6),0,1)*.9)}),h.ground);Rt.receiveShadow=k,z.add(Rt);let Nt=[];{let vt=[],xt=[],St=[],yt=Qe(L?"#7fb6cc":"#3f8f94");for(let At=0;At<=90;At++){let Xt=le(-Pt,k?40:130,At/90),Le=q(Xt);for(let Jt of[-1,1])vt.push(Le+Jt*(B+.6),tt-(k?.38:.9),Xt),xt.push(yt.r,yt.g,yt.b,1);if(At){let Jt=At*2;St.push(Jt-2,Jt,Jt-1,Jt-1,Jt,Jt+1)}}Nt.push(new xe(ar(vt,null,xt,St),h.water)),z.add(Nt[0])}let kt=(vt,xt,St)=>{let yt=new vi(vt,h.base,xt),At=0,Xt=0;for(;At<xt&&Xt++<xt*9;){let Le=St(C);if(!Le)continue;let[Jt,de,ce]=Le;Math.abs(Jt-q(de))<B+(k?1.6:4)||In(Jt*.03+9,de*.03,3)<.42&&C()<.8||(ae.position.set(Jt,Z(Jt,de)-ce*.03,de),ae.rotation.set(0,C()*6.28,(C()-.5)*.06),ae.scale.set(ce*(.9+C()*.3),ce*(.85+C()*.4),ce*(.9+C()*.3)),ae.updateMatrix(),yt.setMatrixAt(At,ae.matrix),Ae.set(L?"#e4eef2":["#3f6b3c","#557d3f","#6f8f45","#7f9a4a","#33593a"][C()*5|0]),L&&Ae.lerp(Qe("#4f6f68"),C()*.8),yt.setColorAt(At++,Ae))}return yt.count=At,yt.frustumCulled=!1,z.add(yt),yt};if(k){kt(i.pine,34,xt=>{let St=xt()*6.28,yt=9+xt()*30,At=Math.cos(St)*yt,Xt=Math.sin(St)*yt-8;return Xt>2||Math.abs(At)<8&&Xt>-5||Math.hypot(At,Xt)<11?null:[At,Xt,.8+xt()*.9]}).material=h.base,kt(i.tuft,330,xt=>{let St=xt()*6.28,yt=34+xt()*52,At=Math.cos(St)*yt,Xt=-Math.abs(Math.sin(St))*yt;return[At,Xt,6+xt()*5]});let vt=new vi(i.stone,h.hold,34);for(let xt=0;xt<34;xt++){let St=9-C()*44,yt=xt%2?1:-1,At=q(St)+yt*(B+C()*2.2-.6),Xt=.25+C()*C()*1.3;ae.position.set(At,Z(At,St)+Xt*.1,St),ae.rotation.set(C(),C()*6,C()),ae.scale.setScalar(Xt),ae.updateMatrix(),vt.setMatrixAt(xt,ae.matrix)}vt.receiveShadow=!0,z.add(vt)}else kt(i.tuft,t?1300:2e3,vt=>{let xt=(vt()-.5)*400,St=70-vt()*290;return[xt,St,4+vt()*4.5]});for(let vt=0;vt<4;vt++){let xt=(k?-86:-170)-vt*(k?60:105),St=k?80:150,yt=(k?26:105)*(1+vt*.5),At=k?9:34,Xt=Qe(L?"#8fa3ae":["#4d6d42","#557449","#5e7a62","#6f8794"][vt]),Le=Qe(L?"#6f8290":["#7d7f63","#85856c","#80878a","#7f8e9c"][vt]),Jt=Qe("#f3f7fb"),de=Xe=>At+yt*Math.pow(In(Xe*(k?.012:.0062)+vt*7.7,vt*3.1,6),1.5)*2.1,ce=(Xe,ze)=>{let He=(xt-ze)/St,gn=He<.62?Math.pow(He/.62,.85):1-(He-.62)*.9,qe=In(Xe*.03+vt*5,ze*.012,3)*26,S=1-Math.abs(In((Xe+qe)*(k?.06:.03)+vt*11,ze*.009,4)*2-.9)*1.5;return tt-12+(de(Xe)+12)*gn*(.8+.22*S)-(1-S)*yt*.1*Math.min(1,He*4)},me=new xe(Qf(-560,560,xt,xt-St,84,7,ce,(Xe,ze,He,gn)=>{let qe=(ze-tt)/(At+yt*.9),S=Zn(Xe*.05+vt,He*.05);gn.copy(Xt).lerp(Le,se((qe-.35)*2.4+S-.5,0,1)).lerp(Jt,se((qe-(L?.3:.95-vt*.13))*5+(S-.5)*1.6,0,1))}),h.far);me.frustumCulled=!1,z.add(me)}return n.add(z),z},_=()=>{let L=new _n,k=[],z="#e9e0cf",tt="#3d4a52";k.push(mn(0,4.6,-1.7,30,10.6,.2,z),mn(0,-.06,6,30,.12,16,"#b98a5a"),mn(0,9.9,4,30,.2,14,"#d8cdb8"));for(let Rt of[-1,1])k.push(mn(Rt*11,4.6,5,.2,10.6,14,"#d9cfbd"));for(let Rt=-2;Rt<=2;Rt++)if(Rt){let Nt=Rt*4.05;k.push(mn(Nt,7.4,-1.58,2.5,2.6,.06,"#d8ecf6",0),mn(Nt,7.4,-1.52,2.7,.09,.1,tt),mn(Nt,6.05,-1.5,2.8,.12,.16,tt),mn(Nt,8.75,-1.5,2.8,.12,.16,tt));for(let kt of[-1.32,0,1.32])k.push(mn(Nt+kt,7.4,-1.52,.09,2.7,.1,tt))}for(let Rt=-3;Rt<=3;Rt++)k.push(mn(Rt*3.6,9.55,4,.16,.34,13,tt));for(let Rt of[.8,3.4])k.push(mn(0,9.25,Rt,24,.12,.12,tt));for(let Rt=-2;Rt<=2;Rt++)k.push(mn(Rt*3.4+1.6,9.05,2.1,1.7,.07,.24,"#fff3da",0));k.push(mn(0,1.2,-1.58,30,2.4,.05,"#2f7f78"),mn(0,2.46,-1.56,30,.12,.06,"#f2b632")),L.add(new xe(td(k),h.base)),L.children[0].receiveShadow=!0;let C=[];for(let[Rt,Nt,kt,vt,xt,St,yt]of[[-6.3,3.6,-.7,.12,.34,8,"#e0a24a"],[6.3,3.6,-.7,.2,-.34,8,"#d9684a"]]){let At=mn(0,0,0,Nt,St,.3,yt);At.rotateX(vt),At.rotateY(xt),At.translate(Rt,St/2-.1,kt),C.push(At)}let q=new xe(td(C),h.gym);q.receiveShadow=q.castShadow=!0,L.add(q);let B=Yi(8),Z=new vi(i.g_jug,h.base,60),st=["#2f8f83","#f4efe2","#3a4a5e","#f2b632","#ef7f9a"],lt=0;for(let[Rt,Nt,kt]of[[-1,.12,.34],[1,.2,-.34]])for(let vt=0;vt<30;vt++)ae.position.set((B()-.5)*3,(B()-.5)*7.4,.15),ae.position.applyEuler(new En(Nt,0,0)).applyEuler(new En(0,kt,0)),ae.position.x+=Rt*6.3,ae.position.y+=3.9,ae.position.z-=.7,ae.rotation.set(Nt,kt,0,"YXZ"),ae.scale.setScalar(.8+B()*.7),ae.updateMatrix(),Z.setMatrixAt(lt,ae.matrix),Z.setColorAt(lt++,Ae.set(st[B()*5|0]));L.add(Z);let Pt=(Rt,Nt,kt,vt,xt=0)=>{let St=new xe(i[Rt],h.base);return St.position.set(Nt,kt,vt),St.rotation.y=xt,St.receiveShadow=St.castShadow=!0,L.add(St),St};return Pt("mat",0,0,0),Pt("mat",0,-.02,3.3),Pt("bench",-4.9,0,2.6,.9),Pt("shelf",5,0,2.2,-.9),n.add(L),L},d={},m=L=>d[L]||(d[L]=L==="gym"?_():g(L==="ice",L==="river")),y=new _n;n.add(y);let v={gym:h.gym,river:h.rock,big:h.rock,ice:h.ice},M=[["#e8d2a6","#2f8f83","#f0c25a"],["#dcd0bb","#e2603f","#3a4a5e"],["#cfd6d4","#33586f","#f2b632"]];function T(L){for(let xt of[...y.children])y.remove(xt),xt.geometry.dispose();let k=L.w,z=L.d,tt=60,C=M[L.k]||M[0],{nx:q,ny:B,s:Z,g:st}=k;z.gym&&(Ce.uG0.value.set(C[0]),Ce.uG1.value.set(C[1]),Ce.uGk.value=L.k);let lt=new Float32Array(q*B);{let xt=new Float32Array(q*B),St=4;for(let yt=0;yt<B;yt++){let At=0;for(let Xt=-St;Xt<q;Xt++)At+=st[yt*q+Math.min(q-1,Xt+St)],Xt-St-1>=-St?At-=st[yt*q+Math.max(0,Xt-St-1)]:At+=0,Xt>=0&&(xt[yt*q+Xt]=0)}for(let yt=0;yt<B;yt++)for(let At=0;At<q;At++){let Xt=0,Le=0;for(let Jt=-St;Jt<=St;Jt+=2)Xt+=st[yt*q+se(At+Jt,0,q-1)],Le++;xt[yt*q+At]=Xt/Le}for(let yt=0;yt<B;yt++)for(let At=0;At<q;At++){let Xt=0,Le=0;for(let Jt=-St;Jt<=St;Jt+=2)Xt+=xt[se(yt+Jt,0,B-1)*q+At],Le++;lt[yt*q+At]=Xt/Le}}let Pt=z.gym?Math.round((-z.w-k.x0)/Z):0,Rt=z.gym?q-1-Pt:q-1,Nt=z.gym?Math.round((z.h+.35-k.y0)/Z):B-1,kt=z.gym?Math.round((0-k.y0)/Z):0;for(let xt=kt;xt<Nt;xt+=tt){let St=Math.min(Nt,xt+tt),yt=[],At=[],Xt=[],Le=[],Jt=Rt-Pt+1;for(let ce=xt;ce<=St;ce++)for(let me=Pt;me<=Rt;me++){let Xe=k.x0+me*Z,ze=k.y0+ce*Z,He=st[ce*q+me],gn=(st[ce*q+Math.max(0,me-1)]-st[ce*q+Math.min(q-1,me+1)])/(2*Z),qe=(st[Math.max(0,ce-1)*q+me]-st[Math.min(B-1,ce+1)*q+me])/(2*Z),S=1/Math.hypot(gn,qe,1),N=se(1+(He-lt[ce*q+me])*(z.gym?2:7),.28,1.18),G=1;if(yt.push(Xe,ze,He),At.push(gn*S,qe*S,S),z.gym&&(z.vol||[]).some(U=>Math.max(Math.abs(Xe-U[0])/U[2],Math.abs(ze-U[1])/U[3])<1)?(Ae.set(C[2]),G=0):Ae.setRGB(1,1,1),Xt.push(Ae.r*N,Ae.g*N,Ae.b*N,G),ce>xt&&me>Pt){let V=yt.length/3-1;Le.push(V-Jt-1,V-Jt,V-1,V-1,V-Jt,V)}}let de=new xe(ar(yt,At,Xt,Le),v[z.place]);de.castShadow=de.receiveShadow=!0,y.add(de)}if(!z.gym){let xt=[],St=[],yt=[],Le=k.y0+(B-1)*Z;for(let de=0;de<=9;de++)for(let ce=0;ce<=22;ce++){let me=de/9,Xe=ce/22,ze=Math.round(Xe*(q-1)),He=k.x0+ze*Z,gn=st[(B-1)*q+ze];if(xt.push(He*(1+me*1.6),Le+(In(He*.5+3,me*5,3)-.35)*1.1*Math.min(1,me*5)-me*me*11-(de?0:.01),gn-me*15),St.push(1,1,1,1),de&&ce){let qe=xt.length/3-1;yt.push(qe-22-2,qe-22-1,qe-1,qe-1,qe-22-1,qe)}}for(let de=0;de<yt.length;de+=3){let ce=yt[de];yt[de]=yt[de+1],yt[de+1]=ce}let Jt=new xe(ar(xt,null,St,yt),v[z.place]);Jt.receiveShadow=!0,y.add(Jt)}let vt=bh[z.place].g;if(vt<k.y0){let xt=[],St=[],yt=[];for(let Jt=0;Jt<=40;Jt++)for(let de=0;de<=44;de++){let ce=Jt/40,me=le(k.y0+.1,vt-6,ce*ce*.35+ce*.65),Xe=1+ce*5.5,ze=de/44*2-1,He=ze*(z.w+2.6)*Xe,gn=Math.max(0,Math.abs(ze)*(z.w+2.6)-z.w),qe=Jt?k.prof(me)+ce*26*(1-ze*ze)+(In(He*.12+4,me*.05,4)-.45)*7*Math.min(1,ce*5)-(gn*.5+gn*gn*1.5)*Xe:k.z(He,me)-.06;xt.push(He,me,qe);let S=.7+In(He*.3,me*.2,3)*.5;if(St.push(S,S,S,1),Jt&&de){let N=xt.length/3-1;yt.push(N-1,N,N-44-2,N-44-2,N,N-44-1)}}let Le=new xe(ar(xt,null,St,yt),v[z.place]);Le.receiveShadow=!0,y.add(Le)}}let E={},w=(L,k,z)=>{let tt=E[L]=new vi(i[L],k,z);return tt.castShadow=tt.receiveShadow=!0,tt.frustumCulled=!1,tt.count=0,tt.setColorAt(0,Ae.set("#fff")),n.add(tt),tt};for(let L of["r_jug","r_jug2","r_edge","r_edge2","r_slope","r_pocket"])w(L,h.hold,60);w("r_chip",h.hold,90);for(let L of["g_jug","g_edge","g_slope","g_chip","g_pocket"])w(L,h.base,40);w("g_top",h.base,1);for(let L of["i_ice","i_ice2","i_thin"])w(L,h.ice,90);w("bolt",h.base,12),w("draw",h.base,12),w("anchor",h.base,2);let I={jug:"#ff5a36",edge:"#ffc233",slope:"#3f9fe0",pocket:"#ef7f9a",chip:"#8fc04a",crack:"#fff",top:"#ff3f2a"},F=(L,k)=>{let z=L.d.place,tt=k.v<.5;return k.k==="crack"?null:k.k==="top"?z==="gym"?"g_top":z==="ice"?"i_ice":"r_jug":z==="gym"?"g_"+k.k:z==="ice"?k.k==="thin"?"i_thin":tt?"i_ice":"i_ice2":k.k==="jug"?tt?"r_jug":"r_jug2":k.k==="edge"?tt?"r_edge":"r_edge2":"r_"+k.k},x=(L,k,z=ae)=>{Hn.fromArray(L.n),ji.set(0,1,0).addScaledVector(Hn,-Hn.y).normalize(),or.crossVectors(ji,Hn),ed.makeBasis(or,ji,Hn),z.quaternion.setFromRotationMatrix(ed),z.rotateZ(L.roll||0),z.position.fromArray(L.b),z.scale.setScalar(k),z.updateMatrix()};function A(L){for(let z in E)E[z].count=0;for(let z of L.H){let tt=F(L,z);if(!tt){z.m=null;continue}let C=E[tt],q=C.count++;if(z.m=tt,z.i=q,x(z,z.s*(z.k==="top"&&tt!=="g_top"?1.4:1)),C.setMatrixAt(q,ae.matrix),L.d.gym)Ae.set(I[z.k]);else{let B=.86+z.v*.24;Ae.setRGB(B,B*(.97+z.v*.03),B*.96),z.wet&&Ae.multiplyScalar(.5).lerp(Qe("#3f6a80"),.35)}C.setColorAt(q,Ae)}let k=L.top;k&&(ae.position.set(k.b[0],k.b[1]+(L.d.gym?.34:.3),L.w.z(k.b[0],k.b[1]+.3)+0),ae.quaternion.identity(),ae.scale.setScalar(L.d.gym?1:1e-4),ae.updateMatrix(),E.anchor.setMatrixAt(0,ae.matrix),E.anchor.count=1);for(let z of L.B)x(z,1),E.bolt.setMatrixAt(z.id,ae.matrix),ae.scale.setScalar(1e-4),ae.updateMatrix(),E.draw.setMatrixAt(z.id,ae.matrix),E.draw.setColorAt(z.id,Ae.set("#f2b632"));E.bolt.count=E.draw.count=L.B.length;for(let z in E)E[z].instanceMatrix.needsUpdate=!0,E[z].instanceColor&&(E[z].instanceColor.needsUpdate=!0)}let O=(L,k,z=1,tt)=>{x({b:L.b,n:L.n,roll:L.sw||0},k?z:1e-4),E.draw.setMatrixAt(L.id,ae.matrix),tt&&E.draw.setColorAt(L.id,Ae.set(tt)),E.draw.instanceMatrix.needsUpdate=!0,E.draw.instanceColor.needsUpdate=!0},X=(L,k,z=1,tt=0)=>{L.m&&(x(L,L.s*z),ae.position.y+=k,ae.position.z+=tt,ae.updateMatrix(),E[L.m].setMatrixAt(L.i,ae.matrix),E[L.m].instanceMatrix.needsUpdate=!0)},Y=64,Q=6,W=new Ne,it=new Float32Array(Y*Q*3),K=new Float32Array(Y*Q*3),ft=new Float32Array(Y*Q*4).fill(1),gt=[];for(let L=0;L<Y-1;L++)for(let k=0;k<Q;k++){let z=L*Q+k,tt=L*Q+(k+1)%Q;gt.push(z,tt,z+Q,tt,tt+Q,z+Q)}W.setAttribute("position",new Wt(it,3)),W.setAttribute("normal",new Wt(K,3)),W.setAttribute("color",new Wt(ft,4)),W.setIndex(gt);let Mt=new xe(W,h.base);Mt.frustumCulled=!1,Mt.castShadow=!0,n.add(Mt);let ee=Array.from({length:Y},()=>ds()),ge=(L,k=.0062)=>{for(let z=0;z<Y;z++){let tt=Math.min(z,L-1),C=ee[Math.max(0,tt-1)],q=ee[Math.min(L-1,tt+1)],B=ee[tt];Hn.subVectors(q,C),Hn.lengthSq()<1e-9&&Hn.set(0,1,0),Hn.normalize(),ji.set(.31,.12,1).cross(Hn).normalize(),or.crossVectors(Hn,ji);for(let Z=0;Z<Q;Z++){let st=Z/Q*6.28318,lt=Math.cos(st),Pt=Math.sin(st),Rt=(z*Q+Z)*3,Nt=ji.x*lt+or.x*Pt,kt=ji.y*lt+or.y*Pt,vt=ji.z*lt+or.z*Pt;K[Rt]=Nt,K[Rt+1]=kt,K[Rt+2]=vt,it[Rt]=B.x+Nt*k,it[Rt+1]=B.y+kt*k,it[Rt+2]=B.z+vt*k}}W.attributes.position.needsUpdate=W.attributes.normal.needsUpdate=!0},j=L=>{let k=Qe(L),z=k.clone().multiplyScalar(.55);for(let tt=0;tt<Y*Q;tt++){let C=((tt/Q|0)+tt%Q)%4===0?z:k;ft[tt*4]=C.r,ft[tt*4+1]=C.g,ft[tt*4+2]=C.b,ft[tt*4+3]=.75}W.attributes.color.needsUpdate=!0},et=420,mt=new Ne,dt=new Float32Array(et*3),Ft=new Float32Array(et*2),Dt=new Float32Array(et*3),qt=new Float32Array(et*3),Yt=new Float32Array(et*4),$t=0;mt.setAttribute("position",new Wt(dt,3)),mt.setAttribute("aA",new Wt(Ft,2)),mt.setAttribute("aC",new Wt(Dt,3));let P=new $s(mt,new pn({transparent:!0,depthWrite:!1,uniforms:Ce,vertexShader:"attribute vec2 aA;attribute vec3 aC;varying vec3 c;varying float a;uniform float uPx;void main(){c=aC;a=aA.y;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(aA.x*uPx/-p.z,0.,220.);}",fragmentShader:`varying vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;float k=smoothstep(1.,.1,d);gl_FragColor=vec4(c,a*k);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));P.frustumCulled=!1,P.renderOrder=4,n.add(P);let ln=(L,k,z,tt,C,q,B,Z,st,lt=0,Pt=3,Rt=.6)=>{let Nt=$t;$t=($t+1)%et,dt[Nt*3]=L,dt[Nt*3+1]=k,dt[Nt*3+2]=z,qt[Nt*3]=tt,qt[Nt*3+1]=C,qt[Nt*3+2]=q,Ft[Nt*2]=B,Yt[Nt*4]=Yt[Nt*4+1]=Z,Yt[Nt*4+2]=lt,Yt[Nt*4+3]=Pt,Ae.set(st),Dt[Nt*3]=Ae.r,Dt[Nt*3+1]=Ae.g,Dt[Nt*3+2]=Ae.b,Ft[Nt*2+1]=0,Qt[Nt]=Rt},Qt=new Float32Array(et),ne=L=>{for(let k=0;k<et;k++){if(Yt[k*4]<=0){Ft[k*2+1]=0;continue}let z=(Yt[k*4]-=L)/Yt[k*4+1],tt=Math.exp(-L*Yt[k*4+3]);qt[k*3+1]-=Yt[k*4+2]*L;for(let C=0;C<3;C++)qt[k*3+C]*=tt,dt[k*3+C]+=qt[k*3+C]*L;Ft[k*2]+=Qt[k]*L*(Yt[k*4+2]>3?0:.2),Ft[k*2+1]=Math.max(0,Math.min(1,z*2))*(Yt[k*4+2]>3?.95:.5)}mt.attributes.position.needsUpdate=mt.attributes.aA.needsUpdate=mt.attributes.aC.needsUpdate=!0},Ut=56,ue=new Qo;ue.setAttribute("position",new Wt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),ue.setIndex([0,1,2,0,2,3]);let Ot=new Float32Array(Ut*4),R=new Float32Array(Ut*4),b=new Float32Array(Ut*4);for(let[L,k]of[["aP",Ot],["aK",R],["aC",b]])ue.setAttribute(L,new yi(k,4));ue.instanceCount=0;let H=new xe(ue,new pn({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:Ce,vertexShader:"attribute vec4 aP,aK,aC;varying vec2 u;varying vec4 k,c;void main(){u=position.xy;k=aK;c=aC;vec4 p=viewMatrix*vec4(aP.xyz,1.);p.xy+=position.xy*aP.w;gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec2 u;varying vec4 k,c;void main(){float r=length(u),w=k.y,aa=fwidth(r)*1.2;float ring=smoothstep(1.,1.-aa,r)*smoothstep(1.-w-aa,1.-w,r);float an=atan(u.x,u.y)/6.28318;an=an<0.?an+1.:an;float on=k.x>=1.?1.:step(an,k.x);float dash=k.z>0.?smoothstep(.35,.5,abs(fract(an*k.z)-.5)*2.):1.;float a=ring*(on+(1.-on)*.22)*dash;vec3 q=mix(vec3(.05,.12,.14),c.rgb,on);float dot=smoothstep(.34,.34-aa*2.,r)*k.w;float edge=smoothstep(1.+aa,1.,r)*smoothstep(1.-w-aa*4.,1.-w-aa*2.,r)*(1.-ring)*.5;a=max(a,dot);gl_FragColor=vec4(mix(q,vec3(0.,.05,.07),edge),max(a,edge)*c.a);
#include <colorspace_fragment>
}`}));H.frustumCulled=!1,H.renderOrder=9,n.add(H);let J=0,nt=(L,k,z,tt=1,C={})=>{if(J>=Ut)return;let q=J++;Ot[q*4]=L[0],Ot[q*4+1]=L[1],Ot[q*4+2]=L[2],Ot[q*4+3]=k,R[q*4]=C.fill??1,R[q*4+1]=C.w??.16,R[q*4+2]=C.dash??0,R[q*4+3]=C.dot??0,Ae.set(z),b[q*4]=Ae.r,b[q*4+1]=Ae.g,b[q*4+2]=Ae.b,b[q*4+3]=tt},$=()=>{ue.instanceCount=J;for(let L of["aP","aK","aC"])ue.attributes[L].needsUpdate=!0;J=0},wt={},ht=(L,k=h.base)=>{let z=wt[L]=new xe(i[L],k);return z.visible=!1,z.castShadow=z.receiveShadow=!0,z.frustumCulled=!1,n.add(z),z};for(let L=0;L<12;L++)L!==6&&ht("d"+L);for(let L of["bird","wingL","wingR","hawk","hwingL","hwingR","ledge","fly","lantern","pad","camp"])ht(L);let _t=new pa(o,h.base);n.add(_t.mesh),j("#f2b632");let fe={},ot={},at={},Bt=(L,k)=>{for(let z of["sc","top","hor","hs","hg"])(at[z]||(at[z]=Qe("#fff"))).lerp(Ae.set(L[z]),k);for(let z of["si","hi","fog","mist","sea","star"])at[z]=le(at[z]??0,L[z]||0,k);(at.d||(at.d=ds(0,1,0))).lerp(Hn.fromArray(L.d).normalize(),k).normalize(),Ce.uSun.value.copy(at.d),Ce.uSc.value.copy(at.sc).multiplyScalar(se(at.si/4.5,.15,1.2)),Ce.uTop.value.copy(at.top),Ce.uHor.value.copy(at.hor),Ce.uFog.value=at.fog,Ce.uMist.value=at.mist,Ce.uStar.value=at.star,a.color.copy(at.sc),a.intensity=at.si,c.color.copy(at.hs),c.groundColor.copy(at.hg),c.intensity=at.hi,f.uniforms.uA.value=at.sea};return{scene:n,G:i,M:h,U:Ce,sun:a,hemi:c,lamp:l,cloud:p,inst:E,P:wt,me:_t,pts:ee,setRope:ge,ropeCol:j,RN:Y,puff:ln,stepDust:ne,mark:nt,marksDone:$,drawOn:O,moveHold:X,orient:x,env:m,sky:(L,k=1)=>Bt(dy[L],k),dust:P,wallG:y,stage(L){let k=L.d.place;for(let C in d)d[C].visible=!1;let z=m(k);z.visible=!0,Ce.uIn.value=k==="gym"?1:0,Ce.uFar.value=k==="big"||k==="ice"?1:0,u.visible=k!=="gym";let tt=L.d.g??bh[k].g;(k==="big"||k==="ice")&&(z.position.y=tt),Ce.uMy.value=tt-5,p.visible=k==="big"||k==="ice",p.position.y=L.d.sea??-24,Ce.uWet.value=L.d.wet?1:0,T(L),A(L)},follow(L,k,z){a.target.position.set(L,k,z),a.position.copy(Ce.uSun.value).multiplyScalar(26).add(a.target.position)},tick(L,k){Ce.uT.value+=L,Ce.uPx.value=k,ne(L)}}}var xy={jug:[.062,.046],edge:[.036,.022],slope:[.058,.03],pocket:[.02,0],crack:[0,0],chip:[.026,.012],ice:[.05,.03],thin:[.045,.02],top:[.07,.05]},id=[{place:"gym",h:4.6,w:2.7,gym:1,prof:[[0,0],[4.6,-.2]],line:[[0,0],[2.4,-.3],[4.6,.1]],mix:{jug:1},row:.27,chip:.5,rope:"top",vol:[[1.5,2.4,.5,.6,.22]]},{place:"gym",h:6.2,w:2.7,gym:1,prof:[[0,0],[1.4,0],[4.6,.95],[6.2,1]],line:[[0,-.4],[2.2,.2],[4.4,.6],[6.2,0]],mix:{jug:.6,edge:.4},row:.27,chip:.6,rope:"top",vol:[[-1.4,2.6,.55,.5,.25]]},{place:"gym",h:7.6,w:2.9,gym:1,prof:[[0,0],[1.6,.1],[3.8,1.5],[4.6,1.72],[7.6,1.6]],line:[[0,.5],[2.6,-.3],[4.6,0],[7.6,.3]],mix:{jug:.6,edge:.3,slope:.1},row:.28,chip:.6,gap:[[4.75,.98]],bolts:4,vol:[[1.6,5.4,.55,.6,.28]]},{place:"river",h:9.2,w:1.95,prof:[[0,0],[4,-.35],[6.5,-.4],[9.2,-.75]],line:[[0,0],[3,-.7],[6,.6],[9.2,0]],mix:{jug:.45,edge:.45,pocket:.1},row:.28,chip:.7,bolts:4,nest:5.6,ledges:[[6.6,-.5,1.4,.3]]},{place:"river",h:11,w:1.85,prof:[[0,0],[5,-.1],[11,-.6]],line:[[0,-.5],[3,.1],[7.6,-.2],[11,.3]],mix:{edge:.6,jug:.3,pocket:.1},row:.28,chip:.8,bolts:5,cracks:[[2.7,7.9,.15,-.15]]},{place:"river",h:12.4,w:1.95,prof:[[0,0],[2.5,.5],[5.2,.45],[7.4,-.1],[9.2,.32],[12.4,-.6]],line:[[0,.3],[4,-.5],[8,.5],[12.4,0]],mix:{slope:.6,edge:.25,jug:.15},row:.27,chip:.7,bolts:5,slab:.4,amp:.45},{place:"big",h:14.4,w:1.85,prof:[[0,0],[7,-.2],[14.4,-.3]],line:[[0,0],[4,.7],[8,-.6],[11,.4],[14.4,0]],mix:{edge:.5,jug:.28,pocket:.22},row:.28,chip:.7,bolts:6,wind:1,ledges:[[7.6,-1.3,.3,.32]]},{place:"big",h:15.2,w:1.9,prof:[[0,0],[5.4,.15],[6.6,1.35],[7.4,1.6],[15.2,1.2]],line:[[0,.2],[3,-.5],[6.5,.2],[10,.6],[15.2,0]],mix:{jug:.42,edge:.42,slope:.16},row:.28,chip:.7,bolts:7,gap:[[7.5,.99],[11.6,.98]],cracks:[[2,4.6,-.5,-.1]]},{place:"big",h:17.2,w:1.85,prof:[[0,0],[8,.1],[17.2,.1]],line:[[0,-.3],[4,.6],[8.4,-.2],[12,-.7],[17.2,.2]],mix:{edge:.4,jug:.32,slope:.14,pocket:.14},row:.28,chip:.75,bolts:7,wet:.3,tent:8.6,ledges:[[8.3,-1.4,.7,.36]],cracks:[[10.4,13.6,-.5,-.6]]},{place:"ice",h:15.2,w:1.8,ice:1,prof:[[0,0],[6,-.3],[9,.1],[15.2,-.5]],line:[[0,0],[5,.6],[10,-.5],[15.2,0]],mix:{ice:1},row:.24,chip:.4,bolts:6},{place:"ice",h:17.2,w:1.8,ice:1,prof:[[0,0],[5,.2],[8,.7],[17.2,.2]],line:[[0,.4],[5,-.5],[10,.6],[17.2,0]],mix:{ice:.6,thin:.4},row:.24,chip:.4,bolts:7,snow:1,ledges:[[10.4,-2.2,-1.65,.42]],gap:[[8.8,.95]]},{place:"ice",h:20.4,w:1.85,ice:1,prof:[[0,0],[7,.1],[11,.55],[14,.3],[20.4,-.7]],line:[[0,0],[5,.6],[10,-.6],[15,.4],[20.4,0]],mix:{ice:.7,thin:.3},row:.25,chip:.4,bolts:8,wind:1,snow:.6,ledges:[[10.4,-.6,1.3,.3]],gap:[[13.2,.95]]}],Fe=id.length,wh=[1,1,1,1,1,1,1,1,1,1,1,1],sd=[17,26,29,37,42,53,60,58,72,60,53,62],cr=(s,t)=>{if(t<=s[0][0])return s[0][1];for(let e=1;e<s.length;e++)if(t<s[e][0]){let n=(t-s[e-1][0])/(s[e][0]-s[e-1][0]);return le(s[e-1][1],s[e][1],n*n*(3-2*n))}return s[s.length-1][1]};function rd(s,t=wh[s]){let e={...id[s],seed:s*13+3},n=new la(e),i=Yi(t*7919+s*131),r=[],o=[0,0,1],a=Object.entries(e.mix),c=(y,v,M,T={})=>{v=se(v,-e.w+.35,e.w-.35),n.normal(v,M,o,.1);let[E,w]=xy[y],I=n.z(v,M),F=1/Math.hypot(1,o[1]/o[2]),x={id:r.length,k:y,b:[v,M,I],n:[o[0],o[1],o[2]],p:[v+o[0]*E,M+o[1]*E+w*F,I+o[2]*E-w*F*o[1]/o[2]],roll:(i()-.5)*(y==="chip"?1.2:.5),s:.9+i()*.22,v:i(),...T};return r.push(x),x},l=(y,v,M)=>r.every(T=>Math.hypot(T.b[0]-y,(T.b[1]-v)*1.15)>M),h=y=>{for(let v of e.cracks||[]){let M=n.crackX(v,y);if(M!=null)return M}return null},u=cr(e.line,0),f=[c(e.ice?"ice":"jug",u-.21,1.56,{v:.1}),c(e.ice?"ice":"jug",u+.21,1.6,{v:.6}),c(e.ice?"ice":"chip",u-.17,.3),c(e.ice?"ice":"chip",u+.18,.34)],p=1,g=e.h,_=y=>(e.gap||[]).some(([v,M])=>y>v&&y<v+M);c(e.ice?"ice":"chip",u-.3,.72),c(e.ice?"ice":"chip",u+.26,.82),c(e.ice?"ice":"jug",u-.1,1.16);for(let y=1.86;y<g-.3;y+=e.row*(.9+i()*.2)){if(p=-p,_(y))continue;let v=cr(e.line,y),M=h(y),T=i(),E=a[0][0];for(let[F,x]of a){if(T<x){E=F;break}T-=x}if(M!=null){if(c("crack",M,y),i()<.55){let F=M+p*(.34+i()*.2);l(F,y,.17)&&c(i()<.3?"edge":"chip",F,y)}continue}let w=v+p*(.17+i()*.19),I={};if(e.wet&&y>2.4&&i()<e.wet&&(I.wet=1),l(w,y,.16)&&c(E,w,y+(i()-.5)*.08,I),i()<.34){let F=v-p*(.5+i()*.42),x=a[i()*a.length|0][0];l(F,y,.24)&&c(x,F,y+.04)}if(i()<e.chip){let F=v+(i()-.5)*1.15,x=y+e.row*.5;l(F,x,.18)&&c(e.ice?"ice":"chip",F,x)}}for(let[y,v]of e.gap||[]){let M=cr(e.line,y),T=cr(e.line,y+v);c(e.ice?"ice":"jug",M-.16,y-.06,{gap:1}),c(e.ice?"ice":"jug",M+.2,y-.1,{gap:1}),c(e.ice?"ice":"chip",M-.24,y-.72),c(e.ice?"ice":"chip",M+.26,y-.66),c(e.ice?"ice":"jug",T,y+v,{gap:2,s:1.25}),c(e.ice?"ice":"chip",M-.25,y+v*.42),c(e.ice?"ice":"chip",M+.22,y+v*.55)}let d=cr(e.line,g);c("top",d,g-.06,{roll:0,s:1});let m=[];if(e.bolts)for(let y=0;y<e.bolts;y++){let v=le(2.1,g-1.1,y/(e.bolts-1));for(let[E,w]of e.gap||[])Math.abs(v-(E-.05))<.75&&(v=E-.12);let M=y%2?1:-1,T=cr(e.line,v)+M*.5;for(let E=0;E<14&&!l(T,v,.2);E++)T+=M*.045;n.normal(T,v,o,.1),m.push({id:y,b:[T,v,n.z(T,v)],n:[...o],p:[T+o[0]*.03,v-.27,n.z(T,v-.27)+.05]})}return{k:s,d:e,w:n,H:r,S:f,B:m,top:r[r.length-1],h:e.h}}var ma=s=>{let t=new Pn;s.S.forEach((n,i)=>t.on[i]=n);let e=(s.S[0].p[0]+s.S[1].p[0])/2;return t.C=[e,1.3,.35+s.S[0].b[2]],t.H=[e,.82,.3+s.S[0].b[2]],t.settle(s.w,20)};function ga(s,t,e){let n=zr[e.k];if(!(t<2?n.hand:n.foot))return!1;let i=0;for(let r=0;r<4;r++)r!==t&&s[r]===e&&i++;return i===0||i===1&&!!n.two}var Ah=[[-1.36,1.84],[1.3,4.67],[-1.33,3.73],null,[-1.37,6.48],[1.36,9.42],[1.37,5.52],[1.35,8.85],[1.33,8.58],[1.36,8.13],[-1.36,10.42],[-1.34,7.36]],od=[.9,5.6],_a=[[],[],[],[[2,43],[3,42],[4,45],[5,42],[6,43]],[[2,53],[3,52],[4,53],[5,53],[6,53]],[[2,60],[3,62],[4,62],[5,60],[6,62]],[[2,71],[3,71],[4,69],[5,73],[6,71]],[[2,67],[3,66],[4,69],[5,69],[6,66]],[[2,90],[3,88],[4,87],[5,88],[6,87]],[[2,73],[3,73],[4,74],[5,74],[6,74]],[[2,66],[3,69],[4,67],[5,66],[6,67]],[[2,85],[3,85],[4,87],[5,84],[6,84]]];var Be={shoes:["#ece6d6","#f2b632","#36a596","#ff5a36"],chalk:["#2f8f83","#e8a33c","#d9506a","#27405c"],tape:["#d8b08c","#f1ede2","#f2b632","#2b3338"],rope:["#f2b632","#ff7a3c","#3fb6d8","#8fd14a"],harness:["#20262b","#7a4a2c","#1f6f66","#d9452e"],jacket:["#e8503a","#2f7fa8","#e9b13a","#f0eee6"],axe:["#e8503a","#f2b632","#36a596","#f4f0e4"]},yy=["#3a4a5e","#4a4038","#2d4a48","#b5452f"],vy=["#f3efe4","#f2b632","#2f8f83","#ff5a36"],Hr=[120,280,560],ad=s=>({top:Be.jacket[s.jacket],pants:yy[s.jacket],helmet:vy[s.jacket],harness:Be.harness[s.harness],bag:Be.chalk[s.chalk],rope:Be.rope[s.rope],shoe:Be.shoes[s.shoes],tape:Be.tape[s.tape],axe:Be.axe[s.axe]}),cd=(s,t,e)=>Math.round((e?100+s*35:40+s*12)+t*(e?40:10)),Eh=60,My=[0,6,12,20,28,35],Vr=s=>My.reduce((t,e,n)=>s>=e?n:t,0),xa=(s=new Date)=>s.getFullYear()*1e4+(s.getMonth()+1)*100+s.getDate(),Th=(s=xa())=>{let t=s;for(let a=0;a<4;a++)t=Math.imul(t^t>>>13,1540483477)>>>0;let e=[];for(let a=0;a<Fe;a++)_a[a]?.length&&e.push(a);let n=e[t%e.length],[i,r]=_a[n][(t>>>6)%_a[n].length],o=n>8?null:[null,"wet","wind"][(t>>>11)%3];return{k:n,seed:i,par:r,mod:o}},ld=(s,t)=>s==="daily"?Th(t):{k:s,seed:wh[s],par:sd[s],mod:null};var ya=(s,t)=>Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),xn=new Pn,hd=[0,0,0,0],by=.36,va=class{constructor(t,{seed:e,gear:n={},save:i=null,mod:r=null}={}){if(this.k=t,this.g={shoes:0,chalk:0,tape:0,rope:0,harness:0,jacket:0,axe:0,...n},this.L=rd(t,e),this.w=this.L.w,this.d=this.L.d,this.mod=r,this.b=ma(this.L),this.sta=[1,1],this.chalk=[1,1],this.t=0,this.moves=0,this.falls=0,this.mode="climb",this.mt=0,this.ev=[],this.drag=null,this.go=null,this.lean=[0,0],this.leanTo=null,this.load=[.1,.1,.4,.4],this.trem=[0,0],this.top=this.d.rope==="top",this.clip=this.top?-1:0,this.clips=this.L.B.map((o,a)=>a===0&&!this.top),this.dex=!1,this.slept=!this.d.tent,this.wet=!!this.d.wet||r==="wet",this.haz={on:this.d.wind||r==="wind"?"wind":this.d.snow?"snow":null,t:9,st:0,dir:1,f:0},this.r=Yi(t*31+5),this.hz2=this.d.wind&&this.d.snow,this.shake=0,this.thin=new Map,this.opt=null,this.high=0,this.ice=!!this.d.ice,this.item=Ah[t]?this.mkItem(Ah[t]):null,this.nest=this.d.nest?this.mkItem(od):null,r==="wet")for(let o of this.L.H)!o.gap&&o.v<.35&&o.b[1]>2&&(o.wet=1);this.ck=this.snap(),i&&this.load0(i)}mkItem([t,e]){let n=this.w.normal(t,e,[0,0,1],.12),i=this.w.z(t,e);return{b:[t,e,i],n,p:[t+n[0]*.08,e+n[1]*.08,i+n[2]*.08]}}say(t,e={}){this.ev.push({e:t,...e})}snap(){let t=this.b;return{on:t.on.map(e=>e?e.k?e.id:[...e.p]:null),C:[...t.C],H:[...t.H],c:this.clip}}pose(t,e=new Pn){return e.on=t.on.map(n=>n==null?null:typeof n=="number"?this.L.H[n]:{p:[...n]}),e.C=[...t.C],e.H=[...t.H],e.E=e.on.map((n,i)=>n?[...n.p]:e.joint(i,[0,0,0])),e.settle(this.w,10)}toSave(){return{k:this.k,ck:this.ck,t:Math.round(this.t),m:this.moves,f:this.falls,cl:this.clips.map(Number),dex:this.dex?1:0,sl:this.slept?1:0}}load0(t){this.ck=t.ck,this.clip=t.ck.c,this.t=t.t,this.moves=t.m,this.falls=t.f,this.clips=this.clips.map((e,n)=>!!t.cl[n]),this.dex=!!t.dex,this.slept=!!t.sl,this.slept&&this.d.tent&&(this.wet=!1),this.b=this.pose(this.ck)}handQ(t,e){if(!e)return .01;let n=zr[e.k]?.hand||.3;return e.k==="slope"?n*=.42+.58*this.chalk[t]:e.k!=="jug"&&!this.ice&&e.k!=="top"&&(n*=.82+.18*this.chalk[t]),e.wet&&this.wet&&(n*=.6),e.broke&&(n*=.8),n}footQ(t){return Math.min(1,(t.k?zr[t.k].foot*(t.wet&&this.wet?.7:1):Vf(this.w,t.p[0],t.p[1],this.g.shoes))*(1+this.g.shoes*.05))}nearNest(t){return this.nest&&Math.hypot(t.b[0]-this.nest.b[0],t.b[1]-this.nest.b[1])<.36}can(t,e){let n=this.b,i=n.on,r=i[t];i[t]=null;let o=(h,u=null)=>(i[t]=r,{c:h,cut:u,h:e});if(!ga(i,t,e)||Math.abs(e.p[1]-n.C[1])>1.5||Math.abs(e.p[0]-n.C[0])>1.35)return o(-1);let a=n.can(this.w,t,e.p,xn);if(a<Ki)return o(0);if(a>1||t>1)return o(-1);let c=i[2],l=i[3];if(c||l){let h=c&&l?ya(c.p,e.p)>ya(l.p,e.p)?[[2],[3],[2,3]]:[[3],[2],[2,3]]:c?[[2]]:[[3]];for(let u of h){for(let p of u)i[p]=null;let f=n.can(this.w,t,e.p,xn);if(i[2]=c,i[3]=l,a=Math.min(a,f),f<Ki)return o(1,u)}}return o(a<by&&e.p[1]>n.C[1]+.35&&(c||l)?2:-1)}reach(t){let e=new Map;for(let n of this.L.H){if(Math.abs(n.p[1]-this.b.C[1])>1.6||n===this.b.on[t])continue;let i=this.can(t,n);i.c>=0&&e.set(n.id,i)}return e}touchable(t){for(let e of t[0]<this.b.C[0]?[0,1]:[1,0]){if(!this.b.on[1-e]||this.sta[e]<.02)continue;let n=this.b.on[e];this.b.on[e]=null;let i=this.b.can(this.w,e,t,xn);if(this.b.on[e]=n,i<Ki*2.2)return e}return-1}nextBolt(){for(let t of this.L.B)if(!this.clips[t.id]&&t.p[1]>(this.clip>=0?this.L.B[this.clip].p[1]:0))return t;return null}scan(){let t={bolt:null,item:null};if(this.mode!=="climb"||this.drag||this.go)return t;let e=this.nextBolt();if(e&&Math.abs(e.p[1]-this.b.C[1])<1.2){let i=this.touchable(e.p);i>=0&&(t.bolt={b:e,i})}let n=this.item;if(n&&!this.dex&&this.k!==3&&Math.abs(n.p[1]-this.b.C[1])<1.2){let i=this.touchable(n.p);i>=0&&(t.item={i})}return t}free(t){return this.mode==="climb"&&!this.go&&(t>1?this.b.on[0]||this.b.on[1]:!!this.b.on[1-t]&&(this.b.on[t]||this.sta[t]>.12))}grab(t){if(this.drag||!this.free(t))return!1;let e=this.b.on[t];this.opt=this.reach(t),this.b.on[t]=null;let n=this.b.E[t];return this.drag={i:t,from:e,pt:[n[0],n[1],n[2]+.05],aim:null,ch:0,t:0},this.lean[0]*=.4,this.lean[1]=0,this.say("lift",{i:t}),!0}move(t,e,n=null){let i=this.drag;if(!i)return;i.aim=n&&this.opt.has(n.id)?n:null;let r=i.aim?i.aim.p:[t,e,this.w.z(t,e)+(i.i<2?.09:.06)];i.to=r}release(){let t=this.drag;if(!t)return null;let{i:e,aim:n,from:i}=t;this.drag=null;let r=n&&this.opt.get(n.id);if(r){if(this.nearNest(n))return this.say("scold"),this.back(e,i),"nest";if(r.c===2)return t.ch>.45&&Math.max(...this.sta)>.15?(this.dyno(e,n,t.ch),"dyno"):(this.say("weak",{i:e}),this.sta[1-e]=Math.max(.03,this.sta[1-e]-.04),this.back(e,i),"weak");if(r.cut)for(let o of r.cut)this.b.on[o]=null,this.say("cut",{i:o});return this.reachFor(e,n),"ok"}if(e>1&&t.to&&!n){let o=[t.to[0],t.to[1],this.w.z(t.to[0],t.to[1])+.015];if(Math.abs(o[0])<this.d.w&&o[1]>.12&&this.b.can(this.w,e,o,xn)<Ki*1.5)return this.go={i:e,kind:"smear",p:o,h:{p:o},t:0},"smear"}return this.back(e,i),"back"}cancel(){let t=this.drag;t&&(this.drag=null,this.back(t.i,t.from))}back(t,e){e&&(this.go={i:t,kind:"back",p:e.p,h:e,t:0})}reachFor(t,e){this.go={i:t,kind:"hold",p:e.p,h:e,t:0}}best(t){let e=-1,n=1e9,i=null;for(let r=0;r<4;r++){if(!this.free(r)||t===this.b.on[r])continue;let o=this.can(r,t);if(o.c<0||o.c===2)continue;let a=this.b.E[r],c=t.p[1]-this.b.C[1],l=o.c*1.2+Math.abs(t.p[0]-this.b.joint(r)[0])+(r<2?(c<-.15?2.5:0)+(t.p[1]<a[1]?1:0):(t.p[1]>this.b.H[1]-.3?.6:0)+(t.p[1]<a[1]?.6:0))+(this.b.on[r]?0:-1.2)-(a[1]<this.b.E[r^1][1]?.35:0);l<n&&(n=l,e=r,i=o)}return e<0?null:{i:e,q:i}}tap(t){let e=this.best(t);return!e||!this.grab(e.i)?-1:(this.move(t.p[0],t.p[1],t),this.release(),e.i)}errand(t,e,n){if(this.mode!=="climb"||this.go||this.drag||!this.b.on[1-e])return!1;let i=this.b.on[e];return this.b.on[e]=null,this.go={i:e,kind:t,p:n,h:i,t:0,w:0},this.say("lift",{i:e}),!0}doClip(){let t=this.scan();return!!t.bolt&&this.errand("clip",t.bolt.i,t.bolt.b.p)&&(this.go.b=t.bolt.b,!0)}doItem(){let t=this.scan();return!!t.item&&this.errand("item",t.item.i,this.item.p)}doChalk(){let t=this.chalk[0]<=this.chalk[1]?0:1,e=this.b.on[1-t]?t:1-t;return this.ice||Math.min(...this.chalk)>.93?!1:this.errand("chalk",e,null)}dyno(t,e,n){let i=this.b,r=1-t;xn.copy(i),xn.on=[null,null,null,null],xn.on[t]=e,xn.E[t]=[...e.p],xn.C=[e.p[0]-Cn[t]*.1,e.p[1]-.52,i.C[2]],xn.H=[e.p[0]-Cn[t]*.08,e.p[1]-1.02,i.H[2]],xn.settle(this.w,6);let o=i.on[r];this.dy={i:t,h:e,C0:[...i.C],H0:[...i.H],C1:[...xn.C],H1:[...xn.H],keep:o,let:!1},this.mode="dyn",this.mt=0,this.say("dyno",{i:t}),this.sta[t]=Math.max(.2,this.sta[t]-.05)}stick(t,e,n="stick"){let i=this.b,r=Math.hypot(...i.vE[t]);i.on[t]=e,(e.k||t>1)&&this.moves++,t<2&&!this.ice&&(this.chalk[t]=Math.max(0,this.chalk[t]-(e.wet&&this.wet?.3:.075)*(1-this.g.chalk*.2))),e.k==="thin"&&!e.broke&&this.thin.set(e.id,0),this.say(n,{i:t,k:e.k||"smear",p:e.p,v:r,h:e}),i.vC[1]-=t<2?.25:0,i.vH[1]-=t<2?.32:.12,this.high=Math.max(this.high,e.p[1])}slip(t,e){let n=this.b;!n.on[t]&&this.drag?.i!==t||(this.drag?.i===t&&(this.drag=null),n.on[t]=null,this.say("slip",{i:t,why:e,p:n.E[t]}),t<2&&!n.on[1-t]&&this.fall())}fall(){if(this.mode==="fall"||this.mode==="hang")return;let t=this.b;t.on=[null,null,null,null],this.drag=this.go=null,this.falls++,this.mode="fall",this.mt=0;let e=[0,0,1];this.w.normal(t.C[0],t.C[1],e),t.vC[2]+=1.1,t.vH[2]+=.8;let n=this.anchor();this.rope={p:n,l:Math.max(.7,Math.hypot(t.H[0]-n[0],t.H[1]+.12-n[1],t.H[2]-n[2])+(this.top?.25:.45-this.g.rope*.1))},this.say("fall")}anchor(){if(this.top){let t=this.L.top;return[t.b[0],t.b[1]+.3,t.b[2]+.12]}return this.L.B[Math.max(0,this.clip)].p}resume(){if(this.mode!=="hang")return!1;this.mode="reset",this.mt=0;let t=this.b;this.rs={C:[...t.C],H:[...t.H],E:t.E.map(e=>[...e]),to:this.pose(this.ck)},this.sta=[Math.max(this.sta[0],.85),Math.max(this.sta[1],.85)],this.chalk=[Math.max(this.chalk[0],.6),Math.max(this.chalk[1],.6)];for(let e of this.L.H)e.k==="thin"&&this.thin.delete(e.id);return this.say("resume"),!0}update(t){let e=this.b,n=this.w;this.mt+=t,(this.mode==="climb"||this.mode==="dyn")&&(this.t+=t),this.shake=Math.max(0,this.shake-t);let i=this.o||(this.o={});if(i.drag=null,i.pt=null,i.rope=null,i.fall=!1,i.fly=!1,i.limp=!1,i.wind=0,i.sway=0,i.lean=this.lean,i.k=62,this.mode==="reset"){let l=Math.min(1,this.mt/.95),h=l*l*(3-2*l),u=this.rs,f=u.to;for(let p=0;p<3;p++){e.C[p]=le(u.C[p],f.C[p],h),e.H[p]=le(u.H[p],f.H[p],h);for(let g=0;g<4;g++)e.E[g][p]=le(u.E[g][p],f.E[g][p],Math.min(1,h*1.05))}if(e.C[2]+=Math.sin(l*3.14)*.25,e.H[2]+=Math.sin(l*3.14)*.3,e.vC.fill(0),e.vH.fill(0),e.axes(.2),l>=1){e.on=f.on.slice(),this.mode="climb";for(let p=0;p<4;p++)e.on[p]&&this.say("stick",{i:p,k:e.on[p].k||"smear",p:e.on[p].p,v:1,h:e.on[p],soft:1});this.haz.t=7,this.haz.st=0}return}if(this.mode==="fall"||this.mode==="hang"){i.fall=i.limp=!0,i.rope=this.rope;let l=e.vH[1];e.step(t,n,i),this.mode==="fall"&&!this.caught&&e.vH[1]-l>1&&(this.caught=!0,this.say("catch")),this.mode==="fall"&&this.mt>1.7&&(this.mode="hang",this.caught=!1);for(let h=0;h<2;h++)this.trem[h]=0;return}if(this.mode==="tent"){this.mt>9&&(this.mode="climb",this.slept=!0,this.wet=!1,this.sta=[1,1],this.chalk=[1,1],this.ck=this.snap(),this.say("morning"),this.say("save"));return}if(this.mode==="top"){let l=this.fin,h=se(this.mt/l.T,0,1);if(l.gym)e.step(t,n,i);else{let u=h*h*(3-2*h),f=Oe(0,.75,h),p=Oe(.3,1,h);for(let d=0;d<3;d++){let m=d===1?f:p;e.C[d]=le(l.C[d],l.C1[d],m),e.H[d]=le(l.H[d],l.H1[d],d===1?Oe(.08,.85,h):p)}for(let d=0;d<4;d++){let m=d<2?Oe(.45,1,h):d===2?Oe(.25,.7,h):Oe(.5,.95,h),y=d<2?l.hand(d,this.mt):l.foot(d,this.turn||0);for(let v=0;v<3;v++)e.E[d][v]=le(l.E[d][v],y[v],m)+(v===2?Math.sin(m*3.14)*.22:0);m>.02&&(e.on[d]=null)}let g=Oe(.75,1,h)*0+Oe(l.T+.3,l.T+1.6,this.mt),_=g*Math.PI*.92;e.A[0]=e.B[0]=Math.cos(_),e.A[2]=e.B[2]=Math.sin(_),e.A[1]=e.B[1]=0,e.vC.fill(0),e.vH.fill(0),this.stand=Oe(.6,.95,h),this.turn=g}!l.done&&this.mt>l.T+(l.gym?1.4:3.2)&&(l.done=!0,this.say("done"));return}let r=this.haz;if(r.on&&(r.t-=t,r.t<=0&&(r.st=(r.st+1)%3,r.st===1?(r.t=1.5,r.dir=this.r()<.5?-1:1,this.hz2&&this.b.C[1]>11&&(r.on=r.on==="wind"?"snow":"wind"),this.say("warn",{k:r.on})):r.st===2?(r.t=2.1,this.say("gust",{k:r.on})):(r.t=8+this.r()*5,this.say("calm"))),r.f+=((r.st===2?1:0)-r.f)*(1-Math.exp(-t*5)),i.wind=r.on==="wind"?r.dir*r.f:0,r.st===2&&this.drag&&r.f>.5&&(this.say("blown",{i:this.drag.i}),this.cancel())),this.mode==="dyn"){let l=this.dy,h=.17,u=.36;if(this.mt<h){i.sway=-.2,i.drag=l.i,i.pt=[le(e.E[l.i][0],l.h.p[0],.05),e.E[l.i][1],e.E[l.i][2]],i.k=160,e.step(t,n,i),this.mt+t>=h&&(l.C0=[...e.C],l.H0=[...e.H],e.on=[null,null,null,null],this.say("jump"));return}let f=Math.min(1,(this.mt-h)/u),p=1-(1-f)*(1-f);for(let g=0;g<3;g++){let _=g===2?Math.sin(f*3.14)*.14:0;e.vC[g]=se((le(l.C0[g],l.C1[g],p)+_-e.C[g])/t*.6,-7,7),e.vH[g]=se((le(l.H0[g],l.H1[g],Math.pow(p,1.25))+_*1.3-e.H[g])/t*.6,-7,7)}if(i.fly=!0,f>.25&&(i.drag=l.i,i.pt=l.h.p),e.step(t,n,i),f>=1&&(ya(e.E[l.i],l.h.p)<.12||this.mt>h+u+.25)){this.mode="climb",this.stick(l.i,l.h,"latch"),this.shake=.35,e.vH[1]-=1.6,e.vC[1]-=.9,e.vH[2]+=.7;let g=l.keep;g&&(e.on[1-l.i]=null,e.can(n,1-l.i,g.p,xn)<.12&&(this.go={i:1-l.i,kind:"back",p:g.p,h:g,t:0}))}return}let o=this.drag,a=this.go;if(o){o.t+=t;let l=e.joint(o.i),h=o.to||o.pt,u=1-Math.exp(-t*22);for(let p=0;p<3;p++)o.pt[p]+=(h[p]+(p===2&&o.aim?.05:0)-o.pt[p])*u;(o.aim&&this.opt.get(o.aim.id))?.c===2?(o.cp=(o.cp||0)+t,o.ch=.5-.5*Math.cos(o.cp*4.4),i.sway=-.2*o.ch):(o.cp=0,o.ch=0),i.drag=o.i,i.pt=o.pt,e.step(t,n,i)}else if(a){a.t+=t;let l=a.p;a.kind==="chalk"&&(l=[e.H[0]+Cn[a.i]*.1,e.H[1]+.16,e.H[2]+.24]),i.drag=a.i;let h=e.E[a.i];i.pt=l,i.k=78,e.step(t,n,i),(ya(h,l)<(a.kind==="chalk"?.12:.055)||a.t>.55)&&this.arrive(a,t)}else e.step(t,n,i);e.load(n,this.fq||(this.fq={foot:l=>this.footQ(l)}),hd,this.drag?.i??this.go?.i??null);let c=r.st===2?1+(1-this.g.jacket*.24)*r.f:1;for(let l=0;l<4;l++)this.load[l]+=(hd[l]-this.load[l])*(1-Math.exp(-t*7));for(let l=0;l<2;l++){let h=e.on[l],u=this.load[l];if(h){let f=this.handQ(l,h),p=u/f;if(p<.2?this.sta[l]=Math.min(1,this.sta[l]+(.075+this.g.harness*.02)*(1-p/.2)*t*(c>1.2?0:1)):this.sta[l]-=.125*Math.pow(p-.1,1.45)*(1-this.g.tape*.09)*c*t,this.sta[l]<=0&&h.k!=="top"&&(this.sta[l]=0,this.slip(l,"tired"),this.mode!=="climb"))return}else this.sta[l]=Math.min(1,this.sta[l]+.045*t);this.trem[l]+=(se((.42-this.sta[l])/.42,0,1)-this.trem[l])*(1-Math.exp(-t*6))}for(let[l,h]of this.thin){let u=this.L.H[l],f=e.on.indexOf(u);if(f<0){this.thin.set(l,Math.max(0,h-t*.4));continue}let p=h+t*(.3+this.load[f]*1),g=4.8+this.g.axe*.8;if(h<g*.55&&p>=g*.55&&this.say("creak",{h:u,i:f}),this.thin.set(l,p),p>g&&(this.thin.delete(l),u.broke=1,this.say("crack",{h:u,i:f}),this.shake=.3,this.slip(f,"ice"),this.mode!=="climb"))return}if(this.leanTo)for(let l=0;l<2;l++)this.lean[l]+=(this.leanTo[l]-this.lean[l])*(1-Math.exp(-t*9));else for(let l=0;l<2;l++)this.lean[l]*=Math.exp(-t*.35);if(!this.drag&&!this.go&&e.on[0]&&e.on[1]){if(e.on[0]===this.L.top&&e.on[1]===this.L.top)return this.finish();if(!this.slept&&e.C[1]>this.d.tent){this.mode="tent",this.mt=0,this.say("tent");return}this.top&&e.on[2]&&e.on[3]&&e.C[1]>this.ck.C[1]+.8&&(this.ck=this.snap(),this.say("save"))}this.nest&&!this.dex&&!this.mad&&e.C[1]>this.nest.b[1]+.25&&(this.dex=!0,this.say("dex",{k:this.k})),this.item&&!this.dex&&(this.k===6||this.k===10)&&Math.hypot(this.item.b[0]-e.C[0],this.item.b[1]-e.C[1])<1&&(this.dex=!0,this.say("dex",{k:this.k}))}arrive(t,e){let n=this.b,i=t.i;if(t.kind==="hold"||t.kind==="back"||t.kind==="smear"){this.go=null,n.on[i]=t.h,t.kind==="back"?this.say("stick",{i,k:t.h.k||"smear",p:t.h.p,v:.4,h:t.h,soft:1}):this.stick(i,t.h);return}if(!t.did)if(t.did=!0,t.kind==="clip"){this.clips[t.b.id]=!0,this.clip=t.b.id;let r=this.snap();r.on[i]=t.h?t.h.k?t.h.id:[...t.h.p]:null,this.ck=r,this.say("clip",{b:t.b}),this.say("save")}else t.kind==="item"?(this.dex=!0,this.say("dex",{k:this.k})):this.say("chalk",{i,p:n.E[i]});t.w+=e,t.w>(t.kind==="chalk"?.45:.16)&&(t.kind==="chalk"&&(this.chalk[i]=1,this.chalk[1-i]=Math.max(this.chalk[1-i],.7)),this.go=null,this.back(i,t.h))}finish(){let t=this.b,e=!!this.d.gym,n=this.L.top.b[0],i=this.d.h+.42,r=l=>this.w.z(l,i);this.mode="top",this.mt=0,this.drag=this.go=null;let o=r(n),a=[n,i+.86,o+.02],c=[n,i+1.36,o+.04];this.fin={gym:e,T:e?1.2:1.7,C:[...t.C],H:[...t.H],E:t.E.map(l=>[...l]),C1:c,H1:a,E1:[null,null,[n-.12,i,r(n-.12)+.02],[n+.12,i,r(n+.12)+.02]],foot:(l,h)=>{let u=this.fin.E1[l],f=h*Math.PI*.92,p=l===2?-.12:.12,g=h>0&&h<1?Math.max(0,Math.sin(h*Math.PI*2*1+(l===2?0:Math.PI)))*.07:0;return[n+p*Math.cos(f),u[1]+g,u[2]+p*Math.sin(f)]},hand:(l,h)=>{let u=Oe(2.9,3.7,h),f=Cn[l]*(this.turn>.5?-1:1);return[n+f*le(.26,.36,u),i+le(.72,1.86,u),o+le(.06,.1,u)]},done:!1},this.say("top")}},ud=(s,t)=>1+(s.falls===0?1:0)+(s.moves<=t?1:0);function Ma(s,{W:t=40,ban:e=null,max:n=400,from:i=null,deep:r=0}={}){let o=new Pn,a=f=>f.on.map(p=>p?p.id:"-").join(),c=[{b:i?new Pn().copy(i):ma(s),n:0,path:[],s:0}],l=new Set([a(c[0].b)]),h=0,u=0;for(let f=1;f<n&&c.length;f++){let p=[];for(let g of c)for(let _=0;_<4;_++)if(!(!g.b.on[0]&&!g.b.on[1]))for(let d of s.H){if(e?.has(d.id)||d===g.b.on[_]||!ga(g.b.on,_,d))continue;let m=g.b.E[_];if(d.p[1]-m[1]<-.12||Math.abs(d.p[0]-g.b.C[0])>.95||(_<2?d.p[1]>g.b.C[1]+1.2||d.p[1]<g.b.C[1]-.3:d.p[1]>g.b.H[1]+.15))continue;let v=g.b.on[_];g.b.on[_]=d;let M=a(g.b);if(g.b.on[_]=v,l.has(M))continue;u++;let T=g.b.can(s.w,_,d.p,o),E=T>=Ki&&_<2&&d.gap===2&&T<.3;if(T>=Ki&&!E)continue;l.add(M);let w=new Pn().copy(o);w.on[_]=d;for(let O=0;O<4;O++)O!==_&&(w.on[O]=g.b.on[O]);let I=!0;E&&(w.on[2]=w.on[3]=null,w.on[1-_]=g.b.on[1-_]),w.settle(s.w,5),E&&(w.can(s.w,_,d.p,o)>.1&&(w.on[1-_]=null),w.settle(s.w,8));let F=[0,1,2,3].map(O=>w.on[O]?w.on[O].p[1]:w.H[1]-.8),x=F[0]+F[1]+(F[2]+F[3])*.9-Math.abs(F[0]-F[1])*.3-Math.abs(F[2]-F[3])*.3,A=[...g.path,[_,d.id,E?1:0]];if(h=Math.max(h,d.p[1]),w.on[0]===s.top&&w.on[1]===s.top)return{ok:!0,n:f,path:A,tries:u};p.push({b:w,path:A,s:x})}if(p.sort((g,_)=>_.s-g.s),!p.length&&r)return{ok:!1,path:c[0].path};if(c=p.slice(0,t),r&&f>=r)return{ok:!1,path:c[0].path}}return{ok:!1,best:h,tries:u}}var lr=class{constructor(t,{pace:e=1.1,item:n=!0,clip:i=!0,skill:r=1}={}){this.c=t,this.pace=e,this.item=n,this.clip=i,this.skill=r,this.w=e,this.path=null,this.n=0,this.bad=0,this.plans=0}plan(){let t=this.c,e=new Set(this.ban);if(t.nest)for(let r of t.L.H)t.nearNest(r)&&e.add(r.id);let n=new Pn().copy(t.b);n.E=t.b.E.map(r=>[...r]);let i=Ma(t.L,{W:24,from:n,ban:e});if(this.plans++,this.path=i.ok?i.path:null,this.n=0,!i.ok){this.bad++;let r=Ma(t.L,{W:12,from:n,ban:e,deep:6});this.path=r.path?.length?r.path:null}return this.path}update(t){let e=this.c;if(e.mode==="hang"){e.mt>2.4&&e.resume(),this.path=null;return}if(e.mode!=="climb")return;if(e.drag){let h=e.drag;this.dyn&&h.ch>.6&&h.t>.5&&(e.release(),this.dyn=!1,this.w=this.pace*.6);return}if(e.go||(this.w-=t)>0)return;let n=e.haz,i=e.b.on.every(Boolean),r=Math.min(e.sta[0],e.sta[1]);if(!i&&this.full&&(this.path=null),this.full=i,n.on&&(n.st===2||i&&r>.35&&n.st===1&&n.t<.7))return;if(r<.3&&e.b.on[2]&&e.b.on[3]&&!this.rest&&(this.rest=1,this.rt=0),this.rest){if(this.rt+=t,this.rt<6&&r<.75&&e.load[0]<.18)return;this.rest=0}if(this.clip&&e.doClip()){this.w=this.pace;return}if(this.item&&e.doItem()){this.w=this.pace;return}if(!e.ice&&Math.min(...e.chalk)<.35&&e.b.on.every(Boolean)&&e.doChalk()){this.w=this.pace;return}if((!this.path||this.n>=this.path.length)&&!this.plan()){this.w=1;return}let[o,a]=this.path[this.n],c=e.L.H[a];if(e.b.on[o]===c){this.n++;return}if(!e.grab(o)){this.path=null,this.w=.4,this.stuck=(this.stuck||0)+1;return}let l=e.opt.get(a);if(!l){e.cancel(),this.path=null,this.w=.3,this.miss=(this.miss||0)+1;return}if(e.move(c.p[0],c.p[1],c),this.n++,l.c===2){this.dyn=!0,this.path=null;return}l.cut&&(this.path=null),e.release(),this.w=i&&r>.4?this.pace:this.pace*.35}};var ii=(s,t={})=>s.replace(/\{(\w+)\}/g,(e,n)=>t[n]),Gr=s=>ii(rt.won,{n:Math.round(s).toLocaleString("en-US")}),Tt=(s,t,e)=>{let n=document.createElement(s);return t&&(n.className=t),e!=null&&(n.textContent=e),n},Pe=(s,t,e,n)=>{let i=Tt("button",s);return i.append(Tt("span","",t)),i.dataset.id=e,i.type="button",i.onclick=n,i},Sy={star:"M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z",shoes:"M3 8c3 2 5 2 7 0l2 3c3 2 8 2 9 5 .3 2-1 3-3 3H5c-2 0-3-1-3-3zM3 15h18",chalk:"M6 9h12l1.5 9c0 2-3 3.500-7.500 3.500S4.500 20 4.500 18zM5 9c0-2 3-3 7-3s7 1 7 3M9 6V3M15 6V3",tape:"M12 3a9 9 0 1 0 .1 0M12 8a4 4 0 1 0 .1 0M20 16l2 5h-8",rope:"M8 3c-5 0-5 6 0 6h8c5 0 5 6 0 6H8c-5 0-5 6 0 6h10",harness:"M3 6h18M3 9h18M8 9c-4 3-4 10 0 11 3 1 4-4 4-7 0 3 1 8 4 7 4-1 4-8 0-11",jacket:"M8 3L3 7l1 6 3-1v9h10v-9l3 1 1-6-5-4-4 3zM12 6v15",axe:"M4 8c5-4 10-4 14-2l-4 3M13 7L8 21M18 6l3-1",d0:"M4 14c0-5 4-9 9-8s8 4 6 8-6 5-10 5-5-2-5-5zM9 12c2-2 6-2 8 0",d1:"M8 21c-3-4-4-7-4-9l2 1V5l2 5V3l2 7V3l2 7 2-5v8c0 4-1 6-3 8z",d2:"M12 3v2M6 17c2-2 1-5 2-8 1-2 2-3 4-3s3 1 4 3c1 3 0 6 2 8zM10 20h4",d3:"M3 12c0 6 4 8 9 8s9-2 9-8M3 12c4 2 14 2 18 0M9 12c0-4 3-4 3 0M13 12c0-4 3-4 3 0",d4:"M12 21v-9M12 12c-5-1-6-5-4-8 4 0 5 4 4 8zM12 12c5-1 6-5 4-8-4 0-5 4-4 8zM5 19c3-2 5-2 7 0M19 19c-3-2-5-2-7 0",d5:"M4 12h11l5-3v6l-5-3M7 12a3 3 0 1 0 .1 0",d6:"M2 9c4-2 7 0 10 4 3-4 6-6 10-4-4 1-6 4-8 7l-2 4-2-4C8 13 6 10 2 9z",d7:"M12 12m-3 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0M12 3l2 5h-4zM12 21l2-5h-4zM3 12l5-2v4zM21 12l-5-2v4zM6 6l4 2-2 2zM18 18l-4-2 2-2zM18 6l-4 2 2 2zM6 18l4-2-2-2z",d8:"M5 6h11v11c0 2-2 3-5.500 3S5 19 5 17zM16 9h3c2 0 2 6 0 6h-3",d9:"M12 21v-6M12 15l-6 2 1-4-4-2 4-1-1-4 4 2 2-5 2 5 4-2-1 4 4 1-4 2 1 4z",d10:"M7 3c-3 3-2 7 2 7M12 3c3 2 2 6-1 7M9 10l-3 5 3 3 2-1c4 0 8 0 10 4M11 10c4 1 8 2 10 6",d11:"M3 8h18v11H3zM3 12h18M10 12v3h4v-3M5 8l2-3h10l2 3",lock:"M6 11h12v9H6zM8 11V8c0-5 8-5 8 0v3",eye:"M2 12c5-8 15-8 20 0-5 8-15 8-20 0zM12 9a3 3 0 1 0 .1 0",clip:"M9 3c-4 0-5 4-3 8l3 7c2 4 8 4 8-1V8c0-3-3-5-8-5zM16 9l-5 7",back:"M15 4l-8 8 8 8",no:"M5 5l14 14M19 5L5 19"},Ti=(s,t="")=>{let e=Tt("span","ic "+t);return e.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${Sy[s]}"/></svg>`,e},fd=s=>{let t=Tt("span","stars");t.setAttribute("aria-label",s+" / 3");for(let e=0;e<3;e++)t.append(Ti("star",e<s?"on":""));return t},dd=s=>s.stars.reduce((t,e)=>t+e,0),ba=(s,t="h2")=>Tt(t,"tape",s),Sa=class{constructor(t){this.root=t;let e=(r,o=t,a="div")=>{let c=Tt(a,r);return o.append(c),c};this.whE=e("veil white"),this.bkE=e("veil black");let n=this.hudE=e("hud hide"),i=e("alt",n);this.nmE=e("nm",i,"span"),this.hE=e("h",i,"b"),this.rtE=e("route",n),this.rtI=e("me",this.rtE,"i"),this.paB=Pe("nut","","pause",()=>this.g.pause()),this.paB.setAttribute("aria-label",rt.pause),this.paB.firstChild.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.500 6v12M15.500 6v12"/></svg>',n.append(this.paB),this.sayE=e("say"),this.sayE.setAttribute("role","status"),this.sayT=e("",this.sayE,"span"),this.toE=e("toast"),this.gaE=e("gain"),this.keE=e("keys",n),this.keE.textContent=rt.keys,this.acE=e("acts",n),this.b={};for(let[r,o,a]of[["chalk","chalk",rt.chalk],["item","eye",rt.item],["clip","clip",rt.clip]]){let c=Pe("hold "+r,a,r,()=>this.g.act(r));c.prepend(Ti(o)),c.classList.add("off"),this.b[r]=c,this.acE.append(c)}this.agB=Pe("hold big again off",rt.again,"again",()=>this.g.act("again")),this.skB=Pe("hold sub again off",rt.skip,"skip",()=>this.g.act("skip")),n.append(this.agB,this.skB),this.layer=e("layer"),this.st={}}tog(t,e,n){this.st[t]!==n&&(this.st[t]=n,e.classList.toggle("off",!n),e.tagName==="BUTTON"&&(e.tabIndex=n?0:-1))}play(t){if(this.hudE.classList.toggle("hide",!t),this.hudE.classList.remove("gone"),this.say(""),!t)for(let e of[this.toE,this.gaE])e.classList.remove("on")}hud(t){this.hudE.classList.toggle("gone",!t),t||this.say("")}route(t){for(let e of[...this.rtE.querySelectorAll("u")])e.remove();this.rt=t.L.B.map(e=>{let n=Tt("u");return n.style.bottom=e.p[1]/t.L.h*100+"%",this.rtE.append(n),n}),this.nmE.textContent=rt.names[t.k],this.st={}}live(t,e,n){let i=Math.max(0,t.b.C[1]-1.25),r={big:120,ice:140}[t.d.place]||0,o=ii(rt.m,{n:(r+i).toFixed(1)});this.hs!==o&&(this.hs=o,this.hE.textContent=o);let a=Math.round(Math.min(1,t.b.C[1]/t.L.h)*200)/2;this.ry!==a&&(this.ry=a,this.rtI.style.bottom=a+"%");for(let l=0;l<this.rt.length;l++){let h=t.clips[l];this.st["r"+l]!==h&&(this.st["r"+l]=h,this.rt[l].classList.toggle("on",h))}let c=t.mode==="climb"&&!t.drag;this.tog("clip",this.b.clip,!!(c&&e.bolt)),this.tog("item",this.b.item,!!(c&&e.item)),this.tog("chalk",this.b.chalk,c&&!t.ice&&Math.min(t.chalk[0],t.chalk[1])<.62),this.tog("again",this.agB,t.mode==="hang"),this.tog("skip",this.skB,t.mode==="tent"&&t.mt>1.6&&t.mt<8),this.st.touch!==n&&(this.st.touch=n,this.root.classList.toggle("mouse",!n))}say(t,e=4){if(clearTimeout(this.sayI),!t){this.sayE.classList.remove("on");return}this.sayT.textContent=t,this.sayE.classList.remove("on"),this.sayE.offsetWidth,this.sayE.classList.add("on"),this.sayI=setTimeout(()=>this.sayE.classList.remove("on"),e*1e3)}pop(t,e){t.classList.remove("on"),t.offsetWidth,t.classList.add("on"),clearTimeout(t.i),t.i=setTimeout(()=>t.classList.remove("on"),e*1e3)}toast(t){this.toE.textContent=t,this.pop(this.toE,1.5)}gain(t,e){this.gaE.replaceChildren(Tt("small","",rt.toast.dex),Tt("b","",t)),e&&this.gaE.append(Tt("i","",e)),this.pop(this.gaE,2.8)}veil(t,e,n){let i=Math.round(Math.max(0,Math.min(1,n))*50);this[e]!==i&&(this[e]=i,t.style.opacity=i/50)}black(t){this.veil(this.bkE,"bv",t)}white(t){this.veil(this.whE,"wv",t)}clear(){document.getElementById("boot")?.remove(),this.layer.replaceChildren(),this.layer.className="layer"}show(t,...e){this.clear(),this.layer.classList.add("on");let n=Tt("section",t);return n.append(...e),this.layer.append(n),this.black(0),n}loading(t){let e=document.querySelector("#boot .note");e&&(e.textContent=t)}title(t){let e=t.part||t.day>0,n=Tt("div","tt");n.append(Tt("h1","",rt.title),Tt("p","",rt.sub));let i=Pe("hold big",e?rt.cont:rt.start,"start",()=>this.g.begin());if(i.dataset.poglCard="start",e){let c=t.part?t.part.k:t.day<Fe?t.day:"daily";i.append(Tt("small","",c==="daily"?rt.daily:ii(rt.wallNo,{n:c+1})+" "+rt.names[c])),!t.part&&t.day>=Fe&&(i.onclick=()=>this.g.begin("daily"))}let r=Tt("div","row");r.append(Pe("hold sub",rt.book,"book",()=>this.book("walls"))),t.day>=Fe&&r.append(Pe("hold alt2",rt.daily,"daily",()=>this.g.begin("daily")));let o=Tt("div","feet");o.append(i,r);let a=this.show("titlebox",n,o);if(t.day>0){let c=Tt("p","rk");c.append(Tt("b","",rt.ranks[Vr(dd(t))]),fd(3),Tt("span","",`${dd(t)} / ${Fe*3}`)),c.querySelector(".stars").replaceWith(Ti("star","on")),n.append(c)}return a}paused(){let t=Tt("div","ply small");t.append(ba(rt.paused),Pe("hold big",rt.resume,"resume",()=>this.g.unpause()),Pe("hold sub",rt.retry,"retry",()=>this.g.begin(this.g.id)),Pe("hold sub",rt.home,"home",()=>{this.g.audio.stop("song"),this.g.amb(null),this.g.title()})),this.show("mid",t)}book(t="walls",e="title"){let n=this.g.store.data,i=Tt("div","ply tall"),r=Tt("header"),o=Tt("nav"),a=Tt("div","body");this.tab=t;let c=h=>{this.g.audio.play("page",.4),this.book(h,e)};for(let h of["walls","gear","dex"]){let u=Pe("tab"+(h===t?" on":""),rt.tabs[h],"tab-"+h,()=>c(h));o.append(u)}let l=Pe("nut","","close",()=>{this.g.audio.play("tap",.4),e==="result"&&this.last?this.result(this.last,!0):this.title(n)});if(l.setAttribute("aria-label",rt.close),l.firstChild.replaceWith(Ti("no")),r.append(o,Tt("b","purse",Gr(n.money)),l),i.append(r,a),t==="walls")for(let h=0;h<Fe;h++){let u=h<=n.day,f=Pe("wall "+["gym","river","big","ice"][h/3|0]+(u?"":" shut"),"","wall-"+h,u?()=>this.g.begin(h):null);f.disabled=!u,f.firstChild.className="no",f.firstChild.textContent=h+1;let p=Tt("span","tx");p.append(Tt("b","",rt.names[h]),Tt("small","",n.stars[h]?rt.memo[h]:u?rt.places[["gym","river","big","ice"][h/3|0]]:rt.locked)),f.append(p,u?fd(n.stars[h]):Ti("lock")),a.append(f)}else if(t==="gear")for(let h in Be){let u=n.up[h],f=Tt("div","gear"),p=Tt("span","tx"),g=Ti(h);g.style.setProperty("--c",Be[h][u]),parseInt(Be[h][u].slice(1,3),16)*3+parseInt(Be[h][u].slice(3,5),16)*6+parseInt(Be[h][u].slice(5),16)<1150&&(g.style.color="#fbf6e9"),p.append(Tt("b","",rt.gear[h][0]),Tt("small","",rt.gear[h][1]));let _=Tt("span","dots");for(let d=0;d<4;d++){let m=Tt("i",d<=u?"on":"");m.style.setProperty("--c",Be[h][d]),_.append(m)}if(p.append(_),f.append(g,p),u<3){let d=Pe("hold buy",Gr(Hr[u]),"buy-"+h,()=>{if(n.money<Hr[u]){this.g.audio.play("no",.4),this.toast(rt.poor);return}n.money-=Hr[u],n.up[h]++,this.g.store.write(),this.g.audio.play("buy",.6),this.g.dress();let m=a.scrollTop;this.book("gear",e),this.layer.querySelector(".body").scrollTop=m});n.money<Hr[u]&&d.classList.add("poor"),f.append(d)}else f.append(Tt("em","",rt.max));a.append(f)}else a.classList.add("grid"),rt.dex.forEach(([h,u],f)=>{let p=Tt("div","card"+(n.dex[f]?" on":""));p.append(Ti("d"+f),Tt("b","",n.dex[f]?h:rt.unknown),Tt("small","",n.dex[f]?u:ii(rt.dexAt,{w:rt.names[f]}))),a.append(p)});if(t==="walls"&&n.day>0){let h=Pe("link",rt.reset,"reset",()=>{let u=Tt("div","ply small");u.append(ba(rt.reset),Tt("p","",rt.resetAsk),Pe("hold big",rt.no,"no",()=>this.book("walls",e)),Pe("hold sub",rt.yes,"yes",()=>{this.g.store.reset(),this.g.title()})),this.show("mid",u)});a.append(h)}if(this.show("mid",i),t==="walls"){let h=a.children[Math.min(n.day,Fe-1)];a.scrollTop=Math.max(0,h.offsetTop-a.clientHeight/2)}}result(t,e=!1){this.last=t;let n=this.g.store.data,i=Tt("div","ply res"),r=Tt("div","big3");for(let _=0;_<3;_++){let d=Ti("star",_<t.s?"on":"");d.style.setProperty("--i",_),r.append(d)}e&&r.classList.add("still");let o=Tt("ul"),a=(_,d,m)=>{let y=Tt("li",m?"ok":"");y.append(Ti("star",m?"on":""),Tt("span","",_),Tt("b","",d)),o.append(y)},c=Math.round(t.t);a(rt.res.s1,`${c/60|0}:${String(c%60).padStart(2,"0")}`,!0),a(rt.res.s2,t.falls?ii(rt.res.times,{n:t.falls}):"0",!t.falls),a(ii(rt.res.s3,{n:t.par}),ii(rt.res.times,{n:t.moves}),t.moves<=t.par);let l=Tt("div","half"),h=Tt("div","half");l.append(ba(t.k==="daily"?rt.daily:rt.names[t.i]),r,o);let u=Tt("blockquote");u.append(Tt("small","",rt.res.wrote),Tt("p","",t.k==="daily"?rt.newDaily:rt.memo[t.i]));let f=Tt("p","pay");f.append(Tt("span","",rt.pay),Tt("b","","+"+Gr(t.m))),h.append(u,f),t.rank>=0&&h.append(Tt("p","rank",ii(rt.rankUp,{r:rt.ranks[t.rank]})));let p=Tt("div","row"),g=t.end?Pe("hold big",rt.next,"next",()=>this.ending()):t.k==="daily"||t.k>=Fe-1?Pe("hold big",n.day>=Fe?rt.daily:rt.home,"next",()=>n.day>=Fe?this.g.begin("daily"):this.g.title()):Pe("hold big",rt.next,"next",()=>this.g.begin(t.k+1));if(t.end&&(g.firstChild.textContent=rt.dex[11][0]),p.append(g,Pe("hold sub",rt.tabs.gear,"gear",()=>this.book("gear","result")),Pe("hold sub",rt.retry,"again2",()=>this.g.begin(t.k)),Pe("hold sub",rt.home,"home",()=>{this.g.amb(null),this.g.title()})),h.append(p),i.append(l,h),this.show("mid end",i),!e)for(let _=0;_<t.s;_++)setTimeout(()=>this.g.audio.play("star",.4),350+_*260)}ending(){this.g.audio.play("summit",.6);let t=Tt("div","ply letter");t.append(ba(rt.endT),...rt.end.map(e=>Tt("p","",e)),Pe("hold big",rt.endB,"fin",()=>{this.g.amb(null),this.g.title()})),this.show("mid",t)}};var Wr=(s,t,e)=>new D(s,t,e),yn=(s,t,e)=>Math.min(e,Math.max(t,s)),si=(s,t,e)=>s+(t-s)*e,Ji=(s,t)=>1-Math.exp(-s*t),wy=["gym","gym","gym","river","noon","green","high","roof","wet","ice","snow","dawn"],Ay={gym:"room",river:"stream",big:"wind",ice:"icewind"},wa=["#ff4a2e","#ff9d2e","#35c2ae"].map(s=>new Lt(s));var Rh="#ff7a3c",pd="#fff6e2",md={save:{k:6,ck:{on:[62,56,51,55],C:[-.223,10.034,.091],H:[-.375,9.558,.105],c:4},t:0,m:0,f:0,cl:[1,1,1,1,1,0],dex:1,sl:1},path:[[2,57],[1,68],[0,73],[3,62],[2,62],[1,77],[3,72],[2,73],[0,80],[1,82],[3,77],[2,77],[0,86],[3,80],[2,81],[1,89],[0,89]]},Aa=class{constructor({W:t,camera:e,ui:n,audio:i,store:r}){Object.assign(this,{W:t,cam:e,ui:n,audio:i,store:r}),this.state="boot",this.paused=!1,this.t=0,this.touch=!1,this.ptr=null,this.orb=null,this.uy=0,this.up=0,this.uz=1,this.f=Wr(0,1,0),this.dist=6,this.yaw=.3,this.pit=.1,this.sk=Wr(0,0,0),this.lookAt=Wr(0,0,0),this.sc={bolt:null,item:null},this.keys=new Set,this.v=Wr(0,0,0),this.v2=Wr(0,0,0),this.p2=[0,0],this.o={tremble:[0,0],look:this.lookAt},this.said={},this.loopOn=null,this.guide=null,this.idle=0,this.fly=0,this.pet={x:0,y:0,z:0,t:0},this.size=[390,844],n.g=this}stage(t,e=null){let n=this.store.data,i=this.lv=ld(t,e?.d),r=this.W;this.id=t;let o=this.c=new va(i.k,{seed:i.seed,gear:n.up,save:e,mod:i.mod});r.stage(o.L),r.U.uWet.value=o.wet&&i.k>2&&i.k<9?1:0,this.skyN=i.mod==="wet"?"wet":o.slept&&i.k===8?"high":wy[i.k],r.sky(this.skyN),this.skyT=0,r.me.tools=o.ice?1:0,this.dress(),r.lamp.intensity=0;for(let l in r.P)r.P[l].visible=!1;o.L.B.forEach((l,h)=>{l.sw=0,r.drawOn(l,o.clips[h],1,Be.rope[n.up.rope])});let a=o.item||(i.k===3?o.nest:null),c=r.P["d"+i.k];if(c&&a&&(r.orient({b:a.b,n:a.n,roll:0},1,c),c.visible=!(o.dex&&i.k!==3),i.k===10&&(c.position.z+=.02)),o.nest){let l=r.P.bird;l.visible=r.P.wingL.visible=r.P.wingR.visible=!0,this.pet={x:o.nest.b[0]+.16,y:o.nest.b[1]+.1,z:o.nest.b[2]+.1,t:0,a:0}}r.me.first=!0,this.f.set(o.b.C[0],o.b.C[1],o.b.C[2]),this.uy=this.up=0,this.uz=1,this.fly=0,this.sway=0,this.guide=null,this.idle=0,this.mode="",this.cut=0,this.acc=0,this.seen0=o.high,this.sc={bolt:null,item:null},this.scT=0,this.first=!0}dress(t=this.store.data.up){this.W.me.dress(ad(t)),this.W.ropeCol(Be.rope[t.rope])}amb(t,e=.4){this.loopOn!==t&&(this.loopOn&&this.audio.stop(this.loopOn),this.loopOn=t,t&&this.audio.loop(t,e))}title(){this.state="title",this.paused=!1,this.store.submit(),this.ui.play(!1),this.stage(6,structuredClone(md.save)),this.id=null,this.bot=new lr(this.c,{pace:2.6,item:!1,clip:!1}),this.bot.path=md.path.map(t=>[...t]),this.bot.w=1.6,this.store.stage("room"),this.ui.title(this.store.data)}begin(t=null,e=null){let n=this.store.data;t==null&&(t=n.part?n.part.k:Math.min(n.day,Fe-1),e=n.part),e&&e.k!==t&&(e=null),this.bot=null,this.ui.clear(),this.store.start(),this.audio.play("tap",.5),this.state="play",this.paused=!1,this.stage(t,e&&{...e.c,d:e.d}),this.store.stage("playing"),this.ui.play(!0);let i=this.lv.k;this.amb(Ay[this.c.d.place],.35),this.audio.loop("song",.2),this.cut=e?0:1.6,this.said={},this.ui.say(e?ii(rt.wallNo,{n:i+1})+", "+rt.names[i]:t==="daily"?rt.daily+". "+(this.lv.mod?rt.mods[this.lv.mod]:rt.names[i]):rt.intro[i],5.2),this.wait=e?1.5:i===0?3.2:5.2,this.ui.route(this.c),n.part||(n.part=null),this.save()}save(){this.state==="play"&&(this.store.data.part={k:this.id,d:this.lv.d||this.store.today(),c:this.c.toSave()},this.store.write())}pause(){this.state!=="play"||this.paused||(this.paused=!0,this.c.cancel(),this.ptr=this.orb=null,this.ui.paused())}unpause(){this.paused=!1,this.ui.clear()}proj(t,e=this.p2){return this.v.set(t[0],t[1],t[2]).project(this.cam),e[0]=(this.v.x+1)/2*this.size[0],e[1]=(1-this.v.y)/2*this.size[1],e}ray(t,e){let n=this.c.w,i=this.cam.position,r=this.v2.set(t/this.size[0]*2-1,1-e/this.size[1]*2,.5).unproject(this.cam).sub(i),o=this.c.b.C[2]-.3,a=0,c=0;for(let l=0;l<5;l++){let h=(o-i.z)/(Math.abs(r.z)<1e-4?-1e-4:r.z);a=i.x+r.x*h,c=i.y+r.y*h,o=si(o,n.z(yn(a,-3,3),c),.8)}return this.hit=[a,c,o],this.hit}down(t,e,n){if(this.state!=="play"||this.paused)return;let i=this.c;if(i.mode==="hang"){this.again();return}if(i.mode==="tent"){i.mt>2&&(i.mt=Math.max(i.mt,8.2));return}if(this.ptr){this.orb||(this.orb={id:n,x:t,y:e});return}this.guide=null,this.idle=0;let r=-1,o=this.touch?60:44;if(i.mode==="climb")for(let c=0;c<4;c++){let l=this.proj(i.b.E[c]),h=Math.hypot(l[0]-t,l[1]-e)*(i.b.on[c]?1:.8);h<o&&i.free(c)&&(o=h,r=c)}let a=!1;if(r<0&&i.mode==="climb"){let c=this.proj(i.b.C),l=[c[0],c[1]],h=this.proj(i.b.H),u=yn(e,Math.min(l[1],h[1]),Math.max(l[1],h[1]));a=Math.hypot((l[0]+h[0])/2-t,u-e)<(this.touch?34:30)}if(this.ptr={id:n,x0:t,y0:e,x:t,y:e,i:r,body:a,on:!1,t:0,far:0},r>=0){let c=this.proj(i.b.E[r]);this.ptr.lx=c[0],this.ptr.ly=c[1],this.ptr.d=o}}over(t,e,n){if(this.orb&&this.orb.id===n){this.turn(t-this.orb.x,e-this.orb.y),this.orb.x=t,this.orb.y=e;return}let i=this.ptr;if(!i||i.id!==n)return;let r=t-i.x,o=e-i.y;if(i.x=t,i.y=e,i.far=Math.max(i.far,Math.hypot(t-i.x0,e-i.y0)),!(i.far<7))if(i.i>=0)i.on||(i.on=this.c.grab(i.i),i.on?this.audio.play("lift",.25):i.i=-1);else if(i.body){let a=this.mpp();this.c.leanTo=[yn((t-i.x0)*a*1.3,-.42,.42),yn(-(e-i.y0)*a*1.1,-.3,.3)],this.said.lean=1}else this.turn(r,o)}up2(t,e=!1){if(this.orb&&this.orb.id===t){this.orb=null;return}let n=this.ptr;if(!n||n.id!==t)return;this.ptr=null;let i=this.c;if(i.leanTo=null,n.on&&i.drag){if(e){i.cancel();return}this.aim(n);let c=this.goal;if(this.goal=null,c){let h=i.drag;i.drag=null,i.b.on[h.i]=h.from,c==="clip"?i.doClip()||i.back(h.i,h.from):c==="item"?i.doItem()||i.back(h.i,h.from):i.doChalk()||i.back(h.i,h.from);return}i.release()==="back"&&n.far>60&&(this.audio.play("no",.25),this.said.far||(this.said.far=1,this.ui.say(rt.hint.far,2.4)));return}if(e||n.far>=12)return;let r=null,o=this.touch?40:32;for(let c of i.L.H){if(Math.abs(c.p[1]-i.b.C[1])>1.6)continue;let l=this.proj(c.p),h=Math.hypot(l[0]-n.x,l[1]-n.y);h<o&&!i.b.on.includes(c)&&(o=h,r=c)}if(n.i>=0&&n.d<o)return;let a=i.nextBolt();if(a&&this.sc.bolt){let c=this.proj(a.p);if(Math.hypot(c[0]-n.x,c[1]-n.y)<Math.min(o,40)){this.act("clip");return}}if(this.sc.item&&i.item){let c=this.proj(i.item.p);if(Math.hypot(c[0]-n.x,c[1]-n.y)<Math.min(o,44)){this.act("item");return}}r&&(this.mark1={p:r.p,t:.4,ok:i.tap(r)>=0},this.mark1.ok||this.audio.play("no",.3))}turn(t,e){this.uy=yn(this.uy-t*.0052,-1.05,1.05),this.up=yn(this.up+e*.004,-.55,.75),this.hold=5,this.said.cam=1}zoom(t){this.uz=yn(this.uz*(1+t),.7,1.7)}mpp(){return 2*this.cd*Math.tan(this.cam.fov*Math.PI/360)/this.size[1]}aim(t){let e=this.c,n=e.drag;if(!n)return;let i=this.touch?Math.min(34,t.far*.5):0,r=t.lx+t.x-t.x0,o=t.ly+t.y-t.y0-i,a=null,c=this.touch?46:40;this.goal=null;for(let d of e.opt.keys()){let m=e.L.H[d],y=this.proj(m.p),v=e.opt.get(d),M=Math.hypot(y[0]-r,y[1]-o)*(v.c===2?1.1:1)*(n.aim===m?.8:1);M<c&&(c=M,a=m)}if(n.i<2){if(this.sc.bolt){let d=this.proj(this.sc.bolt.b.p),m=Math.hypot(d[0]-r,d[1]-o);m<Math.min(c,40)&&(c=m,a=null,this.goal="clip")}if(this.sc.item&&e.item){let d=this.proj(e.item.p),m=Math.hypot(d[0]-r,d[1]-o);m<Math.min(c,40)&&(c=m,a=null,this.goal="item")}if(!e.ice&&t.far>40){let d=this.proj(e.b.H);Math.hypot(d[0]-r,d[1]-o)<Math.min(c,34)&&(a=null,this.goal="chalk")}}a!==n.aim&&a&&this.audio.play("tick",.16);let l=this.ray(r,o),h=e.b.joint(n.i),u=n.i<2?.66:.92,f=l[0]-h[0],p=l[1]-h[1],g=Math.hypot(f,p),_=g>u?u/g:1;e.move(h[0]+f*_,h[1]+p*_,a)}act(t){let e=this.c;this.state!=="play"||this.paused||(this.idle=0,t==="clip"?e.doClip():t==="item"?e.doItem():t==="chalk"?e.doChalk():t==="again"?this.again():t==="skip"&&e.mode==="tent"&&(e.mt=Math.max(e.mt,8.2)))}again(){this.c.mode==="hang"&&this.c.resume()&&this.audio.play("tap",.4)}press(t,e){return t.startsWith("Arrow")?(e?(!this.keys.has(t)&&this.state==="play"&&!this.paused&&this.turn(t==="ArrowLeft"?26:t==="ArrowRight"?-26:0,t==="ArrowUp"?26:t==="ArrowDown"?-26:0),this.keys.add(t)):this.keys.delete(t),this.state==="play"):!e||this.state!=="play"?!1:t==="Escape"||t==="KeyP"?(this.paused?this.unpause():this.pause(),!0):this.paused?!1:t==="KeyE"?(this.act("clip"),this.act("item"),!0):t==="KeyC"?(this.act("chalk"),!0):t==="Space"||t==="Enter"?document.activeElement?.tagName==="BUTTON"?!1:(this.again(),!0):!1}drop(){this.keys.clear(),this.ptr&&(this.c?.cancel(),this.ptr=null),this.orb=null,this.c&&(this.c.leanTo=null)}hint(t,e=4.5,n=!1){return this.state!=="play"||this.said[t]&&!n?!1:(this.said[t]=1,this.ui.say(rt.hint[t],e),this.wait=e+.6,!0)}update(t){if(!this.c||!(t>1e-4)||(this.t+=t,this.paused))return;let e=Math.max(1,Math.round(t*60)),n=t/e,i=this.c;if(this.bot?.update(t),this.ptr?.on&&this.aim(this.ptr),this.cut<=0||this.ptr)for(let r=0;r<e;r++)i.update(n);else this.cut-=t,i.b.step?.(n,i.w,{k:62,lean:i.lean});for(let r=0;r<i.ev.length;r++)this.on(i.ev[r]);i.ev.length=0,this.state==="play"&&this.coach(t),this.look(t),this.scene(t)}on(t){let e=this.c,n=this.W,i=this.audio,r=this.store.data,o=this.state==="play",a=t.p,c=e.d.gym?0:1,l=(h,u)=>{o&&i.play(h,u)};if(t.e==="stick"||t.e==="latch"){let h=t.i<2;n.me.squash[t.i]=1,h?(l(e.ice?"axe":t.e==="latch"?"latch":t.soft?"touch":t.k==="crack"?"jam":"slap",t.soft?.3:.62),this.kick=t.e==="latch"?.05:t.soft?.004:.012):l(e.ice?"spike":"foot",t.soft?.2:.42);let u=t.soft?2:t.e==="latch"?16:h?9:4;for(let f=0;f<u;f++){let p=Math.random()*6.28,g=Math.random();e.ice?n.puff(a[0],a[1],a[2]+.03,Math.cos(p)*g*.9,Math.sin(p)*g*.8+.4,.6+g,.012+g*.014,.9,"#e8f8ff",7,.4,0):n.puff(a[0],a[1],a[2]+.03,Math.cos(p)*g*.5,Math.sin(p)*g*.35+.12,.25+g*.4,h?.09:.06,.6+g*.5,h?"#fffaf0":"#cdbfa8",-.05,3.2,.9)}if(c&&!t.soft&&Math.random()<.4)for(let f=0;f<2;f++)n.puff(a[0]+(Math.random()-.5)*.1,a[1]-.05,a[2]+.05,(Math.random()-.5)*.5,.2,.7+Math.random()*.5,.016+Math.random()*.012,3.6,e.ice?"#dff2fb":"#8d8274",9.8,.05,0);if(o){let f=Math.floor((e.high-this.seen0)*10);f>0&&(this.seen0+=f/10,this.store.add(f)),this.ns=(this.ns||0)+1,this.after(t)}}else if(t.e==="slip"){l("scrape",.6),this.kick=.03;let h=a||e.b.C;for(let u=0;u<9;u++)n.puff(h[0],h[1],h[2]+.04,(Math.random()-.5)*1.1,.3,.8*Math.random()+.3,.016,2.5,e.ice?"#dff2fb":"#8d8274",9.8,.05,0)}else if(t.e==="fall")l("fall",.55),this.uy*=.3,this.up*=.3;else if(t.e==="catch")l("rope",.7),this.kick=.05;else if(t.e==="resume")l("touch",.3);else if(t.e==="cut")l("foot",.3),this.said.cut||this.hint("cut");else if(t.e==="dyno")l("breath",.5);else if(t.e==="jump")l("jump",.55);else if(t.e==="weak")l("no",.35),this.hint("weak",3,!0);else if(t.e==="chalk"){l("chalk",.55);for(let h=0;h<18;h++)n.puff(a[0],a[1],a[2],(Math.random()-.5)*.7,Math.random()*.4,(Math.random()-.3)*.7,.1,1+Math.random()*.6,"#fffdf6",-.03,2.6,1.3)}else if(t.e==="clip")l("clip",.75),n.drawOn(t.b,!0,1,Be.rope[r.up.rope]),this.swing={b:t.b,t:0},o&&(this.store.add(10),this.ui.toast(rt.toast.clip),this.hint("clip2",3.4));else if(t.e==="save")o&&this.save();else if(t.e==="dex")this.dex(t.k);else if(t.e==="scold")l("chirp",.6),this.pet.a=1.6,this.hint("nest",3,!0);else if(t.e==="warn")l("warn",.4),this.hint(t.k,2.6,!0);else if(t.e==="gust")l(t.k==="wind"?"gust":"spin",.7);else if(t.e==="blown")this.hint(e.haz.on||"wind",2,!0);else if(t.e==="creak")l("creak",.6),this.hint("thin",2,!0);else if(t.e==="crack"){l("crack",.8),n.moveHold(t.h,0,.5),this.kick=.05;for(let h=0;h<22;h++)n.puff(t.h.p[0],t.h.p[1],t.h.p[2],(Math.random()-.5)*1.6,Math.random()*.8,Math.random()*1.2,.02+Math.random()*.03,2.2,"#c9ecfa",9,.1,0)}else if(t.e==="tent")this.setSky("night"),o&&(this.amb("night",.3),l("zip",.5),this.hint("tent",5));else if(t.e==="morning")this.setSky("high"),n.U.uWet.value=0,o&&(this.amb("wind",.35),l("dawn",.5),this.hint("morning",4));else if(t.e==="top"){if(this.ui.hud(!1),o){this.store.add(100+(e.falls?0:100)+Math.max(0,this.lv.par-e.moves)*5),l(e.d.gym?"bell":"summit",.7),this.ui.toast(rt.toast.top),this.lv.k===2&&(this.ring=1.6);for(let h=0;h<40;h++)n.puff(e.L.top.p[0],e.L.top.p[1],e.L.top.p[2]+.1,(Math.random()-.5)*1.6,Math.random()*1.1,Math.random(),.12,1.4,"#fffaf0",-.02,2,1.2)}this.lv.k===11&&this.setSky("sunrise",.7)}else t.e==="done"&&this.finish()}dex(t){let e=this.store.data,n=this.c,i=this.W;if(this.state!=="play")return;e.dex[t]?this.ui.gain(rt.dex[t][0]):(e.dex[t]=1,e.money+=Eh,this.ui.gain(rt.dex[t][0],"+"+Gr(Eh))),this.audio.play("find",.55),t===6&&(this.fly=Math.max(this.fly,.01));let r=i.P["d"+t];r&&![2,3,4,5,7,9,10].includes(t)&&(this.take={m:r,t:0}),t===2&&(this.ring=1.6),this.save()}finish(){let t=this.c,e=this.store.data;if(this.state!=="play"){this.state==="title"&&this.title();return}this.state="result";let n=this.id,i=ud(t,this.lv.par),r=this.lv.k,o=Vr(e.stars.reduce((h,u)=>h+u,0)),a=!1,c;n==="daily"?(a=e.daily!==this.store.today(),e.daily=this.store.today(),c=a?160+i*40:30+i*10):(a=e.day===n,a&&(e.day=n+1),c=cd(n,i,a)+(a?0:Math.max(0,i-e.stars[n])*30),e.stars[n]=Math.max(e.stars[n],i)),e.money+=c,e.part=null;let l=Vr(e.stars.reduce((h,u)=>h+u,0));this.store.write(),this.store.submit(),this.audio.stop("song"),this.audio.play("done",.6),this.ui.play(!1),this.ui.result({k:n,i:r,s:i,t:t.t,moves:t.moves,par:this.lv.par,falls:t.falls,m:c,rank:l>o?l:-1,end:a&&n===Fe-1})}setSky(t,e=1.4){this.skyN=t,this.skyK=e,this.skyT=8}after(t){this.lv.k===0&&!t.soft&&(t.i<2&&this.said.hand&&(this.said.moved=1),t.i>1&&(this.said.footed=1))}coach(t){let e=this.c,n=this.lv.k,i=this.said;if(this.wait-=t,this.idle+=t,e.mode!=="climb"){e.mode==="hang"&&!i.hang&&this.hint("hang",3);return}if(this.scT>0?this.scT-=t:(this.scT=.25,this.sc=e.scan()),this.wait>0)return;let r=Math.min(e.sta[0],e.sta[1]),o=e.b.on.every(Boolean),a=this.ns||0;if(n===0){if(!i.hand){this.hint("hand",60),this.wait=0,this.guideNow(0);return}if(!i.foot){i.moved&&(this.hint("foot",60),this.wait=0,this.guideNow(1));return}if(!i.tap){i.footed&&this.hint("tap",4.5);return}if(!i.rest){a>5&&this.hint("rest",4.5);return}if(!i.cam&&a>8){this.hint("cam",4);return}}if(!(n===1&&a>2&&this.hint("lean"))&&!(n===1&&a>9&&this.hint("smear"))&&!(n===4&&e.b.C[1]>1.9&&this.hint("crack"))&&!(n===9&&a>0&&this.hint("axe"))&&!(this.lv.k===8&&e.wet&&a>3&&this.hint("wet"))&&!(this.sc.bolt&&e.clips.filter(Boolean).length<2&&this.hint("clip",5))&&!(this.sc.item&&this.hint("item",4))&&!(r<.32&&o&&this.hint("tired"))&&!(!e.ice&&Math.min(...e.chalk)<.3&&this.hint("chalk"))&&!(e.b.C[1]>e.d.h-.9&&this.hint("top",4))){if(this.c.drag&&this.c.opt){for(let c of this.c.opt.values())if(c.c===2&&n>1&&this.c.d.gap?.some(([l])=>Math.abs(this.c.b.C[1]-l)<.9)){this.hint("dyno",6);break}}this.idle>(n<3?6:14)&&!this.guide&&!this.ptr&&o&&this.guideNow(-1)}}guideNow(t){if(this.guide||this.ptr)return;let e=this.c,n=new e.b.constructor().copy(e.b);n.on=e.b.on.slice(),n.E=e.b.E.map(o=>[...o]);let r=Ma(e.L,{W:5,from:n,deep:3}).path?.find(([o,a])=>(t<0||(t?o>1:o<2))&&e.can(o,e.L.H[a]).c>=0);r?this.guide={i:r[0],h:e.L.H[r[1]],t:0}:this.idle=-6}look(t){let e=this.c,n=e.b,i=this.keys,r=this.size[0]/this.size[1],o=this.state==="title";if(i.size&&this.state==="play"){let w=t*1.5;this.turn(((i.has("ArrowLeft")?1:0)-(i.has("ArrowRight")?1:0))*w/.0052,((i.has("ArrowUp")?1:0)-(i.has("ArrowDown")?1:0))*w/.004)}if(!this.ptr&&!this.orb&&!i.size&&(this.hold=(this.hold||0)-t)<0){let w=Ji(t,.9);this.uy*=1-w,this.up*=1-w}let a=.62,c=2.75,l=3.1,h=Math.sin(n.C[1]*.42+e.k*1.3)*.34,u=.02,f=e.drag?1.1:2.6,p=r<.8,g=n.C[0]*.8;if(!e.d.gym&&!o){let w=Math.tanh(4*Math.sin(n.C[1]*.4+e.k*1.3+.6));h=.72*w,u=e.k>5?.36:.24,(e.mode==="climb"||e.mode==="dyn")&&(g+=.38*w)}if(o)[h,u,c,l,a]=p?[-.98,.5,2.35,2.6,.1]:[-.95,.42,4.4,3.2,0];else if(e.mode==="fall"||e.mode==="hang")h=.5,u=e.d.gym?.1:.42,c=3.4,l=3.9,a=.5,f=3.4;else if(e.mode==="dyn")f=6;else if(e.mode==="tent")h=.42,u=.1,c=3.9,l=4.2,a=.2,f=1.1;else if(e.mode==="top"){let w=e.fin.gym?0:yn((e.mt-1.4)/2.6,0,1),I=w*w*(3-2*w);h=si(.3,e.k===11?.1:.66,I),u=si(.12,e.k===11?.1:.2,I),c=si(2.8,4.6,I),l=si(3.1,5.2,I),a=.15,f=1.5,this.state==="result"&&(p?a=e.fin.gym?-.75:-1.75:g+=e.fin.gym?.9:1.5)}else if(this.cut>0){let w=this.cut/1.6;h+=w*.5,u+=w*(e.d.gym?.1:.4),c+=w*1.4,l+=w*1.6}e.drag?.aim&&(a+=(e.drag.aim.p[1]-n.C[1])*.12);let _=Math.tan(this.cam.fov*Math.PI/360)*2,d=Math.max(c/(_*r),l/_)*this.uz,m=this.first?1:Ji(t,f),y=this.first?1:Ji(t,1.7);this.first=!1,p||(a*=.45),this.f.x+=(g-this.f.x)*m,this.f.y+=(n.C[1]+a-this.f.y)*m,this.f.z+=(n.C[2]-this.f.z)*m,this.dist+=(d-this.dist)*y,this.yaw+=(h-this.yaw)*Ji(t,.9),this.pit+=(u-this.pit)*Ji(t,1.4),this.fitT!==this.state&&(this.fitT=this.state,this.yaw=h,this.pit=u,this.dist=d),this.kick=(this.kick||0)*Math.exp(-t*9);let v=this.kick,M=yn(this.yaw+this.uy,-1.25,1.25),T=yn(this.pit+this.up,-.7,1.05),E=this.t;this.sk.set(Math.sin(E*71)*v,Math.sin(E*83+1)*v,0),this.cd=this.dist,this.cam.position.set(this.f.x+Math.sin(M)*Math.cos(T)*this.dist,this.f.y+Math.sin(T)*this.dist,this.f.z+Math.cos(M)*Math.cos(T)*this.dist),e.d.gym?(this.cam.position.y=yn(this.cam.position.y,.35,9.3),this.cam.position.x=yn(this.cam.position.x,-8.5,8.5)):e.d.place==="river"&&(this.cam.position.y=Math.max(this.cam.position.y,.5)),this.cam.lookAt(this.v.copy(this.f).add(this.sk)),this.cam.position.add(this.sk),this.cam.updateMatrixWorld()}scene(t){let e=this.c,n=e.b,i=this.W,r=this.o,o=i.P,a=this.t,c=e.haz;r.tired=Math.max(e.trem[0],e.trem[1])+(e.mode==="hang"?.4:0),r.tremble[0]=e.trem[0],r.tremble[1]=e.trem[1],r.wind=c.on==="wind"?c.dir*c.f:0,r.drag=e.drag?.i??(e.go&&e.go.kind!=="chalk"?e.go.i:e.mode==="dyn"?e.dy.i:null),r.stand=e.mode==="top"&&!e.fin.gym&&e.stand>.5;let l=this.v2;e.drag?l.fromArray(e.drag.pt):e.go?.p?l.fromArray(e.go.p):e.mode==="hang"||e.mode==="fall"?l.fromArray(e.rope.p):e.mode==="top"?e.turn>.4?l.set(n.C[0]+1.5,n.C[1]+.35,n.C[2]+6):l.set(n.C[0],n.C[1]+.2,n.C[2]-3):this.guide?l.fromArray(this.guide.h.p):l.set(n.C[0]+Math.sin(a*.31)*.5,n.C[1]+1.1+Math.sin(a*.23)*.3,n.C[2]-.45),this.lookAt.lerp(l,Ji(t,7)),i.me.mesh.visible=e.mode!=="tent"||e.mt<.5,i.me.pose(t,n,e.w,r),i.follow(n.C[0],n.C[1],0),this.skyT>0&&(this.skyT-=t,i.sky(this.skyN,Ji(t,this.skyK||1.4)));for(let[u,f]of e.thin)if(f>2.2){let p=e.L.H[u];i.moveHold(p,Math.sin(a*60+u)*.0035*Math.min(1,f/4.8))}if(this.swing){let u=this.swing;u.t+=t,u.b.sw=Math.sin(u.t*17)*Math.exp(-u.t*3.4)*.6,i.drawOn(u.b,!0,1,null),u.t>1.6&&(this.swing=null)}if(this.take){let u=this.take,f=(u.t+=t)/1.1,p=f<.35?1+f*1.2:Math.max(.001,1.42*(1-(f-.35)/.65));u.m.scale.setScalar(p),u.m.position.z+=t*.12,u.m.rotateY(t*3*f),f>1&&(u.m.visible=!1,u.m.scale.setScalar(1),this.take=null)}this.ring>0&&o.d2.visible&&(this.ring-=t,o.d2.rotation.z=Math.sin(a*14)*.35*Math.max(0,this.ring/1.6));let h=this.pet;if(o.bird.visible){h.a=Math.max(0,(h.a||0)-t);let u=h.a>0?Math.sin((1.6-h.a)/1.6*3.14):0;o.bird.position.set(h.x+Math.sin(a*5)*.5*u,h.y+.35*u+(Math.sin(a*6)>.92?.012:0),h.z+.45*u),o.bird.rotation.set(0,Math.sin(a*.7)*.5+u*2,0);for(let[f,p]of[["wingL",-1],["wingR",1]]){let g=o[f];g.position.copy(o.bird.position),g.rotation.set(0,o.bird.rotation.y,u>.02?p*(.3+Math.sin(a*38)*.9):0),g.visible=u>.02}}if(e.k===6&&this.state!=="boot"){this.fly+=t;let u=this.fly*.42,f=4.6+Math.sin(this.fly*.2)*1.2,p=Math.sin(u)*f+.4,g=3.2+Math.cos(u)*f*.8,_=Math.max(9,si(o.hawk.position.y||n.C[1],n.C[1]-.4+Math.sin(u*.7)*.9,Ji(t,.6)));o.hawk.visible=o.hwingL.visible=o.hwingR.visible=!0,o.hawk.position.set(p,_,g),o.hawk.rotation.set(0,u+Math.PI/2,.22);let d=Math.sin(this.fly*.8)>.6?Math.sin(this.fly*11)*.35:.06;for(let[m,y]of[["hwingL",-1],["hwingR",1]])o[m].position.copy(o.hawk.position),o[m].rotation.set(0,o.hawk.rotation.y,.22+y*d)}if(e.d.tent){let u=e.mode==="tent",f=e.b.C[1]-.55,p=yn(n.C[0],-.7,.4),g=e.w.z(p,f+.4)+.05;for(let _ of["ledge","fly","lantern"])o[_].visible=u,u&&o[_].position.set(p,f,g);i.lamp.intensity=u?5.5*Math.min(1,e.mt):0,i.lamp.position.set(p,f+.75,g+.5),this.ui.black(u?Math.max(0,1-Math.abs(e.mt-.5)*2.2,(e.mt-8.4)/.6):e.mt<.7&&e.slept&&this.wasT?1-e.mt/.7:0),this.wasT=u||this.wasT&&e.mt<1}if(c.on&&c.f>.05||c.st===1&&Math.random()<.3){let u=c.st===1?.35:c.f;for(let f=0;f<3;f++)c.on==="wind"?i.puff(n.C[0]-c.dir*2.4,n.C[1]+(Math.random()-.4)*3.4,n.C[2]+Math.random()*.9,c.dir*(5+Math.random()*3)*u,0,0,.05,.9,e.ice?"#ffffff":"#fff3da",.2,.2,.5):i.puff(n.C[0]+(Math.random()-.5)*2.4,n.C[1]+2.3,n.C[2]-.15+Math.random()*.5,(Math.random()-.5)*.4,-3.5,.2,.16,1,"#ffffff",2,.3,1)}e.d.place==="ice"&&Math.random()<.35&&i.puff(n.C[0]+(Math.random()-.5)*5,n.C[1]+2.5,n.C[2]+.5+Math.random()*2,-.25,-.5,0,.03,5,"#ffffff",0,.1,0),e.wet&&!e.d.gym&&Math.random()<.5&&i.puff(n.C[0]+(Math.random()-.5)*3,n.C[1]+2.4,e.w.z(n.C[0],n.C[1])+.25,0,-2,0,.018,1.2,"#cfe6f2",8,0,0),c.on==="snow"?this.ui.white(c.f*.35):this.ui.white(0),this.cable(),this.rings(t),i.tick(t,this.size[2]||this.size[1]),this.state==="play"&&(this.ui.live(e,this.sc,this.touch),e.mode==="hang"&&e.mt>7&&this.again())}cable(){let t=this.c,e=this.W,n=t.b,i=e.pts,r=e.RN,o=0;if(t.mode==="tent"&&t.mt>.5){for(let y=0;y<2;y++)i[y].set(0,-99,0);e.setRope(2);return}let a=n.H[0]-n.B[2]*.1,c=n.H[1]+.07,l=n.H[2]-.115*Math.max(-.4,n.B[0]),h=(y,v,M,T,E,w,I,F,x,A)=>{for(let O=0;O<I&&o<r;O++){let X=O/I,Y=4*X*(1-X),Q=si(y,T,X)+F*Y,W=si(v,E,X)-x*Y,it=si(M,w,X)+A*Y,K=t.w.z(Q,W)+.014;it<K&&W>.05&&(it=K),i[o++].set(Q,W,it)}};if(t.mode==="fall"||t.mode==="hang"){let y=t.rope.p;h(a,c,l,y[0],y[1],y[2]+.03,16,0,0,0)}let u=t.d.gym?.03:t.d.place==="river"?-.2:null,f=t.L.B;if(t.top){let y=t.anchor();o||h(a,c,l,y[0]-.02,y[1],y[2]+.03,16,0,0,.02),h(y[0]+.03,y[1],y[2]+.03,y[0]+.62,u,1.25,40,.05,.1,.05),i[o++].set(y[0]+.62,u,1.25),e.setRope(o);return}let p=t.clip;p<0&&(p=0);let g=f[p].p;if(!o){let y=Math.hypot(a-g[0],c-g[1]),v=yn((c-g[1])/.8,0,1);h(a,c,l,g[0],g[1]-.05,g[2]+.03,24,.04,.16+.14*v+(y<.6?.12:0),.1+.05*v)}let _=f[p],d=Math.max(1,p+(u==null?0:1)),m=Math.max(3,Math.floor((r-o-2)/d));for(let y=p-1;y>=0;y--){let v=_.p,M=f[y].p;h(v[0],v[1]-.05,v[2]+.03,M[0],M[1]-.05,M[2]+.03,m,0,.02,.03),_=f[y]}u!=null?(h(_.p[0],_.p[1]-.05,_.p[2]+.03,_.p[0]+.5,u,1.1,m,.02,.1,.05),o<r&&i[o++].set(_.p[0]+.5,u,1.1)):o<r&&i[o++].set(_.p[0],_.p[1]-.05,_.p[2]+.02),e.setRope(Math.max(2,o))}rings(t){let e=this.c,n=this.W,i=this.t,r=e.drag,o=this.col||(this.col=new Lt);if(this.state==="play"&&e.mode==="climb"&&!this.paused){if(r){for(let[l,h]of e.opt){let u=e.L.H[l];r.aim!==u&&n.mark(u.p,h.c===2?.075:.06,h.c===2?Rh:pd,h.c?.8:.92,{w:.22,dash:h.c?6:0,dot:h.c?0:1})}if(r.aim){let l=e.opt.get(r.aim.id),h=1+Math.sin(i*9)*.05;l.c===2?n.mark(r.aim.p,.17,Rh,1,{w:.24,fill:r.ch,dot:r.ch>.45?1:0}):n.mark(r.aim.p,.13*h,l.c?"#ffd23c":"#ffffff",1,{w:.2,dash:l.c?8:0,dot:1})}this.goal==="clip"?n.mark(this.sc.bolt.b.p,.14,"#ffd23c",1,{dot:1}):this.goal==="item"?n.mark(e.item.p,.16,"#ffd23c",1,{dot:1}):this.goal==="chalk"&&n.mark(e.b.H,.17,"#ffffff",1,{dash:8})}else this.sc.bolt&&n.mark(this.sc.bolt.b.p,.1+Math.sin(i*5)*.012,"#ffd23c",1,{w:.2}),this.sc.item&&e.item&&n.mark(e.item.p,.14+Math.sin(i*5)*.012,"#ffd23c",1,{dash:8,w:.18});for(let l=0;l<4;l++){if(r&&r.i!==l||e.go?.i===l)continue;let h=e.b.E[l];if(l<2){let u=e.sta[l];u>.5?o.lerpColors(wa[1],wa[2],(u-.5)*2):o.lerpColors(wa[0],wa[1],u*2);let f=u<.3?1+Math.sin(i*14)*.08:1;n.mark(h,.115*f,o,1,{w:.24,fill:Math.max(.02,u)})}else r||n.mark(h,.085,pd,e.b.on[l]?.75:1,{w:.2,dash:e.b.on[l]?0:6})}let a=this.guide;if(a)if(a.t+=t,e.b.on[a.i]===a.h||e.drag)this.guide=null;else{let l=e.b.E[a.i],h=a.t%1.5/1.1,u=Math.min(1,h),f=u*u*(3-2*u);n.mark(a.h.p,.12+Math.sin(i*6)*.015,"#ffffff",1,{w:.18,dash:8}),this.tmp||(this.tmp=[0,0,0]);for(let p=0;p<3;p++)this.tmp[p]=si(l[p],a.h.p[p],f)+(p===2?Math.sin(f*3.14)*.15:0);h<1.15&&n.mark(this.tmp,.1,"#ffffff",1,{w:.01,dot:1})}let c=this.mark1;c&&(c.t-=t,n.mark(c.p,.1+(.4-c.t)*.25,c.ok?"#ffffff":Rh,c.t*2.5,{w:.14}),c.t<=0&&(this.mark1=null))}n.marksDone()}};var Qn=globalThis.pogl,$n=Qn?.performance,ur=Qn?.kit,cn=document.getElementById("game"),Nh=document.getElementById("shade"),Dh=new Sa(document.getElementById("ui"));document.title=rt.title;cn.setAttribute("aria-label",rt.title);Dh.loading(rt.loading);Nh.style.opacity=.35;var Ea=new Map,Ey={play(s,t=1){if(Qn?.audio)Qn.audio.play(s,{volume:t,loop:!1});else{let e=new Audio(`assets/${s}.wav`);e.volume=Math.min(1,t),e.play().catch(()=>{})}},loop(s,t=1){if(this.stop(s),Qn?.audio)Qn.audio.play(s,{volume:t,loop:!0}),Ea.set(s,null);else{let e=new Audio(`assets/${s}.wav`);e.loop=!0,e.volume=t,e.play().catch(()=>{}),Ea.set(s,e)}},stop(s){Qn?.audio&&Qn.audio.stop(s);let t=Ea.get(s);t&&t.pause(),Ea.delete(s)}},Ph=()=>({v:1,day:0,money:0,daily:0,stars:Array(Fe).fill(0),dex:Array(Fe).fill(0),up:Object.fromEntries(Object.keys(Be).map(s=>[s,0])),part:null}),Ri=(s,t=1e9)=>Number.isInteger(s)&&s>=0?Math.min(t,s):0,Ty=s=>typeof s=="number"&&Number.isFinite(s)&&Math.abs(s)<60,Ch=s=>Array.isArray(s)&&s.length===3&&s.every(Ty),Ry=(s,t)=>{if(!s||typeof s!="object")return null;let e=s.k==="daily";if(!(e?s.d===xa()&&t>=Fe:Number.isInteger(s.k)&&s.k>=0&&s.k<=t&&s.k<Fe))return null;let n=s.c,i=n?.ck;return!n||!i||n.k!==(e?Th().k:s.k)||!Ch(i.C)||!Ch(i.H)||!Array.isArray(i.on)||i.on.length!==4||!i.on.every(r=>r===null||Number.isInteger(r)&&r>=0&&r<60||Ch(r))||i.on[0]===null&&i.on[1]===null||!Array.isArray(n.cl)||!Number.isInteger(i.c)||i.c<-1||i.c>9?null:{k:s.k,d:Ri(s.d),c:{k:n.k,ck:{on:i.on,C:i.C,H:i.H,c:i.c},t:Ri(n.t),m:Ri(n.m),f:Ri(n.f),cl:n.cl.map(r=>r?1:0).slice(0,12),dex:n.dex?1:0,sl:n.sl?1:0}}},Cy=s=>{let t=Ph();t.day=Ri(s.day,Fe),t.money=Ri(s.money),t.daily=Ri(s.daily);for(let[e,n]of[["stars",3],["dex",1]])t[e]=t[e].map((i,r)=>Ri(s[e]?.[r],n));for(let e in t.up)t.up[e]=Ri(s.up?.[e],3);return t.part=Ry(s.part,t.day),t},Ih=!1,Lh=!1,Ta=!1,hr={data:Ph(),today:xa,async load(){if(!Qn?.load)return!0;try{let s=await Qn.load();if(Lh)return s==null&&(Ih=!0,this.write()),!1;Ih=!0,s&&s.v===1&&(this.data=Cy(s))}catch(s){console.warn("load",s)}return!0},write(){Ih&&Promise.resolve(Qn.save(this.data)).catch(s=>console.warn("save",s))},reset(){this.data=Ph(),this.write()},start(){this.submit(),ur?.score?.start(),Ta=!0},add(s){Ta&&s>0&&ur?.score?.add(s,"climb")},submit(){Ta&&ur?.score?.end(),Ta=!1},stage(s){$n?.reportStage?.(s)}};async function Iy(){let s=matchMedia("(pointer:coarse)").matches;hr.stage("loading");let t=new Ho({canvas:cn,antialias:!0,powerPreference:"high-performance"});t.toneMapping=Cl;let e=new Ve(42,1,.05,1500),n=[innerWidth,innerHeight,innerHeight],i=()=>{t.setPixelRatio(Math.min(devicePixelRatio,s?1.5:2)),t.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix()},r=null;if($n)try{r=$n.fitRenderer(t,e),$n.registerSurface(cn,{kind:"webgl2",resize:r,dispose:()=>t.dispose()})}catch(T){console.warn(T),r=null}r||(i(),addEventListener("resize",i));let o=hr.load();hr.stage("assets");let a=await nd(t,s);hr.stage("graphics");let c=new Aa({W:a,renderer:t,camera:e,ui:Dh,audio:Ey,store:hr});c.touch=s,c.size=n;let l=await Promise.race([o.then(()=>!0),new Promise(T=>setTimeout(T,4e3,!1))]);ur?.bind?.(cn);let h=()=>{t.toneMappingExposure=ur?.value?.("light","exposure",.85)??.85};h(),ur?.onValue?.(h),cn.addEventListener("pointerdown",T=>{if(!(c.state!=="play"||c.paused)){cn.focus({preventScroll:!0}),c.touch=T.pointerType!=="mouse",c.down(T.clientX,T.clientY,T.pointerId);try{cn.setPointerCapture(T.pointerId)}catch{}T.preventDefault()}}),cn.addEventListener("pointermove",T=>c.over(T.clientX,T.clientY,T.pointerId)),cn.addEventListener("pointerup",T=>c.up2(T.pointerId));for(let T of["pointercancel","lostpointercapture"])cn.addEventListener(T,E=>c.up2(E.pointerId,!0));cn.addEventListener("wheel",T=>{c.state==="play"&&(c.zoom(Math.sign(T.deltaY)*.06),T.preventDefault())},{passive:!1}),addEventListener("keydown",T=>{!T.repeat&&!T.metaKey&&!T.ctrlKey?(/^Arrow|^Key/.test(T.code)&&(c.touch=!1),c.press(T.code,!0)&&T.preventDefault()):T.repeat&&T.code.startsWith("Arrow")&&c.state==="play"&&T.preventDefault()}),addEventListener("keyup",T=>c.press(T.code,!1)),addEventListener("blur",()=>c.drop()),document.addEventListener("contextmenu",T=>T.preventDefault()),document.addEventListener("visibilitychange",()=>{document.hidden&&c.pause()});let u=()=>{n[0]=cn.clientWidth||innerWidth,n[1]=cn.clientHeight||innerHeight,n[2]=cn.height};u(),addEventListener("resize",u);for(let T of["gym","river","ice","big"])a.env(T).visible=!1;c.title();let f=c.begin.bind(c);c.begin=(...T)=>(Lh=!0,f(...T)),l||o.then(T=>{!T||Lh||c.state!=="title"||c.title()});let p=[];c.update(.02),a.scene.traverse(T=>{T.visible||(p.push(T),T.visible=!0)}),$n&&$n.warm(t,a.scene,e),t.render(a.scene,e);for(let T of p)T.visible=!1;t.render(a.scene,e),Nh.style.opacity=0,$n?.reportPlayable();let g=1,_=!1,d=!1;$n?.onLifecycle?.(({active:T})=>{d=!T}),cn.addEventListener("webglcontextlost",T=>{T.preventDefault(),_=!0}),cn.addEventListener("webglcontextrestored",()=>{_=!1});let m=0,y=T=>{if(!(_||d)){(m=(m+1)%30)===0&&u(),T=Math.min(T>0?T:0,.05);for(let E=0;E<g;E++)M.bot?.(c,T),c.update(T)}},v=()=>{_||t.render(a.scene,e)},M={game:c,W:a,renderer:t,camera:e,store:hr,Bot:lr,bot:null,set speed(T){g=T}};if($n)$n.createLoop({adaptiveRender:!0,update:y,render:v});else{let T=performance.now(),E=w=>{y((w-T)/1e3),T=w,v(),requestAnimationFrame(E)};requestAnimationFrame(E)}globalThis.__show?.(M),/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(globalThis.__game=M)}Iy().catch(s=>{console.error(s),Dh.loading(rt.failed),Nh.style.opacity=0,$n?.reportFailure?.("graphics","BOOT_FAILED",{fatal:!0})});var _d=document.getElementById("ui"),Py=document.getElementById("boot"),gd=()=>_d.querySelector('[data-id="start"]')?(Py?.remove(),setTimeout(Xh,300),!0):!1;if(!gd()){let s=new MutationObserver(()=>{gd()&&s.disconnect()});s.observe(_d,{childList:!0,subtree:!0})}self!==top&&document.documentElement.classList.add("framed");})();
