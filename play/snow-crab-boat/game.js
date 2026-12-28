/* Snow Crab Boat, (c) just1game.com. Includes three.js r169, (c) 2010-2024 three.js authors, MIT License: snow-crab-boat/three-LICENSE.txt */
(()=>{var fh="snow-crab-boat/",uh="snow-crab-boat-save",ph=s=>Uint8Array.from(atob(s),t=>t.charCodeAt(0)),Sr={},Id=s=>{let t=s.replace(/_model$/,""),e=globalThis.SCB_ASSETS?.[t];return!e&&!Sr[t]?null:(Sr[t]||(Sr[t]=URL.createObjectURL(new Blob([ph(e)],{type:"model/gltf-binary"})),SCB_ASSETS[t]=1),Sr[t])},mh="snow-crab-boat-mute",gh=s=>{try{return localStorage.getItem(s)}catch{return null}},xh=(s,t)=>{try{return localStorage.setItem(s,t),!0}catch{return!1}},$e=null,ji=null,Ci=gh(mh)==="1",dh=!1,_h=!1,Ar={},Vn=new Map;function pa(){if(!_h)return null;if(!$e){let s=globalThis.AudioContext||globalThis.webkitAudioContext;if(!s)return null;$e=new s,ji=$e.createGain(),ji.gain.value=Ci?0:1,ji.connect($e.destination)}if($e.state!=="running"&&!document.hidden&&$e.resume().catch(()=>{}),globalThis.SCB_SOUNDS)for(let s in SCB_SOUNDS){let t=SCB_SOUNDS[s];t&&(SCB_SOUNDS[s]=null,$e.decodeAudioData(ph(t).buffer,e=>{Ar[s]=e;let n=Vn.get(s);n&&!n.src&&ma(s,n)},()=>{}))}return $e}function ma(s,t){let e=$e.createBufferSource(),n=$e.createGain();e.buffer=Ar[s],e.loop=t.loop,n.gain.value=t.volume,e.connect(n),n.connect(ji),e.start(),t.src=e,t.loop||(e.onended=()=>{Vn.get(s)===t&&Vn.delete(s)})}var yh={play(s,{volume:t=1,loop:e=!1}={}){let n=pa();if(!n&&!e)return;e&&yh.stop(s);let i={volume:t,loop:e,src:null};(e||!Vn.get(s)?.loop)&&Vn.set(s,i),n&&Ar[s]?ma(s,i):e||Vn.delete(s)},stop(s){let t=Vn.get(s);if(t){Vn.delete(s);try{t.src?.stop()}catch{}}}},Tr={},Pd=s=>globalThis.SCB_ASSETS?.[s]?Promise.resolve():Tr[s]||(Tr[s]=new Promise((t,e)=>{let n=document.createElement("script");n.src=fh+s+".js",n.onload=()=>t(),n.onerror=()=>{delete Tr[s],n.remove(),e(new Error("load "+s))},document.head.append(n)}));globalThis.pogl={asset:Id,need:Pd,audio:yh,load:async()=>{try{return JSON.parse(gh(uh)||"null")}catch{return null}},save:async s=>{xh(uh,JSON.stringify(s))}};var fa=document.getElementById("mute"),vh=()=>{fa.textContent=Ci?"Sound off":"Sound on",fa.setAttribute("aria-pressed",String(!Ci))};fa.onclick=()=>{Ci=!Ci,xh(mh,Ci?"1":"0"),ji&&(ji.gain.value=Ci?0:1),vh()};vh();document.addEventListener("visibilitychange",()=>{$e&&(document.hidden?$e.suspend():$e.resume()).catch(()=>{})});for(let s of["pointerup","keydown"])addEventListener(s,()=>{_h=!0,pa();for(let[t,e]of Vn)$e&&!e.src&&Ar[t]&&ma(t,e)},!0);function Mh(){if(dh)return;dh=!0;let s=document.createElement("script");s.src=fh+"sounds.js",s.onload=()=>{$e&&pa()},document.head.append(s)}(()=>{let s=(e,n,i)=>e<n?n:e>i?i:e,t=e=>{for(;e>Math.PI;)e-=6.283185;for(;e<-Math.PI;)e+=6.283185;return e};globalThis.mkbot=(e=.9)=>{let n=0,i=0,r=!1,o=[],a=Math.random;return(l,h)=>{if(l.state!=="play"||l.fading||l.busy||l.paused)return;let c=l.W.boat,u=l.in,d=l.ph;n-=h,u.x=u.y=0;let p=(x=.35)=>{n<=0&&(l.edge=!0,n=x)},g=(x,f,m=0,v=1)=>{let y=x-c.x,w=f-c.z,T=Math.hypot(y,w),E=Math.atan2(y,w);for(let I of l.rocks){let X=I.x-c.x,_=I.z-c.z,S=Math.hypot(X,_),z=t(Math.atan2(X,_)-E);S<I.r+16&&S<T&&Math.abs(z)<Math.asin(Math.min(1,(I.r+5)/Math.max(S,I.r+5.01)))&&(E-=Math.sign(z||1)*(.5+Math.asin(Math.min(1,(I.r+5)/Math.max(S,I.r+5.01)))-Math.abs(z)))}let A=t(E-c.h);return u.x=s(-A*2.2,-1,1),u.y=Math.abs(A)>.5&&T<c.H.L*3?.3:T<m+9?s((T-m)*.12+.1,0,.7):v,{d:T,e:A}};if(d==="drop"){let x=(l.gold&&l.oldGot!==void 0?[l.gold]:l.beds).filter(f=>!l.pots.some(m=>Math.hypot(m.x-f.x,m.z-f.z)<11)).sort((f,m)=>Math.hypot(f.x-c.x,f.z-c.z)-Math.hypot(m.x-c.x,m.z-c.z))[0];if(l.job.ev.gully&&!l.oldGot){g(l.oldP.x,l.oldP.z),l.oldNear&&p();return}if(x){g(x.x,x.z,0,1);let f=c.out([c.H.ax-.9,0,c.H.az],{}),m=l.dens(f.x,f.z).v;l.can==="drop"&&m>.55+.2*e*x.q&&p(.8)}else l.can==="drop"&&p(.8)}else if(d==="find"){let x=l.ev;if(l.can==="horn")return p();if(x?.k==="whale"&&!x.end&&x.dive<=0){let m=x.x+Math.cos(x.h)*16*1,v=x.z-Math.sin(x.h)*16*1;g(m,v,0,.8);return}if(l.can==="slow"){u.y=-.6;return}l.can==="hook"||l.can==="old"?p():l.oldP&&!l.oldP.got&&e>.5&&Math.hypot(l.oldP.x-c.x,l.oldP.z-c.z)<90&&l.oldTry!==l.k+"x"?g(l.oldP.x,l.oldP.z,1):l.tgt&&g(l.tgt.x,l.tgt.z,3)}else if(d==="reel"){if(l.tan===2){n<=0&&(l.untie(l.knot[0]),n=.45);return}o.push(l.r);let x=o.length>(1-e)*22+6?o.shift():1;l.in.act=(x<-.02||x<.35&&l.T<.35)&&l.T<.93}else if(d==="oct"||d==="ice")p(.2);else if(d==="sort"){if(l.in.act=!1,l.thief)return p(.5);if(n>0)return;let x=l.crabs.find(f=>f.st==="on");if(x){n=.55+.5*(1-e)+a()*.25;let f=x.k==="fem"||x.k==="small"||x.k==="giant"?"sea":x.k==="bak"?"band":"hold";l.send(x,a()<(1-e)*.25?f==="sea"?"hold":"sea":f)}else l.item?.st==="on"&&l.grab(l.item)}else if(d==="swell"){let x=t(l.ev.a-c.h);u.x=s(-x*2.5,-1,1),u.y=.8}else if(d==="tow")g(l.ev.x,l.ev.z,8),l.can==="tow"&&p();else if(d==="home"){let x=l.ev;if(x&&!x.on){g(x.x,x.z,6),l.can==="tow"&&p();return}let f=c.z>62?{x:2,z:52}:{x:0,z:4};g(f.x,f.z,0,x?.62:1)}else d==="auc"&&l.a==="run"&&l.buy7.filter(x=>x.up).length<=(e>.7?2:3)&&l.m>.8&&p();d!=="reel"&&(l.in.act=!1)}}})();var ga=new URLSearchParams(location.search);if(ga.has("show")){let s=+(ga.get("job")||8),t=ga.get("until")||"reel";pogl.load=async()=>({v:1,job:s,money:9e5,best:4e5,stars:[3,3,2,3,3,2,3,3,3,3,3],up:{engine:1,lamps:1},boats:{boat2:1},boat:"boat1",paints:[1,1],paint:1,flags:[1,1,1],flag:2}),pogl.save=async()=>{};for(let i of["pointerdown","pointerup","pointermove","click","keydown","keyup"])addEventListener(i,r=>{r.isTrusted&&(r.stopImmediatePropagation(),r.preventDefault())},!0);let e=document.getElementById("ui"),n=!1;new MutationObserver(()=>{let i=e.querySelector('[data-id="start"]');i&&!n&&(n=!0,setTimeout(()=>i.click(),300)),n&&e.querySelector('[data-id="next"]')?.click()}).observe(e,{childList:!0,subtree:!0}),globalThis.__show=i=>{let r=globalThis.mkbot(1),o=!1;i.bot=(a,l)=>{a.state==="play"&&(o||(o=a.ph===t&&(t!=="reel"||a.L<34),i.speed=o?1:30),r(a,l))}}}var ac="169";var Ld=0,bh=1,Nd=2;var zu=1,lc=2,Zn=3,zn=0,Ke=1,nn=2,vi=0,ps=1,wh=2,Sh=3,Th=4,Dd=5,zi=100,Ud=101,Od=102,zd=103,Fd=104,kd=200,Bd=201,Hd=202,Vd=203,ja=204,$a=205,Gd=206,Wd=207,Xd=208,qd=209,Yd=210,Kd=211,Zd=212,jd=213,$d=214,Ja=0,Qa=1,tl=2,_s=3,el=4,nl=5,il=6,sl=7,Fu=0,Jd=1,Qd=2,Mi=0,tf=1,ef=2,nf=3,cc=4,sf=5,rf=6,of=7,Ah="attached",af="detached",ku=300,ys=301,vs=302,rl=303,ol=304,Fo=306,Fn=1e3,$n=1001,er=1002,Ye=1003,hc=1004;var ds=1005;var He=1006,$s=1007;var xn=1008;var Qn=1009,Bu=1010,Hu=1011,nr=1012,uc=1013,Bi=1014,In=1015,mr=1016,dc=1017,fc=1018,Ms=1020,Vu=35902,Gu=1021,Wu=1022,_n=1023,Xu=1024,qu=1025,ms=1026,bs=1027,gr=1028,pc=1029,Yu=1030,mc=1031;var gc=1033,to=33776,eo=33777,no=33778,io=33779,al=35840,ll=35841,cl=35842,hl=35843,ul=36196,dl=37492,fl=37496,pl=37808,ml=37809,gl=37810,xl=37811,_l=37812,yl=37813,vl=37814,Ml=37815,bl=37816,wl=37817,Sl=37818,Tl=37819,Al=37820,El=37821,so=36492,Rl=36494,Cl=36495,Ku=36283,Il=36284,Pl=36285,Ll=36286;var ws=2300,Ss=2301,xa=2302,Eh=2400,Rh=2401,Ch=2402,lf=2500;var Zu=0,ko=1,xr=2,cf=3200,xc=3201;var ju=0,hf=1,_i="",Xe="srgb",Fe="srgb-linear",_c="display-p3",Bo="display-p3-linear",oo="linear",ye="srgb",ao="rec709",lo="p3";var $i=7680;var Ih=519,uf=512,df=513,ff=514,$u=515,pf=516,mf=517,gf=518,xf=519,Nl=35044;var Ph="300 es",Jn=2e3,co=2001,bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lh=1234567,Js=Math.PI/180,Ts=180/Math.PI;function Pn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[s&255]+Ge[s>>8&255]+Ge[s>>16&255]+Ge[s>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function qe(s,t,e){return Math.max(t,Math.min(e,s))}function yc(s,t){return(s%t+t)%t}function _f(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function yf(s,t,e){return s!==t?(e-s)/(t-s):0}function Qs(s,t,e){return(1-e)*s+e*t}function vf(s,t,e,n){return Qs(s,t,1-Math.exp(-e*n))}function Mf(s,t=1){return t-Math.abs(yc(s,t*2)-t)}function bf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function wf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Sf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Tf(s,t){return s+Math.random()*(t-s)}function Af(s){return s*(.5-Math.random())}function Ef(s){s!==void 0&&(Lh=s);let t=Lh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rf(s){return s*Js}function Cf(s){return s*Ts}function If(s){return(s&s-1)===0&&s!==0}function Pf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Lf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Nf(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+n)/2),c=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*c,l*u,l*d,a*h);break;case"YZY":s.set(l*d,a*c,l*u,a*h);break;case"ZXZ":s.set(l*u,l*d,a*c,a*h);break;case"XZX":s.set(a*c,l*g,l*p,a*h);break;case"YXY":s.set(l*p,a*c,l*g,a*h);break;case"ZYZ":s.set(l*g,l*p,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Cn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function he(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ju={DEG2RAD:Js,RAD2DEG:Ts,generateUUID:Pn,clamp:qe,euclideanModulo:yc,mapLinear:_f,inverseLerp:yf,lerp:Qs,damp:vf,pingpong:Mf,smoothstep:bf,smootherstep:wf,randInt:Sf,randFloat:Tf,randFloatSpread:Af,seededRandom:Ef,degToRad:Rf,radToDeg:Cf,isPowerOfTwo:If,ceilPowerOfTwo:Pf,floorPowerOfTwo:Lf,setQuaternionFromProperEuler:Nf,normalize:he,denormalize:Cn},jt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class s{constructor(t,e,n,i,r,o,a,l,h){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,h)}set(t,e,n,i,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=i[0],f=i[3],m=i[6],v=i[1],y=i[4],w=i[7],T=i[2],E=i[5],A=i[8];return r[0]=o*x+a*v+l*T,r[3]=o*f+a*y+l*E,r[6]=o*m+a*w+l*A,r[1]=h*x+c*v+u*T,r[4]=h*f+c*y+u*E,r[7]=h*m+c*w+u*A,r[2]=d*x+p*v+g*T,r[5]=d*f+p*y+g*E,r[8]=d*m+p*w+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-n*r*c+n*a*l+i*r*h-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*o-a*h,d=a*l-c*r,p=h*r-o*l,g=e*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*h-c*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(c*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=p*x,t[7]=(n*l-h*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-i*h,i*l,-i*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_a.makeScale(t,e)),this}rotate(t){return this.premultiply(_a.makeRotation(-t)),this}translate(t,e){return this.premultiply(_a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_a=new Vt;function Qu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ir(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Df(){let s=ir("canvas");return s.style.display="block",s}var Nh={};function ro(s){s in Nh||(Nh[s]=!0,console.warn(s))}function Uf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Of(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zf(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Dh=new Vt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Uh=new Vt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Hs={[Fe]:{transfer:oo,primaries:ao,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[Xe]:{transfer:ye,primaries:ao,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Bo]:{transfer:oo,primaries:lo,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(Uh),fromReference:s=>s.applyMatrix3(Dh)},[_c]:{transfer:ye,primaries:lo,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(Uh),fromReference:s=>s.applyMatrix3(Dh).convertLinearToSRGB()}},Ff=new Set([Fe,Bo]),ie={enabled:!0,_workingColorSpace:Fe,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Ff.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=Hs[t].toReference,i=Hs[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Hs[s].primaries},getTransfer:function(s){return s===_i?oo:Hs[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(Hs[t].luminanceCoefficients)}};function gs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ya(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ji,Dl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ji===void 0&&(Ji=ir("canvas")),Ji.width=t.width,Ji.height=t.height;let n=Ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ir("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=gs(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gs(e[n]/255)*255):e[n]=gs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kf=0,ho=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Pn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(va(i[o].image)):r.push(va(i[o]))}else r=va(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function va(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Dl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bf=0,Ve=class s extends bi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=$n,i=$n,r=He,o=xn,a=_n,l=Qn,h=s.DEFAULT_ANISOTROPY,c=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Pn(),this.name="",this.source=new ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fn:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case er:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fn:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case er:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=ku;Ve.DEFAULT_ANISOTROPY=1;var qt=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],f=l[6],m=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+f)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(h+1)/2,w=(p+1)/2,T=(m+1)/2,E=(c+d)/4,A=(u+x)/4,I=(g+f)/4;return y>w&&y>T?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=E/n,r=A/n):w>T?w<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(w),n=E/i,r=I/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=A/r,i=I/r),this.set(n,i,r,e),this}let v=Math.sqrt((f-g)*(f-g)+(u-x)*(u-x)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(f-g)/v,this.y=(u-x)/v,this.z=(d-c)/v,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ul=class extends bi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new qt(0,0,t,e),this.scissorTest=!1,this.viewport=new qt(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ve(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ho(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends Ul{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},uo=class extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ol=class extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ln=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],h=n[i+1],c=n[i+2],u=n[i+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||h!==p||c!==g){let f=1-a,m=l*d+h*p+c*g+u*x,v=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let T=Math.sqrt(y),E=Math.atan2(T,m*v);f=Math.sin(f*E)/T,a=Math.sin(a*E)/T}let w=a*v;if(l=l*f+d*w,h=h*f+p*w,c=c*f+g*w,u=u*f+x*w,f===1-a){let T=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=T,h*=T,c*=T,u*=T}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],h=n[i+2],c=n[i+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+c*u+l*p-h*d,t[e+1]=l*g+c*d+h*u-a*p,t[e+2]=h*g+c*p+a*d-l*u,t[e+3]=c*g-a*u-l*d-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(i/2),u=a(r/2),d=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*c*u+h*p*g,this._y=h*p*u-d*c*g,this._z=h*c*g+d*p*u,this._w=h*c*u-d*p*g;break;case"YXZ":this._x=d*c*u+h*p*g,this._y=h*p*u-d*c*g,this._z=h*c*g-d*p*u,this._w=h*c*u+d*p*g;break;case"ZXY":this._x=d*c*u-h*p*g,this._y=h*p*u+d*c*g,this._z=h*c*g+d*p*u,this._w=h*c*u-d*p*g;break;case"ZYX":this._x=d*c*u-h*p*g,this._y=h*p*u+d*c*g,this._z=h*c*g-d*p*u,this._w=h*c*u+d*p*g;break;case"YZX":this._x=d*c*u+h*p*g,this._y=h*p*u+d*c*g,this._z=h*c*g-d*p*u,this._w=h*c*u-d*p*g;break;case"XZY":this._x=d*c*u-h*p*g,this._y=h*p*u-d*c*g,this._z=h*c*g+d*p*u,this._w=h*c*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(r-h)*p,this._z=(o-i)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(c-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+h)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-h)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(r+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+o*a+i*h-r*l,this._y=i*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-i*a,this._w=o*c-n*a-i*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*i-a*n),c=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*h+o*u-a*c,this.y=n+l*c+a*h-r*u,this.z=i+l*u+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ma.copy(this).projectOnVector(t),this.sub(Ma)}reflect(t){return this.sub(Ma.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ma=new P,Oh=new Ln,sn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)),Er.applyMatrix4(t.matrixWorld),this.union(Er)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vs),Rr.subVectors(this.max,Vs),Qi.subVectors(t.a,Vs),ts.subVectors(t.b,Vs),es.subVectors(t.c,Vs),di.subVectors(ts,Qi),fi.subVectors(es,ts),Ii.subVectors(Qi,es);let e=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Ii.z,Ii.y,di.z,0,-di.x,fi.z,0,-fi.x,Ii.z,0,-Ii.x,-di.y,di.x,0,-fi.y,fi.x,0,-Ii.y,Ii.x,0];return!ba(e,Qi,ts,es,Rr)||(e=[1,0,0,0,1,0,0,0,1],!ba(e,Qi,ts,es,Rr))?!1:(Cr.crossVectors(di,fi),e=[Cr.x,Cr.y,Cr.z],ba(e,Qi,ts,es,Rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Gn=[new P,new P,new P,new P,new P,new P,new P,new P],An=new P,Er=new sn,Qi=new P,ts=new P,es=new P,di=new P,fi=new P,Ii=new P,Vs=new P,Rr=new P,Cr=new P,Pi=new P;function ba(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Pi.fromArray(s,r);let a=i.x*Math.abs(Pi.x)+i.y*Math.abs(Pi.y)+i.z*Math.abs(Pi.z),l=t.dot(Pi),h=e.dot(Pi),c=n.dot(Pi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var Hf=new sn,Gs=new P,wa=new P,dn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);let e=Gs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Gs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(wa)),this.expandByPoint(Gs.copy(t.center).sub(wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Wn=new P,Sa=new P,Ir=new P,pi=new P,Ta=new P,Pr=new P,Aa=new P,As=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Sa.copy(t).add(e).multiplyScalar(.5),Ir.copy(e).sub(t).normalize(),pi.copy(this.origin).sub(Sa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ir),a=pi.dot(this.direction),l=-pi.dot(Ir),h=pi.lengthSq(),c=Math.abs(1-o*o),u,d,p,g;if(c>0)if(u=o*l-a,d=o*a-l,g=r*c,u>=0)if(d>=-g)if(d<=g){let x=1/c;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+h}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+h;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+h):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Sa).addScaledVector(Ir,d),p}intersectSphere(t,e){Wn.subVectors(t.center,this.origin);let n=Wn.dot(this.direction),i=Wn.dot(Wn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,i=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,i=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,n,i,r){Ta.subVectors(e,t),Pr.subVectors(n,t),Aa.crossVectors(Ta,Pr);let o=this.direction.dot(Aa),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pi.subVectors(this.origin,t);let l=a*this.direction.dot(Pr.crossVectors(pi,Pr));if(l<0)return null;let h=a*this.direction.dot(Ta.cross(pi));if(h<0||l+h>o)return null;let c=-a*pi.dot(Aa);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class s{constructor(t,e,n,i,r,o,a,l,h,c,u,d,p,g,x,f){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,h,c,u,d,p,g,x,f)}set(t,e,n,i,r,o,a,l,h,c,u,d,p,g,x,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=h,m[6]=c,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=x,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),o=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*c,p=o*u,g=a*c,x=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=p+g*h,e[5]=d-x*h,e[9]=-a*l,e[2]=x-d*h,e[6]=g+p*h,e[10]=o*l}else if(t.order==="YXZ"){let d=l*c,p=l*u,g=h*c,x=h*u;e[0]=d+x*a,e[4]=g*a-p,e[8]=o*h,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=p*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*c,p=l*u,g=h*c,x=h*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*c,e[9]=x-d*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*c,p=o*u,g=a*c,x=a*u;e[0]=l*c,e[4]=g*h-p,e[8]=d*h+x,e[1]=l*u,e[5]=x*h+d,e[9]=p*h-g,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*h,g=a*l,x=a*h;e[0]=l*c,e[4]=x-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=p*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,p=o*h,g=a*l,x=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+x,e[5]=o*c,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*c,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vf,t,Gf)}lookAt(t,e,n){let i=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),mi.crossVectors(n,hn),mi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),mi.crossVectors(n,hn)),mi.normalize(),Lr.crossVectors(hn,mi),i[0]=mi.x,i[4]=Lr.x,i[8]=hn.x,i[1]=mi.y,i[5]=Lr.y,i[9]=hn.y,i[2]=mi.z,i[6]=Lr.z,i[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],f=n[10],m=n[14],v=n[3],y=n[7],w=n[11],T=n[15],E=i[0],A=i[4],I=i[8],X=i[12],_=i[1],S=i[5],z=i[9],U=i[13],H=i[2],$=i[6],V=i[10],it=i[14],G=i[3],dt=i[7],pt=i[11],at=i[15];return r[0]=o*E+a*_+l*H+h*G,r[4]=o*A+a*S+l*$+h*dt,r[8]=o*I+a*z+l*V+h*pt,r[12]=o*X+a*U+l*it+h*at,r[1]=c*E+u*_+d*H+p*G,r[5]=c*A+u*S+d*$+p*dt,r[9]=c*I+u*z+d*V+p*pt,r[13]=c*X+u*U+d*it+p*at,r[2]=g*E+x*_+f*H+m*G,r[6]=g*A+x*S+f*$+m*dt,r[10]=g*I+x*z+f*V+m*pt,r[14]=g*X+x*U+f*it+m*at,r[3]=v*E+y*_+w*H+T*G,r[7]=v*A+y*S+w*$+T*dt,r[11]=v*I+y*z+w*V+T*pt,r[15]=v*X+y*U+w*it+T*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],p=t[14],g=t[3],x=t[7],f=t[11],m=t[15];return g*(+r*l*u-i*h*u-r*a*d+n*h*d+i*a*p-n*l*p)+x*(+e*l*p-e*h*d+r*o*d-i*o*p+i*h*c-r*l*c)+f*(+e*h*u-e*a*p-r*o*u+n*o*p+r*a*c-n*h*c)+m*(-i*a*c-e*l*u+e*a*d+i*o*u-n*o*d+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],p=t[11],g=t[12],x=t[13],f=t[14],m=t[15],v=u*f*h-x*d*h+x*l*p-a*f*p-u*l*m+a*d*m,y=g*d*h-c*f*h-g*l*p+o*f*p+c*l*m-o*d*m,w=c*x*h-g*u*h+g*a*p-o*x*p-c*a*m+o*u*m,T=g*u*l-c*x*l-g*a*d+o*x*d+c*a*f-o*u*f,E=e*v+n*y+i*w+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=v*A,t[1]=(x*d*r-u*f*r-x*i*p+n*f*p+u*i*m-n*d*m)*A,t[2]=(a*f*r-x*l*r+x*i*h-n*f*h-a*i*m+n*l*m)*A,t[3]=(u*l*r-a*d*r-u*i*h+n*d*h+a*i*p-n*l*p)*A,t[4]=y*A,t[5]=(c*f*r-g*d*r+g*i*p-e*f*p-c*i*m+e*d*m)*A,t[6]=(g*l*r-o*f*r-g*i*h+e*f*h+o*i*m-e*l*m)*A,t[7]=(o*d*r-c*l*r+c*i*h-e*d*h-o*i*p+e*l*p)*A,t[8]=w*A,t[9]=(g*u*r-c*x*r-g*n*p+e*x*p+c*n*m-e*u*m)*A,t[10]=(o*x*r-g*a*r+g*n*h-e*x*h-o*n*m+e*a*m)*A,t[11]=(c*a*r-o*u*r-c*n*h+e*u*h+o*n*p-e*a*p)*A,t[12]=T*A,t[13]=(c*x*i-g*u*i+g*n*d-e*x*d-c*n*f+e*u*f)*A,t[14]=(g*a*i-o*x*i-g*n*l+e*x*l+o*n*f-e*a*f)*A,t[15]=(o*u*i-c*a*i+c*n*l-e*u*l-o*n*d+e*a*d)*A,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-i*l,h*l+i*a,0,h*a+i*l,c*a+n,c*l-i*o,0,h*l-i*a,c*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,u=a+a,d=r*h,p=r*c,g=r*u,x=o*c,f=o*u,m=a*u,v=l*h,y=l*c,w=l*u,T=n.x,E=n.y,A=n.z;return i[0]=(1-(x+m))*T,i[1]=(p+w)*T,i[2]=(g-y)*T,i[3]=0,i[4]=(p-w)*E,i[5]=(1-(d+m))*E,i[6]=(f+v)*E,i[7]=0,i[8]=(g+y)*A,i[9]=(f-v)*A,i[10]=(1-(d+x))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ns.set(i[0],i[1],i[2]).length(),o=ns.set(i[4],i[5],i[6]).length(),a=ns.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],En.copy(this);let h=1/r,c=1/o,u=1/a;return En.elements[0]*=h,En.elements[1]*=h,En.elements[2]*=h,En.elements[4]*=c,En.elements[5]*=c,En.elements[6]*=c,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,e.setFromRotationMatrix(En),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Jn){let l=this.elements,h=2*r/(e-t),c=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),p,g;if(a===Jn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===co)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Jn){let l=this.elements,h=1/(e-t),c=1/(n-i),u=1/(o-r),d=(e+t)*h,p=(n+i)*c,g,x;if(a===Jn)g=(o+r)*u,x=-2*u;else if(a===co)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ns=new P,En=new At,Vf=new P(0,0,0),Gf=new P(1,1,1),mi=new P,Lr=new P,hn=new P,zh=new At,Fh=new Ln,rn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],h=i[5],c=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fh.setFromEuler(this),this.setFromQuaternion(Fh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wf=0,kh=new P,is=new Ln,Xn=new At,Nr=new P,Ws=new P,Xf=new P,qf=new Ln,Bh=new P(1,0,0),Hh=new P(0,1,0),Vh=new P(0,0,1),Gh={type:"added"},Yf={type:"removed"},ss={type:"childadded",child:null},Ea={type:"childremoved",child:null},ve=class s extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new rn,n=new Ln,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new At},normalMatrix:{value:new Vt}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(Bh,t)}rotateY(t){return this.rotateOnAxis(Hh,t)}rotateZ(t){return this.rotateOnAxis(Vh,t)}translateOnAxis(t,e){return kh.copy(t).applyQuaternion(this.quaternion),this.position.add(kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bh,t)}translateY(t){return this.translateOnAxis(Hh,t)}translateZ(t){return this.translateOnAxis(Vh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nr.copy(t):Nr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Ws,Nr,this.up):Xn.lookAt(Nr,Ws,this.up),this.quaternion.setFromRotationMatrix(Xn),i&&(Xn.extractRotation(i.matrixWorld),is.setFromRotationMatrix(Xn),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gh),ss.child=t,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yf),Ea.child=t,this.dispatchEvent(Ea),Ea.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gh),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,Xf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,qf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ve.DEFAULT_UP=new P(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new P,qn=new P,Ra=new P,Yn=new P,rs=new P,os=new P,Wh=new P,Ca=new P,Ia=new P,Pa=new P,La=new qt,Na=new qt,Da=new qt,Fi=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Rn.subVectors(t,e),i.cross(Rn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Rn.subVectors(i,e),qn.subVectors(n,e),Ra.subVectors(t,e);let o=Rn.dot(Rn),a=Rn.dot(qn),l=Rn.dot(Ra),h=qn.dot(qn),c=qn.dot(Ra),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(h*l-a*c)*d,g=(o*c-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(o,Yn.y),l.addScaledVector(a,Yn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return La.setScalar(0),Na.setScalar(0),Da.setScalar(0),La.fromBufferAttribute(t,e),Na.fromBufferAttribute(t,n),Da.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(La,r.x),o.addScaledVector(Na,r.y),o.addScaledVector(Da,r.z),o}static isFrontFacing(t,e,n,i){return Rn.subVectors(n,e),qn.subVectors(t,e),Rn.cross(qn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Rn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;rs.subVectors(i,n),os.subVectors(r,n),Ca.subVectors(t,n);let l=rs.dot(Ca),h=os.dot(Ca);if(l<=0&&h<=0)return e.copy(n);Ia.subVectors(t,i);let c=rs.dot(Ia),u=os.dot(Ia);if(c>=0&&u<=c)return e.copy(i);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(n).addScaledVector(rs,o);Pa.subVectors(t,r);let p=rs.dot(Pa),g=os.dot(Pa);if(g>=0&&p<=g)return e.copy(r);let x=p*h-l*g;if(x<=0&&h>=0&&g<=0)return a=h/(h-g),e.copy(n).addScaledVector(os,a);let f=c*g-p*u;if(f<=0&&u-c>=0&&p-g>=0)return Wh.subVectors(r,i),a=(u-c)/(u-c+(p-g)),e.copy(i).addScaledVector(Wh,a);let m=1/(f+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(rs,o).addScaledVector(os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function Ua(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=yc(t,1),e=qe(e,0,1),n=qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ua(o,r,t+1/3),this.g=Ua(o,r,t),this.b=Ua(o,r,t-1/3)}return ie.toWorkingColorSpace(this,i),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=td[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}copyLinearToSRGB(t){return this.r=ya(t.r),this.g=ya(t.g),this.b=ya(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return ie.fromWorkingColorSpace(We.copy(this),t),Math.round(qe(We.r*255,0,255))*65536+Math.round(qe(We.g*255,0,255))*256+Math.round(qe(We.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(We.copy(this),e);let n=We.r,i=We.g,r=We.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Xe){ie.fromWorkingColorSpace(We.copy(this),t);let e=We.r,n=We.g,i=We.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(Dr);let n=Qs(gi.h,Dr.h,e),i=Qs(gi.s,Dr.s,e),r=Qs(gi.l,Dr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new bt;bt.NAMES=td;var Kf=0,fn=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=ps,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=$a,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ja&&(n.blendSrc=this.blendSrc),this.blendDst!==$a&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ih&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},yn=class extends fn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pe=new P,Ur=new jt,fe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nl,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ur.fromBufferAttribute(this,e),Ur.applyMatrix3(t),this.setXY(e,Ur.x,Ur.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array),r=he(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nl&&(t.usage=this.usage),t}};var po=class extends fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var mo=class extends fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zf=0,gn=new At,Oa=new ve,as=new P,un=new sn,Xs=new sn,ze=new P,Ce=class s extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qu(t)?mo:po)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return Oa.lookAt(t),Oa.updateMatrix(),this.applyMatrix4(Oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new be(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xs.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(un.min,Xs.min),un.expandByPoint(ze),ze.addVectors(un.max,Xs.max),un.expandByPoint(ze)):(un.expandByPoint(Xs.min),un.expandByPoint(Xs.max))}un.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)ze.fromBufferAttribute(a,h),l&&(as.fromBufferAttribute(t,h),ze.add(as)),i=Math.max(i,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new P,l[I]=new P;let h=new P,c=new P,u=new P,d=new jt,p=new jt,g=new jt,x=new P,f=new P;function m(I,X,_){h.fromBufferAttribute(n,I),c.fromBufferAttribute(n,X),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,X),g.fromBufferAttribute(r,_),c.sub(h),u.sub(h),p.sub(d),g.sub(d);let S=1/(p.x*g.y-g.x*p.y);isFinite(S)&&(x.copy(c).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(S),f.copy(u).multiplyScalar(p.x).addScaledVector(c,-g.x).multiplyScalar(S),a[I].add(x),a[X].add(x),a[_].add(x),l[I].add(f),l[X].add(f),l[_].add(f))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,X=v.length;I<X;++I){let _=v[I],S=_.start,z=_.count;for(let U=S,H=S+z;U<H;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new P,w=new P,T=new P,E=new P;function A(I){T.fromBufferAttribute(i,I),E.copy(T);let X=a[I];y.copy(X),y.sub(T.multiplyScalar(T.dot(X))).normalize(),w.crossVectors(E,X);let S=w.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,S)}for(let I=0,X=v.length;I<X;++I){let _=v[I],S=_.start,z=_.count;for(let U=S,H=S+z;U<H;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,h=new P,c=new P,u=new P;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),x=t.getX(d+1),f=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,f),c.subVectors(o,r),u.subVectors(i,r),c.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,f),a.add(c),l.add(c),h.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(f,h.x,h.y,h.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),c.subVectors(o,r),u.subVectors(i,r),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,u=a.normalized,d=new h.constructor(l.length*c),p=0,g=0;for(let x=0,f=l.length;x<f;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*c;for(let m=0;m<c;m++)d[g++]=h[p++]}return new fe(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){let d=h[c],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];c.push(p.toJSON(t.data))}c.length>0&&(i[l]=c,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let h in i){let c=i[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xh=new At,Li=new As,Or=new dn,qh=new P,zr=new P,Fr=new P,kr=new P,za=new P,Br=new P,Yh=new P,Hr=new P,ue=class extends ve{constructor(t=new Ce,e=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Br.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],u=r[l];c!==0&&(za.fromBufferAttribute(u,t),o?Br.addScaledVector(za,c):Br.addScaledVector(za.sub(e),c))}e.add(Br)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(r),Li.copy(t.ray).recast(t.near),!(Or.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Or,qh)===null||Li.origin.distanceToSquared(qh)>(t.far-t.near)**2))&&(Xh.copy(r).invert(),Li.copy(t.ray).applyMatrix4(Xh),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let f=d[g],m=o[f.materialIndex],v=Math.max(f.start,p.start),y=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let w=v,T=y;w<T;w+=3){let E=a.getX(w),A=a.getX(w+1),I=a.getX(w+2);i=Vr(this,m,t,n,h,c,u,E,A,I),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){let v=a.getX(f),y=a.getX(f+1),w=a.getX(f+2);i=Vr(this,o,t,n,h,c,u,v,y,w),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let f=d[g],m=o[f.materialIndex],v=Math.max(f.start,p.start),y=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let w=v,T=y;w<T;w+=3){let E=w,A=w+1,I=w+2;i=Vr(this,m,t,n,h,c,u,E,A,I),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){let v=f,y=f+1,w=f+2;i=Vr(this,o,t,n,h,c,u,v,y,w),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}}};function jf(s,t,e,n,i,r,o,a){let l;if(t.side===Ke?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===zn,a),l===null)return null;Hr.copy(a),Hr.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(Hr);return h<e.near||h>e.far?null:{distance:h,point:Hr.clone(),object:s}}function Vr(s,t,e,n,i,r,o,a,l,h){s.getVertexPosition(a,zr),s.getVertexPosition(l,Fr),s.getVertexPosition(h,kr);let c=jf(s,t,e,n,zr,Fr,kr,Yh);if(c){let u=new P;Fi.getBarycoord(Yh,zr,Fr,kr,u),i&&(c.uv=Fi.getInterpolatedAttribute(i,a,l,h,u,new jt)),r&&(c.uv1=Fi.getInterpolatedAttribute(r,a,l,h,u,new jt)),o&&(c.normal=Fi.getInterpolatedAttribute(o,a,l,h,u,new P),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new P,materialIndex:0};Fi.getNormal(zr,Fr,kr,d.normal),c.face=d,c.barycoord=u}return c}var sr=class s extends Ce{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new be(h,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(u,2));function g(x,f,m,v,y,w,T,E,A,I,X){let _=w/A,S=T/I,z=w/2,U=T/2,H=E/2,$=A+1,V=I+1,it=0,G=0,dt=new P;for(let pt=0;pt<V;pt++){let at=pt*S-U;for(let Jt=0;Jt<$;Jt++){let ee=Jt*_-z;dt[x]=ee*v,dt[f]=at*y,dt[m]=H,h.push(dt.x,dt.y,dt.z),dt[x]=0,dt[f]=0,dt[m]=E>0?1:-1,c.push(dt.x,dt.y,dt.z),u.push(Jt/A),u.push(1-pt/I),it+=1}}for(let pt=0;pt<I;pt++)for(let at=0;at<A;at++){let Jt=d+at+$*pt,ee=d+at+$*(pt+1),Y=d+(at+1)+$*(pt+1),nt=d+(at+1)+$*pt;l.push(Jt,ee,nt),l.push(ee,Y,nt),G+=6}a.addGroup(p,G,X),p+=G,d+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Es(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Qe(s){let t={};for(let e=0;e<s.length;e++){let n=Es(s[e]);for(let i in n)t[i]=n[i]}return t}function $f(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ed(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Jf={clone:Es,merge:Qe},Qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends fn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qf,this.fragmentShader=tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=$f(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},go=class extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xi=new P,Kh=new jt,Zh=new jt,De=class extends go{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ts*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,Kh,Zh),e.subVectors(Zh,Kh)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Js*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/h,i*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ls=-90,cs=1,zl=class extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new De(ls,cs,t,e);i.layers=this.layers,this.add(i);let r=new De(ls,cs,t,e);r.layers=this.layers,this.add(r);let o=new De(ls,cs,t,e);o.layers=this.layers,this.add(o);let a=new De(ls,cs,t,e);a.layers=this.layers,this.add(a);let l=new De(ls,cs,t,e);l.layers=this.layers,this.add(l);let h=new De(ls,cs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===co)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,c),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xo=class extends Ve{constructor(t,e,n,i,r,o,a,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:ys,super(t,e,n,i,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fl=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new xo(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:He}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new sr(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:vi});r.uniforms.tEquirect.value=e;let o=new ue(i,r),a=e.minFilter;return e.minFilter===xn&&(e.minFilter=He),new zl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Fa=new P,ep=new P,np=new Vt,jn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Fa.subVectors(n,e).cross(ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Fa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||np.getNormalMatrix(t),i=this.coplanarPoint(Fa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ni=new dn,Gr=new P,rr=class{constructor(t=new jn,e=new jn,n=new jn,i=new jn,r=new jn,o=new jn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],h=i[4],c=i[5],u=i[6],d=i[7],p=i[8],g=i[9],x=i[10],f=i[11],m=i[12],v=i[13],y=i[14],w=i[15];if(n[0].setComponents(l-r,d-h,f-p,w-m).normalize(),n[1].setComponents(l+r,d+h,f+p,w+m).normalize(),n[2].setComponents(l+o,d+c,f+g,w+v).normalize(),n[3].setComponents(l-o,d-c,f-g,w-v).normalize(),n[4].setComponents(l-a,d-u,f-x,w-y).normalize(),e===Jn)n[5].setComponents(l+a,d+u,f+x,w+y).normalize();else if(e===co)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Gr.x=i.normal.x>0?t.max.x:t.min.x,Gr.y=i.normal.y>0?t.max.y:t.min.y,Gr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function nd(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ip(s){let t=new WeakMap;function e(a,l){let h=a.array,c=a.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,h,c),a.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,h){let c=l.array,u=l.updateRanges;if(s.bindBuffer(h,a),u.length===0)s.bufferSubData(h,0,c);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];s.bufferSubData(h,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:i,remove:r,update:o}}var _o=class s extends Ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),h=a+1,c=l+1,u=t/a,d=e/l,p=[],g=[],x=[],f=[];for(let m=0;m<c;m++){let v=m*d-o;for(let y=0;y<h;y++){let w=y*u-r;g.push(w,-v,0),x.push(0,0,1),f.push(y/a),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let y=v+h*m,w=v+h*(m+1),T=v+1+h*(m+1),E=v+1+h*m;p.push(y,w,E),p.push(w,T,E)}this.setIndex(p),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rp=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hp=`#ifdef USE_AOMAP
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
#endif`,up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dp=`#ifdef USE_BATCHING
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
#endif`,fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xp=`#ifdef USE_IRIDESCENCE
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
#endif`,_p=`#ifdef USE_BUMPMAP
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ep=`#define PI 3.141592653589793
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
} // validated`,Rp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`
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
}`,Op=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xp=`#ifdef USE_GRADIENTMAP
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
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zp=`uniform bool receiveShadow;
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
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,$p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,em=`PhysicalMaterial material;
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
#endif`,nm=`struct PhysicalMaterial {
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
}`,im=`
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,am=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fm=`#if defined( USE_POINTS_UV )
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
#endif`,pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`#ifdef USE_MORPHTARGETS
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
#endif`,vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Am=`#ifdef USE_NORMALMAP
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
#endif`,Em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vm=`float getShadowMask() {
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
}`,Gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s0=`uniform sampler2D t2D;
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`#include <common>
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
}`,h0=`#if DEPTH_PACKING == 3200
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
}`,u0=`#define DISTANCE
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
}`,d0=`#define DISTANCE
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`uniform float scale;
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
}`,g0=`uniform vec3 diffuse;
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
}`,x0=`#include <common>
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
}`,v0=`#define LAMBERT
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
}`,M0=`#define MATCAP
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
}`,b0=`#define MATCAP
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
}`,w0=`#define NORMAL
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
}`,S0=`#define NORMAL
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
}`,T0=`#define PHONG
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
}`,A0=`#define PHONG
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
}`,E0=`#define STANDARD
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
}`,R0=`#define STANDARD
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
}`,C0=`#define TOON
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
}`,I0=`#define TOON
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
}`,P0=`uniform float size;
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
}`,L0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,D0=`uniform vec3 color;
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
}`,U0=`uniform float rotation;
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
}`,O0=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:sp,alphahash_pars_fragment:rp,alphamap_fragment:op,alphamap_pars_fragment:ap,alphatest_fragment:lp,alphatest_pars_fragment:cp,aomap_fragment:hp,aomap_pars_fragment:up,batching_pars_vertex:dp,batching_vertex:fp,begin_vertex:pp,beginnormal_vertex:mp,bsdfs:gp,iridescence_fragment:xp,bumpmap_pars_fragment:_p,clipping_planes_fragment:yp,clipping_planes_pars_fragment:vp,clipping_planes_pars_vertex:Mp,clipping_planes_vertex:bp,color_fragment:wp,color_pars_fragment:Sp,color_pars_vertex:Tp,color_vertex:Ap,common:Ep,cube_uv_reflection_fragment:Rp,defaultnormal_vertex:Cp,displacementmap_pars_vertex:Ip,displacementmap_vertex:Pp,emissivemap_fragment:Lp,emissivemap_pars_fragment:Np,colorspace_fragment:Dp,colorspace_pars_fragment:Up,envmap_fragment:Op,envmap_common_pars_fragment:zp,envmap_pars_fragment:Fp,envmap_pars_vertex:kp,envmap_physical_pars_fragment:jp,envmap_vertex:Bp,fog_vertex:Hp,fog_pars_vertex:Vp,fog_fragment:Gp,fog_pars_fragment:Wp,gradientmap_pars_fragment:Xp,lightmap_pars_fragment:qp,lights_lambert_fragment:Yp,lights_lambert_pars_fragment:Kp,lights_pars_begin:Zp,lights_toon_fragment:$p,lights_toon_pars_fragment:Jp,lights_phong_fragment:Qp,lights_phong_pars_fragment:tm,lights_physical_fragment:em,lights_physical_pars_fragment:nm,lights_fragment_begin:im,lights_fragment_maps:sm,lights_fragment_end:rm,logdepthbuf_fragment:om,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:lm,logdepthbuf_vertex:cm,map_fragment:hm,map_pars_fragment:um,map_particle_fragment:dm,map_particle_pars_fragment:fm,metalnessmap_fragment:pm,metalnessmap_pars_fragment:mm,morphinstance_vertex:gm,morphcolor_vertex:xm,morphnormal_vertex:_m,morphtarget_pars_vertex:ym,morphtarget_vertex:vm,normal_fragment_begin:Mm,normal_fragment_maps:bm,normal_pars_fragment:wm,normal_pars_vertex:Sm,normal_vertex:Tm,normalmap_pars_fragment:Am,clearcoat_normal_fragment_begin:Em,clearcoat_normal_fragment_maps:Rm,clearcoat_pars_fragment:Cm,iridescence_pars_fragment:Im,opaque_fragment:Pm,packing:Lm,premultiplied_alpha_fragment:Nm,project_vertex:Dm,dithering_fragment:Um,dithering_pars_fragment:Om,roughnessmap_fragment:zm,roughnessmap_pars_fragment:Fm,shadowmap_pars_fragment:km,shadowmap_pars_vertex:Bm,shadowmap_vertex:Hm,shadowmask_pars_fragment:Vm,skinbase_vertex:Gm,skinning_pars_vertex:Wm,skinning_vertex:Xm,skinnormal_vertex:qm,specularmap_fragment:Ym,specularmap_pars_fragment:Km,tonemapping_fragment:Zm,tonemapping_pars_fragment:jm,transmission_fragment:$m,transmission_pars_fragment:Jm,uv_pars_fragment:Qm,uv_pars_vertex:t0,uv_vertex:e0,worldpos_vertex:n0,background_vert:i0,background_frag:s0,backgroundCube_vert:r0,backgroundCube_frag:o0,cube_vert:a0,cube_frag:l0,depth_vert:c0,depth_frag:h0,distanceRGBA_vert:u0,distanceRGBA_frag:d0,equirect_vert:f0,equirect_frag:p0,linedashed_vert:m0,linedashed_frag:g0,meshbasic_vert:x0,meshbasic_frag:_0,meshlambert_vert:y0,meshlambert_frag:v0,meshmatcap_vert:M0,meshmatcap_frag:b0,meshnormal_vert:w0,meshnormal_frag:S0,meshphong_vert:T0,meshphong_frag:A0,meshphysical_vert:E0,meshphysical_frag:R0,meshtoon_vert:C0,meshtoon_frag:I0,points_vert:P0,points_frag:L0,shadow_vert:N0,shadow_frag:D0,sprite_vert:U0,sprite_frag:O0},ht={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},On={basic:{uniforms:Qe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Qe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new bt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Qe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Qe([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Qe([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new bt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Qe([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Qe([ht.points,ht.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Qe([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Qe([ht.common,ht.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Qe([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Qe([ht.sprite,ht.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Qe([ht.common,ht.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Qe([ht.lights,ht.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};On.physical={uniforms:Qe([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var Wr={r:0,b:0,g:0},Di=new rn,z0=new At;function F0(s,t,e,n,i,r,o){let a=new bt(0),l=r===!0?0:1,h,c,u=null,d=0,p=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,w=g(v);w===null?m(a,l):w&&w.isColor&&(m(w,1),y=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function f(v,y){let w=g(y);w&&(w.isCubeTexture||w.mapping===Fo)?(c===void 0&&(c=new ue(new sr(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Es(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Di.copy(y.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),c.material.uniforms.envMap.value=w,c.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(z0.makeRotationFromEuler(Di)),c.material.toneMapped=ie.getTransfer(w.colorSpace)!==ye,(u!==w||d!==w.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,p=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(h===void 0&&(h=new ue(new _o(2,2),new Ze({name:"BackgroundMaterial",uniforms:Es(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=w,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=ie.getTransfer(w.colorSpace)!==ye,w.matrixAutoUpdate===!0&&w.updateMatrix(),h.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,p=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function m(v,y){v.getRGB(Wr,ed(s)),n.buffers.color.setClear(Wr.r,Wr.g,Wr.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(a,l)},render:x,addToRenderList:f}}function k0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(_,S,z,U,H){let $=!1,V=u(U,z,S);r!==V&&(r=V,h(r.object)),$=p(_,U,z,H),$&&g(_,U,z,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,w(_,S,z,U),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function h(_){return s.bindVertexArray(_)}function c(_){return s.deleteVertexArray(_)}function u(_,S,z){let U=z.wireframe===!0,H=n[_.id];H===void 0&&(H={},n[_.id]=H);let $=H[S.id];$===void 0&&($={},H[S.id]=$);let V=$[U];return V===void 0&&(V=d(l()),$[U]=V),V}function d(_){let S=[],z=[],U=[];for(let H=0;H<e;H++)S[H]=0,z[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:z,attributeDivisors:U,object:_,attributes:{},index:null}}function p(_,S,z,U){let H=r.attributes,$=S.attributes,V=0,it=z.getAttributes();for(let G in it)if(it[G].location>=0){let pt=H[G],at=$[G];if(at===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(at=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(at=_.instanceColor)),pt===void 0||pt.attribute!==at||at&&pt.data!==at.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function g(_,S,z,U){let H={},$=S.attributes,V=0,it=z.getAttributes();for(let G in it)if(it[G].location>=0){let pt=$[G];pt===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(pt=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(pt=_.instanceColor));let at={};at.attribute=pt,pt&&pt.data&&(at.data=pt.data),H[G]=at,V++}r.attributes=H,r.attributesNum=V,r.index=U}function x(){let _=r.newAttributes;for(let S=0,z=_.length;S<z;S++)_[S]=0}function f(_){m(_,0)}function m(_,S){let z=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;z[_]=1,U[_]===0&&(s.enableVertexAttribArray(_),U[_]=1),H[_]!==S&&(s.vertexAttribDivisor(_,S),H[_]=S)}function v(){let _=r.newAttributes,S=r.enabledAttributes;for(let z=0,U=S.length;z<U;z++)S[z]!==_[z]&&(s.disableVertexAttribArray(z),S[z]=0)}function y(_,S,z,U,H,$,V){V===!0?s.vertexAttribIPointer(_,S,z,H,$):s.vertexAttribPointer(_,S,z,U,H,$)}function w(_,S,z,U){x();let H=U.attributes,$=z.getAttributes(),V=S.defaultAttributeValues;for(let it in $){let G=$[it];if(G.location>=0){let dt=H[it];if(dt===void 0&&(it==="instanceMatrix"&&_.instanceMatrix&&(dt=_.instanceMatrix),it==="instanceColor"&&_.instanceColor&&(dt=_.instanceColor)),dt!==void 0){let pt=dt.normalized,at=dt.itemSize,Jt=t.get(dt);if(Jt===void 0)continue;let ee=Jt.buffer,Y=Jt.type,nt=Jt.bytesPerElement,vt=Y===s.INT||Y===s.UNSIGNED_INT||dt.gpuType===uc;if(dt.isInterleavedBufferAttribute){let mt=dt.data,Et=mt.stride,It=dt.offset;if(mt.isInstancedInterleavedBuffer){for(let Gt=0;Gt<G.locationSize;Gt++)m(G.location+Gt,mt.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Gt=0;Gt<G.locationSize;Gt++)f(G.location+Gt);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let Gt=0;Gt<G.locationSize;Gt++)y(G.location+Gt,at/G.locationSize,Y,pt,Et*nt,(It+at/G.locationSize*Gt)*nt,vt)}else{if(dt.isInstancedBufferAttribute){for(let mt=0;mt<G.locationSize;mt++)m(G.location+mt,dt.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let mt=0;mt<G.locationSize;mt++)f(G.location+mt);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let mt=0;mt<G.locationSize;mt++)y(G.location+mt,at/G.locationSize,Y,pt,at*nt,at/G.locationSize*mt*nt,vt)}}else if(V!==void 0){let pt=V[it];if(pt!==void 0)switch(pt.length){case 2:s.vertexAttrib2fv(G.location,pt);break;case 3:s.vertexAttrib3fv(G.location,pt);break;case 4:s.vertexAttrib4fv(G.location,pt);break;default:s.vertexAttrib1fv(G.location,pt)}}}}v()}function T(){I();for(let _ in n){let S=n[_];for(let z in S){let U=S[z];for(let H in U)c(U[H].object),delete U[H];delete S[z]}delete n[_]}}function E(_){if(n[_.id]===void 0)return;let S=n[_.id];for(let z in S){let U=S[z];for(let H in U)c(U[H].object),delete U[H];delete S[z]}delete n[_.id]}function A(_){for(let S in n){let z=n[S];if(z[_.id]===void 0)continue;let U=z[_.id];for(let H in U)c(U[H].object),delete U[H];delete z[_.id]}}function I(){X(),o=!0,r!==i&&(r=i,h(r.object))}function X(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:X,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:f,disableUnusedAttributes:v}}function B0(s,t,e){let n;function i(h){n=h}function r(h,c){s.drawArrays(n,h,c),e.update(c,n,1)}function o(h,c,u){u!==0&&(s.drawArraysInstanced(n,h,c,u),e.update(c,n,u))}function a(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let p=0;for(let g=0;g<u;g++)p+=c[g];e.update(p,n,1)}function l(h,c,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<h.length;g++)o(h[g],c[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,h,0,c,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=c[x];for(let x=0;x<d.length;x++)e.update(g,n,d[x])}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function H0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==_n&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===mr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Qn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==In&&!I)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){let A=t.get("EXT_clip_control");A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT)}let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:w,vertexTextures:T,maxSamples:E}}function V0(s){let t=this,e=null,n=0,i=!1,r=!1,o=new jn,a=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,f=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!f)r?c(null):h();else{let v=r?0:n,y=v*4,w=m.clippingState||null;l.value=w,w=c(g,d,y,p);for(let T=0;T!==y;++T)w[T]=e[T];m.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,d,p,g){let x=u!==null?u.length:0,f=null;if(x!==0){if(f=l.value,g!==!0||f===null){let m=p+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(f===null||f.length<m)&&(f=new Float32Array(m));for(let y=0,w=p;y!==x;++y,w+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(f,w),f[w+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}function G0(s){let t=new WeakMap;function e(o,a){return a===rl?o.mapping=ys:a===ol&&(o.mapping=vs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===rl||a===ol)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new Fl(l.height);return h.fromEquirectangularTexture(s,o),t.set(o,h),o.addEventListener("dispose",i),e(h.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Rs=class extends go{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fs=4,jh=[.125,.215,.35,.446,.526,.582],ki=20,ka=new Rs,$h=new bt,Ba=null,Ha=0,Va=0,Ga=!1,Oi=(1+Math.sqrt(5))/2,hs=1/Oi,Jh=[new P(-Oi,hs,0),new P(Oi,hs,0),new P(-hs,0,Oi),new P(hs,0,Oi),new P(0,Oi,-hs),new P(0,Oi,hs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Cs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ba=this._renderer.getRenderTarget(),Ha=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ba,Ha,Va),this._renderer.xr.enabled=Ga,t.scissorTest=!1,Xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ys||t.mapping===vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ba=this._renderer.getRenderTarget(),Ha=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:He,minFilter:He,generateMipmaps:!1,type:mr,format:_n,colorSpace:Fe,depthBuffer:!1},i=Qh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=W0(r)),this._blurMaterial=X0(r,t,e)}return i}_compileMaterial(t){let e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,ka)}_sceneToCubeUV(t,e,n,i){let a=new De(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor($h),c.toneMapping=Mi,c.autoClear=!1;let p=new yn({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),g=new ue(new sr,p),x=!1,f=t.background;f?f.isColor&&(p.color.copy(f),t.background=null,x=!0):(p.color.copy($h),x=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,l[m],0),a.lookAt(h[m],0,0)):v===1?(a.up.set(0,0,l[m]),a.lookAt(0,h[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,h[m]));let y=this._cubeSize;Xr(i,v*y,m>2?y:0,y,y),c.setRenderTarget(i),x&&c.render(g,a),c.render(t,a)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=d,c.autoClear=u,t.background=f}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ys||t.mapping===vs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tu());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Xr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ka)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jh[(i-r-1)%Jh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new ue(this._lodPlanes[i],h),d=h.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ki-1),x=r/g,f=isFinite(r)?1+Math.floor(c*x):ki;f>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${ki}`);let m=[],v=0;for(let A=0;A<ki;++A){let I=A/x,X=Math.exp(-I*I/2);m.push(X),A===0?v+=X:A<f&&(v+=2*X)}for(let A=0;A<m.length;A++)m[A]=m[A]/v;d.envMap.value=t.texture,d.samples.value=f,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let w=this._sizeLods[i],T=3*w*(i>y-fs?i-y+fs:0),E=4*(this._cubeSize-w);Xr(e,T,E,3*w,2*w),l.setRenderTarget(e),l.render(u,ka)}};function W0(s){let t=[],e=[],n=[],i=s,r=s-fs+1+jh.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-fs?l=jh[o-s+fs-1]:o===0&&(l=0),n.push(l);let h=1/(a-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,g=6,x=3,f=2,m=1,v=new Float32Array(x*g*p),y=new Float32Array(f*g*p),w=new Float32Array(m*g*p);for(let E=0;E<p;E++){let A=E%3*2/3-1,I=E>2?0:-1,X=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];v.set(X,x*g*E),y.set(d,f*g*E);let _=[E,E,E,E,E,E];w.set(_,m*g*E)}let T=new Ce;T.setAttribute("position",new fe(v,x)),T.setAttribute("uv",new fe(y,f)),T.setAttribute("faceIndex",new fe(w,m)),t.push(T),i>fs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Qh(s,t,e){let n=new ti(s,t,e);return n.texture.mapping=Fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function X0(s,t,e){let n=new Float32Array(ki),i=new P(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:vc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function tu(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function eu(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function vc(){return`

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
	`}function q0(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,h=l===rl||l===ol,c=l===ys||l===vs;if(h||c){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Cs(s)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return h&&p&&p.height>0||c&&p&&i(p)?(e===null&&(e=new Cs(s)),u=h?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Y0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ro("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function K0(s,t,e,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let f=0,m=x.length;f<m;f++)t.remove(x[f])}d.removeEventListener("dispose",o),delete i[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],s.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let f=0,m=x.length;f<m;f++)t.update(x[f],s.ARRAY_BUFFER)}}function h(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let v=p.array;x=p.version;for(let y=0,w=v.length;y<w;y+=3){let T=v[y+0],E=v[y+1],A=v[y+2];d.push(T,E,E,A,A,T)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,w=v.length/3-1;y<w;y+=3){let T=y+0,E=y+1,A=y+2;d.push(T,E,E,A,A,T)}}else return;let f=new(Qu(d)?mo:po)(d,1);f.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,f)}function c(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:c}}function Z0(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){s.drawElements(n,p,r,d*o),e.update(p,n,1)}function h(d,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,d*o,g),e.update(p,n,g))}function c(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let f=0;for(let m=0;m<g;m++)f+=p[m];e.update(f,n,1)}function u(d,p,g,x){if(g===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d.length;m++)h(d[m]/o,p[m],x[m]);else{f.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let m=0;for(let v=0;v<g;v++)m+=p[v];for(let v=0;v<x.length;v++)e.update(m,n,x[v])}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function j0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function $0(s,t,e){let n=new WeakMap,i=new qt;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(a);if(d===void 0||d.count!==u){let X=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",X)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let w=a.attributes.position.count*y,T=1;w>t.maxTextureSize&&(T=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let E=new Float32Array(w*T*4*u),A=new uo(E,w,T,u);A.type=In,A.needsUpdate=!0;let I=y*4;for(let _=0;_<u;_++){let S=f[_],z=m[_],U=v[_],H=w*T*4*_;for(let $=0;$<S.count;$++){let V=$*I;p===!0&&(i.fromBufferAttribute(S,$),E[H+V+0]=i.x,E[H+V+1]=i.y,E[H+V+2]=i.z,E[H+V+3]=0),g===!0&&(i.fromBufferAttribute(z,$),E[H+V+4]=i.x,E[H+V+5]=i.y,E[H+V+6]=i.z,E[H+V+7]=0),x===!0&&(i.fromBufferAttribute(U,$),E[H+V+8]=i.x,E[H+V+9]=i.y,E[H+V+10]=i.z,E[H+V+11]=U.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new jt(w,T)},n.set(a,d),a.addEventListener("dispose",X)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<h.length;x++)p+=h[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function J0(s,t,e,n){let i=new WeakMap;function r(l){let h=n.render.frame,c=l.geometry,u=t.get(l,c);if(i.get(u)!==h&&(t.update(u),i.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==h&&(d.update(),i.set(d,h))}return u}function o(){i=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var yo=class extends Ve{constructor(t,e,n,i,r,o,a,l,h,c=ms){if(c!==ms&&c!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===ms&&(n=Bi),n===void 0&&c===bs&&(n=Ms),super(null,i,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ye,this.minFilter=l!==void 0?l:Ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},id=new Ve,nu=new yo(1,1),sd=new uo,rd=new Ol,od=new xo,iu=[],su=[],ru=new Float32Array(16),ou=new Float32Array(9),au=new Float32Array(4);function Ds(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=iu[i];if(r===void 0&&(r=new Float32Array(i),iu[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ue(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Oe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ho(s,t){let e=su[t];e===void 0&&(e=new Int32Array(t),su[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Q0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2fv(this.addr,t),Oe(e,t)}}function eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;s.uniform3fv(this.addr,t),Oe(e,t)}}function ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4fv(this.addr,t),Oe(e,t)}}function ig(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Ue(e,n))return;au.set(n),s.uniformMatrix2fv(this.addr,!1,au),Oe(e,n)}}function sg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Ue(e,n))return;ou.set(n),s.uniformMatrix3fv(this.addr,!1,ou),Oe(e,n)}}function rg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Ue(e,n))return;ru.set(n),s.uniformMatrix4fv(this.addr,!1,ru),Oe(e,n)}}function og(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2iv(this.addr,t),Oe(e,t)}}function lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3iv(this.addr,t),Oe(e,t)}}function cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4iv(this.addr,t),Oe(e,t)}}function hg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2uiv(this.addr,t),Oe(e,t)}}function dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3uiv(this.addr,t),Oe(e,t)}}function fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4uiv(this.addr,t),Oe(e,t)}}function pg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(nu.compareFunction=$u,r=nu):r=id,e.setTexture2D(t||r,i)}function mg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||rd,i)}function gg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||od,i)}function xg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||sd,i)}function _g(s){switch(s){case 5126:return Q0;case 35664:return tg;case 35665:return eg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return og;case 35667:case 35671:return ag;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return hg;case 36294:return ug;case 36295:return dg;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return xg}}function yg(s,t){s.uniform1fv(this.addr,t)}function vg(s,t){let e=Ds(t,this.size,2);s.uniform2fv(this.addr,e)}function Mg(s,t){let e=Ds(t,this.size,3);s.uniform3fv(this.addr,e)}function bg(s,t){let e=Ds(t,this.size,4);s.uniform4fv(this.addr,e)}function wg(s,t){let e=Ds(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Sg(s,t){let e=Ds(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Tg(s,t){let e=Ds(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Ag(s,t){s.uniform1iv(this.addr,t)}function Eg(s,t){s.uniform2iv(this.addr,t)}function Rg(s,t){s.uniform3iv(this.addr,t)}function Cg(s,t){s.uniform4iv(this.addr,t)}function Ig(s,t){s.uniform1uiv(this.addr,t)}function Pg(s,t){s.uniform2uiv(this.addr,t)}function Lg(s,t){s.uniform3uiv(this.addr,t)}function Ng(s,t){s.uniform4uiv(this.addr,t)}function Dg(s,t,e){let n=this.cache,i=t.length,r=Ho(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||id,r[o])}function Ug(s,t,e){let n=this.cache,i=t.length,r=Ho(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||rd,r[o])}function Og(s,t,e){let n=this.cache,i=t.length,r=Ho(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||od,r[o])}function zg(s,t,e){let n=this.cache,i=t.length,r=Ho(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||sd,r[o])}function Fg(s){switch(s){case 5126:return yg;case 35664:return vg;case 35665:return Mg;case 35666:return bg;case 35674:return wg;case 35675:return Sg;case 35676:return Tg;case 5124:case 35670:return Ag;case 35667:case 35671:return Eg;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Ig;case 36294:return Pg;case 36295:return Lg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return zg}}var kl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_g(e.type)}},Bl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fg(e.type)}},Hl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Wa=/(\w+)(\])?(\[|\.)?/g;function lu(s,t){s.seq.push(t),s.map[t.id]=t}function kg(s,t,e){let n=s.name,i=n.length;for(Wa.lastIndex=0;;){let r=Wa.exec(n),o=Wa.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===i){lu(e,h===void 0?new kl(a,s,t):new Bl(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Hl(a),lu(e,u)),e=u}}}var xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);kg(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function cu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Bg=37297,Hg=0;function Vg(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Gg(s){let t=ie.getPrimaries(ie.workingColorSpace),e=ie.getPrimaries(s),n;switch(t===e?n="":t===lo&&e===ao?n="LinearDisplayP3ToLinearSRGB":t===ao&&e===lo&&(n="LinearSRGBToLinearDisplayP3"),s){case Fe:case Bo:return[n,"LinearTransferOETF"];case Xe:case _c:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function hu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Vg(s.getShaderSource(t),o)}else return i}function Wg(s,t){let e=Gg(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Xg(s,t){let e;switch(t){case tf:e="Linear";break;case ef:e="Reinhard";break;case nf:e="Cineon";break;case cc:e="ACESFilmic";break;case rf:e="AgX";break;case of:e="Neutral";break;case sf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qr=new P;function qg(){ie.getLuminanceCoefficients(qr);let s=qr.x.toFixed(4),t=qr.y.toFixed(4),e=qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function Kg(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zg(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function js(s){return s!==""}function uu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function du(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(s){return s.replace(jg,Jg)}var $g=new Map;function Jg(s,t){let e=Ht[t];if(e===void 0){let n=$g.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Vl(e)}var Qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fu(s){return s.replace(Qg,tx)}function tx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function pu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function ex(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===zu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===lc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Zn&&(t="SHADOWMAP_TYPE_VSM"),t}function nx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ys:case vs:t="ENVMAP_TYPE_CUBE";break;case Fo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ix(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case vs:t="ENVMAP_MODE_REFRACTION";break}return t}function sx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Fu:t="ENVMAP_BLENDING_MULTIPLY";break;case Jd:t="ENVMAP_BLENDING_MIX";break;case Qd:t="ENVMAP_BLENDING_ADD";break}return t}function rx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function ox(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ex(e),h=nx(e),c=ix(e),u=sx(e),d=rx(e),p=Yg(e),g=Kg(r),x=i.createProgram(),f,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),m.length>0&&(m+=`
`)):(f=[pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),m=[pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Mi?Xg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Wg("linearToOutputTexel",e.outputColorSpace),qg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),o=Vl(o),o=uu(o,e),o=du(o,e),a=Vl(a),a=uu(a,e),a=du(a,e),o=fu(o),a=fu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",e.glslVersion===Ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=v+f+o,w=v+m+a,T=cu(i,i.VERTEX_SHADER,y),E=cu(i,i.FRAGMENT_SHADER,w);i.attachShader(x,T),i.attachShader(x,E),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(S){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(x).trim(),U=i.getShaderInfoLog(T).trim(),H=i.getShaderInfoLog(E).trim(),$=!0,V=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,T,E);else{let it=hu(i,T,"vertex"),G=hu(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+z+`
`+it+`
`+G)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(U===""||H==="")&&(V=!1);V&&(S.diagnostics={runnable:$,programLog:z,vertexShader:{log:U,prefix:f},fragmentShader:{log:H,prefix:m}})}i.deleteShader(T),i.deleteShader(E),I=new xs(i,x),X=Zg(i,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let X;this.getAttributes=function(){return X===void 0&&A(this),X};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(x,Bg)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}var ax=0,Gl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wl(t),e.set(t,n)),n}},Wl=class{constructor(t){this.id=ax++,this.code=t,this.usedTimes=0}};function lx(s,t,e,n,i,r,o){let a=new fo,l=new Gl,h=new Set,c=[],u=i.logarithmicDepthBuffer,d=i.reverseDepthBuffer,p=i.vertexTextures,g=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return h.add(_),_===0?"uv":`uv${_}`}function m(_,S,z,U,H){let $=U.fog,V=H.geometry,it=_.isMeshStandardMaterial?U.environment:null,G=(_.isMeshStandardMaterial?e:t).get(_.envMap||it),dt=G&&G.mapping===Fo?G.image.height:null,pt=x[_.type];_.precision!==null&&(g=i.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));let at=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Jt=at!==void 0?at.length:0,ee=0;V.morphAttributes.position!==void 0&&(ee=1),V.morphAttributes.normal!==void 0&&(ee=2),V.morphAttributes.color!==void 0&&(ee=3);let Y,nt,vt,mt;if(pt){let q=On[pt];Y=q.vertexShader,nt=q.fragmentShader}else Y=_.vertexShader,nt=_.fragmentShader,l.update(_),vt=l.getVertexShaderID(_),mt=l.getFragmentShaderID(_);let Et=s.getRenderTarget(),It=H.isInstancedMesh===!0,Gt=H.isBatchedMesh===!0,re=!!_.map,kt=!!_.matcap,C=!!G,ke=!!_.aoMap,Yt=!!_.lightMap,te=!!_.bumpMap,Nt=!!_.normalMap,de=!!_.displacementMap,zt=!!_.emissiveMap,R=!!_.metalnessMap,M=!!_.roughnessMap,O=_.anisotropy>0,Z=_.clearcoat>0,tt=_.dispersion>0,j=_.iridescence>0,wt=_.sheen>0,rt=_.transmission>0,ft=O&&!!_.anisotropyMap,Kt=Z&&!!_.clearcoatMap,st=Z&&!!_.clearcoatNormalMap,_t=Z&&!!_.clearcoatRoughnessMap,Lt=j&&!!_.iridescenceMap,Pt=j&&!!_.iridescenceThicknessMap,ut=wt&&!!_.sheenColorMap,Wt=wt&&!!_.sheenRoughnessMap,Dt=!!_.specularMap,le=!!_.specularColorMap,L=!!_.specularIntensityMap,gt=rt&&!!_.transmissionMap,W=rt&&!!_.thicknessMap,K=!!_.gradientMap,lt=!!_.alphaMap,ct=_.alphaTest>0,Qt=!!_.alphaHash,we=!!_.extensions,Xt=Mi;_.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(Xt=s.toneMapping);let ne={shaderID:pt,shaderType:_.type,shaderName:_.name,vertexShader:Y,fragmentShader:nt,defines:_.defines,customVertexShaderID:vt,customFragmentShaderID:mt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:Gt,batchingColor:Gt&&H._colorsTexture!==null,instancing:It,instancingColor:It&&H.instanceColor!==null,instancingMorph:It&&H.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Et===null?s.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Fe,alphaToCoverage:!!_.alphaToCoverage,map:re,matcap:kt,envMap:C,envMapMode:C&&G.mapping,envMapCubeUVHeight:dt,aoMap:ke,lightMap:Yt,bumpMap:te,normalMap:Nt,displacementMap:p&&de,emissiveMap:zt,normalMapObjectSpace:Nt&&_.normalMapType===hf,normalMapTangentSpace:Nt&&_.normalMapType===ju,metalnessMap:R,roughnessMap:M,anisotropy:O,anisotropyMap:ft,clearcoat:Z,clearcoatMap:Kt,clearcoatNormalMap:st,clearcoatRoughnessMap:_t,dispersion:tt,iridescence:j,iridescenceMap:Lt,iridescenceThicknessMap:Pt,sheen:wt,sheenColorMap:ut,sheenRoughnessMap:Wt,specularMap:Dt,specularColorMap:le,specularIntensityMap:L,transmission:rt,transmissionMap:gt,thicknessMap:W,gradientMap:K,opaque:_.transparent===!1&&_.blending===ps&&_.alphaToCoverage===!1,alphaMap:lt,alphaTest:ct,alphaHash:Qt,combine:_.combine,mapUv:re&&f(_.map.channel),aoMapUv:ke&&f(_.aoMap.channel),lightMapUv:Yt&&f(_.lightMap.channel),bumpMapUv:te&&f(_.bumpMap.channel),normalMapUv:Nt&&f(_.normalMap.channel),displacementMapUv:de&&f(_.displacementMap.channel),emissiveMapUv:zt&&f(_.emissiveMap.channel),metalnessMapUv:R&&f(_.metalnessMap.channel),roughnessMapUv:M&&f(_.roughnessMap.channel),anisotropyMapUv:ft&&f(_.anisotropyMap.channel),clearcoatMapUv:Kt&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:st&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&f(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&f(_.sheenRoughnessMap.channel),specularMapUv:Dt&&f(_.specularMap.channel),specularColorMapUv:le&&f(_.specularColorMap.channel),specularIntensityMapUv:L&&f(_.specularIntensityMap.channel),transmissionMapUv:gt&&f(_.transmissionMap.channel),thicknessMapUv:W&&f(_.thicknessMap.channel),alphaMapUv:lt&&f(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Nt||O),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!V.attributes.uv&&(re||lt),fog:!!$,useFog:_.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:H.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Jt,morphTextureStride:ee,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:Xt,decodeVideoTexture:re&&_.map.isVideoTexture===!0&&ie.getTransfer(_.map.colorSpace)===ye,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===nn,flipSided:_.side===Ke,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:we&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&_.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ne.vertexUv1s=h.has(1),ne.vertexUv2s=h.has(2),ne.vertexUv3s=h.has(3),h.clear(),ne}function v(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let z in _.defines)S.push(z),S.push(_.defines[z]);return _.isRawShaderMaterial===!1&&(y(S,_),w(S,_),S.push(s.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function y(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function w(_,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.alphaToCoverage&&a.enable(20),_.push(a.mask)}function T(_){let S=x[_.type],z;if(S){let U=On[S];z=Jf.clone(U.uniforms)}else z=_.uniforms;return z}function E(_,S){let z;for(let U=0,H=c.length;U<H;U++){let $=c[U];if($.cacheKey===S){z=$,++z.usedTimes;break}}return z===void 0&&(z=new ox(s,S,_,r),c.push(z)),z}function A(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),_.destroy()}}function I(_){l.remove(_)}function X(){l.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:T,acquireProgram:E,releaseProgram:A,releaseShaderCache:I,programs:c,dispose:X}}function cx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function hx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function mu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function gu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,p,g,x,f){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:f},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=f),t++,m}function a(u,d,p,g,x,f){let m=o(u,d,p,g,x,f);p.transmission>0?n.push(m):p.transparent===!0?i.push(m):e.push(m)}function l(u,d,p,g,x,f){let m=o(u,d,p,g,x,f);p.transmission>0?n.unshift(m):p.transparent===!0?i.unshift(m):e.unshift(m)}function h(u,d){e.length>1&&e.sort(u||hx),n.length>1&&n.sort(d||mu),i.length>1&&i.sort(d||mu)}function c(){for(let u=t,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:c,sort:h}}function ux(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new gu,s.set(n,[o])):i>=r.length?(o=new gu,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function dx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new bt};break;case"SpotLight":e={position:new P,direction:new P,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function fx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var px=0;function mx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function gx(s){let t=new dx,e=fx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new P);let i=new P,r=new At,o=new At;function a(h){let c=0,u=0,d=0;for(let X=0;X<9;X++)n.probe[X].set(0,0,0);let p=0,g=0,x=0,f=0,m=0,v=0,y=0,w=0,T=0,E=0,A=0;h.sort(mx);for(let X=0,_=h.length;X<_;X++){let S=h[X],z=S.color,U=S.intensity,H=S.distance,$=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)c+=z.r*U,u+=z.g*U,d+=z.b*U;else if(S.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(S.sh.coefficients[V],U);A++}else if(S.isDirectionalLight){let V=t.get(S);if(V.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let it=S.shadow,G=e.get(S);G.shadowIntensity=it.intensity,G.shadowBias=it.bias,G.shadowNormalBias=it.normalBias,G.shadowRadius=it.radius,G.shadowMapSize=it.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=S.shadow.matrix,v++}n.directional[p]=V,p++}else if(S.isSpotLight){let V=t.get(S);V.position.setFromMatrixPosition(S.matrixWorld),V.color.copy(z).multiplyScalar(U),V.distance=H,V.coneCos=Math.cos(S.angle),V.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),V.decay=S.decay,n.spot[x]=V;let it=S.shadow;if(S.map&&(n.spotLightMap[T]=S.map,T++,it.updateMatrices(S),S.castShadow&&E++),n.spotLightMatrix[x]=it.matrix,S.castShadow){let G=e.get(S);G.shadowIntensity=it.intensity,G.shadowBias=it.bias,G.shadowNormalBias=it.normalBias,G.shadowRadius=it.radius,G.shadowMapSize=it.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=$,w++}x++}else if(S.isRectAreaLight){let V=t.get(S);V.color.copy(z).multiplyScalar(U),V.halfWidth.set(S.width*.5,0,0),V.halfHeight.set(0,S.height*.5,0),n.rectArea[f]=V,f++}else if(S.isPointLight){let V=t.get(S);if(V.color.copy(S.color).multiplyScalar(S.intensity),V.distance=S.distance,V.decay=S.decay,S.castShadow){let it=S.shadow,G=e.get(S);G.shadowIntensity=it.intensity,G.shadowBias=it.bias,G.shadowNormalBias=it.normalBias,G.shadowRadius=it.radius,G.shadowMapSize=it.mapSize,G.shadowCameraNear=it.camera.near,G.shadowCameraFar=it.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=S.shadow.matrix,y++}n.point[g]=V,g++}else if(S.isHemisphereLight){let V=t.get(S);V.skyColor.copy(S.color).multiplyScalar(U),V.groundColor.copy(S.groundColor).multiplyScalar(U),n.hemi[m]=V,m++}}f>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==f||I.hemiLength!==m||I.numDirectionalShadows!==v||I.numPointShadows!==y||I.numSpotShadows!==w||I.numSpotMaps!==T||I.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=f,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=w+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,I.directionalLength=p,I.pointLength=g,I.spotLength=x,I.rectAreaLength=f,I.hemiLength=m,I.numDirectionalShadows=v,I.numPointShadows=y,I.numSpotShadows=w,I.numSpotMaps=T,I.numLightProbes=A,n.version=px++)}function l(h,c){let u=0,d=0,p=0,g=0,x=0,f=c.matrixWorldInverse;for(let m=0,v=h.length;m<v;m++){let y=h[m];if(y.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(f),u++}else if(y.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(f),p++}else if(y.isRectAreaLight){let w=n.rectArea[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),o.identity(),r.copy(y.matrixWorld),r.premultiply(f),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),d++}else if(y.isHemisphereLight){let w=n.hemi[x];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(f),x++}}}return{setup:a,setupView:l,state:n}}function xu(s){let t=new gx(s),e=[],n=[];function i(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function o(c){n.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function xx(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new xu(s),t.set(i,[a])):r>=o.length?(a=new xu(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var or=class extends fn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xl=class extends fn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},_x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yx=`uniform sampler2D shadow_pass;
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
}`;function vx(s,t,e){let n=new rr,i=new jt,r=new jt,o=new qt,a=new or({depthPacking:xc}),l=new Xl,h={},c=e.maxTextureSize,u={[zn]:Ke,[Ke]:zn,[nn]:nn},d=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:_x,fragmentShader:yx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ce;g.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ue(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zu;let m=this.type;this.render=function(E,A,I){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;let X=s.getRenderTarget(),_=s.getActiveCubeFace(),S=s.getActiveMipmapLevel(),z=s.state;z.setBlending(vi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let U=m!==Zn&&this.type===Zn,H=m===Zn&&this.type!==Zn;for(let $=0,V=E.length;$<V;$++){let it=E[$],G=it.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let dt=G.getFrameExtents();if(i.multiply(dt),r.copy(G.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/dt.x),i.x=r.x*dt.x,G.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/dt.y),i.y=r.y*dt.y,G.mapSize.y=r.y)),G.map===null||U===!0||H===!0){let at=this.type!==Zn?{minFilter:Ye,magFilter:Ye}:{};G.map!==null&&G.map.dispose(),G.map=new ti(i.x,i.y,at),G.map.texture.name=it.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let pt=G.getViewportCount();for(let at=0;at<pt;at++){let Jt=G.getViewport(at);o.set(r.x*Jt.x,r.y*Jt.y,r.x*Jt.z,r.y*Jt.w),z.viewport(o),G.updateMatrices(it,at),n=G.getFrustum(),w(A,I,G.camera,it,this.type)}G.isPointLightShadow!==!0&&this.type===Zn&&v(G,I),G.needsUpdate=!1}m=this.type,f.needsUpdate=!1,s.setRenderTarget(X,_,S)};function v(E,A){let I=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ti(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(A,null,I,d,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(A,null,I,p,x,null)}function y(E,A,I,X){let _=null,S=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(S!==void 0)_=S;else if(_=I.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let z=_.uuid,U=A.uuid,H=h[z];H===void 0&&(H={},h[z]=H);let $=H[U];$===void 0&&($=_.clone(),H[U]=$,A.addEventListener("dispose",T)),_=$}if(_.visible=A.visible,_.wireframe=A.wireframe,X===Zn?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:u[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let z=s.properties.get(_);z.light=I}return _}function w(E,A,I,X,_){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===Zn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let U=t.update(E),H=E.material;if(Array.isArray(H)){let $=U.groups;for(let V=0,it=$.length;V<it;V++){let G=$[V],dt=H[G.materialIndex];if(dt&&dt.visible){let pt=y(E,dt,X,_);E.onBeforeShadow(s,E,A,I,U,pt,G),s.renderBufferDirect(I,null,U,pt,E,G),E.onAfterShadow(s,E,A,I,U,pt,G)}}}else if(H.visible){let $=y(E,H,X,_);E.onBeforeShadow(s,E,A,I,U,$,null),s.renderBufferDirect(I,null,U,$,E,null),E.onAfterShadow(s,E,A,I,U,$,null)}}let z=E.children;for(let U=0,H=z.length;U<H;U++)w(z[U],A,I,X,_)}function T(E){E.target.removeEventListener("dispose",T);for(let I in h){let X=h[I],_=E.target.uuid;_ in X&&(X[_].dispose(),delete X[_])}}}var Mx={[Ja]:Qa,[tl]:il,[el]:sl,[_s]:nl,[Qa]:Ja,[il]:tl,[sl]:el,[nl]:_s};function bx(s){function t(){let L=!1,gt=new qt,W=null,K=new qt(0,0,0,0);return{setMask:function(lt){W!==lt&&!L&&(s.colorMask(lt,lt,lt,lt),W=lt)},setLocked:function(lt){L=lt},setClear:function(lt,ct,Qt,we,Xt){Xt===!0&&(lt*=we,ct*=we,Qt*=we),gt.set(lt,ct,Qt,we),K.equals(gt)===!1&&(s.clearColor(lt,ct,Qt,we),K.copy(gt))},reset:function(){L=!1,W=null,K.set(-1,0,0,0)}}}function e(){let L=!1,gt=!1,W=null,K=null,lt=null;return{setReversed:function(ct){gt=ct},setTest:function(ct){ct?vt(s.DEPTH_TEST):mt(s.DEPTH_TEST)},setMask:function(ct){W!==ct&&!L&&(s.depthMask(ct),W=ct)},setFunc:function(ct){if(gt&&(ct=Mx[ct]),K!==ct){switch(ct){case Ja:s.depthFunc(s.NEVER);break;case Qa:s.depthFunc(s.ALWAYS);break;case tl:s.depthFunc(s.LESS);break;case _s:s.depthFunc(s.LEQUAL);break;case el:s.depthFunc(s.EQUAL);break;case nl:s.depthFunc(s.GEQUAL);break;case il:s.depthFunc(s.GREATER);break;case sl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=ct}},setLocked:function(ct){L=ct},setClear:function(ct){lt!==ct&&(s.clearDepth(ct),lt=ct)},reset:function(){L=!1,W=null,K=null,lt=null}}}function n(){let L=!1,gt=null,W=null,K=null,lt=null,ct=null,Qt=null,we=null,Xt=null;return{setTest:function(ne){L||(ne?vt(s.STENCIL_TEST):mt(s.STENCIL_TEST))},setMask:function(ne){gt!==ne&&!L&&(s.stencilMask(ne),gt=ne)},setFunc:function(ne,q,J){(W!==ne||K!==q||lt!==J)&&(s.stencilFunc(ne,q,J),W=ne,K=q,lt=J)},setOp:function(ne,q,J){(ct!==ne||Qt!==q||we!==J)&&(s.stencilOp(ne,q,J),ct=ne,Qt=q,we=J)},setLocked:function(ne){L=ne},setClear:function(ne){Xt!==ne&&(s.clearStencil(ne),Xt=ne)},reset:function(){L=!1,gt=null,W=null,K=null,lt=null,ct=null,Qt=null,we=null,Xt=null}}}let i=new t,r=new e,o=new n,a=new WeakMap,l=new WeakMap,h={},c={},u=new WeakMap,d=[],p=null,g=!1,x=null,f=null,m=null,v=null,y=null,w=null,T=null,E=new bt(0,0,0),A=0,I=!1,X=null,_=null,S=null,z=null,U=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,V=0,it=s.getParameter(s.VERSION);it.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(it)[1]),$=V>=1):it.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),$=V>=2);let G=null,dt={},pt=s.getParameter(s.SCISSOR_BOX),at=s.getParameter(s.VIEWPORT),Jt=new qt().fromArray(pt),ee=new qt().fromArray(at);function Y(L,gt,W,K){let lt=new Uint8Array(4),ct=s.createTexture();s.bindTexture(L,ct),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qt=0;Qt<W;Qt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(gt,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,lt):s.texImage2D(gt+Qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,lt);return ct}let nt={};nt[s.TEXTURE_2D]=Y(s.TEXTURE_2D,s.TEXTURE_2D,1),nt[s.TEXTURE_CUBE_MAP]=Y(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[s.TEXTURE_2D_ARRAY]=Y(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),nt[s.TEXTURE_3D]=Y(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),vt(s.DEPTH_TEST),r.setFunc(_s),Yt(!1),te(bh),vt(s.CULL_FACE),C(vi);function vt(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function mt(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function Et(L,gt){return c[L]!==gt?(s.bindFramebuffer(L,gt),c[L]=gt,L===s.DRAW_FRAMEBUFFER&&(c[s.FRAMEBUFFER]=gt),L===s.FRAMEBUFFER&&(c[s.DRAW_FRAMEBUFFER]=gt),!0):!1}function It(L,gt){let W=d,K=!1;if(L){W=u.get(gt),W===void 0&&(W=[],u.set(gt,W));let lt=L.textures;if(W.length!==lt.length||W[0]!==s.COLOR_ATTACHMENT0){for(let ct=0,Qt=lt.length;ct<Qt;ct++)W[ct]=s.COLOR_ATTACHMENT0+ct;W.length=lt.length,K=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,K=!0);K&&s.drawBuffers(W)}function Gt(L){return p!==L?(s.useProgram(L),p=L,!0):!1}let re={[zi]:s.FUNC_ADD,[Ud]:s.FUNC_SUBTRACT,[Od]:s.FUNC_REVERSE_SUBTRACT};re[zd]=s.MIN,re[Fd]=s.MAX;let kt={[kd]:s.ZERO,[Bd]:s.ONE,[Hd]:s.SRC_COLOR,[ja]:s.SRC_ALPHA,[Yd]:s.SRC_ALPHA_SATURATE,[Xd]:s.DST_COLOR,[Gd]:s.DST_ALPHA,[Vd]:s.ONE_MINUS_SRC_COLOR,[$a]:s.ONE_MINUS_SRC_ALPHA,[qd]:s.ONE_MINUS_DST_COLOR,[Wd]:s.ONE_MINUS_DST_ALPHA,[Kd]:s.CONSTANT_COLOR,[Zd]:s.ONE_MINUS_CONSTANT_COLOR,[jd]:s.CONSTANT_ALPHA,[$d]:s.ONE_MINUS_CONSTANT_ALPHA};function C(L,gt,W,K,lt,ct,Qt,we,Xt,ne){if(L===vi){g===!0&&(mt(s.BLEND),g=!1);return}if(g===!1&&(vt(s.BLEND),g=!0),L!==Dd){if(L!==x||ne!==I){if((f!==zi||y!==zi)&&(s.blendEquation(s.FUNC_ADD),f=zi,y=zi),ne)switch(L){case ps:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wh:s.blendFunc(s.ONE,s.ONE);break;case Sh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Th:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case ps:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wh:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Sh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Th:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}m=null,v=null,w=null,T=null,E.set(0,0,0),A=0,x=L,I=ne}return}lt=lt||gt,ct=ct||W,Qt=Qt||K,(gt!==f||lt!==y)&&(s.blendEquationSeparate(re[gt],re[lt]),f=gt,y=lt),(W!==m||K!==v||ct!==w||Qt!==T)&&(s.blendFuncSeparate(kt[W],kt[K],kt[ct],kt[Qt]),m=W,v=K,w=ct,T=Qt),(we.equals(E)===!1||Xt!==A)&&(s.blendColor(we.r,we.g,we.b,Xt),E.copy(we),A=Xt),x=L,I=!1}function ke(L,gt){L.side===nn?mt(s.CULL_FACE):vt(s.CULL_FACE);let W=L.side===Ke;gt&&(W=!W),Yt(W),L.blending===ps&&L.transparent===!1?C(vi):C(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),i.setMask(L.colorWrite);let K=L.stencilWrite;o.setTest(K),K&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),de(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?vt(s.SAMPLE_ALPHA_TO_COVERAGE):mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(L){X!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),X=L)}function te(L){L!==Ld?(vt(s.CULL_FACE),L!==_&&(L===bh?s.cullFace(s.BACK):L===Nd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):mt(s.CULL_FACE),_=L}function Nt(L){L!==S&&($&&s.lineWidth(L),S=L)}function de(L,gt,W){L?(vt(s.POLYGON_OFFSET_FILL),(z!==gt||U!==W)&&(s.polygonOffset(gt,W),z=gt,U=W)):mt(s.POLYGON_OFFSET_FILL)}function zt(L){L?vt(s.SCISSOR_TEST):mt(s.SCISSOR_TEST)}function R(L){L===void 0&&(L=s.TEXTURE0+H-1),G!==L&&(s.activeTexture(L),G=L)}function M(L,gt,W){W===void 0&&(G===null?W=s.TEXTURE0+H-1:W=G);let K=dt[W];K===void 0&&(K={type:void 0,texture:void 0},dt[W]=K),(K.type!==L||K.texture!==gt)&&(G!==W&&(s.activeTexture(W),G=W),s.bindTexture(L,gt||nt[L]),K.type=L,K.texture=gt)}function O(){let L=dt[G];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function wt(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function rt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ft(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Kt(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function st(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _t(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Lt(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pt(L){Jt.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Jt.copy(L))}function ut(L){ee.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),ee.copy(L))}function Wt(L,gt){let W=l.get(gt);W===void 0&&(W=new WeakMap,l.set(gt,W));let K=W.get(L);K===void 0&&(K=s.getUniformBlockIndex(gt,L.name),W.set(L,K))}function Dt(L,gt){let K=l.get(gt).get(L);a.get(gt)!==K&&(s.uniformBlockBinding(gt,K,L.__bindingPointIndex),a.set(gt,K))}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},G=null,dt={},c={},u=new WeakMap,d=[],p=null,g=!1,x=null,f=null,m=null,v=null,y=null,w=null,T=null,E=new bt(0,0,0),A=0,I=!1,X=null,_=null,S=null,z=null,U=null,Jt.set(0,0,s.canvas.width,s.canvas.height),ee.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),o.reset()}return{buffers:{color:i,depth:r,stencil:o},enable:vt,disable:mt,bindFramebuffer:Et,drawBuffers:It,useProgram:Gt,setBlending:C,setMaterial:ke,setFlipSided:Yt,setCullFace:te,setLineWidth:Nt,setPolygonOffset:de,setScissorTest:zt,activeTexture:R,bindTexture:M,unbindTexture:O,compressedTexImage2D:Z,compressedTexImage3D:tt,texImage2D:_t,texImage3D:Lt,updateUBOMapping:Wt,uniformBlockBinding:Dt,texStorage2D:Kt,texStorage3D:st,texSubImage2D:j,texSubImage3D:wt,compressedTexSubImage2D:rt,compressedTexSubImage3D:ft,scissor:Pt,viewport:ut,reset:le}}function _u(s,t,e,n){let i=wx(n);switch(e){case Gu:return s*t;case Xu:return s*t;case qu:return s*t*2;case gr:return s*t/i.components*i.byteLength;case pc:return s*t/i.components*i.byteLength;case Yu:return s*t*2/i.components*i.byteLength;case mc:return s*t*2/i.components*i.byteLength;case Wu:return s*t*3/i.components*i.byteLength;case _n:return s*t*4/i.components*i.byteLength;case gc:return s*t*4/i.components*i.byteLength;case to:case eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case no:case io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ll:case hl:return Math.max(s,16)*Math.max(t,8)/4;case al:case cl:return Math.max(s,8)*Math.max(t,8)/2;case ul:case dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case gl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case _l:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Al:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case so:case Rl:case Cl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ku:case Il:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Pl:case Ll:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wx(s){switch(s){case Qn:case Bu:return{byteLength:1,components:1};case nr:case Hu:case mr:return{byteLength:2,components:1};case dc:case fc:return{byteLength:2,components:4};case Bi:case uc:case In:return{byteLength:4,components:1};case Vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Sx(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new jt,c=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return p?new OffscreenCanvas(R,M):ir("canvas")}function x(R,M,O){let Z=1,tt=zt(R);if((tt.width>O||tt.height>O)&&(Z=O/Math.max(tt.width,tt.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let j=Math.floor(Z*tt.width),wt=Math.floor(Z*tt.height);u===void 0&&(u=g(j,wt));let rt=M?g(j,wt):u;return rt.width=j,rt.height=wt,rt.getContext("2d").drawImage(R,0,0,j,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+j+"x"+wt+")."),rt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function f(R){return R.generateMipmaps&&R.minFilter!==Ye&&R.minFilter!==He}function m(R){s.generateMipmap(R)}function v(R,M,O,Z,tt=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=M;if(M===s.RED&&(O===s.FLOAT&&(j=s.R32F),O===s.HALF_FLOAT&&(j=s.R16F),O===s.UNSIGNED_BYTE&&(j=s.R8)),M===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(j=s.R8UI),O===s.UNSIGNED_SHORT&&(j=s.R16UI),O===s.UNSIGNED_INT&&(j=s.R32UI),O===s.BYTE&&(j=s.R8I),O===s.SHORT&&(j=s.R16I),O===s.INT&&(j=s.R32I)),M===s.RG&&(O===s.FLOAT&&(j=s.RG32F),O===s.HALF_FLOAT&&(j=s.RG16F),O===s.UNSIGNED_BYTE&&(j=s.RG8)),M===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(j=s.RG8UI),O===s.UNSIGNED_SHORT&&(j=s.RG16UI),O===s.UNSIGNED_INT&&(j=s.RG32UI),O===s.BYTE&&(j=s.RG8I),O===s.SHORT&&(j=s.RG16I),O===s.INT&&(j=s.RG32I)),M===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(j=s.RGB8UI),O===s.UNSIGNED_SHORT&&(j=s.RGB16UI),O===s.UNSIGNED_INT&&(j=s.RGB32UI),O===s.BYTE&&(j=s.RGB8I),O===s.SHORT&&(j=s.RGB16I),O===s.INT&&(j=s.RGB32I)),M===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),O===s.UNSIGNED_INT&&(j=s.RGBA32UI),O===s.BYTE&&(j=s.RGBA8I),O===s.SHORT&&(j=s.RGBA16I),O===s.INT&&(j=s.RGBA32I)),M===s.RGB&&O===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),M===s.RGBA){let wt=tt?oo:ie.getTransfer(Z);O===s.FLOAT&&(j=s.RGBA32F),O===s.HALF_FLOAT&&(j=s.RGBA16F),O===s.UNSIGNED_BYTE&&(j=wt===ye?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function y(R,M){let O;return R?M===null||M===Bi||M===Ms?O=s.DEPTH24_STENCIL8:M===In?O=s.DEPTH32F_STENCIL8:M===nr&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Bi||M===Ms?O=s.DEPTH_COMPONENT24:M===In?O=s.DEPTH_COMPONENT32F:M===nr&&(O=s.DEPTH_COMPONENT16),O}function w(R,M){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ye&&R.minFilter!==He?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function T(R){let M=R.target;M.removeEventListener("dispose",T),A(M),M.isVideoTexture&&c.delete(M)}function E(R){let M=R.target;M.removeEventListener("dispose",E),X(M)}function A(R){let M=n.get(R);if(M.__webglInit===void 0)return;let O=R.source,Z=d.get(O);if(Z){let tt=Z[M.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&I(R),Object.keys(Z).length===0&&d.delete(O)}n.remove(R)}function I(R){let M=n.get(R);s.deleteTexture(M.__webglTexture);let O=R.source,Z=d.get(O);delete Z[M.__cacheKey],o.memory.textures--}function X(R){let M=n.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let tt=0;tt<M.__webglFramebuffer[Z].length;tt++)s.deleteFramebuffer(M.__webglFramebuffer[Z][tt]);else s.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)s.deleteFramebuffer(M.__webglFramebuffer[Z]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let O=R.textures;for(let Z=0,tt=O.length;Z<tt;Z++){let j=n.get(O[Z]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(O[Z])}n.remove(R)}let _=0;function S(){_=0}function z(){let R=_;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),_+=1,R}function U(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function H(R,M){let O=n.get(R);if(R.isVideoTexture&&Nt(R),R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){let Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(O,R,M);return}}e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+M)}function $(R,M){let O=n.get(R);if(R.version>0&&O.__version!==R.version){ee(O,R,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+M)}function V(R,M){let O=n.get(R);if(R.version>0&&O.__version!==R.version){ee(O,R,M);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+M)}function it(R,M){let O=n.get(R);if(R.version>0&&O.__version!==R.version){Y(O,R,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+M)}let G={[Fn]:s.REPEAT,[$n]:s.CLAMP_TO_EDGE,[er]:s.MIRRORED_REPEAT},dt={[Ye]:s.NEAREST,[hc]:s.NEAREST_MIPMAP_NEAREST,[ds]:s.NEAREST_MIPMAP_LINEAR,[He]:s.LINEAR,[$s]:s.LINEAR_MIPMAP_NEAREST,[xn]:s.LINEAR_MIPMAP_LINEAR},pt={[uf]:s.NEVER,[xf]:s.ALWAYS,[df]:s.LESS,[$u]:s.LEQUAL,[ff]:s.EQUAL,[gf]:s.GEQUAL,[pf]:s.GREATER,[mf]:s.NOTEQUAL};function at(R,M){if(M.type===In&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===He||M.magFilter===$s||M.magFilter===ds||M.magFilter===xn||M.minFilter===He||M.minFilter===$s||M.minFilter===ds||M.minFilter===xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,G[M.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,G[M.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,G[M.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,dt[M.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,dt[M.minFilter]),M.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,pt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ye||M.minFilter!==ds&&M.minFilter!==xn||M.type===In&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Jt(R,M){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",T));let Z=M.source,tt=d.get(Z);tt===void 0&&(tt={},d.set(Z,tt));let j=U(M);if(j!==R.__cacheKey){tt[j]===void 0&&(tt[j]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,O=!0),tt[j].usedTimes++;let wt=tt[R.__cacheKey];wt!==void 0&&(tt[R.__cacheKey].usedTimes--,wt.usedTimes===0&&I(M)),R.__cacheKey=j,R.__webglTexture=tt[j].texture}return O}function ee(R,M,O){let Z=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=s.TEXTURE_3D);let tt=Jt(R,M),j=M.source;e.bindTexture(Z,R.__webglTexture,s.TEXTURE0+O);let wt=n.get(j);if(j.version!==wt.__version||tt===!0){e.activeTexture(s.TEXTURE0+O);let rt=ie.getPrimaries(ie.workingColorSpace),ft=M.colorSpace===_i?null:ie.getPrimaries(M.colorSpace),Kt=M.colorSpace===_i||rt===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let st=x(M.image,!1,i.maxTextureSize);st=de(M,st);let _t=r.convert(M.format,M.colorSpace),Lt=r.convert(M.type),Pt=v(M.internalFormat,_t,Lt,M.colorSpace,M.isVideoTexture);at(Z,M);let ut,Wt=M.mipmaps,Dt=M.isVideoTexture!==!0,le=wt.__version===void 0||tt===!0,L=j.dataReady,gt=w(M,st);if(M.isDepthTexture)Pt=y(M.format===bs,M.type),le&&(Dt?e.texStorage2D(s.TEXTURE_2D,1,Pt,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,Pt,st.width,st.height,0,_t,Lt,null));else if(M.isDataTexture)if(Wt.length>0){Dt&&le&&e.texStorage2D(s.TEXTURE_2D,gt,Pt,Wt[0].width,Wt[0].height);for(let W=0,K=Wt.length;W<K;W++)ut=Wt[W],Dt?L&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,ut.width,ut.height,_t,Lt,ut.data):e.texImage2D(s.TEXTURE_2D,W,Pt,ut.width,ut.height,0,_t,Lt,ut.data);M.generateMipmaps=!1}else Dt?(le&&e.texStorage2D(s.TEXTURE_2D,gt,Pt,st.width,st.height),L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,st.width,st.height,_t,Lt,st.data)):e.texImage2D(s.TEXTURE_2D,0,Pt,st.width,st.height,0,_t,Lt,st.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Dt&&le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,Pt,Wt[0].width,Wt[0].height,st.depth);for(let W=0,K=Wt.length;W<K;W++)if(ut=Wt[W],M.format!==_n)if(_t!==null)if(Dt){if(L)if(M.layerUpdates.size>0){let lt=_u(ut.width,ut.height,M.format,M.type);for(let ct of M.layerUpdates){let Qt=ut.data.subarray(ct*lt/ut.data.BYTES_PER_ELEMENT,(ct+1)*lt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,ct,ut.width,ut.height,1,_t,Qt,0,0)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,ut.width,ut.height,st.depth,_t,ut.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,Pt,ut.width,ut.height,st.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?L&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,ut.width,ut.height,st.depth,_t,Lt,ut.data):e.texImage3D(s.TEXTURE_2D_ARRAY,W,Pt,ut.width,ut.height,st.depth,0,_t,Lt,ut.data)}else{Dt&&le&&e.texStorage2D(s.TEXTURE_2D,gt,Pt,Wt[0].width,Wt[0].height);for(let W=0,K=Wt.length;W<K;W++)ut=Wt[W],M.format!==_n?_t!==null?Dt?L&&e.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,ut.width,ut.height,_t,ut.data):e.compressedTexImage2D(s.TEXTURE_2D,W,Pt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?L&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,ut.width,ut.height,_t,Lt,ut.data):e.texImage2D(s.TEXTURE_2D,W,Pt,ut.width,ut.height,0,_t,Lt,ut.data)}else if(M.isDataArrayTexture)if(Dt){if(le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,Pt,st.width,st.height,st.depth),L)if(M.layerUpdates.size>0){let W=_u(st.width,st.height,M.format,M.type);for(let K of M.layerUpdates){let lt=st.data.subarray(K*W/st.data.BYTES_PER_ELEMENT,(K+1)*W/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,st.width,st.height,1,_t,Lt,lt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,_t,Lt,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Pt,st.width,st.height,st.depth,0,_t,Lt,st.data);else if(M.isData3DTexture)Dt?(le&&e.texStorage3D(s.TEXTURE_3D,gt,Pt,st.width,st.height,st.depth),L&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,_t,Lt,st.data)):e.texImage3D(s.TEXTURE_3D,0,Pt,st.width,st.height,st.depth,0,_t,Lt,st.data);else if(M.isFramebufferTexture){if(le)if(Dt)e.texStorage2D(s.TEXTURE_2D,gt,Pt,st.width,st.height);else{let W=st.width,K=st.height;for(let lt=0;lt<gt;lt++)e.texImage2D(s.TEXTURE_2D,lt,Pt,W,K,0,_t,Lt,null),W>>=1,K>>=1}}else if(Wt.length>0){if(Dt&&le){let W=zt(Wt[0]);e.texStorage2D(s.TEXTURE_2D,gt,Pt,W.width,W.height)}for(let W=0,K=Wt.length;W<K;W++)ut=Wt[W],Dt?L&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,_t,Lt,ut):e.texImage2D(s.TEXTURE_2D,W,Pt,_t,Lt,ut);M.generateMipmaps=!1}else if(Dt){if(le){let W=zt(st);e.texStorage2D(s.TEXTURE_2D,gt,Pt,W.width,W.height)}L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,Lt,st)}else e.texImage2D(s.TEXTURE_2D,0,Pt,_t,Lt,st);f(M)&&m(Z),wt.__version=j.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Y(R,M,O){if(M.image.length!==6)return;let Z=Jt(R,M),tt=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+O);let j=n.get(tt);if(tt.version!==j.__version||Z===!0){e.activeTexture(s.TEXTURE0+O);let wt=ie.getPrimaries(ie.workingColorSpace),rt=M.colorSpace===_i?null:ie.getPrimaries(M.colorSpace),ft=M.colorSpace===_i||wt===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Kt=M.isCompressedTexture||M.image[0].isCompressedTexture,st=M.image[0]&&M.image[0].isDataTexture,_t=[];for(let K=0;K<6;K++)!Kt&&!st?_t[K]=x(M.image[K],!0,i.maxCubemapSize):_t[K]=st?M.image[K].image:M.image[K],_t[K]=de(M,_t[K]);let Lt=_t[0],Pt=r.convert(M.format,M.colorSpace),ut=r.convert(M.type),Wt=v(M.internalFormat,Pt,ut,M.colorSpace),Dt=M.isVideoTexture!==!0,le=j.__version===void 0||Z===!0,L=tt.dataReady,gt=w(M,Lt);at(s.TEXTURE_CUBE_MAP,M);let W;if(Kt){Dt&&le&&e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,Wt,Lt.width,Lt.height);for(let K=0;K<6;K++){W=_t[K].mipmaps;for(let lt=0;lt<W.length;lt++){let ct=W[lt];M.format!==_n?Pt!==null?Dt?L&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt,0,0,ct.width,ct.height,Pt,ct.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt,Wt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt,0,0,ct.width,ct.height,Pt,ut,ct.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt,Wt,ct.width,ct.height,0,Pt,ut,ct.data)}}}else{if(W=M.mipmaps,Dt&&le){W.length>0&&gt++;let K=zt(_t[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,Wt,K.width,K.height)}for(let K=0;K<6;K++)if(st){Dt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,_t[K].width,_t[K].height,Pt,ut,_t[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Wt,_t[K].width,_t[K].height,0,Pt,ut,_t[K].data);for(let lt=0;lt<W.length;lt++){let Qt=W[lt].image[K].image;Dt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt+1,0,0,Qt.width,Qt.height,Pt,ut,Qt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt+1,Wt,Qt.width,Qt.height,0,Pt,ut,Qt.data)}}else{Dt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Pt,ut,_t[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Wt,Pt,ut,_t[K]);for(let lt=0;lt<W.length;lt++){let ct=W[lt];Dt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt+1,0,0,Pt,ut,ct.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt+1,Wt,Pt,ut,ct.image[K])}}}f(M)&&m(s.TEXTURE_CUBE_MAP),j.__version=tt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function nt(R,M,O,Z,tt,j){let wt=r.convert(O.format,O.colorSpace),rt=r.convert(O.type),ft=v(O.internalFormat,wt,rt,O.colorSpace);if(!n.get(M).__hasExternalTextures){let st=Math.max(1,M.width>>j),_t=Math.max(1,M.height>>j);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,j,ft,st,_t,M.depth,0,wt,rt,null):e.texImage2D(tt,j,ft,st,_t,0,wt,rt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),te(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,tt,n.get(O).__webglTexture,0,Yt(M)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,tt,n.get(O).__webglTexture,j),e.bindFramebuffer(s.FRAMEBUFFER,null)}function vt(R,M,O){if(s.bindRenderbuffer(s.RENDERBUFFER,R),M.depthBuffer){let Z=M.depthTexture,tt=Z&&Z.isDepthTexture?Z.type:null,j=y(M.stencilBuffer,tt),wt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=Yt(M);te(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,rt,j,M.width,M.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,j,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,j,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,wt,s.RENDERBUFFER,R)}else{let Z=M.textures;for(let tt=0;tt<Z.length;tt++){let j=Z[tt],wt=r.convert(j.format,j.colorSpace),rt=r.convert(j.type),ft=v(j.internalFormat,wt,rt,j.colorSpace),Kt=Yt(M);O&&te(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Kt,ft,M.width,M.height):te(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Kt,ft,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ft,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function mt(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),H(M.depthTexture,0);let Z=n.get(M.depthTexture).__webglTexture,tt=Yt(M);if(M.depthTexture.format===ms)te(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(M.depthTexture.format===bs)te(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Et(R){let M=n.get(R),O=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let Z=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){let tt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",tt)};Z.addEventListener("dispose",tt),M.__depthDisposeCallback=tt}M.__boundDepthTexture=Z}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");mt(M.__webglFramebuffer,R)}else if(O){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=s.createRenderbuffer(),vt(M.__webglDepthbuffer[Z],R,!1);else{let tt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,j)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),vt(M.__webglDepthbuffer,R,!1);else{let Z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function It(R,M,O){let Z=n.get(R);M!==void 0&&nt(Z.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&Et(R)}function Gt(R){let M=R.texture,O=n.get(R),Z=n.get(M);R.addEventListener("dispose",E);let tt=R.textures,j=R.isWebGLCubeRenderTarget===!0,wt=tt.length>1;if(wt||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=M.version,o.memory.textures++),j){O.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[rt]=[];for(let ft=0;ft<M.mipmaps.length;ft++)O.__webglFramebuffer[rt][ft]=s.createFramebuffer()}else O.__webglFramebuffer[rt]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let rt=0;rt<M.mipmaps.length;rt++)O.__webglFramebuffer[rt]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(wt)for(let rt=0,ft=tt.length;rt<ft;rt++){let Kt=n.get(tt[rt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&te(R)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let rt=0;rt<tt.length;rt++){let ft=tt[rt];O.__webglColorRenderbuffer[rt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[rt]);let Kt=r.convert(ft.format,ft.colorSpace),st=r.convert(ft.type),_t=v(ft.internalFormat,Kt,st,ft.colorSpace,R.isXRRenderTarget===!0),Lt=Yt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt,_t,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,O.__webglColorRenderbuffer[rt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),vt(O.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),at(s.TEXTURE_CUBE_MAP,M);for(let rt=0;rt<6;rt++)if(M.mipmaps&&M.mipmaps.length>0)for(let ft=0;ft<M.mipmaps.length;ft++)nt(O.__webglFramebuffer[rt][ft],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft);else nt(O.__webglFramebuffer[rt],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);f(M)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let rt=0,ft=tt.length;rt<ft;rt++){let Kt=tt[rt],st=n.get(Kt);e.bindTexture(s.TEXTURE_2D,st.__webglTexture),at(s.TEXTURE_2D,Kt),nt(O.__webglFramebuffer,R,Kt,s.COLOR_ATTACHMENT0+rt,s.TEXTURE_2D,0),f(Kt)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let rt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(rt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(rt,Z.__webglTexture),at(rt,M),M.mipmaps&&M.mipmaps.length>0)for(let ft=0;ft<M.mipmaps.length;ft++)nt(O.__webglFramebuffer[ft],R,M,s.COLOR_ATTACHMENT0,rt,ft);else nt(O.__webglFramebuffer,R,M,s.COLOR_ATTACHMENT0,rt,0);f(M)&&m(rt),e.unbindTexture()}R.depthBuffer&&Et(R)}function re(R){let M=R.textures;for(let O=0,Z=M.length;O<Z;O++){let tt=M[O];if(f(tt)){let j=R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,wt=n.get(tt).__webglTexture;e.bindTexture(j,wt),m(j),e.unbindTexture()}}}let kt=[],C=[];function ke(R){if(R.samples>0){if(te(R)===!1){let M=R.textures,O=R.width,Z=R.height,tt=s.COLOR_BUFFER_BIT,j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=n.get(R),rt=M.length>1;if(rt)for(let ft=0;ft<M.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let ft=0;ft<M.length;ft++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),rt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[ft]);let Kt=n.get(M[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Kt,0)}s.blitFramebuffer(0,0,O,Z,0,0,O,Z,tt,s.NEAREST),l===!0&&(kt.length=0,C.length=0,kt.push(s.COLOR_ATTACHMENT0+ft),R.depthBuffer&&R.resolveDepthBuffer===!1&&(kt.push(j),C.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,C)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),rt)for(let ft=0;ft<M.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,wt.__webglColorRenderbuffer[ft]);let Kt=n.get(M[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,Kt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let M=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Yt(R){return Math.min(i.maxSamples,R.samples)}function te(R){let M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Nt(R){let M=o.render.frame;c.get(R)!==M&&(c.set(R,M),R.update())}function de(R,M){let O=R.colorSpace,Z=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==Fe&&O!==_i&&(ie.getTransfer(O)===ye?(Z!==_n||tt!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function zt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=z,this.resetTextureUnits=S,this.setTexture2D=H,this.setTexture2DArray=$,this.setTexture3D=V,this.setTextureCube=it,this.rebindTextures=It,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=te}function Tx(s,t){function e(n,i=_i){let r,o=ie.getTransfer(i);if(n===Qn)return s.UNSIGNED_BYTE;if(n===dc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===fc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Vu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Bu)return s.BYTE;if(n===Hu)return s.SHORT;if(n===nr)return s.UNSIGNED_SHORT;if(n===uc)return s.INT;if(n===Bi)return s.UNSIGNED_INT;if(n===In)return s.FLOAT;if(n===mr)return s.HALF_FLOAT;if(n===Gu)return s.ALPHA;if(n===Wu)return s.RGB;if(n===_n)return s.RGBA;if(n===Xu)return s.LUMINANCE;if(n===qu)return s.LUMINANCE_ALPHA;if(n===ms)return s.DEPTH_COMPONENT;if(n===bs)return s.DEPTH_STENCIL;if(n===gr)return s.RED;if(n===pc)return s.RED_INTEGER;if(n===Yu)return s.RG;if(n===mc)return s.RG_INTEGER;if(n===gc)return s.RGBA_INTEGER;if(n===to||n===eo||n===no||n===io)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===to)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===to)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===al||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===dl||n===fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===dl)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pl||n===ml||n===gl||n===xl||n===_l||n===yl||n===vl||n===Ml||n===bl||n===wl||n===Sl||n===Tl||n===Al||n===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ml)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===so||n===Rl||n===Cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===so)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ku||n===Il||n===Pl||n===Ll)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===so)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var ql=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},tn=class extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ax={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,n),m=this._getHandJoint(h,x);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,g=.005;h.inputState.pinching&&d>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ax)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ex=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rx=`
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

}`,Yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Ve,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ze({vertexShader:Ex,fragmentShader:Rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new _o(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kl=class extends bi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,d=null,p=null,g=null,x=new Yl,f=e.getContextAttributes(),m=null,v=null,y=[],w=[],T=new jt,E=null,A=new De;A.layers.enable(1),A.viewport=new qt;let I=new De;I.layers.enable(2),I.viewport=new qt;let X=[A,I],_=new ql;_.layers.enable(1),_.layers.enable(2);let S=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let nt=y[Y];return nt===void 0&&(nt=new tr,y[Y]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Y){let nt=y[Y];return nt===void 0&&(nt=new tr,y[Y]=nt),nt.getGripSpace()},this.getHand=function(Y){let nt=y[Y];return nt===void 0&&(nt=new tr,y[Y]=nt),nt.getHandSpace()};function U(Y){let nt=w.indexOf(Y.inputSource);if(nt===-1)return;let vt=y[nt];vt!==void 0&&(vt.update(Y.inputSource,Y.frame,h||o),vt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",$);for(let Y=0;Y<y.length;Y++){let nt=w[Y];nt!==null&&(w[Y]=null,y[Y].disconnect(nt))}S=null,z=null,x.reset(),t.setRenderTarget(m),p=null,d=null,u=null,i=null,v=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",H),i.addEventListener("inputsourceschange",$),f.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),i.renderState.layers===void 0){let nt={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new ti(p.framebufferWidth,p.framebufferHeight,{format:_n,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}else{let nt=null,vt=null,mt=null;f.depth&&(mt=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=f.stencil?bs:ms,vt=f.stencil?Ms:Bi);let Et={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Et),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new ti(d.textureWidth,d.textureHeight,{format:_n,type:Qn,depthTexture:new yo(d.textureWidth,d.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await i.requestReferenceSpace(a),ee.setContext(i),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(Y){for(let nt=0;nt<Y.removed.length;nt++){let vt=Y.removed[nt],mt=w.indexOf(vt);mt>=0&&(w[mt]=null,y[mt].disconnect(vt))}for(let nt=0;nt<Y.added.length;nt++){let vt=Y.added[nt],mt=w.indexOf(vt);if(mt===-1){for(let It=0;It<y.length;It++)if(It>=w.length){w.push(vt),mt=It;break}else if(w[It]===null){w[It]=vt,mt=It;break}if(mt===-1)break}let Et=y[mt];Et&&Et.connect(vt)}}let V=new P,it=new P;function G(Y,nt,vt){V.setFromMatrixPosition(nt.matrixWorld),it.setFromMatrixPosition(vt.matrixWorld);let mt=V.distanceTo(it),Et=nt.projectionMatrix.elements,It=vt.projectionMatrix.elements,Gt=Et[14]/(Et[10]-1),re=Et[14]/(Et[10]+1),kt=(Et[9]+1)/Et[5],C=(Et[9]-1)/Et[5],ke=(Et[8]-1)/Et[0],Yt=(It[8]+1)/It[0],te=Gt*ke,Nt=Gt*Yt,de=mt/(-ke+Yt),zt=de*-ke;if(nt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(zt),Y.translateZ(de),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Et[10]===-1)Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let R=Gt+de,M=re+de,O=te-zt,Z=Nt+(mt-zt),tt=kt*re/M*R,j=C*re/M*R;Y.projectionMatrix.makePerspective(O,Z,tt,j,R,M),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function dt(Y,nt){nt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(nt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let nt=Y.near,vt=Y.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(vt=x.depthFar)),_.near=I.near=A.near=nt,_.far=I.far=A.far=vt,(S!==_.near||z!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),S=_.near,z=_.far);let mt=Y.parent,Et=_.cameras;dt(_,mt);for(let It=0;It<Et.length;It++)dt(Et[It],mt);Et.length===2?G(_,A,I):_.projectionMatrix.copy(A.projectionMatrix),pt(Y,_,mt)};function pt(Y,nt,vt){vt===null?Y.matrix.copy(nt.matrixWorld):(Y.matrix.copy(vt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(nt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ts*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let at=null;function Jt(Y,nt){if(c=nt.getViewerPose(h||o),g=nt,c!==null){let vt=c.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let mt=!1;vt.length!==_.cameras.length&&(_.cameras.length=0,mt=!0);for(let It=0;It<vt.length;It++){let Gt=vt[It],re=null;if(p!==null)re=p.getViewport(Gt);else{let C=u.getViewSubImage(d,Gt);re=C.viewport,It===0&&(t.setRenderTargetTextures(v,C.colorTexture,d.ignoreDepthValues?void 0:C.depthStencilTexture),t.setRenderTarget(v))}let kt=X[It];kt===void 0&&(kt=new De,kt.layers.enable(It),kt.viewport=new qt,X[It]=kt),kt.matrix.fromArray(Gt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Gt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(re.x,re.y,re.width,re.height),It===0&&(_.matrix.copy(kt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),mt===!0&&_.cameras.push(kt)}let Et=i.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let It=u.getDepthInformation(vt[0]);It&&It.isValid&&It.texture&&x.init(t,It,i.renderState)}}for(let vt=0;vt<y.length;vt++){let mt=w[vt],Et=y[vt];mt!==null&&Et!==void 0&&Et.update(mt,nt,h||o)}at&&at(Y,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let ee=new nd;ee.setAnimationLoop(Jt),this.setAnimationLoop=function(Y){at=Y},this.dispose=function(){}}},Ui=new rn,Cx=new At;function Ix(s,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,ed(s)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function i(f,m,v,y,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),c(f,m)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,w)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),x(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?l(f,m,v,y):m.isSpriteMaterial?h(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Ke&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Ke&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let v=t.get(m),y=v.envMap,w=v.envMapRotation;y&&(f.envMap.value=y,Ui.copy(w),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),f.envMapRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(Ui)),f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,v,y){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*v,f.scale.value=y*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,v){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ke&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function x(f,m){let v=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Px(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let w=y.program;n.uniformBlockBinding(v,w)}function h(v,y){let w=i[v.id];w===void 0&&(g(v),w=c(v),i[v.id]=w,v.addEventListener("dispose",f));let T=y.program;n.updateUBOMapping(v,T);let E=t.render.frame;r[v.id]!==E&&(d(v),r[v.id]=E)}function c(v){let y=u();v.__bindingPointIndex=y;let w=s.createBuffer(),T=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,T,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,w),w}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=i[v.id],w=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let E=0,A=w.length;E<A;E++){let I=Array.isArray(w[E])?w[E]:[w[E]];for(let X=0,_=I.length;X<_;X++){let S=I[X];if(p(S,E,X,T)===!0){let z=S.__offset,U=Array.isArray(S.value)?S.value:[S.value],H=0;for(let $=0;$<U.length;$++){let V=U[$],it=x(V);typeof V=="number"||typeof V=="boolean"?(S.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,z+H,S.__data)):V.isMatrix3?(S.__data[0]=V.elements[0],S.__data[1]=V.elements[1],S.__data[2]=V.elements[2],S.__data[3]=0,S.__data[4]=V.elements[3],S.__data[5]=V.elements[4],S.__data[6]=V.elements[5],S.__data[7]=0,S.__data[8]=V.elements[6],S.__data[9]=V.elements[7],S.__data[10]=V.elements[8],S.__data[11]=0):(V.toArray(S.__data,H),H+=it.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,S.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(v,y,w,T){let E=v.value,A=y+"_"+w;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{let I=T[A];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return T[A]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(v){let y=v.uniforms,w=0,T=16;for(let A=0,I=y.length;A<I;A++){let X=Array.isArray(y[A])?y[A]:[y[A]];for(let _=0,S=X.length;_<S;_++){let z=X[_],U=Array.isArray(z.value)?z.value:[z.value];for(let H=0,$=U.length;H<$;H++){let V=U[H],it=x(V),G=w%T,dt=G%it.boundary,pt=G+dt;w+=dt,pt!==0&&T-pt<it.storage&&(w+=T-pt),z.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=w,w+=it.storage}}}let E=w%T;return E>0&&(w+=T-E),v.__size=w,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function f(v){let y=v.target;y.removeEventListener("dispose",f);let w=o.indexOf(y.__bindingPointIndex);o.splice(w,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:h,dispose:m}}var vo=class{constructor(t={}){let{canvas:e=Df(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),g=new Int32Array(4),x=null,f=null,m=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xe,this.toneMapping=Mi,this.toneMappingExposure=1;let y=this,w=!1,T=0,E=0,A=null,I=-1,X=null,_=new qt,S=new qt,z=null,U=new bt(0),H=0,$=e.width,V=e.height,it=1,G=null,dt=null,pt=new qt(0,0,$,V),at=new qt(0,0,$,V),Jt=!1,ee=new rr,Y=!1,nt=!1,vt=new At,mt=new At,Et=new P,It=new qt,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function kt(){return A===null?it:1}let C=n;function ke(b,N){return e.getContext(b,N)}try{let b={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ac}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),C===null){let N="webgl2";if(C=ke(N,b),C===null)throw ke(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Yt,te,Nt,de,zt,R,M,O,Z,tt,j,wt,rt,ft,Kt,st,_t,Lt,Pt,ut,Wt,Dt,le,L;function gt(){Yt=new Y0(C),Yt.init(),Dt=new Tx(C,Yt),te=new H0(C,Yt,t,Dt),Nt=new bx(C),te.reverseDepthBuffer&&Nt.buffers.depth.setReversed(!0),de=new j0(C),zt=new cx,R=new Sx(C,Yt,Nt,zt,te,Dt,de),M=new G0(y),O=new q0(y),Z=new ip(C),le=new k0(C,Z),tt=new K0(C,Z,de,le),j=new J0(C,tt,Z,de),Pt=new $0(C,te,R),st=new V0(zt),wt=new lx(y,M,O,Yt,te,le,st),rt=new Ix(y,zt),ft=new ux,Kt=new xx(Yt),Lt=new F0(y,M,O,Nt,j,d,l),_t=new vx(y,j,te),L=new Px(C,de,te,Nt),ut=new B0(C,Yt,de),Wt=new Z0(C,Yt,de),de.programs=wt.programs,y.capabilities=te,y.extensions=Yt,y.properties=zt,y.renderLists=ft,y.shadowMap=_t,y.state=Nt,y.info=de}gt();let W=new Kl(y,C);this.xr=W,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let b=Yt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Yt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(b){b!==void 0&&(it=b,this.setSize($,V,!1))},this.getSize=function(b){return b.set($,V)},this.setSize=function(b,N,k=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=b,V=N,e.width=Math.floor(b*it),e.height=Math.floor(N*it),k===!0&&(e.style.width=b+"px",e.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set($*it,V*it).floor()},this.setDrawingBufferSize=function(b,N,k){$=b,V=N,it=k,e.width=Math.floor(b*k),e.height=Math.floor(N*k),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(_)},this.getViewport=function(b){return b.copy(pt)},this.setViewport=function(b,N,k,B){b.isVector4?pt.set(b.x,b.y,b.z,b.w):pt.set(b,N,k,B),Nt.viewport(_.copy(pt).multiplyScalar(it).round())},this.getScissor=function(b){return b.copy(at)},this.setScissor=function(b,N,k,B){b.isVector4?at.set(b.x,b.y,b.z,b.w):at.set(b,N,k,B),Nt.scissor(S.copy(at).multiplyScalar(it).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(b){Nt.setScissorTest(Jt=b)},this.setOpaqueSort=function(b){G=b},this.setTransparentSort=function(b){dt=b},this.getClearColor=function(b){return b.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(b=!0,N=!0,k=!0){let B=0;if(b){let D=!1;if(A!==null){let ot=A.texture.format;D=ot===gc||ot===mc||ot===pc}if(D){let ot=A.texture.type,xt=ot===Qn||ot===Bi||ot===nr||ot===Ms||ot===dc||ot===fc,Mt=Lt.getClearColor(),St=Lt.getClearAlpha(),Ot=Mt.r,Ft=Mt.g,Rt=Mt.b;xt?(p[0]=Ot,p[1]=Ft,p[2]=Rt,p[3]=St,C.clearBufferuiv(C.COLOR,0,p)):(g[0]=Ot,g[1]=Ft,g[2]=Rt,g[3]=St,C.clearBufferiv(C.COLOR,0,g))}else B|=C.COLOR_BUFFER_BIT}N&&(B|=C.DEPTH_BUFFER_BIT,C.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),k&&(B|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),ft.dispose(),Kt.dispose(),zt.dispose(),M.dispose(),O.dispose(),j.dispose(),le.dispose(),L.dispose(),wt.dispose(),W.dispose(),W.removeEventListener("sessionstart",Q),W.removeEventListener("sessionend",yt),Tt.stop()};function K(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let b=de.autoReset,N=_t.enabled,k=_t.autoUpdate,B=_t.needsUpdate,D=_t.type;gt(),de.autoReset=b,_t.enabled=N,_t.autoUpdate=k,_t.needsUpdate=B,_t.type=D}function ct(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Qt(b){let N=b.target;N.removeEventListener("dispose",Qt),we(N)}function we(b){Xt(b),zt.remove(b)}function Xt(b){let N=zt.get(b).programs;N!==void 0&&(N.forEach(function(k){wt.releaseProgram(k)}),b.isShaderMaterial&&wt.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,k,B,D,ot){N===null&&(N=Gt);let xt=D.isMesh&&D.matrixWorld.determinant()<0,Mt=Te(b,N,k,B,D);Nt.setMaterial(B,xt);let St=k.index,Ot=1;if(B.wireframe===!0){if(St=tt.getWireframeAttribute(k),St===void 0)return;Ot=2}let Ft=k.drawRange,Rt=k.attributes.position,ce=Ft.start*Ot,_e=(Ft.start+Ft.count)*Ot;ot!==null&&(ce=Math.max(ce,ot.start*Ot),_e=Math.min(_e,(ot.start+ot.count)*Ot)),St!==null?(ce=Math.max(ce,0),_e=Math.min(_e,St.count)):Rt!=null&&(ce=Math.max(ce,0),_e=Math.min(_e,Rt.count));let Ae=_e-ce;if(Ae<0||Ae===1/0)return;le.setup(D,B,Mt,k,St);let ln,oe=ut;if(St!==null&&(ln=Z.get(St),oe=Wt,oe.setIndex(ln)),D.isMesh)B.wireframe===!0?(Nt.setLineWidth(B.wireframeLinewidth*kt()),oe.setMode(C.LINES)):oe.setMode(C.TRIANGLES);else if(D.isLine){let Ct=B.linewidth;Ct===void 0&&(Ct=1),Nt.setLineWidth(Ct*kt()),D.isLineSegments?oe.setMode(C.LINES):D.isLineLoop?oe.setMode(C.LINE_LOOP):oe.setMode(C.LINE_STRIP)}else D.isPoints?oe.setMode(C.POINTS):D.isSprite&&oe.setMode(C.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)oe.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))oe.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let Ct=D._multiDrawStarts,Be=D._multiDrawCounts,ae=D._multiDrawCount,Tn=St?Z.get(St).bytesPerElement:1,Zi=zt.get(B).currentProgram.getUniforms();for(let cn=0;cn<ae;cn++)Zi.setValue(C,"_gl_DrawID",cn),oe.render(Ct[cn]/Tn,Be[cn])}else if(D.isInstancedMesh)oe.renderInstances(ce,Ae,D.count);else if(k.isInstancedBufferGeometry){let Ct=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Be=Math.min(k.instanceCount,Ct);oe.renderInstances(ce,Ae,Be)}else oe.render(ce,Ae)};function ne(b,N,k){b.transparent===!0&&b.side===nn&&b.forceSinglePass===!1?(b.side=Ke,b.needsUpdate=!0,xe(b,N,k),b.side=zn,b.needsUpdate=!0,xe(b,N,k),b.side=nn):xe(b,N,k)}this.compile=function(b,N,k=null){k===null&&(k=b),f=Kt.get(k),f.init(N),v.push(f),k.traverseVisible(function(D){D.isLight&&D.layers.test(N.layers)&&(f.pushLight(D),D.castShadow&&f.pushShadow(D))}),b!==k&&b.traverseVisible(function(D){D.isLight&&D.layers.test(N.layers)&&(f.pushLight(D),D.castShadow&&f.pushShadow(D))}),f.setupLights();let B=new Set;return b.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let ot=D.material;if(ot)if(Array.isArray(ot))for(let xt=0;xt<ot.length;xt++){let Mt=ot[xt];ne(Mt,k,D),B.add(Mt)}else ne(ot,k,D),B.add(ot)}),v.pop(),f=null,B},this.compileAsync=function(b,N,k=null){let B=this.compile(b,N,k);return new Promise(D=>{function ot(){if(B.forEach(function(xt){zt.get(xt).currentProgram.isReady()&&B.delete(xt)}),B.size===0){D(b);return}setTimeout(ot,10)}Yt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let q=null;function J(b){q&&q(b)}function Q(){Tt.stop()}function yt(){Tt.start()}let Tt=new nd;Tt.setAnimationLoop(J),typeof self<"u"&&Tt.setContext(self),this.setAnimationLoop=function(b){q=b,W.setAnimationLoop(b),b===null?Tt.stop():Tt.start()},W.addEventListener("sessionstart",Q),W.addEventListener("sessionend",yt),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(N),N=W.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,N,A),f=Kt.get(b,v.length),f.init(N),v.push(f),mt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ee.setFromProjectionMatrix(mt),nt=this.localClippingEnabled,Y=st.init(this.clippingPlanes,nt),x=ft.get(b,m.length),x.init(),m.push(x),W.enabled===!0&&W.isPresenting===!0){let ot=y.xr.getDepthSensingMesh();ot!==null&&Ut(ot,N,-1/0,y.sortObjects)}Ut(b,N,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(G,dt),re=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,re&&Lt.addToRenderList(x,b),this.info.render.frame++,Y===!0&&st.beginShadows();let k=f.state.shadowsArray;_t.render(k,b,N),Y===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=x.opaque,D=x.transmissive;if(f.setupLights(),N.isArrayCamera){let ot=N.cameras;if(D.length>0)for(let xt=0,Mt=ot.length;xt<Mt;xt++){let St=ot[xt];Me(B,D,b,St)}re&&Lt.render(b);for(let xt=0,Mt=ot.length;xt<Mt;xt++){let St=ot[xt];Zt(x,b,St,St.viewport)}}else D.length>0&&Me(B,D,b,N),re&&Lt.render(b),Zt(x,b,N);A!==null&&(R.updateMultisampleRenderTarget(A),R.updateRenderTargetMipmap(A)),b.isScene===!0&&b.onAfterRender(y,b,N),le.resetDefaultState(),I=-1,X=null,v.pop(),v.length>0?(f=v[v.length-1],Y===!0&&st.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function Ut(b,N,k,B){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)k=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ee.intersectsSprite(b)){B&&It.setFromMatrixPosition(b.matrixWorld).applyMatrix4(mt);let xt=j.update(b),Mt=b.material;Mt.visible&&x.push(b,xt,Mt,k,It.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ee.intersectsObject(b))){let xt=j.update(b),Mt=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),It.copy(b.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),It.copy(xt.boundingSphere.center)),It.applyMatrix4(b.matrixWorld).applyMatrix4(mt)),Array.isArray(Mt)){let St=xt.groups;for(let Ot=0,Ft=St.length;Ot<Ft;Ot++){let Rt=St[Ot],ce=Mt[Rt.materialIndex];ce&&ce.visible&&x.push(b,xt,ce,k,It.z,Rt)}}else Mt.visible&&x.push(b,xt,Mt,k,It.z,null)}}let ot=b.children;for(let xt=0,Mt=ot.length;xt<Mt;xt++)Ut(ot[xt],N,k,B)}function Zt(b,N,k,B){let D=b.opaque,ot=b.transmissive,xt=b.transparent;f.setupLightsView(k),Y===!0&&st.setGlobalState(y.clippingPlanes,k),B&&Nt.viewport(_.copy(B)),D.length>0&&Bt(D,N,k),ot.length>0&&Bt(ot,N,k),xt.length>0&&Bt(xt,N,k),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function Me(b,N,k,B){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[B.id]===void 0&&(f.state.transmissionRenderTarget[B.id]=new ti(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?mr:Qn,minFilter:xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let ot=f.state.transmissionRenderTarget[B.id],xt=B.viewport||_;ot.setSize(xt.z,xt.w);let Mt=y.getRenderTarget();y.setRenderTarget(ot),y.getClearColor(U),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),re&&Lt.render(k);let St=y.toneMapping;y.toneMapping=Mi;let Ot=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),f.setupLightsView(B),Y===!0&&st.setGlobalState(y.clippingPlanes,B),Bt(b,k,B),R.updateMultisampleRenderTarget(ot),R.updateRenderTargetMipmap(ot),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let Rt=0,ce=N.length;Rt<ce;Rt++){let _e=N[Rt],Ae=_e.object,ln=_e.geometry,oe=_e.material,Ct=_e.group;if(oe.side===nn&&Ae.layers.test(B.layers)){let Be=oe.side;oe.side=Ke,oe.needsUpdate=!0,ge(Ae,k,B,ln,oe,Ct),oe.side=Be,oe.needsUpdate=!0,Ft=!0}}Ft===!0&&(R.updateMultisampleRenderTarget(ot),R.updateRenderTargetMipmap(ot))}y.setRenderTarget(Mt),y.setClearColor(U,H),Ot!==void 0&&(B.viewport=Ot),y.toneMapping=St}function Bt(b,N,k){let B=N.isScene===!0?N.overrideMaterial:null;for(let D=0,ot=b.length;D<ot;D++){let xt=b[D],Mt=xt.object,St=xt.geometry,Ot=B===null?xt.material:B,Ft=xt.group;Mt.layers.test(k.layers)&&ge(Mt,N,k,St,Ot,Ft)}}function ge(b,N,k,B,D,ot){b.onBeforeRender(y,N,k,B,D,ot),b.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),D.onBeforeRender(y,N,k,B,b,ot),D.transparent===!0&&D.side===nn&&D.forceSinglePass===!1?(D.side=Ke,D.needsUpdate=!0,y.renderBufferDirect(k,N,B,D,b,ot),D.side=zn,D.needsUpdate=!0,y.renderBufferDirect(k,N,B,D,b,ot),D.side=nn):y.renderBufferDirect(k,N,B,D,b,ot),b.onAfterRender(y,N,k,B,D,ot)}function xe(b,N,k){N.isScene!==!0&&(N=Gt);let B=zt.get(b),D=f.state.lights,ot=f.state.shadowsArray,xt=D.state.version,Mt=wt.getParameters(b,D.state,ot,N,k),St=wt.getProgramCacheKey(Mt),Ot=B.programs;B.environment=b.isMeshStandardMaterial?N.environment:null,B.fog=N.fog,B.envMap=(b.isMeshStandardMaterial?O:M).get(b.envMap||B.environment),B.envMapRotation=B.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Ot===void 0&&(b.addEventListener("dispose",Qt),Ot=new Map,B.programs=Ot);let Ft=Ot.get(St);if(Ft!==void 0){if(B.currentProgram===Ft&&B.lightsStateVersion===xt)return se(b,Mt),Ft}else Mt.uniforms=wt.getUniforms(b),b.onBeforeCompile(Mt,y),Ft=wt.acquireProgram(Mt,St),Ot.set(St,Ft),B.uniforms=Mt.uniforms;let Rt=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Rt.clippingPlanes=st.uniform),se(b,Mt),B.needsLights=Rd(b),B.lightsStateVersion=xt,B.needsLights&&(Rt.ambientLightColor.value=D.state.ambient,Rt.lightProbe.value=D.state.probe,Rt.directionalLights.value=D.state.directional,Rt.directionalLightShadows.value=D.state.directionalShadow,Rt.spotLights.value=D.state.spot,Rt.spotLightShadows.value=D.state.spotShadow,Rt.rectAreaLights.value=D.state.rectArea,Rt.ltc_1.value=D.state.rectAreaLTC1,Rt.ltc_2.value=D.state.rectAreaLTC2,Rt.pointLights.value=D.state.point,Rt.pointLightShadows.value=D.state.pointShadow,Rt.hemisphereLights.value=D.state.hemi,Rt.directionalShadowMap.value=D.state.directionalShadowMap,Rt.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Rt.spotShadowMap.value=D.state.spotShadowMap,Rt.spotLightMatrix.value=D.state.spotLightMatrix,Rt.spotLightMap.value=D.state.spotLightMap,Rt.pointShadowMap.value=D.state.pointShadowMap,Rt.pointShadowMatrix.value=D.state.pointShadowMatrix),B.currentProgram=Ft,B.uniformsList=null,Ft}function Ee(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=xs.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function se(b,N){let k=zt.get(b);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function Te(b,N,k,B,D){N.isScene!==!0&&(N=Gt),R.resetTextureUnits();let ot=N.fog,xt=B.isMeshStandardMaterial?N.environment:null,Mt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Fe,St=(B.isMeshStandardMaterial?O:M).get(B.envMap||xt),Ot=B.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Ft=!!k.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Rt=!!k.morphAttributes.position,ce=!!k.morphAttributes.normal,_e=!!k.morphAttributes.color,Ae=Mi;B.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ae=y.toneMapping);let ln=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,oe=ln!==void 0?ln.length:0,Ct=zt.get(B),Be=f.state.lights;if(Y===!0&&(nt===!0||b!==X)){let mn=b===X&&B.id===I;st.setState(B,b,mn)}let ae=!1;B.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Be.state.version||Ct.outputColorSpace!==Mt||D.isBatchedMesh&&Ct.batching===!1||!D.isBatchedMesh&&Ct.batching===!0||D.isBatchedMesh&&Ct.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Ct.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Ct.instancing===!1||!D.isInstancedMesh&&Ct.instancing===!0||D.isSkinnedMesh&&Ct.skinning===!1||!D.isSkinnedMesh&&Ct.skinning===!0||D.isInstancedMesh&&Ct.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Ct.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Ct.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Ct.instancingMorph===!1&&D.morphTexture!==null||Ct.envMap!==St||B.fog===!0&&Ct.fog!==ot||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==st.numPlanes||Ct.numIntersection!==st.numIntersection)||Ct.vertexAlphas!==Ot||Ct.vertexTangents!==Ft||Ct.morphTargets!==Rt||Ct.morphNormals!==ce||Ct.morphColors!==_e||Ct.toneMapping!==Ae||Ct.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,Ct.__version=B.version);let Tn=Ct.currentProgram;ae===!0&&(Tn=xe(B,N,D));let Zi=!1,cn=!1,ha=!1,Re=Tn.getUniforms(),ui=Ct.uniforms;if(Nt.useProgram(Tn.program)&&(Zi=!0,cn=!0,ha=!0),B.id!==I&&(I=B.id,cn=!0),Zi||X!==b){te.reverseDepthBuffer?(vt.copy(b.projectionMatrix),Of(vt),zf(vt),Re.setValue(C,"projectionMatrix",vt)):Re.setValue(C,"projectionMatrix",b.projectionMatrix),Re.setValue(C,"viewMatrix",b.matrixWorldInverse);let mn=Re.map.cameraPosition;mn!==void 0&&mn.setValue(C,Et.setFromMatrixPosition(b.matrixWorld)),te.logarithmicDepthBuffer&&Re.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Re.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),X!==b&&(X=b,cn=!0,ha=!0)}if(D.isSkinnedMesh){Re.setOptional(C,D,"bindMatrix"),Re.setOptional(C,D,"bindMatrixInverse");let mn=D.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Re.setValue(C,"boneTexture",mn.boneTexture,R))}D.isBatchedMesh&&(Re.setOptional(C,D,"batchingTexture"),Re.setValue(C,"batchingTexture",D._matricesTexture,R),Re.setOptional(C,D,"batchingIdTexture"),Re.setValue(C,"batchingIdTexture",D._indirectTexture,R),Re.setOptional(C,D,"batchingColorTexture"),D._colorsTexture!==null&&Re.setValue(C,"batchingColorTexture",D._colorsTexture,R));let ua=k.morphAttributes;if((ua.position!==void 0||ua.normal!==void 0||ua.color!==void 0)&&Pt.update(D,k,Tn),(cn||Ct.receiveShadow!==D.receiveShadow)&&(Ct.receiveShadow=D.receiveShadow,Re.setValue(C,"receiveShadow",D.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(ui.envMap.value=St,ui.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&N.environment!==null&&(ui.envMapIntensity.value=N.environmentIntensity),cn&&(Re.setValue(C,"toneMappingExposure",y.toneMappingExposure),Ct.needsLights&&Hn(ui,ha),ot&&B.fog===!0&&rt.refreshFogUniforms(ui,ot),rt.refreshMaterialUniforms(ui,B,it,V,f.state.transmissionRenderTarget[b.id]),xs.upload(C,Ee(Ct),ui,R)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(xs.upload(C,Ee(Ct),ui,R),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Re.setValue(C,"center",D.center),Re.setValue(C,"modelViewMatrix",D.modelViewMatrix),Re.setValue(C,"normalMatrix",D.normalMatrix),Re.setValue(C,"modelMatrix",D.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let mn=B.uniformsGroups;for(let da=0,Cd=mn.length;da<Cd;da++){let hh=mn[da];L.update(hh,Tn),L.bind(hh,Tn)}}return Tn}function Hn(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Rd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(b,N,k){zt.get(b.texture).__webglTexture=N,zt.get(b.depthTexture).__webglTexture=k;let B=zt.get(b);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=k===void 0,B.__autoAllocateDepthBuffer||Yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,N){let k=zt.get(b);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,k=0){A=b,T=N,E=k;let B=!0,D=null,ot=!1,xt=!1;if(b){let St=zt.get(b);if(St.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(C.FRAMEBUFFER,null),B=!1;else if(St.__webglFramebuffer===void 0)R.setupRenderTarget(b);else if(St.__hasExternalTextures)R.rebindTextures(b,zt.get(b.texture).__webglTexture,zt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Rt=b.depthTexture;if(St.__boundDepthTexture!==Rt){if(Rt!==null&&zt.has(Rt)&&(b.width!==Rt.image.width||b.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(b)}}let Ot=b.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(xt=!0);let Ft=zt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ft[N])?D=Ft[N][k]:D=Ft[N],ot=!0):b.samples>0&&R.useMultisampledRTT(b)===!1?D=zt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ft)?D=Ft[k]:D=Ft,_.copy(b.viewport),S.copy(b.scissor),z=b.scissorTest}else _.copy(pt).multiplyScalar(it).floor(),S.copy(at).multiplyScalar(it).floor(),z=Jt;if(Nt.bindFramebuffer(C.FRAMEBUFFER,D)&&B&&Nt.drawBuffers(b,D),Nt.viewport(_),Nt.scissor(S),Nt.setScissorTest(z),ot){let St=zt.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+N,St.__webglTexture,k)}else if(xt){let St=zt.get(b.texture),Ot=N||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,St.__webglTexture,k||0,Ot)}I=-1},this.readRenderTargetPixels=function(b,N,k,B,D,ot,xt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=zt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&xt!==void 0&&(Mt=Mt[xt]),Mt){Nt.bindFramebuffer(C.FRAMEBUFFER,Mt);try{let St=b.texture,Ot=St.format,Ft=St.type;if(!te.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-B&&k>=0&&k<=b.height-D&&C.readPixels(N,k,B,D,Dt.convert(Ot),Dt.convert(Ft),ot)}finally{let St=A!==null?zt.get(A).__webglFramebuffer:null;Nt.bindFramebuffer(C.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(b,N,k,B,D,ot,xt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=zt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&xt!==void 0&&(Mt=Mt[xt]),Mt){let St=b.texture,Ot=St.format,Ft=St.type;if(!te.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=b.width-B&&k>=0&&k<=b.height-D){Nt.bindFramebuffer(C.FRAMEBUFFER,Mt);let Rt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Rt),C.bufferData(C.PIXEL_PACK_BUFFER,ot.byteLength,C.STREAM_READ),C.readPixels(N,k,B,D,Dt.convert(Ot),Dt.convert(Ft),0);let ce=A!==null?zt.get(A).__webglFramebuffer:null;Nt.bindFramebuffer(C.FRAMEBUFFER,ce);let _e=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Uf(C,_e,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Rt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ot),C.deleteBuffer(Rt),C.deleteSync(_e),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,N=null,k=0){b.isTexture!==!0&&(ro("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,b=arguments[1]);let B=Math.pow(2,-k),D=Math.floor(b.image.width*B),ot=Math.floor(b.image.height*B),xt=N!==null?N.x:0,Mt=N!==null?N.y:0;R.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,k,0,0,xt,Mt,D,ot),Nt.unbindTexture()},this.copyTextureToTexture=function(b,N,k=null,B=null,D=0){b.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,b=arguments[1],N=arguments[2],D=arguments[3]||0,k=null);let ot,xt,Mt,St,Ot,Ft;k!==null?(ot=k.max.x-k.min.x,xt=k.max.y-k.min.y,Mt=k.min.x,St=k.min.y):(ot=b.image.width,xt=b.image.height,Mt=0,St=0),B!==null?(Ot=B.x,Ft=B.y):(Ot=0,Ft=0);let Rt=Dt.convert(N.format),ce=Dt.convert(N.type);R.setTexture2D(N,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);let _e=C.getParameter(C.UNPACK_ROW_LENGTH),Ae=C.getParameter(C.UNPACK_IMAGE_HEIGHT),ln=C.getParameter(C.UNPACK_SKIP_PIXELS),oe=C.getParameter(C.UNPACK_SKIP_ROWS),Ct=C.getParameter(C.UNPACK_SKIP_IMAGES),Be=b.isCompressedTexture?b.mipmaps[D]:b.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,Be.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Be.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Mt),C.pixelStorei(C.UNPACK_SKIP_ROWS,St),b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,D,Ot,Ft,ot,xt,Rt,ce,Be.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,D,Ot,Ft,Be.width,Be.height,Rt,Be.data):C.texSubImage2D(C.TEXTURE_2D,D,Ot,Ft,ot,xt,Rt,ce,Be),C.pixelStorei(C.UNPACK_ROW_LENGTH,_e),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ae),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ln),C.pixelStorei(C.UNPACK_SKIP_ROWS,oe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ct),D===0&&N.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),Nt.unbindTexture()},this.copyTextureToTexture3D=function(b,N,k=null,B=null,D=0){b.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,B=arguments[1]||null,b=arguments[2],N=arguments[3],D=arguments[4]||0);let ot,xt,Mt,St,Ot,Ft,Rt,ce,_e,Ae=b.isCompressedTexture?b.mipmaps[D]:b.image;k!==null?(ot=k.max.x-k.min.x,xt=k.max.y-k.min.y,Mt=k.max.z-k.min.z,St=k.min.x,Ot=k.min.y,Ft=k.min.z):(ot=Ae.width,xt=Ae.height,Mt=Ae.depth,St=0,Ot=0,Ft=0),B!==null?(Rt=B.x,ce=B.y,_e=B.z):(Rt=0,ce=0,_e=0);let ln=Dt.convert(N.format),oe=Dt.convert(N.type),Ct;if(N.isData3DTexture)R.setTexture3D(N,0),Ct=C.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)R.setTexture2DArray(N,0),Ct=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);let Be=C.getParameter(C.UNPACK_ROW_LENGTH),ae=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Tn=C.getParameter(C.UNPACK_SKIP_PIXELS),Zi=C.getParameter(C.UNPACK_SKIP_ROWS),cn=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ae.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ae.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,St),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ot),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ft),b.isDataTexture||b.isData3DTexture?C.texSubImage3D(Ct,D,Rt,ce,_e,ot,xt,Mt,ln,oe,Ae.data):N.isCompressedArrayTexture?C.compressedTexSubImage3D(Ct,D,Rt,ce,_e,ot,xt,Mt,ln,Ae.data):C.texSubImage3D(Ct,D,Rt,ce,_e,ot,xt,Mt,ln,oe,Ae),C.pixelStorei(C.UNPACK_ROW_LENGTH,Be),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ae),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Tn),C.pixelStorei(C.UNPACK_SKIP_ROWS,Zi),C.pixelStorei(C.UNPACK_SKIP_IMAGES,cn),D===0&&N.generateMipmaps&&C.generateMipmap(Ct),Nt.unbindTexture()},this.initRenderTarget=function(b){zt.get(b).__webglFramebuffer===void 0&&R.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?R.setTextureCube(b,0):b.isData3DTexture?R.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?R.setTexture2DArray(b,0):R.setTexture2D(b,0),Nt.unbindTexture()},this.resetState=function(){T=0,E=0,A=null,Nt.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===_c?"display-p3":"srgb",e.unpackColorSpace=ie.workingColorSpace===Bo?"display-p3":"srgb"}};var Mo=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new bt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ar=class extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},lr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nl,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Je=new P,cr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Cn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array),r=he(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var yu=new P,vu=new qt,Mu=new qt,Lx=new P,bu=new At,Yr=new P,Xa=new dn,wu=new At,qa=new As,bo=class extends ue{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ah,this.bindMatrix=new At,this.bindMatrixInverse=new At,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new sn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Yr),this.boundingBox.expandByPoint(Yr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Yr),this.boundingSphere.expandByPoint(Yr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xa.copy(this.boundingSphere),Xa.applyMatrix4(i),t.ray.intersectsSphere(Xa)!==!1&&(wu.copy(i).invert(),qa.copy(t.ray).applyMatrix4(wu),!(this.boundingBox!==null&&qa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,qa)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new qt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===af?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;vu.fromBufferAttribute(i.attributes.skinIndex,t),Mu.fromBufferAttribute(i.attributes.skinWeight,t),yu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Mu.getComponent(r);if(o!==0){let a=vu.getComponent(r);bu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Lx.copy(yu).applyMatrix4(bu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},hr=class extends ve{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hi=class extends Ve{constructor(t=null,e=1,n=1,i,r,o,a,l,h=Ye,c=Ye,u,d){super(null,o,a,l,h,c,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Su=new At,Nx=new At,wo=class s{constructor(t=[],e=[]){this.uuid=Pn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new At)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new At;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Nx;Su.multiplyMatrices(a,e[r]),Su.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Hi(e,t,t,_n,In);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new hr),this.bones.push(o),this.boneInverses.push(new At().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},ei=class extends fe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},us=new At,Tu=new At,Kr=[],Au=new sn,Dx=new At,qs=new ue,Ys=new dn,Vi=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ei(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Dx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),Au.copy(t.boundingBox).applyMatrix4(us),this.boundingBox.union(Au)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),Ys.copy(t.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),t.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,us),Tu.multiplyMatrices(n,us),qs.matrixWorld=Tu,qs.raycast(t,Kr);for(let o=0,a=Kr.length;o<a;o++){let l=Kr[o];l.instanceId=r,l.object=this,e.push(l)}Kr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hi(new Float32Array(i*this.count),i,this.count,gr,In));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ur=class extends fn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},So=new P,To=new P,Eu=new At,Ks=new As,Zr=new dn,Ya=new P,Ru=new P,Is=class extends ve{constructor(t=new Ce,e=new ur){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)So.fromBufferAttribute(e,i-1),To.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=So.distanceTo(To);t.setAttribute("lineDistance",new be(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(i),Zr.radius+=r,t.ray.intersectsSphere(Zr)===!1)return;Eu.copy(i).invert(),Ks.copy(t.ray).applyMatrix4(Eu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let x=p,f=g-1;x<f;x+=h){let m=c.getX(x),v=c.getX(x+1),y=jr(this,t,Ks,l,m,v);y&&e.push(y)}if(this.isLineLoop){let x=c.getX(g-1),f=c.getX(p),m=jr(this,t,Ks,l,x,f);m&&e.push(m)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,f=g-1;x<f;x+=h){let m=jr(this,t,Ks,l,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=jr(this,t,Ks,l,g-1,p);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jr(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(So.fromBufferAttribute(o,i),To.fromBufferAttribute(o,r),e.distanceSqToSegment(So,To,Ya,Ru)>n)return;Ya.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Ya);if(!(l<t.near||l>t.far))return{distance:l,point:Ru.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Cu=new P,Iu=new P,Ao=class extends Is{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Cu.fromBufferAttribute(e,i),Iu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Cu.distanceTo(Iu);t.setAttribute("lineDistance",new be(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Eo=class extends Is{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},dr=class extends fn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pu=new At,Zl=new As,$r=new dn,Jr=new P,Gi=class extends ve{constructor(t=new Ce,e=new dr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(i),$r.radius+=r,t.ray.intersectsSphere($r)===!1)return;Pu.copy(i).invert(),Zl.copy(t.ray).applyMatrix4(Pu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,x=p;g<x;g++){let f=h.getX(g);Jr.fromBufferAttribute(u,f),Lu(Jr,f,l,i,t,e,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,x=p;g<x;g++)Jr.fromBufferAttribute(u,g),Lu(Jr,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lu(s,t,e,n,i,r,o){let a=Zl.distanceSqToPoint(s);if(a<e){let l=new P;Zl.closestPointToPoint(s,l),l.applyMatrix4(n);let h=i.ray.origin.distanceTo(l);if(h<i.near||h>i.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ro=class s extends Ce{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new P,c=new jt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*i;h.x=t*Math.cos(p),h.y=t*Math.sin(p),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[d]/t+1)/2,c.y=(o[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(a,3)),this.setAttribute("uv",new be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Co=class s extends Ce{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;i=Math.floor(i),r=Math.floor(r);let c=[],u=[],d=[],p=[],g=0,x=[],f=n/2,m=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new be(u,3)),this.setAttribute("normal",new be(d,3)),this.setAttribute("uv",new be(p,2));function v(){let w=new P,T=new P,E=0,A=(e-t)/n;for(let I=0;I<=r;I++){let X=[],_=I/r,S=_*(e-t)+t;for(let z=0;z<=i;z++){let U=z/i,H=U*l+a,$=Math.sin(H),V=Math.cos(H);T.x=S*$,T.y=-_*n+f,T.z=S*V,u.push(T.x,T.y,T.z),w.set($,A,V).normalize(),d.push(w.x,w.y,w.z),p.push(U,1-_),X.push(g++)}x.push(X)}for(let I=0;I<i;I++)for(let X=0;X<r;X++){let _=x[X][I],S=x[X+1][I],z=x[X+1][I+1],U=x[X][I+1];t>0&&(c.push(_,S,U),E+=3),e>0&&(c.push(S,z,U),E+=3)}h.addGroup(m,E,0),m+=E}function y(w){let T=g,E=new jt,A=new P,I=0,X=w===!0?t:e,_=w===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,f*_,0),d.push(0,_,0),p.push(.5,.5),g++;let S=g;for(let z=0;z<=i;z++){let H=z/i*l+a,$=Math.cos(H),V=Math.sin(H);A.x=X*V,A.y=f*_,A.z=X*$,u.push(A.x,A.y,A.z),d.push(0,_,0),E.x=$*.5+.5,E.y=V*.5*_+.5,p.push(E.x,E.y),g++}for(let z=0;z<i;z++){let U=T+z,H=S+z;w===!0?c.push(H,H+1,U):c.push(H+1,H,U),I+=3}h.addGroup(m,I,w===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Io=class s extends Ce{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,c=[],u=new P,d=new P,p=[],g=[],x=[],f=[];for(let m=0;m<=n;m++){let v=[],y=m/n,w=0;m===0&&o===0?w=.5/e:m===n&&l===Math.PI&&(w=-.5/e);for(let T=0;T<=e;T++){let E=T/e;u.x=-t*Math.cos(i+E*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+E*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),f.push(E+w,1-y),v.push(h++)}c.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let y=c[m][v+1],w=c[m][v],T=c[m+1][v],E=c[m+1][v+1];(m!==0||o>0)&&p.push(y,w,E),(m!==n-1||l<Math.PI)&&p.push(w,T,E)}this.setIndex(p),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Po=class s extends Ce{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],h=[],c=new P,u=new P,d=new P;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){let x=g/i*r,f=p/n*Math.PI*2;u.x=(t+e*Math.cos(f))*Math.cos(x),u.y=(t+e*Math.cos(f))*Math.sin(x),u.z=e*Math.sin(f),a.push(u.x,u.y,u.z),c.x=t*Math.cos(x),c.y=t*Math.sin(x),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(g/i),h.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let x=(i+1)*p+g-1,f=(i+1)*(p-1)+g-1,m=(i+1)*(p-1)+g,v=(i+1)*p+g;o.push(x,f,v),o.push(f,m,v)}this.setIndex(o),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var kn=class extends fn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ju,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pn=class extends kn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new jt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Qr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ux(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ox(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Nu(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function ad(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}var wi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jl=class extends wi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eh,endingEnd:Eh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rh:r=t,a=2*e-n;break;case Ch:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rh:o=t,l=2*n-e;break;case Ch:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(i-e),x=g*g,f=x*g,m=-d*f+2*d*x-d*g,v=(1+d)*f+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-p)*f+(1.5+p)*x+.5*g,w=p*f-p*x;for(let T=0;T!==a;++T)r[T]=m*o[c+T]+v*o[h+T]+y*o[l+T]+w*o[u+T];return r}},$l=class extends wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(n-e)/(i-e),u=1-c;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[l+d]*c;return r}},Jl=class extends wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},vn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qr(e,this.TimeBufferType),this.values=Qr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qr(t.times,Array),values:Qr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ws:e=this.InterpolantFactoryMethodDiscrete;break;case Ss:e=this.InterpolantFactoryMethodLinear;break;case xa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ws;case this.InterpolantFactoryMethodLinear:return Ss;case this.InterpolantFactoryMethodSmooth:return xa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Ux(i))for(let a=0,l=i.length;a!==l;++a){let h=i[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===xa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Ss;var Si=class extends vn{constructor(t,e,n){super(t,e,n)}};Si.prototype.ValueTypeName="bool";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=ws;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends vn{};Lo.prototype.ValueTypeName="color";var ni=class extends vn{};ni.prototype.ValueTypeName="number";var Ql=class extends wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),h=t*a;for(let c=h+a;h!==c;h+=4)Ln.slerpFlat(r,0,o,h-a,o,h,l);return r}},ii=class extends vn{InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}};ii.prototype.ValueTypeName="quaternion";ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends vn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=ws;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends vn{};si.prototype.ValueTypeName="vector";var No=class{constructor(t="",e=-1,n=[],i=lf){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Pn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Fx(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(vn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],h=[];l.push((a+r-1)%r,a,(a+1)%r),h.push(0,1,0);let c=Ox(l);l=Nu(l,1,c),h=Nu(h,1,c),!i&&l[0]===0&&(l.push(r),h.push(h[0])),o.push(new ni(".morphTargetInfluences["+e[a].name+"]",l,h).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let h=t[a],c=h.name.match(r);if(c&&c.length>1){let u=c[1],d=i[u];d||(i[u]=d=[]),d.push(h)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,p,g,x){if(p.length!==0){let f=[],m=[];ad(p,f,m,g),f.length!==0&&x.push(new u(d,f,m))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,h=t.hierarchy||[];for(let u=0;u<h.length;u++){let d=h[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)p[d[g].morphTargets[x]]=-1;for(let x in p){let f=[],m=[];for(let v=0;v!==d[g].morphTargets.length;++v){let y=d[g];f.push(y.time),m.push(y.morphTarget===x?1:0)}i.push(new ni(".morphTargetInfluence["+x+"]",f,m))}l=p.length*o}else{let p=".bones["+e[u].name+"]";n(si,p+".position",d,"pos",i),n(ii,p+".quaternion",d,"rot",i),n(si,p+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function zx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ni;case"vector":case"vector2":case"vector3":case"vector4":return si;case"color":return Lo;case"quaternion":return ii;case"bool":case"boolean":return Si;case"string":return Ti}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Fx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=zx(s.type);if(s.times===void 0){let e=[],n=[];ad(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var yi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},tc=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){a++,r===!1&&i.onStart!==void 0&&i.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,i.onProgress!==void 0&&i.onProgress(c,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let p=h[u],g=h[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return g}return null}}},kx=new tc,ri=class{constructor(t){this.manager=t!==void 0?t:kx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ri.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kn={},ec=class extends Error{constructor(t,e){super(t),this.response=e}},fr=class extends ri{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=yi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Kn[t]!==void 0){Kn[t].push({onLoad:e,onProgress:n,onError:i});return}Kn[t]=[],Kn[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let c=Kn[t],u=h.body.getReader(),d=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,x=0,f=new ReadableStream({start(m){v();function v(){u.read().then(({done:y,value:w})=>{if(y)m.close();else{x+=w.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let E=0,A=c.length;E<A;E++){let I=c[E];I.onProgress&&I.onProgress(T)}m.enqueue(w),v()}},y=>{m.error(y)})}}});return new Response(f)}else throw new ec(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(c=>new DOMParser().parseFromString(c,a));case"json":return h.json();default:if(a===void 0)return h.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return h.arrayBuffer().then(g=>p.decode(g))}}}).then(h=>{yi.add(t,h);let c=Kn[t];delete Kn[t];for(let u=0,d=c.length;u<d;u++){let p=c[u];p.onLoad&&p.onLoad(h)}}).catch(h=>{let c=Kn[t];if(c===void 0)throw this.manager.itemError(t),h;delete Kn[t];for(let u=0,d=c.length;u<d;u++){let p=c[u];p.onError&&p.onError(h)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var nc=class extends ri{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=yi.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=ir("img");function l(){c(),yi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function h(u){c(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Do=class extends ri{constructor(t){super(t)}load(t,e,n,i){let r=new Ve,o=new nc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Ps=class extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Uo=class extends Ps{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ka=new At,Du=new P,Uu=new P,pr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Du.setFromMatrixPosition(t.matrixWorld),e.position.copy(Du),Uu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uu),e.updateMatrixWorld(),Ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ka),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ic=class extends pr{constructor(){super(new De(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Ts*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Oo=class extends Ps{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ic}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ou=new At,Zs=new P,Za=new P,sc=class extends pr{constructor(){super(new De(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new jt(4,2),this._viewportCount=6,this._viewports=[new qt(2,1,1,1),new qt(0,1,1,1),new qt(3,1,1,1),new qt(1,1,1,1),new qt(3,0,1,1),new qt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Zs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Zs),Za.copy(n.position),Za.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Za),n.updateMatrixWorld(),i.makeTranslation(-Zs.x,-Zs.y,-Zs.z),Ou.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ou)}},Ls=class extends Ps{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new sc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},rc=class extends pr{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ns=class extends Ps{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new rc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ai=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var zo=class extends ri{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=yi.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(h=>{e&&e(h),r.manager.itemEnd(t)}).catch(h=>{i&&i(h)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(t,a).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(h){return yi.add(t,h),e&&e(h),r.manager.itemEnd(t),h}).catch(function(h){i&&i(h),yi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});yi.add(t,l),r.manager.itemStart(t)}};var Mc="\\[\\]\\.:\\/",Bx=new RegExp("["+Mc+"]","g"),bc="[^"+Mc+"]",Hx="[^"+Mc.replace("\\.","")+"]",Vx=/((?:WC+[\/:])*)/.source.replace("WC",bc),Gx=/(WCOD+)?/.source.replace("WCOD",Hx),Wx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bc),Xx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bc),qx=new RegExp("^"+Vx+Gx+Wx+Xx+"$"),Yx=["material","materials","bones","map"],oc=class{constructor(t,e,n){let i=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bx,"")}static parseTrackName(t){let e=qx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Yx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[i];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=oc;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ac}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ac);var F={title:"Snow Crab Boat",tagline:"Ride the swell and haul before the dawn auction",loading:"Casting off",failed:"The game could not start. Please reload the page.",startNew:"Take the wheel",cont:"Continue",startJob:"Trip {n}",dailyBtn:"Today’s sea",dailyDone:"Today’s sea again",pick:"Logbook",book:"Catch book",shop:"Harbor shop",keys:"WASD to steer · Space to hook and haul · Mouse to look around",yes:"Yes",no:"No",close:"Close",restart:"Start over",restartAsk:"Your boats, money and catch book will be erased. Start over?",pause:"Paused",resume:"Resume",again:"Restart this trip",quit:"Back to harbor",ok:"All right",help:["Haul while the boat drops. Rest while it climbs.","Big males go in the hold. Females and young crabs go back to the sea.","At the auction, call “sold” while hands are still up."],ranks:["Greenhorn","Deckhand","Bosun","Skipper","Master skipper"],seas:["Home waters","Gull Rocks","The deep trench","Blizzard sea"],daily:"Today’s sea",won:"₩{n}",stick:"Wheel and throttle",wheel:"Helm",sound:"Sound",num:"{n} crabs",dist:"{n} m",bellLate:"Auction started",btn:{drop:`Drop
pot`,hook:"Hook",slow:`Slow
down`,reel:"Haul",horn:"Horn",old:"Pick up",tow:`Throw
line`,shoo:"Shoo",wait:"Wait",hit:"Break",sell:"Sold",pull:"Pull"},obj:{drop:"Drop pots on the crab beds",dropN:"{n} pots left",find:"Find your buoy",findN:"{n} pots to haul",reel:"Haul the line",reelN:"{n} m to go",sort:"Sort the catch",sortN:"{n} crabs left",home:"Head for harbor",homeN:"before the bell",dock:"Docking",auc:"Dawn auction",horn:"Warn the big ship",tow:"Reach the stalled boat",towing:"Easy, or the line snaps",whale:"Keep pace with the whale",whaleN:"{n} s more",ice:"Break the deck ice",iceN:"{n} chunks left",swell:"Point the bow at the swell",swellN:"Swell {n}",oct:"Pull off the octopus",tangle:"Untangle the line",dolph:"Follow the dolphins",gully:"Find your father’s buoy"},hint:{go:"Push the wheel up to move the boat",goKey:"W to go, A and D to turn",near:"Slow down and press Hook",reel:"Hold to haul as the swell drops",rest:"Going up! Let go",fall:"Now, haul",drop:"Bright spots on the sounder are crab beds",dropNow:"This is it. Drop the pot",sort:"Flick big crabs down into the hold",fem:"Round belly means female. Flick her up to the sea",small:"Small ones go back to the sea too",bak:"Thick claws, prime crab. Flick right to the tag box",gull:"Gull coming. Tap it or press Shoo",rocks:"Hit a rock and you lose crabs",tangle:"Swipe with the arrows to untangle",fog:"Fog. Trust the round screen",horn:"Big ship coming. Sound the horn",dolph:"The dolphins know a good crab bed",oct:"It won’t let go. Tap again and again",tow:"That boat lost its engine. Pull alongside",towing:"Go too fast and the line snaps",whale:"Stay about twenty steps from the whale",whaleNear:"Too close",ice:"The ice is weighing us down. Hit it",swell:"Turn the bow toward the arrow",home:"Steer between the red and white lights",auc:"Press Sold before the hands go down",old:"An old buoy is floating there",gully:"It’s not on the chart. Drop pots around the buoy",giant:"The old one of the trench. Free it, or keep it?"},toast:{beat:"In rhythm {n}",slip:"The line slipped",lost:"The pot burst",hold:"In the hold",sea:"Back to the sea",bad:"That one isn’t allowed",waste:"What a waste",band:"Prime tag on",clean:"Clean deck",run:"It got away",steal:"The gull took one",shoo:"Shoo",hit:"Scraped a rock",wall:"Hit the breakwater",good:"Rich bed",mid:"Fair bed",poor:"Empty seabed",gold:"Dolphin bed",horn:"The big ship turned",wake:"Caught in its wake",free:"Line free",oct:"Octopus off",towOn:"Line on",towOff:"The line snapped. Throw it again",towed:"Home together",whale:"Look ahead, the whale",ice:"She feels lighter",over:"Over the top",rolled:"Took it on the side",first:"New in your catch book",bell:"The auction bell is ringing",sold:"Top price",okay:"Sold",crash:"All the hands went down",giantGo:"The old one went home",safe:"Safe in harbor"},fade:{wait:["Four hours later","The pots have been filling on the bottom"],home:["The way home","You can see the harbor lights"],tow:["Going home together","The other boat follows behind"],auc:["The auction hall","The dawn auction is open"]},crab:{snow:"Snow crab",fem:"Female",small:"Young crab",bak:"Prime crab",red:"Red crab",hair:"Hair crab",giant:"The old one"},tag:{snow:"Hold",fem:"Sea",small:"Sea",bak:"Tag",red:"Hold",hair:"Hold",giant:"?"},sideSea:"Sea",sideHold:"Hold",sideBand:"Tag",lots:{a:"Snow crab",b:"Prime crab",c:"Special crab"},auction:{hands:"{n} hands up",lot:"{a} × {n}",now:"Asking"},book14:{snow:["Snow crab","Long legs, as straight as bamboo."],fem:["Female snow crab","Her belly flap is round. She goes back all year."],small:["Young snow crab","Under nine centimeters across, it still has growing to do."],bak:["Prime crab","Packed as solid as birch wood."],red:["Red crab","It lives in deep trenches and is red before it is cooked."],hair:["Hair crab","Covered in short hair. It likes cold water."],octopus:["Giant octopus","It climbs into the pot to eat the crabs first."],glass:["Glass float","A glass ball that used to hold up fishing nets."],bottle:["Message bottle","The sea has washed out every word."],star:["Starfish","The most common guest in a crab pot."],conch:["Horn shell","Hold it to your ear and you hear wind."],boot:["One boot","It’s the left one. Still no sign of the right."],compass:["Brass compass","The needle still points north."],giant:["The old one","With its legs out it fills the whole deck."]},unknown:"Not seen yet",bookN:"{n} / 14",memos:"Father’s notes",memoN:"{n} / 12",ups:{engine:["Stronger engine","The boat goes faster"],hauler:["New hauler","Hauls the line faster"],sounder:["Wide sounder","See crab beds from further off"],lamps:["Deck lamps","A bright deck, and more crabs at night"],hold:["Deep hold","Fresher crabs sell for more"],pots1:["One more pot","Catch more each trip"],pots2:["Another pot","Good for deep water"]},boats:{boat2:["7-ton boat","Faster, and steadier in a swell"],boat3:["20-ton boat","Even a blizzard won’t stop it"]},boat1:"The Daybreak",boat1s:"Your first boat, from your father",paintT:"Boat color",flagT:"Flag",paints:["White","Red","Blue","Green","Yellow","Black"],flags:["None","Red","Yellow","Sky","Green"],buy:"₩{n}",need:"₩{n} short",owned:"Fitted",use:"Use",using:"In use",price:"₩{n}",end:{sale:"Auction",bonus:"Thanks for the tow",fine:"Protected crab fine",late:"Back after the bell",total:"This trip",next:"Next trip",home:"To harbor",again:"Go out again",shop:"Harbor shop",promoted:"You are now: {r}",stars:["Made it back","Land {n} crabs","{n} crabs, no fine, before the bell"],hold:"{n} crabs landed",law:"You kept the rules, so there are more crabs in the sea",best:"Your biggest auction yet"},who:{boss:"Bosun Duksu",aunt:"Auntie Mija",father:"Father"},go:"Cast off",jobs:[["First pots","Your father gave you the keys to the Daybreak. Start with the two pots he dropped yesterday."],["Your own drop","Today you drop the pots yourself. If a female comes up, send her back."],["Gulls","The gulls have smelled us. Prime crabs come up today, too."],["Gull Rocks","Plenty of crabs between the rocks, but lines tangle here. Turn slowly."],["Fog lane","You can’t see ahead. Trust the sounder, and sound the horn if a big ship comes."],["Dolphin guides","If you see dolphins jump, follow them. They know the good spots."],["The deep trench","The water is deep and the lines are long. This is where red crabs live."],["The stalled boat","We got a radio call. A neighbor’s engine died. Haul your pots, then go and get them."],["Beside a whale","They say something big is breathing out there. Stay calm and keep beside it."],["Frozen deck","It’s a blizzard. Ice makes the boat heavy. Break it when you see it."],["Three great swells","Big swells come in threes. Meet them with the bow and you’re over. Take one side-on and you lose it all."],["Father’s trench","Eleven notes point to one place. It isn’t on any chart. Let’s go."]],memo:["Crabs hate a boat in a hurry. Count the swells first.","Send back one female and a hundred crabs come next year.","Where gulls sit the water is shallow. Where they circle it is deep.","At the rocks, turn left. I turned right and got scraped.","In fog, whoever makes a sound first wins.","You don’t have to pay a dolphin for directions. Do say hello.","When the trench is deep, trust the line and wait. It’s deeper to the northeast.","Only someone who has towed a boat gets towed in turn.","The day you see a whale is a good day, even with few crabs.","Break ice while it’s small. Worries, too.","The third swell is the biggest. After that it’s calm.","This is it. Write this trench down under your own name. I’ll be waiting on the pier."],finale:["Father’s trench","You wrote a new name on the chart. Your father is waiting on the pier. From now on, there is a different sea every day."]};function wc(s,t){if(t===Zu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===xr||t===ko){let e=s.getIndex();if(e===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=e.count-2,i=[];if(t===xr)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}var Vo=class extends ri{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Ic(e)}),this.register(function(e){return new Pc(e)}),this.register(function(e){return new Bc(e)}),this.register(function(e){return new Hc(e)}),this.register(function(e){return new Vc(e)}),this.register(function(e){return new Nc(e)}),this.register(function(e){return new Dc(e)}),this.register(function(e){return new Uc(e)}),this.register(function(e){return new Oc(e)}),this.register(function(e){return new Cc(e)}),this.register(function(e){return new zc(e)}),this.register(function(e){return new Lc(e)}),this.register(function(e){return new kc(e)}),this.register(function(e){return new Fc(e)}),this.register(function(e){return new Ec(e)}),this.register(function(e){return new Gc(e)}),this.register(function(e){return new Wc(e)})}load(t,e,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let h=Ai.extractUrlBase(t);o=Ai.resolveURL(h,this.path)}else o=Ai.extractUrlBase(t);this.manager.itemStart(t);let a=function(h){i?i(h):console.error(h),r.manager.itemError(t),r.manager.itemEnd(t)},l=new fr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(h){try{r.parse(h,o,function(c){e(c),r.manager.itemEnd(t)},a)}catch(c){a(c)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r,o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===dd){try{o[$t.KHR_BINARY_GLTF]=new Xc(t)}catch(u){i&&i(u);return}r=JSON.parse(o[$t.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let h=new Jc(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){let u=this.pluginCallbacks[c](h);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let c=0;c<r.extensionsUsed.length;++c){let u=r.extensionsUsed[c],d=r.extensionsRequired||[];switch(u){case $t.KHR_MATERIALS_UNLIT:o[u]=new Rc;break;case $t.KHR_DRACO_MESH_COMPRESSION:o[u]=new qc(r,this.dracoLoader);break;case $t.KHR_TEXTURE_TRANSFORM:o[u]=new Yc;break;case $t.KHR_MESH_QUANTIZATION:o[u]=new Kc;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}h.setExtensions(o),h.setPlugins(a),h.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}};function Kx(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}var $t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ec=class{constructor(t){this.parser=t,this.name=$t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],h,c=new bt(16777215);l.color!==void 0&&c.setRGB(l.color[0],l.color[1],l.color[2],Fe);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":h=new Ns(c),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new Ls(c),h.distance=u;break;case"spot":h=new Oo(c),h.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,h.angle=l.spot.outerConeAngle,h.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return h.position.set(0,0,0),h.decay=2,oi(h,l),l.intensity!==void 0&&(h.intensity=l.intensity),h.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(h),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},Rc=class{constructor(){this.name=$t.KHR_MATERIALS_UNLIT}getMaterialType(){return yn}extendParams(t,e,n){let i=[];t.color=new bt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Fe),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,Xe))}return Promise.all(i)}},Cc=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},Ic=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new jt(a,a)}return Promise.all(r)}},Pc=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Lc=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Nc=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new bt(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Fe)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Xe)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Dc=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Uc=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new bt().setRGB(a[0],a[1],a[2],Fe),Promise.all(r)}},Oc=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},zc=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new bt().setRGB(a[0],a[1],a[2],Fe),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Xe)),Promise.all(r)}},Fc=class{constructor(t){this.parser=t,this.name=$t.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},kc=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Bc=class{constructor(t){this.parser=t,this.name=$t.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},Hc=class{constructor(t){this.parser=t,this.name=$t.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let h=n.options.manager.getHandler(a.uri);h!==null&&(l=h)}return this.detectSupport().then(function(h){if(h)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Vc=class{constructor(t){this.parser=t,this.name=$t.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let h=n.options.manager.getHandler(a.uri);h!==null&&(l=h)}return this.detectSupport().then(function(h){if(h)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Gc=class{constructor(t){this.name=$t.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,h=i.byteLength||0,c=i.count,u=i.byteStride,d=new Uint8Array(a,l,h);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(c,u,d,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(c*u);return o.decodeGltfBuffer(new Uint8Array(p),c,u,d,i.mode,i.filter),p})})}else return null}},Wc=class{constructor(t){this.name=$t.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let h of i.primitives)if(h.mode!==Mn.TRIANGLES&&h.mode!==Mn.TRIANGLE_STRIP&&h.mode!==Mn.TRIANGLE_FAN&&h.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let h in o)a.push(this.parser.getDependency("accessor",o[h]).then(c=>(l[h]=c,l[h])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(h=>{let c=h.pop(),u=c.isGroup?c.children:[c],d=h[0].count,p=[];for(let g of u){let x=new At,f=new P,m=new Ln,v=new P(1,1,1),y=new Vi(g.geometry,g.material,d);for(let w=0;w<d;w++)l.TRANSLATION&&f.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,w),l.SCALE&&v.fromBufferAttribute(l.SCALE,w),y.setMatrixAt(w,x.compose(f,m,v));for(let w in l)if(w==="_COLOR_0"){let T=l[w];y.instanceColor=new ei(T.array,T.itemSize,T.normalized)}else w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"&&g.geometry.setAttribute(w,l[w]);ve.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),p.push(y)}return c.isGroup?(c.clear(),c.add(...p),c):p[0]}))}},dd="glTF",yr=12,ld={JSON:1313821514,BIN:5130562},Xc=class{constructor(t){this.name=$t.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,yr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==dd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-yr,r=new DataView(t,yr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===ld.JSON){let h=new Uint8Array(t,yr+o,a);this.content=n.decode(h)}else if(l===ld.BIN){let h=yr+o;this.body=t.slice(h,h+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},qc=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$t.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},h={};for(let c in o){let u=jc[c]||c.toLowerCase();a[u]=o[c]}for(let c in t.attributes){let u=jc[c]||c.toLowerCase();if(o[c]!==void 0){let d=n.accessors[t.attributes[c]],p=Us[d.componentType];h[u]=p.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(c){return new Promise(function(u,d){i.decodeDracoFile(c,function(p){for(let g in p.attributes){let x=p.attributes[g],f=l[g];f!==void 0&&(x.normalized=f)}u(p)},a,h,Fe,d)})})}},Yc=class{constructor(){this.name=$t.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Kc=class{constructor(){this.name=$t.KHR_MESH_QUANTIZATION}},Go=class extends wi{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,h=a*3,c=i-e,u=(n-e)/c,d=u*u,p=d*u,g=t*h,x=g-h,f=-2*p+3*d,m=p-d,v=1-f,y=m-d+u;for(let w=0;w!==a;w++){let T=o[x+w+a],E=o[x+w+l]*c,A=o[g+w+a],I=o[g+w]*c;r[w]=v*T+y*E+f*A+m*I}return r}},Zx=new Ln,Zc=class extends Go{interpolate_(t,e,n,i){let r=super.interpolate_(t,e,n,i);return Zx.fromArray(r).normalize().toArray(r),r}},Mn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Us={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},cd={9728:Ye,9729:He,9984:hc,9985:$s,9986:ds,9987:xn},hd={33071:$n,33648:er,10497:Fn},Sc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},jc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ei={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},jx={CUBICSPLINE:void 0,LINEAR:Ss,STEP:ws},Tc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $x(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new kn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zn})),s.DefaultMaterial}function Wi(s,t,e){for(let n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function oi(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Jx(s,t,e){let n=!1,i=!1,r=!1;for(let h=0,c=t.length;h<c;h++){let u=t[h];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let h=0,c=t.length;h<c;h++){let u=t[h];if(n){let d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(h){let c=h[0],u=h[1],d=h[2];return n&&(s.morphAttributes.position=c),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Qx(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function t_(s){let t,e=s.extensions&&s.extensions[$t.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Ac(e.attributes):t=s.indices+":"+Ac(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+Ac(s.targets[n]);return t}function Ac(s){let t="",e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function $c(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function e_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var n_=new At,Jc=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Kx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Do(this.options.manager):this.textureLoader=new zo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new fr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Wi(r,a,i),oi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[h,c]of o.children.entries())r(c,a.children[h])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[$t.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ai.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=Sc[i.type],a=Us[i.componentType],l=i.normalized===!0,h=new a(i.count*o);return Promise.resolve(new fe(h,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Sc[i.type],h=Us[i.componentType],c=h.BYTES_PER_ELEMENT,u=c*l,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,f;if(p&&p!==u){let m=Math.floor(d/p),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,y=e.cache.get(v);y||(x=new h(a,m*p,i.count*p/c),y=new lr(x,p/c),e.cache.add(v,y)),f=new cr(y,l,d%p/c,g)}else a===null?x=new h(i.count*l):x=new h(a,d,i.count*l),f=new fe(x,l,g);if(i.sparse!==void 0){let m=Sc.SCALAR,v=Us[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,w=i.sparse.values.byteOffset||0,T=new v(o[1],y,i.sparse.count*m),E=new h(o[2],w,i.sparse.count*l);a!==null&&(f=new fe(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let A=0,I=T.length;A<I;A++){let X=T[A];if(f.setX(X,E[A*l]),l>=2&&f.setY(X,E[A*l+1]),l>=3&&f.setZ(X,E[A*l+2]),l>=4&&f.setW(X,E[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=g}return f})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let i=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let h=this.loadImageSource(e,n).then(function(c){c.flipY=!1,c.name=o.name||a.name||"",c.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(c.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return c.magFilter=cd[d.magFilter]||He,c.minFilter=cd[d.minFilter]||xn,c.wrapS=hd[d.wrapS]||Fn,c.wrapT=hd[d.wrapT]||Fn,i.associations.set(c,{textures:t}),c}).catch(function(){return null});return this.textureCache[l]=h,h}loadImageSource(t,e){let n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,l=o.uri||"",h=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){h=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let c=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let g=d;e.isImageBitmapLoader===!0&&(g=function(x){let f=new Ve(x);f.needsUpdate=!0,d(f)}),e.load(Ai.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return h===!0&&a.revokeObjectURL(l),oi(u,o),u.userData.mimeType=o.mimeType||e_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=c,c}assignTexture(t,e,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[$t.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[$t.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[$t.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new dr,fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ur,fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return kn}loadMaterial(t){let e=this,n=this.json,i=this.extensions,r=n.materials[t],o,a={},l=r.extensions||{},h=[];if(l[$t.KHR_MATERIALS_UNLIT]){let u=i[$t.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),h.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new bt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Fe),a.opacity=d[3]}u.baseColorTexture!==void 0&&h.push(e.assignTexture(a,"map",u.baseColorTexture,Xe)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(h.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),h.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),h.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=nn);let c=r.alphaMode||Tc.OPAQUE;if(c===Tc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,c===Tc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==yn&&(h.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new jt(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==yn&&(h.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==yn){let u=r.emissiveFactor;a.emissive=new bt().setRGB(u[0],u[1],u[2],Fe)}return r.emissiveTexture!==void 0&&o!==yn&&h.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Xe)),Promise.all(h).then(function(){let u=new o(a);return r.name&&(u.name=r.name),oi(u,r),e.associations.set(u,{materials:t}),r.extensions&&Wi(i,u,r),u})}createUniqueName(t){let e=pe.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[$t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return ud(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let h=t[a],c=t_(h),u=i[c];if(u)o.push(u.promise);else{let d;h.extensions&&h.extensions[$t.KHR_DRACO_MESH_COMPRESSION]?d=r(h):d=ud(new Ce,h,e),i[c]={primitive:h,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,h=o.length;l<h;l++){let c=o[l].material===void 0?$x(this.cache):this.getDependency("material",o[l].material);a.push(c)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){let h=l.slice(0,l.length-1),c=l[l.length-1],u=[];for(let p=0,g=c.length;p<g;p++){let x=c[p],f=o[p],m,v=h[p];if(f.mode===Mn.TRIANGLES||f.mode===Mn.TRIANGLE_STRIP||f.mode===Mn.TRIANGLE_FAN||f.mode===void 0)m=r.isSkinnedMesh===!0?new bo(x,v):new ue(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),f.mode===Mn.TRIANGLE_STRIP?m.geometry=wc(m.geometry,ko):f.mode===Mn.TRIANGLE_FAN&&(m.geometry=wc(m.geometry,xr));else if(f.mode===Mn.LINES)m=new Ao(x,v);else if(f.mode===Mn.LINE_STRIP)m=new Is(x,v);else if(f.mode===Mn.LINE_LOOP)m=new Eo(x,v);else if(f.mode===Mn.POINTS)m=new Gi(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(m.geometry.morphAttributes).length>0&&Qx(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),oi(m,r),f.extensions&&Wi(i,m,f),e.assignFinalMaterial(m),u.push(m)}for(let p=0,g=u.length;p<g;p++)e.associations.set(u[p],{meshes:t,primitives:p});if(u.length===1)return r.extensions&&Wi(i,u[0],r),u[0];let d=new tn;r.extensions&&Wi(i,d,r),e.associations.set(d,{meshes:t});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new De(Ju.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Rs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),oi(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let h=0,c=o.length;h<c;h++){let u=o[h];if(u){a.push(u);let d=new At;r!==null&&d.fromArray(r.array,h*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[h])}return new wo(a,l)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],l=[],h=[],c=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],g=i.samplers[p.sampler],x=p.target,f=x.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",f)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),h.push(g),c.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(h),Promise.all(c)]).then(function(u){let d=u[0],p=u[1],g=u[2],x=u[3],f=u[4],m=[];for(let v=0,y=d.length;v<y;v++){let w=d[v],T=p[v],E=g[v],A=x[v],I=f[v];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let X=n._createAnimationTracks(w,T,E,A,I);if(X)for(let _=0;_<X.length;_++)m.push(X[_])}return new No(r,void 0,m)})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,h=i.weights.length;l<h;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let h=0,c=a.length;h<c;h++)o.push(n.getDependency("node",a[h]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(h){let c=h[0],u=h[1],d=h[2];d!==null&&c.traverse(function(p){p.isSkinnedMesh&&p.bind(d,n_)});for(let p=0,g=u.length;p<g;p++)c.add(u[p]);return c})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(h){return i._getNodeRef(i.cameraCache,r.camera,h)})),i._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(t)}).forEach(function(h){a.push(h)}),this.nodeCache[t]=Promise.all(a).then(function(h){let c;if(r.isBone===!0?c=new hr:h.length>1?c=new tn:h.length===1?c=h[0]:c=new ve,c!==h[0])for(let u=0,d=h.length;u<d;u++)c.add(h[u]);if(r.name&&(c.userData.name=r.name,c.name=o),oi(c,r),r.extensions&&Wi(n,c,r),r.matrix!==void 0){let u=new At;u.fromArray(r.matrix),c.applyMatrix4(u)}else r.translation!==void 0&&c.position.fromArray(r.translation),r.rotation!==void 0&&c.quaternion.fromArray(r.rotation),r.scale!==void 0&&c.scale.fromArray(r.scale);return i.associations.has(c)||i.associations.set(c,{}),i.associations.get(c).nodes=t,c}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,r=new tn;n.name&&(r.name=i.createUniqueName(n.name)),oi(r,n),n.extensions&&Wi(e,r,n);let o=n.nodes||[],a=[];for(let l=0,h=o.length;l<h;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let c=0,u=l.length;c<u;c++)r.add(l[c]);let h=c=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof fn||d instanceof Ve)&&u.set(d,p);return c.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=h(r),r})}_createAnimationTracks(t,e,n,i,r){let o=[],a=t.name?t.name:t.uuid,l=[];Ei[r.path]===Ei.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let h;switch(Ei[r.path]){case Ei.weights:h=ni;break;case Ei.rotation:h=ii;break;case Ei.position:case Ei.scale:h=si;break;default:switch(n.itemSize){case 1:h=ni;break;case 2:case 3:default:h=si;break}break}let c=i.interpolation!==void 0?jx[i.interpolation]:Ss,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let g=new h(l[d]+"."+Ei[r.path],e.array,u,c);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=$c(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof ii?Zc:Go;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function i_(s,t,e){let n=t.attributes,i=new sn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,h=a.max;if(l!==void 0&&h!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(h[0],h[1],h[2])),a.normalized){let c=$c(Us[a.componentType]);i.min.multiplyScalar(c),i.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new P,l=new P;for(let h=0,c=r.length;h<c;h++){let u=r[h];if(u.POSITION!==void 0){let d=e.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let x=$c(Us[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new dn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function ud(s,t,e){let n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=jc[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){let o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return ie.workingColorSpace!==Fe&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ie.workingColorSpace}" not supported.`),oi(s,t),i_(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Jx(s,t.targets,e):s})}var s_=9.8,ai=5,Os=3,Wo=12,on=256,fd=96,pd=[44,27,17,10.5,6.3],r_=[0,.38,-.52,.95,-1.15],o_=[.24,.17,.1,.06,.035],a_=[1.25,.72,.38,.17,.08],l_=[0,1.7,4.1,2.6,5.2],Qc=1.15,qo=`uniform vec3 uTop,uHor,uGlow,uSd,uSc;
vec3 skyc(vec3 v){float y=max(v.y,0.);vec3 c=mix(uHor,uTop,pow(smoothstep(0.,.62,y),.55));vec2 a=normalize(v.xz+1e-4),b=normalize(uSd.xz+1e-4);float g=max(dot(a,b),0.);c=mix(c,uGlow,pow(g,3.)*exp(-y*5.5)*.95);float s=max(dot(normalize(v),uSd),0.);return c+uSc*(pow(s,24.)*.22+pow(s,6.)*.06);}`,md=(s,t,e)=>s+(t-s)*e,Xo=class{constructor(t){this.t=0,this.state=.2,this.wind=.4,this.shelter={x:0,z:-20,a:60,b:190,min:.14},this.w=pd.map((c,u)=>({k:2*Math.PI/c,w:Math.sqrt(s_*2*Math.PI/c),a:0,dx:0,dz:1,p:0})),this.sw=Array.from({length:Os},()=>({dx:0,dz:-1,s:0,h:0,v:11}));let e=this.u={w1:{value:pd.map(()=>new qt)},ph:{value:new Float32Array(ai)},sw:{value:this.sw.map(()=>new qt)},sh:{value:new qt},shm:{value:.14},uTime:{value:0},uTop:{value:new bt},uHor:{value:new bt},uGlow:{value:new bt},uSd:{value:new P(0,.2,1)},uSc:{value:new bt},uDeep:{value:new bt("#06283a")},uSss:{value:new bt("#1f8f8a")},uFog:{value:.004},nt:{value:c_()},fm:{value:null},lp:{value:Array.from({length:4},()=>new qt(0,-99,0,0))},lc:{value:Array.from({length:4},()=>new bt(0))},bi:{value:[new At,new At]},hl:{value:[new qt(1,4,.5,0),new qt(1,4,.5,0)]},uCalm:{value:0}};this.foam=new Uint8Array(on*on),this.ft=new Hi(this.foam,on,on,gr),this.ft.wrapS=this.ft.wrapT=Fn,this.ft.magFilter=this.ft.minFilter=He,e.fm.value=this.ft,this.row=0,this.dirty=0;let n=t?96:120,i=t?120:160,r=new Float32Array((n*i+1)*3),o=[],a=0,l=(900/.5)**(1/n);for(let c=0;c<n;c++){a=c<26?(c+1)*.42:a*md(1.045,1.13,Math.min(1,(c-26)/(n*.5))),c===n-1&&(a=1500);for(let u=0;u<i;u++){let d=(u+(c&1)*.5)/i*2*Math.PI,p=(c*i+u+1)*3;r[p]=Math.sin(d)*a,r[p+2]=Math.cos(d)*a}}for(let c=0;c<i;c++)o.push(0,1+c,1+(c+1)%i);for(let c=0;c<n-1;c++)for(let u=0;u<i;u++){let d=1+c*i+u,p=1+c*i+(u+1)%i,g=d+i,x=p+i;c&1?o.push(d,g,x,d,x,p):o.push(d,g,p,p,g,x)}let h=new Ce;h.setAttribute("position",new fe(r,3)),h.setIndex(o),this.mesh=new ue(h,new Ze({uniforms:e,vertexShader:`uniform vec4 w1[${ai}],sw[${Os}],sh;uniform float ph[${ai}],shm;varying vec2 x0;varying vec3 wp;varying float amp;
    void main(){vec2 p=(modelMatrix*vec4(position,1.)).xz;x0=p;float r=length(position.xz);amp=mix(shm,1.,smoothstep(sh.z,sh.w,length(p-sh.xy)));vec3 o=vec3(p.x,0.,p.y);
    for(int i=0;i<${ai};i++){float th=dot(w1[i].xy,p)*w1[i].z+ph[i],a=w1[i].w*amp*smoothstep(24.,8.,r*.09*w1[i].z*2.);o.xz+=w1[i].xy*a*${Qc}*cos(th);o.y+=a*sin(th);}
    for(int i=0;i<${Os};i++){float d=(dot(sw[i].xy,p)-sw[i].z)/${Wo}.;o.y+=sw[i].w*exp(-d*d);}
    wp=o;gl_Position=projectionMatrix*viewMatrix*vec4(o,1.);}`,fragmentShader:`uniform vec4 w1[${ai}],sw[${Os}],lp[4],hl[2];uniform float ph[${ai}],uTime,uFog,uCalm;uniform vec3 uDeep,uSss,lc[4];uniform mat4 bi[2];uniform sampler2D nt,fm;varying vec2 x0;varying vec3 wp;varying float amp;
    ${qo}
    void main(){vec3 tv=cameraPosition-wp;float ds=length(tv);vec3 V=tv/ds;float hf=0.,sd=0.;
    for(int i=0;i<2;i++){if(hl[i].x<=0.)continue;vec3 q=(bi[i]*vec4(wp,1.)).xyz;float t=(q.z/hl[i].y+1.)*.5;float hw=hl[i].x*(t<.5?.93+.07*t:1.-pow(clamp((t-.5)*2.,0.,1.),2.5));float e=abs(q.x)-hw,ez=abs(q.z)-hl[i].y;float o=max(e,ez);if(o<-.1&&q.y>hl[i].z-.15)discard;hf=max(hf,smoothstep(.75,-.05,o)*(.35+hl[i].w));sd=max(sd,smoothstep(1.6,-.3,o));}
    vec3 n=vec3(0.,1.,0.);float J=0.;for(int i=0;i<${ai};i++){float th=dot(w1[i].xy,x0)*w1[i].z+ph[i],f=w1[i].w*w1[i].z*amp*smoothstep(260.,60.,ds*w1[i].z);n.xz-=w1[i].xy*f*cos(th);J+=f*sin(th);}
    for(int i=0;i<${Os};i++){float d=(dot(sw[i].xy,x0)-sw[i].z)/${Wo}.;n.xz+=sw[i].xy*sw[i].w*2.*d/${Wo}.*exp(-d*d);}
    float near=smoothstep(90.,6.,ds),mid=smoothstep(420.,40.,ds);vec2 wd=w1[0].xy;
    vec4 a=texture2D(nt,x0*.21+wd*uTime*.09),b=texture2D(nt,x0.yx*.083-wd.yx*uTime*.035+.3),c=texture2D(nt,x0*.021+vec2(uTime*.008,.2));
    vec2 dn=(a.xy-.5)*near*.6+(b.xy-.5)*mid*.62+(c.xy-.5)*.3*smoothstep(700.,120.,ds);n.xz+=dn*mix(.5,1.,uCalm);n=normalize(n);
    if(dot(n,V)<.02)n=normalize(n+V*.12);
    vec3 R=reflect(-V,n);R.y=abs(R.y)+.015;float F=.025+.86*pow(1.-max(dot(n,V),0.),4.6);
    vec3 col=uDeep*(.75+.5*n.y);float cr=clamp(wp.y*.42/(.35+uCalm)+J*1.5,0.,1.);vec3 toS=normalize(vec3(uSd.x,.0,uSd.z));
    col+=uSss*(cr*cr*(.24+.75*pow(max(dot(-V,toS),0.),2.))+.08*max(0.,n.x*uSd.x+n.z*uSd.z+.3));
    vec3 refl=skyc(normalize(R));float sp=max(dot(normalize(R),uSd),0.);refl+=uSc*(pow(sp,420.)*7.+pow(sp,60.)*.55);
    for(int i=0;i<4;i++){vec3 L=lp[i].xyz-wp;float d=length(L);L/=d;float s=max(dot(normalize(R),L),0.);float at=lp[i].w/(1.+d*d*.012);refl+=lc[i]*(pow(s,90.)*3.2+pow(s,14.)*.22)*at;col+=lc[i]*(uSss+.06)*at*max(dot(n,L),0.)*1.15/(1.+d*.12);}
    col=mix(col,refl,F);col*=1.-.55*sd;
    vec2 fu=wp.xz/${fd}.;float wk=texture2D(fm,fu).r;float ew=smoothstep(46.,36.,max(abs(wp.x-cameraPosition.x),abs(wp.z-cameraPosition.z)));wk*=ew;
    float pat=texture2D(nt,x0*.11+dn*.03).b,p2=texture2D(nt,x0*.31-wd*uTime*.02).b;pat=pat*.62+p2*.5;
    float fo=max(max(smoothstep(.27,.62,J+.05*dn.x)*uCalm*1.1,wk*.98),hf*.8);fo=smoothstep(1.02-fo,1.38-fo,pat+.18)*step(.02,fo);
    vec3 fc=mix(uHor,uTop,.35)*.75+uSc*.16*max(0.,n.x*uSd.x+n.y*uSd.y+n.z*uSd.z+.25)+.1;for(int i=0;i<4;i++){float d=distance(lp[i].xyz,wp);fc+=lc[i]*lp[i].w*.34/(1.+d*d*.03);}
    col=mix(col,fc,clamp(fo,0.,1.)*.86);
    float fg=1.-exp(-pow(ds*uFog,1.5));vec3 vd=-V;vd.y=.015;col=mix(col,skyc(normalize(vd)),fg);
    gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this._o={x:0,y:0,z:0},this.step(0)}set(t,e){this.state=t,this.wind=e??this.wind}step(t){this.t+=t;let e=this.state,n=Math.max(0,Math.min(1.25,e));for(let h=0;h<ai;h++){let c=this.w[h],u=this.wind+r_[h];c.dx=Math.sin(u),c.dz=Math.cos(u),c.a=md(o_[h],a_[h],n),c.p=(l_[h]-c.w*this.t)%(2*Math.PI),this.u.w1.value[h].set(c.dx,c.dz,c.k,c.a),this.u.ph.value[h]=c.p}for(let h=0;h<Os;h++){let c=this.sw[h];c.s+=c.v*t,this.u.sw.value[h].set(c.dx,c.dz,c.s,c.h)}let i=this.shelter;this.u.sh.value.set(i.x,i.z,i.a,i.b),this.u.shm.value=i.min,this.u.uTime.value=this.t%1e3,this.u.uCalm.value=Math.min(1,.25+n);let r=this.foam,o=this.row,a=on*on/8,l=o*a;if(t){for(let h=l;h<l+a;h++){let c=r[h];c&&(r[h]=c>90?c-3:c-1)}this.row=(o+1)%8}t&&++this.dirty>1&&(this.dirty=0,this.ft.needsUpdate=!0)}amp(t,e){let n=this.shelter,i=Math.hypot(t-n.x,e-n.z),r=Math.min(1,Math.max(0,(i-n.a)/(n.b-n.a)));return n.min+(1-n.min)*r*r*(3-2*r)}h(t,e,n=0){let i=t,r=e,o=0;for(let a=0;a<3;a++){let l=0,h=0;o=0;let c=this.amp(i,r);for(let u=0;u<ai;u++){let d=this.w[u],p=(d.dx*i+d.dz*r)*d.k+d.p-d.w*n,g=d.a*c;l+=d.dx*g*Qc*Math.cos(p),h+=d.dz*g*Qc*Math.cos(p),o+=g*Math.sin(p)}a<2&&(i=t-l,r=e-h)}for(let a of this.sw)if(a.h){let l=(a.dx*i+a.dz*r-a.s-a.v*n)/Wo;o+=a.h*Math.exp(-l*l)}return o}stamp(t,e,n,i){let r=on/fd,o=t*r,a=e*r,l=n*r,h=this.foam;for(let c=Math.floor(a-l);c<=a+l;c++)for(let u=Math.floor(o-l);u<=o+l;u++){let d=Math.hypot(u-o,c-a)/l;if(d>=1)continue;let p=(c%on+on)%on*on+(u%on+on)%on,g=i*(1-d*d)*255;h[p]<g&&(h[p]=g)}}wipe(){this.foam.fill(0),this.ft.needsUpdate=!0;for(let t of this.sw)t.h=0}at(t){this.mesh.position.set(t.x,0,t.z)}};function c_(){let t=new Float32Array(65536),e=new Uint8Array(256*256*4),n=5,i=()=>(n=n*16807%2147483647)/2147483647,r=[];for(let h=0;h<46;h++){let c=i()*6.283,u=2+i()**1.6*24,d=Math.round(Math.cos(c)*u),p=Math.round(Math.sin(c)*u),g=Math.hypot(d,p)||1;r.push([d,p,i()*6.28,1/g**1.15])}for(let h=0;h<256;h++)for(let c=0;c<256;c++){let u=0;for(let d of r){let p=Math.sin((d[0]*c+d[1]*h)/256*6.2832+d[2]);u+=(1-Math.abs(p))*d[3]}t[h*256+c]=u}let o=15,a=[];for(let h=0;h<o*o;h++)a.push([i(),i()]);for(let h=0;h<256;h++)for(let c=0;c<256;c++){let u=(y,w)=>t[(w+256)%256*256+(y+256)%256],d=(h*256+c)*4;e[d]=Math.max(0,Math.min(255,128+(u(c-1,h)-u(c+1,h))*420)),e[d+1]=Math.max(0,Math.min(255,128+(u(c,h-1)-u(c,h+1))*420));let p=c/256*o,g=h/256*o,x=Math.floor(p),f=Math.floor(g),m=9,v=9;for(let y=-1;y<2;y++)for(let w=-1;w<2;w++){let T=a[(f+y+o)%o*o+(x+w+o)%o],E=Math.hypot(x+w+T[0]-p,f+y+T[1]-g);E<m?(v=m,m=E):E<v&&(v=E)}e[d+2]=Math.max(0,Math.min(255,255*(1-Math.min(1,(v-m)*1.7))*.75+t[h*256+c]%1*60)),e[d+3]=255}let l=new Hi(e,256,256);return l.wrapS=l.wrapT=Fn,l.magFilter=He,l.minFilter=xn,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,l}var th={boat1:{L:8.8,B:3.1,yd:.52,G:1.12,v:6.6,turn:.62,ax:-1.37,az:-1.14,tz:-2.45,ty:1.2,hz:-1.27,q:1,wz:1.35,ww:1.75,ph:1.55,my:4.1,lamp:2.6,stern:-4.4,stack:[.7,-3.66]},boat2:{L:12.6,B:4,yd:.78,G:1.5,v:7.8,turn:.56,ax:-1.82,az:-1.89,tz:-3.4,ty:1.46,hz:-2.04,q:1.15,wz:1.9,ww:2.4,ph:1.7,my:5,lamp:3.4,stern:-6.3,stack:[1.08,-5.3]},boat3:{L:17.5,B:5.2,yd:1.1,G:2,v:9,turn:.52,ax:-2.42,az:-3.3,tz:-5,ty:1.78,hz:-3.47,q:1.3,wz:2.6,ww:3.3,ph:1.9,my:6.2,lamp:4.4,stern:-8.75,stack:[1.6,-7.4]}},Yo=(s,t,e)=>s<t?t:s>e?e:s,Ko=class{constructor(t){this.sea=t,this.id="boat1",this.x=this.z=this.y=0,this.h=0,this.vx=this.vz=this.vy=0,this.pitch=this.roll=this.wp=this.wr=this.wh=0,this.rud=this.thr=0,this.power=1,this.slam=0,this.sp=0,this.air=0,this.ice=0,this.cool=0,this.pts=[],this.set("boat1")}set(t){this.id=t;let e=this.H=th[t];this.pts=[];for(let n of[-.42,0,.4])for(let i of[-1,0,1])this.pts.push([i*e.B*.4,0,n*e.L]);this.k=2.6/(e.L/8.8)**.5}place(t,e,n){this.x=t,this.z=e,this.h=n,this.vx=this.vz=this.vy=this.pitch=this.roll=this.wp=this.wr=this.wh=0,this.y=this.sea.h(t,e);for(let i=0;i<90;i++)this.step(1/60,!0)}out(t,e){let n=Math.cos(this.pitch),i=Math.sin(this.pitch),r=Math.cos(this.roll),o=Math.sin(this.roll),a=Math.cos(this.h),l=Math.sin(this.h),h=t[0]*r-t[1]*o,c=t[0]*o+t[1]*r,u=c*n-t[2]*i,d=c*i+t[2]*n;return e.x=this.x+h*a+d*l,e.y=this.y+u,e.z=this.z-h*l+d*a,e}step(t,e){let n=this.H,i=this.sea,r=Math.cos(this.h),o=Math.sin(this.h),a=n.L/8.8,l=0,h=0,c=0,u=0,d=0,p=0,g=Math.sin(this.pitch),x=Math.sin(this.roll);for(let at of this.pts){let Jt=this.x+at[0]*r+at[2]*o,ee=this.z-at[0]*o+at[2]*r,Y=i.h(Jt,ee),nt=this.y-at[2]*g+at[0]*x-.5*a,vt=this.vy-at[2]*this.wp+at[0]*this.wr,mt=Yo(Y-nt,0,1.35*a),Et=mt*this.k,It=(i.h(Jt,ee,.05)-Y)/.05;mt>0&&(Et-=(vt-It)*.52,u++),l+=Et,h-=Et*at[2],c+=Et*at[0]}let f=this.pts.length,m=.5*a*this.k*f;l=(l-m-this.ice*1.5)*(9.8/m);let v=this.vy;this.vy+=l*t,this.vy*=1-.25*t,this.y+=this.vy*t;let y=f*(n.L*.33)**2*.62,w=f*(n.B*.4)**2*.8;this.wp+=(h/y*(9.8/(.5*a*this.k))*.5-this.wp*.7-this.pitch*.5)*t,this.wr+=(c/w*(9.8/(.5*a*this.k))*.42-this.wr*(.55+.03*Math.abs(this.sp))-this.roll*.35+this.rud*this.sp*.075)*t,this.pitch=Yo(this.pitch+this.wp*t,-.6,.6),this.roll=Yo(this.roll+this.wr*t,-.62,.62);let T=this.x+o*n.L*.42,E=this.z+r*n.L*.42,A=i.h(T,E),I=this.y-n.L*.42*g,X=this.vy-n.L*.42*this.wp-(i.h(T,E,.05)-A)/.05,_=A-I;if(this.slam=0,_>-.15*a&&X<-1.5){let at=-X*(.55+Math.abs(this.sp)*.1)-1.1;at>0&&this.cool<=0&&(this.slam=at,this.cool=.55)}if(this.cool-=t,this.dep=_,e)return;let S=this.vx*o+this.vz*r,z=this.vx*r-this.vz*o,U=n.L*.4,H=(i.h(this.x+o*U,this.z+r*U)-i.h(this.x-o*U,this.z-r*U))/(2*U),$=(i.h(this.x+r*1.5,this.z-o*1.5)-i.h(this.x-r*1.5,this.z+o*1.5))/3,V=n.v*this.power*(1-this.ice*.25),it=this.thr>=0?this.thr*V*.62:this.thr*V*.3,G=S+(it-S*.62-H*5.4-(this.slam?this.slam*6:0))*t,dt=z+(-z*1.7-$*3.6)*t;this.sp=G,this.vx=o*G+r*dt,this.vz=r*G-o*dt;let pt=this.rud*n.turn*Yo(.35+Math.abs(G)/(n.v*.7),0,1.1)*(G<-.4?-1:1);this.wh+=(pt-this.wh)*t*2.1,this.h+=this.wh*t,this.x+=this.vx*t,this.z+=this.vz*t}};var h_=globalThis.pogl,u_=(s,t)=>h_?.asset?.(t==="glb"?s+"_model":s)||`assets/${s}.${t}`,Zo=s=>new bt(s),vr=(s=0,t=0,e=0)=>new P(s,t,e),gd=(s,t,e)=>Math.min(e,Math.max(t,s)),jo=[[0,"#0b2450","#2c5f8c","#4f86a8","#9fc4ff",.5,1.15,"#a9c8ff","#7ba3d8","#1c3144",1.05,"#062a3e","#157d86",1],[.4,"#123463","#4a7ba0","#d98d6c","#ffb38a",.42,1.1,"#b7c9f2","#8fadd8","#2a3a48",1.1,"#073349","#1a8d92",1],[.68,"#2b5b93","#a9a7b4","#ff9d5a","#ffb070",.05,2.1,"#ffb487","#a3b4dc","#4d4648",1.15,"#0a3d52","#27a19d",.8],[.85,"#3f7fb8","#e8c49b","#ffc46a","#ffd38a",.13,3.1,"#ffd09a","#b9cbe8","#6b5c4c",1.2,"#0b4a62","#2fb0a6",.4],[1,"#3d8bcb","#cfe2e8","#ffe3a8","#fff0c8",.34,3.3,"#ffeccb","#cfe2fa","#7b7462",1.25,"#0c5570","#35b8ac",.1]],$o=["#f2f1ea","#d8432b","#1f6fae","#1f8a6a","#f0b52c","#2b3440"],Jo=["#f6f3e6","#e23f2e","#ffce3a","#3a8fd6","#46b06a"],bn={snow:["crab","#cf5220",1],fem:["crabf","#9c4a28",.84],small:["crab","#d07038",.62],bak:["crab","#d8440f",1.2],red:["crab","#e01c08",1.08],hair:["crabh","#a86a3a",1],giant:["crab","#f07a2c",2.3]};async function xd(s,t){let e=new Vo,n=new ar,i=new Map,r=q=>(i.has(q)||i.set(q,pogl.need(q).then(()=>e.loadAsync(u_(q,"glb"))).then(J=>(J.scene.updateMatrixWorld(!0),J.scene)).catch(J=>{throw i.delete(q),J})),i.get(q));s.shadowMap.enabled=!0,s.shadowMap.type=lc;let o=new Ns("#fff",3),a=new Uo("#fff","#888",1),l=new Ls("#ffdf9e",0,26,1.5);o.castShadow=!0,o.shadow.mapSize.setScalar(t?1024:2048),o.shadow.bias=-5e-4,o.shadow.normalBias=.03,n.add(o,o.target,a,l),n.fog=new Mo("#fff",1,2);let h=new Xo(t),c=h.u,u=new Ko(h);n.add(h.mesh);let d={value:1},p={value:0},g=(q,J)=>(q.onBeforeCompile=Q=>{for(let yt of["uTop","uHor","uGlow","uSd","uSc","uFog"])Q.uniforms[yt]=c[yt];Q.uniforms.glow=d,Q.uniforms.time=p,Q.fragmentShader=Q.fragmentShader.replace("#include <common>",`#include <common>
uniform float uFog,glow;${qo}`).replace("#include <roughnessmap_fragment>","float sf=vColor.a;float roughnessFactor=sf>.87?.86:sf>.62?.36:sf>.37?.33:sf>.12?.06:.4;").replace("#include <metalnessmap_fragment>","float metalnessFactor=(sf>.37&&sf<.62)?.75:0.;").replace("#include <emissivemap_fragment>","if(sf<.12)totalEmissiveRadiance+=vColor.rgb*(.25+glow*1.7);").replace("#include <opaque_fragment>",`diffuseColor.a=1.;
#include <opaque_fragment>`).replace("#include <fog_fragment>","").replace("#include <tonemapping_fragment>",`vec3 fw=(vec4(vViewPosition,0.)*viewMatrix).xyz;float fd=length(fw);fw=-fw/fd;fw.y=max(fw.y*.5,.015);gl_FragColor.rgb=mix(gl_FragColor.rgb,skyc(normalize(fw)),1.-exp(-pow(fd*uFog,1.5)));
#include <tonemapping_fragment>`),J&&(Q.vertexShader=Q.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 wr;uniform float time;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float wl=max(0.,abs(position.x)-.062),wq=time*10.+wr.y+position.z*48.+sign(position.x)*1.6;transformed.y+=(sin(wq)*.55+.25*sin(wq*.43))*wl*wr.x;transformed.z+=cos(wq*.9)*wl*.42*wr.x;`))},q.customProgramCacheKey=()=>J?"surfw":"surf",q),x=(q,J)=>g(new kn({vertexColors:!0,envMapIntensity:.9,...q}),J),f=x(),m=x(),v=x(),y=x({side:nn}),w=x({side:nn}),T=(q,J=!0,Q=f)=>q.traverse(yt=>{yt.isMesh&&(yt.material=Q,yt.castShadow=J,yt.receiveShadow=!0)}),E=q=>{let J=q.geometry.clone(),Q=J.attributes.position,yt=Q.count,Tt=new Float32Array(yt*3),Ut=vr();q.updateWorldMatrix(!0,!1);for(let Zt=0;Zt<yt;Zt++)Ut.fromBufferAttribute(Q,Zt).applyMatrix4(q.matrixWorld),Tt.set([Ut.x,Ut.y,Ut.z],Zt*3);return J.setAttribute("position",new fe(Tt,3)),J.computeBoundingSphere(),J.computeBoundingBox(),J},A=new ue(new Io(1400,40,24),new Ze({side:Ke,depthWrite:!1,fog:!1,uniforms:{uTop:c.uTop,uHor:c.uHor,uGlow:c.uGlow,uSd:c.uSd,uSc:c.uSc,uTime:c.uTime,night:{value:1},cloud:{value:.5}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float uTime,night,cloud;${qo}
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec3 v=normalize(d);vec3 c=skyc(v);float y=max(v.y,0.);vec2 sp=v.xz/(1.+y)*70.;vec2 id=floor(sp);float st=step(.965,h(id))*smoothstep(.32,.05,length(fract(sp)-.5))*smoothstep(.06,.3,y)*night;c+=st*vec3(.9,.95,1.)*(.35+.4*sin(uTime*2.+h(id+3.)*40.));
    vec2 q=v.xz/(y+.12)*.9+vec2(uTime*.004,0.);float f=n(q)*.5+n(q*2.2+3.)*.27+n(q*4.6+9.)*.15+n(q*9.5)*.08;float k=smoothstep(.62-cloud*.3,.86-cloud*.2,f)*smoothstep(.0,.13,y)*smoothstep(.95,.35,y);float g=max(dot(v,uSd),0.);vec3 cc=mix(uTop*.75+uHor*.25,uGlow*1.05+uSc*.25,clamp(pow(g,3.)*.9+.18*(1.-night),0.,1.));c=mix(c,cc,k*.72);
    float s=max(dot(v,uSd),0.);c+=uSc*(smoothstep(.99955,.9998,s)*6.+pow(s,700.)*1.6)*(1.-k*.6)*step(-.02,v.y);gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}));A.renderOrder=-2,A.frustumCulled=!1,n.add(A);let I=t?520:900,X=new Float32Array(I*3),_=new Float32Array(I*4),S=new Float32Array(I),z=Array.from({length:I},()=>({l:0,m:1,x:0,y:0,z:0,g:9,s:0,a:1,k:0})),U=new Ce;U.setAttribute("position",new fe(X,3)),U.setAttribute("col",new fe(_,4)),U.setAttribute("size",new fe(S,1));let H=new Ze({transparent:!0,depthWrite:!1,uniforms:{h:{value:700}},vertexShader:"attribute vec4 col;attribute float size;varying vec4 c;uniform float h;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(size*h/max(.3,-p.z),220.);c.a*=smoothstep(.4,1.4,-p.z);gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=c.a*smoothstep(1.,.1,d);if(a<.01)discard;gl_FragColor=vec4(c.rgb,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),$=new Gi(U,H);$.frustumCulled=!1,$.renderOrder=6,n.add($);let V=0,it=(q,J,Q,yt,Tt,Ut,Zt,Me,Bt,ge,xe=9,Ee=0)=>{let se=V=(V+1)%I,Te=z[se];Te.l=Te.m=Zt,Te.x=yt,Te.y=Tt,Te.z=Ut,Te.g=xe,Te.s=Me,Te.k=Ee,Te.a=ge,X[se*3]=q,X[se*3+1]=J,X[se*3+2]=Q,_[se*4]=Bt.r,_[se*4+1]=Bt.g,_[se*4+2]=Bt.b},G=t?5e3:8e3,dt=new Ce,pt=new Float32Array(G*3);for(let q=0;q<G*3;q++)pt[q]=Math.random()*30;dt.setAttribute("position",new fe(pt,3));let at=new Gi(dt,new Ze({transparent:!0,depthWrite:!1,uniforms:{t:p,a:{value:0},w:{value:vr(3,0,1)},h:H.uniforms.h,c:{value:Zo("#fff")}},vertexShader:"uniform float t,h;uniform vec3 w;varying float f;void main(){vec3 p=position+vec3(w.x*t+sin(t+position.y)*.6,-t*3.2-w.y,w.z*t);p=mod(p-cameraPosition,30.)-15.;f=smoothstep(15.,8.,length(p))*smoothstep(.6,2.,length(p));vec4 q=viewMatrix*vec4(p+cameraPosition,1.);gl_PointSize=max(1.5,(.07+.05*fract(position.x*7.))*h/max(.5,-q.z));gl_Position=projectionMatrix*q;}",fragmentShader:`uniform float a;uniform vec3 c;varying float f;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c,min(1.,a*1.3)*f*smoothstep(1.,.5,d));
#include <colorspace_fragment>
}`}));at.frustumCulled=!1,at.renderOrder=7,at.visible=!1,n.add(at);let[,Jt,ee,Y,nt]=await Promise.all(["boat1","crab","person","pot","buoy"].map(r)),vt=Zo("#fff"),mt=60,Et=new ve,It=Zo("#fff"),Gt=(q,J,Q=f)=>{let yt=new Vi(q,Q,J);return yt.count=0,yt.frustumCulled=!1,yt.castShadow=yt.receiveShadow=!0,yt.setColorAt(0,vt),n.add(yt),yt},re=x({},!0),kt={},C=new or({depthPacking:xc}),ke=(q,J,Q)=>{let yt=E(J.children[0]);yt.setAttribute("wr",new ei(new Float32Array(Q*2),2)),kt[q]=Gt(yt,Q,re),kt[q].max=Q,kt[q].customDepthMaterial=C};ke("crab",Jt,mt);let Yt={},te=null,Nt=()=>te||(te=Promise.all(["crabf","crabh","items"].map(r)).then(([q,J,Q])=>{ke("crabf",q,26),ke("crabh",J,10);for(let yt of Q.children){let Tt=new ue(E(yt),f);Tt.castShadow=Tt.receiveShadow=!0,Tt.visible=!1,n.add(Tt),Yt[yt.name]=Tt}},q=>{throw te=null,q})),de=Gt(E(Y.children[0]),14,w),zt=Gt(E(nt.getObjectByName("buoy")),9,w),R=new ue(E(nt.getObjectByName("old")),w);R.castShadow=!0,R.visible=!1,n.add(R);let M=new Vi(new Po(.02,.0045,5,12),new kn({color:"#ffd23a",roughness:.4}),20);M.count=0,M.frustumCulled=!1,n.add(M);let O=18,Z=new Co(1,1,1,6,O,!0),tt=new ue(Z,new kn({color:"#e0c98c",roughness:.9}));tt.frustumCulled=!1,tt.visible=!1,n.add(tt);let j=(q,J,Q,yt=.017,Tt=0)=>{tt.visible=!0;let Ut=Z.attributes.position;for(let Zt=0;Zt<=O;Zt++){let Me=Zt/O,Bt=4*Me*(1-Me),ge=q.x+(J.x-q.x)*Me+Math.sin(p.value*70+Zt)*Tt*Bt,xe=q.y+(J.y-q.y)*Me-Q*Bt,Ee=q.z+(J.z-q.z)*Me+Math.cos(p.value*63+Zt)*Tt*Bt;for(let se=0;se<7;se++){let Te=se/6*6.2832,Hn=Zt*7+se;Ut.array[Hn*3]=ge+Math.cos(Te)*yt,Ut.array[Hn*3+1]=xe+Math.sin(Te)*yt*.4,Ut.array[Hn*3+2]=Ee+Math.sin(Te)*yt}}Ut.needsUpdate=!0},wt=12,rt={};for(let q of ee.children)rt[q.name]=Gt(E(q),wt*(/arm|thigh|shin/.test(q.name)?2:1));let ft=new At,Kt=new At,st=new rn,_t=new At,Lt=0,Pt=(q,J,Q,yt,Tt,Ut,Zt,Me,Bt,ge,xe)=>(Kt.makeRotationFromEuler(st.set(Zt,Me,Bt)),ft.copy(Q).multiply(ut.makeTranslation(yt,Tt,Ut)).multiply(Kt).multiply(ut.makeTranslation(-0,-ge,0)),q.setMatrixAt(J,ft),q.setColorAt(J,xe),ft),ut=new At,Wt=new At,Dt=Zo("#fff"),le=(q,J,Q,yt,Tt)=>{let Ut=Lt++;if(Ut>=wt)return;_t.copy(q).multiply(ut.makeTranslation(0,-(J.s||0),0));let Zt=L.copy(_t).multiply(ut.makeTranslation(0,.95,0)).multiply(Kt.makeRotationFromEuler(st.set(J.l||0,J.t||0,J.r||0))).multiply(ut.makeTranslation(0,-.95,0));rt.torso.setMatrixAt(Ut,Zt),rt.torso.setColorAt(Ut,Q);let Me=Tt?rt.headB:rt.headA,Bt=Tt?rt.headA:rt.headB;Pt(Me,Ut,Zt,0,1.5,0,J.n||0,J.m||0,0,1.5,Dt),Bt.setMatrixAt(Ut,ut.makeScale(0,0,0)),Bt.setColorAt(Ut,Dt);for(let[ge,xe,Ee]of[[1,J.a,0],[-1,J.b,1]])Wt.copy(Pt(rt.uarm,Ut*2+Ee,Zt,ge*.215,1.42,0,-xe[0],0,ge*xe[1],1.42,Q)),Pt(rt.farm,Ut*2+Ee,Wt,0,1.14,0,-xe[2],0,0,1.14,Q);for(let[ge,xe,Ee]of[[1,J.c,0],[-1,J.d,1]])Wt.copy(Pt(rt.thigh,Ut*2+Ee,_t,ge*.095,.92,0,-xe[0],0,ge*.05,.92,yt)),Pt(rt.shin,Ut*2+Ee,Wt,0,.5,0,xe[1],0,0,.5,yt)},L=new At,gt=q=>{Lt=0,q(le);for(let[J,Q]of Object.entries(rt)){let yt=Lt*(/arm|thigh|shin/.test(J)?2:1);Q.count=yt,Q.instanceMatrix.needsUpdate=!0,Q.instanceColor&&(Q.instanceColor.needsUpdate=!0)}},W=q=>{for(let Q of Object.values(kt))Q.count=0;let J=0;for(let Q of q){if(Q.hide)continue;let yt=bn[Q.k],Tt=kt[yt[0]],Ut=Tt?.count;if(!Tt||Ut>=Tt.max)continue;Tt.count++,Et.position.set(Q.x,Q.y,Q.z),Et.rotation.set(Q.rx||0,Q.ry||0,Q.rz||0,"YXZ"),Et.scale.setScalar(yt[2]*(Q.s||1)),Et.updateMatrix(),Q.m&&Et.matrix.premultiply(Q.m),Tt.setMatrixAt(Ut,Et.matrix),Tt.setColorAt(Ut,It.set(yt[1]));let Zt=Tt.geometry.attributes.wr;Zt.setXY(Ut,Q.w??.5,Q.ph||0),Zt.needsUpdate=!0,Q.band&&J<20&&(ft.copy(Et.matrix).multiply(ut.makeTranslation(.085*1,.075,.045)).multiply(Kt.makeRotationFromEuler(st.set(.4,1.2,0))),M.setMatrixAt(J++,ft))}M.count=J,J&&(M.instanceMatrix.needsUpdate=!0);for(let Q of Object.values(kt))Q.count&&(Q.instanceMatrix.needsUpdate=!0,Q.instanceColor.needsUpdate=!0)},K=new tn;K.rotation.order="YXZ",n.add(K);let lt=new tn;lt.rotation.order="YXZ",lt.visible=!1,n.add(lt);let ct={},Qt=null,we=(q,J,Q)=>{J.clear();let yt=q.clone();return yt.traverse(Tt=>{Tt.isMesh&&(Tt.material=Tt.name==="hull"?Q:Tt.name==="flag"?y:f,Tt.castShadow=!/amps|flag/.test(Tt.name),Tt.receiveShadow=!0)}),J.add(yt),yt},Xt={scene:n,sea:h,sky:A,sun:o,hemi:a,lamp:l,boat:u,ship:K,other:lt,node:ct,puff:it,people:gt,person:le,drawCrabs:W,setRope:j,rope:tt,pots:de,buoys:zt,old:R,items:Yt,more:Nt,snow:at,pm:H,glow:d,time:p,crabs:kt,low:t,body:rt,M:f,dm:Et,glb:r,dress:T,flat:E,inst:Gt,std:x,extra:{},day:0,async setBoat(q,J){let Q=await r(q);if(Qt!==q){Qt=q;let yt=we(Q,K,m);for(let Bt in ct)delete ct[Bt];yt.traverse(Bt=>{Bt.name&&(ct[Bt.name]=Bt)});let Tt=ct.roller,Ut=Tt&&new sn().setFromObject(yt);Xt.pivot={};for(let Bt of["radar","roller"]){let ge=ct[Bt],xe=E(ge),Ee=vr();xe.computeBoundingBox(),xe.boundingBox.getCenter(Ee),xe.translate(-Ee.x,-Ee.y,-Ee.z);let se=new ue(xe,f);se.castShadow=se.receiveShadow=!0,se.position.copy(Ee),K.add(se),ge.visible=!1,Xt.pivot[Bt]=se}u.set(q);let Zt=u.H,Me=Zt.L/2+1.5;Object.assign(o.shadow.camera,{left:-Me,right:Me,top:Me,bottom:-Me,near:5,far:60}),o.shadow.camera.updateProjectionMatrix(),c.hl.value[0].set(Zt.B/2,Zt.L/2,Zt.yd,0)}Xt.look(J)},look(q){let J=q.up;for(let[Q,yt]of[["upEngine",J.engine],["upHauler",J.hauler],["upSounder",J.sounder],["upHold",J.hold],["upLamps",J.lamps],["flag",q.flag>0]])ct[Q]&&(ct[Q].visible=!!yt);m.color.set($o[q.paint]||$o[0]),y.color.set(Jo[q.flag]||Jo[0]),Xt.bright=1+(J.lamps||0)*.5},async setOther(q,J){let Q=await r(q);we(Q,lt,v),v.color.set(J);let yt=th[q];c.hl.value[1].set(yt.B/2,yt.L/2,yt.yd,0),lt.H=yt},light(q,J=1,Q=.4,yt){let Tt=0;for(;Tt<jo.length-2&&jo[Tt+1][0]<q;)Tt++;let Ut=jo[Tt],Zt=jo[Tt+1],Me=gd((q-Ut[0])/(Zt[0]-Ut[0]),0,1),Bt=(se,Te)=>se.set(Ut[Te]).lerp(It.set(Zt[Te]),Me),ge=se=>Ut[se]+(Zt[se]-Ut[se])*Me;Xt.day=q,Bt(c.uTop.value,1),Bt(c.uHor.value,2),Bt(c.uGlow.value,3),Bt(c.uSc.value,4).multiplyScalar(q<.55?.5+q*.9:1),Bt(o.color,7),Bt(a.color,8),Bt(a.groundColor,9),Bt(c.uDeep.value,11),Bt(c.uSss.value,12);let xe=ge(13),Ee=q<.68?.02:ge(5);if(c.uSd.value.set(.34,q<.55?.42*(1-q/.55)-.06*(q/.55):Ee,1).normalize(),q<.55&&(c.uSd.value.x=.34+(1-q/.55)*.5,c.uSd.value.normalize()),Xt.sunDir=Xt.sunDir||vr(),Xt.sunDir.set(q<.62?-.55:.34+.25,q<.62?.95:.35+Ee,q<.62?.4:1).normalize(),o.intensity=ge(6)*(1-.35*Q*(J<.8?1:.4)),a.intensity=ge(10),A.material.uniforms.night.value=xe*(1-Q*.5),A.material.uniforms.cloud.value=Q,d.value=.25+.75*xe,J<1||Q>.7){let se=gd((1-J)*.8+(Q-.7),0,J<.2?.95:.85),Te=J<.2?1:0,Hn=It.copy(c.uHor.value).multiplyScalar(.55).addScalar(.1+.18*q);c.uTop.value.lerp(Hn,se),c.uHor.value.lerp(Hn,se*(.6+Te*.3)),c.uGlow.value.lerp(Hn,se*(.7+Te*.25)),c.uSc.value.multiplyScalar(1-se*(.8+Te*.17))}c.uFog.value=.0016/Math.max(.04,J),at.material.uniforms.c.value.copy(c.uHor.value).lerp(Dt,.6),yt&&Xt.bake()},bake(){let q=Xt.es||(Xt.es=new ar),J=A.parent;Xt.eg||(Xt.eg=new ue(new Ro(900,24).rotateX(-Math.PI/2),new yn({color:"#123"})),Xt.eg.position.y=-10),Xt.eg.material.color.copy(c.uDeep.value).lerp(c.uHor.value,.25),q.add(A,Xt.eg);let Q=Xt.rt;A.position.set(0,0,0),Xt.rt=ne.fromScene(q,.02,.1,3e3),J.add(A),n.environment=Xt.rt.texture,n.environmentIntensity=.7,Q?.dispose()},seaLamp(q,J,Q,yt,Tt,Ut){c.lp.value[q].set(J,Q,yt,Tt),Ut&&c.lc.value[q].set(Ut)},syncBoat(){K.position.set(u.x,u.y,u.z),K.rotation.set(u.pitch,u.h,u.roll),K.updateMatrixWorld(!0),c.bi.value[0].copy(K.matrixWorld).invert(),c.hl.value[0].w=Math.min(.55,Math.abs(u.sp)*.07),lt.visible?(lt.updateMatrixWorld(!0),c.bi.value[1].copy(lt.matrixWorld).invert(),c.hl.value[1].x<0&&(c.hl.value[1].x*=-1)):c.hl.value[1].x>0&&(c.hl.value[1].x*=-1)},tick(q){p.value+=q;for(let J=0;J<I;J++){let Q=z[J];if(Q.l<=0){S[J]&&(S[J]=0);continue}if(Q.l-=q,Q.y-=Q.g*q,Q.g<3){let Tt=1-1.6*q;Q.x*=Tt,Q.y*=Tt,Q.z*=Tt}X[J*3]+=Q.x*q,X[J*3+1]+=Q.y*q,X[J*3+2]+=Q.z*q;let yt=Math.max(0,Q.l/Q.m);S[J]=Q.l>0?Q.s+(1-yt)*Q.k:0,_[J*4+3]=Q.a*Math.min(1,yt*2)}},frame(q){let J=o.target;J.position.copy(K.position),o.position.copy(Xt.sunDir).multiplyScalar(30).add(J.position),A.position.copy(q.position),h.at(q.position),at.visible=at.material.uniforms.a.value>.01,U.attributes.position.needsUpdate=U.attributes.col.needsUpdate=U.attributes.size.needsUpdate=!0},spray(q){let J=u.H,Q=vr(),yt=It.copy(c.uHor.value).lerp(Dt,.55).clone().multiplyScalar(Xt.day<.5?.75:1),Tt=Math.min(t?46:80,12+q*16);for(let Ut=0;Ut<Tt;Ut++){let Zt=Ut&1?1:-1,Me=J.L*(.26+Math.random()*.2);u.out([Zt*J.B*.42*Math.random()**.4,J.G*.7,Me],Q);let Bt=(.7+Math.random())*(1.3+q*.5),ge=u.h+Zt*(.6+Math.random()*.9);it(Q.x,Q.y,Q.z,Math.sin(ge)*Bt*1.1+u.vx*.55,Bt*(1+Math.random()*.9),Math.cos(ge)*Bt*1.1+u.vz*.55,.9+Math.random()*.8,.09+Math.random()*.2,yt,.75,8,.45)}}},ne=new Cs(s);return Xt.pmDispose=()=>ne.dispose(),Xt}var wn=s=>({w:3.4,f:1,c:.35,d:.3,hang:0,snow:0,ev:{},bell:250,...s}),Xi=[wn({sea:0,s:.4,pots:2,dep:34,q:6,a:10,n:6,mix:{snow:9,fem:1},find:["star"],given:1,tut:1,old:"glass",bell:200}),wn({sea:0,s:.46,c:.5,pots:2,dep:38,q:6,a:11,n:9,mix:{snow:6,fem:1.6,small:.8},find:[0,"conch"],old:"conch",tut:1,bell:220}),wn({sea:0,s:.52,c:.6,d:.38,pots:3,dep:42,q:10,a:17,n:8,mix:{snow:6,fem:2,small:1.6,bak:1.1},ev:{gulls:1},old:"bottle",tut:1}),wn({sea:1,s:.46,c:.45,d:.3,pots:3,dep:44,q:11,a:18,n:9,mix:{snow:6,fem:2.2,small:1.6,bak:.9},ev:{rocks:1,tangle:1},find:["boot"],old:"boot"}),wn({sea:1,s:.32,f:.115,c:.7,d:.42,pots:3,dep:46,q:11,a:18,n:9,mix:{snow:5,fem:2,small:1.4,bak:.8,hair:1.6},ev:{cargo:1,gulls:1},old:"star"}),wn({sea:2,s:.6,c:.3,d:.36,pots:4,dep:52,q:16,a:25,n:9,mix:{snow:6,fem:2,small:1.6,bak:1.3},ev:{dolph:1},old:"conch"}),wn({sea:2,s:.66,c:.65,d:.16,pots:4,dep:62,q:17,a:26,n:9,mix:{red:5.5,snow:2,fem:1.7,small:1.4,bak:.8},ev:{oct:2,tangle:3},old:"glass"}),wn({sea:2,s:.7,c:.7,d:.26,pots:3,dep:56,q:13,a:20,n:9,mix:{snow:5,red:2,fem:2,small:1.5,bak:1},ev:{tow:1,gulls:2},old:"bottle"}),wn({sea:2,s:.55,c:.25,d:.44,pots:4,dep:58,q:17,a:27,n:9,mix:{snow:5,red:2,fem:2,small:1.5,bak:1.4},ev:{whale:2,dolph:1},old:"compass"}),wn({sea:3,s:.68,f:.1,c:1,d:.34,pots:4,dep:56,q:17,a:27,n:9,mix:{snow:5,hair:2.4,fem:2,small:1.6,bak:1.2},ev:{ice:1,tangle:2},snow:1,old:"star"}),wn({sea:3,s:.86,f:.12,c:1,d:.3,pots:4,dep:58,q:17,a:27,n:10,mix:{snow:5,hair:1.6,red:1.6,fem:2,small:1.6,bak:1.6},ev:{swell:1,ice:2},snow:.85,old:"compass"}),wn({sea:2,s:.55,c:.4,d:.5,pots:4,dep:70,q:19,a:30,n:10,mix:{snow:5,red:1.5,hair:1.2,fem:2,small:1.4,bak:2.4},ev:{gully:1,dolph:1,giant:1},old:"compass",bell:280})],je=Xi.length,li={snow:17e3,red:13e3,hair:24e3,bak:78e3,giant:4e5},_d=4e4,Qo={snow:1,red:1,hair:1,bak:1,giant:1},qi={engine:26e4,hauler:22e4,sounder:18e4,lamps:32e4,hold:42e4,pots1:38e4,pots2:9e5},Yi={boat2:16e5,boat3:42e5},ta=9e4,ea=6e4,yd=35e4,Mr=["snow","fem","small","bak","red","hair","octopus","glass","bottle","star","conch","boot","compass","giant"],na=()=>{let s=new Date;return s.getFullYear()*1e4+(s.getMonth()+1)*100+s.getDate()},br=s=>(s=(s*7919+17)%2147483647||1,()=>(s=s*16807%2147483647)/2147483647);function d_(s=na()){let t=br(s),e=Xi[3+Math.floor(t()*9)],n={},i=e.sea,r=["tangle","gulls","dolph","oct",...i===2?["whale","tow"]:i===3?["ice","swell"]:["cargo"]];for(let o=0;o<3;o++){let a=r[Math.floor(t()*r.length)];n[a]=1+Math.floor(t()*2)}return i===1&&(n.rocks=1),n.tow&&delete n.swell,{...e,ev:n,s:Math.min(.88,e.s*(.85+t()*.35)),d:.15+t()*.35,w:3.1+t()*.6,pots:4,q:16,a:26,n:9,old:null,find:[],daily:s,bell:270}}var ia=s=>s==="daily"?d_():Xi[s];var Le={x:0,y:0,z:-4e3};var eh=[[-46,14,-43,36],[-43,36,-30,56],[46,10,44,28],[44,28,34,44]];async function vd(s){let{scene:t,dm:e,flat:n,inst:i,M:r}=s,o=async f=>await s.glb(f),a={},l=(f,m,v=!0)=>{let y=new ue(n(f.getObjectByName(m)),r);return y.castShadow=v,y.receiveShadow=!0,y.visible=!1,t.add(y),y},h=async(...f)=>{await Promise.all(f.map(m=>a[m]||(a[m]=u[m]().catch(v=>{throw a[m]=null,v}))))},c={t:0,gulls:[],rocks:[]},u={mts:async()=>{s.mts=l(await o("mts"),"mts",!1),s.mts.receiveShadow=!1},port:async()=>{s.port=l(await o("port"),"port",!1)},rocks:async()=>{let f=await o("rocks");s.rock=[0,1,2,3,4].map(m=>i(n(f.getObjectByName("rock"+m)),6)),s.beacon=l(f,"beacon")},whale:async()=>{let f=await o("whale"),m=s.whale=new tn,v=new ue(n(f.getObjectByName("body")),r),y=n(f.getObjectByName("tail"));y.translate(0,0,4);let w=new ue(y,r);w.position.z=-4,v.castShadow=!0,m.rotation.order="YXZ",m.add(v,w),m.tail=w,m.visible=!1,t.add(m)},dolph:async()=>{s.dolph=i(n((await o("dolph")).getObjectByName("dolph")),4)},cargo:async()=>{s.cargo=l(await o("cargo"),"cargo",!1),s.cargo.rotation.order="YXZ"},hall:async()=>{s.hall=l(await o("hall"),"hall"),s.hall.position.set(Le.x,Le.y,Le.z)},floe:async()=>{s.floe=i(n((await o("floe")).getObjectByName("floe")),16)},crabl:async()=>{s.pile=i(n((await o("crabl")).getObjectByName("crab")),46)},gull:async()=>{let f=await o("gull");s.gullM=["gull","wingL","wingR"].map(m=>i(n(f.getObjectByName(m)),9)),s.gullM.forEach(m=>{m.castShadow=!1})}};s.need=h,s.fauna=c;let d=new At,p=new rn,g=new At,x=new At;return s.drawGulls=f=>{if(!s.gullM)return;let m=0;for(let v of f){if(m>=9)break;e.position.set(v.x,v.y,v.z),e.rotation.set(v.p||0,v.h,v.b||0,"YXZ"),e.scale.setScalar(1.5),e.updateMatrix(),s.gullM[0].setMatrixAt(m,e.matrix);let y=Math.sin(v.f)*.6+.12;for(let[w,T]of[[1,1],[2,-1]])d.copy(e.matrix).multiply(x.makeTranslation(T*.05,.03,0)).multiply(g.makeRotationFromEuler(p.set(0,0,T*y))).multiply(x.makeTranslation(-T*.05,-.03,0)),s.gullM[w].setMatrixAt(m,d);m++}for(let v of s.gullM)v.count=m,m&&(v.instanceMatrix.needsUpdate=!0)},s.putInst=(f,m,v,y,w,T,E,A,I,X,_)=>{e.position.set(v,y,w),e.rotation.set(T,E,A,"YXZ"),e.scale.set(I,I*(_||1),I),e.updateMatrix(),X&&e.matrix.premultiply(X),f.setMatrixAt(m,e.matrix),f.instanceMatrix.needsUpdate=!0},s.layRocks=(f,m,v,y=3)=>{if(c.rocks.length=0,!s.rock)return c.rocks;let w=y*7919+13,T=()=>(w=w*16807%2147483647)/2147483647;for(let A of s.rock)A.count=0;if(s.beacon.visible=!!f,!f)return c.rocks;let E=[3,2.2,3.6,1.6,9];s.putInst(s.rock[4],0,m+4,-1.2,v+6,0,.6,0,1),s.rock[4].count=1,s.beacon.position.set(m+4,7.1,v+6),c.rocks.push({x:m+4,z:v+6,r:8.4});for(let A=0;A<17;A++){let I=A*2.4+T()*.7,X=21+A/17*58+T()*6,_=m+Math.sin(I)*X,S=v+Math.cos(I)*X,z=A%4,U=.75+T()*.7,H=s.rock[z];H.count>5||(s.putInst(H,H.count++,_,-.5,S,0,T()*6,0,U),c.rocks.push({x:_,z:S,r:E[z]*U*.95}))}return c.rocks},s.scenery=f=>{for(let[m,v]of[["port",f.port],["mts",f.mts],["hall",f.hall]])s[m]&&(s[m].visible=!!v)},s.clearFauna=()=>{s.whale&&(s.whale.visible=!1),s.cargo&&(s.cargo.visible=!1),s.dolph&&(s.dolph.count=0),s.floe&&(s.floe.count=0),s.pile&&(s.pile.count=0),s.drawGulls([]),s.other.visible=!1,s.old.visible=!1,s.rope.visible=!1;for(let f in s.items)s.items[f].visible=!1;s.pots.count=s.buoys.count=0},c}var Se=(s,t={})=>s.replace(/\{(\w+)\}/g,(e,n)=>t[n]),nh=s=>Math.abs(s).toLocaleString("en-US"),ci=s=>Se(F.won,{n:nh(s)}),et=(s,t,e)=>{let n=document.createElement(s);return t&&(n.className=t),e!=null&&(n.textContent=e),n},Ne=(s,t,e,n)=>{let i=et("button",s,t);return i.type="button",i.dataset.id=e,i.onclick=n,i},Ri=(s,t,e)=>{let n=document.createElementNS("http://www.w3.org/2000/svg","svg");return n.setAttribute("viewBox",t),n.setAttribute("class",s),n.setAttribute("aria-hidden","true"),n.innerHTML=e,n},wd='<path d="M12 2l3 6.6 7.2.8-5.4 4.8 1.5 7.1L12 17.7l-6.3 3.6 1.5-7.1L1.800 9.400l7.200-.8z"/>',Md=s=>{let t=et("span","stars");t.setAttribute("role","img"),t.setAttribute("aria-label",s+" / 3");for(let e=0;e<3;e++)t.append(Ri(e<s?"on":"","0 0 24 24",wd));return t},f_=[0,1,2,3].map(s=>{let t=25+s*4.4,e=(s-1.2)*6;return`<path d="M23 ${t}L10 ${t-6+e}L4 ${t+5+e}M41 ${t}L54 ${t-6+e}L60 ${t+5+e}"/>`}).join(""),bd={crab:`<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${f_}<path d="M25 23L17 12L23 5M39 23L47 12L41 5"/></g><path fill="currentColor" d="M32 19c9 0 13 6 13 13 0 8-6 12-13 12s-13-4-13-12c0-7 4-13 13-13z"/>`,octopus:'<path fill="currentColor" d="M32 8c10 0 15 7 15 16 0 6-3 9-3 12 3 6 9 4 12 1 1 9-9 12-14 7 0 6 3 9 7 9-7 6-14 1-14-7h-6c0 8-7 13-14 7 4 0 7-3 7-9-5 5-15 2-14-7 3 3 9 5 12-1 0-3-3-6-3-12 0-9 5-16 15-16z"/>',glass:'<circle cx="32" cy="32" r="21" fill="none" stroke="currentColor" stroke-width="4"/><path fill="none" stroke="currentColor" stroke-width="2.500" d="M32 11v42M11 32h42M17 18c10 8 20 8 30 0M17 46c10-8 20-8 30 0"/>',bottle:'<path fill="currentColor" d="M27 6h10v13c7 4 8 9 8 15v18c0 4-2 6-6 6H25c-4 0-6-2-6-6V34c0-6 1-11 8-15z"/><path fill="#fff" opacity=".7" d="M26 34h12v14H26z"/>',star:'<path fill="currentColor" d="M32 6c4 0 5 13 8 16 4 2 17 1 18 5 1 4-11 9-12 13-1 5 5 15 1 18-3 2-11-8-15-8s-12 10-15 8c-4-3 2-13 1-18-1-4-13-9-12-13 1-4 14-3 18-5 3-3 4-16 8-16z"/>',conch:'<path fill="currentColor" d="M10 54C14 34 24 16 40 8c4 4 14 12 14 22 0 14-14 14-20 14-9 0-16 4-24 10z"/><path fill="none" stroke="#fff" opacity=".7" stroke-width="2.500" d="M36 14c4 6 10 10 16 12M28 24c6 6 14 10 22 11M21 36c5 4 10 6 16 6"/>',boot:'<path fill="currentColor" d="M20 6h18v28c2 6 18 6 18 14v8H20z"/><path fill="#fff" opacity=".6" d="M20 12h18v4H20z"/>',compass:'<circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="5"/><path fill="currentColor" d="M42 18l-6 18-14 10 6-18z"/>'},p_={octopus:"#a6432f",glass:"#2f7f6d",bottle:"#4b7a4e",star:"#c8562c",conch:"#a9744f",boot:"#26445c",compass:"#9a7420"},m_=s=>{let t=Ri("ico","0 0 64 64",bd[s]||bd.crab);return t.style.color=p_[s]||bn[s]?.[1],bn[s]&&(t.style.scale=Math.min(1.12,.35+bn[s][2]*.6)),t},ih=class{constructor(t,e){this.x=this.y=0,this.e=et("div","stick"),this.e.setAttribute("aria-label",e),this.k=et("i","knob"),this.e.append(Ri("helm","0 0 100 100",'<circle cx="50" cy="50" r="33"/><circle cx="50" cy="50" r="8"/>'+[0,45,90,135].map(o=>`<path d="M50 4V96" transform="rotate(${o} 50 50)"/>`).join("")),this.k),t.append(this.e);let n=null,i=o=>{let a=this.e.getBoundingClientRect(),l=a.height*.36,h=(o.clientX-a.left-a.width/2)/l,c=-(o.clientY-a.top-a.height/2)/l,u=Math.max(1,Math.hypot(h,c));this.put(h/u,c/u)};this.e.addEventListener("pointerdown",o=>{if(n===null){n=o.pointerId;try{this.e.setPointerCapture(n)}catch{}i(o),o.preventDefault()}}),this.e.addEventListener("pointermove",o=>{o.pointerId===n&&i(o)});let r=o=>{o.pointerId===n&&(n=null,this.put(0,0))};for(let o of["pointerup","pointercancel","lostpointercapture"])this.e.addEventListener(o,r);this.drop=()=>{n=null,this.put(0,0)}}put(t,e){let n=r=>Math.abs(r)<.18?0:Math.sign(r)*(Math.abs(r)-.18)/.82;this.x=n(t),this.y=n(e);let i=this.R||(this.R=this.e.offsetHeight*.3||40);this.k.style.transform=`translate(${t*i}px,${-e*i}px)`,this.e.firstChild.style.transform=`rotate(${t*60}deg)`}},sa=class{constructor(t){this.root=t;let e=(u,d="div",p=t)=>{let g=et(d,u);return p.append(g),g};this.dropE=e("drops"),this.flashE=e("flash"),this.hud_=e("hud hide");let n=e("left","div",this.hud_);this.pauseB=Ne("pause","","pause",()=>this.onpause?.()),this.pauseB.setAttribute("aria-label",F.pause),this.pauseB.append(et("i"),et("i"));let i=et("div","txt");n.append(this.pauseB,i),this.objE=e("","b",i),this.subE=e("","small",i);let r=e("panel","div",this.hud_);this.clockE=e("clock","div",r),this.catchE=e("catch","div",r),this.catchB=e("","span",this.catchE);let o=e("tank","div",this.catchE);this.tankF=e("","i",o),this.tankQ=e("q","u",o),this.crt=e("crt","canvas",r),this.crt.width=this.crt.height=192,this.cx=this.crt.getContext("2d"),this.hintE=e("hint"),this.hintE.setAttribute("role","status"),this.toastE=e("toast"),this.foundE=e("found"),this.noteE=e("memo"),this.arrowE=e("arrow hide"),this.arrowE.append(Ri("","0 0 40 40",'<path d="M20 3L36 34L20 26L4 34Z"/>')),this.tagE=e("tags"),this.edge=e("edges hide");for(let[u,d]of[["sea",F.sideSea],["band",F.sideBand],["hold",F.sideHold]])e("ed "+u,"div",this.edge).append(Ri("","0 0 24 24",'<path d="M4 16l8-9 8 9"/>'),et("span","",d));this.tangE=e("tangle hide"),this.priceE=e("price hide"),this.pad=e("pad hide"),this.stick=new ih(this.pad,F.stick),this.stripW=e("strip hide"),this.strip=e("","canvas",this.stripW),this.sx=this.strip.getContext("2d");let a=this.actB=Ne("act","","act",null);a.append(Ri("ring","0 0 120 120",'<circle class="bg" cx="60" cy="60" r="54"/><circle class="red" cx="60" cy="60" r="54"/><circle class="fg" cx="60" cy="60" r="54"/>'),this.actT=et("span")),this.fg=a.querySelector(".fg"),this.pad.append(a);let l=u=>{this.onact?.(!0),a.classList.add("down");try{a.setPointerCapture(u.pointerId)}catch{}u.preventDefault()},h=()=>{this.onact?.(!1),a.classList.remove("down")};a.addEventListener("pointerdown",l);for(let u of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(u,h);this.fadeE=e("fade");let c=[...t.children].filter(u=>u.classList.contains("tw"));this.layer=e(""),this.layer.append(...c),this.md="",addEventListener("resize",()=>{this.stick.R=0,this.sw=0}),this.K={}}set(t,e){return this.K[t]===e?!1:(this.K[t]=e,!0)}play(t){for(let e of[this.hud_,this.pad])e.classList.toggle("hide",!t);t||(this.hint(""),this.tags([]),this.arrow(null),this.tangle(null),this.price(null),this.stick.drop(),this.edge.classList.add("hide"),this.stripW.classList.add("hide"),this.K.md="")}mode(t){this.set("md",t)&&(this.root.dataset.m=t,t==="reel"&&this.noteE.classList.remove("on"),this.edge.classList.toggle("hide",t!=="deck"),this.stripW.classList.toggle("hide",t!=="reel"),this.stick.e.classList.toggle("gone",t==="deck"||t==="auc"),(t==="deck"||t==="auc")&&this.stick.drop())}obj(t,e){this.set("a",t)&&(this.objE.textContent=t),this.set("s",e)&&(this.subE.textContent=e)}clock(t,e){this.set("c",t+e)&&(this.clockE.textContent=t,this.clockE.classList.toggle("late",!!e))}catch(t,e,n){this.set("n",t+"/"+e)&&(this.catchB.textContent=Se(F.num,{n:t}),this.tankF.style.transform=`scaleY(${Math.min(1,t/n)})`,this.tankQ.style.bottom=`${e/n*100}%`,this.catchE.classList.toggle("ok",t>=e))}hint(t){this.set("h",t)&&(this.hintE.textContent=t,this.hintE.classList.toggle("on",!!t))}pop(t,e){t.className=e,t.offsetWidth,t.classList.add("on")}toast(t,e=""){this.toastE.textContent=t,this.pop(this.toastE,"toast "+e)}found(t){this.foundE.replaceChildren(et("b","",t),et("small","",F.toast.first)),this.pop(this.foundE,"found")}note(t,e){this.noteE.replaceChildren(et("b","",t),et("p","",e)),this.pop(this.noteE,"memo")}brief(t,e){this.noteE.replaceChildren(et("b","",e),et("p","",t)),this.pop(this.noteE,"memo say")}drops(t){let e=Math.min(12,Math.round(t*4));this.dropE.replaceChildren(...Array.from({length:e},()=>{let n=et("i"),i=5+Math.random()*16;return n.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*90}%;width:${i}px;height:${i*1.25}px;animation-delay:${Math.random()*.25}s`,n}))}flash(){this.pop(this.flashE,"flash")}fade(t,e){let n=this.fadeE;if(this.root.classList.toggle("dark",!!t),!t){n.classList.remove("on");return}n.replaceChildren(et("b","",t),et("span","",e||"")),n.classList.add("on")}act(t,e,n){let i=t+e+n;if(!this.set("act",i))return;let r=this.actB;r.classList.toggle("gone",!t),t&&(this.actT.textContent=F.btn[t]),r.classList.toggle("dim",!!n),r.classList.toggle("reel",t==="reel"),r.classList.toggle("sell",t==="sell"),r.classList.toggle("call",["hook","horn","shoo","tow","old"].includes(t))}tangle(t){this.tangE.classList.toggle("hide",!t),t&&(this.toastE.className="toast",this.tangE.replaceChildren(...t.map(e=>{let n=Ri("","0 0 40 40",'<path d="M20 4L35 20H26V36H14V20H5Z"/>');return n.style.transform=`rotate(${e*90}deg)`,n})))}price(t){if(this.priceE.classList.toggle("hide",!t),!t)return;let e=this.priceE;e.firstChild||e.append(et("span"),et("b"),et("small")),e.children[0].textContent=t.lot,e.children[1].textContent=ci(t.price),e.children[2].textContent=t.sold?"":Se(F.auction.hands,{n:t.hands}),e.classList.toggle("sold",!!t.sold)}tags(t){let e=this.tagE.children;for(;e.length<t.length;)this.tagE.append(et("i"));for(let n=0;n<e.length;n++){let i=e[n],r=t[n];if(!r){i.k!==""&&(i.k="",i.className="off");continue}let o=r.s+r.c+r.sel+r.hot;i.k!==o&&(i.k=o,i.textContent=r.s,i.className=r.c+(r.sel?" sel":"")+(r.hot?" hot":"")+(r.s?"":" bare")),i.style.transform=`translate(${r.x.toFixed(1)}px,${r.y.toFixed(1)}px) translate(-50%,-100%)`}}arrow(t,e,n,i){this.arrowE.classList.toggle("hide",t==null),t!=null&&(this.arrowE.classList.toggle("hot",!!i),this.arrowE.style.transform=`translate(${(t*.5+.5)*innerWidth}px,${(.5-e*.5)*innerHeight}px) rotate(${n?Math.atan2(-e*innerHeight,t*innerWidth)+Math.PI/2:Math.PI}rad)`)}draw(t){if(t.state==="play"){if(this.fr=(this.fr||0)+1,t.ph==="reel"){let e=Math.min(1.1,t.T);this.fg.style.strokeDashoffset=339.3*(1-Math.min(1,e)),this.actB.dataset.t=e>.86?"hi":e>.66?"mid":"lo",this.wave(t)}this.K.md==="sail"&&this.fr%3===0&&this.scope(t)}}scope(t){let e=this.cx,n=t.W.boat,i=t.S.up.sounder,r=t.ph==="home"?110:i?74:48,o=92/r,a=Math.sin(n.h),l=Math.cos(n.h),h=(p,g)=>{let x=p-n.x,f=g-n.z;return[96-(x*l-f*a)*o,96-(x*a+f*l)*o]},c=(p,g,x,f)=>{let[m,v]=h(p,g);e.fillStyle=f,e.beginPath(),e.arc(m,v,x,0,7),e.fill()};if(e.globalCompositeOperation="source-over",e.fillStyle="#04231f",e.fillRect(0,0,192,192),e.save(),e.beginPath(),e.arc(96,96,93,0,7),e.clip(),t.ph==="drop")for(let p of t.beds){let[g,x]=h(p.x,p.z),f=p.r*o*1.25;if(g<-60||g>252||x<-60||x>252)continue;let m=e.createRadialGradient(g,x,0,g,x,f);m.addColorStop(0,p.gold?"#fff2a0":"#ffd23c"),m.addColorStop(.4,p.gold?"#ffb52e":"#ff7a2ed0"),m.addColorStop(.7,"#2fae6a80"),m.addColorStop(1,"#2fae6a00"),e.fillStyle=m,e.globalAlpha=.45+p.q*.55,e.beginPath(),e.arc(g,x,f,0,7),e.fill(),e.globalAlpha=1}e.strokeStyle="#2b7a63",e.lineWidth=1.5;for(let p of[31,62,92])e.beginPath(),e.arc(96,96,p,0,7),e.stroke();let u=t.W.time.value*2.2;e.strokeStyle="#6ff0bd",e.lineWidth=2,e.beginPath(),e.moveTo(96,96),e.lineTo(96+Math.sin(u)*92,96-Math.cos(u)*92),e.stroke();for(let p of t.rocks){let[g,x]=h(p.x,p.z);e.fillStyle="#bfe8d6",e.beginPath(),e.arc(g,x,Math.max(3,p.r*o),0,7),e.fill()}if(t.ph==="home"){e.strokeStyle="#bfe8d6",e.lineWidth=6;for(let p of t.walls){let g=h(p[0],p[1]),x=h(p[2],p[3]);e.beginPath(),e.moveTo(...g),e.lineTo(...x),e.stroke()}}for(let p of t.pots)p.s<2&&c(p.x,p.z,6.5,"#ff6a3a");if(t.oldP&&!t.oldP.got){let[p,g]=h(t.oldP.x,t.oldP.z),x=Math.hypot(p-96,g-96),f=Math.min(1,84/x);e.save(),e.translate(96+(p-96)*f,96+(g-96)*f),e.scale(.8,.8),e.fillStyle="#ffe98a",e.beginPath();for(let m=0;m<10;m++){let v=m%2?5:12,y=m*Math.PI/5;e.lineTo(Math.sin(y)*v,-Math.cos(y)*v)}e.fill(),e.restore()}let d=t.ev;if(d&&d.x!=null&&d.k!=="swell")if(d.k==="cargo"){let[p,g]=h(d.x,d.z);e.save(),e.translate(p,g),e.rotate(-(d.h-n.h)),e.fillStyle="#ff5a4a",e.fillRect(-8*o,-42*o,16*o,84*o),e.restore()}else c(d.x,d.z,8,d.k==="whale"?"#9fd6ff":"#ffb08a");e.fillStyle="#eafff6",e.beginPath(),e.moveTo(96,83),e.lineTo(103,104),e.lineTo(89,104),e.fill(),e.restore()}wave(t){let e=this.strip,n=Math.min(2,devicePixelRatio||1);this.sw||(this.sw=e.clientWidth||300,this.sh=e.clientHeight||70,e.width=this.sw*n,e.height=this.sh*n);let i=this.sx,r=this.sw,o=this.sh,a=t.strip,l=a.length,h=t.smax||1;i.setTransform(n,0,0,n,0,0),i.clearRect(0,0,r,o);let c=34,u=x=>c+x/(l-1)*(r-c),d=x=>o*.5-x/h*o*.3;for(let x=0;x<l-1;x++){let f=a[x+1]>a[x],m=d(a[x]),v=d(a[x+1]);i.fillStyle=f?"#e8622c":"#2fae8a",i.globalAlpha=1-x/l*.45,i.beginPath(),i.moveTo(u(x),m),i.lineTo(u(x+1)+.6,v),i.lineTo(u(x+1)+.6,o),i.lineTo(u(x),o),i.fill()}i.globalAlpha=1,i.strokeStyle="#fff",i.lineWidth=2.5,i.beginPath();for(let x=0;x<l;x++)i.lineTo(u(x),d(a[x]));i.stroke();let p=d(a[0]),g=Math.atan2(d(a[2])-p,u(2)-u(0));i.fillStyle=a[1]>a[0]?"#e8622c":"#2fae8a",i.fillRect(0,p,c,o),i.save(),i.translate(c-8,p-2),i.rotate(g),i.fillStyle="#fff",i.beginPath(),i.moveTo(-17,-5),i.lineTo(18,-7),i.quadraticCurveTo(12,4,6,5),i.lineTo(-13,5),i.fill(),i.fillRect(-9,-14,11,10),i.fillStyle="#0e2230",i.fillRect(-4,-12,5,4),i.restore()}modal(t,e="modal"){if(this.layer.replaceChildren(),this.root.classList.toggle("modal-on",!!t),this.open=!!t,t){let n=et("div",e);n.append(t),this.layer.append(n)}}loading(t){this.modal(et("div","",t),"load"),this.open=!1}title(t){let e=et("div","titlebox"),n=et("div","head"),i=et("div","low"),r=t.save;n.append(et("h1","",F.title),et("p","",F.tagline));let o=r.job||r.part;if(o){let l=et("div","meta");l.append(et("b","",t.rank),et("span","",ci(r.money))),i.append(l)}let a=Ne("big",o?r.part&&r.part.k===String(r.job<je?r.job:"daily")?F.cont:r.job>=je?r.daily===na()?F.dailyDone:F.dailyBtn:Se(F.startJob,{n:r.job+1}):F.startNew,"start",t.start);if(a.dataset.poglCard="start",i.append(a),o){let l=et("div","three");l.append(Ne("big sub",F.pick,"jobs",()=>this.jobs(t)),Ne("big sub",F.book,"book",()=>this.book(t)),Ne("big sub",F.shop,"shop",()=>this.shopSheet(t))),i.append(l)}else i.append(et("p","keys",F.keys));this.extra?.(i),e.append(n,i),this.modal(e,"tw")}ask(t,e,n,i,r){let o=et("div","sheet");o.append(et("p","body",t),Ne("big",n,"no",r),Ne("big sub",e,"yes",i)),this.modal(o)}jobs(t){let e=et("div","sheet"),n=t.save;e.append(et("h2","",F.pick)),n.job>=je&&e.append(Ne("big",n.daily===na()?F.dailyDone:F.dailyBtn,"daily",()=>t.go("daily")));let i=et("div","log");Xi.forEach((r,o)=>{let a=Ne("",null,"j"+o,()=>t.go(o)),l=et("div");l.append(et("b","",F.jobs[o][0]),et("small","",F.seas[r.sea])),a.append(et("i","",o+1),l),a.disabled=o>n.job,o<=n.job&&a.append(Md(n.stars[o])),i.append(a)}),e.append(i,Ne("big sub",F.restart,"restart",()=>this.ask(F.restartAsk,F.yes,F.no,t.restart,()=>this.jobs(t))),this.foot(F.close,()=>this.title(t))),this.modal(e)}foot(t,e,n="ok"){let i=et("div","foot");return i.append(Ne("big",t,n,e)),i}book(t){let e=et("div","sheet"),n=t.save;e.append(et("h2","",F.book),et("p","dim",Se(F.bookN,{n:Mr.filter(o=>n.book[o]).length})));let i=et("div","book");for(let o of Mr){let a=n.book[o],l=et("div",a?"on":""),h=et("div");h.append(et("b","",a?F.book14[o][0]:F.unknown)),a&&h.append(et("p","",F.book14[o][1])),l.append(m_(o),h),i.append(l)}e.append(i,et("h3","",F.memos),et("p","dim",Se(F.memoN,{n:n.memo.filter(Boolean).length})));let r=et("div","memos");n.memo.forEach((o,a)=>r.append(et("p",o?"on":"",o?F.memo[a]:F.jobs[a][0]))),e.append(r,this.foot(F.close,()=>this.title(t))),this.modal(e)}shopRows(t,e){let n=et("div","shop"),i=(o,a,l,h,c,u,d)=>{let p=et("div","up"),g=et("div");g.append(et("b","",o),et("small","",a));let x=t.money>=l,f=Ne("",d?d>1?F.using:F.use:h?F.owned:x?ci(l):Se(F.need,{n:nh(l-t.money)}),c,u);f.disabled=d?d>1:h||!x,p.append(g,f),n.append(p)};for(let o in qi)i(F.ups[o][0],F.ups[o][1],qi[o],t.up[o],"up-"+o,()=>e("up",o));for(let o in Yi)i(F.boats[o][0],F.boats[o][1],Yi[o],t.boats[o],o,()=>e("boat",o),t.boat===o?2:t.boats[o]?1:0);(t.boats.boat2||t.boats.boat3)&&i(F.boat1,F.boat1s,0,1,"boat1",()=>e("boat","boat1"),t.boat==="boat1"?2:1);let r=(o,a,l,h,c,u,d)=>{let p=et("div","sw"),g=et("div");p.append(et("b","",o),g),a.forEach((x,f)=>{let m=Ne(c===f?"cur":"",null,d+f,()=>e(d,f)),v=et("i");v.style.background=d==="flag"&&!f?"none":l[f],m.append(v,et("small","",c===f?F.using:h[f]?x:nh(u))),m.setAttribute("aria-label",x),m.disabled=!h[f]&&t.money<u,g.append(m)}),n.append(p)};return r(F.paintT,F.paints,$o,t.paints,t.paint,ta,"paint"),r(F.flagT,F.flags,Jo,t.flags,t.flag,ea,"flag"),n}shopSheet(t){let e=()=>{let n=this.layer.querySelector(".sheet")?.scrollTop||0,i=et("div","sheet"),r=et("div","hd");r.append(et("h2","",F.shop),et("b","",ci(t.save.money))),i.append(r,this.shopRows(t.save,(...o)=>{t.buy(...o),e()}),this.foot(F.close,()=>this.title(t))),this.modal(i,"modal see"),i.scrollTop=this.shopOn?n:0,this.shopOn=1};this.shopOn=0,e()}paused(t){let e=et("div","sheet"),n=et("ul");n.append(...F.help.map(r=>et("li","",r))),e.append(et("h2","",F.pause),n,et("p","keys",F.keys),Ne("big",F.resume,"resume",t.resume));let i=et("div","two");i.append(Ne("big sub",F.again,"again",t.again),Ne("big sub",F.quit,"quit",t.quit)),e.append(i),this.extra?.(e),this.modal(e)}finale(t){let e=et("div","titlebox end"),n=et("div","head"),i=et("div","low");n.append(et("h1","",F.finale[0]),et("p","",F.finale[1])),i.append(Ne("big",F.ok,"ok",t)),e.append(n,i),this.modal(e,"tw")}result(t){let e=!0,n=t.save,i=()=>{let r=e?0:this.layer.querySelector(".sheet")?.scrollTop||0,o=et("div","sheet res"),a=et("div","hd"),l=et("div","rows"),h=(p,g,x)=>{let f=et("div",x);f.append(et("span","",p),et("span","",g)),l.append(f)};a.append(et("h2","",t.name),Md(t.stars)),o.append(a);for(let[p,g,x]of t.lots)h(Se(F.auction.lot,{a:F.lots[p],n:g}),ci(x));t.bonus&&h(F.end.bonus,ci(t.bonus)),t.fine&&h(F.end.fine,"-"+ci(t.fine),"bad"),h(F.end.total,ci(t.total),"sum"),o.append(l);let c=et("ul","goals");F.end.stars.forEach((p,g)=>{let x=et("li",g===0||(g===1?t.n>=t.q:t.stars>2)?"on":"");x.append(Ri("","0 0 24 24",wd),et("span","",Se(p,{n:g>1?t.a:t.q}))),c.append(x)}),o.append(c),t.promoted?o.append(et("p","promo",Se(F.end.promoted,{r:t.promoted}))):t.law?o.append(et("p","promo",F.end.law)):t.best&&o.append(et("p","promo",F.end.best));let u=et("div","hd sh");u.append(et("h3","",F.shop),et("b","",ci(n.money))),o.append(u,this.shopRows(n,(...p)=>{t.buy(...p),i()}));let d=et("div","two");d.append(Ne("big sub",F.end.again,"again",t.again),Ne("big sub",F.end.home,"home",t.home)),o.append(d,this.foot(F.end.next,t.next,"next")),this.modal(o,"modal see"),o.scrollTop=r,e=!1};i()}};var Sn=(s=0,t=0,e=0)=>new P(s,t,e),an=s=>new bt(s),me=(s,t,e)=>s<t?t:s>e?e:s,Ie=(s,t,e)=>s+(t-s)*e,zs=s=>s*s*(3-2*s),sh=s=>{for(;s>Math.PI;)s-=2*Math.PI;for(;s<-Math.PI;)s+=2*Math.PI;return s},Bn={x:0,z:300},rh=1/60,g_=3.4,oh=44,Fs=[an("#ef7a2c"),an("#2b6ea8"),an("#d9b23a"),an("#3a8f6a"),an("#b8483a"),an("#55616b"),an("#e9e4d4")],ks=[an("#d8a43a"),an("#33424e"),an("#5a4a3a")],hi=an("#e9f1f4"),x_=an("#dff2fb"),__=an("#ffd98a"),Sd=new bt,ra=class{constructor(t){Object.assign(this,t),this.state="title",this.ph="",this.t=0,this.acc=0,this.keys={},this.in={x:0,y:0,act:!1},this.edge=!1,this.touch=!1,this.yaw=0,this.shake=0,this.kick=0,this.v0=this.v1="title",this.vk=1,this.vd=1,this.p=Sn(),this.q=Sn(),this.a0=Sn(),this.a1=Sn(),this.b0=Sn(),this.b1=Sn(),this.crabs=[],this.gulls=Array.from({length:6},(e,n)=>({x:0,y:9,z:0,h:0,f:n,a:n*1.05,r:8+n%3*5,y0:8+n%4*2})),this.strip=new Float32Array(oh),this.hold={},this.list=[],this.pots=[],this.blips=[],this.tags=[],this.water=Sn(),this.rail=Sn(),this.r=0,this.T=0,this.k=0,this.job=Xi[0],this.dayv=.4,this.baked=-1,this.lm=Sn(),this.mm=new At,this.fg=0,this.slowmo=1,this.lastHint="",this.floes=[],this.camY=0,this.hud=0,this.pile=[]}get walls(){return eh}get S(){return this.store.data}async stage(t,e){let n=this.W,i=this.job=ia(t),r=this.S;this.k=t,n.fauna||await vd(n);let o=e?["mts","port","gull"]:["mts","port","gull","crabl"];e||(i.sea===1&&o.push("rocks"),i.ev.dolph&&o.push("dolph"),i.ev.whale&&o.push("whale"),i.ev.cargo&&o.push("cargo"),(i.ev.ice||i.sea===3)&&o.push("floe"),(this.late=n.need("hall")).catch(()=>{})),await Promise.all([n.need(...o),e?0:n.more()]),await n.setBoat(r.boat||"boat1",r),i.ev.tow&&await n.setOther("boat1","#e8a23a"),this.reset(t)}reset(t){let e=this.W,n=this.job,i=e.boat,r=this.rnd=br(n.daily||t*31+5);e.clearFauna(),e.sea.wipe(),this.power(),i.ice=0,e.sea.set(n.s,n.w),Object.assign(e.sea.shelter,{x:0,z:10,a:62,b:185,min:.12}),this.hold=Object.fromEntries(Object.keys(li).map(u=>[u,0])),this.bad=0,this.clock=0,this.crabs=[],this.pile=[],this.floes=[],this.good=this.sent=this.lost=this.clean=0,this.done=0,this.pots=[],this.ev=null,this.evd={},this.towed=0,this.oldGot=!1,this.belled=!1,this.gold=null,this.beat=0,this.last=null,this.slowmo=1,this.L=0,this.T=0,this.lanes=null,this.rocks=e.layRocks(n.ev.rocks,Bn.x,Bn.z+4,3);let o=(u,d,p)=>this.rocks.every(g=>Math.hypot(g.x-u,g.z-d)>g.r+p);this.beds=[];let a=n.ev.gully?{x:34,z:Bn.z+78}:Bn,l=this.potN()+2;for(let u=0,d=0;u<l&&d<300;d++){let p=u*2.4+r()*1.4+.4,g=(n.ev.gully?9:26)+r()*(n.ev.gully?22:34),x=a.x+Math.sin(p)*g,f=a.z+Math.cos(p)*g;o(x,f,9)&&this.beds.every(m=>Math.hypot(m.x-x,m.z-f)>15)&&(this.beds.push({x,z:f,r:9+r()*3,q:.75+r()*.25}),u++)}if(n.ev.dolph&&!n.ev.gully){let u=this.beds[this.beds.length-1];u.gold=1,u.q=1,u.r=11,this.gold=u}if(n.old){let u,d,p=r()*6;do p+=.5,u=a.x+Math.sin(p)*(n.ev.gully?0:50),d=a.z+Math.cos(p)*(n.ev.gully?0:50);while(!n.ev.gully&&!o(u,d,8));this.oldP={x:u,z:d}}else this.oldP=null;this.hard=n.sea<2&&this.job.tut,e.scenery({port:n.sea<2,mts:n.sea<2}),this.sky(n.d,!0),e.snow.material.uniforms.a.value=n.snow;let h=Bn.x,c=Bn.z;if(n.ev.rocks){c-=40;for(let u=0;!o(h,c+4,8)&&u<40;u++)h+=u%2?u*3:-u*3}i.place(h,c,0),this.camY=0}power(){this.W.boat.power=1+(this.S.up.engine?.22:0)}potN(){let t=this.S.up;return this.job.given?this.job.pots:Math.min(6,this.job.pots+(t.pots1?1:0)+(t.pots2?1:0))}sky(t,e){let n=this.job;this.dayv=t;let i=this.ph==="home"||this.ph==="dock"?Math.max(n.f,.6):n.f;this.W.light(t,i,n.c,e||Math.abs(t-this.baked)>.09),(e||Math.abs(t-this.baked)>.09)&&(this.baked=t)}title(){this.state="title",this.ph="";let t=this.W;this.ui.play(!1),this.hush(),this.heard&&this.lo("tune",.3),this.store.submit(),this.reset(this.k),t.scenery({port:1,mts:1}),t.layRocks(0),t.snow.material.uniforms.a.value=0,t.sea.set(.5,3),this.job={...this.job,f:1,c:.4},t.boat.place(6,235,2.5),this.sky(.6,!0),this.lay(["snow","bak","snow","red","snow","small","snow"]),this.cut("title"),this.ui.title(this.menu()),this.store.stage("room")}menu(){return{save:this.S,rank:this.store.rank(),start:()=>this.begin(this.S.job<je?this.S.job:"daily"),go:t=>this.begin(t),restart:()=>{this.store.reset(),location.reload()},buy:(...t)=>this.buy(...t)}}async begin(t,e){if(this.busy)return;this.busy=!0,this.ui.modal(null),this.audio.loop("sea",.5),this.audio.loop("wind",.25),this.audio.play("horn",.35),this.store.shade(!0),this.ui.fade(...F.jobs[t]?[F.jobs[t][0],F.seas[ia(t).sea]]:[F.daily,F.seas[ia(t).sea]]);let[n]=await Promise.all([this.stage(t).then(()=>1,r=>(console.error(r),0)),this.wait(e?.4:.9)]);if(this.busy=!1,!n)return this.ui.fade(""),this.store.shade(!1),this.k=0,this.ui.title(this.menu());this.store.stage("playing"),this.store.start(),this.state="play",this.ui.play(!0);let i=this.S.part;this.said={},i&&i.k===String(t)&&i.d===(this.job.daily||0)?this.restore(i):(this.S.part=null,this.job.given?this.given():this.go("drop"),F.jobs[t]&&this.ui.brief(F.jobs[t][1],F.who.boss)),this.cut(this.vfor()),this.ui.fade(""),this.store.shade(!1)}given(){let t=this.W.boat;this.pots=[{x:t.x-3.4,z:t.z+15,q:.7,s:1},{x:t.x-20,z:t.z+44,q:.9,s:1}],this.go("find")}keep(){let t=e=>Math.round(e*10);this.S.part={k:String(this.k),d:this.job.daily||0,p:this.pots.filter(e=>e.s===1).map(e=>[t(e.x),t(e.z),Math.round(e.q*100),e.g?1:0]),h:{...this.hold},b:this.bad,t:Math.round(this.clock),n:this.done,o:this.oldGot?1:0,e:Object.keys(this.evd)},this.store.write()}restore(t){this.pots=t.p.map(e=>({x:e[0]/10,z:e[1]/10,q:e[2]/100,g:e[3],s:1})),Object.assign(this.hold,t.h),this.bad=t.b,this.clock=t.t,this.done=t.n,this.oldGot=!!t.o;for(let e of t.e)this.evd[e]=1;this.oldGot&&this.oldP&&(this.oldP.got=1),this.rebuild(),this.next()}wait(t){return new Promise(e=>setTimeout(e,t*1e3/(this.speed||1)))}hush(){for(let t of["winch","engine","crowd","tune"])this.lo(t,0)}lo(t,e){this.loops||(this.loops={}),(this.loops[t]||0)!==e&&(this.loops[t]=e,e?this.audio.loop(t,e):this.audio.stop(t))}go(t){(t==="sort"||t==="oct")&&(this.ui.toastE.className="toast"),t!==this.ph&&this.hintT>0&&(this.hintT=0,this.ui.hint("")),this.ph=t,this.t=0,this.edge=!1,this.ui.edge.style.transition=t==="sort"?"visibility 0s 1.1s":"",this.ui.edge.style.visibility=t==="sort"?"":"hidden",this.ui.tangle(null);let e=this.vfor();e!==this.v1&&this.to(e),this.hudNow()}vfor(){return{reel:"reel",swing:"swing",sort:"sort",oct:"sort",ice:"ice",dock:"dock",auc:"auc",done:"auc"}[this.ph]||"chase"}to(t,e=.8){this.v0=this.v1,this.v1=t,this.vk=0,this.vd=e}cut(t){this.v0=this.v1=t,this.vk=1,this.yaw=0,this.ch=null}say(t,e=!0){e&&this.said[t]||(this.said[t]=1,this.hintT=6,this.ui.hint(F.hint[t]))}next(){let t=this.job.ev,e=this.left(),n=this.done,i=this.evd;if(t.ice&&!i["ice"+n]&&n>0&&(n===1||n===3)&&e)return i["ice"+n]=1,this.freeze();if(t.whale&&!i.whale&&n>=Math.min(2,t.whale)&&e&&(i.whale=1,this.whale()),t.cargo&&!i.cargo&&n>=1&&(i.cargo=1,this.cargo()),e)return this.go("find");if(t.swell&&!i.swell)return i.swell=1,this.swell();if(t.tow&&!i.tow)return i.tow=1,this.tow();this.home()}left(){let t=0;for(let e of this.pots)e.s===1&&t++;return t}async fadeTo(t,e,n=1.1){if(this.fading)return;this.fading=!0;let i=this.ph;this.ph="fade",this.in.act=!1,this.hush(),this.store.shade(!0),this.ui.fade(...t),this.ui.play(!1),await this.wait(.45),this.ph=i,await e(),await this.wait(n),this.fading=!1,this.state==="play"&&(this.ui.play(!0),this.ui.fade(""),this.store.shade(!1),this.hudNow())}drop(){let t=this.W.boat,e=t.out([t.H.ax-.9,.3,t.H.az],Sn()),n=this.dens(e.x,e.z);this.pots.push({x:e.x,z:e.z,q:Math.max(.16,n.v),g:n.g,s:0,t:0}),this.audio.play("splash",.7),this.audio.play("chain",.4),this.kick=.4;for(let i=0;i<26;i++)this.W.puff(e.x,e.y+.2,e.z,(Math.random()-.5)*2.4,2+Math.random()*3,(Math.random()-.5)*2.4,.9,.16,hi,.8,9,.3);this.W.sea.stamp(e.x,e.z,2.6,1),this.ui.toast(n.g?F.toast.gold:n.v>.62?F.toast.good:n.v>.32?F.toast.mid:F.toast.poor,n.v>.32?"good":"dim"),n.g&&(this.gold=null),this.pots.length>=this.potN()&&(this.ph="dropEnd",this.t=0),this.hudNow()}dens(t,e){let n=0,i=0;for(let r of this.beds){let o=Math.hypot(r.x-t,r.z-e)/r.r,a=r.q*Math.exp(-o*o*.9);a>n&&(n=a,i=r.gold&&o<1.15?1:0)}return{v:n,g:i}}hook(t){this.last=t,this.go("hook"),this.audio.play("hook",.7);let e=this.W.boat;e.out([e.H.ax,e.H.ty+.6,e.H.az],this.h0=Sn())}reelStart(){let t=this.job;this.L=this.L0=t.dep,this.T=0,this.over=0,this.slips=0,this.beat=0,this.phase=0,this.pressed=[0,0],this.seg=0,this.tan=t.ev.tangle&&!this.evd["tan"+this.done]&&this.done+1>=Math.min(t.ev.tangle,this.potN())?1:0,this.fell=0,this.go("reel"),this.job.tut&&this.say("reel")}fill(t){let e=this.job,n=Math.random,i=Object.entries(e.mix),r=i.reduce((l,h)=>l+h[1],0),o=Math.max(2,Math.round((e.n+(this.S.up.lamps?1:0))*(.35+.65*t.q)*(1+Math.min(5,this.S.law)*.03))+(t.g?3:0)+(t.w?4:0)-this.fell),a=[];for(let l=0;l<o;l++){let h=n()*r;for(let[c,u]of i)if((h-=u)<=0){a.push(c);break}}if(e.given){let l=this.done?["snow","fem","snow","snow","snow","small","snow","snow"]:["snow","snow","snow","snow","snow"];a.length=0,a.push(...l.slice(0,l.length-this.fell))}return(t.g||t.w)&&(a[0]="bak"),e.ev.giant&&this.left()<=1&&a.push("giant"),a}lay(t,e){let n=this.W.boat.H,i=n.q;this.crabs=t.map((r,o)=>{let a={k:r,x:0,y:n.ty,z:0,vx:0,vz:0,ry:Math.random()*6,rx:0,rz:0,s:1,w:.8,ph:Math.random()*9,m:this.W.ship.matrixWorld,st:"on",l:15+o*2.2+(this.job.tut?7:0),t:0,id:o,u:0},l=4,h=Math.floor(o/l);return a.x=(o%l-1.5)*.3*i+(h%2?.1:-.04),a.z=n.tz+(h-1)*.3*i,e&&(a.st="in",a.t=-o*.045,a.fx=n.ax+.55,a.fy=n.ty+1.25,a.fz=n.tz+.5,a.tx=a.x,a.tz=a.z,a.y=-50),a}),this.sel=this.crabs[0]||null}open(){let t=this.last,e=this.job,n=this.fill(t);this.lay(n,1),this.item=null;let r=e.find?.[this.done]||(Math.random()<.16?["star","boot","conch","bottle"][Math.floor(Math.random()*4)]:0);r&&(this.item={k:r,x:-.28*this.W.boat.H.q,z:this.W.boat.H.tz+.36,t:0,st:"on"}),this.miss=0,this.combo=0,this.gt=1.4,this.thief=null,t.s=2,this.oct=0;let o=this.done;e.ev.oct&&!this.evd.oct&&o+1>=Math.min(e.ev.oct,this.potN())?(this.evd.oct=1,this.oct=9,this.octT=2.2,this.audio.play("squish",.8),this.go("oct"),this.say("oct")):this.go("sort"),this.audio.play("dump",.8);for(let[a,l]of[["giant","giant"],["bak","bak"],["fem","fem"],["small","small"]])if(n.includes(a)&&!this.said[l]){(l==="giant"||this.job.tut)&&this.say(l);break}e.tut&&!this.said.sort&&!n.includes("fem")&&!n.includes("small")&&this.say("sort")}send(t,e){if(!t||t.st!=="on"&&t.st!=="held")return;let n=this.W.boat,i=n.H,r=this.ui,o=t.k,a=Qo[o];e==="band"&&o!=="bak"&&(e="hold"),t.st="fly",t.t=0,t.to=e,t.fx=t.x,t.fy=t.y,t.fz=t.z,[t.tx,t.ty,t.tz]=e==="sea"?[t.x*1.6,-.2,i.stern-1.6]:e==="hold"?[0,i.yd-.1,i.hz]:[.98*i.q,i.ty-.35,i.tz-.1],this.audio.play("toss",.5),this.seen(o),e==="sea"?(this.sent++,o==="giant"?(this.S.law=Math.min(9,this.S.law+2),r.toast(F.toast.giantGo,"good"),this.audio.play("chime",.7)):a?(r.toast(F.toast.waste,"bad"),this.miss++,this.combo=0):this.nice(t)):a?(o==="bak"&&e==="hold"?this.hold.snow++:this.hold[o]++,this.good++,e==="band"&&(r.toast(F.toast.band,"good"),this.audio.play("band",.8),t.band=1),this.nice(t)):(this.bad++,this.miss++,this.combo=0,this.hold[o]=this.hold[o]||0,r.toast(F.toast.bad,"bad"),this.audio.play("buzz",.6),this.kick=.5),this.sel===t&&this.pickNext(),this.hudNow()}nice(){this.combo++,this.audio.play("tick"+Math.min(4,Math.floor(this.combo/2)),.5)}pickNext(t=1){let e=this.crabs.filter(i=>i.st==="on");if(!e.length){this.sel=null;return}let n=e.indexOf(this.sel);this.sel=e[(n+t+e.length)%e.length]}count(){let t=0;for(let e in this.hold)t+=this.hold[e];return t}seen(t){let e=this.S.book;t in e&&!e[t]&&(e[t]=1,this.ui.found(F.book14[t][0]),this.audio.play("chime",.5))}grab(t){t.st==="on"&&(t.st="got",t.t=0,this.seen(t.k),this.audio.play("pick",.7))}sortEnd(){let t=this.crabs.length;this.done++,!this.miss&&t&&(this.clean++,this.ui.toast(F.toast.clean,"good"),this.audio.play("chime",.4)),this.rebuild(),this.item?.st==="on"&&this.grab(this.item),this.crabs=[],this.keep(),this.next()}rebuild(){let t=this.W,e=t.boat.H,n=Math.min(26,this.count()),i=e.q;if(!t.pile)return;let r=[];for(let a in this.hold)for(let l=0;l<this.hold[a];l++)r.push(a);let o=br(9);this.pileN=n,this.pile=[];for(let a=0;a<n;a++){let l=r[Math.floor(a*r.length/n)],h=Math.floor(a/9);this.pile.push([(a%9%3-1)*.3*i+(o()-.5)*.1,e.yd+.1+h*.11,e.hz+(Math.floor(a%9/3)-1)*.24*i+(o()-.5)*.08,o()*6,(o()-.5)*.5,bn[l][2]*.95,bn[l][1]])}}freeze(){let t=this.W.boat.H,e=t.q,n=t.B/2,i=t.yd;this.floes=[[-.5*e,t.ty+.05,t.tz-.2],[.35*e,t.ty+.05,t.tz+.2],[-n*.86,i+.72*e,t.tz+.3],[n*.86,i+.72*e,t.tz+.5],[-.35*e,i+.35,t.hz+.1],[.45*e,i+.35,t.hz-.2],[-n*.72,i+.12,t.tz-1],[n*.6,i+.12,t.tz-.9],[0,i+.1,t.tz-1.1],[-n*.62,i+.1,t.hz-.1]].map((r,o)=>({p:r,hp:2,s:.3+o%3*.07,r:o*1.3,k:0})),this.W.boat.ice=1,this.audio.play("ice",.7),this.go("ice"),this.say("ice")}crack(t){if(!t||t.hp<=0)return;t.hp--,t.k=1,this.kick=.35,this.audio.play("ice",.55);let e=this.W.boat.out(t.p,Sn());for(let i=0;i<12;i++)this.W.puff(e.x,e.y+.1,e.z,(Math.random()-.5)*3,1+Math.random()*2.6,(Math.random()-.5)*3,.7,.07+Math.random()*.08,x_,1,9);let n=this.floes.filter(i=>i.hp>0).length;this.W.boat.ice=n/this.floes.length,this.hudNow(),n||(this.ui.toast(F.toast.ice,"good"),this.audio.play("chime",.5),this.go("iceEnd"))}whale(){let t=this.W.boat,e=t.h+.5;this.ev={k:"whale",x:t.x+Math.sin(e)*48,z:t.z+Math.cos(e)*48,h:t.h+.2,t:0,got:0,y:-4,dive:0,bl:1.5},this.audio.play("whale",.8),this.say("whale")}cargo(){let t=this.W.boat,e=t.h,n=1,i=150;this.ev={k:"cargo",dx:Math.sin(e+1.35),dz:Math.cos(e+1.35),t:0,horn:0,s:n};let r=this.ev,o=t.x+Math.sin(e)*26,a=t.z+Math.cos(e)*26;r.x=o-r.dx*i,r.z=a-r.dz*i,r.h=Math.atan2(r.dx,r.dz),this.audio.play("shiphorn",.35),this.say("horn"),this.W.cargo.visible=!0}breach(t,e){let n=this.W.boat,i=this.W;if(!t.up){t.up=1;let o=n.h+.16;t.x=n.x+Math.sin(o)*25,t.z=n.z+Math.cos(o)*25,t.h=n.h-1.25,t.y=-7,this.audio.play("surface",1),this.burst(t,5)}let r=Math.min(1,e/2.7);t.y=-6.5+Math.sin(r*Math.PI)*9.6,t.rx=-.95+r*1.75,t.roll=Math.sin(r*3)*.5,t.x+=Math.sin(t.h)*1.6/60,t.z+=Math.cos(t.h)*1.6/60,r>.72&&!t.down&&(t.down=1,this.burst(t,9),this.audio.play("slam",1),this.audio.play("splash",1),this.shake=.9),r>=1&&(t.y=-9)}burst(t,e){let n=this.W.sea.h(t.x,t.z);for(let i=0;i<170;i++){let r=Math.random()*6.28,o=Math.random()*3.4,a=1+Math.random()*e*.5;this.W.puff(t.x+Math.sin(t.h)*(Math.random()-.5)*9+Math.sin(r)*o,n,t.z+Math.cos(t.h)*(Math.random()-.5)*9+Math.cos(r)*o,Math.sin(r)*a,e*(.4+Math.random()*.8),Math.cos(r)*a,1.4+Math.random(),.32,hi,.6,9,.7)}for(let i=0;i<6;i++)this.W.sea.stamp(t.x+(Math.random()-.5)*8,t.z+(Math.random()-.5)*8,4,1)}swell(){this.ev={k:"swell",n:0,t:0,ok:0},this.go("swell"),this.wave3(),this.say("swell"),this.audio.play("thunder",.6)}wave3(){let t=this.ev,e=this.W.boat,n=e.h+[.9,-1.5,2][t.n],i=this.W.sea.sw[t.n];i.dx=-Math.sin(n),i.dz=-Math.cos(n),i.s=i.dx*e.x+i.dz*e.z-150,i.h=[2.6,3.4,4.6][t.n],t.a=n,t.t=0,t.hit=!1,this.hudNow()}tow(){let t=this.W.boat,e=t.h+.7,n=this.W;n.other.visible=!0,this.ev={k:"tow",x:t.x+Math.sin(e)*62,z:t.z+Math.cos(e)*62,h:t.h+1.3,on:0,T:0},this.go("tow"),this.say("tow"),this.audio.play("radio",.6)}home(){this.ev?.k!=="tow"&&(this.ev=null),this.fadeTo(this.ev?F.fade.tow:F.fade.home,async()=>{let t=this.W,e=t.boat,n=this.ev;t.clearFauna(),t.sea.wipe(),t.layRocks(0),this.rocks=[],this.oldP=null,n&&(t.other.visible=!0),t.scenery({port:1,mts:1}),this.ph="home",e.place(-10+this.rnd()*24,this.job.ev.swell?200:175,Math.PI),n&&(n.x=e.x,n.z=e.z+15,n.h=e.h,n.on=1),this.clock+=12,this.sky(this.dnow(),!0),this.go("home"),this.cut("chase"),this.lo("gulls",.3),this.say("home")})}dnow(){return Ie(this.job.d,.88,Math.min(1.12,this.clock/this.job.bell))}startAuction(){this.fadeTo(F.fade.auc,async()=>{let t=this.W;await t.need("hall"),this.ev?.k==="tow"&&(this.towed=1),t.clearFauna(),this.W.other.visible=!1,t.scenery({hall:1});let e=this.hold;this.lots=[["a",e.snow,e.snow*li.snow],["b",e.bak,e.bak*li.bak],["c",e.red+e.hair+e.giant,e.red*li.red+e.hair*li.hair+e.giant*li.giant]].filter(n=>n[1]),this.li=-1,this.sale=0,this.lamt=[],this.sky(.84,!0),this.ev=null,this.go("auc"),this.cut("auc"),this.nextLot(),this.lo("crowd",.4),this.lo("gulls",0),this.say("auc")},.7)}nextLot(){let t=this.lots[++this.li];if(!t){this.ph="aucEnd",this.t=0,this.ui.price(null);return}let e=Math.random,n=(this.S.up.hold?1.15:1)*(this.belled?.85:1);this.base=t[2]*n;let i=Array.from({length:7},(o,a)=>.72+a*.075+e()*.06).sort(()=>e()-.5),r=i.indexOf(Math.max(...i));i[r]+=.04+e()*.22,this.buy7=i.map(o=>({v:o,up:1,k:0,w:e()*6})),this.m=.5,this.at=0,this.a="run",this.show=this.lotCrabs(t),this.audio.play("bell",.5),this.priceUI()}lotCrabs(t){let e={a:["snow"],b:["bak"],c:["red","hair","giant"].filter(o=>this.hold[o])}[t[0]],n=Math.min(34,t[1]),i=br(this.li+3),r=[];for(let o=0;o<n;o++){let a=e[o%e.length],l=o%5,h=Math.floor(o/10);r.push([Le.x-2.2+l*1.1+(i()-.5)*.24,.36+h*.1,Le.z+(Math.floor(o/5)%2?.17:-.17)+(i()-.5)*.06,i()*6,(i()-.5)*.4,bn[a][2]*.98,bn[a][1]])}return r}priceUI(){let t=this.lots[this.li];this.ui.price({lot:Se(F.auction.lot,{a:F.lots[t[0]],n:t[1]}),price:Math.round(this.base*this.m/1e3)*1e3,hands:this.buy7.filter(e=>e.up).length,m:this.m})}sell(t){if(this.a!=="run")return;let e=this.lots[this.li],n=Math.max(...this.buy7.map(o=>o.v)),i=Math.round(this.base*(t?.7:this.m)/1e3)*1e3;this.a="sold",this.at=0,this.sale+=i,this.lamt.push([e[0],e[1],i]);let r=!t&&this.m>n-.09;if(this.ui.toast(t?F.toast.crash:r?F.toast.sold:F.toast.okay,t?"bad":"good"),this.audio.play(t?"buzz":"gavel",.8),t||this.audio.play("coin",.7),this.kick=.4,r)for(let o=0;o<40;o++)this.W.puff(Le.x+(Math.random()-.5)*3,1.2,Le.z-1,(Math.random()-.5)*3,2+Math.random()*3,(Math.random()-.5)*2,1.1,.05,__,1,6);this.ui.price({lot:Se(F.auction.lot,{a:F.lots[e[0]],n:e[1]}),price:i,hands:0,m:this.m,sold:1})}finish(){let t=this.S,e=this.job,n=this.k,i=this.count(),r=this.sale||0,o=this.towed?yd:0,a=this.bad*_d,l=Math.max(0,r+o-a),h=this.store.rank(),c=i<e.q?1:i>=e.a&&!this.bad&&!this.belled?3:2;this.go("done"),this.ui.play(!1),this.hush(),t.part=null,t.money+=l,t.trips++;let u=!this.bad&&this.sent>2;u?t.law=Math.min(9,t.law+1):this.bad>1&&(t.law=Math.max(0,t.law-1));let d=r>t.best;d&&(t.best=r);let p=!1;n==="daily"?t.daily=e.daily:(t.stars[n]=Math.max(t.stars[n],c),t.job===n&&(t.job=n+1,p=t.job===je)),this.store.write(),this.store.report(r);let g=this.store.rank();this.audio.play(c>1?"fanfare":"chime",.7);let x={name:n==="daily"?F.daily:F.jobs[n][0],stars:c,q:e.q,a:e.a,n:i,sale:r,lots:this.lamt||[],bonus:o,fine:a,late:this.belled,total:l,law:u,best:d,promoted:g!==h?g:"",save:t,buy:(...m)=>this.buy(...m),next:()=>this.begin(t.job<je?t.job:"daily"),home:()=>this.leave(),again:()=>this.begin(n)};this.res=x;let f=()=>this.ui.result(x);p?(this.pier(),this.audio.play("ending",.8),this.ui.finale(f)):f(),this.state="result"}pier(){let t=this.W;t.clearFauna(),this.show=[],t.scenery({port:1,mts:1}),this.job={...this.job,f:1,c:.35},t.snow.material.uniforms.a.value=0,t.sea.set(.3,3.4),t.boat.place(0,-9.4+t.boat.H.L/2+1,Math.PI),this.sky(.86,!0),this.ph="pier",this.cut("pier")}async leave(){this.ui.modal(null),this.store.shade(!0),this.k=this.S.job<je?this.S.job:0,await this.stage(this.k).catch(()=>{}),this.title(),this.store.shade(!1)}buy(t,e){let n=this.S,i=t==="up"?qi[e]:t==="boat"?Yi[e]:t==="paint"?ta:ea,r=t==="up"?n.up[e]:t==="boat"?n.boats[e]||e==="boat1":t==="paint"?n.paints[e]:n.flags[e];if(!(t==="up"&&r)){if(r)this.audio.play("pick",.6);else{if(n.money<i)return;n.money-=i,this.audio.play("coin",.8)}t==="up"?n.up[e]=1:t==="boat"?(n.boats[e]=1,n.boat=e):t==="paint"?(n.paints[e]=1,n.paint=e):(n.flags[e]=1,n.flag=e),this.store.write(),this.W.setBoat(n.boat,n).then(()=>{this.power(),this.state==="title"&&this.lay(["snow","bak","snow","red","snow"])}).catch(()=>{})}}act(t){t&&!this.in.act&&(this.edge=!0),this.in.act=t}press(t,e){if(this.state!=="play"||this.paused)return t==="Escape"&&e&&this.paused?(this.resume(),!0):!1;if(/^(KeyA|KeyD|KeyW|KeyS|Arrow\w+)$/.test(t)){this.keys[t]=e;let n={KeyW:0,ArrowUp:0,KeyD:1,ArrowRight:1,KeyS:2,ArrowDown:2,KeyA:3,ArrowLeft:3}[t];return e&&this.dir(n),!0}return t==="Space"||t==="KeyE"||t==="Enter"?(this.act(e),!0):t==="Tab"&&this.ph==="sort"?(e&&this.pickNext(),!0):t==="Escape"&&e?(this.pause(),!0):!1}dir(t){if(this.ph==="sort"&&this.sel){if(this.item?.st==="on"&&!this.crabs.some(e=>e.st==="on"))return this.grab(this.item);t===0?this.send(this.sel,"sea"):t===2?this.send(this.sel,"hold"):t===1?this.send(this.sel,"band"):this.pickNext()}else this.tan===2&&this.untie(t)}untie(t){t===this.knot[0]&&(this.knot.shift(),this.audio.play("tick"+Math.min(4,4-this.knot.length),.6),this.kick=.25,this.knot.length?this.ui.tangle(this.knot):(this.tan=0,this.evd["tan"+this.done]=1,this.ui.tangle(null),this.ui.toast(F.toast.free,"good"),this.audio.play("chime",.5),this.hudNow()))}down(t,e){if(this.dn={x:t,y:e,t:0},this.ph==="sort"||this.ph==="oct"){if(this.thief&&this.pxOf(this.thief,t,e)<90)return this.shoo();if(this.ph==="oct"){this.edge=!0;return}let n=null,i=74;for(let o of this.crabs)if(o.st==="on"){let a=Math.hypot(o.sx-t,o.sy-e);a<i&&(i=a,n=o)}let r=this.item;if(r?.st==="on"&&Math.hypot(r.sx-t,r.sy-e)<Math.min(i,60))return this.grab(r);n&&(n.st="held",this.sel=n,this.held=n,this.audio.play("pick",.3))}else if(this.ph==="ice"){let n=null,i=80;for(let r of this.floes)if(r.hp>0){let o=Math.hypot(r.sx-t,r.sy-e);o<i&&(i=o,n=r)}this.crack(n)}}move(t,e,n,i){let r=this.dn;r&&(r.nx=t,r.ny=e,this.held?(this.held.hx=t,this.held.hy=e):this.v1==="chase"&&this.tan!==2&&(this.yaw=me(this.yaw-n*.006,-2.6,2.6)))}up(){let t=this.dn,e=this.held;if(this.dn=this.held=null,!t)return;let n=(t.nx??t.x)-t.x,i=(t.ny??t.y)-t.y,r=Math.hypot(n,i)>30;if(e){if(e.st!=="held")return;e.hx=null,e.st="on",r&&(Math.abs(n)>Math.abs(i)*1.1?n>0&&this.send(e,"band"):this.send(e,i<0?"sea":"hold"))}else this.tan===2&&r&&this.untie(Math.abs(n)>Math.abs(i)?n>0?1:3:i<0?0:2)}pxOf(t,e,n){return this.p.set(t.x,t.y,t.z).project(this.camera),Math.hypot((this.p.x*.5+.5)*innerWidth-e,(.5-this.p.y*.5)*innerHeight-n)}shoo(){let t=this.thief;t&&(t.mode="flee",t.t=0,this.thief=null,this.gt=5.5,this.audio.play("gull",.7),this.ui.toast(F.toast.shoo,"good"))}pause(){this.state!=="play"||this.fading||this.busy||(this.paused=!0,this.act(!1),this.hush(),this.ui.paused({resume:()=>this.resume(),again:()=>{this.paused=!1,this.S.part=null,this.begin(this.k)},quit:()=>{this.paused=!1,this.state="title",this.leave()}}))}resume(){this.paused=!1,this.ui.modal(null)}update(t){if(this.paused||!(t>0))return;this.acc+=Math.min(t,.1)*this.slowmo;let e=0;for(;this.acc>=rh&&e++<8;)this.acc-=rh,this.step(rh);e>=8&&(this.acc=0),this.look(t),this.tagsNow()}step(t){let e=this.W,n=e.boat,i=e.sea,r=this.ui.stick,o=this.keys,a=this.ph,l=this.state==="play";this.t+=t;let h=0,c=0;l&&(h=(o.KeyD||o.ArrowRight?1:0)-(o.KeyA||o.ArrowLeft?1:0)||r.x||this.in.x,c=(o.KeyW||o.ArrowUp?1:0)-(o.KeyS||o.ArrowDown?1:0)||r.y||this.in.y);let u=a==="drop"||a==="find"||a==="home"||a==="swell"||a==="tow"||a==="dropEnd",d=0,p=0;if(u?(p=-h,d=c,Math.abs(h)>.4&&Math.abs(c)<.35&&(d=.4)):a==="reel"&&(p=-h*.7),!l&&this.state==="title"&&(d=.42,p=Math.sin(this.t*.13)*.12),n.rud+=(p-n.rud)*Math.min(1,t*5),n.thr+=(d-n.thr)*Math.min(1,t*3.2),a!=="auc"&&a!=="aucEnd"&&a!=="done"){if(i.step(t),a==="dock"||a==="pier"?this.docking(t):(n.step(t),u&&this.bump()),n.slam&&this.slammed(n.slam),this.fg+=t,this.fg>.07){this.fg=0;let g=n.out([0,0,-n.H.L*.48],this.p),x=Math.min(1,Math.abs(n.sp)/4);if(x>.1&&i.stamp(g.x,g.z,n.H.B*.36,.85*x),x>.5)for(let f of[1,-1])n.out([f*n.H.B*.42,0,n.H.L*.24],g),i.stamp(g.x,g.z,.5+x*.3,.55*x)}}else i.t+=t;e.syncBoat(),e.tick(t),e.pivot.radar.rotation.y+=t*2.4,l&&this.state==="play"&&(this.sim(t,h,c),this.lo("engine",u&&Math.abs(n.sp)>.8?.32:0),this.hintT>0&&(this.hintT-=t)<=0&&this.ui.hint("")),this.crabStep(t),this.gullStep(t),this.edge=!1}slammed(t){this.W.spray(t),this.shake=Math.min(1,this.shake+t*.16),this.audio.play(t>1.6?"slam":"splash",me(.25+t*.2,0,.9)),this.ui.drops(t)}bump(){let t=this.W.boat,e=t.H.B*.55,n=0;for(let r of[.34,-.3]){let o=t.x+Math.sin(t.h)*t.H.L*r,a=t.z+Math.cos(t.h)*t.H.L*r;for(let l of this.rocks){let h=o-l.x,c=a-l.z,u=Math.hypot(h,c),d=l.r+e;u<d&&(t.x+=h/u*(d-u),t.z+=c/u*(d-u),t.vx=t.vx*.2+h/u*2.2,t.vz=t.vz*.2+c/u*2.2,n=1)}if(this.ph==="home")for(let l of eh){let h=l[2]-l[0],c=l[3]-l[1],u=me(((o-l[0])*h+(a-l[1])*c)/(h*h+c*c),0,1),d=o-l[0]-h*u,p=a-l[1]-c*u,g=Math.hypot(d,p)||1,x=5.4+e;g<x&&(t.x+=d/g*(x-g),t.z+=p/g*(x-g),t.vx=t.vx*.2+d/g*2,t.vz=t.vz*.2+p/g*2,n=2)}}let i=this.ph==="home"?null:this.job.ev.gully?{x:34,z:Bn.z+78}:Bn;if(i){let r=t.x-i.x,o=t.z-i.z,a=Math.hypot(r,o),l=this.job.ev.gully?130:105;a>l&&(t.vx-=r/a*(a-l)*.03,t.vz-=o/a*(a-l)*.03)}n&&!(this.hitT>this.t)&&(this.hitT=this.t+1.6,this.shake=1,this.audio.play("crash",.8),this.spill(1),this.ui.toast(n===1?F.toast.hit:F.toast.wall,"bad")),this.hitT>this.t+2&&(this.hitT=0)}spill(t){for(let e of["snow","red","hair","bak"])for(;t>0&&this.hold[e]>0;)this.hold[e]--,t--,this.lost++;this.rebuild(),this.hudNow()}sim(t,e,n){let i=this.W.boat,r=this.W.sea,o=this.job,a=this.ph;if(!(this.fading||a==="fade")){["drop","dropEnd","auc","aucEnd","dock","done"].includes(a)||(this.clock+=t,!this.belled&&this.clock>o.bell&&(this.belled=!0,this.ui.toast(F.toast.bell,"bad"),this.audio.play("bell",.8)),this.lt=(this.lt||0)+t,this.lt>.5&&(this.lt=0,this.sky(this.dnow()))),this.ut=(this.ut||0)+t,this.ut>.15&&(this.ut=0,this.hudNow()),this.can="",this.ev&&this.evStep(t),this.oldStep(),a==="drop"?this.dropStep(t,n):a==="dropEnd"?this.t>1.6&&this.fadeTo(F.fade.wait,async()=>{this.clock=0;for(let p of this.pots)p.s=1;let l=this.pots[0];this.W.sea.wipe();let c=Math.atan2(l.x-Bn.x,l.z-Bn.z)+2.6,u=l.x+Math.sin(c)*26,d=l.z+Math.cos(c)*26;this.rocks.some(p=>Math.hypot(p.x-u,p.z-d)<p.r+7)&&(u=l.x+Math.sin(c+1.2)*20,d=l.z+Math.cos(c+1.2)*20),i.place(u,d,Math.atan2(l.x-u,l.z-d)),this.keep(),this.go("find"),this.cut("chase")}):a==="find"?this.findStep():a==="hook"?this.t>.55&&(this.audio.play("thunk",.7),this.reelStart()):a==="reel"?this.reelStep(t,e,n):a==="swing"?this.t>1.05&&!this.opened&&(this.opened=1,this.open()):a==="oct"?this.octStep(t):a==="sort"?this.sortStep(t):a==="ice"?(this.edge&&this.crack(this.floes.find(l=>l.hp===1)||this.floes.find(l=>l.hp>0)),this.can="hit"):a==="iceEnd"?this.t>.7&&(this.floes=[],i.ice=0,this.next()):a==="home"?i.z<22&&Math.abs(i.x)<26&&(this.dock0={x:i.x,z:i.z,h:i.h},this.audio.play("horn",.6),this.go("dock"),this.ui.toast(F.toast.safe,"good")):a==="dock"?this.t>4.2&&(this.count()?this.startAuction():(this.sale=0,this.ph="aucEnd",this.t=9)):a==="auc"?this.aucStep(t):a==="aucEnd"&&this.t>.9&&this.finish();for(let l of this.floes)l.k=Math.max(0,l.k-t*5);this.ev?.k==="cargo"&&!this.ev.horn&&this.ev.t<15&&!this.can&&(this.can="horn",this.edge&&(this.ev.horn=1,this.audio.play("horn",.9),this.kick=.4,setTimeout(()=>this.audio.play("shiphorn",.9),900/(this.speed||1)),this.ui.toast(F.toast.horn,"good"))),this.ui.act(this.can||(a==="reel"?this.tan===2?"":"reel":""),!!this.can||a==="reel"&&this.tan!==2,this.dim)}}dropStep(t,e){let n=this.W.boat,i=n.out([n.H.ax-.9,0,n.H.az],this.p),r=this.dens(i.x,i.z),o=this.pots.every(a=>Math.hypot(a.x-i.x,a.z-i.z)>11);this.t>.6&&this.job.tut&&this.say(Math.abs(e)<.2&&!this.said.go?"go":"drop"),this.gold&&this.t>2&&this.say("dolph"),this.job.ev.gully&&this.t>1.5&&this.say("gully"),o&&(this.can="drop",this.dim=r.v<.32,r.v>.6&&this.job.tut&&this.say("dropNow"),this.edge&&this.drop())}oldStep(){let t=this.oldP;if(!t||t.got||!["drop","find"].includes(this.ph)){this.oldNear=!1;return}let e=this.W.boat;if(Math.hypot(t.x-e.x,t.z-e.z)<8+e.H.B*.5)if(this.say("old"),this.edge){this.edge=!1,t.got=1,this.oldNear=!1,this.oldGot=!0;let n=typeof this.k=="number"?this.k:-1;this.audio.play("pick",.8),this.audio.play("paper",.6),n>=0&&(this.S.memo[n]=1,this.ui.note(F.who.father,F.memo[n])),this.seen(this.job.old),this.store.write()}else this.oldNear=!0;else this.oldNear=!1}findStep(){let t=this.W.boat,e=null,n=1e9;for(let a of this.pots)if(a.s===1){let l=Math.hypot(a.x-t.x,a.z-t.z);l<n&&(n=l,e=a)}if(this.tgt=e,!e)return;let i=t.out([t.H.ax,0,t.H.az*.3],this.p),r=Math.hypot(e.x-i.x,e.z-i.z),o=7.4+t.H.B*.5;this.dim=!1,this.job.tut&&this.t>.4&&!this.done&&this.say(this.touch?"go":"goKey"),this.job.ev.rocks&&this.t>1&&this.say("rocks"),this.job.f<.3&&this.t>1&&this.say("fog"),this.job.tut&&n<13&&this.say("near"),this.oldNear?this.can="old":r<o&&(Math.abs(t.sp)<4.4?(this.can="hook",this.edge&&this.hook(e)):(this.can="slow",this.dim=!0))}reelStep(t,e,n){let i=this.W.boat,r=this.W.sea,o=this.job,a=this.S.up,l=this.last,h=r.amp(i.x,i.z);i.out([i.H.ax-.35,0,i.H.az],this.p);let c=l.x-this.p.x,u=l.z-this.p.z;i.vx+=c*1.3*t,i.vz+=u*1.3*t,i.vx*=1-.8*t,i.vz*=1-.8*t;let d=0;for(let T of r.w)d+=(T.a*h*T.w)**2/2;let p=Math.sqrt(d)||1,g=(r.h(i.x,i.z,.12)-r.h(i.x,i.z,-.05))/.17,x=this.r=me(g/p,-1.6,1.7),f=1+.3*(1-Math.abs(Math.cos(i.h-r.wind))),m=Ie(.72,1.08,me((o.s-.35)/.5,0,1));if(this.sc=(this.sc||0)+1,this.sc%3===0){let T=0;for(let E=0;E<oh;E++){let A=r.h(i.x,i.z,E/(oh-1)*g_);this.strip[E]=A,T=Math.max(T,Math.abs(A))}this.smax=Math.max(T,p*.9)}if(this.tan===1&&this.L<this.L0*.55){this.tan=2;let T=[],E=-1;for(let A=0;A<4;A++){let I;do I=Math.floor(Math.random()*4);while(I===E);T.push(E=I)}this.knot=T,this.ui.tangle(T),this.say("tangle",!1),this.audio.play("creak",.7),this.hudNow()}if(this.tan===2){this.T+=(.4-this.T)*t*3,this.lo("winch",0),Math.max(Math.abs(e),Math.abs(n))>.6&&this.untie(Math.abs(e)>Math.abs(n)?e>0?1:3:n>0?0:2);return}let v=this.in.act,y=v?.5+.56*x*f*m:.1+.16*Math.max(0,x);if(this.T+=(y-this.T)*t*(y>this.T?4.2:6.5),this.lo("winch",v?.4:0),this.fall=x<0,v){let T=5*(a.hauler?1.35:1)*(x<0?1.1+.55*Math.min(1,-x):.72);if(this.L-=T*t,this.W.pivot.roller.rotation.x+=T*t*5,this.dr=(this.dr||0)-t,this.dr<0){this.dr=.05;let E=this.water;this.W.puff(this.rail.x,this.rail.y,this.rail.z,(Math.random()-.5)*.6,.4,(Math.random()-.5)*.6,.6,.05,hi,.7,7),Math.random()<.3&&this.W.puff(E.x,E.y+.1,E.z,(Math.random()-.5)*1,1.4,(Math.random()-.5)*1,.5,.1,hi,.6,7,.1)}}this.seg+=t,v&&(this.pressed[0]+=t);let w=x<0?1:0;if(w!==this.phase){if(this.seg>.7){let T=this.pressed[0]/this.seg;this.phase===1?this.okF=T>.55:this.okF&&T<.5?(this.beat++,this.ui.toast(Se(F.toast.beat,{n:this.beat}),"beat"),this.audio.play("tick"+Math.min(4,this.beat),.6),this.L-=Math.min(5,1.5+this.beat*.7),this.okF=!1):this.beat=0}this.phase=w,this.seg=0,this.pressed[0]=0,this.job.tut&&this.L<this.L0-3&&this.done<1&&(this.hintT=3,this.ui.hint(w?F.hint.fall:F.hint.rest))}if(this.T>.8&&(this.cr=(this.cr||0)-t,this.cr<0&&(this.cr=.42,this.audio.play("creak",.3+this.T*.3))),this.T>1?(this.over+=t,this.shake=Math.max(this.shake,.25),this.over>(o.tut?.5:.3)&&this.slip()):this.over=Math.max(0,this.over-t*2),this.L<=0){this.L=0,this.lo("winch",0),this.T=0,this.opened=0,this.audio.play("surface",.8);let T=this.water;for(let E=0;E<46;E++)this.W.puff(T.x+(Math.random()-.5),T.y,T.z+(Math.random()-.5),(Math.random()-.5)*2,1.5+Math.random()*3.4,(Math.random()-.5)*2,1,.14,hi,.8,9,.2);r.stamp(T.x,T.z,2.4,1),this.go("swing")}}slip(){this.over=0,this.T=.1,this.beat=0,this.L=Math.min(this.L0,this.L+11),this.slips++,this.fell=Math.min(3,this.slips),this.act(!1),this.shake=1,this.audio.play("snap",.9),this.ui.toast(F.toast.slip,"bad"),this.ui.flash(),this.job.tut&&(this.hintT=4,this.ui.hint(F.hint.rest))}octStep(t){if(this.can="pull",this.edge&&(this.oct--,this.kick=.4,this.octK=1,this.audio.play("squish",.5)),this.octK=Math.max(0,(this.octK||0)-t*5),this.octT-=t,this.octT<0){this.octT=2.2;let e=this.crabs.filter(n=>n.st==="on");e.length>3&&(e[0].st="gone",e[0].hide=1,this.ui.toast(F.toast.run,"bad"),this.audio.play("squish",.8))}this.oct<=0&&(this.seen("octopus"),this.ui.toast(F.toast.oct,"good"),this.octFly=.001,this.audio.play("splash",.7),this.go("sort"))}sortStep(t){this.octFly&&(this.octFly+=t,this.octFly>.8&&(this.octFly=0));let e=0;for(let r of this.crabs)r.st!=="gone"&&e++;let n=this.W.boat,i=this.job.ev.gulls;if(this.thief)this.can="shoo",this.dim=!1,this.edge&&this.shoo();else if(i&&this.crabs.some(r=>r.st==="on"&&r.k!=="giant")&&this.t>1.5&&(this.gt-=t,this.gt<0)){let r=this.gulls[0];r.mode="dive",r.t=0,this.thief=r,this.audio.play("gull",.8),this.say("gull")}(!this.sel||this.sel.st!=="on"&&this.sel.st!=="held")&&(this.sel=null,this.pickNext()),this.item&&this.item.st==="got"&&(this.item.t+=t),e===0&&(!this.item||this.item.st==="got"&&this.item.t>.5||this.t>9)?(this.endT||(this.endT=.35),this.endT-=t,this.endT<=0&&(this.endT=0,this.thief=null,this.sortEnd())):e===0&&this.item?.st==="on"&&this.t>2&&this.grab(this.item)}crabStep(t){let e=this.W.boat,n=e.H,i=n.q,r=.66*i,o=.42*i,a=this.ph==="sort"&&!this.fading,l=-Math.sin(e.roll)*9.8,h=Math.sin(e.pitch)*9.8;for(let c of this.crabs)if(c.ph+=t,c.st==="in"){c.t+=t;let u=me(c.t/.42,0,1);c.t>0&&(c.x=Ie(c.fx,c.tx,u),c.z=Ie(c.fz,c.tz,u),c.y=Ie(c.fy,n.ty,u)+Math.sin(u*Math.PI)*.3,c.rx=(1-u)*5,c.w=.9),u>=1&&(c.st="on",c.rx=0,c.y=n.ty,c.vx=(Math.random()-.5)*.6,c.vz=(Math.random()-.5)*.4)}else if(c.st==="fly"){c.t+=t;let u=me(c.t/.4,0,1);if(c.x=Ie(c.fx,c.tx,u),c.z=Ie(c.fz,c.tz,u),c.y=Ie(c.fy,c.ty,u)+Math.sin(u*Math.PI)*(c.to==="sea"?1.1:.4),c.rx=u*(c.to==="sea"?7:1.5),c.w=1,u>=1)if(c.st="gone",c.hide=1,c.to==="sea"){let d=e.out([c.tx,-.2,c.tz],this.p);for(let p=0;p<9;p++)this.W.puff(d.x,d.y,d.z,(Math.random()-.5)*1.6,1.5+Math.random()*1.6,(Math.random()-.5)*1.6,.6,.1,hi,.8,8);this.audio.play("plop",.4)}else this.audio.play("thunk",.35),this.rebuild()}else if(c.st==="on"){a&&c.k!=="giant"&&(c.l-=t);let u=c.k==="giant"?.2:1;c.u-=t,c.u<0&&(c.u=.8+Math.random()*1.8,c.go=Math.random()<.6?(Math.random()<.5?-1:1)*(.1+Math.random()*.2)*u:0,c.tr=(Math.random()-.5)*1.4*u);let d=.3,p=Math.abs(l)>.5?l*d:0,g=Math.abs(h)>.4?h*d:0;c.vx+=(p+Math.cos(c.ry)*(c.go||0)*3-c.vx*3)*t,c.vz+=(g-Math.sin(c.ry)*(c.go||0)*3-c.vz*3)*t,c.ry+=(c.tr||0)*t,c.x+=c.vx*t,c.z+=c.vz*t;for(let x of this.crabs)if(x!==c&&x.st==="on"){let f=c.x-x.x,m=c.z-x.z,v=Math.hypot(f,m)||.01,y=.25;v<y&&(c.x+=f/v*(y-v)*.2,c.z+=m/v*(y-v)*.2)}if(c.x=me(c.x,-r,r),c.z=me(c.z,n.tz-o,n.tz+o),c.y=n.ty,c.w=.55+(c.go?.6:0),c.l<0){c.st="fly",c.to="sea",c.t=0,c.fx=c.x,c.fy=c.y,c.fz=c.z;let x=c.x>0?1:-1;c.tx=x*(n.B/2+1),c.ty=-.2,c.tz=c.z,Qo[c.k]&&(this.ui.toast(F.toast.run,"bad"),this.miss++)}}else if(c.st==="held"&&(c.w=1,c.y+=(n.ty+.22-c.y)*t*14,c.hx!=null)){let u=this.ray(c.hx,c.hy,n.ty+.2);u&&(c.x+=(me(u.x,-1.4*i,1.4*i)-c.x)*t*22,c.z+=(me(u.z,n.tz-1.2,n.tz+1.2)-c.z)*t*22)}}ray(t,e,n){let i=this.camera,r=this.a0.copy(i.position),o=this.a1.set(t/innerWidth*2-1,1-e/innerHeight*2,.5).unproject(i),a=this.mm.copy(this.W.ship.matrixWorld).invert();r.applyMatrix4(a),o.applyMatrix4(a).sub(r);let l=(n-r.y)/o.y;return l>0?r.addScaledVector(o,l):null}gullStep(t){let e=this.W.boat,n=this.gulls;if(this.ph!=="auc")for(let i of n)if(i.f+=t*(i.mode?15:5+Math.sin(i.a*3)*3),i.mode==="dive"){i.t+=t;let r=me(i.t/1.1,0,1),o=e.out([.1,e.H.ty+.95+Math.sin(i.t*5)*.08,e.H.tz-.35],this.p);if(i.x+=(o.x-i.x)*t*(1+r*8),i.y+=(o.y-i.y)*t*(1+r*8),i.z+=(o.z-i.z)*t*(1+r*8),i.h=e.h,i.b=0,i.t>3.6&&this.ph==="sort"){let a=this.crabs.filter(l=>l.st==="on"&&l.k!=="giant").sort((l,h)=>bn[l.k][2]-bn[h.k][2])[0];a&&(a.st="gone",a.hide=1,Qo[a.k]&&this.miss++,this.ui.toast(F.toast.steal,"bad"),this.audio.play("gull",.9)),i.mode="flee",i.t=0,this.thief=null,this.gt=7}}else if(i.mode==="flee")i.t+=t,i.y+=t*5,i.x+=Math.sin(i.h+1)*t*8,i.z+=Math.cos(i.h+1)*t*8,i.t>1.6&&(i.mode=null);else{i.a+=t*6/i.r;let r=e.x+Math.sin(i.a)*i.r,o=e.z+Math.cos(i.a)*i.r-3;i.x+=(r-i.x)*t*1.6,i.z+=(o-i.z)*t*1.6,i.y+=(i.y0+Math.sin(i.a*2)*1.5-i.y)*t,(Math.abs(i.x-e.x)>60||Math.abs(i.z-e.z)>60)&&(i.x=r,i.z=o),i.h=i.a+Math.PI/2,i.b=-.35}}evStep(t){let e=this.ev,n=this.W,i=n.boat,r=n.sea;if(e.t=(e.t||0)+t,e.k==="cargo"){e.horn&&(e.h+=(e.t<14?-.045:0)*t*2.6),e.x+=Math.sin(e.h)*9.5*t,e.z+=Math.cos(e.h)*9.5*t;let a=i.x-e.x,l=i.z-e.z,h=a*Math.sin(e.h)+l*Math.cos(e.h),c=a*Math.cos(e.h)-l*Math.sin(e.h);if(Math.abs(h)<46&&Math.abs(c)<11&&(i.vx+=Math.cos(e.h)*Math.sign(c)*9*t,i.vz-=Math.sin(e.h)*Math.sign(c)*9*t),!e.wake&&h<-20){e.wake=1;let u=r.sw[0],d=Math.sign(c)||1;u.dx=Math.cos(e.h)*d,u.dz=-Math.sin(e.h)*d,u.h=e.horn?1.1:2.8,u.s=u.dx*i.x+u.dz*i.z-30,e.wt=e.t,e.horn||this.audio.play("shiphorn",1)}e.wake&&!e.hit&&e.t>e.wt+2.6&&(e.hit=1,e.horn||(this.shake=1,this.spill(3),this.ui.toast(F.toast.wake,"bad"),this.audio.play("slam",.9))),e.t>45&&(this.ev=null,n.cargo.visible=!1)}else if(e.k==="whale"){let o=Math.hypot(i.x-e.x,i.z-e.z);if(e.got>=8&&!e.end){e.end=e.t,this.S.whale=1,this.ui.toast(F.toast.whale,"good"),this.audio.play("whale",1),this.audio.play("chime",.6);let c=this.pots.find(u=>u.s===1);c&&(c.w=1)}let a=e.end||e.dive>0,l=e.end?e.t-e.end:0;if(e.dive>0&&(e.dive-=t,e.dive<=0)){let c=i.h+.4;e.x=i.x+Math.sin(c)*30,e.z=i.z+Math.cos(c)*30,e.h=i.h}e.y+=((a?-5:.15)-e.y)*t*(e.end?2.2:.9),l>1.3&&this.breach(e,l-1.3),e.h+=Math.sin(e.t*.2)*.05*t;let h=2.6;if(e.x+=Math.sin(e.h)*h*t,e.z+=Math.cos(e.h)*h*t,!a&&!e.end&&(o<8.5?(e.dive=4,this.ui.toast(F.hint.whaleNear,"bad")):o<27&&(e.got+=t)),e.bl-=t,e.bl<0&&!a){e.bl=5,this.audio.play("blow",me(1-o/80,.15,.9));let c=e.x+Math.sin(e.h)*3.2,u=e.z+Math.cos(e.h)*3.2,d=r.h(c,u)+1;for(let p=0;p<90;p++)n.puff(c,d,u,(Math.random()-.5)*1.6,5+Math.random()*5.5,(Math.random()-.5)*1.6,1.3+Math.random(),.3,hi,.55,6,1.1)}l>7&&(this.ev=null,n.whale.visible=!1)}else if(e.k==="swell"){let o=r.sw[e.n],a=o.dx*i.x+o.dz*i.z,l=a-o.s;if(e.d=l,l<26?this.slowmo=Ie(this.slowmo,.55,t*4):this.slowmo=Ie(this.slowmo,1,t*3),!e.hit&&l<2){e.hit=!0;let h=Math.cos(i.h-e.a),c=h>.8;n.spray(3.2),n.spray(3),this.shake=1,this.audio.play("slam",1),this.ui.drops(3),c?(e.ok++,this.ui.toast(F.toast.over,"beat"),this.audio.play("chime",.7)):(i.wr+=(Math.sin(i.h-e.a)>0?1:-1)*.9,this.spill(3),this.ui.toast(F.toast.rolled,"bad"),this.audio.play("crash",.8))}l<-34&&(o.h=0,++e.n>2?(this.slowmo=1,this.ev=null,this.next()):this.wave3())}else if(e.k==="tow"){if(this.ph==="tow"){e.h+=Math.sin(e.t*.5)*.05*t;let a=Math.hypot(i.x-e.x,i.z-e.z);if(a<7){let l=(7-a)/a;i.x+=(i.x-e.x)*l,i.z+=(i.z-e.z)*l}e.t>1&&Math.floor(e.t*2)!==Math.floor((e.t-t)*2)&&n.puff(e.x,5.4,e.z,.4,1.6,.2,2,.5,an("#ff8a6a"),.6,-.2,1.4),a<13&&!e.on&&(this.can="tow",this.dim=!1,this.edge&&(e.on=1,e.T=0,this.audio.play("thunk",.8),this.ui.toast(F.toast.towOn,"good"),this.towWait=1.2)),e.on===1&&(this.towWait-=t)<=0&&(e.on=2,this.home())}else if(this.ph==="home"){let a=i.out([0,.8,-i.H.L*.5],this.p),l=e.x+Math.sin(e.h)*4.6,h=e.z+Math.cos(e.h)*4.6,c=a.x-l,u=a.z-h,d=Math.hypot(c,u),p=9;if(e.on){this.t>1&&this.say("towing"),d>p&&(e.x+=c/d*(d-p),e.z+=u/d*(d-p)),e.h+=sh(Math.atan2(c,u)-e.h)*t*1.4,i.vx*=1-.13*t,i.vz*=1-.13*t;let g=(r.h(i.x,i.z,.15)-r.h(i.x,i.z,0))/.15,x=.25+me(i.sp/i.H.v,0,1.2)**2*.85+me(g,0,1)*.25;e.T+=(x-e.T)*t*1.6,e.T>1?(e.ov=(e.ov||0)+t,e.ov>.8&&(e.on=0,e.ov=0,e.T=0,this.audio.play("snap",.9),this.shake=.7,this.ui.toast(F.toast.towOff,"bad"))):e.ov=0}else Math.hypot(i.x-e.x,i.z-e.z)<14&&Math.abs(i.sp)<5&&(this.can="tow",this.dim=!1,this.edge&&(e.on=1,e.T=.2,this.audio.play("thunk",.8),this.ui.toast(F.toast.towOn,"good")))}this.ph==="dock"&&e.on&&(this.towed=1)}}docking(t){let e=this.W.boat,n=-9.4+e.H.L/2+1;if(this.ph==="dock"){let i=this.dock0,r=zs(me(this.t/3.6,0,1));e.step(t),e.x=Ie(i.x,0,r),e.z=Ie(i.z,n,r),e.h=i.h+sh(Math.PI-i.h)*r,e.vx=e.vz=0}else e.step(t,!0)}aucStep(t){if(this.at+=t,this.a==="run"){if(this.at>.9){this.m+=t*(.07+this.m*.035)*(this.m>.9?.8:1.35);let e=0,n=0;for(let i of this.buy7)i.up&&this.m>i.v&&(i.up=0,this.audio.play("drop",.5),n=1),i.up&&e++;this.tk=(this.tk||0)+t,(this.tk>.12||n)&&(this.tk=0,this.priceUI()),this.can="sell",this.dim=!1,this.edge?this.sell():e||this.sell(!0)}}else this.at>1.9&&this.nextLot();for(let e of this.buy7)e.k+=(e.up-e.k)*t*7}hudNow(){if(this.fading)return;let t=this.ui,e=F.obj,n=this.ph,i=this.left(),r=this.ev,o="",a="";if(this.aim=null,this.hot=null,n==="drop"){if(this.gold?o=e.dolph:this.job.ev.gully&&!this.oldGot?(o=e.gully,this.aim=this.oldP):o=e.drop,a=Se(e.dropN,{n:this.potN()-this.pots.length}),!this.aim){let c=1e9,u=this.W.boat;for(let d of this.gold?[this.gold]:this.beds){if(this.pots.some(g=>Math.hypot(g.x-d.x,g.z-d.z)<11))continue;let p=Math.hypot(d.x-u.x,d.z-u.z);p<c&&(c=p,this.aim=d)}}}else n==="find"||n==="hook"?(o=e.find,a=Se(e.findN,{n:i}),this.aim=this.tgt,r?.k==="whale"&&!r.end?(o=e.whale,a=Se(e.whaleN,{n:Math.ceil(8-r.got)}),this.aim=r.dive>0?null:r):r?.k==="cargo"&&!r.horn&&r.t<15&&(o=e.horn,this.hot=r)):n==="reel"?(o=this.tan===2?e.tangle:e.reel,a=Se(e.reelN,{n:Math.ceil(this.L)})):n==="sort"||n==="oct"?(o=n==="oct"?e.oct:e.sort,a=Se(e.sortN,{n:this.crabs.filter(c=>c.st==="on"||c.st==="in"||c.st==="held").length})):n==="ice"?(o=e.ice,a=Se(e.iceN,{n:this.floes.filter(c=>c.hp>0).length})):n==="swell"?(o=e.swell,a=Se(e.swellN,{n:r?r.n+1:3})):n==="tow"?(o=e.tow,this.aim=r,a=Se(e.findN,{n:0})&&""):n==="home"?(o=r&&r.on?e.towing:r?e.tow:e.home,a=e.homeN,this.aim=r&&!r.on?r:this.W.boat.z>62?{x:2,z:50}:{x:0,z:4}):n==="dock"?o=e.dock:n==="auc"&&(o=e.auc);if(this.aim){let c=this.W.boat;a=Se(F.dist,{n:Math.round(Math.hypot(this.aim.x-c.x,this.aim.z-c.z))})+(a?" · "+a:"")}t.obj(o,a);let l=Math.min(1,this.clock/this.job.bell),h=Math.round(Ie(300,420,l));t.clock(n==="drop"||n==="dropEnd"?"00:30":`0${Math.floor(h/60)}:${String(h%60).padStart(2,"0")}`,this.belled),t.catch(this.count(),this.job.q,this.job.a),t.mode(n==="reel"?"reel":n==="sort"||n==="oct"||n==="ice"?"deck":n==="auc"||n==="aucEnd"||n==="dock"?"auc":"sail")}tagsNow(){let t=this.ui,e=this.tags;if(e.length=0,this.state!=="play"||this.paused||this.fading){t.tags(e),t.arrow(null);return}let n=this.W.boat;if((this.ph==="sort"||this.ph==="oct")&&this.vk>.5){let d=this.job.tut;for(let g of this.crabs)(g.st==="on"||g.st==="held")&&(n.out([g.x,g.y+.1,g.z],this.p).project(this.camera),g.sx=(this.p.x*.5+.5)*innerWidth,g.sy=(.5-this.p.y*.5)*innerHeight,(d||g===this.sel)&&e.push({x:g.sx,y:g.sy-26,s:d||g.k==="giant"?F.tag[g.k]:"",c:g.k==="fem"||g.k==="small"?"sea":g.k==="bak"?"band":"hold",sel:g===this.sel&&!this.touch,hot:g.l<4}));let p=this.item;p&&(n.out([p.x,n.H.ty+.1,p.z],this.p).project(this.camera),p.sx=(this.p.x*.5+.5)*innerWidth,p.sy=(.5-this.p.y*.5)*innerHeight)}if(this.ph==="ice")for(let d of this.floes)n.out(d.p,this.p).project(this.camera),d.sx=(this.p.x*.5+.5)*innerWidth,d.sy=(.5-this.p.y*.5)*innerHeight;t.tags(e);let i=null;if(this.ph==="swell"&&this.ev){let d=this.ev.a;i=[n.x+Math.sin(d)*30,n.z+Math.cos(d)*30,3]}else this.hot&&this.hot.horn===0?i=[this.hot.x,this.hot.z,8]:this.aim&&["drop","find","home","tow"].includes(this.ph)&&(i=[this.aim.x,this.aim.z,2.6]);if(!i)return t.arrow(null);let r=this.p.set(i[0],this.W.sea.h(i[0],i[1])*.5+i[2],i[1]).applyMatrix4(this.camera.matrixWorldInverse),o=r.z>-1,a=Math.tan(this.camera.fov*Math.PI/360)*Math.max(1,Math.abs(r.z)),l=r.x/(a*this.camera.aspect),h=r.y/a,c=innerWidth<600?.78:.86;o&&(l=(r.x>=0?1:-1)*c,h=-.1);let u=o||Math.abs(l)>c;t.arrow(me(l,-c,c),me(h,-.2,.55),u,this.ph==="swell"||!!this.hot)}view(t,e,n){let i=this.W.boat,r=i.H,o=this.camera.aspect<.8,a=r.L/8.8,l=r.q,h=this.W;if(t==="chase"||t==="title"){if(t==="title"){let u=i.h+2.55+Math.sin(this.t*.07)*.28,d=(o?13.5:10.4)*a;if(e.set(i.x+Math.sin(u)*d,2.3*a+i.y*.3,i.z+Math.cos(u)*d),n.set(i.x,(o?1:1.7)*a+i.y*.4,i.z),!o){let p=Math.cos(u),g=-Math.sin(u);n.x-=p*2.6*a,n.z-=g*2.6*a}}else{let u=this.ch||(this.ch={h:i.h,y:i.y}),d=u.h+this.yaw,p=(o?14.5:11.5)*a,g=(o?6.6:4.7)*a;e.set(i.x-Math.sin(d)*p,g+u.y*.6,i.z-Math.cos(d)*p),n.set(i.x+Math.sin(d)*5*a,1.5*a+u.y*.6,i.z+Math.cos(d)*5*a)}let c=h.sea.h(e.x,e.z)+1.1;e.y<c&&(e.y=c);return}if(t==="reel"||t==="swing"){o?(i.out([r.ax-4.4*l,r.ty+3.4*l,r.az-5.4*l],e),i.out([r.ax-.55,.75*l,r.az+1.4],n)):(i.out([r.ax-4.7*l,r.ty+1.9*l,r.az-4.6*l],e),i.out([r.ax-.9,1*l,r.az+1.5],n)),e.y=e.y*.55+(r.ty+(o?3.4:1.9)*l)*.45;let c=h.sea.h(e.x,e.z)+.9;e.y<c&&(e.y=c);return}if(t==="sort"){let c=o?1.16:1.14;i.out([0,r.ty+1.95*l*c,r.tz+(o?1.15:1.35)*l*c],e),i.out([0,r.ty-.1,r.tz+(o?.12:.1)],n);return}if(t==="ice"){i.out([.4,r.ty+(o?4.6:3.4)*l,r.hz+1.6*l],e),i.out([0,r.yd,r.tz+.5],n);return}if(t==="dock"){let c=zs(me(this.t/4,0,1));e.set(i.x+Ie(9,6.5,c),5.2,i.z+Ie(16,12,c)),n.set(i.x*.5,2,i.z-9);return}if(t==="pier"){e.set(o?5.2:6.2,3.1,-3.4+(o?4:1.5)+r.L*.4),n.set(o?.4:-1.4,1.9,-11);return}t==="auc"&&(e.set(Le.x+Math.sin(h.time.value*.2)*.2,o?3.2:2.5,Le.z+(o?6.9:4.6)),n.set(Le.x,o?1.35:1.25,Le.z-1.2))}look(t){let e=this.W.boat,n=this.camera,i=n.aspect<.8;this.ch&&(this.ch.h+=sh(e.h-this.ch.h)*Math.min(1,t*2.2),this.ch.y+=(e.y-this.ch.y)*Math.min(1,t*1.6)),!this.dn&&this.v1==="chase"&&(Math.abs(e.sp)>1.5||this.touch)&&(this.yaw*=1-Math.min(1,t*1.4)),this.vk=Math.min(1,this.vk+t/this.vd);let r=this.W.node,o=this.v1!=="sort"||this.vk<.6;if(r.lamps&&(r.lamps.visible=o),r.upLamps&&(r.upLamps.visible=o&&!!this.S.up.lamps),this.view(this.v1,this.b0,this.b1),this.vk<1){this.view(this.v0,this.a0,this.a1);let c=zs(this.vk);this.b0.lerpVectors(this.a0,this.b0,c),this.b1.lerpVectors(this.a1,this.b1,c)}let a=this.shake;this.shake=Math.max(0,a-t*2.4),this.kick=Math.max(0,this.kick-t*6);let l=this.W.time.value;if(n.position.copy(this.b0),n.position.x+=Math.sin(l*71)*a*.12,n.position.y+=Math.sin(l*83)*a*.14-this.kick*.05,this.v1==="sort"){let c=this.W.ship.matrixWorld.elements,u=.8*this.vk;n.up.set(c[4]*u,1,c[6]*u).normalize()}else n.up.set(0,1,0);n.lookAt(this.b1),n.rotateZ((this.v1==="reel"?e.roll*.35:this.v1==="chase"?e.roll*-.18:0)+Math.sin(l*63)*a*.012);let h={reel:i?60:50,sort:i?58:50,auc:i?54:48,title:i?56:44,pier:i?58:46}[this.v1]||(i?66:54);this.fv=this.fv?this.fv+(h+(this.v1==="chase"?Math.abs(e.sp)*.6:0)-this.fv)*Math.min(1,t*4):h,Math.abs(n.fov-this.fv)>.02&&(n.fov=this.fv,n.updateProjectionMatrix()),n.updateMatrixWorld()}render(){let t=this.W,e=t.boat,n=e.H,i=t.sea,r=t.ship.matrixWorld,o=this.ph,a=t.time.value,l=o==="auc"||o==="aucEnd"||o==="done"&&this.v1==="auc";t.ship.visible=!l,i.mesh.visible=!l;let h=this.lm,c=(t.bright||1)*t.glow.value;if(l){t.lamp.position.set(Le.x,3.1,Le.z+.6),t.lamp.intensity=26;for(let u=0;u<4;u++)t.seaLamp(u,0,-99,0,0)}else{e.out([0,n.lamp,n.tz],h),t.lamp.position.copy(h),t.lamp.intensity=5+c*13,t.seaLamp(0,h.x,h.y,h.z,c*.85,"#ffd48a"),e.out([0,n.my,n.wz],h),t.seaLamp(1,h.x,h.y,h.z,.35*t.glow.value,"#fff0cc");let u=this.ev;u?.k==="cargo"?t.seaLamp(2,u.x,16,u.z,1.3,"#ffe2a8"):u?.k==="tow"?t.seaLamp(2,u.x,3,u.z,.6,"#ff9a6a"):this.job.ev.rocks&&this.rocks[0]?t.seaLamp(2,this.rocks[0].x,15.4,this.rocks[0].z,1.2*(Math.sin(a*1.6)>.2?1:.15),"#ffe28a"):t.seaLamp(2,34,10,44,t.port?.visible?1:0,"#ff6a4a"),t.seaLamp(3,-30,12,56,t.port?.visible?1:0,"#fff0c0")}if(l){t.drawCrabs([]),t.rope.visible=!1,t.pots.count=t.buoys.count=0,t.old.visible=!1;let u=0;for(let d of this.show||[])t.putInst(t.pile,u,d[0],d[1],d[2],d[4],d[3],0,d[5]),t.pile.setColorAt(u,Sd.set(d[6])),u++;t.pile.count=u,u&&(t.pile.instanceColor.needsUpdate=!0);for(let d in t.items)t.items[d].visible=!1;this.hallFolk(a)}else{this.crew(r,a),t.drawCrabs(this.crabs);let u=0;if(t.pile){for(let d of this.pile)t.putInst(t.pile,u,d[0],d[1],d[2],d[4],d[3],0,d[5],r),t.pile.setColorAt(u,Sd.set(d[6])),u++;t.pile.count=u,u&&(t.pile.instanceColor.needsUpdate=!0)}this.gear(r,a)}l?t.drawGulls([]):t.drawGulls(this.gulls),this.ui.draw(this),t.frame(this.camera),l&&(t.sun.target.position.set(Le.x,0,Le.z),t.sun.position.set(Le.x+6,20,Le.z+12)),this.renderer.render(t.scene,this.camera)}gear(t,e){let n=this.W,i=n.boat,r=i.H,o=n.sea,a=this.ph,l=0,h=0,c=r.stack,u=a==="drop"||a==="dropEnd"?this.potN()-this.pots.length:this.done;for(let f=0;f<u&&f<6;f++)n.putInst(n.pots,l++,c[0]-(f>2?.9*r.q:0),r.yd+f%3*.3,c[1],0,f,0,.8,t);if(this.state==="title")for(let f=0;f<3;f++)n.putInst(n.pots,l++,c[0],r.yd+f*.3,c[1],0,f,0,.8,t);for(let f of this.pots)if(f.s===0&&(f.t+=1/60,f.t<.75&&n.putInst(n.pots,l++,f.x,o.h(f.x,f.z)+.8-f.t*2.6,f.z,.4,f.t*2,.3,1)),!(f.s===2||f===this.last&&a!=="find"&&a!=="hook")&&h<9){let m=o.h(f.x,f.z),v=o.h(f.x+.8,f.z),y=o.h(f.x,f.z+.8);n.putInst(n.buoys,h++,f.x,m-.05,f.z,(y-m)*.9+Math.sin(e*1.3+f.x)*.12,f.x,-(v-m)*.9,1.35)}let d=this.oldP;n.old.visible=!!(d&&!d.got),n.old.visible&&(n.old.position.set(d.x,o.h(d.x,d.z),d.z),n.old.rotation.set(Math.sin(e)*.15,1,Math.cos(e*1.2)*.15),n.old.scale.setScalar(1.5)),n.rope.visible=!1,i.out([r.ax,r.ty+.55,r.az],this.rail);let p=this.last;if(a==="hook"&&p){let f=me(this.t/.5,0,1);this.q.set(Ie(this.rail.x,p.x,f),Ie(this.rail.y,o.h(p.x,p.z)+.3,f)+Math.sin(f*Math.PI)*1.4,Ie(this.rail.z,p.z,f)),n.setRope(this.rail,this.q,.2,.02)}if(a==="reel"){i.out([r.ax-1.15-.25*Math.sin(e*.7),0,r.az+.35+.3*Math.sin(e*.9)],this.water),this.water.y=o.h(this.water.x,this.water.z)-.3,n.setRope(this.rail,this.water,(1-Math.min(1,this.T))*.28,.024,Math.max(0,this.T-.45)*.05);let f=Math.min(1,this.T);if(n.rope.material.color.setRGB(.88,.79-f*f*.45,.55-f*f*.45),this.L<4){let m=1-this.L/4;n.putInst(n.pots,l++,this.water.x,this.water.y-1.5+m*1.5,this.water.z,.1,e*.3,.1,1)}}if(a==="swing"){let f=me(this.t/1.05,0,1),m=zs(f);this.q.set(Ie(r.ax-1.15,r.ax+.75,m),Ie(-.2,r.ty+.95,Math.sin(Math.min(1,f*1.35)*Math.PI/2)),Ie(r.az+.3,r.tz+.45,zs(me((f-.35)/.65,0,1)))),n.putInst(n.pots,l++,this.q.x,this.q.y,this.q.z,Math.sin(f*9)*.2,f*1.4,f>.8?(f-.8)*7:Math.cos(f*8)*.2,1,t),i.out([this.q.x,this.q.y+.42,this.q.z],this.q),n.setRope(this.rail,this.q,.05,.022),Math.random()<.7&&n.puff(this.q.x,this.q.y-.5,this.q.z,(Math.random()-.5)*.5,-.5,(Math.random()-.5)*.5,.7,.06,hi,.7,8)}if((a==="sort"||a==="oct")&&this.t<.7){let f=this.t/.7;n.putInst(n.pots,l++,r.ax+.75-f*.2,r.ty+.95+f*1.2,r.tz+.45+f*.4,0,1.4,1.4-f*.4,f>.95?.001:1,t)}n.pots.count=l,n.buoys.count=h;let g=this.ev;if(g?.k==="tow"&&g.on&&(i.out([0,r.yd+.7,-r.L*.49],this.q),this.a0.set(g.x+Math.sin(g.h)*4.6,o.h(g.x,g.z)+1.2,g.z+Math.cos(g.h)*4.6),n.setRope(this.q,this.a0,(1-Math.min(1,g.T))*1.1,.03,Math.max(0,g.T-.6)*.06),n.rope.material.color.setRGB(.88,.79-g.T*.35,.55-g.T*.35)),g?.k==="tow"){let f=n.other,m=o.h(g.x,g.z),v=3,y=Math.sin(g.h),w=Math.cos(g.h);f.visible=!0,f.position.set(g.x,m,g.z),f.rotation.set(-Math.atan2(o.h(g.x+y*v,g.z+w*v)-o.h(g.x-y*v,g.z-w*v),2*v)*.8,g.h,Math.atan2(o.h(g.x+w,g.z-y)-o.h(g.x-w,g.z+y),2)*.7)}if(n.cargo&&(n.cargo.visible=g?.k==="cargo",n.cargo.visible)){n.cargo.position.set(g.x,Math.sin(e*.5)*.3,g.z),n.cargo.rotation.set(0,g.h,Math.sin(e*.4)*.012);for(let f=0;f<2;f++)o.stamp(g.x+Math.cos(g.h)*(f?7:-7),g.z-Math.sin(g.h)*(f?7:-7),1.6,.8)}if(n.whale){let f=n.whale;if(f.visible=g?.k==="whale",f.visible){let m=Math.sin(e*.8);f.position.set(g.x,o.h(g.x,g.z)*.6+g.y+m*.25,g.z),f.rotation.set(g.up?g.rx:-m*.06+(g.y<-1.5?.25:0),g.h,g.up?g.roll:Math.sin(e*.5)*.06),f.tail.rotation.x=Math.sin(e*.8-.9)*.3,g.y>-1.4&&o.stamp(g.x,g.z,2.2,.35)}}if(n.dolph){let f=0,m=this.gold;if(m&&a==="drop"&&!this.fading){let v=Math.hypot(m.x-i.x,m.z-i.z),y=Math.atan2(m.x-i.x,m.z-i.z),w=Math.min(v,15);for(;f<3;f++){let T=e*.62+f*.33,E=T%1,A=E*1.7-.35,I=Math.floor(T),X=((I*7+f*3)%5-2)*1.4+(f-1)*3,_=w+(E-.5)*6,S=i.x+Math.sin(y)*_+Math.cos(y)*X,z=i.z+Math.cos(y)*_-Math.sin(y)*X,U=Math.sin(me(A,0,1)*Math.PI)*1.8-(A<0||A>1?1.4:.2),H=o.h(S,z);if(n.putInst(n.dolph,f,S,H+U,z,-Math.cos(me(A,0,1)*Math.PI)*.8,y,0,1.45),A>0&&A<.06||A>.94&&A<1){o.stamp(S,z,1.4,1);for(let $=0;$<4;$++)n.puff(S,H,z,(Math.random()-.5)*2,1.5+Math.random()*2,(Math.random()-.5)*2,.7,.14,hi,.8,8,.2)}}}n.dolph.count=f}if(n.floe){let f=0;for(let m of this.floes)m.hp>0&&n.putInst(n.floe,f++,m.p[0],m.p[1]+m.k*.05,m.p[2],0,m.r,m.k*.2,m.s*(m.hp>1?1:.68)*r.q,t,1.7);n.floe.count=f}for(let f in n.items)n.items[f].visible=!1;let x=this.item;if(x&&(a==="sort"||a==="oct")&&(x.st==="on"||x.t<.6)&&n.items[x.k]){let f=n.items[x.k],m=x.st==="on"?0:x.t/.6;f.visible=!0,f.matrixAutoUpdate=!1,n.dm.position.set(x.x,r.ty+.05+m*.7,x.z),n.dm.rotation.set(0,e*(.5+m*8),0),n.dm.scale.setScalar((1.25+m*.5)*(1-Math.max(0,m-.7)*3.2)),n.dm.updateMatrix(),f.matrix.multiplyMatrices(t,n.dm.matrix)}if(a==="oct"||a==="sort"&&this.octFly){let f=n.items.octopus;if(f){let m=this.octFly||0,v=1.9+(this.octK||0)*.35;f.visible=!0,f.matrixAutoUpdate=!1,n.dm.position.set(Math.sin(e*2)*.05,r.ty+.03+Math.sin(m/.8*Math.PI)*1.2,r.tz-m*5),n.dm.rotation.set(m*6,Math.sin(e)*.4,0),n.dm.scale.set(v,v*(1-(this.octK||0)*.3+Math.sin(e*5)*.05),v),n.dm.updateMatrix(),f.matrix.multiplyMatrices(t,n.dm.matrix)}}}crew(t,e){let n=this.W,i=n.boat,r=i.H,o=this.ph,a=i.roll,l=r.q,h=this.mm;n.people(c=>{let u=(v,y,w,T)=>h.makeRotationY(T).setPosition(v,y,w).premultiply(t),d=Math.sin(e*1.4)*.03,p=-a*.5,g=0;o==="reel"&&this.in.act&&(g=1);let x=e*(g?7:1.2),f=o==="sort"||o==="oct"||this.state==="title";c(u(r.ax+.62,r.yd,r.az-.42+(this.v1==="sort"?.75:0),-1.1),{l:.12+g*.16+d,r:p,n:.12,a:[.75+Math.sin(x)*.32*(.2+g),.08,.95-Math.sin(x)*.4*g],b:[.75-Math.sin(x)*.32*(.2+g),.08,.95+Math.sin(x)*.4*g],c:[.22,.2],d:[-.12,.14]},Fs[0],ks[0],0);let m=f?r.tz-.54:r.tz+.75;if(c(u(1.12*l,r.yd,m,-Math.PI/2),{l:f?.42:.06+d,r:p,n:f?.3:-.1,a:f?[.85+Math.sin(e*5)*.14,.05,.6]:[.12,.12,.25],b:f?[.95+Math.cos(e*4.3)*.14,.05,.5]:[.2,.1,.5],c:[.1,.12],d:[-.05,.08]},Fs[1],ks[1],1),this.ev?.k==="tow"&&(n.other.updateMatrixWorld(!0),h.makeRotationY(0).setPosition(.3,.52,-1.9).premultiply(n.other.matrixWorld),c(h,{l:.05,n:-.1,a:[2.6,.35+Math.sin(e*7)*.35,.3],b:[.2,.1,.3],c:[.1,.1],d:[-.05,.05]},Fs[2],ks[1],1)),n.port?.visible&&i.z<130)for(let[v,y,w,T,E]of[[-2.4,-10.6,.2,4,0],[2.6,-10.8,-.3,6,1],[4.4,-11.4,-.5,3,0]])c(h.makeRotationY(w).setPosition(v,1.1,y),{l:.03+Math.sin(e+v)*.02,n:.08,a:E||o==="pier"&&v===-2.4?[2.5,.3+Math.sin(e*6)*.3,.35]:[.1,.1,.3],b:[.15,.1,v>4?1.6:.4],c:[.06,.05],d:[-.04,.04]},Fs[T],ks[v>0?1:2],E)})}hallFolk(t){let e=this.mm;this.W.people(n=>{let i=(l,h,c)=>e.makeRotationY(c).setPosition(Le.x+l,0,Le.z+h),r=this.buy7||[];[[0,-1.75],[-1.15,-1.8],[1.15,-1.75],[-.6,-2.7],[.6,-2.75],[-1.75,-2.75],[1.75,-2.7]].forEach(([l,h],c)=>{let u=r[c]||{k:0,w:0,v:1},d=zs(me(u.k,0,1)),p=u.up&&this.a==="run"&&u.v-this.m<.045?1:0;n(i(l,h,-l*.1),{l:.05+.02*Math.sin(t*1.3+u.w),n:.12,m:p*Math.sin(t*9)*.25,a:[.15+d*2.65,.08+d*.1+p*.12*Math.sin(t*16),.3-d*.15],b:[.35,.1,1.2],c:[.05,.05],d:[-.04,.05]},Fs[(c*3+1)%7],ks[c%3],c%2)});let a=this.a==="sold"?me(this.at*4,0,1):0;n(i(-4.4+(this.camera.aspect<.8?1.6:.6),-.7,.75),{l:.12+a*.1,n:.05,a:[1.5-a*.8+Math.sin(t*8)*.12*(1-a),.1,.5],b:[.5,.1,1.2],c:[.05,.05],d:[0,.05]},Fs[4],ks[1],1)})}};var Un=globalThis.pogl,Dn=Un?.performance,Ki=Un?.kit,Nn=document.getElementById("game"),ca=document.getElementById("shade"),Bs=new sa(document.getElementById("ui"));document.title=F.title;Nn.setAttribute("aria-label",F.title);Bs.loading(F.loading);ca.style.opacity=.35;var oa=new Map,y_={play(s,t=1){if(Un?.audio)Un.audio.play(s,{volume:t,loop:!1});else{let e=new Audio(`assets/${s}.wav`);e.volume=Math.min(1,t),e.play().catch(()=>{})}},loop(s,t=1){if(this.stop(s),Un?.audio)Un.audio.play(s,{volume:t,loop:!0}),oa.set(s,null);else{let e=new Audio(`assets/${s}.wav`);e.loop=!0,e.volume=t,e.play().catch(()=>{}),oa.set(s,e)}},stop(s){Un?.audio&&Un.audio.stop(s);let t=oa.get(s);t&&t.pause(),oa.delete(s)}},ah=s=>Object.fromEntries(s.map(t=>[t,0])),Td=s=>Array(s).fill(0),ch=()=>({v:1,job:0,money:0,best:0,trips:0,law:0,whale:0,daily:0,stars:Td(je),memo:Td(je),book:ah(Mr),up:ah(Object.keys(qi)),boats:ah(Object.keys(Yi)),boat:"boat1",paints:[1,0,0,0,0,0],paint:0,flags:[1,0,0,0,0],flag:0,part:null}),en=(s,t=1e12)=>Number.isInteger(s)&&s>=0?Math.min(t,s):0,v_=s=>Number.isInteger(s)?Math.max(-9999,Math.min(9999,s)):0,M_=s=>{let t=ch();t.job=en(s.job,je),t.law=en(s.law,9),t.whale=en(s.whale,1);for(let n of["money","best","trips","daily"])t[n]=en(s[n]);for(let[n,i]of[["stars",3],["memo",1],["paints",1],["flags",1]])t[n]=t[n].map((r,o)=>en(s[n]?.[o],i)||r);for(let n of["book","up","boats"])for(let i in t[n])t[n][i]=s[n]?.[i]?1:0;t.boats[s.boat]&&(t.boat=s.boat),t.paints[en(s.paint)]&&(t.paint=en(s.paint)),t.flags[en(s.flag)]&&(t.flag=en(s.flag));let e=s.part;return e&&typeof e.k=="string"&&(e.k==="daily"||/^\d+$/.test(e.k)&&+e.k<=Math.min(t.job,je-1))&&Array.isArray(e.p)&&e.p.every(n=>Array.isArray(n)&&n.length===4)&&e.p.length<8&&(t.part={k:e.k,d:en(e.d),p:e.p.map(n=>n.map(v_)),h:Object.fromEntries(Object.keys(li).map(n=>[n,en(e.h?.[n],200)])),b:en(e.b,200),t:en(e.t,9999),n:en(e.n,8),o:en(e.o,1),e:Array.isArray(e.e)?e.e.filter(n=>typeof n=="string").slice(0,20):[]}),t},lh=!1,la=!1,aa=!1,wr={data:ch(),async load(){if(!Un?.load)return!0;try{let s=await Un.load();if(la)return s==null&&(lh=!0,this.write()),!1;lh=!0,s&&s.v===1&&(this.data=M_(s))}catch(s){console.warn("load",s)}return!0},write(){if(lh)return Promise.resolve(Un.save(this.data)).catch(s=>console.warn("save",s))},reset(){let s=this.data.best;return this.data=ch(),this.data.best=s,this.write()},rank(){let s=this.data.job;return F.ranks[s>=12?4:s>=8?3:s>=5?2:s>=2?1:0]},start(){aa&&Ki?.score?.end(),Ki?.score?.start(),aa=!0},report(s){Ki?.score?.add(s,"auction"),this.submit()},submit(){aa&&Ki?.score?.end(),aa=!1},stage(s){Dn?.reportStage?.(s)},shade(s){ca.style.opacity=s?1:0}};async function b_(){let s=matchMedia("(pointer:coarse)").matches,t=new vo({canvas:Nn,antialias:!0,powerPreference:"high-performance"});t.toneMapping=cc;let e=new De(60,1,.1,1600),n=()=>{t.setPixelRatio(Math.min(devicePixelRatio,s?1.5:2)),t.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix()},i=null;if(Dn)try{i=Dn.fitRenderer(t,e),Dn.registerSurface(Nn,{kind:"webgl2",resize:i,dispose:()=>t.dispose()})}catch(T){console.warn(T),i=null}i||(n(),addEventListener("resize",n));let r=wr.load(),o=await xd(t,s),a=new ra({W:o,renderer:t,camera:e,ui:Bs,audio:y_,store:wr});a.touch=s;let l=await Promise.race([r.then(()=>!0),new Promise(T=>setTimeout(T,4e3,!1))]),h=wr.data;await a.stage(h.job<je?h.job:"daily",!0),Ki?.bind?.(Nn);let c=()=>{t.toneMappingExposure=Ki?.value?.("light","exposure",.8)??.8};c(),Ki?.onValue?.(c);let u=null,d=0,p=0;Bs.onact=T=>a.act(T),Bs.onpause=()=>a.pause(),Nn.addEventListener("pointerdown",T=>{if(!(a.state!=="play"||u!==null)){Nn.focus({preventScroll:!0}),a.touch=T.pointerType!=="mouse",u=T.pointerId,d=T.clientX,p=T.clientY;try{Nn.setPointerCapture(u)}catch{}a.down(d,p),T.preventDefault()}}),Nn.addEventListener("pointermove",T=>{T.pointerId===u&&(a.move(T.clientX,T.clientY,T.clientX-d,T.clientY-p),d=T.clientX,p=T.clientY)});for(let T of["pointerup","pointercancel","lostpointercapture"])Nn.addEventListener(T,E=>{E.pointerId===u&&(u=null,a.up())});addEventListener("keydown",T=>{T.metaKey||T.ctrlKey||(/^Key|^Arrow|^Space/.test(T.code)&&(a.touch=!1),(T.repeat?a.state==="play"&&/^(Arrow|Space|Tab)/.test(T.code):a.press(T.code,!0))&&T.preventDefault())}),addEventListener("keyup",T=>a.press(T.code,!1)),addEventListener("blur",()=>{a.keys={},a.act(!1),u!==null&&(u=null,a.up()),Bs.stick.drop()}),document.addEventListener("contextmenu",T=>T.preventDefault()),addEventListener("pointerdown",()=>{a.state==="title"&&(a.heard=!0,a.lo("tune",.3))},{once:!0,capture:!0}),a.title();let g=a.begin.bind(a);a.begin=(...T)=>(la=!0,g(...T)),l||r.then(async T=>{if(!T||la||a.state!=="title")return;let E=wr.data;(E.job||E.part)&&await a.stage(E.job<je?E.job:"daily",!0),la||a.title()}),a.update(.016),a.render(),Dn&&Dn.warm(t,o.scene,e),a.render(),ca.style.opacity=0,Dn?.reportPlayable(),setTimeout(()=>{o.more().catch(()=>{}),o.need("crabl","hall").catch(()=>{})},1500);let x=1,f=!1,m=!1;Dn?.onLifecycle?.(({active:T})=>{m=!T}),Nn.addEventListener("webglcontextlost",T=>{T.preventDefault(),f=!0}),Nn.addEventListener("webglcontextrestored",()=>{f=!1});let v=T=>{if(!f&&!m)for(let E=0;E<x;E++)w.bot?.(a,T),a.update(Math.min(T>0?T:0,.05))},y=()=>{f||a.render()},w={game:a,W:o,renderer:t,camera:e,store:wr,bot:null,set speed(T){x=a.speed=T}};if(Dn)Dn.createLoop({adaptiveRender:!0,update:v,render:y});else{let T=performance.now(),E=A=>{v((A-T)/1e3),T=A,y(),requestAnimationFrame(E)};requestAnimationFrame(E)}globalThis.__show?.(w),/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(globalThis.__game=w)}b_().catch(s=>{console.error(s),Bs.loading(F.failed),ca.style.opacity=0,Dn?.reportFailure?.("graphics","BOOT_FAILED",{fatal:!0})});var Ed=document.getElementById("ui"),w_=document.getElementById("boot"),Ad=()=>Ed.querySelector('[data-id="start"]')?(w_?.remove(),setTimeout(Mh,300),!0):!1;if(!Ad()){let s=new MutationObserver(()=>{Ad()&&s.disconnect()});s.observe(Ed,{childList:!0,subtree:!0})}self!==top&&document.documentElement.classList.add("framed");})();
