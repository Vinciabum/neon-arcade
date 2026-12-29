/* Night Market Kitchen, (c) just1game.com. Includes three.js r169, (c) 2010-2024 three.js authors, MIT License: night-market-kitchen/three-LICENSE.txt */
(()=>{var rf="night-market-kitchen/",nf="night-market-kitchen-save",of=s=>Uint8Array.from(atob(s),t=>t.charCodeAt(0)),pl={},Zp=s=>{let t=globalThis.NMK_ASSETS?.[s];return t?(pl[s]||(pl[s]=URL.createObjectURL(new Blob([of(t[1])],{type:t[0]})),t[1]=null),pl[s]):null},af="night-market-kitchen-mute",lf=s=>{try{return localStorage.getItem(s)}catch{return null}},cf=(s,t)=>{try{return localStorage.setItem(s,t),!0}catch{return!1}},an=null,_s=null,qi=lf(af)==="1",sf=!1,hf=!1,gl={},wi=new Map;function vl(){if(!an){if(!hf)return null;let s=globalThis.AudioContext||globalThis.webkitAudioContext;if(!s)return null;an=new s,_s=an.createGain(),_s.gain.value=qi?0:1,_s.connect(an.destination)}if(an.state!=="running"&&!document.hidden&&an.resume().catch(()=>{}),globalThis.NMK_SOUNDS)for(let s in NMK_SOUNDS){let t=NMK_SOUNDS[s];t&&(NMK_SOUNDS[s]=null,an.decodeAudioData(of(t).buffer,e=>{gl[s]=e;let n=wi.get(s);n&&!n.src&&uf(s,n)},()=>{}))}return an}function uf(s,t){let e=an.createBufferSource(),n=an.createGain();e.buffer=gl[s],e.loop=t.loop,n.gain.value=t.volume,e.connect(n),n.connect(_s),e.start(),t.src=e,t.loop||(e.onended=()=>{wi.get(s)===t&&wi.delete(s)})}var ff={play(s,{volume:t=1,loop:e=!1}={}){if(!vl()&&!e)return;e&&ff.stop(s);let i={volume:t,loop:e,src:null};(e||!wi.get(s)?.loop)&&wi.set(s,i),gl[s]?uf(s,i):e||wi.delete(s)},stop(s){let t=wi.get(s);if(t){wi.delete(s);try{t.src?.stop()}catch{}}}},_o={},$p=s=>globalThis.NMK_ASSETS?.[s]?Promise.resolve():_o[s]||(_o[s]=new Promise((t,e)=>{let n=document.createElement("script");n.src=rf+s+".js",n.onload=()=>t(),n.onerror=()=>{delete _o[s],n.remove(),e(new Error("load "+s))},document.head.append(n)}));globalThis.pogl={asset:Zp,need:$p,audio:ff,load:async()=>{try{return JSON.parse(lf(nf))}catch{return null}},save:async s=>{cf(nf,JSON.stringify(s))}};var ml=document.getElementById("mute"),df=()=>{ml.textContent=qi?"Sound off":"Sound on",ml.setAttribute("aria-pressed",String(!qi))};ml.onclick=()=>{qi=!qi,cf(af,qi?"1":"0"),_s&&(_s.gain.value=qi?0:1),df()};df();document.addEventListener("visibilitychange",()=>{an&&(document.hidden?an.suspend():an.resume()).catch(()=>{})});for(let s of["pointerup","keydown"])addEventListener(s,()=>{hf=!0,vl()},!0);function pf(){if(sf)return;sf=!0;let s=document.createElement("script");s.src=rf+"sounds.js",s.onload=()=>{an&&vl()},document.head.append(s)}globalThis.__mkbot=(s=.5,t=1)=>{let e=0,n=t,i=()=>(n=n*16807%2147483647,n/2147483647);return(r,o)=>{if(r.state!=="play"||(e-=o,e>0))return;let a=()=>{e=s*(.7+i()*.6)};if(r.dark>0&&r.lit.some(d=>!d)||r.pool>.55)return r.act(),a();let l={},c={};for(let d of r.cs)if(d.st==="wait")for(let g of d.need)l[g]=(l[g]||0)+1;for(let d in l)c[d]=l[d];for(let d of r.shelf)d&&c[d.type]&&c[d.type]--;let h=r.shelf.findIndex(d=>d&&!d.new&&l[d.type]);if(h>=0)return r.serve(h),a();let u=r.shelf.every(Boolean);if(u){let d=r.shelf.findIndex(g=>g&&!g.new&&!l[g.type]);if(d>=0&&r.next>=r.guestL.length)return r.serve(d),a()}let f=null;for(let d of r.S){if(d.off)return r.cook(d,"item",0),a();let g=c[d.type]||0,v=d.advice(g+(g?1:0),g>0&&!u);if(v){let p=(g?2:1)+(d.cue?.(v[1])||0)*3+i();(!f||p>f.v)&&(f={s:d,a:v,v:p})}}if(f)return r.cook(f.s,...f.a),a();if(r.coins.length)return r.grab(r.coins[0]),a()}};var bo=new URLSearchParams(location.search);if(bo.has("show")){let s=+(bo.get("job")||3),t=+(bo.get("at")||46);document.documentElement.classList.add("show"),pogl.load=async()=>({v:1,job:s,money:6e4,best:0,daily:0,stars:Array(12).fill(0).map((a,l)=>l<s?3:0),learn:{bread:1,eomuk:1,tteok:1,jeon:1,kkochi:1,guksu:1,hotteok:1,sundae:1,serve:1,coin:1},up:{tent:1,bulbs:1,stool:1,plate:1}}),pogl.save=async()=>{},pogl.audio={play(){},stop(){}};for(let a of["pointerdown","pointerup","pointermove","click","keydown","keyup"])addEventListener(a,l=>{l.isTrusted&&(l.stopImmediatePropagation(),l.preventDefault())},!0);let e=document.getElementById("ui"),n=!1,i=null,r=!1;new MutationObserver(()=>{let a=e.querySelector('[data-id="start"]');a&&!n&&(n=!0,setTimeout(()=>a.click(),300)),n&&e.querySelector('.brief [data-id="ok"]')?.click()}).observe(e,{childList:!0,subtree:!0});let o=(bo.get("cam")||"0,1.5,0.96,0,1.14,-0.5").split(",").map(Number);globalThis.__show=a=>{i=a;let l=a.camera,c=l.lookAt;l.lookAt=function(...u){if(a.game.state!=="play")return c.apply(this,u);this.position.set(o[0],o[1],o[2]),c.call(this,o[3],o[4],o[5])};let h=globalThis.__mkbot(.45,7);i.bot=(u,f)=>{if(u.state==="play"){if(!r){r=!0;for(let d=0;d<t*30;d++)h(u,1/30),u.update(1/30)}h(u,f)}}}}var xh="169";var jp=0,mf=1,Jp=2;var Nd=1,yh=2,li=3,qn=0,Ze=1,Ye=2,Li=0,Bs=1,Gs=2,gf=3,vf=4,Oa=5,ts=100,Qp=101,t0=102,e0=103,n0=104,i0=200,Fa=201,s0=202,r0=203,tc=204,Ws=205,o0=206,a0=207,l0=208,c0=209,h0=210,u0=211,f0=212,d0=213,p0=214,ec=0,nc=1,ic=2,Xs=3,sc=4,rc=5,oc=6,ac=7,Dd=0,m0=1,g0=2,Ni=0,v0=1,x0=2,y0=3,_h=4,_0=5,b0=6,M0=7,xf="attached",w0="detached",Ud=300,qs=301,Ys=302,lc=303,cc=304,Ba=306,is=1e3,hi=1001,Or=1002,Ke=1003,bh=1004;var ks=1005;var ln=1006,Ir=1007;var Xn=1008;var fi=1009,kd=1010,Od=1011,Fr=1012,Mh=1013,ss=1014,Fn=1015,to=1016,wh=1017,Sh=1018,Ks=1020,Fd=35902,Bd=1021,zd=1022,wn=1023,Hd=1024,Vd=1025,zs=1026,Zs=1027,Eh=1028,Th=1029,Gd=1030,Ah=1031;var Rh=1033,Jo=33776,Qo=33777,ta=33778,ea=33779,hc=35840,uc=35841,fc=35842,dc=35843,pc=36196,mc=37492,gc=37496,vc=37808,xc=37809,yc=37810,_c=37811,bc=37812,Mc=37813,wc=37814,Sc=37815,Ec=37816,Tc=37817,Ac=37818,Rc=37819,Cc=37820,Ic=37821,na=36492,Pc=36494,Lc=36495,Wd=36283,Nc=36284,Dc=36285,Uc=36286;var $s=2300,js=2301,xl=2302,yf=2400,_f=2401,bf=2402,S0=2500;var Xd=0,za=1,eo=2,E0=3200,T0=3201;var qd=0,A0=1,Ii="",Pe="srgb",Ve="srgb-linear",Ch="display-p3",Ha="display-p3-linear",sa="linear",Me="srgb",ra="rec709",oa="p3";var bs=7680;var Mf=519,R0=512,C0=513,I0=514,Yd=515,P0=516,L0=517,N0=518,D0=519,kc=35044,Ih=35048;var wf="300 es",ui=2e3,aa=2001,Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sf=1234567,Pr=Math.PI/180,Js=180/Math.PI;function Sn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[s&255]+Xe[s>>8&255]+Xe[s>>16&255]+Xe[s>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function De(s,t,e){return Math.max(t,Math.min(e,s))}function Ph(s,t){return(s%t+t)%t}function U0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function k0(s,t,e){return s!==t?(e-s)/(t-s):0}function Lr(s,t,e){return(1-e)*s+e*t}function O0(s,t,e,n){return Lr(s,t,1-Math.exp(-e*n))}function F0(s,t=1){return t-Math.abs(Ph(s,t*2)-t)}function B0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function z0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function H0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function V0(s,t){return s+Math.random()*(t-s)}function G0(s){return s*(.5-Math.random())}function W0(s){s!==void 0&&(Sf=s);let t=Sf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function X0(s){return s*Pr}function q0(s){return s*Js}function Y0(s){return(s&s-1)===0&&s!==0}function K0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Z0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function $0(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function On(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function pe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Kd={DEG2RAD:Pr,RAD2DEG:Js,generateUUID:Sn,clamp:De,euclideanModulo:Ph,mapLinear:U0,inverseLerp:k0,lerp:Lr,damp:O0,pingpong:F0,smoothstep:B0,smootherstep:z0,randInt:H0,randFloat:V0,randFloatSpread:G0,seededRandom:W0,degToRad:X0,radToDeg:q0,isPowerOfTwo:Y0,ceilPowerOfTwo:K0,floorPowerOfTwo:Z0,setQuaternionFromProperEuler:$0,normalize:pe,denormalize:On},at=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=i[0],p=i[3],m=i[6],w=i[1],y=i[4],_=i[7],I=i[2],T=i[5],A=i[8];return r[0]=o*v+a*w+l*I,r[3]=o*p+a*y+l*T,r[6]=o*m+a*_+l*A,r[1]=c*v+h*w+u*I,r[4]=c*p+h*y+u*T,r[7]=c*m+h*_+u*A,r[2]=f*v+d*w+g*I,r[5]=f*p+d*y+g*T,r[8]=f*m+d*_+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yl.makeScale(t,e)),this}rotate(t){return this.premultiply(yl.makeRotation(-t)),this}translate(t,e){return this.premultiply(yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yl=new qt;function Zd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function j0(){let s=Br("canvas");return s.style.display="block",s}var Ef={};function ia(s){s in Ef||(Ef[s]=!0,console.warn(s))}function J0(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Q0(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function tm(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Tf=new qt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Af=new qt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),_r={[Ve]:{transfer:sa,primaries:ra,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[Pe]:{transfer:Me,primaries:ra,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Ha]:{transfer:sa,primaries:oa,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(Af),fromReference:s=>s.applyMatrix3(Tf)},[Ch]:{transfer:Me,primaries:oa,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(Af),fromReference:s=>s.applyMatrix3(Tf).convertLinearToSRGB()}},em=new Set([Ve,Ha]),re={enabled:!0,_workingColorSpace:Ve,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!em.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=_r[t].toReference,i=_r[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return _r[s].primaries},getTransfer:function(s){return s===Ii?sa:_r[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(_r[t].luminanceCoefficients)}};function Hs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _l(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ms,Oc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ms===void 0&&(Ms=Br("canvas")),Ms.width=t.width,Ms.height=t.height;let n=Ms.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ms}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Hs(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hs(e[n]/255)*255):e[n]=Hs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},nm=0,la=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Sn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(bl(i[o].image)):r.push(bl(i[o]))}else r=bl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function bl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Oc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var im=0,He=class s extends Di{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=hi,i=hi,r=ln,o=Xn,a=wn,l=fi,c=s.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Sn(),this.name="",this.source=new la(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ud)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case is:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case Or:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case is:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case Or:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=Ud;He.DEFAULT_ANISOTROPY=1;var $t=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(d+1)/2,I=(m+1)/2,T=(h+f)/4,A=(u+v)/4,L=(g+p)/4;return y>_&&y>I?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=T/n,r=A/n):_>I?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=T/i,r=L/i):I<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(I),n=A/r,i=L/r),this.set(n,i,r,e),this}let w=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(u-v)/w,this.z=(f-h)/w,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fc=class extends Di{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new $t(0,0,t,e),this.scissorTest=!1,this.viewport=new $t(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new He(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new la(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends Fc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ca=class extends He{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bc=class extends He{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let p=1-a,m=l*f+c*d+h*g+u*v,w=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let I=Math.sqrt(y),T=Math.atan2(I,m*w);p=Math.sin(p*T)/I,a=Math.sin(a*T)/I}let _=a*w;if(l=l*p+f*_,c=c*p+d*_,h=h*p+g*_,u=u*p+v*_,p===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ml.copy(this).projectOnVector(t),this.sub(Ml)}reflect(t){return this.sub(Ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ml=new C,Rf=new Qe,tn=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mo.copy(n.boundingBox)),Mo.applyMatrix4(t.matrixWorld),this.union(Mo)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(br),wo.subVectors(this.max,br),ws.subVectors(t.a,br),Ss.subVectors(t.b,br),Es.subVectors(t.c,br),Si.subVectors(Ss,ws),Ei.subVectors(Es,Ss),Yi.subVectors(ws,Es);let e=[0,-Si.z,Si.y,0,-Ei.z,Ei.y,0,-Yi.z,Yi.y,Si.z,0,-Si.x,Ei.z,0,-Ei.x,Yi.z,0,-Yi.x,-Si.y,Si.x,0,-Ei.y,Ei.x,0,-Yi.y,Yi.x,0];return!wl(e,ws,Ss,Es,wo)||(e=[1,0,0,0,1,0,0,0,1],!wl(e,ws,Ss,Es,wo))?!1:(So.crossVectors(Si,Ei),e=[So.x,So.y,So.z],wl(e,ws,Ss,Es,wo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ni=[new C,new C,new C,new C,new C,new C,new C,new C],Dn=new C,Mo=new tn,ws=new C,Ss=new C,Es=new C,Si=new C,Ei=new C,Yi=new C,br=new C,wo=new C,So=new C,Ki=new C;function wl(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ki.fromArray(s,r);let a=i.x*Math.abs(Ki.x)+i.y*Math.abs(Ki.y)+i.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var sm=new tn,Mr=new C,Sl=new C,vn=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mr.subVectors(t,this.center);let e=Mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Mr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mr.copy(t.center).add(Sl)),this.expandByPoint(Mr.copy(t.center).sub(Sl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ii=new C,El=new C,Eo=new C,Ti=new C,Tl=new C,To=new C,Al=new C,Qs=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){El.copy(t).add(e).multiplyScalar(.5),Eo.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(El);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Eo),a=Ti.dot(this.direction),l=-Ti.dot(Eo),c=Ti.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(El).addScaledVector(Eo,f),d}intersectSphere(t,e){ii.subVectors(t.center,this.origin);let n=ii.dot(this.direction),i=ii.dot(ii)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,i,r){Tl.subVectors(e,t),To.subVectors(n,t),Al.crossVectors(Tl,To);let o=this.direction.dot(Al),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,t);let l=a*this.direction.dot(To.crossVectors(Ti,To));if(l<0)return null;let c=a*this.direction.dot(Tl.cross(Ti));if(c<0||l+c>o)return null;let h=-a*Ti.dot(Al);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,f,d,g,v,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,f,d,g,v,p)}set(t,e,n,i,r,o,a,l,c,h,u,f,d,g,v,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),o=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rm,t,om)}lookAt(t,e,n){let i=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ai.crossVectors(n,mn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ai.crossVectors(n,mn)),Ai.normalize(),Ao.crossVectors(mn,Ai),i[0]=Ai.x,i[4]=Ao.x,i[8]=mn.x,i[1]=Ai.y,i[5]=Ao.y,i[9]=mn.y,i[2]=Ai.z,i[6]=Ao.z,i[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],p=n[10],m=n[14],w=n[3],y=n[7],_=n[11],I=n[15],T=i[0],A=i[4],L=i[8],z=i[12],b=i[1],S=i[5],H=i[9],F=i[13],B=i[2],J=i[6],N=i[10],j=i[14],q=i[3],dt=i[7],xt=i[11],vt=i[15];return r[0]=o*T+a*b+l*B+c*q,r[4]=o*A+a*S+l*J+c*dt,r[8]=o*L+a*H+l*N+c*xt,r[12]=o*z+a*F+l*j+c*vt,r[1]=h*T+u*b+f*B+d*q,r[5]=h*A+u*S+f*J+d*dt,r[9]=h*L+u*H+f*N+d*xt,r[13]=h*z+u*F+f*j+d*vt,r[2]=g*T+v*b+p*B+m*q,r[6]=g*A+v*S+p*J+m*dt,r[10]=g*L+v*H+p*N+m*xt,r[14]=g*z+v*F+p*j+m*vt,r[3]=w*T+y*b+_*B+I*q,r[7]=w*A+y*S+_*J+I*dt,r[11]=w*L+y*H+_*N+I*xt,r[15]=w*z+y*F+_*j+I*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+v*(+e*l*d-e*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+p*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],p=t[14],m=t[15],w=u*p*c-v*f*c+v*l*d-a*p*d-u*l*m+a*f*m,y=g*f*c-h*p*c-g*l*d+o*p*d+h*l*m-o*f*m,_=h*v*c-g*u*c+g*a*d-o*v*d-h*a*m+o*u*m,I=g*u*l-h*v*l-g*a*f+o*v*f+h*a*p-o*u*p,T=e*w+n*y+i*_+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=w*A,t[1]=(v*f*r-u*p*r-v*i*d+n*p*d+u*i*m-n*f*m)*A,t[2]=(a*p*r-v*l*r+v*i*c-n*p*c-a*i*m+n*l*m)*A,t[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*A,t[4]=y*A,t[5]=(h*p*r-g*f*r+g*i*d-e*p*d-h*i*m+e*f*m)*A,t[6]=(g*l*r-o*p*r-g*i*c+e*p*c+o*i*m-e*l*m)*A,t[7]=(o*f*r-h*l*r+h*i*c-e*f*c-o*i*d+e*l*d)*A,t[8]=_*A,t[9]=(g*u*r-h*v*r-g*n*d+e*v*d+h*n*m-e*u*m)*A,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*m+e*a*m)*A,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*A,t[12]=I*A,t[13]=(h*v*i-g*u*i+g*n*f-e*v*f-h*n*p+e*u*p)*A,t[14]=(g*a*i-o*v*i-g*n*l+e*v*l+o*n*p-e*a*p)*A,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*A,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,v=o*h,p=o*u,m=a*u,w=l*c,y=l*h,_=l*u,I=n.x,T=n.y,A=n.z;return i[0]=(1-(v+m))*I,i[1]=(d+_)*I,i[2]=(g-y)*I,i[3]=0,i[4]=(d-_)*T,i[5]=(1-(f+m))*T,i[6]=(p+w)*T,i[7]=0,i[8]=(g+y)*A,i[9]=(p-w)*A,i[10]=(1-(f+v))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Ts.set(i[0],i[1],i[2]).length(),o=Ts.set(i[4],i[5],i[6]).length(),a=Ts.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Un.copy(this);let c=1/r,h=1/o,u=1/a;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,e.setFromRotationMatrix(Un),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ui){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),d,g;if(a===ui)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===aa)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ui){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),f=(e+t)*c,d=(n+i)*h,g,v;if(a===ui)g=(o+r)*u,v=-2*u;else if(a===aa)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ts=new C,Un=new Ot,rm=new C(0,0,0),om=new C(1,1,1),Ai=new C,Ao=new C,mn=new C,Cf=new Ot,If=new Qe,En=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-De(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(De(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return If.setFromEuler(this),this.setFromQuaternion(If,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},am=0,Pf=new C,As=new Qe,si=new Ot,Ro=new C,wr=new C,lm=new C,cm=new Qe,Lf=new C(1,0,0),Nf=new C(0,1,0),Df=new C(0,0,1),Uf={type:"added"},hm={type:"removed"},Rs={type:"childadded",child:null},Rl={type:"childremoved",child:null},ve=class s extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new C,e=new En,n=new Qe,i=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ot},normalMatrix:{value:new qt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(Lf,t)}rotateY(t){return this.rotateOnAxis(Nf,t)}rotateZ(t){return this.rotateOnAxis(Df,t)}translateOnAxis(t,e){return Pf.copy(t).applyQuaternion(this.quaternion),this.position.add(Pf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lf,t)}translateY(t){return this.translateOnAxis(Nf,t)}translateZ(t){return this.translateOnAxis(Df,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ro.copy(t):Ro.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(wr,Ro,this.up):si.lookAt(Ro,wr,this.up),this.quaternion.setFromRotationMatrix(si),i&&(si.extractRotation(i.matrixWorld),As.setFromRotationMatrix(si),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uf),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hm),Rl.child=t,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uf),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,lm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,cm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ve.DEFAULT_UP=new C(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new C,ri=new C,Cl=new C,oi=new C,Cs=new C,Is=new C,kf=new C,Il=new C,Pl=new C,Ll=new C,Nl=new $t,Dl=new $t,Ul=new $t,es=class s{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),kn.subVectors(t,e),i.cross(kn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){kn.subVectors(i,e),ri.subVectors(n,e),Cl.subVectors(t,e);let o=kn.dot(kn),a=kn.dot(ri),l=kn.dot(Cl),c=ri.dot(ri),h=ri.dot(Cl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Nl.setScalar(0),Dl.setScalar(0),Ul.setScalar(0),Nl.fromBufferAttribute(t,e),Dl.fromBufferAttribute(t,n),Ul.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Nl,r.x),o.addScaledVector(Dl,r.y),o.addScaledVector(Ul,r.z),o}static isFrontFacing(t,e,n,i){return kn.subVectors(n,e),ri.subVectors(t,e),kn.cross(ri).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),kn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Cs.subVectors(i,n),Is.subVectors(r,n),Il.subVectors(t,n);let l=Cs.dot(Il),c=Is.dot(Il);if(l<=0&&c<=0)return e.copy(n);Pl.subVectors(t,i);let h=Cs.dot(Pl),u=Is.dot(Pl);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Cs,o);Ll.subVectors(t,r);let d=Cs.dot(Ll),g=Is.dot(Ll);if(g>=0&&d<=g)return e.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Is,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return kf.subVectors(r,i),a=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(kf,a);let m=1/(p+v+f);return o=v*m,a=f*m,e.copy(n).addScaledVector(Cs,o).addScaledVector(Is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Co={h:0,s:0,l:0};function kl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=re.workingColorSpace){if(t=Ph(t,1),e=De(e,0,1),n=De(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=kl(o,r,t+1/3),this.g=kl(o,r,t),this.b=kl(o,r,t-1/3)}return re.toWorkingColorSpace(this,i),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=$d[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}copyLinearToSRGB(t){return this.r=_l(t.r),this.g=_l(t.g),this.b=_l(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return re.fromWorkingColorSpace(qe.copy(this),t),Math.round(De(qe.r*255,0,255))*65536+Math.round(De(qe.g*255,0,255))*256+Math.round(De(qe.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(qe.copy(this),e);let n=qe.r,i=qe.g,r=qe.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=Pe){re.fromWorkingColorSpace(qe.copy(this),t);let e=qe.r,n=qe.g,i=qe.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(Co);let n=Lr(Ri.h,Co.h,e),i=Lr(Ri.s,Co.s,e),r=Lr(Ri.l,Co.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new Ut;Ut.NAMES=$d;var um=0,xn=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Sn(),this.name="",this.type="Material",this.blending=Bs,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=Ws,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ws&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Tn=class extends xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Dd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new C,Io=new at,ge=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kc,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=On(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kc&&(t.usage=this.usage),t}};var tr=class extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ua=class extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Dt=class extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},fm=0,Mn=new Ot,Ol=new ve,Ps=new C,gn=new tn,Sr=new tn,ze=new C,oe=class s extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Sn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zd(t)?ua:tr)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return Ol.lookAt(t),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Dt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Sr.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(gn.min,Sr.min),gn.expandByPoint(ze),ze.addVectors(gn.max,Sr.max),gn.expandByPoint(ze)):(gn.expandByPoint(Sr.min),gn.expandByPoint(Sr.max))}gn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ze.fromBufferAttribute(a,c),l&&(Ps.fromBufferAttribute(t,c),ze.add(Ps)),i=Math.max(i,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new C,l[L]=new C;let c=new C,h=new C,u=new C,f=new at,d=new at,g=new at,v=new C,p=new C;function m(L,z,b){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,z),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,z),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let S=1/(d.x*g.y-g.x*d.y);isFinite(S)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(S),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(S),a[L].add(v),a[z].add(v),a[b].add(v),l[L].add(p),l[z].add(p),l[b].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,z=w.length;L<z;++L){let b=w[L],S=b.start,H=b.count;for(let F=S,B=S+H;F<B;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new C,_=new C,I=new C,T=new C;function A(L){I.fromBufferAttribute(i,L),T.copy(I);let z=a[L];y.copy(z),y.sub(I.multiplyScalar(I.dot(z))).normalize(),_.crossVectors(T,z);let S=_.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,S)}for(let L=0,z=w.length;L<z;++L){let b=w[L],S=b.start,H=b.count;for(let F=S,B=S+H;F<B;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new ge(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Of=new Ot,Zi=new Qs,Po=new vn,Ff=new C,Lo=new C,No=new C,Do=new C,Fl=new C,Uo=new C,Bf=new C,ko=new C,Yt=class extends ve{constructor(t=new oe,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Uo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Fl.fromBufferAttribute(u,t),o?Uo.addScaledVector(Fl,h):Uo.addScaledVector(Fl.sub(e),h))}e.add(Uo)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(Po.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Po,Ff)===null||Zi.origin.distanceToSquared(Ff)>(t.far-t.near)**2))&&(Of.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(Of),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=o[p.materialIndex],w=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let _=w,I=y;_<I;_+=3){let T=a.getX(_),A=a.getX(_+1),L=a.getX(_+2);i=Oo(this,m,t,n,c,h,u,T,A,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let w=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);i=Oo(this,o,t,n,c,h,u,w,y,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=o[p.materialIndex],w=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let _=w,I=y;_<I;_+=3){let T=_,A=_+1,L=_+2;i=Oo(this,m,t,n,c,h,u,T,A,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let w=p,y=p+1,_=p+2;i=Oo(this,o,t,n,c,h,u,w,y,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function dm(s,t,e,n,i,r,o,a){let l;if(t.side===Ze?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===qn,a),l===null)return null;ko.copy(a),ko.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ko);return c<e.near||c>e.far?null:{distance:c,point:ko.clone(),object:s}}function Oo(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Lo),s.getVertexPosition(l,No),s.getVertexPosition(c,Do);let h=dm(s,t,e,n,Lo,No,Do,Bf);if(h){let u=new C;es.getBarycoord(Bf,Lo,No,Do,u),i&&(h.uv=es.getInterpolatedAttribute(i,a,l,c,u,new at)),r&&(h.uv1=es.getInterpolatedAttribute(r,a,l,c,u,new at)),o&&(h.normal=es.getInterpolatedAttribute(o,a,l,c,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new C,materialIndex:0};es.getNormal(Lo,No,Do,f.normal),h.face=f,h.barycoord=u}return h}var pi=class s extends oe{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(u,2));function g(v,p,m,w,y,_,I,T,A,L,z){let b=_/A,S=I/L,H=_/2,F=I/2,B=T/2,J=A+1,N=L+1,j=0,q=0,dt=new C;for(let xt=0;xt<N;xt++){let vt=xt*S-F;for(let Qt=0;Qt<J;Qt++){let ee=Qt*b-H;dt[v]=ee*w,dt[p]=vt*y,dt[m]=B,c.push(dt.x,dt.y,dt.z),dt[v]=0,dt[p]=0,dt[m]=T>0?1:-1,h.push(dt.x,dt.y,dt.z),u.push(Qt/A),u.push(1-xt/L),j+=1}}for(let xt=0;xt<L;xt++)for(let vt=0;vt<A;vt++){let Qt=f+vt+J*xt,ee=f+vt+J*(xt+1),K=f+(vt+1)+J*(xt+1),st=f+(vt+1)+J*xt;l.push(Qt,ee,st),l.push(ee,K,st),q+=6}a.addGroup(d,q,z),d+=q,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function er(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Je(s){let t={};for(let e=0;e<s.length;e++){let n=er(s[e]);for(let i in n)t[i]=n[i]}return t}function pm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function jd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var mm={clone:er,merge:Je},gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gm,this.fragmentShader=vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=pm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},fa=class extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=ui}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ci=new C,zf=new at,Hf=new at,Ue=class extends fa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,zf,Hf),e.subVectors(Hf,zf)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ls=-90,Ns=1,zc=class extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ue(Ls,Ns,t,e);i.layers=this.layers,this.add(i);let r=new Ue(Ls,Ns,t,e);r.layers=this.layers,this.add(r);let o=new Ue(Ls,Ns,t,e);o.layers=this.layers,this.add(o);let a=new Ue(Ls,Ns,t,e);a.layers=this.layers,this.add(a);let l=new Ue(Ls,Ns,t,e);l.layers=this.layers,this.add(l);let c=new Ue(Ls,Ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ui)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},da=class extends He{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:qs,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hc=class extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new da(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new pi(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:Li});r.uniforms.tEquirect.value=e;let o=new Yt(i,r),a=e.minFilter;return e.minFilter===Xn&&(e.minFilter=ln),new zc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Bl=new C,xm=new C,ym=new qt,ci=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Bl.subVectors(n,e).cross(xm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Bl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ym.getNormalMatrix(t),i=this.coplanarPoint(Bl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$i=new vn,Fo=new C,zr=class{constructor(t=new ci,e=new ci,n=new ci,i=new ci,r=new ci,o=new ci){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ui){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],v=i[10],p=i[11],m=i[12],w=i[13],y=i[14],_=i[15];if(n[0].setComponents(l-r,f-c,p-d,_-m).normalize(),n[1].setComponents(l+r,f+c,p+d,_+m).normalize(),n[2].setComponents(l+o,f+h,p+g,_+w).normalize(),n[3].setComponents(l-o,f-h,p-g,_-w).normalize(),n[4].setComponents(l-a,f-u,p-v,_-y).normalize(),e===ui)n[5].setComponents(l+a,f+u,p+v,_+y).normalize();else if(e===aa)n[5].setComponents(a,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){return $i.center.set(0,0,0),$i.radius=.7071067811865476,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Fo.x=i.normal.x>0?t.max.x:t.min.x,Fo.y=i.normal.y>0?t.max.y:t.min.y,Fo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Jd(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function _m(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var en=class s extends oe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let w=m*f-o;for(let y=0;y<c;y++){let _=y*u-r;g.push(_,-w,0),v.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){let y=w+c*m,_=w+c*(m+1),I=w+1+c*(m+1),T=w+1+c*m;d.push(y,_,T),d.push(_,I,T)}this.setIndex(d),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(v,3)),this.setAttribute("uv",new Dt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mm=`#ifdef USE_ALPHAHASH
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
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Am=`#ifdef USE_AOMAP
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
#endif`,Rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cm=`#ifdef USE_BATCHING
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
#endif`,Im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dm=`#ifdef USE_IRIDESCENCE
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
#endif`,Um=`#ifdef USE_BUMPMAP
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wm=`#define PI 3.141592653589793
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
} // validated`,Xm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qm=`vec3 transformedNormal = objectNormal;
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
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jm=`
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
}`,Qm=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lg=`#ifdef USE_GRADIENTMAP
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
}`,cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fg=`uniform bool receiveShadow;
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
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xg=`PhysicalMaterial material;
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
#endif`,yg=`struct PhysicalMaterial {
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
}`,_g=`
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ig=`#if defined( USE_POINTS_UV )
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
#endif`,Pg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`#ifdef USE_MORPHTARGETS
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
#endif`,Og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gg=`#ifdef USE_NORMALMAP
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
#endif`,Wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ev=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rv=`float getShadowMask() {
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
}`,ov=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,av=`#ifdef USE_SKINNING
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
#endif`,lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cv=`#ifdef USE_SKINNING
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
#endif`,hv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pv=`#ifdef USE_TRANSMISSION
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
#endif`,mv=`#ifdef USE_TRANSMISSION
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_v=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bv=`uniform sampler2D t2D;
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tv=`#include <common>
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
}`,Av=`#if DEPTH_PACKING == 3200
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
}`,Rv=`#define DISTANCE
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
}`,Cv=`#define DISTANCE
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`uniform float scale;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Uv=`uniform vec3 diffuse;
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
}`,kv=`#define LAMBERT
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
}`,Ov=`#define LAMBERT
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
}`,Fv=`#define MATCAP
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
}`,Bv=`#define MATCAP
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
}`,zv=`#define NORMAL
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
}`,Hv=`#define NORMAL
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
}`,Vv=`#define PHONG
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
}`,Gv=`#define PHONG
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
}`,Wv=`#define STANDARD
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
}`,Xv=`#define STANDARD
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
}`,qv=`#define TOON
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
}`,Yv=`#define TOON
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
}`,Kv=`uniform float size;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,$v=`#include <common>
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
}`,jv=`uniform vec3 color;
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
}`,Jv=`uniform float rotation;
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
}`,Qv=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:bm,alphahash_pars_fragment:Mm,alphamap_fragment:wm,alphamap_pars_fragment:Sm,alphatest_fragment:Em,alphatest_pars_fragment:Tm,aomap_fragment:Am,aomap_pars_fragment:Rm,batching_pars_vertex:Cm,batching_vertex:Im,begin_vertex:Pm,beginnormal_vertex:Lm,bsdfs:Nm,iridescence_fragment:Dm,bumpmap_pars_fragment:Um,clipping_planes_fragment:km,clipping_planes_pars_fragment:Om,clipping_planes_pars_vertex:Fm,clipping_planes_vertex:Bm,color_fragment:zm,color_pars_fragment:Hm,color_pars_vertex:Vm,color_vertex:Gm,common:Wm,cube_uv_reflection_fragment:Xm,defaultnormal_vertex:qm,displacementmap_pars_vertex:Ym,displacementmap_vertex:Km,emissivemap_fragment:Zm,emissivemap_pars_fragment:$m,colorspace_fragment:jm,colorspace_pars_fragment:Jm,envmap_fragment:Qm,envmap_common_pars_fragment:tg,envmap_pars_fragment:eg,envmap_pars_vertex:ng,envmap_physical_pars_fragment:dg,envmap_vertex:ig,fog_vertex:sg,fog_pars_vertex:rg,fog_fragment:og,fog_pars_fragment:ag,gradientmap_pars_fragment:lg,lightmap_pars_fragment:cg,lights_lambert_fragment:hg,lights_lambert_pars_fragment:ug,lights_pars_begin:fg,lights_toon_fragment:pg,lights_toon_pars_fragment:mg,lights_phong_fragment:gg,lights_phong_pars_fragment:vg,lights_physical_fragment:xg,lights_physical_pars_fragment:yg,lights_fragment_begin:_g,lights_fragment_maps:bg,lights_fragment_end:Mg,logdepthbuf_fragment:wg,logdepthbuf_pars_fragment:Sg,logdepthbuf_pars_vertex:Eg,logdepthbuf_vertex:Tg,map_fragment:Ag,map_pars_fragment:Rg,map_particle_fragment:Cg,map_particle_pars_fragment:Ig,metalnessmap_fragment:Pg,metalnessmap_pars_fragment:Lg,morphinstance_vertex:Ng,morphcolor_vertex:Dg,morphnormal_vertex:Ug,morphtarget_pars_vertex:kg,morphtarget_vertex:Og,normal_fragment_begin:Fg,normal_fragment_maps:Bg,normal_pars_fragment:zg,normal_pars_vertex:Hg,normal_vertex:Vg,normalmap_pars_fragment:Gg,clearcoat_normal_fragment_begin:Wg,clearcoat_normal_fragment_maps:Xg,clearcoat_pars_fragment:qg,iridescence_pars_fragment:Yg,opaque_fragment:Kg,packing:Zg,premultiplied_alpha_fragment:$g,project_vertex:jg,dithering_fragment:Jg,dithering_pars_fragment:Qg,roughnessmap_fragment:tv,roughnessmap_pars_fragment:ev,shadowmap_pars_fragment:nv,shadowmap_pars_vertex:iv,shadowmap_vertex:sv,shadowmask_pars_fragment:rv,skinbase_vertex:ov,skinning_pars_vertex:av,skinning_vertex:lv,skinnormal_vertex:cv,specularmap_fragment:hv,specularmap_pars_fragment:uv,tonemapping_fragment:fv,tonemapping_pars_fragment:dv,transmission_fragment:pv,transmission_pars_fragment:mv,uv_pars_fragment:gv,uv_pars_vertex:vv,uv_vertex:xv,worldpos_vertex:yv,background_vert:_v,background_frag:bv,backgroundCube_vert:Mv,backgroundCube_frag:wv,cube_vert:Sv,cube_frag:Ev,depth_vert:Tv,depth_frag:Av,distanceRGBA_vert:Rv,distanceRGBA_frag:Cv,equirect_vert:Iv,equirect_frag:Pv,linedashed_vert:Lv,linedashed_frag:Nv,meshbasic_vert:Dv,meshbasic_frag:Uv,meshlambert_vert:kv,meshlambert_frag:Ov,meshmatcap_vert:Fv,meshmatcap_frag:Bv,meshnormal_vert:zv,meshnormal_frag:Hv,meshphong_vert:Vv,meshphong_frag:Gv,meshphysical_vert:Wv,meshphysical_frag:Xv,meshtoon_vert:qv,meshtoon_frag:Yv,points_vert:Kv,points_frag:Zv,shadow_vert:$v,shadow_frag:jv,sprite_vert:Jv,sprite_frag:Qv},pt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Wn={basic:{uniforms:Je([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Je([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Je([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Je([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Je([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Je([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Je([pt.points,pt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Je([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Je([pt.common,pt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Je([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Je([pt.sprite,pt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Je([pt.common,pt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Je([pt.lights,pt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Wn.physical={uniforms:Je([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Bo={r:0,b:0,g:0},ji=new En,tx=new Ot;function ex(s,t,e,n,i,r,o){let a=new Ut(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?e:t).get(y)),y}function v(w){let y=!1,_=g(w);_===null?m(a,l):_&&_.isColor&&(m(_,1),y=!0);let I=s.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(w,y){let _=g(y);_&&(_.isCubeTexture||_.mapping===Ba)?(h===void 0&&(h=new Yt(new pi(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:er(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ji.copy(y.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tx.makeRotationFromEuler(ji)),h.material.toneMapped=re.getTransfer(_.colorSpace)!==Me,(u!==_||f!==_.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Yt(new en(2,2),new ke({name:"BackgroundMaterial",uniforms:er(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=re.getTransfer(_.colorSpace)!==Me,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,y){w.getRGB(Bo,jd(s)),n.buffers.color.setClear(Bo.r,Bo.g,Bo.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(a,l)},render:v,addToRenderList:p}}function nx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(b,S,H,F,B){let J=!1,N=u(F,H,S);r!==N&&(r=N,c(r.object)),J=d(b,F,H,B),J&&g(b,F,H,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,_(b,S,H,F),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,S,H){let F=H.wireframe===!0,B=n[b.id];B===void 0&&(B={},n[b.id]=B);let J=B[S.id];J===void 0&&(J={},B[S.id]=J);let N=J[F];return N===void 0&&(N=f(l()),J[F]=N),N}function f(b){let S=[],H=[],F=[];for(let B=0;B<e;B++)S[B]=0,H[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:H,attributeDivisors:F,object:b,attributes:{},index:null}}function d(b,S,H,F){let B=r.attributes,J=S.attributes,N=0,j=H.getAttributes();for(let q in j)if(j[q].location>=0){let xt=B[q],vt=J[q];if(vt===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(vt=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(vt=b.instanceColor)),xt===void 0||xt.attribute!==vt||vt&&xt.data!==vt.data)return!0;N++}return r.attributesNum!==N||r.index!==F}function g(b,S,H,F){let B={},J=S.attributes,N=0,j=H.getAttributes();for(let q in j)if(j[q].location>=0){let xt=J[q];xt===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(xt=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(xt=b.instanceColor));let vt={};vt.attribute=xt,xt&&xt.data&&(vt.data=xt.data),B[q]=vt,N++}r.attributes=B,r.attributesNum=N,r.index=F}function v(){let b=r.newAttributes;for(let S=0,H=b.length;S<H;S++)b[S]=0}function p(b){m(b,0)}function m(b,S){let H=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;H[b]=1,F[b]===0&&(s.enableVertexAttribArray(b),F[b]=1),B[b]!==S&&(s.vertexAttribDivisor(b,S),B[b]=S)}function w(){let b=r.newAttributes,S=r.enabledAttributes;for(let H=0,F=S.length;H<F;H++)S[H]!==b[H]&&(s.disableVertexAttribArray(H),S[H]=0)}function y(b,S,H,F,B,J,N){N===!0?s.vertexAttribIPointer(b,S,H,B,J):s.vertexAttribPointer(b,S,H,F,B,J)}function _(b,S,H,F){v();let B=F.attributes,J=H.getAttributes(),N=S.defaultAttributeValues;for(let j in J){let q=J[j];if(q.location>=0){let dt=B[j];if(dt===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(dt=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(dt=b.instanceColor)),dt!==void 0){let xt=dt.normalized,vt=dt.itemSize,Qt=t.get(dt);if(Qt===void 0)continue;let ee=Qt.buffer,K=Qt.type,st=Qt.bytesPerElement,St=K===s.INT||K===s.UNSIGNED_INT||dt.gpuType===Mh;if(dt.isInterleavedBufferAttribute){let ft=dt.data,Ft=ft.stride,kt=dt.offset;if(ft.isInstancedInterleavedBuffer){for(let Vt=0;Vt<q.locationSize;Vt++)m(q.location+Vt,ft.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Vt=0;Vt<q.locationSize;Vt++)p(q.location+Vt);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let Vt=0;Vt<q.locationSize;Vt++)y(q.location+Vt,vt/q.locationSize,K,xt,Ft*st,(kt+vt/q.locationSize*Vt)*st,St)}else{if(dt.isInstancedBufferAttribute){for(let ft=0;ft<q.locationSize;ft++)m(q.location+ft,dt.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let ft=0;ft<q.locationSize;ft++)p(q.location+ft);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let ft=0;ft<q.locationSize;ft++)y(q.location+ft,vt/q.locationSize,K,xt,vt*st,vt/q.locationSize*ft*st,St)}}else if(N!==void 0){let xt=N[j];if(xt!==void 0)switch(xt.length){case 2:s.vertexAttrib2fv(q.location,xt);break;case 3:s.vertexAttrib3fv(q.location,xt);break;case 4:s.vertexAttrib4fv(q.location,xt);break;default:s.vertexAttrib1fv(q.location,xt)}}}}w()}function I(){L();for(let b in n){let S=n[b];for(let H in S){let F=S[H];for(let B in F)h(F[B].object),delete F[B];delete S[H]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let S=n[b.id];for(let H in S){let F=S[H];for(let B in F)h(F[B].object),delete F[B];delete S[H]}delete n[b.id]}function A(b){for(let S in n){let H=n[S];if(H[b.id]===void 0)continue;let F=H[b.id];for(let B in F)h(F[B].object),delete F[B];delete H[b.id]}}function L(){z(),o=!0,r!==i&&(r=i,c(r.object))}function z(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:z,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:p,disableUnusedAttributes:w}}function ix(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v];for(let v=0;v<f.length;v++)e.update(g,n,f[v])}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function sx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==wn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let L=A===to&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==fi&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Fn&&!L)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){let A=t.get("EXT_clip_control");A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT)}let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:I,maxSamples:T}}function rx(s){let t=this,e=null,n=0,i=!1,r=!1,o=new ci,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{let w=r?0:n,y=w*4,_=m.clippingState||null;l.value=_,_=h(g,f,y,d);for(let I=0;I!==y;++I)_[I]=e[I];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=d+v*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,_=d;y!==v;++y,_+=4)o.copy(u[y]).applyMatrix4(w,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function ox(s){let t=new WeakMap;function e(o,a){return a===lc?o.mapping=qs:a===cc&&(o.mapping=Ys),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===lc||a===cc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Hc(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var nr=class extends fa{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Os=4,Vf=[.125,.215,.35,.446,.526,.582],ns=20,zl=new nr,Gf=new Ut,Hl=null,Vl=0,Gl=0,Wl=!1,Qi=(1+Math.sqrt(5))/2,Ds=1/Qi,Wf=[new C(-Qi,Ds,0),new C(Qi,Ds,0),new C(-Ds,0,Qi),new C(Ds,0,Qi),new C(0,Qi,-Ds),new C(0,Qi,Ds),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],ir=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Hl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Hl,Vl,Gl),this._renderer.xr.enabled=Wl,t.scissorTest=!1,zo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qs||t.mapping===Ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:to,format:wn,colorSpace:Ve,depthBuffer:!1},i=Xf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ax(r)),this._blurMaterial=lx(r,t,e)}return i}_compileMaterial(t){let e=new Yt(this._lodPlanes[0],t);this._renderer.compile(e,zl)}_sceneToCubeUV(t,e,n,i){let a=new Ue(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Gf),h.toneMapping=Ni,h.autoClear=!1;let d=new Tn({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),g=new Yt(new pi,d),v=!1,p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,v=!0):(d.color.copy(Gf),v=!0);for(let m=0;m<6;m++){let w=m%3;w===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):w===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let y=this._cubeSize;zo(i,w*y,m>2?y:0,y,y),h.setRenderTarget(i),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===qs||t.mapping===Ys;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Yt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;zo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,zl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wf[(i-r-1)%Wf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Yt(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ns-1),v=r/g,p=isFinite(r)?1+Math.floor(h*v):ns;p>ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ns}`);let m=[],w=0;for(let A=0;A<ns;++A){let L=A/v,z=Math.exp(-L*L/2);m.push(z),A===0?w+=z:A<p&&(w+=2*z)}for(let A=0;A<m.length;A++)m[A]=m[A]/w;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let _=this._sizeLods[i],I=3*_*(i>y-Os?i-y+Os:0),T=4*(this._cubeSize-_);zo(e,I,T,3*_,2*_),l.setRenderTarget(e),l.render(u,zl)}};function ax(s){let t=[],e=[],n=[],i=s,r=s-Os+1+Vf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Os?l=Vf[o-s+Os-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,p=2,m=1,w=new Float32Array(v*g*d),y=new Float32Array(p*g*d),_=new Float32Array(m*g*d);for(let T=0;T<d;T++){let A=T%3*2/3-1,L=T>2?0:-1,z=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];w.set(z,v*g*T),y.set(f,p*g*T);let b=[T,T,T,T,T,T];_.set(b,m*g*T)}let I=new oe;I.setAttribute("position",new ge(w,v)),I.setAttribute("uv",new ge(y,p)),I.setAttribute("faceIndex",new ge(_,m)),t.push(I),i>Os&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xf(s,t,e){let n=new di(s,t,e);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function lx(s,t,e){let n=new Float32Array(ns),i=new C(0,1,0);return new ke({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function qf(){return new ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Yf(){return new ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Lh(){return`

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
	`}function cx(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===lc||l===cc,h=l===qs||l===Ys;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ir(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new ir(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function hx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ia("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ux(s,t,e,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)t.remove(v[p])}f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let v=d[g];for(let p=0,m=v.length;p<m;p++)t.update(v[p],s.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let w=d.array;v=d.version;for(let y=0,_=w.length;y<_;y+=3){let I=w[y+0],T=w[y+1],A=w[y+2];f.push(I,T,T,A,A,I)}}else if(g!==void 0){let w=g.array;v=g.version;for(let y=0,_=w.length/3-1;y<_;y+=3){let I=y+0,T=y+1,A=y+2;f.push(I,T,T,A,A,I)}}else return;let p=new(Zd(f)?ua:tr)(f,1);p.version=v;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function fx(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function u(f,d,g,v){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let m=0;for(let w=0;w<g;w++)m+=d[w];for(let w=0;w<v.length;w++)e.update(m,n,v[w])}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function dx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function px(s,t,e){let n=new WeakMap,i=new $t;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let z=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",z)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let _=a.attributes.position.count*y,I=1;_>t.maxTextureSize&&(I=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*I*4*u),A=new ca(T,_,I,u);A.type=Fn,A.needsUpdate=!0;let L=y*4;for(let b=0;b<u;b++){let S=p[b],H=m[b],F=w[b],B=_*I*4*b;for(let J=0;J<S.count;J++){let N=J*L;d===!0&&(i.fromBufferAttribute(S,J),T[B+N+0]=i.x,T[B+N+1]=i.y,T[B+N+2]=i.z,T[B+N+3]=0),g===!0&&(i.fromBufferAttribute(H,J),T[B+N+4]=i.x,T[B+N+5]=i.y,T[B+N+6]=i.z,T[B+N+7]=0),v===!0&&(i.fromBufferAttribute(F,J),T[B+N+8]=i.x,T[B+N+9]=i.y,T[B+N+10]=i.z,T[B+N+11]=F.itemSize===4?i.w:1)}}f={count:u,texture:A,size:new at(_,I)},n.set(a,f),a.addEventListener("dispose",z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function mx(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var pa=class extends He{constructor(t,e,n,i,r,o,a,l,c,h=zs){if(h!==zs&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===zs&&(n=ss),n===void 0&&h===Zs&&(n=Ks),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ke,this.minFilter=l!==void 0?l:Ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Qd=new He,Kf=new pa(1,1),tp=new ca,ep=new Bc,np=new da,Zf=[],$f=[],jf=new Float32Array(16),Jf=new Float32Array(9),Qf=new Float32Array(4);function gr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Zf[i];if(r===void 0&&(r=new Float32Array(i),Zf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Oe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Fe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Va(s,t){let e=$f[t];e===void 0&&(e=new Int32Array(t),$f[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function gx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function vx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2fv(this.addr,t),Fe(e,t)}}function xx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;s.uniform3fv(this.addr,t),Fe(e,t)}}function yx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4fv(this.addr,t),Fe(e,t)}}function _x(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;Qf.set(n),s.uniformMatrix2fv(this.addr,!1,Qf),Fe(e,n)}}function bx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;Jf.set(n),s.uniformMatrix3fv(this.addr,!1,Jf),Fe(e,n)}}function Mx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;jf.set(n),s.uniformMatrix4fv(this.addr,!1,jf),Fe(e,n)}}function wx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Sx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2iv(this.addr,t),Fe(e,t)}}function Ex(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3iv(this.addr,t),Fe(e,t)}}function Tx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4iv(this.addr,t),Fe(e,t)}}function Ax(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Rx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2uiv(this.addr,t),Fe(e,t)}}function Cx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3uiv(this.addr,t),Fe(e,t)}}function Ix(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4uiv(this.addr,t),Fe(e,t)}}function Px(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Kf.compareFunction=Yd,r=Kf):r=Qd,e.setTexture2D(t||r,i)}function Lx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ep,i)}function Nx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||np,i)}function Dx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||tp,i)}function Ux(s){switch(s){case 5126:return gx;case 35664:return vx;case 35665:return xx;case 35666:return yx;case 35674:return _x;case 35675:return bx;case 35676:return Mx;case 5124:case 35670:return wx;case 35667:case 35671:return Sx;case 35668:case 35672:return Ex;case 35669:case 35673:return Tx;case 5125:return Ax;case 36294:return Rx;case 36295:return Cx;case 36296:return Ix;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Dx}}function kx(s,t){s.uniform1fv(this.addr,t)}function Ox(s,t){let e=gr(t,this.size,2);s.uniform2fv(this.addr,e)}function Fx(s,t){let e=gr(t,this.size,3);s.uniform3fv(this.addr,e)}function Bx(s,t){let e=gr(t,this.size,4);s.uniform4fv(this.addr,e)}function zx(s,t){let e=gr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Hx(s,t){let e=gr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Vx(s,t){let e=gr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Gx(s,t){s.uniform1iv(this.addr,t)}function Wx(s,t){s.uniform2iv(this.addr,t)}function Xx(s,t){s.uniform3iv(this.addr,t)}function qx(s,t){s.uniform4iv(this.addr,t)}function Yx(s,t){s.uniform1uiv(this.addr,t)}function Kx(s,t){s.uniform2uiv(this.addr,t)}function Zx(s,t){s.uniform3uiv(this.addr,t)}function $x(s,t){s.uniform4uiv(this.addr,t)}function jx(s,t,e){let n=this.cache,i=t.length,r=Va(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Qd,r[o])}function Jx(s,t,e){let n=this.cache,i=t.length,r=Va(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||ep,r[o])}function Qx(s,t,e){let n=this.cache,i=t.length,r=Va(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||np,r[o])}function ty(s,t,e){let n=this.cache,i=t.length,r=Va(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||tp,r[o])}function ey(s){switch(s){case 5126:return kx;case 35664:return Ox;case 35665:return Fx;case 35666:return Bx;case 35674:return zx;case 35675:return Hx;case 35676:return Vx;case 5124:case 35670:return Gx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return Kx;case 36295:return Zx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return ty}}var Vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ux(e.type)}},Gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ey(e.type)}},Wc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Xl=/(\w+)(\])?(\[|\.)?/g;function td(s,t){s.seq.push(t),s.map[t.id]=t}function ny(s,t,e){let n=s.name,i=n.length;for(Xl.lastIndex=0;;){let r=Xl.exec(n),o=Xl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){td(e,c===void 0?new Vc(a,s,t):new Gc(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Wc(a),td(e,u)),e=u}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);ny(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function ed(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var iy=37297,sy=0;function ry(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function oy(s){let t=re.getPrimaries(re.workingColorSpace),e=re.getPrimaries(s),n;switch(t===e?n="":t===oa&&e===ra?n="LinearDisplayP3ToLinearSRGB":t===ra&&e===oa&&(n="LinearSRGBToLinearDisplayP3"),s){case Ve:case Ha:return[n,"LinearTransferOETF"];case Pe:case Ch:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function nd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+ry(s.getShaderSource(t),o)}else return i}function ay(s,t){let e=oy(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function ly(s,t){let e;switch(t){case v0:e="Linear";break;case x0:e="Reinhard";break;case y0:e="Cineon";break;case _h:e="ACESFilmic";break;case b0:e="AgX";break;case M0:e="Neutral";break;case _0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ho=new C;function cy(){re.getLuminanceCoefficients(Ho);let s=Ho.x.toFixed(4),t=Ho.y.toFixed(4),e=Ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function uy(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fy(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Cr(s){return s!==""}function id(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(s){return s.replace(dy,my)}var py=new Map;function my(s,t){let e=Zt[t];if(e===void 0){let n=py.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Xc(e)}var gy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rd(s){return s.replace(gy,vy)}function vy(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function od(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function xy(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Nd?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===yh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function yy(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case qs:case Ys:t="ENVMAP_TYPE_CUBE";break;case Ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _y(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ys:t="ENVMAP_MODE_REFRACTION";break}return t}function by(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Dd:t="ENVMAP_BLENDING_MULTIPLY";break;case m0:t="ENVMAP_BLENDING_MIX";break;case g0:t="ENVMAP_BLENDING_ADD";break}return t}function My(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function wy(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=xy(e),c=yy(e),h=_y(e),u=by(e),f=My(e),d=hy(e),g=uy(r),v=i.createProgram(),p,m,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cr).join(`
`),m.length>0&&(m+=`
`)):(p=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),m=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Ni?ly("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,ay("linearToOutputTexel",e.outputColorSpace),cy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cr).join(`
`)),o=Xc(o),o=id(o,e),o=sd(o,e),a=Xc(a),a=id(a,e),a=sd(a,e),o=rd(o),a=rd(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=w+p+o,_=w+m+a,I=ed(i,i.VERTEX_SHADER,y),T=ed(i,i.FRAGMENT_SHADER,_);i.attachShader(v,I),i.attachShader(v,T),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(S){if(s.debug.checkShaderErrors){let H=i.getProgramInfoLog(v).trim(),F=i.getShaderInfoLog(I).trim(),B=i.getShaderInfoLog(T).trim(),J=!0,N=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(J=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,I,T);else{let j=nd(i,I,"vertex"),q=nd(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+H+`
`+j+`
`+q)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(F===""||B==="")&&(N=!1);N&&(S.diagnostics={runnable:J,programLog:H,vertexShader:{log:F,prefix:p},fragmentShader:{log:B,prefix:m}})}i.deleteShader(I),i.deleteShader(T),L=new Vs(i,v),z=fy(i,v)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let z;this.getAttributes=function(){return z===void 0&&A(this),z};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(v,iy)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sy++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=T,this}var Sy=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yc(t),e.set(t,n)),n}},Yc=class{constructor(t){this.id=Sy++,this.code=t,this.usedTimes=0}};function Ey(s,t,e,n,i,r,o){let a=new ha,l=new qc,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.reverseDepthBuffer,d=i.vertexTextures,g=i.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,H,F,B){let J=F.fog,N=B.geometry,j=b.isMeshStandardMaterial?F.environment:null,q=(b.isMeshStandardMaterial?e:t).get(b.envMap||j),dt=q&&q.mapping===Ba?q.image.height:null,xt=v[b.type];b.precision!==null&&(g=i.getMaxPrecision(b.precision),g!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));let vt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Qt=vt!==void 0?vt.length:0,ee=0;N.morphAttributes.position!==void 0&&(ee=1),N.morphAttributes.normal!==void 0&&(ee=2),N.morphAttributes.color!==void 0&&(ee=3);let K,st,St,ft;if(xt){let on=Wn[xt];K=on.vertexShader,st=on.fragmentShader}else K=b.vertexShader,st=b.fragmentShader,l.update(b),St=l.getVertexShaderID(b),ft=l.getFragmentShaderID(b);let Ft=s.getRenderTarget(),kt=B.isInstancedMesh===!0,Vt=B.isBatchedMesh===!0,Kt=!!b.map,$=!!b.matcap,R=!!q,ut=!!b.aoMap,ht=!!b.lightMap,nt=!!b.bumpMap,lt=!!b.normalMap,It=!!b.displacementMap,yt=!!b.emissiveMap,M=!!b.metalnessMap,x=!!b.roughnessMap,P=b.anisotropy>0,O=b.clearcoat>0,G=b.dispersion>0,W=b.iridescence>0,et=b.sheen>0,Q=b.transmission>0,ot=P&&!!b.anisotropyMap,Tt=O&&!!b.clearcoatMap,rt=O&&!!b.clearcoatNormalMap,Et=O&&!!b.clearcoatRoughnessMap,Gt=W&&!!b.iridescenceMap,Wt=W&&!!b.iridescenceThicknessMap,At=et&&!!b.sheenColorMap,ie=et&&!!b.sheenRoughnessMap,Xt=!!b.specularMap,xe=!!b.specularColorMap,D=!!b.specularIntensityMap,Mt=Q&&!!b.transmissionMap,Y=Q&&!!b.thicknessMap,tt=!!b.gradientMap,_t=!!b.alphaMap,wt=b.alphaTest>0,se=!!b.alphaHash,Ce=!!b.extensions,rn=Ni;b.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(rn=s.toneMapping);let ce={shaderID:xt,shaderType:b.type,shaderName:b.name,vertexShader:K,fragmentShader:st,defines:b.defines,customVertexShaderID:St,customFragmentShaderID:ft,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:Vt,batchingColor:Vt&&B._colorsTexture!==null,instancing:kt,instancingColor:kt&&B.instanceColor!==null,instancingMorph:kt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Ft===null?s.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:Ve,alphaToCoverage:!!b.alphaToCoverage,map:Kt,matcap:$,envMap:R,envMapMode:R&&q.mapping,envMapCubeUVHeight:dt,aoMap:ut,lightMap:ht,bumpMap:nt,normalMap:lt,displacementMap:d&&It,emissiveMap:yt,normalMapObjectSpace:lt&&b.normalMapType===A0,normalMapTangentSpace:lt&&b.normalMapType===qd,metalnessMap:M,roughnessMap:x,anisotropy:P,anisotropyMap:ot,clearcoat:O,clearcoatMap:Tt,clearcoatNormalMap:rt,clearcoatRoughnessMap:Et,dispersion:G,iridescence:W,iridescenceMap:Gt,iridescenceThicknessMap:Wt,sheen:et,sheenColorMap:At,sheenRoughnessMap:ie,specularMap:Xt,specularColorMap:xe,specularIntensityMap:D,transmission:Q,transmissionMap:Mt,thicknessMap:Y,gradientMap:tt,opaque:b.transparent===!1&&b.blending===Bs&&b.alphaToCoverage===!1,alphaMap:_t,alphaTest:wt,alphaHash:se,combine:b.combine,mapUv:Kt&&p(b.map.channel),aoMapUv:ut&&p(b.aoMap.channel),lightMapUv:ht&&p(b.lightMap.channel),bumpMapUv:nt&&p(b.bumpMap.channel),normalMapUv:lt&&p(b.normalMap.channel),displacementMapUv:It&&p(b.displacementMap.channel),emissiveMapUv:yt&&p(b.emissiveMap.channel),metalnessMapUv:M&&p(b.metalnessMap.channel),roughnessMapUv:x&&p(b.roughnessMap.channel),anisotropyMapUv:ot&&p(b.anisotropyMap.channel),clearcoatMapUv:Tt&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:rt&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&p(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:At&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(b.sheenRoughnessMap.channel),specularMapUv:Xt&&p(b.specularMap.channel),specularColorMapUv:xe&&p(b.specularColorMap.channel),specularIntensityMapUv:D&&p(b.specularIntensityMap.channel),transmissionMapUv:Mt&&p(b.transmissionMap.channel),thicknessMapUv:Y&&p(b.thicknessMap.channel),alphaMapUv:_t&&p(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(lt||P),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!N.attributes.uv&&(Kt||_t),fog:!!J,useFog:b.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:f,skinning:B.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Qt,morphTextureStride:ee,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&H.length>0,shadowMapType:s.shadowMap.type,toneMapping:rn,decodeVideoTexture:Kt&&b.map.isVideoTexture===!0&&re.getTransfer(b.map.colorSpace)===Me,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ye,flipSided:b.side===Ze,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ce&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&b.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ce.vertexUv1s=c.has(1),ce.vertexUv2s=c.has(2),ce.vertexUv3s=c.has(3),c.clear(),ce}function w(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let H in b.defines)S.push(H),S.push(b.defines[H]);return b.isRawShaderMaterial===!1&&(y(S,b),_(S,b),S.push(s.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function _(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.alphaToCoverage&&a.enable(20),b.push(a.mask)}function I(b){let S=v[b.type],H;if(S){let F=Wn[S];H=mm.clone(F.uniforms)}else H=b.uniforms;return H}function T(b,S){let H;for(let F=0,B=h.length;F<B;F++){let J=h[F];if(J.cacheKey===S){H=J,++H.usedTimes;break}}return H===void 0&&(H=new wy(s,S,b,r),h.push(H)),H}function A(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function L(b){l.remove(b)}function z(){l.dispose()}return{getParameters:m,getProgramCacheKey:w,getUniforms:I,acquireProgram:T,releaseProgram:A,releaseShaderCache:L,programs:h,dispose:z}}function Ty(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Ay(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function ad(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ld(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,g,v,p){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},s[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),t++,m}function a(u,f,d,g,v,p){let m=o(u,f,d,g,v,p);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function l(u,f,d,g,v,p){let m=o(u,f,d,g,v,p);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||Ay),n.length>1&&n.sort(f||ad),i.length>1&&i.sort(f||ad)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Ry(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new ld,s.set(n,[o])):i>=r.length?(o=new ld,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Cy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Ut};break;case"SpotLight":e={position:new C,direction:new C,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function Iy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Py=0;function Ly(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ny(s){let t=new Cy,e=Iy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let i=new C,r=new Ot,o=new Ot;function a(c){let h=0,u=0,f=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,w=0,y=0,_=0,I=0,T=0,A=0;c.sort(Ly);for(let z=0,b=c.length;z<b;z++){let S=c[z],H=S.color,F=S.intensity,B=S.distance,J=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=H.r*F,u+=H.g*F,f+=H.b*F;else if(S.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(S.sh.coefficients[N],F);A++}else if(S.isDirectionalLight){let N=t.get(S);if(N.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let j=S.shadow,q=e.get(S);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=J,n.directionalShadowMatrix[d]=S.shadow.matrix,w++}n.directional[d]=N,d++}else if(S.isSpotLight){let N=t.get(S);N.position.setFromMatrixPosition(S.matrixWorld),N.color.copy(H).multiplyScalar(F),N.distance=B,N.coneCos=Math.cos(S.angle),N.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),N.decay=S.decay,n.spot[v]=N;let j=S.shadow;if(S.map&&(n.spotLightMap[I]=S.map,I++,j.updateMatrices(S),S.castShadow&&T++),n.spotLightMatrix[v]=j.matrix,S.castShadow){let q=e.get(S);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=J,_++}v++}else if(S.isRectAreaLight){let N=t.get(S);N.color.copy(H).multiplyScalar(F),N.halfWidth.set(S.width*.5,0,0),N.halfHeight.set(0,S.height*.5,0),n.rectArea[p]=N,p++}else if(S.isPointLight){let N=t.get(S);if(N.color.copy(S.color).multiplyScalar(S.intensity),N.distance=S.distance,N.decay=S.decay,S.castShadow){let j=S.shadow,q=e.get(S);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,q.shadowCameraNear=j.camera.near,q.shadowCameraFar=j.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=S.shadow.matrix,y++}n.point[g]=N,g++}else if(S.isHemisphereLight){let N=t.get(S);N.skyColor.copy(S.color).multiplyScalar(F),N.groundColor.copy(S.groundColor).multiplyScalar(F),n.hemi[m]=N,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==p||L.hemiLength!==m||L.numDirectionalShadows!==w||L.numPointShadows!==y||L.numSpotShadows!==_||L.numSpotMaps!==I||L.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+I-T,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,L.directionalLength=d,L.pointLength=g,L.spotLength=v,L.rectAreaLength=p,L.hemiLength=m,L.numDirectionalShadows=w,L.numPointShadows=y,L.numSpotShadows=_,L.numSpotMaps=I,L.numLightProbes=A,n.version=Py++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,p=h.matrixWorldInverse;for(let m=0,w=c.length;m<w;m++){let y=c[m];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),d++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function cd(s){let t=new Ny(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Dy(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new cd(s),t.set(i,[a])):r>=o.length?(a=new cd(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Kc=class extends xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=E0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zc=class extends xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ky=`uniform sampler2D shadow_pass;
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
}`;function Oy(s,t,e){let n=new zr,i=new at,r=new at,o=new $t,a=new Kc({depthPacking:T0}),l=new Zc,c={},h=e.maxTextureSize,u={[qn]:Ze,[Ze]:qn,[Ye]:Ye},f=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Uy,fragmentShader:ky}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new oe;g.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Yt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nd;let m=this.type;this.render=function(T,A,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let z=s.getRenderTarget(),b=s.getActiveCubeFace(),S=s.getActiveMipmapLevel(),H=s.state;H.setBlending(Li),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let F=m!==li&&this.type===li,B=m===li&&this.type!==li;for(let J=0,N=T.length;J<N;J++){let j=T[J],q=j.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let dt=q.getFrameExtents();if(i.multiply(dt),r.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/dt.x),i.x=r.x*dt.x,q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/dt.y),i.y=r.y*dt.y,q.mapSize.y=r.y)),q.map===null||F===!0||B===!0){let vt=this.type!==li?{minFilter:Ke,magFilter:Ke}:{};q.map!==null&&q.map.dispose(),q.map=new di(i.x,i.y,vt),q.map.texture.name=j.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();let xt=q.getViewportCount();for(let vt=0;vt<xt;vt++){let Qt=q.getViewport(vt);o.set(r.x*Qt.x,r.y*Qt.y,r.x*Qt.z,r.y*Qt.w),H.viewport(o),q.updateMatrices(j,vt),n=q.getFrustum(),_(A,L,q.camera,j,this.type)}q.isPointLightShadow!==!0&&this.type===li&&w(q,L),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(z,b,S)};function w(T,A){let L=t.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new di(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(A,null,L,f,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(A,null,L,d,v,null)}function y(T,A,L,z){let b=null,S=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(S!==void 0)b=S;else if(b=L.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let H=b.uuid,F=A.uuid,B=c[H];B===void 0&&(B={},c[H]=B);let J=B[F];J===void 0&&(J=b.clone(),B[F]=J,A.addEventListener("dispose",I)),b=J}if(b.visible=A.visible,b.wireframe=A.wireframe,z===li?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let H=s.properties.get(b);H.light=L}return b}function _(T,A,L,z,b){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===li)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let F=t.update(T),B=T.material;if(Array.isArray(B)){let J=F.groups;for(let N=0,j=J.length;N<j;N++){let q=J[N],dt=B[q.materialIndex];if(dt&&dt.visible){let xt=y(T,dt,z,b);T.onBeforeShadow(s,T,A,L,F,xt,q),s.renderBufferDirect(L,null,F,xt,T,q),T.onAfterShadow(s,T,A,L,F,xt,q)}}}else if(B.visible){let J=y(T,B,z,b);T.onBeforeShadow(s,T,A,L,F,J,null),s.renderBufferDirect(L,null,F,J,T,null),T.onAfterShadow(s,T,A,L,F,J,null)}}let H=T.children;for(let F=0,B=H.length;F<B;F++)_(H[F],A,L,z,b)}function I(T){T.target.removeEventListener("dispose",I);for(let L in c){let z=c[L],b=T.target.uuid;b in z&&(z[b].dispose(),delete z[b])}}}var Fy={[ec]:nc,[ic]:oc,[sc]:ac,[Xs]:rc,[nc]:ec,[oc]:ic,[ac]:sc,[rc]:Xs};function By(s){function t(){let D=!1,Mt=new $t,Y=null,tt=new $t(0,0,0,0);return{setMask:function(_t){Y!==_t&&!D&&(s.colorMask(_t,_t,_t,_t),Y=_t)},setLocked:function(_t){D=_t},setClear:function(_t,wt,se,Ce,rn){rn===!0&&(_t*=Ce,wt*=Ce,se*=Ce),Mt.set(_t,wt,se,Ce),tt.equals(Mt)===!1&&(s.clearColor(_t,wt,se,Ce),tt.copy(Mt))},reset:function(){D=!1,Y=null,tt.set(-1,0,0,0)}}}function e(){let D=!1,Mt=!1,Y=null,tt=null,_t=null;return{setReversed:function(wt){Mt=wt},setTest:function(wt){wt?St(s.DEPTH_TEST):ft(s.DEPTH_TEST)},setMask:function(wt){Y!==wt&&!D&&(s.depthMask(wt),Y=wt)},setFunc:function(wt){if(Mt&&(wt=Fy[wt]),tt!==wt){switch(wt){case ec:s.depthFunc(s.NEVER);break;case nc:s.depthFunc(s.ALWAYS);break;case ic:s.depthFunc(s.LESS);break;case Xs:s.depthFunc(s.LEQUAL);break;case sc:s.depthFunc(s.EQUAL);break;case rc:s.depthFunc(s.GEQUAL);break;case oc:s.depthFunc(s.GREATER);break;case ac:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}tt=wt}},setLocked:function(wt){D=wt},setClear:function(wt){_t!==wt&&(s.clearDepth(wt),_t=wt)},reset:function(){D=!1,Y=null,tt=null,_t=null}}}function n(){let D=!1,Mt=null,Y=null,tt=null,_t=null,wt=null,se=null,Ce=null,rn=null;return{setTest:function(ce){D||(ce?St(s.STENCIL_TEST):ft(s.STENCIL_TEST))},setMask:function(ce){Mt!==ce&&!D&&(s.stencilMask(ce),Mt=ce)},setFunc:function(ce,on,ei){(Y!==ce||tt!==on||_t!==ei)&&(s.stencilFunc(ce,on,ei),Y=ce,tt=on,_t=ei)},setOp:function(ce,on,ei){(wt!==ce||se!==on||Ce!==ei)&&(s.stencilOp(ce,on,ei),wt=ce,se=on,Ce=ei)},setLocked:function(ce){D=ce},setClear:function(ce){rn!==ce&&(s.clearStencil(ce),rn=ce)},reset:function(){D=!1,Mt=null,Y=null,tt=null,_t=null,wt=null,se=null,Ce=null,rn=null}}}let i=new t,r=new e,o=new n,a=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,f=[],d=null,g=!1,v=null,p=null,m=null,w=null,y=null,_=null,I=null,T=new Ut(0,0,0),A=0,L=!1,z=null,b=null,S=null,H=null,F=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,N=0,j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(j)[1]),J=N>=1):j.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),J=N>=2);let q=null,dt={},xt=s.getParameter(s.SCISSOR_BOX),vt=s.getParameter(s.VIEWPORT),Qt=new $t().fromArray(xt),ee=new $t().fromArray(vt);function K(D,Mt,Y,tt){let _t=new Uint8Array(4),wt=s.createTexture();s.bindTexture(D,wt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let se=0;se<Y;se++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(Mt,0,s.RGBA,1,1,tt,0,s.RGBA,s.UNSIGNED_BYTE,_t):s.texImage2D(Mt+se,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_t);return wt}let st={};st[s.TEXTURE_2D]=K(s.TEXTURE_2D,s.TEXTURE_2D,1),st[s.TEXTURE_CUBE_MAP]=K(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[s.TEXTURE_2D_ARRAY]=K(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),st[s.TEXTURE_3D]=K(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),St(s.DEPTH_TEST),r.setFunc(Xs),ht(!1),nt(mf),St(s.CULL_FACE),R(Li);function St(D){c[D]!==!0&&(s.enable(D),c[D]=!0)}function ft(D){c[D]!==!1&&(s.disable(D),c[D]=!1)}function Ft(D,Mt){return h[D]!==Mt?(s.bindFramebuffer(D,Mt),h[D]=Mt,D===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=Mt),D===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=Mt),!0):!1}function kt(D,Mt){let Y=f,tt=!1;if(D){Y=u.get(Mt),Y===void 0&&(Y=[],u.set(Mt,Y));let _t=D.textures;if(Y.length!==_t.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let wt=0,se=_t.length;wt<se;wt++)Y[wt]=s.COLOR_ATTACHMENT0+wt;Y.length=_t.length,tt=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,tt=!0);tt&&s.drawBuffers(Y)}function Vt(D){return d!==D?(s.useProgram(D),d=D,!0):!1}let Kt={[ts]:s.FUNC_ADD,[Qp]:s.FUNC_SUBTRACT,[t0]:s.FUNC_REVERSE_SUBTRACT};Kt[e0]=s.MIN,Kt[n0]=s.MAX;let $={[i0]:s.ZERO,[Fa]:s.ONE,[s0]:s.SRC_COLOR,[tc]:s.SRC_ALPHA,[h0]:s.SRC_ALPHA_SATURATE,[l0]:s.DST_COLOR,[o0]:s.DST_ALPHA,[r0]:s.ONE_MINUS_SRC_COLOR,[Ws]:s.ONE_MINUS_SRC_ALPHA,[c0]:s.ONE_MINUS_DST_COLOR,[a0]:s.ONE_MINUS_DST_ALPHA,[u0]:s.CONSTANT_COLOR,[f0]:s.ONE_MINUS_CONSTANT_COLOR,[d0]:s.CONSTANT_ALPHA,[p0]:s.ONE_MINUS_CONSTANT_ALPHA};function R(D,Mt,Y,tt,_t,wt,se,Ce,rn,ce){if(D===Li){g===!0&&(ft(s.BLEND),g=!1);return}if(g===!1&&(St(s.BLEND),g=!0),D!==Oa){if(D!==v||ce!==L){if((p!==ts||y!==ts)&&(s.blendEquation(s.FUNC_ADD),p=ts,y=ts),ce)switch(D){case Bs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gs:s.blendFunc(s.ONE,s.ONE);break;case gf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case vf:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Bs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case gf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case vf:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}m=null,w=null,_=null,I=null,T.set(0,0,0),A=0,v=D,L=ce}return}_t=_t||Mt,wt=wt||Y,se=se||tt,(Mt!==p||_t!==y)&&(s.blendEquationSeparate(Kt[Mt],Kt[_t]),p=Mt,y=_t),(Y!==m||tt!==w||wt!==_||se!==I)&&(s.blendFuncSeparate($[Y],$[tt],$[wt],$[se]),m=Y,w=tt,_=wt,I=se),(Ce.equals(T)===!1||rn!==A)&&(s.blendColor(Ce.r,Ce.g,Ce.b,rn),T.copy(Ce),A=rn),v=D,L=!1}function ut(D,Mt){D.side===Ye?ft(s.CULL_FACE):St(s.CULL_FACE);let Y=D.side===Ze;Mt&&(Y=!Y),ht(Y),D.blending===Bs&&D.transparent===!1?R(Li):R(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),i.setMask(D.colorWrite);let tt=D.stencilWrite;o.setTest(tt),tt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),It(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?St(s.SAMPLE_ALPHA_TO_COVERAGE):ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function ht(D){z!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),z=D)}function nt(D){D!==jp?(St(s.CULL_FACE),D!==b&&(D===mf?s.cullFace(s.BACK):D===Jp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ft(s.CULL_FACE),b=D}function lt(D){D!==S&&(J&&s.lineWidth(D),S=D)}function It(D,Mt,Y){D?(St(s.POLYGON_OFFSET_FILL),(H!==Mt||F!==Y)&&(s.polygonOffset(Mt,Y),H=Mt,F=Y)):ft(s.POLYGON_OFFSET_FILL)}function yt(D){D?St(s.SCISSOR_TEST):ft(s.SCISSOR_TEST)}function M(D){D===void 0&&(D=s.TEXTURE0+B-1),q!==D&&(s.activeTexture(D),q=D)}function x(D,Mt,Y){Y===void 0&&(q===null?Y=s.TEXTURE0+B-1:Y=q);let tt=dt[Y];tt===void 0&&(tt={type:void 0,texture:void 0},dt[Y]=tt),(tt.type!==D||tt.texture!==Mt)&&(q!==Y&&(s.activeTexture(Y),q=Y),s.bindTexture(D,Mt||st[D]),tt.type=D,tt.texture=Mt)}function P(){let D=dt[q];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function O(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function G(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function W(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ot(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Et(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Gt(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Wt(D){Qt.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Qt.copy(D))}function At(D){ee.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),ee.copy(D))}function ie(D,Mt){let Y=l.get(Mt);Y===void 0&&(Y=new WeakMap,l.set(Mt,Y));let tt=Y.get(D);tt===void 0&&(tt=s.getUniformBlockIndex(Mt,D.name),Y.set(D,tt))}function Xt(D,Mt){let tt=l.get(Mt).get(D);a.get(Mt)!==tt&&(s.uniformBlockBinding(Mt,tt,D.__bindingPointIndex),a.set(Mt,tt))}function xe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},q=null,dt={},h={},u=new WeakMap,f=[],d=null,g=!1,v=null,p=null,m=null,w=null,y=null,_=null,I=null,T=new Ut(0,0,0),A=0,L=!1,z=null,b=null,S=null,H=null,F=null,Qt.set(0,0,s.canvas.width,s.canvas.height),ee.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),o.reset()}return{buffers:{color:i,depth:r,stencil:o},enable:St,disable:ft,bindFramebuffer:Ft,drawBuffers:kt,useProgram:Vt,setBlending:R,setMaterial:ut,setFlipSided:ht,setCullFace:nt,setLineWidth:lt,setPolygonOffset:It,setScissorTest:yt,activeTexture:M,bindTexture:x,unbindTexture:P,compressedTexImage2D:O,compressedTexImage3D:G,texImage2D:Et,texImage3D:Gt,updateUBOMapping:ie,uniformBlockBinding:Xt,texStorage2D:Tt,texStorage3D:rt,texSubImage2D:W,texSubImage3D:et,compressedTexSubImage2D:Q,compressedTexSubImage3D:ot,scissor:Wt,viewport:At,reset:xe}}function hd(s,t,e,n){let i=zy(n);switch(e){case Bd:return s*t;case Hd:return s*t;case Vd:return s*t*2;case Eh:return s*t/i.components*i.byteLength;case Th:return s*t/i.components*i.byteLength;case Gd:return s*t*2/i.components*i.byteLength;case Ah:return s*t*2/i.components*i.byteLength;case zd:return s*t*3/i.components*i.byteLength;case wn:return s*t*4/i.components*i.byteLength;case Rh:return s*t*4/i.components*i.byteLength;case Jo:case Qo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ta:case ea:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case uc:case dc:return Math.max(s,16)*Math.max(t,8)/4;case hc:case fc:return Math.max(s,8)*Math.max(t,8)/2;case pc:case mc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case gc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case yc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case _c:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case bc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case wc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case na:case Pc:case Lc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Wd:case Nc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Dc:case Uc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zy(s){switch(s){case fi:case kd:return{byteLength:1,components:1};case Fr:case Od:case to:return{byteLength:2,components:1};case wh:case Sh:return{byteLength:2,components:4};case ss:case Mh:case Fn:return{byteLength:4,components:1};case Fd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Hy(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,x){return d?new OffscreenCanvas(M,x):Br("canvas")}function v(M,x,P){let O=1,G=yt(M);if((G.width>P||G.height>P)&&(O=P/Math.max(G.width,G.height)),O<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let W=Math.floor(O*G.width),et=Math.floor(O*G.height);u===void 0&&(u=g(W,et));let Q=x?g(W,et):u;return Q.width=W,Q.height=et,Q.getContext("2d").drawImage(M,0,0,W,et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+W+"x"+et+")."),Q}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),M;return M}function p(M){return M.generateMipmaps&&M.minFilter!==Ke&&M.minFilter!==ln}function m(M){s.generateMipmap(M)}function w(M,x,P,O,G=!1){if(M!==null){if(s[M]!==void 0)return s[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let W=x;if(x===s.RED&&(P===s.FLOAT&&(W=s.R32F),P===s.HALF_FLOAT&&(W=s.R16F),P===s.UNSIGNED_BYTE&&(W=s.R8)),x===s.RED_INTEGER&&(P===s.UNSIGNED_BYTE&&(W=s.R8UI),P===s.UNSIGNED_SHORT&&(W=s.R16UI),P===s.UNSIGNED_INT&&(W=s.R32UI),P===s.BYTE&&(W=s.R8I),P===s.SHORT&&(W=s.R16I),P===s.INT&&(W=s.R32I)),x===s.RG&&(P===s.FLOAT&&(W=s.RG32F),P===s.HALF_FLOAT&&(W=s.RG16F),P===s.UNSIGNED_BYTE&&(W=s.RG8)),x===s.RG_INTEGER&&(P===s.UNSIGNED_BYTE&&(W=s.RG8UI),P===s.UNSIGNED_SHORT&&(W=s.RG16UI),P===s.UNSIGNED_INT&&(W=s.RG32UI),P===s.BYTE&&(W=s.RG8I),P===s.SHORT&&(W=s.RG16I),P===s.INT&&(W=s.RG32I)),x===s.RGB_INTEGER&&(P===s.UNSIGNED_BYTE&&(W=s.RGB8UI),P===s.UNSIGNED_SHORT&&(W=s.RGB16UI),P===s.UNSIGNED_INT&&(W=s.RGB32UI),P===s.BYTE&&(W=s.RGB8I),P===s.SHORT&&(W=s.RGB16I),P===s.INT&&(W=s.RGB32I)),x===s.RGBA_INTEGER&&(P===s.UNSIGNED_BYTE&&(W=s.RGBA8UI),P===s.UNSIGNED_SHORT&&(W=s.RGBA16UI),P===s.UNSIGNED_INT&&(W=s.RGBA32UI),P===s.BYTE&&(W=s.RGBA8I),P===s.SHORT&&(W=s.RGBA16I),P===s.INT&&(W=s.RGBA32I)),x===s.RGB&&P===s.UNSIGNED_INT_5_9_9_9_REV&&(W=s.RGB9_E5),x===s.RGBA){let et=G?sa:re.getTransfer(O);P===s.FLOAT&&(W=s.RGBA32F),P===s.HALF_FLOAT&&(W=s.RGBA16F),P===s.UNSIGNED_BYTE&&(W=et===Me?s.SRGB8_ALPHA8:s.RGBA8),P===s.UNSIGNED_SHORT_4_4_4_4&&(W=s.RGBA4),P===s.UNSIGNED_SHORT_5_5_5_1&&(W=s.RGB5_A1)}return(W===s.R16F||W===s.R32F||W===s.RG16F||W===s.RG32F||W===s.RGBA16F||W===s.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function y(M,x){let P;return M?x===null||x===ss||x===Ks?P=s.DEPTH24_STENCIL8:x===Fn?P=s.DEPTH32F_STENCIL8:x===Fr&&(P=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ss||x===Ks?P=s.DEPTH_COMPONENT24:x===Fn?P=s.DEPTH_COMPONENT32F:x===Fr&&(P=s.DEPTH_COMPONENT16),P}function _(M,x){return p(M)===!0||M.isFramebufferTexture&&M.minFilter!==Ke&&M.minFilter!==ln?Math.log2(Math.max(x.width,x.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?x.mipmaps.length:1}function I(M){let x=M.target;x.removeEventListener("dispose",I),A(x),x.isVideoTexture&&h.delete(x)}function T(M){let x=M.target;x.removeEventListener("dispose",T),z(x)}function A(M){let x=n.get(M);if(x.__webglInit===void 0)return;let P=M.source,O=f.get(P);if(O){let G=O[x.__cacheKey];G.usedTimes--,G.usedTimes===0&&L(M),Object.keys(O).length===0&&f.delete(P)}n.remove(M)}function L(M){let x=n.get(M);s.deleteTexture(x.__webglTexture);let P=M.source,O=f.get(P);delete O[x.__cacheKey],o.memory.textures--}function z(M){let x=n.get(M);if(M.depthTexture&&M.depthTexture.dispose(),M.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(x.__webglFramebuffer[O]))for(let G=0;G<x.__webglFramebuffer[O].length;G++)s.deleteFramebuffer(x.__webglFramebuffer[O][G]);else s.deleteFramebuffer(x.__webglFramebuffer[O]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[O])}else{if(Array.isArray(x.__webglFramebuffer))for(let O=0;O<x.__webglFramebuffer.length;O++)s.deleteFramebuffer(x.__webglFramebuffer[O]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let O=0;O<x.__webglColorRenderbuffer.length;O++)x.__webglColorRenderbuffer[O]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[O]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let P=M.textures;for(let O=0,G=P.length;O<G;O++){let W=n.get(P[O]);W.__webglTexture&&(s.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(P[O])}n.remove(M)}let b=0;function S(){b=0}function H(){let M=b;return M>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+i.maxTextures),b+=1,M}function F(M){let x=[];return x.push(M.wrapS),x.push(M.wrapT),x.push(M.wrapR||0),x.push(M.magFilter),x.push(M.minFilter),x.push(M.anisotropy),x.push(M.internalFormat),x.push(M.format),x.push(M.type),x.push(M.generateMipmaps),x.push(M.premultiplyAlpha),x.push(M.flipY),x.push(M.unpackAlignment),x.push(M.colorSpace),x.join()}function B(M,x){let P=n.get(M);if(M.isVideoTexture&&lt(M),M.isRenderTargetTexture===!1&&M.version>0&&P.__version!==M.version){let O=M.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(P,M,x);return}}e.bindTexture(s.TEXTURE_2D,P.__webglTexture,s.TEXTURE0+x)}function J(M,x){let P=n.get(M);if(M.version>0&&P.__version!==M.version){ee(P,M,x);return}e.bindTexture(s.TEXTURE_2D_ARRAY,P.__webglTexture,s.TEXTURE0+x)}function N(M,x){let P=n.get(M);if(M.version>0&&P.__version!==M.version){ee(P,M,x);return}e.bindTexture(s.TEXTURE_3D,P.__webglTexture,s.TEXTURE0+x)}function j(M,x){let P=n.get(M);if(M.version>0&&P.__version!==M.version){K(P,M,x);return}e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+x)}let q={[is]:s.REPEAT,[hi]:s.CLAMP_TO_EDGE,[Or]:s.MIRRORED_REPEAT},dt={[Ke]:s.NEAREST,[bh]:s.NEAREST_MIPMAP_NEAREST,[ks]:s.NEAREST_MIPMAP_LINEAR,[ln]:s.LINEAR,[Ir]:s.LINEAR_MIPMAP_NEAREST,[Xn]:s.LINEAR_MIPMAP_LINEAR},xt={[R0]:s.NEVER,[D0]:s.ALWAYS,[C0]:s.LESS,[Yd]:s.LEQUAL,[I0]:s.EQUAL,[N0]:s.GEQUAL,[P0]:s.GREATER,[L0]:s.NOTEQUAL};function vt(M,x){if(x.type===Fn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===ln||x.magFilter===Ir||x.magFilter===ks||x.magFilter===Xn||x.minFilter===ln||x.minFilter===Ir||x.minFilter===ks||x.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(M,s.TEXTURE_WRAP_S,q[x.wrapS]),s.texParameteri(M,s.TEXTURE_WRAP_T,q[x.wrapT]),(M===s.TEXTURE_3D||M===s.TEXTURE_2D_ARRAY)&&s.texParameteri(M,s.TEXTURE_WRAP_R,q[x.wrapR]),s.texParameteri(M,s.TEXTURE_MAG_FILTER,dt[x.magFilter]),s.texParameteri(M,s.TEXTURE_MIN_FILTER,dt[x.minFilter]),x.compareFunction&&(s.texParameteri(M,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(M,s.TEXTURE_COMPARE_FUNC,xt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ke||x.minFilter!==ks&&x.minFilter!==Xn||x.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let P=t.get("EXT_texture_filter_anisotropic");s.texParameterf(M,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Qt(M,x){let P=!1;M.__webglInit===void 0&&(M.__webglInit=!0,x.addEventListener("dispose",I));let O=x.source,G=f.get(O);G===void 0&&(G={},f.set(O,G));let W=F(x);if(W!==M.__cacheKey){G[W]===void 0&&(G[W]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,P=!0),G[W].usedTimes++;let et=G[M.__cacheKey];et!==void 0&&(G[M.__cacheKey].usedTimes--,et.usedTimes===0&&L(x)),M.__cacheKey=W,M.__webglTexture=G[W].texture}return P}function ee(M,x,P){let O=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(O=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(O=s.TEXTURE_3D);let G=Qt(M,x),W=x.source;e.bindTexture(O,M.__webglTexture,s.TEXTURE0+P);let et=n.get(W);if(W.version!==et.__version||G===!0){e.activeTexture(s.TEXTURE0+P);let Q=re.getPrimaries(re.workingColorSpace),ot=x.colorSpace===Ii?null:re.getPrimaries(x.colorSpace),Tt=x.colorSpace===Ii||Q===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let rt=v(x.image,!1,i.maxTextureSize);rt=It(x,rt);let Et=r.convert(x.format,x.colorSpace),Gt=r.convert(x.type),Wt=w(x.internalFormat,Et,Gt,x.colorSpace,x.isVideoTexture);vt(O,x);let At,ie=x.mipmaps,Xt=x.isVideoTexture!==!0,xe=et.__version===void 0||G===!0,D=W.dataReady,Mt=_(x,rt);if(x.isDepthTexture)Wt=y(x.format===Zs,x.type),xe&&(Xt?e.texStorage2D(s.TEXTURE_2D,1,Wt,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,Wt,rt.width,rt.height,0,Et,Gt,null));else if(x.isDataTexture)if(ie.length>0){Xt&&xe&&e.texStorage2D(s.TEXTURE_2D,Mt,Wt,ie[0].width,ie[0].height);for(let Y=0,tt=ie.length;Y<tt;Y++)At=ie[Y],Xt?D&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,At.width,At.height,Et,Gt,At.data):e.texImage2D(s.TEXTURE_2D,Y,Wt,At.width,At.height,0,Et,Gt,At.data);x.generateMipmaps=!1}else Xt?(xe&&e.texStorage2D(s.TEXTURE_2D,Mt,Wt,rt.width,rt.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,rt.width,rt.height,Et,Gt,rt.data)):e.texImage2D(s.TEXTURE_2D,0,Wt,rt.width,rt.height,0,Et,Gt,rt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Xt&&xe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,Wt,ie[0].width,ie[0].height,rt.depth);for(let Y=0,tt=ie.length;Y<tt;Y++)if(At=ie[Y],x.format!==wn)if(Et!==null)if(Xt){if(D)if(x.layerUpdates.size>0){let _t=hd(At.width,At.height,x.format,x.type);for(let wt of x.layerUpdates){let se=At.data.subarray(wt*_t/At.data.BYTES_PER_ELEMENT,(wt+1)*_t/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,wt,At.width,At.height,1,Et,se,0,0)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,At.width,At.height,rt.depth,Et,At.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,Wt,At.width,At.height,rt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,At.width,At.height,rt.depth,Et,Gt,At.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Y,Wt,At.width,At.height,rt.depth,0,Et,Gt,At.data)}else{Xt&&xe&&e.texStorage2D(s.TEXTURE_2D,Mt,Wt,ie[0].width,ie[0].height);for(let Y=0,tt=ie.length;Y<tt;Y++)At=ie[Y],x.format!==wn?Et!==null?Xt?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,At.width,At.height,Et,At.data):e.compressedTexImage2D(s.TEXTURE_2D,Y,Wt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?D&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,At.width,At.height,Et,Gt,At.data):e.texImage2D(s.TEXTURE_2D,Y,Wt,At.width,At.height,0,Et,Gt,At.data)}else if(x.isDataArrayTexture)if(Xt){if(xe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,Wt,rt.width,rt.height,rt.depth),D)if(x.layerUpdates.size>0){let Y=hd(rt.width,rt.height,x.format,x.type);for(let tt of x.layerUpdates){let _t=rt.data.subarray(tt*Y/rt.data.BYTES_PER_ELEMENT,(tt+1)*Y/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,tt,rt.width,rt.height,1,Et,Gt,_t)}x.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Et,Gt,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Wt,rt.width,rt.height,rt.depth,0,Et,Gt,rt.data);else if(x.isData3DTexture)Xt?(xe&&e.texStorage3D(s.TEXTURE_3D,Mt,Wt,rt.width,rt.height,rt.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Et,Gt,rt.data)):e.texImage3D(s.TEXTURE_3D,0,Wt,rt.width,rt.height,rt.depth,0,Et,Gt,rt.data);else if(x.isFramebufferTexture){if(xe)if(Xt)e.texStorage2D(s.TEXTURE_2D,Mt,Wt,rt.width,rt.height);else{let Y=rt.width,tt=rt.height;for(let _t=0;_t<Mt;_t++)e.texImage2D(s.TEXTURE_2D,_t,Wt,Y,tt,0,Et,Gt,null),Y>>=1,tt>>=1}}else if(ie.length>0){if(Xt&&xe){let Y=yt(ie[0]);e.texStorage2D(s.TEXTURE_2D,Mt,Wt,Y.width,Y.height)}for(let Y=0,tt=ie.length;Y<tt;Y++)At=ie[Y],Xt?D&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,Et,Gt,At):e.texImage2D(s.TEXTURE_2D,Y,Wt,Et,Gt,At);x.generateMipmaps=!1}else if(Xt){if(xe){let Y=yt(rt);e.texStorage2D(s.TEXTURE_2D,Mt,Wt,Y.width,Y.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Et,Gt,rt)}else e.texImage2D(s.TEXTURE_2D,0,Wt,Et,Gt,rt);p(x)&&m(O),et.__version=W.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function K(M,x,P){if(x.image.length!==6)return;let O=Qt(M,x),G=x.source;e.bindTexture(s.TEXTURE_CUBE_MAP,M.__webglTexture,s.TEXTURE0+P);let W=n.get(G);if(G.version!==W.__version||O===!0){e.activeTexture(s.TEXTURE0+P);let et=re.getPrimaries(re.workingColorSpace),Q=x.colorSpace===Ii?null:re.getPrimaries(x.colorSpace),ot=x.colorSpace===Ii||et===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Tt=x.isCompressedTexture||x.image[0].isCompressedTexture,rt=x.image[0]&&x.image[0].isDataTexture,Et=[];for(let tt=0;tt<6;tt++)!Tt&&!rt?Et[tt]=v(x.image[tt],!0,i.maxCubemapSize):Et[tt]=rt?x.image[tt].image:x.image[tt],Et[tt]=It(x,Et[tt]);let Gt=Et[0],Wt=r.convert(x.format,x.colorSpace),At=r.convert(x.type),ie=w(x.internalFormat,Wt,At,x.colorSpace),Xt=x.isVideoTexture!==!0,xe=W.__version===void 0||O===!0,D=G.dataReady,Mt=_(x,Gt);vt(s.TEXTURE_CUBE_MAP,x);let Y;if(Tt){Xt&&xe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Mt,ie,Gt.width,Gt.height);for(let tt=0;tt<6;tt++){Y=Et[tt].mipmaps;for(let _t=0;_t<Y.length;_t++){let wt=Y[_t];x.format!==wn?Wt!==null?Xt?D&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,0,0,wt.width,wt.height,Wt,wt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,ie,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,0,0,wt.width,wt.height,Wt,At,wt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,ie,wt.width,wt.height,0,Wt,At,wt.data)}}}else{if(Y=x.mipmaps,Xt&&xe){Y.length>0&&Mt++;let tt=yt(Et[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Mt,ie,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(rt){Xt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Et[tt].width,Et[tt].height,Wt,At,Et[tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ie,Et[tt].width,Et[tt].height,0,Wt,At,Et[tt].data);for(let _t=0;_t<Y.length;_t++){let se=Y[_t].image[tt].image;Xt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,0,0,se.width,se.height,Wt,At,se.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,ie,se.width,se.height,0,Wt,At,se.data)}}else{Xt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Wt,At,Et[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ie,Wt,At,Et[tt]);for(let _t=0;_t<Y.length;_t++){let wt=Y[_t];Xt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,0,0,Wt,At,wt.image[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,ie,Wt,At,wt.image[tt])}}}p(x)&&m(s.TEXTURE_CUBE_MAP),W.__version=G.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function st(M,x,P,O,G,W){let et=r.convert(P.format,P.colorSpace),Q=r.convert(P.type),ot=w(P.internalFormat,et,Q,P.colorSpace);if(!n.get(x).__hasExternalTextures){let rt=Math.max(1,x.width>>W),Et=Math.max(1,x.height>>W);G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?e.texImage3D(G,W,ot,rt,Et,x.depth,0,et,Q,null):e.texImage2D(G,W,ot,rt,Et,0,et,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,M),nt(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,O,G,n.get(P).__webglTexture,0,ht(x)):(G===s.TEXTURE_2D||G>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,O,G,n.get(P).__webglTexture,W),e.bindFramebuffer(s.FRAMEBUFFER,null)}function St(M,x,P){if(s.bindRenderbuffer(s.RENDERBUFFER,M),x.depthBuffer){let O=x.depthTexture,G=O&&O.isDepthTexture?O.type:null,W=y(x.stencilBuffer,G),et=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=ht(x);nt(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Q,W,x.width,x.height):P?s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,W,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,W,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,M)}else{let O=x.textures;for(let G=0;G<O.length;G++){let W=O[G],et=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),ot=w(W.internalFormat,et,Q,W.colorSpace),Tt=ht(x);P&&nt(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt,ot,x.width,x.height):nt(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Tt,ot,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,ot,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ft(M,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,M),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),B(x.depthTexture,0);let O=n.get(x.depthTexture).__webglTexture,G=ht(x);if(x.depthTexture.format===zs)nt(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,O,0,G):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,O,0);else if(x.depthTexture.format===Zs)nt(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,O,0,G):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,O,0);else throw new Error("Unknown depthTexture format")}function Ft(M){let x=n.get(M),P=M.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==M.depthTexture){let O=M.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),O){let G=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,O.removeEventListener("dispose",G)};O.addEventListener("dispose",G),x.__depthDisposeCallback=G}x.__boundDepthTexture=O}if(M.depthTexture&&!x.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");ft(x.__webglFramebuffer,M)}else if(P){x.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[O]),x.__webglDepthbuffer[O]===void 0)x.__webglDepthbuffer[O]=s.createRenderbuffer(),St(x.__webglDepthbuffer[O],M,!1);else{let G=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer[O];s.bindRenderbuffer(s.RENDERBUFFER,W),s.framebufferRenderbuffer(s.FRAMEBUFFER,G,s.RENDERBUFFER,W)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),St(x.__webglDepthbuffer,M,!1);else{let O=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,G=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,G),s.framebufferRenderbuffer(s.FRAMEBUFFER,O,s.RENDERBUFFER,G)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function kt(M,x,P){let O=n.get(M);x!==void 0&&st(O.__webglFramebuffer,M,M.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),P!==void 0&&Ft(M)}function Vt(M){let x=M.texture,P=n.get(M),O=n.get(x);M.addEventListener("dispose",T);let G=M.textures,W=M.isWebGLCubeRenderTarget===!0,et=G.length>1;if(et||(O.__webglTexture===void 0&&(O.__webglTexture=s.createTexture()),O.__version=x.version,o.memory.textures++),W){P.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(x.mipmaps&&x.mipmaps.length>0){P.__webglFramebuffer[Q]=[];for(let ot=0;ot<x.mipmaps.length;ot++)P.__webglFramebuffer[Q][ot]=s.createFramebuffer()}else P.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){P.__webglFramebuffer=[];for(let Q=0;Q<x.mipmaps.length;Q++)P.__webglFramebuffer[Q]=s.createFramebuffer()}else P.__webglFramebuffer=s.createFramebuffer();if(et)for(let Q=0,ot=G.length;Q<ot;Q++){let Tt=n.get(G[Q]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=s.createTexture(),o.memory.textures++)}if(M.samples>0&&nt(M)===!1){P.__webglMultisampledFramebuffer=s.createFramebuffer(),P.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let Q=0;Q<G.length;Q++){let ot=G[Q];P.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,P.__webglColorRenderbuffer[Q]);let Tt=r.convert(ot.format,ot.colorSpace),rt=r.convert(ot.type),Et=w(ot.internalFormat,Tt,rt,ot.colorSpace,M.isXRRenderTarget===!0),Gt=ht(M);s.renderbufferStorageMultisample(s.RENDERBUFFER,Gt,Et,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,P.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),M.depthBuffer&&(P.__webglDepthRenderbuffer=s.createRenderbuffer(),St(P.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(W){e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture),vt(s.TEXTURE_CUBE_MAP,x);for(let Q=0;Q<6;Q++)if(x.mipmaps&&x.mipmaps.length>0)for(let ot=0;ot<x.mipmaps.length;ot++)st(P.__webglFramebuffer[Q][ot],M,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ot);else st(P.__webglFramebuffer[Q],M,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);p(x)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(et){for(let Q=0,ot=G.length;Q<ot;Q++){let Tt=G[Q],rt=n.get(Tt);e.bindTexture(s.TEXTURE_2D,rt.__webglTexture),vt(s.TEXTURE_2D,Tt),st(P.__webglFramebuffer,M,Tt,s.COLOR_ATTACHMENT0+Q,s.TEXTURE_2D,0),p(Tt)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(Q=M.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,O.__webglTexture),vt(Q,x),x.mipmaps&&x.mipmaps.length>0)for(let ot=0;ot<x.mipmaps.length;ot++)st(P.__webglFramebuffer[ot],M,x,s.COLOR_ATTACHMENT0,Q,ot);else st(P.__webglFramebuffer,M,x,s.COLOR_ATTACHMENT0,Q,0);p(x)&&m(Q),e.unbindTexture()}M.depthBuffer&&Ft(M)}function Kt(M){let x=M.textures;for(let P=0,O=x.length;P<O;P++){let G=x[P];if(p(G)){let W=M.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,et=n.get(G).__webglTexture;e.bindTexture(W,et),m(W),e.unbindTexture()}}}let $=[],R=[];function ut(M){if(M.samples>0){if(nt(M)===!1){let x=M.textures,P=M.width,O=M.height,G=s.COLOR_BUFFER_BIT,W=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=n.get(M),Q=x.length>1;if(Q)for(let ot=0;ot<x.length;ot++)e.bindFramebuffer(s.FRAMEBUFFER,et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,et.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let ot=0;ot<x.length;ot++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(G|=s.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(G|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,et.__webglColorRenderbuffer[ot]);let Tt=n.get(x[ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Tt,0)}s.blitFramebuffer(0,0,P,O,0,0,P,O,G,s.NEAREST),l===!0&&($.length=0,R.length=0,$.push(s.COLOR_ATTACHMENT0+ot),M.depthBuffer&&M.resolveDepthBuffer===!1&&($.push(W),R.push(W),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,R)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let ot=0;ot<x.length;ot++){e.bindFramebuffer(s.FRAMEBUFFER,et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,et.__webglColorRenderbuffer[ot]);let Tt=n.get(x[ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,Tt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,et.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&l){let x=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function ht(M){return Math.min(i.maxSamples,M.samples)}function nt(M){let x=n.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function lt(M){let x=o.render.frame;h.get(M)!==x&&(h.set(M,x),M.update())}function It(M,x){let P=M.colorSpace,O=M.format,G=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||P!==Ve&&P!==Ii&&(re.getTransfer(P)===Me?(O!==wn||G!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),x}function yt(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=S,this.setTexture2D=B,this.setTexture2DArray=J,this.setTexture3D=N,this.setTextureCube=j,this.rebindTextures=kt,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=st,this.useMultisampledRTT=nt}function Vy(s,t){function e(n,i=Ii){let r,o=re.getTransfer(i);if(n===fi)return s.UNSIGNED_BYTE;if(n===wh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Sh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Fd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===kd)return s.BYTE;if(n===Od)return s.SHORT;if(n===Fr)return s.UNSIGNED_SHORT;if(n===Mh)return s.INT;if(n===ss)return s.UNSIGNED_INT;if(n===Fn)return s.FLOAT;if(n===to)return s.HALF_FLOAT;if(n===Bd)return s.ALPHA;if(n===zd)return s.RGB;if(n===wn)return s.RGBA;if(n===Hd)return s.LUMINANCE;if(n===Vd)return s.LUMINANCE_ALPHA;if(n===zs)return s.DEPTH_COMPONENT;if(n===Zs)return s.DEPTH_STENCIL;if(n===Eh)return s.RED;if(n===Th)return s.RED_INTEGER;if(n===Gd)return s.RG;if(n===Ah)return s.RG_INTEGER;if(n===Rh)return s.RGBA_INTEGER;if(n===Jo||n===Qo||n===ta||n===ea)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hc||n===uc||n===fc||n===dc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pc||n===mc||n===gc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pc||n===mc)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vc||n===xc||n===yc||n===_c||n===bc||n===Mc||n===wc||n===Sc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_c)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ec)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ac)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ic)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===na||n===Pc||n===Lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===na)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wd||n===Nc||n===Dc||n===Uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===na)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ks?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var $c=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},fe=class extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gy={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gy)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xy=`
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

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new He,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ke({vertexShader:Wy,fragmentShader:Xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends Di{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=new jc,p=e.getContextAttributes(),m=null,w=null,y=[],_=[],I=new at,T=null,A=new Ue;A.layers.enable(1),A.viewport=new $t;let L=new Ue;L.layers.enable(2),L.viewport=new $t;let z=[A,L],b=new $c;b.layers.enable(1),b.layers.enable(2);let S=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let st=y[K];return st===void 0&&(st=new Nr,y[K]=st),st.getTargetRaySpace()},this.getControllerGrip=function(K){let st=y[K];return st===void 0&&(st=new Nr,y[K]=st),st.getGripSpace()},this.getHand=function(K){let st=y[K];return st===void 0&&(st=new Nr,y[K]=st),st.getHandSpace()};function F(K){let st=_.indexOf(K.inputSource);if(st===-1)return;let St=y[st];St!==void 0&&(St.update(K.inputSource,K.frame,c||o),St.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",J);for(let K=0;K<y.length;K++){let st=_[K];st!==null&&(_[K]=null,y[K].disconnect(st))}S=null,H=null,v.reset(),t.setRenderTarget(m),d=null,f=null,u=null,i=null,w=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",B),i.addEventListener("inputsourceschange",J),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(I),i.renderState.layers===void 0){let st={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new di(d.framebufferWidth,d.framebufferHeight,{format:wn,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let st=null,St=null,ft=null;p.depth&&(ft=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=p.stencil?Zs:zs,St=p.stencil?Ks:ss);let Ft={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Ft),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new di(f.textureWidth,f.textureHeight,{format:wn,type:fi,depthTexture:new pa(f.textureWidth,f.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ee.setContext(i),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function J(K){for(let st=0;st<K.removed.length;st++){let St=K.removed[st],ft=_.indexOf(St);ft>=0&&(_[ft]=null,y[ft].disconnect(St))}for(let st=0;st<K.added.length;st++){let St=K.added[st],ft=_.indexOf(St);if(ft===-1){for(let kt=0;kt<y.length;kt++)if(kt>=_.length){_.push(St),ft=kt;break}else if(_[kt]===null){_[kt]=St,ft=kt;break}if(ft===-1)break}let Ft=y[ft];Ft&&Ft.connect(St)}}let N=new C,j=new C;function q(K,st,St){N.setFromMatrixPosition(st.matrixWorld),j.setFromMatrixPosition(St.matrixWorld);let ft=N.distanceTo(j),Ft=st.projectionMatrix.elements,kt=St.projectionMatrix.elements,Vt=Ft[14]/(Ft[10]-1),Kt=Ft[14]/(Ft[10]+1),$=(Ft[9]+1)/Ft[5],R=(Ft[9]-1)/Ft[5],ut=(Ft[8]-1)/Ft[0],ht=(kt[8]+1)/kt[0],nt=Vt*ut,lt=Vt*ht,It=ft/(-ut+ht),yt=It*-ut;if(st.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(yt),K.translateZ(It),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ft[10]===-1)K.projectionMatrix.copy(st.projectionMatrix),K.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let M=Vt+It,x=Kt+It,P=nt-yt,O=lt+(ft-yt),G=$*Kt/x*M,W=R*Kt/x*M;K.projectionMatrix.makePerspective(P,O,G,W,M,x),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function dt(K,st){st===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(st.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let st=K.near,St=K.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(St=v.depthFar)),b.near=L.near=A.near=st,b.far=L.far=A.far=St,(S!==b.near||H!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),S=b.near,H=b.far);let ft=K.parent,Ft=b.cameras;dt(b,ft);for(let kt=0;kt<Ft.length;kt++)dt(Ft[kt],ft);Ft.length===2?q(b,A,L):b.projectionMatrix.copy(A.projectionMatrix),xt(K,b,ft)};function xt(K,st,St){St===null?K.matrix.copy(st.matrixWorld):(K.matrix.copy(St.matrixWorld),K.matrix.invert(),K.matrix.multiply(st.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(st.projectionMatrix),K.projectionMatrixInverse.copy(st.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Js*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let vt=null;function Qt(K,st){if(h=st.getViewerPose(c||o),g=st,h!==null){let St=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let ft=!1;St.length!==b.cameras.length&&(b.cameras.length=0,ft=!0);for(let kt=0;kt<St.length;kt++){let Vt=St[kt],Kt=null;if(d!==null)Kt=d.getViewport(Vt);else{let R=u.getViewSubImage(f,Vt);Kt=R.viewport,kt===0&&(t.setRenderTargetTextures(w,R.colorTexture,f.ignoreDepthValues?void 0:R.depthStencilTexture),t.setRenderTarget(w))}let $=z[kt];$===void 0&&($=new Ue,$.layers.enable(kt),$.viewport=new $t,z[kt]=$),$.matrix.fromArray(Vt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Vt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),kt===0&&(b.matrix.copy($.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ft===!0&&b.cameras.push($)}let Ft=i.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")){let kt=u.getDepthInformation(St[0]);kt&&kt.isValid&&kt.texture&&v.init(t,kt,i.renderState)}}for(let St=0;St<y.length;St++){let ft=_[St],Ft=y[St];ft!==null&&Ft!==void 0&&Ft.update(ft,st,c||o)}vt&&vt(K,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let ee=new Jd;ee.setAnimationLoop(Qt),this.setAnimationLoop=function(K){vt=K},this.dispose=function(){}}},Ji=new En,qy=new Ot;function Yy(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,jd(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,w,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,w,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ze&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ze&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let w=t.get(m),y=w.envMap,_=w.envMapRotation;y&&(p.envMap.value=y,Ji.copy(_),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),p.envMapRotation.value.setFromMatrix4(qy.makeRotationFromEuler(Ji)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,w,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*w,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,w){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ze&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let w=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ky(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,y){let _=y.program;n.uniformBlockBinding(w,_)}function c(w,y){let _=i[w.id];_===void 0&&(g(w),_=h(w),i[w.id]=_,w.addEventListener("dispose",p));let I=y.program;n.updateUBOMapping(w,I);let T=t.render.frame;r[w.id]!==T&&(f(w),r[w.id]=T)}function h(w){let y=u();w.__bindingPointIndex=y;let _=s.createBuffer(),I=w.__size,T=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,I,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let y=i[w.id],_=w.uniforms,I=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let T=0,A=_.length;T<A;T++){let L=Array.isArray(_[T])?_[T]:[_[T]];for(let z=0,b=L.length;z<b;z++){let S=L[z];if(d(S,T,z,I)===!0){let H=S.__offset,F=Array.isArray(S.value)?S.value:[S.value],B=0;for(let J=0;J<F.length;J++){let N=F[J],j=v(N);typeof N=="number"||typeof N=="boolean"?(S.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,H+B,S.__data)):N.isMatrix3?(S.__data[0]=N.elements[0],S.__data[1]=N.elements[1],S.__data[2]=N.elements[2],S.__data[3]=0,S.__data[4]=N.elements[3],S.__data[5]=N.elements[4],S.__data[6]=N.elements[5],S.__data[7]=0,S.__data[8]=N.elements[6],S.__data[9]=N.elements[7],S.__data[10]=N.elements[8],S.__data[11]=0):(N.toArray(S.__data,B),B+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,S.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(w,y,_,I){let T=w.value,A=y+"_"+_;if(I[A]===void 0)return typeof T=="number"||typeof T=="boolean"?I[A]=T:I[A]=T.clone(),!0;{let L=I[A];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return I[A]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(w){let y=w.uniforms,_=0,I=16;for(let A=0,L=y.length;A<L;A++){let z=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,S=z.length;b<S;b++){let H=z[b],F=Array.isArray(H.value)?H.value:[H.value];for(let B=0,J=F.length;B<J;B++){let N=F[B],j=v(N),q=_%I,dt=q%j.boundary,xt=q+dt;_+=dt,xt!==0&&I-xt<j.storage&&(_+=I-xt),H.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=j.storage}}}let T=_%I;return T>0&&(_+=I-T),w.__size=_,w.__cache={},this}function v(w){let y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function p(w){let y=w.target;y.removeEventListener("dispose",p);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(let w in i)s.deleteBuffer(i[w]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}var ma=class{constructor(t={}){let{canvas:e=j0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let d=new Uint32Array(4),g=new Int32Array(4),v=null,p=null,m=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=Ni,this.toneMappingExposure=1;let y=this,_=!1,I=0,T=0,A=null,L=-1,z=null,b=new $t,S=new $t,H=null,F=new Ut(0),B=0,J=e.width,N=e.height,j=1,q=null,dt=null,xt=new $t(0,0,J,N),vt=new $t(0,0,J,N),Qt=!1,ee=new zr,K=!1,st=!1,St=new Ot,ft=new Ot,Ft=new C,kt=new $t,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function $(){return A===null?j:1}let R=n;function ut(E,U){return e.getContext(E,U)}try{let E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xh}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",wt,!1),R===null){let U="webgl2";if(R=ut(U,E),R===null)throw ut(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ht,nt,lt,It,yt,M,x,P,O,G,W,et,Q,ot,Tt,rt,Et,Gt,Wt,At,ie,Xt,xe,D;function Mt(){ht=new hx(R),ht.init(),Xt=new Vy(R,ht),nt=new sx(R,ht,t,Xt),lt=new By(R),nt.reverseDepthBuffer&&lt.buffers.depth.setReversed(!0),It=new dx(R),yt=new Ty,M=new Hy(R,ht,lt,yt,nt,Xt,It),x=new ox(y),P=new cx(y),O=new _m(R),xe=new nx(R,O),G=new ux(R,O,It,xe),W=new mx(R,G,O,It),Wt=new px(R,nt,M),rt=new rx(yt),et=new Ey(y,x,P,ht,nt,xe,rt),Q=new Yy(y,yt),ot=new Ry,Tt=new Dy(ht),Gt=new ex(y,x,P,lt,W,f,l),Et=new Oy(y,W,nt),D=new Ky(R,It,nt,lt),At=new ix(R,ht,It),ie=new fx(R,ht,It),It.programs=et.programs,y.capabilities=nt,y.extensions=ht,y.properties=yt,y.renderLists=ot,y.shadowMap=Et,y.state=lt,y.info=It}Mt();let Y=new Jc(y,R);this.xr=Y,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let E=ht.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ht.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(E){E!==void 0&&(j=E,this.setSize(J,N,!1))},this.getSize=function(E){return E.set(J,N)},this.setSize=function(E,U,V=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=E,N=U,e.width=Math.floor(E*j),e.height=Math.floor(U*j),V===!0&&(e.style.width=E+"px",e.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(J*j,N*j).floor()},this.setDrawingBufferSize=function(E,U,V){J=E,N=U,j=V,e.width=Math.floor(E*V),e.height=Math.floor(U*V),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(b)},this.getViewport=function(E){return E.copy(xt)},this.setViewport=function(E,U,V,X){E.isVector4?xt.set(E.x,E.y,E.z,E.w):xt.set(E,U,V,X),lt.viewport(b.copy(xt).multiplyScalar(j).round())},this.getScissor=function(E){return E.copy(vt)},this.setScissor=function(E,U,V,X){E.isVector4?vt.set(E.x,E.y,E.z,E.w):vt.set(E,U,V,X),lt.scissor(S.copy(vt).multiplyScalar(j).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(E){lt.setScissorTest(Qt=E)},this.setOpaqueSort=function(E){q=E},this.setTransparentSort=function(E){dt=E},this.getClearColor=function(E){return E.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(E=!0,U=!0,V=!0){let X=0;if(E){let k=!1;if(A!==null){let ct=A.texture.format;k=ct===Rh||ct===Ah||ct===Th}if(k){let ct=A.texture.type,bt=ct===fi||ct===ss||ct===Fr||ct===Ks||ct===wh||ct===Sh,Rt=Gt.getClearColor(),Ct=Gt.getClearAlpha(),zt=Rt.r,Ht=Rt.g,Lt=Rt.b;bt?(d[0]=zt,d[1]=Ht,d[2]=Lt,d[3]=Ct,R.clearBufferuiv(R.COLOR,0,d)):(g[0]=zt,g[1]=Ht,g[2]=Lt,g[3]=Ct,R.clearBufferiv(R.COLOR,0,g))}else X|=R.COLOR_BUFFER_BIT}U&&(X|=R.DEPTH_BUFFER_BIT,R.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),V&&(X|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),ot.dispose(),Tt.dispose(),yt.dispose(),x.dispose(),P.dispose(),W.dispose(),xe.dispose(),D.dispose(),et.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Ku),Y.removeEventListener("sessionend",Zu),Xi.stop()};function tt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let E=It.autoReset,U=Et.enabled,V=Et.autoUpdate,X=Et.needsUpdate,k=Et.type;Mt(),It.autoReset=E,Et.enabled=U,Et.autoUpdate=V,Et.needsUpdate=X,Et.type=k}function wt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function se(E){let U=E.target;U.removeEventListener("dispose",se),Ce(U)}function Ce(E){rn(E),yt.remove(E)}function rn(E){let U=yt.get(E).programs;U!==void 0&&(U.forEach(function(V){et.releaseProgram(V)}),E.isShaderMaterial&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,V,X,k,ct){U===null&&(U=Vt);let bt=k.isMesh&&k.matrixWorld.determinant()<0,Rt=Xp(E,U,V,X,k);lt.setMaterial(X,bt);let Ct=V.index,zt=1;if(X.wireframe===!0){if(Ct=G.getWireframeAttribute(V),Ct===void 0)return;zt=2}let Ht=V.drawRange,Lt=V.attributes.position,de=Ht.start*zt,be=(Ht.start+Ht.count)*zt;ct!==null&&(de=Math.max(de,ct.start*zt),be=Math.min(be,(ct.start+ct.count)*zt)),Ct!==null?(de=Math.max(de,0),be=Math.min(be,Ct.count)):Lt!=null&&(de=Math.max(de,0),be=Math.min(be,Lt.count));let Ee=be-de;if(Ee<0||Ee===1/0)return;xe.setup(k,X,Rt,V,Ct);let dn,he=At;if(Ct!==null&&(dn=O.get(Ct),he=ie,he.setIndex(dn)),k.isMesh)X.wireframe===!0?(lt.setLineWidth(X.wireframeLinewidth*$()),he.setMode(R.LINES)):he.setMode(R.TRIANGLES);else if(k.isLine){let Nt=X.linewidth;Nt===void 0&&(Nt=1),lt.setLineWidth(Nt*$()),k.isLineSegments?he.setMode(R.LINES):k.isLineLoop?he.setMode(R.LINE_LOOP):he.setMode(R.LINE_STRIP)}else k.isPoints?he.setMode(R.POINTS):k.isSprite&&he.setMode(R.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)he.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))he.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Nt=k._multiDrawStarts,Ge=k._multiDrawCounts,ue=k._multiDrawCount,Nn=Ct?O.get(Ct).bytesPerElement:1,ys=yt.get(X).currentProgram.getUniforms();for(let pn=0;pn<ue;pn++)ys.setValue(R,"_gl_DrawID",pn),he.render(Nt[pn]/Nn,Ge[pn])}else if(k.isInstancedMesh)he.renderInstances(de,Ee,k.count);else if(V.isInstancedBufferGeometry){let Nt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ge=Math.min(V.instanceCount,Nt);he.renderInstances(de,Ee,Ge)}else he.render(de,Ee)};function ce(E,U,V){E.transparent===!0&&E.side===Ye&&E.forceSinglePass===!1?(E.side=Ze,E.needsUpdate=!0,yo(E,U,V),E.side=qn,E.needsUpdate=!0,yo(E,U,V),E.side=Ye):yo(E,U,V)}this.compile=function(E,U,V=null){V===null&&(V=E),p=Tt.get(V),p.init(U),w.push(p),V.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==V&&E.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let X=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ct=k.material;if(ct)if(Array.isArray(ct))for(let bt=0;bt<ct.length;bt++){let Rt=ct[bt];ce(Rt,V,k),X.add(Rt)}else ce(ct,V,k),X.add(ct)}),w.pop(),p=null,X},this.compileAsync=function(E,U,V=null){let X=this.compile(E,U,V);return new Promise(k=>{function ct(){if(X.forEach(function(bt){yt.get(bt).currentProgram.isReady()&&X.delete(bt)}),X.size===0){k(E);return}setTimeout(ct,10)}ht.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let on=null;function ei(E){on&&on(E)}function Ku(){Xi.stop()}function Zu(){Xi.start()}let Xi=new Jd;Xi.setAnimationLoop(ei),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(E){on=E,Y.setAnimationLoop(E),E===null?Xi.stop():Xi.start()},Y.addEventListener("sessionstart",Ku),Y.addEventListener("sessionend",Zu),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(U),U=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,U,A),p=Tt.get(E,w.length),p.init(U),w.push(p),ft.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),ee.setFromProjectionMatrix(ft),st=this.localClippingEnabled,K=rt.init(this.clippingPlanes,st),v=ot.get(E,m.length),v.init(),m.push(v),Y.enabled===!0&&Y.isPresenting===!0){let ct=y.xr.getDepthSensingMesh();ct!==null&&hl(ct,U,-1/0,y.sortObjects)}hl(E,U,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(q,dt),Kt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Kt&&Gt.addToRenderList(v,E),this.info.render.frame++,K===!0&&rt.beginShadows();let V=p.state.shadowsArray;Et.render(V,E,U),K===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=v.opaque,k=v.transmissive;if(p.setupLights(),U.isArrayCamera){let ct=U.cameras;if(k.length>0)for(let bt=0,Rt=ct.length;bt<Rt;bt++){let Ct=ct[bt];ju(X,k,E,Ct)}Kt&&Gt.render(E);for(let bt=0,Rt=ct.length;bt<Rt;bt++){let Ct=ct[bt];$u(v,E,Ct,Ct.viewport)}}else k.length>0&&ju(X,k,E,U),Kt&&Gt.render(E),$u(v,E,U);A!==null&&(M.updateMultisampleRenderTarget(A),M.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(y,E,U),xe.resetDefaultState(),L=-1,z=null,w.pop(),w.length>0?(p=w[w.length-1],K===!0&&rt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function hl(E,U,V,X){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ee.intersectsSprite(E)){X&&kt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ft);let bt=W.update(E),Rt=E.material;Rt.visible&&v.push(E,bt,Rt,V,kt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ee.intersectsObject(E))){let bt=W.update(E),Rt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),kt.copy(E.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),kt.copy(bt.boundingSphere.center)),kt.applyMatrix4(E.matrixWorld).applyMatrix4(ft)),Array.isArray(Rt)){let Ct=bt.groups;for(let zt=0,Ht=Ct.length;zt<Ht;zt++){let Lt=Ct[zt],de=Rt[Lt.materialIndex];de&&de.visible&&v.push(E,bt,de,V,kt.z,Lt)}}else Rt.visible&&v.push(E,bt,Rt,V,kt.z,null)}}let ct=E.children;for(let bt=0,Rt=ct.length;bt<Rt;bt++)hl(ct[bt],U,V,X)}function $u(E,U,V,X){let k=E.opaque,ct=E.transmissive,bt=E.transparent;p.setupLightsView(V),K===!0&&rt.setGlobalState(y.clippingPlanes,V),X&&lt.viewport(b.copy(X)),k.length>0&&xo(k,U,V),ct.length>0&&xo(ct,U,V),bt.length>0&&xo(bt,U,V),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function ju(E,U,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new di(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?to:fi,minFilter:Xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let ct=p.state.transmissionRenderTarget[X.id],bt=X.viewport||b;ct.setSize(bt.z,bt.w);let Rt=y.getRenderTarget();y.setRenderTarget(ct),y.getClearColor(F),B=y.getClearAlpha(),B<1&&y.setClearColor(16777215,.5),y.clear(),Kt&&Gt.render(V);let Ct=y.toneMapping;y.toneMapping=Ni;let zt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),K===!0&&rt.setGlobalState(y.clippingPlanes,X),xo(E,V,X),M.updateMultisampleRenderTarget(ct),M.updateRenderTargetMipmap(ct),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Lt=0,de=U.length;Lt<de;Lt++){let be=U[Lt],Ee=be.object,dn=be.geometry,he=be.material,Nt=be.group;if(he.side===Ye&&Ee.layers.test(X.layers)){let Ge=he.side;he.side=Ze,he.needsUpdate=!0,Ju(Ee,V,X,dn,he,Nt),he.side=Ge,he.needsUpdate=!0,Ht=!0}}Ht===!0&&(M.updateMultisampleRenderTarget(ct),M.updateRenderTargetMipmap(ct))}y.setRenderTarget(Rt),y.setClearColor(F,B),zt!==void 0&&(X.viewport=zt),y.toneMapping=Ct}function xo(E,U,V){let X=U.isScene===!0?U.overrideMaterial:null;for(let k=0,ct=E.length;k<ct;k++){let bt=E[k],Rt=bt.object,Ct=bt.geometry,zt=X===null?bt.material:X,Ht=bt.group;Rt.layers.test(V.layers)&&Ju(Rt,U,V,Ct,zt,Ht)}}function Ju(E,U,V,X,k,ct){E.onBeforeRender(y,U,V,X,k,ct),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(y,U,V,X,E,ct),k.transparent===!0&&k.side===Ye&&k.forceSinglePass===!1?(k.side=Ze,k.needsUpdate=!0,y.renderBufferDirect(V,U,X,k,E,ct),k.side=qn,k.needsUpdate=!0,y.renderBufferDirect(V,U,X,k,E,ct),k.side=Ye):y.renderBufferDirect(V,U,X,k,E,ct),E.onAfterRender(y,U,V,X,k,ct)}function yo(E,U,V){U.isScene!==!0&&(U=Vt);let X=yt.get(E),k=p.state.lights,ct=p.state.shadowsArray,bt=k.state.version,Rt=et.getParameters(E,k.state,ct,U,V),Ct=et.getProgramCacheKey(Rt),zt=X.programs;X.environment=E.isMeshStandardMaterial?U.environment:null,X.fog=U.fog,X.envMap=(E.isMeshStandardMaterial?P:x).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,zt===void 0&&(E.addEventListener("dispose",se),zt=new Map,X.programs=zt);let Ht=zt.get(Ct);if(Ht!==void 0){if(X.currentProgram===Ht&&X.lightsStateVersion===bt)return tf(E,Rt),Ht}else Rt.uniforms=et.getUniforms(E),E.onBeforeCompile(Rt,y),Ht=et.acquireProgram(Rt,Ct),zt.set(Ct,Ht),X.uniforms=Rt.uniforms;let Lt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=rt.uniform),tf(E,Rt),X.needsLights=Yp(E),X.lightsStateVersion=bt,X.needsLights&&(Lt.ambientLightColor.value=k.state.ambient,Lt.lightProbe.value=k.state.probe,Lt.directionalLights.value=k.state.directional,Lt.directionalLightShadows.value=k.state.directionalShadow,Lt.spotLights.value=k.state.spot,Lt.spotLightShadows.value=k.state.spotShadow,Lt.rectAreaLights.value=k.state.rectArea,Lt.ltc_1.value=k.state.rectAreaLTC1,Lt.ltc_2.value=k.state.rectAreaLTC2,Lt.pointLights.value=k.state.point,Lt.pointLightShadows.value=k.state.pointShadow,Lt.hemisphereLights.value=k.state.hemi,Lt.directionalShadowMap.value=k.state.directionalShadowMap,Lt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Lt.spotShadowMap.value=k.state.spotShadowMap,Lt.spotLightMatrix.value=k.state.spotLightMatrix,Lt.spotLightMap.value=k.state.spotLightMap,Lt.pointShadowMap.value=k.state.pointShadowMap,Lt.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Ht,X.uniformsList=null,Ht}function Qu(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=Vs.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function tf(E,U){let V=yt.get(E);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Xp(E,U,V,X,k){U.isScene!==!0&&(U=Vt),M.resetTextureUnits();let ct=U.fog,bt=X.isMeshStandardMaterial?U.environment:null,Rt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ve,Ct=(X.isMeshStandardMaterial?P:x).get(X.envMap||bt),zt=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ht=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Lt=!!V.morphAttributes.position,de=!!V.morphAttributes.normal,be=!!V.morphAttributes.color,Ee=Ni;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ee=y.toneMapping);let dn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,he=dn!==void 0?dn.length:0,Nt=yt.get(X),Ge=p.state.lights;if(K===!0&&(st===!0||E!==z)){let bn=E===z&&X.id===L;rt.setState(X,E,bn)}let ue=!1;X.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Ge.state.version||Nt.outputColorSpace!==Rt||k.isBatchedMesh&&Nt.batching===!1||!k.isBatchedMesh&&Nt.batching===!0||k.isBatchedMesh&&Nt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Nt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Nt.instancing===!1||!k.isInstancedMesh&&Nt.instancing===!0||k.isSkinnedMesh&&Nt.skinning===!1||!k.isSkinnedMesh&&Nt.skinning===!0||k.isInstancedMesh&&Nt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Nt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Nt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Nt.instancingMorph===!1&&k.morphTexture!==null||Nt.envMap!==Ct||X.fog===!0&&Nt.fog!==ct||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==rt.numPlanes||Nt.numIntersection!==rt.numIntersection)||Nt.vertexAlphas!==zt||Nt.vertexTangents!==Ht||Nt.morphTargets!==Lt||Nt.morphNormals!==de||Nt.morphColors!==be||Nt.toneMapping!==Ee||Nt.morphTargetsCount!==he)&&(ue=!0):(ue=!0,Nt.__version=X.version);let Nn=Nt.currentProgram;ue===!0&&(Nn=yo(X,U,k));let ys=!1,pn=!1,ul=!1,Ae=Nn.getUniforms(),Mi=Nt.uniforms;if(lt.useProgram(Nn.program)&&(ys=!0,pn=!0,ul=!0),X.id!==L&&(L=X.id,pn=!0),ys||z!==E){nt.reverseDepthBuffer?(St.copy(E.projectionMatrix),Q0(St),tm(St),Ae.setValue(R,"projectionMatrix",St)):Ae.setValue(R,"projectionMatrix",E.projectionMatrix),Ae.setValue(R,"viewMatrix",E.matrixWorldInverse);let bn=Ae.map.cameraPosition;bn!==void 0&&bn.setValue(R,Ft.setFromMatrixPosition(E.matrixWorld)),nt.logarithmicDepthBuffer&&Ae.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ae.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),z!==E&&(z=E,pn=!0,ul=!0)}if(k.isSkinnedMesh){Ae.setOptional(R,k,"bindMatrix"),Ae.setOptional(R,k,"bindMatrixInverse");let bn=k.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Ae.setValue(R,"boneTexture",bn.boneTexture,M))}k.isBatchedMesh&&(Ae.setOptional(R,k,"batchingTexture"),Ae.setValue(R,"batchingTexture",k._matricesTexture,M),Ae.setOptional(R,k,"batchingIdTexture"),Ae.setValue(R,"batchingIdTexture",k._indirectTexture,M),Ae.setOptional(R,k,"batchingColorTexture"),k._colorsTexture!==null&&Ae.setValue(R,"batchingColorTexture",k._colorsTexture,M));let fl=V.morphAttributes;if((fl.position!==void 0||fl.normal!==void 0||fl.color!==void 0)&&Wt.update(k,V,Nn),(pn||Nt.receiveShadow!==k.receiveShadow)&&(Nt.receiveShadow=k.receiveShadow,Ae.setValue(R,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Mi.envMap.value=Ct,Mi.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&U.environment!==null&&(Mi.envMapIntensity.value=U.environmentIntensity),pn&&(Ae.setValue(R,"toneMappingExposure",y.toneMappingExposure),Nt.needsLights&&qp(Mi,ul),ct&&X.fog===!0&&Q.refreshFogUniforms(Mi,ct),Q.refreshMaterialUniforms(Mi,X,j,N,p.state.transmissionRenderTarget[E.id]),Vs.upload(R,Qu(Nt),Mi,M)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Vs.upload(R,Qu(Nt),Mi,M),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ae.setValue(R,"center",k.center),Ae.setValue(R,"modelViewMatrix",k.modelViewMatrix),Ae.setValue(R,"normalMatrix",k.normalMatrix),Ae.setValue(R,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let bn=X.uniformsGroups;for(let dl=0,Kp=bn.length;dl<Kp;dl++){let ef=bn[dl];D.update(ef,Nn),D.bind(ef,Nn)}}return Nn}function qp(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Yp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,U,V){yt.get(E.texture).__webglTexture=U,yt.get(E.depthTexture).__webglTexture=V;let X=yt.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=V===void 0,X.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){let V=yt.get(E);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,V=0){A=E,I=U,T=V;let X=!0,k=null,ct=!1,bt=!1;if(E){let Ct=yt.get(E);if(Ct.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(R.FRAMEBUFFER,null),X=!1;else if(Ct.__webglFramebuffer===void 0)M.setupRenderTarget(E);else if(Ct.__hasExternalTextures)M.rebindTextures(E,yt.get(E.texture).__webglTexture,yt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Lt=E.depthTexture;if(Ct.__boundDepthTexture!==Lt){if(Lt!==null&&yt.has(Lt)&&(E.width!==Lt.image.width||E.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(E)}}let zt=E.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(bt=!0);let Ht=yt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ht[U])?k=Ht[U][V]:k=Ht[U],ct=!0):E.samples>0&&M.useMultisampledRTT(E)===!1?k=yt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ht)?k=Ht[V]:k=Ht,b.copy(E.viewport),S.copy(E.scissor),H=E.scissorTest}else b.copy(xt).multiplyScalar(j).floor(),S.copy(vt).multiplyScalar(j).floor(),H=Qt;if(lt.bindFramebuffer(R.FRAMEBUFFER,k)&&X&&lt.drawBuffers(E,k),lt.viewport(b),lt.scissor(S),lt.setScissorTest(H),ct){let Ct=yt.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ct.__webglTexture,V)}else if(bt){let Ct=yt.get(E.texture),zt=U||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ct.__webglTexture,V||0,zt)}L=-1},this.readRenderTargetPixels=function(E,U,V,X,k,ct,bt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(Rt=Rt[bt]),Rt){lt.bindFramebuffer(R.FRAMEBUFFER,Rt);try{let Ct=E.texture,zt=Ct.format,Ht=Ct.type;if(!nt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-X&&V>=0&&V<=E.height-k&&R.readPixels(U,V,X,k,Xt.convert(zt),Xt.convert(Ht),ct)}finally{let Ct=A!==null?yt.get(A).__webglFramebuffer:null;lt.bindFramebuffer(R.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(E,U,V,X,k,ct,bt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(Rt=Rt[bt]),Rt){let Ct=E.texture,zt=Ct.format,Ht=Ct.type;if(!nt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-X&&V>=0&&V<=E.height-k){lt.bindFramebuffer(R.FRAMEBUFFER,Rt);let Lt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Lt),R.bufferData(R.PIXEL_PACK_BUFFER,ct.byteLength,R.STREAM_READ),R.readPixels(U,V,X,k,Xt.convert(zt),Xt.convert(Ht),0);let de=A!==null?yt.get(A).__webglFramebuffer:null;lt.bindFramebuffer(R.FRAMEBUFFER,de);let be=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await J0(R,be,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Lt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ct),R.deleteBuffer(Lt),R.deleteSync(be),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,V=0){E.isTexture!==!0&&(ia("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);let X=Math.pow(2,-V),k=Math.floor(E.image.width*X),ct=Math.floor(E.image.height*X),bt=U!==null?U.x:0,Rt=U!==null?U.y:0;M.setTexture2D(E,0),R.copyTexSubImage2D(R.TEXTURE_2D,V,0,0,bt,Rt,k,ct),lt.unbindTexture()},this.copyTextureToTexture=function(E,U,V=null,X=null,k=0){E.isTexture!==!0&&(ia("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],U=arguments[2],k=arguments[3]||0,V=null);let ct,bt,Rt,Ct,zt,Ht;V!==null?(ct=V.max.x-V.min.x,bt=V.max.y-V.min.y,Rt=V.min.x,Ct=V.min.y):(ct=E.image.width,bt=E.image.height,Rt=0,Ct=0),X!==null?(zt=X.x,Ht=X.y):(zt=0,Ht=0);let Lt=Xt.convert(U.format),de=Xt.convert(U.type);M.setTexture2D(U,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,U.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,U.unpackAlignment);let be=R.getParameter(R.UNPACK_ROW_LENGTH),Ee=R.getParameter(R.UNPACK_IMAGE_HEIGHT),dn=R.getParameter(R.UNPACK_SKIP_PIXELS),he=R.getParameter(R.UNPACK_SKIP_ROWS),Nt=R.getParameter(R.UNPACK_SKIP_IMAGES),Ge=E.isCompressedTexture?E.mipmaps[k]:E.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,Ge.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ge.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Rt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ct),E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,k,zt,Ht,ct,bt,Lt,de,Ge.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,k,zt,Ht,Ge.width,Ge.height,Lt,Ge.data):R.texSubImage2D(R.TEXTURE_2D,k,zt,Ht,ct,bt,Lt,de,Ge),R.pixelStorei(R.UNPACK_ROW_LENGTH,be),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ee),R.pixelStorei(R.UNPACK_SKIP_PIXELS,dn),R.pixelStorei(R.UNPACK_SKIP_ROWS,he),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Nt),k===0&&U.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),lt.unbindTexture()},this.copyTextureToTexture3D=function(E,U,V=null,X=null,k=0){E.isTexture!==!0&&(ia("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,X=arguments[1]||null,E=arguments[2],U=arguments[3],k=arguments[4]||0);let ct,bt,Rt,Ct,zt,Ht,Lt,de,be,Ee=E.isCompressedTexture?E.mipmaps[k]:E.image;V!==null?(ct=V.max.x-V.min.x,bt=V.max.y-V.min.y,Rt=V.max.z-V.min.z,Ct=V.min.x,zt=V.min.y,Ht=V.min.z):(ct=Ee.width,bt=Ee.height,Rt=Ee.depth,Ct=0,zt=0,Ht=0),X!==null?(Lt=X.x,de=X.y,be=X.z):(Lt=0,de=0,be=0);let dn=Xt.convert(U.format),he=Xt.convert(U.type),Nt;if(U.isData3DTexture)M.setTexture3D(U,0),Nt=R.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)M.setTexture2DArray(U,0),Nt=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,U.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,U.unpackAlignment);let Ge=R.getParameter(R.UNPACK_ROW_LENGTH),ue=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Nn=R.getParameter(R.UNPACK_SKIP_PIXELS),ys=R.getParameter(R.UNPACK_SKIP_ROWS),pn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ee.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ee.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ct),R.pixelStorei(R.UNPACK_SKIP_ROWS,zt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ht),E.isDataTexture||E.isData3DTexture?R.texSubImage3D(Nt,k,Lt,de,be,ct,bt,Rt,dn,he,Ee.data):U.isCompressedArrayTexture?R.compressedTexSubImage3D(Nt,k,Lt,de,be,ct,bt,Rt,dn,Ee.data):R.texSubImage3D(Nt,k,Lt,de,be,ct,bt,Rt,dn,he,Ee),R.pixelStorei(R.UNPACK_ROW_LENGTH,Ge),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ue),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Nn),R.pixelStorei(R.UNPACK_SKIP_ROWS,ys),R.pixelStorei(R.UNPACK_SKIP_IMAGES,pn),k===0&&U.generateMipmaps&&R.generateMipmap(Nt),lt.unbindTexture()},this.initRenderTarget=function(E){yt.get(E).__webglFramebuffer===void 0&&M.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?M.setTextureCube(E,0):E.isData3DTexture?M.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?M.setTexture2DArray(E,0):M.setTexture2D(E,0),lt.unbindTexture()},this.resetState=function(){I=0,T=0,A=null,lt.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Ch?"display-p3":"srgb",e.unpackColorSpace=re.workingColorSpace===Ha?"display-p3":"srgb"}};var ga=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hr=class extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kc,this.updateRanges=[],this.version=0,this.uuid=Sn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},je=new C,Gr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=On(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=On(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=On(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=On(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=On(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ud=new C,fd=new $t,dd=new $t,Zy=new C,pd=new Ot,Vo=new C,ql=new vn,md=new Ot,Yl=new Qs,sr=class extends Yt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xf,this.bindMatrix=new Ot,this.bindMatrixInverse=new Ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new tn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vo),this.boundingBox.expandByPoint(Vo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vo),this.boundingSphere.expandByPoint(Vo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ql.copy(this.boundingSphere),ql.applyMatrix4(i),t.ray.intersectsSphere(ql)!==!1&&(md.copy(i).invert(),Yl.copy(t.ray).applyMatrix4(md),!(this.boundingBox!==null&&Yl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Yl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new $t,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===xf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===w0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;fd.fromBufferAttribute(i.attributes.skinIndex,t),dd.fromBufferAttribute(i.attributes.skinWeight,t),ud.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=dd.getComponent(r);if(o!==0){let a=fd.getComponent(r);pd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Zy.copy(ud).applyMatrix4(pd),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},rs=class extends ve{constructor(){super(),this.isBone=!0,this.type="Bone"}},va=class extends He{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Ke,h=Ke,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gd=new Ot,$y=new Ot,rr=class s{constructor(t=[],e=[]){this.uuid=Sn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ot)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ot;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:$y;gd.multiplyMatrices(a,e[r]),gd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new va(e,t,t,wn,Fn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new rs),this.bones.push(o),this.boneInverses.push(new Ot().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},yn=class extends ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Us=new Ot,vd=new Ot,Go=[],xd=new tn,jy=new Ot,Er=new Yt,Tr=new vn,Yn=class extends Yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,jy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new tn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),xd.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(xd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),Tr.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(n),t.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Us),vd.multiplyMatrices(n,Us),Er.matrixWorld=vd,Er.raycast(t,Go);for(let o=0,a=Go.length;o<a;o++){let l=Go[o];l.instanceId=r,l.object=this,e.push(l)}Go.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new yn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new va(new Float32Array(i*this.count),i,this.count,Eh,Fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Wr=class extends xn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},xa=new C,ya=new C,yd=new Ot,Ar=new Qs,Wo=new vn,Kl=new C,_d=new C,or=class extends ve{constructor(t=new oe,e=new Wr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)xa.fromBufferAttribute(e,i-1),ya.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=xa.distanceTo(ya);t.setAttribute("lineDistance",new Dt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(i),Wo.radius+=r,t.ray.intersectsSphere(Wo)===!1)return;yd.copy(i).invert(),Ar.copy(t.ray).applyMatrix4(yd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=d,p=g-1;v<p;v+=c){let m=h.getX(v),w=h.getX(v+1),y=Xo(this,t,Ar,l,m,w);y&&e.push(y)}if(this.isLineLoop){let v=h.getX(g-1),p=h.getX(d),m=Xo(this,t,Ar,l,v,p);m&&e.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,p=g-1;v<p;v+=c){let m=Xo(this,t,Ar,l,v,v+1);m&&e.push(m)}if(this.isLineLoop){let v=Xo(this,t,Ar,l,g-1,d);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xo(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(xa.fromBufferAttribute(o,i),ya.fromBufferAttribute(o,r),e.distanceSqToSegment(xa,ya,Kl,_d)>n)return;Kl.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Kl);if(!(l<t.near||l>t.far))return{distance:l,point:_d.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var bd=new C,Md=new C,_a=class extends or{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)bd.fromBufferAttribute(e,i),Md.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+bd.distanceTo(Md);t.setAttribute("lineDistance",new Dt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ba=class extends or{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Xr=class extends xn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wd=new Ot,Qc=new Qs,qo=new vn,Yo=new C,os=class extends ve{constructor(t=new oe,e=new Xr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(i),qo.radius+=r,t.ray.intersectsSphere(qo)===!1)return;wd.copy(i).invert(),Qc.copy(t.ray).applyMatrix4(wd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,v=d;g<v;g++){let p=c.getX(g);Yo.fromBufferAttribute(u,p),Sd(Yo,p,l,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)Yo.fromBufferAttribute(u,g),Sd(Yo,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sd(s,t,e,n,i,r,o){let a=Qc.distanceSqToPoint(s);if(a<e){let l=new C;Qc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ar=class extends He{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new at:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new C,i=[],r=[],o=[],a=new C,l=new Ot;for(let d=0;d<=t;d++){let g=d/t;i[d]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(De(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(De(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qr=class extends An{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new at){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},th=class extends qr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nh(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Ko=new C,Zl=new Nh,$l=new Nh,jl=new Nh,Yr=class extends An{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Ko.subVectors(i[0],i[1]).add(i[0]),c=Ko);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Ko.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ko),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Zl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,p),$l.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,p),jl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(Zl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),$l.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),jl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Zl.calc(l),$l.calc(l),jl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ed(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Jy(s,t){let e=1-s;return e*e*t}function Qy(s,t){return 2*(1-s)*s*t}function t_(s,t){return s*s*t}function Dr(s,t,e,n){return Jy(s,t)+Qy(s,e)+t_(s,n)}function e_(s,t){let e=1-s;return e*e*e*t}function n_(s,t){let e=1-s;return 3*e*e*s*t}function i_(s,t){return 3*(1-s)*s*s*t}function s_(s,t){return s*s*s*t}function Ur(s,t,e,n,i){return e_(s,t)+n_(s,e)+i_(s,n)+s_(s,i)}var Ma=class extends An{constructor(t=new at,e=new at,n=new at,i=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new at){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(t,i.x,r.x,o.x,a.x),Ur(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eh=class extends An{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(t,i.x,r.x,o.x,a.x),Ur(t,i.y,r.y,o.y,a.y),Ur(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wa=class extends An{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nh=class extends An{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends An{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Dr(t,i.x,r.x,o.x),Dr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends An{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Dr(t,i.x,r.x,o.x),Dr(t,i.y,r.y,o.y),Dr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Ed(a,l.x,c.x,h.x,u.x),Ed(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new at().fromArray(i))}return this}},Aa=Object.freeze({__proto__:null,ArcCurve:th,CatmullRomCurve3:Yr,CubicBezierCurve:Ma,CubicBezierCurve3:eh,EllipseCurve:qr,LineCurve:wa,LineCurve3:nh,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:Ea,SplineCurve:Ta}),ih=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Aa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Aa[i.type]().fromJSON(i))}return this}},lr=class extends ih{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new wa(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Sa(this.currentPoint.clone(),new at(t,e),new at(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Ma(this.currentPoint.clone(),new at(t,e),new at(n,i),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ta(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new qr(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ra=class s extends oe{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=De(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new C,f=new at,d=new C,g=new C,v=new C,p=0,m=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:p=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:p=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let w=0;w<=e;w++){let y=n+w*h*i,_=Math.sin(y),I=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*_,u.y=t[T].y,u.z=t[T].x*I,o.push(u.x,u.y,u.z),f.x=w/e,f.y=T/(t.length-1),a.push(f.x,f.y);let A=l[3*T+0]*_,L=l[3*T+1],z=l[3*T+0]*I;c.push(A,L,z)}}for(let w=0;w<e;w++)for(let y=0;y<t.length-1;y++){let _=y+w*t.length,I=_,T=_+t.length,A=_+t.length+1,L=_+1;r.push(I,T,L),r.push(A,L,T)}this.setIndex(r),this.setAttribute("position",new Dt(o,3)),this.setAttribute("uv",new Dt(a,2)),this.setAttribute("normal",new Dt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var cr=class s extends oe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new C,h=new at;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(a,3)),this.setAttribute("uv",new Dt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hr=class s extends oe{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],p=n/2,m=0;w(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(d,2));function w(){let _=new C,I=new C,T=0,A=(e-t)/n;for(let L=0;L<=r;L++){let z=[],b=L/r,S=b*(e-t)+t;for(let H=0;H<=i;H++){let F=H/i,B=F*l+a,J=Math.sin(B),N=Math.cos(B);I.x=S*J,I.y=-b*n+p,I.z=S*N,u.push(I.x,I.y,I.z),_.set(J,A,N).normalize(),f.push(_.x,_.y,_.z),d.push(F,1-b),z.push(g++)}v.push(z)}for(let L=0;L<i;L++)for(let z=0;z<r;z++){let b=v[z][L],S=v[z+1][L],H=v[z+1][L+1],F=v[z][L+1];t>0&&(h.push(b,S,F),T+=3),e>0&&(h.push(S,H,F),T+=3)}c.addGroup(m,T,0),m+=T}function y(_){let I=g,T=new at,A=new C,L=0,z=_===!0?t:e,b=_===!0?1:-1;for(let H=1;H<=i;H++)u.push(0,p*b,0),f.push(0,b,0),d.push(.5,.5),g++;let S=g;for(let H=0;H<=i;H++){let B=H/i*l+a,J=Math.cos(B),N=Math.sin(B);A.x=z*N,A.y=p*b,A.z=z*J,u.push(A.x,A.y,A.z),f.push(0,b,0),T.x=J*.5+.5,T.y=N*.5*b+.5,d.push(T.x,T.y),g++}for(let H=0;H<i;H++){let F=I+H,B=S+H;_===!0?h.push(B,B+1,F):h.push(B+1,B,F),L+=3}c.addGroup(m,L,_===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sh=class s extends oe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(r.slice(),3)),this.setAttribute("uv",new Dt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let y=new C,_=new C,I=new C;for(let T=0;T<e.length;T+=3)d(e[T+0],y),d(e[T+1],_),d(e[T+2],I),l(y,_,I,w)}function l(w,y,_,I){let T=I+1,A=[];for(let L=0;L<=T;L++){A[L]=[];let z=w.clone().lerp(_,L/T),b=y.clone().lerp(_,L/T),S=T-L;for(let H=0;H<=S;H++)H===0&&L===T?A[L][H]=z:A[L][H]=z.clone().lerp(b,H/S)}for(let L=0;L<T;L++)for(let z=0;z<2*(T-L)-1;z++){let b=Math.floor(z/2);z%2===0?(f(A[L][b+1]),f(A[L+1][b]),f(A[L][b])):(f(A[L][b+1]),f(A[L+1][b+1]),f(A[L+1][b]))}}function c(w){let y=new C;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(w),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let w=new C;for(let y=0;y<r.length;y+=3){w.x=r[y+0],w.y=r[y+1],w.z=r[y+2];let _=p(w)/2/Math.PI+.5,I=m(w)/Math.PI+.5;o.push(_,1-I)}g(),u()}function u(){for(let w=0;w<o.length;w+=6){let y=o[w+0],_=o[w+2],I=o[w+4],T=Math.max(y,_,I),A=Math.min(y,_,I);T>.9&&A<.1&&(y<.2&&(o[w+0]+=1),_<.2&&(o[w+2]+=1),I<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function d(w,y){let _=w*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){let w=new C,y=new C,_=new C,I=new C,T=new at,A=new at,L=new at;for(let z=0,b=0;z<r.length;z+=9,b+=6){w.set(r[z+0],r[z+1],r[z+2]),y.set(r[z+3],r[z+4],r[z+5]),_.set(r[z+6],r[z+7],r[z+8]),T.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),L.set(o[b+4],o[b+5]),I.copy(w).add(y).add(_).divideScalar(3);let S=p(I);v(T,b+0,w,S),v(A,b+2,y,S),v(L,b+4,_,S)}}function v(w,y,_,I){I<0&&w.x===1&&(o[y]=w.x-1),_.x===0&&_.z===0&&(o[y]=I/2/Math.PI+.5)}function p(w){return Math.atan2(w.z,-w.x)}function m(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var ur=class extends lr{constructor(t){super(t),this.uuid=Sn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new lr().fromJSON(i))}return this}},r_={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=ip(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=h_(s,t,r,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let g=e;g<i;g+=e)u=s[g],f=s[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Kr(r,o,e,a,l,d,0),o}};function ip(s,t,e,n,i){let r,o;if(i===b_(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Td(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Td(r,s[r],s[r+1],o);return o&&Ga(o,o.next)&&($r(o),o=o.next),o}function as(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ga(e,e.next)||we(e.prev,e,e.next)===0)){if($r(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Kr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&m_(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?a_(s,n,i,r):o_(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),$r(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=l_(as(s),t,e),Kr(s,t,e,n,i,r,2)):o===2&&c_(s,t,e,n,i,r):Kr(as(s),t,e,n,i,r,1);break}}}function o_(s){let t=s.prev,e=s,n=s.next;if(we(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=i>r?i>o?i:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Fs(i,a,r,l,o,c,g.x,g.y)&&we(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function a_(s,t,e,n){let i=s.prev,r=s,o=s.next;if(we(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,v=a>l?a>c?a:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,m=rh(d,g,t,e,n),w=rh(v,p,t,e,n),y=s.prevZ,_=s.nextZ;for(;y&&y.z>=m&&_&&_.z<=w;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==i&&y!==o&&Fs(a,h,l,u,c,f,y.x,y.y)&&we(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=v&&_.y>=g&&_.y<=p&&_!==i&&_!==o&&Fs(a,h,l,u,c,f,_.x,_.y)&&we(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==i&&y!==o&&Fs(a,h,l,u,c,f,y.x,y.y)&&we(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=w;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=p&&_!==i&&_!==o&&Fs(a,h,l,u,c,f,_.x,_.y)&&we(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function l_(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Ga(i,r)&&sp(i,n,n.next,r)&&Zr(i,r)&&Zr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),$r(n),$r(n.next),n=s=r),n=n.next}while(n!==s);return as(n)}function c_(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&x_(o,a)){let l=rp(o,a);o=as(o,o.next),l=as(l,l.next),Kr(o,t,e,n,i,r,0),Kr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function h_(s,t,e,n){let i=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=ip(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(v_(c));for(i.sort(u_),r=0;r<i.length;r++)e=f_(i[r],e);return e}function u_(s,t){return s.x-t.x}function f_(s,t){let e=d_(s,t);if(!e)return t;let n=rp(e,s);return as(n,n.next),as(e,e.next)}function d_(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Fs(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Zr(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&p_(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function p_(s,t){return we(s.prev,s,t.prev)<0&&we(t.next,s,s.next)<0}function m_(s,t,e,n){let i=s;do i.z===0&&(i.z=rh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,g_(i)}function g_(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function rh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function v_(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Fs(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function x_(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!y_(s,t)&&(Zr(s,t)&&Zr(t,s)&&__(s,t)&&(we(s.prev,s,t.prev)||we(s,t.prev,t))||Ga(s,t)&&we(s.prev,s,s.next)>0&&we(t.prev,t,t.next)>0)}function we(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ga(s,t){return s.x===t.x&&s.y===t.y}function sp(s,t,e,n){let i=$o(we(s,t,e)),r=$o(we(s,t,n)),o=$o(we(e,n,s)),a=$o(we(e,n,t));return!!(i!==r&&o!==a||i===0&&Zo(s,e,t)||r===0&&Zo(s,n,t)||o===0&&Zo(e,s,n)||a===0&&Zo(e,t,n))}function Zo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function $o(s){return s>0?1:s<0?-1:0}function y_(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&sp(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Zr(s,t){return we(s.prev,s,s.next)<0?we(s,t,s.next)>=0&&we(s,s.prev,t)>=0:we(s,t,s.prev)<0||we(s,s.next,t)<0}function __(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function rp(s,t){let e=new oh(s.i,s.x,s.y),n=new oh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Td(s,t,e,n){let i=new oh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function $r(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function oh(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function b_(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var kr=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Ad(t),Rd(n,t);let o=t.length;e.forEach(Ad);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Rd(n,e[l]);let a=r_.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ad(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Rd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Ca=class s extends oe{constructor(t=new ur([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Dt(i,3)),this.setAttribute("uv",new Dt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:M_,y,_=!1,I,T,A,L;m&&(y=m.getSpacedPoints(h),_=!0,f=!1,I=m.computeFrenetFrames(h,!1),T=new C,A=new C,L=new C),f||(p=0,d=0,g=0,v=0);let z=a.extractPoints(c),b=z.shape,S=z.holes;if(!kr.isClockWise(b)){b=b.reverse();for(let $=0,R=S.length;$<R;$++){let ut=S[$];kr.isClockWise(ut)&&(S[$]=ut.reverse())}}let F=kr.triangulateShape(b,S),B=b;for(let $=0,R=S.length;$<R;$++){let ut=S[$];b=b.concat(ut)}function J($,R,ut){return R||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(R,ut)}let N=b.length,j=F.length;function q($,R,ut){let ht,nt,lt,It=$.x-R.x,yt=$.y-R.y,M=ut.x-$.x,x=ut.y-$.y,P=It*It+yt*yt,O=It*x-yt*M;if(Math.abs(O)>Number.EPSILON){let G=Math.sqrt(P),W=Math.sqrt(M*M+x*x),et=R.x-yt/G,Q=R.y+It/G,ot=ut.x-x/W,Tt=ut.y+M/W,rt=((ot-et)*x-(Tt-Q)*M)/(It*x-yt*M);ht=et+It*rt-$.x,nt=Q+yt*rt-$.y;let Et=ht*ht+nt*nt;if(Et<=2)return new at(ht,nt);lt=Math.sqrt(Et/2)}else{let G=!1;It>Number.EPSILON?M>Number.EPSILON&&(G=!0):It<-Number.EPSILON?M<-Number.EPSILON&&(G=!0):Math.sign(yt)===Math.sign(x)&&(G=!0),G?(ht=-yt,nt=It,lt=Math.sqrt(P)):(ht=It,nt=yt,lt=Math.sqrt(P/2))}return new at(ht/lt,nt/lt)}let dt=[];for(let $=0,R=B.length,ut=R-1,ht=$+1;$<R;$++,ut++,ht++)ut===R&&(ut=0),ht===R&&(ht=0),dt[$]=q(B[$],B[ut],B[ht]);let xt=[],vt,Qt=dt.concat();for(let $=0,R=S.length;$<R;$++){let ut=S[$];vt=[];for(let ht=0,nt=ut.length,lt=nt-1,It=ht+1;ht<nt;ht++,lt++,It++)lt===nt&&(lt=0),It===nt&&(It=0),vt[ht]=q(ut[ht],ut[lt],ut[It]);xt.push(vt),Qt=Qt.concat(vt)}for(let $=0;$<p;$++){let R=$/p,ut=d*Math.cos(R*Math.PI/2),ht=g*Math.sin(R*Math.PI/2)+v;for(let nt=0,lt=B.length;nt<lt;nt++){let It=J(B[nt],dt[nt],ht);ft(It.x,It.y,-ut)}for(let nt=0,lt=S.length;nt<lt;nt++){let It=S[nt];vt=xt[nt];for(let yt=0,M=It.length;yt<M;yt++){let x=J(It[yt],vt[yt],ht);ft(x.x,x.y,-ut)}}}let ee=g+v;for(let $=0;$<N;$++){let R=f?J(b[$],Qt[$],ee):b[$];_?(A.copy(I.normals[0]).multiplyScalar(R.x),T.copy(I.binormals[0]).multiplyScalar(R.y),L.copy(y[0]).add(A).add(T),ft(L.x,L.y,L.z)):ft(R.x,R.y,0)}for(let $=1;$<=h;$++)for(let R=0;R<N;R++){let ut=f?J(b[R],Qt[R],ee):b[R];_?(A.copy(I.normals[$]).multiplyScalar(ut.x),T.copy(I.binormals[$]).multiplyScalar(ut.y),L.copy(y[$]).add(A).add(T),ft(L.x,L.y,L.z)):ft(ut.x,ut.y,u/h*$)}for(let $=p-1;$>=0;$--){let R=$/p,ut=d*Math.cos(R*Math.PI/2),ht=g*Math.sin(R*Math.PI/2)+v;for(let nt=0,lt=B.length;nt<lt;nt++){let It=J(B[nt],dt[nt],ht);ft(It.x,It.y,u+ut)}for(let nt=0,lt=S.length;nt<lt;nt++){let It=S[nt];vt=xt[nt];for(let yt=0,M=It.length;yt<M;yt++){let x=J(It[yt],vt[yt],ht);_?ft(x.x,x.y+y[h-1].y,y[h-1].x+ut):ft(x.x,x.y,u+ut)}}}K(),st();function K(){let $=i.length/3;if(f){let R=0,ut=N*R;for(let ht=0;ht<j;ht++){let nt=F[ht];Ft(nt[2]+ut,nt[1]+ut,nt[0]+ut)}R=h+p*2,ut=N*R;for(let ht=0;ht<j;ht++){let nt=F[ht];Ft(nt[0]+ut,nt[1]+ut,nt[2]+ut)}}else{for(let R=0;R<j;R++){let ut=F[R];Ft(ut[2],ut[1],ut[0])}for(let R=0;R<j;R++){let ut=F[R];Ft(ut[0]+N*h,ut[1]+N*h,ut[2]+N*h)}}n.addGroup($,i.length/3-$,0)}function st(){let $=i.length/3,R=0;St(B,R),R+=B.length;for(let ut=0,ht=S.length;ut<ht;ut++){let nt=S[ut];St(nt,R),R+=nt.length}n.addGroup($,i.length/3-$,1)}function St($,R){let ut=$.length;for(;--ut>=0;){let ht=ut,nt=ut-1;nt<0&&(nt=$.length-1);for(let lt=0,It=h+p*2;lt<It;lt++){let yt=N*lt,M=N*(lt+1),x=R+ht+yt,P=R+nt+yt,O=R+nt+M,G=R+ht+M;kt(x,P,O,G)}}}function ft($,R,ut){l.push($),l.push(R),l.push(ut)}function Ft($,R,ut){Vt($),Vt(R),Vt(ut);let ht=i.length/3,nt=w.generateTopUV(n,i,ht-3,ht-2,ht-1);Kt(nt[0]),Kt(nt[1]),Kt(nt[2])}function kt($,R,ut,ht){Vt($),Vt(R),Vt(ht),Vt(R),Vt(ut),Vt(ht);let nt=i.length/3,lt=w.generateSideWallUV(n,i,nt-6,nt-3,nt-2,nt-1);Kt(lt[0]),Kt(lt[1]),Kt(lt[3]),Kt(lt[1]),Kt(lt[2]),Kt(lt[3])}function Vt($){i.push(l[$*3+0]),i.push(l[$*3+1]),i.push(l[$*3+2])}function Kt($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return w_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Aa[i.type]().fromJSON(i)),new s(n,t.options)}},M_={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new at(r,o),new at(a,l),new at(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],g=t[i*3+2],v=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new at(o,1-l),new at(c,1-u),new at(f,1-g),new at(v,1-m)]:[new at(a,1-l),new at(h,1-u),new at(d,1-g),new at(p,1-m)]}};function w_(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ia=class s extends sh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var cn=class s extends oe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new C,f=new C,d=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let w=[],y=m/n,_=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let I=0;I<=e;I++){let T=I/e;u.x=-t*Math.cos(i+T*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+T*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(T+_,1-y),w.push(c++)}h.push(w)}for(let m=0;m<n;m++)for(let w=0;w<e;w++){let y=h[m][w+1],_=h[m][w],I=h[m+1][w],T=h[m+1][w+1];(m!==0||o>0)&&d.push(y,_,T),(m!==n-1||l<Math.PI)&&d.push(_,I,T)}this.setIndex(d),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(v,3)),this.setAttribute("uv",new Dt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var jr=class s extends oe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new C,u=new C,f=new C;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){let v=g/i*r,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){let v=(i+1)*d+g-1,p=(i+1)*(d-1)+g-1,m=(i+1)*(d-1)+g,w=(i+1)*d+g;o.push(v,p,w),o.push(p,m,w)}this.setIndex(o),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Pa=class s extends oe{constructor(t=new Ea(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,l=new C,c=new at,h=new C,u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(d,2));function v(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),w(),m()}function p(y){h=t.getPointAt(y/e,h);let _=o.normals[y],I=o.binormals[y];for(let T=0;T<=i;T++){let A=T/i*Math.PI*2,L=Math.sin(A),z=-Math.cos(A);l.x=z*_.x+L*I.x,l.y=z*_.y+L*I.y,l.z=z*_.z+L*I.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let _=1;_<=i;_++){let I=(i+1)*(y-1)+(_-1),T=(i+1)*y+(_-1),A=(i+1)*y+_,L=(i+1)*(y-1)+_;g.push(I,T,L),g.push(T,A,L)}}function w(){for(let y=0;y<=e;y++)for(let _=0;_<=i;_++)c.x=y/e,c.y=_/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Aa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Be=class extends xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qd,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_n=class extends Be{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return De(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function jo(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function S_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function E_(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Cd(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function op(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}var Ui=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ah=class extends Ui{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yf,endingEnd:yf}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case _f:r=t,a=2*e-n;break;case bf:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _f:o=t,l=2*n-e;break;case bf:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,w=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,y=(-1-d)*p+(1.5+d)*v+.5*g,_=d*p-d*v;for(let I=0;I!==a;++I)r[I]=m*o[h+I]+w*o[c+I]+y*o[l+I]+_*o[u+I];return r}},lh=class extends Ui{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ch=class extends Ui{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Rn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jo(e,this.TimeBufferType),this.values=jo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:jo(t.times,Array),values:jo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ah(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case $s:e=this.InterpolantFactoryMethodDiscrete;break;case js:e=this.InterpolantFactoryMethodLinear;break;case xl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return js;case this.InterpolantFactoryMethodSmooth:return xl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&S_(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===xl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=js;var ki=class extends Rn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=$s;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends Rn{};La.prototype.ValueTypeName="color";var mi=class extends Rn{};mi.prototype.ValueTypeName="number";var hh=class extends Ui{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Qe.slerpFlat(r,0,o,c-a,o,c,l);return r}},gi=class extends Rn{InterpolantFactoryMethodLinear(t){return new hh(this.times,this.values,this.getValueSize(),t)}};gi.prototype.ValueTypeName="quaternion";gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=$s;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends Rn{};vi.prototype.ValueTypeName="vector";var Na=class{constructor(t="",e=-1,n=[],i=S0){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Sn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(A_(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(Rn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=E_(l);l=Cd(l,1,h),c=Cd(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new mi(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,v){if(d.length!==0){let p=[],m=[];op(d,p,m,g),p.length!==0&&v.push(new u(f,p,m))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)d[f[g].morphTargets[v]]=-1;for(let v in d){let p=[],m=[];for(let w=0;w!==f[g].morphTargets.length;++w){let y=f[g];p.push(y.time),m.push(y.morphTarget===v?1:0)}i.push(new mi(".morphTargetInfluence["+v+"]",p,m))}l=d.length*o}else{let d=".bones["+e[u].name+"]";n(vi,d+".position",f,"pos",i),n(gi,d+".quaternion",f,"rot",i),n(vi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function T_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mi;case"vector":case"vector2":case"vector3":case"vector4":return vi;case"color":return La;case"quaternion":return gi;case"bool":case"boolean":return ki;case"string":return Oi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function A_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=T_(s.type);if(s.times===void 0){let e=[],n=[];op(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var Pi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},uh=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},R_=new uh,xi=class{constructor(t){this.manager=t!==void 0?t:R_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ai={},fh=class extends Error{constructor(t,e){super(t),this.response=e}},Jr=class extends xi{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Pi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(ai[t]!==void 0){ai[t].push({onLoad:e,onProgress:n,onError:i});return}ai[t]=[],ai[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ai[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,v=0,p=new ReadableStream({start(m){w();function w(){u.read().then(({done:y,value:_})=>{if(y)m.close();else{v+=_.byteLength;let I=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let T=0,A=h.length;T<A;T++){let L=h[T];L.onProgress&&L.onProgress(I)}m.enqueue(_),w()}},y=>{m.error(y)})}}});return new Response(p)}else throw new fh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Pi.add(t,c);let h=ai[t];delete ai[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=ai[t];if(h===void 0)throw this.manager.itemError(t),c;delete ai[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var dh=class extends xi{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Pi.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Br("img");function l(){h(),Pi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Da=class extends xi{constructor(t){super(t)}load(t,e,n,i){let r=new He,o=new dh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},fr=class extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ua=class extends fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Jl=new Ot,Id=new C,Pd=new C,Qr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Id.setFromMatrixPosition(t.matrixWorld),e.position.copy(Id),Pd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pd),e.updateMatrixWorld(),Jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ph=class extends Qr{constructor(){super(new Ue(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Js*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},dr=class extends fr{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ph}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ld=new Ot,Rr=new C,Ql=new C,mh=class extends Qr{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new $t(2,1,1,1),new $t(0,1,1,1),new $t(3,1,1,1),new $t(1,1,1,1),new $t(3,0,1,1),new $t(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Rr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Rr),Ql.copy(n.position),Ql.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ql),n.updateMatrixWorld(),i.makeTranslation(-Rr.x,-Rr.y,-Rr.z),Ld.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ld)}},ls=class extends fr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new mh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},gh=class extends Qr{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pr=class extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new gh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Fi=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},mr=class extends oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ka=class extends xi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Pi.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Pi.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Pi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Pi.add(t,l),r.manager.itemStart(t)}};var Dh="\\[\\]\\.:\\/",C_=new RegExp("["+Dh+"]","g"),Uh="[^"+Dh+"]",I_="[^"+Dh.replace("\\.","")+"]",P_=/((?:WC+[\/:])*)/.source.replace("WC",Uh),L_=/(WCOD+)?/.source.replace("WCOD",I_),N_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uh),D_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uh),U_=new RegExp("^"+P_+L_+N_+D_+"$"),k_=["material","materials","bones","map"],vh=class{constructor(t,e,n){let i=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(C_,"")}static parseTrackName(t){let e=U_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);k_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=vh;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xh);var Z={title:"Night Market Kitchen",tagline:"A rainy night, one small fire, and hungry guests",loading:"Lighting the stove",failed:"The game could not start. Please reload the page",won:"₩{n}",night:"Night {n}",daily:"Tonight’s Special",guests:"Guest {n}/{m}",startNew:"Open the stall",startJob:"Open for night {n}",cont:"Back to the stall",dailyBtn:"Open Tonight’s Special",dailyDone:"Play Tonight’s Special again",keysTitle:"Cook what guests order, then hand over the plate",keys:"1 to 4 cook, Space serves, Esc pauses",pick:"Pick a night",book:"Regulars",bookSub:"{n}/12 regulars met",close:"Close",restart:"Start over",restartAsk:"All your money and regulars will be gone. Start over?",yes:"Start over",no:"Keep my stall",pause:"Taking a break",resume:"Back to cooking",again:"Restart this night",quit:"Title screen",sound:"Sound",on:"on",off:"off",help:["When a ring lights up, tap that spot. Green means now, red means you are late.","Finished food goes on the front shelf. Tap a plate to serve it.","Tap a guest to read your note about them."],go:"Light the stove",fine:"Got it",next:"Next night",againShort:"Try again",home:"Title screen",shop:"Fix up the stall",buy:"₩{n}",need:"₩{n} short",owned:"Owned",res:{sales:"Food",tips:"Tips",burn:"Burnt food",sum:"Earned tonight",happy:"Guests {n}% happy",miss:"{n} left unserved",perfect:"{n} cooked just right",next2:"60% happy earns 2 stars",next3:"88% happy with nobody left waiting earns 3 stars",promo:"You are now: {r}"},say3:["Tomorrow’s batch will be better.","Everyone went home full.","The whole street is talking about you."],ranks:["New stall owner","Alley cook","Talk of the street","Night market star","Night market legend"],menu:{bread:"Egg bread",eomuk:"Fish cake",tteok:"Tteokbokki",jeon:"Scallion pancake",kkochi:"Chicken skewer",guksu:"Noodle soup",hotteok:"Hotteok",sundae:"Soondae stir-fry"},prices:{bread:"2,000",eomuk:"1,500",tteok:"3,500",jeon:"6,000",kkochi:"4,000",guksu:"5,000",hotteok:"2,500",sundae:"7,000"},signs:["Milky Way Karaoke","Moonlight Barber","Dawn Diner","Nest Inn","Odd Comics","Granny’s Mill"],places:["Rainy Alley","Riverside Market","Harbor Fireworks"],usual:"My usual, please",usualShort:"The usual",crispy:"Crispy",soft:"Soft",served:"The shelf is full. Serve a plate first",nobody:"Nobody ordered this. Tap again to clear it",cleared:"Cleared",grades:{perfect:"Just right",good:"Tasty",dark:"A bit dark",raw:"Undercooked",burnt:"Burnt"},tipUp:"Tip ₩{n}",pair:"Served together",coinAll:"Got every coin",tiny:"Please make the window a little bigger",stars:"{n} stars",wait:"Patience left",how:{bread:{new:"Tap an empty mold to pour batter",egg:"Tap again to crack an egg in",cook:"Wait until the edge turns golden",flip:"Now! Tap to flip it",cook2:"Brown the other side too",take:"Done. Tap to take it out"},eomuk:{new:"Tap the pot to drop in a skewer",cook:"Wait until it swells and floats",take:"It’s floating. Tap to lift it out",broth:"The broth is thin. Tap the middle to top it up"},tteok:{new:"Tap the pan to add rice cakes and sauce",cook:"Stir each spot before it sticks",stir:"The glowing spot is sticking. Stir it",take:"Nice and glossy. Tap the bowl to fill it"},jeon:{new:"Tap the pan to spread the batter",top:"Add scallions and seafood",cook:"Cook until it slides in the pan",flip:"Now! Tap to toss it",catch:"Tap again to catch it as it falls",cook2:"Crisp up the other side",take:"Done. Tap to plate it"},kkochi:{new:"Tap the grill to lay down a skewer",cook:"Give the bottom a moment to cook",turn:"Tap to turn it. Grill all four sides",glaze:"Tap to brush on the glaze",take:"It shines. Tap to plate it"},guksu:{new:"Drop noodles into the boiling pot",cook:"Wait for the foam to climb to the rim",splash:"Add cold water before it spills. Three times in all",take:"They’re clear now. Tap to lift them out"},hotteok:{new:"Put dough on the griddle",cook:"Cook until the bottom sets",flip:"Now! Flip it",press:"Press it flat with two taps",puff:"Wait for it to puff. Press again and the sugar leaks",take:"All puffed up. Tap to take it off"},sundae:{new:"Tap the pan to add everything",toss:"Tap to toss the pan",beat:"Tap again as it lands for a smoky kick",take:"All done. Tap the bowl to fill it"},serve:"Tap the plate to serve it",coin:"Tap the money your guest left"},nights:[["First Fire","Thirty years I cooked on this stove. A good fire isn’t a big one. It’s one you keep an eye on. Start with egg bread.","Granny, the old owner","Cook egg bread once on each side.","“Not bad for a first night.” Granny left you her apron."],["Smell of Rain","They say it’ll rain tonight. How about getting some fish cakes in the pot?","The night nurse","New dish: fish cake. Drop it in, and lift it out when it floats.","The smell of broth reached the far end of the alley."],["School’s Out","There’s three of us. Do you have tteokbokki? If not, we’ll wait until you do.","Three students","New dish: tteokbokki. Stir the spots that stick. Serve a group together for a bigger tip.","The girls left a tiny note on the wall: “Best food ever.”"],["Thunder Night","Nights like this call for scallion pancakes. Rain and a hot pan sound just the same.","The taxi driver","New dish: scallion pancake. Toss it to flip it. If rain pools on the tent, tap to knock it off.","All that thunder, and not one empty stool."],["To the River","A spot opened up at the riverside market. There’s a kid who comes by with a piggy bank. Be nice.","The market manager","New dish: chicken skewer. Grill all four sides, then brush on the glaze.","Bori’s piggy bank got lighter. Bori got full."],["Blackout","The power’s been shaky all along the river. You did pack candles, right?","The old watchman","If the lights go out, tap the candles. Guests lose patience faster in the dark.","Three candles got you through. Everyone said it tasted better."],["The Big Win","We won today! It’s not all eleven of us, just four for now. Noodles, please!","The soccer captain","New dish: noodle soup. Add cold water three times as the foam climbs.","For the first time, the noodle pot ran dry."],["Hard to Please","I have heard about you. I will say little. Let your plates do the talking.","The food critic","The critic orders three plates. Cook each one the way it was asked for.","Just one line in the notebook: “I will be back.”"],["Sea Wind","The harbor wind tests people. If it blows out your fire, stay calm and light it again.","The ship captain","New dish: hotteok. Press it twice and take it once it puffs. Relight any stove the wind blows out.","The captain only smiled once the wind had died down."],["Dinner for Two","This is where we first met. Two soondae stir-fries, same as that night, please.","The couple","New dish: soondae stir-fry. Toss it on the beat. Couples like to be served together.","They walked home under one umbrella."],["Before the Storm","Every boat’s tied up. Anyone with nowhere to go is headed for your stall.","The ship captain","Rain, big groups and a blackout, all in one night. Cook a few plates ahead.","Even the storm couldn’t take this tent."],["Fireworks","Everyone’s coming tonight. So am I. As a guest.","Granny, the old owner","All your regulars are coming. Do you remember their usual?","“This fire is yours now.” Granny finished every bite of her egg bread."]],dailyNote:["Tonight’s Special","This menu is for one night only. The weather and the guests change every day.","The market notice board","Each day’s menu comes only once.","Another good night at the stall."],reg:{carp:["The carpenter","Egg bread, crispy",["I always have one before the first bus.","My daughter packs my lunch now. I told her about your egg bread, and she got jealous.","See this stool leg? I fixed it. You paid me in egg bread."]],nurse:["The night nurse","Fish cake, strong broth",["The ten minutes before my shift are the best part of my day.","A baby was born on my ward today. A rainy day baby.","No more night shifts for me. Can I still come by in the daytime?"]],girl:["Haneul, a student","Tteokbokki, any time",["Exams are over! Not too hot, just good.","I had a fight with my friend. We sat down here, and she talked first.","I got in! I said I’d come here if I did."]],taxi:["The taxi driver","Scallion pancake, crispy",["Rainy nights mean more fares and a bigger appetite.","A passenger asked me to bring them here. They didn’t believe I’m a regular.","Thirty years without an accident. I’ll take a pancake over a medal."]],bori:["Little Bori","Egg bread, soft",["I brought my piggy bank. One, two, three…","I earned this one running errands.","It’s full! I’m still going to spend it here."]],radio:["The radio writer","Chicken skewer, soft",["I can always write when I sit here.","This alley was on last night’s show. I kept the name secret.","I finished the script for our last show right here."]],ball:["The soccer captain","Noodle soup, a big bowl",["After a match, it has to be noodles!","We lost. I’m still hungry, though.","It’s the final. We’ve never lost on a noodle day."]],critic:["The food critic","Scallion pancake, soft",["Hm.","…You changed the salt. Or perhaps it’s the rain.","I left my notebook at home. Tonight I’m only here to eat."]],captain:["The ship captain","Hotteok, crispy",["Sweet things are rare at sea.","My son wants to go to sea. I meant to talk him out of it. I bought him a hotteok.","We sail at dawn. Pack me six. I’m joking."]],lover:["The umbrella couple","Soondae stir-fry, together",["On a rainy day, one umbrella is plenty.","We’re moving here next month. Just around the corner.","We brought you a wedding invitation. It’s the first one."]],guard:["The old watchman","Noodle soup, no hurry",["On my rounds, I feel better once I see your light.","I’ve counted every street lamp in this neighborhood. Thirty-two.","This is my last year of rounds. I’m leaving the light to you."]],owner:["Granny, the old owner","Egg bread, the old way",["Don’t mind me. Watch your fire.","You’re better at this than I was. Keep that to yourself.","This fire is yours now."]]},notFound:"Not met yet",ev:{rain:["Here comes the rain","Guests crowd in under the tent"],pools:["The tent is sagging","Tap the pooled water to knock it off"],poolsok:"What a splash!",coin:["Bori’s piggy bank","Tap all the rolling coins"],dark:["Blackout","Tap the three candles to light them"],darkok:"Candles lit",lit:"The power is back",gust:["A gust of wind","Tap the stoves that went out"],gustok:"The fire is back",group:["A big group","Serve them together for a bigger tip"],critic:["The critic is here","Cook it the way it was asked for"],fire:["The fireworks begin",""],couple:["A couple is here","Serve both plates one after the other"],owner:["Granny is here","Make her egg bread like the first night"],last:["Last guest",""]},bad:{wait:"This is taking a while",left:"Maybe next time"},yum:["Oh, this is it!","I could eat another one","Worth getting wet for","That warms me right up","That smell isn’t fair","I’m bringing my friends"],ok:["That was good","Nice and warm","I’m full"],meh:["Hm, not quite","A little longer next time","It’s a bit burnt"],ups:{plate:["Wider griddles","Cook more at once"],fire:["Stronger burners","Everything cooks faster"],pot:["Bigger pots","Boil more at once"],tent:["Thicker tent","Rain and wind bother guests less"],bulbs:["String lights","A nicer mood means bigger tips"],stool:["One more stool","Seats four guests"],radio:["Old radio","Guests are happy to wait longer"],apron:["New apron","Plates stay warm longer"]}};function kh(s,t){if(t===Xd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===eo||t===za){let e=s.getIndex();if(e===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=e.count-2,i=[];if(t===eo)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}var Wa=class extends xi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Gh(e)}),this.register(function(e){return new Wh(e)}),this.register(function(e){return new Qh(e)}),this.register(function(e){return new tu(e)}),this.register(function(e){return new eu(e)}),this.register(function(e){return new qh(e)}),this.register(function(e){return new Yh(e)}),this.register(function(e){return new Kh(e)}),this.register(function(e){return new Zh(e)}),this.register(function(e){return new Vh(e)}),this.register(function(e){return new $h(e)}),this.register(function(e){return new Xh(e)}),this.register(function(e){return new Jh(e)}),this.register(function(e){return new jh(e)}),this.register(function(e){return new zh(e)}),this.register(function(e){return new nu(e)}),this.register(function(e){return new iu(e)})}load(t,e,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Fi.extractUrlBase(t);o=Fi.resolveURL(c,this.path)}else o=Fi.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){i?i(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new Jr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r,o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===up){try{o[te.KHR_BINARY_GLTF]=new su(t)}catch(u){i&&i(u);return}r=JSON.parse(o[te.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new uu(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case te.KHR_MATERIALS_UNLIT:o[u]=new Hh;break;case te.KHR_DRACO_MESH_COMPRESSION:o[u]=new ru(r,this.dracoLoader);break;case te.KHR_TEXTURE_TRANSFORM:o[u]=new ou;break;case te.KHR_MESH_QUANTIZATION:o[u]=new au;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}};function O_(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}var te={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},zh=class{constructor(t){this.parser=t,this.name=te.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],c,h=new Ut(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Ve);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new pr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ls(h),c.distance=u;break;case"spot":c=new dr(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,yi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},Hh=class{constructor(){this.name=te.KHR_MATERIALS_UNLIT}getMaterialType(){return Tn}extendParams(t,e,n){let i=[];t.color=new Ut(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Ve),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,Pe))}return Promise.all(i)}},Vh=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},Gh=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new at(a,a)}return Promise.all(r)}},Wh=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Xh=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},qh=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new Ut(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Ve)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Pe)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Yh=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Kh=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Ut().setRGB(a[0],a[1],a[2],Ve),Promise.all(r)}},Zh=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},$h=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new Ut().setRGB(a[0],a[1],a[2],Ve),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Pe)),Promise.all(r)}},jh=class{constructor(t){this.parser=t,this.name=te.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},Jh=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Qh=class{constructor(t){this.parser=t,this.name=te.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},tu=class{constructor(t){this.parser=t,this.name=te.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},eu=class{constructor(t){this.parser=t,this.name=te.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},nu=class{constructor(t){this.name=te.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},iu=class{constructor(t){this.name=te.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Cn.TRIANGLES&&c.mode!==Cn.TRIANGLE_STRIP&&c.mode!==Cn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let v=new Ot,p=new C,m=new Qe,w=new C(1,1,1),y=new Yn(g.geometry,g.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,_),l.SCALE&&w.fromBufferAttribute(l.SCALE,_),y.setMatrixAt(_,v.compose(p,m,w));for(let _ in l)if(_==="_COLOR_0"){let I=l[_];y.instanceColor=new yn(I.array,I.itemSize,I.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);ve.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},up="glTF",no=12,ap={JSON:1313821514,BIN:5130562},su=class{constructor(t){this.name=te.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,no),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==up)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-no,r=new DataView(t,no),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===ap.JSON){let c=new Uint8Array(t,no+o,a);this.content=n.decode(c)}else if(l===ap.BIN){let c=no+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ru=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=te.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=cu[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=cu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[t.attributes[h]],d=vr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let v=d.attributes[g],p=l[g];p!==void 0&&(v.normalized=p)}u(d)},a,c,Ve,f)})})}},ou=class{constructor(){this.name=te.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},au=class{constructor(){this.name=te.KHR_MESH_QUANTIZATION}},Xa=class extends Ui{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,g=t*c,v=g-c,p=-2*d+3*f,m=d-f,w=1-p,y=m-f+u;for(let _=0;_!==a;_++){let I=o[v+_+a],T=o[v+_+l]*h,A=o[g+_+a],L=o[g+_]*h;r[_]=w*I+y*T+p*A+m*L}return r}},F_=new Qe,lu=class extends Xa{interpolate_(t,e,n,i){let r=super.interpolate_(t,e,n,i);return F_.fromArray(r).normalize().toArray(r),r}},Cn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},vr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},lp={9728:Ke,9729:ln,9984:bh,9985:Ir,9986:ks,9987:Xn},cp={33071:hi,33648:Or,10497:is},Oh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},B_={CUBICSPLINE:void 0,LINEAR:js,STEP:$s},Fh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function z_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Be({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qn})),s.DefaultMaterial}function hs(s,t,e){for(let n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function yi(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function H_(s,t,e){let n=!1,i=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function V_(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function G_(s){let t,e=s.extensions&&s.extensions[te.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Bh(e.attributes):t=s.indices+":"+Bh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+Bh(s.targets[n]);return t}function Bh(s){let t="",e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function hu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function W_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var X_=new Ot,uu=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new O_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Da(this.options.manager):this.textureLoader=new ka(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Jr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return hs(r,a,i),yi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[te.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Fi.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=Oh[i.type],a=vr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new ge(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Oh[i.type],c=vr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,v,p;if(d&&d!==u){let m=Math.floor(f/d),w="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,y=e.cache.get(w);y||(v=new c(a,m*d,i.count*d/h),y=new Vr(v,d/h),e.cache.add(w,y)),p=new Gr(y,l,f%d/h,g)}else a===null?v=new c(i.count*l):v=new c(a,f,i.count*l),p=new ge(v,l,g);if(i.sparse!==void 0){let m=Oh.SCALAR,w=vr[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,I=new w(o[1],y,i.sparse.count*m),T=new c(o[2],_,i.sparse.count*l);a!==null&&(p=new ge(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let A=0,L=I.length;A<L;A++){let z=I[A];if(p.setX(z,T[A*l]),l>=2&&p.setY(z,T[A*l+1]),l>=3&&p.setZ(z,T[A*l+2]),l>=4&&p.setW(z,T[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let i=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=lp[f.magFilter]||ln,h.minFilter=lp[f.minFilter]||Xn,h.wrapS=cp[f.wrapS]||is,h.wrapT=cp[f.wrapT]||is,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;e.isImageBitmapLoader===!0&&(g=function(v){let p=new He(v);p.needsUpdate=!0,f(p)}),e.load(Fi.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),yi(u,o),u.userData.mimeType=o.mimeType||W_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[te.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[te.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[te.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Xr,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Wr,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Be}loadMaterial(t){let e=this,n=this.json,i=this.extensions,r=n.materials[t],o,a={},l=r.extensions||{},c=[];if(l[te.KHR_MATERIALS_UNLIT]){let u=i[te.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ut(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Ve),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Pe)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Ye);let h=r.alphaMode||Fh.OPAQUE;if(h===Fh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Fh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Tn&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new at(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Tn&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Tn){let u=r.emissiveFactor;a.emissive=new Ut().setRGB(u[0],u[1],u[2],Ve)}return r.emissiveTexture!==void 0&&o!==Tn&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Pe)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),yi(u,r),e.associations.set(u,{materials:t}),r.extensions&&hs(i,u,r),u})}createUniqueName(t){let e=ye.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[te.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return hp(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],h=G_(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[te.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=hp(new oe,c,e),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?z_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let v=h[d],p=o[d],m,w=c[d];if(p.mode===Cn.TRIANGLES||p.mode===Cn.TRIANGLE_STRIP||p.mode===Cn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new sr(v,w):new Yt(v,w),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Cn.TRIANGLE_STRIP?m.geometry=kh(m.geometry,za):p.mode===Cn.TRIANGLE_FAN&&(m.geometry=kh(m.geometry,eo));else if(p.mode===Cn.LINES)m=new _a(v,w);else if(p.mode===Cn.LINE_STRIP)m=new or(v,w);else if(p.mode===Cn.LINE_LOOP)m=new ba(v,w);else if(p.mode===Cn.POINTS)m=new os(v,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&V_(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),yi(m,r),p.extensions&&hs(i,m,p),e.assignFinalMaterial(m),u.push(m)}for(let d=0,g=u.length;d<g;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&hs(i,u[0],r),u[0];let f=new fe;r.extensions&&hs(i,f,r),e.associations.set(f,{meshes:t});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ue(Kd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new nr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),yi(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Ot;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new rr(a,l)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],g=i.samplers[d.sampler],v=d.target,p=v.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,w=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",w)),c.push(g),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],v=u[3],p=u[4],m=[];for(let w=0,y=f.length;w<y;w++){let _=f[w],I=d[w],T=g[w],A=v[w],L=p[w];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let z=n._createAnimationTracks(_,I,T,A,L);if(z)for(let b=0;b<z.length;b++)m.push(z[b])}return new Na(r,void 0,m)})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,X_)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new rs:c.length>1?h=new fe:c.length===1?h=c[0]:h=new ve,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),yi(h,r),r.extensions&&hs(n,h,r),r.matrix!==void 0){let u=new Ot;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,r=new fe;n.name&&(r.name=i.createUniqueName(n.name)),yi(r,n),n.extensions&&hs(e,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof xn||f instanceof He)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(t,e,n,i,r){let o=[],a=t.name?t.name:t.uuid,l=[];Bi[r.path]===Bi.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Bi[r.path]){case Bi.weights:c=mi;break;case Bi.rotation:c=gi;break;case Bi.position:case Bi.scale:c=vi;break;default:switch(n.itemSize){case 1:c=mi;break;case 2:case 3:default:c=vi;break}break}let h=i.interpolation!==void 0?B_[i.interpolation]:js,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+Bi[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=hu(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof gi?lu:Xa;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function q_(s,t,e){let n=t.attributes,i=new tn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),a.normalized){let h=hu(vr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new C,l=new C;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let v=hu(vr[f.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new vn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function hp(s,t,e){let n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=cu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){let o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return re.workingColorSpace!==Ve&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${re.workingColorSpace}" not supported.`),yi(s,t),q_(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?H_(s,t.targets,e):s})}var Jt=s=>new Ut(s),ae=(s=0,t=0,e=0)=>new C(s,t,e),Pt=(s,t=0,e=1)=>Math.min(e,Math.max(t,s)),io=(s,t,e)=>s+(t-s)*e,me=(s,t,e)=>(e=Pt((e-s)/(t-s)),e*e*(3-2*e)),qa=11,We=s=>{qa=s},it=()=>(qa=qa*1103515245+12345&2147483647,qa/2147483647),zi=(s,t,e)=>{let n=Math.sin(s*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)},_e=(s,t=0,e=0)=>{let n=Math.floor(s),i=Math.floor(t),r=Math.floor(e),o=u=>u*u*(3-2*u),a=o(s-n),l=o(t-i),c=o(e-r),h=io;return h(h(h(zi(n,i,r),zi(n+1,i,r),a),h(zi(n,i+1,r),zi(n+1,i+1,r),a),l),h(h(zi(n,i,r+1),zi(n+1,i,r+1),a),h(zi(n,i+1,r+1),zi(n+1,i+1,r+1),a),l),c)*2-1},N1=new Ot,Y_=new Qe,K_=new En,mt=(s=0,t=0,e=0,n=0,i=0,r=0,o=1)=>new Ot().compose(ae(s,t,e),Y_.setFromEuler(K_.set(n,i,r)).clone(),Array.isArray(o)?ae(...o):ae(o,o,o)),jt=class{constructor(){this.p=[],this.n=[],this.c=[],this.w=[],this.m=[],this.i=[]}add(t,e,n={}){if(t=t.clone(),e&&t.applyMatrix4(e),!t.index){let h=t.attributes.position.count;t.setIndex([...Array(h).keys()])}(!t.attributes.normal||n.fix)&&t.computeVertexNormals();let i=t.attributes.position,r=t.attributes.normal,o=this.p.length/3,a=ae(),l=ae(),c=typeof n.col=="function"?null:Jt(n.col??"#fff");for(let h=0;h<i.count;h++){a.fromBufferAttribute(i,h),l.fromBufferAttribute(r,h),this.p.push(a.x,a.y,a.z),this.n.push(l.x,l.y,l.z);let u=c||n.col(a,l);this.c.push(u.r,u.g,u.b,n.surf??1);let f=typeof n.w=="function"?n.w(a,l):n.w||[0,0,0,0];this.w.push(...f);let d=typeof n.m=="function"?n.m(a,l):n.m||[0,0,0,0];this.m.push(...d)}for(let h of t.index.array)this.i.push(h+o);return this}build(){let t=new oe,e=(n,i)=>new ge(new Float32Array(n),i);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("color",e(this.c,4)),t.setAttribute("aw",e(this.w,4)),t.setAttribute("am",e(this.m,4)),t.setIndex(this.i),t.computeBoundingSphere(),t}},Re=(s,t=32)=>new Ra(s.map(([e,n])=>new at(Math.max(e,1e-4),n)),t),Kn=(s,t)=>{let e=s.attributes.position,n=s.attributes.normal,i=ae(),r=ae();for(let o=0;o<e.count;o++)i.fromBufferAttribute(e,o),r.fromBufferAttribute(n,o),i.addScaledVector(r,t(i,r)),e.setXYZ(o,i.x,i.y,i.z);return s.computeVertexNormals(),s},Le=(s,t,e,n=.1,i=4)=>{let r=new pi(1,1,1,i,i,i),o=r.attributes.position,a=ae(),l=ae(),c=r.attributes.normal;n=Math.min(n,s/2,t/2,e/2);for(let h=0;h<o.count;h++){a.fromBufferAttribute(o,h),a.set(a.x*s,a.y*t,a.z*e),l.set(Pt(a.x,-s/2+n,s/2-n),Pt(a.y,-t/2+n,t/2-n),Pt(a.z,-e/2+n,e/2-n));let u=a.clone().sub(l);u.lengthSq()<1e-12&&u.fromBufferAttribute(c,h),u.normalize(),o.setXYZ(h,l.x+u.x*n,l.y+u.y*n,l.z+u.z*n),c.setXYZ(h,u.x,u.y,u.z)}return r},hn=(s,t,e=8,n=24,i=!1)=>new Pa(new Yr(s.map(r=>r.isVector3?r:ae(...r)),i),n,t,e,i),Hi=(s,t,e=16,n=s)=>new hr(n,s,t,e),Ya=(s,t=16,e=12)=>new cn(s,t,e);var le={value:0},Zn=`float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return n3(p)*.55+n3(p*2.1+7.)*.28+n3(p*4.3+3.)*.17;}
vec2 h2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return fract(sin(p)*43758.5453);}`,Z_=s=>{s.fragmentShader=s.fragmentShader.replace("#include <roughnessmap_fragment>","float sf=vColor.a;float roughnessFactor=sf>.87?.82:sf>.62?.38:sf>.37?.32:sf>.12?.08:.5;").replace("#include <metalnessmap_fragment>","float metalnessFactor=(sf>.37&&sf<.62)?.85:0.;").replace("#include <opaque_fragment>",`diffuseColor.a=1.;
#include <opaque_fragment>`)},so={value:1},fu=(s={})=>{let t=new Be({vertexColors:!0,...s});return t.onBeforeCompile=e=>{e.uniforms.glow=so,Z_(e),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float glow;`).replace("#include <emissivemap_fragment>","if(sf<.12)totalEmissiveRadiance+=vColor.rgb*(.05+glow*2.2);")},t.customProgramCacheKey=()=>"surf"+(s.side??0),t},$e=s=>{let t={uD:{value:new $t},uM:{value:new $t(0,0,0,0)},uS:{value:new $t(0,0,0,0)},uSc:{value:Jt("#b8230a")},uT:le},e=new Be({vertexColors:!0,roughness:.6});e.onBeforeCompile=i=>{Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aw,am;varying vec4 vW,vA;varying vec3 vO,vNo;uniform vec4 uM;`).replace("#include <beginnormal_vertex>",`vec3 objectNormal=normal;
#ifdef PRESS
objectNormal=normalize(mix(normal,vec3(normal.x*.5,normal.y*1.6,normal.z*.5),uM.y));
#endif`).replace("#include <begin_vertex>",`vec3 transformed=position;vW=aw;vA=am;
#ifdef PRESS
{float a=length(position.xz)/.031;vec3 d=position;float ang=atan(position.z,position.x);float R=.058*(1.+.05*sin(ang*3.+1.)+.03*sin(ang*7.));float rr=pow(clamp(a,0.,1.),.62);vec3 q=vec3(cos(ang)*rr*R,0.,sin(ang)*rr*R);float up=position.y-.026;float th=.0068+.017*uM.x*(1.-rr*rr);q.y=.006+sign(up)*pow(abs(up)/.031,.45)*th*sqrt(max(0.,1.-pow(rr,8.)));transformed=mix(d,q,uM.y);}
#else
transformed.y*=1.+am.x*(uM.x-1.);transformed.xz*=mix(1.,uM.y,am.y);transformed.y+=uM.z*(position.x*position.x)*am.z;
#endif
vO=transformed;vNo=objectNormal;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vW,vA;varying vec3 vO,vNo;uniform mat3 normalMatrix;uniform vec4 uD,uS;uniform vec3 uSc;uniform float uT;
${Zn}`).replace("#include <color_fragment>",`vec3 raw=vColor.rgb;float kd=vColor.a;float dn=dot(vW,uD);float ws=dot(vW,vec4(1.));dn=ws>0.?dn/ws:0.;
float nA=fb(vO*95.+3.),nB=fb(vO*260.),nC=n3(vO*vec3(40.,40.,40.)+9.);vec3 col=raw;float ro=.62,cook=smoothstep(.08,.75,dn);
bool sd=kd>.965&&kd<.997;if(sd){ // 순대: 껍질 속 당면
 float k=smoothstep(.25,.12,raw.r);float fl=smoothstep(.6,.72,n3(vO*vec3(700.,300.,1100.)))+smoothstep(.62,.74,n3(vO*vec3(1150.,300.,650.)+5.));col=mix(raw,mix(vec3(.05,.018,.014),vec3(.5,.36,.27),min(1.,fl)*.75),k);ro=.3;
}else if(kd>.9){ // 반죽과 고기: 희끄무레 → 노릇 → 갈색 → 탄 자리
 vec3 set=mix(raw,raw*vec3(1.02,.93,.74),cook);col=set;
 float b=dn*1.12-.34+(nA-.5)*1.15+(nB-.5)*.45+vA.w*.32;
 col=mix(col,vec3(.8,.38,.075),smoothstep(.1,.55,b)*min(1.,vA.w*2.));col=mix(col,vec3(.52,.2,.035),smoothstep(.48,1.,b)*min(1.,vA.w*1.6));col=mix(col,vec3(.16,.055,.018),smoothstep(.95,1.5,b)*min(1.,vA.w*1.4));
 ro=mix(.34,.5,cook)-.1*smoothstep(.3,.9,b)+nB*.12;
}else if(kd>.7){ // 흰자: 투명한 기 → 새하양
 col=mix(raw*vec3(.92,.86,.62),raw,cook);float b=dn-1.02+(nA-.5)*.6+vA.w*.35;col=mix(col,vec3(.8,.46,.13),smoothstep(.25,.8,b)*vA.w);ro=mix(.1,.32,cook);
}else if(kd>.5){ // 채소
 col=mix(raw,raw*vec3(.85,.82,.42),cook*.7);col=mix(col,vec3(.24,.12,.03),smoothstep(.75,1.45,dn+(nA-.5)*.8)*.85);ro=.42;
}else if(kd>.3){ // 어묵·떡
 col=mix(raw,raw*vec3(.98,.88,.66),cook*.5);ro=.36;
}else if(kd>.1){ // 그릇
 ro=.28;float sp=step(.72,n3(vO*vec3(420.)));col=mix(raw,raw*.42,sp*vA.w);
}else{ // 설탕물
 col=raw*(.8+.4*nA);ro=.07;}
// 소스 옷: uS.x 두께, uS.y 윤기
float so=sd?uS.x*.35:kd>.3||kd<.1?uS.x*smoothstep(-.1,.45,nA+uS.x*.9-.35)*(1.-vA.z):0.;vec3 sc=uSc*(.72+.5*nA);col=mix(col,sc,so*.93);ro=mix(ro,.16+.12*nB,max(so,uS.y*step(.3,kd)*.8));
// 탄 것
float ch=smoothstep(1.42,1.95,dn+(nA-.5)*.35)*step(.3,kd);col=mix(col,vec3(.02,.014,.01),ch*.94);ro=mix(ro,.85,ch);
diffuseColor.rgb=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(ro,.06,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=0.;").replace("#include <normal_fragment_maps>","if(kd>.3){vec3 q=vO*150.;float e=.35,h0=fb(q);vec3 g=vec3(fb(q+vec3(e,0,0))-h0,fb(q+vec3(0,e,0))-h0,fb(q+vec3(0,0,e))-h0)/e;float k=(kd>.9?.5:.16)*(1.-.45*so);normal=normalize(normal-(normalMatrix*g)*k);}").replace("#include <emissivemap_fragment>","if(kd>.3){float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);totalEmissiveRadiance+=col*(.05+.13*rim)*vec3(1.,.62,.32);}").replace("#include <opaque_fragment>",`diffuseColor.a=1.;
#include <opaque_fragment>`)},e.userData.u=t;let n=s||"";return e.customProgramCacheKey=()=>"food"+n,s==="press"&&(e.defines={...e.defines,PRESS:1}),e},ro=s=>{let t={uT:le,uA:{value:Jt(s.a)},uB:{value:Jt(s.b)},uK:{value:new $t(1,0,s.clear||0,0)},uH:{value:new $t},uSz:{value:s.size||60},uP:{value:new C(-.085,0,.085)}},e=new Be({transparent:!0,roughness:.15});return e.userData.u=t,e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;uniform float uT,uSz;uniform vec3 uA,uB,uP;uniform vec4 uK,uH;${Zn}
// 기포: 칸마다 제 박자로 자라 터진다. xyz=법선 기울기, w=덮은 정도
vec4 bub(vec2 p,float sp,float am){vec2 i=floor(p),f=fract(p);vec4 r=vec4(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec2 o=h2(i+g);float k=fract(uT*sp*(.6+o.x*.8)+o.y*7.);float on=step(1.-am,fract(o.x*13.7+floor(uT*sp*(.6+o.x*.8)+o.y*7.)*.37));vec2 d=g+.2+.6*o-f;float R=(.12+.36*smoothstep(0.,.85,k))*on*step(k,.93);float l=length(d);if(l<R&&R>.02){float z=l/R;r.xy-=d/R*smoothstep(1.,.3,abs(z-.75)*2.);r.z=max(r.z,smoothstep(.72,.98,z));r.w=max(r.w,1.-z*z);}}return r;}`).replace("#include <color_fragment>",`vec2 P=vO.xz*uSz;float w1=fb(vec3(P*.12+vec2(uT*.12,-uT*.09),uT*.25));float zi=clamp(1.-min(min(abs(vO.x-uP.x)*step(.001,abs(uP.x)),9.),9.)*20.,0.,1.);
float hot=uH.x*smoothstep(.075,.0,abs(vO.x-uP.x))+uH.y*smoothstep(.075,.0,abs(vO.x))+uH.z*smoothstep(.075,.0,abs(vO.x-uP.z));
vec4 b1=bub(P*.32+w1*.6,1.1,uK.x*.75),b2=bub(P*.85+11.,1.9,uK.x*.8);
float th=clamp(uK.y,0.,1.4);vec3 cc=mix(uA,uB,clamp(th*.85+(w1-.5)*.5,0.,1.));
cc=mix(cc,uB*.16,smoothstep(.55,1.3,hot)*(.55+.45*w1));cc=mix(cc,cc*1.55+.03,b1.z*.55+b2.z*.4);
cc=mix(cc,mix(cc,vec3(1.,.93,.82),.75),uK.w*smoothstep(.35,.75,w1+b2.w*.4));diffuseColor=vec4(cc,mix(1.,.62+.25*b1.z+.2*b2.z,uK.z));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.09,.17,clamp(th,0.,1.))+.25*smoothstep(.8,1.4,hot);").replace("#include <normal_fragment_maps>","{vec2 g=vec2(fb(vec3(P*.4+vec2(.3,0.),uT*.6))-fb(vec3(P*.4,uT*.6)),fb(vec3(P*.4+vec2(0.,.3),uT*.6))-fb(vec3(P*.4,uT*.6)))*.9;g+=-(b1.xy*.8+b2.xy*.45);normal=normalize(normal-(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz*.75);}")},e.customProgramCacheKey=()=>"liquid",e},oo=(s={})=>{let t={uT:le,uF:{value:Array.from({length:6},()=>new $t(0,0,0,0))},uHeat:{value:1},uC:{value:Jt(s.col||"#23211f")}},e=new Be({vertexColors:!!s.vc,metalness:.55,roughness:.4});return e.userData.u=t,e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;uniform float uT,uHeat;uniform vec3 uC;uniform vec4 uF[6];${Zn}`).replace("#include <color_fragment>",`vec2 P=vO.xz;float nn=fb(vO*70.),n2=n3(vO*vec3(600.,1.,90.));float oil=smoothstep(.42,.62,nn)*.6,fz=0.;vec2 fg=vec2(0.);
for(int i=0;i<6;i++){vec4 f=uF[i];if(f.z<=0.)continue;vec2 d=P-f.xy;float l=length(d),an=atan(d.y,d.x);float e=l-f.z*(1.+.05*sin(an*3.+f.x*90.)+.04*sin(an*7.+f.y*70.));oil=max(oil,smoothstep(.016,.004,e));
 float ring=smoothstep(.013,.002,e)*smoothstep(-.012,.0,e);if(ring*f.w>.01){for(int k=0;k<2;k++){vec2 q=P*(k==0?420.:760.);vec2 c=floor(q),r=fract(q);vec2 h=h2(c+float(k)*17.);float ph=fract(uT*(2.2+h.x*3.)+h.y*9.);float R=(.16+.34*ph)*step(ph,.9);vec2 dd=r-.5-(h-.5)*.35;float L=length(dd);float on=step(1.-f.w*.95,h.x)*ring;if(L<R){fz=max(fz,smoothstep(.45,.95,L/R)*on);fg+=dd/R*on;}}}}
diffuseColor.rgb=uC*(.75+.5*nn)*(.9+.2*n2);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.55+vec3(.028,.016,.004),oil);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.83,.5),fz*.75);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.5+.15*n2,.1,oil);").replace("#include <metalnessmap_fragment>","float metalnessFactor=mix(.6,.15,oil);").replace("#include <normal_fragment_maps>","{vec2 g=vec2(fb(vO*70.+vec3(.3,0.,uT*.35))-fb(vO*70.+vec3(0.,0.,uT*.35)),fb(vO*70.+vec3(0.,0.,.3+uT*.35))-fb(vO*70.+vec3(0.,0.,uT*.35)))*oil*.55+fg*.8;normal=normalize(normal-(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz);}").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(.5,.09,.01)*uHeat*.05*smoothstep(.3,.7,nn);")},e.customProgramCacheKey=()=>"hot",e},fp=()=>{let s={uT:le,uH:{value:1}},t=new Be({roughness:.95});return t.userData.u=s,t.onBeforeCompile=e=>{Object.assign(e.uniforms,s),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=(modelMatrix*vec4(position,1.)).xyz;
#ifdef USE_INSTANCING
vO=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
#endif`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;uniform float uT,uH;${Zn}`).replace("#include <color_fragment>","float a=fb(vO*75.),f=fb(vec3(vO.xz*22.,uT*.7));diffuseColor.rgb=mix(vec3(.02),vec3(.3,.28,.27),smoothstep(.55,.75,a)*.5);").replace("#include <emissivemap_fragment>","float g=smoothstep(.3,.75,1.-a+f*.45-.2);totalEmissiveRadiance+=(vec3(1.,.1,.008)*g*1.5+vec3(1.,.4,.06)*g*g*g*1.1)*uH*(.55+.6*f);")},t.customProgramCacheKey=()=>"coal",t};var $_=1.31,zn=(s=0,t=0,e=0)=>new C(s,t,e),gu=()=>new Qe,Ka=[["hips",-1,[0,.7,0]],["chest",0,[0,.86,0]],["head",1,[0,1.16,-.005]],["uR",1,[.162,1.083,0]],["fR",3,[.196,.888,0]],["hR",4,[.205,.705,0]],["uL",1,[-.162,1.083,0]],["fL",6,[-.196,.888,0]],["hL",7,[-.205,.705,0]],["tR",0,[.078,.7,0]],["sR",9,[.083,.41,0]],["tL",0,[-.078,.7,0]],["sL",11,[-.083,.41,0]]],ao=Object.fromEntries(Ka.map((s,t)=>[s[0],t])),In=s=>{let t=new Ut(s);return[t.r,t.g,t.b]},gp=null,vp=s=>{gp=s};var Bn=(s,t,e,n,i)=>{let r=gp[t];if(!r)throw new Error("part "+t);let o=r.geometry,a=o.attributes.position,l=o.attributes.normal,c=o.attributes.color,h=s.p.length/3,u=zn(),f=zn(),d=new qt().getNormalMatrix(r.matrixWorld);for(let v=0;v<a.count;v++){u.fromBufferAttribute(a,v).applyMatrix4(r.matrixWorld),f.fromBufferAttribute(l,v).applyMatrix3(d).normalize();let p=i?-1:1;s.p.push(u.x*p,u.y,u.z),s.n.push(f.x*p,f.y,f.z);let m=c.getX(v),w=c.getY(v),y=c.getZ(v),_=null,I=0,T=.004;w<T&&y<T&&m>.02?(_=e.a,I=m):m<T&&y<T&&w>.02?(_=e.d,I=w):m<T&&w<T&&y>.02?(_=e.e,I=y):y<T&&Math.abs(m-w)<.03&&m>.02&&(_=e.s,I=m),_&&(m=_[0]*I,w=_[1]*I,y=_[2]*I),s.c.push(m,w,y,c.getW(v));let A=n,L=1,z=0;n===1&&(L=me(.7,.9,u.y),z=0),s.si.push(A,z,0,0),s.sw.push(L,1-L,0,0)}let g=o.index.array;for(let v=0;v<g.length;v+=3)i?s.i.push(h+g[v],h+g[v+2],h+g[v+1]):s.i.push(h+g[v],h+g[v+1],h+g[v+2])},j_=s=>{let t=new oe;return t.setAttribute("position",new Dt(s.p,3)),t.setAttribute("normal",new Dt(s.n,3)),t.setAttribute("color",new Dt(s.c,4)),t.setAttribute("skinIndex",new tr(s.si,4)),t.setAttribute("skinWeight",new Dt(s.sw,4)),t.setIndex(s.i),t},Vi=null,J_=()=>{if(Vi)return Vi;let s={p:[],n:[],c:[],si:[],sw:[],i:[]};Bn(s,"head",{s:[1,1,1]},0);let e=[],n=[],i=s.p,r=$_-.03;for(let o=0;o<i.length;o+=3){e.push(i[o]/.23+.5,(i[o+1]-r)/.23+.5);for(let a=0;a<3;a++)i[o+a]+=s.n[o+a]*.0011;i[o+1]-=1.16,i[o+2]+=.005}for(let o=0;o<s.i.length;o+=3)[0,1,2].every(a=>i[s.i[o+a]*3+2]>.03&&i[s.i[o+a]*3+1]>0)&&n.push(s.i[o],s.i[o+1],s.i[o+2]);return Vi=new oe,Vi.setAttribute("position",new Dt(i,3)),Vi.setAttribute("normal",new Dt(s.n,3)),Vi.setAttribute("uv",new Dt(e,2)),Vi.setIndex(n),Vi},Q_=(s,t,e)=>{s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,256,256),s.lineCap=s.lineJoin="round";let n=t.line||"#3a2018",i=t.old||0,r=104,o=t.ex||49,a=t.eye||19,l=s.createRadialGradient(0,0,0,0,0,27);l.addColorStop(0,`rgba(238,92,70,${.16+.34*e.blush+(t.blush||0)})`),l.addColorStop(1,"rgba(238,92,70,0)");for(let f of[-1,1]){s.save(),s.translate(128+f*66,146-6*e.joy),s.scale(1,.72),s.fillStyle=l,s.fillRect(-30,-30,60,60),s.restore(),s.save(),s.translate(128+f*o,r),s.scale(f,1);let d=e.open*(1-.55*me(.4,1,e.joy));if(e.joy>.72)s.strokeStyle=n,s.lineWidth=6,s.beginPath(),s.arc(0,9,a*1.02,Math.PI*1.13,Math.PI*1.87),s.stroke();else if(d<.16)s.strokeStyle=n,s.lineWidth=5,s.beginPath(),s.arc(0,-8,a*1.05,Math.PI*.16,Math.PI*.84),s.stroke();else{s.save(),s.beginPath(),s.ellipse(0,0,a*1.08,a*1.22*d,0,0,7),s.fillStyle="#fffaf2",s.fill(),s.clip();let v=e.lx*5.5*f,p=e.ly*5;if(s.fillStyle=t.iris||"#5a3420",s.beginPath(),s.ellipse(v,p,a*.78,a*.95,0,0,7),s.fill(),s.fillStyle="#1c0f0c",s.beginPath(),s.ellipse(v,p,a*.5,a*.64,0,0,7),s.fill(),s.fillStyle="#fff",s.beginPath(),s.arc(v+5*f,p-6,a*.27*(1+e.spark*.4),0,7),s.fill(),s.globalAlpha=.6,s.beginPath(),s.arc(v-4*f,p+6,a*.14*(1+e.spark),0,7),s.fill(),s.restore(),s.strokeStyle=n,s.lineWidth=5.4,s.beginPath(),s.ellipse(0,0,a*1.12,a*1.24*d,0,Math.PI*1.06,Math.PI*1.96),s.stroke(),t.lash){s.lineWidth=4;for(let m of[1.8,1.9]){let w=Math.cos(m*Math.PI),y=Math.sin(m*Math.PI);s.beginPath(),s.moveTo(w*a*1.1,y*a*1.2*d),s.lineTo(w*a*1.1+6,y*a*1.2*d-4),s.stroke()}}}s.strokeStyle=t.brow||n,s.lineWidth=t.thick||7;let g=-a-11-9*e.brow;if(s.beginPath(),s.moveTo(-15,g+7*e.tilt),s.quadraticCurveTo(0,g-5,16,g+3-6*e.tilt),s.stroke(),i){s.strokeStyle="rgba(120,60,40,.42)",s.lineWidth=2.6;for(let v of[0,1])s.beginPath(),s.moveTo(a+7,2+v*6),s.lineTo(a+16,-1+v*10),s.stroke();s.beginPath(),s.arc(-2,6,a*1.25,.6,2.2),s.stroke()}if(s.restore(),i&&(s.strokeStyle="rgba(120,60,40,.36)",s.lineWidth=2.8,s.beginPath(),s.moveTo(128+f*26,140),s.quadraticCurveTo(128+f*45,152,128+f*42,172),s.stroke()),t.freckle){s.fillStyle="rgba(150,80,40,.5)";for(let[v,p]of[[52,134],[62,140],[71,133]])s.beginPath(),s.arc(128+f*v,p,2.2,0,7),s.fill()}}s.save(),s.translate(128+(e.shift||0)*6,164);let c=23+10*Math.max(0,e.mouth)-5*Math.max(0,-e.mouth),h=e.mouth,u=e.gap;if(e.puff>.2)s.fillStyle="#8c2f28",s.beginPath(),s.ellipse(0,0,6,7,0,0,7),s.fill(),s.strokeStyle=t.lip||"#a04a3a",s.lineWidth=4,s.stroke();else if(u>.1){let f=new Path2D,d=-5-h*6,g=9+u*30;f.moveTo(-c,d),f.quadraticCurveTo(0,d+9*h,c,d),f.bezierCurveTo(c*.95,g*.75,c*.45,g,0,g),f.bezierCurveTo(-c*.45,g,-c*.95,g*.75,-c,d),s.fillStyle="#6e1a1e",s.fill(f),s.save(),s.clip(f),s.fillStyle="#e0565a",s.beginPath(),s.ellipse(0,g+1,c*.7,5+u*9,0,0,7),s.fill(),h>0&&(s.fillStyle="#fffaf0",s.beginPath(),s.roundRect(-c*.78,d-6,c*1.56,15+u*3,5),s.fill()),s.restore(),s.strokeStyle=t.lip||"#7a2a26",s.lineWidth=4,s.stroke(f)}else s.strokeStyle=t.lip||"#8a3a30",s.lineWidth=t.lip?7:5.2,s.beginPath(),s.moveTo(-c,-h*6),s.quadraticCurveTo(0,h*13,c,-h*6),s.stroke();s.restore(),e.sweat>.1&&(s.fillStyle=`rgba(150,215,245,${.9*e.sweat})`,s.beginPath(),s.moveTo(206,52),s.quadraticCurveTo(222,78,206,82),s.quadraticCurveTo(190,78,206,52),s.fill())},lo={open:1,joy:0,brow:0,tilt:0,mouth:.25,gap:0,lx:0,ly:0,blush:0,sweat:0,spark:0,puff:0},t1={calm:{},hello:{joy:.9,mouth:1,gap:.45,brow:.6},wait:{mouth:.35,brow:.1},eager:{mouth:.8,brow:.8,spark:1,gap:.12},bored:{mouth:-.25,brow:-.2,open:.62,lx:.7},upset:{mouth:-.85,tilt:1,brow:-.6,open:.8,sweat:.2},angry:{mouth:-1,tilt:1.6,brow:-1,open:.72,gap:.2,blush:.6},blow:{puff:1,open:.7,brow:.3},chew:{mouth:.6,joy:.3,blush:.4},yum:{joy:1,mouth:1,gap:.7,brow:.9,blush:1},ok:{mouth:.6,joy:.35,brow:.2},meh:{mouth:-.4,tilt:-.6,open:.8,brow:-.1},wow:{open:1.12,brow:1.2,gap:.6,mouth:.1,spark:1},sad:{mouth:-.7,tilt:-1.3,brow:.2,open:.85,sweat:.4},cry:{joy:.95,mouth:.7,tilt:-1,blush:.9,sweat:1,gap:.2}},_i=zn(),du=zn(),us=zn(),pu=zn(),dp=gu(),F1=gu(),B1=gu(),pp=zn(.034,-.195,0).normalize(),mp=zn(.009,-.183,0).normalize(),co=.198,mu=.2,fs=class{constructor(t,e){this.spec=t;let n=t.c,i={p:[],n:[],c:[],si:[],sw:[],i:[]},r=In(n.skin),o={a:In(n.a),d:In(n.d),e:In(n.e||n.d),s:r},a={e:In(n.leg||"#39404c"),s:r,a:o.a,d:o.d},l={a:In(n.hair),d:In(n.tie||"#d8483a"),e:In(n.pin||"#c9a24a"),s:r},c={a:t.hat==="x_hoodup"?o.a:l.a,d:In(n.hat||"#d8483a"),e:In(n.hat2||"#f4efe2"),s:r};Bn(i,"b_"+t.body,o,1),Bn(i,"head",o,2),t.hair&&Bn(i,"h_"+t.hair,l,2),t.hat&&Bn(i,t.hat,c,2);for(let v of t.x||[])Bn(i,"x_"+v,v==="glasses"?{...c,d:In(n.glass||"#2a2320")}:v==="scarf"?{...c,d:In(n.scarf||"#c8443a")}:l,v==="scarf"?1:2);let h=t.body==="pad"?"pad":"slim",u=t.body==="vest"?{...o,a:o.d,d:o.d}:o;for(let[v,p]of[["R",0],["L",1]])Bn(i,"u_"+h,u,ao["u"+v],p),Bn(i,"f_"+h,u,ao["f"+v],p),Bn(i,"hand",o,ao["h"+v],p),Bn(i,"thigh",a,ao["t"+v],p),Bn(i,"shin",a,ao["s"+v],p);this.b={};let f=Ka.map(([v,p,m])=>{let w=new rs,y=p<0?[0,0,0]:Ka[p][2];return w.position.set(m[0]-y[0],m[1]-y[1],m[2]-y[2]),this.b[v]=w,w});Ka.forEach(([,v],p)=>{v>=0&&f[v].add(f[p])});let d=this.mesh=new sr(j_(i),e);d.add(f[0]),d.updateMatrixWorld(!0),d.bind(new rr(f)),d.castShadow=d.receiveShadow=!0,d.frustumCulled=!1,this.tris=i.i.length/3,this.g=new fe,this.g.add(d);let g=t.size||1;d.scale.setScalar(g),this.size=g,t.kid&&this.b.head.scale.setScalar(1.18),this.cv=document.createElement("canvas"),this.cv.width=this.cv.height=256,this.x=this.cv.getContext("2d"),this.tx=new ar(this.cv),this.tx.colorSpace=Pe,this.fm=new Be({map:this.tx,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-1}),this.face=new Yt(J_(),this.fm),this.face.receiveShadow=!0,this.b.head.add(this.face),this.e={...lo},this.goal=lo,this.t=Math.random()*9,this.blink=2,this.sig="",this.lean=0,this.act="stand",this.at=0,this.mood="calm",this.gaze=zn(0,0,1),this.lookY=0,this.lookX=0,this.hy=0,this.R=zn(.24,.62,.08),this.L=zn(-.24,.62,.08),this.sit=0,this.hx=this.hh=this.hz=0,this.paint()}paint(){Q_(this.x,this.spec.face||{},this.e),this.tx.needsUpdate=!0}arm(t,e){let n=t==="R"?1:-1,i=this.b["u"+t],r=this.b["f"+t];_i.copy(e).sub(du.set(.162*n,1.083-.86,0));let o=Pt(_i.length(),.09,co+mu-.004);_i.normalize();let a=Pt((co*co+o*o-mu*mu)/(2*co*o),-1,1),l=Math.sqrt(1-a*a);us.set(n*.55,-.8,-.35).addScaledVector(_i,-_i.dot(us)).normalize(),pu.copy(_i).multiplyScalar(a).addScaledVector(us,l).normalize(),du.copy(_i).multiplyScalar(o).addScaledVector(pu,-co).normalize(),us.set(pp.x*n,pp.y,0),i.quaternion.setFromUnitVectors(us,pu),us.set(mp.x*n,mp.y,0),dp.setFromUnitVectors(us,du),r.quaternion.copy(i.quaternion).invert().multiply(dp)}set(t,e){t&&t!==this.act&&(this.act=t,this.at=0),e&&(this.mood=e)}update(t,e){let n=this.t+=t,i=this.b,r=this.at+=t,o=this.act,a=1-Math.exp(-t*9),l=this.spec,c=o!=="walk"&&o!=="stand";this.sit+=((c?1:0)-this.sit)*(1-Math.exp(-t*7));let h=this.sit,u=.215,f=-.2,d=.05,g=-.215,v=-.2,p=.05,m=0,w=0,y=0,_=0,I=0,T=Math.sin(n*2.1)*.004,A=t1[this.mood]||lo,L=0,z={};if(c&&(u=.13,f=.075,d=.235,g=-.13,v=.075,p=.235,m=.08),o==="walk"){let N=this.wp=(this.wp||0)+t*(l.kid?10:7.2),j=Math.sin(N);i.tR.rotation.x=-j*.55,i.tL.rotation.x=j*.55,i.sR.rotation.x=.25+Math.max(0,Math.cos(N))*.7,i.sL.rotation.x=.25+Math.max(0,-Math.cos(N))*.7,d=.06-j*.09,p=.06+j*.09,T=Math.abs(Math.cos(N))*.022,w=j*.06,this.umb&&(u=.13,f=.12,d=.19)}else if(o==="stand")i.tR.rotation.x*=1-a,i.tL.rotation.x*=1-a,i.sR.rotation.x*=1-a,i.sL.rotation.x*=1-a,this.umb&&(u=.13,f=.12,d=.19);else if(o==="order")f=.27+.02*Math.sin(r*9),u=.2,d=.26,I=.08*Math.sin(r*4),y=-.05;else if(o==="wait")_=.35*Math.sin(n*.6+1)*me(-.2,.6,Math.sin(n*.37)),y=.12*Math.max(0,Math.sin(n*.5));else if(o==="eager")T+=Math.abs(Math.sin(n*5))*.012,m=.17,y=.1,u=.09,g=-.09;else if(o==="bored")u=.075,f=.215,d=.215,m=.15,I=.24,y=.05,v=.075+Math.max(0,Math.sin(n*9))*.018,g=-.12;else if(o==="upset")u=-.045,f=.115,d=.165,g=.05,v=.09,p=.185,m=-.03,L=Math.sin(n*13)*.006,I=Math.sin(n*1.7)*.1,y=.06;else if(o==="blow")u=.05,f=.17,d=.29,g=-.1,v=.1,p=.27,m=.16,y=.26+Math.sin(r*5)*.03;else if(o==="eat"){let N=r%1.15/1.15,j=me(.05,.4,N)*(1-me(.62,.95,N));u=.09-.05*j,f=.085+.22*j,d=.3-.075*j,g=-.09,v=.085,p=.285,m=.13-.03*j,y=.3-.26*j,z.gap=j>.75?.45:0,(N>.6||N<.1)&&(z.mouth=.5+.5*Math.sin(r*17)),z.shift=Math.sin(r*17)}else if(o==="yum"){let N=Math.sin(r*11);u=.21,g=-.21,f=v=.25+N*.03,d=p=.16,T+=Math.abs(Math.sin(r*7))*.028,y=-.12,I=Math.sin(r*5.5)*.14,m=0}else if(o==="thumb")u=.12,f=.24,d=.33,y=.08*Math.sin(r*6),m=.06;else if(o==="nod")y=.13+.17*Math.sin(r*8);else if(o==="no")_=.4*Math.sin(r*9),m=-.04;else if(o==="clap"){let N=.05+.05*Math.abs(Math.sin(r*11));u=N,g=-N,f=v=.2,d=p=.24,T+=Math.abs(Math.sin(r*5))*.012}else o==="talk"?(_=.5*(this.side||1),w=.2*(this.side||1),z.gap=Math.max(0,Math.sin(n*9)*Math.sin(n*2.3))*.4,f=.12+.05*Math.sin(n*4)):o==="up"?(y=-.55,_=.25*Math.sin(n*.7),m=-.08):o==="cower"&&(u=.1,g=-.1,f=v=.3,d=p=.12,m=.2,y=.25,L=Math.sin(n*24)*.004);let b=1-Math.exp(-t*(o==="eat"?14:10));this.R.lerp(_i.set(u,f,d),b),this.L.lerp(_i.set(g,v,p),b),this.lean+=(m-this.lean)*a,this.hx+=(y-this.hx)*a,this.hh+=(_-this.hh)*a,this.hz+=(I-this.hz)*a,(c||h>.02)&&(i.tR.rotation.x+=(-1.12*h-i.tR.rotation.x)*a,i.tL.rotation.x+=(-1.12*h-i.tL.rotation.x)*a,i.sR.rotation.x+=(1.25*h-i.sR.rotation.x)*a,i.sL.rotation.x+=(1.25*h-i.sL.rotation.x)*a),i.hips.position.y=.7+T,i.hips.position.x=L,i.chest.rotation.set(this.lean+Math.sin(n*1.9)*.008,w,0),this.arm("R",this.R),this.arm("L",this.L);let S=o==="upset"?1:0;i.hR.rotation.set(c&&!S&&o!=="eat"?-.5:0,0,0),i.hL.rotation.copy(i.hR.rotation),this.lookY+=(Pt(this.gaze.x,-.7,.7)-this.lookY)*a*.6,this.lookX+=(Pt(this.gaze.y,-.4,.5)-this.lookX)*a*.6,i.head.rotation.set(this.hx+this.lookX*.6-this.lean*.7,this.hh+this.lookY*.6-w,this.hz),this.blink-=t,this.blink<0&&(this.blink=1.6+Math.random()*3.2);let H=this.blink<.11?.05:1,F=this.e,B="";for(let N in lo){let j=z[N]??A[N]??lo[N];N==="lx"&&(j+=Pt(this.gaze.x,-1,1)*.6),N==="ly"&&(j+=Pt(this.gaze.y,-1,1)*.6),F[N]+=(j-F[N])*(N==="gap"||N==="mouth"?Math.min(1,a*1.6):a),B+=Math.round(F[N]*7)+","}F.shift=z.shift||0,B+=Math.round(F.shift*2);let J=F.open;F.open*=H,B+=H,this.ft=(this.ft||0)+t,B!==this.sig&&this.ft>.045&&(this.sig=B,this.ft=0,this.paint()),F.open=J}dispose(){this.mesh.geometry.dispose(),this.mesh.skeleton.dispose(),this.tx.dispose(),this.fm.dispose()}};var Hn=Math.PI,bi=9,xp={alley:{sky:["#070b18","#26304a","#3d3440"],fog:["#161d30",6,46],hemi:["#5d74a8","#241a1c",.55],half:2.9,back:2.5,front:-26,L:[[-1.9,3.9,-5.4,5.5,"#ffb964",2.4],[1.9,3.9,-10.6,5.5,"#ffb964",2.4],[-1.9,3.9,-17,6,"#ffb964",2.2],[-2.5,1.4,-4.4,3.2,"#ff9a48",1.7],[2.5,1.4,-.7,2.6,"#ff9a48",1.1],[2.5,1.4,-8,3.6,"#ffa24e",1.6],[-2.2,1.3,-9.7,2.8,"#fff0d0",1.3],[-2.5,1.5,-11.6,3.4,"#ff9a48",1.5]]},river:{sky:["#060a1a","#1c2c4c","#5a4350"],fog:["#17233c",16,120],hemi:["#6484bd","#1d2026",.62],half:40,back:2.5,front:-6.9,water:-.75,L:[[-3.85,3.6,-6.2,5,"#ffbe6c",2.2],[4.1,3.6,-6.2,5,"#ffbe6c",2.2],[-3.5,1.8,-3.1,3.4,"#ffa654",2],[3.6,1.8,-3.5,3.4,"#ffa654",2],[-5.9,1.8,-2.1,3,"#ffa654",1.6],[6.1,1.8,-2.6,3,"#ffa654",1.6],[-2.1,2.7,-5.4,2.6,"#ffc878",1.2],[2.4,2.7,-5.4,2.6,"#ffc878",1.2]]},harbor:{sky:["#050816","#152544","#4a3a4e"],fog:["#13203a",14,110],hemi:["#5f80bb","#1b1f28",.62],half:40,back:2.5,front:-6.9,water:-.6,L:[[-3.95,3.8,-5.9,5.4,"#ffbe6c",2.3],[4.05,3.8,-5.9,5.4,"#ffbe6c",2.3],[-7.4,1.8,-2.9,3,"#ffa654",1.6],[7.4,1.8,-3,3,"#ffa654",1.6],[-3.6,2.6,-8.8,4.6,"#ffe6b0",1.6],[3.4,2.6,-9.8,4.6,"#ffe6b0",1.6],[-10.2,3.8,-5.9,5,"#ffbe6c",1.8],[10.2,3.8,-5.9,5,"#ffbe6c",1.8]]}},yp=(s,t,e)=>{let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);let i=new ar(n);return i.colorSpace=Pe,i.anisotropy=4,i},vu='"Apple SD Gothic Neo","Noto Sans KR",system-ui,sans-serif',un={uLp:{value:Array.from({length:bi},()=>new $t)},uLc:{value:Array.from({length:bi},()=>new C)},uFlash:{value:0},uFw:{value:new C},uPow:{value:1}},Ep=`uniform vec4 uLp[${bi}];uniform vec3 uLc[${bi}];uniform float uFlash,uPow;uniform vec3 uFw;`,_p=s=>{let t=new Be({vertexColors:!0,envMapIntensity:.35});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,un,{glow:so,uT:le}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp,vWn;uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=(modelMatrix*vec4(position,1.)).xyz;vWn=normalize(mat3(modelMatrix)*normal);`).replace("#include <project_vertex>",s?`#include <project_vertex>
{float q=vWp.y*3.+uT*2.1;gl_Position.x+=(sin(q)+.6*sin(q*2.3+vWp.x))*.0045*clamp(-vWp.y*.5+.15,0.,1.6)*gl_Position.w*step(vWp.z,-6.9);}`:"#include <project_vertex>"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp,vWn;uniform float glow;${Ep}`).replace("#include <roughnessmap_fragment>","float sf=vColor.a;float roughnessFactor=sf>.87?.7:sf>.62?.36:sf>.37?.34:sf>.12?.08:.5;").replace("#include <metalnessmap_fragment>","float metalnessFactor=(sf>.37&&sf<.62)?.8:0.;").replace("#include <emissivemap_fragment>",`vec3 Wp=vWp;vec3 Wn=normalize(vWn);${s?"Wp.y=-Wp.y;Wn.y=-Wn.y;":""}
if(sf<.12)totalEmissiveRadiance+=vColor.rgb*(.04+uPow*1.55);else{vec3 a=vec3(0.);for(int i=0;i<${bi};i++){vec3 d=uLp[i].xyz-Wp;float l=length(d);float k=max(0.,1.-l/uLp[i].w);a+=uLc[i]*k*k*(.22+.78*max(0.,dot(Wn,d/max(l,.01))));}
a*=i_pow;a+=vec3(.55,.68,1.)*uFlash*(.35+.65*max(0.,Wn.y*.6+Wn.z*.5));a+=uFw*(.3+.7*max(0.,-Wn.z*.4+Wn.y*.7));totalEmissiveRadiance+=vColor.rgb*a;}`.replace("i_pow","mix(.06,1.,uPow)")).replace("#include <opaque_fragment>",`diffuseColor.a=1.;
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"env"+s,t},bp=s=>new ke({transparent:!0,depthWrite:!0,fog:!1,uniforms:{...un,uT:le,uRain:{value:1},uSk:{value:Jt("#26304a")},uFog:{value:Jt("#161d30")},uFr:{value:new at(6,46)},uStall:{value:1}},vertexShader:"varying vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vP;uniform float uT,uRain,uStall;uniform vec3 uSk,uFog;uniform vec2 uFr;${Ep}${Zn}
vec3 rip(vec2 p,float sc,float sp){vec2 q=p*sc,i=floor(q);vec3 r=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=i+vec2(x,y);vec2 h=h2(g);float t=fract(uT*sp*(.7+.6*h.x)+h.y);vec2 d=q-g-.5-(h-.5)*.7;float l=length(d);float w=sin((l-t*.85)*34.)*smoothstep(.16,.0,abs(l-t*.85))*(1.-t);r.xy+=d/max(l,.01)*w;r.z+=smoothstep(.07,.0,l)*smoothstep(.12,0.,t);}return r;}
void main(){vec3 E=normalize(cameraPosition-vP);float D=length(cameraPosition-vP);
${s?"vec2 g=vec2(fb(vec3(vP.xz*.55+vec2(uT*.12,0.),uT*.3))-.5,fb(vec3(vP.xz*.55+vec2(9.,uT*.1),uT*.3))-.5)*.6+vec2(n3(vec3(vP.xz*2.6,uT*.9))-.5,n3(vec3(vP.xz*2.6+7.,uT*.9))-.5)*.35;vec3 R=rip(vP.xz,1.7,.9);g+=R.xy*uRain*.3;vec3 N=normalize(vec3(g.x*.55,1.,g.y*.55));vec3 base=vec3(.008,.018,.034);float pud=1.;":"float a=fb(vec3(vP.xz*.62,1.)),b=fb(vec3(vP.xz*9.,2.)),c=n3(vec3(vP.xz*70.,3.));float pud=smoothstep(.5,.62,a+.08*(b-.5));vec3 R=rip(vP.xz,3.2,1.25)+rip(vP.xz+3.7,5.1,1.5)*.7;vec2 g=(vec2(b,n3(vec3(vP.xz*70.,7.)))-.5)*mix(.32,.02,pud)+R.xy*uRain*mix(.12,.3,pud);vec3 N=normalize(vec3(g.x,1.,g.y));vec3 base=mix(vec3(.052,.05,.055),vec3(.03,.03,.036),pud)*(.6+.8*b*c+.3*a);float br=smoothstep(.03,.0,abs(fract(vP.z*.33)-.5)*2.-.0)*.4;base*=1.-br*.6;"}
vec3 dif=vec3(0.),spc=vec3(0.);for(int i=0;i<${bi};i++){vec3 d=uLp[i].xyz-vP;float l=length(d);float k=max(0.,1.-l/(uLp[i].w*1.35));float pw=i==${bi-1}?1.:mix(.05,1.,uPow);dif+=uLc[i]*k*k*pw*max(0.,d.y/l);
 vec3 H=reflect(-E,N);H.y*=${s?".55":".42"};H=normalize(H);vec3 dd=d;dd.y*=${s?".55":".42"};float q=max(0.,dot(H,normalize(dd)));spc+=uLc[i]*pw*(pow(q,${s?"160.":"46."})*${s?".9":".5"}+pow(q,9.)*.05)*(.25+.75/(1.+l*.12));}
float fr=pow(1.-max(0.,dot(E,N)),${s?"3.":"3.4"});float ref=${s?".12+.72*fr":"mix(.05,.3,pud)+.62*fr"};
vec3 col=base*(uSk*1.2+dif*${s?"1.":"3.6"}+uFlash*vec3(1.6,2.,3.)+uFw*3.)+spc*${s?".55":"mix(.4,.95,pud)"}+R.z*uRain*(dif*.35+.05);col+=uFw*fr*.35;
float f=smoothstep(uFr.x,uFr.y,D)*${s?".55":".8"};col=mix(col,uFog*.9,f);float al=1.-clamp(ref,0.,.86)*(1.-f*.5);al=max(al,clamp(max(col.r,col.g)*1.1,0.,1.));gl_FragColor=vec4(col/max(al,.2),al);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),e1=()=>new ke({side:Ze,depthWrite:!1,fog:!1,uniforms:{uT:le,uFlash:un.uFlash,uFw:un.uFw,a:{value:Jt("#070b18")},b:{value:Jt("#26304a")},c:{value:Jt("#3d3440")}},vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 vD;uniform float uT,uFlash;uniform vec3 a,b,c,uFw;${Zn}
void main(){vec3 d=normalize(vD);float h=abs(d.y);vec3 col=mix(c,b,smoothstep(0.,.16,h));col=mix(col,a,smoothstep(.1,.62,h));vec3 q=vec3(d.x/(h+.18)*1.5+uT*.012,d.z/(h+.18)*1.5,uT*.01);float n=fb(q);col=mix(col,col*1.9+c*.18,smoothstep(.45,.8,n)*smoothstep(.02,.3,h)*.75);col+=vec3(.5,.62,1.)*uFlash*(.25+1.3*smoothstep(.42,.8,n));col+=uFw*.16*(.4+n)*smoothstep(-.1,.4,h);gl_FragColor=vec4(col,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),n1=s=>{let t=new mr;t.setAttribute("position",new Dt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let e=new Float32Array(s*4),n=7,i=()=>(n=n*16807%2147483647,n/2147483647);for(let a=0;a<s;a++)e[a*4]=i(),e[a*4+1]=i(),e[a*4+2]=i(),e[a*4+3]=i();t.setAttribute("sd",new yn(e,4)),t.instanceCount=s;let r=new ke({transparent:!0,side:Ye,depthWrite:!1,blending:Gs,uniforms:{uT:le,uA:{value:1},uW:{value:0},uFlash:un.uFlash,uTx:{value:1.15},uTz:{value:-1.5},uG:{value:1}},vertexShader:`attribute vec4 sd;uniform float uT,uA,uW,uTx,uTz;varying float vA,vS,vW;void main(){float far=sd.w*sd.w;vec3 c=vec3((sd.x-.5)*(3.+far*16.),0.,-1.35-far*14.);bool drip=sd.w>.93;float sp=drip?1.:1.25+.5*fract(sd.x*17.);float ph=fract(sd.y+uT*sp);float top=drip?1.99:6.;float len=.42;vec3 p;
if(drip){c=vec3((sd.x-.5)*2.*uTx,0.,uTz+.01*sin(sd.z*40.));ph=fract(sd.y*7.+uT*(1.1+.5*sd.z));p=vec3(c.x,top-ph*ph*2.,c.z);len=.02+.07*ph;}else{p=vec3(c.x+uW*(1.-ph)*2.2,top*(1.-ph),c.z);}
bool in_=!drip&&abs(p.x)<uTx+.06&&p.z>uTz-.03;vec4 a=viewMatrix*vec4(p,1.);vec4 b=viewMatrix*vec4(p+vec3(uW*.12*(drip?0.:1.),len,0.),1.);vec2 d=normalize(b.xy-a.xy+1e-5);vec2 nn=vec2(-d.y,d.x);float w=(drip?.0022:.0022)+.0009*-a.z;vec4 q=mix(a,b,position.y);q.xy+=nn*position.x*w;gl_Position=projectionMatrix*q;vS=position.x;vW=drip?1.:0.;vA=in_?0.:uA*(drip?.7:.52*smoothstep(-.2,-2.,a.z))*(position.y<.5?1.:.15)*step(fract(sd.x*91.),drip?1.:uA*.95+.05);}`,fragmentShader:`varying float vA,vS,vW;uniform float uFlash,uG;void main(){gl_FragColor=vec4(mix(vec3(.62,.74,1.),vec3(1.,.8,.5),vW*uG*.8)*(1.+uFlash*2.),vA*(1.-vS*vS));
#include <colorspace_fragment>
}`}),o=new Yt(t,r);return o.frustumCulled=!1,o.renderOrder=6,o},yu=class{constructor(t){this.n=t,this.p=Array.from({length:t},()=>({l:0,m:1})),this.k=0;let e=new mr;e.setAttribute("position",new Dt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.a=new yn(new Float32Array(t*4),4),this.c=new yn(new Float32Array(t*4),4),this.a.setUsage(Ih),this.c.setUsage(Ih),e.setAttribute("pa",this.a),e.setAttribute("pc",this.c),e.instanceCount=0,this.g=e;let n=new ke({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:Oa,blendSrc:Fa,blendDst:Ws,uniforms:{uT:le,uL:{value:1}},vertexShader:"attribute vec4 pa,pc;varying vec4 vC;varying vec2 vU;varying float vR;void main(){vC=pc;vU=position.xy;vR=pa.x*31.+pa.z*17.;vec4 q=viewMatrix*vec4(pa.xyz,1.);q.xy+=position.xy*pa.w;gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec4 vC;varying vec2 vU;varying float vR;uniform float uT,uL;${Zn}
void main(){float l=length(vU);if(vC.r<0.){float k=smoothstep(1.,.1,l);vec3 c=vC.g>.5?vec3(1.,.45,.08):vec3(1.,.82,.5);gl_FragColor=vec4(c*k*vC.a*1.6,k*vC.a*.2);}else{float n=fb(vec3(vU*1.5+vR,uT*.35+vR));float a=smoothstep(1.,.15,l+(.5-n)*.9)*vC.a*n*1.5;vec3 c=vC.rgb*(.3+.7*uL);gl_FragColor=vec4(c*a,a);}
#include <colorspace_fragment>
}`});this.mesh=new Yt(e,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8}add(t,e,n,i,r=1,o=1){let a=this.p[this.k=(this.k+1)%this.n],l=Math.random;a.k=t,a.x=e,a.y=n,a.z=i,a.l=1,a.a=o,a.s=r,a.vx=(l()-.5)*.05,a.vz=(l()-.5)*.04,t===0?(a.m=1.5+l()*1.1,a.vy=.17+l()*.13):t===1?(a.m=1.6+l(),a.vy=.24+l()*.14):t===2?(a.m=.3+l()*.3,a.vy=.5+l()*.7,a.vx=(l()-.5)*.8,a.vz=(l()-.5)*.7):t===3&&(a.m=.6+l()*.8,a.vy=.5+l()*.6,a.vx=(l()-.5)*.5,a.vz=(l()-.5)*.4)}update(t,e){let n=0,i=this.a.array,r=this.c.array;for(let o of this.p){if(o.l<=0||(o.l-=t/o.m,o.l<=0))continue;let a=1-o.l;o.k===2&&(o.vy-=t*4.5),o.x+=(o.vx+e*(o.k<2?a*.7:.2))*t,o.y+=o.vy*t*(o.k<2?1-.4*a:1),o.z+=o.vz*t;let l=n++*4;i[l]=o.x,i[l+1]=o.y,i[l+2]=o.z;let c=Math.min(1,a*5)*Math.min(1,o.l*1.7);if(o.k<2){i[l+3]=o.s*(.035+.085*a);let h=o.k?.09:.92;r[l]=h,r[l+1]=o.k?.075:.8,r[l+2]=o.k?.07:.68,r[l+3]=c*o.a*(o.k?.75:.3)}else i[l+3]=o.s*(o.k===2?.0032:.0042),r[l]=-1,r[l+1]=o.k===3?1:0,r[l+3]=o.k===3?o.l*o.a:1}this.g.instanceCount=n,this.a.needsUpdate=this.c.needsUpdate=!0}},_u=class{constructor(t){let e=new mr;e.setAttribute("position",new Dt([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),e.setIndex([0,2,1,0,3,2]),this.a=new yn(new Float32Array(t*4),4),this.c=new yn(new Float32Array(t*4),4),e.setAttribute("pa",this.a),e.setAttribute("pc",this.c),e.instanceCount=0,this.g=e,this.k=0,this.mesh=new Yt(e,new ke({transparent:!0,depthWrite:!1,depthTest:!1,side:Ye,blending:Oa,premultipliedAlpha:!0,blendSrc:Fa,blendDst:Ws,uniforms:{uT:le},vertexShader:"attribute vec4 pa,pc;varying vec2 vU;varying vec4 vC;void main(){vU=position.xz;vC=pc;gl_Position=projectionMatrix*viewMatrix*vec4(pa.xyz+position*pa.w*1.3,1.);}",fragmentShader:`varying vec2 vU;varying vec4 vC;uniform float uT;void main(){float l=length(vU)*1.3,a=atan(vU.x,-vU.y)/6.2832+.5;float on=step(a,vC.x);float pu=.5+.5*sin(uT*9.);vec3 c;float k;if(vC.y>2.5){float w=.92+.07*sin(uT*5.);k=smoothstep(.055,.02,abs(l-w));k*=step(.36,fract(a*12.+uT*.35));c=vec3(1.,.93,.72);k*=.95;}else if(vC.y<.5){k=smoothstep(.045,.015,abs(l-1.))*(on*.8+.14);c=mix(vec3(1.,.86,.6),vec3(1.,.7,.25),vC.x);}else if(vC.y<1.5){k=smoothstep(.06,.025,abs(l-1.));c=vec3(1.,.76,.18);float h=smoothstep(.26,0.,abs(l-1.))*(.35+.4*pu);gl_FragColor=vec4(c*(k+h)*vC.z,k*.6*vC.z);
#include <colorspace_fragment>
return;}else{k=smoothstep(.075,.03,abs(l-1.))*(.55+.45*pu);c=vec3(1.,.2,.08);}k*=vC.z;gl_FragColor=vec4(c*k,k*.8);
#include <colorspace_fragment>
}`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9}begin(){this.k=0}put(t,e,n,i,r=1){let o=this.k++*4,a=this.a.array,l=this.c.array;o>=a.length||(a[o]=t.x,a[o+1]=t.y,a[o+2]=t.z,a[o+3]=e,l[o]=n,l[o+1]=i,l[o+2]=r)}end(){this.g.instanceCount=Math.min(this.k,this.a.count),this.a.needsUpdate=this.c.needsUpdate=!0}},bu=class{constructor(t=10,e=260){this.nb=t,this.np=e;let n=t*e,i=new Float32Array(n*4),r=new oe;this.b=new ge(new Float32Array(n*4),4),this.c=new ge(new Float32Array(n*4),4);for(let a=0;a<n;a++){let l=a%e,c=1-2*(l+.5)/e,h=Math.sqrt(1-c*c),u=l*2.39996;i[a*4]=Math.cos(u)*h,i[a*4+1]=c,i[a*4+2]=Math.sin(u)*h,i[a*4+3]=Math.random()}r.setAttribute("position",new ge(i,4)),r.setAttribute("b",this.b),r.setAttribute("c",this.c);for(let a=0;a<n;a++)this.b.array[a*4+3]=-99;let o=a=>new ke({transparent:!0,depthWrite:!1,blending:Gs,uniforms:{uT:le,uH:{value:800},uM:{value:a}},vertexShader:`attribute vec4 position4;attribute vec4 b,c;uniform float uT,uH,uM;varying vec3 vC;varying float vA;void main(){vec4 P=vec4(position,fract(sin(dot(position,vec3(12.9,78.2,37.7)))*4375.5));float t=uT-b.w;float up=1.15;vec3 p=b.xyz;float s=.0;vA=0.;vC=c.rgb;if(t>0.&&t<up){float k=t/up;p.y=mix(0.,b.y,1.-pow(1.-k,2.2))-P.w*1.6*(1.-k);p.x+=sin(P.w*40.+t*20.)*.08;vA=step(.8,P.w)*(1.-k*.5)*.9;s=.16;vC=vec3(1.,.75,.4);}else if(t>=up&&t<up+2.8){float q=t-up;float k=1.-exp(-q*2.3);float R=c.w*(.86+.14*P.w);p+=P.xyz*R*k;p.y-=q*q*.55;float tw=q>1.1?step(.35,fract(P.w*9.+uT*(6.+P.w*4.))):1.;vA=pow(max(0.,1.-q/2.8),1.3)*tw;s=.3;vC=mix(vC*1.5+.25,vC,min(1.,q*2.));}
p.y*=uM;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);gl_PointSize=clamp(uH*s*1.9/gl_Position.w,2.5,26.);if(vA<=0.)gl_Position=vec4(9.,9.,9.,1.);if(uM<0.)vA*=.35;}`.replace("attribute vec4 position4;",""),fragmentShader:`varying vec3 vC;varying float vA;void main(){float l=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*vA*(smoothstep(1.,.0,l)*1.6+smoothstep(.35,.1,l)*1.8),1.);
#include <colorspace_fragment>
}`});this.o=new os(r,o(1)),this.m=new os(r,o(-1));for(let a of[this.o,this.m])a.frustumCulled=!1,a.renderOrder=a===this.o?1:0;this.i=0,this.on=[],this.g=r}shoot(t,e,n,i,r=7){let o=this.i=(this.i+1)%this.nb,a=Jt(i),l=this.b.array,c=this.c.array;for(let h=o*this.np;h<(o+1)*this.np;h++)l[h*4]=t,l[h*4+1]=e,l[h*4+2]=n,l[h*4+3]=le.value,c[h*4]=a.r,c[h*4+1]=a.g,c[h*4+2]=a.b,c[h*4+3]=r;this.b.needsUpdate=this.c.needsUpdate=!0,this.on.push({t:le.value+1.15,c:a,hit:!1})}update(t){let e=un.uFw.value;e.multiplyScalar(.94);for(let n of this.on)!n.hit&&le.value>=n.t&&(n.hit=!0,e.set(n.c.r,n.c.g,n.c.b).multiplyScalar(.55),t?.());this.on.length>12&&(this.on=this.on.filter(n=>!n.hit))}},xu=["tent1","lantern","radio"],Mp=["fist","pinch","sleeve","t_turner","t_ladle","t_press","t_tongs","t_brush","t_strain","t_jug","t_egg"],i1=()=>{let s=new oe;return s.setAttribute("position",new Dt(new Float32Array(9),3)),s.setAttribute("normal",new Dt([0,1,0,0,1,0,0,1,0],3)),s.setAttribute("color",new Dt(new Float32Array(12),4)),s.setIndex([0,1,2]),s},wp=(s,t)=>{for(let e of t)s[e]||(s[e]=new Yt(i1(),null));return s},Sp=(s,t)=>{let e=s.clone(),n=e.attributes.color,i=n.count,r=new Float32Array(i*4);for(let o=0;o<i;o++){let a=n.getX(o),l=n.getY(o),c=n.getZ(o),h=n.itemSize>3?n.getW(o):1,u=Math.max(a,l,c);for(let[f,d]of t){let g=f[0]?a:f[1]?l:c,v=f[0]?Math.max(l,c):f[1]?Math.max(a,c):Math.max(a,l);if(u>.03&&v<g*.06){a=d.r*g,l=d.g*g,c=d.b*g;break}}r[o*4]=a,r[o*4+1]=l,r[o*4+2]=c,r[o*4+3]=h}return e.setAttribute("color",new ge(r,4)),e},s1=(s,t)=>{let e=s.attributes.position,n=s.index,i=new C,r=new Float32Array(e.count),o=new Float32Array(e.count),a=[];for(let c=0;c<e.count;c++)i.fromBufferAttribute(e,c).applyMatrix4(t),r[c]=i.y,o[c]=i.z;for(let c=0;c<n.count;c+=3){let h=n.getX(c),u=n.getX(c+1),f=n.getX(c+2);Math.max(r[h],r[u],r[f])>.2&&Math.min(o[h],o[u],o[f])<1.3&&a.push(h,u,f)}let l=new oe;for(let c in s.attributes)l.setAttribute(c,s.attributes[c]);return l.setIndex(a),l};async function Tp(s,t){s.shadowMap.enabled=!0,s.shadowMap.type=yh;let e=new Hr,n=new Wa,i=M=>pogl.need(M).then(()=>n.loadAsync(pogl.asset(M))).then(x=>{x.scene.updateMatrixWorld(!0);let P={};return x.scene.traverse(O=>{if(O.isMesh){let G=new Yt(O.geometry,null);G.applyMatrix4(O.matrixWorld),P[O.name]=G,O.updateMatrixWorld()}}),P.raw=x.scene,P}),r=i("alley"),[o,a]=await Promise.all([i("people"),i("stall")]),l=wp({},Mp);wp(a,xu);let c={};o.raw.traverse(M=>{M.isMesh&&(c[M.name]=M)}),vp(c);let h=fu(),u={scene:e,metal:h,people:c,LU:un,time:le,glow:so},f=new Hr;f.background=new Ut("#0b0d14");let d=(M,x,P,O,G,W,et,Q)=>{let ot=new Yt(new pi(O,G,W),new Tn({color:Jt(et).multiplyScalar(Q)}));ot.position.set(M,x,P),f.add(ot)};d(0,5,1,9,.2,9,"#e0601c",.45);for(let M=0;M<6;M++)d(M*1.5-3.7,3.6,-1.8,.34,.34,.34,"#ffd9a0",24);d(0,3.9,.5,.7,.2,.7,"#ffd9a0",9),d(0,1.6,-7,14,2,.1,"#34507c",.8),d(0,2,7,14,3,.1,"#5a3020",.4),e.environment=new ir(s).fromScene(f,.02).texture,e.environmentIntensity=.7,e.fog=new ga("#161d30",6,46);let g=new dr("#ffcf94",26,7,1.12,.75,1.6);g.position.set(.12,2.16,.18),g.target.position.set(0,.9,-.42),g.castShadow=!0,g.shadow.mapSize.set(t?1024:2048,t?1024:2048),g.shadow.camera.near=.3,g.shadow.camera.far=4,g.shadow.bias=-6e-4,g.shadow.normalBias=.006,g.shadow.radius=3;let v=new ls("#ffd0a6",3.4,4.5,1.5);v.position.set(0,1.62,-.3);let p=new pr("#7fa8ff",.9);p.position.set(1.8,3,-4),p.target.position.set(0,1,0);let m=new Ua("#5d74a8","#241a1c",.55);e.add(g,g.target,v,p,p.target,m);let w=new ls("#ff9a3c",0,3.2,1.4);w.position.set(0,1.28,-.3),e.add(w);let y=new Yt(new cn(180,32,20),e1());y.renderOrder=-5,e.add(y);let _=_p(!1),I=_p(!0),T=new Yt(new en(1,1).rotateX(-Hn/2),bp(!1)),A=new Yt(new en(1,1).rotateX(-Hn/2),bp(!0));T.renderOrder=2,A.renderOrder=2,e.add(T,A);let L=new fe,z=new fe;z.scale.y=-1,e.add(L,z);let b=yp(1024,512,M=>{M.fillStyle="#f3e6c6",M.fillRect(0,0,1024,512);let x=[["#8a2a1c","#fbe9c8"],["#1f5a54","#fbf0d6"],["#efe2c2","#7a2414"],["#24406a","#f6e8c6"],["#c98a2a","#2a1a10"],["#efe2c2","#1f4a3a"]];Z.signs.forEach((P,O)=>{let G=O%2*512,W=Math.floor(O/2)*128,[et,Q]=x[O%6];M.fillStyle=et,M.fillRect(G,W,512,128),M.strokeStyle=Q,M.globalAlpha=.5,M.lineWidth=5,M.strokeRect(G+10,W+10,492,108),M.globalAlpha=1,M.fillStyle=Q,M.textAlign="center",M.textBaseline="middle";let ot=78;do M.font=`800 ${ot--}px ${vu}`;while(M.measureText(P).width>440);M.fillText(P,G+256,W+68)})}),S=(M,x,P,O,G,W,et)=>{let Q=new en(x,P),ot=Q.attributes.uv;for(let Tt=0;Tt<4;Tt++)ot.setXY(Tt,(M%2+ot.getX(Tt))/2,1-(Math.floor(M/2)+1-ot.getY(Tt))/4);return Q.rotateY(et),Q.translate(O,G,W),Q},H=M=>{let x=new oe,P=[],O=[],G=[],W=[];for(let et of M){let Q=P.length/3;P.push(...et.attributes.position.array),O.push(...et.attributes.normal.array),G.push(...et.attributes.uv.array);for(let ot of et.index.array)W.push(ot+Q)}return x.setAttribute("position",new Dt(P,3)),x.setAttribute("normal",new Dt(O,3)),x.setAttribute("uv",new Dt(G,2)),x.setIndex(W),x},F=new Yt(H([S(0,2.2,.55,-2.98,2.92,-4.36,Hn/2),S(1,2.4,.6,-2.98,2.92,-11.2,Hn/2),S(2,2.3,.57,2.98,2.92,-.6,-Hn/2),S(3,2.3,.57,2.98,2.92,-7.8,-Hn/2),S(4,2.4,.6,2.98,2.92,-15.6,-Hn/2),S(5,1.5,.37,-2.2,3.35,-6.9,.12)]),new Be({map:b,emissiveMap:b,emissive:"#ffffff",emissiveIntensity:.55,roughness:.6})),B=yp(768,348,()=>{}),J=new Yt(new en(.95,.43).rotateY(Hn),new Be({map:B,roughness:.7,emissiveMap:B,emissive:"#ffffff",emissiveIntensity:.18}));J.position.set(0,.56,-.5345),u.board=M=>{let x=B.image.getContext("2d");x.fillStyle="#f3e6c6",x.fillRect(0,0,768,348),x.strokeStyle="#b8401a",x.lineWidth=5,x.strokeRect(12,12,744,324),x.fillStyle="#b8401a",x.textAlign="center";let P=62;do x.font=`900 ${P--}px ${vu}`;while(x.measureText(Z.title).width>690);x.fillText(Z.title,384,78),x.fillStyle="#3a2013";let O=M.length>4?2:1,G=Math.ceil(M.length/O),W=Math.min(54,226/G);M.forEach((et,Q)=>{let ot=46+Q%O*350,Tt=O>1?326:676,rt=134+Math.floor(Q/O)*W;x.textAlign="left",x.font=`700 ${Math.min(38,W*.66)}px ${vu}`,x.fillText(Z.menu[et],ot,rt,Tt-118),x.textAlign="right",x.fillText(Z.prices[et],ot+Tt,rt)}),B.needsUpdate=!0};let N={},j=new fe,q=new fe,dt=fu({emissive:"#ffffff",emissiveIntensity:0}),xt=dt.onBeforeCompile,vt={uTG:{value:1}};dt.side=Ye,dt.onBeforeCompile=M=>{xt(M),M.uniforms.uTG=vt.uTG,M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTG;`).replace("if(sf<.12)","totalEmissiveRadiance+=vColor.rgb*vColor.rgb*vec3(1.,.55,.3)*uTG*.5;if(sf<.12)")},dt.customProgramCacheKey=()=>"tent";for(let M in a)if(a[M].isMesh){let x=a[M];x.material=M.startsWith("tent")?dt:h,x.castShadow=!/tent|bulbs|lamp|lantern|poles/.test(M),x.receiveShadow=!0,N[M]=x,j.add(x)}j.add(J),e.add(j),u.S=N,u.stall=j;let Qt=h;for(let M of["body","shelf","tent0","tent1","poles","bulbs","lantern","jars"])if(N[M]){let x=new Yt(N[M].geometry,N[M].material);x.matrixAutoUpdate=!1,x.matrix.copy(N[M].matrix),x.userData.n=M,q.add(x)}z.add(q),u.mirStall=q;let ee=new fe,K={};for(let M in l)if(l[M].isMesh){let x=l[M];x.material=h,x.castShadow=!1,x.receiveShadow=!0,x.userData.geo=x.geometry,K[M]=x,ee.add(x)}e.add(ee),u.hand=ee,u.HP=K,u.sleeve=(M,x)=>{St=[M,x],K.sleeve.geometry=Sp(K.sleeve.userData.geo,[[[1,0,0],Jt(M)],[[0,1,0],Jt(x)]])};let st=null,St=["#e8e2d2","#c8442a"];u.late=()=>st||(st=i("late").then(M=>{M.raw.traverse(x=>{x.isMesh&&(c[x.name]=x)});for(let[x,P]of[[xu,N],[Mp,K]])for(let O of x){let G=P[O],W=M[O];G.geometry=W.geometry,G.userData.geo=W.geometry,G.userData.x=void 0,G.position.copy(W.position),G.quaternion.copy(W.quaternion),G.scale.copy(W.scale),G.updateMatrix()}for(let x of q.children)xu.includes(x.userData.n)&&(x.geometry=N[x.userData.n].geometry,x.matrix.copy(N[x.userData.n].matrix),x.matrixWorldNeedsUpdate=!0);u.sleeve(...St)}).catch(M=>{throw st=null,M})),u.umbrella=M=>{let x=new Yt(Sp(c.umbrella.geometry,[[[1,0,0],Jt(M)]]),h);return x.castShadow=!1,x},u.puffs=new yu(t?90:130),u.rings=new _u(24),u.rain=n1(t?700:1100),u.fire=new bu,e.add(u.puffs.mesh,u.rings.mesh,u.rain,u.fire.o,u.fire.m);let ft=new cn(1,28,16,0,Hn*2,Hn/2,Hn/2),Ft=new Be({color:"#d8521c",roughness:.25,emissive:"#7a2406",emissiveIntensity:.5});u.pools=[-.42,.42].map(M=>{let x=new Yt(ft,Ft);return x.position.set(M,2.02,-1),x.scale.set(.001,.001,.001),e.add(x),x});let kt=new ke({transparent:!0,depthWrite:!1,side:Ye,uniforms:{uT:le,uK:{value:0}},vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vU;uniform float uT,uK;${Zn}void main(){float n=fb(vec3(vU.x*22.,vU.y*3.+uT*9.,uT));float a=smoothstep(.35,.7,n)*smoothstep(0.,.15,vU.x)*smoothstep(1.,.85,vU.x)*uK*smoothstep(uK*1.4-1.1,uK*1.4-.4,1.-vU.y+uK);gl_FragColor=vec4(mix(vec3(.4,.55,.75),vec3(1.),n*n),a*.8);
#include <colorspace_fragment>
}`});u.sheets=[-.42,.42].map(M=>{let x=new Yt(new en(.62,2),kt.clone());return x.material.uniforms.uT=le,x.position.set(M,1,-1.46),x.renderOrder=7,x.visible=!1,e.add(x),x});let Vt=new en(1,1),Kt=new ke({transparent:!0,depthWrite:!1,blending:Gs,uniforms:{uT:le},vertexShader:"varying vec2 vU;varying float vS;void main(){vU=position.xy*2.;vec4 w=modelMatrix*vec4(0.,0.,0.,1.);vS=w.x*9.;vec4 q=viewMatrix*w;float s=length(modelMatrix[0].xyz);q.xy+=position.xy*s*vec2(.55,1.);gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec2 vU;varying float vS;uniform float uT;${Zn}void main(){vec2 p=vU;p.x+=(n3(vec3(p.y*2.-uT*4.,vS,uT))-.5)*.5*(p.y+1.);float w=.62*sqrt(max(0.,1.-pow(abs(p.y+.15),2.)))*(1.-.5*smoothstep(-.4,1.,p.y));float a=smoothstep(w,w*.3,abs(p.x))*smoothstep(1.,.5,abs(p.y));vec3 c=mix(vec3(1.,.42,.06),vec3(1.,.95,.7),smoothstep(.2,1.,a));gl_FragColor=vec4(c*a*1.5,a);
#include <colorspace_fragment>
}`});u.candles=[[-.62,-.62],[.05,-.7],[.64,-.62]].map(([M,x])=>{let P=new fe,O=new Yt(a.candle.geometry,h),G=new Yt(Vt,Kt);return O.matrixAutoUpdate=!1,O.matrix.copy(a.candle.matrix),G.scale.setScalar(.05),G.renderOrder=7,P.add(O,G),P.flame=G,P.position.set(M,1.016,x),P.visible=!1,e.add(P),P}),N.candle.visible=!1;let $=new tn().setFromBufferAttribute(a.candle.geometry.attributes.position).applyMatrix4(a.candle.matrix);for(let M of u.candles)M.children[0].matrix.premultiply(new Ot().makeTranslation(-($.min.x+$.max.x)/2,-$.min.y,-($.min.z+$.max.z)/2)),M.flame.position.y=$.max.y-$.min.y+.018;let R=new tn().setFromBufferAttribute(a.coin.geometry.attributes.position).applyMatrix4(a.coin.matrix),ut=a.coin.geometry.clone();{let M=ut.attributes.position,x=ae(),P=new Float32Array(M.count*3);for(let O=0;O<M.count;O++)x.fromBufferAttribute(M,O).applyMatrix4(a.coin.matrix),x.x-=(R.min.x+R.max.x)/2,x.y-=R.min.y,x.z-=(R.min.z+R.max.z)/2,x.toArray(P,O*3);ut.setAttribute("position",new ge(P,3))}u.coins=Array.from({length:12},()=>{let M=new Yt(ut,h);return M.castShadow=!0,M.visible=!1,e.add(M),M}),N.coin.visible=!1,N.note&&(N.note.visible=!1),N.curtain&&(N.curtain.visible=!1);let ht=[0,1].map(M=>(N["stool"+M].visible=!1,N["stool"+M]));u.stools=[0,1].map(M=>{let x=new Yn(ht[M].geometry,h,4);return x.castShadow=x.receiveShadow=!0,x.visible=!M,x.frustumCulled=!1,e.add(x),x}),u.seats=(M,x,P)=>{let O=new Ot;u.stools.forEach((G,W)=>{G.visible=W===(P?1:0);for(let et=0;et<4;et++)O.makeTranslation(M[et]??0,M[et]==null?-5:0,x).multiply(ht[W].matrix),G.setMatrixAt(et,O);G.instanceMatrix.needsUpdate=!0})},u.setUps=M=>{for(let P in N)P==="tent0"||P==="tent1"?N[P].visible=P==="tent1"==!!M.tent:P==="lantern"?N[P].visible=!!M.bulbs:P==="radio"?N[P].visible=!!M.radio:P==="gas"&&(N[P].visible=!0);for(let P of q.children){let O=P.userData.n;P.visible=O==="tent0"?!M.tent:O==="tent1"?!!M.tent:O==="lantern"?!!M.bulbs:!0}let x=u.rain.material.uniforms;x.uTx.value=M.tent?1.36:1.12,x.uTz.value=M.tent?-1.63:-1.43,u.bulbK=M.bulbs?1.25:1,u.sheets.forEach(P=>{P.position.z=M.tent?-1.66:-1.46})};let nt={alley:r},lt={};u.wind=0,u.rainK=1,u.pow=1,u.powT=1,u.flash=0,u.candle=0,u.fetch=M=>nt[M]||(nt[M]=i(M).catch(x=>{throw delete nt[M],x})),u.place=async M=>{let x=await u.fetch(M),P=xp[M];if(!lt[M]){let et=x[M].geometry,Q=new Yt(et,_),ot=new Yt(s1(et,x[M].matrix),I);for(let Tt of[Q,ot])Tt.matrixAutoUpdate=!1,Tt.matrix.copy(x[M].matrix),Tt.frustumCulled=!1;Q.receiveShadow=!1,lt[M]={a:Q,b:ot}}u.at=M;for(let et in lt)et===M?(L.add(lt[et].a),z.add(lt[et].b)):(L.remove(lt[et].a),z.remove(lt[et].b));M==="alley"?L.add(F):L.remove(F),P.L.forEach((et,Q)=>{un.uLp.value[Q].set(et[0],et[1],et[2],et[3]);let ot=Jt(et[4]).multiplyScalar(et[5]);un.uLc.value[Q].set(ot.r,ot.g,ot.b)}),un.uLp.value[bi-1].set(0,1.75,-1.05,4.2);let O=y.material.uniforms;O.a.value.set(P.sky[0]),O.b.value.set(P.sky[1]),O.c.value.set(P.sky[2]),e.fog.color.set(P.fog[0]),e.fog.near=P.fog[1],e.fog.far=P.fog[2],m.color.set(P.hemi[0]),m.groundColor.set(P.hemi[1]),u.hemiK=P.hemi[2];let G=P.back,W=P.front;T.scale.set(P.half*2+.6,1,G-W),T.position.set(0,0,(W+G)/2),A.visible=!!P.water,P.water&&(A.scale.set(260,1,90),A.position.set(0,P.water,W-45));for(let et of[T,A]){let Q=et.material.uniforms;Q.uSk.value.set(P.sky[1]),Q.uFog.value.set(P.fog[0]),Q.uFr.value.set(P.fog[1],P.fog[2]*1.2)}};let It=0,yt=["bulbs","lantern","lamp0"];return u.update=M=>{var ot;le.value+=M,u.pow+=(u.powT-u.pow)*Math.min(1,M*(u.powT?6:14));let x=u.pow*(1-.015*Math.sin(le.value*11)*Math.sin(le.value*2.3)),P=u.candle*(.9+.1*Math.sin(le.value*13)+.06*Math.sin(le.value*31)),O=un.uFw.value;u.flash=Math.max(0,u.flash-M*2.6);let G=u.flash>.62?1:u.flash>.5?.15:u.flash*1.6;un.uFlash.value=G,un.uPow.value=u.pow,g.intensity=12*x*u.bulbK+.02,v.intensity=3.4*x*u.bulbK,w.intensity=P*2.6,m.intensity=u.hemiK+G*1.2+(O.x+O.y+O.z)*.5,p.intensity=.9+G*3+(O.x+O.y+O.z)*.8,e.environmentIntensity=.12+.58*x,so.value=x*u.bulbK,vt.uTG.value=x+P*.35;let W=un.uLc.value[bi-1],et=x*1.5*u.bulbK+P*.35;W.set(et,et*.5,et*.2);for(let Tt of[u.rain.material])Tt.uniforms.uA.value+=(u.rainK-Tt.uniforms.uA.value)*Math.min(1,M*1.5),Tt.uniforms.uW.value+=(.12+u.wind-Tt.uniforms.uW.value)*Math.min(1,M*2),Tt.uniforms.uG.value=x;let Q=u.rain.material.uniforms.uA.value;u.rain.visible=Q>.02,T.material.uniforms.uRain.value=A.material.uniforms.uRain.value=Q,u.puffs.mesh.material.uniforms.uL.value=Math.max(.12,x,P*.7),It=Math.sin(le.value*1.9)*(.006+u.wind*.05)+Math.sin(le.value*3.7)*u.wind*.03;for(let Tt of yt)N[Tt]&&(N[Tt].rotation.z=0,N[Tt].position.x=(ot=N[Tt].userData).x??(ot.x=N[Tt].position.x),N[Tt].position.x+=It*(Tt==="bulbs"?.35:1));u.puffs.update(M,u.wind),u.fire.update(u.onburst);for(let Tt of[u.fire.o,u.fire.m])Tt.material.uniforms.uH.value=s.domElement.height},u.lamp=g,u.tent=vt,u.ENV=xp,u.sky=y,u.water=A,await u.place("alley"),u}var ho=(s,t,e,n,i)=>s<=t||s>=i?0:s<e?(s-t)/(e-t):s<=n?1:(i-s)/(i-n),ps=s=>Math.max(.12,ho(s,.3,.8,1.28,2));var $n=class{constructor(t,e,n){this.type=t,this.o=n,this.heat=1,this.n=e,this.items=Array.from({length:e},()=>this.fresh()),this.t=0,this.on=!1}fresh(){return{s:0,t:0,d:[0,0,0,0],q:1}}ev(t,e=0,n){this.o.ev?.(this,t,e,n)}out(t,e,n){let i=this.o.out(this,t,{type:this.type,q:Math.max(.1,Math.min(1,e)),d:n});return i||this.ev("full",t),i}clear(t){this.items[t]=this.fresh()}trash(t){this.ev("burnt",t),this.clear(t),this.o.trash?.(this)}cue(){return 0}advice(){return null}update(){}},Mu=class extends $n{tap(t,e){let n=this.items[e];if(n.s===0)return n.s=1,n.t=0,this.ev("pour",e),!0;if(Math.max(n.d[0],n.d[1])>1.95)return this.trash(e),!0;if(n.s===1)return n.s=2,n.q*=n.d[0]>.5?.8:1,n.t=0,this.ev("egg",e),!0;if(n.s===2)return n.t<.45?!1:(n.s=3,n.t=0,n.d[0]<.45&&(n.q*=.6),this.ev(n.d[0]>=.8&&n.d[0]<=1.28?"flipgood":"flip",e),!0);if(n.t<.5)return!1;let i=n.q*(.5*ps(n.d[0])+.5*ps(n.d[1]));return this.out(e,i,(n.d[0]+n.d[1])/2)?(this.clear(e),!0):!1}update(t){for(let[e,n]of this.items.entries()){if(!n.s)continue;n.t+=t,n.s<3?n.d[0]+=t*this.heat/(n.s===1?12:7.5):n.d[1]+=t*this.heat/5.2,n.d[0]+=n.s===3?t*.008:0;let i=n.s<3?n.d[0]:n.d[1];i>1.45&&!n.w&&(n.w=1,this.ev("smoke",e)),n.s===3&&i<1&&(n.w=0)}}cue(t){let e=this.items[t];if(e.s<2)return 0;let n=e.s===2?e.d[0]:e.d[1];return n>1.32?2:n>=.8?1:0}busy(){return this.items.filter(t=>t.s).length}advice(t){for(let[e,n]of this.items.entries()){if(Math.max(n.d[0],n.d[1])>1.95)return["item",e];if(n.s===1&&n.t>.35)return["item",e];if(n.s>=2&&this.cue(e))return["item",e]}if(this.busy()<t){let e=this.items.findIndex(n=>!n.s);if(e>=0)return["item",e]}return null}},wu=class extends $n{constructor(...t){super(...t),this.broth=1}tap(t,e){if(t==="bowl")return this.broth>.92?!1:(this.broth=1,this.cool=1,this.ev("broth"),!0);let n=this.items[e];if(n.s===0)return n.s=1,n.t=0,this.ev("dip",e),!0;if(n.d[0]<.55)return this.ev("early",e),!1;let i=n.q*Math.max(.3,ho(n.d[0],.4,.95,3.2,6))*(.45+.55*Math.min(1,this.broth/.4));return this.out(e,i,n.d[0])?(this.broth=Math.max(0,this.broth-.13),this.clear(e),!0):!1}update(t){this.cool=Math.max(0,(this.cool||0)-t/3),this.broth=Math.max(0,this.broth-t*.004);for(let[e,n]of this.items.entries())if(n.s){let i=n.d[0];n.d[0]+=t*this.heat*(1-.6*this.cool)/10,i<.95&&n.d[0]>=.95&&this.ev("float",e)}}cue(t){let e=this.items[t];return e.s&&e.d[0]>=.95?e.d[0]>3.4?2:1:0}busy(){return this.items.filter(t=>t.s).length}advice(t,e){if(this.broth<.42)return["bowl",0];if(e){let n=this.items.findIndex(i=>i.s&&i.d[0]>=.95);if(n>=0)return["item",n]}if(this.busy()<Math.max(t,3)){let n=this.items.findIndex(i=>!i.s);if(n>=0)return["item",n]}return null}},Su=class extends $n{constructor(t,e,n){super(t,3,n),this.max=e,this.s=0,this.r=0,this.left=0,this.q=1}tap(t,e){if(t==="bowl")return this.s?this.r<.72?(this.ev("early",1),!1):this.out(3,this.q*Math.max(.2,ho(this.r,.55,.85,1.4,2.2)),this.r)?(--this.left<=0&&(this.s=0,this.r=0,this.q=1,this.items.forEach(r=>{r.d[0]=0,r.w=0}),this.ev("empty",1)),!0):!1:this.tap("item",0);if(!this.s)return this.s=1,this.r=0,this.q=1,this.left=this.max,this.items.forEach(r=>{r.d[0]=0,r.w=0}),this.ev("fill",1),!0;let n=this.items[e],i=n.d[0];n.d[0]=0,n.w=0;for(let r of this.items)r.d[0]*=.75;return this.r>1.3?(this.r-=.42,this.ev("stock",e)):this.ev(i>.5?"stirgood":"stir",e),!0}update(t){if(this.s){this.r+=t*this.heat*(this.r>.95?.35:1)/13;for(let[e,n]of this.items.entries())n.d[0]+=t*this.heat*(.085+.045*((e*7+Math.floor(this.r*5))%3))*(.6+this.r*.6),n.d[0]>1&&(n.d[0]=Math.min(1.6,n.d[0]),this.q=Math.max(.25,this.q-t*.07),n.w||(n.w=1,this.ev("stick",e)))}}cue(t){if(!this.s)return 0;if(t==="bowl")return this.r>=.85?1:0;let e=this.items[t].d[0];return e>1?2:e>.6?1:0}busy(){return this.s?this.left:0}advice(t,e){if(!this.s)return t?["item",1]:null;let n=0;for(let i=1;i<3;i++)this.items[i].d[0]>this.items[n].d[0]&&(n=i);return this.items[n].d[0]>.62?["item",n]:this.r>1.36?["item",n]:e&&this.r>=.86?["bowl",0]:null}},Eu=class extends $n{tap(t,e){let n=this.items[e];if(n.s===0)return n.s=1,n.t=0,this.ev("ladle",e),!0;if(n.s===1)return n.t<.4?!1:(n.s=2,n.t=0,this.ev("top",e),!0);if(Math.max(n.d[0],n.d[1])>1.95&&n.s!==3)return this.trash(e),!0;if(n.s===2)return n.t<.5?!1:(n.d[0]<.5&&(n.q*=.55),n.s=3,n.t=0,this.ev("toss",e),!0);if(n.s===3){if(n.t<.45||n.c)return!1;let i=Math.abs(n.t-.95);return n.c=i<.17?2:1,n.c===1?n.q*=.92:n.bonus=.08,this.ev(n.c===2?"catchgood":"catch",e),n.t>.8&&this.land(e),!0}return n.t<.5||!this.out(e,n.q*(.55*ps(n.d[0])+.45*ps(n.d[1]))+(n.bonus||0),(n.d[0]+n.d[1])/2)?!1:(this.clear(e),!0)}land(t){let e=this.items[t];e.s=4,e.t=0,e.c?this.ev("land",t):(e.q*=.8,e.fold=1,this.ev("plop",t))}update(t){for(let[e,n]of this.items.entries()){if(!n.s)continue;if(n.t+=t,n.s===3){n.t>=1.1&&this.land(e);continue}n.s<3?n.d[0]+=t*this.heat/(n.s===1?14:9.5):n.d[1]+=t*this.heat/6.5;let i=n.s<3?n.d[0]:n.d[1];n.s===2&&i>.8&&!n.l&&(n.l=1,this.ev("loose",e)),i>1.45&&!n.w&&(n.w=1,this.ev("smoke",e))}}cue(t){let e=this.items[t];if(e.s===3)return e.t>.78?1:0;if(e.s<2)return 0;let n=e.s===2?e.d[0]:e.d[1];return n>1.32?2:n>=.8?1:0}busy(){return this.items.filter(t=>t.s).length}advice(t){for(let[e,n]of this.items.entries()){if(n.s===3&&!n.c&&n.t>.88)return["item",e];if(n.s!==3&&Math.max(n.d[0],n.d[1])>1.95)return["item",e];if(n.s===1&&n.t>.7)return["item",e];if((n.s===2||n.s===4)&&this.cue(e))return["item",e]}if(this.busy()<t){let e=this.items.findIndex(n=>!n.s);if(e>=0)return["item",e]}return null}},Tu=class extends $n{fresh(){return{...super.fresh(),f:0,turn:0,hold:0,fire:0,gl:0}}tap(t,e){let n=this.items[e];if(n.s===0)return n.s=1,n.hold=0,this.ev("lay",e),!0;if(Math.max(...n.d)>1.95)return this.trash(e),!0;if(n.s===1)return n.t<.3?!1:n.turn>=3&&n.d[n.f]>=.6?(n.s=2,n.t=0,this.ev("glaze",e),!0):(n.d[n.f]<.35&&(n.q*=.93),this.ev(n.d[n.f]>=.8&&n.d[n.f]<=1.3?"turngood":"turn",e),n.f=(n.f+1)%4,n.turn++,n.hold=0,n.t=0,n.fire=0,n.w=0,!0);if(n.t<.8)return!1;let i=n.q*n.d.reduce((r,o)=>r+ps(o),0)/4;return this.out(e,i,n.d.reduce((r,o)=>r+o,0)/4)?(this.clear(e),!0):!1}update(t){for(let[e,n]of this.items.entries())if(n.s){if(n.t+=t,n.hold+=t,n.s===2){n.gl=Math.min(1,n.gl+t*1.6),n.d[n.f]+=t*.05;continue}n.hold>5.2&&!n.fire&&(n.fire=1,this.ev("flare",e)),n.d[n.f]+=t*this.heat*(n.fire?.34:.27);for(let i=0;i<4;i++)i!==n.f&&(n.d[i]+=t*.012);n.d[n.f]>1.45&&!n.w&&(n.w=1,this.ev("smoke",e))}}cue(t){let e=this.items[t];if(!e.s)return 0;if(e.s===2)return e.t>.8?1:0;let n=e.d[e.f];return n>1.32?2:n>=.8?1:0}busy(){return this.items.filter(t=>t.s).length}advice(t){let e=-1,n=0;for(let[i,r]of this.items.entries()){let o=this.cue(i);(o>n||o&&o===n&&r.d[r.f]>this.items[e].d[this.items[e].f])&&(e=i,n=o)}if(e>=0)return["item",e];if(this.busy()<t){let i=this.items.findIndex(r=>!r.s);if(i>=0)return["item",i]}return null}},Au=class extends $n{tap(t,e){let n=this.items[e];if(n.s===0)return n.s=1,n.t=0,n.f=0,n.n=0,this.ev("noodle",e),!0;if(n.d[0]>1.95)return this.trash(e),!0;if(n.s===1){if(n.t<.5)return!1;let i=n.f>.68;return n.f<.45?(n.q*=.9,this.ev("splash",e,0)):(this.ev(i?"splashgood":"splash",e,n.f),i||(n.q*=.97)),n.f=0,n.t=0,n.n++,n.n>=3&&(n.s=2,n.t=0),!0}return n.t<.4||!this.out(e,n.q*ho(n.d[0],-1,0,1.2,2.2),.8+n.d[0]*.3)?!1:(this.clear(e),!0)}update(t){for(let[e,n]of this.items.entries())n.s&&(n.t+=t,n.s===1?(n.f+=t*this.heat*(.1+.3*n.f+.035*n.n),n.f>=1&&(n.f=.3,n.q*=.72,n.t=0,this.ev("boilover",e))):(n.f=.25,n.d[0]+=t/9))}cue(t){let e=this.items[t];return e.s===1?e.f>.9?2:e.f>.68?1:0:e.s===2?e.d[0]>1.25?2:e.t>.4?1:0:0}busy(){return this.items.filter(t=>t.s).length}advice(t){for(let[e,n]of this.items.entries())if(this.cue(e))return["item",e];if(this.busy()<t){let e=this.items.findIndex(n=>!n.s);if(e>=0)return["item",e]}return null}},Ru=class extends $n{fresh(){return{...super.fresh(),fl:0,pr:0,puff:0}}tap(t,e){let n=this.items[e];return n.s===0?(n.s=1,n.t=0,this.ev("dough",e),!0):Math.max(n.d[0],n.d[1])>1.95?(this.trash(e),!0):n.s===1?n.t<.3?!1:(n.d[0]<.4&&(n.q*=.65),this.ev(n.d[0]>=.8&&n.d[0]<=1.28?"flipgood":"flip",e),n.s=2,n.t=0,!0):n.s===2?n.t<.42?!1:(n.pr++,n.t=0,n.pr>=2&&(n.s=3),this.ev("press",e,n.pr),!0):n.t<.5?!1:n.puff<.55?n.leak?!1:(n.leak=1,n.q*=.78,n.t=0,this.ev("leak",e),!0):this.out(e,n.q*(.45*ps(n.d[0])+.55*ps(n.d[1])),(n.d[0]+n.d[1])/2)?(this.clear(e),!0):!1}update(t){for(let[e,n]of this.items.entries()){if(!n.s)continue;n.t+=t,n.s===1?n.d[0]+=t*this.heat/4.6:n.d[1]+=t*this.heat/(n.s===2?11:5.6),n.fl+=((n.s<2?0:n.pr/2)-n.fl)*Math.min(1,t*16),n.s===3&&(n.puff=Math.min(1,n.puff+t*this.heat/5)),(n.s===1?n.d[0]:n.d[1])>1.45&&!n.w&&(n.w=1,this.ev("smoke",e)),n.s===2&&(n.w=0)}}cue(t){let e=this.items[t];if(!e.s)return 0;if(e.s===2)return e.t>.42?1:0;let n=e.s===1?e.d[0]:e.d[1];return n>1.32?2:n>=.8&&(e.s===1||e.puff>=.55)?1:0}busy(){return this.items.filter(t=>t.s).length}advice(t){for(let[e]of this.items.entries())if(this.cue(e))return["item",e];if(this.busy()<t){let e=this.items.findIndex(n=>!n.s);if(e>=0)return["item",e]}return null}},ds=.92,Cu=class extends $n{constructor(t,e,n){super(t,1,n),this.max=e,this.s=0,this.n=0,this.left=0,this.q=1,this.c=0,this.air=9,this.fire=0,this.good=0,this.rest=0}tap(t){if(t==="bowl")return this.s?this.c<.9?(this.ev("early",0),!1):this.out(3,this.q*(.62+.38*Math.min(1,this.good/4))*ho(this.c,.6,.9,1.5,2.6),this.c)?(--this.left<=0&&(this.s=0,this.ev("empty",0)),!0):!1:this.tap("item");if(!this.s)return this.s=1,this.n=0,this.c=0,this.q=1,this.good=0,this.left=this.max,this.air=9,this.rest=0,this.st=0,this.ev("fill",0),!0;if(this.air<ds-.3)return!1;let e=Math.abs(this.air-ds);return this.n++,this.st=0,this.rest=0,e<.17?(this.good++,this.fire=1,this.c+=.135,this.ev("wokgood",0,this.good)):(this.c+=.085,this.ev("wok",0)),this.air=0,!0}update(t){this.air+=t,this.fire=Math.max(0,this.fire-t*1.5),this.s&&(this.c+=t*this.heat*(this.c<.9?.012:.006),this.air>ds&&(this.rest+=t),this.rest>2.4&&this.c<1.5?(this.q=Math.max(.25,this.q-t*(this.c>=.9?.012:.05)),this.st=Math.min(1,(this.st||0)+t*.4),this.w||(this.w=1,this.ev("stick",0))):this.w=0)}cue(t){return this.s?t==="bowl"?this.c>=.9?1:0:this.c>=.9?0:Math.abs(this.air-ds)<.17?1:this.rest>1.6?2:0:0}busy(){return this.s?this.left:0}advice(t,e){return this.s?this.c<.9?this.air>=ds-.06?["item",0]:null:e?["bowl",0]:null:t?["item",0]:null}},ms={bread:{price:2e3,n:[4,6],up:"plate",K:Mu},eomuk:{price:1500,n:[4,6],up:"pot",K:wu},tteok:{price:3500,n:[4,6],up:"plate",K:Su},jeon:{price:6e3,n:[1,2],up:"plate",K:Eu},kkochi:{price:4e3,n:[3,5],up:"plate",K:Tu},guksu:{price:5e3,n:[1,2],up:"pot",K:Au},hotteok:{price:2500,n:[3,4],up:"plate",K:Ru},sundae:{price:7e3,n:[3,4],up:"pot",K:Cu}},Za=Object.keys(ms),$a=(s,t,e)=>{let n=ms[s];return new n.K(s,n.n[t?.[n.up]?1:0],e)};var Bt=Math.PI,Ap="#d8b47c",Ip=(s,t)=>{let e=Pt(t.y*.5+.5);return[1-e,e,0,0]},fn=[1,1,0,0],ne={loaf(s,t){let e=new cn(1,40,24),n=e.attributes.position;for(let i=0;i<n.count;i++){let r=n.getX(i),o=n.getY(i),a=n.getZ(i),l=(c,h)=>Math.sign(c)*Math.abs(c)**h;n.setXYZ(i,l(r,.86)*.05,o<0?l(o,.62)*.017:l(o,.8)*.011,l(a,.86)*.035)}e.computeVertexNormals(),Kn(e,(i,r)=>_e(i.x*70,i.y*70,i.z*70)*.0012),s.add(e,t,{col:"#f7dd92",w:(i,r)=>{let o=me(-.4,.5,r.y);return[1-o*.72,o,0,0]},m:[1,0,0,.75]})},egg(s,t){let e=Re([[0,.0062],[.01,.006],[.02,.005],[.028,.0035],[.031,8e-4],[.029,-.002]],36);Kn(e,r=>_e(r.x*90,0,r.z*90+5)*.0022);let n=e.attributes.position;for(let r=0;r<n.count;r++){let o=n.getX(r),a=n.getZ(r),l=1+.14*_e(Math.atan2(a,o)*1.6,2)+.2*Math.abs(Math.cos(Math.atan2(a,o)));n.setX(r,o*l),n.setZ(r,a*l*.9)}e.computeVertexNormals(),s.add(e,t,{col:"#fffdf4",surf:.8,w:fn,m:r=>[0,0,0,me(.024,.034,Math.hypot(r.x,r.z))*.9]});let i=new cn(.0125,24,14);i.scale(1,.62,1),i.translate(.004,.0065,.001),s.add(i,t,{col:"#f27a00",surf:.8,w:fn,m:[0,0,0,0]});for(let r=0;r<16;r++){let o=it()*6.28,a=.006+it()*.02;s.add(Le(.0026,9e-4,.0015,4e-4,1),(t||mt()).clone().multiply(mt(Math.cos(o)*a*1.2,.0072-a*.09,Math.sin(o)*a,it(),o*3,it())),{col:"#3f8f3c",surf:.6})}},jeon(s,t){let e=Re([[0,0],[.02,0],[.04,0],[.06,0],[.08,0],[.092,3e-4],[.1,.0016],[.101,.0032],[.097,.0054],[.09,.006],[.08,.0062],[.06,.0062],[.04,.0062],[.02,.0062],[0,.0062]],96),n=e.attributes.position;for(let i=0;i<n.count;i++){let r=n.getX(i),o=n.getZ(i),a=n.getY(i),l=Math.hypot(r,o),c=Math.atan2(o,r),h=Math.cos(c),u=Math.sin(c),f=1+me(.03,.1,l)*(.075*_e(h*1.7,u*1.7)+.045*_e(h*6,u*6,3)+.03*_e(h*17,u*17,8));n.setXYZ(i,r*f,a+(a>.003?1:.15)*(.0016*_e(r*70,o*70)+9e-4*_e(r*200,o*200)),o*f)}e.computeVertexNormals(),s.add(e,t,{col:i=>Jt("#f3e3b0").lerp(Jt("#e9d79a"),Pt(_e(i.x*40,i.z*40)+.4)),w:Ip,m:i=>[0,0,1,.55+.45*me(.07,.1,Math.hypot(i.x,i.z))]})},scal(s,t,e,n,i=1){let o=Array.from({length:7},(l,c)=>ae((c/6-.5)*e,Math.sin(c*1.7)*5e-4,Math.sin(c/6*Bt)*.006*(it()-.5)*2)),a=hn(o,.0031,7,14);a.scale(1,.62,1),s.add(a,t,{surf:.6,col:l=>Jt("#eef0c4").lerp(Jt(i?"#4f9a35":"#3b7f2c"),me(-.42,-.1,l.clone().applyMatrix4(gs(t)).x/e)),w:n,m:[0,0,1,0]})},jeonTop(s,t,e,n){let i=n[0]?15:18;for(let r=0;r<i;r++){let o=(r/(i-1)-.5)*.165,a=Math.sqrt(Math.max(4e-4,.0088-o*o))*2*(.7+.25*it());ne.scal(s,(t||mt()).clone().multiply(mt((it()-.5)*.02,e+it()*8e-4,o,0,(it()-.5)*.24+(it()<.25?.5:0)*(it()-.5),0)),a,n)}for(let r=0;r<(n[0]?6:13);r++){let o=r*2.4,a=.018+.06*(r*.37%1),l=Array.from({length:6},(h,u)=>ae((u/5-.5)*.026,0,Math.sin(u/5*Bt)*.007)),c=hn(l,.0036,8,12);c.scale(1,.75,1),s.add(c,(t||mt()).clone().multiply(mt(Math.cos(o)*a,e+(n[0]?0:.0016),Math.sin(o)*a,0,o*2,0)),{col:"#fbeee6",surf:.8,w:n,m:[0,0,1,.5]})}if(n[1])for(let r=0;r<9;r++){let o=r*2.4+1,a=.014+.066*(r*.61%1),l=new jr(.0058,.0017,6,14);l.rotateX(Bt/2),l.scale(1.2,1,.8),s.add(l,(t||mt()).clone().multiply(mt(Math.cos(o)*a,e+.0032,Math.sin(o)*a,it()*.3,o,0)),{col:r%3?"#e02a12":"#3f9a2c",surf:.6,w:n,m:[0,0,1,0]})}},cake(s,t,e=.05){let i=e/2,r=Re([[0,-i],[.0088*.6,-i],[.0088*.9,-i+.001],[.0088,-i+.003],[.0088*.985,-i*.5],[.0088,0],[.0088*.985,i*.5],[.0088,i-.003],[.0088*.9,i-.001],[.0088*.6,i],[0,i]],16);r.rotateZ(Bt/2);let o=r.attributes.position;for(let a=0;a<o.count;a++)o.setZ(a,o.getZ(a)+Math.cos(o.getX(a)/e*3)*.004);r.computeVertexNormals(),s.add(r,t,{col:"#fff4e2",surf:.4,w:fn})},slab(s,t){let e=Le(.04,.0032,.028,.0014,5),n=e.attributes.position;for(let i=0;i<n.count;i++){let r=n.getX(i);n.setZ(i,n.getZ(i)*(.55+.45*Pt(.5+r/.04))),n.setY(i,n.getY(i)+.0035*Math.sin(r*120))}e.computeVertexNormals(),s.add(e,t,{col:"#dba04e",surf:.4,w:fn})},half(s,t){let e=new cn(.0165,28,14,0,6.2832,Bt/2,Bt/2);e.scale(1.25,.95,1),s.add(e,t,{col:"#fffaf0",surf:.8,w:fn});let n=Re([[0,6e-4],[.009,8e-4],[.0155,6e-4],[.0165,0]],28);n.scale(1.25,1,1),s.add(n,t,{col:"#fffaf0",surf:.8,w:fn,m:[0,0,1,0]});let i=new cn(.0092,20,8,0,6.2832,0,Bt/2);i.scale(1.1,.35,1),s.add(i,(t||mt()).clone().multiply(mt(0,6e-4,0)),{col:"#f58a08",surf:.8,w:fn,m:[0,0,1,0]})},ring(s,t,e="#4fa436"){let n=new jr(.0042,.0015,5,12);n.rotateX(Bt/2),n.scale(1,1.5,1),s.add(n,t,{col:e,surf:.6,w:fn,m:[0,0,.8,0]})},fold(s,t,e=5){let o=[],a=[],l=ae();for(let u=0;u<=64;u++){let f=u/64,d=f*e*Bt*2,g=f*.105+.0035*Math.sin(d*2),v=.0135*Math.cos(d)*(.9+.1*Math.sin(u)),p=.105/64+.0035*2*e*Bt*2/64*Math.cos(d*2),m=-.0135*Math.sin(d)*e*Bt*2/64,w=Math.hypot(p,m);l.set(0,-m/w,p/w);for(let y=0;y<12;y++){let _=y/12*Bt*2,I=Math.cos(_),T=Math.sin(_),A=.018*Math.sign(I)*Math.abs(I)**.35*(1+.06*Math.sin(d+1)),L=.0027*Math.sign(T)*Math.abs(T)**.7;o.push(A,g+l.y*L,v+l.z*L)}}for(let u=0;u<64;u++)for(let f=0;f<12;f++){let d=u*12+f,g=u*12+(f+1)%12;a.push(d,d+12,g,g,d+12,g+12)}let c=new oe;c.setAttribute("position",new Dt(o,3)),c.setIndex(a),c.computeVertexNormals(),s.add(c,t,{surf:.4,w:fn,col:(u,f)=>{let d=u.clone().applyMatrix4(gs(t));return Jt("#d3923d").lerp(Jt("#f0cf95"),me(.0145,.018,Math.abs(d.x))).lerp(Jt("#b9742a"),.45*Pt(_e(d.x*160,d.y*160,d.z*160)))},m:[1,0,0,0]});let h=Hi(.0019,.19,8);h.translate(0,.065,0),s.add(h,t,{col:Ap,surf:.6,m:[0,0,1,0]})},kkochi(s,t){let e=r=>{let o=r.clone().applyMatrix4(gs(t)),a=Math.atan2(o.x,-o.y),l=[0,0,0,0];for(let c=0;c<4;c++)l[c]=Math.max(0,Math.cos(a-c*Bt/2))**2+.02;return l},n=-.082;for(let r=0;r<7;r++)if(r%2){let o=Re([[0,-.0085],[.007,-.0085],[.0092,-.007],[.0098,0],[.0092,.007],[.007,.0085],[0,.0085]],16);o.rotateX(Bt/2),o.scale(1,.95,1),s.add(o,(t||mt()).clone().multiply(mt(0,0,n+.0085,0,0,r*.5)),{col:a=>{let l=a.clone().applyMatrix4(gs(t));return Jt("#f1f3cf").lerp(Jt("#6fae3c"),Pt(.55+_e(l.x*200,l.y*200,r)*.8))},surf:.6,w:e}),n+=.0178}else{let o=Le(.031,.027,.026,.009,9);Kn(o,a=>.0026*_e(a.x*75+r*9,a.y*75,a.z*75)+.0012*_e(a.x*190,a.y*190,a.z*190+r)),s.add(o,(t||mt()).clone().multiply(mt((it()-.5)*.003,(it()-.5)*.003,n+.013,0,0,(it()-.5)*.4)),{col:a=>Jt("#f2c4a4").lerp(Jt("#e8a890"),Pt(_e(a.x*90,a.y*90,a.z*90)+.4)),w:e,m:[0,0,0,.72]}),n+=.0268}let i=Hi(.0019,.235,8);i.rotateX(Bt/2),i.translate(0,0,.022),s.add(i,t,{col:Ap,surf:.6,m:[0,0,1,0]})},noodles(s,t,e=.05,n=30,i=.016,r=30){for(let o=0;o<n;o++){let a=it()*6.28,l=e*(.35+.6*Math.sqrt(it())),c=1.6+it()*1.6,h=it()*i,u=(it()-.5)*.35,f=it()*.25*e,d=it()*6.28,g=Array.from({length:9},(v,p)=>{let m=a+p/8*c*2;return ae(Math.cos(m)*l*(1+u*Math.sin(m*1.3))+Math.cos(d)*f,h+.003*Math.sin(m*2.3+o)+i*.35*(1-l/e),Math.sin(m)*l+Math.sin(d)*f)});s.add(hn(g,.0019,6,r),t,{col:"#fff3d2",surf:.8,w:fn,m:[0,0,0,0]})}},slice(s,t){let i=Re([[0,-.0062],[.006600000000000001,-.0062],[.012375,-.0062],[.015345000000000001,-.005889999999999999],[.0165,-.0037199999999999998],[.01683,0],[.0165,.0037199999999999998],[.015345000000000001,.005889999999999999],[.012375,.0062],[.00825,.00651],[.004125,.0062],[0,.0062]],26);i.scale(1.12,1,.92),s.add(i,t,{surf:.99,w:fn,m:[0,0,.62,0],col:r=>{let o=r.clone().applyMatrix4(gs(t)),a=Math.hypot(o.x/1.12,o.z/.92)/.0165;return Jt(a>.9||Math.abs(o.y)<.0062*.8?"#8a5c4c":"#24100e")}})},leaf(s,t,e,n,i=1){let r=new en(.05*i,.036*i,10,8);r.rotateX(-Bt/2);let o=r.attributes.position,a=it()*9;for(let c=0;c<o.count;c++){let h=o.getX(c),u=o.getZ(c),f=Math.hypot(h/.025,u/.018)/i;o.setY(c,.006*_e(h*60+a,u*60)+.004*f*f*Math.sin(h*200+u*170+a)),o.setX(c,h*(1-.2*Math.abs(u/.018)))}r.computeVertexNormals();let l=r.clone();l.index.array.reverse(),l.computeVertexNormals();for(let c of[r,l])s.add(c,t,{col:h=>{let u=h.clone().applyMatrix4(gs(t));return Jt(e).lerp(Jt(n),me(.35,.9,Math.abs(u.z)/.018/i+.3*_e(u.x*90,u.z*90)))},surf:.6,w:[1,1,0,0],m:[0,0,.45,0]})}},Rp=new Map,gs=s=>{if(!s)return r1;let t=Rp.get(s);return t||(t=s.clone().invert(),Rp.set(s,t)),t},r1=new Ot,Qa=(s,...t)=>{let e=new jt;return We(t.seed||11),s(e,...t),e.build()},ja=(s,t,e="#d3e4c8",n=.012)=>s.add(Re([[0,0],[t*.6,0],[t*.66,-.002],[t*.72,0],[t*.86,n*.55],[t,n],[t*.99,n+.0022],[t*.85,n*.55+.0035],[t*.7,.0035],[0,.0035]],48),null,{col:e,surf:.2,m:[0,0,0,.5]}),Cp=(s,t,e,n,i=n,r=0)=>{s.add(Re([[0,.003],[t*.45,.003],[t*.47,0],[t*.53,0],[t*.56,.005],[t*.8,e*.4],[t*.95,e*.8],[t,e],[t*.985,e+.0015],[t*.955,e]],48),null,{col:n,surf:.2,m:[0,0,0,r]}),s.add(Re([[t*.955,e],[t*.9,e*.8],[t*.75,e*.42],[t*.5,.008],[0,.007]],48),null,{col:i,surf:.2,m:[0,0,0,r]})},o1=(s,t,e,n,i="#f3ead6",r="#e0752e")=>{let o=new hr(e,e*.72,n,36,6,!0),a=o.clone();a.scale(.97,1,.97),a.index.array.reverse(),a.computeVertexNormals();for(let[l,c]of[[o,1],[a,0]])s.add(l,(t||mt()).clone().multiply(mt(0,n/2,0)),{surf:.2,col:h=>{let u=h.clone().applyMatrix4(gs(t));return c&&Math.abs(u.y-n*.5)<n*.16?Jt(r):Jt(i)}})};var uo=s=>(s.attributes.normal.getY(0)<0&&(s.index.array.reverse(),s.computeVertexNormals()),s),a1={bread:()=>{let s=new jt;We(5),ja(s,.066,"#6fa67a",.009);let t=mt(0,.022,0,.12,.35,0);return ne.loaf(s,t),ne.egg(s,t.clone().multiply(mt(0,.009,0))),s.build()},eomuk:()=>{let s=new jt;We(6),Cp(s,.056,.042,"#e9e2d0","#f4efe2");let t=new cr(.052,36);t.rotateX(-Bt/2),s.add(t,mt(0,.033,0),{col:"#8a5414",surf:.05}),ne.fold(s,mt(-.012,.034,.004,Bt/2-.42,0,0).premultiply(mt(0,0,0,0,-.5,0)).multiply(mt(0,-.045,0)));for(let e=0;e<10;e++)ne.ring(s,mt((it()-.5)*.075,.0345,(it()-.5)*.075,0,e,0));return s.build()},tteok:()=>{let s=new jt;We(7),ja(s,.082,"#6fa67a",.016);let t=Re([[.062,.0045],[.055,.0085],[.03,.0105],[0,.011]],40);Kn(t,e=>.0018*_e(e.x*90,e.z*90)),s.add(uo(t),null,{col:"#b3200a",surf:.05});for(let e=0;e<15;e++){let n=e*2.4,i=.043*Math.sqrt((e+.4)/15),r=.016+.012*(1-i/.045)+e%3*.002;ne.cake(s,mt(Math.cos(n)*i,r,Math.sin(n)*i,(it()-.5)*.4,it()*6,(it()-.5)*.4))}for(let e=0;e<3;e++)ne.slab(s,mt(Math.cos(e*2.1)*.028,.03,Math.sin(e*2.1)*.026,(it()-.5)*.5,e*2,.2));ne.half(s,mt(.026,.032,-.012,.35,.4,-.25));for(let e=0;e<14;e++)ne.ring(s,mt((it()-.5)*.06,.034+it()*.005,(it()-.5)*.06,it(),e,it()));return s.build()},jeon:()=>{let s=new jt;We(8),ja(s,.115,"#7a4a26",.012);let t=mt(0,.008,0,Bt,0,0).multiply(mt(0,-.006,0));return ne.jeon(s,t),ne.jeonTop(s,t,2e-4,[1,0,0,0]),s.build()},kkochi:()=>{let s=new jt;return We(9),s.add(Le(.085,.007,.25,.003,3),mt(0,.0035,.01),{col:t=>Jt("#8a5a34").lerp(Jt("#6d4326"),Pt(_e(t.x*160,0,t.z*9)+.5)),surf:.2}),ne.kkochi(s,mt(0,.021,0,0,.1,0)),s.build()},guksu:()=>{let s=new jt;We(10),Cp(s,.083,.055,"#dfe6ea","#f4f6f4");let t=new cr(.078,40);t.rotateX(-Bt/2),s.add(t,mt(0,.042,0),{col:"#a8742c",surf:.05}),ne.noodles(s,mt(0,.036,0),.058,40,.016,26);for(let e=0;e<8;e++)s.add(hn([[-.018,0,0],[0,.002,.002],[.018,0,0]],.0022,5,8).scale(1,.6,1),mt(.02+(it()-.5)*.012,.06+e*6e-4,-.012+(it()-.5)*.014,0,.5+it()*.6,0),{col:"#ffcb3d",surf:.6,w:[0,0,0,0]}),s.add(hn([[-.016,0,0],[0,.002,.002],[.016,0,0]],.0019,5,8).scale(1,.6,1),mt(-.022+(it()-.5)*.012,.059+e*6e-4,-.006+(it()-.5)*.014,0,-.6+it()*.7,0),{col:"#ff7a1f",surf:.6,w:[0,0,0,0]}),s.add(hn([[-.012,0,0],[0,.002,.002],[.012,0,0]],.0016,5,8).scale(1,.5,1),mt((it()-.5)*.014,.06+e*6e-4,.02+(it()-.5)*.012,0,it()*3,0),{col:"#1d2b22",surf:.6,w:[0,0,0,0]});for(let e=0;e<9;e++)ne.ring(s,mt((it()-.5)*.1,.055,(it()-.5)*.1,0,e,0));return s.build()},hotteok:()=>{let s=new jt;We(12),o1(s,mt(0,0,0),.05,.04),(n=>{let i=Re([[0,-.008],[.03,-.008],[.046,-.006],[.052,0],[.047,.007],[.03,.0115],[0,.0125]],40);Kn(i,r=>.0016*_e(r.x*60,r.y*60,r.z*60)),s.add(i,n,{col:"#f8ead0",w:fn,m:[0,0,0,.8]})})(mt(0,.052,0,Bt/2-.35,0,.15));let e=Kn(Ya(.012,20,12),n=>.004*_e(n.x*160,n.y*160,n.z*160));e.scale(1.6,.6,.55),s.add(e,mt(.008,.088,.014,.4,0,.1),{col:"#5a2406",surf:.05});for(let n=0;n<12;n++)s.add(Le(.0034,.0015,.0022,7e-4,2),mt(-.02+it()*.045,.082+it()*.012,.012+it()*.006,it()*3,it()*3,0),{col:"#dcb77a",surf:.6,w:[0,0,0,0]});return s.build()},sundae:()=>{let s=new jt;We(13),ja(s,.098,"#6fa67a",.016);for(let t=0;t<9;t++)ne.leaf(s,mt(Math.cos(t*2.4)*.045,.012+it()*.01,Math.sin(t*2.4)*.045,it()-.5,it()*6,it()-.5),"#eef3c0","#a9cc5a",1.1);for(let t=0;t<13;t++){let e=t*2.4,n=.058*Math.sqrt((t+.3)/13);ne.slice(s,mt(Math.cos(e)*n,.024+.014*(1-n/.06),Math.sin(e)*n,(it()-.5)*1.1,it()*6,(it()-.5)*1.1))}for(let t=0;t<6;t++)ne.leaf(s,mt(Math.cos(t*2)*.035,.038,Math.sin(t*2)*.035,it()-.5,it()*6,it()-.5),"#2e6e36","#1f5429",.7);for(let t=0;t<5;t++)ne.cake(s,mt(Math.cos(t*1.3+1)*.04,.032,Math.sin(t*1.3+1)*.04,0,it()*6,.2),.036);for(let t=0;t<26;t++){let e=Ya(.0011,5,4);s.add(e,mt((it()-.5)*.09,.042+it()*.004,(it()-.5)*.09),{col:"#f6e6bd",surf:.6,w:[0,0,0,0],m:[0,0,1,0]})}return s.build()}},l1={tteok:["#b82a08",1,1],kkochi:["#7e2206",.8,1],sundae:["#a82a0c",.62,.8]},tl=(s,t=1)=>{let e=new Yt(Pp(s),$e());return e.castShadow=e.receiveShadow=!0,Bu(e,s,t),e},Iu={},Pp=s=>Iu[s]||(Iu[s]=a1[s]()),Bu=(s,t,e)=>{s.geometry=Pp(t);let n=s.material.userData.u,i=l1[t],r=t==="eomuk"||t==="tteok"||t==="guksu"||t==="sundae"?.8:e;n.uD.value.set(r,r,r,r),n.uM.value.set(1,1,0,0),n.uS.value.set(i?i[1]:0,i?i[2]:t==="eomuk"?1:t==="jeon"||t==="hotteok"?.35:0,0,0),i&&n.uSc.value.set(i[0])},Ja="#b9bdc0";var vs=(s,t=.33,e=.29,n=.05)=>{s.add(Le(t,n,e,.012,4),mt(0,n/2+.008,0),{col:Ja,surf:.5});for(let i of[-1,1])for(let r of[-1,1])s.add(Hi(.012,.012,12),mt(i*(t/2-.03),.006,r*(e/2-.03)),{col:"#1c1c1c"});s.add(Hi(.014,.016,20,.012),mt(t/2-.05,n*.55,e/2+.006,Bt/2),{col:"#1d1d1f",surf:.75}),s.add(Le(.004,.02,.004,.001,1),mt(t/2-.05,n*.55,e/2+.016),{col:"#e8542a",surf:.75})},Se=(s,t,e=!0)=>{let n=new Yt(s,t);return n.castShadow=e,n.receiveShadow=!0,n},c1=(s,t,e,n,i=.014)=>{let r=new ur,o=s/2,a=t/2;r.moveTo(-o+i,-a),r.lineTo(o-i,-a),r.quadraticCurveTo(o,-a,o,-a+i),r.lineTo(o,a-i),r.quadraticCurveTo(o,a,o-i,a),r.lineTo(-o+i,a),r.quadraticCurveTo(-o,a,-o,a-i),r.lineTo(-o,-a+i),r.quadraticCurveTo(-o,-a,-o+i,-a);for(let[c,h,u,f]of n){let d=new lr;d.absellipse(c,-h,u,f,0,Bt*2),r.holes.push(d)}let l=new Ca(r,{depth:e-.004,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:2,curveSegments:20});return l.rotateX(-Bt/2),l},jn=class{constructor(t,e){this.st=t,this.g=new fe,this.items=[],this.fx=[],this.metal=e,this.build()}geo(t,e=this.metal){let n=Se(t.build(),e);return this.g.add(n),n}spots(){return this.items.map((t,e)=>({part:"item",i:e,p:t.home,r:this.r||.05}))}play(t,e,n){this.fx.push({k:t,i:e,t:0,d:n})}at(t,e){let n=this.fx.find(i=>i.k===t&&i.i===e);return n?n.t/n.d:-1}step(t){for(let e of this.fx)e.t+=t;this.fx=this.fx.filter(e=>e.t<e.d)}},h1=(s,t,e,n)=>{s.position.y=e+Math.sin(t*Bt)*n,s.rotation.x=-Bt*me(0,.9,t)},Pu=class extends jn{build(){let t=this.st.n,e=t>4?3:2,n=t>4?.107:.13,i=.105,r=e*n+.045,o=[];this.r=.055;for(let h=0;h<t;h++)o.push([(h%e-(e-1)/2)*n,(Math.floor(h/e)-.5)*i]);let a=new jt;vs(a,r,.27,.05),this.geo(a);let l=Se(c1(r-.01,.25,.022,o.map(([h,u])=>[h,u,.052,.037])),oo({col:"#2c2825"}));l.position.y=.058,this.g.add(l),this.hot=l.material.userData.u;let c=new jt;for(let[h,u]of o){let f=Re([[0,-.016],[.6,-.0155],[.85,-.012],[.98,-.003],[1,.0045]],36);f.scale(.052,1,.037),c.add(uo(f),mt(h,.077,u),{col:"#1b1816",surf:.75})}c.add(Le(.012,.012,.06,.005,3),mt(-r/2-.004,.07,0),{col:"#7b4a2a",surf:.75}),this.geo(c),this.lg||(this.lg=Qa(ne.loaf)),this.eg||(this.eg=Qa(ne.egg));for(let[h,u]of o){let f=new fe,d=Se(this.lg,$e()),g=Se(this.eg,$e(),!1);f.add(d,g),this.g.add(f),f.home=ae(h,.078,u),this.items.push(Object.assign(f,{a:d,b:g}))}}sync(t){this.step(t),this.hot.uF.value.forEach((e,n)=>{let i=this.st.items[n];e.set(this.items[n]?.home.x||0,-(this.items[n]?.home.z||0),0,0)}),this.st.items.forEach((e,n)=>{let i=this.items[n];if(i.visible=e.s>0,!e.s)return;i.position.copy(i.home);let r=e.s===1?Pt(e.t/.45):1,o=.42+.75*me(.1,.9,Math.max(e.d[0],e.d[1])),a=i.a.material.userData.u,l=i.b.material.userData.u;for(let u of[a,l])u.uD.value.set(e.d[0],e.d[1],0,0),u.uS.value.y=.15;a.uM.value.set(o,1,0,0),i.a.scale.set(.35+.65*r,1,.35+.65*r);let c=this.at("flip",n);c>=0?h1(i,c,i.home.y,.09):(i.position.y=i.home.y+(e.s===3?.004:0),i.rotation.x=e.s===3?-Bt:0);let h=e.s===2?Pt(e.t/.25):1;i.b.visible=e.s>=2,i.b.position.y=.0085*o+(1-h)*.06,i.b.scale.set(.5+.5*h,h<1?1.8-.8*h:1,.5+.5*h),l.uD.value.set(e.d[0]*.95,e.d[0]*.95,0,0)})}},Lu=class extends jn{build(){let t=new jt;vs(t,.33,.28,.045);let e=new ur;this.geo(t);let n=.31,i=.25,r=new jt;r.add(Le(n,.006,i,.003,2),mt(0,.058,0),{col:"#2a2725",surf:.5});for(let v of[-1,1])r.add(Le(n+.012,.04,.007,.003,3),mt(0,.075,v*i/2,v*.12),{col:Ja,surf:.5}),r.add(Le(.007,.04,i+.008,.003,3),mt(v*n/2,.075,0,0,0,-v*.12),{col:Ja,surf:.5}),r.add(hn([[v*(n/2+.004),.088,-.03],[v*(n/2+.022),.092,-.02],[v*(n/2+.022),.092,.02],[v*(n/2+.004),.088,.03]],.004,8,16),null,{col:Ja,surf:.5});this.geo(r);let o=new en(n-.008,i-.008);o.rotateX(-Bt/2),this.liq=Se(o,ro({a:"#b23a0c",b:"#7a1503",size:62}),!1),this.g.add(this.liq),this.lu=this.liq.material.userData.u,this.N=this.st.max*9,this.mc=$e(),this.mu=this.mc.userData.u,this.mu.uSc.value.set("#b82a08");let a=(v,p)=>{let m=new Yn(v,this.mc,p);return m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1,this.g.add(m),m},l=new jt,c=new jt;ne.slab(l),ne.half(c);let h=new jt;for(let v=0;v<3;v++)ne.ring(h,mt(v*.011-.011,0,v%2*.008,.1*v,0,.2));let u=new jt;ne.cake(u),this.im=[a(u.build(),this.N),a(l.build(),this.st.max*3),a(c.build(),3),a(h.build(),14)],We(3),this.b=[],this.im.forEach((v,p)=>{for(let m=0;m<v.count;m++)this.b.push({k:p,i:m,x:(it()-.5)*(n-.06),z:(it()-.5)*(i-.05),a:it()*6.28,vx:0,vz:0,va:0,ph:it()*6,y:0,tilt:(it()-.5)*.4,o:it()})}),this.W=n,this.D=i,this.dm=new ve;let f=this.bowls=new fe,d=new jt;for(let v=0;v<4;v++)d.add(Re([[0,0],[.045,0],[.06,.008],[.068,.016],[.066,.017],[.058,.0105],[.045,.004],[0,.004]],32),mt(0,v*.007,0),{col:"#cfe3c6",surf:.2,m:[0,0,0,.5]});let g=Se(d.build(),$e());f.add(g),f.position.set(this.bx??0,0,.205),this.g.add(f);for(let v=0;v<3;v++)this.items.push({home:ae((v-1)*.095,.085,-.01)})}spots(){return[...this.items.map((t,e)=>({part:"item",i:e,p:t.home,r:.055})),{part:"bowl",i:0,p:this.bowls.position,r:.06}]}stir(t,e=1){for(let n of this.b){let i=n.x-t,r=n.z,o=Math.hypot(i,r)+.02,a=e*.5*Math.exp(-o*9);n.vx+=-r/o*a+(Math.random()-.5)*.06,n.vz+=i/o*a+(Math.random()-.5)*.06,n.va+=(Math.random()-.5)*14*a}}sync(t){this.step(t);let e=this.st,n=e.s>0;if(this.liq.visible=n,this.im.forEach(h=>{h.visible=n}),!n){this.fill=0;return}this.fill=Math.min(1,(this.fill||0)+t*2.2);let i=.45+.55*e.left/e.max,r=Pt(e.r,0,1.6);this.liq.position.y=.0625+.017*this.fill*(.5+.5*i)*(1-.32*Pt(r)),this.lu.uK.value.set(Pt(.25+e.t+this.fill*.6),r*.85,0,0),this.lu.uH.value.set(...e.items.map(h=>Pt(h.d[0]-.35,0,1.3)),0),this.lu.uP.value.set(-.095,0,.095),this.mu.uD.value.set(Pt(r),Pt(r),0,0),this.mu.uS.value.set(.5+.55*Pt(r*1.3),.5+.5*Pt(r),0,0);let o=this.W/2-.03,a=this.D/2-.024,l=this.dm,c=this.liq.position.y;for(let h of this.b){h.x+=h.vx*t,h.z+=h.vz*t,h.a+=h.va*t;let u=Math.exp(-t*4.5);h.vx*=u,h.vz*=u,h.va*=u,Math.abs(h.x)>o&&(h.x=Math.sign(h.x)*o,h.vx*=-.4),Math.abs(h.z)>a&&(h.z=Math.sign(h.z)*a,h.vz*=-.4);let f=this.im[h.k],d=h.i<Math.ceil(f.count*i);l.position.set(h.x,c+[.0015,.004,.003,.0062][h.k]+.0011*Math.sin(le.value*7+h.ph)+h.o*.004+(1-this.fill)*.12*(.4+h.o),h.z),l.rotation.set(h.tilt*.4,h.a,h.tilt*.5+.05*Math.sin(le.value*5+h.ph)),l.scale.setScalar(d?1:0),l.updateMatrix(),f.setMatrixAt(h.i,l.matrix)}this.im.forEach(h=>{h.instanceMatrix.needsUpdate=!0})}},Nu=class extends jn{build(){let t=new jt,e=.32,n=.25;vs(t,.33,.28,.035),this.geo(t);let i=new jt;i.add(Le(e,.004,n,.002,2),mt(0,.047,0),{col:"#7d7f80",surf:.5});for(let d of[-1,1])i.add(Le(e+.014,.075,.008,.0035,3),mt(0,.083,d*n/2),{col:"#c9ccce",surf:.5}),i.add(Le(.008,.075,n+.008,.0035,3),mt(d*e/2,.083,0),{col:"#c9ccce",surf:.5}),i.add(hn([[d*(e/2+.004),.1,-.035],[d*(e/2+.026),.104,-.022],[d*(e/2+.026),.104,.022],[d*(e/2+.004),.1,.035]],.0045,8,16),null,{col:"#c9ccce",surf:.5});this.geo(i);let r=new jt;We(21);for(let d=0;d<4;d++){let g=Re([[0,-.008],[.026,-.008],[.03,-.004],[.03,.004],[.026,.008],[0,.008]],24);r.add(g,mt([-.12,.118,.105,-.108][d],.091-d*.003,[-.085,-.088,.02,-.02][d],.2,0,.15),{col:"#f3e6c4",surf:.4,w:fn})}r.add(Le(.09,.003,.045,.001,3),mt(.03,.092,-.095,.1,.3,0),{col:"#2c3d22",surf:.6,w:fn});for(let d=0;d<16;d++)ne.ring(r,mt((it()-.5)*.28,.1035,(it()-.5)*.21,0,d,0));this.fm=$e(),this.fm.userData.u.uD.value.set(.7,.7,0,0),this.fm.userData.u.uS.value.y=1;let o=Se(r.build(),this.fm,!1);this.g.add(o);let a=new en(e-.008,n-.008);a.rotateX(-Bt/2),this.liq=Se(a,ro({a:"#d9a95c",b:"#8f5514",size:55,clear:1}),!1),this.liq.position.y=.1,this.liq.renderOrder=1,this.g.add(this.liq),this.lu=this.liq.material.userData.u;let l=new jt,c=new cn(.024,24,10,0,Bt*2,Bt/2,Bt/2),h=c.clone();h.index.array.reverse(),l.add(c,null,{col:"#c9ccce",surf:.5}),l.add(h,null,{col:"#b0b3b5",surf:.5,fix:1}),l.add(hn([[.022,0,0],[.035,.02,0],[.055,.1,0],[.075,.16,0]],.003,8,16),null,{col:"#c9ccce",surf:.5}),this.ladle=this.geo(l),this.ladle.position.set(.112,.1,.075),this.ladle.rotation.y=.35,this.lh=ae(.115,.1,.075);let u=Qa(ne.fold),f=this.st.n;this.r=.045;for(let d=0;d<f;d++){let g=Se(u,$e()),v=Math.ceil(f/2),p=(d%v-(v-1)/2)*(f>4?.066:.085)-.02,m=d<v?-.03:.052;g.home=ae(p,.1,m),g.rz=(it()-.5)*.35,this.g.add(g),this.items.push(g)}}spots(){return[...super.spots(),{part:"bowl",i:0,p:this.lh,r:.05}]}sync(t){this.step(t);let e=this.st,n=e.broth;this.lu.uK.value.set(.5-.3*e.cool,.25+.95*n,1,0);let i=this.at("broth",0);this.ladle.position.y=.1+(i>=0?Math.sin(i*Bt)*.07:0),this.ladle.rotation.z=i>=0?Math.sin(i*Bt)*-.9:0,e.items.forEach((r,o)=>{let a=this.items[o];if(a.visible=r.s>0,!r.s)return;let l=Pt(r.t/.3);r.t+=0;let c=Pt(r.d[0]),h=me(.8,1,r.d[0]);a.position.set(a.home.x,a.home.y-.011+h*.012+(1-Pt(r.d[0]*30))*.08+.0016*h*Math.sin(le.value*3+o*2),a.home.z+.045),a.rotation.set(-1.28-.1*h,0,a.rz);let u=a.material.userData.u;u.uD.value.set(c*.9,c*.9,0,0),u.uS.value.y=1,u.uM.value.set(1,1,0,0),a.scale.set(.9+.22*c,1,.8+.35*c)})}},Du=class extends jn{build(){let t=this.st.n,e=new jt,n=t>1?.78:1;this.sc=n,vs(e,.33,.28,.045),this.geo(e),this.r=t>1?.085:.12,this.pans=[];let i=new jt;ne.jeon(i),ne.jeonTop(i,null,2e-4,[1,0,0,0]);let r=i.build(),o=new jt;ne.jeonTop(o,null,.0062,[0,1,0,0]);let a=o.build();for(let l=0;l<t;l++){let c=t>1?(l-.5)*.18:0,h=t>1?(l-.5)*.05:0,u=new fe;u.position.set(c,.068,h);let f=Se(Re([[0,0],[.112,0],[.122,.004],[.132,.022],[.136,.024],[.137,.02],[.125,.001],[.11,-.005],[0,-.005]].reverse(),56),oo({col:"#1f1d1c"}));uo(f.geometry),u.add(f);let d=new jt;d.add(hn([[.128,.014,0],[.16,.026,0],[.24,.034,0]],.0085,10,16),null,{col:"#201d1b",surf:.75});let g=Se(d.build(),this.metal);g.rotation.y=t>1?l?-.9:-2.3:-.85,u.add(g),u.scale.setScalar(n),this.g.add(u);let v=new fe,p=Se(r,$e()),m=Se(a,$e());v.add(p,m),u.add(v),this.pans.push({p:u,hot:f.material.userData.u}),this.items.push(Object.assign(v,{a:p,b:m,home:ae(c,.074,h)}))}}sync(t){this.step(t),this.st.items.forEach((e,n)=>{let i=this.items[n],r=this.pans[n],o=r.hot.uF.value[0];i.visible=e.s>0;let a=this.at("shake",n),l=e.s===2&&e.d[0]>.8?Math.sin(le.value*22)*.0016*me(.8,.95,e.d[0]):0;r.p.position.x=i.home.x+l;let c=e.s===3?e.t:-1;if(r.p.rotation.x=c>=0?-.16*Math.sin(Pt(c/.3)*Bt)+(c>.8?.08*Math.sin(Pt((c-.8)/.3)*Bt):0):0,!e.s){o.set(0,0,.1,0),o.z=0;return}let h=e.s===1?me(0,.7,e.t):1;i.scale.set(.25+.75*h,1,.25+.75*h),i.position.set(l*-1.6,.0015,0),i.rotation.set(0,n*2+.4,0);let u=0;if(e.s===3){let d=Pt(e.t/.95);i.position.y=.0015+.3*4*d*(1-d),i.rotation.x=-Bt*me(.05,.9,d),u=Math.sin(d*Bt*2)*5}else e.s===4&&(i.rotation.x=-Bt,i.position.y=.008,u=e.fold?-4*Math.exp(-e.t*1.5)-1.5:-3*Math.exp(-e.t*9));let f=e.s===4?e.d[1]:0;for(let[d,g]of[[i.a,0],[i.b,1]]){let v=d.material.userData.u;v.uD.value.set(e.d[0],Math.max(f,e.d[0]*.3),0,0),v.uS.value.y=.5,v.uM.value.set(1,1,u,0)}i.b.visible=e.s>=2,i.b.position.y=e.s===2?(1-Pt(e.t/.22))*.08:0,o.set(0,0,e.s===3?0:.1*(.25+.75*h),0),o.w=e.s===3?0:1})}},Uu=class extends jn{build(){let t=this.st.n,e=new jt,n=.33,i=.21;e.add(Le(n,.012,i,.004,3),mt(0,.016,0),{col:"#3a3735",surf:.75});for(let c of[-1,1]){e.add(Le(n+.012,.062,.009,.004,3),mt(0,.043,c*i/2,c*.08),{col:"#55504c",surf:.5}),e.add(Le(.009,.062,i,.004,3),mt(c*n/2,.043,0,0,0,-c*.08),{col:"#55504c",surf:.5});for(let h of[-1,1])e.add(Hi(.009,.02,10),mt(c*(n/2-.03),.008,h*(i/2-.03)),{col:"#222"})}for(let c of[-1,1])e.add(Hi(.0035,n+.02,8),mt(0,.077,c*.075,0,0,Bt/2),{col:"#8b8682",surf:.5});for(let c=0;c<15;c++)e.add(Hi(.0014,i+.01,6),mt((c/14-.5)*(n-.02),.0765,0,Bt/2),{col:"#6f6a66",surf:.5});this.geo(e);let r=Kn(new Ia(.0165,3),c=>.006*_e(c.x*90,c.y*90,c.z*90));this.coal=fp();let o=new Yn(r,this.coal,74),a=new ve;We(31);for(let c=0;c<74;c++)a.position.set((it()-.5)*(n-.035),.03+it()*.018,(it()-.5)*(i-.035)),a.rotation.set(it()*6,it()*6,it()*6),a.scale.set(.7+it()*.7,.6+it()*.5,.7+it()*.6),a.updateMatrix(),o.setMatrixAt(c,a.matrix);o.receiveShadow=!0,this.g.add(o);let l=Qa(ne.kkochi);this.r=t>3?.034:.05;for(let c=0;c<t;c++){let h=Se(l,$e());h.material.userData.u.uSc.value.set("#7e2206"),h.home=ae((c-(t-1)/2)*(t>3?.062:.095),.093,0),this.g.add(h),this.items.push(h)}}sync(t){this.step(t);let e=0;this.st.items.forEach((n,i)=>{let r=this.items[i];if(r.visible=n.s>0,!n.s)return;let o=this.at("turn",i),a=o>=0?me(0,1,o):1;r.rotation.set(.03,0,-(n.f-1+a)*Bt/2*-1),r.position.copy(r.home),r.position.y+=o>=0?Math.sin(o*Bt)*.02:0,this.at("lay",i)>=0&&(r.position.y+=.06*(1-this.at("lay",i)));let l=r.material.userData.u;l.uD.value.set(...n.d),l.uS.value.set(n.gl*.85,.25+.75*n.gl,0,0),n.fire&&(e=1)}),this.coal.userData.u.uH.value+=((e?1.5:1)-this.coal.userData.u.uH.value)*Math.min(1,t*5)}},ku=class extends jn{build(){let t=this.st.n,e=new jt;vs(e,.33,.28,.035),this.geo(e),this.pots=[],this.r=t>1?.08:.12;let n=t>1?.082:.108,i=new jt;for(let r=0;r<t;r++){let o=t>1?(r-.5)*.176:0,a=mt(o,.045,0);i.add(Re([[0,0],[n*.94,0],[n,.008],[n,.088],[n+.004,.091],[n+.0035,.0945],[n-.003,.094],[n-.005,.088],[n-.005,.02],[0,.019]],48),a,{col:"#c4c7ca",surf:.5});for(let v of[-1,1])i.add(hn([[v*n,.07,-.022],[v*(n+.022),.074,-.016],[v*(n+.022),.074,.016],[v*n,.07,.022]],.004,8,14),a.clone().multiply(mt(0,0,0,0,Bt/2+.35,0)),{col:"#33302e",surf:.75});let l=new cr(n-.004,40);l.rotateX(-Bt/2);let c=Se(l,ro({a:"#dfe2d2",b:"#e9dfc0",size:60,clear:1}),!1);c.position.set(o,.115,0),c.renderOrder=1,this.g.add(c);let h=new jt;We(17+r),ne.noodles(h,null,n*.72,34,.012,26);let u=Se(h.build(),$e(),!1);u.position.set(o,.105,0),this.g.add(u);let f=Re([[0,1],[.25,.97],[.5,.86],[.72,.66],[.88,.38],[.97,.12],[1,0]],48),d=f.attributes.position;for(let v=0;v<d.count;v++){let p=d.getX(v),m=d.getZ(v);d.setXYZ(v,p*(n-.003),d.getY(v)*.03+.006*_e(p*5,m*5)*(1-Math.hypot(p,m)**4),m*(n-.003))}uo(f),f.computeVertexNormals();let g=Se(f,ro({a:"#f4efe0",b:"#fffaf0",size:150}),!1);g.material.userData.u.uK.value.set(1,.4,0,1),this.g.add(g),g.position.x=o,g.renderOrder=2,this.pots.push({lm:c,nm:u,fm:g,R:n}),this.items.push({home:ae(o,.135,0)})}this.geo(i)}sync(t){this.step(t),this.st.items.forEach((e,n)=>{let i=this.pots[n],r=e.s===1?e.f:e.s===2?.12:0;i.lm.material.userData.u.uK.value.set(e.s?1:.45,e.s?.8:.2,1,e.s?.35:0),i.nm.visible=e.s>0,e.s&&(i.nm.rotation.y+=t*(.8+r*2),i.nm.position.y=.107+(e.s===2?.012:.004*Math.sin(le.value*6))+.12*(1-Pt(e.t/.25+e.n)),i.nm.material.userData.u.uD.value.setScalar(Pt(.2+e.n*.25)));let o=this.pf||(this.pf=[0,0]);o[n]+=(r-o[n])*Math.min(1,t*(r<o[n]?14:10)),i.fm.visible=o[n]>.05,i.fm.position.y=.102+o[n]*.034,i.fm.scale.set(.78+.22*Pt(o[n]*2)+(o[n]>.92?.03:0),.12+o[n]*1.25,.78+.22*Pt(o[n]*2)+(o[n]>.92?.03:0))})}},Ou=class extends jn{build(){let t=this.st.n,e=new jt;vs(e,.33,.28,.05),this.geo(e);let n=Se(Le(.325,.014,.275,.006,4),oo({col:"#2b2724"}));n.position.y=.065,this.g.add(n),this.hot=n.material.userData.u;let i=t>3?[[-.08,-.066],[.08,-.066],[-.08,.066],[.08,.066]]:[[-.09,-.055],[.09,-.055],[0,.062]],r=new jt,o=new cn(.031,48,28);Kn(o,h=>.0012*_e(h.x*60,h.y*60,h.z*60)),r.add(o,null,{col:h=>Jt("#fbeed6").lerp(Jt("#f0dcb4"),Pt(_e(h.x*60,h.y*60,h.z*60)+.3)),w:Ip,m:h=>[0,0,0,.72+.28*me(.6,1,Math.hypot(h.x,h.z)/.031)]});let a=r.build(),l=new jt;We(41);for(let h=0;h<9;h++){let u=.4+h*.16+it()*.1,f=Kn(Ya(.006+it()*.007,14,8),d=>.002*_e(d.x*200,d.y*200,d.z*200));f.scale(1.3,.38,1.1),l.add(f,mt(Math.cos(u)*.057,.0025,Math.sin(u)*.057),{col:"#5f2606",surf:.05})}let c=l.build();this.r=.062;for(let[h,u]of i){let f=new fe,d=Se(a,$e("press")),g=Se(c,$e(),!1);f.add(d,g),f.home=ae(h,.0725,u),this.g.add(f),this.items.push(Object.assign(f,{a:d,b:g}))}}sync(t){this.step(t),this.st.items.forEach((e,n)=>{let i=this.items[n],r=this.hot.uF.value[n];if(i.visible=e.s>0,r.set(i.home.x,i.home.z,0,0),!e.s)return;i.position.copy(i.home);let o=this.at("flip",n),a=e.fl,l=i.a.material.userData.u;l.uM.value.set(e.puff,a,0,0);let c=e.s>1;l.uD.value.set(c?e.d[1]:e.d[0],c?e.d[0]:0,0,0),l.uS.value.y=.35;let h=.026*(1-a);i.a.rotation.set(0,n,0),i.a.position.y=h,i.a.scale.set(1,1,1),o>=0&&(i.a.position.y=h+Math.sin(o*Bt)*.06,i.a.rotation.x=Bt*(1-me(0,1,o))),e.s===1&&e.t<.2&&(i.a.position.y+=(1-e.t/.2)*.07),i.b.visible=!!e.leak,i.b.scale.setScalar(Pt(e.t*3+.2)),r.z=io(.018,.058,a),r.w=e.s===1&&e.t<.2?0:.6+.4*a})}},Fu=class extends jn{build(){let t=new jt;vs(t,.33,.28,.03),t.add(Re([[.07,0],[.078,.02],[.07,.022],[.062,0]],32),mt(0,.036,0),{col:"#1d1c1c",surf:.75}),this.geo(t),this.wok=new fe;let e=.145,n=Re([[0,0],[.05,.004],[.09,.016],[.122,.038],[e,.066],[e+.004,.066],[e+.004,.062],[.124,.032],[.09,.009],[.05,-.003],[0,-.006]].reverse(),56);uo(n);let i=Se(n,oo({col:"#242220"}));this.hot=i.material.userData.u,this.wok.add(i);let r=new jt;r.add(hn([[.1,.05,.1],[.125,.068,.125],[.18,.082,.18]],.009,10,16),null,{col:"#7b4a2a",surf:.75}),r.add(hn([[-.1,.064,-.106],[-.118,.074,-.122],[-.135,.074,-.105],[-.112,.064,-.094]],.004,8,14),null,{col:"#2a2827",surf:.75});let o=Se(r.build(),this.metal);this.wok.add(o),this.wok.position.y=.062,this.g.add(this.wok),this.mc=$e(),this.mu=this.mc.userData.u,this.mu.uSc.value.set("#a82a0c");let a=f=>{let d=new jt;return We(51),f(d),d.build()},l=[a(f=>ne.slice(f)),a(f=>ne.leaf(f,null,"#eef3c0","#a9cc5a",1.1)),a(f=>ne.leaf(f,null,"#2e6e36","#1f5429",.75)),a(f=>ne.cake(f,null,.036))],c=[this.st.max*9,this.st.max*7,this.st.max*4,this.st.max*4];this.im=l.map((f,d)=>{let g=new Yn(f,this.mc,c[d]);return g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1,this.wok.add(g),g}),this.b=[],We(52),this.im.forEach((f,d)=>{for(let g=0;g<f.count;g++){let v=it()*6.28,p=.105*Math.sqrt(it());this.b.push({k:d,i:g,x:Math.cos(v)*p,z:Math.sin(v)*p,l:it(),a:it()*6,b:it()*6,c:(it()-.5)*.9,h:.6+it()*.6,sp:(it()-.5)*9,ox:0,oz:0,p:it()})}}),this.dm=new ve;let h=this.bowls=new fe,u=new jt;for(let f=0;f<4;f++)u.add(Re([[0,0],[.048,0],[.064,.008],[.074,.016],[.072,.017],[.062,.0105],[.048,.004],[0,.004]],32),mt(0,f*.007,0),{col:"#cfe3c6",surf:.2,m:[0,0,0,.5]});h.add(Se(u.build(),$e())),h.position.set(0,0,.205),this.g.add(h),this.items.push({home:ae(0,.1,-.01)}),this.r=.13}spots(){return[{part:"item",i:0,p:this.items[0].home,r:.12},{part:"bowl",i:0,p:this.bowls.position,r:.06}]}toss(){for(let t of this.b){t.sp=(Math.random()-.5)*11,t.h=.55+Math.random()*.75;let e=Math.random()*6.28,n=.1*Math.sqrt(Math.random());t.ox=t.x,t.oz=t.z,t.nx=Math.cos(e)*n,t.nz=Math.sin(e)*n,t.fly=1}}sync(t){this.step(t);let e=this.st,n=e.s>0,i=this.hot.uF.value[0];this.im.forEach(u=>{u.visible=n});let r=e.air,o=r<.3?Math.sin(Pt(r/.3)*Bt):0;if(this.wok.rotation.x=-.24*o,this.wok.position.z=-.018*o,this.wok.position.y=.062+.012*o,i.set(0,0,n?.1:0,n?.55:0),!n){this.fill=0;return}this.fill=Math.min(1,(this.fill||0)+t*2.4);let a=Pt(e.c,0,1.6),l=.35+.65*e.left/e.max;this.mu.uD.value.set(a*.9,a*.9,0,0),this.mu.uS.value.set(.12+.55*Pt(a),.4+.5*Pt(a),0,0);let c=this.dm,h=Pt(r/ds);for(let u of this.b){let f=this.im[u.k],d=u.i<Math.ceil(f.count*l);u.fly&&(u.x=io(u.ox,u.nx,h),u.z=io(u.oz,u.nz,h),h>=1&&(u.fly=0));let g=u.x*u.x+u.z*u.z,v=u.fly?.24*u.h*4*h*(1-h):0;u.a+=u.fly?u.sp*t:0,c.position.set(u.x,.012+g*2.6+u.l*.03*(1-g/.015)+[0,.002,.012,.004][u.k]+v+(1-this.fill)*(.1+.1*u.p),u.z),c.rotation.set(u.c+(u.fly?u.a:0),u.b,u.c*.7+(u.fly?u.a*.6:0)),c.scale.setScalar(d?1:0),c.updateMatrix(),f.setMatrixAt(u.i,c.matrix)}this.im.forEach(u=>{u.instanceMatrix.needsUpdate=!0})}},u1={bread:Pu,eomuk:Nu,tteok:Lu,jeon:Du,kkochi:Uu,guksu:ku,hotteok:Ou,sundae:Fu},el=(s,t)=>new u1[s.type](s,t);var sn=12,Jn={plate:24e3,stool:42e3,fire:64e3,pot:82e3,bulbs:1e5,tent:12e4,radio:14e4,apron:17e4},po=s=>{let t=s*2654435761+1013904223>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},Qn=(s=new Date)=>s.getFullYear()*1e4+(s.getMonth()+1)*100+s.getDate(),mo=[{at:"alley",menu:["bread"],n:7,gap:13,rain:.45,pat:95,g:[[0,"owner"],[3,"carp"]],ev:[]},{at:"alley",menu:["bread","eomuk"],n:11,gap:11,rain:0,pat:85,g:[[2,"nurse"],[6,"carp"]],ev:[[3,"rain"]]},{at:"alley",menu:["tteok","bread","eomuk"],n:14,gap:11,rain:.5,pat:80,g:[[3,"girls"],[7,"nurse"],[9,"carp"]],ev:[]},{at:"alley",menu:["jeon","eomuk","tteok"],n:14,gap:11,rain:1,pat:80,g:[[1,"taxi"],[5,"girl"],[8,"nurse"]],ev:[[3,"pools"],[7,"pools"]]},{at:"river",menu:["kkochi","bread","eomuk"],n:15,gap:10,rain:0,pat:78,g:[[2,"bori"],[5,"radio"],[9,"owner"]],ev:[]},{at:"river",menu:["kkochi","jeon","tteok"],n:15,gap:10,rain:.35,pat:76,g:[[1,"taxi"],[4,"guard"],[8,"radio"],[10,"girl"]],ev:[[3,"dark"]]},{at:"river",menu:["guksu","kkochi","eomuk","bread"],n:16,gap:10,rain:0,pat:78,g:[[2,"team"],[7,"guard"],[10,"bori"]],ev:[]},{at:"river",menu:["jeon","guksu","tteok","kkochi"],n:16,gap:10,rain:.8,pat:76,g:[[3,"critic"],[7,"taxi"],[10,"ball"]],ev:[[6,"pools"]]},{at:"harbor",menu:["hotteok","kkochi","bread","eomuk"],n:18,gap:9.5,rain:0,pat:74,g:[[2,"captain"],[6,"radio"],[11,"bori"]],ev:[[4,"gust"],[9,"gust"]]},{at:"harbor",menu:["sundae","hotteok","guksu","eomuk"],n:18,gap:9.5,rain:.5,pat:74,g:[[3,"couple"],[8,"captain"],[11,"guard"]],ev:[[7,"gust"]]},{at:"harbor",menu:["jeon","sundae","guksu","tteok"],n:20,gap:9,rain:1,pat:72,g:[[2,"critic"],[5,"team"],[12,"couple"]],ev:[[4,"pools"],[9,"dark"],[13,"gust"]]},{at:"harbor",menu:["bread","kkochi","hotteok","sundae"],n:20,gap:9,rain:0,pat:76,g:[[0,"carp"],[1,"nurse"],[2,"girl"],[4,"taxi"],[5,"bori"],[6,"radio"],[8,"ball"],[9,"critic"],[10,"captain"],[11,"couple"],[13,"guard"],[15,"owner"]],ev:[[3,"fire"]]}];function Np(s){let t=po(s),e=[...Za];for(let l=e.length-1;l>0;l--){let c=Math.floor(t()*(l+1));[e[l],e[c]]=[e[c],e[l]]}let n=["pools","dark","gust","fire"],i=e.slice(0,4),r=Math.floor(t()*4),o=Object.keys(nn).filter(l=>i.includes(nn[l].food)&&l!=="lover"),a=[];return o.slice(0,4).forEach((l,c)=>a.push([1+c*3,l])),{at:["alley","river","harbor"][Math.floor(t()*3)],menu:i,n:14,gap:9.5,rain:r===0?1:[0,.4,.8][Math.floor(t()*3)],pat:74,g:a,ev:[[3,n[r]],[8,n[(r+1+Math.floor(t()*3))%4]]],daily:1}}var nn={carp:{food:"bread",want:1,s:{body:"vest",hair:"short",hat:"x_towel",x:["stache"],size:1.04,c:{a:"#5a6b3f",d:"#d8cdb0",e:"#c98a3a",skin:"#c98d62",hair:"#2a2320",hat:"#e9e2d0"},face:{old:.5,thick:1.3}}},nurse:{food:"eomuk",want:0,s:{body:"coat",hair:"bun",x:["scarf"],c:{a:"#7fa9a3",d:"#f4f1e6",skin:"#f4c8a4",hair:"#2b1b16",scarf:"#e6d3b0"},face:{lash:1,lip:"#d0625a"}}},girl:{food:"tteok",want:0,s:{body:"school",hair:"pony",size:.96,c:{a:"#26355c",d:"#ffffff",e:"#c8323c",skin:"#f6cba6",hair:"#2b1b16",tie:"#c8323c"},face:{lash:1,blush:1}}},taxi:{food:"jeon",want:1,s:{body:"pad",hair:"part",hat:"x_cap",size:1.02,c:{a:"#35506b",d:"#e2a531",skin:"#dba57a",hair:"#55504a",hat:"#e2b23a",hat2:"#2b2f36"},face:{old:.7}}},bori:{food:"bread",want:-1,s:{body:"rain",hair:"short",hat:"x_hoodup",size:.78,kid:1,c:{a:"#f0c02e",d:"#f0c02e",skin:"#f6cba6",hair:"#2a1a14"},face:{blush:1,freckle:1}}},radio:{food:"kkochi",want:-1,s:{body:"knit",hair:"bob",x:["glasses"],c:{a:"#8a4a3a",d:"#e9d8b4",skin:"#f2c49c",hair:"#5a2f1c",glass:"#3a2418"},face:{lash:1}}},ball:{food:"guksu",want:0,s:{body:"hood",hair:"buzz",size:1.05,c:{a:"#c8443a",d:"#f4efe0",skin:"#c98d62",hair:"#1d1614"},face:{thick:1.2}}},critic:{food:"jeon",want:-1,s:{body:"suit",hair:"part",x:["glasses","beard"],c:{a:"#3a3f46",d:"#efe9dc",e:"#7a5a9a",skin:"#edbb92",hair:"#4a4440",tie:"#6a2f3a"},face:{old:.5}}},captain:{food:"hotteok",want:1,s:{body:"coat",hair:"short",hat:"x_captain",x:["beard","stache"],size:1.06,c:{a:"#22324f",d:"#e6ddc8",skin:"#c98a62",hair:"#d8d4cc"},face:{old:1}}},lover:{food:"sundae",want:0,s:{body:"coat",hair:"long",x:["scarf","ear"],c:{a:"#c9836a",d:"#f3ece0",skin:"#f6cfae",hair:"#3d2218",scarf:"#f0e2c0"},face:{lash:1,lip:"#c9453d",blush:1}}},guard:{food:"guksu",want:0,s:{body:"pad",hair:"bald",hat:"x_cap",x:["stache"],c:{a:"#2f4a42",d:"#c8b98a",skin:"#e0ae84",hair:"#d8d4cc",hat:"#2f4a42",hat2:"#1d2c28"},face:{old:1}}},owner:{food:"bread",want:0,s:{body:"knit",hair:"perm",x:["ear"],size:.94,c:{a:"#a8425a",d:"#e9c46a",skin:"#e8b48c",hair:"#b8b2aa"},face:{old:1,lip:"#c0392f"}}}},f1={body:"hood",hair:"messy",c:{a:"#4f6b8a",d:"#f2e6c8",skin:"#edbb92",hair:"#1d1614"}},Lp={girls:["girl",1,2],team:["ball",3,4],couple:["lover",0]},d1=["hood","coat","suit","pad","knit","vest","rain"],Dp=["#f6cba6","#f0be94","#edbb92","#dba57a","#c98d62","#a86f48"],p1=["#1d1614","#2b1b16","#5a2f1c","#7a4a2a","#8a8480","#b9642f"],fo=["#3f7f77","#b98a54","#7a2f3a","#35506b","#6b7a3f","#c96a3a","#54466b","#a8425a","#d9b45a","#46525c"],m1=["#f2e6c8","#e9c46a","#f4f1e6","#d8cdb0"];function nl(s){let t=o=>o[Math.floor(s()*o.length)],e=s()<.5,n=s()<.25,i=t(d1),r={body:i,hair:t(e?["bob","long","pony","bun","perm","braid"]:["short","part","messy","buzz","bald"]),x:[],size:(e?.95:1.02)+s()*.05,c:{a:t(fo),d:t(m1),e:t(fo),skin:t(Dp),hair:t(n?["#8a8480","#d8d4cc"]:p1),scarf:t(fo),hat:t(fo),hat2:"#2b2f36",tie:t(fo),leg:t(["#2f3a4c","#4a3d34","#3a3a40"])},face:{old:n?.9:0,lash:e?1:0}};return e&&s()<.5&&(r.face.lip=t(["#c9453d","#b8505a"])),s()<.28&&r.x.push("glasses"),!e&&s()<.3&&r.x.push(t(["stache","beard"])),i!=="suit"&&s()<.25&&r.x.push("scarf"),i==="rain"?(r.hat="x_hoodup",r.hair=e?"bob":"short",e&&(r.hair="short")):s()<.22&&r.hair!=="bun"&&(r.hat=t(["x_cap","x_beanie"])),r}function Up(s,t){let e=po(t*77+5),n=[],i=new Map(s.g),r=s.menu,o=u=>r.includes(u),a=1.5,l="",c=u=>{let f=[];for(let d=0;d<u;d++){let g=d===0&&n.length%3===0?r[0]:r[Math.floor(e()*r.length)];g===l&&r.length>1&&(g=r[(r.indexOf(g)+1)%r.length]),f.push(g),l=g}return f},h=(u,f)=>{let d=nn[u],g=o(d.food)?d.food:c(1)[0];return{id:u,spec:d.s,order:[g],usual:o(d.food)&&f>0,want:o(d.food)?d.want:0,t:a}};for(let u=0;n.length<s.n;u++){let f=i.get(n.length);if(f&&Lp[f]){let d=Lp[f],g=n.length;d.forEach((v,p)=>{let m=typeof v=="string"?h(v,0):{spec:v===0?f1:f==="girls"?{...nn.girl.s,hair:["","bob","braid"][v],c:{...nn.girl.s.c,hair:["","#1d1614","#5a2f1c"][v]}}:{...nn.ball.s,hair:["","","","messy","short"][v],c:{...nn.ball.s.c,skin:Dp[v],hair:"#2b1b16"}},order:[nn[d[0]].food],want:0,t:a};o(m.order[0])||(m.order=c(1)),m.t=a+p*.8,m.grp=f+g,m.kind=f,n.push(m)}),a+=s.gap*1.6;continue}if(f){let d=h(f,n.length);f==="critic"&&s.n<20&&(d.order=r.slice(0,3),d.usual=!1),n.push(d)}else{let d=e()<(s.n<8?0:s.n<14?.25:.4);n.push({spec:nl(e),order:c(d?2:1),want:e()<.25&&s.n>9?e()<.5?1:-1:0,t:a})}a+=s.gap*(.75+e()*.5)}return n.slice(0,s.n+2)}var zu=1/60,xs=1.018,Gi=new C,Te=new C,kp=(s,t)=>s.replace(/\{(\w+)\}/g,(e,n)=>t[n]),Hu=s=>s[Math.floor(Math.random()*s.length)],v1=[nl(po(31)),nl(po(58))],x1=["#c8443a","#2f6f7a","#e2b23a","#4a5a8a","#7a3a4a"],go=-1.02,Op={bread:1,jeon:1,hotteok:1,kkochi:1,sundae:1},Fp={eomuk:1,tteok:1,guksu:1},il=class{constructor(t){Object.assign(this,t),this.state="load",this.S=[],this.cs=[],this.fly=[],this.free=[],this.shelf=[null,null,null,null],this.coins=[],this.acc=0,this.t=0,this.cam={p:ae(2.3,1.45,-3.6),l:ae(0,1.2,0),a:0},this.mix=1,this.shakeK=0,this.tilt=0,this.pass=[],this.hint=null,this.touch=!1,this.k=-1,this.loops={},this.memo=null,this.cueT=0,this.umb=x1.map(e=>{let n=this.W.umbrella(e);return n.visible=!1,this.W.scene.add(n),n}),this.hand={t:1,d:1,p:ae(),r:ae()};for(let e in this.W.HP)this.W.HP[e].visible=!1;this.W.onburst=e=>{this.sfx("boom",.5)}}get wide(){return this.camera.aspect>1}sfx(t,e=1){this.audio.play(t,e)}loop(t,e){e&&!this.loops[t]?(this.loops[t]=1,this.audio.loop(t,e)):!e&&this.loops[t]&&(this.loops[t]=0,this.audio.stop(t))}night(t){return t==="daily"?Np(Qn()):mo[t]}async stage(t){let e=this.night(t),n=this.store.data;(this.state!=="load"||n.job||n.part)&&await this.W.late(),this.k=t,this.nt=e,await this.W.place(e.at),this.clear(),this.fit(),this.W.rainK=this.state==="title"||this.state==="load"?1:e.rain,this.setup(e),this.state!=="load"&&this.W.fetch({alley:"river",river:"harbor"}[e.at]||e.at).catch(()=>{})}fit(){let t=this.store.data.up;this.W.setUps(t),this.W.sleeve(...t.apron?["#1f5a54","#f0e2bc"]:["#e8e2d2","#c8442a"]),this.xs=t.stool?this.wide?[-.81,-.27,.27,.81]:[-.51,-.17,.17,.51]:this.wide?[-.58,0,.58]:[-.37,0,.37],this.W.seats(this.xs,go,t.stool)}setup(t){for(let n of this.S)this.W.scene.remove(n.view.g);let e=this.store.data.up;this.W.board(t.menu),this.S=t.menu.map(n=>{let i=$a(n,e,{ev:(r,o,a,l)=>this.ev(r,o,a,l),out:(r,o,a)=>this.out(r,o,a),trash:r=>{this.burn++,this.tally("burnt")}});return i.base=e.fire?1.2:1,i.heat=i.base,i.view=el(i,this.W.metal),i.em=0,this.W.scene.add(i.view.g),i}),this.place();for(let n of this.S)n.view.sync(0)}place(){let t=this.S.length;this.W.S.mise&&(this.W.S.mise.visible=t<3),this.lay=this.wide;let e=t===1?[[0,.1,1.35]]:t===2?this.wide?[[-.23,.13,1.22],[.23,.13,1.22]]:[[-.18,.12,1],[.18,.12,1]]:this.wide?t===3?[[-.45,.16,1.24],[0,.16,1.24],[.45,.16,1.24]]:[[-.57,.14,1],[-.19,.14,1],[.19,.14,1],[.57,.14,1]]:t===3?[[-.175,.3,.98],[.175,.3,.98],[0,-.1,.98]]:[[-.175,.3,.98],[.175,.3,.98],[-.175,-.1,.98],[.175,-.1,.98]];this.S.forEach((n,i)=>{let[r,o,a]=e[i];n.view.g.position.set(r,.95,o),n.view.g.scale.setScalar(a),n.view.g.updateMatrixWorld(!0)}),this.sx=this.wide?[-.36,-.12,.12,.36]:[-.27,-.09,.09,.27]}clear(){for(let t of this.cs)this.drop(t);this.cs=[];for(let t of this.fly)this.give(t.m);this.fly=[],this.shelf.forEach((t,e)=>{t&&this.give(t.m),this.shelf[e]=null}),this.coins.forEach(t=>{t.m.visible=!1}),this.coins=[],this.W.puffs.p.forEach(t=>{t.l=0}),this.W.rings.begin(),this.W.rings.end(),this.ui.orders?.([]),this.W.candles.forEach(t=>{t.visible=!1}),this.W.powT=1,this.W.candle=0,this.W.wind=0,this.dark=0,this.gust=0,this.pool=0,this.W.pools.forEach(t=>t.scale.setScalar(.001)),this.W.sheets.forEach(t=>{t.visible=!1}),this.fw=0,this.hold=null,this.umb.forEach(t=>{this.W.scene.add(t),t.visible=!1,t.who=null})}take(t,e){let n=this.free.pop()||tl(t,e);return Bu(n,t,e),n.visible=!0,n.scale.setScalar(1),n.rotation.set(0,0,0),this.W.scene.add(n),n}give(t){t.visible=!1,this.W.scene.remove(t),this.free.push(t)}out(t,e,n){let i=this.shelf.findIndex(f=>!f);if(i<0)return this.ui.toast(Z.served,"","bad"),this.sfx("nope",.5),!1;let r=this.spot(t,e===3&&(t.type==="tteok"||t.type==="sundae")?"bowl":"item",e),o=this.take(n.type,n.d),a={...n,m:o,age:0,new:1};this.shelf[i]=a;let l=this.wide?.85:.78;this.arc(o,r,Te.set(this.sx[i],xs,-.565),.38,.16,.7,l,()=>{a.new=0,this.sfx("plate",.5)});let c=Op[n.type]||1,h=c&&n.d>1.32,u=n.q>=.9?"perfect":n.q>=.62?"good":h?"dark":"raw";return this.tally(u,r,t),this.made[n.type]=(this.made[n.type]||0)+1,!0}tally(t,e,n){if(t==="perfect"&&(this.perfect++,this.sfx("ding",.55),e))for(let i=0;i<10;i++)this.W.puffs.add(3,e.x+(Math.random()-.5)*.06,e.y+.04,e.z+(Math.random()-.5)*.06,.006,1);e&&t&&this.ui.pop(Z.grades[t],this.proj(Gi.copy(e)),t)}arc(t,e,n,i,r,o,a,l){t.position.copy(e),this.fly.push({m:t,a:e.clone(),b:n.clone(),t:0,d:i,h:r,s0:o,s1:a,fn:l})}target(t){let e=null,n=-1e9;for(let i of this.cs){if(i.st!=="wait"||i.need.indexOf(t.type)<0)continue;let o=i.wt+(i.eager?4:0);i.want&&(o+=(i.want>0?t.d>=1.12:t.d<=1)?30:-30),o>n&&(n=o,e=i)}return e}serve(t){let e=this.shelf[t];if(!e||e.new)return!1;let n=this.target(e);if(!n)return e.ask>0?(this.shelf[t]=null,this.give(e.m),this.sfx("plate",.4),this.ui.toast(Z.cleared)):(e.ask=3,this.ui.toast(Z.nobody,"","bad"),this.sfx("nope",.4)),!0;this.shelf[t]=null,n.need.splice(n.need.indexOf(e.type),1);let i=n.got.length;n.got.push(e),this.sfx("serve",.6),e.cold=Pt((e.age-9)/30)*.3;let r=!n.want||!Op[e.type]?0:(n.want>0?e.d>=1.12:e.d<=1)?.1:-.14;e.v=Pt(e.q-e.cold+r),e.fit=r;let o=n.order.length>1?(i-(n.order.length-1)/2)*.1:0;return this.arc(e.m,e.m.position,Te.set(this.xs[n.seat]+o,xs,-.695),.42,.12,e.m.scale.x,n.order.length>1?.6:.74,()=>{this.sfx("plate",.6),n.need.length?n.p.set("eager","eager"):this.eat(n)}),n.pat=Math.min(n.max,n.pat+n.max*.18),n.p.set("eager","wow"),this.servedN++,this.jab("fist",n.seatV,.4,"give"),!0}spawn(t,e){let n=this.pre&&this.pre.i===e?this.pre.p:new fs(t.spec,this.W.metal);this.pre&&this.pre.i!==e&&this.pre.p.dispose(),this.pre=null;let i=e*7%3===0?-1:1,r=this.store.data.up,o=this.nt.pat*(r.radio?1.15:1)*(t.order.length>1?1.25:1)*(t.order.length>2?1.2:1),a={...t,i:e,p:n,seat:this.seatFor(i),st:"in",need:[...t.order],got:[],pat:o,max:o,wt:0,tt:0,side:i,x:i*3.1,z:-1.95-e%3*.12,eager:0,seen:!t.usual,say:"",sayT:0,seatV:ae()};this.busy[a.seat]=a,a.seatV.set(this.xs[a.seat],1.02,-.66),n.g.position.set(a.x,0,a.z),n.g.traverse(l=>{l.frustumCulled=!1}),this.W.scene.add(n.g),n.set("walk","calm"),this.W.rainK>.15&&this.umbrella(a),this.cs.push(a)}seatFor(){let t=this.xs.map((n,i)=>i).filter(n=>!this.busy[n]),e=(this.xs.length-1)/2;return t.sort((n,i)=>Math.abs(n-e)-Math.abs(i-e))[0]}umbrella(t){let e=this.umb.find(n=>!n.who);e&&(e.who=t,e.visible=!0,t.umb=e,t.p.umb=1,t.p.b.chest.add(e),e.position.set(.13,.12,.21),e.rotation.set(.06,0,-.05))}shut(t){t.umb&&(this.W.scene.add(t.umb),t.umb.visible=!1,t.umb.who=null,t.umb=null,t.p.umb=0)}drop(t){this.shut(t),this.W.scene.remove(t.p.g),t.p.dispose();for(let e of t.got)e.m&&(this.give(e.m),e.m=null);this.busy?.[t.seat]===t&&(this.busy[t.seat]=null)}go(t,e,n,i,r){let o=t.p.g.position,a=e-o.x,l=n-o.z,c=Math.hypot(a,l);return c<r*i+.005?(o.x=e,o.z=n,!0):(o.x+=a/c*r*i,o.z+=l/c*r*i,this.turn(t,Math.atan2(a,l),i),!1)}turn(t,e,n){let i=t.p.g.rotation,r=(e-i.y)%(Math.PI*2);r>Math.PI&&(r-=Math.PI*2),r<-Math.PI&&(r+=Math.PI*2),i.y+=r*Math.min(1,n*9)}speak(t,e,n=2.6){t.say=e,t.sayT=n}eat(t){t.st="eat",t.tt=0,t.p.set("blow","blow"),t.sat=Pt(t.got.reduce((e,n)=>e+n.v,0)/t.got.length*.72+(.15+.85*t.pat/t.max)*.3)*100,t.pat/t.max>.55&&t.got.every(e=>e.v>=.88)&&(t.sat=100)}done(t){let e=t.got,n=e.reduce((h,u)=>h+ms[u.type].price*(.6+.4*Pt(u.v+.1)),0),i=t.order.reduce((h,u)=>h+ms[u].price,0),r=this.store.data.up,o=t.sat>55?i*.35*(t.sat-55)/45:0;if(r.bulbs&&(o*=1.35),t.usual&&!t.asked&&t.got.every(h=>h.fit>=0)&&(o+=800),t.grp){let h=this.cs.filter(u=>u.grp===t.grp);this.grpN=(this.grpN||0)+(this.lastG&&this.t-this.lastG<12?1:0),this.lastG=this.t,h.length>1&&h.every(u=>u.st==="eat"||u.st==="react")&&(o+=700,this.grpT||(this.grpT=1,this.ui.toast(Z.pair)))}o=Math.round(o/100)*100,t.pay=Math.round(n/100)*100,t.tip=o,this.sat.push(Math.round(t.sat));let a=t.sat>=78,l=t.sat<50;t.st="react",t.tt=0,t.p.set(a?Hu(["yum","thumb","clap"]):l?"no":"nod",a?"yum":l?"meh":"ok"),this.sfx(a?"happy":l?"hmm":"mm",.6);let c=Hu(a?Z.yum:l?Z.meh:Z.ok);if(t.id&&!l){let h=this.store.data.met[t.id]||0,u=Z.reg[t.id][2];(this.k!=="daily"||h<3)&&(c=u[Math.min(h,2)],this.store.data.met[t.id]=Math.min(3,h+1))}if(this.speak(t,c,t.id?4.2:2.6),a)for(let h=0;h<6;h++)this.W.puffs.add(3,this.xs[t.seat]+(Math.random()-.5)*.3,1.45+Math.random()*.2,go,.007,1)}pay(t){let e=this.xs[t.seat];for(let n of t.got)n.m&&(this.give(n.m),n.m=null);this.coin(e,xs,-.69,t.pay,t.tip)}coin(t,e,n,i,r,o){let a=this.W.coins.find(l=>!l.visible);if(!a){this.earn(i,r);return}a.visible=!0,a.position.set(t,e+.12,n),a.rotation.set(0,0,0),a.scale.setScalar(o?1:1.25),this.coins.push({m:a,v:i,tip:r,y:e,t:0,vy:0,roll:o}),this.sfx("coindrop",.45)}earn(t,e){this.sales+=t,this.tips+=e,this.store.earned(t+e),this.ui.money(this.sales+this.tips,!0),e&&this.ui.pop(kp(Z.tipUp,{n:e.toLocaleString("en-US")}),null,"tip")}grab(t){let e=this.coins.indexOf(t);if(e<0)return;this.coins.splice(e,1),t.m.visible=!1,this.sfx("coin",.7);let n=t.m.position;for(let i=0;i<5;i++)this.W.puffs.add(3,n.x,n.y+.02,n.z,.005,1);t.roll?(this.rollN--,this.earn(0,500),this.rollN||(this.ui.toast(Z.coinAll),this.sfx("ding",.8))):(this.earn(t.v,t.tip),this.firstCoin=1)}event(t){let e=Z.ev[t];if(e&&this.ui.toast(e[0],e[1]),t==="rain"){this.W.rainK=Math.max(.7,this.nt.rain),this.sfx("thunder",.4);for(let n of this.cs)n.st==="wait"&&(n.p.set("up","wow"),n.eager=1.6)}if(t==="pools"&&(this.pool=.01,this.poolT=0,this.wet=[1,1],this.flashNow()),t==="dark"){this.dark=.01,this.lit=[0,0,0],this.W.powT=0,this.flashNow(),this.sfx("powerdown",.8),this.W.candles.forEach(n=>{n.visible=!0,n.flame.visible=!1});for(let n of this.cs)n.st==="wait"&&(n.p.set("cower","wow"),n.eager=1.8)}if(t==="gust"){this.gust=4.5,this.sfx("wind",.8);let n=[...this.S].sort(()=>Math.random()-.5).slice(0,2);for(let i of n)i.off=1,i.heat=0}if(t==="fire"){this.fw=1,this.fwT=0;for(let n of this.cs)n.st==="wait"&&(n.p.set("up","wow"),n.eager=2.4)}}flashNow(){this.W.flash=1,setTimeout(()=>this.sfx("thunder",.7),350)}roll(t){this.ui.toast(...Z.ev.coin),this.rollN=5;for(let e=0;e<5;e++)this.coin(this.xs[t.seat]+(e-2)*.03,xs,-.66,0,0,{x:Pt((e-2)*.16+(Math.random()-.5)*.08,-.36,.36),z:-.42+e%2*.62-.02})}title(){this.state="title",this.W.stall.visible=!0,this.ui.play(!1),this.store.stage("room");let t=this.store.data;this.mix=1,this.W.rainK=1,this.titleSet(),this.ui.title({save:t,rank:this.store.rank(),start:()=>this.begin(t.job>=sn?"daily":t.job),go:e=>this.begin(e),restart:()=>{this.store.reset(),this.stage(0).then(()=>this.title())},mute:()=>this.audio.mute()}),this.music("calm")}titleSet(){let t=this.S[0].view.g;if(t.position.set(this.wide?-.02:.03,.95,this.wide?0:-.12),t.updateMatrixWorld(!0),this.W.S.mise.visible=this.wide,this.cs.length)return;this.busy=[],this.made={},this.guestL=[];let e=[["carp",0,"eat","chew"],["radio",2,"yum","yum"]];for(let[n,i,r,o]of e){let a=new fs(nn[n].s,this.W.metal);a.g.position.set(this.xs[i],0,go),a.set(r,o),a.sit=1,this.W.scene.add(a.g),this.cs.push({id:n,p:a,seat:i,st:"pose",got:[],need:[],order:[]})}for(let n=0;n<this.S[0].items.length;n++){let i=this.S[0].items[n];this.S[0].type==="bread"&&(i.s=2,i.t=3,i.d=[.8,.6+.12*n,0,0])}}music(t){this.mu!==t&&(this.mu&&this.audio.stop("music_"+this.mu),this.mu=t,t&&this.audio.loop("music_"+t,.32))}async begin(t){if(this.lockB)return;this.lockB=!0;let e=this.store.data,n=e.part?.k===String(t)&&(t!=="daily"||e.part.d===Qn())?e.part:null;this.store.stage("playing"),this.ui.modal(null);let i=this.state==="title"&&this.night(t).at===this.W.at;this.state="wait",i||(this.store.shade(1),await new Promise(o=>setTimeout(o,300))),this.mix=i?1:0;for(let o=0;;o++)try{await this.stage(t);break}catch(a){if(o>5)throw this.ui.loading(Z.failed),this.store.shade(0),a;await new Promise(l=>setTimeout(l,1200))}this.reset(),n&&(this.next=n.n,this.sat=[...n.sat],this.sales=n.sales,this.tips=n.tips,this.miss=n.miss,this.burn=n.burn,this.perfect=n.perf,this.guestL.splice(0,0),this.evI=this.nt.ev.filter(o=>o[0]<this.next).length,this.clock=this.next?this.guestL[Math.min(this.next,this.guestL.length-1)].t-1:0,this.nt.ev.some((o,a)=>o[1]==="rain"&&a<this.evI)&&(this.W.rainK=.7),this.nt.ev.some((o,a)=>o[1]==="fire"&&a<this.evI)&&(this.fw=1)),this.W.pow=0,this.W.powT=0;let r=t==="daily"?Z.dailyNote:Z.nights[t];this.store.shade(0),this.state="intro",this.ui.money(this.sales+this.tips),n||await this.ui.brief(t==="daily"?Z.daily:kp(Z.night,{n:t+1}),r),this.state="play",this.lockB=!1,this.W.powT=1,this.sfx("switch",.8),this.ui.play(!0),this.ui.day(t==="daily"?Z.daily:r[0]),this.ui.money(this.sales+this.tips),this.music(this.store.data.up.radio?"radio":"busy"),this.save()}reset(){this.busy=[],this.guestL=Up(this.nt,this.k==="daily"?Qn():this.k+1),this.next=0,this.left=new Set,this.clock=0,this.sat=[],this.sales=0,this.tips=0,this.miss=0,this.burn=0,this.perfect=0,this.servedN=0,this.evI=0,this.t=0,this.made={},this.time=0,this.firstCoin=0,this.grpT=0,this.warn=0,this.rollN=0,this.speakT=0,this.pre=null}save(){let t=this.store.data,e=this.cs.filter(i=>i.st!=="out").map(i=>i.i),n=e.length?Math.min(...e):this.next;t.part={k:String(this.k),d:this.k==="daily"?Qn():0,n,sat:this.sat.slice(0,Math.max(n,0)),sales:this.sales,tips:this.tips,miss:this.miss,burn:this.burn,perf:this.perfect},this.store.write()}async end(){this.state="end",this.ui.play(!1),this.loop("sizzle",0),this.loop("boil",0);let t=this.store.data,e=this.k,n=Math.min(this.burn*500,Math.round(this.sales*.2/100)*100),i=this.sat.length?Math.round(this.sat.reduce((u,f)=>u+f,0)/(this.sat.length+this.miss)):0,r=i>=88&&!this.miss?3:i>=60?2:1,o=this.sales+this.tips-n,a=this.store.rank();t.money+=o,t.part=null,t.best=Math.max(t.best,o),e==="daily"?t.daily=Qn():(t.stars[e]=Math.max(t.stars[e],r),t.job=Math.max(t.job,e+1)),this.store.write(),this.store.submit();let l=this.store.rank();this.last={k:e,stars:r,avg:i,sum:o,miss:this.miss,burn:this.burn,perfect:this.perfect,time:this.time},this.sfx(r===3?"win3":"win",.8),this.music("calm");let c=e==="daily"?Z.dailyNote:Z.nights[e],h=await this.ui.result({name:e==="daily"?Z.daily:c[0],stars:r,avg:i,say:c[4],rows:[[Z.res.sales,this.sales],[Z.res.tips,this.tips],[Z.res.burn,-n,n?"neg":"hide"],[Z.res.sum,o,"sum"]],miss:this.miss,perfect:this.perfect,promo:l!==a?l:"",save:t,buy:u=>{t.up[u]||t.money<Jn[u]||(t.money-=Jn[u],t.up[u]=1,this.store.write(),this.sfx("buy",.8),this.fit())}});h==="home"||h==="next"&&e!=="daily"&&e+1>=sn&&!1?(this.store.shade(1),await new Promise(u=>setTimeout(u,300)),await this.stage(t.job>=sn?"daily":t.job),this.title(),this.store.shade(0)):(this.state="wait",this.begin(h==="again"?e:t.job>=sn?"daily":e==="daily"?t.job:Math.min(e+1,t.job)))}pause(t){t&&this.state==="play"?(this.state="pause",this.loop("sizzle",0),this.loop("boil",0),this.save(),this.ui.paused({resume:()=>this.pause(!1),again:()=>{this.store.data.part=null,this.state="wait",this.begin(this.k)},quit:async()=>{this.store.shade(1),this.store.submit(),this.state="wait",await new Promise(e=>setTimeout(e,300)),await this.stage(this.k),this.title(),this.store.shade(0)},mute:()=>this.audio.mute(),muted:this.audio.muted})):!t&&this.state==="pause"&&(this.ui.modal(null),this.state="play")}spot(t,e,n){let i=t.view.spots().find(r=>r.part===e&&(e==="bowl"||r.i===n))||t.view.spots()[0];return t.view.g.localToWorld(ae().copy(i.p))}proj(t){return t.project(this.camera),{x:(t.x*.5+.5)*innerWidth,y:(.5-t.y*.5)*innerHeight,z:t.z}}tap(t,e){if(this.state!=="play")return;let n=[],i=(o,a,l,c=0)=>{let h=this.proj(Gi.copy(o)),u=this.proj(Gi.set(o.x+a,o.y,o.z)),f=Math.max(26,Math.abs(u.x-h.x)),d=Math.hypot(t-h.x,e-h.y);n.push([d/f-c,d,f,l])};for(let o of[...this.coins])i(o.m.position,.03,()=>this.grab(o),.35);this.dark>0&&this.W.candles.forEach((o,a)=>{this.lit[a]||i(Te.copy(o.position).setY(1.08),.06,()=>this.light(a),.5)}),this.pool>.2&&this.W.pools.forEach((o,a)=>{this.wet[a]&&i(Te.copy(o.position).setY(1.93),.2,()=>this.drain(a),.4)}),this.shelf.forEach((o,a)=>{o&&!o.new&&i(Te.set(this.sx[a],xs+.02,-.565),.075,()=>this.serve(a),.15)});for(let o of this.S)for(let a of o.view.spots())Te.copy(a.p),o.view.g.localToWorld(Te),i(Te,a.r*o.view.g.scale.x,()=>this.cook(o,a.part,a.i));for(let o of this.cs)o.st==="wait"&&i(Te.set(this.xs[o.seat],1.34,go),.17,()=>this.look(o),-.1);let r=null;for(let o of n)o[1]<o[2]*1.45&&(!r||o[0]<r[0])&&(r=o);r&&r[3]()}light(t){this.lit[t]=1,this.W.candles[t].flame.visible=!0,this.sfx("match",.8),this.jab("pinch",this.W.candles[t].position,.4),this.lit.every(Boolean)&&this.ui.toast(Z.ev.darkok)}drain(t){this.wet[t]=0;let e=this.W.sheets[t];e.visible=!0,e.material.uniforms.uK.value=1.4,e.k=1.4,this.sfx("splash",.9),this.shakeK=.5,this.jab("fist",Te.copy(this.W.pools[t].position).setY(1.9),.4),this.wet.some(Boolean)||(this.ui.toast(Z.ev.poolsok),this.pool=0);for(let n of this.cs)n.st==="wait"&&(n.p.set("up","wow"),n.eager=1.2)}look(t){if(t.id){let e=Z.reg[t.id];this.ui.toast(e[0],e[1]),t.usual&&!t.seen&&(t.asked=1),t.seen=1}else this.speak(t,t.want?t.want>0?Z.crispy:Z.soft:Z.menu[t.need[0]],2);t.p.set("order","hello"),t.eager=1,this.sfx("mm",.4)}cook(t,e,n){if(t.off){t.off=0,t.heat=t.base,this.sfx("ignite",.8),this.jab("pinch",t.view.g.position,.35),this.S.some(i=>i.off)||this.ui.toast(Z.ev.gustok);return}if(this.tool=null,t.tap(e,n)){let[i,r]=this.tool||["fist"];this.jab(i,this.spot(t,e,n),.36,r),this.hintT=0}}key(t){let e=this.S[t];if(!e)return;if(e.off)return this.cook(e,"item",0);let n=null;if(e.type==="jeon"){let i=e.items.findIndex(r=>r.s===3);i>=0&&(n=["item",i])}if(e.type==="sundae"&&e.s&&e.c<.9&&(n=["item",0]),n||(n=e.advice(99,!0)),!n&&e.type==="tteok"&&e.s){let i=0;e.items.forEach((r,o)=>{r.d[0]>e.items[i].d[0]&&(i=o)}),n=["item",i]}if(!n){let i=-1;e.items.forEach((r,o)=>{r.s>0&&(i<0||r.d[0]+r.d[1]>e.items[i].d[0]+e.items[i].d[1])&&(i=o)}),i>=0&&e.type!=="guksu"&&e.type!=="eomuk"&&(n=null)}n&&this.cook(e,n[0],n[1])}act(){if(this.dark>0){let e=this.lit.findIndex(n=>!n);if(e>=0)return this.light(e)}if(this.pool>.2){let e=this.wet.findIndex(Boolean);if(e>=0)return this.drain(e)}let t=-1;if(this.shelf.forEach((e,n)=>{e&&!e.new&&this.target(e)&&(t<0||e.age>this.shelf[t].age)&&(t=n)}),t>=0)return this.serve(t);if(this.coins.length)return this.grab(this.coins[0]);t=this.shelf.findIndex(e=>e&&!e.new),t>=0&&this.serve(t)}press(t){if(t==="Escape"||t==="KeyP")return this.state==="play"?(this.pause(!0),!0):this.state==="pause"?(this.pause(!1),!0):!1;if(this.state!=="play")return!1;let e=/^(Digit|Numpad)([1-4])$/.exec(t);return e?(this.key(+e[2]-1),!0):t==="Space"||t==="Enter"?(this.act(),!0):!1}ev(t,e,n,i){if(this.state!=="play"&&e!=="x")return;let r=t.view,o={pour:["t_jug","pour"],egg:["t_egg","egg"],dip:["t_tongs"],broth:["t_ladle","pour"],fill:["t_ladle","pour"],stock:["t_ladle","pour"],ladle:["t_ladle","pour"],top:["pinch","egg"],lay:["t_tongs"],noodle:["pinch","egg"],splash:["t_ladle","pour"],splashgood:["t_ladle","pour"],dough:["pinch","egg"],press:["t_press","press"],leak:["t_press","press"],glaze:["t_brush","sweep"]};o[e]?this.tool=o[e]:/^(flip|toss|catch)/.test(e)?this.tool=["t_turner","flip"]:/^turn/.test(e)?this.tool=["t_tongs","flip"]:/^stir/.test(e)?this.tool=["t_ladle","sweep"]:/^wok/.test(e)&&(this.tool=["fist","flip"]),e.startsWith("flip")&&r.play("flip",n,.4),e.startsWith("turn")&&r.play("turn",n,.25),e==="lay"&&r.play("lay",n,.2),(e==="broth"||e==="fill")&&r.play("broth",0,.5),(e.startsWith("stir")||e==="stock")&&r.stir?.((n-1)*.095),e.startsWith("wok")&&r.toss?.();let a={pour:["pour",.6],egg:["egg",.8],flip:["flip",.6],flipgood:["flip",.8],smoke:["warn",.35],burnt:["burnt",.6],full:null,early:["nope",.35],dip:["plop",.6],float:["float",.5],broth:["pour",.7],fill:["pour",.8],stir:["stir",.6],stirgood:["stir",.8],stock:["pour",.6],stick:["warn",.35],ladle:["pour",.8],top:["stir",.5],loose:["float",.4],toss:["whoosh",.8],catch:["plop",.7],catchgood:["flip",.9],land:["sear",.7],plop:["nope",.6],lay:["sear",.7],turn:["flip",.45],turngood:["flip",.65],glaze:["stir",.6],flare:["ignite",.6],noodle:["plop",.7],splash:["splash",.45],splashgood:["splash",.7],boilover:["sear",.9],dough:["plop",.6],press:["press",.8],leak:["sear",.8],wok:["whoosh",.6],wokgood:["ignite",.7]}[e];if(a&&this.sfx(...a),/good$/.test(e)){let l=this.spot(t,"item",n);this.sfx("good",.45);for(let c=0;c<7;c++)this.W.puffs.add(c<4?2:3,l.x+(Math.random()-.5)*.05,l.y+.02,l.z+(Math.random()-.5)*.05,.005,1);this.shakeK=Math.max(this.shakeK,.18)}if(/^(flip|egg|pour|lay|land|catch|plop|fill|ladle|boilover|leak|splash)/.test(e)){let l=this.spot(t,"item",n);for(let c=0;c<5;c++)this.W.puffs.add(0,l.x+(Math.random()-.5)*.08,l.y+.02,l.z+(Math.random()-.5)*.08,.05,.6)}if(e==="burnt"){let l=this.spot(t,"item",n);for(let c=0;c<9;c++)this.W.puffs.add(1,l.x+(Math.random()-.5)*.06,l.y+.02,l.z,.07,.9);this.ui.pop(Z.grades.burnt,this.proj(Gi.copy(l)),"dark")}}jab(t,e,n,i=""){let r=this.hand;r.t=0,r.d=n,r.p.copy(e),r.mode=i;let o=this.W.HP,a=t==="pinch"||t==="t_egg";r.pin=a;for(let l in o)o[l].visible=l==="sleeve"||l===(a?"pinch":"fist")||l===t;r.tool=t}update(t){for(this.acc=Math.min(this.acc+t,.1);this.acc>=zu-1e-9;)this.acc-=zu,this.step(zu)}step(t){if(this.t+=t,this.S.length&&this.wide!==this.lay&&this.state!=="load"){this.fit(),this.place();for(let e of this.cs)e.st!=="in"&&e.st!=="out"&&(e.p.g.position.x=this.xs[e.seat])}if(this.state!=="pause"){this.W.update(t);for(let e of this.cs)e.p.update(t);for(let e of this.pass)this.walkBy(e,t);if(!this.pass.length&&this.state!=="load"&&this.W.at&&this.passers(),this.flying(t),this.state==="title"||this.state==="intro"){this.emit(t,.5);for(let e of this.S)e.view.sync(t)}}this.mix+=((this.state==="title"?1:0)-this.mix)*Math.min(1,t*2.6),this.state==="play"&&this.playing(t),this.handle(t),this.fw&&this.works(t),this.loop("rain",this.W.rainK>.25&&this.state!=="load"?.4:0)}passers(){this.pass=v1.map((t,e)=>{let n=new fs(t,this.W.metal),i={p:n,first:!e,side:e?1:-1,x:0};return n.g.position.set(e?-2.2:2.6,0,-2.9-e*.55),n.set("walk","calm"),n.g.traverse(r=>{r.frustumCulled=!1,r.castShadow=!1}),this.W.scene.add(n.g),i})}walkBy(t,e){t.p.g.visible=t.first||this.W.at!=="river";let n=t.p.g.position;this.W.rainK>.2&&!t.umb?this.umbrella(t):this.W.rainK<=.2&&t.umb&&this.shut(t),n.x+=t.side*e*.62,t.p.g.rotation.y=t.side*Math.PI/2,Math.abs(n.x)>4.6&&(t.side*=-1,n.x=-t.side*4.5),t.p.update(e)}flying(t){for(let e=this.fly.length-1;e>=0;e--){let n=this.fly[e];n.t+=t;let i=Math.min(1,n.t/n.d),r=i*i*(3-2*i);n.m.position.lerpVectors(n.a,n.b,r),n.m.position.y+=Math.sin(i*Math.PI)*n.h,n.m.scale.setScalar(n.s0+(n.s1-n.s0)*r),i>=1&&(this.fly.splice(e,1),n.fn?.())}}works(t){if(this.fwT-=t,this.fwT>0)return;this.fwT=1.1+Math.random()*1.7;let e=(Math.random()-.5)*34,n=Math.random()<.3?2:1;for(let i=0;i<n;i++)this.W.fire.shoot(e+i*9,(this.wide?9:11)+Math.random()*7,-52-Math.random()*14,Hu(["#ff5a3c","#ffd25a","#5ad2ff","#ff7ac0","#8affa0","#fff0c0"]),6+Math.random()*5);this.sfx("launch",.25)}playing(t){this.time+=t;let e=this.store.data.up,n=this.nt;this.clock+=t*(this.cs.length?1:2.5);let i=this.xs.filter((c,h)=>!this.busy[h]).length;if(this.next<this.guestL.length&&this.clock>=this.guestL[this.next].t&&i>0){let c=this.guestL[this.next],h=c.grp?this.guestL.filter(u=>u.grp===c.grp&&this.guestL.indexOf(u)>=this.next).length:1;i>=Math.min(h,this.xs.length)&&(this.spawn(c,this.next),c.grp&&this.lastGrp!==c.grp?(this.lastGrp=c.grp,this.grpT=0,this.ui.toast(...Z.ev[c.kind==="couple"?"couple":"group"])):c.id==="critic"&&c.order.length>1?this.ui.toast(...Z.ev.critic):c.id==="owner"&&this.k===11&&this.ui.toast(...Z.ev.owner),this.next++)}else this.next<this.guestL.length&&!this.pre&&this.guestL[this.next].t-this.clock<6&&(this.pre={i:this.next,p:new fs(this.guestL[this.next].spec,this.W.metal)});this.evI<n.ev.length&&this.next>n.ev[this.evI][0]&&this.cs.some(c=>c.st==="wait")&&this.event(n.ev[this.evI++][1]);let r=this.dark>0?this.lit.filter(Boolean).length/3:1,o=(1+(this.W.rainK>.3&&!e.tent?.12:0)+(1-r)*.8+(this.pool>=1?.35:0))*(this.gust>0&&!e.tent?1.2:1);for(let c=this.cs.length-1;c>=0;c--)this.guest(this.cs[c],t,o);let a=0,l=0;for(let c of this.S)c.update(t),c.view.sync(t),c.busy()&&!c.off&&(Fp[c.type]?l++:a++);(this.cueT-=t)<0&&(this.cueT=.4,this.loop("sizzle",a?.3:0),this.loop("sizzle2",a>1?.25:0),this.loop("boil",l?.28:0)),this.emit(t,1);for(let c of this.shelf)c&&(c.age+=t/(e.apron?2:1),c.ask>0&&(c.ask-=t),c.age<14&&Math.random()<t*5*(1-c.age/14)&&this.W.puffs.add(0,c.m.position.x+(Math.random()-.5)*.05,c.m.position.y+.04,c.m.position.z,.035,.45));for(let c of[...this.coins]){c.t+=t;let h=c.m.position;if(c.roll&&c.t>.25){let u=Math.min(1,(c.t-.25)/1.1);h.x+=(c.roll.x-h.x)*t*3,h.z+=(c.roll.z-h.z)*t*3,c.m.rotation.y+=t*9*(1-u),c.y=h.z>-.48?.99:xs}c.vy-=t*5,h.y+=c.vy*t,h.y<c.y&&(h.y=c.y,c.vy=Math.abs(c.vy)>.25?-c.vy*.4:0),c.t>(c.roll?9:this.firstCoin||this.time>90?4:14)&&(c.roll?(this.coins.splice(this.coins.indexOf(c),1),c.m.visible=!1):this.grab(c))}if(this.pool>0&&(this.pool=Math.min(1,this.pool+t/5),this.poolT+=t,this.poolT>22))for(let c=0;c<2;c++)this.wet[c]&&this.drain(c);this.W.pools.forEach((c,h)=>{let u=this.pool>0&&this.wet[h]?.02+me(0,1,this.pool)*(1+.04*Math.sin(this.t*6+h)):.001,f=c.scale.x/.3||0,d=f+(u-f)*Math.min(1,t*8);c.scale.set(.3*d+1e-4,.24*d+1e-4,.26*d+1e-4),c.visible=d>.02});for(let c of this.W.sheets)c.visible&&(c.k-=t*.9,c.material.uniforms.uK.value=Math.max(0,c.k),c.k<=0&&(c.visible=!1));if(this.dark>0&&(this.dark+=t,this.W.candle=r,this.dark>26)){this.dark=0,this.W.powT=1,this.sfx("switch",.8),this.ui.toast(Z.ev.lit),this.W.candle=0,this.W.candles.forEach(c=>{c.visible=!1});for(let c of this.cs)c.st==="wait"&&(c.p.set("clap","yum"),c.eager=1.6)}this.gust>0&&(this.gust-=t,this.W.wind=Math.sin(Pt(this.gust/4.5)*Math.PI),this.gust<=0&&(this.W.wind=0)),this.W.rainK>=1&&Math.random()<t/24&&this.flashNow(),this.rings(),this.guide(t),this.bubbles(),this.ui.guest(Math.min(this.sat.length+this.miss,this.guestL.length),this.guestL.length),this.next>=this.guestL.length&&!this.cs.length&&!this.coins.length&&!this.fly.length&&this.end()}guest(t,e,n){let i=t.p,r=this.store.data.up;if(t.tt+=e,t.sayT>0&&!this.quiet&&(t.sayT-=e,t.sayT<=0&&(t.say="")),t.st==="in"){let o=this.xs[t.seat];t.near?this.go(t,o,go,e,.9)?(this.shut(t),t.st="wait",t.tt=0,i.set("order","hello"),t.eager=1.6,this.sfx("stool",.4),t.usual&&this.speak(t,Z.usual,3),this.sfx("order",.45)):t.umb&&i.g.position.z>-1.5&&this.shut(t):this.go(t,o,t.z,e,t.kid?1.3:1.15)&&(t.near=1);return}if(t.st==="wait"){this.turn(t,0,e),t.wt+=e,this.nt===mo[0]&&t.i<1?t.pat=Math.max(t.pat-e*.5,t.max*.6):t.pat-=e*n;let o=t.pat/t.max;if(t.eager>0)t.eager-=e;else{let a=this.shelf.some(f=>f&&!f.new&&t.need.includes(f.type)),l=t.grp?this.cs.find(f=>f.grp===t.grp&&f!==t&&f.st==="wait"):null,c=(this.t*.13+t.i*.37)%1,[h,u]=a?["eager","eager"]:o<.22?["upset","angry"]:o<.45?["bored","upset"]:l&&c<.6?["talk","calm"]:o<.65?["wait","bored"]:c>.8?["eager","hello"]:["wait","wait"];l&&(i.side=Math.sign(l.seat-t.seat)||1),i.set(h,u)}if(i.gaze.set(Math.sin(this.t*.5+t.i)*.25-this.xs[t.seat]*.5,.25,1),o<.2&&!t.warned&&(t.warned=1,this.speak(t,Z.bad.wait),this.sfx("hmm",.5)),t.pat<=0){this.miss++,t.st="out",this.speak(t,Z.bad.left,2.4),i.set("walk","upset"),this.sfx("hmm",.7);for(let a of t.got)a.m&&(this.give(a.m),a.m=null);this.busy[t.seat]=null,this.W.rainK>.15&&this.umbrella(t),this.save()}return}if(t.st==="eat"){this.turn(t,0,e),i.gaze.set(0,.45,1);let o=2.6+t.got.length*.9;t.tt>1.1&&i.set("eat","chew");for(let a of t.got)a.m&&(a.m.scale.setScalar(a.m.scale.x*(1-e*.05)),t.tt>1.1&&Math.random()<e*4&&this.W.puffs.add(0,a.m.position.x,a.m.position.y+.04,a.m.position.z,.035,.4));t.tt>o&&this.done(t);return}if(t.st==="react"){i.gaze.set(-this.xs[t.seat]*.5,-.1,1),!t.paid&&t.tt>.9&&(t.paid=1,this.pay(t),t.id==="bori"&&this.nt.at==="river"&&this.k===4&&this.roll(t)),t.tt>(t.id?3.6:2)&&(t.st="out",i.set("walk",t.sat>=60?"yum":"calm"),this.busy[t.seat]=null,this.W.rainK>.15&&this.umbrella(t),this.save());return}if(t.st==="out"){let o=i.g.position;t.back?this.go(t,-t.side*3.4,-1.95,e,1.25)&&(this.drop(t),this.cs.splice(this.cs.indexOf(t),1)):this.go(t,this.xs[t.seat],-1.7,e,1)&&(t.back=1)}}emit(t,e){for(let n of this.S){if(!n.busy()||n.off)continue;let r=Fp[n.type],o=(r?7:4.5)*e;if(Math.random()<t*o){let a=Math.floor(Math.random()*n.items.length),l=n.items[a];if(r||l.s){let c=this.spot(n,"item",a),h=l.d?Math.max(l.d[0],l.d[1],l.d[l.f]||0):0,u=!r&&h>1.3;this.W.puffs.add(u?1:0,c.x+(Math.random()-.5)*.07,c.y+.02,c.z+(Math.random()-.5)*.06,r?.065:.045,u?.4+(h-1.3):r?.5:.25+h*.25),!r&&Math.random()<.7&&this.W.puffs.add(2,c.x+(Math.random()-.5)*.08,c.y+.015,c.z+(Math.random()-.5)*.08,.004,.9),n.type==="kkochi"&&Math.random()<.6&&this.W.puffs.add(3,c.x,c.y,c.z,.004,.9)}}}}prog(t,e){let n=t.items[e.i];if(e.part==="bowl")return t.type==="eomuk"?t.broth<.4?[t.broth,2]:null:t.s?t.type==="tteok"?[Math.min(1,t.r/.85),t.r>=.85?t.r>1.4?2:1:0]:[Math.min(1,t.c/.9),t.c>=.9?1:0]:null;if(t.type==="tteok")return t.s&&n.d[0]>.55?[1,n.d[0]>1?2:1]:null;if(t.type==="sundae")return!t.s||t.c>=.9?null:[Pt(t.air/.92),t.cue(0)];if(!n.s)return null;let i=t.cue(e.i);if(i)return[1,i];let r=0;return t.type==="bread"?r=n.s===1?.02:(n.s===2?n.d[0]:n.d[1])/.8:t.type==="eomuk"?r=n.d[0]/.95:t.type==="jeon"?r=n.s===3?n.t/.78:n.s===1?.02:(n.s===2?n.d[0]:n.d[1])/.8:t.type==="kkochi"?r=n.s===2?n.t/.8:n.d[n.f]/.8:t.type==="guksu"?r=n.s===1?n.f/.68:.9:t.type==="hotteok"&&(r=n.s===1?n.d[0]/.8:n.s===3?Math.min(n.puff/.55,n.d[1]/.8):.5),[Pt(r),0]}rings(){let t=this.W.rings;t.begin();let e=this.hint;for(let n of this.S)for(let i of n.view.spots()){let r=this.prog(n,i);Te.copy(i.p),n.view.g.localToWorld(Te),Te.y+=.022;let o=i.r*n.view.g.scale.x;e&&e.s===n&&e.part===i.part&&(e.part==="bowl"||e.i===i.i)?t.put(Te,o*1.18,1,3,1):n.off?i.i===0&&t.put(Te,o,1,2,1):r&&t.put(Te,o,r[0],r[1],r[1]?1:.6)}this.shelf.forEach((n,i)=>{n&&!n.new&&(this.target(n)||e&&e.dish===i)&&t.put(Te.set(this.sx[i],xs+.012,-.565),.082,1,e&&e.dish===i?3:1,e&&e.dish===i?1:.7)}),e?.coin&&t.put(Te.copy(e.coin.m.position),.05,1,3,1),this.dark>0&&this.W.candles.forEach((n,i)=>{this.lit[i]||t.put(Te.copy(n.position).setY(1.08),.06,1,3,1)}),t.end()}guide(t){let e=this.store.data.learn;this.hint=null;let n="",i={};for(let l of this.cs)if(l.st==="wait")for(let c of l.need)i[c]=(i[c]||0)+1;let r=this.S.find(l=>!e[l.type]&&(i[l.type]||l.busy())),o=this.shelf.findIndex(l=>l&&!l.new&&this.target(l));if(o>=0&&!e.serve)this.hint={dish:o},n=Z.how.serve;else if(this.coins.length&&!e.coin&&!this.coins[0].roll)this.hint={coin:this.coins[0]},n=Z.how.coin;else if(r){let l=this.shelf.filter(f=>f&&f.type===r.type).length,c=r.advice(Math.max(0,(i[r.type]||0)-l),!0),h=Z.how[r.type],u=this.stepOf(r,c);c&&(this.hint={s:r,part:c[0],i:c[1]}),n=h[u]||h.cook||h.beat}!e.serve&&this.servedN&&(e.serve=1),!e.coin&&this.firstCoin&&(e.coin=1);for(let l in this.made)!e[l]&&this.made[l]>=(l==="bread"?2:1)&&(e[l]=1);this.ui.note(n);let a=!!n;this.guiding=a}stepOf(t,e){let n=e&&e[0]==="item"?t.items[e[1]]:t.items.find(i=>i.s)||t.items[0];switch(t.type){case"bread":return e?["new","egg","flip","take"][n.s]:n.s===3?"cook2":"cook";case"eomuk":return e?e[0]==="bowl"?"broth":n.s?"take":"new":"cook";case"tteok":return t.s?e?e[0]==="bowl"?"take":"stir":"cook":"new";case"jeon":return n.s===3?"catch":e?["new","top","flip","catch","take"][n.s]:n.s===4?"cook2":"cook";case"kkochi":return e?n.s===0?"new":n.s===2?"take":n.turn>=3?"glaze":"turn":"cook";case"guksu":return e?["new","splash","take"][n.s]:"cook";case"hotteok":return e?["new","flip","press","take"][n.s]:n.s===3?"puff":"cook";default:return t.s?e?.[0]==="bowl"?"take":t.n<2?"toss":"beat":"new"}}bubbles(){this.quiet=performance.now()<(this.ui.toastEnd||0),this.touch?this.ui.keycaps([]):this.ui.keycaps(this.S.map(e=>(Te.set(0,0,.13),e.view.g.localToWorld(Te),this.proj(Gi.copy(Te)))));let t=[];for(let e of this.cs){let n=this.quiet?"":e.say;if(e.st!=="wait"&&!n)continue;e.p.b.head.getWorldPosition(Gi),Gi.y+=(e.spec.size||1)*.2+.03;let r=this.proj(Gi);t.push({i:e.i,x:r.x,y:r.y,say:n,wait:e.st==="wait",order:e.order,need:e.need,r:e.pat/e.max,hide:e.usual&&!e.seen,want:e.want&&(!e.usual||e.seen)?e.want:0})}this.ui.orders(t)}handle(t){let e=this.hand,n=this.W.hand;if(e.t>=e.d){n.visible=!1;return}e.t+=t,n.visible=!0;let i=Math.min(1,e.t/e.d),r=me(0,.38,i)*(1-me(.62,1,i)),o=e.pin?.14:{t_turner:.34,t_ladle:.38,t_press:.27,t_tongs:.24,t_brush:.3,t_strain:.33,t_jug:.14}[e.tool]||.1,a=this.wide?.3:.2,l=e.mode,c=-.62,h=.1,u=.05+o*.55,f=o*.8,d=.02;l==="pour"&&(h=.1+1.15*r,u+=e.tool==="t_jug"?.09:.02),l==="flip"&&(c=-.62+.75*me(.3,.6,i),u+=.05*Math.sin(i*Math.PI)),l==="press"&&(u-=.035*me(.3,.5,i)),l==="sweep"&&(d+=Math.sin(i*16)*.045),l==="egg"&&(h=.5*Math.sin(i*9),u+=.03);let g=1-r;n.position.set(e.p.x+d+(a+(.3-e.p.x)*.5)*g,e.p.y+u+.1*g,e.p.z+f+(.62-e.p.z*.4)*g),n.rotation.set(c,.22+.25*g,h)}render(){let t=this.camera,e=this.wide,n=this.mix*this.mix*(3-2*this.mix),i=t.aspect,r=e?i<1.68?Math.atan(.4245*1.68/i)*114.6:46:Pt(76-(i-.46)*34,60,78);this.shakeK*=.88;let o=this.shakeK*.006,a=this.pool>0?.17:this.fw?e?.13:.1:0;this.tilt+=(a-this.tilt)*.06;let l=0,c=e?1.66:1.74,h=e?1.2:.98,u=0,f=(e?1.03:.99)+this.tilt*1.2,d=-.46,g=Math.sin(this.t*.17)*.1,v=e?.62+g:.3+g,p=e?1.42:1.5,m=e?.72:.88;t.position.set(l+(v-l)*n+(Math.random()-.5)*o,c+(p-c)*n+(Math.random()-.5)*o,h+(m-h)*n),t.lookAt(u+(e?-.12:-.02)*n,f+((e?1.2:1.22)-f)*n,d+(-.9-d)*n);let w=r+((e?44:58)-r)*n;Math.abs(t.fov-w)>.01&&(t.fov=w,t.updateProjectionMatrix()),this.W.mirStall.visible=!1,this.renderer.render(this.W.scene,t)}};var Vn=(s,t={})=>s.replace(/\{(\w+)\}/g,(e,n)=>t[n]),sl=s=>(s<0?"-":"")+Vn(Z.won,{n:Math.abs(s).toLocaleString("en-US")}),gt=(s,t,e)=>{let n=document.createElement(s);return t&&(n.className=t),e!=null&&(n.textContent=e),n},Ne=(s,t,e,n)=>{let i=gt("button",s,t);return i.dataset.id=e,i.onclick=n,i},Bp=s=>{let t=gt("span","stars");t.setAttribute("role","img"),t.setAttribute("aria-label",Vn(Z.stars,{n:s}));for(let e=0;e<3;e++)t.append(gt("i",e<s?"on":""));return t},zp=s=>{let t=gt("img");return t.src=pogl.asset("m_"+s),t.alt=Z.menu[s],t.draggable=!1,t},y1=["alley","river","harbor"],rl=class{constructor(t){this.root=t;let e=(r,o="div",a=t)=>{let l=gt(o,r);return a.append(l),l};this.caps=e("caps"),this.tix=e("tix"),this.pops=e("pops"),this.hud=e("hud hide");let n=e("left","div",this.hud);this.dayE=e("","b",n),this.guestE=e("","small",n),this.moneyE=e("money","div",this.hud),this.pauseB=Ne("chip","","pause",()=>this.onpause?.()),this.pauseB.setAttribute("aria-label",Z.pause),this.pauseB.append(gt("i")),this.hud.append(this.pauseB),this.toastE=e("toast"),this.toastE.setAttribute("role","status"),this.noteE=e("note hide"),this.layer=e("");let i=e("","div");i.id="tiny",i.textContent=Z.tiny,this.M=new Map,this.K=[]}play(t){this.hud.classList.toggle("hide",!t),t||(this.note(""),this.orders([]),this.keycaps([]),this.pops.replaceChildren(),this.toastE.className="toast")}day(t){this.dayE.textContent=t}guest(t,e){let n=t*100+e;this.gk!==n&&(this.gk=n,this.guestE.textContent=Vn(Z.guests,{n:t,m:e}))}money(t,e){this.moneyE.textContent=sl(t),e&&(this.moneyE.className="money",this.moneyE.offsetWidth,this.moneyE.className="money hop")}toast(t,e="",n=""){this.toastEnd=performance.now()+2300,this.toastE.replaceChildren(gt("b","",t),...e?[gt("small","",e)]:[]),this.toastE.className="toast",this.toastE.offsetWidth,this.toastE.className="toast on "+n}note(t){this.nk!==t&&(this.nk=t,this.noteE.classList.toggle("hide",!t),t&&(this.noteE.textContent=t,this.noteE.classList.remove("in"),this.noteE.offsetWidth,this.noteE.classList.add("in")))}pop(t,e,n){let i=gt("div","pop "+n,t);if(e){let r=Math.max(56,Math.min(innerWidth-56,e.x)),o=e.y;for(let a=0;a<4;a++)for(let l of this.pops.children)l.px&&Math.abs(l.px-r)<104&&Math.abs(l.py-o)<26&&(o=l.py-27);i.px=r,i.py=o,i.style.cssText=`left:${r}px;top:${o}px`}else for(let r of[...this.pops.querySelectorAll("."+n)])r.remove();for(this.pops.append(i),i.onanimationend=()=>i.remove();this.pops.children.length>6;)this.pops.firstChild.remove()}keycaps(t){for(;this.K.length<t.length;){let e=gt("kbd","",String(this.K.length+1));this.caps.append(e),this.K.push(e)}this.K.forEach((e,n)=>{let i=t[n],r=i?`translate(${Math.round(i.x)}px,${Math.round(i.y)}px)`:"";e.sk!==r&&(e.sk=r,e.style.transform=r,e.style.display=r?"":"none")})}orders(t){let e=new Set;for(let n of t){e.add(n.i);let i=this.M.get(n.i);i||(i={e:gt("div","tk"),sayE:gt("p","say hide"),slip:gt("div","slip hide"),foods:gt("div","foods"),bar:gt("i","bar")},i.slip.append(i.foods,i.bar),i.e.append(i.sayE,i.slip),this.tix.append(i.e),this.M.set(n.i,i)),i.say!==n.say&&(i.say=n.say,i.sayE.textContent=n.say,i.sayE.classList.toggle("hide",!n.say),i.w=0);let r=n.wait?n.need.join()+n.hide+n.want+n.r.toFixed(0):"";if(i.key!==r&&(i.key=r,i.w=0,i.slip.classList.toggle("hide",!n.wait),n.wait)){let l=[...n.need];i.foods.className="foods n"+n.order.length,i.foods.replaceChildren(...n.hide?[gt("span","usual",Z.usualShort)]:n.order.map(c=>{let h=zp(c),u=l.indexOf(c);return u<0?h.className="got":l.splice(u,1),h}),...n.want?[gt("small",n.want>0?"crisp":"soft",n.want>0?Z.crispy:Z.soft)]:[])}if(n.wait){let l=Math.round(n.r*50);i.r!==l&&(i.r=l,i.bar.style.transform=`scaleX(${n.r})`,i.bar.className="bar"+(n.r<.25?" low":n.r<.5?" mid":""))}i.w||(i.w=i.e.offsetWidth/2+4);let o=Math.round(Math.max(i.w,Math.min(innerWidth-i.w,n.x))),a=Math.round(n.y);(i.x!==o||i.y!==a)&&(i.x=o,i.y=a,i.e.style.transform=`translate(${o}px,${a}px)`)}for(let[n,i]of this.M)e.has(n)||(i.e.remove(),this.M.delete(n))}modal(t,e="modal"){if(this.layer.replaceChildren(),this.root.classList.toggle("modal-on",!!t),t){let n=gt("div",e);n.append(t),this.layer.append(n)}}loading(t){this.modal(gt("div","",t),"load")}title(t){let e=gt("div","titlebox"),n=gt("div","sign"),i=gt("div","low"),r=t.save,o=r.job||r.part;if(n.append(gt("h1","",Z.title),gt("p","",Z.tagline)),o){let c=gt("div","meta");c.append(gt("span","",t.rank),gt("span","",sl(r.money))),i.append(c)}let a=o?r.job>=sn?r.part?.k==="daily"&&r.part.d===Qn()?Z.cont:r.daily===Qn()?Z.dailyDone:Z.dailyBtn:r.part?.k===String(r.job)?Z.cont:Vn(Z.startJob,{n:r.job+1}):Z.startNew,l=Ne("big",a,"start",t.start);if(l.dataset.poglCard="start",i.append(l),o){let c=gt("div","two");c.append(Ne("big sub",Z.pick,"jobs",()=>this.jobs(t)),Ne("big sub",Z.book,"book",()=>this.book(t))),i.append(c)}else i.append(gt("p","keys",matchMedia("(pointer:coarse)").matches?Z.keysTitle:Z.keys));e.append(n,i),this.modal(e,"tw")}ask(t,e,n,i,r){let o=gt("div","sheet");o.append(gt("p","body",t),Ne("big",n,"no",r),Ne("big sub",e,"yes",i)),this.modal(o)}jobs(t){let e=gt("div","sheet"),n=t.save;e.append(gt("h2","",Z.pick)),n.job>=sn&&e.append(Ne("big",n.daily===Qn()?Z.dailyDone:Z.dailyBtn,"daily",()=>t.go("daily"))),Z.places.forEach((i,r)=>{e.append(gt("h3","",i));let o=gt("div","list");mo.forEach((a,l)=>{if(a.at!==y1[r])return;let c=Ne("",Z.nights[l][0],"j"+l,()=>t.go(l));c.disabled=l>n.job,n.stars[l]&&c.append(Bp(n.stars[l])),o.append(c)}),e.append(o)}),e.append(Ne("big sub",Z.restart,"restart",()=>this.ask(Z.restartAsk,Z.yes,Z.no,t.restart,()=>this.jobs(t))),Ne("big stay",Z.close,"ok",()=>this.title(t))),this.modal(e)}book(t){let e=gt("div","sheet"),n=t.save.met;e.append(gt("h2","",Z.book),gt("p","dim",Vn(Z.bookSub,{n:Object.values(n).filter(Boolean).length})));let i=gt("div","book");for(let r in nn){let o=n[r]||0,[a,l,c]=Z.reg[r],h=gt("div",o?"on":"");if(o){let u=gt("div","who");u.append(zp(nn[r].food),gt("b","",a),gt("small","",l)),h.append(u,...c.slice(0,o).map(f=>gt("p","",f)))}else h.append(gt("p","",Z.notFound));i.append(h)}e.append(i,Ne("big stay",Z.close,"ok",()=>this.title(t))),this.modal(e)}brief(t,e){return new Promise(n=>{let i=gt("div","sheet brief"),r=gt("p","rule",e[3]);i.append(gt("p","small",t),gt("h2","",e[0]),gt("p","body",e[1]),gt("p","by",e[2]),r,Ne("big",Z.go,"ok",()=>{this.modal(null),n()})),this.modal(i,"modal low")})}paused(t){let e=gt("div","sheet"),n=()=>Vn("{a}: {b}",{a:Z.sound,b:t.muted?Z.off:Z.on}),i=Ne("big sub",n(),"mute",()=>{t.muted=t.mute(),i.textContent=n()});e.append(gt("h2","",Z.pause),...Z.help.map(r=>gt("p","",r)),...matchMedia("(pointer:coarse)").matches?[]:[gt("p","dim",Z.keys)],Ne("big",Z.resume,"resume",t.resume),i,Ne("big sub",Z.again,"again",t.again),Ne("big sub",Z.quit,"quit",t.quit)),this.modal(e)}result(t){return new Promise(e=>{let n=()=>{let i=gt("div","sheet res"),r=gt("div","rows"),o=gt("div","grade"),a=Z.res;o.append(gt("h2","",t.name),Bp(t.stars)),i.append(o,gt("p","body",t.say));for(let[f,d,g]of t.rows)if(g!=="hide"){let v=gt("div",g);v.append(gt("span","",f),gt("span","",sl(d))),r.append(v)}i.append(r,gt("p","dim",[Vn(a.happy,{n:t.avg}),t.miss?Vn(a.miss,{n:t.miss}):"",t.perfect?Vn(a.perfect,{n:t.perfect}):""].filter(Boolean).join(" · "))),t.stars<3&&i.append(gt("p","dim",t.stars<2?a.next2:a.next3)),t.promo&&i.append(gt("p","promo",Vn(a.promo,{r:t.promo})));let l=this.layer.firstChild?.firstChild?.scrollTop||0,c=gt("div","ups");c.append(gt("h3","",Z.shop+" · "+sl(t.save.money)));for(let f of Object.keys(Jn).sort((d,g)=>t.save.up[d]-t.save.up[g])){let d=t.save.up[f],g=t.save.money>=Jn[f],v=gt("div","up"),p=gt("div");p.append(gt("b","",Z.ups[f][0]),gt("span","",Z.ups[f][1]));let m=Ne("",d?Z.owned:Vn(g?Z.buy:Z.need,{n:(g?Jn[f]:Jn[f]-t.save.money).toLocaleString("en-US")}),"up-"+f,()=>{t.buy(f),n()});m.disabled=!!d||!g,v.append(p,m),c.append(v)}i.append(c);let h=gt("div","stay trio"),u=f=>()=>{this.modal(null),e(f)};h.append(Ne("big",t.save.job>=sn?Z.dailyBtn:Z.next,"next",u("next")),Ne("big sub",Z.againShort,"again",u("again")),Ne("big sub",Z.home,"home",u("home"))),i.append(h),this.modal(i,"modal low"),i.scrollTop=l};n()})}};var Ln=globalThis.pogl,Gn=Ln?.performance,yr=Ln?.kit,Wi=document.getElementById("game"),cl=document.getElementById("shade"),ll=new rl(document.getElementById("ui"));document.title=Z.title;Wi.setAttribute("aria-label",Z.title);ll.loading(Z.loading);cl.style.opacity=.35;var xr=new Map,Vu={},ti=null,_1=()=>{Ln?.audio||(ti||(ti=new AudioContext),ti.state==="suspended"&&ti.resume().catch(()=>{}))},Vp=async(s,t,e,n)=>{if(!ti)return;let i=await(Vu[s]||(Vu[s]=fetch(`assets/${s}.wav`).then(a=>a.arrayBuffer()).then(a=>ti.decodeAudioData(a)))).catch(()=>null);if(!i||n&&!n())return;let r=ti.createBufferSource(),o=ti.createGain();return r.buffer=i,r.loop=e,o.gain.value=t,r.connect(o),o.connect(ti.destination),r.start(),r},Xu=(s,t)=>{Ln?.audio?Ln.audio.play(s,{volume:t.v,loop:!0}):Vp(s,t.v,!0,()=>xr.get(s)===t&&!Yu.muted&&!t.s).then(e=>{e&&(t.s=e)})},Hp=(s,t)=>{Ln?.audio&&Ln.audio.stop(s),t.s?.stop(),t.s=null},Yu={muted:!1,play(s,t=1){this.muted||(Ln?.audio?Ln.audio.play(s,{volume:t,loop:!1}):Vp(s,t,!1))},loop(s,t=1){this.stop(s);let e={v:t,s:null};xr.set(s,e),this.muted||Xu(s,e)},stop(s){let t=xr.get(s);t&&(Hp(s,t),xr.delete(s))},mute(){this.muted=!this.muted;for(let[s,t]of xr)this.muted?Hp(s,t):Xu(s,t);return this.muted}};for(let s of["pointerdown","keydown"])addEventListener(s,()=>{let t=!ti;if(_1(),t&&ti&&!Yu.muted)for(let[e,n]of xr)Xu(e,n)},!0);var Gu=s=>Object.fromEntries(Object.keys(s).map(t=>[t,0])),qu=()=>({v:1,job:0,money:0,best:0,daily:0,stars:Array(sn).fill(0),met:Gu(nn),learn:{...Gu(ms),serve:0,coin:0},up:Gu(Jn),part:null}),Pn=(s,t=1e12)=>Number.isInteger(s)&&s>=0?Math.min(t,s):0,b1=s=>{let t=qu();t.job=Pn(s.job,sn);for(let n of["money","best","daily"])t[n]=Pn(s[n]);t.stars=t.stars.map((n,i)=>Pn(s.stars?.[i],3));for(let[n,i]of[["met",3],["learn",1],["up",1]])for(let r in t[n])t[n][r]=Pn(s[n]?.[r],i);let e=s.part;return e&&(e.k==="daily"||/^\d+$/.test(e.k)&&+e.k<=Math.min(t.job,sn-1))&&Array.isArray(e.sat)&&(t.part={k:e.k,d:Pn(e.d),n:Pn(e.n,20),sat:e.sat.slice(0,20).map(n=>Pn(n,100)),sales:Pn(e.sales),tips:Pn(e.tips),miss:Pn(e.miss,20),burn:Pn(e.burn,999),perf:Pn(e.perf,999)}),t},Wu=!1,al=!1,ol=!1,vo={data:qu(),async load(){if(!Ln?.load)return!0;try{let s=await Ln.load();if(al)return s==null&&(Wu=!0,this.write()),!1;Wu=!0,s&&s.v===1&&(this.data=b1(s))}catch(s){console.warn("load",s)}return!0},write(){Wu&&Promise.resolve(Ln.save(this.data)).catch(s=>console.warn("save",s))},reset(){let{best:s,learn:t}=this.data;this.data=qu(),this.data.best=s,this.write()},rank(){let s=this.data.job;return Z.ranks[s>=12?4:s>=8?3:s>=4?2:s>=2?1:0]},earned(s){ol||(yr?.score?.start(),ol=!0),s>0&&yr?.score?.add(s,"sales")},submit(){ol&&yr?.score?.end(),ol=!1},stage(s){Gn?.reportStage?.(s)},shade(s){cl.style.opacity=s?1:0}};async function M1(){let s=matchMedia("(pointer:coarse)").matches,t=new ma({canvas:Wi,antialias:!0,powerPreference:"high-performance"});t.toneMapping=_h;let e=new Ue(60,1,.05,200),n=()=>{t.setPixelRatio(Math.min(devicePixelRatio,s?1.5:2)),t.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix()},i=null;if(Gn)try{i=Gn.fitRenderer(t,e),Gn.registerSurface(Wi,{kind:"webgl2",resize:i,dispose:()=>t.dispose()})}catch(_){console.warn(_),i=null}i||(n(),addEventListener("resize",n));let r=vo.load(),o=await Tp(t,s),a=new il({W:o,renderer:t,camera:e,ui:ll,audio:Yu,store:vo});a.touch=s,ll.onpause=()=>a.pause(!0);let l=await Promise.race([r.then(()=>!0),new Promise(_=>setTimeout(_,4e3,!1))]),c=vo.data;await a.stage(c.job<sn?c.job:"daily"),yr?.bind?.(Wi);let h=()=>{t.toneMappingExposure=yr?.value?.("light","exposure",1)??1};h(),yr?.onValue?.(h),Wi.addEventListener("pointerdown",_=>{Wi.focus({preventScroll:!0}),a.touch=_.pointerType!=="mouse",_.button===0&&a.tap(_.clientX,_.clientY),_.preventDefault()}),addEventListener("keydown",_=>{if(!(_.metaKey||_.ctrlKey||_.target.closest?.("button"))){if(_.repeat){_.code==="Space"&&_.preventDefault();return}a.state==="play"&&(a.touch=!1),a.press(_.code)&&_.preventDefault()}}),document.addEventListener("contextmenu",_=>_.preventDefault()),document.addEventListener("visibilitychange",()=>{document.hidden&&a.pause(!0)}),a.title();let u=a.begin.bind(a);a.begin=(..._)=>(al=!0,u(..._)),l||r.then(async _=>{if(!_||al||a.state!=="title")return;let I=vo.data;(I.job||I.part)&&await a.stage(I.job<sn?I.job:"daily"),al||a.title()}),a.update(.016);let f=new fe,d=[];for(let _ of Za){let I=$a(_,{plate:1,pot:1},{ev(){},out:()=>!0,trash(){}});I.heat=1,I.tap("item",0),I.update(.1);let T=el(I,o.metal);T.sync(.1),T.g.position.set(0,1,.1),f.add(T.g);let A=tl(_,.9);A.position.set(0,1,0),f.add(A)}o.scene.add(f),o.scene.traverse(_=>{_.visible||(d.push(_),_.visible=!0)}),Gn&&Gn.warm(t,o.scene,e),t.render(o.scene,e);for(let _ of d)_.visible=!1;o.scene.remove(f),a.render(),cl.style.opacity=0,Gn?.reportPlayable(),o.late().catch(()=>{});let g=1,v=!1,p=!1;Gn?.onLifecycle?.(({active:_})=>{p=!_,p&&a.pause(!0)}),Wi.addEventListener("webglcontextlost",_=>{_.preventDefault(),v=!0}),Wi.addEventListener("webglcontextrestored",()=>{v=!1});let m=_=>{if(!v&&!p)for(let I=0;I<g;I++)y.bot?.(a,_),a.update(Math.min(_>0?_:0,.05))},w=()=>{v||a.render()},y={game:a,W:o,renderer:t,camera:e,store:vo,bot:null,set speed(_){g=_}};if(Gn)Gn.createLoop({adaptiveRender:!0,update:m,render:w});else{let _=performance.now(),I=T=>{m((T-_)/1e3),_=T,w(),requestAnimationFrame(I)};requestAnimationFrame(I)}globalThis.__show?.(y),/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(globalThis.__game=y)}M1().catch(s=>{console.error(s),ll.loading(Z.failed),cl.style.opacity=0,Gn?.reportFailure?.("graphics","BOOT_FAILED",{fatal:!0})});var Wp=document.getElementById("ui"),w1=document.getElementById("boot"),Gp=()=>Wp.querySelector('[data-id="start"]')?(w1?.remove(),setTimeout(pf,300),!0):!1;if(!Gp()){let s=new MutationObserver(()=>{Gp()&&s.disconnect()});s.observe(Wp,{childList:!0,subtree:!0})}self!==top&&document.documentElement.classList.add("framed");})();
